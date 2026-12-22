(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,(()=>{"use strict";return[28298,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"useRouterBFCache",{enumerable:!0,get:function(){return e}});let d=a.r(71645);function e(a,b,c){let[e,f]=(0,d.useState)(()=>({tree:a,renderTree:b,stateKey:c,next:null}));if(e.tree===a)return e;let g={tree:a,renderTree:b,stateKey:c,next:null},h=1,i=e,j=g;for(;null!==i&&h<1;){if(i.stateKey===c){j.next=i.next;break}{h++;let a={tree:i.tree,renderTree:i.renderTree,stateKey:i.stateKey,next:null};j.next=a,j=a}i=i.next}return f(g),g}("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},15783,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0});var d={createClientParams:function(){return f.createRenderParamsFromClient},createClientSearchParams:function(){return g.createRenderSearchParamsFromClient}};for(var e in d)Object.defineProperty(c,e,{enumerable:!0,get:d[e]});let f=a.r(97689),g=a.r(66996);("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},47257,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"ClientPageRoot",{enumerable:!0,get:function(){return j}});let d=a.r(43476),e=a.r(8372),f=a.r(71645),g=a.r(33906),h=a.r(61994),i=a.r(15783);function j({Component:a,serverProvidedParams:b}){let c,k;if(null!==b)c=b.searchParams,k=b.params;else{let a=(0,f.use)(e.LayoutRouterContext);k=null!==a?a.parentParams:{},c=(0,g.urlSearchParamsToParsedUrlQuery)((0,f.use)(h.SearchParamsContext))}let l=(0,i.createClientSearchParams)(c),m=(0,i.createClientParams)(k);return(0,d.jsx)(a,{params:m,searchParams:l})}("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},92825,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"ClientSegmentRoot",{enumerable:!0,get:function(){return h}});let d=a.r(43476),e=a.r(8372),f=a.r(71645),g=a.r(15783);function h({Component:a,slots:b,serverProvidedParams:c}){let i;if(null!==c)i=c.params;else{let a=(0,f.use)(e.LayoutRouterContext);i=null!==a?a.parentParams:{}}let j=(0,g.createClientParams)(i);return(0,d.jsx)(a,{...b,params:j})}("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},68017,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"HTTPAccessFallbackBoundary",{enumerable:!0,get:function(){return k}});let d=a.r(90809),e=a.r(43476),f=d._(a.r(71645)),g=a.r(90373),h=a.r(54394),i=a.r(8372);class j extends f.default.Component{constructor(a){super(a),this.state={triggeredStatus:void 0,previousPathname:a.pathname}}componentDidCatch(){}static getDerivedStateFromError(a){if((0,h.isHTTPAccessFallbackError)(a))return{triggeredStatus:(0,h.getAccessFallbackHTTPStatus)(a)};throw a}static getDerivedStateFromProps(a,b){return a.pathname!==b.previousPathname&&b.triggeredStatus?{triggeredStatus:void 0,previousPathname:a.pathname}:{triggeredStatus:b.triggeredStatus,previousPathname:a.pathname}}render(){let{notFound:a,forbidden:b,unauthorized:c,children:d}=this.props,{triggeredStatus:f}=this.state,g={[h.HTTPAccessErrorStatus.NOT_FOUND]:a,[h.HTTPAccessErrorStatus.FORBIDDEN]:b,[h.HTTPAccessErrorStatus.UNAUTHORIZED]:c};if(f){let i=f===h.HTTPAccessErrorStatus.NOT_FOUND&&a,j=f===h.HTTPAccessErrorStatus.FORBIDDEN&&b,k=f===h.HTTPAccessErrorStatus.UNAUTHORIZED&&c;return i||j||k?(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)("meta",{name:"robots",content:"noindex"}),!1,g[f]]}):d}return d}}function k({notFound:a,forbidden:b,unauthorized:c,children:d}){let h=(0,g.useUntrackedPathname)(),l=(0,f.useContext)(i.MissingSlotContext);return a||b||c?(0,e.jsx)(j,{pathname:h,notFound:a,forbidden:b,unauthorized:c,missingSlots:l,children:d}):(0,e.jsx)(e.Fragment,{children:d})}("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},77694,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0});var d={InstantValidationBoundaryContext:function(){return f.InstantValidationBoundaryContext},PlaceValidationBoundaryBelowThisLevel:function(){return f.PlaceValidationBoundaryBelowThisLevel},RenderValidationBoundaryAtThisLevel:function(){return f.RenderValidationBoundaryAtThisLevel},SlotMarker:function(){return f.SlotMarker}};for(var e in d)Object.defineProperty(c,e,{enumerable:!0,get:d[e]});let f=a.r(22976);("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},22976,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0});var d={InstantValidationBoundaryContext:function(){return f},PlaceValidationBoundaryBelowThisLevel:function(){return g},RenderValidationBoundaryAtThisLevel:function(){return h},SlotMarker:function(){return i}};for(var e in d)Object.defineProperty(c,e,{enumerable:!0,get:d[e]});let f=null,g=null,h=null,i=null;("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},39756,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0});var d={LoadingBoundaryProvider:function(){return x},default:function(){return z}};for(var e in d)Object.defineProperty(c,e,{enumerable:!0,get:d[e]});let f=a.r(90809),g=a.r(43476),h=f._(a.r(71645)),i=a.r(8372),j=a.r(1244),k=a.r(72383),l=a.r(91915),m=a.r(58442),n=a.r(68017);a.r(77694);let o=a.r(27828),p=a.r(28298);a.r(74180);let q=a.r(61994),r=a.r(33906),s=a.r(24988);function t(a,b,c){let d=a.getClientRects();if(0===d.length)return 0;let e=1/0;for(let a=0;a<d.length;a++){let b=d[a];b.top<e&&(e=b.top)}return e>=c()&&e<=b?1:2}function u(a){let b=h.default.useRef(null);return(0,h.useLayoutEffect)(()=>{let{scrollRef:c,renderTree:d}=a,e=c.forceScroll?c.scrollRef:d.data.scrollRef;if(null===e||!e.current)return;let f=null,g=c.hashFragment;if(g){if(null===(f="top"===g?document.body:document.getElementById(g)??document.getElementsByName(g)[0]??null)){e.current=!1,c.onlyHashChange=!1,c.hashFragment=null;return}}else f=b.current;if(null===f)return;let h=!1;(0,l.disableSmoothScrollDuringRouteTransition)(()=>{let a=document.documentElement,b=null,c=null,d=null,i=()=>{var c;let e,f;return null===d&&(c=b,d=!Number.isFinite(f=Number.parseFloat(e=getComputedStyle(a).scrollPaddingTop))||f<0?0:e.endsWith("px")?f:e.endsWith("%")?f/100*c:0),d};(g||(b=a.clientHeight,0!==(c=t(f,b,i))))&&((h=!0,e.current=!1,g)?f.scrollIntoView():1!==c&&(a.scrollTop=0,2===t(f,b,i)&&f.scrollIntoView()))},{dontForceLayout:!0,onlyHashChange:c.onlyHashChange}),h&&(c.onlyHashChange=!1,c.hashFragment=null)},void 0),(0,g.jsx)(h.Fragment,{ref:b,children:a.children})}function v({children:a,renderTree:b}){let c=(0,h.useContext)(i.GlobalLayoutRouterContext);if(!c)throw Error("invariant global layout router not mounted");return(0,g.jsx)(u,{scrollRef:c.scrollRef,renderTree:b,children:a})}function w({tree:a,segmentPath:b,debugNameContext:c,renderTree:d,params:e,url:f,isActive:k}){let l,m=(0,h.useContext)(i.GlobalLayoutRouterContext);if((0,h.useContext)(q.NavigationPromisesContext),!m)throw Error("invariant global layout router not mounted");let n=null!==d.data.prefetchRsc?d.data.prefetchRsc:d.data.rsc,o=(0,h.useDeferredValue)(d.data.rsc,n);if((0,s.isDeferredRsc)(o)){let a=(0,h.use)(o);null===a&&(0,h.use)(j.unresolvedThenable),l=a}else null===o&&(0,h.use)(j.unresolvedThenable),l=o;let p=l;return(0,g.jsx)(i.LayoutRouterContext.Provider,{value:{parentTree:a,parentRenderTree:d,parentSegmentPath:b,parentParams:e,parentLoadingData:null,debugNameContext:c,url:f,isActive:k},children:p})}function x({loading:a,children:b}){let c=(0,h.use)(i.LayoutRouterContext);return null===c?b:(0,g.jsx)(i.LayoutRouterContext.Provider,{value:{parentTree:c.parentTree,parentRenderTree:c.parentRenderTree,parentSegmentPath:c.parentSegmentPath,parentParams:c.parentParams,parentLoadingData:a,debugNameContext:c.debugNameContext,url:c.url,isActive:c.isActive},children:b})}function y({name:a,loading:b,children:c}){if(null!==b){let d=b[0],e=b[1],f=b[2];return(0,g.jsx)(h.Suspense,{name:a,fallback:(0,g.jsxs)(g.Fragment,{children:[e,f,d]}),children:c})}return(0,g.jsx)(g.Fragment,{children:c})}function z({parallelRouterKey:a,error:b,errorStyles:c,errorScripts:d,templateStyles:e,templateScripts:f,template:l,notFound:q,forbidden:s,unauthorized:t,segmentViewBoundaries:u}){let x=(0,h.useContext)(i.LayoutRouterContext);if(!x)throw Error("invariant expected layout router to be mounted");let{parentTree:A,parentRenderTree:B,parentSegmentPath:C,parentParams:D,parentLoadingData:E,url:F,isActive:G,debugNameContext:H}=x,I=A[0],J=null===C?[a]:C.concat([I,a]),K=A[1][a],L=B.slots?.get(a);(void 0===K||void 0===L)&&(0,h.use)(j.unresolvedThenable);let M=K[0],N=(0,o.createSegmentKey)(M),O=(0,p.useRouterBFCache)(K,L,N),P=[];do{let a=O.tree,h=O.renderTree,j=O.stateKey,o=a[0],p=D;if(Array.isArray(o)){let a=o[0],b=o[1],c=o[2],d=(0,r.getParamValueFromCacheKey)(b,c);null!==d&&(p={...D,[a]:d})}let u=function(a){if("/"===a)return"/";if("string"==typeof a)if("(__SLOT__)"===a)return;else return a+"/";return a[1]+"/"}(o),x=u??H,z=void 0===u?void 0:H,A=(0,g.jsxs)(v,{renderTree:h,children:[(0,g.jsx)(k.ErrorBoundary,{errorComponent:b,errorStyles:c,errorScripts:d,children:(0,g.jsx)(y,{name:z,loading:E,children:(0,g.jsx)(n.HTTPAccessFallbackBoundary,{notFound:q,forbidden:s,unauthorized:t,children:(0,g.jsxs)(m.RedirectBoundary,{children:[(0,g.jsx)(w,{url:F,tree:a,params:p,renderTree:h,segmentPath:J,debugNameContext:x,isActive:G&&j===N}),null]})})})}),null]}),B=(0,g.jsxs)(i.TemplateContext.Provider,{value:A,children:[e,f,l]},j);P.push(B),O=O.next}while(null!==O)return P}("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},37457,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"default",{enumerable:!0,get:function(){return h}});let d=a.r(90809),e=a.r(43476),f=d._(a.r(71645)),g=a.r(8372);function h(){let a=(0,f.useContext)(g.TemplateContext);return(0,e.jsx)(e.Fragment,{children:a})}("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},97689,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"createRenderParamsFromClient",{enumerable:!0,get:function(){return d}});let d=a.r(6831).createRenderParamsFromClient;("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},6831,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"createRenderParamsFromClient",{enumerable:!0,get:function(){return e}});let d=new WeakMap;function e(a){let b=d.get(a);if(b)return b;let c=Promise.resolve(a);return c.status="fulfilled",c.value=a,d.set(a,c),c}("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},66996,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"createRenderSearchParamsFromClient",{enumerable:!0,get:function(){return d}});let d=a.r(93504).createRenderSearchParamsFromClient;("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},93504,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"createRenderSearchParamsFromClient",{enumerable:!0,get:function(){return e}});let d=new WeakMap;function e(a){let b=d.get(a);if(b)return b;let c=Promise.resolve(a);return c.status="fulfilled",c.value=a,d.set(a,c),c}("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},27201,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"IconMark",{enumerable:!0,get:function(){return e}});let d=a.r(43476),e=()=>"u">typeof window?null:(0,d.jsx)("meta",{name:"«nxt-icon»"})},91915,(a,b,c)=>{function d(a,b={}){if(b.onlyHashChange)return void a();let c=document.documentElement;if("smooth"!==c.dataset.scrollBehavior)return void a();let e=c.style.scrollBehavior;c.style.scrollBehavior="auto",b.dontForceLayout||c.getClientRects(),a(),c.style.scrollBehavior=e}Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"disableSmoothScrollDuringRouteTransition",{enumerable:!0,get:function(){return d}})},79339,a=>{let b;var c=a.i(91572),d=a.i(27225),e=a.i(23279);function f(){if(window.AudioContext)try{b??=function(){let a,b,c,f=new AudioContext;function g(a,b=0){let c=f.createGain();return c.gain.value=b,c.connect(a),c}let h=g(f.destination),i={creative:g(h),useful:g(h)},j=new Map;function k(a){let b=j.get(a);if(b)return b;let c=fetch(`/audio/${a}.mp3`).then(a=>{if(!a.ok)throw Error(`Audio unavailable: ${a.status}`);return a.arrayBuffer()}).then(a=>f.decodeAudioData(a));return j.set(a,c),c.catch(()=>j.delete(a)),c}function l(a,b,c){let d=a.gain,e=f.currentTime,g=d.value;d.cancelScheduledValues(e),d.setValueAtTime(g,e),d.linearRampToValueAtTime(b,e+c)}let m=new Set;function n(c,e){a!==c&&d.f.getState().musicOn&&(a=c,k(c).then(d=>{if(a===c&&"closed"!==f.state){if(!m.has(c)){let a=f.createBufferSource();a.buffer=d,a.loop=!0,a.connect(i[c]);let e=Math.max(b??=f.currentTime+.03,f.currentTime);a.start(e,(e-b)%d.duration),m.add(c)}l(i.creative,+("creative"===c),e),l(i.useful,+("useful"===c),e)}}).catch(()=>{a===c&&(a=void 0)}))}let o=0;function p(){o++,c&&(l(c.volume,0,.5),c.source.stop(f.currentTime+.5),c=void 0)}function q(){l(h,+!document.hidden,.025)}function r(){let{mode:c,hasStarted:e,musicOn:f}=d.f.getState();f?e&&n(c,void 0===b?.03:.5):(a=void 0,l(i.creative,0,.025),l(i.useful,0,.025))}return q(),{ctx:f,hold:function(){p();let a=o,{mode:b,hasStarted:i,musicOn:j}=d.f.getState();i?n("creative"===b?"useful":"creative",e.U):j&&k(b),k("woush").then(b=>{if(a!==o||"closed"===f.state)return;let d=f.createBufferSource(),e=g(h,1);d.buffer=b,d.connect(e),c={source:d,volume:e},d.start()}).catch(()=>{})},release:p,sync:r,volume:q,retry:()=>{a||r()}}}(),d.f.getState().musicOn&&b.retry(),"running"!==b.ctx.state&&b.ctx.resume().catch(()=>{})}catch{}}a.s(["X",0,function(a){"hold"===a?b?.hold():(b?.release(),"cancel"===a&&b?.sync())},"g",0,function(){let a="portfolio:sound",e=d.f.getState();"off"===(0,c.h)(a)&&e.musicOn&&e.toggleMusic();let g=()=>b?.volume(),h=d.f.subscribe((d,e)=>{d.musicOn!==e.musicOn&&(0,c.D)(a,d.musicOn?"on":"off"),(d.mode!==e.mode||d.hasStarted!==e.hasStarted||d.musicOn!==e.musicOn)&&b?.sync()}),i=a=>{!a.isTrusted||!d.f.getState().hasStarted||a.target instanceof Element&&a.target.closest("[data-silent]")||f()},j=()=>{b?.ctx.state==="suspended"&&f()};return document.addEventListener("pointerdown",i,!0),document.addEventListener("pointerup",j,!0),document.addEventListener("keydown",i,!0),document.addEventListener("visibilitychange",g),()=>{h(),document.removeEventListener("pointerdown",i,!0),document.removeEventListener("pointerup",j,!0),document.removeEventListener("keydown",i,!0),document.removeEventListener("visibilitychange",g),b?.ctx.close(),b=void 0}},"m",0,f])},1801,a=>{var b=a.i(43476),c=a.i(71645),d=a.i(18566),e=a.i(27225),f=a.i(79339);function g(){let a=null===(0,d.useSelectedLayoutSegment)(),g=(0,e.f)(a=>a.musicOn),h=(0,e.f)(a=>a.hasStarted),i=(0,e.f)(a=>"creative"===a.mode),j=(0,e.f)(a=>a.toggleMusic);return(0,c.useEffect)(f.g,[]),(0,b.jsx)("button",{type:"button","data-silent":!0,"aria-label":"Background music","aria-pressed":g,title:g?"Mute music":"Enable music",className:`fixed z-[22] grid size-10 place-items-center rounded-full transition-colors hover:bg-current/10 ${a?"top-6":"bottom-6 bg-black/65"} right-4 md:right-6 ${a&&(!h||!i)?"text-black":"text-white"}`,onClick:()=>{j(),g||(0,f.m)()},children:(0,b.jsx)("svg",{width:"22",height:"22",viewBox:"0 0 22 22",stroke:"currentColor",strokeLinecap:"round","aria-hidden":"true",children:[4,10,17,8,13,5].map((a,c)=>(0,b.jsx)("path",{d:`M${3.5+3*c} ${11-a/2}v${a}`,className:`origin-center transition-transform duration-500 ${g?"":"scale-y-[0.15]"}`},c))})})}var h=a.i(69123),i=a.i(2980);function j(){let a=(0,c.useRef)(null);return(0,c.useEffect)(()=>{let b=a.current,c=matchMedia("(pointer:fine) and (hover:hover) and (prefers-reduced-motion:no-preference)"),d=document.documentElement,e=()=>{b.hidden=!0,d.classList.remove("custom-pointer")},f=a=>{if(!c.matches||"mouse"!==a.pointerType)return e();b.style.transform=`translate3d(${a.clientX}px,${a.clientY}px,0)`,b.hidden&&(b.hidden=!1,d.classList.add("custom-pointer"))};return window.addEventListener("pointermove",f),window.addEventListener("pointercancel",e),window.addEventListener("blur",e),d.addEventListener("pointerleave",e),c.addEventListener("change",e),()=>{e(),window.removeEventListener("pointermove",f),window.removeEventListener("pointercancel",e),window.removeEventListener("blur",e),d.removeEventListener("pointerleave",e),c.removeEventListener("change",e)}},[]),(0,b.jsx)("div",{ref:a,hidden:!0,"aria-hidden":"true",className:"pointer-dot"})}var k=a.i(47627),l=a.i(11900),m=a.i(27361),n=a.i(92783),o=a.i(79719),p=a.i(55652),q=a.i(94208),r=a.i(13898),s=a.i(23279),t=a.i(85839);function u(){let a=(0,c.useRef)(null),d=(0,c.useRef)(null),e=(0,c.useRef)(null),f=(0,c.useRef)(0);(0,c.useEffect)(()=>{if(a.current)return(0,t.W)(a.current)},[]);let{curtains:g}=(0,i.X)();return(0,c.useEffect)(()=>()=>(0,t.g)(!1),[g]),(0,k.s)(d,{vertexShader:l._,fragmentShader:n.n,transparent:!0,depthTest:!1,watchScroll:!1,renderOrder:-20,uniforms:{res:{name:"uRes",type:"2f",value:[1,1]},center:{name:"uCenter",type:"2f",value:[0,0]},radius:{name:"uRadius",type:"1f",value:0},project:{name:"uProject",type:"1f",value:0},top:{name:"uTop",type:"1f",value:0},home:{name:"uHome",type:"1f",value:0},pointer:{name:"uPointer",type:"2f",value:[0,0]},time:{name:"uTime",type:"1f",value:0},...(0,p.Q)(1)},onRender:a=>{(0,t.g)(!0);let b=innerWidth,c=innerHeight,d=!o.C.active&&!!o.C.hero,e=d?o.C.hero.getBoundingClientRect().top:0,f=(0,q.d)(),g=o.C.radius;if(a.visible=d?e>-c&&e<c:g>.5,!a.visible)return;(0,p.y)(a,(0,p.W)());let h=a.uniforms;h.res.value=[b,c],h.center.value=d?[b/2,c/2]:[o.C.x,c-o.C.y],h.radius.value=d?Math.hypot(b,c):g,h.project.value=o.C.project,h.home.value=+(s.k.progress>0&&!o.C.hero),h.top.value=e/c,h.pointer.value=f?[0,0]:[r.h.x,r.h.y],h.time.value=f?0:performance.now()/1e3}}),(0,k.s)(e,{vertexShader:m.f,fragmentShader:m.H,transparent:!0,watchScroll:!1,uniforms:{alpha:{name:"uAlpha",type:"1f",value:0}},onRender:a=>{++f.current>3&&(a.visible=!1)}}),(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("div",{ref:e,className:"pointer-events-none fixed top-0 left-0 size-px","aria-hidden":"true"}),(0,b.jsx)("div",{ref:d,className:"pointer-events-none fixed inset-0","aria-hidden":"true"}),(0,b.jsx)("div",{ref:a,className:"pointer-events-none invisible fixed inset-0 z-[60] opacity-0","aria-hidden":"true"})]})}a.s(["Providers",0,function({children:a}){return(0,c.useEffect)(()=>(0,r.T)(),[]),(0,b.jsxs)(h.y,{children:[(0,b.jsxs)(i.M,{children:[a,(0,b.jsx)(u,{})]}),(0,b.jsx)(g,{}),(0,b.jsx)(j,{})]})}],1801)},55652,a=>{var b=a.i(23279);a.s(["Q",0,a=>({reveal:{name:"uReveal",type:"3f",value:[0,0,0]},revealSide:{name:"uRevealSide",type:"1f",value:a},dpr:{name:"uDpr",type:"1f",value:1}}),"W",0,()=>"creative"===b.k.front?1:-1,"y",0,function(a,c){let d=(0,b.j)();return a.uniforms.reveal.value=[b.k.x,window.innerHeight-b.k.y,d],a.uniforms.revealSide.value=c,a.uniforms.dpr.value=a.renderer.pixelRatio,1===c||d>.5}])},13898,a=>{var b=a.i(89970);let c={x:0,y:0,rawX:0,rawY:0},d=!1;a.s(["T",0,function(){if(d)return()=>{};d=!0;let a=b.f.quickTo(c,"x",{duration:.5,ease:"power2.out"}),e=b.f.quickTo(c,"y",{duration:.5,ease:"power2.out"}),f=b=>{c.rawX=b.clientX,c.rawY=b.clientY,a(b.clientX/window.innerWidth*2-1),e(-(b.clientY/window.innerHeight*2)+1)};return window.addEventListener("pointermove",f,{passive:!0}),()=>{window.removeEventListener("pointermove",f),d=!1}},"h",0,c])},85839,a=>{var b=a.i(89970),c=a.i(94208),d=a.i(79719);let e=()=>{},f={phase:"idle",kind:"veil",path:"",gen:0,veil:null,glReady:!1,anims:[],faded:[],waiting:[],timer:0,endFade:e,navigated:!1},g=a=>new URL(a,window.location.href).pathname,h=()=>new Promise(a=>requestAnimationFrame(()=>a()));function i(a,c){f.gen++,f.phase="covering",f.kind=a,f.path=g(c),b.f.set(f.veil,{visibility:"visible",pointerEvents:"auto",opacity:0})}function j(a,b){"covering"===f.phase&&(f.phase="covered",f.navigated=!0,a.push(b,d.C.returning?{scroll:!1}:void 0),f.timer=window.setTimeout(n,4e3))}function k(a,h,k){if("idle"===f.phase){if((0,c.d)()){var l=a,n=h;return document.startViewTransition?(f.gen++,f.phase="covered",f.navigated=!0,f.kind="fade",f.path=g(n),document.startViewTransition(()=>new Promise(a=>{f.endFade=()=>{window.clearTimeout(f.timer),f.endFade=e,f.phase="idle",a()},l.push(n),f.timer=window.setTimeout(f.endFade,1e3)})),void 0):l.push(n)}if(!f.veil)return a.push(h);if("/#featured-work"===h&&d.C.hero&&f.glReady&&window.scrollY<8){m(),f.faded=[...document.querySelectorAll("[data-project-copy]")],f.anims.push(b.f.to(f.faded,{opacity:0,duration:.34,ease:"power2.out",onComplete:()=>j(a,h)}));return}i("veil",h),b.f.set(f.veil,{backgroundColor:k??getComputedStyle(document.documentElement).backgroundColor}),f.anims.push(b.f.to(f.veil,{opacity:1,duration:.7,ease:"power2.inOut",onComplete:()=>j(a,h)}))}}let l=()=>{let a,b;return 1.15*(a=innerWidth/2,b=innerHeight/2,Math.hypot(Math.max(a,window.innerWidth-a),Math.max(b,window.innerHeight-b)))};function m(){i("blob","/"),Object.assign(d.C,{active:!0,returning:!0,x:innerWidth/2,y:innerHeight/2,radius:l()})}function n(){if("covered"!==f.phase)return;window.clearTimeout(f.timer),f.phase="uncovering","blob"!==f.kind&&b.f.set(f.veil,{pointerEvents:"none"});let a=()=>o();"blob"===f.kind?d.C.returning||!d.C.hero?(d.C.returning&&f.anims.push(b.f.to("[data-leave]",{opacity:1,delay:.38,duration:.64,ease:"power3.out"})),f.anims.push(b.f.to(d.C,{x:innerWidth*d.C.originX,y:innerHeight*d.C.originY,radius:0,duration:1.05,ease:"power3.inOut",onComplete:a}))):f.anims.push(b.f.delayedCall(.42,a)):f.anims.push(b.f.to(f.veil,{opacity:0,duration:.8,ease:"power3.out",onComplete:a}));let c=f.waiting;for(let a of(f.waiting=[],c))a(!0)}function o(){for(let a of f.anims)a.kill();for(let a of(f.anims=[],window.clearTimeout(f.timer),f.phase="idle",d.C.active=d.C.returning=!1,d.C.radius=0,f.faded))a.style.removeProperty("opacity");f.faded=[],f.veil&&b.f.set(f.veil,{opacity:0,visibility:"hidden",pointerEvents:"none"});let a=f.waiting;for(let b of(f.waiting=[],a))b(!1)}function p(){if(f.navigated=!0,"idle"===f.phase){"/"===location.pathname&&d.C.hero&&f.glReady&&f.veil&&!(0,c.d)()&&(m(),f.phase="covered",f.timer=window.setTimeout(n,4e3));return}if("uncovering"===f.phase)return o();if(f.gen++,"fade"===f.kind)return f.endFade();if("covering"===f.phase){for(let a of f.anims)a.kill();f.anims=[],b.f.to(f.faded,{opacity:1,duration:.3,ease:"power2.out"}),f.phase="covered"}n()}a.s(["$",0,function(a,e,g){if("idle"===f.phase){if((0,c.d)()||!f.glReady||!f.veil)return k(a,e);i("blob",e),f.faded=[...document.querySelectorAll("[data-leave]")],Object.assign(d.C,{active:!0,project:g.project,scroll:scrollY,x:g.x,y:g.y,radius:0,originX:g.x/innerWidth,originY:g.y/innerHeight}),f.anims.push(b.f.to(f.faded,{opacity:0,duration:.48,ease:"power2.out"}),b.f.to(d.C,{x:innerWidth/2,y:innerHeight/2,duration:.87,ease:"power3.inOut"}),b.f.to(d.C,{radius:l(),duration:1.08,ease:"power3.inOut",onComplete:()=>{Object.assign(d.C,{x:innerWidth/2,y:innerHeight/2,radius:l()}),j(a,e)}}))}},"O",0,k,"W",0,function(a){return f.veil=a,window.addEventListener("popstate",p),()=>{window.removeEventListener("popstate",p),o(),f.veil=null}},"g",0,a=>{f.glReady=a},"p",0,function(a){if(!f.navigated)return null;if("covered"!==f.phase||a!==f.path)return Promise.resolve(!1);if("fade"===f.kind)return f.endFade(),Promise.resolve(!1);if(!f.waiting.length){if(d.C.returning){let a=[...document.querySelectorAll("[data-leave]")];f.faded.push(...a),b.f.set(a,{opacity:0})}!async function(a){let b=performance.now()+1200;if(await h(),await h(),a!==f.gen)return;let c=[...document.images].filter(a=>{let b=a.getBoundingClientRect();return b.bottom>0&&b.right>0&&b.top<window.innerHeight&&b.left<window.innerWidth});await Promise.race([Promise.all(c.map(a=>a.decode().catch(e))),new Promise(a=>setTimeout(a,Math.max(0,b-performance.now())))]),await h(),await h(),a===f.gen&&n()}(f.gen)}return new Promise(a=>f.waiting.push(a))}])},11900,a=>{var b=a.i(27361);let c=`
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
}`;a.s(["_",0,c,"z",0,d])},92783,a=>{var b=a.i(75129);let c=`
float halo(float d, float width) {
  float x = d / width;
  return 1.0 / (1.0 + x*x);
}

