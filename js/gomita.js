/* Chic&Love Ecuador — la gomita.
   Dibuja con WebGL (sin librerías) una gomita translúcida con la forma real de cada
   fórmula y la deja lista para que story.js la mueva: se muerde, gira y se transforma
   en la siguiente. Es decorativa: sin WebGL queda la imagen fija del HTML. */
"use strict";

(function () {
  var SHAPES = { corazon: 0, luna: 1, disco: 2, mora: 3, osito: 4 };

  var VERTEX = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";

  var FRAGMENT = [
    "precision highp float;",
    "uniform vec2 uRes;uniform float uA,uB,uMix;uniform vec3 uTint;uniform mat3 uRot;uniform vec3 uBite;uniform float uGlow;",
    "float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}",
    "float smax(float a,float b,float k){return -smin(-a,-b,k);}",
    "float ell(vec3 p,vec3 r){float k0=length(p/r),k1=length(p/(r*r));return k0*(k0-1.)/k1;}",
    // Extruye una silueta 2D con cantos muy redondos, como sale de un molde.
    "float mold(float d,float z,float h,float r){vec2 w=vec2(d+r,abs(z)-h+r);return min(max(w.x,w.y),0.)+length(max(w,0.))-r;}",
    "float heart2(vec2 p){p.x=abs(p.x);if(p.y+p.x>1.)return length(p-vec2(.25,.75))-.35355;vec2 q=p-vec2(0.,1.);vec2 s=p-.5*max(p.x+p.y,0.);return sqrt(min(dot(q,q),dot(s,s)))*sign(p.x-p.y);}",
    "float heart(vec3 p){float s=1.62;float d=heart2(p.xy/s+vec2(0.,.56))*s;d=smax(d,-p.y-.86,.22);",
    " float face=smoothstep(.16,.27,-d);return mold(d-.05,p.z,.44-.075*face,.3)*.86;}",
    "float moon(vec3 p){p*=1.12;p.xy=mat2(.88,-.47,.47,.88)*p.xy;p.y-=.42;vec2 q=vec2(abs(p.x),p.y);",
    " float d=smax(length(q-vec2(0.,-.02))-1.04,-(length(q-vec2(0.,.98))-.78),.3);",
    " return mold(d,p.z,.42,.29)*.78;}",
    "float disc(vec3 p){float r=.86-.13*p.z;return mold(length(p.xy)-r,p.z,.42,.2)*.92+.03*smoothstep(.62,.5,length(p.xy))*step(0.,p.z);}",
    "float ring(vec3 p,float n,float rad,float z,float r,float off){float s=6.28318/n;float a=atan(p.y,p.x)+off;a=mod(a+s*.5,s)-s*.5;float l=length(p.xy);return length(vec3(l*cos(a)-rad,l*sin(a),p.z-z))-r;}",
    "float berry(vec3 p){float b=ell(p+vec3(0.,0.,.12),vec3(.86,.86,.5));",
    " float k=.075;float d=length(p-vec3(0.,0.,.4))-.2;d=min(d,ring(p,6.,.34,.34,.2,0.));d=min(d,ring(p,11.,.64,.17,.2,.2));d=min(d,ring(p,15.,.84,-.08,.19,.05));return smin(b,d,k)*.85;}",
    "float bear(vec3 p){p.y+=.02;p*=1.06;vec3 q=vec3(abs(p.x),p.yz);",
    " float d=ell(q-vec3(0.,-.3,0.),vec3(.47,.58,.38));",
    " d=smin(d,ell(q-vec3(0.,.5,.02),vec3(.41,.37,.34)),.1);",
    " d=smin(d,ell(q-vec3(.31,.82,-.02),vec3(.17,.17,.13)),.07);",
    " d=smin(d,ell(q-vec3(0.,.41,.32),vec3(.18,.135,.13)),.07);",
    " d=smin(d,ell(q-vec3(.4,-.12,.23),vec3(.15,.24,.17)),.08);",
    " d=smin(d,ell(q-vec3(.37,-.82,.17),vec3(.23,.2,.28)),.09);",
    " d=smax(d,-(length(q-vec3(.15,.56,.38))-.045),.04);",
    " d=smax(d,-(length(q-vec3(.31,.82,.15))-.07),.05);",
    " return d*.84;}",
    "float shape(vec3 p,float s){if(s<.5)return heart(p);if(s<1.5)return moon(p);if(s<2.5)return disc(p);if(s<3.5)return berry(p);return bear(p);}",
    // Mordida: tres dientes seguidos sobre un arco dejan el borde festoneado.
    "float bite(vec3 p,vec2 c,vec2 t,float k){float r=.27;p.z*=.55;float d=length(p-vec3(c,0.))-.36;d=min(d,length(p-vec3(c+t*.3,0.))-r);d=min(d,length(p-vec3(c-t*.3,0.))-r);return d+(1.-k)*.75;}",
    "float map(vec3 p){float d=uMix<.001?shape(p,uA):uMix>.999?shape(p,uB):mix(shape(p,uA),shape(p,uB),uMix);",
    " if(uMix>.001&&uMix<.999)d=mix(d,length(p)-.78,.45*sin(uMix*3.14159));",
    " if(uBite.x>.01)d=smax(d,-bite(p,vec2(.98,.62),vec2(-.62,.78),uBite.x),.05);",
    " if(uBite.y>.01)d=smax(d,-bite(p,vec2(-.86,-.12),vec2(.35,.93),uBite.y),.05);",
    " if(uBite.z>.01)d=smax(d,-bite(p,vec2(.5,-.42),vec2(.6,.8),uBite.z),.05);",
    " return d;}",
    "vec3 nor(vec3 p){vec2 e=vec2(.0035,-.0035);return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));}",
    // Estudio: dos cajas de luz y un cielo suave, igual que en las fotos de producto.
    "float box(vec3 d,vec3 c,vec3 u,vec2 s){vec3 v=cross(c,u);float t=dot(d,c);if(t<.05)return 0.;vec2 q=abs(vec2(dot(d,u),dot(d,v))/t)-s;return smoothstep(.1,-.02,max(q.x,q.y));}",
    "vec3 studio(vec3 d){float a=box(d,normalize(vec3(-.55,.75,.6)),normalize(vec3(.8,.55,.05)),vec2(.5,.24));float b=box(d,normalize(vec3(.9,.1,.35)),normalize(vec3(.05,1.,.0)),vec2(.7,.1));",
    " return vec3(.16+.3*smoothstep(-.3,1.,d.y))+vec3(1.,.985,.97)*a*2.3+vec3(1.)*b*.9;}",
    "void main(){",
    " vec2 uv=(gl_FragCoord.xy*2.-uRes)/min(uRes.x,uRes.y)*1.34;",
    " vec3 ro=uRot*vec3(0.,0.,5.);vec3 rd=uRot*normalize(vec3(uv/5.,-1.));",
    " float b=dot(ro,rd),c=dot(ro,ro)-1.75,h=b*b-c;if(h<0.){gl_FragColor=vec4(0.);return;}",
    " float t=-b-sqrt(h),tm=-b+sqrt(h),d=1.,m=1.;float px=2.7/min(uRes.x,uRes.y);",
    " for(int i=0;i<56;i++){d=map(ro+rd*t);m=min(m,d);if(d<.0016||t>tm)break;t+=d;}",
    " float cov=d<.0016?1.:1.-smoothstep(0.,px*1.6,m);if(cov<=0.){gl_FragColor=vec4(0.);return;}",
    " vec3 p=ro+rd*t;vec3 n=nor(p);mat3 inv=mat3(uRot[0][0],uRot[1][0],uRot[2][0],uRot[0][1],uRot[1][1],uRot[2][1],uRot[0][2],uRot[1][2],uRot[2][2]);",
    " vec3 N=inv*n,V=inv*rd;vec3 q=refract(rd,n,.74);float th=.04;",
    " for(int i=0;i<18;i++){float s=-map(p+q*th);if(s<.004)break;th+=max(s,.02);}",
    " vec3 pe=p+q*th;vec3 ne=inv*nor(pe);",
    // Luz que entra por detrás y por arriba: cuanto menos grosor, más brilla el color.
    " vec3 sig=-log(clamp(uTint,.012,.985));vec3 tr=exp(-sig*(.12+th*1.55));",
    " float up=dot(N,normalize(vec3(-.4,.75,.5)));float caus=pow(max(dot(ne,normalize(vec3(.38,-.8,-.25))),0.),3.);",
    " float back=.5+.38*smoothstep(-.6,.9,ne.y)+1.15*caus;",
    " vec3 body=tr*back+uTint*(.05+.13*max(up,0.));",
    " vec3 rim=sqrt(uTint);body+=rim*pow(1.-abs(dot(N,V)),1.7)*(.16+.3*smoothstep(.5,-.9,up));",
    " float hit=step(d,.0016);float fr=hit*(.045+.955*pow(1.-max(dot(N,-V),0.),5.));vec3 R=reflect(V,N);",
    " vec3 sR=studio(R);vec3 col=body*(1.-fr*.7)+sR*fr*.6+max(sR-.46,0.)*.17*hit;",
    " float sp=pow(max(dot(N,normalize(vec3(-.42,.72,.95))),0.),90.);col+=sp*.5*hit;",
    " col=mix(col,col*1.12+.02,uGlow);col=col/(1.+max(max(col.r,max(col.g,col.b))-1.,0.)*.7);",
    " col=pow(clamp(col,0.,1.),vec3(.94));gl_FragColor=vec4(col*cov,cov);}"
  ].join("\n");

  function hexToRgb(hex) {
    var n = parseInt(hex.slice(1), 16);
    return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255];
  }

  // Rotación en grados: x inclina, y gira, z ladea.
  function rotation(rx, ry, rz) {
    var k = Math.PI / 180;
    var a = Math.cos(rx * k), b = Math.sin(rx * k);
    var c = Math.cos(ry * k), d = Math.sin(ry * k);
    var e = Math.cos(rz * k), f = Math.sin(rz * k);
    // Matriz inversa (se gira la cámara, no la gomita), por columnas.
    return [
      c * e, -c * f, d,
      a * f + b * d * e, a * e - b * d * f, -b * c,
      b * f - a * d * e, b * e + a * d * f, a * c
    ];
  }

  function compile(gl, type, source) {
    var shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    return shader;
  }

  // Sin tarjeta gráfica el navegador calcula cada píxel con el procesador: el primer cuadro
  // congela la página más de un segundo. Ahí es mejor la imagen fija. El nombre se mira aquí
  // mismo y no sale del navegador.
  function isSoftware(gl) {
    var info = gl.getExtension("WEBGL_debug_renderer_info");
    var name = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
    return /swiftshader|llvmpipe|softpipe|software|basic render/i.test(name);
  }

  function create(canvas) {
    var gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: "low-power" });
    if (!gl || isSoftware(gl)) return null;
    var highp = gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT);
    if (!highp || !highp.precision) return null;
    var uniforms;
    var ready = false;

    function setup() {
      var program = gl.createProgram();
      gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX));
      gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT));
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return false;
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      var a = gl.getAttribLocation(program, "a");
      gl.enableVertexAttribArray(a);
      gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
      uniforms = {};
      ["uRes", "uA", "uB", "uMix", "uTint", "uRot", "uBite", "uGlow"].forEach(function (name) {
        uniforms[name] = gl.getUniformLocation(program, name);
      });
      ready = true;
      return true;
    }
    if (!setup()) return null;
    // El móvil puede retirar el contexto en segundo plano: se rehace al volver.
    canvas.addEventListener("webglcontextlost", function (event) { event.preventDefault(); ready = false; });
    canvas.addEventListener("webglcontextrestored", setup);

    return {
      resize: function (size) {
        size = Math.max(1, Math.round(size));
        if (canvas.width === size) return;
        canvas.width = size;
        canvas.height = size;
      },
      draw: function (s) {
        if (!ready) return false;
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.uniform2f(uniforms.uRes, canvas.width, canvas.height);
        gl.uniform1f(uniforms.uA, SHAPES[s.from]);
        gl.uniform1f(uniforms.uB, SHAPES[s.to || s.from]);
        gl.uniform1f(uniforms.uMix, s.mix || 0);
        gl.uniform3fv(uniforms.uTint, s.tint);
        gl.uniformMatrix3fv(uniforms.uRot, false, rotation(s.rx || 0, s.ry || 0, s.rz || 0));
        gl.uniform3fv(uniforms.uBite, s.bite || [0, 0, 0]);
        gl.uniform1f(uniforms.uGlow, s.glow || 0);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        return true;
      }
    };
  }

  window.CLGomita = { create: create, hexToRgb: hexToRgb };
})();
