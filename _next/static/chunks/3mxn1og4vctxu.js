(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,32390,a=>{"use strict";var b=a.i(43476),c=a.i(79339),d=a.i(71645),e=a.i(27225),f=a.i(24320),g=a.i(48778),h=a.i(69123),i=a.i(38260),j=a.i(97456),k=a.i(23279),l=a.i(40560),m=a.i(89970),n=a.i(77215),o=a.i(94208);function p({ready:a,onReady:c,onSkip:e,onStart:g,onRelease:h,onCancel:i,onActivate:j}){let l=(0,d.useRef)(null),q=(0,d.useRef)(null),r=(0,d.useRef)(null),s=(0,d.useRef)(null);return(0,d.useLayoutEffect)(()=>{let a=r.current,b=q.current,d=(0,o.d)(),e=(0,o.w)(),g=e?54:44,h=b.querySelectorAll("[data-side]");e&&(s.current.textContent="Hold to enter");let i=n.B.map(({cover:a})=>{let b=new Image;return b.crossOrigin="anonymous",b.src=a,b.decode()}),j=!0,p=!1,t=d,u=()=>{if(!j||!p||!t)return;let b=+!d;v.to(a,{width:Math.min(300,.86*window.innerWidth),duration:.83*b,ease:"expo.inOut"}).call(c).to(s.current,{opacity:1,duration:.65*b,ease:"power3.out"}).to(h,{x:0,y:0,opacity:.55,duration:b,ease:"power4.inOut"},"<"),d||v.to(s.current,{opacity:.5,duration:1.35,repeat:-1,yoyo:!0,ease:"sine.inOut"}),v.play()},v=m.f.timeline({paused:!0}),w=()=>{!p&&j&&(p=!0,u())},x=window.setTimeout(w,d?300:2800);Promise.allSettled([document.fonts.ready,...i]).then(w);let y=window.innerWidth<768;m.f.set(h,{x:a=>y?0:(a?1:-1)*window.innerWidth*.1,y:a=>y?a?16:-16:0}),m.f.set(a,{width:g,height:g});let z=d?null:m.f.to(a,{width:2,height:2,duration:.56,repeat:3,yoyo:!0,ease:"power3.inOut",onComplete:()=>{t=!0,u()}}),A=m.f.parseEase("power4.inOut"),B=-1,C=(0,f.f)(()=>{if(k.k.progress===B)return;B=k.k.progress,(0,k.v)(l.current);let a=A(Math.min(1,1.25*B));for(let c of(b.style.transform=`translateY(${(.485*window.innerHeight-54)*a}px)`,h))c.style.filter=`opacity(${1-a})`},50);return()=>{j=!1,clearTimeout(x),z?.kill(),v.kill(),C()}},[c]),(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("div",{ref:l,className:"fixed inset-0 z-[7] bg-cream"}),(0,b.jsx)("button",{type:"button",className:"fixed right-6 bottom-6 z-20 p-3 text-sm text-black/65 hover:text-black",onClick:e,children:"Skip intro ↗"}),(0,b.jsxs)("div",{ref:q,role:"dialog","aria-label":"Enter portfolio",className:"fixed top-[51.5%] left-1/2 z-20 grid -translate-x-1/2 -translate-y-1/2 place-items-center text-[15px] whitespace-nowrap text-black select-none",children:[(0,b.jsx)("span",{"data-side":!0,className:"absolute bottom-[calc(100%+24px)] opacity-0 md:right-[calc(100%+44px)] md:bottom-auto",children:"Two sides to my work"}),(0,b.jsx)("button",{ref:r,type:"button","data-site-switch":!0,"data-silent":!0,disabled:!a,className:"relative grid size-11 max-w-[86vw] touch-none place-items-center overflow-hidden rounded-full bg-black text-white",onPointerDown:a=>{0===a.button&&a.isPrimary&&(a.currentTarget.setPointerCapture(a.pointerId),g(window.innerWidth/2,.515*window.innerHeight))},onPointerUp:h,onPointerCancel:i,onClick:a=>{a.detail||j()},children:(0,b.jsx)("span",{ref:s,className:"absolute opacity-0",children:"Hold space to enter"})}),(0,b.jsx)("span",{"data-side":!0,className:"absolute top-[calc(100%+24px)] opacity-0 md:top-auto md:left-[calc(100%+44px)]",children:"at any time"})]})]})}var q=a.i(44465),r=a.i(13898),s=a.i(79719),t=a.i(85839),u=a.i(59111),v=a.i(60476),w=a.i(2980),x=a.i(47627),y=a.i(27361),z=a.i(75129);let A=`
${y.M}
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
}`,B=`
${z.f}
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#endif
varying vec2 vUv;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform float uPress;
uniform float uIntro;
uniform float uScroll;

// Ether, nimitz (@stormoid), 2014. Adapted for the creative home page,
// following Alexis S\xe9journ\xe9's camera, lighting and press interaction.
// https://www.shadertoy.com/view/MsjSW3 and https://alexissejourne.fr/
// This shader adaptation is CC BY-NC-SA 3.0.
// https://creativecommons.org/licenses/by-nc-sa/3.0/
mat2 rotation(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c, s, -s, c);
}

float field(vec3 p, float phase, float drift, float frequency) {
  vec3 wave = frequency * p + phase;
  float ripple = sin(wave.x + sin(wave.z + sin(wave.y)));
  return log(1.0 + length(p)) * length(p + drift) + 0.5 * ripple - 1.0;
}

vec3 radiance(vec2 screen) {
  // Rotate the ray and the lighting probe once, outside the integration loop.
  float phase = uTime * 0.01;
  float drift = sin(uTime * 0.007);
  float frequency = 2.0 + 4.0 * uPress;
  mat2 yaw = rotation(0.004 * uTime + uMouse.x);
  mat2 roll = rotation(0.003 * uTime + uMouse.y);
  vec3 origin = vec3(0.617, 0.794, 5.0);
  vec3 ray = normalize(vec3(screen, -1.5));
  vec3 probe = vec3(0.1);
  origin.xz = yaw * origin.xz;
  origin.xy = roll * origin.xy;
  ray.xz = yaw * ray.xz;
  ray.xy = roll * ray.xy;
  probe.xz = yaw * probe.xz;
  probe.xy = roll * probe.xy;

  vec3 energy = vec3(0.0);
  float travel = 2.5;
  for (int i = 0; i < 6; ++i) {
    vec3 p = origin + travel * ray;
    float density = field(p, phase, drift, frequency);
    float shadow = field(p + probe, phase, drift, frequency);
    float slope = clamp(0.5 * (density - shadow), -0.1, 1.0);
    vec3 transmission = vec3(0.1, 0.3, 0.4) + slope * vec3(5.0, 2.763, 2.185);
    float scatter = 0.7 * (1.0 - smoothstep(0.0, 2.5, density));
    energy = transmission * (energy + scatter);
    // Negative steps are intentional. The ray crosses back through the
    // previous layer to form the fine, nested folds during a press.
    travel += min(1.0, density - sin(0.3));
  }
  return clamp(energy, 0.0, 1.0);
}

void main() {
  float alpha = revealMask() * uIntro;
  if (alpha <= 0.0) discard;

  // Match the reference's framing at 16:9 without tying it to device DPR.
  // Keep the light on the right as the viewport narrows.
  float aspect = uRes.x / max(1.0, uRes.y);
  float width = 1.934;
  float height = clamp(width / aspect, 1.0, 1.088);
  float narrow = 1.0 - smoothstep(0.55, 1.55, aspect);
  vec2 view = mix(vec2(width, height), vec2(1.02, 1.45), narrow);
  vec2 anchor = mix(vec2(1.8, 1.0), vec2(1.22, 1.51), narrow);
  vec2 screen = vUv * view - anchor;
  screen.y -= uScroll;
  vec3 color = radiance(screen) * alpha;
  // Leave the unlit area transparent for DOM content under the shared canvas.
  gl_FragColor = vec4(color, max(color.r, max(color.g, color.b)));
}`;var C=a.i(55652);let D=2e3*Math.PI;function E({hero:a}){let c=(0,d.useRef)({value:0});(0,d.useEffect)(()=>{let b,d=a.current;if(!d)return;let e=c.current,f=m.f.to(e,{value:1,duration:2,ease:"power4.out",paused:!0}),g=null,h=()=>{null!==g&&(window.clearTimeout(b),g=null,f.reverse())},i=a=>{null!==g||!a.isPrimary||0!==a.button||(0,o.d)()||a.target instanceof Element&&a.target.closest("a, button")||(g=a.pointerId,"touch"===a.pointerType?b=window.setTimeout(()=>f.play(),300):f.play())},j=a=>{a.pointerId===g&&h()},k=a=>{"touch"===a.pointerType&&j(a)};return d.addEventListener("pointerdown",i),d.addEventListener("pointermove",k,{passive:!0}),window.addEventListener("pointerup",j),window.addEventListener("pointercancel",j),window.addEventListener("blur",h),()=>{h(),f.kill(),d.removeEventListener("pointerdown",i),d.removeEventListener("pointermove",k),window.removeEventListener("pointerup",j),window.removeEventListener("pointercancel",j),window.removeEventListener("blur",h)}},[a]);let g=(0,d.useRef)(null),h=(0,e.f)(a=>a.hasStarted),i=(0,d.useRef)({v:+!!h}),{curtains:j}=(0,w.X)(),l=(0,d.useRef)({phase:4634,previous:0,scroll:0});return(0,d.useEffect)(()=>{let a=document.querySelector(".webgl-canvas");if(!j||!a)return;let b=new ResizeObserver(()=>j.resize());return b.observe(a),()=>b.disconnect()},[j]),(0,d.useEffect)(()=>{let a,b=i.current;if(1===b.v)return;let c=window.matchMedia("(prefers-reduced-motion: reduce)"),d=(0,f.f)(()=>{if(a||!e.f.getState().hasStarted&&!k.k.progress)return;let d=c.matches||0>(0,C.W)()||"back"===k.k.target&&k.k.progress>0;a=m.f.to(b,{v:1,duration:1.4*!d,ease:"power4.out"})},10);return()=>{d(),a?.kill()}},[]),(0,x.s)(g,{vertexShader:A,fragmentShader:B,transparent:!0,depthTest:!1,watchScroll:!1,renderOrder:100,uniforms:{res:{name:"uRes",type:"2f",value:[1,1]},time:{name:"uTime",type:"1f",value:0},mouse:{name:"uMouse",type:"2f",value:[0,0]},press:{name:"uPress",type:"1f",value:0},scroll:{name:"uScroll",type:"1f",value:0},intro:{name:"uIntro",type:"1f",value:0},...(0,C.Q)((0,C.W)())},onRender:a=>{let b=(0,C.W)();if(a.visible=(0,C.y)(a,"intro"===k.k.target?-1:b),!a.visible)return;let d=a.uniforms,e=(0,o.d)(),f=performance.now(),g=l.current,h=g.previous?Math.min(80,f-g.previous):0;g.previous=f,e||(g.phase=(g.phase+142*h/1e3)%D);let j=b>0?2*window.scrollY/window.innerHeight:0;if(g.scroll=e?j:(0,v.h)(g.scroll,j,1-Math.exp(-h/32)),g.scroll>=1.32){a.visible=!1;return}d.scroll.value=g.scroll,d.res.value=[window.innerWidth,window.innerHeight],d.time.value=e?6060:g.phase,d.press.value=e?0:c.current.value,d.mouse.value=e?[0,0]:[r.h.x,r.h.y],d.intro.value=e?1:i.current.v}}),(0,b.jsx)("div",{ref:g,className:"pointer-events-none fixed inset-0","aria-hidden":"true"})}var F=a.i(22016),G=a.i(18566),H=a.i(12638),I=a.i(92783);let J=`
${y.M}
attribute vec3 aVertexPosition;
attribute vec2 aTextureCoord;
uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform mat4 planeTextureMatrix;
uniform float uVelocity;
uniform float uScreenX;
uniform float uHover;
varying vec2 vUv;
varying vec2 vTextureCoord;
varying vec3 vCardMapping;
varying float vShade;

void main() {
  vec3 pos = aVertexPosition;
  float screenX = clamp(uScreenX, -1.0, 1.0);
  float speed = smoothstep(0.0, 1.0, abs(uVelocity));
  float angle = (0.065 + 0.17 * speed) * screenX;
  float bow = (1.0 - pos.x * pos.x) * (1.0 - pos.y * pos.y);
  // The tangent tilts away at either end of the wheel.
  pos.z -= (0.035 + 0.10 * speed) * screenX * screenX + sin(angle) * pos.x + (0.014 + 0.065 * speed) * pos.x * pos.x;
  pos.x *= cos(angle);
  // Both edges bow in the same direction, with the centre trailing the corners.
  pos.x += (0.032 * screenX + 0.12 * uVelocity) * pos.y * pos.y;
  pos.x -= uVelocity * (0.038 * bow + 0.012 * pos.y);
  pos.y *= 1.0 - 0.025 * speed + 0.010 * uVelocity * pos.x;
  pos.x *= 1.0 - 0.026 * speed;
  pos.z += 0.15 * speed * bow + 0.012 * uHover;
  pos.xy *= 1.0 + 0.018 * uHover;

  gl_Position = uPMatrix * uMVMatrix * vec4(pos, 1.0);
  vUv = aTextureCoord;
  vTextureCoord = (planeTextureMatrix * vec4(aTextureCoord, 0.0, 1.0)).xy;
  // Cover-crop scale for UV offsets, plus the plane's width / height for the lens.
  vCardMapping = vec3(planeTextureMatrix[0][0], planeTextureMatrix[1][1],
    length(uMVMatrix[0].xyz) / max(length(uMVMatrix[1].xyz), 0.0001));
  vShade = 1.0 - (0.045 + 0.055 * abs(uVelocity)) * (1.0 - bow)
               - 0.035 * abs(screenX) * (1.0 + screenX * aVertexPosition.x);
}`,K=`
${y.M}
varying vec2 vUv;
varying vec2 vTextureCoord;
varying vec3 vCardMapping;
varying float vShade;
uniform sampler2D planeTexture;
uniform sampler2D uLettering;
uniform float uProject;
uniform float uAlpha;
uniform float uVelocity;
uniform float uHover;
uniform float uTime;
uniform vec2 uMouseUv;
${z.f}
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#endif
${I.i}

void main() {
  float a = uAlpha * revealMask();
  float aspect = vCardMapping.z;
  vec2 edge = (abs(vUv - 0.5) - 0.5) * vec2(aspect, 1.0);
  float corner = length(max(edge + 0.085, 0.0));
  a *= 1.0 - smoothstep(0.081, 0.085, corner);
  vec2 delta = vUv - uMouseUv;
  float radius = length(delta * vec2(aspect,1.0));
  float lens = uHover * halo(radius,0.22);
  vec2 artUv = vUv;
  if (uProject < 1.5) {
    artUv += vec2(-delta.y,delta.x)*lens*0.44;
  } else if (uProject < 2.5) {
    artUv += delta*lens*0.56;
  } else {
    artUv.y -= 0.072*lens*sin(16.0*delta.x-3.2*uTime);
  }
  if (uReveal.z > 0.5) {
    vec2 off = gl_FragCoord.xy/uDpr-uReveal.xy;
    float dist = length(off);
    artUv += off/max(dist,1.0)*halo(dist-uReveal.z,60.0)*0.073;
  }
  vec2 uv = vTextureCoord + (artUv-vUv)*vCardMapping.xy;
  vec3 col = texture2D(planeTexture, uv).rgb;
  if (abs(uVelocity) > 0.001) {
    vec2 split = vec2(0.003 * uVelocity * vCardMapping.x, 0.0);
    col.r = texture2D(planeTexture, uv + split).r;
    col.b = texture2D(planeTexture, uv - split).b;
  }
  // Give each cover a distinct finish while preserving its underlying artwork.
  vec2 p = (vUv - 0.5) * vec2(aspect, 1.0);
  float luma = dot(col, vec3(0.24, 0.64, 0.12));
  vec3 ink = vec3(1.0);
  if (uProject < 1.5) {
    col = mix(vec3(0.99, 0.97, 0.94), col, 0.09 + 0.08 * luma);
    ink = vec3(0.07, 0.035, 0.014);
  } else if (uProject < 2.5) {
    float glint = abs(p.y + 0.26 * p.x + 0.22 * sin(4.5 * p.x));
    float beam = 0.017 / (0.017 + glint * glint);
    col = 0.22 * col + vec3(0.75, 0.79, 0.92) * (0.16 * luma + beam * luma);
  } else {
    col = mix(vec3(0.54, 0.45, 0.53), vec3(1.0, 0.82, 0.71), vUv.x) + 0.12 * col;
    col += 0.14 * (1.0 - smoothstep(0.0, 0.004, abs(p.y))) * smoothstep(0.42, 0.52, abs(p.x));
  }
  vec3 art = artwork(uProject, (artUv - 0.5) * vec2(aspect, 1.0), uTime);
  art *= 1.0 + lens*1.6;
  float margin = smoothstep(0.02, 0.32, abs(p.y));
  if (uProject < 1.5) {
    col -= min(art.bgr,vec3(1.0))*vec3(0.10,0.29,0.47)*(0.52+0.48*margin);
    col = mix(col, vec3(0.085,0.035,0.016)+min(art,vec3(1.0)),0.9*uHover);
    ink = mix(ink,vec3(1.0),uHover);
  }
  else if (uProject < 2.5) col = col*0.38 + min(art,vec3(1.0))*(0.44+0.45*margin);
  else col = col*vec3(0.17,0.085,0.33) + min(art,vec3(1.0))*(0.59+0.41*margin);
  float typeZone = halo(p.y,0.125)*halo(p.x,0.47);
  col *= 1.0-0.72*typeZone*ink.r;
  col += (scatter(gl_FragCoord.xy)-0.5)*0.012;
  vec2 lettering = p * vec2(1.0, 4.0) / min(1.36, aspect * 0.80) + 0.5;
  col = mix(col, ink, texture2D(uLettering, lettering).a);
  col *= vShade;
  gl_FragColor = vec4(col.rgb * a, a);
}`,L={velocity:0};function M({active:a}){let e=(0,d.useRef)(null),g=(0,d.useRef)([]),i=(0,d.useRef)(n.B.map(()=>({hover:0,visible:!1}))),j=(0,d.useRef)({pos:0,velocity:0,target:0}),l=(0,d.useRef)(-1),p=(0,d.useRef)({direction:1,until:0}),q=(0,d.useRef)(!1),u=(0,d.useRef)(null),x=(0,d.useRef)(!1),y=(0,d.useRef)(!1),{curtains:z,failed:A}=(0,w.X)(),B=(0,h.x)(),D=(0,G.useRouter)(),E=(0,d.useCallback)(a=>{if(s.C.active||a===l.current)return;let b=l.current;l.current=a;let c={duration:.94*!(0,o.d)(),ease:"power4.out",overwrite:!0};b>=0&&m.f.to(i.current[b],{hover:0,...c}),a>=0&&m.f.to(i.current[a],{hover:1,...c})},[]);return(0,d.useEffect)(()=>{if(!a)return;let b=j.current,d=i.current,f=a=>{if((0,o.d)()){b.pos+=18*a;return}a*b.target<0&&(b.target*=.2),b.target=(0,v.O)(b.target+a,-30,30)},h=B?.on("virtual-scroll",({event:a,deltaX:b,deltaY:c})=>{if(!("wheel"!==a.type||a.ctrlKey||B.isStopped||B.isLocked||s.C.active||a.target instanceof Element&&a.target.closest("[data-lenis-prevent]")))if(Math.abs(b)>Math.abs(c)){if(window.scrollY<.18*window.innerHeight)return;a.cancelable&&a.preventDefault(),f(-(.085*b))}else(0,o.d)()?c>0&&window.scrollY>=B.limit-2&&f(-1*c*.085):0!==c&&(c>0||window.scrollY>0)&&(p.current.direction=Math.sign(c),p.current.until=performance.now()+200)}),k=0,n=0,r=0,t=a=>{a.isPrimary&&0===a.button&&null===u.current&&(y.current=!1,(0,c.m)(),u.current=a.pointerId,b.velocity=b.target=0,r=0,n=a.timeStamp,k=a.clientX)},w=a=>{if(a.pointerId!==u.current)return;let c=a.clientX-k;if(k=a.clientX,(r+=Math.abs(c))>6){x.current=!0,b.pos+=c;let d=16.67*c/Math.max(5,a.timeStamp-n);b.velocity=(0,v.h)(b.velocity,(0,v.O)(d,-30,30),.42),b.target=.64*b.velocity}n=a.timeStamp},z=a=>{a.pointerId===u.current&&(x.current&&(a.timeStamp-n>90||"pointercancel"===a.type)&&(b.velocity=b.target=0),x.current=!1,u.current=null)},A=()=>{q.current=!1,null!==u.current&&(b.velocity=b.target=0),u.current=null,x.current=!1,y.current||E(-1)},C=a=>{a.detail&&r>6&&(a.preventDefault(),a.stopPropagation())},D=a=>{if(s.C.active||a.defaultPrevented||a.altKey||a.ctrlKey||a.metaKey)return;let b="ArrowLeft"===a.key?-1:+("ArrowRight"===a.key);if(!b)return;let c=g.current,d=c.findIndex(a=>a?.contains(document.activeElement));if(d>=0){a.preventDefault();let e=(d+b+c.length)%c.length;c[e]?.querySelector("a")?.focus({preventScroll:!0});return}window.scrollY<.35*window.innerHeight||a.target instanceof Element&&a.target.closest("a,button,input,textarea,select,[contenteditable]")||(p.current.until=0,f(-(14*b)))},F=e.current;return window.addEventListener("blur",A),window.addEventListener("keydown",D),F?.addEventListener("pointerdown",t),window.addEventListener("pointermove",w,{passive:!0}),window.addEventListener("pointerup",z),window.addEventListener("pointercancel",z),F?.addEventListener("click",C,!0),()=>{for(let a of(m.f.killTweensOf(d),d))a.hover=0;l.current=-1,L.velocity=0,h?.(),u.current=null,y.current=x.current=q.current=!1,window.removeEventListener("blur",A),window.removeEventListener("keydown",D),F?.removeEventListener("pointerdown",t),window.removeEventListener("pointermove",w),window.removeEventListener("pointerup",z),window.removeEventListener("pointercancel",z),F?.removeEventListener("click",C,!0)}},[a,B,E]),(0,d.useEffect)(()=>{let b=j.current;a&&s.C.returning&&(b.pos=s.C.position);let c=0,d=window.matchMedia("(prefers-reduced-motion: reduce)"),h=window.scrollY;return(0,f.f)((f,j)=>{let k=d.matches,l=(0,v.O)(j/(1e3/60),.1,4),m=window.scrollY,n=a?m/window.innerHeight:0,o=performance.now(),t=p.current;a&&m!==h&&(t.direction=Math.sign(m-h),t.until=o+200),h=m;let w=n>0&&!y.current?-1*t.direction*.15*window.innerWidth/60:0;if(s.C.active||!a||k)b.velocity=b.target=0;else if(o<t.until&&null===u.current&&!y.current)b.velocity=b.target=-1*t.direction*Math.min(30,.32*window.innerWidth/60),b.pos+=b.velocity*l;else if(null===u.current){let a=Math.exp(-l/20),c=Math.exp(-l/3.5),d=(b.target-w)*20/16.5,e=b.velocity-w-d;b.pos+=w*l+20*d*(1-a)+3.5*e*(1-c),b.velocity=w+d*a+e*c,b.target=w+(b.target-w)*a}if(a){let a=(0,v.O)(b.velocity/30,-1,1);L.velocity=.001>Math.abs(c=k?0:(0,v.h)(c,a,1-Math.exp(-l/2.2)))?0:c}let z=g.current,A=i.current,B=a?e.current?.getBoundingClientRect():null,C=z[0];if(!C||!B||B.top>=window.innerHeight||B.bottom<=0){for(let a of A)a.visible=!1;return}let{width:D,height:F}=C.getBoundingClientRect(),G=N(),H=D+G,I=Math.min(24,G/2),J=H*z.length,K=H-.055*window.innerWidth;b.pos%=J;let M=r.h.rawX-B.left,O=r.h.rawY-B.top,P=-1;z.forEach((a,c)=>{if(!a)return;let d=(((c+1)*H+b.pos)%J+J)%J-K;A[c].visible=d+D>=-G&&d<=window.innerWidth+G,a.style.transform=`translate3d(${d}px, 0, 0)`,M>=d-I&&M<=d+D+I&&O>=0&&O<=F&&(P=c)}),a&&!s.C.active&&q.current&&!y.current&&E(x.current?-1:P)},10)},[a,E]),(0,b.jsx)("div",{"data-wheel":!0,ref:e,className:"relative h-full w-full cursor-grab touch-pan-y select-none overflow-clip active:cursor-grabbing","aria-label":"Projects",role:"region",onPointerEnter:a=>{q.current="touch"!==a.pointerType},onPointerMove:a=>{q.current="touch"!==a.pointerType},onPointerLeave:()=>{q.current=!1,y.current||E(-1)},children:(0,b.jsx)("ul",{className:"contents",children:n.B.map((c,d)=>(0,b.jsx)("li",{ref:a=>{g.current[d]=a},"data-slot":d,className:"absolute top-0 left-0 w-[82vw] md:w-[50vw] will-change-transform",children:(0,b.jsxs)(F.default,{href:`/projects/${c.id}`,prefetch:!!a&&null,draggable:!1,className:"group block outline-none",onPointerEnter:()=>D.prefetch(`/projects/${c.id}`),onClick:a=>{if(a.altKey||a.metaKey||a.ctrlKey||a.shiftKey||0!==a.button)return;a.preventDefault();let b=a.currentTarget.getBoundingClientRect(),d=0===a.detail;s.C.position=j.current.pos,(0,t.$)(D,`/projects/${c.id}`,{x:d?b.left+b.width/2:a.clientX,y:d?b.top+b.height/2:a.clientY,project:s.M[c.id]})},onFocus:a=>{if(D.prefetch(`/projects/${c.id}`),!a.currentTarget.matches(":focus-visible"))return;y.current=!0;let b=a.currentTarget.getBoundingClientRect().width+N(),e=j.current;e.pos=-d*b,e.velocity=e.target=0,E(d)},onBlur:()=>{y.current=!1,E(-1)},children:[(0,b.jsx)(H.f,{src:c.cover,alt:"",className:"h-[var(--card-h)] w-full overflow-hidden group-focus-visible:outline group-focus-visible:outline-1 group-focus-visible:outline-offset-4 group-focus-visible:outline-white",onReady:a=>(function(a,b,c){let d=document.createElement("canvas");d.width=1024,d.height=256;let e=d.getContext("2d");if(!e)return;let f=getComputedStyle(document.documentElement).getPropertyValue(1===c?"--font-serif":"--font-sans");e.font=(1===c?"112px":"500 84px")+" "+f,e.textAlign="center",e.textBaseline="middle",e.letterSpacing=2===c?"16px":"5px",e.fillStyle="white";let g=()=>{e.clearRect(0,0,d.width,d.height),e.fillText(b.toUpperCase(),512,128,950)};g(),a.loadCanvas(d,{sampler:"uLettering"},b=>{b.shouldUpdate=!1,b.needUpdate(),document.fonts.ready.then(()=>{a.htmlElement?.isConnected&&(g(),b.needUpdate())})})})(a,c.title,d),params:{vertexShader:J,fragmentShader:K,widthSegments:32,heightSegments:32,fov:35,transparent:!0,watchScroll:!1,uniforms:{project:{name:"uProject",type:"1f",value:s.M[c.id]},alpha:{name:"uAlpha",type:"1f",value:1},velocity:{name:"uVelocity",type:"1f",value:0},screenX:{name:"uScreenX",type:"1f",value:0},hover:{name:"uHover",type:"1f",value:0},time:{name:"uTime",type:"1f",value:0},mouseUv:{name:"uMouseUv",type:"2f",value:[.5,.5]},...(0,C.Q)((0,C.W)())}},onRender:a=>(function(a,b,c){if(a.visible=b.visible&&(0,C.y)(a,"intro"===k.k.target?-1:c),!a.visible)return;a.updatePosition();let d=a.getBoundingRect(),e=a.renderer.pixelRatio,f=a.uniforms;f.velocity.value=L.velocity,f.screenX.value=(d.left+d.width/2)/(window.innerWidth*e)*2-1;let g=(0,o.d)();f.hover.value=g?0:b.hover,f.time.value=g?0:performance.now()/1e3,b.hover>.001&&!g&&(f.mouseUv.value=[(r.h.rawX*e-d.left)/d.width,1-(r.h.rawY*e-d.top)/d.height])})(a,i.current[d],(0,C.W)())}),(0,b.jsxs)("div",{"data-leave":!0,className:"mt-3 flex items-baseline justify-between gap-4 text-white/85",children:[(0,b.jsxs)("p",{className:"text-base leading-none font-light md:text-xl",children:[c.kind[0]," ",(0,b.jsx)("span",{className:"font-serif italic",children:c.kind[1]})]}),(0,b.jsxs)("span",{className:"text-xs text-white/75 lg:text-sm",children:[(0,b.jsx)("span",{className:"lg:hidden",children:s.i[c.id].split(" · ")[0]}),(0,b.jsx)("span",{className:"hidden lg:inline",children:s.i[c.id]})]}),(0,b.jsx)("span",{className:"hidden text-xs tabular-nums text-white/50 md:block",children:String(d+1).padStart(2,"0")})]}),(0,b.jsx)("span",{className:z&&!A?"sr-only":"absolute inset-x-0 top-[42%] text-center text-3xl",children:c.title})]})},c.id))})})}let N=()=>window.innerWidth*(window.innerWidth>=768?.12:.07);function O(){let a=(0,d.useRef)(null),c=(0,e.f)(a=>"creative"===a.mode),g=(0,h.x)(),i=(0,e.f)(a=>a.hasStarted);return(0,d.useEffect)(()=>{let b=a.current;if(!b||!i||!c)return;let d=!1,e=(0,f.f)(()=>{(k.k.progress||d)&&(d=k.k.progress>0,(0,k.v)(b,window.scrollY))},50);return()=>{e(),(0,k.m)(b)}},[c,i]),(0,b.jsxs)("div",{className:"relative bg-ink text-white",children:[(0,b.jsx)(E,{hero:a}),(0,b.jsxs)("header",{ref:a,className:`creative-hero relative grid h-svh min-h-[320px] place-items-center ${i&&c?"z-[11]":""}`,children:[(0,b.jsxs)("div",{className:"relative",children:[(0,b.jsxs)("h1",{"data-leave":!0,className:"select-none text-center font-serif text-[min(13.7vw,15svh)] leading-none tracking-tight md:text-[clamp(4rem,5.15vw,6rem)]",children:[(0,b.jsx)("span",{"data-reveal":!0,className:"block",children:n.D.name}),(0,b.jsx)("span",{"data-reveal":!0,className:"block italic",children:n.D.creativeTitle})]}),(0,b.jsxs)("button",{"data-leave":!0,type:"button",onClick:()=>{let a=document.getElementById("featured-work");a&&(a.focus({preventScroll:!0}),g?g.scrollTo(a,{immediate:(0,o.d)()}):a.scrollIntoView())},className:"work-cue absolute top-full left-1/2 mt-3 flex min-h-11 -translate-x-1/2 items-center gap-2 rounded-full px-4 text-xs tracking-wide whitespace-nowrap text-white/80 transition-colors hover:text-white md:mt-5 md:text-sm",children:["Featured work ",(0,b.jsx)("span",{className:"scroll-cue","aria-hidden":"true",children:"↓"})]})]}),(0,b.jsxs)("div",{"data-leave":!0,className:"hero-meta absolute inset-x-5 bottom-24 flex flex-col gap-2 text-sm font-light text-white/85 md:inset-x-8 lg:bottom-12 md:flex-row md:items-center md:justify-between md:text-base 2xl:text-xl",children:[(0,b.jsx)("p",{"data-reveal":!0,children:n.D.creativeTagline.map(a=>(0,b.jsx)("span",{className:"block last:font-normal last:text-white",children:a},a))}),(0,b.jsxs)("a",{"data-reveal":!0,href:`mailto:${n.D.email}`,className:"max-w-72 text-xs hover:text-white md:max-w-[36vw] lg:max-w-[25vw] md:text-right md:text-base 2xl:text-lg",children:[n.D.availability," ↗"]})]})]}),(0,b.jsx)("section",{className:"creative-work relative",children:(0,b.jsxs)("div",{className:"flex flex-col gap-[6svh] overflow-hidden pt-[5svh] pb-[max(6.5rem,12svh)] [--card-h:min(83vw,49svh)]\n                        md:min-h-[79svh] md:justify-end md:gap-[5.5svh] md:pt-0 md:pb-[max(5rem,18svh_-_3rem)]\n                        md:[--card-h:min(28.125vw,45svh)]",children:[(0,b.jsxs)("div",{"data-leave":!0,className:"flex items-baseline justify-between px-[3.2vw]",children:[(0,b.jsxs)("h2",{id:"featured-work",tabIndex:-1,className:"scroll-mt-14 text-[6.8vw] leading-none font-light tracking-tight md:text-[min(4vw,5.55svh)]",children:["Selected ",(0,b.jsx)("span",{className:"font-serif italic",children:"AI"})," projects"]}),(0,b.jsxs)(u.TransitionLink,{href:"/projects",prefetch:!!c&&!!i&&null,tabIndex:c?void 0:-1,className:"group flex items-center gap-1 text-xs transition-opacity duration-700 hover:opacity-70 md:gap-2 md:text-sm",children:["More projects ",(0,b.jsx)("span",{"aria-hidden":"true",className:"transition-transform duration-1000 ease-menu group-hover:translate-x-1.5",children:"→"})]})]}),(0,b.jsx)("div",{className:"h-[calc(var(--card-h)+3rem)]",children:(0,b.jsx)(M,{active:c&&i})})]})})]})}var P=a.i(63761);function Q({children:a,className:c="",max:e=7}){let f=(0,d.useRef)(null),g=(0,d.useRef)(null);return(0,d.useEffect)(()=>{let a=f.current,b=g.current;if(!a||!b||(0,o.w)()||(0,o.d)())return;let c={duration:.6,ease:"power3.out"},d=m.f.quickTo(a,"rotationX",c),h=m.f.quickTo(a,"rotationY",c),i=m.f.quickTo(a,"scale",c),j=m.f.quickTo(b,"opacity",{duration:.4}),k=c=>{let f=a.getBoundingClientRect(),g=(c.clientX-f.left)/f.width,i=(c.clientY-f.top)/f.height;h((g-.5)*2*e),d(-(2*(i-.5))*e),b.style.setProperty("--gx",`${100*g}%`),b.style.setProperty("--gy",`${100*i}%`)},l=()=>{i(1.02),j(1)},n=()=>{d(0),h(0),i(1),j(0)};return a.addEventListener("pointermove",k),a.addEventListener("pointerenter",l),a.addEventListener("pointerleave",n),()=>{a.removeEventListener("pointermove",k),a.removeEventListener("pointerenter",l),a.removeEventListener("pointerleave",n),m.f.killTweensOf([a,b])}},[e]),(0,b.jsx)("div",{className:"[perspective:1100px]",children:(0,b.jsxs)("div",{ref:f,className:`relative [transform-style:preserve-3d] will-change-transform ${c}`,children:[a,(0,b.jsx)("div",{ref:g,"aria-hidden":"true",className:"pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 mix-blend-soft-light [background:radial-gradient(circle_at_var(--gx,50%)_var(--gy,50%),rgba(255,255,255,0.75),transparent_55%)]"})]})})}function R(){let a=(0,d.useRef)(null),c=(0,e.f)(a=>a.hasStarted&&"useful"===a.mode);return(0,d.useEffect)(()=>{if(!c||!a.current)return;let b=a.current,d=m.f.matchMedia();return d.add("(prefers-reduced-motion: no-preference)",()=>{let a=b.querySelectorAll("[data-card]"),c=new IntersectionObserver(a=>{let b=a.filter(a=>a.isIntersecting).map(a=>a.target);if(b.length){for(let a of b)c.unobserve(a);m.f.fromTo(b,{opacity:0,y:35},{opacity:1,y:0,stagger:.095,ease:"power4.out",duration:1.12,clearProps:"opacity,transform"})}},{rootMargin:"0px 0px 50px"});return a.forEach(a=>c.observe(a)),()=>{c.disconnect(),m.f.killTweensOf(a),m.f.set(a,{clearProps:"transform,opacity"})}}),()=>d.revert()},[c]),(0,b.jsxs)("section",{ref:a,"aria-labelledby":"useful-work",className:"px-5 pt-14 md:px-[4vw] md:pt-24",children:[(0,b.jsxs)("h2",{id:"useful-work",tabIndex:-1,className:"w-fit scroll-mt-20 text-[clamp(2.6rem,5.4vw,7rem)] font-medium leading-none tracking-[-0.04em]",children:["Selected work ",(0,b.jsxs)("sup",{className:"ml-1 align-top text-[0.28em] leading-[2] tracking-normal",children:["(",String(n.E.length).padStart(2,"0"),")"]})]}),(0,b.jsx)("ul",{className:"mt-9 grid gap-x-[2.2vw] gap-y-14 md:mt-14 md:grid-cols-3",children:n.E.map((a,d)=>(0,b.jsx)("li",{"data-card":!0,children:(0,b.jsxs)(u.TransitionLink,{href:`/projects/${a.id}`,prefetch:!!c&&null,className:"group block",children:[(0,b.jsx)(Q,{max:4,className:"rounded-2xl",children:(0,b.jsx)(P.f,{project:a})}),(0,b.jsxs)("div",{className:"mt-5 flex items-baseline justify-between gap-3 text-xs uppercase tracking-wide",children:[(0,b.jsxs)("span",{children:[String(d+1).padStart(2,"0"),"   /   ",a.category]}),(0,b.jsx)("span",{className:"text-ink/65",children:a.year||a.kind.join(" ")})]}),(0,b.jsxs)("div",{className:"mt-3 flex items-start justify-between gap-2 border-t border-black/25 pt-4",children:[(0,b.jsx)("h3",{className:"text-[clamp(1.65rem,2.45vw,3.2rem)] font-medium leading-none tracking-[-0.03em]",children:a.title}),(0,b.jsx)("span",{"aria-hidden":"true",className:"text-[clamp(1.5rem,2.2vw,3rem)] leading-none transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1",children:"↗"})]}),a.summary&&(0,b.jsx)("p",{className:"mt-4 max-w-[42ch] text-base leading-snug text-ink/75",children:a.summary})]})},a.id))})]})}function S({children:a,play:c,delay:e=0,className:f=""}){let g=(0,d.useRef)(null);return(0,d.useLayoutEffect)(()=>{let a=g.current;if(!a||(0,o.d)())return;if(!c)return void m.f.set(a,{scaleX:0});let b=m.f.to(a,{scaleX:1,duration:.9,delay:e,ease:"power3.inOut"});return()=>{b.kill()}},[c,e]),(0,b.jsxs)("span",{className:`relative inline-block ${f}`,children:[(0,b.jsx)("span",{ref:g,"aria-hidden":"true",className:"absolute inset-x-[-0.07em] bottom-[0.055em] top-[0.05em] origin-left -rotate-1 rounded-[0.055em] bg-highlight"}),(0,b.jsx)("span",{className:"relative",children:a})]})}let T=2*Math.PI;function U(){let a=(0,d.useRef)(null),c=(0,d.useRef)(0);return(0,d.useEffect)(()=>{let b,d=a.current,e=d.getContext("2d");if(!e)return;let g=matchMedia("(prefers-reduced-motion: reduce)"),h=!0,i=!0,j=0,l=0,m=new ResizeObserver(()=>{d.width=d.height=Math.min(1400,Math.round(2*d.clientWidth)),i=!0});m.observe(d);let n=new IntersectionObserver(([a])=>{h=a.isIntersecting});n.observe(d);let o=(0,f.f)((a,d)=>{let f,m;if(!h||"useful"!==k.k.front&&("intro"===k.k.target||!k.k.progress)||g.matches&&!i&&c.current===l)return;b??=(m=(f=Array.from({length:1920},(a,b)=>{let c=T*Math.floor(b/16)/120,d=b%16*T/16,e=Math.cos(c)+4*Math.cos(2*c),f=-Math.sin(c)+4*Math.sin(2*c),g=-3*Math.cos(3*c),h=Math.hypot(e,f),i=Math.hypot(h,g),j=.59*Math.cos(d),k=.59*Math.sin(d);return{x:Math.sin(c)+2*Math.sin(2*c)-(f*j+e*g*k/i)/h,y:Math.cos(c)-2*Math.cos(2*c)+(e*j-f*g*k/i)/h,z:-Math.sin(3*c)+h*k/i,px:0,py:0,depth:0}})).map((a,b)=>{let c=(b+1)%16==0?b+1-16:b+1,d=a=>f[(a+16)%f.length];return{a,b:d(b),c:d(c),d:f[c],depth:0,accent:Math.floor(b/16)%40<4}}),{vertices:f,faces:m});let n=Math.min(d,50)/1e3;g.matches||(j+=n),l+=(c.current-l)*(g.matches?1:1-Math.exp(-(3*n)));let o=g.matches?0:r.h.x,p=g.matches?0:r.h.y;!function(a,b,c,d,e){let f=Math.sin(c),g=Math.cos(c),h=Math.sin(d),i=Math.cos(d),j=Math.sin(e),k=Math.cos(e),l=a.canvas.width;for(let c of(a.clearRect(0,0,l,l),b.vertices)){let a=c.x*g-c.z*f,b=c.x*f+c.z*g,d=c.y*i-b*h;c.depth=c.y*h+b*i;let e=.134*l/(1-.033*c.depth);c.px=l/2+e*(a*k-d*j),c.py=l/2+e*(d*k+a*j)}let m=b.faces.filter(({a,b,d:c})=>(b.px-a.px)*(c.py-a.py)-(b.py-a.py)*(c.px-a.px)<0);for(let a of m)a.depth=a.a.depth+a.b.depth+a.c.depth+a.d.depth;for(let{a:b,b:c,c:d,d:e,accent:f}of(m.sort((a,b)=>a.depth-b.depth),a.lineWidth=.00175*l,a.lineJoin="round",a.strokeStyle="#0b0b08",m))a.fillStyle=f?"#61f579":"#fcf4de",a.beginPath(),a.moveTo(b.px,b.py),a.lineTo(c.px,c.py),a.lineTo(d.px,d.py),a.lineTo(e.px,e.py),a.closePath(),a.fill(),a.stroke()}(e,b,.18*Math.sin(.47*j)+.24*o,-.26+.16*Math.cos(.36*j)-.25*p,-.31+.066*j+l+.28*Math.sin(Math.PI*k.k.progress)),i=!1},40);return()=>{o(),m.disconnect(),n.disconnect()}},[]),(0,b.jsx)("button",{type:"button","aria-label":"Rotate the knot",className:"block aspect-square w-full touch-manipulation",onClick:()=>{c.current+=.66*Math.PI},children:(0,b.jsx)("canvas",{ref:a,"aria-hidden":"true",className:"block size-full"})})}function V(){let a=(0,d.useRef)(null),[c,f]=n.D.usefulTitle,g=(0,e.f)(a=>a.hydrated&&a.hasStarted),i=(0,e.f)(a=>"useful"===a.mode),j=(0,h.x)();(0,d.useLayoutEffect)(()=>{if(!i)return;let a=`${n.D.name} \xb7 ${n.e.useful}`,b=`${n.D.name} \xb7 ${n.e.creative}`,c=()=>{document.title===b&&(document.title=a)},d=new MutationObserver(c);return d.observe(document.head,{childList:!0,subtree:!0,characterData:!0}),c(),()=>{d.disconnect(),document.title===a&&(document.title=b)}},[i]);let k=()=>{let a=document.getElementById("useful-work");a&&(j?j.scrollTo(a,{immediate:(0,o.d)()}):a.scrollIntoView(),a.focus({preventScroll:!0}))};return(0,d.useLayoutEffect)(()=>{let b=a.current;if(!b||(0,o.d)())return;let c=b.querySelectorAll("[data-rise]"),d=b.querySelectorAll("[data-fade]");if(!g){m.f.set(c,{yPercent:110}),m.f.set(d,{y:16,opacity:0});return}let e=m.f.timeline().to(c,{yPercent:0,duration:1.1,ease:"power4.out",stagger:.12}).to(d,{y:0,opacity:1,duration:.9,ease:"power2.out",stagger:.08},.36);return()=>{e.kill()}},[g]),(0,b.jsxs)("header",{ref:a,className:"flex min-h-svh flex-col justify-between px-[4vw] pt-6 pb-28 max-md:px-5 max-md:pb-24",children:[(0,b.jsxs)("div",{className:"relative flex h-10 items-center",children:[(0,b.jsxs)("p",{className:"flex items-center gap-2 text-[15px] font-semibold tracking-tight md:text-lg",children:[(0,b.jsx)("svg",{"aria-hidden":"true",className:"size-5 md:size-6",viewBox:"0 0 24 24",children:[0,45,90,135].map(a=>(0,b.jsx)("path",{d:"M12 0v24",stroke:"currentColor",strokeWidth:"4",transform:`rotate(${a} 12 12)`},a))}),n.D.name]}),(0,b.jsxs)("nav",{"aria-label":"Developer links",className:"absolute left-1/2 hidden -translate-x-1/2 gap-9 text-sm lg:flex",children:[(0,b.jsx)("button",{type:"button",onClick:k,children:"Work"}),(0,b.jsx)(u.TransitionLink,{href:"/about",prefetch:!1,children:"About"}),(0,b.jsx)(u.TransitionLink,{href:"/resume",prefetch:!!g&&!!i&&null,children:"Résumé"}),(0,b.jsx)("a",{href:n.D.socials.github,target:"_blank",rel:"noreferrer",children:"GitHub ↗"})]})]}),(0,b.jsxs)("div",{"data-poster":!0,className:"relative flex flex-1 items-center justify-center gap-4 py-8 max-md:flex-col md:justify-between",children:[(0,b.jsxs)("h1",{"aria-label":n.e.useful,className:"relative z-[1] w-full font-semibold uppercase leading-[0.92] tracking-[-0.028em] text-[15.7vw] md:w-[64%] md:text-[10.55vw]",children:[(0,b.jsx)("span",{className:"block overflow-hidden",children:(0,b.jsx)("span",{"data-rise":!0,className:"block tracking-[0.002em]",children:c})}),(0,b.jsx)("span",{className:"block overflow-hidden -mx-[0.085em] px-[0.085em]",children:(0,b.jsx)("span",{"data-rise":!0,className:"block",children:(0,b.jsx)(S,{play:g,delay:.64,children:f})})})]}),(0,b.jsx)("div",{"data-fade":!0,"data-knot":!0,className:"relative w-[min(62vw,30svh)] md:w-[min(33vw,52svh)]",children:(0,b.jsx)(U,{})})]}),(0,b.jsxs)("div",{"data-fade":!0,"data-meta":!0,className:"grid items-center gap-6 border-t border-ink/25 pt-6 md:grid-cols-[1.2fr_1fr_auto] lg:gap-14",children:[(0,b.jsx)("p",{className:"text-[clamp(1.3rem,1.85vw,2.35rem)] leading-[1.12] tracking-tight",children:n.D.usefulTagline.map(a=>(0,b.jsx)("span",{className:"block",children:a},a))}),(0,b.jsxs)("div",{className:"flex items-start gap-3 text-sm leading-snug md:text-base",children:[(0,b.jsx)("span",{className:"mt-1.5 size-2.5 shrink-0 rounded-full bg-highlight ring-1 ring-black/25","aria-hidden":"true"}),(0,b.jsx)("p",{className:"max-w-[18rem]",children:n.D.availability})]}),(0,b.jsxs)("div",{className:"flex items-center gap-6 text-sm md:flex-col md:items-end md:gap-2 lg:flex-row lg:items-center lg:gap-7",children:[(0,b.jsx)("a",{className:"underline underline-offset-4",href:`mailto:${n.D.email}`,children:"Email me ↗"}),(0,b.jsxs)("button",{type:"button",onClick:k,className:"group flex items-center gap-3 rounded-full border border-black py-3 px-5 transition-colors duration-500 hover:bg-highlight",children:["Selected work ",(0,b.jsx)("span",{"aria-hidden":"true",className:"transition-transform duration-500 group-hover:translate-y-1",children:"↓"})]})]})]})]})}var W=a.i(12839);function X(){return(0,b.jsxs)("div",{className:`${W.default.site} min-h-screen overflow-clip bg-cream pb-36 text-ink`,children:[(0,b.jsx)(V,{}),(0,b.jsx)(R,{}),(0,b.jsxs)("footer",{className:"mx-5 mt-24 border-t border-ink/25 pt-12 md:mx-[4vw] md:mt-[10vw]",children:[(0,b.jsxs)("a",{href:`mailto:${n.D.email}`,className:"group inline-flex items-center gap-4 text-[10.8vw] font-medium leading-none tracking-[-0.045em]",children:["Get in touch",(0,b.jsx)("span",{"aria-hidden":"true",className:"grid size-[0.86em] place-items-center rounded-full bg-highlight transition-transform duration-700 ease-menu group-hover:-rotate-45",children:(0,b.jsx)("span",{className:"text-[0.62em]",children:"↗"})})]}),(0,b.jsxs)("div",{className:"mt-10 flex flex-wrap items-center justify-between gap-7 text-sm md:mt-14",children:[(0,b.jsx)("a",{href:`mailto:${n.D.email}`,children:n.D.email}),(0,b.jsxs)("nav",{"aria-label":"Developer contact",className:"flex flex-wrap items-center gap-5",children:[(0,b.jsx)(u.TransitionLink,{href:"/resume",children:"Résumé"}),Object.entries(n.D.socials).map(([a,c])=>(0,b.jsxs)("a",{href:c,target:"_blank",rel:"noreferrer",children:[{github:"GitHub",leetcode:"LeetCode",linkedin:"LinkedIn"}[a]??a," ↗"]},a))]})]})]})]})}let Y={creative:"#000000",useful:"#fcf4de"},Z=["creative","useful"],$=a=>"creative"===a?"useful":"creative";a.s(["TwoSiteHome",0,function(){let a=(0,e.f)(a=>a.mode),m=(0,e.f)(a=>a.hydrated),u=(0,e.f)(a=>a.hydrate),v=(0,e.f)(a=>a.hasStarted),w=(0,h.x)(),x=(0,d.useRef)(w),y=(0,d.useRef)(null),z=(0,d.useRef)(null),A=(0,d.useRef)(null),B=(0,d.useRef)(null),[C,D]=(0,d.useState)(!1),E=(0,d.useCallback)(()=>D(!0),[]),F=(0,d.useCallback)(a=>("creative"===a?y:z).current,[]),G=(0,d.useCallback)(()=>{B.current?.play(),B.current=null},[]),H=$(a),I=!v,{start:J,release:K,cancel:L,switchNow:M,reset:N}=(0,l.f)({onFirstHold:G,disabled:!m||I&&!C});return(0,d.useEffect)(()=>{x.current=w},[w]),(0,d.useLayoutEffect)(()=>{u();let a=0,b=()=>{cancelAnimationFrame(a);let b=window.location.hash.slice(1);if("featured-work"!==b&&"useful-work"!==b)return;let c="useful-work"===b?"useful":"creative",d=e.f.getState();d.mode!==c&&d.setMode(c),d.hasStarted||d.setStarted(),s.C.returning||(a=requestAnimationFrame(()=>{let a=document.getElementById(b);if(!a)return;let c=x.current;c?(c.resize(),c.scrollTo(a,{immediate:!0,force:!0})):a.scrollIntoView()}))};return b(),window.addEventListener("hashchange",b),()=>{cancelAnimationFrame(a),window.removeEventListener("hashchange",b)}},[u]),(0,d.useEffect)(()=>(0,f.f)(()=>{"back"===k.k.target&&(0,k.Q)(F($(k.k.front)))},50),[F]),(0,d.useEffect)(()=>{if(I)return;let a=matchMedia("(prefers-reduced-motion: reduce)"),b=Z.flatMap(a=>{let b=F(a)?.querySelector("h1");return b?Array.from(b.children,(c,d)=>({line:c,heading:b,site:a,sign:d?1:-1})):[]}),c=-1,d=0/0;return(0,f.f)(()=>{let e=a.matches?0:k.k.progress,f=a.matches?0:3*r.h.x;if(c===e&&.02>Math.abs(f-d))return;c=e,d=f;let g=e?(0,k.j)():0;for(let{line:a,heading:c,site:d,sign:h}of b){let b="creative"===d?f*h:0;if(!e){a.style.transform=b?`translateX(${b}px)`:"";continue}let i=c.getBoundingClientRect(),j=k.k.x-(i.left+.5*i.width),l=k.k.y-(i.top+i.height*(.5+.25*h)),m=Math.hypot(j,l),n=(m-g)/Math.max(140,.44*i.width),o=Math.sin(e*Math.PI)/(1+n*n),p=(d===k.k.front?-1:1)*o,q=26*o/(m+125);a.style.transform=`translate3d(${b+j*q}px,${l*q}px,0) skewX(${3*p*h}deg) scale(${1+.055*p},${1-.025*p})`}},35)},[I,F]),(0,d.useLayoutEffect)(()=>{let a=F(e.f.getState().mode);if(!I||!a||(0,o.d)())return;let{tl:b,split:c}=(0,g.f)(a.querySelectorAll("[data-reveal]"),{stagger:.12,duration:1.2});return B.current=b,()=>{b.kill(),c.revert()}},[I,F]),(0,d.useLayoutEffect)(()=>{if((0,t.p)("/"),!s.C.returning)return;let a=requestAnimationFrame(()=>{let a=x.current;a?.resize();let b=s.C.scroll||document.documentElement.scrollHeight-innerHeight;window.scrollTo(0,b),a?.scrollTo(b,{immediate:!0,force:!0})});return()=>cancelAnimationFrame(a)},[]),(0,d.useEffect)(()=>{w&&(I?w.stop():w.start())},[w,I]),(0,d.useLayoutEffect)(()=>{k.k.front=a,(0,k.m)(F(a)),k.k.pendingSwap&&(k.k.pendingSwap=!1,("#featured-work"===location.hash||"#useful-work"===location.hash)&&history.replaceState(null,"",location.pathname+location.search),x.current?.scrollTo(0,{immediate:!0,force:!0}),window.scrollTo(0,0),A.current&&(A.current.textContent=`${n.e[a]} site`)),N(),k.k.target=v?"back":"intro",(0,k.Q)(F($(a))),document.documentElement.style.background=I?Y.useful:Y[a]},[a,v,I,N,F]),(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("main",{children:Z.map(c=>{let d=c===a;return(0,b.jsx)("div",{ref:"creative"===c?y:z,"aria-hidden":!d||void 0,inert:!d||I,className:d?void 0:"pointer-events-none fixed inset-0 z-[5] invisible overflow-hidden",children:"creative"===c?(0,b.jsx)(O,{}):(0,b.jsx)(X,{})},c)})}),(0,b.jsx)("p",{ref:A,className:"sr-only","aria-live":"polite"}),I&&(0,b.jsx)(p,{ready:C,onReady:E,onSkip:()=>{(0,c.m)(),e.f.getState().setStarted()},onStart:J,onRelease:K,onCancel:L,onActivate:M}),(0,b.jsx)(i.f,{color:I?Y.creative:Y[H]}),v&&(0,b.jsxs)("div",{className:"fixed bottom-8 left-1/2 z-[21] h-11 w-(--dock-width) -translate-x-1/2 [--dock-width:min(18.75rem,calc(100vw-2rem))]",children:[(0,b.jsx)(j.f,{mode:a,onHoldStart:J,onHoldEnd:K,onHoldCancel:L,onActivate:M}),(0,b.jsx)(q.f,{mode:a,onSwitch:M})]})]})}],32390)},12839,a=>{a.v({site:"ori2kq_site"})}]);