float scatter(vec2 p) {
  vec3 q = fract(p.xyx * vec3(0.1031, 0.1030, 0.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

// Two differentially rotating hot paths. Short token packets trail the core.
vec3 crucible(vec2 p, float t) {
  float r = length(p);
  float a = atan(p.y, p.x + 0.00001);
  float d = r - 0.46 - 0.025 * sin(2.0*a + t);
  float e = length(p + vec2(0.075*sin(t), 0.14*cos(t*0.83))) - 0.43;
  float phase = 0.5 + 0.5*sin(3.0*a - 1.8*t);
  float token = fract(5.09296*a - t*2.1);
  float spark = smoothstep(0.12,0.74,token)*(1.0-smoothstep(0.76,0.94,token));
  float light = halo(d,0.012) + halo(e,0.008 + 0.01*phase);
  float heat = halo(d,0.060) + halo(e,0.055);
  float dust = spark * halo(d-0.038,0.003) * phase;
  // Staggered layers around the hot path. Each stream advances independently.
  float band = (d - 0.077) * 31.0;
  float layer = clamp(floor(band),0.0,3.0);
  float lane = (48.0 + layer*12.0)*a/6.283185 - t*(2.3 + layer*0.62);
  float gate = smoothstep(-0.05,0.12,band)*(1.0-smoothstep(3.84,4.0,band));
  vec2 chip = abs(fract(vec2(lane,band))-0.5);
  float tokenShape = 1.0 - smoothstep(0.32,0.405,max(chip.x,chip.y*1.38));
  float pulse = pow(0.5+0.5*cos(a*5.0-t*2.0-layer*0.76),5.0);
  float layers = gate*(tokenShape*(0.12 + 0.86*pulse) + halo(chip.y-0.45,0.033)*0.22);
  float currents = halo(d+0.07+0.02*sin(5.0*a+t),0.002) * (0.32+phase);
  return vec3(0.11,0.064,0.048)*halo(d,0.52)
       + vec3(1.0,0.49,0.105)*(layers + 0.46*currents)
       + vec3(0.83,0.45,0.23) * (0.74*heat + dust)
       + vec3(1.0,0.93,0.84) * (1.40*light + 0.18*heat);
}

// A moving lattice. Every point connects to the same neighbours from either cell.
vec2 pointAt(vec2 id, float t) {
  return 0.5 + 0.32*sin(vec2(0.84,1.18)*t + 6.28318*vec2(scatter(id),scatter(id+9.1)));
}
vec3 nexus(vec2 p, float t) {
  p = mat2(0.96,0.28,-0.28,0.96)*p;
  p.y += 0.075*sin(p.x*5.0 + t);
  float envelope = halo(p.y,0.25) * halo(p.x,0.76);
  vec2 grid = p*6.5 + vec2(t*0.36,0.0);
  vec2 cell = floor(grid);
  float nodes = 0.0, links = 0.0, packets = 0.0;
  for (int j=0; j<9; j++) {
    vec2 id = cell + vec2(mod(float(j),3.0),floor(float(j)/3.0)) - 1.0;
    vec2 a = id + pointAt(id,t);
    vec2 d = grid-a;
    float dist = length(d);
    float power = 0.5 + 0.5*sin(t*2.0+id.x-id.y);
    float beacon = halo(dist-0.18*power,0.011)*power*(1.0-power);
    nodes += (halo(dist,0.033)*2.5 + halo(dist,0.14)*0.5)*(0.36+power) + beacon;
    for (int k=0; k<2; k++) {
      vec2 next = id + vec2(float(k),1.0-float(k));
      vec2 v = next+pointAt(next,t)-a;
      float u = clamp(dot(d,v)/dot(v,v),0.0,1.0);
      float edge = length(d-v*u);
      float pulse = u - fract(0.62*t+scatter(id)+0.47*float(k));
      links += 0.42 * halo(edge,0.009);
      packets += halo(edge,0.016)*halo(pulse,0.11)
               + 1.7*halo(edge,0.034)*halo(pulse,0.031);
    }
  }
  float flux = nodes + packets;
  return envelope * (vec3(0.008,0.11,0.25) + vec3(0.05,0.73,1.0)*(flux+links)
          + vec3(0.92,1.0,1.0)*max(0.0,flux-0.58));
}

// A perspective grid of compute tiles and two perpendicular dispatch lanes.
vec3 computeFloor(vec2 p, float t) {
  float depth = 1.0 / max(0.065, 0.14-p.y);
  vec2 grid = mat2(0.92,0.39,-0.39,0.92)*vec2(p.x*depth*2.5,depth*1.52);
  vec2 id = floor(grid);
  vec2 cell = abs(fract(grid)-0.5);
  float edge = max(cell.x,cell.y);
  float lit = pow(0.5 + 0.5*cos(1.07*id.x + 0.8*id.y - 3.2*t),4.0);
  float tile = 1.0 - smoothstep(0.395,0.43,edge);
  float border = halo(edge-0.40,0.023);
  float cores = smoothstep(0.08,0.21,min(abs(fract(grid*5.0).x-0.5),abs(fract(grid*5.0).y-0.5)));
  vec2 path = abs(fract(grid)-0.5);
  float bus = halo(path.y-0.5,0.022)*halo(fract(grid.x*0.125-t*0.42)-0.5,0.048)
            + halo(path.x-0.5,0.018)*halo(fract(grid.y*0.16+t*0.35)-0.5,0.034);
  float falloff = smoothstep(0.03,0.16,-p.y) * (1.0-smoothstep(0.23,0.52,-p.y));
  return falloff*(vec3(0.31,0.09,0.68)*(0.12+lit)*(tile*(0.45+0.34*cores)+0.89*border)
                 + vec3(1.0,0.64,1.0)*bus);
}

vec3 bellows(vec2 p, float t) {
  float x = p.x*12.0;
  float env = 0.58 + 0.32*sin(1.4*x - t) + 0.1*cos(3.0*x + 1.2*t);
  float y = p.y + 0.04*sin(x+t) + 0.027*sin(2.9*x-1.7*t);
  float d = y + 0.044*env*sin(4.0*x + 14.0*y + 2.4*t)
              + 0.024*sin(x*5.1 - t*3.0 - 33.0*y);
  float slot = x*3.0;
  float gate = (1.0-smoothstep(0.28,0.49,abs(fract(slot)-0.5)));
  float blocks = gate * halo(d,0.11) * (0.5+0.5*sin(floor(slot)*0.62-t*4.0));
  float mist = sin(3.6*x + 21.0*y + t) + cos(6.2*x - 37.0*y - t);
  float wake = halo(y + 0.046*mist, 0.073) * (0.48 + 0.21*mist);
  return computeFloor(p,t) + vec3(1.0,0.88,1.0)*halo(d,0.005)*1.48
       + vec3(0.84,0.28,1.0)*halo(d,0.016)
       + vec3(0.44,0.16,0.66)*(wake*0.65 + halo(d,0.055)*0.36 + blocks*0.15);
}

vec3 artwork(float project, vec2 p, float time) {
  float t = time * 0.58;
  if (project < 1.5) return crucible(p,t);
  if (project < 2.5) return nexus(p+vec2(0.18,0.04),t);
  return bellows(p+vec2(0.0,0.065),t);
}
`,d=`
${b.f}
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
${c}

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
  vec2 origin = vec2(mix(0.73, 0.60, narrow), 0.71);
  vec2 scale = vec2(aspect, 1.0) / (1.0 - 0.42*narrow);
  vec2 hero = (uv - origin) * scale;

  // Centre the lens on the ring, network or waveform in artwork coordinates.
  // Refraction follows the liquid edge and eases out as the aperture opens.
  vec2 focus = uProject < 1.5 ? vec2(-0.39, -0.26)
             : uProject < 2.5 ? vec2(-0.18, -0.04) : vec2(0.0, -0.065);
  float zoom = 1.0 - smoothstep(0.03, 0.68, uRadius / min(uRes.x, uRes.y));
  float rim = smoothstep(0.45, 1.0, r / max(edge, 1.0));
  vec2 lens = focus + delta / uRes.y * (1.15 + rim * (0.12 + warp));
  vec2 p = mix(hero, lens, zoom) - uPointer * 0.022 * scale;
  vec3 color = artwork(uProject, p, t);
  color *= mix(smoothstep(0.04, 0.45, uv.y), 1.0, zoom);
  color += (scatter(gl_FragCoord.xy)-0.5)*0.012;
  gl_FragColor = vec4(clamp(color, 0.0, 1.0) * a, a);
}`;a.s(["i",0,c,"n",0,d])},75129,a=>{var b=a.i(27361);let c=`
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
`;a.s(["f",0,c])}]})(),18566,(a,b,c)=>{b.exports=a.r(76562)}]);