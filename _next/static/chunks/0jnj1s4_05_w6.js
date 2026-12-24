(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,79339,a=>{let b;var c=a.i(91572),d=a.i(27225),e=a.i(23279);let f=a=>`/audio/${a}.mp3`;function g(a){try{a()}catch{}}function h(){g(()=>{d.o.getState().musicOn&&!document.hidden&&window.AudioContext&&((b??=function(){let a,b,c=new AudioContext;function g(a,b=0){let d=c.createGain();return d.gain.value=b,d.connect(a),d}let h=g(c.destination),i={creative:g(h),useful:g(h)},j=new Map;function k(a){let b=j.get(a);if(b)return b;let d=fetch(f(a)).then(a=>{if(!a.ok)throw Error(`Audio unavailable: ${a.status}`);return a.arrayBuffer()}).then(a=>c.decodeAudioData(a)).then(b=>"whoosh"===a?b:function(a){let b=Math.round(.05*a.sampleRate),c=Math.round(.25*a.sampleRate)-b,d=c+40*a.sampleRate;for(let e=0;e<a.numberOfChannels;e++){let f=a.getChannelData(e);for(let a=0;a<b;a++)f[d+a]+=(f[c+a]-f[d+a])*(a/b)}return a}(b));return j.set(a,d),d.catch(()=>j.delete(a)),d}function l(a,b,d){let e=a.gain,f=c.currentTime,g=e.value;e.cancelScheduledValues(f),e.setValueAtTime(g,f),e.linearRampToValueAtTime(b,f+d)}let m=new Set;function n(e,f){a!==e&&d.o.getState().musicOn&&(a=e,k(e).then(d=>{if(a===e&&"closed"!==c.state){if(!m.has(e)){let a=c.createBufferSource();a.buffer=d,a.loop=!0,a.loopStart=.25,a.loopEnd=40.25,a.connect(i[e]);let f=c.currentTime;b??=f,a.start(f,.25+(f-b)%40),m.add(e)}for(let a of(l(i.creative,+("creative"===e),f),l(i.useful,+("useful"===e),f),["creative"===e?"useful":"creative","whoosh"]))k(a).catch(()=>{})}}).catch(()=>{a===e&&(a=void 0)}))}let o=0,p=new Map;function q(a=.4){for(let[b,d]of(o++,p))l(d,0,a),b.stop(c.currentTime+a)}function r(){return d.o.getState().musicOn&&!document.hidden}function s(){let{mode:c,musicOn:e}=d.o.getState();e?r()&&n(c,void 0===b?1.6:.5):a=void 0}return l(h,1,.025),{ctx:c,hold:function(){q(.015);let a=o,{mode:b,hasStarted:f}=d.o.getState();k("whoosh").then(b=>{if(a!==o||"closed"===c.state)return;let d=c.createBufferSource(),e=g(h,1);d.buffer=b,d.connect(e),d.onended=()=>p.delete(d),d.start(),p.set(d,e)}).catch(()=>{}),f&&n("creative"===b?"useful":"creative",e.U)},release:q,sync:s,volume:function(){if(r()){l(h,1,.025),"running"!==c.state&&c.resume().catch(()=>{});return}q(.015),l(h,0,.02);let a=c.createConstantSource();a.onended=()=>{r()||"running"!==c.state||c.suspend().then(()=>{if(r())return c.resume()}).catch(()=>{})},a.start(),a.stop(c.currentTime+.025)},retry:()=>{a||s()}}}()).retry(),"running"!==b.ctx.state&&b.ctx.resume().catch(()=>{}))})}a.s(["X",0,function(a){g(()=>{d.o.getState().musicOn&&!document.hidden&&("hold"===a?b?.hold():(b?.release(),"cancel"===a&&b?.sync()))})},"g",0,function(){let a="portfolio:sound",e=d.o.getState();"on"!==(0,c.V)(a)||e.musicOn||e.toggleMusic();let f=()=>g(()=>{b?.volume(),b?.sync()}),i=d.o.subscribe((d,e)=>{d.musicOn!==e.musicOn?((0,c.P)(a,d.musicOn?"on":"off"),f(),d.musicOn&&h()):(d.mode!==e.mode||d.hasStarted!==e.hasStarted)&&g(()=>b?.sync())}),j=a=>{!a.isTrusted||!d.o.getState().hasStarted||a.target instanceof Element&&a.target.closest("[data-silent]")||h()},k=()=>{b?.ctx.state==="suspended"&&h()};return document.addEventListener("pointerdown",j,!0),document.addEventListener("pointerup",k,!0),document.addEventListener("keydown",j,!0),document.addEventListener("visibilitychange",f),()=>{i(),document.removeEventListener("pointerdown",j,!0),document.removeEventListener("pointerup",k,!0),document.removeEventListener("keydown",j,!0),document.removeEventListener("visibilitychange",f),g(()=>{b?.ctx.close().catch(()=>{})}),b=void 0}},"h",0,function(a){fetch(f(a)).catch(()=>{})},"m",0,h])},1801,a=>{var b=a.i(43476),c=a.i(71645),d=a.i(18566),e=a.i(27225),f=a.i(79339);function g(){let a=null===(0,d.useSelectedLayoutSegment)(),g=(0,e.o)(a=>a.musicOn),h=(0,e.o)(a=>a.hasStarted),i=(0,e.o)(a=>"creative"===a.mode),j=(0,e.o)(a=>a.toggleMusic);return(0,c.useEffect)(f.g,[]),(0,b.jsx)("button",{type:"button","data-silent":!0,"aria-label":"Sound","aria-pressed":g,title:g?"Turn the sound off":"Turn the sound on",className:`sound-control fixed z-[22] grid size-10 place-items-center rounded-full transition-colors hover:bg-current/10 ${a?"top-6":"on-page bottom-6 bg-black/65"} right-4 md:right-6 ${a&&(!h||!i)?"text-black":"text-white"}`,onPointerEnter:()=>{g||(0,f.h)(i?"creative":"useful")},onClick:a=>{a.detail&&a.currentTarget.blur(),j(),g||(0,f.m)()},children:(0,b.jsx)("svg",{width:"24",height:"24",viewBox:"0 0 22 22",stroke:"currentColor",strokeWidth:"1.75",strokeLinecap:"round","aria-hidden":"true",children:[6,12,18,9,14].map((a,c)=>(0,b.jsx)("path",{d:`M${4+3.5*c} ${11-a/2}v${a}`,style:{animationDelay:`${-.37*c}s`}},c))})})}var h=a.i(69123),i=a.i(2980);function j(){let a=(0,c.useRef)(null);return(0,c.useEffect)(()=>{let b=a.current,c=matchMedia("(pointer:fine) and (hover:hover) and (prefers-reduced-motion:no-preference)"),d=document.documentElement,e=()=>{b.hidden=!0,d.classList.remove("custom-pointer")},f=a=>{if(!c.matches||"mouse"!==a.pointerType)return e();b.style.transform=`translate3d(${a.clientX}px,${a.clientY}px,0)`,b.hidden&&(b.hidden=!1,d.classList.add("custom-pointer"))};return window.addEventListener("pointermove",f),window.addEventListener("pointercancel",e),window.addEventListener("blur",e),d.addEventListener("pointerleave",e),c.addEventListener("change",e),()=>{e(),window.removeEventListener("pointermove",f),window.removeEventListener("pointercancel",e),window.removeEventListener("blur",e),d.removeEventListener("pointerleave",e),c.removeEventListener("change",e)}},[]),(0,b.jsx)("div",{ref:a,hidden:!0,"aria-hidden":"true",className:"pointer-dot"})}var k=a.i(47627),l=a.i(27361);let m=`
${l.f}
attribute vec3 aVertexPosition;
attribute vec2 aTextureCoord;
uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
varying vec2 vUv;
void main() {
gl_Position = uPMatrix * uMVMatrix * vec4(aVertexPosition, 1.0);
vUv = aTextureCoord;
}`;var n=a.i(92783),o=a.i(79719),p=a.i(55652),q=a.i(94208),r=a.i(13898),s=a.i(23279),t=a.i(85839);function u(){let a=(0,c.useRef)(null),d=(0,c.useRef)(null);(0,c.useEffect)(()=>{if(a.current)return(0,t.W)(a.current)},[]);let{curtains:e}=(0,i.X)();return(0,c.useEffect)(()=>()=>(0,t.g)(!1),[e]),(0,k.s)(d,{passive:!0,vertexShader:m,fragmentShader:n.n,transparent:!0,depthTest:!1,watchScroll:!1,renderOrder:-20,uniforms:{res:{name:"uRes",type:"2f",value:[1,1]},center:{name:"uCenter",type:"2f",value:[0,0]},radius:{name:"uRadius",type:"1f",value:0},project:{name:"uProject",type:"1f",value:0},top:{name:"uTop",type:"1f",value:0},home:{name:"uHome",type:"1f",value:0},pointer:{name:"uPointer",type:"2f",value:[0,0]},time:{name:"uTime",type:"1f",value:0},...(0,p.Q)(1)},onRender:a=>{(0,t.g)(!0);let b=innerWidth,c=innerHeight,d=!o.C.active&&!!o.C.hero,e=d?o.C.hero.getBoundingClientRect().top:0,f=(0,q.d)(),g=o.C.radius;if(a.visible=d?e>-c&&e<c:g>.5,!a.visible)return;(0,p.y)(a,(0,p.W)());let h=a.uniforms;h.res.value=[b,c],h.center.value=d?[b/2,c/2]:[o.C.x,c-o.C.y],h.radius.value=d?Math.hypot(b,c):g,h.project.value=o.C.project,h.home.value=+(s.k.progress>0&&!o.C.hero),h.top.value=e/c,h.pointer.value=f?[0,0]:[r.h.x,r.h.y],h.time.value=f?0:performance.now()/1e3}}),(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("div",{ref:d,className:"pointer-events-none fixed inset-0","aria-hidden":"true"}),(0,b.jsx)("div",{ref:a,className:"pointer-events-none invisible fixed inset-0 z-[60] opacity-0","aria-hidden":"true"})]})}a.s(["Providers",0,function({children:a}){return(0,c.useEffect)(()=>(0,r.T)(),[]),(0,b.jsxs)(h.y,{children:[(0,b.jsxs)(i.M,{children:[a,(0,b.jsx)(u,{})]}),(0,b.jsx)(g,{}),(0,b.jsx)(j,{})]})}],1801)},55652,a=>{var b=a.i(23279),c=a.i(52472);a.s(["Q",0,a=>({reveal:{name:"uReveal",type:"3f",value:[0,0,0]},revealSide:{name:"uRevealSide",type:"1f",value:a},dpr:{name:"uDpr",type:"1f",value:1}}),"W",0,()=>"creative"===b.k.front?1:-1,"y",0,function(a,d){let e=(0,b.j)();return a.uniforms.reveal.value=[b.k.x,c.f.height-b.k.y,e],a.uniforms.revealSide.value=d,a.uniforms.dpr.value=a.renderer.pixelRatio,1===d||e>.5}])},13898,a=>{var b=a.i(89970),c=a.i(94208);let d=a=>Math.max(-.8,Math.min(.8,a)),e={x:0,y:0,rawX:0,rawY:0},f=!1;a.s(["T",0,function(){if(f)return()=>{};f=!0;let a=b.f.quickTo(e,"x",{duration:.5,ease:"power2.out"}),g=b.f.quickTo(e,"y",{duration:.5,ease:"power2.out"}),h=b=>{e.rawX=b.clientX,e.rawY=b.clientY,a(b.clientX/window.innerWidth*2-1),g(-(b.clientY/window.innerHeight*2)+1)};window.addEventListener("pointermove",h,{passive:!0});let i=function(a,b){if(!matchMedia("(pointer: coarse)").matches||!("DeviceOrientationEvent"in window))return()=>{};let e=!1,f,g=0,h=({beta:e,gamma:h})=>{if(null===e||null===h||document.hidden||(0,c.d)())return;let i=screen.orientation?.angle??0,[j,k]=90===i?[e,-h]:270===i?[-e,h]:[h,e];(void 0===f||Math.abs(j-f)>60||Math.abs(k-g)>60)&&([f,g]=[j,k]),f+=(j-f)*.012,g+=(k-g)*.012,a(d((j-f)/26)),b(d((g-k)/26))},i=()=>{e||window.addEventListener("deviceorientation",h)};return"requestPermission"in DeviceOrientationEvent?navigator.permissions?.query({name:"gyroscope"}).then(({state:a})=>{"granted"===a&&i()},()=>{}):i(),()=>{e=!0,window.removeEventListener("deviceorientation",h)}}(a,g);return()=>{i(),window.removeEventListener("pointermove",h),f=!1}},"h",0,e],13898)},92783,a=>{let b=`
vec3 glow(float heat) {
vec3 c = mix(vec3(0.0), vec3(0.24, 0.030, 0.010), smoothstep(0.0, 0.24, heat));
c = mix(c, vec3(0.98, 0.33, 0.05), smoothstep(0.18, 0.62, heat));
return mix(c, vec3(1.0, 0.90, 0.72), smoothstep(0.6, 1.1, heat));
}
float ramp(float x, float a, float b) { return clamp((x - a) / (b - a), 0.0, 1.0); }
float trainingLoss(float x) {
float y = 7.767 - 0.771 * ramp(x, 0.0, 0.273);
y -= 0.361 * ramp(x, 0.273, 0.346);
y -= 0.773 * ramp(x, 0.346, 0.423);
y -= 1.013 * ramp(x, 0.423, 0.485);
y -= 1.104 * ramp(x, 0.485, 0.546);
y -= 0.768 * ramp(x, 0.546, 0.603);
y -= 0.680 * ramp(x, 0.603, 0.667);
y -= 0.378 * ramp(x, 0.667, 0.728);
y -= 0.197 * ramp(x, 0.728, 0.786);
y -= 0.163 * ramp(x, 0.786, 0.853);
return y - 0.247 * ramp(x, 0.853, 1.0);
}
float extraPasses(float i) {
float d = 8.0 - step(1.0, i) - 2.0*step(2.0, i) - step(5.0, i) - step(11.0, i);
d -= step(18.0, i) + step(38.0, i) + step(65.0, i) + step(158.0, i);
return d - step(188.0, i) - step(195.0, i) - 2.0*step(199.0, i);
}
vec2 gridOf(float kind) {
return kind < 0.5 ? vec2(20.0, 16.0) : kind < 1.5 ? vec2(44.0, 1.0) : vec2(20.0, 10.0);
}
vec2 blockAt(float kind, vec2 cell, float t, float running, float press) {
if (kind < 0.5) {
float slot = mod((cell.y * 20.0 + cell.x) * 137.0 + 41.0, 320.0);
float request = floor(slot / 10.0);
float block = slot - request * 10.0;
float live = smoothstep(request, request + 1.0, running);
float age = fract(t + request * 0.618);
float beat = 0.5 + 0.5 * cos(age * 6.2832 * 16.0);
float heat;
if (block < 8.0) heat = 0.21 + 0.85 * exp(-age * 9.0);
else if (block < 9.0) heat = age < 0.5 ? 0.62 + 0.36 * beat : 0.21 + 0.6 * exp((0.5 - age) * 9.0);
else heat = age < 0.5 ? 0.0 : 0.62 + 0.36 * beat;
heat *= live * smoothstep(1.0, 0.94, age) * (1.0 + 0.7 * press);
return vec2(0.16 + 0.5 * smoothstep(0.0, 0.7, heat), heat);
}
if (kind < 1.5) {
float x = (cell.x + 0.5) / 44.0;
float loss = trainingLoss(x);
float now = fract(t) * 1.5;
float done = smoothstep(x - 0.012, x, now);
float fresh = exp(-max(0.0, now - x) * 16.0) * done;
return vec2(0.10 + 0.52 * loss * mix(0.92, 1.0, done), (0.10 + 0.105 * loss) * (0.55 + 0.45 * done) + 0.6 * fresh);
}
float column = mod(cell.x * 7.0 + cell.y * cell.y * 3.0 + cell.y * 11.0 + 5.0, 20.0);
float extra = extraPasses(column * 10.0 + mod(cell.y * 3.0 + column * column * 7.0, 10.0));
return vec2(0.20 + 0.20 * max(extra, 0.0) + 0.035 * min(extra, 0.0), extra);
}
vec3 blockLight(float kind, float heat, float t, vec2 cell) {
if (kind < 0.5) return glow(heat);
if (kind < 1.5) return glow(heat) * vec3(1.0, 1.12, 1.0);
float sweep = pow(0.5 + 0.5 * cos(0.42 * cell.x + 0.3 * cell.y - 6.2832 * t * 1.6), 10.0);
if (heat > 0.5) return mix(vec3(0.02, 0.22, 0.42), vec3(0.55, 0.93, 1.0), clamp(heat / 6.0, 0.0, 1.0)) * (0.62 + 0.10 * heat + 0.5 * sweep);
return heat < -0.5 ? vec3(0.17, 0.16, 0.15) * (1.0 + sweep) : vec3(0.0);
}
vec3 blockScene(float kind, vec3 eye, vec3 ray, vec3 lamp, float t, float running, float press) {
vec3 color = vec3(0.0);
float top = kind < 0.5 ? 0.72 : kind < 1.5 ? 4.3 : 1.9;
if (ray.y > -0.01) return color;
vec2 grid = gridOf(kind);
float entered = max(0.0, (top - eye.y) / ray.y);
vec3 hit = eye + ray * entered;
vec2 dir = vec2(ray.x < 0.0 ? -1.0 : 1.0, ray.z < 0.0 ? -1.0 : 1.0);
if (kind > 0.5 && ray.z > 0.0) {
entered = max(entered, (-0.01 - eye.z) / ray.z);
hit = eye + ray * entered;
}
vec2 cell = floor(hit.xz);
vec2 inv = 1.0 / max(abs(ray.xz), vec2(1e-4));
for (int i = 0; i < 12; ++i) {
vec2 toFar = (cell + max(dir, 0.0) - eye.xz) * dir * inv;
float leaves = min(toFar.x, toFar.y);
bool inside = cell.x >= 0.0 && cell.y >= 0.0 && cell.x < grid.x && cell.y < grid.y;
vec2 block = inside ? blockAt(kind, cell, t, running, press) : vec2(0.0);
vec3 light = blockLight(kind, block.y, t, cell);
vec2 a = (cell + 0.075 - eye.xz) / ray.xz, b = (cell + 0.925 - eye.xz) / ray.xz;
vec2 near2 = min(a, b), far2 = max(a, b);
float roof = (block.x - eye.y) / ray.y;
float side = max(near2.x, near2.y);
float front = max(side, roof);
if (inside && front < min(far2.x, far2.y) && front >= entered - 0.02) {
vec3 at = eye + ray * front;
if (at.y >= 0.0) {
vec3 normal = roof >= side ? vec3(0.0, 1.0, 0.0)
: near2.x > near2.y ? vec3(-dir.x, 0.0, 0.0) : vec3(0.0, 0.0, -dir.y);
vec3 toLamp = lamp - at;
float reach = 1.0 / (1.0 + 0.055 * dot(toLamp, toLamp));
vec3 l = normalize(toLamp);
float diffuse = max(0.0, dot(normal, l));
float shine = pow(max(0.0, dot(normal, normalize(l - ray))), 42.0);
color = vec3(0.60, 0.68, 0.80) * reach * (0.13 * diffuse + 0.55 * shine);
vec2 q = abs(fract(at.xz) - 0.5);
float rim = smoothstep(0.43, 0.30, max(q.x, q.y));
float wall = kind < 0.5 ? 0.34 + 0.5 * at.y : 0.10 + 0.62 * at.y / max(block.x, 0.2);
return color + light * (normal.y > 0.5 ? 0.74 + 0.26 * rim : wall);
}
}
if (-eye.y / ray.y < leaves) return (kind < 0.5 ? 0.30 : 0.05) * light;
entered = leaves;
if (toFar.x < toFar.y) cell.x += dir.x; else cell.y += dir.y;
}
return color;
}
`;var c=a.i(75129);let d=`
float halo(float d, float width) {
float x = d / width;
return 1.0 / (1.0 + x*x);
}
float scatter(vec2 p) {
vec3 q = fract(p.xyx * vec3(0.1031, 0.1030, 0.0973));
q += dot(q, q.yzx + 33.33);
return fract((q.x + q.y) * q.z);
}
${b}
vec3 crucible(vec2 p, float t) {
vec3 eye = vec3(-3.4, 6.6, -9.4);
vec3 ray = normalize(vec3(p.x, p.y - 0.22, 1.05));
ray.xz = mat2(0.62, -0.785, 0.785, 0.62) * ray.xz;
eye.z *= 0.25; ray.z *= 0.25;
return blockScene(1.0, eye, ray, vec3(-2.0, 7.0, -1.6), t * 0.045, 0.0, 0.0);
}
vec3 temper(vec2 p, float t) {
vec3 eye = vec3(10.0, 9.6, -9.0);
vec3 ray = normalize(vec3(p.x, p.y - 0.78, 1.16));
return blockScene(2.0, eye, ray, vec3(10.0, 6.0, 1.0), t * 0.045, 0.0, 0.0);
}
vec3 bellows(vec2 p, float t) {
vec3 eye = vec3(9.6, 8.6, -3.4);
vec3 ray = normalize(vec3(p.x, p.y - 0.86, 1.02));
return blockScene(0.0, eye, ray, vec3(9.0, 3.4, 6.0), t * 0.16, 16.0, 0.0);
}
float textLine(vec2 p, vec2 origin, float width, float seed) {
float x = p.x - origin.x;
float words = x * 13.0;
float gap = abs(fract(words + 0.31*sin(words*1.7 + seed*9.0)) - 0.5);
float word = 1.0 - smoothstep(0.36, 0.41, gap);
float stop = width * (0.72 + 0.28*scatter(vec2(seed, 4.7)));
float inside = smoothstep(0.0,0.006,x) * (1.0-smoothstep(stop-0.006,stop,x));
return word * inside * (1.0-smoothstep(0.0075,0.0110,abs(p.y-origin.y)));
}
vec3 nexus(vec2 p, float t) {
p.x += 0.05*p.y;
const float ROW = 0.066;
vec3 paper = vec3(0.99,0.95,0.86);
float row = floor(p.y/ROW + 0.5);
float left = textLine(p, vec2(-0.76,row*ROW), 0.60, row+31.0);
float right = textLine(p, vec2(0.17,row*ROW), 0.60, row+77.0);
float sheet = 1.0-smoothstep(0.34,0.47,abs(p.y));
vec3 color = paper * (left*0.30 + right*0.17) * sheet;
for (int i=0; i<3; i++) {
float clock = t*0.55 + float(i)*0.3333;
float turn = floor(clock), life = fract(clock);
float from = floor(scatter(vec2(turn, float(i)+1.3))*11.0)-5.0;
float to = floor(scatter(vec2(turn+5.1, float(i)+8.2))*11.0)-5.0;
float show = smoothstep(0.0,0.10,life) * (1.0-smoothstep(0.82,1.0,life));
float reach = smoothstep(0.08,0.46,life);
float found = smoothstep(0.42,0.52,life);
vec3 verdict = scatter(vec2(turn, float(i)+3.9)) < 0.24
? vec3(1.0,0.30,0.24) : vec3(0.30,1.0,0.45);
vec3 ink = mix(paper, verdict, found);
float a = textLine(p, vec2(-0.76,from*ROW), 0.60, from+31.0);
float b = textLine(p, vec2(0.17,to*ROW), 0.60, to+77.0);
float glowA = halo(p.y-from*ROW,0.017) * smoothstep(-0.82,-0.74,p.x) * (1.0-smoothstep(-0.22,-0.13,p.x));
float glowB = halo(p.y-to*ROW,0.017) * smoothstep(0.11,0.19,p.x) * (1.0-smoothstep(0.70,0.80,p.x));
float u = clamp((p.x+0.15)/0.31, 0.0, 1.0);
float ease = u*u*(3.0-2.0*u);
float slope = (to-from)*ROW*6.0*u*(1.0-u)/0.31;
float d = (p.y - mix(from,to,ease)*ROW) / sqrt(1.0+slope*slope);
float span = step(-0.15,p.x)*step(p.x,0.16)*step(u,reach);
float head = halo(length(vec2(p.x+0.15-reach*0.31,d)),0.012)*(1.0-found);
color += show * (ink*(a*0.95 + glowA*0.16)
+ found*verdict*(b*0.95 + glowB*0.20)
+ span*ink*(halo(d,0.0026)*0.80 + halo(d,0.012)*0.12) + head*vec3(1.0));
}
return color;
}
vec3 ledger(vec2 p, float t) {
p = mat2(0.985,0.174,-0.174,0.985)*p;
const float LANE = 0.058;
const float GATE = 0.20;
vec3 good = vec3(0.30,1.0,0.42), bad = vec3(1.0,0.33,0.25);
float lane = floor(p.y/LANE + 0.5);
float d = p.y - lane*LANE;
float speed = 0.16 + 0.10*scatter(vec2(lane,2.3));
float track = (p.x - t*speed)*4.6 + scatter(vec2(lane,7.7))*9.0;
float id = floor(track), u = fract(track);
float failed = step(0.80, scatter(vec2(id,lane+0.5)));
float size = 0.20 + 0.24*scatter(vec2(id+3.0,lane));
float on = step(0.22, scatter(vec2(id+8.0,lane+2.0)));
float body = (1.0-smoothstep(size-0.03,size,abs(u-0.5))) * (1.0-smoothstep(0.0085,0.0125,abs(d)));
float glow = (1.0-smoothstep(size-0.05,size+0.16,abs(u-0.5))) * halo(d,0.013);
float past = smoothstep(GATE-0.004,GATE+0.004,p.x);
float edge = 1.0-smoothstep(0.31,0.52,abs(p.y));
vec3 waiting = mix(vec3(0.62,0.72,0.64),bad,failed*smoothstep(GATE-0.75,GATE-0.10,p.x));
vec3 color = on*edge*(body+0.30*glow) * mix(waiting*0.62, good*(1.0-failed), past);
float hitTrack = (GATE - t*speed)*4.6 + scatter(vec2(lane,7.7))*9.0;
float hitId = floor(hitTrack);
float hit = step(0.80,scatter(vec2(hitId,lane+0.5))) * step(0.22,scatter(vec2(hitId+8.0,lane+2.0)))
* (1.0-smoothstep(0.18,0.46,abs(fract(hitTrack)-0.5)));
color += edge*hit*bad*(halo(length(vec2(p.x-GATE,d*1.3)),0.017)*1.5 + halo(length(vec2(p.x-GATE,d)),0.055)*0.45);
float wall = halo(p.x-GATE,0.0022)*0.95 + halo(p.x-GATE,0.020)*0.26;
color += edge*good*wall*(0.75+0.25*sin(p.y*42.0-t*3.0));
color += edge*good*0.045*halo(p.x-GATE-0.28,0.32)*past;
return color;
}
vec3 artwork(float project, vec2 p, float time) {
float t = time * 0.58;
if (project < 1.5) return crucible(p,t);
if (project < 2.5) return temper(p,t);
if (project < 3.5) return bellows(p,t);
if (project < 4.5) return nexus(p,t);
return ledger(p,t);
}
`,e=`
${c.f}
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#endif
varying vec2 vUv;
uniform vec2 uRes;
uniform vec2 uCenter;
uniform float uRadius;
uniform float uProject;
uniform float uTime;
uniform float uTop;
uniform float uHome;
uniform vec2 uPointer;
${d}
void main() {
vec2 delta = vUv*uRes-uCenter;
float r = length(delta);
if (r > uRadius*1.13+2.0) discard;
float phi = atan(delta.y,delta.x+0.0001);
float t = uTime;
float warp = 0.052*sin(3.0*phi+1.4*t)+0.035*sin(5.0*phi-1.1*t)+0.016*cos(8.0*phi+2.0*t);
float edge = uRadius*(1.0+warp);
float a = 1.0-smoothstep(edge-1.1,edge+1.1,r);
if (uHome > 0.5) a *= revealMask();
vec2 uv = vUv + vec2(0.0,uTop);
if (a < 0.001 || uv.y < 0.0 || uv.y > 1.0) discard;
float aspect = uRes.x / uRes.y;
float narrow = 1.0 - smoothstep(0.65, 1.45, aspect);
vec2 origin = vec2(mix(0.73, 0.60, narrow), mix(0.71, 0.84, narrow));
vec2 scale = vec2(aspect, 1.0) / (1.0 - 0.42*narrow);
vec2 hero = (uv - origin) * scale;
vec2 focus = vec2(0.0);
float zoom = 1.0 - smoothstep(0.03, 0.68, uRadius / min(uRes.x, uRes.y));
float rim = smoothstep(0.45, 1.0, r / max(edge, 1.0));
vec2 lens = focus + delta / uRes.y * (1.15 + rim * (0.12 + warp));
vec2 p = mix(hero, lens, zoom) - uPointer * 0.022 * scale;
vec3 color = artwork(uProject, p, t);
color *= mix(smoothstep(0.04, 0.45, uv.y), 1.0, zoom);
float words = (1.0 - smoothstep(0.32, 0.56, uv.x)) * (1.0 - smoothstep(0.52, 0.74, uv.y));
color *= 1.0 - 0.82 * words * (1.0 - zoom) * (1.0 - narrow);
float below = 1.0 - smoothstep(430.0, 540.0, uv.y * uRes.y);
color *= 1.0 - 0.6 * below * (1.0 - zoom) * narrow;
color += (scatter(gl_FragCoord.xy)-0.5)*0.012;
gl_FragColor = vec4(clamp(color, 0.0, 1.0) * a, a);
}`;a.s(["i",0,d,"n",0,e],92783)},47627,27361,75129,a=>{var b=a.i(71645),c=a.i(2980);let d=[],e=0;function f(){try{d.shift()?.()}finally{e=d.length?window.setTimeout(f,0):0}}let g=new WeakMap;async function h(a,{vertexShader:b,fragmentShader:c}){let d,e=a.gl,f=e?.getExtension("KHR_parallel_shader_compile");if(!e||!f||!b||!c)return;let i=g.get(e);i||g.set(e,i=new Map);let j=b+c;if(!i.has(j)){let a=e.createProgram();for(let[d,f]of[[e.VERTEX_SHADER,b],[e.FRAGMENT_SHADER,c]]){let b=e.createShader(d);e.shaderSource(b,f),e.compileShader(b),e.attachShader(a,b),e.deleteShader(b)}e.linkProgram(a),i.set(j,new Promise(b=>{let c=()=>{e.isContextLost()||e.getProgramParameter(a,f.COMPLETION_STATUS_KHR)?(e.getProgramParameter(a,e.LINK_STATUS),e.deleteProgram(a),b()):window.setTimeout(c,16)};window.setTimeout(c,16)}))}do d=i.size,await Promise.all(i.values());while(i.size!==d)}function i(a,b){let c=b.querySelector("img[data-sampler]");c&&a.renderer.cache.getTextureFromSource(c)?._bindTexture()}a.s(["S",0,h,"s",0,function(a,g){let{curtains:j,lib:k,request:l}=(0,c.X)(),m=(0,b.useRef)(null),n=(0,b.useRef)(g),{passive:o,near:p}=g;return(0,b.useEffect)(()=>{n.current=g}),(0,b.useEffect)(()=>{o||l()},[o,l]),(0,b.useEffect)(()=>{let b,c=a.current;if(!j||!k||!c)return;let g=!1,l=()=>{},o=()=>{h(j,n.current).then(()=>{g||(d.push(q),e||=window.setTimeout(f,0),l=()=>{let a=d.indexOf(q);a>=0&&d.splice(a,1)})})},q=()=>{if(!j.gl||j.gl.isContextLost())return;let a={...n.current};for(let b of["passive","near","onReady","onRender","onAfterResize"])delete a[b];i(j,c);let b=new k.Plane(j,c,a);m.current=b,b.onReady(()=>n.current.onReady?.(b)).onRender(()=>n.current.onRender?.(b)).onAfterResize(()=>n.current.onAfterResize?.(b))};return p?(b=new IntersectionObserver(([a])=>{a.isIntersecting&&(b.disconnect(),o())},{rootMargin:"100% 200%"})).observe(c):o(),()=>{g=!0,b?.disconnect(),l(),m.current?.remove(),m.current=null}},[j,k,p,a]),m},"y",0,i],47627);var j=a.i(23279);let k="precision mediump float;";a.s(["f",0,k],27361);let l=`
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
${k}
#endif
uniform vec3 uReveal;
uniform float uRevealSide;
uniform float uDpr;
float revealMask() {
if (uReveal.z <= 0.5) return step(0.0, uRevealSide);
vec2 delta = gl_FragCoord.xy / uDpr - uReveal.xy;
#ifdef GL_FRAGMENT_PRECISION_HIGH
float radius = length(delta);
#else
float scale = max(1.0, max(abs(delta.x), abs(delta.y)));
float radius = scale * length(delta / scale);
#endif
float outside = clamp(1.0 + (radius / uReveal.z - 1.0) / float(${j.E}), 0.0, 1.0);
return uRevealSide > 0.0 ? outside : 1.0 - outside;
}
${k}
`;a.s(["f",0,l],75129)}]);})()