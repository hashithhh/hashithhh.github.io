(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,48695,a=>{"use strict";var b=a.i(43476),c=a.i(89970),d=a.i(71645),e=a.i(77215),f=a.i(55936),g=a.i(97928),h=a.i(24320),i=a.i(85839),j=a.i(59111),k=a.i(95296),l=a.i(94208),m=a.i(92368),n=a.i(27225),o=a.i(69123),p=a.i(16624),q=a.i(82439);function r({entries:a}){return(0,b.jsx)("ol",{className:q.default.timeline,children:a.map(a=>{let{id:c,title:d,detail:e,href:f}=a,g="venue"in a,h=(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("span",{className:q.default.date,children:g?a.venue:a.when}),(0,b.jsxs)("span",{className:q.default.position,children:[d,e&&(0,b.jsx)("span",{className:q.default.detail,children:e})]}),(0,b.jsx)("span",{className:q.default.place,children:g?a.status:a.place}),f&&(0,b.jsx)("span",{className:q.default.arrow,"aria-hidden":"true",children:"↗"})]});return(0,b.jsx)("li",{"data-arrive":!0,className:!g&&a.minor?q.default.minor:void 0,children:f?f.startsWith("/")?(0,b.jsx)(j.f,{href:f,className:q.default.entry,children:h}):(0,b.jsx)("a",{href:f,className:q.default.entry,target:"_blank",rel:"noreferrer",children:h}):(0,b.jsx)("div",{className:q.default.entry,children:h})},c)})})}let s={copied:["Copied ✓","Email address copied"],failed:["Couldn’t copy","Couldn’t copy the email address"]};var t=a.i(16122),u=a.i(23279);let v=(0,b.jsx)("div",{className:q.default.nameTrack,children:[0,1].map(a=>(0,b.jsxs)("span",{children:[e.D.name,(0,b.jsx)("span",{children:"—"})]},a))}),w=(0,d.memo)(function({front:a,mode:c,hasPortrait:f}){let g=(0,d.useRef)(null),i=(0,d.useRef)(.91),j=(0,o.x)();return(0,d.useLayoutEffect)(()=>{let b,d=g.current,e=a.current.querySelector("header"),f=e.querySelector("[data-fade]"),k=d.querySelector(`[data-mode="${c}"]`),l=d.querySelector(`[data-mode]:not([data-mode="${c}"])`),m=d.querySelectorAll(`.${q.default.nameTrack}`),n=matchMedia("(prefers-reduced-motion: reduce)");(0,u.m)(k),(0,u.m)(l);let o="",p=null,r=0;function s(){let a=f.getBoundingClientRect(),b=e.getBoundingClientRect(),c=k.getBoundingClientRect(),g=a.top-b.top+.71*a.height,h=c.top+g-parseFloat(getComputedStyle(k).top),i={height:`${b.height}px`,"--name-y":`${g}px`,"--name-shown":"visible","--cutout-size":`${a.width}px ${a.height}px`,"--cutout-at":`${a.left-c.left}px ${a.top-h}px`};p=null;let j=Object.values(i).join();if(j!==o)for(let[a,b]of(o=j,Object.entries(i)))d.style.setProperty(a,b)}s();let v=new ResizeObserver(s);v.observe(e),v.observe(f),v.observe(k);let w=j?.direction||1,x=1,y=!1;function z(a,b){let c=j?.velocity??0;c&&(w=c>0?1:-1);let d=1+Math.min(3,Math.abs(c)/8);x+=(d-x)*(1-Math.exp(-b/180)),i.current=(i.current+w*x*b/25e3+1)%1,(u.k.progress||y)&&(y=u.k.progress>0,(null===p||r!==t.f.y)&&({top:p}=k.getBoundingClientRect(),r=t.f.y),(0,u.Q)(l,p),(0,u.v)(k,p));let e=`translate3d(${-50*i.current}%,0,0)`;m.forEach(a=>{a.style.transform=e})}let A=!1;function B(){!A||document.hidden||n.matches?(b?.(),b=void 0):b??=(0,h.X)(z,60)}let C=new IntersectionObserver(([a])=>{A=a.intersectionRatio>=.001,B()},{threshold:.001});return C.observe(d),document.addEventListener("visibilitychange",B),n.addEventListener("change",B),()=>{b?.(),C.disconnect(),v.disconnect(),document.removeEventListener("visibilitychange",B),n.removeEventListener("change",B)}},[a,j,c]),(0,b.jsxs)("div",{ref:g,className:q.default.nameLayer,"aria-hidden":"true",children:[["creative","useful"].map(a=>(0,b.jsxs)("div",{className:q.default.nameBand,"data-mode":a,children:[(0,b.jsx)("div",{"data-name-enter":!0,children:v}),"useful"===a&&f&&(0,b.jsx)("div",{className:q.default.cutout,style:{maskImage:`url("${e.K.photo}")`},children:(0,b.jsx)("div",{"data-name-enter":!0,children:v})})]},a)),(0,b.jsx)("div",{className:q.default.heroShade})]})});var x=a.i(55652),y=a.i(13898),z=a.i(60476),A=a.i(52472),B=a.i(2980),C=a.i(42122),D=a.i(47627),E=a.i(75129),F=a.i(27361);let G=`
${F.f}
attribute vec3 aVertexPosition;
attribute vec2 aTextureCoord;
uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
varying vec2 vUv;
void main() {
vUv = aTextureCoord;
gl_Position = uPMatrix * uMVMatrix * vec4(aVertexPosition, 1.0);
}`,H=`
const float rest = 128.0 / 255.0;
vec3 readFlow(sampler2D field, vec2 uv) {
vec3 sampleValue = texture2D(field, clamp(uv, 0.0, 1.0)).rgb;
if (sampleValue.b == 0.0) return vec3(0.0);
return vec3((sampleValue.rg - rest) * 2.0, sampleValue.b);
}`,I=`
${F.f}
uniform sampler2D uFlowTexture;
uniform vec2 uPointer;
uniform vec2 uPointerVelocity;
uniform float uAspect;
uniform float uRadius;
uniform float uDissipation;
uniform float uActive;
uniform vec2 uCanvas;
varying vec2 vUv;
${H}
void main() {
vec2 screenUv = gl_FragCoord.xy / uCanvas;
vec2 drift = readFlow(uFlowTexture, screenUv).xy;
vec3 trail = readFlow(uFlowTexture, screenUv - 0.004 * drift);
float decay = clamp(uDissipation, 0.0, 1.0);
vec2 velocity = trail.xy * decay;
float ink = trail.b * decay;
if (decay < 1.0) ink = max(0.0, min(ink, trail.b - 1.0 / 255.0));
vec2 metric = vec2(max(uAspect, 0.001), 1.0);
vec2 offset = (vUv - uPointer) * metric / max(uRadius, 0.001);
float brush = 1.0 - smoothstep(0.0, 1.0, length(offset));
vec2 drag = uPointerVelocity * metric;
float speed = length(drag);
float stamp = uActive * brush * smoothstep(0.0, 0.035, speed);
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
}`,J=`
${F.f}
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
}`,K=`
${E.f}
uniform sampler2D planeTexture;
uniform sampler2D uFlowTexture;
uniform float uAlpha;
uniform float uBottom;
uniform float uTime;
uniform float uStrength;
uniform vec2 uCanvas;
uniform vec2 uPointer;
uniform float uLight;
uniform float uFade;
uniform vec2 uTexel;
uniform vec3 uRimColor;
varying vec2 vUv;
varying vec2 vTextureCoord;
${H}
void main() {
if (gl_FragCoord.y < uBottom) discard;
vec3 flow = readFlow(uFlowTexture, gl_FragCoord.xy / uCanvas);
vec2 displacement = flow.xy * flow.z * uStrength;
vec2 uv = vTextureCoord - displacement;
vec2 split = displacement * 0.055;
vec4 col = texture2D(planeTexture, clamp(uv, 0.0, 1.0));
col.r = texture2D(planeTexture, clamp(uv - split, 0.0, 1.0)).r;
col.b = texture2D(planeTexture, clamp(uv + split, 0.0, 1.0)).b;
float a = col.a;
vec2 toPointer = (uPointer - vUv) * vec2(0.83, 1.0);
float pool = uLight * (1.0 - smoothstep(0.0, 0.42, length(toPointer)));
float shade = mix(0.34, 1.0, smoothstep(0.0, 0.62, vUv.y));
shade = mix(shade, 1.0, 0.75 * pool);
vec3 rgb = col.rgb * shade;
vec2 dir = mix(vec2(-0.55, 0.84), normalize(toPointer + vec2(0.0001)), uLight);
float behind = texture2D(planeTexture, clamp(uv + normalize(dir) * uTexel, 0.0, 1.0)).a;
float rim = clamp(a - behind, 0.0, 1.0) * smoothstep(0.08, 0.5, vUv.y);
rgb += uRimColor * rim * (0.22 + 0.5 * uLight);
float sheen = 0.020 + 0.005 * sin(1.3 * uTime + 6.0 * vUv.y);
rgb += (1.0 - rgb) * sheen * flow.z * length(flow.xy);
a *= smoothstep(0.0, max(uFade, 0.0001), vUv.y) * uAlpha;
gl_FragColor = vec4(rgb * a, a) * revealMask();
}`;function L(a){let b=window.matchMedia("(prefers-reduced-motion: reduce)");return b.addEventListener("change",a),()=>b.removeEventListener("change",a)}let M=[166/255,206/255,1];function N({src:a,srcSet:c,sizes:e,alt:f,className:g,plain:i}){let[j,k]=(0,d.useState)(!1),m=(0,d.useSyncExternalStore)(L,l.d,()=>!0),n=(0,d.useRef)(null),o=(0,d.useRef)(null),{curtains:q,lib:r,failed:s,request:t}=(0,B.X)();return(0,d.useEffect)(()=>{i||m||t()},[i,m,t]),(0,d.useEffect)(()=>{let a,b=n.current,c=o.current;if(i||m||s||!q||!r||!b||!c)return;let d=!1;return Promise.all([b.querySelector("img").decode(),(0,D.S)(q,{vertexShader:G,fragmentShader:I}),(0,D.S)(q,{vertexShader:J,fragmentShader:K})]).then(()=>{d||(a=function({PingPongPlane:a,Plane:b},c,d,e,f){let g=()=>{let a=(0,B.n)();return[A.f.width*a,A.f.height*a]},i={x:.5,y:.5,vx:0,vy:0,active:0,light:0,init:!1},j=d.closest("[data-fade]"),k=d.closest("header").parentElement,l=()=>parseFloat(getComputedStyle(d).getPropertyValue("--portrait-fade"))||0,m=new a(c,e,{sampler:"uFlowTexture",watchScroll:!1,vertexShader:G,fragmentShader:I,uniforms:{pointer:{name:"uPointer",type:"2f",value:[.5,.5]},velocity:{name:"uPointerVelocity",type:"2f",value:[0,0]},aspect:{name:"uAspect",type:"1f",value:1},radius:{name:"uRadius",type:"1f",value:.18},dissipation:{name:"uDissipation",type:"1f",value:.965},active:{name:"uActive",type:"1f",value:0},canvas:{name:"uCanvas",type:"2f",value:g()}}});(0,D.y)(c,d);let n=new b(c,d,{vertexShader:J,fragmentShader:K,widthSegments:16,heightSegments:16,transparent:!0,watchScroll:!1,uniforms:{...(0,x.Q)(1),bottom:{name:"uBottom",type:"1f",value:0},alpha:{name:"uAlpha",type:"1f",value:1},time:{name:"uTime",type:"1f",value:0},strength:{name:"uStrength",type:"1f",value:.035},canvas:{name:"uCanvas",type:"2f",value:g()},pointer:{name:"uPointer",type:"2f",value:[.5,.5]},light:{name:"uLight",type:"1f",value:0},fade:{name:"uFade",type:"1f",value:l()},texel:{name:"uTexel",type:"2f",value:[.006,.005]},rim:{name:"uRimColor",type:"3f",value:M}}});n.onAfterResize(()=>{n.uniforms.fade.value=l()});let o=n.createTexture({sampler:"uFlowTexture",fromTexture:m.getTexture()}),q=!1,r=!1;n.onAfterRender(()=>{q||r||(r=!0,f())});let s=!0,t=0,v=d.getBoundingClientRect(),w=(0,h.X)(()=>{let a=u.k.progress>0||"creative"===u.k.front;a&&(t=k.getBoundingClientRect().bottom,(a=u.k.progress>0||t>-A.f.above)&&(v=d.getBoundingClientRect())),a!==s&&((s=a)?c.enableDrawing():(c.disableDrawing(),c.needRender()))},90),E=0;return m.onRender(()=>{if(q||(m.visible=s&&t>-A.f.above,!m.visible))return;let a=(y.h.rawX-v.left)/v.width,b=1-(y.h.rawY-v.top)/v.height;i.init||(i.x=a,i.y=b,i.init=!0),i.vx=(0,z.h)(i.vx,a-i.x,.5),i.vy=(0,z.h)(i.vy,b-i.y,.5),i.x=a,i.y=b;let c=a>-.1&&a<1.1&&b>-.1&&b<1.1;i.active=(0,z.h)(i.active,+!!c,.2);let d=a>-.35&&a<1.35&&b>-.25&&b<1.25;if(i.light=(0,z.h)(i.light,d&&y.h.rawX+y.h.rawY>0?1:0,.06),c&&Math.hypot(i.vx,i.vy)>1e-4&&(E=120),0===E){m.visible=!1;return}E--,(0,C.f)(m,v.left,v.top);let e=m.uniforms;e.pointer.value=[a,b],e.velocity.value=[i.vx,i.vy],e.aspect.value=v.width/Math.max(1,v.height),e.active.value=i.active;let f=m.getTexture()._size;e.canvas.value=[f.width,f.height]}),n.onRender(()=>{if(n.visible=!q&&t>-A.f.above&&o._uploaded&&n.textures[0]._uploaded&&(0,x.y)(n,(0,x.W)()),!n.visible)return;(0,C.f)(n,v.left,v.top);let a=n.uniforms;a.bottom.value=p.b.held?0:A.f.fromBottom(t)*(0,B.n)(),a.alpha.value=Number(j?.style.opacity||1),a.time.value=performance.now()/1e3,a.canvas.value=g(),a.pointer.value=[i.x,i.y],a.light.value=i.light,a.texel.value=[5/Math.max(1,v.width),5/Math.max(1,v.height)]}),()=>{q=!0,w(),c.enableDrawing();let a=()=>{n.remove(),m.remove(),c.planes.includes(m)&&c.renderer.removePlane(m)};o._uploaded?a():o.onSourceUploaded(()=>queueMicrotask(a))}}(r,q,b,c,()=>k(!0)))},()=>{}),()=>{d=!0,a?.(),k(!1)}},[q,r,s,i,m]),(0,b.jsxs)("div",{className:`relative ${g??""}`,children:[(0,b.jsx)("div",{ref:o,className:"absolute inset-0","aria-hidden":"true"}),(0,b.jsx)("div",{ref:n,className:"absolute inset-0",children:(0,b.jsx)("img",{src:a,srcSet:c,sizes:e,alt:f,"data-sampler":"planeTexture",crossOrigin:"anonymous",decoding:"async",fetchPriority:"high",className:`h-full w-full object-cover ${j?"opacity-0":""}`})})]})}var O=a.i(44465),P=a.i(97456),Q=a.i(40560);let R=a=>({height:a.scrollHeight,starts:Array.from(a.querySelectorAll("section,footer"),a=>a.offsetTop)});function S(a,b,c){if(a<=0)return 0;let d=Math.max(0,c.height-t.f.height);if(a+t.f.height>=b.height-1)return d;let e=.25*t.f.height,f=0,g=0;for(let h=0;h<b.starts.length;h++){let i=b.starts[h],j=c.starts[h];if(i>a+e)return Math.min(d,Math.max(0,g+(a+e-f)/(i-f)*(j-g)-e));f=i,g=j}return Math.min(d,g+a-f)}let T=`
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
float area = max(0.0000005,abs(du.x*dv.y-du.y*dv.x));
vFootprint = 0.008*uPixel*vec2(length(dv.xy),length(du.xy))/area;
p.xy = roll*p.xy;
n.xy = roll*n.xy;
vPoint = p;
vNormal = n;
vAngles = uv;
gl_Position = uPMatrix*uMVMatrix*vec4(p.xy,0.0,1.0);
gl_Position.z = -0.8*p.z*gl_Position.w;
}`,U=`
${E.f}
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
}`;function V(a){a.uniforms.pixel.value=2/Math.max(1,a.htmlElement.clientWidth*(0,B.n)())}function W({light:a,motion:c}){let e=(0,d.useRef)(null),[f,g]=(0,d.useState)(!1),{failed:h}=(0,B.X)();return(0,D.s)(e,{widthSegments:168,heightSegments:64,vertexShader:T,fragmentShader:U,depthTest:!0,transparent:!0,watchScroll:!1,uniforms:{motion:{name:"uMotion",type:"4f",value:[0,0,0,0]},light:{name:"uLight",type:"1f",value:+a},pixel:{name:"uPixel",type:"1f",value:.003},...(0,x.Q)(1)},onReady:a=>{V(a),g(!0)},onAfterResize:V,onRender:b=>{let d=a===(-1===(0,x.W)());if(b.visible=(0,x.y)(b,d?1:-1),!b.visible)return;b.updatePosition();let e=c.pose.current;b.uniforms.motion.value=[e.time,e.x,e.y,e.angle],b.uniforms.light.value=+a}}),(0,b.jsx)("button",{className:q.default.sculpture,ref:e,type:"button","aria-label":"Rotate sculpture",onClick:a=>{let b=c.rotate(),d=a.currentTarget.querySelector("svg");d&&(d.style.transform=`rotate(${b}rad)`)},onPointerMove:a=>{let b=a.currentTarget.getBoundingClientRect();c.point((a.clientX-b.left)/b.width-.5,(a.clientY-b.top)/b.height-.5)},onPointerLeave:()=>c.point(0,0),children:(!f||h)&&(0,b.jsx)("svg",{viewBox:"0 0 400 400",fill:"none",stroke:"currentColor","aria-hidden":"true",children:Array.from({length:52},(a,c)=>(0,b.jsx)("ellipse",{cx:"215",cy:"199",rx:"164",ry:"77",transform:`rotate(${7*c} 200 200)`},c))})})}function X({headingId:a,...c}){let{playing:d,onChange:e}=c;return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsxs)("div",{className:q.default.skillsHeading,children:[(0,b.jsx)("h2",{id:a,children:"Skills"}),(0,b.jsxs)("button",{type:"button",className:q.default.toggle,onClick:()=>e(!d),"aria-pressed":d,"aria-label":"Animate skills",children:[d?"Pause":"Play",(0,b.jsx)("svg",{viewBox:"0 0 16 16",width:"14",height:"14",fill:"currentColor","aria-hidden":"true",children:(0,b.jsx)("path",{d:d?"M3 2h3v12H3zM10 2h3v12h-3z":"M3 1 15 8 3 15z"})})]})]}),(0,b.jsx)(Y,{...c})]})}let Y=(0,d.memo)(function({rows:a,playing:c,onChange:d}){return(0,b.jsxs)("div",{className:q.default.skills,"data-playing":c,onFocus:()=>{c&&d(!1)},children:[a.map(({group:a,used:c,items:d})=>(0,b.jsxs)("div",{className:q.default.skillRow,children:[(0,b.jsx)("h3",{children:a}),(0,b.jsxs)("div",{children:[(0,b.jsx)("ul",{children:d.map(a=>(0,b.jsx)("li",{children:a},a))}),c.length>0&&(0,b.jsxs)("p",{className:q.default.used,children:["Used in ",c.map((a,d)=>(0,b.jsxs)("span",{children:[d>0&&(d===c.length-1?" and ":", "),(0,b.jsx)(j.f,{href:`/projects/${a}`,children:(0,e.e)(a).title})]},a))]})]})]},a)),c&&(0,b.jsx)("div",{className:q.default.marquee,"aria-hidden":"true",children:a.map(({group:a,items:c})=>(0,b.jsx)("div",{style:{animationDuration:`${Math.max(32,.65*c.join(" ").length)}s`},children:[0,1].map(a=>(0,b.jsx)("div",{children:c.map(a=>(0,b.jsx)("span",{children:a},a))},a))},a))})]})}),Z=[{label:"GitHub",href:e.D.socials.github},{label:"LinkedIn",href:e.D.socials.linkedin},{label:"LeetCode",href:e.D.socials.leetcode}],$=["experience","publications","education","skills","contact"],_=Object.fromEntries(["creative","useful"].map(a=>[a,{links:(0,b.jsxs)(b.Fragment,{children:[(0,b.jsxs)(j.f,{href:"/",className:q.default.home,children:[(0,b.jsx)("span",{"aria-hidden":"true",children:"←"})," Home"]}),(0,b.jsx)(j.f,{href:e.h[a],children:"Résumé ↗"}),(0,b.jsx)("a",{className:q.default.contactLink,href:`mailto:${e.D.email}`,children:"Email me ↗"})]}),label:(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("h1",{className:"sr-only",children:e.D.name}),(0,b.jsx)("div",{className:q.default.location,children:(0,b.jsxs)("div",{"data-enter":!0,children:[(0,b.jsxs)("span",{children:["Based in",(0,b.jsx)("br",{}),"India"]}),(0,b.jsxs)("svg",{"aria-hidden":"true",viewBox:"0 0 32 32",fill:"none",stroke:"currentColor",strokeWidth:"1.35",children:[(0,b.jsx)("circle",{cx:"16",cy:"16",r:"13"}),(0,b.jsx)("ellipse",{cx:"16",cy:"16",rx:"6",ry:"13"}),(0,b.jsx)("path",{d:"M3 16h26M5 9q11 4 22 0M5 23q11-4 22 0"})]})]})}),(0,b.jsx)("p",{className:q.default.kicker,children:(0,b.jsxs)("span",{"data-enter":!0,children:["About ",(0,b.jsx)("span",{"aria-hidden":"true",children:"/"})," ",e.f[a]]})})]}),portrait:(0,b.jsx)(N,{src:e.K.photo,srcSet:e.K.photoSet,sizes:"(max-width: 760px) 100vw, 78svh",alt:`Portrait of ${e.D.name}`,className:q.default.portrait,plain:"useful"===a}),intro:(0,b.jsx)("div",{className:q.default.intro,children:e.K.intro[a].map(a=>(0,b.jsx)("p",{"data-enter":!0,children:a},a))})}])),aa=(0,b.jsxs)("p",{"data-arrive":!0,className:q.default.work,children:["My projects connect. I trained ",(0,b.jsx)(j.f,{href:"/projects/crucible",children:"Crucible"}),", a language model, from scratch, and built ",(0,b.jsx)(j.f,{href:"/projects/bellows",children:"Bellows"}),", the server that runs it."," ",(0,b.jsx)(j.f,{href:"/projects/nexus",children:"Nexus"})," answers questions from documents and can search with ",(0,b.jsx)(j.f,{href:"/projects/lodestone",children:"Lodestone"}),", my vector database. ",(0,b.jsx)(j.f,{href:"/projects/ledger",children:"Ledger"})," scored real answers from Nexus. In ",(0,b.jsx)(j.f,{href:"/projects/temper",children:"Temper"}),", I tested whether a coding model can learn from its own failures."]}),ab=(0,b.jsx)(r,{entries:e.K.career}),ac=(0,b.jsx)(r,{entries:e.K.publications}),ad=(0,b.jsx)(r,{entries:e.K.education}),ae=(0,b.jsxs)(b.Fragment,{children:[(0,b.jsxs)("a",{className:q.default.hello,href:`mailto:${e.D.email}`,children:["Say hello ",(0,b.jsx)("span",{"aria-hidden":"true",children:"↗"})]}),(0,b.jsxs)("div",{className:q.default.links,children:[(0,b.jsxs)("div",{className:q.default.details,children:[(0,b.jsxs)("span",{className:q.default.email,children:[(0,b.jsx)("a",{href:`mailto:${e.D.email}`,children:e.D.email}),(0,b.jsx)(function({email:a,className:c}){let[e,f]=(0,d.useState)(null);return(0,d.useEffect)(()=>{if(!e)return;let a=setTimeout(()=>f(null),2500);return()=>clearTimeout(a)},[e]),(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("button",{type:"button",className:c,onClick:async()=>{try{await navigator.clipboard.writeText(a),f("copied")}catch{f("failed")}},children:e?s[e][0]:(0,b.jsxs)(b.Fragment,{children:["Copy",(0,b.jsx)("span",{className:"sr-only",children:" email address"})]})}),(0,b.jsx)("span",{role:"status",className:"sr-only",children:e&&s[e][1]})]})},{email:e.D.email,className:q.default.copy})]}),(0,b.jsx)("span",{children:e.K.phone})]}),Z.map(a=>(0,b.jsxs)("a",{href:a.href,target:"_blank",rel:"noreferrer",children:[a.label," ↗"]},a.label)),(0,b.jsx)(j.f,{href:"/",children:"Home"})]})]});function af({site:a,...c}){let d=(0,n.o)(b=>(b.hydrated?b.rested:b.mode)===a);return(0,b.jsx)("div",{...c,inert:!d})}function ag({front:a}){let b=(0,n.o)(a=>a.rested);return(0,k.f)(a,null!==b,b),null}let ah=(0,d.memo)(function({site:a,active:c,hasPortrait:d,motion:f,...g}){let h=a=>c?a:`preview-${a}`,i=_[a];return(0,b.jsxs)("div",{className:q.default.page,"data-mode":a,children:[(0,b.jsx)("div",{className:q.default.heroViewport,children:(0,b.jsxs)("header",{className:q.default.hero,children:[(0,b.jsx)("nav",{id:h("overview"),tabIndex:-1,className:q.default.nav,"aria-label":"About navigation",children:i.links}),i.label,(0,b.jsx)("div",{className:q.default.subject,"data-enter":!0,"data-fade":!0,children:d?i.portrait:(0,b.jsx)(W,{light:"useful"===a,motion:f})}),i.intro]})}),(0,b.jsxs)("section",{tabIndex:-1,id:h("experience"),className:q.default.section,"aria-labelledby":h("experience-heading"),children:[(0,b.jsx)("h2",{"data-arrive":!0,id:h("experience-heading"),children:"Experience"}),aa,ab]}),(0,b.jsxs)("section",{tabIndex:-1,id:h("publications"),className:q.default.section,"aria-labelledby":h("publications-heading"),children:[(0,b.jsx)("h2",{"data-arrive":!0,id:h("publications-heading"),children:"Publications"}),ac]}),(0,b.jsxs)("section",{tabIndex:-1,id:h("education"),className:q.default.section,"aria-labelledby":h("education-heading"),children:[(0,b.jsx)("h2",{"data-arrive":!0,id:h("education-heading"),children:"Education"}),ad]}),(0,b.jsx)("section",{tabIndex:-1,id:h("skills"),className:q.default.section,"aria-labelledby":h("skills-heading"),children:(0,b.jsx)(X,{rows:e.K.skills,headingId:h("skills-heading"),...g})}),(0,b.jsxs)("footer",{id:h("contact"),tabIndex:-1,className:q.default.footer,children:[(0,b.jsx)("p",{children:e.D.availability[a]}),ae]})]})});a.s(["AboutPage",0,function({hasPortrait:a}){let j,k=(0,d.useRef)(null),r=(0,o.x)(),s=(0,n.o)(a=>a.mode),{start:v,release:x,cancel:y,switchNow:z,front:A,back:B,status:C}=function(a){let b=(0,o.x)(),c=(0,n.o)(a=>a.hydrated),{start:f,release:g,cancel:i,switchNow:j,reset:k}=(0,Q.f)({disabled:!c}),l=(0,d.useRef)(null),p=(0,d.useRef)(null),q=(0,d.useRef)(null),r=(0,d.useRef)(null);return(0,d.useLayoutEffect)(()=>{let c=l.current,d=p.current,f=u.k.pendingSwap;if(u.k.pendingSwap=!1,u.k.target="back",u.k.front=a,r.current=null,(0,u.m)(c),c.scrollTop=0,k(),(0,u.Q)(d),(0,m.g)(a,a,f),f){let f=S(window.scrollY,R(d),R(c));b?.resize(),b?b.scrollTo(f,{immediate:!0,force:!0}):window.scrollTo(0,f),q.current&&(q.current.textContent=e.f[a])}},[b,a,k]),(0,d.useEffect)(()=>{let a=(0,h.X)(()=>{if(!r.current&&!u.k.progress)return;let a=p.current,b=l.current;if(b&&a){if(u.k.progress){let c=r.current??={from:R(b),to:R(a),y:-1},d=S(t.f.y,c.from,c.to);d!==c.y&&(a.scrollTop=c.y=d)}else r.current=null;(0,u.Q)(a)}},50);return()=>{a(),k()}},[k]),{start:f,release:g,cancel:i,switchNow:j,front:l,back:p,status:q}}(s),[D,E]=(0,d.useState)(!1),F=(j=(0,d.useRef)({x:0,y:0,tx:0,ty:0,time:0,angle:0,target:0}),(0,d.useEffect)(()=>(0,h.X)((a,b)=>{let c=j.current,d=Math.min(.05,b/1e3),e=(0,l.d)(),f=1-Math.exp(-(5*d));c.time=e?0:c.time+d,c.x=e?0:c.x+(c.tx-c.x)*f,c.y=e?0:c.y+(c.ty-c.y)*f,c.angle+=(c.target-c.angle)*(e?1:1-Math.exp(-(3.4*d)))}),[]),(0,d.useMemo)(()=>({pose:j,rotate:()=>(j.current.target+=.68*Math.PI,j.current.target),point(a,b){j.current.tx=a,j.current.ty=b}}),[])),G=(0,d.useRef)(null);(0,d.useLayoutEffect)(()=>{if(G.current??=(0,i.y)("/about"),r?.start(),G.current)return;r?.scrollTo(0,{immediate:!0,force:!0}),window.scrollTo(0,0);let a=location.hash.slice(1);if(!$.includes(a))return;let b=requestAnimationFrame(()=>{let b=document.getElementById(a);r?.resize(),r&&b?r.scrollTo(b,{immediate:!0,force:!0}):b?.scrollIntoView(),b?.focus({preventScroll:!0})});return()=>cancelAnimationFrame(b)},[r]),(0,d.useLayoutEffect)(()=>{let a=n.o.getState();a.hydrate(),a.setStarted(),n.o.setState({rested:n.o.getState().mode});let b=(0,i.p)("/about");if(!k.current||(0,l.d)())return;let d={transform:["translateY(32px)","none"],opacity:[0,1]},e=(0,f.f)(),g=c.f.timeline({paused:!0});k.current.querySelectorAll("header").forEach(a=>a.querySelectorAll("[data-enter]").forEach((a,b)=>{if(!a.hasAttribute("data-fade"))return e.add([a],d,{duration:1100,delay:80*b});g.fromTo(a,{opacity:0},{opacity:1,duration:1.1,ease:"power4.out",clearProps:"opacity"},.08*b)})),e.add(k.current.querySelectorAll("[data-name-enter]"),d,{duration:1100,delay:240});let h=!0;return Promise.resolve(b).then(()=>{h&&(e.play(),g.play())}),()=>{h=!1,e.stop(),g.revert()}},[]),(0,d.useLayoutEffect)(()=>{let a=k.current,b=A.current.querySelector(`.${q.default.heroViewport}`),c=a.querySelectorAll(`.${q.default.hero}, .${q.default.nameBand}`),d=a.querySelector(`.${q.default.heroShade}`),e=matchMedia("(prefers-reduced-motion: reduce)"),f=1,i=0,j=-1,m=[];function n(){let a=e.matches?0:Math.min(f,Math.max(0,(r?.scroll??window.scrollY)-i));if(j===a)return;j=a;let b=`translate3d(0,${.65*a}px,0)`;c.forEach(c=>{c.style.transform=a?b:""}),d.style.opacity=String(.18*a/f)}function o(){m.forEach(a=>a.cancel()),m=[],p.b.wanted=null}function s(){if(i=Math.max(0,(f=Math.max(1,b.offsetHeight))-innerHeight),j=-1,o(),n(),!g.x||!(0,l.w)()||e.matches)return;let a={transform:["translate3d(0,0,0)",`translate3d(0,${.65*f}px,0)`]};(m=Array.from(c,b=>(0,g.t)(b,a,i,i+f))).push((0,g.t)(d,{opacity:[0,.18]},i,i+f)),p.b.wanted={from:i,length:f,share:.65,end:f}}let t=new ResizeObserver(s);t.observe(b),e.addEventListener("change",s);let u=(0,h.X)(()=>{m.length||n()},20);return()=>{u(),o(),t.disconnect(),e.removeEventListener("change",s)}},[A,r,s]);let H=(0,d.useCallback)(a=>{let b=document.getElementById(a);b&&(b.focus({preventScroll:!0}),r?r.scrollTo("overview"===a?0:b,{immediate:(0,l.d)()}):"overview"===a?window.scrollTo(0,0):b.scrollIntoView())},[r]);return(0,b.jsxs)("main",{ref:k,"data-mode":s,children:[["creative","useful"].map(c=>{let d=c===s;return(0,b.jsx)(af,{site:c,ref:d?A:B,"aria-hidden":!d,className:d?m.o[c]:`${m.o[c]} ${q.default.preview}`,children:(0,b.jsx)(ah,{site:c,active:d,hasPortrait:a,motion:F,playing:D,onChange:E})},c)}),(0,b.jsx)(ag,{front:A}),(0,b.jsx)(w,{front:A,mode:s,hasPortrait:a}),(0,b.jsxs)("div",{"data-dock":!0,className:`${m.o[s]} ${q.default.dock}`,children:[(0,b.jsx)(P.f,{mode:s,onHoldStart:v,onHoldEnd:x,onHoldCancel:y,onActivate:z}),(0,b.jsx)(O.f,{onSection:H,mode:s})]}),(0,b.jsx)("p",{ref:C,className:"sr-only","aria-live":"polite"})]})}],48695)},82439,a=>{a.v({arrow:"C4XOnG_arrow",contactLink:"C4XOnG_contactLink",copy:"C4XOnG_copy",cutout:"C4XOnG_cutout",date:"C4XOnG_date",detail:"C4XOnG_detail",details:"C4XOnG_details",dock:"C4XOnG_dock",email:"C4XOnG_email",entry:"C4XOnG_entry",fadeIn:"C4XOnG_fadeIn",footer:"C4XOnG_footer",hello:"C4XOnG_hello",hero:"C4XOnG_hero",heroShade:"C4XOnG_heroShade",heroViewport:"C4XOnG_heroViewport",home:"C4XOnG_home",intro:"C4XOnG_intro",kicker:"C4XOnG_kicker",links:"C4XOnG_links",location:"C4XOnG_location",marquee:"C4XOnG_marquee",minor:"C4XOnG_minor",nameBand:"C4XOnG_nameBand",nameLayer:"C4XOnG_nameLayer",nameTrack:"C4XOnG_nameTrack",nav:"C4XOnG_nav",page:"C4XOnG_page",place:"C4XOnG_place",portrait:"C4XOnG_portrait",position:"C4XOnG_position",preview:"C4XOnG_preview",run:"C4XOnG_run",sculpture:"C4XOnG_sculpture",section:"C4XOnG_section",skillRow:"C4XOnG_skillRow",skills:"C4XOnG_skills",skillsHeading:"C4XOnG_skillsHeading",subject:"C4XOnG_subject",toggle:"C4XOnG_toggle",used:"C4XOnG_used",work:"C4XOnG_work"})}]);