(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,(()=>{"use strict";return[79339,a=>{let b;var c=a.i(91572),d=a.i(27225),e=a.i(23279);let f=2*Math.PI,g=[[38,57,62,65],[34,58,62,65],[41,57,60,65],[36,55,60,62]];function h(a,b){for(let c=0;c<a.length;c++)b=Math.imul(b,1664525)+0x3c6ef35f>>>0,a[c]=b/0x80000000-1}function i(a,b){let c=0;for(let b=0;b<a.numberOfChannels;b++)for(let d of a.getChannelData(b))c=Math.max(c,Math.abs(d));if(!c)return;let d=b/c;for(let b=0;b<a.numberOfChannels;b++){let c=a.getChannelData(b);for(let a=0;a<c.length;a++)c[a]*=d}}function j(a){try{a()}catch{}}function k(){j(()=>{d.o.getState().musicOn&&!document.hidden&&window.AudioContext&&((b??=function(){let a,b,c,j=new AudioContext;function k(a,b=0){let c=j.createGain();return c.gain.value=b,c.connect(a),c}let l=k(j.destination),m={creative:k(l),useful:k(l)},n=new Map;function o(a,b,c){let d=a.gain,e=j.currentTime,f=d.value;d.cancelScheduledValues(e),d.setValueAtTime(f,e),d.linearRampToValueAtTime(b,e+c)}let p=new Set;function q(c,e){a!==c&&d.o.getState().musicOn&&(a=c,(function(a){let b=n.get(a);if(b)return b;let c=async function(a){let b=new OfflineAudioContext(2,416e3,32e3),c=b.createBufferSource();c.buffer=function(a,b){let c=a.createBuffer(1,384e3,32e3),d=c.getChannelData(0),e="useful"===b,h=new Float32Array(65536);for(let a=0;a<65536;a++)h[a]=Math.sin(f*a/65536);function i(a,b,c,f=!1){let g=0x1b80000*2**((a-69)/12)/32e3,j=(f?1.5:4)*32e3,k=Math.round(32e3*b),l=0;for(let a=0;a<j;a++){let b,i=a/32e3,m=a*g;if(f){let c=Math.exp(-4*i);b=(h[65535&m]+.32*c*h[2*m&65535])*(c*Math.min(1,60*i,(j-a)/1600))}else{let a=h[65535&m]+.52*h[1.003*m&65535]+.18*h[2*m&65535],c=(e?.13:.035)+.06*h[65536*i/8&65535];l+=c*(a-l),b=l*Math.min(1,i,4-i)}d[(k+a)%384e3]+=b*c}}return g.forEach(([a,b,c,d],f)=>{let g=3*f;for(let f of(i(a,g,e?.24:.55),[b,c,d]))i(f,g,e?.28:.65);e&&(f%2?[c,b,d,c]:[b,d,c,b]).forEach((a,b)=>{i(a+12,g+.75*[0,1.5,2,3.5][b],b?.7:1,!0)})}),c}(b,a);let d=b.createConvolver();d.normalize=!1,d.buffer=function(a){let b=a.createBuffer(2,32e3,32e3);for(let a=0;a<2;a++){let c=b.getChannelData(a);h(c,4567+a);for(let a=1;a<32e3;a++)c[a]*=.012*Math.exp(-7*a/32e3);c[0]=1}return b}(b),c.connect(d).connect(b.destination),c.start();let e=await b.startRendering(),j=b.createBuffer(2,384e3,32e3);for(let a=0;a<2;a++){let b=e.getChannelData(a),c=j.getChannelData(a);c.set(b.subarray(0,384e3));for(let a=0;a<32e3;a++)c[a]+=b[384e3+a]}return i(j,.14),j}(a);return n.set(a,c),c.catch(()=>n.delete(a)),c})(c).then(d=>{if(a===c&&"closed"!==j.state){if(!p.has(c)){let a=j.createBufferSource();a.buffer=d,a.loop=!0,a.connect(m[c]);let e=j.currentTime;b??=e,a.start(e,(e-b)%d.duration),p.add(c)}o(m.creative,+("creative"===c),e),o(m.useful,+("useful"===c),e)}}).catch(()=>{a===c&&(a=void 0)}))}let r=new Map;function s(a=.4){for(let[b,c]of r)o(c,0,a),b.stop(j.currentTime+a)}function t(){return d.o.getState().musicOn&&!document.hidden}function u(){let{mode:c,musicOn:e}=d.o.getState();e?t()&&q(c,void 0===b?.03:.5):a=void 0}return o(l,1,.025),{ctx:j,hold:function(){s(.015);let{mode:a,hasStarted:b}=d.o.getState(),f=j.createBufferSource(),g=k(l,1);f.buffer=c??=function(a){let b=a.createBuffer(1,32e3,32e3),c=b.getChannelData(0);h(c,193);let d=0,e=0,f=0;for(let a=0;a<32e3;a++){let b=Math.sin(Math.PI*a/32e3);d+=(.06+.22*b)*(c[a]-d),e+=.045*(d-e),f+=.24*(d-e-f),c[a]=f*b*b}return i(b,.1),b}(j),f.connect(g),f.onended=()=>r.delete(f),f.start(),r.set(f,g),b&&q("creative"===a?"useful":"creative",e.U)},release:s,sync:u,volume:function(){if(t()){o(l,1,.025),"running"!==j.state&&j.resume().catch(()=>{});return}s(.015),o(l,0,.02);let a=j.createConstantSource();a.onended=()=>{t()||"running"!==j.state||j.suspend().then(()=>{if(t())return j.resume()}).catch(()=>{})},a.start(),a.stop(j.currentTime+.025)},retry:()=>{a||u()}}}()).retry(),"running"!==b.ctx.state&&b.ctx.resume().catch(()=>{}))})}a.s(["X",0,function(a){j(()=>{d.o.getState().musicOn&&!document.hidden&&("hold"===a?b?.hold():(b?.release(),"cancel"===a&&b?.sync()))})},"g",0,function(){let a="portfolio:sound",e=d.o.getState();"on"!==(0,c.V)(a)||e.musicOn||e.toggleMusic();let f=()=>j(()=>{b?.volume(),b?.sync()}),g=d.o.subscribe((d,e)=>{d.musicOn!==e.musicOn?((0,c.P)(a,d.musicOn?"on":"off"),f(),d.musicOn&&k()):(d.mode!==e.mode||d.hasStarted!==e.hasStarted)&&j(()=>b?.sync())}),h=a=>{!a.isTrusted||!d.o.getState().hasStarted||a.target instanceof Element&&a.target.closest("[data-silent]")||k()},i=()=>{b?.ctx.state==="suspended"&&k()};return document.addEventListener("pointerdown",h,!0),document.addEventListener("pointerup",i,!0),document.addEventListener("keydown",h,!0),document.addEventListener("visibilitychange",f),()=>{g(),document.removeEventListener("pointerdown",h,!0),document.removeEventListener("pointerup",i,!0),document.removeEventListener("keydown",h,!0),document.removeEventListener("visibilitychange",f),j(()=>{b?.ctx.close().catch(()=>{})}),b=void 0}},"m",0,k],79339)},55652,a=>{var b=a.i(23279);a.s(["Q",0,a=>({reveal:{name:"uReveal",type:"3f",value:[0,0,0]},revealSide:{name:"uRevealSide",type:"1f",value:a},dpr:{name:"uDpr",type:"1f",value:1}}),"W",0,()=>"creative"===b.l.front?1:-1,"y",0,function(a,c){let d=(0,b.j)();return a.uniforms.reveal.value=[b.l.x,window.innerHeight-b.l.y,d],a.uniforms.revealSide.value=c,a.uniforms.dpr.value=a.renderer.pixelRatio,1===c||d>.5}])},13898,a=>{var b=a.i(89970);let c={x:0,y:0,rawX:0,rawY:0},d=!1;a.s(["T",0,function(){if(d)return()=>{};d=!0;let a=b.f.quickTo(c,"x",{duration:.5,ease:"power2.out"}),e=b.f.quickTo(c,"y",{duration:.5,ease:"power2.out"}),f=b=>{c.rawX=b.clientX,c.rawY=b.clientY,a(b.clientX/window.innerWidth*2-1),e(-(b.clientY/window.innerHeight*2)+1)};return window.addEventListener("pointermove",f,{passive:!0}),()=>{window.removeEventListener("pointermove",f),d=!1}},"h",0,c])},85839,a=>{var b=a.i(89970),c=a.i(94208),d=a.i(79719);let e=()=>{},f={phase:"idle",kind:"veil",path:"",gen:0,veil:null,glReady:!1,anims:[],faded:[],waiting:[],timer:0,endFade:e,navigated:!1},g=a=>new URL(a,window.location.href).pathname,h=()=>new Promise(a=>requestAnimationFrame(()=>a()));function i(a,c){f.gen++,f.phase="covering",f.kind=a,f.path=g(c),b.f.set(f.veil,{visibility:"visible",pointerEvents:"auto",opacity:0})}function j(a,b){"covering"===f.phase&&(f.phase="covered",f.navigated=!0,a.push(b,d.C.returning?{scroll:!1}:void 0),f.timer=window.setTimeout(n,4e3))}function k(a,h,k){if("idle"===f.phase){if("/"===location.pathname&&(d.C.scroll=scrollY),(0,c.d)()){var l=a,n=h;return document.startViewTransition?(f.gen++,f.phase="covered",f.navigated=!0,f.kind="fade",f.path=g(n),document.startViewTransition(()=>new Promise(a=>{f.endFade=()=>{window.clearTimeout(f.timer),f.endFade=e,f.phase="idle",a()},l.push(n),f.timer=window.setTimeout(f.endFade,1e3)})),void 0):l.push(n)}if(!f.veil)return a.push(h);if("/#featured-work"===h&&d.C.hero&&f.glReady&&window.scrollY<8){m(),f.faded=[...document.querySelectorAll("[data-project-copy]")],f.anims.push(b.f.to(f.faded,{opacity:0,duration:.34,ease:"power2.out",onComplete:()=>j(a,h)}));return}i("veil",h),b.f.set(f.veil,{backgroundColor:k??getComputedStyle(document.documentElement).backgroundColor}),f.anims.push(b.f.to(f.veil,{opacity:1,duration:.7,ease:"power2.inOut",onComplete:()=>j(a,h)}))}}let l=()=>{let a,b;return 1.15*(a=innerWidth/2,b=innerHeight/2,Math.hypot(Math.max(a,window.innerWidth-a),Math.max(b,window.innerHeight-b)))};function m(){i("blob","/"),Object.assign(d.C,{active:!0,returning:!0,x:innerWidth/2,y:innerHeight/2,radius:l()})}function n(){if("covered"!==f.phase)return;window.clearTimeout(f.timer),f.phase="uncovering","blob"!==f.kind&&b.f.set(f.veil,{pointerEvents:"none"});let a=()=>o();"blob"===f.kind?d.C.returning||!d.C.hero?(d.C.returning&&f.anims.push(b.f.to("[data-leave]",{opacity:1,delay:.38,duration:.64,ease:"power3.out"})),f.anims.push(b.f.to(d.C,{x:innerWidth*d.C.originX,y:innerHeight*d.C.originY,radius:0,duration:1.05,ease:"power3.inOut",onComplete:a}))):f.anims.push(b.f.delayedCall(.42,a)):f.anims.push(b.f.to(f.veil,{opacity:0,duration:.8,ease:"power3.out",onComplete:a}));let c=f.waiting;for(let a of(f.waiting=[],c))a(!0)}function o(){for(let a of f.anims)a.kill();for(let a of(f.anims=[],window.clearTimeout(f.timer),f.phase="idle",d.C.active=d.C.returning=!1,d.C.radius=0,f.faded))a.style.removeProperty("opacity");f.faded=[],f.veil&&b.f.set(f.veil,{opacity:0,visibility:"hidden",pointerEvents:"none"});let a=f.waiting;for(let b of(f.waiting=[],a))b(!1)}function p(){if(f.navigated=!0,"idle"===f.phase){"/"===location.pathname&&d.C.hero&&f.glReady&&f.veil&&!(0,c.d)()&&(m(),f.phase="covered",f.timer=window.setTimeout(n,4e3));return}if("uncovering"===f.phase)return o();if(f.gen++,"fade"===f.kind)return f.endFade();if("covering"===f.phase){for(let a of f.anims)a.kill();f.anims=[],b.f.to(f.faded,{opacity:1,duration:.3,ease:"power2.out"}),f.phase="covered"}n()}a.s(["$",0,function(a,e,g){if("idle"===f.phase){if((0,c.d)()||!f.glReady||!f.veil)return k(a,e);i("blob",e),f.faded=[...document.querySelectorAll("[data-leave]")],Object.assign(d.C,{active:!0,project:g.project,scroll:scrollY,x:g.x,y:g.y,radius:0,originX:g.x/innerWidth,originY:g.y/innerHeight}),f.anims.push(b.f.to(f.faded,{opacity:0,duration:.48,ease:"power2.out"}),b.f.to(d.C,{x:innerWidth/2,y:innerHeight/2,duration:.87,ease:"power3.inOut"}),b.f.to(d.C,{radius:l(),duration:1.08,ease:"power3.inOut",onComplete:()=>{Object.assign(d.C,{x:innerWidth/2,y:innerHeight/2,radius:l()}),j(a,e)}}))}},"O",0,k,"W",0,function(a){return f.veil=a,window.addEventListener("popstate",p),()=>{window.removeEventListener("popstate",p),o(),f.veil=null}},"f",0,()=>"covering"===f.phase||"covered"===f.phase,"g",0,a=>{f.glReady=a},"p",0,function(a){if(!f.navigated)return null;if("covered"!==f.phase||a!==f.path)return Promise.resolve(!1);if("fade"===f.kind)return f.endFade(),Promise.resolve(!1);if(!f.waiting.length){if(d.C.returning){let a=[...document.querySelectorAll("[data-leave]")];f.faded.push(...a),b.f.set(a,{opacity:0})}!async function(a){let b=performance.now()+1200;if(await h(),await h(),a!==f.gen)return;let c=[...document.images].filter(a=>{let b=a.getBoundingClientRect();return b.bottom>0&&b.right>0&&b.top<window.innerHeight&&b.left<window.innerWidth});await Promise.race([Promise.all(c.map(a=>a.decode().catch(e))),new Promise(a=>setTimeout(a,Math.max(0,b-performance.now())))]),await h(),await h(),a===f.gen&&n()}(f.gen)}return new Promise(a=>f.waiting.push(a))}])},11900,a=>{var b=a.i(27361);let c=`
${b.M}
attribute vec3 aVertexPosition;
attribute vec2 aTextureCoord;
uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
varying vec2 vUv;
void main() {
  gl_Position = uPMatrix * uMVMatrix * vec4(aVertexPosition, 1.0);
  vUv = aTextureCoord;
}`,d=`
${b.M}
varying vec2 vUv;
uniform vec2 uRes;      // viewport size, CSS px
uniform vec2 uCenter;   // circle centre, CSS px, y up
uniform float uRadius;  // clear radius, CSS px
uniform float uRim;     // max rim width outside the radius, CSS px
uniform float uBand;    // soft band of the CSS mask, inside the radius, CSS px
uniform float uInner;   // nothing is drawn inside this radius, CSS px
uniform vec3 uColor;    // incoming site's background
uniform float uTime;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float amp = 0.55;
  for (int i = 0; i < 4; i++) {
    v += amp * vnoise(p);
    p = p * 2.03 + 17.0;
    amp *= 0.5;
  }
  return v;
}

void main() {
  if (uRadius <= 0.5) discard;
  vec2 p = vUv * uRes;
  vec2 d = p - uCenter;
  float dist = length(d);
  // Rim grows in with the circle, so a tiny circle is not all rim.
  float rim = uRim * clamp(uRadius / (uRim * 3.0), 0.0, 1.0);
  // fbm stays below 1.04, so nothing is drawn past this.
  if (dist < uInner || dist > uRadius + rim * 1.04 + 1.5) discard;
  float fill = 1.0;
  // The noisy edge lies outside the radius; inside it the disc is solid.
  if (dist > uRadius - 1.0) {
    // Sample noise on a circle so the edge has no seam where the angle wraps.
    vec2 dir = d / max(dist, 0.0001);
    float n = fbm(dir * 2.2 + vec2(uTime * 0.35, -uTime * 0.25));
    float edge = uRadius + rim * n;
    fill = 1.0 - smoothstep(edge - 1.0, edge + 1.0, dist);
  }
  // Fade in over one band from uInner.
  fill *= smoothstep(uInner, uInner + uBand, dist);
  vec2 direction = d/max(dist,1.0);
  float glint = 0.5 + 0.5*sin(dot(direction,vec2(6.0,4.0)) + uTime*1.7);
  float film = (dist-uInner)/max(uBand,1.0);
  float caustic = (film-0.66-0.095*glint)*14.0;
  float edgeLight = (0.17 + 0.43*glint)/(1.0+caustic*caustic);
  vec3 sheen = mix(vec3(0.45,0.68,0.98),vec3(1.0,0.67,0.81),glint);
  vec3 tint = mix(uColor,sheen,edgeLight);
  gl_FragColor = vec4(tint * fill, fill);
}`;a.s(["_",0,c,"z",0,d])},92783,66926,a=>{var b=a.i(27361),c=a.i(75129);let d=`
// Hot metal: dark, deep red, orange, then near white.
vec3 glow(float heat) {
  vec3 c = mix(vec3(0.0), vec3(0.24, 0.030, 0.010), smoothstep(0.0, 0.24, heat));
  c = mix(c, vec3(0.98, 0.33, 0.05), smoothstep(0.18, 0.62, heat));
  return mix(c, vec3(1.0, 0.90, 0.72), smoothstep(0.6, 1.1, heat));
}

float ramp(float x, float a, float b) { return clamp((x - a) / (b - a), 0.0, 1.0); }

// Recorded training loss against log(step), as straight lines between readings.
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

// Extra passes for GRPO, largest first. The counts are the 200 real ones.
float extraPasses(float i) {
  float d = 8.0 - step(1.0, i) - 2.0*step(2.0, i) - step(5.0, i) - step(11.0, i);
  d -= step(18.0, i) + step(38.0, i) + step(65.0, i) + step(158.0, i);
  return d - step(188.0, i) - step(195.0, i) - 2.0*step(199.0, i);
}

vec2 gridOf(float kind) {
  return kind < 0.5 ? vec2(20.0, 16.0) : kind < 1.5 ? vec2(44.0, 1.0) : vec2(20.0, 10.0);
}

// x: height, y: how hot or how strong the block is.
vec2 blockAt(float kind, vec2 cell, float t, float running, float press) {
  if (kind < 0.5) {
    float slot = mod((cell.y * 20.0 + cell.x) * 137.0 + 41.0, 320.0);
    float request = floor(slot / 10.0);
    float block = slot - request * 10.0;
    float live = smoothstep(request, request + 1.0, running);
    float age = fract(t + request * 0.618);
    float beat = 0.5 + 0.5 * cos(age * 6.2832 * 16.0);
    float heat;
    if (block < 8.0) heat = 0.21 + 0.85 * exp(-age * 9.0);          // the prompt, read in one pass
    else if (block < 9.0) heat = age < 0.5 ? 0.62 + 0.36 * beat : 0.21 + 0.6 * exp((0.5 - age) * 9.0);
    else heat = age < 0.5 ? 0.0 : 0.62 + 0.36 * beat;               // taken only once it is needed
    heat *= live * smoothstep(1.0, 0.94, age) * (1.0 + 0.7 * press);
    return vec2(0.16 + 0.5 * smoothstep(0.0, 0.7, heat), heat);
  }
  if (kind < 1.5) {
    float x = (cell.x + 0.5) / 44.0;
    float loss = trainingLoss(x);
    float now = fract(t) * 1.5;                                     // the run, replayed
    float done = smoothstep(x - 0.012, x, now);
    float fresh = exp(-max(0.0, now - x) * 16.0) * done;
    return vec2(0.10 + 0.52 * loss * mix(0.92, 1.0, done), (0.10 + 0.105 * loss) * (0.55 + 0.45 * done) + 0.6 * fresh);
  }
  // Shuffle the sorted problems over the floor. Each one lands exactly once.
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
  // Start beside the row: the rays cross a lot of empty floor before it.
  if (kind > 0.5 && ray.z > 0.0) {
    entered = max(entered, (-0.01 - eye.z) / ray.z);
    hit = eye + ray * entered;
  }
  vec2 cell = floor(hit.xz);
  vec2 inv = 1.0 / max(abs(ray.xz), vec2(1e-4));
  // Walk the blocks the ray crosses between the tallest block and the floor.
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
        // The rim of the lid stays cooler than its middle, like cast metal.
        vec2 q = abs(fract(at.xz) - 0.5);
        float rim = smoothstep(0.43, 0.30, max(q.x, q.y));
        float wall = kind < 0.5 ? 0.34 + 0.5 * at.y : 0.10 + 0.62 * at.y / max(block.x, 0.2);
        return color + light * (normal.y > 0.5 ? 0.74 + 0.26 * rim : wall);
      }
    }
    // Light spilling from a hot block into the gap around it.
    if (-eye.y / ray.y < leaves) return (kind < 0.5 ? 0.30 : 0.05) * light;
    entered = leaves;
    if (toFar.x < toFar.y) cell.x += dir.x; else cell.y += dir.y;
  }
  return color;
}
`,e=`
${b.M}
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#endif
attribute vec3 aVertexPosition;
attribute vec2 aTextureCoord;
uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
varying vec2 vUv;

void main() {
  gl_Position = uPMatrix * uMVMatrix * vec4(aVertexPosition, 1.0);
  vUv = aTextureCoord;
}`,f=`
${c.f}
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#endif
varying vec2 vUv;
uniform vec2 uRes;
uniform float uTime;
uniform float uRunning;
uniform vec2 uMouse;
uniform float uPress;
uniform float uIntro;
uniform float uScroll;
${d}

void main() {
  float alpha = revealMask() * uIntro;
  if (alpha <= 0.0) discard;

  float aspect = uRes.x / max(1.0, uRes.y);
  float narrow = 1.0 - smoothstep(0.6, 1.4, aspect);
  vec2 p = vUv * 2.0 - 1.0;
  p.y -= uScroll;
  float edge = smoothstep(-1.16, -0.98, p.y);
  p.x = p.x * aspect - mix(0.20, 0.0, narrow);

  vec3 eye = vec3(9.4 + uMouse.x * 0.5, 7.4 - uMouse.y * 0.25, -5.6);
  vec3 ray = normalize(vec3(p.x, p.y - mix(0.62, 0.86, narrow), 1.62));
  vec3 lamp = vec3(9.0 + uMouse.x * 8.0, 3.0, 6.5 + uMouse.y * 5.0);
  vec3 color = blockScene(0.0, eye, ray, lamp, uTime, uRunning, uPress);
  // Fade the far and side edges of the pool into the dark.
  vec3 floorAt = eye + ray * (-eye.y / min(ray.y, -0.01));
  float depth = clamp((floorAt.z + 1.0) / 17.0, 0.0, 1.0);
  color *= smoothstep(1.0, 0.55, depth) * smoothstep(-0.6, 1.2, floorAt.z);
  color *= smoothstep(-0.5, 2.5, floorAt.x) * smoothstep(20.6, 16.0, floorAt.x);
  // Keep the words readable: on the left, or on a phone all over but the foot.
  float foot = 1.0 - smoothstep(0.12, 0.24, p.y * 0.5 + 0.5);
  float shade = mix(smoothstep(-0.35, 0.75, p.x / aspect + 0.28), mix(0.22, 0.55, foot), narrow);
  // On a phone held sideways the links reach past the middle.
  shade = min(shade, mix(0.3, 1.0, smoothstep(480.0, 600.0, uRes.y)));
  color *= mix(0.16, 1.0, shade) * edge * alpha;
  gl_FragColor = vec4(color, max(color.r, max(color.g, color.b)));
}`;a.s(["E",0,d,"J",0,e,"L",0,f],66926);let g=`
float halo(float d, float width) {
  float x = d / width;
  return 1.0 / (1.0 + x*x);
}

float scatter(vec2 p) {
  vec3 q = fract(p.xyx * vec3(0.1031, 0.1030, 0.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

${d}
// The recorded training loss of the 26M-parameter run, replayed bar by bar.
vec3 crucible(vec2 p, float t) {
  vec3 eye = vec3(-3.4, 6.6, -9.4);
  vec3 ray = normalize(vec3(p.x, p.y - 0.22, 1.05));
  ray.xz = mat2(0.62, -0.785, 0.785, 0.62) * ray.xz;
  // Each bar is a slab four blocks deep.
  eye.z *= 0.25; ray.z *= 0.25;
  return blockScene(1.0, eye, ray, vec3(-2.0, 7.0, -1.6), t * 0.045, 0.0, 0.0);
}

// 200 unseen problems. Tall and blue: more passes for GRPO than for SFT.
vec3 temper(vec2 p, float t) {
  vec3 eye = vec3(10.0, 9.6, -9.0);
  vec3 ray = normalize(vec3(p.x, p.y - 0.78, 1.16));
  return blockScene(2.0, eye, ray, vec3(10.0, 6.0, 1.0), t * 0.045, 0.0, 0.0);
}

// The same memory pool as the home page, with all 16 seats taken.
vec3 bellows(vec2 p, float t) {
  vec3 eye = vec3(9.6, 8.6, -3.4);
  vec3 ray = normalize(vec3(p.x, p.y - 0.86, 1.02));
  return blockScene(0.0, eye, ray, vec3(9.0, 3.4, 6.0), t * 0.16, 16.0, 0.0);
}

// One line of set type: words of uneven length, and nothing past the margin.
float textLine(vec2 p, vec2 origin, float width, float seed) {
  float x = p.x - origin.x;
  float words = x * 13.0;
  float gap = abs(fract(words + 0.31*sin(words*1.7 + seed*9.0)) - 0.5);
  float word = 1.0 - smoothstep(0.36, 0.41, gap);
  float stop = width * (0.72 + 0.28*scatter(vec2(seed, 4.7)));
  float inside = smoothstep(0.0,0.006,x) * (1.0-smoothstep(stop-0.006,stop,x));
  return word * inside * (1.0-smoothstep(0.0075,0.0110,abs(p.y-origin.y)));
}

// An answer on the left, its source on the right. A check runs down the answer:
// each line finds the source line that decides it, green for yes, red for no.
vec3 nexus(vec2 p, float t) {
  p.x += 0.05*p.y;
  const float ROW = 0.066;
  vec3 paper = vec3(0.99,0.95,0.86);
  float row = floor(p.y/ROW + 0.5);
  float left = textLine(p, vec2(-0.76,row*ROW), 0.60, row+31.0);
  float right = textLine(p, vec2(0.17,row*ROW), 0.60, row+77.0);
  float sheet = 1.0-smoothstep(0.34,0.47,abs(p.y));
  vec3 color = paper * (left*0.30 + right*0.17) * sheet;
  // Three checks are in flight at a time, each on its own line.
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

// Runs stream towards a gate. A run that failed before is stopped there.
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
  // A stopped run flares where it meets the gate.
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
`,h=`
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
${g}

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
  // Frame the same animated scene throughout hover, expansion and return.
  float aspect = uRes.x / uRes.y;
  float narrow = 1.0 - smoothstep(0.65, 1.45, aspect);
  // Phones carry the title, result and buttons below the artwork.
  vec2 origin = vec2(mix(0.73, 0.60, narrow), mix(0.71, 0.84, narrow));
  vec2 scale = vec2(aspect, 1.0) / (1.0 - 0.42*narrow);
  vec2 hero = (uv - origin) * scale;

  // Refraction follows the liquid edge and eases out as the aperture opens.
  vec2 focus = vec2(0.0);
  float zoom = 1.0 - smoothstep(0.03, 0.68, uRadius / min(uRes.x, uRes.y));
  float rim = smoothstep(0.45, 1.0, r / max(edge, 1.0));
  vec2 lens = focus + delta / uRes.y * (1.15 + rim * (0.12 + warp));
  vec2 p = mix(hero, lens, zoom) - uPointer * 0.022 * scale;
  vec3 color = artwork(uProject, p, t);
  color *= mix(smoothstep(0.04, 0.45, uv.y), 1.0, zoom);
  // Keep the title and result readable beside the drawing.
  float words = (1.0 - smoothstep(0.32, 0.56, uv.x)) * (1.0 - smoothstep(0.52, 0.74, uv.y));
  color *= 1.0 - 0.82 * words * (1.0 - zoom) * (1.0 - narrow);
  // On a phone the words fill the lowest 430 px or so.
  float below = 1.0 - smoothstep(430.0, 540.0, uv.y * uRes.y);
  color *= 1.0 - 0.6 * below * (1.0 - zoom) * narrow;
  color += (scatter(gl_FragCoord.xy)-0.5)*0.012;
  gl_FragColor = vec4(clamp(color, 0.0, 1.0) * a, a);
}`;a.s(["i",0,g,"n",0,h],92783)},75129,a=>{var b=a.i(27361);let c=`
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
${b.M}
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
  // Keep the squared components in range on mediump-only hardware.
  float scale = max(1.0, max(abs(delta.x), abs(delta.y)));
  float radius = scale * length(delta / scale);
#endif
  float outside = smoothstep(-0.75, 0.75, radius - uReveal.z);
  return uRevealSide > 0.0 ? outside : 1.0 - outside;
}
${b.M}
`;a.s(["f",0,c])},47627,27361,a=>{var b=a.i(71645),c=a.i(2980);let d=[],e=0;function f(){try{d.shift()?.()}finally{e=d.length?window.setTimeout(f,0):0}}let g=new WeakMap;async function h(a,{vertexShader:b,fragmentShader:c}){let d,e=a.gl,f=e?.getExtension("KHR_parallel_shader_compile");if(!e||!f||!b||!c)return;let i=g.get(e);i||g.set(e,i=new Map);let j=b+c;if(!i.has(j)){let a=e.createProgram();for(let[d,f]of[[e.VERTEX_SHADER,b],[e.FRAGMENT_SHADER,c]]){let b=e.createShader(d);e.shaderSource(b,f),e.compileShader(b),e.attachShader(a,b),e.deleteShader(b)}e.linkProgram(a),i.set(j,new Promise(b=>{let c=()=>{e.isContextLost()||e.getProgramParameter(a,f.COMPLETION_STATUS_KHR)?(e.getProgramParameter(a,e.LINK_STATUS),e.deleteProgram(a),b()):window.setTimeout(c,16)};window.setTimeout(c,16)}))}do d=i.size,await Promise.all(i.values());while(i.size!==d)}function i(a,b){let c=b.querySelector("img[data-sampler]");c&&a.renderer.cache.getTextureFromSource(c)?._bindTexture()}a.s(["S",0,h,"s",0,function(a,g){let{curtains:j,lib:k,request:l}=(0,c.X)(),m=(0,b.useRef)(null),n=(0,b.useRef)(g),{passive:o,near:p}=g;return(0,b.useEffect)(()=>{n.current=g}),(0,b.useEffect)(()=>{o||l()},[o,l]),(0,b.useEffect)(()=>{let b,c=a.current;if(!j||!k||!c)return;let g=!1,l=()=>{},o=()=>{h(j,n.current).then(()=>{g||(d.push(q),e||=window.setTimeout(f,0),l=()=>{let a=d.indexOf(q);a>=0&&d.splice(a,1)})})},q=()=>{if(!j.gl||j.gl.isContextLost())return;let a={...n.current};for(let b of["passive","near","onReady","onRender","onAfterResize"])delete a[b];i(j,c);let b=new k.Plane(j,c,a);m.current=b,b.onReady(()=>n.current.onReady?.(b)).onRender(()=>n.current.onRender?.(b)).onAfterResize(()=>n.current.onAfterResize?.(b))};return p?(b=new IntersectionObserver(([a])=>{a.isIntersecting&&(b.disconnect(),o())},{rootMargin:"100% 200%"})).observe(c):o(),()=>{g=!0,b?.disconnect(),l(),m.current?.remove(),m.current=null}},[j,k,p,a]),m},"y",0,i],47627);let j="precision mediump float;",k=`
${j}
attribute vec3 aVertexPosition;
attribute vec2 aTextureCoord;
uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform mat4 planeTextureMatrix;
varying vec2 vTextureCoord;
varying vec3 vVertexPosition;
void main() {
  gl_Position = uPMatrix * uMVMatrix * vec4(aVertexPosition, 1.0);
  vTextureCoord = (planeTextureMatrix * vec4(aTextureCoord, 0.0, 1.0)).xy;
  vVertexPosition = aVertexPosition;
}`,l=`
${j}
varying vec2 vTextureCoord;
uniform sampler2D planeTexture;
uniform float uAlpha;
void main() {
  vec4 color = texture2D(planeTexture, vTextureCoord);
  gl_FragColor = vec4(color.rgb, color.a * uAlpha);
}`;a.s(["H",0,l,"M",0,j,"f",0,k],27361)}]})(),18566,(a,b,c)=>{b.exports=a.r(76562)}]);