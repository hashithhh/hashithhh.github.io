(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,(()=>{"use strict";return[28298,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"useRouterBFCache",{enumerable:!0,get:function(){return e}});let d=a.r(71645);function e(a,b,c){let[e,f]=(0,d.useState)(()=>({tree:a,renderTree:b,stateKey:c,next:null}));if(e.tree===a)return e;let g={tree:a,renderTree:b,stateKey:c,next:null},h=1,i=e,j=g;for(;null!==i&&h<1;){if(i.stateKey===c){j.next=i.next;break}{h++;let a={tree:i.tree,renderTree:i.renderTree,stateKey:i.stateKey,next:null};j.next=a,j=a}i=i.next}return f(g),g}("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},15783,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0});var d={createClientParams:function(){return f.createRenderParamsFromClient},createClientSearchParams:function(){return g.createRenderSearchParamsFromClient}};for(var e in d)Object.defineProperty(c,e,{enumerable:!0,get:d[e]});let f=a.r(97689),g=a.r(66996);("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},47257,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"ClientPageRoot",{enumerable:!0,get:function(){return j}});let d=a.r(43476),e=a.r(8372),f=a.r(71645),g=a.r(33906),h=a.r(61994),i=a.r(15783);function j({Component:a,serverProvidedParams:b}){let c,k;if(null!==b)c=b.searchParams,k=b.params;else{let a=(0,f.use)(e.LayoutRouterContext);k=null!==a?a.parentParams:{},c=(0,g.urlSearchParamsToParsedUrlQuery)((0,f.use)(h.SearchParamsContext))}let l=(0,i.createClientSearchParams)(c),m=(0,i.createClientParams)(k);return(0,d.jsx)(a,{params:m,searchParams:l})}("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},92825,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"ClientSegmentRoot",{enumerable:!0,get:function(){return h}});let d=a.r(43476),e=a.r(8372),f=a.r(71645),g=a.r(15783);function h({Component:a,slots:b,serverProvidedParams:c}){let i;if(null!==c)i=c.params;else{let a=(0,f.use)(e.LayoutRouterContext);i=null!==a?a.parentParams:{}}let j=(0,g.createClientParams)(i);return(0,d.jsx)(a,{...b,params:j})}("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},68017,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"HTTPAccessFallbackBoundary",{enumerable:!0,get:function(){return k}});let d=a.r(90809),e=a.r(43476),f=d._(a.r(71645)),g=a.r(90373),h=a.r(54394),i=a.r(8372);class j extends f.default.Component{constructor(a){super(a),this.state={triggeredStatus:void 0,previousPathname:a.pathname}}componentDidCatch(){}static getDerivedStateFromError(a){if((0,h.isHTTPAccessFallbackError)(a))return{triggeredStatus:(0,h.getAccessFallbackHTTPStatus)(a)};throw a}static getDerivedStateFromProps(a,b){return a.pathname!==b.previousPathname&&b.triggeredStatus?{triggeredStatus:void 0,previousPathname:a.pathname}:{triggeredStatus:b.triggeredStatus,previousPathname:a.pathname}}render(){let{notFound:a,forbidden:b,unauthorized:c,children:d}=this.props,{triggeredStatus:f}=this.state,g={[h.HTTPAccessErrorStatus.NOT_FOUND]:a,[h.HTTPAccessErrorStatus.FORBIDDEN]:b,[h.HTTPAccessErrorStatus.UNAUTHORIZED]:c};if(f){let i=f===h.HTTPAccessErrorStatus.NOT_FOUND&&a,j=f===h.HTTPAccessErrorStatus.FORBIDDEN&&b,k=f===h.HTTPAccessErrorStatus.UNAUTHORIZED&&c;return i||j||k?(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)("meta",{name:"robots",content:"noindex"}),!1,g[f]]}):d}return d}}function k({notFound:a,forbidden:b,unauthorized:c,children:d}){let h=(0,g.useUntrackedPathname)(),l=(0,f.useContext)(i.MissingSlotContext);return a||b||c?(0,e.jsx)(j,{pathname:h,notFound:a,forbidden:b,unauthorized:c,missingSlots:l,children:d}):(0,e.jsx)(e.Fragment,{children:d})}("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},77694,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0});var d={InstantValidationBoundaryContext:function(){return f.InstantValidationBoundaryContext},PlaceValidationBoundaryBelowThisLevel:function(){return f.PlaceValidationBoundaryBelowThisLevel},RenderValidationBoundaryAtThisLevel:function(){return f.RenderValidationBoundaryAtThisLevel},SlotMarker:function(){return f.SlotMarker}};for(var e in d)Object.defineProperty(c,e,{enumerable:!0,get:d[e]});let f=a.r(22976);("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},22976,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0});var d={InstantValidationBoundaryContext:function(){return f},PlaceValidationBoundaryBelowThisLevel:function(){return g},RenderValidationBoundaryAtThisLevel:function(){return h},SlotMarker:function(){return i}};for(var e in d)Object.defineProperty(c,e,{enumerable:!0,get:d[e]});let f=null,g=null,h=null,i=null;("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},39756,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0});var d={LoadingBoundaryProvider:function(){return x},default:function(){return z}};for(var e in d)Object.defineProperty(c,e,{enumerable:!0,get:d[e]});let f=a.r(90809),g=a.r(43476),h=f._(a.r(71645)),i=a.r(8372),j=a.r(1244),k=a.r(72383),l=a.r(91915),m=a.r(58442),n=a.r(68017);a.r(77694);let o=a.r(27828),p=a.r(28298);a.r(74180);let q=a.r(61994),r=a.r(33906),s=a.r(24988);function t(a,b,c){let d=a.getClientRects();if(0===d.length)return 0;let e=1/0;for(let a=0;a<d.length;a++){let b=d[a];b.top<e&&(e=b.top)}return e>=c()&&e<=b?1:2}function u(a){let b=h.default.useRef(null);return(0,h.useLayoutEffect)(()=>{let{scrollRef:c,renderTree:d}=a,e=c.forceScroll?c.scrollRef:d.data.scrollRef;if(null===e||!e.current)return;let f=null,g=c.hashFragment;if(g){if(null===(f="top"===g?document.body:document.getElementById(g)??document.getElementsByName(g)[0]??null)){e.current=!1,c.onlyHashChange=!1,c.hashFragment=null;return}}else f=b.current;if(null===f)return;let h=!1;(0,l.disableSmoothScrollDuringRouteTransition)(()=>{let a=document.documentElement,b=null,c=null,d=null,i=()=>{var c;let e,f;return null===d&&(c=b,d=!Number.isFinite(f=Number.parseFloat(e=getComputedStyle(a).scrollPaddingTop))||f<0?0:e.endsWith("px")?f:e.endsWith("%")?f/100*c:0),d};(g||(b=a.clientHeight,0!==(c=t(f,b,i))))&&((h=!0,e.current=!1,g)?f.scrollIntoView():1!==c&&(a.scrollTop=0,2===t(f,b,i)&&f.scrollIntoView()))},{dontForceLayout:!0,onlyHashChange:c.onlyHashChange}),h&&(c.onlyHashChange=!1,c.hashFragment=null)},void 0),(0,g.jsx)(h.Fragment,{ref:b,children:a.children})}function v({children:a,renderTree:b}){let c=(0,h.useContext)(i.GlobalLayoutRouterContext);if(!c)throw Error("invariant global layout router not mounted");return(0,g.jsx)(u,{scrollRef:c.scrollRef,renderTree:b,children:a})}function w({tree:a,segmentPath:b,debugNameContext:c,renderTree:d,params:e,url:f,isActive:k}){let l,m=(0,h.useContext)(i.GlobalLayoutRouterContext);if((0,h.useContext)(q.NavigationPromisesContext),!m)throw Error("invariant global layout router not mounted");let n=null!==d.data.prefetchRsc?d.data.prefetchRsc:d.data.rsc,o=(0,h.useDeferredValue)(d.data.rsc,n);if((0,s.isDeferredRsc)(o)){let a=(0,h.use)(o);null===a&&(0,h.use)(j.unresolvedThenable),l=a}else null===o&&(0,h.use)(j.unresolvedThenable),l=o;let p=l;return(0,g.jsx)(i.LayoutRouterContext.Provider,{value:{parentTree:a,parentRenderTree:d,parentSegmentPath:b,parentParams:e,parentLoadingData:null,debugNameContext:c,url:f,isActive:k},children:p})}function x({loading:a,children:b}){let c=(0,h.use)(i.LayoutRouterContext);return null===c?b:(0,g.jsx)(i.LayoutRouterContext.Provider,{value:{parentTree:c.parentTree,parentRenderTree:c.parentRenderTree,parentSegmentPath:c.parentSegmentPath,parentParams:c.parentParams,parentLoadingData:a,debugNameContext:c.debugNameContext,url:c.url,isActive:c.isActive},children:b})}function y({name:a,loading:b,children:c}){if(null!==b){let d=b[0],e=b[1],f=b[2];return(0,g.jsx)(h.Suspense,{name:a,fallback:(0,g.jsxs)(g.Fragment,{children:[e,f,d]}),children:c})}return(0,g.jsx)(g.Fragment,{children:c})}function z({parallelRouterKey:a,error:b,errorStyles:c,errorScripts:d,templateStyles:e,templateScripts:f,template:l,notFound:q,forbidden:s,unauthorized:t,segmentViewBoundaries:u}){let x=(0,h.useContext)(i.LayoutRouterContext);if(!x)throw Error("invariant expected layout router to be mounted");let{parentTree:A,parentRenderTree:B,parentSegmentPath:C,parentParams:D,parentLoadingData:E,url:F,isActive:G,debugNameContext:H}=x,I=A[0],J=null===C?[a]:C.concat([I,a]),K=A[1][a],L=B.slots?.get(a);(void 0===K||void 0===L)&&(0,h.use)(j.unresolvedThenable);let M=K[0],N=(0,o.createSegmentKey)(M),O=(0,p.useRouterBFCache)(K,L,N),P=[];do{let a=O.tree,h=O.renderTree,j=O.stateKey,o=a[0],p=D;if(Array.isArray(o)){let a=o[0],b=o[1],c=o[2],d=(0,r.getParamValueFromCacheKey)(b,c);null!==d&&(p={...D,[a]:d})}let u=function(a){if("/"===a)return"/";if("string"==typeof a)if("(__SLOT__)"===a)return;else return a+"/";return a[1]+"/"}(o),x=u??H,z=void 0===u?void 0:H,A=(0,g.jsxs)(v,{renderTree:h,children:[(0,g.jsx)(k.ErrorBoundary,{errorComponent:b,errorStyles:c,errorScripts:d,children:(0,g.jsx)(y,{name:z,loading:E,children:(0,g.jsx)(n.HTTPAccessFallbackBoundary,{notFound:q,forbidden:s,unauthorized:t,children:(0,g.jsxs)(m.RedirectBoundary,{children:[(0,g.jsx)(w,{url:F,tree:a,params:p,renderTree:h,segmentPath:J,debugNameContext:x,isActive:G&&j===N}),null]})})})}),null]}),B=(0,g.jsxs)(i.TemplateContext.Provider,{value:A,children:[e,f,l]},j);P.push(B),O=O.next}while(null!==O)return P}("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},37457,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"default",{enumerable:!0,get:function(){return h}});let d=a.r(90809),e=a.r(43476),f=d._(a.r(71645)),g=a.r(8372);function h(){let a=(0,f.useContext)(g.TemplateContext);return(0,e.jsx)(e.Fragment,{children:a})}("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},97689,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"createRenderParamsFromClient",{enumerable:!0,get:function(){return d}});let d=a.r(6831).createRenderParamsFromClient;("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},6831,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"createRenderParamsFromClient",{enumerable:!0,get:function(){return e}});let d=new WeakMap;function e(a){let b=d.get(a);if(b)return b;let c=Promise.resolve(a);return c.status="fulfilled",c.value=a,d.set(a,c),c}("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},66996,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"createRenderSearchParamsFromClient",{enumerable:!0,get:function(){return d}});let d=a.r(93504).createRenderSearchParamsFromClient;("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},93504,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"createRenderSearchParamsFromClient",{enumerable:!0,get:function(){return e}});let d=new WeakMap;function e(a){let b=d.get(a);if(b)return b;let c=Promise.resolve(a);return c.status="fulfilled",c.value=a,d.set(a,c),c}("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},27201,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"IconMark",{enumerable:!0,get:function(){return e}});let d=a.r(43476),e=()=>"u">typeof window?null:(0,d.jsx)("meta",{name:"«nxt-icon»"})},91915,(a,b,c)=>{function d(a,b={}){if(b.onlyHashChange)return void a();let c=document.documentElement;if("smooth"!==c.dataset.scrollBehavior)return void a();let e=c.style.scrollBehavior;c.style.scrollBehavior="auto",b.dontForceLayout||c.getClientRects(),a(),c.style.scrollBehavior=e}Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"disableSmoothScrollDuringRouteTransition",{enumerable:!0,get:function(){return d}})},1801,a=>{var b=a.i(43476),c=a.i(71645),d=a.i(18566),e=a.i(27225),f=a.i(79339);function g(){let a=null===(0,d.useSelectedLayoutSegment)(),g=(0,e.o)(a=>a.musicOn),h=(0,e.o)(a=>a.hasStarted),i=(0,e.o)(a=>"creative"===a.mode),j=(0,e.o)(a=>a.toggleMusic);return(0,c.useEffect)(f.g,[]),(0,b.jsx)("button",{type:"button","data-silent":!0,"aria-label":"Sound","aria-pressed":g,title:g?"Turn the sound off":"Turn the sound on",className:`sound-control fixed z-[22] grid size-10 place-items-center rounded-full transition-colors hover:bg-current/10 ${a?"top-6":"on-page bottom-6 bg-black/65"} right-4 md:right-6 ${a&&(!h||!i)?"text-black [--focus:#111]":"text-white"}`,onPointerEnter:()=>{g||(0,f.h)(i?"creative":"useful")},onClick:a=>{a.detail&&a.currentTarget.blur(),j(),g||(0,f.m)()},children:(0,b.jsx)("svg",{width:"24",height:"24",viewBox:"0 0 22 22",stroke:"currentColor",strokeWidth:"1.75",strokeLinecap:"round","aria-hidden":"true",children:[6,12,18,9,14].map((a,c)=>(0,b.jsx)("path",{d:`M${4+3.5*c} ${11-a/2}v${a}`,style:{animationDelay:`${-.37*c}s`}},c))})})}var h=a.i(69123),i=a.i(2980);function j(){let a=(0,c.useRef)(null);return(0,c.useEffect)(()=>{let b=a.current,c=matchMedia("(pointer:fine) and (hover:hover) and (prefers-reduced-motion:no-preference)"),d=document.documentElement,e=()=>{b.hidden=!0,d.classList.remove("custom-pointer")},f=a=>{if(!c.matches||"mouse"!==a.pointerType)return e();b.style.transform=`translate3d(${a.clientX}px,${a.clientY}px,0)`,b.hidden&&(b.hidden=!1,d.classList.add("custom-pointer"))};return window.addEventListener("pointermove",f),window.addEventListener("pointercancel",e),window.addEventListener("blur",e),d.addEventListener("pointerleave",e),c.addEventListener("change",e),()=>{e(),window.removeEventListener("pointermove",f),window.removeEventListener("pointercancel",e),window.removeEventListener("blur",e),d.removeEventListener("pointerleave",e),c.removeEventListener("change",e)}},[]),(0,b.jsx)("div",{ref:a,hidden:!0,"aria-hidden":"true",className:"pointer-dot"})}var k=a.i(47627),l=a.i(52472),m=a.i(27361);let n=`
${m.f}
attribute vec3 aVertexPosition;
attribute vec2 aTextureCoord;
uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform vec2 uFrame;
varying vec2 vUv;
void main() {
gl_Position = uPMatrix * uMVMatrix * vec4(aVertexPosition, 1.0);
vUv = vec2(aTextureCoord.x, aTextureCoord.y * uFrame.x + uFrame.y);
}`;var o=a.i(92783),p=a.i(79719),q=a.i(55652),r=a.i(94208),s=a.i(13898),t=a.i(16122),u=a.i(23279),v=a.i(85839);function w(){let a=(0,c.useRef)(null),d=(0,c.useRef)(null);(0,c.useEffect)(()=>{if(a.current)return(0,v.W)(a.current)},[]);let{curtains:e}=(0,i.X)();return(0,c.useEffect)(()=>()=>(0,v.g)(!1),[e]),(0,k.s)(d,{passive:!0,vertexShader:n,fragmentShader:o.n,transparent:!0,depthTest:!1,watchScroll:!1,renderOrder:-20,uniforms:{res:{name:"uRes",type:"2f",value:[1,1]},center:{name:"uCenter",type:"2f",value:[0,0]},radius:{name:"uRadius",type:"1f",value:0},project:{name:"uProject",type:"1f",value:0},top:{name:"uTop",type:"1f",value:0},frame:{name:"uFrame",type:"2f",value:[1,0]},home:{name:"uHome",type:"1f",value:0},pointer:{name:"uPointer",type:"2f",value:[0,0]},time:{name:"uTime",type:"1f",value:0},...(0,q.Q)(1)},onRender:a=>{(0,v.g)(!0);let{width:b,height:c}=t.f,d=!p.C.active&&!!p.C.hero,e=d?p.C.hero.getBoundingClientRect().top:0,f=(0,r.d)(),g=p.C.radius;if(a.visible=d?Math.abs(e)<c+l.f.above:g>.5,!a.visible)return;(0,q.y)(a,(0,q.W)());let h=a.uniforms;h.res.value=[b,c],h.frame.value=l.f.frame(c),h.center.value=d?[b/2,c/2]:[p.C.x,c-p.C.y],h.radius.value=d?Math.hypot(b,c):g,h.project.value=p.C.project,h.home.value=+(u.k.progress>0&&!p.C.hero),h.top.value=e/c,h.pointer.value=f?[0,0]:[s.h.x,s.h.y],h.time.value=f?0:performance.now()/1e3}}),(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("div",{ref:d,className:"webgl-screen pointer-events-none fixed inset-0","aria-hidden":"true"}),(0,b.jsx)("div",{ref:a,className:"pointer-events-none invisible fixed inset-0 z-[60] opacity-0","aria-hidden":"true"})]})}a.s(["Providers",0,function({children:a}){return(0,c.useEffect)(()=>(0,s.T)(),[]),(0,b.jsxs)(h.y,{children:[(0,b.jsxs)(i.M,{children:[a,(0,b.jsx)(w,{})]}),(0,b.jsx)(g,{}),(0,b.jsx)(j,{})]})}],1801)},92783,a=>{let b=`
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
}`;a.s(["i",0,d,"n",0,e],92783)}]})(),93773,a=>{a.v(b=>Promise.all(["static/chunks/0ho6w7142_eac.js"].map(b=>a.l(b))).then(()=>b(19737)))}]);