(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,48695,a=>{"use strict";var b=a.i(43476),c=a.i(89970),d=a.i(71645),e=a.i(77215),f=a.i(24320),g=a.i(85839),h=a.i(59111),i=a.i(95296),j=a.i(94208),k=a.i(27225),l=a.i(69123),m=a.i(82439);function n({entries:a}){return(0,b.jsx)("ol",{className:m.default.timeline,children:a.map(a=>{let{id:c,title:d,detail:e,href:f}=a,g="venue"in a,i=(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("span",{className:m.default.date,children:g?a.venue:a.when}),(0,b.jsxs)("span",{className:m.default.position,children:[d,e&&(0,b.jsx)("span",{className:m.default.detail,children:e})]}),(0,b.jsx)("span",{className:m.default.place,children:g?a.status:a.place}),f&&(0,b.jsx)("span",{className:m.default.arrow,"aria-hidden":"true",children:"↗"})]});return(0,b.jsx)("li",{"data-arrive":!0,className:!g&&a.minor?m.default.minor:void 0,children:f?f.startsWith("/")?(0,b.jsx)(h.f,{href:f,className:m.default.entry,children:i}):(0,b.jsx)("a",{href:f,className:m.default.entry,target:"_blank",rel:"noreferrer",children:i}):(0,b.jsx)("div",{className:m.default.entry,children:i})},c)})})}var o=a.i(23279),p=a.i(2980),q=a.i(92368),r=a.i(40560);function s(a,b=(0,o.j)(),c=0){a.style.visibility=b>.5?"visible":"hidden",a.style.clipPath=b>.5?`circle(${b}px at ${o.k.x}px ${o.k.y-c}px)`:""}function t(a,b){let c=window.scrollY;if(c<=0)return 0;let d=Math.max(0,b.scrollHeight-innerHeight);if(c+innerHeight>=a.scrollHeight-1)return d;let e=a.querySelectorAll("section,footer"),f=b.querySelectorAll("section,footer"),g=.25*innerHeight,h=0,i=0;for(let a=0;a<e.length;a++){let b=e[a].offsetTop,j=f[a].offsetTop;if(b>c+g)return Math.min(d,Math.max(0,i+(c+g-h)/(b-h)*(j-i)-g));h=b,i=j}return Math.min(d,i+c-h)}function u(){return(0,b.jsx)("div",{className:m.default.nameTrack,children:[0,1].map(a=>(0,b.jsxs)("span",{children:[e.D.name,(0,b.jsx)("span",{children:"—"})]},a))})}function v({front:a,mode:c,hasPortrait:g}){let h=(0,d.useRef)(null),i=(0,d.useRef)(.91),j=(0,l.x)(),{curtains:k}=(0,p.X)();return(0,d.useLayoutEffect)(()=>{let b,d=h.current,e=a.current.querySelector("header"),g=e.querySelector("[data-fade]"),l=d.querySelector(`[data-mode="${c}"]`),n=d.querySelector(`[data-mode]:not([data-mode="${c}"])`),p=d.querySelectorAll(`.${m.default.nameTrack}`),q=matchMedia("(prefers-reduced-motion: reduce)");function r(){let a=g.getBoundingClientRect(),b=e.getBoundingClientRect();d.style.height=`${b.height}px`,d.style.setProperty("--name-y",`${a.top-b.top+.71*a.height}px`),d.style.setProperty("--name-shown","visible");let c=l.getBoundingClientRect();d.style.setProperty("--cutout-size",`${a.width}px ${a.height}px`),d.style.setProperty("--cutout-at",`${a.left-c.left}px ${a.top-c.top}px`)}l.style.clipPath=l.style.visibility="",s(n,0),r();let t=new ResizeObserver(r);t.observe(e),t.observe(g),t.observe(l);let u=j?.direction||1,v=1,w=!1;function x(a,b){let c=j?.velocity??0;c&&(u=c>0?1:-1);let d=1+Math.min(3,Math.abs(c)/8);if(v+=(d-v)*(1-Math.exp(-b/180)),i.current=(i.current+u*v*b/25e3+1)%1,o.k.progress||w){w=o.k.progress>0;let a=(0,o.j)(),{top:b,width:c,height:d}=l.getBoundingClientRect();s(n,k?a-1.5*(0,o.p)(a):a,b);let e=a+(k?.65*Math.min(o.a,a/3):0),f=`a${e} ${e} 0 1 0`;l.style.clipPath=w?`path(evenodd, "M0 0H${c}V${d}H0Z M${o.k.x-e} ${o.k.y-b} ${f} ${2*e} 0 ${f} ${-2*e} 0Z")`:""}let e=`translate3d(${-50*i.current}%,0,0)`;p.forEach(a=>{a.style.transform=e})}let y=!1;function z(){!y||document.hidden||q.matches?(b?.(),b=void 0):b??=(0,f.f)(x,60)}let A=new IntersectionObserver(([a])=>{y=a.intersectionRatio>=.001,z()},{threshold:.001});return A.observe(d),document.addEventListener("visibilitychange",z),q.addEventListener("change",z),()=>{b?.(),A.disconnect(),t.disconnect(),document.removeEventListener("visibilitychange",z),q.removeEventListener("change",z)}},[k,a,j,c]),(0,b.jsxs)("div",{ref:h,className:m.default.nameLayer,"aria-hidden":"true",children:[["creative","useful"].map(a=>(0,b.jsxs)("div",{className:m.default.nameBand,"data-mode":a,children:[(0,b.jsx)("div",{"data-name-enter":!0,children:(0,b.jsx)(u,{})}),"useful"===a&&g&&(0,b.jsx)("div",{className:m.default.cutout,style:{maskImage:`url("${e.K.photo}")`},children:(0,b.jsx)("div",{"data-name-enter":!0,children:(0,b.jsx)(u,{})})})]},a)),(0,b.jsx)("div",{className:m.default.heroShade})]})}var w=a.i(55652),x=a.i(13898),y=a.i(60476),z=a.i(52472),A=a.i(47627),B=a.i(75129),C=a.i(27361);let D=`
${C.M}
attribute vec3 aVertexPosition;
attribute vec2 aTextureCoord;
uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
varying vec2 vUv;

void main() {
  vUv = aTextureCoord;
  gl_Position = uPMatrix * uMVMatrix * vec4(aVertexPosition, 1.0);
}`,E=`
// Byte 128 represents rest exactly. Zero intensity also covers a black clear.
const float rest = 128.0 / 255.0;
vec3 readFlow(sampler2D field, vec2 uv) {
  vec3 sampleValue = texture2D(field, clamp(uv, 0.0, 1.0)).rgb;
  if (sampleValue.b == 0.0) return vec3(0.0);
  return vec3((sampleValue.rg - rest) * 2.0, sampleValue.b);
}`,F=`
${C.M}
uniform sampler2D uFlowTexture;
uniform vec2 uPointer;
uniform vec2 uPointerVelocity;
uniform float uAspect;
uniform float uRadius;
uniform float uDissipation;
uniform float uActive;
// Drawing-buffer size in px. The ping-pong targets are canvas-sized, so the
// flow is stored and read by screen position (both planes share one element).
uniform vec2 uCanvas;
varying vec2 vUv;
${E}

void main() {
  vec2 screenUv = gl_FragCoord.xy / uCanvas;
  vec2 drift = readFlow(uFlowTexture, screenUv).xy;
  vec3 trail = readFlow(uFlowTexture, screenUv - 0.004 * drift);
  float decay = clamp(uDissipation, 0.0, 1.0);
  vec2 velocity = trail.xy * decay;
  // Near rest, ordinary decay can round back to the same byte indefinitely.
  float ink = trail.b * decay;
  if (decay < 1.0) ink = max(0.0, min(ink, trail.b - 1.0 / 255.0));

  vec2 metric = vec2(max(uAspect, 0.001), 1.0);
  vec2 offset = (vUv - uPointer) * metric / max(uRadius, 0.001);
  float brush = 1.0 - smoothstep(0.0, 1.0, length(offset));
  vec2 drag = uPointerVelocity * metric;
  float speed = length(drag);
  float stamp = uActive * brush * smoothstep(0.0, 0.035, speed);

  // Opposite sides of a moving stroke curl in opposite directions.
  offset = clamp(offset, -1.0, 1.0);
  vec2 heading = drag / max(speed, 0.0001);
  float side = dot(offset, vec2(-heading.y, heading.x));
  vec2 curl = vec2(-offset.y, offset.x) * side;
  vec2 stroke = (heading + 1.6 * curl) / metric;
  stroke *= 0.92 / max(1.0, length(stroke));
  velocity = mix(velocity, stroke, stamp);
  ink = mix(ink, 0.96, stamp);

  if (ink < 0.5 / 255.0) velocity = vec2(0.0);
  gl_FragColor = vec4(rest + 0.5 * clamp(velocity, -0.92, 0.92), ink, 1.0);
}`,G=`
${C.M}
attribute vec3 aVertexPosition;
attribute vec2 aTextureCoord;
uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform mat4 planeTextureMatrix;
uniform float uTime;
varying vec2 vUv;
varying vec2 vTextureCoord;

void main() {
  vUv = aTextureCoord;
  vTextureCoord = (planeTextureMatrix * vec4(aTextureCoord, 0.0, 1.0)).xy;
  vec3 pos = aVertexPosition;
  float envelope = (1.0 - pos.x * pos.x) * (1.0 - pos.y * pos.y);
  pos.z += 0.008 * envelope * sin(0.8 * uTime + 1.6 * pos.y);
  gl_Position = uPMatrix * uMVMatrix * vec4(pos, 1.0);
}`,H=`
${B.f}
uniform sampler2D planeTexture;
uniform sampler2D uFlowTexture;
uniform float uAlpha;
uniform float uBottom;
uniform float uTime;
uniform float uStrength;
uniform vec2 uCanvas;
// Pointer in plane UV (y up), how present its light is (0..1), the bottom
// fade height in UV, one rim step in texture UV, and the rim colour.
uniform vec2 uPointer;
uniform float uLight;
uniform float uFade;
uniform vec2 uTexel;
uniform vec3 uRimColor;
varying vec2 vUv;
varying vec2 vTextureCoord;
${E}

void main() {
  // The fixed canvas sits above Experience. Clip to the same edge as the DOM.
  if (gl_FragCoord.y < uBottom) discard;
  vec3 flow = readFlow(uFlowTexture, gl_FragCoord.xy / uCanvas);
  vec2 displacement = flow.xy * flow.z * uStrength;
  vec2 uv = vTextureCoord - displacement;
  vec2 split = displacement * 0.055;
  // The texture is a cut-out with straight (not premultiplied) alpha.
  vec4 col = texture2D(planeTexture, clamp(uv, 0.0, 1.0));
  col.r = texture2D(planeTexture, clamp(uv - split, 0.0, 1.0)).r;
  col.b = texture2D(planeTexture, clamp(uv + split, 0.0, 1.0)).b;
  float a = col.a;

  // Studio light on black: the lower body sinks into the dark, and the
  // pointer, when near, lifts that shadow around itself.
  vec2 toPointer = (uPointer - vUv) * vec2(0.83, 1.0);
  float pool = uLight * (1.0 - smoothstep(0.0, 0.42, length(toPointer)));
  float shade = mix(0.34, 1.0, smoothstep(0.0, 0.62, vUv.y));
  shade = mix(shade, 1.0, 0.75 * pool);
  vec3 rgb = col.rgb * shade;

  // Rim light: silhouette edges that face the light catch the accent. The
  // light sits up and to the left until the pointer takes over.
  vec2 dir = mix(vec2(-0.55, 0.84), normalize(toPointer + vec2(0.0001)), uLight);
  float behind = texture2D(planeTexture, clamp(uv + normalize(dir) * uTexel, 0.0, 1.0)).a;
  float rim = clamp(a - behind, 0.0, 1.0) * smoothstep(0.08, 0.5, vUv.y);
  rgb += uRimColor * rim * (0.22 + 0.5 * uLight);

  float sheen = 0.020 + 0.005 * sin(1.3 * uTime + 6.0 * vUv.y);
  rgb += (1.0 - rgb) * sheen * flow.z * length(flow.xy);

  a *= smoothstep(0.0, max(uFade, 0.0001), vUv.y) * uAlpha;
  gl_FragColor = vec4(rgb * a, a) * revealMask();
}`;function I(a){let b=window.matchMedia("(prefers-reduced-motion: reduce)");return b.addEventListener("change",a),()=>b.removeEventListener("change",a)}let J=[166/255,206/255,1];function K({src:a,srcSet:c,sizes:e,alt:g,className:h,plain:i}){let[k,l]=(0,d.useState)(!1),m=(0,d.useSyncExternalStore)(I,j.d,()=>!0),n=(0,d.useRef)(null),q=(0,d.useRef)(null),{curtains:r,lib:s,failed:t,request:u}=(0,p.X)();return(0,d.useEffect)(()=>{i||m||u()},[i,m,u]),(0,d.useEffect)(()=>{let a,b=n.current,c=q.current;if(i||m||t||!r||!s||!b||!c)return;let d=!1;return Promise.all([b.querySelector("img").decode(),(0,A.S)(r,{vertexShader:D,fragmentShader:F}),(0,A.S)(r,{vertexShader:G,fragmentShader:H})]).then(()=>{d||(a=function({PingPongPlane:a,Plane:b},c,d,e,g){let h=()=>{let a=(0,p.n)();return[z.f.width*a,z.f.height*a]},i={x:.5,y:.5,vx:0,vy:0,active:0,light:0,init:!1},j=d.closest("[data-fade]"),k=d.closest("header").parentElement,l=()=>parseFloat(getComputedStyle(d).getPropertyValue("--portrait-fade"))||0,m=new a(c,e,{sampler:"uFlowTexture",watchScroll:!1,vertexShader:D,fragmentShader:F,uniforms:{pointer:{name:"uPointer",type:"2f",value:[.5,.5]},velocity:{name:"uPointerVelocity",type:"2f",value:[0,0]},aspect:{name:"uAspect",type:"1f",value:1},radius:{name:"uRadius",type:"1f",value:.18},dissipation:{name:"uDissipation",type:"1f",value:.965},active:{name:"uActive",type:"1f",value:0},canvas:{name:"uCanvas",type:"2f",value:h()}}});(0,A.y)(c,d);let n=new b(c,d,{vertexShader:G,fragmentShader:H,widthSegments:16,heightSegments:16,transparent:!0,watchScroll:!1,uniforms:{...(0,w.Q)(1),bottom:{name:"uBottom",type:"1f",value:0},alpha:{name:"uAlpha",type:"1f",value:1},time:{name:"uTime",type:"1f",value:0},strength:{name:"uStrength",type:"1f",value:.035},canvas:{name:"uCanvas",type:"2f",value:h()},pointer:{name:"uPointer",type:"2f",value:[.5,.5]},light:{name:"uLight",type:"1f",value:0},fade:{name:"uFade",type:"1f",value:l()},texel:{name:"uTexel",type:"2f",value:[.006,.005]},rim:{name:"uRimColor",type:"3f",value:J}}});n.onAfterResize(()=>{n.uniforms.fade.value=l()});let q=n.createTexture({sampler:"uFlowTexture",fromTexture:m.getTexture()}),r=!1,s=!1;n.onAfterRender(()=>{r||s||(s=!0,g())});let t=!0,u=(0,f.f)(()=>{let a=o.k.progress>0||"creative"===o.k.front&&k.getBoundingClientRect().bottom>0;a!==t&&((t=a)?c.enableDrawing():(c.disableDrawing(),c.needRender()))},90),v=0,B=0;return m.onRender(()=>{if(r||(v=k.getBoundingClientRect().bottom,m.visible=t&&v>0,!m.visible))return;let a=d.getBoundingClientRect(),b=(x.h.rawX-a.left)/a.width,c=1-(x.h.rawY-a.top)/a.height;i.init||(i.x=b,i.y=c,i.init=!0),i.vx=(0,y.h)(i.vx,b-i.x,.5),i.vy=(0,y.h)(i.vy,c-i.y,.5),i.x=b,i.y=c;let e=b>-.1&&b<1.1&&c>-.1&&c<1.1;i.active=(0,y.h)(i.active,+!!e,.2);let f=b>-.35&&b<1.35&&c>-.25&&c<1.25;if(i.light=(0,y.h)(i.light,f&&x.h.rawX+x.h.rawY>0?1:0,.06),e&&Math.hypot(i.vx,i.vy)>1e-4&&(B=120),0===B){m.visible=!1;return}B--,m.updatePosition();let g=m.uniforms;g.pointer.value=[b,c],g.velocity.value=[i.vx,i.vy],g.aspect.value=a.width/Math.max(1,a.height),g.active.value=i.active;let h=m.getTexture()._size;g.canvas.value=[h.width,h.height]}),n.onRender(()=>{if(n.visible=!r&&v>0&&q._uploaded&&n.textures[0]._uploaded&&(0,w.y)(n,(0,w.W)()),!n.visible)return;n.updatePosition();let a=n.uniforms;a.bottom.value=(z.f.height-v)*(0,p.n)(),a.alpha.value=Number(j?.style.opacity||1),a.time.value=performance.now()/1e3,a.canvas.value=h(),a.pointer.value=[i.x,i.y],a.light.value=i.light;let b=d.getBoundingClientRect();a.texel.value=[5/Math.max(1,b.width),5/Math.max(1,b.height)]}),()=>{r=!0,u(),c.enableDrawing();let a=()=>{n.remove(),m.remove(),c.planes.includes(m)&&c.renderer.removePlane(m)};q._uploaded?a():q.onSourceUploaded(()=>queueMicrotask(a))}}(s,r,b,c,()=>l(!0)))},()=>{}),()=>{d=!0,a?.(),l(!1)}},[r,s,t,i,m]),(0,b.jsxs)("div",{className:`relative ${h??""}`,children:[(0,b.jsx)("div",{ref:q,className:"absolute inset-0","aria-hidden":"true"}),(0,b.jsx)("div",{ref:n,className:"absolute inset-0",children:(0,b.jsx)("img",{src:a,srcSet:c,sizes:e,alt:g,"data-sampler":"planeTexture",crossOrigin:"anonymous",decoding:"async",fetchPriority:"high",className:`h-full w-full object-cover ${k?"opacity-0":""}`})})]})}var L=a.i(44465),M=a.i(97456),N=a.i(38260);let O=`
precision highp float;
attribute vec3 aVertexPosition;
uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform vec4 uMotion;
uniform float uPixel;
varying vec3 vNormal;
varying vec3 vPoint;
varying vec2 vAngles;
varying vec2 vFootprint;

mat2 turn(float a) {
  return mat2(cos(a),sin(a),-sin(a),cos(a));
}

vec3 surface(vec2 uv, float t) {
  float a = uv.x, b = uv.y;
  float ripple = sin(3.0*a+t);
  float axis = 1.5*a + 0.58*sin(2.0*a-t) + t*0.47;
  vec2 section = turn(axis) * (vec2(cos(b),sin(b))*vec2(0.336,0.173));
  float radius = 0.56 + 0.097*ripple + section.x;
  return vec3(radius*vec2(cos(a),sin(a)),section.y + 0.23*cos(3.0*a+t));
}

void main() {
  float t = uMotion.x*0.32;
  vec2 uv = (aVertexPosition.xy+1.0)*3.14159265;
  // Half a turn seals the three half twists at the seam.
  uv.y += 0.5*uv.x;
  vec3 p = surface(uv,t);
  vec3 du = surface(uv+vec2(0.004,0.0),t)-surface(uv-vec2(0.004,0.0),t);
  vec3 dv = surface(uv+vec2(0.0,0.004),t)-surface(uv-vec2(0.0,0.004),t);
  vec3 n = normalize(cross(du,dv));
  mat2 pitch = turn(0.42+0.28*sin(t*0.84)+uMotion.z*0.92);
  mat2 yaw = turn(-0.23+0.3*cos(t)+uMotion.y*0.94);
  mat2 roll = turn(0.42+t*0.29+uMotion.w);
  p.yz = pitch*p.yz;
  n.yz = pitch*n.yz;
  du.yz = pitch*du.yz;
  dv.yz = pitch*dv.yz;
  p.xz = yaw*p.xz;
  n.xz = yaw*n.xz;
  du.xz = yaw*du.xz;
  dv.xz = yaw*dv.xz;
  // Invert the projected tangents to estimate the angle spanned by one
  // screen pixel. This works with GLSL ES 1.00 even without derivatives.
  float area = max(0.0000005,abs(du.x*dv.y-du.y*dv.x));
  vFootprint = 0.008*uPixel*vec2(length(dv.xy),length(du.xy))/area;
  p.xy = roll*p.xy;
  n.xy = roll*n.xy;
  vPoint = p;
  vNormal = n;
  vAngles = uv;
  // Use the host's screen-space projection with a local depth range.
  gl_Position = uPMatrix*uMVMatrix*vec4(p.xy,0.0,1.0);
  gl_Position.z = -0.8*p.z*gl_Position.w;
}`,P=`
${B.f}
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#endif
varying vec3 vNormal;
varying vec3 vPoint;
varying vec2 vAngles;
varying vec2 vFootprint;
uniform float uLight;
float band(float d, float width) {
  float x = d/width;
  return 1.0/(1.0+x*x);
}
void main() {
  float m = revealMask();
  if (m <= 0.0) discard;
  vec3 n = normalize(vNormal);
  vec3 r = reflect(normalize(vec3(vPoint.xy*0.18,-1.0)),n);
  float facing = abs(n.z);
  float edge = pow(1.0-facing,3.0);
  float key = dot(r,vec3(0.32,0.87,0.37)) + 0.16*sin(r.x*4.0);
  float bounce = dot(r,vec3(-0.83,0.43,-0.36));
  vec3 col;
  if (uLight < 0.5) {
    vec3 ink = vec3(0.012,0.017,0.048);
    vec3 blue = vec3(0.025,0.24,0.98);
    vec3 pearl = vec3(0.83,0.94,1.0);
    col = ink + blue*(0.17+0.78*band(key-0.37,0.22));
    col += vec3(0.42,0.11,0.62)*band(key+0.61,0.35);
    col += vec3(0.29,0.73,1.0)*band(key-0.21,0.105);
    col += pearl*(band(key-0.14,0.054)+0.65*band(key-0.81,0.13));
    col += vec3(1.0,0.62,0.76)*(0.77*band(bounce-0.74,0.105)+0.52*band(key+0.77,0.08));
    col += pearl*0.53*edge;
    col *= 0.68+0.36*smoothstep(-0.48,0.28,vPoint.z);
  } else {
    // A pen plot of the same surface on the software side.
    vec2 frequency = vec2(66.0,16.0)/6.2831853;
    vec2 line = abs(fract(vAngles*frequency+0.5)-0.5);
    vec2 footprint = max(vFootprint*frequency,vec2(0.001));
    vec2 ink = 1.0-smoothstep(vec2(0.0),1.05*footprint,line);
    float grid = max(ink.x,ink.y);
    float marker = smoothstep(0.42,0.48,cos(3.0*vAngles.x+vAngles.y*2.0));
    vec3 paper = mix(vec3(0.988,0.957,0.87),vec3(0.38,0.96,0.47),marker);
    col = mix(paper,vec3(0.03),max(grid,smoothstep(0.51,0.75,edge)));
  }
  gl_FragColor = vec4(clamp(col,0.0,1.0)*m,m);
}`;function Q(a){a.uniforms.pixel.value=2/Math.max(1,a.htmlElement.clientWidth*(0,p.n)())}function R({light:a,motion:c}){let e=(0,d.useRef)(null),[f,g]=(0,d.useState)(!1),{failed:h}=(0,p.X)();return(0,A.s)(e,{widthSegments:168,heightSegments:64,vertexShader:O,fragmentShader:P,depthTest:!0,transparent:!0,watchScroll:!1,uniforms:{motion:{name:"uMotion",type:"4f",value:[0,0,0,0]},light:{name:"uLight",type:"1f",value:+a},pixel:{name:"uPixel",type:"1f",value:.003},...(0,w.Q)(1)},onReady:a=>{Q(a),g(!0)},onAfterResize:Q,onRender:b=>{let d=a===(-1===(0,w.W)());if(b.visible=(0,w.y)(b,d?1:-1),!b.visible)return;b.updatePosition();let e=c.pose.current;b.uniforms.motion.value=[e.time,e.x,e.y,e.angle],b.uniforms.light.value=+a}}),(0,b.jsx)("button",{className:m.default.sculpture,ref:e,type:"button","aria-label":"Rotate sculpture",onClick:a=>{let b=c.rotate(),d=a.currentTarget.querySelector("svg");d&&(d.style.transform=`rotate(${b}rad)`)},onPointerMove:a=>{let b=a.currentTarget.getBoundingClientRect();c.point((a.clientX-b.left)/b.width-.5,(a.clientY-b.top)/b.height-.5)},onPointerLeave:()=>c.point(0,0),children:(!f||h)&&(0,b.jsx)("svg",{viewBox:"0 0 400 400",fill:"none",stroke:"currentColor","aria-hidden":"true",children:Array.from({length:52},(a,c)=>(0,b.jsx)("ellipse",{cx:"215",cy:"199",rx:"164",ry:"77",transform:`rotate(${7*c} 200 200)`},c))})})}function S({words:a,index:c,onChange:d}){return(0,b.jsxs)("div",{className:m.default.topics,children:[(0,b.jsxs)("div",{children:[(0,b.jsx)("p",{className:m.default.label,children:"Currently exploring"}),(0,b.jsx)("p",{className:m.default.topic,"aria-live":"polite","aria-atomic":"true",children:(0,b.jsx)("span",{children:a[c]},a[c])})]}),(0,b.jsx)("button",{type:"button","aria-label":"Show another topic",onClick:()=>{d((c+1)%a.length)},children:(0,b.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5","aria-hidden":"true",children:[(0,b.jsx)("path",{d:"M20 12a8 8 0 1 1-2.34-5.66",strokeLinecap:"round"}),(0,b.jsx)("path",{d:"M20 4v4.5h-4.5",strokeLinecap:"round",strokeLinejoin:"round"})]},c)})]})}function T({rows:a,playing:c,onChange:d,headingId:f}){return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsxs)("div",{className:m.default.skillsHeading,children:[(0,b.jsx)("h2",{id:f,children:"Skills"}),(0,b.jsxs)("button",{type:"button",className:m.default.toggle,onClick:()=>d(!c),"aria-pressed":c,"aria-label":"Animate skills",children:[c?"Pause":"Play",(0,b.jsx)("svg",{viewBox:"0 0 16 16",width:"14",height:"14",fill:"currentColor","aria-hidden":"true",children:(0,b.jsx)("path",{d:c?"M3 2h3v12H3zM10 2h3v12h-3z":"M3 1 15 8 3 15z"})})]})]}),(0,b.jsxs)("div",{className:m.default.skills,"data-playing":c,onFocus:()=>{c&&d(!1)},children:[a.map(({group:a,used:c,items:d})=>(0,b.jsxs)("div",{className:m.default.skillRow,children:[(0,b.jsx)("h3",{children:a}),(0,b.jsxs)("div",{children:[(0,b.jsx)("ul",{children:d.map(a=>(0,b.jsx)("li",{children:a},a))}),c.length>0&&(0,b.jsxs)("p",{className:m.default.used,children:["Used in ",c.map((a,d)=>(0,b.jsxs)("span",{children:[d>0&&(d===c.length-1?" and ":", "),(0,b.jsx)(h.f,{href:`/projects/${a}`,children:(0,e.e)(a).title})]},a))]})]})]},a)),c&&(0,b.jsx)("div",{className:m.default.marquee,"aria-hidden":"true",children:a.map(({group:a,items:c})=>(0,b.jsx)("div",{style:{animationDuration:`${Math.max(32,.65*c.join(" ").length)}s`},children:[0,1].map(a=>(0,b.jsx)("div",{children:c.map(a=>(0,b.jsx)("span",{children:a},a))},a))},a))})]})]})}let U=[{label:"GitHub",href:e.D.socials.github},{label:"LinkedIn",href:e.D.socials.linkedin},{label:"LeetCode",href:e.D.socials.leetcode}];a.s(["AboutPage",0,function({hasPortrait:a}){let p,u=(0,d.useRef)(null),w=(0,l.x)(),x=(0,k.o)(a=>a.mode),{start:y,release:z,cancel:A,switchNow:B,front:C,back:D,status:E,color:F}=function(a){let b=(0,l.x)(),c=(0,k.o)(a=>a.hydrated),{start:g,release:h,cancel:i,switchNow:j,reset:m}=(0,r.f)({disabled:!c}),n=(0,d.useRef)(null),p=(0,d.useRef)(null),u=(0,d.useRef)(null);return(0,d.useLayoutEffect)(()=>{let c=n.current,d=p.current,f=o.k.pendingSwap;if(o.k.pendingSwap=!1,o.k.target="back",o.k.front=a,c.style.clipPath=c.style.visibility="",c.scrollTop=0,m(),s(d),(0,q.g)(a),f){let f=t(d,c);b?.resize(),b?b.scrollTo(f,{immediate:!0,force:!0}):window.scrollTo(0,f),u.current&&(u.current.textContent=e.f[a])}},[b,a,m]),(0,d.useEffect)(()=>{let a=!1,b=(0,f.f)(()=>{if(!a&&!o.k.progress)return;a=o.k.progress>0;let b=p.current,c=n.current;c&&b&&(a&&(b.scrollTop=t(c,b)),s(b))},50);return()=>{b(),m()}},[m]),{start:g,release:h,cancel:i,switchNow:j,front:n,back:p,status:u,color:(0,q.l)("creative"===a?"useful":"creative")}}(x),[G,H]=(0,d.useState)(0),[I,J]=(0,d.useState)(!1),O=(p=(0,d.useRef)({x:0,y:0,tx:0,ty:0,time:0,angle:0,target:0}),(0,d.useEffect)(()=>(0,f.f)((a,b)=>{let c=p.current,d=Math.min(.05,b/1e3),e=(0,j.d)(),f=1-Math.exp(-(5*d));c.time=e?0:c.time+d,c.x=e?0:c.x+(c.tx-c.x)*f,c.y=e?0:c.y+(c.ty-c.y)*f,c.angle+=(c.target-c.angle)*(e?1:1-Math.exp(-(3.4*d)))}),[]),{pose:p,rotate:()=>(p.current.target+=.68*Math.PI,p.current.target),point(a,b){p.current.tx=a,p.current.ty=b}});return(0,i.f)(C,!0,x),(0,d.useLayoutEffect)(()=>{w?.scrollTo(0,{immediate:!0,force:!0}),window.scrollTo(0,0),w?.start()},[w]),(0,d.useLayoutEffect)(()=>{let a=k.o.getState();a.hydrate(),a.setStarted();let b=(0,g.p)("/about");if(!u.current||(0,j.d)())return;let d=c.f.timeline({paused:!0});u.current.querySelectorAll("header").forEach(a=>{d.fromTo(a.querySelectorAll("[data-enter]"),{y:(a,b)=>32*!b.hasAttribute("data-fade"),opacity:0},{y:0,opacity:1,duration:1.1,stagger:.08,ease:"power4.out",clearProps:"opacity,transform"},0)}),d.fromTo(u.current.querySelectorAll("[data-name-enter]"),{y:32,opacity:0},{y:0,opacity:1,duration:1.1,ease:"power4.out",clearProps:"opacity,transform"},.24);let e=!0;return Promise.resolve(b).then(()=>{e&&d.play()}),()=>{e=!1,d.revert()}},[]),(0,d.useLayoutEffect)(()=>{let a=u.current,b=C.current.querySelector(`.${m.default.heroViewport}`),c=a.querySelectorAll(`.${m.default.hero}, .${m.default.nameBand}`),d=a.querySelector(`.${m.default.heroShade}`),e=matchMedia("(prefers-reduced-motion: reduce)"),g=0,h=0,i=-1;function j(){let a=e.matches?0:Math.min(g,Math.max(0,(w?.scroll??window.scrollY)-h));if(i===a)return;i=a;let b=`translate3d(0,${.65*a}px,0)`;c.forEach(c=>{c.style.transform=a?b:""}),d.style.opacity=String(.18*a/g)}function k(){h=Math.max(0,(g=Math.max(1,b.offsetHeight))-innerHeight),i=-1,j()}k();let l=new ResizeObserver(k);l.observe(b);let n=(0,f.f)(j,20);return()=>{n(),l.disconnect()}},[C,w,x]),(0,b.jsxs)("main",{ref:u,"data-mode":x,children:[["creative","useful"].map(c=>{let d=c===x,f="useful"===c,g=a=>d?a:`preview-${a}`;return(0,b.jsx)("div",{ref:d?C:D,inert:!d,"aria-hidden":!d,className:d?void 0:m.default.preview,children:(0,b.jsxs)("div",{className:m.default.page,"data-mode":c,children:[(0,b.jsx)("div",{className:m.default.heroViewport,children:(0,b.jsxs)("header",{className:m.default.hero,children:[(0,b.jsxs)("nav",{id:g("overview"),tabIndex:-1,className:m.default.nav,"aria-label":"About navigation",children:[(0,b.jsxs)(h.f,{href:"/",className:m.default.home,children:[(0,b.jsx)("span",{"aria-hidden":"true",children:"←"})," Home"]}),(0,b.jsx)(h.f,{href:e.h[c],children:"Résumé ↗"}),(0,b.jsx)("a",{className:m.default.contactLink,href:`mailto:${e.D.email}`,children:"Email me ↗"})]}),(0,b.jsx)("h1",{className:"sr-only",children:e.D.name}),(0,b.jsx)("div",{className:m.default.location,children:(0,b.jsxs)("div",{"data-enter":!0,children:[(0,b.jsxs)("span",{children:["Based in",(0,b.jsx)("br",{}),"India"]}),(0,b.jsxs)("svg",{"aria-hidden":"true",viewBox:"0 0 32 32",fill:"none",stroke:"currentColor",strokeWidth:"1.35",children:[(0,b.jsx)("circle",{cx:"16",cy:"16",r:"13"}),(0,b.jsx)("ellipse",{cx:"16",cy:"16",rx:"6",ry:"13"}),(0,b.jsx)("path",{d:"M3 16h26M5 9q11 4 22 0M5 23q11-4 22 0"})]})]})}),(0,b.jsx)("p",{className:m.default.kicker,children:(0,b.jsxs)("span",{"data-enter":!0,children:["About ",(0,b.jsx)("span",{"aria-hidden":"true",children:"/"})," ",e.f[c]]})}),(0,b.jsx)("div",{className:m.default.subject,"data-enter":!0,"data-fade":!0,children:a?(0,b.jsx)(K,{src:e.K.photo,srcSet:e.K.photoSet,sizes:"(max-width: 760px) 100vw, 78svh",alt:`Portrait of ${e.D.name}`,className:m.default.portrait,plain:f}):(0,b.jsx)(R,{light:f,motion:O})}),(0,b.jsxs)("div",{className:m.default.intro,children:[(0,b.jsx)("p",{"data-enter":!0,children:"I train language models, build the servers that run them, and measure where both fall short. I’m a final-year computer science student at SRM University AP."}),(0,b.jsx)("div",{"data-enter":!0,children:(0,b.jsx)(S,{words:e.K.thinkingAbout,index:G,onChange:H})})]})]})}),(0,b.jsxs)("section",{tabIndex:-1,id:g("experience"),className:m.default.section,"aria-labelledby":g("experience-heading"),children:[(0,b.jsx)("h2",{"data-arrive":!0,id:g("experience-heading"),children:"Experience"}),(0,b.jsxs)("p",{"data-arrive":!0,className:m.default.work,children:["My projects connect. I trained ",(0,b.jsx)(h.f,{href:"/projects/crucible",children:"Crucible"}),", a language model, from scratch, and built ",(0,b.jsx)(h.f,{href:"/projects/bellows",children:"Bellows"}),", the server that runs it."," ",(0,b.jsx)(h.f,{href:"/projects/nexus",children:"Nexus"})," answers questions from documents and can search with ",(0,b.jsx)(h.f,{href:"/projects/lodestone",children:"Lodestone"}),", my vector database. ",(0,b.jsx)(h.f,{href:"/projects/ledger",children:"Ledger"})," scored real answers from Nexus. In ",(0,b.jsx)(h.f,{href:"/projects/temper",children:"Temper"}),", I tested whether a coding model can learn from its own failures."]}),(0,b.jsx)(n,{entries:e.K.career})]}),[["research","What interests me",e.K.interests],["principles","How I work",e.K.principles]].map(([a,c,d])=>(0,b.jsxs)("section",{tabIndex:-1,id:g(a),className:m.default.section,"aria-labelledby":g(`${a}-heading`),children:[(0,b.jsx)("h2",{"data-arrive":!0,id:g(`${a}-heading`),children:c}),(0,b.jsx)("ul",{className:m.default.ideas,children:d.map(({title:a,text:c,from:d})=>(0,b.jsxs)("li",{"data-arrive":!0,children:[(0,b.jsx)("h3",{children:a}),(0,b.jsx)("p",{children:c}),(0,b.jsx)(h.f,{href:`/projects/${d}`,children:(0,e.e)(d).title})]},a))})]},a)),(0,b.jsxs)("section",{tabIndex:-1,id:g("publications"),className:m.default.section,"aria-labelledby":g("publications-heading"),children:[(0,b.jsx)("h2",{"data-arrive":!0,id:g("publications-heading"),children:"Publications"}),(0,b.jsx)(n,{entries:e.K.publications})]}),(0,b.jsxs)("section",{tabIndex:-1,id:g("education"),className:m.default.section,"aria-labelledby":g("education-heading"),children:[(0,b.jsx)("h2",{"data-arrive":!0,id:g("education-heading"),children:"Education"}),(0,b.jsx)(n,{entries:e.K.education})]}),(0,b.jsx)("section",{tabIndex:-1,id:g("skills"),className:m.default.section,"aria-labelledby":g("skills-heading"),children:(0,b.jsx)(T,{rows:e.K.skills,playing:I,onChange:J,headingId:g("skills-heading")})}),(0,b.jsxs)("footer",{id:g("contact"),tabIndex:-1,className:m.default.footer,children:[(0,b.jsx)("p",{children:e.D.availability}),(0,b.jsxs)("a",{className:m.default.hello,href:`mailto:${e.D.email}`,children:["Say hello ",(0,b.jsx)("span",{"aria-hidden":"true",children:"↗"})]}),(0,b.jsxs)("div",{className:m.default.links,children:[(0,b.jsx)("a",{href:`mailto:${e.D.email}`,children:e.D.email}),U.map(a=>(0,b.jsxs)("a",{href:a.href,target:"_blank",rel:"noreferrer",children:[a.label," ↗"]},a.label)),(0,b.jsx)(h.f,{href:"/",children:"Home"})]})]})]})},c)}),(0,b.jsx)(v,{front:C,mode:x,hasPortrait:a}),(0,b.jsx)(N.f,{color:F}),(0,b.jsxs)("div",{"data-dock":!0,className:m.default.dock,children:[(0,b.jsx)(M.f,{mode:x,onHoldStart:y,onHoldEnd:z,onHoldCancel:A,onActivate:B}),(0,b.jsx)(L.f,{onSection:function(a){let b=document.getElementById(a);b&&(b.focus({preventScroll:!0}),w?w.scrollTo("overview"===a?0:b,{immediate:(0,j.d)()}):"overview"===a?window.scrollTo(0,0):b.scrollIntoView())},mode:x})]}),(0,b.jsx)("p",{ref:E,className:"sr-only","aria-live":"polite"})]})}],48695)},82439,a=>{a.v({arrow:"C4XOnG_arrow",contactLink:"C4XOnG_contactLink",cutout:"C4XOnG_cutout",date:"C4XOnG_date",detail:"C4XOnG_detail",dock:"C4XOnG_dock",entry:"C4XOnG_entry",fadeIn:"C4XOnG_fadeIn",footer:"C4XOnG_footer",hello:"C4XOnG_hello",hero:"C4XOnG_hero",heroShade:"C4XOnG_heroShade",heroViewport:"C4XOnG_heroViewport",home:"C4XOnG_home",ideas:"C4XOnG_ideas",intro:"C4XOnG_intro",kicker:"C4XOnG_kicker",label:"C4XOnG_label",links:"C4XOnG_links",location:"C4XOnG_location",marquee:"C4XOnG_marquee",minor:"C4XOnG_minor",nameBand:"C4XOnG_nameBand",nameLayer:"C4XOnG_nameLayer",nameTrack:"C4XOnG_nameTrack",nav:"C4XOnG_nav",page:"C4XOnG_page",place:"C4XOnG_place",portrait:"C4XOnG_portrait",position:"C4XOnG_position",preview:"C4XOnG_preview",revealTopic:"C4XOnG_revealTopic",rotateIcon:"C4XOnG_rotateIcon",run:"C4XOnG_run",sculpture:"C4XOnG_sculpture",section:"C4XOnG_section",skillRow:"C4XOnG_skillRow",skills:"C4XOnG_skills",skillsHeading:"C4XOnG_skillsHeading",subject:"C4XOnG_subject",toggle:"C4XOnG_toggle",topic:"C4XOnG_topic",topics:"C4XOnG_topics",used:"C4XOnG_used",work:"C4XOnG_work"})}]);