// Wrangler incorpora el JSON al bundle. El middleware recibe la configuración
// para que sus pruebas también puedan ejecutarse directamente en Node.
import siteConfig from "../site.config.json";
import assetVersion from "../asset-version.json";
import { createPagesMiddleware } from "../scripts/lib/cloudflare-middleware.mjs";

export const onRequest = createPagesMiddleware({ ...siteConfig, assetToken: assetVersion.token });
