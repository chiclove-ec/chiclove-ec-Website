// Cloudflare Pages Function: negociación de contenido `Accept: text/markdown`.
//
// Cloudflare Pages es el único destino de despliegue del proyecto, y el único de los
// hosts soportados capaz de negociar por cabecera (Netlify y Vercel no; ver README).
// La lógica vive en scripts/lib/markdown-negotiation.mjs para poder testearla.
import {
  MARKDOWN_CONTENT_TYPE,
  negotiationHeaders,
  planResponse,
  prefersMarkdown
} from "./markdown-negotiation.mjs";
import { legacyProductRoute, mergeVary, searchHeaders } from "./search-indexing.mjs";
import { VERIFICATION_FILES } from "./search-routes.mjs";

// Los enlaces de recuperación salen del origen de la propia petición: así el
// mensaje sigue siendo correcto en cualquier dominio o preview, sin configurar nada.
function notAcceptableBody(origin) {
  return [
    "# 406 Not Acceptable",
    "",
    "Este recurso solo existe como `text/html` y `text/markdown`.",
    "Repite la petición con `Accept: text/markdown` o `Accept: text/html`.",
    "",
    "- Índice para agentes: " + origin + "/llms.txt",
    "- Mapa del sitio: " + origin + "/sitemap.xml",
    ""
  ].join("\n");
}

function withNegotiationHeaders(headers, markdownPath) {
  const merged = new Headers(headers);
  for (const [key, value] of Object.entries(negotiationHeaders(markdownPath))) {
    merged.set(key, key === "Vary" ? mergeVary(merged.get(key), value) : value);
  }
  return merged;
}

/* `/css/*` y `/js/*` se guardan un año. Mientras un despliegue se propaga, un nodo con la
   versión anterior puede recibir ya la URL con el token nuevo: respondería con el archivo
   viejo y Cloudflare lo guardaría bajo ese token (pasó el 30-12-2026 con story.js). Por eso
   solo es cacheable lo que se pide con el token de este mismo despliegue. */
function isForeignAsset(url, assetToken) {
  return /^\/(?:css|js)\//.test(url.pathname) && url.searchParams.get("v") !== assetToken;
}

export function createPagesMiddleware({ canonicalOrigin, cloudflare, assetToken }) {
  const pagesHost = cloudflare.projectName + ".pages.dev";

  return async function onRequest(context) {
    const url = new URL(context.request.url);
    // El host público de Pages no debe servir otra copia de la tienda. Se hace
    // aquí porque _redirects no se aplica a las rutas atendidas por Functions.
    if (url.hostname === pagesHost && url.origin !== canonicalOrigin) {
      const destination = new URL(canonicalOrigin);
      destination.pathname = url.pathname;
      destination.search = url.search;
      return new Response(null, { status: 301, headers: { Location: destination.href } });
    }
    const response = await respond(context);
    const headers = searchHeaders(url, response.status, response.headers);
    // Impide que el proxy inyecte Web Analytics antes de que el visitante decida.
    // También cubre rutas sin extensión y respuestas HTML de error.
    if (/^text\/html\b/i.test(headers.get("Content-Type") || "")) {
      headers.set("Cache-Control", "public, max-age=0, must-revalidate, no-transform");
    }
    if (isForeignAsset(url, assetToken)) headers.set("Cache-Control", "no-store");
    // Las previews siguen disponibles para revisar cambios, sin entrar al índice.
    if (url.hostname.endsWith("." + pagesHost)) headers.set("X-Robots-Tag", "noindex");
    return new Response(context.request.method === "HEAD" ? null : response.body, {
      status: response.status,
      statusText: response.statusText,
      headers
    });
  };
}

async function respond(context) {
  const { request, next, env } = context;
  const url = new URL(request.url);
  if (request.method === "GET" || request.method === "HEAD") {
    // Google debe poder leer el testigo exacto sin la normalización .html de Pages.
    if (Object.hasOwn(VERIFICATION_FILES, url.pathname)) {
      return new Response(request.method === "HEAD" ? null : VERIFICATION_FILES[url.pathname], {
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "public, max-age=0, must-revalidate",
          "X-Content-Type-Options": "nosniff",
          "X-Frame-Options": "DENY",
          "X-Robots-Tag": "noindex"
        }
      });
    }
    const legacy = legacyProductRoute(url);
    if (legacy?.location) return new Response(null, { status: legacy.status, headers: { Location: legacy.location } });
    if (legacy?.status === 404) {
      const markdown = prefersMarkdown(request.headers.get("accept"));
      const asset = await env.ASSETS.fetch(new URL(markdown ? "/404.md" : "/404", url).toString());
      const headers = withNegotiationHeaders(asset.headers, "/404.md");
      headers.set("Content-Type", markdown ? MARKDOWN_CONTENT_TYPE : "text/html; charset=utf-8");
      return new Response(request.method === "HEAD" ? null : asset.body, { status: 404, headers });
    }
  }
  const plan = planResponse({
    pathname: url.pathname,
    accept: request.headers.get("accept")
  });

  if (plan.kind === "passthrough") {
    const response = await next();
    // El 404 también se negocia: un agente que pide markdown recibe /404.md.
    if (response.status === 404 && prefersMarkdown(request.headers.get("accept"))) {
      const notFound = await env.ASSETS.fetch(new URL("/404.md", url).toString());
      if (notFound.ok) {
        const headers = withNegotiationHeaders(notFound.headers, "/404.md");
        headers.set("Content-Type", MARKDOWN_CONTENT_TYPE);
        return new Response(request.method === "HEAD" ? null : notFound.body, {
          status: 404,
          headers
        });
      }
    }
    return response;
  }

  if (plan.kind === "notAcceptable") {
    return new Response(notAcceptableBody(new URL(request.url).origin), {
      status: 406,
      headers: withNegotiationHeaders(
        {
          "Content-Type": "text/plain; charset=utf-8",
          "X-Content-Type-Options": "nosniff",
          "X-Frame-Options": "DENY",
          "Referrer-Policy": "no-referrer"
        },
        plan.markdownPath
      )
    });
  }

  if (plan.kind === "markdown") {
    const asset = await env.ASSETS.fetch(new URL(plan.markdownPath, url).toString());
    if (asset.ok) {
      const headers = withNegotiationHeaders(asset.headers, plan.markdownPath);
      headers.set("Content-Type", MARKDOWN_CONTENT_TYPE);
      return new Response(request.method === "HEAD" ? null : asset.body, {
        status: 200,
        headers
      });
    }
    // Si el gemelo markdown faltara, es preferible servir el HTML que fallar.
  }

  const response = await next();
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: withNegotiationHeaders(response.headers, plan.markdownPath)
  });
}
