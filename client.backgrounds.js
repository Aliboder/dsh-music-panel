window.__ModuleLoader__.load({id:"dsh-music-panel",chunk:"client.backgrounds.js",deps:[],factory:function(lf){"use strict";var $e=null;function Se(ge){return $e?$e.request(ge):window.requestAnimationFrame(ge)}function Ce(ge){$e?$e.cancel(ge):window.cancelAnimationFrame(ge)}function za(){var ge=(()=>{var et=Object.defineProperty,ut=Object.getOwnPropertyDescriptor,Na=Object.getOwnPropertyNames,La=Object.prototype.hasOwnProperty,Ga=(e,t)=>{for(var r in t)et(e,r,{get:t[r],enumerable:!0})},Qa=(e,t,r,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of Na(t))!La.call(e,a)&&a!==r&&et(e,a,{get:()=>t[a],enumerable:!(o=ut(t,a))||o.enumerable});return e},Wa=e=>Qa(et({},"__esModule",{value:!0}),e),Rr={};Ga(Rr,{DEFAULT_LATENT_BACKGROUND_TUNING:()=>gt,DEFAULT_MONET_BACKGROUND_TUNING:()=>rt,DEFAULT_NOMAND_BACKGROUND_TUNING:()=>ot,DEFAULT_SORA_BACKGROUND_TUNING:()=>Ht,DEFAULT_VISUALIZER_BACKGROUND_MODE:()=>Ft,FirstFrameContext:()=>Or,VISUALIZER_BACKGROUND_MODE_IDS:()=>rf,VISUALIZER_BACKGROUND_REGISTRY:()=>ef,VisualizerBackgroundRenderer:()=>af,getVisualizerBackgroundRegistryEntry:()=>Da,hasVisualizerBackgroundMode:()=>tf});var Ha=["cadenza","claddagh","classic","diorama","nebbia","fume","hanabi","lumiere","machi","monet","partita","pendolo","sonnet","still","tempera","tilt"],Ya=["common","latent","monet","nomand","sora","url"],Ft="latent",cf=new Set(Ha),uf=new Set(Ya),ae=globalThis.__MP_REACT__||{},U=typeof ae.memo=="function"&&typeof ae.forwardRef=="function"?ae:Object.assign({},ae,{memo:typeof ae.memo=="function"?ae.memo:e=>e,forwardRef:typeof ae.forwardRef=="function"?ae.forwardRef:e=>e,createContext:typeof ae.createContext=="function"?ae.createContext:e=>({Provider:t=>t.children,Consumer:()=>null,_currentValue:e}),useContext:typeof ae.useContext=="function"?ae.useContext:()=>null,lazy:typeof ae.lazy=="function"?ae.lazy:()=>()=>null,Suspense:ae.Suspense||(e=>e&&e.children||null)}),we=U,ff=U.Children,df=U.createElement,mf=U.cloneElement,gf=U.isValidElement,Mr=U.createContext,Ee=U.forwardRef,Be=U.memo,pf=U.Component,hf=U.Fragment,vf=U.StrictMode,Af=U.Activity,ue=U.useState,yf=U.useReducer,K=U.useEffect,tt=U.useLayoutEffect||U.useEffect,xf=U.useInsertionEffect||U.useLayoutEffect||U.useEffect,z=U.useRef,ee=U.useMemo,Ot=U.useCallback,kr=U.useContext,bf=U.useId||(()=>""),Sf=U.useImperativeHandle,_f=U.useDebugValue||(()=>{}),Cf=U.useSyncExternalStore||(()=>{}),wf=U.useTransition||(()=>[!1,e=>e()]),Ef=U.useDeferredValue||(e=>e),Bf=U.startTransition||(e=>e()),Rf=U.useOptimistic||(e=>e),Mf=U.use,kf=U.createRef,If=U.Suspense,Uf=U.lazy,Tf=U.PureComponent,Ff=U.version,P="M12 2.6l2.95 5.98 6.6.96-4.78 4.66 1.13 6.58L12 17.68l-5.9 3.1 1.13-6.58L2.45 9.54l6.6-.96L12 2.6z";function k(e){return function(r){const o=Number(r&&r.size)||24;return we.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:o,height:o,viewBox:"0 0 24 24",fill:"currentColor",stroke:"currentColor",strokeWidth:1,"aria-hidden":"true",style:r&&r.style,className:r&&r.className},we.createElement("path",{d:e}))}}var Of=k(P),Df=k("M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 5a4 4 0 1 1 0 8 4 4 0 0 1 0-8z"),Xa=k(P),Ka=k(P),Ir=k(P),ja=k(P),Ja=k(P),qa=k("M4 4h16v16H4z"),Vf=k(P),zf=k(P),Pf=k(P),Nf=k("M12 5v14M5 12h14"),Lf=k(P),Gf=k(P),Qf=k(P),Wf=k(P),Hf=k(P),Yf=k(P),Xf=k("M21 12a9 9 0 1 1-2.64-6.36M21 3v6h-6"),Kf=k(P),jf=k(P),Jf=k(P),qf=k(P),Zf=k(P),$f=k(P),e0=k(P),t0=k(P),r0=k(P),o0=k(P),a0=k("M4 7h3l2-3h6l2 3h3v12H4zM12 10a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"),n0=k("M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c4 4 4 14 0 18M12 3c-4 4-4 14 0 18"),i0=k("M6 6l12 12M18 6L6 18"),s0=k("M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 2v20a10 10 0 0 0 0-20z"),l0=k("M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM20 4L8.5 15.5M20 20L8.5 8.5"),c0=k(P),u0=k(P),f0=k(P),d0=k(P),m0=k(P),Le=e=>e,Ge=e=>null,Fe=e=>null,Dt=(e,t)=>{const r=e.indexOf(t);return e[(r+1)%e.length]??e[0]},Ur=globalThis.__MP_REACT__||{},Vt=Ur.createElement,ne=Ur.Fragment;function Za(e,t,r){const o={};let a;for(const n of Object.keys(t||{}))if(n==="children")a=t[n];else{if(n==="key")continue;o[n]=t[n]}return r!==void 0&&(o.key=r),Array.isArray(a)?Vt.apply(null,[e,o].concat(a)):a===void 0?Vt(e,o):Vt(e,o,a)}function p(e,t,r){return Za(e,t,r)}var Q=p,g0=we.createContext(null),zt=()=>null,$a=zt,en=zt,ft=zt,pe=typeof MPFramer<"u"&&MPFramer!==null?MPFramer:typeof globalThis<"u"&&globalThis.MPFramer||{},tn=new Proxy({},{get:(e,t)=>function(o){return we.createElement(t,o)}}),Qe=pe.motion||tn,Pt=pe.AnimatePresence||(e=>e&&e.children||null),p0=pe.MotionConfig||(e=>e&&e.children||null),h0=pe.LayoutGroup||(e=>e&&e.children||null),v0=pe.useMotionValue||function(t){let r=t;return{get:()=>r,set:o=>{r=o},on:()=>()=>{},subscribe:()=>()=>{},destroy:()=>{}}},rn=pe.useSpring||(e=>e),on=pe.useTransform||((e,t)=>({get:()=>typeof t=="function"?t(e&&typeof e.get=="function"?e.get():e):0,set:()=>{},on:()=>()=>{},subscribe:()=>()=>{},destroy:()=>{}})),A0=pe.useMotionValueEvent||function(t,r,o){we.useEffect(()=>{if(!t||typeof t.on!="function")return;const a=t.on(r,o);return r==="change"&&typeof t.get=="function"&&o(t.get()),typeof a=="function"?a:void 0},[t,r,o])},y0=pe.useDragControls||(()=>({start:()=>{},subscribe:()=>()=>{}})),Tr=pe.motionValue||(e=>{let t=e;return{get:()=>t,set:r=>{t=r},on:()=>()=>{},subscribe:()=>()=>{},destroy:()=>{}}}),x0=pe.useReducedMotion||(()=>!1),b0=pe.animate||(()=>({stop:()=>{}})),Fr="data-picture-arriving",Or=Mr(null),dt=()=>{const e=kr(Or);return tt(()=>{e?.claim()},[e]),Ot(()=>e?.drawn(),[e])},an=Mr(!1),nn=()=>kr(an),sn=(e,t,r,o)=>{if(!e.has(t)&&e.size>=o){const a=e.keys().next();a.done||e.delete(a.value)}return e.set(t,r),r},We=(e,t,r)=>Math.max(t,Math.min(r,e)),Nt=(e,t,r)=>e+(t-e)*r,ln={r:255,g:255,b:255},cn=e=>Number.isFinite(e),un=(e,t)=>`rgba(${Math.round(We(e.r,0,255))}, ${Math.round(We(e.g,0,255))}, ${Math.round(We(e.b,0,255))}, ${t})`,fn=e=>{if(!e)return"fallback";if(e.startsWith("#")){const r=e.slice(1),o=a=>Number.parseInt(a,16);return/^[0-9a-fA-F]{3}$/.test(r)?{r:o(r[0]+r[0]),g:o(r[1]+r[1]),b:o(r[2]+r[2])}:/^[0-9a-fA-F]{6}$/.test(r)?{r:o(r.slice(0,2)),g:o(r.slice(2,4)),b:o(r.slice(4,6))}:"fallback"}const t=e.match(/^rgba?\(([^)]+)\)$/);if(t){const[r,o,a]=t[1].split(",").slice(0,3).map(n=>Number.parseFloat(n.trim()));return[r,o,a].every(cn)?{r,g:o,b:a}:"fallback"}return"passthrough"},Dr=new Map,dn=512,mt=e=>{const t=typeof e=="string"?e.trim():"";let r=Dr.get(t);return r===void 0&&(r=sn(Dr,t,fn(t),dn)),{normalized:t,parsed:r}},W=(e,t)=>{const r=We(t,0,1),{normalized:o,parsed:a}=mt(e);return a==="passthrough"?o:un(a==="fallback"?ln:a,r)},Lt=e=>{const{parsed:t}=mt(e);return typeof t=="string"?null:{...t}},mn=(e,t,r,o=1)=>{const a=We(r,0,1),n=mt(e).parsed,i=mt(t).parsed;return typeof n=="string"||typeof i=="string"?W(a>=.5?t:e,o):`rgba(${Math.round(Nt(n.r,i.r,a))}, ${Math.round(Nt(n.g,i.g,a))}, ${Math.round(Nt(n.b,i.b,a))}, ${We(o,0,1)})`},gn=e=>Math.max(0,Math.min(1,e)),pn=(e,t)=>t>=1?1:gn((e-t)/(1-t)),hn=e=>1-(1-e)**3,vn=(e,t)=>e.length===t.length&&e.every((r,o)=>r===t[o]),Gt=(e,t,r)=>{const o=e.join("|"),a=ee(()=>o.split("|"),[o]),[n,i]=ue(a),s=z(a);return K(()=>{const c=s.current,l=g=>{s.current=g,i(g)};if(vn(c,a))return;if(t<=0||c.length!==a.length){l(a);return}const u=g=>g>=1?a:a.map((h,y)=>mn(c[y],h,g)),f=r?.get()??1;if(r&&f<1){const g=h=>l(u(pn(h,f)));return r.on("change",g)}const m=performance.now();let d=0;const v=g=>{const h=Math.min(1,(g-m)/t);l(u(h>=1?1:hn(h))),h<1&&(d=Se(v))};return d=Se(v),()=>Ce(d)},[a,t,r]),t<=0?a:n},Re=24,Oe=96,An=()=>{if(typeof navigator>"u")return!1;const e=navigator.userAgent,t=/iPad|iPhone|iPod/i.test(e)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,r=/WebKit/i.test(e),o=/CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo|YaBrowser|GSA/i.test(e);return t&&r&&!o},yn=e=>new Promise(t=>{if(typeof document>"u"){t(null);return}const r=new Image;r.crossOrigin="anonymous",r.decoding="async",r.onload=()=>{try{const o=document.createElement("canvas"),a=document.createElement("canvas");o.width=Re,o.height=Re,a.width=Oe,a.height=Oe;const n=o.getContext("2d"),i=a.getContext("2d");if(!n||!i){t(null);return}const s=r.naturalWidth||r.width,c=r.naturalHeight||r.height,l=Math.min(s,c),u=Math.max(0,(s-l)/2),f=Math.max(0,(c-l)/2);n.imageSmoothingEnabled=!0,n.imageSmoothingQuality="high",n.drawImage(r,u,f,l,l,0,0,Re,Re),i.imageSmoothingEnabled=!0,i.imageSmoothingQuality="high",i.globalAlpha=1,i.drawImage(o,0,0,Re,Re,0,0,Oe,Oe),[{x:-8,y:-8,size:Oe+16,alpha:.22},{x:6,y:0,size:Oe,alpha:.14},{x:0,y:6,size:Oe,alpha:.14}].forEach(({x:d,y:v,size:g,alpha:h})=>{i.globalAlpha=h,i.drawImage(o,0,0,Re,Re,d,v,g,g)}),i.globalAlpha=1,t(a.toDataURL("image/jpeg",.72))}catch(o){console.warn("[FluidBackground] Failed to build soft focus cover",o),t(null)}},r.onerror=()=>t(null),r.src=e}),Qt=320,xn=640,bn=1e3,Vr=(e,t)=>{e.fillStyle="#000",e.fillStyle=t;const r=String(e.fillStyle),[o,a,n]=r.startsWith("#")?[1,3,5].map(i=>parseInt(r.slice(i,i+2),16)):r.match(/[\d.]+/g)??["0","0","0"];return[r,`rgba(${o}, ${a}, ${n}, 0)`]},Wt=(e,t)=>{const r=document.createElement("canvas");return r.width=e,r.height=t,r},He=null,Sn=()=>{if(He!==null)return He;try{const e=Wt(4,1).getContext("2d",{willReadFrequently:!0});!e||typeof e.filter!="string"?He=!1:(e.filter="blur(1px)",e.fillStyle="#fff",e.fillRect(2,0,1,1),He=e.getImageData(1,0,1,1).data[3]>0)}catch{He=!1}return He},_n=(e,t)=>{const{width:r,height:o}=e,a=r/Math.max(1,t*2.5),n=[];let i=r,s=o;for(;i/2>=a&&i>2&&s>2;)i=Math.ceil(i/2),s=Math.ceil(s/2),n.push([i,s]);const c=[...n,...n.slice(0,-1).reverse(),[r,o]];let l=e;for(const[u,f]of c){const m=Wt(u,f),d=m.getContext("2d");if(!d)return l;d.imageSmoothingEnabled=!0,d.imageSmoothingQuality="high",d.drawImage(l,0,0,u,f),l=m}return l},Cn=(e,t,r,o)=>{const a=Wt(t,r),n=a.getContext("2d");if(!n)return null;const i=Math.max(t/e.width,r/e.height)*1.5,s=e.width*i,c=e.height*i,l=40*1.5*t/o,u=Sn();return u&&(n.filter=`blur(${l}px)`),n.imageSmoothingEnabled=!0,n.imageSmoothingQuality="high",n.drawImage(e,(t-s)/2,(r-c)/2,s,c),u?a:_n(a,l)},wn=(e,t,r,o)=>{const a=e.getContext("2d");if(!a)return;const{width:n,height:i}=e;if(a.clearRect(0,0,n,i),!t)return;a.drawImage(t,0,0,n,i);const s=Math.hypot(n,i),c=n*i/s,l=i/s*c,u=n/s*c,f=a.createLinearGradient(n/2-l,i/2-u,n/2+l,i/2+u),[m,d]=Vr(a,r),[v,g]=Vr(a,o);f.addColorStop(0,m),f.addColorStop(.5,d),f.addColorStop(.5,g),f.addColorStop(1,v),a.globalCompositeOperation="overlay",a.globalAlpha=.4,a.fillStyle=f,a.fillRect(0,0,n,i),a.globalCompositeOperation="source-over",a.globalAlpha=1},En=({image:e,primaryColor:t,secondaryColor:r,onDrawn:o})=>{const a=z(null),[n,i]=ue(null);tt(()=>{const u=a.current;if(!u)return;const f=()=>{const d=u.clientWidth,v=u.clientHeight;i(g=>g&&g.width===d&&g.height===v?g:{width:d,height:v})};if(f(),typeof ResizeObserver>"u")return;const m=new ResizeObserver(f);return m.observe(u),()=>m.disconnect()},[]);const s=z(o);tt(()=>{s.current=o});const c=z(!1),l=z(null);return tt(()=>{const u=a.current;if(!u||!n)return;if(n.width>0&&n.height>0){const m=Math.max(1,Math.round(Qt*n.height/n.width));(u.width!==Qt||u.height!==m)&&(u.width=Qt,u.height=m);let d=l.current;e?(!d||d.image!==e||d.width!==u.width||d.height!==u.height||d.cssWidth!==n.width)&&(d={image:e,width:u.width,height:u.height,cssWidth:n.width,canvas:Cn(e,u.width,u.height,n.width)}):d=null,l.current=d,wn(u,d?.canvas??null,t,r)}if(c.current)return;const f=Se(()=>{c.current=!0,s.current()});return()=>Ce(f)},[n,e,t,r]),p("canvas",{ref:a,"aria-hidden":"true",className:"absolute inset-0 w-full h-full"})},Bn=Be(({coverUrl:e,theme:t})=>{const r=ee(An,[]),[o,a]=ue(null),[n,i]=Gt([t.primaryColor,t.secondaryColor],bn);K(()=>{let _=!1;return!r||!e?(a(null),()=>{_=!0}):(a(null),yn(e).then(C=>{_||a(C)}),()=>{_=!0})},[e,r]);const s=dt(),c=z(0),[l,u]=ue([]),[f,m]=ue(()=>new Set),d=z(new Set);K(()=>{const _=new Set(l.map(C=>C.image));d.current.forEach(C=>{_.has(C)||(C.close(),d.current.delete(C))})},[l]),K(()=>()=>{d.current.forEach(_=>_.close()),d.current.clear()},[]),K(()=>{if(r)return;if(!e){u([]);return}let _=!1;const C=new Image;return C.decoding="async",C.src=e,C.decode().then(()=>{const T=Math.min(1,xn/Math.max(C.naturalWidth,C.naturalHeight));return createImageBitmap(C,{resizeWidth:Math.max(1,Math.round(C.naturalWidth*T)),resizeHeight:Math.max(1,Math.round(C.naturalHeight*T)),resizeQuality:"high"})}).then(T=>{if(_){T.close();return}d.current.add(T),u(F=>{const M=F[F.length-1];return M&&M.sourceCover===e?F:(c.current+=1,[...M?[M]:[],{image:T,sourceCover:e,key:c.current}])})},()=>{_||(u(T=>T.length>0?T:(c.current+=1,[{image:null,sourceCover:e,key:c.current}])),s())}),()=>{_=!0}},[e,r,s]);const v=nn(),g=z(v);tt(()=>{g.current=v});const[h,y]=ue(null);K(()=>{(!e||r)&&s()},[e,r,s]);const b=Ot(_=>{g.current&&y(_),m(C=>C.has(_)?C:new Set(C).add(_)),s()},[s]),[x,S]=ue(null),A=l[l.length-1],w=!!e&&!r&&!(A&&A.sourceCover===e&&A.key===x),I=r?o??e??null:null,E=r&&!!o,B=ee(()=>({transform:`scale(${E?1.28:1.2}) translateZ(0)`,opacity:E?.94:.3,willChange:"transform, opacity",backfaceVisibility:"hidden",WebkitBackfaceVisibility:"hidden"}),[E]);return Q("div",{className:"absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0",style:{isolation:"isolate",contain:"paint",transform:"translateZ(0)"},...w?{[Fr]:""}:{},children:[e?Q(ne,{children:[r?p("img",{src:I??e,alt:"","aria-hidden":"true",draggable:!1,decoding:"async",className:"absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-out",style:B}):Q(ne,{children:[p("div",{className:"absolute inset-0 w-full h-full transition-colors duration-1000",style:{backgroundColor:t.backgroundColor,opacity:.8}}),l.map((_,C)=>{const T=C===l.length-1,F=f.has(_.key);return p(Qe.div,{className:"absolute inset-0 w-full h-full",style:{willChange:"opacity"},initial:{opacity:T?0:1},animate:{opacity:T&&!F?0:1},transition:{duration:_.key===h?0:1.5,ease:"easeInOut"},onAnimationComplete:()=>{T&&F&&(u(M=>M.filter(Y=>Y.key===_.key)),m(M=>M.has(_.key)?new Set([_.key]):M),S(_.key))},children:p(En,{image:_.image,primaryColor:n,secondaryColor:i,onDrawn:()=>b(_.key)})},_.key)})]}),r&&Q(ne,{children:[!E&&p("img",{src:e,alt:"","aria-hidden":"true",draggable:!1,decoding:"async",className:"absolute inset-0 w-full h-full object-cover",style:{transform:"scale(1.36) translateZ(0)",opacity:.12,willChange:"transform, opacity",backfaceVisibility:"hidden",WebkitBackfaceVisibility:"hidden"}}),p("div",{className:"absolute inset-0 w-full h-full",style:{backgroundColor:t.backgroundColor,opacity:.28}}),p("div",{className:"absolute inset-0 w-full h-full",style:{background:`radial-gradient(circle at 20% 20%, ${t.accentColor}55 0%, transparent 42%), radial-gradient(circle at 80% 28%, ${t.secondaryColor}50 0%, transparent 44%), radial-gradient(circle at 50% 78%, ${t.primaryColor}28 0%, transparent 52%)`,opacity:E?.52:.7}})]})]}):p("div",{className:"absolute inset-0 w-full h-full transition-colors duration-1000",style:{backgroundColor:t.backgroundColor,opacity:.8}}),(!e||r||A&&!A.image)&&p("div",{className:"absolute inset-0 w-full h-full",style:{background:`linear-gradient(to bottom right, ${n}, transparent, ${i})`,opacity:r?.2:.4,mixBlendMode:r?"normal":"overlay"}})]})},(e,t)=>{if(e.coverUrl!==t.coverUrl)return!1;const r=e.theme,o=t.theme;return r.backgroundColor===o.backgroundColor&&r.primaryColor===o.primaryColor&&r.secondaryColor===o.secondaryColor}),Rn=Bn,Mn=e=>0,kn=e=>null,In=e=>"ready",Un=e=>{switch(e.type){case"circle":return"bass";case"square":return"lowMid";case"triangle":return"mid";case"cross":return"treble";default:return"default"}},Tn=e=>e==="triangle"?"polygon(50% 0%, 0% 100%, 100% 100%)":e==="cross"?"polygon(20% 0%, 0% 20%, 30% 50%, 0% 80%, 20% 100%, 50% 70%, 80% 100%, 100% 80%, 70% 50%, 100% 20%, 80% 0%, 50% 30%)":"none",Fn=(e,t)=>{const o=(e.type==="circle"||e.type==="square")&&!e.filled;return{border:o?`1px solid ${t.secondaryColor}`:"none",backgroundColor:o?"transparent":t.secondaryColor,borderRadius:e.type==="circle"?"50%":"0%",opacity:e.opacity,clipPath:Tn(e.type)}},On=e=>({left:`${e.initialX}%`,top:`${e.initialY}%`,width:e.size,height:e.size,animationDuration:`${e.duration}s`,animationDelay:`${e.delay}s`,"--geometric-dir":e.reverse?-1:1,"--geometric-rotate":`${e.initialRotation}deg`}),Dn=(e,t)=>{if(e.iconSlot===null||t.length===0)return null;const r=t[Math.floor(e.iconSlot*t.length)];return In(r)==="loading"?"loading":kn(r)},Vn=({disabled:e=!1})=>e?null:p("div",{className:"absolute inset-0 pointer-events-none",style:{background:"radial-gradient(circle, transparent 40%, rgba(0,0,0,0.6) 100%)"}}),zn=({theme:e,audioPower:t,audioBands:r,shapes:o,particles:a,hideShapes:n,disableVignette:i,paused:s})=>{const c=f=>{const d=rn(f||t,{stiffness:300,damping:30});return on(d,[10,200],[.95,1.45])},l={bass:c(r?.bass),lowMid:c(r?.lowMid),mid:c(r?.mid),vocal:c(r?.vocal),treble:c(r?.treble),default:c(t)},u=e.lyricsIcons||[];return Q("div",{className:s?"absolute inset-0 geometric-paused":"absolute inset-0",children:[!n&&Q(ne,{children:[o.map(f=>{const m=Dn(f,u),d=m==="loading"?null:m;return Q("div",{className:"absolute geometric-drift",style:On(f),children:[p(Qe.div,{className:"w-full h-full transition-[color,background-color,border-color,opacity] duration-1000",style:{...Fn(f,e),...m!==null?{opacity:0}:{},scale:l[Un(f)]}}),f.iconSlot!==null&&p("div",{className:"absolute inset-0 transition-opacity duration-1000",style:{opacity:d?1:0},children:p(Qe.div,{className:"w-full h-full flex items-center justify-center geometric-pulse transition-colors duration-1000",style:{color:e.secondaryColor,scale:l.vocal,animationDuration:`${f.duration*.5}s`,animationDelay:`${f.delay}s`,"--geometric-peak":f.opacity*3},children:d&&p(d,{size:f.size,strokeWidth:1,absoluteStrokeWidth:!0})})})]},f.id)}),a.map(f=>p("div",{className:"absolute rounded-full geometric-rise transition-colors duration-1000",style:{backgroundColor:e.accentColor,width:f.size,height:f.size,left:`${f.left}%`,top:`${f.top}%`,animationDuration:`${f.duration}s`,animationDelay:`${f.delay}s`,"--geometric-peak":f.opacity}},`p-${f.id}`))]}),p(Vn,{disabled:i})]})},Pn=({theme:e,audioPower:t,audioBands:r,seed:o,hideShapes:a=!1,disableVignette:n=!1,paused:i=!1})=>{Mn(e.lyricsIcons);const s=ee(()=>{const l=["circle","square","triangle","cross"];let u=0;return Array.from({length:15}).map((f,m)=>{const d=u<6&&Math.random()>.7?Math.random():null;return d!==null&&(u+=1),{id:m,type:l[Math.floor(Math.random()*l.length)],iconSlot:d,initialX:Math.random()*100,initialY:Math.random()*100,size:40+Math.random()*100,duration:d!==null?20+Math.random()*20:30+Math.random()*30,delay:Math.random()*5,opacity:.11+Math.random()*.08,reverse:Math.random()>.5,filled:Math.random()<.3,initialRotation:Math.random()*360}})},[o]),c=ee(()=>Array.from({length:20}).map((l,u)=>({id:u,size:Math.random()*4+1,left:Math.random()*100,top:Math.random()*100,opacity:Math.random()*.3,duration:15+Math.random()*20,delay:Math.random()*10})),[o]);return p(Qe.div,{className:"absolute inset-0",initial:!1,animate:{opacity:1},exit:{opacity:0},transition:{duration:.6,ease:"easeInOut"},children:p(zn,{theme:e,audioPower:t,audioBands:r,shapes:s,particles:c,hideShapes:a,disableVignette:n,paused:i})})},Nn=we.memo(e=>{const t=String(e.seed??"default");return p("div",{className:"absolute inset-0 overflow-hidden pointer-events-none",children:p(Pt,{mode:"sync",children:p(Pn,{...e},t)})})},(e,t)=>{if(e.seed!==t.seed||e.audioPower!==t.audioPower||e.hideShapes!==t.hideShapes||e.disableVignette!==t.disableVignette||e.paused!==t.paused)return!1;const r=e.audioBands,o=t.audioBands;if(!r!=!o)return!1;let a=!0;if(r&&o&&(a=r.bass===o.bass&&r.lowMid===o.lowMid&&r.mid===o.mid&&r.vocal===o.vocal&&r.treble===o.treble),!a)return!1;const n=e.theme,i=t.theme,s=n.backgroundColor===i.backgroundColor&&n.primaryColor===i.primaryColor&&n.secondaryColor===i.secondaryColor&&n.accentColor===i.accentColor,c=!!(n.lyricsIcons===i.lyricsIcons||n.lyricsIcons?.length===i.lyricsIcons?.length&&n.lyricsIcons?.every((l,u)=>l===i.lyricsIcons?.[u]));return s&&c}),Ln=Nn,Gn=Le({mode:"common",order:10,labelKey:"options.visualizerBackgroundModeCommon",labelFallback:"Common",glyph:Q(ne,{children:[p("path",{d:"M4 17l5-8 5 8z"}),p("circle",{cx:"17.5",cy:"8.5",r:"3",opacity:"0.55"})]}),command:{title:"Background: Common",description:"Switch background to general layout",keywords:["background general","common","general","\u901A\u7528\u80CC\u666F","ty","\u80CC\u666F\u5207\u6362\u5230 \u901A\u7528","\u80CC\u666F\u5207\u6362\u5230\u901A\u7528"]},song:({config:e,coverUrl:t,seed:r,staticMode:o})=>[o?null:r??null,e?.common?.useCoverColorBg?t??null:null],render:({config:e,theme:t,coverUrl:r,audioPower:o,audioBands:a,seed:n,staticMode:i,paused:s})=>{const c=e?.common,l=c?.useCoverColorBg??!1;return Q(ne,{children:[l&&p("div",{className:"absolute inset-0 z-0",children:p(Rn,{coverUrl:r,theme:t})}),p("div",{className:"absolute inset-0 z-0 transition-all duration-1000",style:{backgroundColor:t.backgroundColor,opacity:l?c?.opacity??.75:1}}),!i&&p("div",{className:"absolute inset-0 z-0",children:p(Ln,{theme:t,audioPower:o,audioBands:a,seed:n,hideShapes:c?.disableGeometricBackground??!1,disableVignette:c?.disableVignette??!1,paused:s})})]})},renderSettingsPanel:e=>p(ft,{...e}),renderQuickControls:({config:e,actions:t,t:r})=>{const o=e?.common?.useCoverColorBg??!1,a=!(e?.common?.disableVignette??!1);return Q(ne,{children:[p(Fe,{active:o,label:r(o?"theme.addCoverColor":"theme.useDefaultColor"),onToggle:()=>t?.common?.onCoverColorChange?.(!o),children:p(Ka,{size:14})}),p(Fe,{active:a,label:r("options.visualizerVignette"),onToggle:()=>t?.common?.onDisableVignetteChange?.(a),children:p(Xa,{size:14})})]})},resetSettings:e=>{e?.common?.onOpacityChange?.(.75),e?.common?.onCoverColorChange?.(!1),e?.common?.onDisableVignetteChange?.(!1),e?.common?.onDisableGeometricChange?.(!1)}}),rt={backgroundSource:"cover-derived",backgroundLayout:"full-overlay",backgroundBlurPx:6,backgroundOverlayOpacity:.74,backgroundGrayscale:0,backgroundSaturation:1.05,backgroundWash:.34,backgroundHalfPaneOffsetX:0,backgroundWashColorMode:"theme",backgroundWashCustomColor:"#8fb7ff",backgroundDriftEnabled:!0,backgroundDriftStrength:.5,backgroundStreaksEnabled:!0},ot={imageSource:"cover-derived",effect:"dithering",ditheringType:"8x8",size:3,colorSteps:4,originalColors:!1,inverted:!1,flutedGlassSize:.5,flutedGlassDistortion:.5,flutedGlassBlur:.08,paperTextureContrast:.32,paperTextureRoughness:.42,paperTextureFiber:.3,halftoneDotsSize:.5,halftoneDotsRadius:1.25,halftoneDotsContrast:.4,halftoneDotsOriginalColors:!1,halftoneDotsInverted:!1,lensDistortionSpread:.45,lensDistortionBulge:.3,lensDistortionDispersion:.65,overlayEnabled:!0,overlayOpacity:.35},gt={displayMode:"both",colorSource:"cover-theme",dynamicOnlyInPlayer:!0,enhancedBeatResponse:!0,ditheringSpeed:.1,ditheringAudioSpeed:1.2,ditheringSize:2.5,ditheringOpacity:.55,meshSpeed:.3,meshAudioSpeed:2,meshDistortion:.8,meshSwirl:.1,overlayEnabled:!0,overlayOpacity:.35},Ht={blank:!1},Qn=`#version 300 es
      precision mediump float;
      
      layout(location = 0) in vec4 a_position;
      
      uniform vec2 u_resolution;
      uniform float u_pixelRatio;
      uniform float u_imageAspectRatio;
      uniform float u_originX;
      uniform float u_originY;
      uniform float u_worldWidth;
      uniform float u_worldHeight;
      uniform float u_fit;
      uniform float u_scale;
      uniform float u_rotation;
      uniform float u_offsetX;
      uniform float u_offsetY;
      
      out vec2 v_objectUV;
      out vec2 v_objectBoxSize;
      out vec2 v_responsiveUV;
      out vec2 v_responsiveBoxGivenSize;
      out vec2 v_patternUV;
      out vec2 v_patternBoxSize;
      out vec2 v_imageUV;
      
      vec3 getBoxSize(float boxRatio, vec2 givenBoxSize) {
        vec2 box = vec2(0.);
        // fit = none
        box.x = boxRatio * min(givenBoxSize.x / boxRatio, givenBoxSize.y);
        float noFitBoxWidth = box.x;
        if (u_fit == 1.) { // fit = contain
          box.x = boxRatio * min(u_resolution.x / boxRatio, u_resolution.y);
        } else if (u_fit == 2.) { // fit = cover
          box.x = boxRatio * max(u_resolution.x / boxRatio, u_resolution.y);
        }
        box.y = box.x / boxRatio;
        return vec3(box, noFitBoxWidth);
      }
      
      void main() {
        gl_Position = a_position;
      
        vec2 uv = gl_Position.xy * .5;
        vec2 boxOrigin = vec2(.5 - u_originX, u_originY - .5);
        vec2 givenBoxSize = vec2(u_worldWidth, u_worldHeight);
        givenBoxSize = max(givenBoxSize, vec2(1.)) * u_pixelRatio;
        float r = u_rotation * 3.14159265358979323846 / 180.;
        mat2 graphicRotation = mat2(cos(r), sin(r), -sin(r), cos(r));
        vec2 graphicOffset = vec2(-u_offsetX, u_offsetY);
      
      
        // ===================================================
      
        float fixedRatio = 1.;
        vec2 fixedRatioBoxGivenSize = vec2(
        (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
        (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
        );
      
        v_objectBoxSize = getBoxSize(fixedRatio, fixedRatioBoxGivenSize).xy;
        vec2 objectWorldScale = u_resolution.xy / v_objectBoxSize;
      
        v_objectUV = uv;
        v_objectUV *= objectWorldScale;
        v_objectUV += boxOrigin * (objectWorldScale - 1.);
        v_objectUV += graphicOffset;
        v_objectUV /= u_scale;
        v_objectUV = graphicRotation * v_objectUV;
      
        // ===================================================
      
        v_responsiveBoxGivenSize = vec2(
        (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
        (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
        );
        float responsiveRatio = v_responsiveBoxGivenSize.x / v_responsiveBoxGivenSize.y;
        vec2 responsiveBoxSize = getBoxSize(responsiveRatio, v_responsiveBoxGivenSize).xy;
        vec2 responsiveBoxScale = u_resolution.xy / responsiveBoxSize;
      
        #ifdef ADD_HELPERS
        v_responsiveHelperBox = uv;
        v_responsiveHelperBox *= responsiveBoxScale;
        v_responsiveHelperBox += boxOrigin * (responsiveBoxScale - 1.);
        #endif
      
        v_responsiveUV = uv;
        v_responsiveUV *= responsiveBoxScale;
        v_responsiveUV += boxOrigin * (responsiveBoxScale - 1.);
        v_responsiveUV += graphicOffset;
        v_responsiveUV /= u_scale;
        v_responsiveUV.x *= responsiveRatio;
        v_responsiveUV = graphicRotation * v_responsiveUV;
        v_responsiveUV.x /= responsiveRatio;
      
        // ===================================================
      
        float patternBoxRatio = givenBoxSize.x / givenBoxSize.y;
        vec2 patternBoxGivenSize = vec2(
        (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
        (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
        );
        patternBoxRatio = patternBoxGivenSize.x / patternBoxGivenSize.y;
      
        vec3 boxSizeData = getBoxSize(patternBoxRatio, patternBoxGivenSize);
        v_patternBoxSize = boxSizeData.xy;
        float patternBoxNoFitBoxWidth = boxSizeData.z;
        vec2 patternBoxScale = u_resolution.xy / v_patternBoxSize;
      
        v_patternUV = uv;
        v_patternUV += graphicOffset / patternBoxScale;
        v_patternUV += boxOrigin;
        v_patternUV -= boxOrigin / patternBoxScale;
        v_patternUV *= u_resolution.xy;
        v_patternUV /= u_pixelRatio;
        if (u_fit > 0.) {
          v_patternUV *= (patternBoxNoFitBoxWidth / v_patternBoxSize.x);
        }
        v_patternUV /= u_scale;
        v_patternUV = graphicRotation * v_patternUV;
        v_patternUV += boxOrigin / patternBoxScale;
        v_patternUV -= boxOrigin;
        // x100 is a default multiplier between vertex and fragmant shaders
        // we use it to avoid UV presision issues
        v_patternUV *= .01;
      
        // ===================================================
      
        vec2 imageBoxSize;
        if (u_fit == 1.) { // contain
          imageBoxSize.x = min(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
        } else if (u_fit == 2.) { // cover
          imageBoxSize.x = max(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
        } else {
          imageBoxSize.x = min(10.0, 10.0 / u_imageAspectRatio * u_imageAspectRatio);
        }
        imageBoxSize.y = imageBoxSize.x / u_imageAspectRatio;
        vec2 imageBoxScale = u_resolution.xy / imageBoxSize;
      
        v_imageUV = uv;
        v_imageUV *= imageBoxScale;
        v_imageUV += boxOrigin * (imageBoxScale - 1.);
        v_imageUV += graphicOffset;
        v_imageUV /= u_scale;
        v_imageUV.x *= u_imageAspectRatio;
        v_imageUV = graphicRotation * v_imageUV;
        v_imageUV.x /= u_imageAspectRatio;
      
        v_imageUV += .5;
        v_imageUV.y = 1. - v_imageUV.y;
      }`,zr=1920*1080*4,Wn=class{parentElement;canvasElement;gl;program=null;uniformLocations={};fragmentShader;rafId=null;lastRenderTime=0;currentFrame=0;speed=0;currentSpeed=0;providedUniforms;mipmaps=[];hasBeenDisposed=!1;resolutionChanged=!0;textures=new Map;minPixelRatio;maxPixelCount;isSafari=Xn();uniformCache={};textureUnitMap=new Map;ownerDocument;constructor(e,t,r,o,a=0,n=0,i=2,s=zr,c=[]){if(e?.nodeType===1)this.parentElement=e;else throw new Error("Paper Shaders: parent element must be an HTMLElement");if(this.ownerDocument=e.ownerDocument,!this.ownerDocument.querySelector("style[data-paper-shader]")){const f=this.ownerDocument.createElement("style");f.innerHTML=Yn,f.setAttribute("data-paper-shader",""),this.ownerDocument.head.prepend(f)}const l=this.ownerDocument.createElement("canvas");this.canvasElement=l,this.parentElement.prepend(l),this.fragmentShader=t,this.providedUniforms=r,this.mipmaps=c,this.currentFrame=n,this.minPixelRatio=i,this.maxPixelCount=s;const u=l.getContext("webgl2",o);if(!u)throw new Error("Paper Shaders: WebGL is not supported in this browser");this.gl=u,this.initProgram(),this.setupPositionAttribute(),this.setupUniforms(),this.setUniformValues(this.providedUniforms),this.setupResizeObserver(),visualViewport?.addEventListener("resize",this.handleVisualViewportChange),this.setupIntersectionObserver(),this.setSpeed(a),this.parentElement.setAttribute("data-paper-shader",""),this.parentElement.paperShaderMount=this,this.ownerDocument.addEventListener("visibilitychange",this.handleDocumentVisibilityChange)}initProgram=()=>{const e=Hn(this.gl,Qn,this.fragmentShader);e&&(this.program=e)};setupPositionAttribute=()=>{const e=this.gl.getAttribLocation(this.program,"a_position"),t=this.gl.createBuffer();this.gl.bindBuffer(this.gl.ARRAY_BUFFER,t);const r=[-1,-1,1,-1,-1,1,-1,1,1,-1,1,1];this.gl.bufferData(this.gl.ARRAY_BUFFER,new Float32Array(r),this.gl.STATIC_DRAW),this.gl.enableVertexAttribArray(e),this.gl.vertexAttribPointer(e,2,this.gl.FLOAT,!1,0,0)};setupUniforms=()=>{const e={u_time:this.gl.getUniformLocation(this.program,"u_time"),u_pixelRatio:this.gl.getUniformLocation(this.program,"u_pixelRatio"),u_resolution:this.gl.getUniformLocation(this.program,"u_resolution")};Object.entries(this.providedUniforms).forEach(([t,r])=>{if(e[t]=this.gl.getUniformLocation(this.program,t),r instanceof HTMLImageElement){const o=`${t}AspectRatio`;e[o]=this.gl.getUniformLocation(this.program,o)}}),this.uniformLocations=e};renderScale=1;parentWidth=0;parentHeight=0;parentDevicePixelWidth=0;parentDevicePixelHeight=0;devicePixelsSupported=!1;intersectionObserver=null;isInViewport=!0;resizeObserver=null;setupResizeObserver=()=>{this.resizeObserver=new ResizeObserver(([e])=>{if(e?.borderBoxSize[0]){const t=e.devicePixelContentBoxSize?.[0];t!==void 0&&(this.devicePixelsSupported=!0,this.parentDevicePixelWidth=t.inlineSize,this.parentDevicePixelHeight=t.blockSize),this.parentWidth=e.borderBoxSize[0].inlineSize,this.parentHeight=e.borderBoxSize[0].blockSize}this.handleResize()}),this.resizeObserver.observe(this.parentElement)};setupIntersectionObserver=()=>{const e=this.ownerDocument.defaultView;e?.IntersectionObserver&&(this.intersectionObserver=new e.IntersectionObserver(([t])=>{this.isInViewport=t?.isIntersecting??!0,this.updateCurrentSpeed()}),this.intersectionObserver.observe(this.parentElement))};handleVisualViewportChange=()=>{this.resizeObserver?.disconnect(),this.setupResizeObserver()};handleResize=()=>{let e=0,t=0;const r=Math.max(1,window.devicePixelRatio),o=visualViewport?.scale??1;if(this.devicePixelsSupported){const l=Math.max(1,this.minPixelRatio/r);e=this.parentDevicePixelWidth*l*o,t=this.parentDevicePixelHeight*l*o}else{let l=Math.max(r,this.minPixelRatio)*o;if(this.isSafari){const u=Kn(this.ownerDocument);l*=Math.max(1,u)}e=Math.round(this.parentWidth)*l,t=Math.round(this.parentHeight)*l}const a=Math.sqrt(this.maxPixelCount)/Math.sqrt(e*t),n=Math.min(1,a),i=Math.round(e*n),s=Math.round(t*n),c=i/Math.round(this.parentWidth);(this.canvasElement.width!==i||this.canvasElement.height!==s||this.renderScale!==c)&&(this.renderScale=c,this.canvasElement.width=i,this.canvasElement.height=s,this.resolutionChanged=!0,this.gl.viewport(0,0,this.gl.canvas.width,this.gl.canvas.height),this.render(performance.now()))};render=e=>{if(this.hasBeenDisposed)return;if(this.program===null){console.warn("Tried to render before program or gl was initialized");return}const t=e-this.lastRenderTime;this.lastRenderTime=e,this.currentSpeed!==0&&(this.currentFrame+=t*this.currentSpeed),this.gl.clear(this.gl.COLOR_BUFFER_BIT),this.gl.useProgram(this.program),this.gl.uniform1f(this.uniformLocations.u_time,this.currentFrame*.001),this.resolutionChanged&&(this.gl.uniform2f(this.uniformLocations.u_resolution,this.gl.canvas.width,this.gl.canvas.height),this.gl.uniform1f(this.uniformLocations.u_pixelRatio,this.renderScale),this.resolutionChanged=!1),this.gl.drawArrays(this.gl.TRIANGLES,0,6),this.currentSpeed!==0?this.requestRender():this.rafId=null};requestRender=()=>{this.rafId!==null&&Ce(this.rafId),this.rafId=Se(this.render)};setTextureUniform=(e,t)=>{if(!t.complete||t.naturalWidth===0)throw new Error(`Paper Shaders: image for uniform ${e} must be fully loaded`);const r=this.textures.get(e);r&&this.gl.deleteTexture(r),this.textureUnitMap.has(e)||this.textureUnitMap.set(e,this.textureUnitMap.size);const o=this.textureUnitMap.get(e);this.gl.activeTexture(this.gl.TEXTURE0+o);const a=this.gl.createTexture();this.gl.bindTexture(this.gl.TEXTURE_2D,a),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_S,this.gl.CLAMP_TO_EDGE),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_T,this.gl.CLAMP_TO_EDGE),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MIN_FILTER,this.gl.LINEAR),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MAG_FILTER,this.gl.LINEAR),this.gl.texImage2D(this.gl.TEXTURE_2D,0,this.gl.RGBA,this.gl.RGBA,this.gl.UNSIGNED_BYTE,t),this.mipmaps.includes(e)&&(this.gl.generateMipmap(this.gl.TEXTURE_2D),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MIN_FILTER,this.gl.LINEAR_MIPMAP_LINEAR));const n=this.gl.getError();if(n!==this.gl.NO_ERROR||a===null){console.error("Paper Shaders: WebGL error when uploading texture:",n);return}this.textures.set(e,a);const i=this.uniformLocations[e];if(i){this.gl.uniform1i(i,o);const s=`${e}AspectRatio`,c=this.uniformLocations[s];if(c){const l=t.naturalWidth/t.naturalHeight;this.gl.uniform1f(c,l)}}};areUniformValuesEqual=(e,t)=>e===t?!0:Array.isArray(e)&&Array.isArray(t)&&e.length===t.length?e.every((r,o)=>this.areUniformValuesEqual(r,t[o])):!1;setUniformValues=e=>{this.gl.useProgram(this.program),Object.entries(e).forEach(([t,r])=>{let o=r;if(r instanceof HTMLImageElement&&(o=`${r.src.slice(0,200)}|${r.naturalWidth}x${r.naturalHeight}`),this.areUniformValuesEqual(this.uniformCache[t],o))return;this.uniformCache[t]=o;const a=this.uniformLocations[t];if(!a){console.warn(`Uniform location for ${t} not found`);return}if(r instanceof HTMLImageElement)this.setTextureUniform(t,r);else if(Array.isArray(r)){let n=null,i=null;if(r[0]!==void 0&&Array.isArray(r[0])){const s=r[0].length;if(r.every(c=>c.length===s))n=r.flat(),i=s;else{console.warn(`All child arrays must be the same length for ${t}`);return}}else n=r,i=n.length;switch(i){case 2:this.gl.uniform2fv(a,n);break;case 3:this.gl.uniform3fv(a,n);break;case 4:this.gl.uniform4fv(a,n);break;case 9:this.gl.uniformMatrix3fv(a,!1,n);break;case 16:this.gl.uniformMatrix4fv(a,!1,n);break;default:console.warn(`Unsupported uniform array length: ${i}`)}}else typeof r=="number"?this.gl.uniform1f(a,r):typeof r=="boolean"?this.gl.uniform1i(a,r?1:0):console.warn(`Unsupported uniform type for ${t}: ${typeof r}`)})};getCurrentFrame=()=>this.currentFrame;setFrame=e=>{this.currentFrame=e,this.lastRenderTime=performance.now(),this.render(performance.now())};setSpeed=(e=1)=>{this.speed=e,this.updateCurrentSpeed()};updateCurrentSpeed=()=>{this.setCurrentSpeed(this.ownerDocument.hidden||!this.isInViewport?0:this.speed)};setCurrentSpeed=e=>{this.currentSpeed=e,this.rafId===null&&e!==0&&(this.lastRenderTime=performance.now(),this.rafId=Se(this.render)),this.rafId!==null&&e===0&&(Ce(this.rafId),this.rafId=null)};setMaxPixelCount=(e=zr)=>{this.maxPixelCount=e,this.handleResize()};setMinPixelRatio=(e=2)=>{this.minPixelRatio=e,this.handleResize()};setUniforms=e=>{this.setUniformValues(e),this.providedUniforms={...this.providedUniforms,...e},this.render(performance.now())};handleDocumentVisibilityChange=()=>{this.updateCurrentSpeed()};dispose=()=>{this.hasBeenDisposed=!0,this.rafId!==null&&(Ce(this.rafId),this.rafId=null),this.gl&&this.program&&(this.textures.forEach(e=>{this.gl.deleteTexture(e)}),this.textures.clear(),this.gl.deleteProgram(this.program),this.program=null,this.gl.bindBuffer(this.gl.ARRAY_BUFFER,null),this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER,null),this.gl.bindRenderbuffer(this.gl.RENDERBUFFER,null),this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,null),this.gl.getError()),this.resizeObserver&&(this.resizeObserver.disconnect(),this.resizeObserver=null),this.intersectionObserver&&(this.intersectionObserver.disconnect(),this.intersectionObserver=null),visualViewport?.removeEventListener("resize",this.handleVisualViewportChange),this.ownerDocument.removeEventListener("visibilitychange",this.handleDocumentVisibilityChange),this.uniformLocations={},this.canvasElement.remove(),delete this.parentElement.paperShaderMount}};function Pr(e,t,r){const o=e.createShader(t);return o?(e.shaderSource(o,r),e.compileShader(o),e.getShaderParameter(o,e.COMPILE_STATUS)?o:(console.error("An error occurred compiling the shaders: "+e.getShaderInfoLog(o)),e.deleteShader(o),null)):null}function Hn(e,t,r){const o=e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT),a=o?o.precision:null;a&&a<23&&(t=t.replace(/precision\s+(lowp|mediump)\s+float;/g,"precision highp float;"),r=r.replace(/precision\s+(lowp|mediump)\s+float/g,"precision highp float").replace(/\b(uniform|varying|attribute)\s+(lowp|mediump)\s+(\w+)/g,"$1 highp $3"));const n=Pr(e,e.VERTEX_SHADER,t),i=Pr(e,e.FRAGMENT_SHADER,r);if(!n||!i)return null;const s=e.createProgram();return s?(e.attachShader(s,n),e.attachShader(s,i),e.linkProgram(s),e.getProgramParameter(s,e.LINK_STATUS)?(e.detachShader(s,n),e.detachShader(s,i),e.deleteShader(n),e.deleteShader(i),s):(console.error("Unable to initialize the shader program: "+e.getProgramInfoLog(s)),e.deleteProgram(s),e.deleteShader(n),e.deleteShader(i),null)):null}var Yn=`@layer paper-shaders {
        :where([data-paper-shader]) {
          isolation: isolate;
          position: relative;
      
          & canvas {
            contain: strict;
            display: block;
            position: absolute;
            inset: 0;
            z-index: -1;
            width: 100%;
            height: 100%;
            border-radius: inherit;
            corner-shape: inherit;
          }
        }
      }`;function Xn(){const e=navigator.userAgent.toLowerCase();return e.includes("safari")&&!e.includes("chrome")&&!e.includes("android")}function Kn(e){const t=visualViewport?.scale??1,r=visualViewport?.width??window.innerWidth,o=window.innerWidth-e.documentElement.clientWidth,a=t*r+o,n=outerWidth/a,i=Math.round(100*n);return i%5===0?i/100:i===33?.3333333333333333:i===67?.6666666666666666:i===133?1.3333333333333333:n}var N={fit:"contain",scale:1,rotation:0,offsetX:0,offsetY:0,originX:.5,originY:.5,worldWidth:0,worldHeight:0},Yt={fit:"none",scale:1,rotation:0,offsetX:0,offsetY:0,originX:.5,originY:.5,worldWidth:0,worldHeight:0},De={none:0,contain:1,cover:2},Ve=`
      #define TWO_PI 6.28318530718
      #define PI 3.14159265358979323846
      `,at=`
      vec2 rotate(vec2 uv, float th) {
        return mat2(cos(th), sin(th), -sin(th), cos(th)) * uv;
      }
      `,jn=`
        float hash11(float p) {
          p = fract(p * 0.3183099) + 0.1;
          p *= p + 19.19;
          return fract(p * p);
        }
      `,Ye=`
        float hash21(vec2 p) {
          p = fract(p * vec2(0.3183099, 0.3678794)) + 0.1;
          p += dot(p, p + 19.19);
          return fract(p.x * p.y);
        }
      `,Jn=`
        float randomR(vec2 p) {
          vec2 uv = floor(p) / 100. + .5;
          return texture(u_noiseTexture, fract(uv)).r;
        }
      `,qn=`
      vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
      float snoise(vec2 v) {
        const vec4 C = vec4(0.211324865405187, 0.366025403784439,
          -0.577350269189626, 0.024390243902439);
        vec2 i = floor(v + dot(v, C.yy));
        vec2 x0 = v - i + dot(i, C.xx);
        vec2 i1;
        i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
        vec4 x12 = x0.xyxy + C.xxzz;
        x12.xy -= i1;
        i = mod(i, 289.0);
        vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0))
          + i.x + vec3(0.0, i1.x, 1.0));
        vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy),
            dot(x12.zw, x12.zw)), 0.0);
        m = m * m;
        m = m * m;
        vec3 x = 2.0 * fract(p * C.www) - 1.0;
        vec3 h = abs(x) - 0.5;
        vec3 ox = floor(x + 0.5);
        vec3 a0 = x - ox;
        m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
        vec3 g;
        g.x = a0.x * x0.x + h.x * x0.y;
        g.yz = a0.yz * x12.xz + h.yz * x12.yw;
        return 130.0 * dot(m, g);
      }
      `,Zn=`
      float fiberRandom(vec2 p) {
        vec2 uv = floor(p) / 100.;
        return texture(u_noiseTexture, fract(uv)).b;
      }
      
      float fiberValueNoise(vec2 st) {
        vec2 i = floor(st);
        vec2 f = fract(st);
        float a = fiberRandom(i);
        float b = fiberRandom(i + vec2(1.0, 0.0));
        float c = fiberRandom(i + vec2(0.0, 1.0));
        float d = fiberRandom(i + vec2(1.0, 1.0));
        vec2 u = f * f * (3.0 - 2.0 * f);
        float x1 = mix(a, b, u.x);
        float x2 = mix(c, d, u.x);
        return mix(x1, x2, u.y);
      }
      
      float fiberNoiseFbm(in vec2 n, vec2 seedOffset) {
        float total = 0.0, amplitude = 1.;
        for (int i = 0; i < 4; i++) {
          n = rotate(n, .7);
          total += fiberValueNoise(n + seedOffset) * amplitude;
          n *= 2.;
          amplitude *= 0.6;
        }
        return total;
      }
      
      float fiberNoise(vec2 uv, vec2 seedOffset) {
        float epsilon = 0.001;
        float n1 = fiberNoiseFbm(uv + vec2(epsilon, 0.0), seedOffset);
        float n2 = fiberNoiseFbm(uv - vec2(epsilon, 0.0), seedOffset);
        float n3 = fiberNoiseFbm(uv + vec2(0.0, epsilon), seedOffset);
        float n4 = fiberNoiseFbm(uv - vec2(0.0, epsilon), seedOffset);
        return length(vec2(n1 - n2, n3 - n4)) / (2.0 * epsilon);
      }
      `,Nr={maxColorCount:10},$n=`#version 300 es
      precision mediump float;
      
      uniform float u_time;
      
      uniform vec4 u_colors[${Nr.maxColorCount}];
      uniform float u_colorsCount;
      
      uniform float u_distortion;
      uniform float u_swirl;
      uniform float u_grainMixer;
      uniform float u_grainOverlay;
      
      in vec2 v_objectUV;
      out vec4 fragColor;
      
      ${Ve}
      ${at}
      ${Ye}
      
      float valueNoise(vec2 st) {
        vec2 i = floor(st);
        vec2 f = fract(st);
        float a = hash21(i);
        float b = hash21(i + vec2(1.0, 0.0));
        float c = hash21(i + vec2(0.0, 1.0));
        float d = hash21(i + vec2(1.0, 1.0));
        vec2 u = f * f * (3.0 - 2.0 * f);
        float x1 = mix(a, b, u.x);
        float x2 = mix(c, d, u.x);
        return mix(x1, x2, u.y);
      }
      
      float noise(vec2 n, vec2 seedOffset) {
        return valueNoise(n + seedOffset);
      }
      
      vec2 getPosition(int i, float t) {
        float a = float(i) * .37;
        float b = .6 + fract(float(i) / 3.) * .9;
        float c = .8 + fract(float(i + 1) / 4.);
      
        float x = sin(t * b + a);
        float y = cos(t * c + a * 1.5);
      
        return .5 + .5 * vec2(x, y);
      }
      
      void main() {
        vec2 uv = v_objectUV;
        uv += .5;
        vec2 grainUV = uv * 1000.;
      
        float grain = noise(grainUV, vec2(0.));
        float mixerGrain = .4 * u_grainMixer * (grain - .5);
      
        const float firstFrameOffset = 41.5;
        float t = .5 * (u_time + firstFrameOffset);
      
        float radius = smoothstep(0., 1., length(uv - .5));
        float center = 1. - radius;
        for (float i = 1.; i <= 2.; i++) {
          uv.x += u_distortion * center / i * sin(t + i * .4 * smoothstep(.0, 1., uv.y)) * cos(.2 * t + i * 2.4 * smoothstep(.0, 1., uv.y));
          uv.y += u_distortion * center / i * cos(t + i * 2. * smoothstep(.0, 1., uv.x));
        }
      
        vec2 uvRotated = uv;
        uvRotated -= vec2(.5);
        float angle = 3. * u_swirl * radius;
        uvRotated = rotate(uvRotated, -angle);
        uvRotated += vec2(.5);
      
        vec3 color = vec3(0.);
        float opacity = 0.;
        float totalWeight = 0.;
      
        for (int i = 0; i < ${Nr.maxColorCount}; i++) {
          if (i >= int(u_colorsCount)) break;
      
          vec2 pos = getPosition(i, t) + mixerGrain;
          vec3 colorFraction = u_colors[i].rgb * u_colors[i].a;
          float opacityFraction = u_colors[i].a;
      
          float dist = length(uvRotated - pos);
      
          dist = pow(dist, 3.5);
          float weight = 1. / (dist + 1e-3);
          color += colorFraction * weight;
          opacity += opacityFraction * weight;
          totalWeight += weight;
        }
      
        color /= max(1e-4, totalWeight);
        opacity /= max(1e-4, totalWeight);
      
        float grainOverlay = valueNoise(rotate(grainUV, 1.) + vec2(3.));
        grainOverlay = mix(grainOverlay, valueNoise(rotate(grainUV, 2.) + vec2(-1.)), .5);
        grainOverlay = pow(grainOverlay, 1.3);
      
        float grainOverlayV = grainOverlay * 2. - 1.;
        vec3 grainOverlayColor = vec3(step(0., grainOverlayV));
        float grainOverlayStrength = u_grainOverlay * abs(grainOverlayV);
        grainOverlayStrength = pow(grainOverlayStrength, .8);
        color = mix(color, grainOverlayColor, .35 * grainOverlayStrength);
      
        opacity += .5 * grainOverlayStrength;
        opacity = clamp(opacity, 0., 1.);
      
        fragColor = vec4(color, opacity);
      }
      `,ei=`#version 300 es
      precision mediump float;
      
      uniform float u_time;
      
      uniform vec2 u_resolution;
      uniform float u_pixelRatio;
      uniform float u_originX;
      uniform float u_originY;
      uniform float u_worldWidth;
      uniform float u_worldHeight;
      uniform float u_fit;
      uniform float u_scale;
      uniform float u_rotation;
      uniform float u_offsetX;
      uniform float u_offsetY;
      
      uniform float u_pxSize;
      uniform vec4 u_colorBack;
      uniform vec4 u_colorFront;
      uniform float u_shape;
      uniform float u_type;
      
      out vec4 fragColor;
      
      ${qn}
      ${Ve}
      ${jn}
      ${Ye}
      
      float getSimplexNoise(vec2 uv, float t) {
        float noise = .5 * snoise(uv - vec2(0., .3 * t));
        noise += .5 * snoise(2. * uv + vec2(0., .32 * t));
      
        return noise;
      }
      
      const int bayer2x2[4] = int[4](0, 2, 3, 1);
      const int bayer4x4[16] = int[16](
      0, 8, 2, 10,
      12, 4, 14, 6,
      3, 11, 1, 9,
      15, 7, 13, 5
      );
      
      const int bayer8x8[64] = int[64](
      0, 32, 8, 40, 2, 34, 10, 42,
      48, 16, 56, 24, 50, 18, 58, 26,
      12, 44, 4, 36, 14, 46, 6, 38,
      60, 28, 52, 20, 62, 30, 54, 22,
      3, 35, 11, 43, 1, 33, 9, 41,
      51, 19, 59, 27, 49, 17, 57, 25,
      15, 47, 7, 39, 13, 45, 5, 37,
      63, 31, 55, 23, 61, 29, 53, 21
      );
      
      float getBayerValue(vec2 uv, int size) {
        ivec2 pos = ivec2(fract(uv / float(size)) * float(size));
        int index = pos.y * size + pos.x;
      
        if (size == 2) {
          return float(bayer2x2[index]) / 4.0;
        } else if (size == 4) {
          return float(bayer4x4[index]) / 16.0;
        } else if (size == 8) {
          return float(bayer8x8[index]) / 64.0;
        }
        return 0.0;
      }
      
      
      void main() {
        float t = .5 * u_time;
      
        float pxSize = u_pxSize * u_pixelRatio;
        vec2 pxSizeUV = gl_FragCoord.xy - .5 * u_resolution;
        pxSizeUV /= pxSize;
        vec2 canvasPixelizedUV = (floor(pxSizeUV) + .5) * pxSize;
        vec2 normalizedUV = canvasPixelizedUV / u_resolution;
      
        vec2 ditheringNoiseUV = canvasPixelizedUV;
        vec2 shapeUV = normalizedUV;
      
        vec2 boxOrigin = vec2(.5 - u_originX, u_originY - .5);
        vec2 givenBoxSize = vec2(u_worldWidth, u_worldHeight);
        givenBoxSize = max(givenBoxSize, vec2(1.)) * u_pixelRatio;
        float r = u_rotation * PI / 180.;
        mat2 graphicRotation = mat2(cos(r), sin(r), -sin(r), cos(r));
        vec2 graphicOffset = vec2(-u_offsetX, u_offsetY);
      
        float patternBoxRatio = givenBoxSize.x / givenBoxSize.y;
        vec2 boxSize = vec2(
        (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
        (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
        );
        
        if (u_shape > 3.5) {
          vec2 objectBoxSize = vec2(0.);
          // fit = none
          objectBoxSize.x = min(boxSize.x, boxSize.y);
          if (u_fit == 1.) { // fit = contain
            objectBoxSize.x = min(u_resolution.x, u_resolution.y);
          } else if (u_fit == 2.) { // fit = cover
            objectBoxSize.x = max(u_resolution.x, u_resolution.y);
          }
          objectBoxSize.y = objectBoxSize.x;
          vec2 objectWorldScale = u_resolution.xy / objectBoxSize;
      
          shapeUV *= objectWorldScale;
          shapeUV += boxOrigin * (objectWorldScale - 1.);
          shapeUV += vec2(-u_offsetX, u_offsetY);
          shapeUV /= u_scale;
          shapeUV = graphicRotation * shapeUV;
        } else {
          vec2 patternBoxSize = vec2(0.);
          // fit = none
          patternBoxSize.x = patternBoxRatio * min(boxSize.x / patternBoxRatio, boxSize.y);
          float patternWorldNoFitBoxWidth = patternBoxSize.x;
          if (u_fit == 1.) { // fit = contain
            patternBoxSize.x = patternBoxRatio * min(u_resolution.x / patternBoxRatio, u_resolution.y);
          } else if (u_fit == 2.) { // fit = cover
            patternBoxSize.x = patternBoxRatio * max(u_resolution.x / patternBoxRatio, u_resolution.y);
          }
          patternBoxSize.y = patternBoxSize.x / patternBoxRatio;
          vec2 patternWorldScale = u_resolution.xy / patternBoxSize;
      
          shapeUV += vec2(-u_offsetX, u_offsetY) / patternWorldScale;
          shapeUV += boxOrigin;
          shapeUV -= boxOrigin / patternWorldScale;
          shapeUV *= u_resolution.xy;
          shapeUV /= u_pixelRatio;
          if (u_fit > 0.) {
            shapeUV *= (patternWorldNoFitBoxWidth / patternBoxSize.x);
          }
          shapeUV /= u_scale;
          shapeUV = graphicRotation * shapeUV;
          shapeUV += boxOrigin / patternWorldScale;
          shapeUV -= boxOrigin;
          shapeUV += .5;
        }
      
        float shape = 0.;
        if (u_shape < 1.5) {
          // Simplex noise
          shapeUV *= .001;
      
          shape = 0.5 + 0.5 * getSimplexNoise(shapeUV, t);
          shape = smoothstep(0.3, 0.9, shape);
      
        } else if (u_shape < 2.5) {
          // Warp
          shapeUV *= .003;
      
          for (float i = 1.0; i < 6.0; i++) {
            shapeUV.x += 0.6 / i * cos(i * 2.5 * shapeUV.y + t);
            shapeUV.y += 0.6 / i * cos(i * 1.5 * shapeUV.x + t);
          }
      
          shape = .15 / max(0.001, abs(sin(t - shapeUV.y - shapeUV.x)));
          shape = smoothstep(0.02, 1., shape);
      
        } else if (u_shape < 3.5) {
          // Dots
          shapeUV *= .05;
      
          float stripeIdx = floor(2. * shapeUV.x / TWO_PI);
          float rand = hash11(stripeIdx * 10.);
          rand = sign(rand - .5) * pow(.1 + abs(rand), .4);
          shape = sin(shapeUV.x) * cos(shapeUV.y - 5. * rand * t);
          shape = pow(abs(shape), 6.);
      
        } else if (u_shape < 4.5) {
          // Sine wave
          shapeUV *= 4.;
      
          float wave = cos(.5 * shapeUV.x - 2. * t) * sin(1.5 * shapeUV.x + t) * (.75 + .25 * cos(3. * t));
          shape = 1. - smoothstep(-1., 1., shapeUV.y + wave);
      
        } else if (u_shape < 5.5) {
          // Ripple
      
          float dist = length(shapeUV);
          float waves = sin(pow(dist, 1.7) * 7. - 3. * t) * .5 + .5;
          shape = waves;
      
        } else if (u_shape < 6.5) {
          // Swirl
      
          float l = length(shapeUV);
          float angle = 6. * atan(shapeUV.y, shapeUV.x) + 4. * t;
          float twist = 1.2;
          float offset = 1. / pow(max(l, 1e-6), twist) + angle / TWO_PI;
          float mid = smoothstep(0., 1., pow(l, twist));
          shape = mix(0., fract(offset), mid);
      
        } else {
          // Sphere
          shapeUV *= 2.;
      
          float d = 1. - pow(length(shapeUV), 2.);
          vec3 pos = vec3(shapeUV, sqrt(max(0., d)));
          vec3 lightPos = normalize(vec3(cos(1.5 * t), .8, sin(1.25 * t)));
          shape = .5 + .5 * dot(lightPos, pos);
          shape *= step(0., d);
        }
      
      
        int type = int(floor(u_type));
        float dithering = 0.0;
      
        switch (type) {
          case 1: {
            dithering = step(hash21(ditheringNoiseUV), shape);
          } break;
          case 2:
          dithering = getBayerValue(pxSizeUV, 2);
          break;
          case 3:
          dithering = getBayerValue(pxSizeUV, 4);
          break;
          default :
          dithering = getBayerValue(pxSizeUV, 8);
          break;
        }
      
        dithering -= .5;
        float res = step(.5, shape + dithering);
      
        vec3 fgColor = u_colorFront.rgb * u_colorFront.a;
        float fgOpacity = u_colorFront.a;
        vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
        float bgOpacity = u_colorBack.a;
      
        vec3 color = fgColor * res;
        float opacity = fgOpacity * res;
      
        color += bgColor * (1. - opacity);
        opacity += bgOpacity * (1. - opacity);
      
        fragColor = vec4(color, opacity);
      }
      `,ti={simplex:1,warp:2,dots:3,wave:4,ripple:5,swirl:6,sphere:7},Lr={random:1,"2x2":2,"4x4":3,"8x8":4},ri=`#version 300 es
      precision mediump float;
      
      uniform vec2 u_resolution;
      uniform float u_pixelRatio;
      
      uniform vec4 u_colorFront;
      uniform vec4 u_colorBack;
      
      uniform sampler2D u_image;
      uniform float u_imageAspectRatio;
      
      uniform float u_contrast;
      uniform float u_roughness;
      uniform float u_fiber;
      uniform float u_fiberSize;
      uniform float u_crumples;
      uniform float u_crumpleSize;
      uniform float u_folds;
      uniform float u_foldCount;
      uniform float u_drops;
      uniform float u_seed;
      uniform float u_fade;
      
      uniform sampler2D u_noiseTexture;
      
      in vec2 v_imageUV;
      
      out vec4 fragColor;
      
      float getUvFrame(vec2 uv) {
        float aax = 2. * fwidth(uv.x);
        float aay = 2. * fwidth(uv.y);
      
        float left   = smoothstep(0., aax, uv.x);
        float right = 1. - smoothstep(1. - aax, 1., uv.x);
        float bottom = smoothstep(0., aay, uv.y);
        float top = 1. - smoothstep(1. - aay, 1., uv.y);
      
        return left * right * bottom * top;
      }
      
      ${Ve}
      ${at}
      ${Jn}
      float valueNoise(vec2 st) {
        vec2 i = floor(st);
        vec2 f = fract(st);
        float a = randomR(i);
        float b = randomR(i + vec2(1.0, 0.0));
        float c = randomR(i + vec2(0.0, 1.0));
        float d = randomR(i + vec2(1.0, 1.0));
        vec2 u = f * f * (3.0 - 2.0 * f);
        float x1 = mix(a, b, u.x);
        float x2 = mix(c, d, u.x);
        return mix(x1, x2, u.y);
      }
      float fbm(vec2 n) {
        float total = 0.0, amplitude = .4;
        for (int i = 0; i < 3; i++) {
          total += valueNoise(n) * amplitude;
          n *= 1.99;
          amplitude *= 0.65;
        }
        return total;
      }
      
      
      float randomG(vec2 p) {
        vec2 uv = floor(p) / 50. + .5;
        return texture(u_noiseTexture, fract(uv)).g;
      }
      float roughness(vec2 p) {
        p *= .1;
        float o = 0.;
        for (float i = 0.; ++i < 4.; p *= 2.1) {
          vec4 w = vec4(floor(p), ceil(p));
          vec2 f = fract(p);
          o += mix(
          mix(randomG(w.xy), randomG(w.xw), f.y),
          mix(randomG(w.zy), randomG(w.zw), f.y),
          f.x);
          o += .2 / exp(2. * abs(sin(.2 * p.x + .5 * p.y)));
        }
        return o / 3.;
      }
      
      ${Zn}
      
      vec2 randomGB(vec2 p) {
        vec2 uv = floor(p) / 50. + .5;
        return texture(u_noiseTexture, fract(uv)).gb;
      }
      float crumpledNoise(vec2 t, float pw) {
        vec2 p = floor(t);
        float wsum = 0.;
        float cl = 0.;
        for (int y = -1; y < 2; y += 1) {
          for (int x = -1; x < 2; x += 1) {
            vec2 b = vec2(float(x), float(y));
            vec2 q = b + p;
            vec2 q2 = q - floor(q / 8.) * 8.;
            vec2 c = q + randomGB(q2);
            vec2 r = c - t;
            float w = pow(smoothstep(0., 1., 1. - abs(r.x)), pw) * pow(smoothstep(0., 1., 1. - abs(r.y)), pw);
            cl += (.5 + .5 * sin((q2.x + q2.y * 5.) * 8.)) * w;
            wsum += w;
          }
        }
        return pow(wsum != 0.0 ? cl / wsum : 0.0, .5) * 2.;
      }
      float crumplesShape(vec2 uv) {
        return crumpledNoise(uv * .25, 16.) * crumpledNoise(uv * .5, 2.);
      }
      
      
      vec2 folds(vec2 uv) {
        vec3 pp = vec3(0.);
        float l = 9.;
        for (float i = 0.; i < 15.; i++) {
          if (i >= u_foldCount) break;
          vec2 rand = randomGB(vec2(i, i * u_seed));
          float an = rand.x * TWO_PI;
          vec2 p = vec2(cos(an), sin(an)) * rand.y;
          float dist = distance(uv, p);
          l = min(l, dist);
      
          if (l == dist) {
            pp.xy = (uv - p.xy);
            pp.z = dist;
          }
        }
        return mix(pp.xy, vec2(0.), pow(pp.z, .25));
      }
      
      float drops(vec2 uv) {
        vec2 iDropsUV = floor(uv);
        vec2 fDropsUV = fract(uv);
        float dropsMinDist = 1.;
        for (int j = -1; j <= 1; j++) {
          for (int i = -1; i <= 1; i++) {
            vec2 neighbor = vec2(float(i), float(j));
            vec2 offset = randomGB(iDropsUV + neighbor);
            offset = .5 + .5 * sin(10. * u_seed + TWO_PI * offset);
            vec2 pos = neighbor + offset - fDropsUV;
            float dist = length(pos);
            dropsMinDist = min(dropsMinDist, dropsMinDist*dist);
          }
        }
        return 1. - smoothstep(.05, .09, pow(dropsMinDist, .5));
      }
      
      float lst(float edge0, float edge1, float x) {
        return clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
      }
      
      void main() {
      
        vec2 imageUV = v_imageUV;
        vec2 patternUV = v_imageUV - .5;
        patternUV = 5. * (patternUV * vec2(u_imageAspectRatio, 1.));
      
        vec2 roughnessUv = 1.5 * (gl_FragCoord.xy - .5 * u_resolution) / u_pixelRatio;
        float roughness = roughness(roughnessUv + vec2(1., 0.)) - roughness(roughnessUv - vec2(1., 0.));
      
        vec2 crumplesUV = fract(patternUV * .02 / u_crumpleSize - u_seed) * 32.;
        float crumples = u_crumples * (crumplesShape(crumplesUV + vec2(.05, 0.)) - crumplesShape(crumplesUV));
      
        vec2 fiberUV = 2. / u_fiberSize * patternUV;
        float fiber = fiberNoise(fiberUV, vec2(0.));
        fiber = .5 * u_fiber * (fiber - 1.);
      
        vec2 normal = vec2(0.);
        vec2 normalImage = vec2(0.);
      
        vec2 foldsUV = patternUV * .12;
        foldsUV = rotate(foldsUV, 4. * u_seed);
        vec2 w = folds(foldsUV);
        foldsUV = rotate(foldsUV + .007 * cos(u_seed), .01 * sin(u_seed));
        vec2 w2 = folds(foldsUV);
      
        float drops = u_drops * drops(patternUV * 2.);
      
        float fade = u_fade * fbm(.17 * patternUV + 10. * u_seed);
        fade = clamp(8. * fade * fade * fade, 0., 1.);
      
        w = mix(w, vec2(0.), fade);
        w2 = mix(w2, vec2(0.), fade);
        crumples = mix(crumples, 0., fade);
        drops = mix(drops, 0., fade);
        fiber *= mix(1., .5, fade);
        roughness *= mix(1., .5, fade);
      
        normal.xy += u_folds * min(5. * u_contrast, 1.) * 4. * max(vec2(0.), w + w2);
        normalImage.xy += u_folds * 2. * w;
      
        normal.xy += crumples;
        normalImage.xy += 1.5 * crumples;
      
        normal.xy += 3. * drops;
        normalImage.xy += .2 * drops;
      
        normal.xy += u_roughness * 1.5 * roughness;
        normal.xy += fiber;
      
        normalImage += u_roughness * .75 * roughness;
        normalImage += .2 * fiber;
      
        vec3 lightPos = vec3(1., 2., 1.);
        float res = dot(normalize(vec3(normal, 9.5 - 9. * pow(u_contrast, .1))), normalize(lightPos));
      
        vec3 fgColor = u_colorFront.rgb * u_colorFront.a;
        float fgOpacity = u_colorFront.a;
        vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
        float bgOpacity = u_colorBack.a;
      
        imageUV += .02 * normalImage;
        float frame = getUvFrame(imageUV);
        vec4 image = texture(u_image, imageUV);
        image.rgb += .6 * pow(u_contrast, .4) * (res - .7);
      
        frame *= image.a;
      
        vec3 color = fgColor * res;
        float opacity = fgOpacity * res;
      
        color += bgColor * (1. - opacity);
        opacity += bgOpacity * (1. - opacity);
        opacity = mix(opacity, 1., frame);
      
        color -= .007 * drops;
      
        color.rgb = mix(color, image.rgb, frame);
      
        fragColor = vec4(color, opacity);
      }
      `,oi=`#version 300 es
      precision mediump float;
      
      uniform vec2 u_resolution;
      uniform float u_pixelRatio;
      uniform float u_rotation;
      
      uniform vec4 u_colorBack;
      uniform vec4 u_colorShadow;
      uniform vec4 u_colorHighlight;
      
      uniform sampler2D u_image;
      uniform float u_imageAspectRatio;
      
      uniform float u_size;
      uniform float u_shadows;
      uniform float u_angle;
      uniform float u_stretch;
      uniform float u_shape;
      uniform float u_distortion;
      uniform float u_highlights;
      uniform float u_distortionShape;
      uniform float u_shift;
      uniform float u_blur;
      uniform float u_edges;
      uniform float u_marginLeft;
      uniform float u_marginRight;
      uniform float u_marginTop;
      uniform float u_marginBottom;
      uniform float u_grainMixer;
      uniform float u_grainOverlay;
      
      in vec2 v_imageUV;
      
      out vec4 fragColor;
      
      ${Ve}
      ${at}
      ${Ye}
      
      float valueNoise(vec2 st) {
        vec2 i = floor(st);
        vec2 f = fract(st);
        float a = hash21(i);
        float b = hash21(i + vec2(1.0, 0.0));
        float c = hash21(i + vec2(0.0, 1.0));
        float d = hash21(i + vec2(1.0, 1.0));
        vec2 u = f * f * (3.0 - 2.0 * f);
        float x1 = mix(a, b, u.x);
        float x2 = mix(c, d, u.x);
        return mix(x1, x2, u.y);
      }
      
      float getUvFrame(vec2 uv, float softness) {
        float aax = 2. * fwidth(uv.x);
        float aay = 2. * fwidth(uv.y);
        float left   = smoothstep(0., aax + softness, uv.x);
        float right  = 1. - smoothstep(1. - softness - aax, 1., uv.x);
        float bottom = smoothstep(0., aay + softness, uv.y);
        float top    = 1. - smoothstep(1. - softness - aay, 1., uv.y);
        return left * right * bottom * top;
      }
      
      const int MAX_RADIUS = 50;
      vec4 samplePremultiplied(sampler2D tex, vec2 uv) {
        vec4 c = texture(tex, uv);
        c.rgb *= c.a;
        return c;
      }
      vec4 getBlur(sampler2D tex, vec2 uv, vec2 texelSize, vec2 dir, float sigma) {
        if (sigma <= .5) return texture(tex, uv);
        int radius = int(min(float(MAX_RADIUS), ceil(3.0 * sigma)));
      
        float twoSigma2 = 2.0 * sigma * sigma;
        float gaussianNorm = 1.0 / sqrt(TWO_PI * sigma * sigma);
      
        vec4 sum = samplePremultiplied(tex, uv) * gaussianNorm;
        float weightSum = gaussianNorm;
      
        for (int i = 1; i <= MAX_RADIUS; i++) {
          if (i > radius) break;
      
          float x = float(i);
          float w = exp(-(x * x) / twoSigma2) * gaussianNorm;
      
          vec2 offset = dir * texelSize * x;
          vec4 s1 = samplePremultiplied(tex, uv + offset);
          vec4 s2 = samplePremultiplied(tex, uv - offset);
      
          sum += (s1 + s2) * w;
          weightSum += 2.0 * w;
        }
      
        vec4 result = sum / weightSum;
        if (result.a > 0.) {
          result.rgb /= result.a;
        }
      
        return result;
      }
      
      vec2 rotateAspect(vec2 p, float a, float aspect) {
        p.x *= aspect;
        p = rotate(p, a);
        p.x /= aspect;
        return p;
      }
      
      float smoothFract(float x) {
        float f = fract(x);
        float w = fwidth(x);
      
        float edge = abs(f - 0.5) - 0.5;
        float band = smoothstep(-w, w, edge);
      
        return mix(f, 1.0 - f, band);
      }
      
      void main() {
      
        float patternRotation = -u_angle * PI / 180.;
        float patternSize = mix(200., 5., u_size);
      
        vec2 uv = v_imageUV;
      
        vec2 uvMask = gl_FragCoord.xy / u_resolution.xy;
        vec2 sw = vec2(.005);
        vec4 margins = vec4(u_marginLeft, u_marginTop, u_marginRight, u_marginBottom);
        float mask =
        smoothstep(margins[0], margins[0] + sw.x, uvMask.x + sw.x) *
        smoothstep(margins[2], margins[2] + sw.x, 1.0 - uvMask.x + sw.x) *
        smoothstep(margins[1], margins[1] + sw.y, uvMask.y + sw.y) *
        smoothstep(margins[3], margins[3] + sw.y, 1.0 - uvMask.y + sw.y);
        float maskOuter =
        smoothstep(margins[0] - sw.x, margins[0], uvMask.x + sw.x) *
        smoothstep(margins[2] - sw.x, margins[2], 1.0 - uvMask.x + sw.x) *
        smoothstep(margins[1] - sw.y, margins[1], uvMask.y + sw.y) *
        smoothstep(margins[3] - sw.y, margins[3], 1.0 - uvMask.y + sw.y);
        float maskStroke = maskOuter - mask;
        float maskInner =
        smoothstep(margins[0] - 2. * sw.x, margins[0], uvMask.x) *
        smoothstep(margins[2] - 2. * sw.x, margins[2], 1.0 - uvMask.x) *
        smoothstep(margins[1] - 2. * sw.y, margins[1], uvMask.y) *
        smoothstep(margins[3] - 2. * sw.y, margins[3], 1.0 - uvMask.y);
        float maskStrokeInner = maskInner - mask;
      
        uv -= .5;
        uv *= patternSize;
        uv = rotateAspect(uv, patternRotation, u_imageAspectRatio);
      
        float curve = 0.;
        float patternY = uv.y / u_imageAspectRatio;
        if (u_shape > 4.5) {
          // pattern
          curve = .5 + .5 * sin(.5 * PI * uv.x) * cos(.5 * PI * patternY);
        } else if (u_shape > 3.5) {
          // zigzag
          curve = 10. * abs(fract(.1 * patternY) - .5);
        } else if (u_shape > 2.5) {
          // wave
          curve = 4. * sin(.23 * patternY);
        } else if (u_shape > 1.5) {
          // lines irregular
          curve = .5 + .5 * sin(.5 * uv.x) * sin(1.7 * uv.x);
        } else {
          // lines
        }
      
        vec2 UvToFract = uv + curve;
        vec2 fractOrigUV = fract(uv);
        vec2 floorOrigUV = floor(uv);
      
        float x = smoothFract(UvToFract.x);
        float xNonSmooth = fract(UvToFract.x) + .0001;
      
        float highlightsWidth = 2. * max(.001, fwidth(UvToFract.x));
        highlightsWidth += 2. * maskStrokeInner;
        float highlights = smoothstep(0., highlightsWidth, xNonSmooth);
        highlights *= smoothstep(1., 1. - highlightsWidth, xNonSmooth);
        highlights = 1. - highlights;
        highlights *= u_highlights;
        highlights = clamp(highlights, 0., 1.);
        highlights *= mask;
      
        float shadows = pow(x, 1.3);
        float distortion = 0.;
        float fadeX = 1.;
        float frameFade = 0.;
      
        float aa = fwidth(xNonSmooth);
        aa = max(aa, fwidth(uv.x));
        aa = max(aa, fwidth(UvToFract.x));
        aa = max(aa, .0001);
      
        if (u_distortionShape == 1.) {
          distortion = -pow(1.5 * x, 3.);
          distortion += (.5 - u_shift);
      
          frameFade = pow(1.5 * x, 3.);
          aa = max(.2, aa);
          aa += mix(.2, 0., u_size);
          fadeX = smoothstep(0., aa, xNonSmooth) * smoothstep(1., 1. - aa, xNonSmooth);
          distortion = mix(.5, distortion, fadeX);
        } else if (u_distortionShape == 2.) {
          distortion = 2. * pow(x, 2.);
          distortion -= (.5 + u_shift);
      
          frameFade = pow(abs(x - .5), 4.);
          aa = max(.2, aa);
          aa += mix(.2, 0., u_size);
          fadeX = smoothstep(0., aa, xNonSmooth) * smoothstep(1., 1. - aa, xNonSmooth);
          distortion = mix(.5, distortion, fadeX);
          frameFade = mix(1., frameFade, .5 * fadeX);
        } else if (u_distortionShape == 3.) {
          distortion = pow(2. * (xNonSmooth - .5), 6.);
          distortion -= .25;
          distortion -= u_shift;
      
          frameFade = 1. - 2. * pow(abs(x - .4), 2.);
          aa = .15;
          aa += mix(.1, 0., u_size);
          fadeX = smoothstep(0., aa, xNonSmooth) * smoothstep(1., 1. - aa, xNonSmooth);
          frameFade = mix(1., frameFade, fadeX);
      
        } else if (u_distortionShape == 4.) {
          x = xNonSmooth;
          distortion = sin((x + .25) * TWO_PI);
          shadows = .5 + .5 * asin(distortion) / (.5 * PI);
          distortion *= .5;
          distortion -= u_shift;
          frameFade = .5 + .5 * sin(x * TWO_PI);
        } else if (u_distortionShape == 5.) {
          distortion -= pow(abs(x), .2) * x;
          distortion += .33;
          distortion -= 3. * u_shift;
          distortion *= .33;
      
          frameFade = .3 * (smoothstep(.0, 1., x));
          shadows = pow(x, 2.5);
      
          aa = max(.1, aa);
          aa += mix(.1, 0., u_size);
          fadeX = smoothstep(0., aa, xNonSmooth) * smoothstep(1., 1. - aa, xNonSmooth);
          distortion *= fadeX;
        }
      
        vec2 dudx = dFdx(v_imageUV);
        vec2 dudy = dFdy(v_imageUV);
        vec2 grainUV = v_imageUV - .5;
        grainUV *= (.8 / vec2(length(dudx), length(dudy)));
        grainUV += .5;
        float grain = valueNoise(grainUV);
        grain = smoothstep(.4, .7, grain);
        grain *= u_grainMixer;
        distortion = mix(distortion, 0., grain);
      
        shadows = min(shadows, 1.);
        shadows += maskStrokeInner;
        shadows *= mask;
        shadows = min(shadows, 1.);
        shadows *= pow(u_shadows, 2.);
        shadows = clamp(shadows, 0., 1.);
      
        distortion *= 3. * u_distortion;
        frameFade *= u_distortion;
      
        fractOrigUV.x += distortion;
        floorOrigUV = rotateAspect(floorOrigUV, -patternRotation, u_imageAspectRatio);
        fractOrigUV = rotateAspect(fractOrigUV, -patternRotation, u_imageAspectRatio);
      
        uv = (floorOrigUV + fractOrigUV) / patternSize;
        uv += pow(maskStroke, 4.);
      
        uv += vec2(.5);
      
        uv = mix(v_imageUV, uv, smoothstep(0., .7, mask));
        float blur = mix(0., 50., u_blur);
        blur = mix(0., blur, smoothstep(.5, 1., mask));
      
        float edgeDistortion = mix(.0, .04, u_edges);
        edgeDistortion += .06 * frameFade * u_edges;
        edgeDistortion *= mask;
        float frame = getUvFrame(uv, edgeDistortion);
      
        float stretch = 1. - smoothstep(0., .5, xNonSmooth) * smoothstep(1., 1. - .5, xNonSmooth);
        stretch = pow(stretch, 2.);
        stretch *= mask;
        stretch *= getUvFrame(uv, .1 + .05 * mask * frameFade);
        uv.y = mix(uv.y, .5, u_stretch * stretch);
      
        vec4 image = getBlur(u_image, uv, 1. / u_resolution / u_pixelRatio, vec2(0., 1.), blur);
        image.rgb *= image.a;
        vec4 backColor = u_colorBack;
        backColor.rgb *= backColor.a;
        vec4 highlightColor = u_colorHighlight;
        highlightColor.rgb *= highlightColor.a;
        vec4 shadowColor = u_colorShadow;
      
        vec3 color = highlightColor.rgb * highlights;
        float opacity = highlightColor.a * highlights;
      
        shadows = mix(shadows * shadowColor.a, 0., highlights);
        color = mix(color, shadowColor.rgb * shadowColor.a, .5 * shadows);
        color += .5 * pow(shadows, .5) * shadowColor.rgb;
        opacity += shadows;
        color = clamp(color, vec3(0.), vec3(1.));
        opacity = clamp(opacity, 0., 1.);
      
        color += image.rgb * (1. - opacity) * frame;
        opacity += image.a * (1. - opacity) * frame;
      
        color += backColor.rgb * (1. - opacity);
        opacity += backColor.a * (1. - opacity);
      
        float grainOverlay = valueNoise(rotate(grainUV, 1.) + vec2(3.));
        grainOverlay = mix(grainOverlay, valueNoise(rotate(grainUV, 2.) + vec2(-1.)), .5);
        grainOverlay = pow(grainOverlay, 1.3);
      
        float grainOverlayV = grainOverlay * 2. - 1.;
        vec3 grainOverlayColor = vec3(step(0., grainOverlayV));
        float grainOverlayStrength = u_grainOverlay * abs(grainOverlayV);
        grainOverlayStrength = pow(grainOverlayStrength, .8);
        grainOverlayStrength *= mask;
        color = mix(color, grainOverlayColor, .35 * grainOverlayStrength);
      
        opacity += .5 * grainOverlayStrength;
        opacity = clamp(opacity, 0., 1.);
      
        fragColor = vec4(color, opacity);
      }
      `,ai={lines:1,linesIrregular:2,wave:3,zigzag:4,pattern:5},ni={prism:1,lens:2,contour:3,cascade:4,flat:5},ii=`#version 300 es
      precision mediump float;
      
      uniform vec2 u_resolution;
      uniform float u_pixelRatio;
      uniform float u_originX;
      uniform float u_originY;
      uniform float u_worldWidth;
      uniform float u_worldHeight;
      uniform float u_fit;
      
      uniform float u_scale;
      uniform float u_rotation;
      uniform float u_offsetX;
      uniform float u_offsetY;
      
      uniform vec4 u_colorFront;
      uniform vec4 u_colorBack;
      uniform vec4 u_colorHighlight;
      
      uniform sampler2D u_image;
      uniform float u_imageAspectRatio;
      
      uniform float u_type;
      uniform float u_pxSize;
      uniform bool u_originalColors;
      uniform bool u_inverted;
      uniform float u_colorSteps;
      
      out vec4 fragColor;
      
      
      ${Ye}
      ${Ve}
      
      float getUvFrame(vec2 uv, vec2 pad) {
        float aa = 0.0001;
      
        float left   = smoothstep(-pad.x, -pad.x + aa, uv.x);
        float right  = smoothstep(1.0 + pad.x, 1.0 + pad.x - aa, uv.x);
        float bottom = smoothstep(-pad.y, -pad.y + aa, uv.y);
        float top    = smoothstep(1.0 + pad.y, 1.0 + pad.y - aa, uv.y);
      
        return left * right * bottom * top;
      }
      
      vec2 getImageUV(vec2 uv) {
        vec2 boxOrigin = vec2(.5 - u_originX, u_originY - .5);
        float r = u_rotation * PI / 180.;
        mat2 graphicRotation = mat2(cos(r), sin(r), -sin(r), cos(r));
        vec2 graphicOffset = vec2(-u_offsetX, u_offsetY);
      
        vec2 imageBoxSize;
        if (u_fit == 1.) { // contain
          imageBoxSize.x = min(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
        } else if (u_fit == 2.) { // cover
          imageBoxSize.x = max(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
        } else {
          imageBoxSize.x = min(10.0, 10.0 / u_imageAspectRatio * u_imageAspectRatio);
        }
        imageBoxSize.y = imageBoxSize.x / u_imageAspectRatio;
        vec2 imageBoxScale = u_resolution.xy / imageBoxSize;
      
        vec2 imageUV = uv;
        imageUV *= imageBoxScale;
        imageUV += boxOrigin * (imageBoxScale - 1.);
        imageUV += graphicOffset;
        imageUV /= u_scale;
        imageUV.x *= u_imageAspectRatio;
        imageUV = graphicRotation * imageUV;
        imageUV.x /= u_imageAspectRatio;
      
        imageUV += .5;
        imageUV.y = 1. - imageUV.y;
      
        return imageUV;
      }
      
      const int bayer2x2[4] = int[4](0, 2, 3, 1);
      const int bayer4x4[16] = int[16](
      0, 8, 2, 10,
      12, 4, 14, 6,
      3, 11, 1, 9,
      15, 7, 13, 5
      );
      
      const int bayer8x8[64] = int[64](
      0, 32, 8, 40, 2, 34, 10, 42,
      48, 16, 56, 24, 50, 18, 58, 26,
      12, 44, 4, 36, 14, 46, 6, 38,
      60, 28, 52, 20, 62, 30, 54, 22,
      3, 35, 11, 43, 1, 33, 9, 41,
      51, 19, 59, 27, 49, 17, 57, 25,
      15, 47, 7, 39, 13, 45, 5, 37,
      63, 31, 55, 23, 61, 29, 53, 21
      );
      
      float getBayerValue(vec2 uv, int size) {
        ivec2 pos = ivec2(fract(uv / float(size)) * float(size));
        int index = pos.y * size + pos.x;
      
        if (size == 2) {
          return float(bayer2x2[index]) / 4.0;
        } else if (size == 4) {
          return float(bayer4x4[index]) / 16.0;
        } else if (size == 8) {
          return float(bayer8x8[index]) / 64.0;
        }
        return 0.0;
      }
      
      
      void main() {
      
        float pxSize = u_pxSize * u_pixelRatio;
        vec2 pxSizeUV = gl_FragCoord.xy - .5 * u_resolution;
        pxSizeUV /= pxSize;
        vec2 canvasPixelizedUV = (floor(pxSizeUV) + .5) * pxSize;
        vec2 normalizedUV = canvasPixelizedUV / u_resolution;
      
        vec2 imageUV = getImageUV(normalizedUV);
        vec2 ditheringNoiseUV = canvasPixelizedUV;
        vec4 image = texture(u_image, imageUV);
        float frame = getUvFrame(imageUV, pxSize / u_resolution);
      
        int type = int(floor(u_type));
        float dithering = 0.0;
      
        float lum = dot(vec3(.2126, .7152, .0722), image.rgb);
        lum = u_inverted ? (1. - lum) : lum;
      
        switch (type) {
          case 1: {
            dithering = step(hash21(ditheringNoiseUV), lum);
          } break;
          case 2:
          dithering = getBayerValue(pxSizeUV, 2);
          break;
          case 3:
          dithering = getBayerValue(pxSizeUV, 4);
          break;
          default :
          dithering = getBayerValue(pxSizeUV, 8);
          break;
        }
      
        float colorSteps = max(floor(u_colorSteps), 1.);
        vec3 color = vec3(0.0);
        float opacity = 1.;
      
        dithering -= .5;
        float brightness = clamp(lum + dithering / colorSteps, 0.0, 1.0);
        brightness = mix(0.0, brightness, frame);
        brightness = mix(0.0, brightness, image.a);
        float quantLum = floor(brightness * colorSteps + 0.5) / colorSteps;
        quantLum = mix(0.0, quantLum, frame);
      
        if (u_originalColors == true) {
          vec3 normColor = image.rgb / max(lum, 0.001);
          color = normColor * quantLum;
      
          float quantAlpha = floor(image.a * colorSteps + 0.5) / colorSteps;
          opacity = mix(quantLum, 1., quantAlpha);
        } else {
          vec3 fgColor = u_colorFront.rgb * u_colorFront.a;
          float fgOpacity = u_colorFront.a;
          vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
          float bgOpacity = u_colorBack.a;
          vec3 hlColor = u_colorHighlight.rgb * u_colorHighlight.a;
          float hlOpacity = u_colorHighlight.a;
      
          fgColor = mix(fgColor, hlColor, step(1.02 - .02 * u_colorSteps, brightness));
          fgOpacity = mix(fgOpacity, hlOpacity, step(1.02 - .02 * u_colorSteps, brightness));
      
          color = fgColor * quantLum;
          opacity = fgOpacity * quantLum;
          color += bgColor * (1.0 - opacity);
          opacity += bgOpacity * (1.0 - opacity);
        }
      
        fragColor = vec4(color, opacity);
      }
      `,si={maxSamples:50},li=`#version 300 es
      precision mediump float;
      
      uniform sampler2D u_image;
      uniform float u_imageAspectRatio;
      uniform float u_spread;
      uniform float u_bias;
      uniform float u_angle;
      uniform float u_perspective;
      uniform float u_count;
      uniform float u_dispersion;
      uniform float u_dispersionShift;
      uniform float u_dispersionColor;
      uniform float u_focusCenter;
      uniform float u_focusEdges;
      uniform float u_swirl;
      uniform float u_noise;
      uniform float u_noiseFrequency;
      uniform float u_noiseOffset;
      uniform float u_lensBulge;
      uniform float u_lensCircle;
      uniform float u_grainMixer;
      uniform float u_grainOverlay;
      uniform float u_imageX;
      uniform float u_imageY;
      
      in vec2 v_imageUV;
      
      out vec4 fragColor;
      
      ${Ve}
      ${Ye}
      ${at}
      
      float valueNoise(vec2 st) {
        vec2 i = floor(st);
        vec2 f = fract(st);
        float a = hash21(i);
        float b = hash21(i + vec2(1., 0.));
        float c = hash21(i + vec2(0., 1.));
        float d = hash21(i + vec2(1., 1.));
        vec2 u = f * f * (3. - 2. * f);
        return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
      }
      
      float getUvFrame(vec2 uv) {
        vec2 invAA = 1. / clamp(fwidth(uv), 1e-5, .02);
        vec2 lo = clamp(uv * invAA + .5, 0., 1.);
        vec2 hi = clamp((1. - uv) * invAA + .5, 0., 1.);
        return lo.x * hi.x * lo.y * hi.y;
      }
      
      vec4 sampleOverWhite(vec2 uv) {
        vec4 img = texture(u_image, uv);
        float cover = img.a * getUvFrame(uv);
        vec3 colorOverWhite = mix(vec3(1.), img.rgb, cover);
        return vec4(colorOverWhite, cover);
      }
      
      vec3 hueColor(float hue) {
        vec3 rgb = clamp(abs(mod(hue * 6. + vec3(0., 4., 2.), 6.) - 3.) - 1., 0., 1.);
        rgb = rgb * rgb * (3. - 2. * rgb);
        return rgb;
      }
                                                  
      float boxInradius() {
        return .5 * min(u_imageAspectRatio, 1.);
      }
      
      float boxOutradius() {
        return .5 * length(vec2(u_imageAspectRatio, 1.));
      }
      
      float spreadReach() {
        return .7 * pow(u_spread, 1.3 + 2.7 * u_spread);
      }
      
      float innerCircleMask(float radius, float inradius) {
        return 1. - smoothstep(.5 * inradius, 1.1 * inradius, radius);
      }
      
      float dispersionCurve(float t, float biasPow) {
        float mirroredT = u_bias < 0. ? 1. - t : t;
        float curved = pow(mirroredT, biasPow);
        return u_bias < 0. ? 1. - curved : curved;
      }
      
      vec2 getSpread(vec2 fromCenter, float radius, vec2 warpedUV, float edgeAA, float inradius, float outradius, float reach, out float outStrength) {
        float angleRad = radians(u_angle);
        vec2 uniformDir = vec2(cos(angleRad), sin(angleRad));
      
        float invInradius = 1. / inradius;
        vec2 radialDir = fromCenter * invInradius;
        float maxLen = (outradius + reach) * invInradius;
        float radialLen = radius * invInradius;
        if (radialLen > maxLen) radialDir *= maxLen / radialLen;
        vec2 spreadDir = mix(uniformDir, radialDir, u_perspective);
      
        float bandProximity = smoothstep(inradius * .8, inradius, radius);
        float lensCircleMaxing = bandProximity * u_lensCircle * u_lensCircle * u_lensCircle;
        spreadDir = mix(spreadDir, radialDir, lensCircleMaxing);
      
        vec2 warpedAbs = abs(warpedUV - .5);
        float inner = mix(1., smoothstep(0., mix(inradius, outradius, u_focusCenter), radius), u_focusCenter);
        float boxDist = max(warpedAbs.x, warpedAbs.y) * 2.;
        float outer = mix(1., 1. - min(boxDist, 1.), u_focusEdges);
        float strength = inner * outer;
      
        strength *= mix(1., mix(.15, .03, max(-u_lensBulge, 0.)), lensCircleMaxing);
      
        vec2 outside = max(warpedAbs - .5, 0.);
        float margin = max(reach * length(spreadDir) * (1. - u_lensCircle), edgeAA);
        strength *= 1. - smoothstep(0., margin, length(outside));
      
        outStrength = strength;
        vec2 axis = spreadDir * (reach * strength);
      
        if (u_noise > 0.) {
          float turn = (valueNoise(fromCenter * u_noiseFrequency * 18. + u_noiseOffset * 30.) - .5) * 2. * u_noise;
          float cs = cos(turn), sn = sin(turn);
          axis = mat2(cs, -sn, sn, cs) * axis;
        }
      
        axis.x /= u_imageAspectRatio;
        return axis;
      }
      
      vec2 lensWarp(vec2 fromCenter, float radius, float inradius, out float bulgeFade) {
        bulgeFade = 1.;
        if (u_lensBulge == 0. && u_lensCircle <= 0.) return fromCenter;
        if (radius < 1e-5) return fromCenter;
        
        float r = radius;
      
        if (u_lensBulge != 0.) {
          float rn = radius / inradius;
          float bulge = abs(u_lensBulge) * (u_lensBulge > 0. ? 1.4 : 1.2);
          if (u_lensBulge > 0.) bulgeFade = 1. - smoothstep(1.45, 1.53, rn * bulge);
          float map = u_lensBulge > 0.
            ? tan(min(rn * bulge, 1.53)) / tan(bulge)
            : atan(rn * tan(bulge)) / bulge;
          float bulgeScale = map / rn;
          fromCenter *= bulgeScale;
          r *= bulgeScale;
        }
      
        if (u_lensCircle > 0.) {
          vec2 dir = fromCenter / max(r, 1e-5);
          vec2 halfBox = vec2(u_imageAspectRatio, 1.) * .5;
          float rBox = min(halfBox.x / max(abs(dir.x), 1e-4), halfBox.y / max(abs(dir.y), 1e-4));
          float band = inradius * mix(.03, .2, .5 * (u_lensBulge + 1.));
          float innerEdge = inradius - band;
          float over = smoothstep(0., 1., (r - innerEdge) / band);
          float g = r + (rBox - inradius) * pow(over, 14.);
          fromCenter = dir * mix(r, g, u_lensCircle);
        }
      
        return fromCenter;
      }
      
      void main() {
        vec2 uv = v_imageUV;
      
        float invAspect = 1. / u_imageAspectRatio;
        float inradius = boxInradius();
        float outradius = boxOutradius();
        float reach = spreadReach();
      
        vec2 fromCenter = uv - .5;
        fromCenter.x *= u_imageAspectRatio;
        float radius = length(fromCenter);
      
        float bulgeFade;
        vec2 warpedFromCenter = lensWarp(fromCenter, radius, inradius, bulgeFade);
        vec2 baseUV = vec2(warpedFromCenter.x * invAspect, warpedFromCenter.y) + .5;
      
        vec2 baseDerivative = fwidth(baseUV);
        float edgeAA = clamp(2. * max(baseDerivative.x, baseDerivative.y), .001, .02);
      
        float spreadStrength;
        vec2 spreadAxis = getSpread(fromCenter, radius, baseUV, edgeAA, inradius, outradius, reach, spreadStrength);
      
        vec2 grainUV = vec2(0.);
        if (u_grainMixer > 0. || u_grainOverlay > 0.) {
          vec2 dudx = dFdx(v_imageUV);
          vec2 dudy = dFdy(v_imageUV);
          grainUV = (v_imageUV - .5) * (.8 / vec2(length(dudx), length(dudy))) + .5;
        }
      
        if (u_grainMixer > 0.) {
          float grainSeed = valueNoise(grainUV);
          vec2 jit = fract(grainSeed * vec2(157.31, 113.57)) * 2. - 1.;
          spreadAxis += jit * .3 * u_grainMixer * length(spreadAxis);
        }
      
        float count = floor(u_count);
        int countInteger = int(count);
      
        float invCount = 1. / count;
        float invSpan = 1. / max(count - 1., 1.);
        float hueBase = u_dispersionColor + .5;
        float biasPower = 1. + 2. * abs(u_bias);
        vec2 tapBias = .5 - vec2(u_imageX, u_imageY);
      
        float centerAmount = clamp(1. - u_dispersionShift, 0., 1.);
        float edgesAmount = clamp(1. + u_dispersionShift, 0., 1.);
        float dispersion = u_dispersion * mix(edgesAmount, centerAmount, innerCircleMask(radius, inradius));
        float dispersionPower = pow(dispersion, .8);
      
        float warpedRadius = length(warpedFromCenter);
        float swirlAngle = u_swirl * .4 * PI * spreadStrength * u_spread * min(1., inradius / max(warpedRadius, 1e-4));
      
        vec3 colorSum = vec3(0.);
        vec3 weightSum = vec3(0.);
        float coverSum = 0.;
      
        for (int i = 0; i < ${si.maxSamples}; i++) {
          if (i >= countInteger) break;
      
          float layer = float(i);
          float hue = hueBase + layer * invCount;
      
          float spread = layer * invSpan;
          if (u_bias != 0.) spread = dispersionCurve(spread, biasPower);
      
          // mix(axis, -axis, spread) is axis scaled by the signed position along the fan
          float fanPos = 1. - 2. * spread;
          vec2 tapUV = baseUV + spreadAxis * fanPos - .5;
      
          if (u_swirl != 0.) {
            tapUV.x *= u_imageAspectRatio;
            tapUV = rotate(tapUV, swirlAngle * fanPos);
            tapUV.x *= invAspect;
          }
      
          vec4 tap = sampleOverWhite(tapUV + tapBias);
          vec3 weight = 1. - dispersionPower * hueColor(hue);
      
          colorSum += tap.rgb * weight;
          weightSum += weight;
          coverSum += tap.a;
        }
      
        vec3 color = colorSum / max(weightSum, 1e-4);
        float coverAvg = coverSum * invCount;
      
        float ground = min(color.r, min(color.g, color.b));
        float alpha = max(coverAvg, 1. - ground);
        vec3 premult = max(color - (1. - alpha), 0.);
        fragColor = vec4(premult, alpha) * bulgeFade;
      
        if (u_grainOverlay > 0.) {
          float grain = valueNoise(rotate(grainUV, 1.) + vec2(3.));
          grain = mix(grain, valueNoise(rotate(grainUV, 2.) + vec2(-1.)), .5);
          grain = pow(grain, 1.3);
          float grainV = grain * 2. - 1.;
          float grainStrength = pow(u_grainOverlay * abs(grainV), .8) * fragColor.a;
          fragColor.rgb = mix(fragColor.rgb, vec3(step(0., grainV)) * fragColor.a, .35 * grainStrength);
        }
      }
      `,ci=`#version 300 es
      precision mediump float;
      
      uniform float u_rotation;
      
      uniform float u_time;
      
      uniform vec4 u_colorFront;
      uniform vec4 u_colorBack;
      uniform float u_radius;
      uniform float u_contrast;
      
      uniform sampler2D u_image;
      uniform float u_imageAspectRatio;
      
      uniform float u_size;
      uniform float u_grainMixer;
      uniform float u_grainOverlay;
      uniform float u_grainSize;
      uniform float u_grid;
      uniform bool u_originalColors;
      uniform bool u_inverted;
      uniform float u_type;
      
      in vec2 v_imageUV;
      
      out vec4 fragColor;
      
      ${Ve}
      ${at}
      ${Ye}
      
      float valueNoise(vec2 st) {
        vec2 i = floor(st);
        vec2 f = fract(st);
        float a = hash21(i);
        float b = hash21(i + vec2(1.0, 0.0));
        float c = hash21(i + vec2(0.0, 1.0));
        float d = hash21(i + vec2(1.0, 1.0));
        vec2 u = f * f * (3.0 - 2.0 * f);
        float x1 = mix(a, b, u.x);
        float x2 = mix(c, d, u.x);
        return mix(x1, x2, u.y);
      }
      
      float lst(float edge0, float edge1, float x) {
        return clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
      }
      
      float sst(float edge0, float edge1, float x) {
        return smoothstep(edge0, edge1, x);
      }
      
      float getCircle(vec2 uv, float r, float baseR) {
        r = mix(.25 * baseR, 0., r);
        float d = length(uv - .5);
        float aa = fwidth(d);
        return 1. - smoothstep(r - aa, r + aa, d);
      }
      
      float getCell(vec2 uv) {
        float insideX = step(0.0, uv.x) * (1.0 - step(1.0, uv.x));
        float insideY = step(0.0, uv.y) * (1.0 - step(1.0, uv.y));
        return insideX * insideY;
      }
      
      float getCircleWithHole(vec2 uv, float r, float baseR) {
        float cell = getCell(uv);
      
        r = mix(.75 * baseR, 0., r);
        float rMod = mod(r, .5);
      
        float d = length(uv - .5);
        float aa = fwidth(d);
        float circle = 1. - smoothstep(rMod - aa, rMod + aa, d);
        if (r < .5) {
          return circle;
        } else {
          return cell - circle;
        }
      }
      
      float getGooeyBall(vec2 uv, float r, float baseR) {
        float d = length(uv - .5);
        float sizeRadius = .3;
        if (u_grid == 1.) {
          sizeRadius = .42;
        }
        sizeRadius = mix(sizeRadius * baseR, 0., r);
        d = 1. - sst(0., sizeRadius, d);
      
        d = pow(d, 2. + baseR);
        return d;
      }
      
      float getSoftBall(vec2 uv, float r, float baseR) {
        float d = length(uv - .5);
        float sizeRadius = clamp(baseR, 0., 1.);
        sizeRadius = mix(.5 * sizeRadius, 0., r);
        d = 1. - lst(0., sizeRadius, d);
        float powRadius = 1. - lst(0., 2., baseR);
        d = pow(d, 4. + 3. * powRadius);
        return d;
      }
      
      float getUvFrame(vec2 uv, vec2 pad) {
        float aa = 0.0001;
      
        float left   = smoothstep(-pad.x, -pad.x + aa, uv.x);
        float right  = smoothstep(1.0 + pad.x, 1.0 + pad.x - aa, uv.x);
        float bottom = smoothstep(-pad.y, -pad.y + aa, uv.y);
        float top    = smoothstep(1.0 + pad.y, 1.0 + pad.y - aa, uv.y);
      
        return left * right * bottom * top;
      }
      
      float sigmoid(float x, float k) {
        return 1.0 / (1.0 + exp(-k * (x - 0.5)));
      }
      
      float getLumAtPx(vec2 uv, float contrast) {
        vec4 tex = texture(u_image, uv);
        vec3 color = vec3(
        sigmoid(tex.r, contrast),
        sigmoid(tex.g, contrast),
        sigmoid(tex.b, contrast)
        );
        float lum = dot(vec3(0.2126, 0.7152, 0.0722), color);
        lum = mix(1., lum, tex.a);
        lum = u_inverted ? (1. - lum) : lum;
        return lum;
      }
      
      float getLumBall(vec2 p, vec2 pad, vec2 inCellOffset, float contrast, float baseR, float stepSize, out vec4 ballColor) {
        p += inCellOffset;
        vec2 uv_i = floor(p);
        vec2 uv_f = fract(p);
        vec2 samplingUV = (uv_i + .5 - inCellOffset) * pad + vec2(.5);
        float outOfFrame = getUvFrame(samplingUV, pad * stepSize);
      
        float lum = getLumAtPx(samplingUV, contrast);
        ballColor = texture(u_image, samplingUV);
        ballColor.rgb *= ballColor.a;
        ballColor *= outOfFrame;
      
        float ball = 0.;
        if (u_type == 0.) {
          // classic
          ball = getCircle(uv_f, lum, baseR);
        } else if (u_type == 1.) {
          // gooey
          ball = getGooeyBall(uv_f, lum, baseR);
        } else if (u_type == 2.) {
          // holes
          ball = getCircleWithHole(uv_f, lum, baseR);
        } else if (u_type == 3.) {
          // soft
          ball = getSoftBall(uv_f, lum, baseR);
        }
      
        return ball * outOfFrame;
      }
      
      
      void main() {
      
        float stepMultiplier = 1.;
        if (u_type == 0.) {
          // classic
          stepMultiplier = 2.;
        } else if (u_type == 1. || u_type == 3.) {
          // gooey & soft
          stepMultiplier = 6.;
        }
      
        float cellsPerSide = mix(300., 7., pow(u_size, .7));
        cellsPerSide /= stepMultiplier;
        float cellSizeY = 1. / cellsPerSide;
        vec2 pad = cellSizeY * vec2(1. / u_imageAspectRatio, 1.);
        if (u_type == 1. && u_grid == 1.) {
          // gooey diagonal grid works differently
          pad *= .7;
        }
      
        vec2 uv = v_imageUV;
        uv -= vec2(.5);
        uv /= pad;
      
        float contrast = mix(0., 15., pow(u_contrast, 1.5));
        float baseRadius = u_radius;
        if (u_originalColors == true) {
          contrast = mix(.1, 4., pow(u_contrast, 2.));
          baseRadius = 2. * pow(.5 * u_radius, .3);
        }
      
        float totalShape = 0.;
        vec3 totalColor = vec3(0.);
        float totalOpacity = 0.;
      
        vec4 ballColor;
        float shape;
        float stepSize = 1. / stepMultiplier;
        for (float x = -0.5; x < 0.5; x += stepSize) {
          for (float y = -0.5; y < 0.5; y += stepSize) {
            vec2 offset = vec2(x, y);
      
            if (u_grid == 1.) {
              float rowIndex = floor((y + .5) / stepSize);
              float colIndex = floor((x + .5) / stepSize);
              if (stepSize == 1.) {
                rowIndex = floor(uv.y + y + 1.);
                if (u_type == 1.) {
                  colIndex = floor(uv.x + x + 1.);
                }
              }
              if (u_type == 1.) {
                if (mod(rowIndex + colIndex, 2.) == 1.) {
                  continue;
                }
              } else {
                if (mod(rowIndex, 2.) == 1.) {
                  offset.x += .5 * stepSize;
                }
              }
            }
      
            shape = getLumBall(uv, pad, offset, contrast, baseRadius, stepSize, ballColor);
            totalColor   += ballColor.rgb * shape;
            totalShape   += shape;
            totalOpacity += shape;
          }
        }
      
        const float eps = 1e-4;
      
        totalColor /= max(totalShape, eps);
        totalOpacity /= max(totalShape, eps);
      
        float finalShape = 0.;
        if (u_type == 0.) {
          finalShape = min(1., totalShape);
        } else if (u_type == 1.) {
          float aa = fwidth(totalShape);
          float th = .5;
          finalShape = smoothstep(th - aa, th + aa, totalShape);
        } else if (u_type == 2.) {
          finalShape = min(1., totalShape);
        } else if (u_type == 3.) {
          finalShape = totalShape;
        }
      
        vec2 grainSize = mix(2000., 200., u_grainSize) * vec2(1., 1. / u_imageAspectRatio);
        vec2 grainUV = v_imageUV - .5;
        grainUV *= grainSize;
        grainUV += .5;
        float grain = valueNoise(grainUV);
        grain = smoothstep(.55, .7 + .2 * u_grainMixer, grain);
        grain *= u_grainMixer;
        finalShape = mix(finalShape, 0., grain);
      
        vec3 color = vec3(0.);
        float opacity = 0.;
      
        if (u_originalColors == true) {
          color = totalColor * finalShape;
          opacity = totalOpacity * finalShape;
      
          vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
          color = color + bgColor * (1. - opacity);
          opacity = opacity + u_colorBack.a * (1. - opacity);
        } else {
          vec3 fgColor = u_colorFront.rgb * u_colorFront.a;
          float fgOpacity = u_colorFront.a;
          vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
          float bgOpacity = u_colorBack.a;
      
          color = fgColor * finalShape;
          opacity = fgOpacity * finalShape;
          color += bgColor * (1. - opacity);
          opacity += bgOpacity * (1. - opacity);
        }
      
        float grainOverlay = valueNoise(rotate(grainUV, 1.) + vec2(3.));
        grainOverlay = mix(grainOverlay, valueNoise(rotate(grainUV, 2.) + vec2(-1.)), .5);
        grainOverlay = pow(grainOverlay, 1.3);
      
        float grainOverlayV = grainOverlay * 2. - 1.;
        vec3 grainOverlayColor = vec3(step(0., grainOverlayV));
        float grainOverlayStrength = u_grainOverlay * abs(grainOverlayV);
        grainOverlayStrength = pow(grainOverlayStrength, .8);
        color = mix(color, grainOverlayColor, .5 * grainOverlayStrength);
      
        opacity += .5 * grainOverlayStrength;
        opacity = clamp(opacity, 0., 1.);
      
        fragColor = vec4(color, opacity);
      }
      `,ui={classic:0,gooey:1,holes:2,soft:3},fi={square:0,hex:1};function fe(e){if(Array.isArray(e))return e.length===4?e:e.length===3?[...e,1]:Xe;if(typeof e!="string")return Xe;let t,r,o,a=1;if(e.startsWith("#"))[t,r,o,a]=di(e);else if(e.startsWith("rgb")){const n=mi(e);if(n===null)return Xe;[t,r,o,a]=n}else if(e.startsWith("hsl")){const n=gi(e);if(n===null)return Xe;[t,r,o,a]=pi(n)}else return console.error("Unsupported color format",e),Xe;return[pt(t,0,1),pt(r,0,1),pt(o,0,1),pt(a,0,1)]}function di(e){if(e=e.replace(/^#/,""),(e.length===3||e.length===4)&&(e=e.split("").map(n=>n+n).join("")),e.length===6&&(e=e+"ff"),!/^[0-9a-f]{8}$/i.test(e))return console.warn("Invalid hex color"),Xe;const t=parseInt(e.slice(0,2),16)/255,r=parseInt(e.slice(2,4),16)/255,o=parseInt(e.slice(4,6),16)/255,a=parseInt(e.slice(6,8),16)/255;return[t,r,o,a]}function mi(e){const t=e.match(/^rgba?\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*([0-9.]+))?\s*\)$/i);return t?[parseInt(t[1]??"0")/255,parseInt(t[2]??"0")/255,parseInt(t[3]??"0")/255,t[4]===void 0?1:parseFloat(t[4])]:null}function gi(e){const t=e.match(/^hsla?\s*\(\s*(\d+)\s*,\s*(\d+)%\s*,\s*(\d+)%\s*(?:,\s*([0-9.]+))?\s*\)$/i);return t?[parseInt(t[1]??"0"),parseInt(t[2]??"0"),parseInt(t[3]??"0"),t[4]===void 0?1:parseFloat(t[4])]:null}function pi(e){const[t,r,o,a]=e,n=t/360,i=r/100,s=o/100;let c,l,u;if(r===0)c=l=u=s;else{const f=(v,g,h)=>(h<0&&(h+=1),h>1&&(h-=1),h<.16666666666666666?v+(g-v)*6*h:h<.5?g:h<.6666666666666666?v+(g-v)*(.6666666666666666-h)*6:v),m=s<.5?s*(1+i):s+i-s*i,d=2*s-m;c=f(d,m,n+.3333333333333333),l=f(d,m,n),u=f(d,m,n-.3333333333333333)}return[c,l,u,a]}var pt=(e,t,r)=>Math.min(Math.max(e,t),r),Xe=[.5,.5,.5,1];function hi(){if(typeof window>"u")return;const e=new Image;return e.src=vi,e}var vi="data:image/png;base64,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",Ai="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";function yi(e){const t=z(void 0),r=Ot(o=>{const a=e.map(n=>{if(n!=null){if(typeof n=="function"){const i=n,s=i(o);return typeof s=="function"?s:()=>{i(null)}}return n.current=o,()=>{n.current=null}}});return()=>{a.forEach(n=>n?.())}},e);return ee(()=>e.every(o=>o==null)?null:o=>{t.current&&(t.current(),t.current=void 0),o!=null&&(t.current=r(o))},e)}function Gr(e){if(e.naturalWidth<1024&&e.naturalHeight<1024){if(e.naturalWidth<1||e.naturalHeight<1)return;const t=e.naturalWidth/e.naturalHeight;e.width=Math.round(t>1?1024*t:1024),e.height=Math.round(t>1?1024:1024/t)}}async function Qr(e){const t={},r=[],o=n=>{try{return n.startsWith("/")||new URL(n),!0}catch{return!1}},a=n=>{try{return n.startsWith("/")?!1:new URL(n,window.location.origin).origin!==window.location.origin}catch{return!1}};return Object.entries(e).forEach(([n,i])=>{if(typeof i=="string"){const s=i||Ai;if(!o(s)){console.warn(`Uniform "${n}" has invalid URL "${s}". Skipping image loading.`);return}const c=new Promise((l,u)=>{const f=new Image;a(s)&&(f.crossOrigin="anonymous"),f.onload=()=>{Gr(f),t[n]=f,l()},f.onerror=()=>{console.error(`Could not set uniforms. Failed to load image at ${s}`),u()},f.src=s});r.push(c)}else if(i instanceof HTMLImageElement){const s=i.decode().then(()=>{Gr(i),t[n]=i});r.push(s)}else t[n]=i}),await Promise.all(r),t}var Me=Ee(function({fragmentShader:t,uniforms:r,webGlContextAttributes:o,speed:a=0,frame:n=0,width:i,height:s,minPixelRatio:c,maxPixelCount:l,mipmaps:u,style:f,...m},d){const[v,g]=ue(!1),h=z(null),y=z(null),b=z(o);K(()=>((async()=>{const A=await Qr(r);h.current&&!y.current&&(y.current=new Wn(h.current,t,A,b.current,a,n,c,l,u),g(!0))})(),()=>{y.current?.dispose(),y.current=null}),[t]),K(()=>{let S=!1;return(async()=>{const w=await Qr(r);S||y.current?.setUniforms(w)})(),()=>{S=!0}},[r,v]),K(()=>{y.current?.setSpeed(a)},[a,v]),K(()=>{y.current?.setMaxPixelCount(l)},[l,v]),K(()=>{y.current?.setMinPixelRatio(c)},[c,v]),K(()=>{y.current?.setFrame(n)},[n,v]);const x=yi([h,d]);return p("div",{ref:x,style:i!==void 0||s!==void 0?{width:typeof i=="string"&&isNaN(+i)===!1?+i:i,height:typeof s=="string"&&isNaN(+s)===!1?+s:s,...f}:f,...m})});Me.displayName="ShaderMount";function nt(e,t){if(Object.keys(e).length!==Object.keys(t).length)return!1;for(const r in e){if(r==="colors"){const o=Array.isArray(e.colors),a=Array.isArray(t.colors);if(!o||!a){if(Object.is(e.colors,t.colors)===!1)return!1;continue}if(e.colors?.length!==t.colors?.length||!e.colors?.every((n,i)=>n===t.colors?.[i]))return!1;continue}if(Object.is(e[r],t[r])===!1)return!1}return!0}var te={name:"Default",params:{...N,speed:1,frame:0,colors:["#e0eaff","#241d9a","#f75092","#9f50d3"],distortion:.8,swirl:.1,grainMixer:0,grainOverlay:0}},S0={name:"Purple",params:{...N,speed:.6,frame:0,colors:["#aaa7d7","#3c2b8e"],distortion:1,swirl:1,grainMixer:0,grainOverlay:0}},_0={name:"Beach",params:{...N,speed:.1,frame:0,colors:["#bcecf6","#00aaff","#00f7ff","#ffd447"],distortion:.8,swirl:.35,grainMixer:0,grainOverlay:0}},C0={name:"Ink",params:{...N,speed:1,frame:0,colors:["#ffffff","#000000"],distortion:1,swirl:.2,rotation:90,grainMixer:0,grainOverlay:0}},xi=Be(Ee(function({speed:t=te.params.speed,frame:r=te.params.frame,colors:o=te.params.colors,distortion:a=te.params.distortion,swirl:n=te.params.swirl,grainMixer:i=te.params.grainMixer,grainOverlay:s=te.params.grainOverlay,fit:c=te.params.fit,rotation:l=te.params.rotation,scale:u=te.params.scale,originX:f=te.params.originX,originY:m=te.params.originY,offsetX:d=te.params.offsetX,offsetY:v=te.params.offsetY,worldWidth:g=te.params.worldWidth,worldHeight:h=te.params.worldHeight,...y},b){const x={u_colors:o.map(fe),u_colorsCount:o.length,u_distortion:a,u_swirl:n,u_grainMixer:i,u_grainOverlay:s,u_fit:De[c],u_rotation:l,u_scale:u,u_offsetX:d,u_offsetY:v,u_originX:f,u_originY:m,u_worldWidth:g,u_worldHeight:h};return p(Me,{...y,ref:b,speed:t,frame:r,fragmentShader:$n,uniforms:x})}),nt),re={name:"Default",params:{...Yt,speed:1,frame:0,scale:.6,colorBack:"#000000",colorFront:"#00b2ff",shape:"sphere",type:"4x4",size:2}},w0={name:"Sine Wave",params:{...Yt,speed:1,frame:0,colorBack:"#730d54",colorFront:"#00becc",shape:"wave",type:"4x4",size:11,scale:1.2}},E0={name:"Bugs",params:{...Yt,speed:1,frame:0,colorBack:"#000000",colorFront:"#008000",shape:"dots",type:"random",size:9}},B0={name:"Ripple",params:{...N,speed:1,frame:0,colorBack:"#603520",colorFront:"#c67953",shape:"ripple",type:"2x2",size:3}},R0={name:"Swirl",params:{...N,speed:1,frame:0,colorBack:"#00000000",colorFront:"#47a8e1",shape:"swirl",type:"8x8",size:2}},M0={name:"Warp",params:{...N,speed:1,frame:0,colorBack:"#301c2a",colorFront:"#56ae6c",shape:"warp",type:"4x4",size:2.5}},bi=Be(Ee(function({speed:t=re.params.speed,frame:r=re.params.frame,colorBack:o=re.params.colorBack,colorFront:a=re.params.colorFront,shape:n=re.params.shape,type:i=re.params.type,pxSize:s,size:c=s===void 0?re.params.size:s,fit:l=re.params.fit,scale:u=re.params.scale,rotation:f=re.params.rotation,originX:m=re.params.originX,originY:d=re.params.originY,offsetX:v=re.params.offsetX,offsetY:g=re.params.offsetY,worldWidth:h=re.params.worldWidth,worldHeight:y=re.params.worldHeight,...b},x){const S={u_colorBack:fe(o),u_colorFront:fe(a),u_shape:ti[n],u_type:Lr[i],u_pxSize:c,u_fit:De[l],u_scale:u,u_rotation:f,u_offsetX:v,u_offsetY:g,u_originX:m,u_originY:d,u_worldWidth:h,u_worldHeight:y};return p(Me,{...b,ref:x,speed:t,frame:r,fragmentShader:ei,uniforms:S})})),L={name:"Default",params:{...N,fit:"cover",scale:.6,speed:0,frame:0,colorFront:"#9fadbc",colorBack:"#ffffff",contrast:.3,roughness:.4,fiber:.3,fiberSize:.2,crumples:.3,crumpleSize:.35,folds:.65,foldCount:5,fade:0,drops:.2,seed:5.8}},k0={name:"Abstract",params:{...N,fit:"cover",speed:0,frame:0,scale:.6,colorFront:"#00eeff",colorBack:"#ff0a81",contrast:.85,roughness:0,fiber:.1,fiberSize:.2,crumples:0,crumpleSize:.3,folds:1,foldCount:3,fade:0,drops:.2,seed:2.2}},I0={name:"Cardboard",params:{...N,fit:"cover",speed:0,frame:0,scale:.6,colorFront:"#c7b89e",colorBack:"#999180",contrast:.4,roughness:0,fiber:.35,fiberSize:.14,crumples:.7,crumpleSize:.1,folds:0,foldCount:1,fade:0,drops:.1,seed:1.6}},U0={name:"Details",params:{...N,speed:0,frame:0,fit:"cover",scale:3,colorFront:"#00000000",colorBack:"#00000000",contrast:0,roughness:1,fiber:.27,fiberSize:.22,crumples:1,crumpleSize:.5,folds:1,foldCount:15,fade:0,drops:0,seed:6}},Si=Be(Ee(function({speed:t=L.params.speed,frame:r=L.params.frame,colorFront:o=L.params.colorFront,colorBack:a=L.params.colorBack,image:n="",contrast:i=L.params.contrast,roughness:s=L.params.roughness,fiber:c=L.params.fiber,crumples:l=L.params.crumples,folds:u=L.params.folds,drops:f=L.params.drops,seed:m=L.params.seed,fiberScale:d,fiberSize:v=d===void 0?L.params.fiberSize:.2/d,crumplesScale:g,crumpleSize:h=g===void 0?L.params.crumpleSize:.2/g,blur:y,fade:b=y===void 0?L.params.fade:y,foldsNumber:x,foldCount:S=x===void 0?L.params.foldCount:x,fit:A=L.params.fit,scale:w=L.params.scale,rotation:I=L.params.rotation,originX:E=L.params.originX,originY:B=L.params.originY,offsetX:_=L.params.offsetX,offsetY:C=L.params.offsetY,worldWidth:T=L.params.worldWidth,worldHeight:F=L.params.worldHeight,...M},Y){const $=typeof window<"u"&&{u_noiseTexture:hi()},X={u_image:n,u_colorFront:fe(o),u_colorBack:fe(a),u_contrast:i,u_roughness:s,u_fiber:c,u_fiberSize:v,u_crumples:l,u_crumpleSize:h,u_foldCount:S,u_folds:u,u_fade:b,u_drops:f,u_seed:m,...$,u_fit:De[A],u_scale:w,u_rotation:I,u_offsetX:_,u_offsetY:C,u_originX:E,u_originY:B,u_worldWidth:T,u_worldHeight:F};return p(Me,{...M,ref:Y,speed:t,frame:r,fragmentShader:ri,mipmaps:["u_image"],uniforms:X})}),nt),D={name:"Default",params:{...N,fit:"cover",speed:0,frame:0,colorBack:"#00000000",colorShadow:"#000000",colorHighlight:"#ffffff",shadows:.25,size:.5,angle:0,distortionShape:"prism",highlights:.1,shape:"lines",distortion:.5,shift:0,blur:0,edges:.25,stretch:0,margin:0,marginLeft:0,marginRight:0,marginTop:0,marginBottom:0,grainMixer:0,grainOverlay:0}},T0={name:"Waves",params:{...N,fit:"cover",scale:1.2,speed:0,frame:0,colorBack:"#00000000",colorShadow:"#000000",colorHighlight:"#ffffff",shadows:0,size:.9,angle:0,distortionShape:"contour",highlights:0,shape:"wave",distortion:.5,shift:0,blur:.1,edges:.5,stretch:1,margin:0,marginLeft:0,marginRight:0,marginTop:0,marginBottom:0,grainMixer:0,grainOverlay:.05}},F0={name:"Abstract",params:{...N,fit:"cover",scale:4,speed:0,frame:0,colorBack:"#00000000",colorShadow:"#000000",colorHighlight:"#ffffff",shadows:0,size:.7,angle:30,distortionShape:"flat",highlights:0,shape:"linesIrregular",distortion:1,shift:0,blur:1,edges:.5,stretch:1,margin:0,marginLeft:0,marginRight:0,marginTop:0,marginBottom:0,grainMixer:.1,grainOverlay:.1}},O0={name:"Folds",params:{...N,fit:"cover",speed:0,frame:0,colorBack:"#00000000",colorShadow:"#000000",colorHighlight:"#ffffff",shadows:.4,size:.4,angle:0,distortionShape:"cascade",highlights:0,shape:"lines",distortion:.75,shift:0,blur:.25,edges:.5,stretch:0,margin:.1,marginLeft:.1,marginRight:.1,marginTop:.1,marginBottom:.1,grainMixer:0,grainOverlay:0}},_i=Be(Ee(function({speed:t=D.params.speed,frame:r=D.params.frame,colorBack:o=D.params.colorBack,colorShadow:a=D.params.colorShadow,colorHighlight:n=D.params.colorHighlight,image:i="",shadows:s=D.params.shadows,angle:c=D.params.angle,distortion:l=D.params.distortion,distortionShape:u=D.params.distortionShape,highlights:f=D.params.highlights,shape:m=D.params.shape,shift:d=D.params.shift,blur:v=D.params.blur,edges:g=D.params.edges,margin:h,marginLeft:y=h??D.params.marginLeft,marginRight:b=h??D.params.marginRight,marginTop:x=h??D.params.marginTop,marginBottom:S=h??D.params.marginBottom,grainMixer:A=D.params.grainMixer,grainOverlay:w=D.params.grainOverlay,stretch:I=D.params.stretch,count:E,size:B=E===void 0?D.params.size:Math.pow(1/(E*1.6),1/6)/.7-.5,fit:_=D.params.fit,scale:C=D.params.scale,rotation:T=D.params.rotation,originX:F=D.params.originX,originY:M=D.params.originY,offsetX:Y=D.params.offsetX,offsetY:$=D.params.offsetY,worldWidth:X=D.params.worldWidth,worldHeight:J=D.params.worldHeight,...q},le){const ce={u_image:i,u_colorBack:fe(o),u_colorShadow:fe(a),u_colorHighlight:fe(n),u_shadows:s,u_size:B,u_angle:c,u_distortion:l,u_shift:d,u_blur:v,u_edges:g,u_stretch:I,u_distortionShape:ni[u],u_highlights:f,u_shape:ai[m],u_marginLeft:y,u_marginRight:b,u_marginTop:x,u_marginBottom:S,u_grainMixer:A,u_grainOverlay:w,u_fit:De[_],u_scale:C,u_rotation:T,u_offsetX:Y,u_offsetY:$,u_originX:F,u_originY:M,u_worldWidth:X,u_worldHeight:J};return p(Me,{...q,ref:le,speed:t,frame:r,fragmentShader:oi,mipmaps:["u_image"],uniforms:ce})})),Z={name:"Default",params:{...N,fit:"cover",speed:0,frame:0,colorFront:"#94ffaf",colorBack:"#000c38",colorHighlight:"#eaff94",type:"8x8",size:2,colorSteps:2,originalColors:!1,inverted:!1}},D0={name:"Retro",params:{...N,fit:"cover",speed:0,frame:0,colorFront:"#eeeeee",colorBack:"#5452ff",colorHighlight:"#eeeeee",type:"2x2",size:3,colorSteps:1,originalColors:!0,inverted:!1}},V0={name:"Noise",params:{...N,fit:"cover",speed:0,frame:0,colorFront:"#a2997c",colorBack:"#000000",colorHighlight:"#ededed",type:"random",size:1,colorSteps:1,originalColors:!1,inverted:!1}},z0={name:"Natural",params:{...N,fit:"cover",speed:0,frame:0,colorFront:"#ffffff",colorBack:"#000000",colorHighlight:"#ffffff",type:"8x8",size:2,colorSteps:5,originalColors:!0,inverted:!1}},Ci=Be(Ee(function({speed:t=Z.params.speed,frame:r=Z.params.frame,colorFront:o=Z.params.colorFront,colorBack:a=Z.params.colorBack,colorHighlight:n=Z.params.colorHighlight,image:i="",type:s=Z.params.type,colorSteps:c=Z.params.colorSteps,originalColors:l=Z.params.originalColors,inverted:u=Z.params.inverted,pxSize:f,size:m=f===void 0?Z.params.size:f,fit:d=Z.params.fit,scale:v=Z.params.scale,rotation:g=Z.params.rotation,originX:h=Z.params.originX,originY:y=Z.params.originY,offsetX:b=Z.params.offsetX,offsetY:x=Z.params.offsetY,worldWidth:S=Z.params.worldWidth,worldHeight:A=Z.params.worldHeight,...w},I){const E={u_image:i,u_colorFront:fe(o),u_colorBack:fe(a),u_colorHighlight:fe(n),u_type:Lr[s],u_pxSize:m,u_colorSteps:c,u_originalColors:l,u_inverted:u,u_fit:De[d],u_rotation:g,u_scale:v,u_offsetX:b,u_offsetY:x,u_originX:h,u_originY:y,u_worldWidth:S,u_worldHeight:A};return p(Me,{...w,ref:I,speed:t,frame:r,fragmentShader:ii,uniforms:E})}),nt),V={name:"Default",params:{...N,scale:1,fit:"contain",speed:0,frame:0,spread:.6,bias:1,angle:0,perspective:.1,count:35,dispersion:1,dispersionShift:0,dispersionColor:.6,focusCenter:.8,focusEdges:1,swirl:.35,noise:0,noiseFrequency:.25,noiseOffset:0,lensBulge:0,lensCircle:0,grainMixer:0,grainOverlay:0,imageX:0,imageY:0}},P0={name:"Fisheye",params:{...N,scale:1,fit:"contain",speed:0,frame:0,spread:.7,bias:1,angle:0,perspective:.75,count:15,dispersion:1,dispersionShift:0,dispersionColor:.7,focusCenter:.9,focusEdges:1,swirl:1,noise:0,noiseFrequency:.25,noiseOffset:0,lensBulge:.95,lensCircle:1,grainMixer:.5,grainOverlay:0,imageX:0,imageY:0}},N0={name:"Duotone",params:{...N,fit:"contain",speed:0,frame:0,spread:.1,bias:0,angle:0,perspective:0,count:2,dispersion:1,dispersionShift:0,dispersionColor:.1,focusCenter:0,focusEdges:0,swirl:0,noise:0,noiseFrequency:.25,noiseOffset:0,lensBulge:0,lensCircle:0,grainMixer:.1,grainOverlay:.3,imageX:0,imageY:0}},L0={name:"Smoke",params:{...N,scale:1,fit:"contain",speed:0,frame:0,spread:.65,bias:-1,angle:0,perspective:.4,count:50,dispersion:0,dispersionShift:0,dispersionColor:.31,focusCenter:0,focusEdges:.6,swirl:0,noise:1,noiseFrequency:.35,noiseOffset:.3,lensBulge:0,lensCircle:0,grainMixer:0,grainOverlay:0,imageX:0,imageY:0}},wi=Be(Ee(function({speed:t=V.params.speed,frame:r=V.params.frame,image:o="",spread:a=V.params.spread,bias:n=V.params.bias,angle:i=V.params.angle,perspective:s=V.params.perspective,count:c=V.params.count,dispersion:l=V.params.dispersion,dispersionShift:u=V.params.dispersionShift,dispersionColor:f=V.params.dispersionColor,focusCenter:m=V.params.focusCenter,focusEdges:d=V.params.focusEdges,swirl:v=V.params.swirl,noise:g=V.params.noise,noiseFrequency:h=V.params.noiseFrequency,noiseOffset:y=V.params.noiseOffset,lensBulge:b=V.params.lensBulge,lensCircle:x=V.params.lensCircle,grainMixer:S=V.params.grainMixer,grainOverlay:A=V.params.grainOverlay,imageX:w=V.params.imageX,imageY:I=V.params.imageY,fit:E=V.params.fit,scale:B=V.params.scale,rotation:_=V.params.rotation,originX:C=V.params.originX,originY:T=V.params.originY,offsetX:F=V.params.offsetX,offsetY:M=V.params.offsetY,worldWidth:Y=V.params.worldWidth,worldHeight:$=V.params.worldHeight,...X},J){const q={u_image:o,u_spread:a,u_bias:n,u_angle:i,u_perspective:s,u_count:c,u_dispersion:l,u_dispersionShift:u,u_dispersionColor:f,u_focusCenter:m,u_focusEdges:d,u_swirl:v,u_noise:g,u_noiseFrequency:h,u_noiseOffset:y,u_lensBulge:b,u_lensCircle:x,u_grainMixer:S,u_grainOverlay:A,u_imageX:w,u_imageY:I,u_fit:De[E],u_rotation:_,u_scale:B,u_offsetX:F,u_offsetY:M,u_originX:C,u_originY:T,u_worldWidth:Y,u_worldHeight:$};return p(Me,{...X,ref:J,speed:t,frame:r,fragmentShader:li,mipmaps:["u_image"],uniforms:q})}),nt),H={name:"Default",params:{...N,fit:"cover",speed:0,frame:0,colorBack:"#f2f1e8",colorFront:"#2b2b2b",size:.5,radius:1.25,contrast:.4,originalColors:!1,inverted:!1,grainMixer:.2,grainOverlay:.2,grainSize:.5,grid:"hex",type:"gooey"}},G0={name:"LED screen",params:{...N,fit:"cover",speed:0,frame:0,colorBack:"#000000",colorFront:"#29ff7b",size:.5,radius:1.5,contrast:.3,originalColors:!1,inverted:!1,grainMixer:0,grainOverlay:0,grainSize:.5,grid:"square",type:"soft"}},Q0={name:"Mosaic",params:{...N,fit:"cover",speed:0,frame:0,colorBack:"#000000",colorFront:"#b2aeae",size:.6,radius:2,contrast:.01,originalColors:!0,inverted:!1,grainMixer:0,grainOverlay:0,grainSize:.5,grid:"hex",type:"classic"}},W0={name:"Round and square",params:{...N,fit:"cover",speed:0,frame:0,colorBack:"#141414",colorFront:"#ff8000",size:.8,radius:1,contrast:1,originalColors:!1,inverted:!0,grainMixer:.05,grainOverlay:.3,grainSize:.5,grid:"square",type:"holes"}},Ei=Be(Ee(function({speed:t=H.params.speed,frame:r=H.params.frame,colorFront:o=H.params.colorFront,colorBack:a=H.params.colorBack,image:n="",size:i=H.params.size,radius:s=H.params.radius,contrast:c=H.params.contrast,originalColors:l=H.params.originalColors,inverted:u=H.params.inverted,grainMixer:f=H.params.grainMixer,grainOverlay:m=H.params.grainOverlay,grainSize:d=H.params.grainSize,grid:v=H.params.grid,type:g=H.params.type,fit:h=H.params.fit,scale:y=H.params.scale,rotation:b=H.params.rotation,originX:x=H.params.originX,originY:S=H.params.originY,offsetX:A=H.params.offsetX,offsetY:w=H.params.offsetY,worldWidth:I=H.params.worldWidth,worldHeight:E=H.params.worldHeight,...B},_){const C={u_image:n,u_colorFront:fe(o),u_colorBack:fe(a),u_size:i,u_radius:s,u_contrast:c,u_originalColors:l,u_inverted:u,u_grainMixer:f,u_grainOverlay:m,u_grainSize:d,u_grid:fi[v],u_type:ui[g],u_fit:De[h],u_rotation:b,u_scale:y,u_offsetX:A,u_offsetY:w,u_originX:x,u_originY:S,u_worldWidth:I,u_worldHeight:E};return p(Me,{...B,ref:_,speed:t,frame:r,fragmentShader:ci,uniforms:C})}),nt),Xt=4,Bi=128,Ke=(e,t)=>{let r=255,o=0;for(const a of e)r=Math.min(r,a[t]),o=Math.max(o,a[t]);return o-r},Ri=e=>{if(e.colors.length<2)return null;const t={r:Ke(e.colors,"r"),g:Ke(e.colors,"g"),b:Ke(e.colors,"b")},r=Object.keys(t).reduce((l,u)=>t[u]>t[l]?u:l,"r"),o=[...e.colors].sort((l,u)=>l[r]-u[r]),a=e.weight/2;let n=0,i=1;for(let l=0;l<o.length-1&&(n+=o[l].weight,i=l+1,!(n>=a));l+=1);const s=o.slice(0,i),c=o.slice(i);return[{colors:s,weight:s.reduce((l,u)=>l+u.weight,0)},{colors:c,weight:c.reduce((l,u)=>l+u.weight,0)}]},Mi=e=>{const t=e.colors.reduce((r,o)=>({r:r.r+o.r*o.weight,g:r.g+o.g*o.weight,b:r.b+o.b*o.weight}),{r:0,g:0,b:0});return{r:Math.round(t.r/e.weight),g:Math.round(t.g/e.weight),b:Math.round(t.b/e.weight),weight:e.weight}},ki=({r:e,g:t,b:r})=>`#${e.toString(16).padStart(2,"0")}${t.toString(16).padStart(2,"0")}${r.toString(16).padStart(2,"0")}`,Ii=(e,t=5)=>{if(t<=0)return[];const r=new Map;for(let n=0;n<e.length;n+=4){if(e[n+3]<Bi)continue;const i=e[n],s=e[n+1],c=e[n+2],l=i>>Xt<<8|s>>Xt<<4|c>>Xt,u=r.get(l);u?(u.r+=i,u.g+=s,u.b+=c,u.weight+=1):r.set(l,{r:i,g:s,b:c,weight:1})}const o=[...r.values()].map(n=>({r:Math.round(n.r/n.weight),g:Math.round(n.g/n.weight),b:Math.round(n.b/n.weight),weight:n.weight}));if(o.length===0)return[];const a=[{colors:o,weight:o.reduce((n,i)=>n+i.weight,0)}];for(;a.length<Math.min(t,o.length);){let n=-1,i=-1;for(let c=0;c<a.length;c+=1){const l=a[c];if(l.colors.length<2)continue;const f=Math.max(Ke(l.colors,"r"),Ke(l.colors,"g"),Ke(l.colors,"b"))*Math.sqrt(l.weight);f>i&&(i=f,n=c)}if(n<0)break;const s=Ri(a[n]);if(!s)break;a.splice(n,1,...s)}return a.map(Mi).sort((n,i)=>i.weight-n.weight).map(ki)},Ui=(e,{silent:t=!1}={})=>new Promise(r=>{const o=new Image;o.crossOrigin="Anonymous",o.onload=()=>{const a=document.createElement("canvas"),n=a.getContext("2d");if(!n){r(null);return}const i=50,s=50;a.width=i,a.height=s;try{n.drawImage(o,0,0,i,s),r(n.getImageData(0,0,i,s).data)}catch(c){t||console.warn("Failed to read image pixels for color extraction",c),r(null)}},o.onerror=a=>{t||console.warn("Failed to load image for color extraction",a),r(null)},o.src=e}),Ti=async(e,t=5)=>{const r=await Ui(e);return r?Ii(r,t):[]},Wr=(e,t,r)=>{const o=e.setUniformValues;if(r&&typeof o=="function"){o(t);return}e.setUniforms(t)},Kt=Object.freeze({antialias:!1,depth:!1}),Hr=e=>(t=>{if(e.current=t,!!t)return()=>{e.current=null;const r=t.paperShaderMount?.canvasElement;if(!r)return;const o=r.getContext("webgl2");queueMicrotask(()=>{!o||r.isConnected||o.isContextLost()||o.getExtension("WEBGL_lose_context")?.loseContext()})}}),Fi=Tr(0),Oi=Tr(0),Di=()=>!1,Vi=e=>0,Yr={sonnetLensTear:"sonnet.lensTear",dioramaRipple:"diorama.ripple",pendoloDrumhead:"pendolo.drumhead",pendoloGearBeats:"pendolo.gearBeats",latentPulse:"latent.pulse",hanabiBeatBursts:"hanabi.beatBursts",hanabiBeatPulse:"hanabi.beatPulse",temperaInkFlash:"tempera.inkFlash",machiNeonPulse:"machi.neonPulse",machiDrumRipple:"machi.drumRipple",machiScreenFlash:"machi.screenFlash",nebbiaDrizzleRide:"nebbia.drizzleRide",nebbiaAquaBeat:"nebbia.aquaBeat",metaphorAnnihilation:"metaphor.annihilation",tuneActorBeat:"tune.actorBeat"},Xr=1280*720,zi=.12,Pi=300,ke=e=>Math.min(1,Math.max(0,e/255)),Ni=e=>Math.min(2,Math.max(0,e)),jt=e=>Math.min(1,Math.max(0,e)),ze=(e,t,r)=>e+(t-e)*r,Li=(e,t,r,o,a)=>{const n=ke(e)*.22+ke(t)*.18+ke(r)*.22+ke(o)*.28+ke(a)*.1;return Math.pow(n,.55)},Gi=(e,t,r)=>Math.max(r*.84,jt((e-t)*7)),Kr=(e,t)=>jt(e*.42+t*.85),Qi=(e,t)=>Math.max(e,t),Wi=(e,t,r)=>r?Kr(e,t):jt(e),jr=(e,t,r,o)=>Ni(o?e*zi:ze(e,t,r)),Hi=(e,t,r)=>{const o=e[0]??t.secondaryColor;if(r==="cover-only"){const s=e[1]??o,c=e[2]??s,l=e[3]??o,u=e[4]??s,f=e[5]??c;return{ditheringBack:c,ditheringFront:o,mesh:[o,s,c,l,u,f]}}const a=e[1]??t.primaryColor,n=e[2]??o,i=e[3]??a;return{ditheringBack:t.backgroundColor,ditheringFront:o,mesh:[o,a,n,i,t.backgroundColor,t.accentColor]}},Yi=({theme:e,coverUrl:t,audioPower:r,audioBands:o,staticMode:a,paused:n,tuning:i,blendMs:s=0,blendProgress:c})=>{const l=z(null),u=z(null),f=ee(()=>Hr(l),[]),m=ee(()=>Hr(u),[]),d=z(null),v=z(null),g=z(n),h=z(n?0:1),[y,b]=ue([]),x=i??gt,S=x.displayMode!=="mesh",A=x.displayMode!=="dithering";g.current=n;const w=dt();K(()=>{let F=!0;return t?(Ti(t,6).then(M=>{F&&(b(M),w())}),()=>{F=!1}):(b([]),w(),()=>{F=!1})},[t,w]);const I=ee(()=>Hi(y,e,x.colorSource),[y,e,x.colorSource]),E=Gt([e.backgroundColor,I.ditheringBack,I.ditheringFront,...I.mesh],s,c),[B,_,C]=E,T=ee(()=>({ditheringBack:_,ditheringFront:C,mesh:E.slice(3)}),[E,_,C]);return K(()=>{const F=l.current?.paperShaderMount,M=u.current?.paperShaderMount;if(a){F?.setSpeed(0),M?.setSpeed(0);return}let Y=0;const $=new WeakMap,X=(ve,oe,Te)=>{let G=$.get(ve);G||(G={},$.set(ve,G)),G[oe]!==Te&&(G[oe]=Te,ve.style[oe]=Te)};let J=0,q=0,le=0,ce=0,ye=0,de=0,me=null;const Ne=(ve,oe)=>ze(jr(ve,oe,ce,!0),jr(ve,oe,ce,!1),h.current),lt=ve=>{Y=Se(lt);const oe=g.current,Te=me===null?0:1-Math.exp((me-ve)/Pi);me=ve,h.current=ze(h.current,oe?0:1,Te);const G=oe?0:ke(r.get()),nf=oe?0:ke(o.bass.get()),Tt=oe?0:Li(o.bass.get(),o.lowMid.get(),o.mid.get(),o.vocal.get(),o.treble.get()),sf=oe?0:ke(Math.max(o.mid.get(),o.vocal.get()));J=ze(J,G,.12),q=ze(q,nf,.16),le=ze(le,sf,.13),de=x.enhancedBeatResponse?Gi(Tt,ye,de):0,ye=Tt;const Va=!oe&&Di()&&Vi(Yr.latentPulse)>0?Kr(Tt,Qi(Fi.get(),Oi.get())):Wi(Tt,de,x.enhancedBeatResponse);ce=ze(ce,Va,Va>ce?.42:.14);const Er=l.current?.paperShaderMount,Br=u.current?.paperShaderMount;if(Er){const ct=Ne(x.ditheringSpeed,x.ditheringAudioSpeed);Er.setSpeed(ct),Wr(Er,{u_pxSize:Math.max(.5,x.ditheringSize-q*x.ditheringSize*.34)},ct!==0)}if(Br){const ct=Ne(x.meshSpeed,x.meshAudioSpeed);Br.setSpeed(ct),Wr(Br,{u_distortion:x.meshDistortion+J*.62,u_swirl:x.meshSwirl+le*.38},ct!==0)}d.current&&(X(d.current,"opacity",A?`${Math.min(1,x.ditheringOpacity+q*.25)}`:"1"),X(d.current,"transform",`scale(${1.015+q*.025})`)),v.current&&(X(v.current,"filter",`saturate(${1.04+le*.34}) brightness(${.94+J*.16})`),X(v.current,"transform",`scale(${1.025+J*.018})`))};return Y=Se(lt),()=>Ce(Y)},[o,r,A,a,x]),Q("div",{className:"absolute inset-0 z-0 overflow-hidden",style:{backgroundColor:B,pointerEvents:"none"},children:[A&&p("div",{ref:v,className:"absolute inset-0",style:{transform:"scale(1.025)",transformOrigin:"center"},children:p(xi,{ref:m,width:"100%",height:"100%",colors:T.mesh,distortion:x.meshDistortion,swirl:x.meshSwirl,grainMixer:0,grainOverlay:.01,speed:a?0:x.meshSpeed,minPixelRatio:1,maxPixelCount:Xr,webGlContextAttributes:Kt,style:{width:"100%",height:"100%"}})}),S&&p("div",{ref:d,className:"absolute inset-0",style:{mixBlendMode:A?"soft-light":"normal",opacity:A?x.ditheringOpacity:1,transform:"scale(1.015)",transformOrigin:"center"},children:p(bi,{ref:f,width:"100%",height:"100%",colorBack:T.ditheringBack,colorFront:T.ditheringFront,shape:"warp",type:"4x4",size:x.ditheringSize,speed:a?0:x.ditheringSpeed,minPixelRatio:1,maxPixelCount:Xr,webGlContextAttributes:Kt,style:{width:"100%",height:"100%"}})}),x.overlayEnabled&&x.overlayOpacity>0&&p("div",{className:"absolute inset-0",style:{backgroundColor:B,opacity:x.overlayOpacity}})]})},Xi=we.memo(Yi),Ki=["dithering","mesh","both"],ji={dithering:"options.latentDisplayDithering",mesh:"options.latentDisplayMesh",both:"options.latentDisplayBoth"},Ji=["cover-theme","cover-only"],qi={"cover-theme":"options.latentColorSourceCoverTheme","cover-only":"options.latentColorSourceCoverOnly"},Zi=Le({mode:"latent",order:35,labelKey:"options.visualizerBackgroundModeLatent",labelFallback:"Latent",glyph:Q(ne,{children:[p("path",{d:"M4.5 7.5h.01M9 7.5h.01M13.5 7.5h.01M18 7.5h.01",strokeWidth:"2.2",opacity:"0.55"}),p("path",{d:"M3 15c3-3.5 6-3.5 9 0s6 3.5 9 0"})]}),command:{title:"Background: Latent",description:"Switch background to cover-colored audio-reactive shaders",keywords:["latent","latent background","shader background","\u9690\u73B0","\u9690\u73B0\u80CC\u666F","\u97F3\u9891\u54CD\u5E94\u80CC\u666F"]},beatEffects:[{id:Yr.latentPulse,nameKey:"options.beatEffect_latentPulse",descKey:"options.beatEffect_latentPulseDesc",source:"beats",retired:!0}],render:({config:e,theme:t,coverUrl:r,audioPower:o,audioBands:a,staticMode:n,paused:i,blendMs:s,blendProgress:c})=>p(Xi,{theme:t,coverUrl:r,audioPower:o,audioBands:a,staticMode:n,paused:i,tuning:e?.latent?.tuning,blendMs:s,blendProgress:c}),renderSettingsPanel:({config:e,actions:t,...r})=>p(ft,{...r,tuning:e?.latent?.tuning??gt,onTuningChange:t?.latent?.onTuningChange}),renderQuickControls:({config:e,actions:t,t:r})=>{const o=e?.latent?.tuning??gt,a=r(ji[o.displayMode]),n=r(qi[o.colorSource]);return Q(ne,{children:[p(Ge,{label:a,title:`${r("options.latentDisplayMode")}: ${a}`,onClick:()=>t?.latent?.onTuningChange?.({displayMode:Dt(Ki,o.displayMode)})}),p(Ge,{label:n,title:`${r("options.latentColorSource")}: ${n}`,onClick:()=>t?.latent?.onTuningChange?.({colorSource:Dt(Ji,o.colorSource)})}),p(Fe,{active:o.overlayEnabled,label:r("options.nomandBackgroundOverlay"),onToggle:()=>t?.latent?.onTuningChange?.({overlayEnabled:!o.overlayEnabled}),children:p(Ir,{size:14})})]})},resetSettings:e=>e?.latent?.onResetTuning?.()}),Jr=1920,qr=1080,$i={r:10,g:10,b:12},es={r:245,g:245,b:245},Ae=(e,t,r)=>Math.min(r,Math.max(t,e)),he=(e,t,r)=>e+(t-e)*r,ht=(e,t,r)=>.2126*e+.7152*t+.0722*r,ts=(e,t)=>{const r=ht(e.r,e.g,e.b),o=ht(t.r,t.g,t.b);return r<=o?{shadow:e,highlight:t}:{shadow:t,highlight:e}},rs=(e,t,r,o)=>{const a=t.width,n=t.height;if(!a||!n)return;const i=Math.max(r/a,o/n),s=a*i,c=n*i,l=(r-s)/2,u=(o-c)/2;e.drawImage(t,l,u,s,c)},vt=(e,t)=>{const r=Lt(e);return r?{r:Ae(r.r,0,255),g:Ae(r.g,0,255),b:Ae(r.b,0,255)}:t},os=(e,t,r,o)=>{const{shadow:a,highlight:n}=ts(t,o);if(e<=.55){const s=e/.55;return{r:he(a.r,r.r,s),g:he(a.g,r.g,s),b:he(a.b,r.b,s)}}const i=(e-.55)/.45;return{r:he(r.r,n.r,i),g:he(r.g,n.g,i),b:he(r.b,n.b,i)}},as=(e,t,r,o,a)=>{const n=Ae(a.backgroundGrayscale,0,1),i=Ae(a.backgroundSaturation,0,2),s=Ae(a.backgroundWash,0,1);if(n<=0&&Math.abs(i-1)<.001&&s<=0)return;const c=e.getImageData(0,0,t,r),l=c.data,u=vt(o.backgroundColor,$i),f=vt(o.accentColor,u),m=vt(o.primaryColor,es),d=vt(a.backgroundWashCustomColor,f),v=a.backgroundWashColorMode==="custom"?d:f;for(let g=0;g<l.length;g+=4){let h=l[g],y=l[g+1],b=l[g+2];if(l[g+3]===0)continue;const S=ht(h,y,b);if(n>0&&(h=he(h,S,n),y=he(y,S,n),b=he(b,S,n)),Math.abs(i-1)>=.001){const A=ht(h,y,b);h=A+(h-A)*i,y=A+(y-A)*i,b=A+(b-A)*i}if(s>0){const A=os(Ae(S/255,0,1),u,v,m);h=he(h,A.r,s),y=he(y,A.g,s),b=he(b,A.b,s)}l[g]=Math.round(Ae(h,0,255)),l[g+1]=Math.round(Ae(y,0,255)),l[g+2]=Math.round(Ae(b,0,255))}e.putImageData(c,0,0)},ns=(e,t,r,o,a)=>{const n=Ae(a.backgroundOverlayOpacity,0,1),i=e.createLinearGradient(0,0,t,r);i.addColorStop(0,W(o.accentColor,.08+n*.62)),i.addColorStop(.44,W(o.backgroundColor,.16+n*.58)),i.addColorStop(1,W(o.primaryColor,.06+n*.36)),e.fillStyle=i,e.fillRect(0,0,t,r);const s=e.createRadialGradient(t*.18,r*.34,0,t*.18,r*.34,t*.55);s.addColorStop(0,W(o.accentColor,n*.42)),s.addColorStop(1,W(o.backgroundColor,0)),e.fillStyle=s,e.fillRect(0,0,t,r);const c=e.createLinearGradient(t*.45,0,t,0);if(c.addColorStop(0,W(o.backgroundColor,0)),c.addColorStop(1,W(o.backgroundColor,.18+n*.38)),e.fillStyle=c,e.fillRect(0,0,t,r),a.backgroundStreaksEnabled!==!1){e.fillStyle=W(o.backgroundColor,.1+n*.08);for(let l=0;l<18;l+=1){const u=l*127%t,f=l*211%r-40;e.fillRect(u,f,1,r*.28)}}},is=(e,t,r,o,a)=>{const{width:n,height:i}=e.canvas;e.fillStyle=r.backgroundColor,e.fillRect(0,0,n,i),e.save(),a!==null&&(e.filter=`blur(${a}px)`),rs(e,t,n,i),e.restore(),as(e,n,i,r,o),ns(e,n,i,r,o)},je=new Map,ss=(e,t,r)=>Math.min(r,Math.max(t,e)),Zr=({coverUrl:e,monetBackgroundImage:t,tuning:r})=>r.backgroundSource==="uploaded-global"?t?.url??e??null:e??t?.url??null,ls=async e=>{const t=new Image;!e.startsWith("blob:")&&!e.startsWith("data:")&&(t.crossOrigin="anonymous"),t.decoding="async";const r=new Promise((o,a)=>{t.onload=()=>o(),t.onerror=()=>a(new Error(`Failed to load image: ${e}`))});t.src=e;try{await t.decode()}catch{await r}return t},$r=({coverUrl:e,monetBackgroundImage:t,theme:r,tuning:o})=>JSON.stringify({sourceUrl:Zr({coverUrl:e,monetBackgroundImage:t,tuning:o}),uploadedId:o.backgroundSource==="uploaded-global"?t?.id??null:null,theme:{backgroundColor:r.backgroundColor,primaryColor:r.primaryColor,accentColor:r.accentColor},tuning:{backgroundSource:o.backgroundSource,backgroundBlurPx:o.backgroundBlurPx,backgroundOverlayOpacity:o.backgroundOverlayOpacity,backgroundGrayscale:o.backgroundGrayscale,backgroundSaturation:o.backgroundSaturation,backgroundWash:o.backgroundWash,backgroundWashColorMode:o.backgroundWashColorMode,backgroundWashCustomColor:o.backgroundWashCustomColor,backgroundStreaksEnabled:o.backgroundStreaksEnabled}}),Je=null,eo=()=>{if(Je!==null)return Je;if(typeof document>"u")return!1;try{const e=document.createElement("canvas");e.width=2,e.height=2;const t=e.getContext("2d");return!t||typeof t.filter!="string"?(Je=!1,!1):(t.fillStyle="#000000",t.fillRect(0,0,2,2),t.filter="blur(1px)",t.fillStyle="#ffffff",t.fillRect(0,0,1,1),Je=t.getImageData(1,1,1,1).data[0]>0,Je)}catch{return Je=!1,!1}},cs=async e=>{try{const t=typeof OffscreenCanvas<"u"?new OffscreenCanvas(Jr,qr):Object.assign(document.createElement("canvas"),{width:Jr,height:qr}),r=t.getContext("2d");if(!r)throw new Error("no 2D context");return is(r,e.image,e.colors,e.tuning,e.blurPx),"convertToBlob"in t?await t.convertToBlob({type:"image/jpeg",quality:.92}):await new Promise(a=>{t.toBlob(n=>a(n),"image/jpeg",.92)})}catch(t){return console.warn("[MonetBackground] The picture could not be painted:",t),null}finally{e.image.close()}},to=[],Jt=!1,qt=()=>{if(Jt)return;const e=to.shift();if(e){if(!e.wanted()){e.request.image.close(),e.settle(void 0),qt();return}Jt=!0,cs(e.request).then(t=>{Jt=!1,e.settle(t),qt()})}},us=(e,t)=>new Promise(r=>{to.push({request:e,wanted:t,settle:r}),qt()}),fs=async(e,t)=>{const r=Zr(e);if(!r)return null;const o=await createImageBitmap(await ls(r)),a=await us({image:o,colors:{backgroundColor:e.theme.backgroundColor,primaryColor:e.theme.primaryColor,accentColor:e.theme.accentColor},tuning:e.tuning,blurPx:eo()?ss(e.tuning.backgroundBlurPx,0,60):null},t);if(!a)return a;const n=URL.createObjectURL(a),i=new Image;i.src=n;try{await i.decode()}catch(s){throw URL.revokeObjectURL(n),s}return n},ro=e=>{const t=$r(e);let r=je.get(t);if(!r){const n={url:Promise.resolve(null),holders:0},i=()=>n.holders>0?!0:(je.get(t)===n&&je.delete(t),!1),s=()=>{je.get(t)===n&&je.delete(t)};n.url=fs(e,i).then(c=>(c===null&&s(),c??null),c=>(console.warn("[MonetBackground] The picture could not be made:",c),s(),null)),je.set(t,n),r=n}const o=r;o.holders+=1;let a=!1;return{url:o.url,release:()=>{a||(a=!0,o.holders-=1)}}},ds=240,Zt=76,oo=156,ms=3.4,gs=.035,ps=.01,hs=12.9898,vs=78.233,As=39.425,ao=(e,t)=>(e%t+t)%t,no=(e,t)=>{const r=Math.sin(e*127.1+t*311.7)*43758.5453;return r-Math.floor(r)},ys=e=>e*e*(3-2*e),io=(e,t,r)=>{const o=Math.floor(e),a=no(ao(o,t),r),n=no(ao(o+1,t),r);return a+(n-a)*ys(e-o)},$t=(e,t)=>{const r=io(e,Zt,t),o=io(e*2,Zt*2,t+17.31);return(r*.68+o*.32)*2-1},er=e=>{const t=e.reduce((r,o)=>Math.max(r,Math.abs(o)),0);return t>0?e.map(r=>r/t):e},xs=e=>{const t=Math.min(1,Math.max(0,e)),r=ms*t,o=1+r/100*2+ps,a=gs*t,n=[],i=[],s=[];for(let m=0;m<=oo;m+=1){const d=Zt*m/oo;n.push($t(d,hs)),i.push($t(d,vs)),s.push($t(d,As))}const c=er(n),l=er(i),u=er(s);return{keyframes:c.map((m,d)=>({transform:`translate3d(${(m*r).toFixed(4)}%, ${(l[d]*r).toFixed(4)}%, 0) scale(${(o+a*((u[d]+1)/2)).toFixed(5)})`})),durationMs:ds*1e3,maxTravelPercent:r,minScale:o}},bs=e=>{if(typeof window>"u"||typeof window.matchMedia!="function")return!1;try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}},Ss=180,tr=(e,t,r)=>Math.min(r,Math.max(t,e)),_s=(e,t,r,o)=>{K(()=>{const a=e.current;if(!a||!t||r<=0||typeof a.animate!="function"||o)return;const n=xs(r),i=a.animate(n.keyframes,{duration:n.durationMs,iterations:1/0,easing:"linear"});return()=>i.cancel()},[t,e,r,o])},so=(e,t,r)=>r.backgroundSource==="uploaded-global"?t?.url??e??null:e??t?.url??null,Cs=({coverUrl:e,monetBackgroundImage:t,theme:r,isDaylight:o=!1,tuning:a=rt,transparentBackground:n=!1,staticMode:i=!1})=>{const[s,c]=ue(null),[l,u]=ue(!1),f=so(e,t,a),m=dt(),[d,v]=ue(null),g=z(null),h=ee(()=>`linear-gradient(135deg, ${W(r.accentColor,.22)}, ${W(r.backgroundColor,.96)} 50%, ${W(r.primaryColor,.18)})`,[r]),y=ee(()=>`linear-gradient(90deg, ${W(r.backgroundColor,.18)} 0%, ${W(r.backgroundColor,.32)} 34%, ${W(r.backgroundColor,.66)} 70%, ${W(r.backgroundColor,.82)} 100%)`,[r]),b=ee(()=>$r({coverUrl:e,monetBackgroundImage:t,theme:r,tuning:a}),[e,t,r,a]);K(()=>{let J=!1,q;if(!f||n)return c(null),u(!1),m(),()=>{J=!0};u(!0);const le={coverUrl:e,monetBackgroundImage:t,theme:r,tuning:a},ce=f!==g.current?ro(le):null;let ye=null;return q=window.setTimeout(()=>{ye=ro(le),ye.url.then(de=>{J||(c(me=>me===de?me:de),u(!1),g.current=f,de&&v(me=>me??de),m())})},Ss),()=>{J=!0,q!==void 0&&window.clearTimeout(q),ce?.release(),ye?.release()}},[b,f,n,m]);const x=z(null),S=tr(a.backgroundDriftStrength??0,0,1),A=!!a.backgroundDriftEnabled&&!i&&S>0,w=bs("monetBackground");_s(x,A,S,w);const I=ee(()=>A?{willChange:"transform"}:void 0,[A]),B=ee(()=>eo(),[])?0:a.backgroundBlurPx,_=ee(()=>B<=0?{}:{filter:`blur(${B}px)`,WebkitFilter:`blur(${B}px)`,transform:"scale(1.1) translateZ(0)"},[B]);if(n)return null;const C=s?`url(${s})`:f?`linear-gradient(135deg, ${W(r.accentColor,.2)}, ${W(r.backgroundColor,.78)}), url(${f})`:h,T=l?{[Fr]:""}:{},F=s||f||"fallback",M=F===d?!1:{opacity:0};if(a.backgroundLayout==="full-overlay")return Q("div",{className:"absolute inset-0 z-0 overflow-hidden",...T,children:[p("div",{ref:x,className:"absolute inset-0",style:I,children:p(Pt,{initial:!1,children:p(Qe.div,{initial:M,animate:{opacity:1},exit:{opacity:0},transition:{duration:.8,ease:"easeInOut"},className:"absolute inset-0",style:{backgroundColor:r.backgroundColor,backgroundImage:C,backgroundSize:"cover",backgroundPosition:"center",..._}},F)})}),p("div",{className:"absolute inset-0",style:{background:y}})]});const $=(o?.7:.3)+tr(a.backgroundOverlayOpacity,0,1)*.16,X=tr(50+a.backgroundHalfPaneOffsetX,10,90);return Q("div",{className:"absolute inset-0 z-0 overflow-hidden",...T,children:[p("div",{className:"absolute inset-0",style:{backgroundColor:r.backgroundColor,backgroundImage:h}}),p(Pt,{initial:!1,children:s||f?p("div",{className:"absolute inset-y-0 left-0 w-[72%] sm:w-[68%] lg:w-[60%] overflow-hidden",style:{WebkitMaskImage:"linear-gradient(90deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.94) 48%, rgba(0,0,0,0.46) 74%, rgba(0,0,0,0) 100%)",maskImage:"linear-gradient(90deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.94) 48%, rgba(0,0,0,0.46) 74%, rgba(0,0,0,0) 100%)"},children:p("div",{ref:x,className:"absolute inset-0",style:I,children:p(Qe.div,{initial:M,animate:{opacity:$},exit:{opacity:0},transition:{duration:.8,ease:"easeInOut"},className:"absolute inset-0",style:{backgroundImage:C,backgroundRepeat:"no-repeat",backgroundSize:"cover",backgroundPosition:`${X}% center`,..._}},F)})}):null}),p("div",{className:"absolute inset-0",style:{background:`linear-gradient(90deg, ${W(r.backgroundColor,.14)} 0%, ${W(r.backgroundColor,.28)} 28%, ${W(r.backgroundColor,.62)} 64%, ${W(r.backgroundColor,.86)} 100%)`}}),p("div",{className:"absolute inset-0",style:{backgroundImage:`radial-gradient(circle at 18% 34%, ${W(r.accentColor,.18)}, transparent 36%)`,backgroundSize:"cover",backgroundPosition:"center"}}),p("div",{className:"absolute inset-0",style:{background:y}})]})},ws=Cs,Es=/^img\d*(?:\.(?:sycdn|kwcdn))?\.kuwo\.cn$/i,rr=/^(\/star\/(?:albumcover|starheads)\/)(\d+)(\/)/,Bs=new Set(["y.gtimg.cn","y.qq.com"]),lo=/(T00[12])(?:R(\d+)x\d+)?(M000)/,Rs=/(?:^|\.)mzstatic\.com$/i,co=/\/(\d+)x(\d+)([a-z]{2})?\.(jpe?g|png|webp)$/i,Ms=5e3,ks=/\.(?:googleusercontent|ggpht)\.com$/i,uo=/=w(\d+)-h(\d+)((?:-[^=/]*)?)$/,Is=e=>Es.test(e.hostname)&&rr.test(e.pathname),Us=(e,t)=>(e.pathname=e.pathname.replace(rr,`$1${t}$3`),e.toString()),Ts=e=>Bs.has(e.hostname)&&lo.test(e.pathname),fo=e=>e&&e[1]===e[2]?Number(e[1]):null,Fs=e=>Rs.test(e.hostname)&&fo(co.exec(e.pathname))!==null,Os=(e,t)=>(e.pathname=e.pathname.replace(co,(r,o,a,n="",i)=>`/${t}x${t}${n}.${i}`),e.toString()),Ds=e=>ks.test(e.hostname)&&fo(uo.exec(e.pathname))!==null,Vs=(e,t)=>(e.pathname=e.pathname.replace(lo,t?`$1R${t}x${t}$3`:"$1$3"),e.toString()),mo=e=>{const t=e?.trim()??"";if(!t)return"";try{const r=new URL(t);if(r.hostname.includes("126.net")&&r.searchParams.has("param"))return r.searchParams.delete("param"),r.toString();if(Is(r)){const o=Number(rr.exec(r.pathname)?.[2]);return Us(r,Math.max(zs,o))}return Fs(r)?Os(r,Ms):Ds(r)?(r.pathname=r.pathname.replace(uo,"=s0"),r.toString()):Ts(r)?Vs(r,null):t}catch{return t}},zs=1200,Ps={"cover-derived":"options.monetBackgroundSourceCover","uploaded-global":"options.monetBackgroundSourceUploaded"},go=e=>e&&mo(e),Ns=Le({mode:"monet",order:20,labelKey:"options.visualizerBackgroundModeMonet",labelFallback:"Monet",glyph:Q(ne,{children:[p("rect",{x:"3.5",y:"4.5",width:"17",height:"15",rx:"2"}),p("path",{d:"M20.5 8.5L8 19.5",opacity:"0.55"})]}),song:({config:e,coverUrl:t})=>[so(go(t),e?.customImage,e?.monet?.tuning??rt)],render:({config:e,coverUrl:t,theme:r,isDaylight:o,staticMode:a})=>p(ws,{coverUrl:go(t),monetBackgroundImage:e?.customImage,theme:r,isDaylight:o,tuning:e?.monet?.tuning,transparentBackground:e?.transparent,staticMode:a}),renderSettingsPanel:({config:e,actions:t,t:r,onSliderPointerDown:o,onSliderCommit:a})=>p($a,{t:r,tuning:e?.monet?.tuning??rt,onTuningChange:t?.monet?.onTuningChange,monetBackgroundImage:e?.customImage,onUploadMonetBackgroundImage:t?.customImage?.onUpload,onClearMonetBackgroundImage:t?.customImage?.onClear,isLoadingMonetBackgroundImage:t?.customImage?.isLoading,onSliderPointerDown:o,onSliderCommit:a}),renderQuickControls:({config:e,actions:t,t:r})=>{const o=e?.monet?.tuning??rt,a=o.backgroundLayout==="full-overlay",n=r(a?"options.monetLayoutFullOverlay":"options.monetLayoutHalfPane"),i=u=>t?.monet?.onTuningChange?.(u),s=o.backgroundSource,c=r(Ps[s]),l=!!e?.customImage;return Q(ne,{children:[p(Ge,{label:n,title:`${r("options.monetBackgroundLayout")}: ${n}`,onClick:()=>i({backgroundLayout:a?"half-pane-gradient":"full-overlay"})}),p(Ge,{label:c,title:`${r("options.monetBackgroundSource")}: ${c}`,disabled:!l&&s==="cover-derived",onClick:()=>i({backgroundSource:l&&s==="cover-derived"?"uploaded-global":"cover-derived"})}),p(Fe,{active:o.backgroundStreaksEnabled,label:r("options.monetBackgroundStreaksEnabled"),onToggle:()=>i({backgroundStreaksEnabled:!o.backgroundStreaksEnabled}),children:p(ja,{size:14})}),p(Fe,{active:o.backgroundDriftEnabled,label:r("options.monetBackgroundDriftEnabled"),onToggle:()=>i({backgroundDriftEnabled:!o.backgroundDriftEnabled}),children:p(Ja,{size:14})})]})},resetSettings:e=>e?.monet?.onResetTuning?.()}),qe=1.8,Ls=.01,Gs=16/9,po={fiberSize:.2,crumples:.35,crumpleSize:.35,folds:.65,foldCount:5,drops:.2,seed:5.8},ho={perspective:.4,count:20,focusCenter:.55,focusEdges:.8,swirl:.08,lensCircle:.1},or=e=>Math.min(1,Math.max(0,e)),Qs=e=>Math.min(qe,Math.max(1,e)),At=e=>e<=1?1:Qs(e+Ls),Ws=e=>At(1/(1-2*Math.min(Math.max(e,0),.45))),vo=(e,t,r)=>r&&!t?!e:e,Hs=(e,t,r)=>vo(!e,t,r),Ys=(e,t)=>{const{folds:r,crumples:o,drops:a}=po,n=2*r+1.5*o+.2*a+.75*or(e)+.1*or(t);return Ws(.02*n)},Xs=(e,t)=>{const r=.5*Math.hypot(Gs,1),o=or(t),n=.7*Math.pow(o,1.3+2.7*o)*(1-ho.focusEdges),i=Math.max(.35,1-n/r);if(e<=0)return At(1/i);const s=Math.min(e,1)*1.4,c=f=>{const m=2*r/f;return Math.tan(m*s)/Math.tan(s)/m};let l=Math.max(1,2*r*s/1.45);if(l>=qe||c(qe)>qe*i)return qe;if(l===1&&c(1)<=i)return At(1/i);let u=qe;for(let f=0;f<32;f+=1){const m=(l+u)/2;c(m)>m*i?l=m:u=m}return At(u)},Ks=(e,t)=>{const r=dt();K(()=>{if(t===null){r();return}let o=0;const a=()=>{o=Se(e.current?.paperShaderMount?r:a)};return a(),()=>Ce(o)},[e,t,r])},Ao=(e,t,r)=>r.imageSource==="uploaded-global"?t?.url??e:e??t?.url,js=({coverUrl:e,monetBackgroundImage:t,tuning:r,theme:o,isDaylight:a})=>{const n={...ot,...r},i=Ao(e,t,n),s=z(null);if(Ks(s,i?`${i}:${n.effect}`:null),!i)return p("div",{className:"absolute inset-0 z-0",style:{backgroundColor:o.backgroundColor}});const c=()=>{const l={width:"100%",height:"100%",ref:s,image:i,fit:"cover",minPixelRatio:1,maxPixelCount:2073600,webGlContextAttributes:Kt,style:{width:"100%",height:"100%"}};switch(n.effect){case"fluted-glass":return p(_i,{...l,colorBack:o.backgroundColor,colorShadow:o.secondaryColor,colorHighlight:o.primaryColor,shadows:.25,size:n.flutedGlassSize,distortion:n.flutedGlassDistortion,blur:n.flutedGlassBlur,shape:"lines",distortionShape:"prism",highlights:.1,edges:.25},`${i}:fluted-glass`);case"paper-texture":return p(Si,{...l,...po,colorFront:o.accentColor,colorBack:o.backgroundColor,contrast:n.paperTextureContrast,roughness:n.paperTextureRoughness,fiber:n.paperTextureFiber,scale:Ys(n.paperTextureRoughness,n.paperTextureFiber)},`${i}:paper-texture`);case"halftone-dots":return p(Ei,{...l,colorBack:o.backgroundColor,colorFront:o.accentColor,size:n.halftoneDotsSize,radius:n.halftoneDotsRadius,contrast:n.halftoneDotsContrast,originalColors:n.halftoneDotsOriginalColors,inverted:Hs(n.halftoneDotsInverted,n.halftoneDotsOriginalColors,a),grid:"hex",type:"gooey",grainMixer:.12,grainOverlay:.06,grainSize:.5},`${i}:halftone-dots`);case"lens-distortion":return p(wi,{...l,...ho,spread:n.lensDistortionSpread,dispersion:n.lensDistortionDispersion,lensBulge:n.lensDistortionBulge,scale:Xs(n.lensDistortionBulge,n.lensDistortionSpread)},`${i}:lens-distortion`);default:return p(Ci,{...l,colorBack:o.backgroundColor,colorFront:o.accentColor,colorHighlight:o.primaryColor,originalColors:n.originalColors,inverted:vo(n.inverted,n.originalColors,a),type:n.ditheringType,size:n.size,colorSteps:n.colorSteps},`${i}:dithering`)}};return Q("div",{className:"absolute inset-0 z-0 overflow-hidden",style:{backgroundColor:o.backgroundColor,pointerEvents:"none"},children:[c(),n.overlayEnabled&&n.overlayOpacity>0&&p("div",{className:"absolute inset-0",style:{backgroundColor:o.backgroundColor,opacity:n.overlayOpacity}})]})},Js=we.memo(js),qs=["dithering","fluted-glass","paper-texture","halftone-dots","lens-distortion"],Zs={dithering:"options.nomandBackgroundEffectDithering","fluted-glass":"options.nomandBackgroundEffectFlutedGlass","paper-texture":"options.nomandBackgroundEffectPaperTexture","halftone-dots":"options.nomandBackgroundEffectHalftoneDots","lens-distortion":"options.nomandBackgroundEffectLensDistortion"},$s={"cover-derived":"options.monetBackgroundSourceCover","uploaded-global":"options.monetBackgroundSourceUploaded"},yo=e=>e&&mo(e),el=Le({mode:"nomand",order:30,labelKey:"options.visualizerBackgroundModeNomand",labelFallback:"Nomand",glyph:Q(ne,{children:[p("rect",{x:"4",y:"4",width:"6.5",height:"6.5",rx:"0.8"}),p("rect",{x:"13.5",y:"4",width:"6.5",height:"6.5",rx:"0.8",opacity:"0.45"}),p("rect",{x:"4",y:"13.5",width:"6.5",height:"6.5",rx:"0.8",opacity:"0.45"}),p("rect",{x:"13.5",y:"13.5",width:"6.5",height:"6.5",rx:"0.8"})]}),command:{title:"Background: Nomand",description:"Switch background to theme-colored image dithering",keywords:["nomand","dithering","dither","shader background","\u6F2B\u6E38","\u50CF\u7D20\u753B","\u50CF\u7D20\u753B\u80CC\u666F","\u6296\u52A8\u80CC\u666F","\u7F51\u70B9\u80CC\u666F","\u4E3B\u9898\u8272\u80CC\u666F"]},song:({config:e,coverUrl:t})=>[Ao(yo(t),e?.customImage,{...ot,...e?.nomand?.tuning})??null],render:({config:e,coverUrl:t,theme:r,isDaylight:o})=>p(Js,{coverUrl:yo(t),monetBackgroundImage:e?.customImage,tuning:e?.nomand?.tuning,theme:r,isDaylight:o}),renderSettingsPanel:({config:e,actions:t,...r})=>p(ft,{...r,tuning:e?.nomand?.tuning??ot,onTuningChange:t?.nomand?.onTuningChange,monetBackgroundImage:e?.customImage,onUploadMonetBackgroundImage:t?.customImage?.onUpload,onClearMonetBackgroundImage:t?.customImage?.onClear,isLoadingMonetBackgroundImage:t?.customImage?.isLoading}),renderQuickControls:({config:e,actions:t,t:r})=>{const o=e?.nomand?.tuning??ot,a=l=>t?.nomand?.onTuningChange?.(l),n=o.imageSource,i=r($s[n]),s=!!e?.customImage,c=r(Zs[o.effect]);return Q(ne,{children:[p(Ge,{label:i,title:`${r("options.nomandBackgroundSource")}: ${i}`,disabled:!s&&n==="cover-derived",onClick:()=>a({imageSource:s&&n==="cover-derived"?"uploaded-global":"cover-derived"})}),p(Ge,{label:c,title:`${r("options.nomandBackgroundEffect")}: ${c}`,onClick:()=>a({effect:Dt(qs,o.effect)})}),p(Fe,{active:o.overlayEnabled,label:r("options.nomandBackgroundOverlay"),onToggle:()=>a({overlayEnabled:!o.overlayEnabled}),children:p(Ir,{size:14})})]})},resetSettings:e=>e?.nomand?.onResetTuning?.()}),ar=Float32Array;function nr(e,t,r){const o=new ar(3);return e&&(o[0]=e),t&&(o[1]=t),r&&(o[2]=r),o}function tl(e,t,r){return r=r||new ar(3),r[0]=e[0]+t[0],r[1]=e[1]+t[1],r[2]=e[2]+t[2],r}function rl(e,t,r){return r=r||new ar(3),r[0]=e[0]*t[0],r[1]=e[1]*t[1],r[2]=e[2]*t[2],r}var xo=Float32Array;function ol(e){return e=e||new xo(16),e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=1,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=1,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}function al(e,t){t=t||new xo(16);const r=e[0],o=e[1],a=e[2],n=e[3],i=e[4],s=e[5],c=e[6],l=e[7],u=e[8],f=e[9],m=e[10],d=e[11],v=e[12],g=e[13],h=e[14],y=e[15],b=m*y,x=h*d,S=c*y,A=h*l,w=c*d,I=m*l,E=a*y,B=h*n,_=a*d,C=m*n,T=a*l,F=c*n,M=u*g,Y=v*f,$=i*g,X=v*s,J=i*f,q=u*s,le=r*g,ce=v*o,ye=r*f,de=u*o,me=r*s,Ne=i*o,lt=b*s+A*f+w*g-(x*s+S*f+I*g),ve=x*o+E*f+C*g-(b*o+B*f+_*g),oe=S*o+B*s+T*g-(A*o+E*s+F*g),Te=I*o+_*s+F*f-(w*o+C*s+T*f),G=1/(r*lt+i*ve+u*oe+v*Te);return t[0]=G*lt,t[1]=G*ve,t[2]=G*oe,t[3]=G*Te,t[4]=G*(x*i+S*u+I*v-(b*i+A*u+w*v)),t[5]=G*(b*r+B*u+_*v-(x*r+E*u+C*v)),t[6]=G*(A*r+E*i+F*v-(S*r+B*i+T*v)),t[7]=G*(w*r+C*i+T*u-(I*r+_*i+F*u)),t[8]=G*(M*l+X*d+J*y-(Y*l+$*d+q*y)),t[9]=G*(Y*n+le*d+de*y-(M*n+ce*d+ye*y)),t[10]=G*($*n+ce*l+me*y-(X*n+le*l+Ne*y)),t[11]=G*(q*n+ye*l+Ne*d-(J*n+de*l+me*d)),t[12]=G*($*m+q*h+Y*c-(J*h+M*c+X*m)),t[13]=G*(ye*h+M*a+ce*m-(le*m+de*h+Y*a)),t[14]=G*(le*c+Ne*h+X*a-(me*h+$*a+ce*c)),t[15]=G*(me*m+J*a+de*c-(ye*c+Ne*m+q*a)),t}function nl(e,t,r){r=r||nr();const o=t[0],a=t[1],n=t[2],i=o*e[3]+a*e[7]+n*e[11]+e[15];return r[0]=(o*e[0]+a*e[4]+n*e[8]+e[12])/i,r[1]=(o*e[1]+a*e[5]+n*e[9]+e[13])/i,r[2]=(o*e[2]+a*e[6]+n*e[10]+e[14])/i,r}function il(e,t,r){r=r||nr();const o=t[0],a=t[1],n=t[2];return r[0]=o*e[0]+a*e[4]+n*e[8],r[1]=o*e[1]+a*e[5]+n*e[9],r[2]=o*e[2]+a*e[6]+n*e[10],r}var ir=5120,it=5121,sr=5122,lr=5123,cr=5124,ur=5125,fr=5126,sl=32819,ll=32820,cl=33635,ul=5131,fl=33640,dl=35899,ml=35902,gl=36269,pl=34042,bo={};{const e=bo;e[ir]=Int8Array,e[it]=Uint8Array,e[sr]=Int16Array,e[lr]=Uint16Array,e[cr]=Int32Array,e[ur]=Uint32Array,e[fr]=Float32Array,e[sl]=Uint16Array,e[ll]=Uint16Array,e[cl]=Uint16Array,e[ul]=Uint16Array,e[fl]=Uint32Array,e[dl]=Uint32Array,e[ml]=Uint32Array,e[gl]=Uint32Array,e[pl]=Uint32Array}function dr(e){if(e instanceof Int8Array)return ir;if(e instanceof Uint8Array||e instanceof Uint8ClampedArray)return it;if(e instanceof Int16Array)return sr;if(e instanceof Uint16Array)return lr;if(e instanceof Int32Array)return cr;if(e instanceof Uint32Array)return ur;if(e instanceof Float32Array)return fr;throw new Error("unsupported typed array type")}function So(e){if(e===Int8Array)return ir;if(e===Uint8Array||e===Uint8ClampedArray)return it;if(e===Int16Array)return sr;if(e===Uint16Array)return lr;if(e===Int32Array)return cr;if(e===Uint32Array)return ur;if(e===Float32Array)return fr;throw new Error("unsupported typed array type")}function hl(e){const t=bo[e];if(!t)throw new Error("unknown gl type");return t}var yt=typeof SharedArrayBuffer<"u"?function(t){return t&&t.buffer&&(t.buffer instanceof ArrayBuffer||t.buffer instanceof SharedArrayBuffer)}:function(t){return t&&t.buffer&&t.buffer instanceof ArrayBuffer};function vl(...e){console.error(...e)}function Al(...e){console.warn(...e)}var _o=new Map;function Co(e,t){if(!e||typeof e!="object")return!1;let r=_o.get(t);r||(r=new WeakMap,_o.set(t,r));let o=r.get(e);if(o===void 0){const a=Object.prototype.toString.call(e);o=a.substring(8,a.length-1)===t,r.set(e,o)}return o}function yl(e,t){return typeof WebGLBuffer<"u"&&Co(t,"WebGLBuffer")}function wo(e,t){return typeof WebGLTexture<"u"&&Co(t,"WebGLTexture")}var Eo=35044,Ie=34962,Bo=34963,xl=34660,bl=5120,Sl=5121,_l=5122,Cl=5123,wl=5124,El=5125,Ro=5126,Mo={attribPrefix:""};function Bl(e,t,r,o,a){e.bindBuffer(t,r),e.bufferData(t,o,a||Eo)}function mr(e,t,r,o){if(yl(e,t))return t;r=r||Ie;const a=e.createBuffer();return Bl(e,r,a,t,o),a}function ko(e){return e==="indices"}function Rl(e){return e===Int8Array||e===Uint8Array}function Io(e){return e.length?e:e.data}var Ml=/coord|texture/i,kl=/color|colour/i;function Il(e,t){let r;if(Ml.test(e)?r=2:kl.test(e)?r=4:r=3,t%r>0)throw new Error(`Can not guess numComponents for attribute '${e}'. Tried ${r} but ${t} values is not evenly divisible by ${r}. You should specify it.`);return r}function Uo(e,t,r){return e.numComponents||e.size||Il(t,r||Io(e).length)}function xt(e,t){if(yt(e))return e;if(yt(e.data))return e.data;Array.isArray(e)&&(e={data:e});let r=e.type?gr(e.type):void 0;return r||(ko(t)?r=Uint16Array:r=Float32Array),new r(e.data)}function Ul(e){return typeof e=="number"?e:e?So(e):Ro}function gr(e){return typeof e=="number"?hl(e):e||Float32Array}function Tl(e,t){return{buffer:t.buffer,numValues:24,type:Ul(t.type),arrayType:gr(t.type)}}function Fl(e,t){const r=t.data||t,o=gr(t.type),a=r*o.BYTES_PER_ELEMENT,n=e.createBuffer();return e.bindBuffer(Ie,n),e.bufferData(Ie,a,t.drawType||Eo),{buffer:n,numValues:r,type:So(o),arrayType:o}}function Ol(e,t,r){const o=xt(t,r);return{arrayType:o.constructor,buffer:mr(e,o,void 0,t.drawType),type:dr(o),numValues:0}}function Dl(e,t){const r={};return Object.keys(t).forEach(function(o){if(!ko(o)){const a=t[o],n=a.attrib||a.name||a.attribName||Mo.attribPrefix+o;if(a.value){if(!Array.isArray(a.value)&&!yt(a.value))throw new Error("array.value is not array or typedarray");r[n]={value:a.value}}else{let i;a.buffer&&a.buffer instanceof WebGLBuffer?i=Tl:typeof a=="number"||typeof a.data=="number"?i=Fl:i=Ol;const{buffer:s,type:c,numValues:l,arrayType:u}=i(e,a,o),f=a.normalize!==void 0?a.normalize:Rl(u),m=Uo(a,o,l);r[n]={buffer:s,numComponents:m,type:c,normalize:f,stride:a.stride||0,offset:a.offset||0,divisor:a.divisor===void 0?void 0:a.divisor,drawType:a.drawType}}}}),e.bindBuffer(Ie,null),r}function Vl(e,t){return t===bl||t===Sl?1:t===_l||t===Cl?2:t===wl||t===El||t===Ro?4:0}var Ze=["position","positions","a_position"];function zl(e){let t,r;for(r=0;r<Ze.length&&(t=Ze[r],!(t in e));++r);r===Ze.length&&(t=Object.keys(e)[0]);const o=e[t],a=Io(o).length;if(a===void 0)return 1;const n=Uo(o,t),i=a/n;if(a%n>0)throw new Error(`numComponents ${n} not correct for length ${a}`);return i}function Pl(e,t){let r,o;for(o=0;o<Ze.length&&(r=Ze[o],!(r in t||(r=Mo.attribPrefix+r,r in t)));++o);o===Ze.length&&(r=Object.keys(t)[0]);const a=t[r];if(!a.buffer)return 1;e.bindBuffer(Ie,a.buffer);const n=e.getBufferParameter(Ie,xl);e.bindBuffer(Ie,null);const i=Vl(e,a.type),s=n/i,c=a.numComponents||a.size,l=s/c;if(l%1!==0)throw new Error(`numComponents ${c} not correct for length ${length}`);return l}function To(e,t,r){const o=Dl(e,t),a=Object.assign({},r||{});a.attribs=Object.assign({},r?r.attribs:{},o);const n=t.indices;if(n){const i=xt(n,"indices");a.indices=mr(e,i,Bo),a.numElements=i.length,a.elementType=dr(i)}else a.numElements||(a.numElements=Pl(e,a.attribs));return a}function Nl(e,t,r){const o=r==="indices"?Bo:Ie,a=xt(t,r);return mr(e,a,o)}function Ll(e,t){const r={};return Object.keys(t).forEach(function(o){r[o]=Nl(e,t[o],o)}),t.indices?(r.numElements=t.indices.length,r.elementType=dr(xt(t.indices))):r.numElements=zl(t),r}function Gl(e,t){let r=0;return e.push=function(){for(let o=0;o<arguments.length;++o){const a=arguments[o];if(a instanceof Array||yt(a))for(let n=0;n<a.length;++n)e[r++]=a[n];else e[r++]=a}},e.reset=function(o){r=o||0},e.numComponents=t,Object.defineProperty(e,"numElements",{get:function(){return this.length/this.numComponents|0}}),e}function O(e,t,r){const o=r||Float32Array;return Gl(new o(e*t),e)}function pr(e,t,r){const o=e.length,a=new Float32Array(3);for(let n=0;n<o;n+=3)r(t,[e[n],e[n+1],e[n+2]],a),e[n]=a[0],e[n+1]=a[1],e[n+2]=a[2]}function Ql(e,t,r){r=r||nr();const o=t[0],a=t[1],n=t[2];return r[0]=o*e[0]+a*e[1]+n*e[2],r[1]=o*e[4]+a*e[5]+n*e[6],r[2]=o*e[8]+a*e[9]+n*e[10],r}function Wl(e,t){return pr(e,t,il),e}function Hl(e,t){return pr(e,al(t),Ql),e}function Yl(e,t){return pr(e,t,nl),e}function Xl(e,t){return Object.keys(e).forEach(function(r){const o=e[r];r.indexOf("pos")>=0?Yl(o,t):r.indexOf("tan")>=0||r.indexOf("binorm")>=0?Wl(o,t):r.indexOf("norm")>=0&&Hl(o,t)}),e}function Fo(e,t,r){return e=e||2,t=t||0,r=r||0,e*=.5,{position:{numComponents:2,data:[t+-1*e,r+-1*e,t+1*e,r+-1*e,t+-1*e,r+1*e,t+1*e,r+1*e]},normal:[0,0,1,0,0,1,0,0,1,0,0,1],texcoord:[0,0,1,0,0,1,1,1],indices:[0,1,2,2,1,3]}}function Oo(e,t,r,o,a){e=e||1,t=t||1,r=r||1,o=o||1,a=a||ol();const n=(r+1)*(o+1),i=O(3,n),s=O(3,n),c=O(2,n);for(let m=0;m<=o;m++)for(let d=0;d<=r;d++){const v=d/r,g=m/o;i.push(e*v-e*.5,0,t*g-t*.5),s.push(0,1,0),c.push(v,g)}const l=r+1,u=O(3,r*o*2,Uint16Array);for(let m=0;m<o;m++)for(let d=0;d<r;d++)u.push((m+0)*l+d,(m+1)*l+d,(m+0)*l+d+1),u.push((m+1)*l+d,(m+1)*l+d+1,(m+0)*l+d+1);return Xl({position:i,normal:s,texcoord:c,indices:u},a)}function Do(e,t,r,o,a,n,i){if(t<=0||r<=0)throw new Error("subdivisionAxis and subdivisionHeight must be > 0");o=o||0,a=a||Math.PI,n=n||0,i=i||Math.PI*2;const s=a-o,c=i-n,l=(t+1)*(r+1),u=O(3,l),f=O(3,l),m=O(2,l);for(let g=0;g<=r;g++)for(let h=0;h<=t;h++){const y=h/t,b=g/r,x=c*y+n,S=s*b+o,A=Math.sin(x),w=Math.cos(x),I=Math.sin(S),E=Math.cos(S),B=w*I,_=E,C=A*I;u.push(e*B,e*_,e*C),f.push(B,_,C),m.push(1-y,b)}const d=t+1,v=O(3,t*r*2,Uint16Array);for(let g=0;g<t;g++)for(let h=0;h<r;h++)v.push((h+0)*d+g,(h+0)*d+g+1,(h+1)*d+g),v.push((h+1)*d+g,(h+0)*d+g+1,(h+1)*d+g+1);return{position:u,normal:f,texcoord:m,indices:v}}var Kl=[[3,7,5,1],[6,2,0,4],[6,7,3,2],[0,1,5,4],[7,6,4,5],[2,3,1,0]];function Vo(e){e=e||1;const t=e/2,r=[[-t,-t,-t],[+t,-t,-t],[-t,+t,-t],[+t,+t,-t],[-t,-t,+t],[+t,-t,+t],[-t,+t,+t],[+t,+t,+t]],o=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],a=[[1,0],[0,0],[0,1],[1,1]],n=24,i=O(3,n),s=O(3,n),c=O(2,n),l=O(3,12,Uint16Array);for(let u=0;u<6;++u){const f=Kl[u];for(let d=0;d<4;++d){const v=r[f[d]],g=o[u],h=a[d];i.push(v),s.push(g),c.push(h)}const m=4*u;l.push(m+0,m+1,m+2),l.push(m+0,m+2,m+3)}return{position:i,normal:s,texcoord:c,indices:l}}function hr(e,t,r,o,a,n,i){if(o<3)throw new Error("radialSubdivisions must be 3 or greater");if(a<1)throw new Error("verticalSubdivisions must be 1 or greater");const s=n===void 0?!0:n,c=i===void 0?!0:i,l=(s?2:0)+(c?2:0),u=(o+1)*(a+1+l),f=O(3,u),m=O(3,u),d=O(2,u),v=O(3,o*(a+l/2)*2,Uint16Array),g=o+1,h=Math.atan2(e-t,r),y=Math.cos(h),b=Math.sin(h),x=s?-2:0,S=a+(c?2:0);for(let A=x;A<=S;++A){let w=A/a,I=r*w,E;A<0?(I=0,w=1,E=e):A>a?(I=r,w=1,E=t):E=e+(t-e)*(A/a),(A===-2||A===a+2)&&(E=0,w=0),I-=r/2;for(let B=0;B<g;++B){const _=Math.sin(B*Math.PI*2/o),C=Math.cos(B*Math.PI*2/o);f.push(_*E,I,C*E),A<0?m.push(0,-1,0):A>a?m.push(0,1,0):E===0?m.push(0,0,0):m.push(_*y,b,C*y),d.push(B/o,1-w)}}for(let A=0;A<a+l;++A)if(!(A===1&&s||A===a+l-2&&c))for(let w=0;w<o;++w)v.push(g*(A+0)+0+w,g*(A+0)+1+w,g*(A+1)+1+w),v.push(g*(A+0)+0+w,g*(A+1)+1+w,g*(A+1)+0+w);return{position:f,normal:m,texcoord:d,indices:v}}function zo(e,t){t=t||[];const r=[];for(let o=0;o<e.length;o+=4){const a=e[o],n=e.slice(o+1,o+4);n.push.apply(n,t);for(let i=0;i<a;++i)r.push.apply(r,n)}return r}function Po(){const e=[0,0,0,0,150,0,30,0,0,0,150,0,30,150,0,30,0,0,30,0,0,30,30,0,100,0,0,30,30,0,100,30,0,100,0,0,30,60,0,30,90,0,67,60,0,30,90,0,67,90,0,67,60,0,0,0,30,30,0,30,0,150,30,0,150,30,30,0,30,30,150,30,30,0,30,100,0,30,30,30,30,30,30,30,100,0,30,100,30,30,30,60,30,67,60,30,30,90,30,30,90,30,67,60,30,67,90,30,0,0,0,100,0,0,100,0,30,0,0,0,100,0,30,0,0,30,100,0,0,100,30,0,100,30,30,100,0,0,100,30,30,100,0,30,30,30,0,30,30,30,100,30,30,30,30,0,100,30,30,100,30,0,30,30,0,30,60,30,30,30,30,30,30,0,30,60,0,30,60,30,30,60,0,67,60,30,30,60,30,30,60,0,67,60,0,67,60,30,67,60,0,67,90,30,67,60,30,67,60,0,67,90,0,67,90,30,30,90,0,30,90,30,67,90,30,30,90,0,67,90,30,67,90,0,30,90,0,30,150,30,30,90,30,30,90,0,30,150,0,30,150,30,0,150,0,0,150,30,30,150,30,0,150,0,30,150,30,30,150,0,0,0,0,0,0,30,0,150,30,0,0,0,0,150,30,0,150,0],t=[.22,.19,.22,.79,.34,.19,.22,.79,.34,.79,.34,.19,.34,.19,.34,.31,.62,.19,.34,.31,.62,.31,.62,.19,.34,.43,.34,.55,.49,.43,.34,.55,.49,.55,.49,.43,0,0,1,0,0,1,0,1,1,0,1,1,0,0,1,0,0,1,0,1,1,0,1,1,0,0,1,0,0,1,0,1,1,0,1,1,0,0,1,0,1,1,0,0,1,1,0,1,0,0,1,0,1,1,0,0,1,1,0,1,0,0,0,1,1,1,0,0,1,1,1,0,0,0,1,1,0,1,0,0,1,0,1,1,0,0,1,1,0,1,0,0,1,0,1,1,0,0,1,1,0,1,0,0,1,0,1,1,0,0,0,1,1,1,0,0,1,1,1,0,0,0,1,1,0,1,0,0,1,0,1,1,0,0,0,1,1,1,0,0,1,1,1,0,0,0,0,1,1,1,0,0,1,1,1,0],r=zo([18,0,0,1,18,0,0,-1,6,0,1,0,6,1,0,0,6,0,-1,0,6,1,0,0,6,0,1,0,6,1,0,0,6,0,-1,0,6,1,0,0,6,0,-1,0,6,-1,0,0]),o=zo([18,200,70,120,18,80,70,200,6,70,200,210,6,200,200,70,6,210,100,70,6,210,160,70,6,70,180,210,6,100,70,210,6,76,210,100,6,140,210,80,6,90,130,110,6,160,160,220],[255]),a=e.length/3,n={position:O(3,a),texcoord:O(2,a),normal:O(3,a),color:O(4,a,Uint8Array),indices:O(3,a/3,Uint16Array)};n.position.push(e),n.texcoord.push(t),n.normal.push(r),n.color.push(o);for(let i=0;i<a;++i)n.indices.push(i);return n}function No(e,t,r,o,a,n,i){if(a<=0)throw new Error("subdivisionDown must be > 0");n=n||0,i=i||1;const s=2,c=i-n,l=(a+1)*2*(2+s),u=O(3,l),f=O(3,l),m=O(2,l);function d(b,x,S){return b+(x-b)*S}function v(b,x,S,A,w,I){for(let E=0;E<=a;E++){const B=x/(s-1),_=E/a,C=(B-.5)*2,T=(n+_*c)*Math.PI,F=Math.sin(T),M=Math.cos(T),Y=d(e,b,F),$=C*o,X=M*e,J=F*Y;u.push($,X,J);const q=tl(rl([0,F,M],S),A);f.push(q),m.push(B*w+I,_)}}for(let b=0;b<s;b++){const x=(b/(s-1)-.5)*2;v(t,b,[1,1,1],[0,0,0],1,0),v(t,b,[0,0,0],[x,0,0],0,0),v(r,b,[1,1,1],[0,0,0],1,0),v(r,b,[0,0,0],[x,0,0],0,1)}const g=O(3,a*2*(2+s),Uint16Array);function h(b,x){for(let S=0;S<a;++S)g.push(b+S+0,b+S+1,x+S+0),g.push(b+S+1,x+S+1,x+S+0)}const y=a+1;return h(y*0,y*4),h(y*5,y*7),h(y*6,y*2),h(y*3,y*1),{position:u,normal:f,texcoord:m,indices:g}}function Lo(e,t,r,o,a,n){return hr(e,e,t,r,o,a,n)}function Go(e,t,r,o,a,n){if(r<3)throw new Error("radialSubdivisions must be 3 or greater");if(o<3)throw new Error("verticalSubdivisions must be 3 or greater");a=a||0,n=n||Math.PI*2;const i=n-a,s=r+1,c=o+1,l=s*c,u=O(3,l),f=O(3,l),m=O(2,l),d=O(3,r*o*2,Uint16Array);for(let v=0;v<c;++v){const g=v/o,h=g*Math.PI*2,y=Math.sin(h),b=e+y*t,x=Math.cos(h),S=x*t;for(let A=0;A<s;++A){const w=A/r,I=a+w*i,E=Math.sin(I),B=Math.cos(I),_=E*b,C=B*b,T=E*y,F=B*y;u.push(_,S,C),f.push(T,x,F),m.push(w,1-g)}}for(let v=0;v<o;++v)for(let g=0;g<r;++g){const h=1+g,y=1+v;d.push(s*v+g,s*y+g,s*v+h),d.push(s*y+g,s*y+h,s*v+h)}return{position:u,normal:f,texcoord:m,indices:d}}function Qo(e,t,r,o,a){if(t<3)throw new Error("divisions must be at least 3");r=r||1,a=a||1,o=o||0;const n=(t+1)*(r+1),i=O(3,n),s=O(3,n),c=O(2,n),l=O(3,r*t*2,Uint16Array);let u=0;const f=e-o,m=t+1;for(let d=0;d<=r;++d){const v=o+f*Math.pow(d/r,a);for(let g=0;g<=t;++g){const h=2*Math.PI*g/t,y=v*Math.cos(h),b=v*Math.sin(h);if(i.push(y,0,b),s.push(0,1,0),c.push(1-g/t,d/r),d>0&&g!==t){const x=u+(g+1),S=u+g,A=u+g-m,w=u+(g+1)-m;l.push(x,S,A),l.push(x,A,w)}}u+=t+1}return{position:i,normal:s,texcoord:c,indices:l}}function xe(e){return function(t){const r=e.apply(this,Array.prototype.slice.call(arguments,1));return Ll(t,r)}}function be(e){return function(t){const r=e.apply(null,Array.prototype.slice.call(arguments,1));return To(t,r)}}var H0=be(Po),Y0=xe(Po),X0=be(Vo),K0=xe(Vo),j0=be(Oo),J0=xe(Oo),q0=be(Do),Z0=xe(Do),$0=be(hr),ed=xe(hr),td=be(Fo),rd=xe(Fo),od=be(No),ad=xe(No),nd=be(Lo),id=xe(Lo),sd=be(Go),ld=xe(Go),cd=be(Qo),ud=xe(Qo);function vr(e){return!!e.texStorage2D}var Ar=(function(){const e={},t={};function r(o){const a=o.constructor.name;if(!e[a]){for(const n in o)if(typeof o[n]=="number"){const i=t[o[n]];t[o[n]]=i?`${i} | ${n}`:n}e[a]=!0}}return function(a,n){return r(a),t[n]||(typeof n=="number"?`0x${n.toString(16)}`:n)}})(),fd={textureColor:new Uint8Array([128,192,255,255]),textureOptions:{},crossOrigin:void 0},jl=6406,Wo=6407,Ho=6408,Jl=6409,ql=6410,Zl=6402,$l=34041,ec=33319,tc=33320,rc=6403,oc=36244,ac=36248,nc=36249,ic={};{const e=ic;e[jl]={numColorComponents:1},e[Jl]={numColorComponents:1},e[ql]={numColorComponents:2},e[Wo]={numColorComponents:3},e[Ho]={numColorComponents:4},e[rc]={numColorComponents:1},e[oc]={numColorComponents:1},e[ec]={numColorComponents:2},e[tc]={numColorComponents:2},e[Wo]={numColorComponents:3},e[ac]={numColorComponents:3},e[Ho]={numColorComponents:4},e[nc]={numColorComponents:4},e[Zl]={numColorComponents:1},e[$l]={numColorComponents:2}}var yr=vl;function Yo(e){return typeof document<"u"&&document.getElementById?document.getElementById(e):null}var bt=33984,St=34962,sc=34963,lc=35713,cc=35714,uc=35632,fc=35633,dc=35981,Xo=35718,mc=35721,gc=35971,pc=35382,hc=35396,vc=35398,Ac=35392,yc=35395,_t=5126,Ko=35664,jo=35665,Jo=35666,xr=5124,qo=35667,Zo=35668,$o=35669,ea=35670,ta=35671,ra=35672,oa=35673,aa=35674,na=35675,ia=35676,xc=35678,bc=35680,Sc=35679,_c=35682,Cc=35685,wc=35686,Ec=35687,Bc=35688,Rc=35689,Mc=35690,kc=36289,Ic=36292,Uc=36293,br=5125,sa=36294,la=36295,ca=36296,Tc=36298,Fc=36299,Oc=36300,Dc=36303,Vc=36306,zc=36307,Pc=36308,Nc=36311,Ct=3553,wt=34067,Sr=32879,Et=35866,R={};function ua(e,t){return R[t].bindPoint}function Lc(e,t){return function(r){e.uniform1f(t,r)}}function Gc(e,t){return function(r){e.uniform1fv(t,r)}}function Qc(e,t){return function(r){e.uniform2fv(t,r)}}function Wc(e,t){return function(r){e.uniform3fv(t,r)}}function Hc(e,t){return function(r){e.uniform4fv(t,r)}}function fa(e,t){return function(r){e.uniform1i(t,r)}}function da(e,t){return function(r){e.uniform1iv(t,r)}}function ma(e,t){return function(r){e.uniform2iv(t,r)}}function ga(e,t){return function(r){e.uniform3iv(t,r)}}function pa(e,t){return function(r){e.uniform4iv(t,r)}}function Yc(e,t){return function(r){e.uniform1ui(t,r)}}function Xc(e,t){return function(r){e.uniform1uiv(t,r)}}function Kc(e,t){return function(r){e.uniform2uiv(t,r)}}function jc(e,t){return function(r){e.uniform3uiv(t,r)}}function Jc(e,t){return function(r){e.uniform4uiv(t,r)}}function qc(e,t){return function(r){e.uniformMatrix2fv(t,!1,r)}}function Zc(e,t){return function(r){e.uniformMatrix3fv(t,!1,r)}}function $c(e,t){return function(r){e.uniformMatrix4fv(t,!1,r)}}function eu(e,t){return function(r){e.uniformMatrix2x3fv(t,!1,r)}}function tu(e,t){return function(r){e.uniformMatrix3x2fv(t,!1,r)}}function ru(e,t){return function(r){e.uniformMatrix2x4fv(t,!1,r)}}function ou(e,t){return function(r){e.uniformMatrix4x2fv(t,!1,r)}}function au(e,t){return function(r){e.uniformMatrix3x4fv(t,!1,r)}}function nu(e,t){return function(r){e.uniformMatrix4x3fv(t,!1,r)}}function ie(e,t,r,o){const a=ua(e,t);return vr(e)?function(n){let i,s;!n||wo(e,n)?(i=n,s=null):(i=n.texture,s=n.sampler),e.uniform1i(o,r),e.activeTexture(bt+r),e.bindTexture(a,i),e.bindSampler(r,s)}:function(n){e.uniform1i(o,r),e.activeTexture(bt+r),e.bindTexture(a,n)}}function se(e,t,r,o,a){const n=ua(e,t),i=new Int32Array(a);for(let s=0;s<a;++s)i[s]=r+s;return vr(e)?function(s){e.uniform1iv(o,i),s.forEach(function(c,l){e.activeTexture(bt+i[l]);let u,f;!c||wo(e,c)?(u=c,f=null):(u=c.texture,f=c.sampler),e.bindSampler(r,f),e.bindTexture(n,u)})}:function(s){e.uniform1iv(o,i),s.forEach(function(c,l){e.activeTexture(bt+i[l]),e.bindTexture(n,c)})}}R[_t]={Type:Float32Array,size:4,setter:Lc,arraySetter:Gc},R[Ko]={Type:Float32Array,size:8,setter:Qc,cols:2},R[jo]={Type:Float32Array,size:12,setter:Wc,cols:3},R[Jo]={Type:Float32Array,size:16,setter:Hc,cols:4},R[xr]={Type:Int32Array,size:4,setter:fa,arraySetter:da},R[qo]={Type:Int32Array,size:8,setter:ma,cols:2},R[Zo]={Type:Int32Array,size:12,setter:ga,cols:3},R[$o]={Type:Int32Array,size:16,setter:pa,cols:4},R[br]={Type:Uint32Array,size:4,setter:Yc,arraySetter:Xc},R[sa]={Type:Uint32Array,size:8,setter:Kc,cols:2},R[la]={Type:Uint32Array,size:12,setter:jc,cols:3},R[ca]={Type:Uint32Array,size:16,setter:Jc,cols:4},R[ea]={Type:Uint32Array,size:4,setter:fa,arraySetter:da},R[ta]={Type:Uint32Array,size:8,setter:ma,cols:2},R[ra]={Type:Uint32Array,size:12,setter:ga,cols:3},R[oa]={Type:Uint32Array,size:16,setter:pa,cols:4},R[aa]={Type:Float32Array,size:32,setter:qc,rows:2,cols:2},R[na]={Type:Float32Array,size:48,setter:Zc,rows:3,cols:3},R[ia]={Type:Float32Array,size:64,setter:$c,rows:4,cols:4},R[Cc]={Type:Float32Array,size:32,setter:eu,rows:2,cols:3},R[wc]={Type:Float32Array,size:32,setter:ru,rows:2,cols:4},R[Ec]={Type:Float32Array,size:48,setter:tu,rows:3,cols:2},R[Bc]={Type:Float32Array,size:48,setter:au,rows:3,cols:4},R[Rc]={Type:Float32Array,size:64,setter:ou,rows:4,cols:2},R[Mc]={Type:Float32Array,size:64,setter:nu,rows:4,cols:3},R[xc]={Type:null,size:0,setter:ie,arraySetter:se,bindPoint:Ct},R[bc]={Type:null,size:0,setter:ie,arraySetter:se,bindPoint:wt},R[Sc]={Type:null,size:0,setter:ie,arraySetter:se,bindPoint:Sr},R[_c]={Type:null,size:0,setter:ie,arraySetter:se,bindPoint:Ct},R[kc]={Type:null,size:0,setter:ie,arraySetter:se,bindPoint:Et},R[Ic]={Type:null,size:0,setter:ie,arraySetter:se,bindPoint:Et},R[Uc]={Type:null,size:0,setter:ie,arraySetter:se,bindPoint:wt},R[Tc]={Type:null,size:0,setter:ie,arraySetter:se,bindPoint:Ct},R[Fc]={Type:null,size:0,setter:ie,arraySetter:se,bindPoint:Sr},R[Oc]={Type:null,size:0,setter:ie,arraySetter:se,bindPoint:wt},R[Dc]={Type:null,size:0,setter:ie,arraySetter:se,bindPoint:Et},R[Vc]={Type:null,size:0,setter:ie,arraySetter:se,bindPoint:Ct},R[zc]={Type:null,size:0,setter:ie,arraySetter:se,bindPoint:Sr},R[Pc]={Type:null,size:0,setter:ie,arraySetter:se,bindPoint:wt},R[Nc]={Type:null,size:0,setter:ie,arraySetter:se,bindPoint:Et};function Bt(e,t){return function(r){if(r.value)switch(e.disableVertexAttribArray(t),r.value.length){case 4:e.vertexAttrib4fv(t,r.value);break;case 3:e.vertexAttrib3fv(t,r.value);break;case 2:e.vertexAttrib2fv(t,r.value);break;case 1:e.vertexAttrib1fv(t,r.value);break;default:throw new Error("the length of a float constant value must be between 1 and 4!")}else e.bindBuffer(St,r.buffer),e.enableVertexAttribArray(t),e.vertexAttribPointer(t,r.numComponents||r.size,r.type||_t,r.normalize||!1,r.stride||0,r.offset||0),e.vertexAttribDivisor&&e.vertexAttribDivisor(t,r.divisor||0)}}function Ue(e,t){return function(r){if(r.value)if(e.disableVertexAttribArray(t),r.value.length===4)e.vertexAttrib4iv(t,r.value);else throw new Error("The length of an integer constant value must be 4!");else e.bindBuffer(St,r.buffer),e.enableVertexAttribArray(t),e.vertexAttribIPointer(t,r.numComponents||r.size,r.type||xr,r.stride||0,r.offset||0),e.vertexAttribDivisor&&e.vertexAttribDivisor(t,r.divisor||0)}}function Rt(e,t){return function(r){if(r.value)if(e.disableVertexAttribArray(t),r.value.length===4)e.vertexAttrib4uiv(t,r.value);else throw new Error("The length of an unsigned integer constant value must be 4!");else e.bindBuffer(St,r.buffer),e.enableVertexAttribArray(t),e.vertexAttribIPointer(t,r.numComponents||r.size,r.type||br,r.stride||0,r.offset||0),e.vertexAttribDivisor&&e.vertexAttribDivisor(t,r.divisor||0)}}function _r(e,t,r){const o=r.size,a=r.count;return function(n){e.bindBuffer(St,n.buffer);const i=n.size||n.numComponents||o,s=i/a,c=n.type||_t,u=R[c].size*i,f=n.normalize||!1,m=n.offset||0,d=u/a;for(let v=0;v<a;++v)e.enableVertexAttribArray(t+v),e.vertexAttribPointer(t+v,s,c,f,u,m+d*v),e.vertexAttribDivisor&&e.vertexAttribDivisor(t+v,n.divisor||0)}}var j={};j[_t]={size:4,setter:Bt},j[Ko]={size:8,setter:Bt},j[jo]={size:12,setter:Bt},j[Jo]={size:16,setter:Bt},j[xr]={size:4,setter:Ue},j[qo]={size:8,setter:Ue},j[Zo]={size:12,setter:Ue},j[$o]={size:16,setter:Ue},j[br]={size:4,setter:Rt},j[sa]={size:8,setter:Rt},j[la]={size:12,setter:Rt},j[ca]={size:16,setter:Rt},j[ea]={size:4,setter:Ue},j[ta]={size:8,setter:Ue},j[ra]={size:12,setter:Ue},j[oa]={size:16,setter:Ue},j[aa]={size:4,setter:_r,count:2},j[na]={size:9,setter:_r,count:3},j[ia]={size:16,setter:_r,count:4};var iu=/ERROR:\s*\d+:(\d+)/gi;function su(e,t="",r=0){const o=[...t.matchAll(iu)],a=new Map(o.map((n,i)=>{const s=parseInt(n[1]),c=o[i+1],l=c?c.index:t.length,u=t.substring(n.index,l);return[s-1,u]}));return e.split(`
`).map((n,i)=>{const s=a.get(i);return`${i+1+r}: ${n}${s?`
      
      ^^^ ${s}`:""}`}).join(`
`)}var ha=/^[ \t]*\n/;function va(e){let t=0;return ha.test(e)&&(t=1,e=e.replace(ha,"")),{lineOffset:t,shaderSource:e}}function lu(e,t){return e.errorCallback(t),e.callback&&setTimeout(()=>{e.callback(`${t}
      ${e.errors.join(`
`)}`)}),null}function cu(e,t,r,o){if(o=o||yr,!e.getShaderParameter(r,lc)){const n=e.getShaderInfoLog(r),{lineOffset:i,shaderSource:s}=va(e.getShaderSource(r)),c=`${su(s,n,i)}
      Error compiling ${Ar(e,t)}: ${n}`;return o(c),c}return""}function st(e,t,r){let o,a,n;if(typeof t=="function"&&(r=t,t=void 0),typeof e=="function")r=e,e=void 0;else if(e&&!Array.isArray(e)){const l=e;r=l.errorCallback,e=l.attribLocations,o=l.transformFeedbackVaryings,a=l.transformFeedbackMode,n=l.callback}const i=r||yr,s=[],c={errorCallback(l,...u){s.push(l),i(l,...u)},transformFeedbackVaryings:o,transformFeedbackMode:a,callback:n,errors:s};{let l={};Array.isArray(e)?e.forEach(function(u,f){l[u]=t?t[f]:f}):l=e||{},c.attribLocations=l}return c}var uu=["VERTEX_SHADER","FRAGMENT_SHADER"];function fu(e,t){if(t.indexOf("frag")>=0)return uc;if(t.indexOf("vert")>=0)return fc}function du(e,t,r){const o=e.getAttachedShaders(t);for(const a of o)r.has(a)||e.deleteShader(a);e.deleteProgram(t)}var mu=(e=0)=>new Promise(t=>setTimeout(t,e));function Aa(e,t,r){const o=e.createProgram(),{attribLocations:a,transformFeedbackVaryings:n,transformFeedbackMode:i}=st(r);for(let s=0;s<t.length;++s){let c=t[s];if(typeof c=="string"){const l=Yo(c),u=l?l.text:c;let f=e[uu[s]];l&&l.type&&(f=fu(e,l.type)||f),c=e.createShader(f),e.shaderSource(c,va(u).shaderSource),e.compileShader(c)}e.attachShader(o,c)}Object.entries(a).forEach(([s,c])=>e.bindAttribLocation(o,c,s));{let s=n;s&&(s.attribs&&(s=s.attribs),Array.isArray(s)||(s=Object.keys(s)),e.transformFeedbackVaryings(o,s,i||dc))}return e.linkProgram(o),o}function ya(e,t,r,o,a){const n=st(r,o,a),i=new Set(t),s=Aa(e,t,n);function c(l,u){const f=ba(l,u,n.errorCallback);return f&&du(l,u,i),f}if(n.callback){xa(e,s).then(()=>{const l=c(e,s);n.callback(l,l?void 0:s)});return}return c(e,s)?void 0:s}function Mt(e){return function(t,r,...o){return new Promise((a,n)=>{const i=st(...o);i.callback=(s,c)=>{s?n(s):a(c)},e(t,r,i)})}}var dd=Mt(ya),md=Mt(wa);async function xa(e,t){const r=e.getExtension("KHR_parallel_shader_compile"),o=r?(n,i)=>n.getProgramParameter(i,r.COMPLETION_STATUS_KHR):()=>!0;let a=0;do await mu(a),a=16.666666666666668;while(!o(e,t))}async function gu(e,t){for(const r of Object.values(t))await xa(e,r)}function ba(e,t,r){if(r=r||yr,!e.getProgramParameter(t,cc)){const a=e.getProgramInfoLog(t);r(`Error in program linking: ${a}`);const i=e.getAttachedShaders(t).map(s=>cu(e,e.getShaderParameter(s,e.SHADER_TYPE),s,r));return`${a}
      ${i.filter(s=>s).join(`
`)}`}}function pu(e,t,r,o,a){return ya(e,t,r,o,a)}function Sa(e){const t=e.name;return t.startsWith("gl_")||t.startsWith("webgl_")}var hu=/(\.|\[|]|\w+)/g,vu=e=>e>="0"&&e<="9";function Au(e,t,r,o){const a=e.split(hu).filter(s=>s!=="");let n=0,i="";for(;;){const s=a[n++];i+=s;const c=vu(s[0]),l=c?parseInt(s):s;if(c&&(i+=a[n++]),n===a.length){r[l]=t;break}else{const f=a[n++],m=f==="[",d=r[l]||(m?[]:{});r[l]=d,r=d,o[i]=o[i]||(function(v){return function(g){_a(v,g)}})(d),i+=f}}}function yu(e,t){let r=0;function o(s,c,l){const u=c.name.endsWith("[0]"),f=c.type,m=R[f];if(!m)throw new Error(`unknown type: 0x${f.toString(16)}`);let d;if(m.bindPoint){const v=r;r+=c.size,u?d=m.arraySetter(e,f,v,l,c.size):d=m.setter(e,f,v,l,c.size)}else m.arraySetter&&u?d=m.arraySetter(e,l):d=m.setter(e,l);return d.location=l,d}const a={},n={},i=e.getProgramParameter(t,Xo);for(let s=0;s<i;++s){const c=e.getActiveUniform(t,s);if(Sa(c))continue;let l=c.name;l.endsWith("[0]")&&(l=l.substr(0,l.length-3));const u=e.getUniformLocation(t,c.name);if(u){const f=o(t,c,u);a[l]=f,Au(l,f,n,a)}}return a}function xu(e,t){const r={},o=e.getProgramParameter(t,gc);for(let a=0;a<o;++a){const n=e.getTransformFeedbackVarying(t,a);r[n.name]={index:a,type:n.type,size:n.size}}return r}function bu(e,t){const r=e.getProgramParameter(t,Xo),o=[],a=[];for(let s=0;s<r;++s){a.push(s),o.push({});const c=e.getActiveUniform(t,s);o[s].name=c.name}[["UNIFORM_TYPE","type"],["UNIFORM_SIZE","size"],["UNIFORM_BLOCK_INDEX","blockNdx"],["UNIFORM_OFFSET","offset"]].forEach(function(s){const c=s[0],l=s[1];e.getActiveUniforms(t,a,e[c]).forEach(function(u,f){o[f][l]=u})});const n={},i=e.getProgramParameter(t,pc);for(let s=0;s<i;++s){const c=e.getActiveUniformBlockName(t,s),l={index:e.getUniformBlockIndex(t,c),usedByVertexShader:e.getActiveUniformBlockParameter(t,s,hc),usedByFragmentShader:e.getActiveUniformBlockParameter(t,s,vc),size:e.getActiveUniformBlockParameter(t,s,Ac),uniformIndices:e.getActiveUniformBlockParameter(t,s,yc)};l.used=l.usedByVertexShader||l.usedByFragmentShader,n[c]=l}return{blockSpecs:n,uniformData:o}}function _a(e,t){for(const r in t){const o=e[r];typeof o=="function"?o(t[r]):_a(e[r],t[r])}}function Ca(e,...t){const r=e.uniformSetters||e,o=t.length;for(let a=0;a<o;++a){const n=t[a];if(Array.isArray(n)){const i=n.length;for(let s=0;s<i;++s)Ca(r,n[s])}else for(const i in n){const s=r[i];s&&s(n[i])}}}function Su(e,t){const r={},o=e.getProgramParameter(t,mc);for(let a=0;a<o;++a){const n=e.getActiveAttrib(t,a);if(Sa(n))continue;const i=e.getAttribLocation(t,n.name),s=j[n.type],c=s.setter(e,i,s);c.location=i,r[n.name]=c}return r}function _u(e,t){for(const r in t){const o=e[r];o&&o(t[r])}}function Cu(e,t,r){r.vertexArrayObject?e.bindVertexArray(r.vertexArrayObject):(_u(t.attribSetters||t,r.attribs),r.indices&&e.bindBuffer(sc,r.indices))}function Cr(e,t){const r=yu(e,t),o=Su(e,t),a={program:t,uniformSetters:r,attribSetters:o,uniformLocations:Object.fromEntries(Object.entries(r).map(([n,i])=>[n,i.location])),attribLocations:Object.fromEntries(Object.entries(o).map(([n,i])=>[n,i.location]))};return vr(e)&&(a.uniformBlockSpec=bu(e,t),a.transformFeedbackInfo=xu(e,t)),a}var wu=/\s|{|}|;/;function wa(e,t,r,o,a){const n=st(r,o,a),i=[];if(t=t.map(function(l){if(!wu.test(l)){const u=Yo(l);if(u)l=u.text;else{const f=`no element with id: ${l}`;n.errorCallback(f),i.push(f)}}return l}),i.length)return lu(n,"");const s=n.callback;s&&(n.callback=(l,u)=>{s(l,l?void 0:Cr(e,u))});const c=pu(e,t,n);return c?Cr(e,c):null}function Ea(e,t,r,o,a){for(const[n,i]of Object.entries(t)){const s={...a},c=r[n];Array.isArray(c)||Object.assign(s,c);const l=ba(e,i,s.errorCallback);if(l){for(const u of Object.values(t)){const f=e.getAttachedShaders(u);e.deleteProgram(u);for(const m of f)o.has(m)||e.deleteShader(m)}return l}}}function Ba(e,t,r={}){const o=new Set,a=Object.fromEntries(Object.entries(t).map(([i,s])=>{const c={...r},l=Array.isArray(s)?s:s.shaders;return Array.isArray(s)||Object.assign(c,s),l.forEach(o.add,o),[i,Aa(e,l,c)]}));if(r.callback){gu(e,a).then(()=>{const i=Ea(e,a,t,o,r);r.callback(i,i?void 0:a)});return}return Ea(e,a,t,o,r)?void 0:a}function Eu(e,t,r){r=st(r);function o(i,s){return Object.fromEntries(Object.entries(s).map(([c,l])=>[c,Cr(i,l)]))}const a=r.callback;a&&(r.callback=(i,s)=>{a(i,i?void 0:o(e,s))});const n=Ba(e,t,r);if(!(a||!n))return o(e,n)}var gd=Mt(Ba),pd=Mt(Eu),Bu=4,Ra=5123;function Ru(e,t,r,o,a,n){r=r===void 0?Bu:r;const i=t.indices,s=t.elementType,c=o===void 0?t.numElements:o;a=a===void 0?0:a,s||i?n!==void 0?e.drawElementsInstanced(r,c,s===void 0?Ra:t.elementType,a,n):e.drawElements(r,c,s===void 0?Ra:t.elementType,a):n!==void 0?e.drawArraysInstanced(r,a,c,n):e.drawArrays(r,a,c)}var Mu=6402,ku=33190,Iu=36012,Uu=35056,Tu=36013,Fu=32854,Ou=32855,Du=36194,Ma=33189,ka=6401,Ia=36168,Ua=34041,kt=36096,Ta=36128,wr=33306,_e={};_e[Ua]=wr,_e[ka]=Ta,_e[Ia]=Ta,_e[Mu]=kt,_e[Ma]=kt,_e[ku]=kt,_e[Iu]=kt,_e[Uu]=wr,_e[Tu]=wr;var Pe={};Pe[Fu]=!0,Pe[Ou]=!0,Pe[Du]=!0,Pe[Ua]=!0,Pe[Ma]=!0,Pe[ka]=!0,Pe[Ia]=!0;var Vu={addExtensionsToContext:!0},zu=/^(.*?)_/;function Pu(e,t){Ar(e,0);const r=e.getExtension(t);if(r){const o={},a=zu.exec(t)[1],n="_"+a;for(const i in r){const s=r[i],c=typeof s=="function",l=c?a:n;let u=i;i.endsWith(l)&&(u=i.substring(0,i.length-l.length)),e[u]!==void 0?!c&&e[u]!==s&&Al(u,e[u],s,i):c?e[u]=(function(f){return function(){return f.apply(r,arguments)}})(s):(e[u]=s,o[u]=s)}o.constructor={name:r.constructor.name},Ar(o,0)}return r}var Fa=["ANGLE_instanced_arrays","EXT_blend_minmax","EXT_color_buffer_float","EXT_color_buffer_half_float","EXT_disjoint_timer_query","EXT_disjoint_timer_query_webgl2","EXT_frag_depth","EXT_sRGB","EXT_shader_texture_lod","EXT_texture_compression_bptc","EXT_texture_compression_rgtc","EXT_texture_filter_anisotropic","OES_element_index_uint","OES_standard_derivatives","OES_texture_float","OES_texture_float_linear","OES_texture_half_float","OES_texture_half_float_linear","OES_vertex_array_object","WEBGL_color_buffer_float","WEBGL_compressed_texture_atc","WEBGL_compressed_texture_etc1","WEBGL_compressed_texture_etc","WEBGL_compressed_texture_pvrtc","WEBGL_compressed_texture_s3tc","WEBGL_compressed_texture_s3tc_srgb","WEBGL_depth_texture","WEBGL_draw_buffers"];function Nu(e){for(let t=0;t<Fa.length;++t)Pu(e,Fa[t])}function Lu(e,t){const r=["webgl2","webgl","experimental-webgl"];let o=null;for(let a=0;a<r.length;++a)if(o=e.getContext(r[a],t),o){Vu.addExtensionsToContext&&Nu(o);break}return o}function Gu(e,t){return Lu(e,t)}function Qu(e,t){t=t||1,t=Math.max(0,t);const r=e.clientWidth*t|0,o=e.clientHeight*t|0;return e.width!==r||e.height!==o?(e.width=r,e.height=o,!0):!1}var Oa=150,Wu=`
      attribute float a_index;
      uniform vec2 u_resolution;
      uniform float u_time;
      varying float v_color_type;
      varying float v_intensity_base;
      
      float hash2(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }
      
      void main() {
        float seed = a_index * 123.456;
        
        float speed_rand = hash2(vec2(seed, 1.1));
        float size_rand = hash2(vec2(seed, 2.2));
        float y_rand = hash2(vec2(seed, 3.3));
        float x_rand = hash2(vec2(seed, 4.4));
        float blink_rand = hash2(vec2(seed, 5.5));
        float color_type_rand = hash2(vec2(seed, 6.6));
      
        float aspect = u_resolution.x / u_resolution.y;
        float speed = 0.008 + speed_rand * 0.024;
        float size = 0.0006 + 0.0032 * pow(size_rand, 3.8);
        
        float y = -0.45 + y_rand * 0.9;
        
        float margin = 0.05;
        float width = aspect + margin * 2.0;
        float x = fract(x_rand + u_time * speed);
        x = x * width - (aspect * 0.5 + margin);
        
        float wave = sin(u_time * 0.3 + y_rand * 6.283) * 0.005;
        
        float ndc_x = x / (aspect * 0.5);
        float ndc_y = (y + wave) / 0.5;
        
        gl_Position = vec4(ndc_x, ndc_y, 0.0, 1.0);
        
        // Point size in pixels. 
        float pointSize = size * u_resolution.y * 3.5;
        gl_PointSize = max(2.0, pointSize);
        
        float blink = 0.3 + 0.7 * sin(u_time * (1.0 + blink_rand * 2.5) + x_rand * 6.283);
        v_intensity_base = blink;
        v_color_type = color_type_rand;
      }
      `,Hu=`
      precision mediump float;
      uniform vec3 u_particle_color;
      uniform vec3 u_particle_accent_color;
      
      varying float v_color_type;
      varying float v_intensity_base;
      
      void main() {
        vec2 pc = gl_PointCoord - 0.5;
        float dist = length(pc);
        
        float alpha = smoothstep(0.5, 0.1, dist) * v_intensity_base;
        if (alpha < 0.01) discard;
        
        vec3 baseColor = v_color_type > 0.90 ? u_particle_accent_color : u_particle_color;
        
        // Pre-multiplied alpha blending
        gl_FragColor = vec4(baseColor * alpha, alpha);
      }
      `,Yu=({theme:e,isDaylight:t,paused:r=!1,blendMs:o=0,blendProgress:a})=>{const n=z(null),i=z(null),s=z(0),c=z(null),[l,u]=Gt([e.primaryColor,e.accentColor],o,a),f=Lt(l)||(t?{r:0,g:0,b:0}:{r:255,g:255,b:255}),m=[f.r/255,f.g/255,f.b/255],d=Lt(u)||f,v=[d.r/255,d.g/255,d.b/255],g=t?[1,1,1]:[0,0,0],h=z(r),y=z(m),b=z(v),x=z(g);return h.current=r,y.current=m,b.current=v,x.current=g,K(()=>{const S=n.current;if(!S)return;const A=Gu(S,{alpha:!1,depth:!1,antialias:!1});if(!A)return;const w=wa(A,[Wu,Hu],M=>{console.error("SoraBackground twgl program error:",M)});if(!w)return;const I=new Float32Array(Oa);for(let M=0;M<Oa;M++)I[M]=M;const B=To(A,{a_index:{numComponents:1,data:I}});let _=null;const C=()=>{i.current===null&&(i.current=Se(T))},T=M=>{if(i.current=null,!h.current&&_!==null){const X=(M-_)/1e3;s.current+=X}_=h.current?null:M,Qu(S),A.viewport(0,0,A.canvas.width,A.canvas.height);const Y=x.current;A.clearColor(Y[0],Y[1],Y[2],1),A.clear(A.COLOR_BUFFER_BIT),A.enable(A.BLEND),A.blendFunc(A.ONE,A.ONE_MINUS_SRC_ALPHA);const $={u_resolution:[A.canvas.width,A.canvas.height],u_time:s.current,u_particle_color:y.current,u_particle_accent_color:b.current};A.useProgram(w.program),Cu(A,w,B),Ca(w,$),Ru(A,B,A.POINTS),h.current||C()},F=new ResizeObserver(C);return F.observe(S),c.current=C,C(),()=>{c.current=null,F.disconnect(),i.current!==null&&(Ce(i.current),i.current=null),A.deleteProgram(w.program),B.attribs&&B.attribs.a_index&&B.attribs.a_index.buffer&&A.deleteBuffer(B.attribs.a_index.buffer)}},[]),K(()=>{c.current?.()},[r,t,l,u]),p("canvas",{ref:n,className:"absolute inset-0 w-full h-full block pointer-events-none",style:{width:"100%",height:"100%",willChange:"transform",transform:"translateZ(0)"}})},Xu=Yu,Ku=Le({mode:"sora",order:50,labelKey:"options.visualizerBackgroundModeSora",labelFallback:"Sora",glyph:Q(ne,{children:[p("path",{d:"M12 5.5l1.2 2.9 2.9 1.2-2.9 1.2L12 13.7l-1.2-2.9-2.9-1.2 2.9-1.2z"}),p("path",{d:"M5.5 16.5h.01M18 15.5h.01M7 7h.01",strokeWidth:"2.2",opacity:"0.5"})]}),command:{title:"Background: Sora",description:"Switch background to Sora (starry sky) layout",keywords:["sora","starry sky","star","\u661F\u7A7A","\u7A7A","\u80CC\u666F\u5207\u6362\u5230 \u7A7A","\u80CC\u666F\u5207\u6362\u5230\u7A7A","\u80CC\u666F\u5207\u6362\u5230Sora","\u80CC\u666F\u5207\u6362\u5230\u661F\u7A7A"]},render:({config:e,theme:t,isDaylight:r,paused:o,staticMode:a,blendMs:n,blendProgress:i})=>p("div",{className:"absolute inset-0 z-0",style:{backgroundColor:r?"#ffffff":"#000000"},children:!e?.sora?.tuning?.blank&&p(Xu,{theme:t,isDaylight:r,paused:o||a,blendMs:n,blendProgress:i})}),renderSettingsPanel:({config:e,actions:t,t:r})=>p(ft,{t:r,tuning:e?.sora?.tuning??Ht,onTuningChange:t?.sora?.onTuningChange}),renderQuickControls:({config:e,actions:t,t:r})=>{const o=e?.sora?.tuning??Ht;return p(Fe,{active:o.blank,label:r("options.soraBlank"),onToggle:()=>t?.sora?.onTuningChange?.({blank:!o.blank}),children:p(qa,{size:14})})},resetSettings:e=>e?.sora?.onResetTuning?.()}),ju=e=>{if(typeof e!="string")return null;const t=e.trim();if(!t)return null;const r=t.includes("://")?t:`https://${t}`;try{const o=new URL(r);return o.protocol==="http:"||o.protocol==="https:"?o.href:null}catch{return null}},Ju=e=>{if(!e||typeof e!="object")return null;const t=e,r=typeof t.id=="string"?t.id.trim():"",o=ju(t.url);if(!r||!o)return null;const a=typeof t.note=="string"&&t.note.trim()?t.note.trim():o;return{id:r,url:o,note:a}},qu=({urlBackgroundList:e=[],urlBackgroundSelectedId:t=null})=>{const r=ee(()=>Ju(e.find(i=>i.id===t)),[e,t]),o=z(null),[a,n]=ue(!1);return K(()=>{n(!1);const i=o.current;if(!i)return;const s=i.getBoundingClientRect();if(s.width>0&&s.height>0){n(!0);return}const c=new ResizeObserver(l=>{for(const u of l){const{width:f,height:m}=u.contentRect;f>0&&m>0&&(n(!0),c.disconnect())}});return c.observe(i),()=>{c.disconnect()}},[r]),r?.url?Q("div",{ref:o,className:"absolute inset-0 z-0 overflow-hidden",children:[a&&p("iframe",{src:r.url,title:r.note||r.url,className:"w-full h-full border-0",style:{pointerEvents:"none"},sandbox:"allow-scripts",allowFullScreen:!0},r.url),p("div",{className:"absolute inset-0",style:{background:"linear-gradient(to bottom, rgba(0,0,0,0.15), rgba(0,0,0,0.35))",pointerEvents:"none"}})]}):null},Zu=qu,$u=Le({mode:"url",order:40,labelKey:"options.visualizerBackgroundModeUrl",labelFallback:"Embed",glyph:Q(ne,{children:[p("rect",{x:"3.5",y:"5",width:"17",height:"14",rx:"2"}),p("path",{d:"M3.5 9.5h17",opacity:"0.55"})]}),command:{title:"Background: Embedded Background",description:"Switch background to embedded webpage mode",keywords:["embedded background","embed background","background embed","background url","url background","url","webpage","\u5D4C\u5165\u80CC\u666F","\u7F51\u9875\u80CC\u666F","\u80CC\u666F\u5207\u6362\u5230 \u5D4C\u5165\u80CC\u666F","\u80CC\u666F\u5207\u6362\u5230\u5D4C\u5165\u80CC\u666F"]},render:({config:e})=>p(Zu,{urlBackgroundList:e?.url?.items,urlBackgroundSelectedId:e?.url?.selectedId}),renderSettingsPanel:({config:e,actions:t,...r})=>p(en,{...r,urlBackgroundList:e?.url?.items,urlBackgroundSelectedId:e?.url?.selectedId,onAddUrlBackgroundItem:t?.url?.onAdd,onUpdateUrlBackgroundItem:t?.url?.onUpdate,onDeleteUrlBackgroundItem:t?.url?.onDelete,onSetUrlBackgroundSelectedId:t?.url?.onSelect})}),It=[Gn,Ns,el,Zi,Ku,$u].sort((e,t)=>e.order-t.order),Ut={};for(const e of It)Ut[e.mode]=e;var ef=It,tf=e=>typeof e=="string"&&!!Ut[e],Da=e=>Ut[e]??Ut[Ft]??It[0],rf=It.map(e=>e.mode),of=e=>{if(e.config?.transparent)return null;const t=e.config?.mode??Ft;return Da(t).render(e)},af=of;return Wa(Rr)})();/* @license twgl.js 7.0.0 Copyright (c) 2015, Gregg Tavares All Rights Reserved.
Available via the MIT license.
see: http://github.com/greggman/twgl.js for details */return typeof ge>"u"?null:ge}function Pa(ge,et){try{return et()}catch(ut){return typeof console<"u"&&console.warn&&console.warn("[dsh-music] "+ge+" bundle unavailable:",ut&&ut.message),null}}return{setFrameScheduler:function(ge){$e=ge},backgrounds:Pa("backgrounds",za)}}});
