window.__ModuleLoader__.load({id:"dsh-music-panel",chunk:"client.backgrounds.js",deps:[],factory:function(r3){"use strict";var mr=null;function at(ze){return mr?mr.request(ze):window.requestAnimationFrame(ze)}function mt(ze){mr?mr.cancel(ze):window.cancelAnimationFrame(ze)}function Tf(){var ze=(()=>{var hr=Object.defineProperty,Tr=Object.getOwnPropertyDescriptor,ki=Object.getOwnPropertyNames,Rf=Object.prototype.hasOwnProperty,R=(e,t,r)=>function(){if(r)throw r[0];try{return e&&(t=(0,e[ki(e)[0]])(e=0)),t}catch(o){throw r=[o],o}},j=(e,t)=>{for(var r in t)hr(e,r,{get:t[r],enumerable:!0})},If=(e,t,r,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of ki(t))!Rf.call(e,o)&&o!==r&&hr(e,o,{get:()=>t[o],enumerable:!(n=Tr(t,o))||n.enumerable});return e},ve=e=>If(hr({},"__esModule",{value:!0}),e),ht,jn,Xn,Be,Jn,Or,qn,Ve,Zn,Fi,pr,$n,eo,Ti,to,ro,Oi,no,Rr,Ri,oo,Ir,Ii,Di,Li,ao,io,so,uo,ne,Dr,ae,q,Se,Lr,Ke,ie=R({"folia/src/types.ts"(){ht={enableWordRotation:!0,breathingFloatMultiplier:1,useLegacyLayout:!1,wordSpacing:.7,avoidOverlap:!1,handwriting:!1},jn={render:{scale:"global",antialias:"global"},fontScale:1.12,widthRatio:.72,motionAmount:1,glowIntensity:1,beamIntensity:0,handwriting:!1},Xn={showGuideLines:!0,useSemanticLayout:!0,staggerMin:20,staggerMax:100,avoidOverlap:!1,handwriting:!1},Be={render:{scale:"global",antialias:"global"},hidePrintSymbols:!1,disableGeometricBackground:!0,backgroundObjectOpacity:.5,textHoldRatio:1,cameraTrackingMode:"smooth",cameraSpeed:1,glowIntensity:1,heroScale:1,handwriting:!1},Jn={focusScaleRatio:.65,radiusScale:1,ellipseTiltDeg:45,showAxisLine:!0,letterSpacingOffset:0,positionX:0,positionY:0,showTranslation:!1,translationScale:1,translationLetterSpacingOffset:0},Or={showEmoMessages:!0,emojiPackSource:"builtin",avatarSource:"cover"},qn={splitProbability:.75,tiltStyleProbability:.35,colorScheme:"default"},Ve={render:{scale:"global",antialias:"global"},arcRadius:.42,arcAngleDeg:100,wheelCenterX:0,wheelCenterY:.5,tickSnappiness:2,activeScale:1.25,showGearDecor:"subtle",showCenterGradient:!0,showCoverOnWatchFace:!1,enableLineGlow:!1,mirrorLayout:!1,tiltDeg:0,tiltAxisDeg:0,parallaxDepth:1,hubView:!1,hubViewHeight:1.4,hubViewBack:1.2},Zn={render:{scale:"global",antialias:"global"},cameraIntensity:1,typographyMotion:1,mgDensity:1,showOnlyText:!1,showGuide:!0,showBackgroundMg:!0,showFixedGeo:!0,showGiantDecorativeText:!0,showBackgroundDecor:!0,enableTransitions:!0,outerFrameMode:"full",textureResolution:1.5,postProcessEnabled:!1,postProcessGrain:.2,postProcessContrast:0,postProcessRgbShift:0,postProcessHalftone:0,postProcessVignette:.85,postProcessLensDistortion:.3,postProcessLensDispersion:.6},Fi=16,pr={align:"free",verticalAlign:"bottom",scale:.7,opacity:1},$n={render:{scale:"global",antialias:"global"},cameraIntensity:1,glyphMotion:1,wholeLineLyrics:!1,glyphSettleStretch:.5,depthOfField:1,depthPan:1,glyphDepth:1,colorMode:"duo",showBlocks:!0,showDecor:!0,showCornerMarks:!0,textInversion:!0,layerImages:[],layerImageDepth:"back",layerImageFrequency:.6,enableTransitions:!0,textureResolution:1.5,postProcessEnabled:!0,postProcessTextureCompression:!1,postProcessGrain:.2,postProcessContrast:0,postProcessRgbShift:0,postProcessVignette:.85,postProcessLensDistortion:.3},eo={render:{scale:"global",antialias:"global"},lightIntensity:1,audioResponse:1,fogDensity:1,darkField:.75,moteAmount:1,bloom:1,textBloom:1,unlitOpacity:.22,windowNeighbors:2,decay:1,echo:1,fogOctaves:5,lineArt:!0,frontBokeh:!0,trails:!0,hideTrails:!1,seamlessTransitions:!0,overlayFrame:!0,textOnly:!1,keywordColors:!0,themeIcons:!0,themeColorMix:.3,renderQuality:"full"},Ti={enabled:!0,mode:"clouds",strands:!0,blobs:!0,ribbons:!0,rings:!0},to=96,ro=1536,Oi=24,no=4,Rr=48,Ri=2,oo=1,Ir=4,Ii=1,Di=.65,Li=1.6,ao=Di,io=Li,so=.1,uo=1.5,ne={render:{scale:"global",antialias:"global"},cameraSpeed:1,motionAmount:1,audioReactivity:1,geometryVisibility:Ti,particleDensity:576,particleScale:1,particleGlowEnabled:!0,particleGlowIntensity:.65,showParticles:!0,backgroundParticleCircumference:28,backgroundParticleRadial:2,glowEnabled:!0,glowIntensity:1,soulEnabled:!0,soulIntensity:1,soulActiveEnabled:!1,gradientEnabled:!1,gradientIntensity:1,keywordColoringEnabled:!0},Dr=["auto","always","hidden"],ae={backgroundSource:"cover-derived",backgroundLayout:"full-overlay",backgroundBlurPx:6,backgroundOverlayOpacity:.74,backgroundGrayscale:0,backgroundSaturation:1.05,backgroundWash:.34,backgroundHalfPaneOffsetX:0,backgroundWashColorMode:"theme",backgroundWashCustomColor:"#8fb7ff",backgroundDriftEnabled:!0,backgroundDriftStrength:.5,backgroundStreaksEnabled:!0},q={imageSource:"cover-derived",effect:"dithering",ditheringType:"8x8",size:3,colorSteps:4,originalColors:!1,inverted:!1,flutedGlassSize:.5,flutedGlassDistortion:.5,flutedGlassBlur:.08,paperTextureContrast:.32,paperTextureRoughness:.42,paperTextureFiber:.3,halftoneDotsSize:.5,halftoneDotsRadius:1.25,halftoneDotsContrast:.4,halftoneDotsOriginalColors:!1,halftoneDotsInverted:!1,lensDistortionSpread:.45,lensDistortionBulge:.3,lensDistortionDispersion:.65,asciiScale:2.5,asciiMotion:.1,asciiOriginalColors:!0,asciiInverted:!1,overlayEnabled:!0,overlayOpacity:.35},Se={displayMode:"both",colorSource:"cover-theme",dynamicOnlyInPlayer:!0,enhancedBeatResponse:!0,ditheringSpeed:.1,ditheringAudioSpeed:1.2,ditheringSize:2.5,ditheringOpacity:.55,meshSpeed:.3,meshAudioSpeed:2,meshDistortion:.8,meshSwirl:.1,overlayEnabled:!0,overlayOpacity:.35},Lr={blank:!1},Ke={render:{scale:"global",antialias:"global"},keywordColoringEnabled:!0,showDescription:!0,descriptionVisibility:"auto",showAudioVisualization:!0,audioStyle:"bar",fontScale:1.2,portraitSource:"cover",portraitOffsetX:0,portraitStyle:"square",showPortraitDragHanger:!0,portraitHangerVisibility:"auto",mirrorLayout:!1,customDescription:""}}}),w,T,he,P,ye,Pr,de=R({"folia/src/components/visualizer/tuningDefinition.ts"(){w=(e,t,r)=>r===void 0?{type:"number",min:e,max:t}:{type:"number",min:e,max:t,step:r},T={type:"boolean"},he=e=>({type:"choice",options:e}),P=(e,t,r,n)=>typeof e=="number"&&Number.isFinite(e)?Math.min(n,Math.max(r,e)):t,ye=e=>({...e,read:t=>t?.[e.mode]??e.defaults}),Pr=e=>e}}),Ee,Q,Ge,Df,Ur,Lf,Pf,kt,Ye,it,Uf,zf,Vf,Gf,Ae,Wf,ce,_e,Hf,z,$,Je,st,Qf,Kf,Yf,Pi,jf,lo,Xf,Jf,qf,Zf,$f,ed,td,rd,K=R({"src/client/vendor/react-shim.js"(){Ee=globalThis.__MP_REACT__||{},Q=typeof Ee.memo=="function"&&typeof Ee.forwardRef=="function"?Ee:Object.assign({},Ee,{memo:typeof Ee.memo=="function"?Ee.memo:e=>e,forwardRef:typeof Ee.forwardRef=="function"?Ee.forwardRef:e=>e,createContext:typeof Ee.createContext=="function"?Ee.createContext:e=>({Provider:t=>t.children,Consumer:()=>null,_currentValue:e}),useContext:typeof Ee.useContext=="function"?Ee.useContext:()=>null,lazy:typeof Ee.lazy=="function"?Ee.lazy:()=>()=>null,Suspense:Ee.Suspense||(e=>e&&e.children||null)}),Ge=Q,Df=Q.Children,Ur=Q.createElement,Lf=Q.cloneElement,Pf=Q.isValidElement,kt=Q.createContext,Ye=Q.forwardRef,it=Q.memo,Uf=Q.Component,zf=Q.Fragment,Vf=Q.StrictMode,Gf=Q.Activity,Ae=Q.useState,Wf=Q.useReducer,ce=Q.useEffect,_e=Q.useLayoutEffect||Q.useEffect,Hf=Q.useInsertionEffect||Q.useLayoutEffect||Q.useEffect,z=Q.useRef,$=Q.useMemo,Je=Q.useCallback,st=Q.useContext,Qf=Q.useId||(()=>""),Kf=Q.useImperativeHandle,Yf=Q.useDebugValue||(()=>{}),Pi=Q.useSyncExternalStore||(()=>{}),jf=Q.useTransition||(()=>[!1,e=>e()]),lo=Q.useDeferredValue||(e=>e),Xf=Q.startTransition||(e=>e()),Jf=Q.useOptimistic||(e=>e),qf=Q.use,Zf=Q.createRef,$f=Q.Suspense,ed=Q.lazy,td=Q.PureComponent,rd=Q.version}}),zr,Ui,zi,ke,We=R({"folia/src/utils/lyricRenderQuality.ts"(){zr=[.5,.75,1,1.5,2],Ui={scale:"global",antialias:"global"},zi=e=>zr.includes(e),ke=e=>{const t=e&&typeof e=="object"?e:{};return{scale:zi(t.scale)?t.scale:"global",antialias:t.antialias==="on"||t.antialias==="off"?t.antialias:"global"}}}}),Vi={};j(Vi,{default:()=>Gi});var Gi,nd=R({"folia/src/components/visualizer/cadenza/tuning.ts"(){ie(),We(),de(),Gi=ye({mode:"cadenza",defaults:jn,settingsKey:"cadenzaTuning",settingsSetterKey:"handleSetCadenzaTuning",settingsResetterKey:"handleResetCadenzaTuning",storage:{key:"cadenza_tuning",olderKeys:["cadenze_tuning"],read:e=>({...jn,...e,beamIntensity:0,render:ke(e.render),handwriting:e.handwriting===!0}),merge:(e,t)=>({...e,...t,beamIntensity:0,render:ke(t.render??e.render),handwriting:typeof t.handwriting=="boolean"?t.handwriting:e.handwriting===!0}),resetNotice:"notifications.cadenzaReset",reset:(e,t)=>({...e,render:t.render,handwriting:t.handwriting})},apply:(e,t)=>({...e,cadenzaTuning:t})})}}),Wi,Ht,Hi=R({"folia/src/i18n/config.ts"(){Wi={language:"zh",t:(e,t)=>typeof t=="string"?t:e,changeLanguage:async()=>{}},Ht=Wi}}),Vr,Qi=R({"folia/src/stores/useStatusMessageStore.ts"(){Vr=e=>{}}}),vr,Qt,Ki=R({"folia/src/stores/useVisualizerAssetStore.ts"(){vr={cappellaAvatars:[],cappellaEmoji:[],cappellaEmojiPack:null,cappellaCustomAvatarImages:[],cappellaCustomEmojiImages:[],isLoadingCappellaCustomAvatarPack:!1,isLoadingCappellaCustomEmojiPack:!1,monetPortraitImage:null,isLoadingMonetPortraitImage:!1,storedMonetPortraitImage:null,temperaLayerImageAssets:[]},Qt=e=>{const t=typeof window<"u"?window.__mpVisualizerAssets:null,r=t?{...vr,...t}:vr;return typeof e=="function"?e(r):r},Qt.setState=e=>{Object.assign(vr,e)},Qt.getState=()=>vr}}),Yi,od=R({"src/folia-adapters/components/visualizer/cappella/customPacks.ts"(){Yi=()=>({})}}),ji={};j(ji,{default:()=>Xi,resolveStoredCappellaTuning:()=>fo});var co,fo,go,Xi,ad=R({"folia/src/components/visualizer/cappella/tuning.ts"(){Hi(),Qi(),Ki(),ie(),de(),od(),co=e=>e==="builtin"||e==="color"||e==="cover"||e==="custom"?e:Or.avatarSource,fo=e=>({showEmoMessages:e.showEmoMessages??Or.showEmoMessages,emojiPackSource:e.emojiPackSource==="custom"?"custom":"builtin",avatarSource:co(e.avatarSource)}),go=e=>e.emojiPackSource==="custom"&&Qt.getState().storedCappellaEmojiPack.length===0,Xi=ye({mode:"cappella",defaults:Or,modKeys:{showEmoMessages:T,avatarSource:he(["cover","builtin","color"])},settingsKey:"cappellaTuning",settingsSetterKey:"handleSetCappellaTuning",settingsResetterKey:"handleResetCappellaTuning",storage:{key:"cappella_tuning",read:fo,merge:(e,t)=>({showEmoMessages:t.showEmoMessages??e.showEmoMessages,emojiPackSource:go(t)?"builtin":t.emojiPackSource??e.emojiPackSource,avatarSource:co(t.avatarSource??e.avatarSource)}),onChange:e=>{go(e)&&Vr({type:"info",text:Ht.t("notifications.uploadEmojiFirst")})},resetNotice:"notifications.cappellaReset",actions:Yi},apply:(e,t)=>({...e,cappellaTuning:t})})}}),Ji={};j(Ji,{CLADDAGH_POSITION_LIMIT_PERCENT:()=>pt,default:()=>ts});var Ft,qi,Zi,$i,mo,pt,ho,es,po,ts,id=R({"folia/src/components/visualizer/claddagh/tuning.ts"(){ie(),de(),Ft=(e,t)=>(r,n)=>{const o=typeof r=="number"?r:parseFloat(r);return Number.isFinite(o)?Math.min(t,Math.max(e,o)):n},qi=Ft(0,1.5),Zi=Ft(.5,1.5),$i=Ft(0,60),mo=Ft(-5,20),pt=40,ho=Ft(-pt,pt),es=Ft(.5,2),po=(e,t)=>({focusScaleRatio:qi(e.focusScaleRatio??t.focusScaleRatio,t.focusScaleRatio),radiusScale:Zi(e.radiusScale??t.radiusScale,t.radiusScale),ellipseTiltDeg:$i(e.ellipseTiltDeg??t.ellipseTiltDeg,t.ellipseTiltDeg),showAxisLine:typeof e.showAxisLine=="boolean"?e.showAxisLine:t.showAxisLine,letterSpacingOffset:mo(e.letterSpacingOffset??t.letterSpacingOffset,t.letterSpacingOffset),positionX:ho(e.positionX??t.positionX,t.positionX??0),positionY:ho(e.positionY??t.positionY,t.positionY??0),showTranslation:typeof e.showTranslation=="boolean"?e.showTranslation:t.showTranslation??!1,translationScale:es(e.translationScale??t.translationScale,t.translationScale??1),translationLetterSpacingOffset:mo(e.translationLetterSpacingOffset??t.translationLetterSpacingOffset,t.translationLetterSpacingOffset??0)}),ts=ye({mode:"claddagh",defaults:Jn,modKeys:{focusScaleRatio:w(0,1.5),radiusScale:w(.5,1.5),ellipseTiltDeg:w(0,60),showAxisLine:T,letterSpacingOffset:w(-5,20),positionX:w(-pt,pt),positionY:w(-pt,pt),showTranslation:T,translationScale:w(.5,2),translationLetterSpacingOffset:w(-5,20)},settingsKey:"claddaghTuning",settingsSetterKey:"handleSetCladdaghTuning",settingsResetterKey:"handleResetCladdaghTuning",storage:{key:"claddagh_tuning",read:e=>po(e,Jn),merge:(e,t)=>po(t,e),resetNotice:"notifications.claddaghReset"},apply:(e,t)=>({...e,claddaghTuning:t})})}}),rs={};j(rs,{default:()=>ns});var Sr,yr,ns,sd=R({"folia/src/components/visualizer/classic/tuning.ts"(){ie(),de(),Sr=(e,t)=>Number.isFinite(e)?Math.min(2,Math.max(0,e)):t,yr=ht.wordSpacing??.7,ns=ye({mode:"classic",defaults:ht,modKeys:{enableWordRotation:T,useLegacyLayout:T,breathingFloatMultiplier:w(0,2),wordSpacing:w(0,2),avoidOverlap:T},settingsKey:"classicTuning",settingsSetterKey:"handleSetClassicTuning",settingsResetterKey:"handleResetClassicTuning",storage:{key:"classic_tuning",read:e=>({enableWordRotation:e.enableWordRotation??ht.enableWordRotation,breathingFloatMultiplier:Sr(e.breathingFloatMultiplier??ht.breathingFloatMultiplier,ht.breathingFloatMultiplier),useLegacyLayout:e.useLegacyLayout??ht.useLegacyLayout,wordSpacing:Sr(e.wordSpacing??yr,yr),avoidOverlap:e.avoidOverlap??ht.avoidOverlap,handwriting:e.handwriting===!0}),merge:(e,t)=>({enableWordRotation:t.enableWordRotation??e.enableWordRotation,breathingFloatMultiplier:Sr(t.breathingFloatMultiplier??e.breathingFloatMultiplier,e.breathingFloatMultiplier),useLegacyLayout:t.useLegacyLayout??e.useLegacyLayout,wordSpacing:Sr(t.wordSpacing??e.wordSpacing??yr,e.wordSpacing??yr),avoidOverlap:t.avoidOverlap??e.avoidOverlap,handwriting:typeof t.handwriting=="boolean"?t.handwriting:e.handwriting===!0}),resetNotice:"notifications.classicReset"},apply:(e,t)=>({...e,classicTuning:t})})}}),ud,ld=R({"folia/src/components/visualizer/diorama/cameraPath.ts"(){ie(),ud=Math.PI/180}}),os,as,is,cd,ss,us,fd=R({"folia/src/components/visualizer/diorama/dioramaMoteField.ts"(){ie(),ld(),os=2,as=5,is=os+as+1,cd=is*Rr*Ir,ss=e=>Math.round(Math.min(Rr,Math.max(no,Number.isFinite(e)?e:ne.backgroundParticleCircumference))),us=e=>Math.round(Math.min(Ir,Math.max(oo,Number.isFinite(e)?e:ne.backgroundParticleRadial)))}}),ls={};j(ls,{default:()=>cs,resolveStoredDioramaTuning:()=>Gr});var Gr,cs,dd=R({"folia/src/components/visualizer/diorama/tuning.ts"(){ie(),We(),de(),fd(),Gr=e=>({cameraSpeed:Math.min(1.85,Math.max(.55,e.cameraSpeed??ne.cameraSpeed)),motionAmount:Math.min(1.6,Math.max(.4,e.motionAmount??ne.motionAmount)),audioReactivity:Math.min(1.5,Math.max(0,e.audioReactivity??ne.audioReactivity)),geometryVisibility:{enabled:e.geometryVisibility?.enabled??ne.geometryVisibility.enabled,mode:e.geometryVisibility?.mode??ne.geometryVisibility.mode,strands:e.geometryVisibility?.strands??ne.geometryVisibility.strands,blobs:e.geometryVisibility?.blobs??ne.geometryVisibility.blobs,ribbons:e.geometryVisibility?.ribbons??ne.geometryVisibility.ribbons,rings:e.geometryVisibility?.rings??ne.geometryVisibility.rings},particleDensity:Math.round(Math.min(ro,Math.max(to,e.particleDensity??ne.particleDensity))),particleScale:Math.min(io,Math.max(ao,e.particleScale??ne.particleScale)),particleGlowEnabled:e.particleGlowEnabled??ne.particleGlowEnabled,particleGlowIntensity:Math.min(uo,Math.max(so,e.particleGlowIntensity??ne.particleGlowIntensity)),showParticles:e.showParticles??ne.showParticles,backgroundParticleCircumference:ss(e.backgroundParticleCircumference??ne.backgroundParticleCircumference),backgroundParticleRadial:us(e.backgroundParticleRadial??ne.backgroundParticleRadial),glowEnabled:e.glowEnabled??ne.glowEnabled,glowIntensity:Math.min(1.5,Math.max(.1,e.glowIntensity??ne.glowIntensity)),soulEnabled:e.soulEnabled??ne.soulEnabled,soulIntensity:Math.min(1.5,Math.max(.1,e.soulIntensity??ne.soulIntensity)),soulActiveEnabled:e.soulActiveEnabled??ne.soulActiveEnabled,gradientEnabled:e.gradientEnabled??ne.gradientEnabled,gradientIntensity:Math.min(1.5,Math.max(.1,e.gradientIntensity??ne.gradientIntensity)),keywordColoringEnabled:e.keywordColoringEnabled??ne.keywordColoringEnabled,render:ke(e.render)}),cs=ye({mode:"diorama",defaults:ne,modKeys:{cameraSpeed:w(.55,1.85),motionAmount:w(.4,1.6),audioReactivity:w(0,1.5),particleDensity:w(to,ro,Oi),particleScale:w(ao,io),particleGlowEnabled:T,particleGlowIntensity:w(so,uo),showParticles:T,backgroundParticleCircumference:w(no,Rr,Ri),backgroundParticleRadial:w(oo,Ir,Ii),glowEnabled:T,glowIntensity:w(.1,1.5),soulEnabled:T,soulIntensity:w(.1,1.5),soulActiveEnabled:T,gradientEnabled:T,gradientIntensity:w(.1,1.5),keywordColoringEnabled:T},settingsKey:"dioramaTuning",settingsSetterKey:"handleSetDioramaTuning",settingsResetterKey:"handleResetDioramaTuning",storage:{key:"diorama_tuning",read:Gr,merge:(e,t)=>Gr({...e,...t,geometryVisibility:t.geometryVisibility?{...e.geometryVisibility,...t.geometryVisibility}:e.geometryVisibility}),resetNotice:"notifications.dioramaReset"},apply:(e,t)=>({...e,dioramaTuning:t})})}}),fs={};j(fs,{default:()=>ds});var Kt,vo,So,yo,Ao,bo,Co,ds,gd=R({"folia/src/components/visualizer/fume/tuning.ts"(){ie(),We(),de(),Kt=(e,t)=>(r,n)=>Number.isFinite(r)?Math.min(t,Math.max(e,r)):n,vo=Kt(.55,1.85),So=Kt(0,1.8),yo=Kt(0,1),Ao=Kt(.82,1.32),bo=Kt(0,1),Co=e=>e==="stepped"||e==="smooth"?e:Be.cameraTrackingMode,ds=ye({mode:"fume",defaults:Be,modKeys:{hidePrintSymbols:T,disableGeometricBackground:T,backgroundObjectOpacity:w(0,1),textHoldRatio:w(0,1),cameraSpeed:w(.55,1.85),cameraTrackingMode:he(["stepped","smooth"]),glowIntensity:w(0,1.8),heroScale:w(.82,1.32)},settingsKey:"fumeTuning",settingsSetterKey:"handleSetFumeTuning",settingsResetterKey:"handleResetFumeTuning",storage:{key:"fume_tuning",read:e=>{const t=e.textHoldStyle==="dimmed"?.5:Be.textHoldRatio;return{hidePrintSymbols:e.hidePrintSymbols??Be.hidePrintSymbols,disableGeometricBackground:e.disableGeometricBackground??Be.disableGeometricBackground,backgroundObjectOpacity:yo(e.backgroundObjectOpacity??Be.backgroundObjectOpacity,Be.backgroundObjectOpacity),textHoldRatio:bo(e.textHoldRatio??t,Be.textHoldRatio),cameraTrackingMode:Co(e.cameraTrackingMode),cameraSpeed:vo(e.cameraSpeed??Be.cameraSpeed,Be.cameraSpeed),glowIntensity:So(e.glowIntensity??Be.glowIntensity,Be.glowIntensity),heroScale:Ao(e.heroScale??Be.heroScale,Be.heroScale),render:ke(e.render),handwriting:e.handwriting===!0}},merge:(e,t)=>({hidePrintSymbols:t.hidePrintSymbols??e.hidePrintSymbols,disableGeometricBackground:t.disableGeometricBackground??e.disableGeometricBackground,backgroundObjectOpacity:yo(t.backgroundObjectOpacity??e.backgroundObjectOpacity,e.backgroundObjectOpacity),textHoldRatio:bo(t.textHoldRatio??e.textHoldRatio,e.textHoldRatio),cameraTrackingMode:Co(t.cameraTrackingMode??e.cameraTrackingMode),cameraSpeed:vo(t.cameraSpeed??e.cameraSpeed,e.cameraSpeed),glowIntensity:So(t.glowIntensity??e.glowIntensity,e.glowIntensity),heroScale:Ao(t.heroScale??e.heroScale,e.heroScale),render:ke(t.render??e.render),handwriting:typeof t.handwriting=="boolean"?t.handwriting:e.handwriting}),resetNotice:"notifications.fumeReset"},apply:(e,t)=>({...e,fumeTuning:t})})}}),md=R({"folia/src/components/visualizer/pixi/pixiTextureBudget.ts"(){}}),Wr,gs=R({"folia/src/components/visualizer/hanabi/types.ts"(){Wr={render:{scale:"global",antialias:"global"},colorMode:"mixed",sparkAmount:1,ornamentAmount:1,textMotion:1,blockOpacity:1,riseSpeed:1,spin:1,ambient:1,glow:1,bloom:.8,chorusBloom:1.3,launches:!0,overlayFrame:!0,textOnly:!1,sky:.85,collage:1,renderQuality:"full"}}}),ms,hs,xo,hd=R({"folia/src/components/visualizer/hanabi/hanabiTuning.ts"(){We(),md(),de(),gs(),ms=["theme","vivid","mixed"],hs=["full","balanced","low"],xo=e=>{const t={...Wr,...e&&typeof e=="object"?e:{}},r=Wr;return{render:ke(t.render),colorMode:ms.includes(t.colorMode)?t.colorMode:r.colorMode,sparkAmount:P(t.sparkAmount,r.sparkAmount,0,2),ornamentAmount:P(t.ornamentAmount,r.ornamentAmount,0,2),textMotion:P(t.textMotion,r.textMotion,0,2),blockOpacity:P(t.blockOpacity,r.blockOpacity,0,1),riseSpeed:P(t.riseSpeed,r.riseSpeed,0,2),spin:P(t.spin,r.spin,0,2),ambient:P(t.ambient,r.ambient,0,2),glow:P(t.glow,r.glow,0,2),bloom:P(t.bloom,r.bloom,0,2),chorusBloom:P(t.chorusBloom,r.chorusBloom,0,2),launches:t.launches!==!1,overlayFrame:t.overlayFrame!==!1,textOnly:t.textOnly===!0,sky:P(t.sky,r.sky,0,1),collage:P(t.collage,r.collage,0,2),renderQuality:hs.includes(t.renderQuality)?t.renderQuality:r.renderQuality}}}}),ps={};j(ps,{default:()=>vs});var vs,pd=R({"folia/src/components/visualizer/hanabi/tuning.ts"(){de(),hd(),gs(),vs=ye({mode:"hanabi",defaults:Wr,modKeys:{colorMode:he(["theme","vivid","mixed"]),sparkAmount:w(0,2),ornamentAmount:w(0,2),textMotion:w(0,2),blockOpacity:w(0,1),riseSpeed:w(0,2),spin:w(0,2),ambient:w(0,2),glow:w(0,2),bloom:w(0,2),chorusBloom:w(0,2),launches:T,overlayFrame:T,textOnly:T,sky:w(0,1),collage:w(0,2)},settingsKey:"hanabiTuning",settingsSetterKey:"handleSetHanabiTuning",settingsResetterKey:"handleResetHanabiTuning",storage:{key:"hanabi_tuning",read:xo,merge:(e,t)=>xo({...e,...t}),resetNotice:"notifications.hanabiReset"}})}}),De,qe,Ss,Eo,vd=R({"folia/src/utils/lumiereTuning.ts"(){ie(),We(),De=(e,t,r,n)=>typeof e=="number"&&Number.isFinite(e)?Math.min(n,Math.max(r,e)):t,qe=(e,t)=>typeof e=="boolean"?e:t,Ss=["full","balanced","low"],Eo=e=>{const t=e&&typeof e=="object"?e:{},r=eo,n=De(t.fogOctaves,r.fogOctaves,2,6);return{render:ke(t.render),lightIntensity:De(t.lightIntensity,r.lightIntensity,.3,2),audioResponse:De(t.audioResponse,r.audioResponse,0,2),fogDensity:De(t.fogDensity,r.fogDensity,0,2),darkField:De(t.darkField,r.darkField,0,1),moteAmount:De(t.moteAmount,r.moteAmount,0,2),bloom:De(t.bloom,r.bloom,0,2),textBloom:De(t.textBloom,r.textBloom,0,2),unlitOpacity:De(t.unlitOpacity,r.unlitOpacity,.05,.6),windowNeighbors:t.windowNeighbors===1||t.windowNeighbors===2?t.windowNeighbors:r.windowNeighbors,decay:De(t.decay,r.decay,0,2),echo:De(t.echo,r.echo,0,2),fogOctaves:Math.round(n),lineArt:qe(t.lineArt,r.lineArt),frontBokeh:qe(t.frontBokeh,r.frontBokeh),trails:qe(t.trails,r.trails),hideTrails:qe(t.hideTrails,r.hideTrails),seamlessTransitions:qe(t.seamlessTransitions,r.seamlessTransitions),overlayFrame:qe(t.overlayFrame,r.overlayFrame),textOnly:qe(t.textOnly,r.textOnly),keywordColors:qe(t.keywordColors,r.keywordColors),themeIcons:qe(t.themeIcons,r.themeIcons),themeColorMix:De(t.themeColorMix,r.themeColorMix,0,1),renderQuality:Ss.includes(t.renderQuality)?t.renderQuality:r.renderQuality}}}}),ys={};j(ys,{default:()=>As});var As,Sd=R({"folia/src/components/visualizer/lumiere/tuning.ts"(){ie(),vd(),de(),As=ye({mode:"lumiere",defaults:eo,modKeys:{lightIntensity:w(.3,2),audioResponse:w(0,2),fogDensity:w(0,2),darkField:w(0,1),moteAmount:w(0,2),bloom:w(0,2),textBloom:w(0,2),unlitOpacity:w(.05,.6),windowNeighbors:w(1,2,1),decay:w(0,2),echo:w(0,2),lineArt:T,frontBokeh:T,trails:T,hideTrails:T,seamlessTransitions:T,overlayFrame:T,textOnly:T,keywordColors:T,themeIcons:T,themeColorMix:w(0,1)},settingsKey:"lumiereTuning",settingsSetterKey:"handleSetLumiereTuning",settingsResetterKey:"handleResetLumiereTuning",storage:{key:"lumiere_tuning",read:Eo,merge:(e,t)=>Eo({...e,...t}),resetNotice:"notifications.lumiereReset"},apply:(e,t)=>({...e,lumiereTuning:t})})}}),yd=R({"folia/src/components/visualizer/visualizerSeedHash.ts"(){}}),Hr,_o,wo,Mo,No,Bo,Le,Ar,bs,Cs,vt,ko,Qr,xs,Fo,br,To,Kr,Es=R({"folia/src/components/visualizer/machi/types.ts"(){Hr=["konbini","station","kowloon"],_o=["auto","day","dusk","night"],wo=["auto","clear","rain","snow","fog"],Mo=["default","custom"],No=["center","lyrics","manual"],Bo={azimuth:{min:-75,max:75},elevation:{min:-12,max:40},zoom:{min:.5,max:2.8},panX:{min:-5,max:5},panZ:{min:-5,max:5}},Le={aperture:{min:1.4,max:16},dof:{min:0,max:2},dofRange:{min:.3,max:3},tiltShift:{min:0,max:1},focusOffset:{min:-10,max:10}},Ar={min:.25,max:3},bs=[1,.75,.5],Cs=["off","fxaa","smaa","ssaa"],vt="global",ko=["off","low","high"],Qr=2,xs={high:{renderScale:vt,antialias:vt,shadows:"high",reflections:"high",glow:!0},balanced:{renderScale:vt,antialias:"fxaa",shadows:"low",reflections:"low",glow:!0},low:{renderScale:.75,antialias:"off",shadows:"off",reflections:"off",glow:!1}},Fo={...xs.high,adaptive:!0,revision:Qr},br={azimuth:0,elevation:0,zoom:1,panX:0,panZ:0},To={konbini:br,station:br,kowloon:br},Kr={scene:"auto",timeOfDay:"auto",weather:"auto",camera:"default",views:To,motion:!1,motionSpeed:1,aperture:8,dof:1,dofRange:1,tiltShift:.3,focus:"center",focusOffset:0,simulatedBeat:!0,quality:Fo}}}),_s,ws,Ms,Ns,Oo,Ad=R({"folia/src/components/visualizer/machi/machiTuning.ts"(){de(),yd(),Es(),_s=["auto",...Hr],ws=e=>{const t=e&&typeof e=="object"?e:{},r=n=>P(t[n],br[n],Bo[n].min,Bo[n].max);return{azimuth:r("azimuth"),elevation:r("elevation"),zoom:r("zoom"),panX:r("panX"),panZ:r("panZ")}},Ms=(e,t)=>{const r=e&&typeof e=="object"?e:null;return!r&&t===void 0?To:Object.fromEntries(Hr.map(n=>[n,ws(r?r[n]:t)]))},Ns=e=>{const t=e&&typeof e=="object"?e:{},r=Fo,n=(a,i,s)=>a.includes(i)?i:s,o=t.revision!==Qr;return{renderScale:o&&t.renderScale===1?vt:n([vt,...bs],t.renderScale,r.renderScale),antialias:o&&t.antialias==="smaa"?vt:n([vt,...Cs],t.antialias,r.antialias),shadows:n(ko,t.shadows,r.shadows),reflections:n(ko,t.reflections,r.reflections),glow:typeof t.glow=="boolean"?t.glow:r.glow,adaptive:typeof t.adaptive=="boolean"?t.adaptive:r.adaptive,revision:Qr}},Oo=e=>{const t=e&&typeof e=="object"?e:{},r={...Kr,...t},n=Kr,o=a=>P(r[a],n[a],Le[a].min,Le[a].max);return{scene:_s.includes(r.scene)?r.scene:n.scene,timeOfDay:_o.includes(r.timeOfDay)?r.timeOfDay:n.timeOfDay,weather:wo.includes(r.weather)?r.weather:n.weather,camera:Mo.includes(r.camera)?r.camera:n.camera,views:Ms(t.views,t.view),motion:typeof r.motion=="boolean"?r.motion:n.motion,motionSpeed:P(r.motionSpeed,n.motionSpeed,Ar.min,Ar.max),aperture:o("aperture"),dof:o("dof"),dofRange:o("dofRange"),tiltShift:o("tiltShift"),focus:No.includes(r.focus)?r.focus:n.focus,focusOffset:o("focusOffset"),simulatedBeat:typeof r.simulatedBeat=="boolean"?r.simulatedBeat:n.simulatedBeat,quality:Ns(r.quality)}}}}),Bs={};j(Bs,{default:()=>ks});var ks,bd=R({"folia/src/components/visualizer/machi/tuning.ts"(){de(),Ad(),Es(),ks=ye({mode:"machi",defaults:Kr,modKeys:{scene:he(["auto",...Hr]),timeOfDay:he(_o),weather:he(wo),camera:he(Mo),motion:T,motionSpeed:w(Ar.min,Ar.max),aperture:w(Le.aperture.min,Le.aperture.max),dof:w(Le.dof.min,Le.dof.max),dofRange:w(Le.dofRange.min,Le.dofRange.max),tiltShift:w(Le.tiltShift.min,Le.tiltShift.max),focus:he(No),focusOffset:w(Le.focusOffset.min,Le.focusOffset.max),simulatedBeat:T},settingsKey:"machiTuning",settingsSetterKey:"handleSetMachiTuning",settingsResetterKey:"handleResetMachiTuning",storage:{key:"machi_tuning",read:Oo,merge:(e,t)=>Oo({...e,...t}),resetNotice:"notifications.machiReset"}})}}),Cr,Fs,Ro,Cd=R({"folia/src/components/visualizer/metaphor/types.ts"(){We(),Cr={cutPace:{min:.4,max:2},cameraMotion:{min:0,max:2},flow:{min:0,max:2},blobs:{min:0,max:2},halftone:{min:.5,max:2.5},grain:{min:0,max:2}},Fs=["negative","flip","keywordColors","transitions"],Ro={render:Ui,cutPace:1,cameraMotion:1,flow:1,blobs:1,halftone:1,grain:1,negative:!0,flip:!1,keywordColors:!1,transitions:!0}}}),Ts={};j(Ts,{default:()=>Os,normalizeMetaphorTuning:()=>Yr});var Yr,Os,xd=R({"folia/src/components/visualizer/metaphor/tuning.ts"(){We(),de(),Cd(),Yr=e=>{const t=e&&typeof e=="object"?e:{},r=Ro,n=Object.fromEntries(Object.keys(Cr).map(a=>[a,P(t[a],r[a],Cr[a].min,Cr[a].max)])),o=Object.fromEntries(Fs.map(a=>[a,typeof t[a]=="boolean"?t[a]:r[a]]));return{render:ke(t.render),...n,...o}},Os=ye({mode:"metaphor",defaults:Ro,modKeys:{...Object.fromEntries(Object.entries(Cr).map(([e,{min:t,max:r}])=>[e,w(t,r)])),negative:T,flip:T,keywordColors:T,transitions:T},settingsKey:"metaphorTuning",settingsSetterKey:"handleSetMetaphorTuning",settingsResetterKey:"handleResetMetaphorTuning",storage:{key:"metaphor_tuning",read:Yr,merge:(e,t)=>Yr({...e,...t}),resetNotice:"notifications.metaphorReset"}})}}),Rs={};j(Rs,{default:()=>Is,defaults:()=>Yt});var Yt,Io,Is,Ed=R({"folia/src/components/visualizer/miro/tuning.ts"(){de(),Yt={snowNight:!1,swapTranslation:!1,transparent:!1,keywordColors:!0,themeColorMix:1},Io=e=>{const t=e&&typeof e=="object"?e:{};return{snowNight:t.snowNight===!0&&t.transparent!==!0,swapTranslation:t.swapTranslation===!0,transparent:typeof t.transparent=="boolean"?t.transparent:Yt.transparent,keywordColors:typeof t.keywordColors=="boolean"?t.keywordColors:Yt.keywordColors,themeColorMix:P(t.themeColorMix,Yt.themeColorMix,0,1)}},Is=ye({mode:"miro",defaults:Yt,modKeys:{snowNight:T,swapTranslation:T,transparent:T,keywordColors:T,themeColorMix:w(0,1,.01)},settingsKey:"miroTuning",settingsSetterKey:"handleSetMiroTuning",settingsResetterKey:"handleResetMiroTuning",storage:{key:"miro_tuning",read:Io,merge:(e,t)=>Io({...e,...t.snowNight?{transparent:!1}:{},...t})}})}}),Ds,Ls,Ps,Us,_d=R({"folia/src/services/monetPortraitImage.ts"(){Ds=e=>!1,Ls=e=>({id:"",url:""}),Ps=async e=>{},Us=async()=>{}}}),zs,wd=R({"folia/src/components/visualizer/monet/portraitUpload.ts"(){Hi(),_d(),Qi(),Ki(),zs=({held:e,hold:t})=>({handleUploadMonetPortraitImage:async r=>{const n=r[0];if(!n)return{ok:!1,error:Ht.t("notifications.selectImageFile")};if(!Ds(n))return{ok:!1,error:Ht.t("notifications.unsupportedImageFormat")};const o=Ls(n);return await Ps(o),Qt.setState({storedMonetPortraitImage:o}),Vr({type:"success",text:Ht.t("notifications.monetPortraitUpdated")}),{ok:!0}},handleClearMonetPortraitImage:async()=>{await Us();const r=e();r.portraitSource==="custom"&&t({...r,portraitSource:"cover"}),Qt.setState({storedMonetPortraitImage:null,monetPortraitImage:null}),Vr({type:"info",text:Ht.t("notifications.monetPortraitCleared")})}})}}),Vs={};j(Vs,{MONET_CUSTOM_DESCRIPTION_MAX_LENGTH:()=>Do,default:()=>Ks,resolveMonetChromeVisibility:()=>jt,resolveStoredMonetTuning:()=>jr});var Gs,Ws,Hs,jt,Do,Qs,jr,Ks,Md=R({"folia/src/components/visualizer/monet/tuning.ts"(){ie(),We(),de(),wd(),Gs=(e,t)=>Number.isFinite(e)?Math.min(1.5,Math.max(.7,e)):t,Ws=e=>e==="custom"||e==="none"?e:Ke.portraitSource,Hs=e=>Dr.includes(e),jt=(e,t,r="auto")=>t===!1?"hidden":Hs(e)?e:t===!0&&r==="hidden"?"auto":r,Do=120,Qs=e=>typeof e=="string"?e.slice(0,Do):"",jr=e=>{const t=jt(e.descriptionVisibility,e.showDescription),r=jt(e.portraitHangerVisibility,e.showPortraitDragHanger);return{keywordColoringEnabled:e.keywordColoringEnabled??Ke.keywordColoringEnabled,showDescription:t!=="hidden",descriptionVisibility:t,showAudioVisualization:e.showAudioVisualization??Ke.showAudioVisualization,audioStyle:e.audioStyle==="line"?"line":Ke.audioStyle,fontScale:Gs(e.fontScale??Ke.fontScale,Ke.fontScale),portraitSource:Ws(e.portraitSource),portraitOffsetX:typeof e.portraitOffsetX=="number"?Math.min(0,Math.max(-150,e.portraitOffsetX)):Ke.portraitOffsetX??0,portraitStyle:e.portraitStyle==="rectangular"?"rectangular":Ke.portraitStyle,showPortraitDragHanger:r!=="hidden",portraitHangerVisibility:r,mirrorLayout:typeof e.mirrorLayout=="boolean"?e.mirrorLayout:Ke.mirrorLayout??!1,customDescription:Qs(e.customDescription),render:ke(e.render)}},Ks=ye({mode:"monet",defaults:Ke,modKeys:{keywordColoringEnabled:T,showDescription:T,descriptionVisibility:he(Dr),portraitHangerVisibility:he(Dr),showAudioVisualization:T,audioStyle:he(["bar","line"]),fontScale:w(.7,1.5),portraitStyle:he(["square","rectangular"]),mirrorLayout:T},settingsKey:"monetTuning",settingsSetterKey:"handleSetMonetTuning",settingsResetterKey:"handleResetMonetTuning",storage:{key:"monet_tuning",read:jr,merge:(e,t)=>{const r=jt(t.descriptionVisibility,t.showDescription,e.descriptionVisibility),n=jt(t.portraitHangerVisibility,t.showPortraitDragHanger,e.portraitHangerVisibility);return jr({...e,...t,descriptionVisibility:r,showDescription:r!=="hidden",portraitHangerVisibility:n,showPortraitDragHanger:n!=="hidden"})},resetNotice:"notifications.monetReset",actions:zs},apply:(e,t)=>({...e,monetTuning:t,onMonetTuningChange:e.onMonetTuningChange??e.onVisualizerTuningChange})})}}),Ys,js,Lo,Po,Uo,zo,Vo,Xs,Js,Tt,Go,Nd=R({"folia/src/components/visualizer/nebbia/types.ts"(){Ys=["write","fade","breath"],js=["fog","fingers"],Lo=["ribbon","lines2","lines3","cross","pillar","header","badge","columns","orbit"],Po=["spot","buildings","lights","cars","road"],Uo=["slant","straight","off"],zo=["night","snowNight","aquarium","backdrop"],Vo=["rain","dew","snow"],Xs={night:"rain",snowNight:"snow",aquarium:"dew"},Js=24,Tt={jitter:{min:0,max:1.5},warp:{min:0,max:1.5},mist:{min:.2,max:1},hold:{min:0,max:6},refog:{min:.5,max:12},strokeWidth:{min:.04,max:.16},writeSpeed:{min:.4,max:2.5},doodle:{min:0,max:1},busSpeed:{min:0,max:3},neon:{min:0,max:2},spot:{min:0,max:2},spotX:{min:0,max:1},rainHit:{min:0,max:3},rainBig:{min:0,max:2},bump:{min:0,max:2.5},jellies:{min:0,max:Js},jellySize:{min:.5,max:1.8},bubbles:{min:0,max:1},dew:{min:0,max:1.5},dewSize:{min:.5,max:2},dewGlint:{min:0,max:2},snow:{min:0,max:3},snowSize:{min:.5,max:2},snowMelt:{min:.25,max:3},snowGroundMelt:{min:.2,max:3},snowGroundLight:{min:0,max:1}},Go={render:{scale:"global",antialias:"global"},appear:["write","fade"],fade:["fog"],layouts:[...Lo],behind:"night",glass:"rain",scenery:[...Po],rain:"slant",directWrite:!1,credits:!0,jitter:.6,warp:.6,mist:.75,hold:1.2,refog:4,strokeWidth:.09,writeSpeed:1,doodle:.3,busSpeed:1,neon:1,spot:.5,spotX:.8,rainHit:1,rainBig:1,bump:1,jellies:16,jellySize:1,bubbles:.6,dew:1,dewSize:1,dewGlint:1,snow:1,snowSize:1,snowMelt:1,snowGroundMelt:1,snowGroundLight:.55}}}),qs={};j(qs,{default:()=>tu,nebbiaRenderTuning:()=>eu,normalizeNebbiaTuning:()=>Jr});var Xr,Zs,$s,Wo,Jr,eu,tu,Bd=R({"folia/src/components/visualizer/nebbia/tuning.ts"(){We(),de(),Nd(),Xr=(e,t,r)=>{const n=Array.isArray(t)?e.filter(o=>t.includes(o)):[];return n.length?n:[...r]},Zs={auto:["write","fade"],write:["write"],fade:["fade"]},$s={fog:["fog"],fingers:["fingers"],mix:["fog","fingers"]},Wo=(e,t)=>{if(e!==void 0)return ke(e);const r=ke(null);if(t===void 0)return r;const n=P(t,1,.5,2);if(n===1)return r;const o=zr.reduce((a,i)=>Math.abs(i-n)<=Math.abs(a-n)?i:a,zr[0]);return{...r,scale:o}},Jr=e=>{const t=e&&typeof e=="object"?e:{},r=Go,n=Object.fromEntries(Object.keys(Tt).map(s=>[s,P(t[s],r[s],Tt[s].min,Tt[s].max)])),o=t.appear??Zs[String(t.appearMode)],a=t.fade??$s[String(t.fadeMode)],i=zo.find(s=>s===t.behind)??r.behind;return{render:Wo(t.render,t.resolution),appear:Xr(Ys,o,r.appear),fade:Xr(js,a,r.fade),layouts:Xr(Lo,t.layouts,r.layouts),behind:i,glass:Vo.find(s=>s===t.glass)??Xs[i]??r.glass,scenery:Array.isArray(t.scenery)?Po.filter(s=>t.scenery.includes(s)):[...r.scenery],rain:Uo.find(s=>s===t.rain)??r.rain,directWrite:t.directWrite===!0,credits:typeof t.credits=="boolean"?t.credits:r.credits,...n}},eu=e=>e.directWrite?{...e,appear:["write"],fade:["fog"],glass:"rain"}:e,tu=ye({mode:"nebbia",defaults:Go,modKeys:{behind:he(zo),glass:he(Vo),rain:he(Uo),directWrite:T,credits:T,...Object.fromEntries(Object.entries(Tt).map(([e,{min:t,max:r}])=>[e,w(t,r)])),jellies:w(Tt.jellies.min,Tt.jellies.max,1)},settingsKey:"nebbiaTuning",settingsSetterKey:"handleSetNebbiaTuning",settingsResetterKey:"handleResetNebbiaTuning",storage:{key:"nebbia_tuning",read:Jr,merge:(e,t)=>{const r=t.resolution,n=t.render===void 0&&r!==void 0?{...t,render:Wo(void 0,r)}:t;return Jr({...e,...n})},resetNotice:"notifications.nebbiaReset"}})}}),ru={};j(ru,{default:()=>nu});var Ho,Qo,nu,kd=R({"folia/src/components/visualizer/partita/tuning.ts"(){ie(),de(),Ho=(e,t)=>Number.isFinite(e)?Math.min(180,Math.max(0,e)):t,Qo=(e,t)=>{const r=Ho(e.staggerMin??t.staggerMin,t.staggerMin),n=Ho(e.staggerMax??t.staggerMax,t.staggerMax);return{showGuideLines:e.showGuideLines??t.showGuideLines,useSemanticLayout:e.useSemanticLayout??t.useSemanticLayout,staggerMin:Math.min(r,n),staggerMax:Math.max(r,n),avoidOverlap:e.avoidOverlap??t.avoidOverlap,handwriting:typeof e.handwriting=="boolean"?e.handwriting:t.handwriting===!0}},nu=ye({mode:"partita",defaults:Xn,modKeys:{showGuideLines:T,useSemanticLayout:T,staggerMin:w(0,180),staggerMax:w(0,180),avoidOverlap:T},modPatch:(e,t)=>t.staggerMin!==void 0&&t.staggerMax===void 0&&t.staggerMin>e.staggerMax?{...t,staggerMax:t.staggerMin}:t.staggerMax!==void 0&&t.staggerMin===void 0&&t.staggerMax<e.staggerMin?{...t,staggerMin:t.staggerMax}:t,settingsKey:"partitaTuning",settingsSetterKey:"handleSetPartitaTuning",settingsResetterKey:"handleResetPartitaTuning",storage:{key:"partita_tuning",read:e=>Qo(e,Xn),merge:(e,t)=>Qo(t,e),resetNotice:"notifications.partitaReset"},apply:(e,t)=>({...e,partitaTuning:t})})}}),xr,Ko,Yo,jo,Xo,Fd=R({"folia/src/components/visualizer/pendolo/pendoloDialProjection.ts"(){xr=70,Ko=.4,Yo=3,jo=.2,Xo=3}}),ou={};j(ou,{default:()=>au});var Jo,au,Td=R({"folia/src/components/visualizer/pendolo/tuning.ts"(){ie(),We(),Fd(),de(),Jo=(e,t)=>({render:e.render===void 0?t.render??Ve.render:ke(e.render),arcRadius:P(e.arcRadius,t.arcRadius,.25,.8),arcAngleDeg:P(e.arcAngleDeg,t.arcAngleDeg,40,160),wheelCenterX:P(e.wheelCenterX,t.wheelCenterX,-.3,.5),wheelCenterY:P(e.wheelCenterY,t.wheelCenterY,.2,.8),tickSnappiness:P(e.tickSnappiness,t.tickSnappiness,.5,2),activeScale:P(e.activeScale,t.activeScale,1,1.6),showGearDecor:e.showGearDecor==="none"||e.showGearDecor==="subtle"||e.showGearDecor==="full"?e.showGearDecor:t.showGearDecor,showCenterGradient:typeof e.showCenterGradient=="boolean"?e.showCenterGradient:t.showCenterGradient??Ve.showCenterGradient,showCoverOnWatchFace:typeof e.showCoverOnWatchFace=="boolean"?e.showCoverOnWatchFace:t.showCoverOnWatchFace??Ve.showCoverOnWatchFace,enableLineGlow:typeof e.enableLineGlow=="boolean"?e.enableLineGlow:t.enableLineGlow??Ve.enableLineGlow,mirrorLayout:typeof e.mirrorLayout=="boolean"?e.mirrorLayout:t.mirrorLayout??Ve.mirrorLayout,tiltDeg:P(e.tiltDeg,t.tiltDeg??0,-xr,xr),tiltAxisDeg:P(e.tiltAxisDeg,t.tiltAxisDeg??0,-90,90),parallaxDepth:P(e.parallaxDepth,t.parallaxDepth??Ve.parallaxDepth??1,0,2),hubView:typeof e.hubView=="boolean"?e.hubView:t.hubView??Ve.hubView,hubViewHeight:P(e.hubViewHeight,t.hubViewHeight??Ve.hubViewHeight??1.4,Ko,Yo),hubViewBack:P(e.hubViewBack,t.hubViewBack??Ve.hubViewBack??1.2,jo,Xo)}),au=ye({mode:"pendolo",defaults:Ve,modKeys:{wheelCenterX:w(-.2,.4),arcRadius:w(.25,.8),arcAngleDeg:w(40,160),tickSnappiness:w(.5,2),activeScale:w(1,1.6),showGearDecor:he(["none","subtle","full"]),showCenterGradient:T,showCoverOnWatchFace:T,enableLineGlow:T,mirrorLayout:T,tiltDeg:w(-xr,xr),tiltAxisDeg:w(-90,90),parallaxDepth:w(0,2),hubView:T,hubViewHeight:w(Ko,Yo),hubViewBack:w(jo,Xo)},settingsKey:"pendoloTuning",settingsSetterKey:"handleSetPendoloTuning",settingsResetterKey:"handleResetPendoloTuning",storage:{key:"pendolo_tuning",read:e=>Jo(e,Ve),merge:(e,t)=>Jo(t,e),resetNotice:"notifications.pendoloReset"},apply:(e,t)=>({...e,pendoloTuning:t})})}}),iu={};j(iu,{default:()=>su});var ut,qo,su,Od=R({"folia/src/components/visualizer/sonnet/tuning.ts"(){ie(),We(),de(),ut=(e,t)=>typeof e=="boolean"?e:t,qo=(e,t)=>({render:ke({...t.render,...e.render??{}}),cameraIntensity:P(e.cameraIntensity,t.cameraIntensity,0,2),typographyMotion:P(e.typographyMotion,t.typographyMotion,0,2),mgDensity:P(e.mgDensity,t.mgDensity,0,2),showOnlyText:ut(e.showOnlyText,t.showOnlyText),showGuide:ut(e.showGuide,t.showGuide),showBackgroundMg:ut(e.showBackgroundMg,t.showBackgroundMg),showFixedGeo:ut(e.showFixedGeo,t.showFixedGeo),showGiantDecorativeText:ut(e.showGiantDecorativeText,t.showGiantDecorativeText),showBackgroundDecor:ut(e.showBackgroundDecor,t.showBackgroundDecor),enableTransitions:ut(e.enableTransitions,t.enableTransitions),outerFrameMode:e.outerFrameMode==="none"||e.outerFrameMode==="frame"||e.outerFrameMode==="full"?e.outerFrameMode:t.outerFrameMode,textureResolution:P(e.textureResolution,t.textureResolution,.5,4),postProcessEnabled:ut(e.postProcessEnabled,t.postProcessEnabled),postProcessGrain:P(e.postProcessGrain,t.postProcessGrain,0,1),postProcessContrast:P(e.postProcessContrast,t.postProcessContrast,0,1),postProcessRgbShift:P(e.postProcessRgbShift,t.postProcessRgbShift,0,1),postProcessHalftone:P(e.postProcessHalftone,t.postProcessHalftone,0,1),postProcessVignette:P(e.postProcessVignette,t.postProcessVignette,0,2),postProcessLensDistortion:P(e.postProcessLensDistortion,t.postProcessLensDistortion,0,2),postProcessLensDispersion:P(e.postProcessLensDispersion,t.postProcessLensDispersion,0,1)}),su=ye({mode:"sonnet",defaults:Zn,modKeys:{cameraIntensity:w(0,2),typographyMotion:w(0,2),mgDensity:w(0,2),showOnlyText:T,showGuide:T,showBackgroundMg:T,showFixedGeo:T,showGiantDecorativeText:T,showBackgroundDecor:T,enableTransitions:T,outerFrameMode:he(["none","frame","full"]),postProcessEnabled:T,postProcessGrain:w(0,1),postProcessContrast:w(0,1),postProcessRgbShift:w(0,1),postProcessHalftone:w(0,1),postProcessVignette:w(0,2),postProcessLensDistortion:w(0,2),postProcessLensDispersion:w(0,1)},settingsKey:"sonnetTuning",settingsSetterKey:"handleSetSonnetTuning",settingsResetterKey:"handleResetSonnetTuning",storage:{key:"sonnet_tuning",read:e=>qo(e,Zn),merge:(e,t)=>qo(t,e),resetNotice:"notifications.sonnetReset"},apply:(e,t)=>({...e,sonnetTuning:t})})}}),uu={};j(uu,{default:()=>cu,resolveStoredTemperaTuning:()=>$o});var lt,lu,Zo,$o,cu,Rd=R({"folia/src/components/visualizer/tempera/tuning.ts"(){ie(),We(),de(),lt=(e,t)=>typeof e=="boolean"?e:t,lu=e=>Array.isArray(e)?e.flatMap(t=>{if(!t||typeof t!="object")return[];const r=t;if(typeof r.id!="string"||!r.id)return[];const n=r.align,o=r.verticalAlign;return[{id:r.id,name:typeof r.name=="string"?r.name:r.id,align:n==="left"||n==="center"||n==="right"||n==="free"?n:pr.align,verticalAlign:o==="top"||o==="center"||o==="bottom"||o==="free"?o:pr.verticalAlign,scale:P(r.scale,pr.scale,.05,2),opacity:P(r.opacity,pr.opacity,0,1)}]}).slice(0,Fi):[],Zo=(e,t)=>({render:ke({...t.render,...e.render??{}}),cameraIntensity:P(e.cameraIntensity,t.cameraIntensity,0,2),glyphMotion:P(e.glyphMotion,t.glyphMotion,0,2),wholeLineLyrics:lt(e.wholeLineLyrics,t.wholeLineLyrics),glyphSettleStretch:P(e.glyphSettleStretch,t.glyphSettleStretch,0,1),depthOfField:P(e.depthOfField,t.depthOfField,0,2),depthPan:P(e.depthPan,t.depthPan,0,2),glyphDepth:P(e.glyphDepth,t.glyphDepth,0,2),colorMode:e.colorMode==="duo"||e.colorMode==="mono"||e.colorMode==="gradient"?e.colorMode:t.colorMode,textInversion:lt(e.textInversion,t.textInversion),layerImages:e.layerImages?lu(e.layerImages):t.layerImages,layerImageDepth:e.layerImageDepth==="front"||e.layerImageDepth==="back"?e.layerImageDepth:t.layerImageDepth,layerImageFrequency:P(e.layerImageFrequency,t.layerImageFrequency,0,1),showBlocks:lt(e.showBlocks,t.showBlocks),showDecor:lt(e.showDecor,t.showDecor),showCornerMarks:lt(e.showCornerMarks,t.showCornerMarks),enableTransitions:lt(e.enableTransitions,t.enableTransitions),textureResolution:P(e.textureResolution,t.textureResolution,.5,4),postProcessEnabled:lt(e.postProcessEnabled,t.postProcessEnabled),postProcessTextureCompression:lt(e.postProcessTextureCompression,t.postProcessTextureCompression),postProcessGrain:P(e.postProcessGrain,t.postProcessGrain,0,1),postProcessContrast:P(e.postProcessContrast,t.postProcessContrast,0,1),postProcessRgbShift:P(e.postProcessRgbShift,t.postProcessRgbShift,0,1),postProcessVignette:P(e.postProcessVignette,t.postProcessVignette,0,2),postProcessLensDistortion:P(e.postProcessLensDistortion,t.postProcessLensDistortion,0,2)}),$o=e=>Zo(e,$n),cu=ye({mode:"tempera",defaults:$n,modKeys:{cameraIntensity:w(0,2),glyphMotion:w(0,2),wholeLineLyrics:T,glyphSettleStretch:w(0,1),depthOfField:w(0,2),depthPan:w(0,2),glyphDepth:w(0,2),colorMode:he(["duo","mono","gradient"]),showBlocks:T,showDecor:T,showCornerMarks:T,textInversion:T,layerImageDepth:he(["back","front"]),layerImageFrequency:w(0,1),enableTransitions:T,postProcessEnabled:T,postProcessGrain:w(0,1),postProcessContrast:w(0,1),postProcessRgbShift:w(0,1),postProcessVignette:w(0,2),postProcessLensDistortion:w(0,2)},settingsKey:"temperaTuning",settingsSetterKey:"handleSetTemperaTuning",settingsResetterKey:"handleResetTemperaTuning",storage:{key:"tempera_tuning",read:$o,merge:(e,t)=>Zo(t,e),resetNotice:"notifications.temperaReset"},preview:(e,t)=>({...e,textureResolution:t.textureResolution}),apply:(e,t)=>({...e,temperaTuning:t})})}}),fu={};j(fu,{default:()=>du});var ea,du,Id=R({"folia/src/components/visualizer/tilt/tuning.ts"(){ie(),de(),ea=(e,t)=>({splitProbability:Math.min(1,Math.max(0,e.splitProbability??t.splitProbability)),tiltStyleProbability:Math.min(1,Math.max(0,e.tiltStyleProbability??t.tiltStyleProbability)),colorScheme:e.colorScheme??t.colorScheme}),du=ye({mode:"tilt",defaults:qn,modKeys:{splitProbability:w(0,1),tiltStyleProbability:w(0,1),colorScheme:he(["default","swap","accentAll","primaryAll"])},settingsKey:"tiltTuning",settingsSetterKey:"handleSetTiltTuning",settingsResetterKey:"handleResetTiltTuning",storage:{key:"tilt_tuning",read:e=>ea(e,qn),merge:(e,t)=>ea(t,e),resetNotice:"notifications.tiltReset"},apply:(e,t)=>({...e,tiltTuning:t})})}}),gu={};j(gu,{characters:()=>qr,default:()=>pu,defaults:()=>Xt,nextScene:()=>Dd,normalizeCharacter:()=>mu,normalizeScene:()=>hu,sceneChoices:()=>Zr,scenes:()=>St});function mu(e){return qr.find(t=>t===e)??Xt.character}function hu(e){return Zr.find(t=>t===e)??Xt.scene}function Dd(e,t){if(e==="auto")return St[((t??-1)+1)%St.length];const r=St.indexOf(e);return r===St.length-1?"auto":St[r+1]}var qr,St,Zr,Xt,ta,pu,Ld=R({"folia/src/components/visualizer/tune/tuning.ts"(){de(),qr=["original","chatgpt","claude","deepseek","gemini","folia","kimi","glm"],St=["flight","hills","room","snow"],Zr=["auto",...St],Xt={character:"original",scene:"auto",keywordColors:!0},ta=e=>({character:mu(e?.character),scene:hu(e?.scene),keywordColors:typeof e?.keywordColors=="boolean"?e.keywordColors:Xt.keywordColors}),pu=ye({mode:"tune",defaults:Xt,modKeys:{character:he(qr),scene:he(Zr),keywordColors:T},settingsKey:"tuneTuning",settingsSetterKey:"handleSetTuneTuning",settingsResetterKey:"handleResetTuneTuning",storage:{key:"tune_tuning",read:e=>ta(e),merge:(e,t)=>ta({...e,...t}),resetNotice:"notifications.tuneReset"}})}}),vu,Pd=R({"node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/toKebabCase.mjs"(){vu=e=>e?.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}});function Ud(e,t,r=[]){if(t==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:vu(e),size:24,node:t,...r.length>0?{aliases:r}:{}}}var zd=R({"node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/toLucideIconData.mjs"(){Pd()}}),Su,Vd=R({"node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs"(){Su=e=>{let t="",r=!1;for(const n of e){if(n==="-"||n==="_"||n<=" "){r=t.length>0;continue}t.length===0?t+=n.toLowerCase():t+=r?n.toUpperCase():n,r=!1}return t}}}),yu,Gd=R({"node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/toPascalCase.mjs"(){Vd(),yu=e=>{const t=Su(e);return t.charAt(0).toUpperCase()+t.slice(1)}}}),$r,Au=R({"node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/mergeClasses.mjs"(){$r=(...e)=>e.filter((t,r,n)=>!!t&&t.trim()!==""&&n.indexOf(t)===r).join(" ").trim()}}),yt,Wd=R({"node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/shared/src/build/defaultAttributes.mjs"(){yt={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"}}});function ra(e){return e!=null}function Hd(e,t={}){const r=t.attributeNames??{},n=f=>r[f]??f,o=e.size??e.width??yt.width,a=e.size??e.height??yt.height,i=e.aliases?.filter(f=>typeof f=="string"&&f.trim()!=="").map(f=>`lucide-${f}`)??[],s=[...e.name?[`lucide-${e.name}`]:[],...i],u=t.className?.split(" ").filter(Boolean)??[],l=t.includeDefaultClasses===!1?$r(...u):$r("lucide",...s,...u),c=t.absoluteStrokeWidth?Number(t.strokeWidth??yt["stroke-width"])*Number(e.size??e.width??yt.width)/Number(t.size??t.width??yt.width):t.strokeWidth??yt["stroke-width"];return["svg",{...Object.entries(yt).reduce((f,[g,h])=>(f[n(g)]=h,f),{}),..."color"in t&&t.color&&{[n("stroke")]:t.color},..."size"in t&&ra(t.size)&&{[n("width")]:t.size,[n("height")]:t.size},..."width"in t&&ra(t.width)&&{[n("width")]:t.width},..."height"in t&&ra(t.height)&&{[n("height")]:t.height},[n("stroke-width")]:c,...l&&{[n("class")]:l},[n("viewBox")]:`0 0 ${o} ${a}`,...t.hasA11yProp===!1?{[n("aria-hidden")]:"true"}:{},..."attributes"in t&&t.attributes},e.node.map(f=>{const[g,h,m]=f,p=t.nonScalingStroke?{[n("vector-effect")]:"non-scaling-stroke",...h}:h;return m?[g,p,m]:[g,p]})]}var Qd=R({"node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconNode.mjs"(){Wd(),Au()}});function Kd(e,t={}){return Hd(e,{...t,attributeNames:{...t.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}var Yd=R({"node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconForReact.mjs"(){Qd()}}),bu,jd=R({"node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/hasA11yProp.mjs"(){bu=e=>{for(const t in e)if(t.startsWith("aria-")||t==="role"||t==="title")return!0;return!1}}}),Cu,xu,Xd=R({"node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/context.mjs"(){"use strict";"use client";K(),Cu=kt({}),xu=()=>st(Cu)}}),Eu,Jd=R({"node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/Icon.mjs"(){"use strict";"use client";K(),Au(),Yd(),jd(),Xd(),Eu=Ye(({color:e,size:t,width:r,height:n,strokeWidth:o,absoluteStrokeWidth:a,nonScalingStroke:i,className:s="",children:u,iconNode:l=[],icon:c={node:l,aliases:[],size:24},...d},f)=>{const{size:g=24,strokeWidth:h=2,absoluteStrokeWidth:m=!1,nonScalingStroke:p=!1,color:v="currentColor",className:C=""}=xu()??{},x=!!u||bu(d),[E,y,M=[]]=Kd(c,{color:e??v,width:r??t??g,height:n??t??g,strokeWidth:o??h,absoluteStrokeWidth:a??m,nonScalingStroke:i??p,className:$r(C,s),hasA11yProp:x,attributes:d});return Ur(E,{ref:f,...y},[...M.map(([L,B])=>Ur(L,B)),...Array.isArray(u)?u:[u]])})}});function Ze(e,t=[],r=[]){const n=typeof e=="string"?Ud(e,t,r):e,o=Ye(({className:a,...i},s)=>Ur(Eu,{ref:s,icon:n,className:a,...i}));return n.name&&(o.displayName=yu(n.name)),o}var $e=R({"node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/createLucideIcon.mjs"(){K(),zd(),Gd(),Jd()}}),_u={};j(_u,{__iconData:()=>en,default:()=>wu});var en,wu,qd=R({"node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/moon.mjs"(){$e(),en={name:"moon",size:24,node:[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",key:"kfwtm"}]]},en.node,wu=Ze(en)}}),Mu={};j(Mu,{__iconData:()=>tn,default:()=>Nu});var tn,Nu,Zd=R({"node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/cloud-rain.mjs"(){$e(),tn={name:"cloud-rain",size:24,node:[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242",key:"1pljnt"}],["path",{d:"M16 14v6",key:"1j4efv"}],["path",{d:"M8 14v6",key:"17c4r9"}],["path",{d:"M12 16v6",key:"c8a4gj"}]]},tn.node,Nu=Ze(tn)}}),Bu={};j(Bu,{__iconData:()=>rn,default:()=>ku});var rn,ku,$d=R({"node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/heart.mjs"(){$e(),rn={name:"heart",size:24,node:[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",key:"mvr1a0"}]]},rn.node,ku=Ze(rn)}}),Fu={};j(Fu,{__iconData:()=>nn,default:()=>Tu});var nn,Tu,eg=R({"node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/leaf.mjs"(){$e(),nn={name:"leaf",size:24,node:[["path",{d:"M11 20a10 10 0 0010-10 25.9 25.9 0 00-1.04-7.281 1 1 0 00-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0011 20",key:"1wjnjv"}],["path",{d:"M2 21a5 5 0 012.911-4.544C7.613 15.212 8.351 15.24 11 13",key:"c1ejpn"}]]},nn.node,Tu=Ze(nn)}}),Ou={};j(Ou,{__iconData:()=>on,default:()=>Ru});var on,Ru,tg=R({"node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/sparkles.mjs"(){$e(),on={name:"sparkles",size:24,node:[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],aliases:["stars"]},on.node,Ru=Ze(on)}}),Iu={};j(Iu,{__iconData:()=>an,default:()=>Du});var an,Du,rg=R({"node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/sun.mjs"(){$e(),an={name:"sun",size:24,node:[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]},an.node,Du=Ze(an)}}),Lu={};j(Lu,{__iconData:()=>sn,default:()=>Pu});var sn,Pu,ng=R({"node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/flame.mjs"(){$e(),sn={name:"flame",size:24,node:[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4",key:"1slcih"}]]},sn.node,Pu=Ze(sn)}}),Uu={};j(Uu,{__iconData:()=>un,default:()=>zu});var un,zu,og=R({"node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/clock.mjs"(){$e(),un={name:"clock",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 6v6l4 2",key:"mmk7yg"}]]},un.node,zu=Ze(un)}}),na,Vu,ag=R({"node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/eighth-notes.mjs"(){$e(),na={name:"eighth-notes",size:24,node:[["path",{d:"M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19",key:"uy6ho8"}],["circle",{cx:"18",cy:"16",r:"3",key:"1hluhg"}],["circle",{cx:"6",cy:"19",r:"3",key:"1kj8tv"}]],aliases:["music"]},na.node,Vu=Ze(na)}}),Gu={};j(Gu,{default:()=>Vu});var ig=R({"node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/music.mjs"(){ag()}}),Wu={};j(Wu,{__iconData:()=>ln,default:()=>Hu});var ln,Hu,sg=R({"node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/star.mjs"(){$e(),ln={name:"star",size:24,node:[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]]},ln.node,Hu=Ze(ln)}}),Qu={};j(Qu,{default:()=>Ku});var Ku,ug=R({"src/folia-adapters/shims/theme-icons.ts"(){Ku={moon:()=>Promise.resolve().then(()=>(qd(),_u)),"cloud-rain":()=>Promise.resolve().then(()=>(Zd(),Mu)),heart:()=>Promise.resolve().then(()=>($d(),Bu)),leaf:()=>Promise.resolve().then(()=>(eg(),Fu)),sparkles:()=>Promise.resolve().then(()=>(tg(),Ou)),sun:()=>Promise.resolve().then(()=>(rg(),Iu)),flame:()=>Promise.resolve().then(()=>(ng(),Lu)),clock:()=>Promise.resolve().then(()=>(og(),Uu)),music:()=>Promise.resolve().then(()=>(ig(),Gu)),star:()=>Promise.resolve().then(()=>(sg(),Wu))}}}),Yu={};j(Yu,{DAYLIGHT_THEME:()=>Tg,DEFAULT_LATENT_BACKGROUND_TUNING:()=>Se,DEFAULT_MONET_BACKGROUND_TUNING:()=>ae,DEFAULT_NOMAND_BACKGROUND_TUNING:()=>q,DEFAULT_SORA_BACKGROUND_TUNING:()=>Lr,DEFAULT_THEME:()=>Fg,DEFAULT_VISUALIZER_BACKGROUND_MODE:()=>tr,FirstFrameContext:()=>er,OpeningContext:()=>ml,VISUALIZER_BACKGROUND_MODE_IDS:()=>KS,VISUALIZER_BACKGROUND_REGISTRY:()=>HS,VisualizerBackgroundRenderer:()=>Af,VisualizerRenderer:()=>X5,applyAiThemeDecorationPreference:()=>$5,extractColors:()=>wm,generateBuiltinDualTheme:()=>ym,getVisualizerBackgroundRegistryEntry:()=>Vn,hasVisualizerBackgroundMode:()=>QS,liveBeatEffects:()=>Z5,registerStyles:()=>Tm,resolveStoredLatentBackgroundTuning:()=>oa,resolveStoredMonetBackgroundTuning:()=>aa,resolveStoredNomandBackgroundTuning:()=>ia,sanitizeUrlBackgroundItem:()=>ju,subtitleLayout:()=>Xu});var lg=e=>{if(typeof e!="string")return null;const t=e.trim();if(!t)return null;const r=t.includes("://")?t:`https://${t}`;try{const n=new URL(r);return n.protocol==="http:"||n.protocol==="https:"?n.href:null}catch{return null}},ju=e=>{if(!e||typeof e!="object")return null;const t=e,r=typeof t.id=="string"?t.id.trim():"",n=lg(t.url);if(!r||!n)return null;const o=typeof t.note=="string"&&t.note.trim()?t.note.trim():n;return{id:r,url:n,note:o}};ie(),de();var cg=e=>e==="dithering"||e==="mesh"||e==="both"?e:Se.displayMode,fg=e=>e==="cover-only"?"cover-only":Se.colorSource,ct=(e,t,r,n)=>Math.min(n,Math.max(r,typeof e=="number"&&Number.isFinite(e)?e:t)),oa=e=>({displayMode:cg(e.displayMode),colorSource:fg(e.colorSource),dynamicOnlyInPlayer:typeof e.dynamicOnlyInPlayer=="boolean"?e.dynamicOnlyInPlayer:Se.dynamicOnlyInPlayer,enhancedBeatResponse:typeof e.enhancedBeatResponse=="boolean"?e.enhancedBeatResponse:Se.enhancedBeatResponse,ditheringSpeed:ct(e.ditheringSpeed,Se.ditheringSpeed,0,2),ditheringAudioSpeed:ct(e.ditheringAudioSpeed,Se.ditheringAudioSpeed,0,2),ditheringSize:ct(e.ditheringSize,Se.ditheringSize,.5,8),ditheringOpacity:ct(e.ditheringOpacity,Se.ditheringOpacity,0,1),meshSpeed:ct(e.meshSpeed,Se.meshSpeed,0,2),meshAudioSpeed:ct(e.meshAudioSpeed,Se.meshAudioSpeed,0,2),meshDistortion:ct(e.meshDistortion,Se.meshDistortion,0,2),meshSwirl:ct(e.meshSwirl,Se.meshSwirl,0,1),overlayEnabled:typeof e.overlayEnabled=="boolean"?e.overlayEnabled:Se.overlayEnabled,overlayOpacity:ct(e.overlayOpacity,Se.overlayOpacity,0,1)}),n3=Pr({mode:"latent",defaults:Se,settingsKey:"latentBackgroundTuning",settingsSetterKey:"handleSetLatentBackgroundTuning",settingsResetterKey:"handleResetLatentBackgroundTuning",storage:{key:"latent_background_tuning",read:oa,merge:(e,t)=>oa({...e,...t}),resetNotice:"notifications.latentBgReset"}});ie(),de();var dg=()=>({}),gg=e=>e==="uploaded-global"?"uploaded-global":ae.backgroundSource,mg=e=>e==="full-overlay"||e==="half-pane-gradient"?e:ae.backgroundLayout,hg=e=>e==="custom"?"custom":ae.backgroundWashColorMode,cn=(e,t)=>(r,n)=>Number.isFinite(r)?Math.min(t,Math.max(e,r)):n,pg=cn(0,60),fn=cn(0,1),vg=cn(0,2),Sg=cn(-40,40),yg=(e,t)=>{if(typeof e!="string")return t;const r=e.trim(),n=r.startsWith("#")?r.slice(1):r;return/^[0-9a-fA-F]{6}$/.test(n)?`#${n.toLowerCase()}`:t},aa=e=>({backgroundSource:gg(e.backgroundSource),backgroundLayout:mg(e.backgroundLayout),backgroundBlurPx:pg(e.backgroundBlurPx??ae.backgroundBlurPx,ae.backgroundBlurPx),backgroundOverlayOpacity:fn(e.backgroundOverlayOpacity??ae.backgroundOverlayOpacity,ae.backgroundOverlayOpacity),backgroundGrayscale:fn(e.backgroundGrayscale??ae.backgroundGrayscale,ae.backgroundGrayscale),backgroundSaturation:vg(e.backgroundSaturation??ae.backgroundSaturation,ae.backgroundSaturation),backgroundWash:fn(e.backgroundWash??ae.backgroundWash,ae.backgroundWash),backgroundHalfPaneOffsetX:Sg(e.backgroundHalfPaneOffsetX??ae.backgroundHalfPaneOffsetX,ae.backgroundHalfPaneOffsetX),backgroundWashColorMode:hg(e.backgroundWashColorMode),backgroundWashCustomColor:yg(e.backgroundWashCustomColor,ae.backgroundWashCustomColor),backgroundDriftEnabled:e.backgroundDriftEnabled??ae.backgroundDriftEnabled,backgroundDriftStrength:fn(e.backgroundDriftStrength??ae.backgroundDriftStrength,ae.backgroundDriftStrength),backgroundStreaksEnabled:e.backgroundStreaksEnabled??ae.backgroundStreaksEnabled}),o3=Pr({mode:"monet",defaults:ae,settingsKey:"monetBackgroundTuning",settingsSetterKey:"handleSetMonetBackgroundTuning",settingsResetterKey:"handleResetMonetBackgroundTuning",storage:{key:"monet_background_tuning",olderKeys:["monet_tuning"],read:aa,merge:(e,t)=>aa({...e,...t}),resetNotice:"notifications.monetBgReset",actions:dg}});ie(),de();var Ag=e=>e==="uploaded-global"?"uploaded-global":q.imageSource,bg=e=>e==="2x2"||e==="4x4"||e==="8x8"?e:q.ditheringType,Cg=e=>e==="fluted-glass"||e==="paper-texture"||e==="halftone-dots"||e==="lens-distortion"||e==="dithering"?e:q.effect,He=(e,t,r=0,n=1)=>Math.min(n,Math.max(r,typeof e=="number"&&Number.isFinite(e)?e:t)),ia=e=>({imageSource:Ag(e.imageSource),effect:Cg(e.effect),ditheringType:bg(e.ditheringType),size:Math.min(20,Math.max(.5,Number.isFinite(e.size)?e.size:q.size)),colorSteps:Math.min(7,Math.max(1,Math.round(Number.isFinite(e.colorSteps)?e.colorSteps:q.colorSteps))),originalColors:e.originalColors??q.originalColors,inverted:e.inverted??q.inverted,flutedGlassSize:He(e.flutedGlassSize,q.flutedGlassSize,.1),flutedGlassDistortion:He(e.flutedGlassDistortion,q.flutedGlassDistortion),flutedGlassBlur:He(e.flutedGlassBlur,q.flutedGlassBlur),paperTextureContrast:He(e.paperTextureContrast,q.paperTextureContrast),paperTextureRoughness:He(e.paperTextureRoughness,q.paperTextureRoughness),paperTextureFiber:He(e.paperTextureFiber,q.paperTextureFiber),halftoneDotsSize:He(e.halftoneDotsSize,q.halftoneDotsSize,.1),halftoneDotsRadius:He(e.halftoneDotsRadius,q.halftoneDotsRadius,.1,2),halftoneDotsContrast:He(e.halftoneDotsContrast,q.halftoneDotsContrast),halftoneDotsOriginalColors:e.halftoneDotsOriginalColors??q.halftoneDotsOriginalColors,halftoneDotsInverted:e.halftoneDotsInverted??q.halftoneDotsInverted,lensDistortionSpread:He(e.lensDistortionSpread,q.lensDistortionSpread),lensDistortionBulge:He(e.lensDistortionBulge,q.lensDistortionBulge,-1,1),lensDistortionDispersion:He(e.lensDistortionDispersion,q.lensDistortionDispersion),overlayEnabled:typeof e.overlayEnabled=="boolean"?e.overlayEnabled:q.overlayEnabled,overlayOpacity:Math.min(1,Math.max(0,Number.isFinite(e.overlayOpacity)?e.overlayOpacity:q.overlayOpacity))}),a3=Pr({mode:"nomand",defaults:q,settingsKey:"nomandBackgroundTuning",settingsSetterKey:"handleSetNomandBackgroundTuning",settingsResetterKey:"handleResetNomandBackgroundTuning",storage:{key:"nomand_background_tuning",read:ia,merge:(e,t)=>ia({...e,...t}),resetNotice:"notifications.nomandBgReset"}}),Xu={};j(Xu,{DEFAULT_SUBTITLE_OVERLAY_LAYOUT:()=>xg,SUBTITLE_OVERLAY_FOLLOW_ROWS:()=>qu,SUBTITLE_OVERLAY_SINGLE_ROWS:()=>Ju,getSubtitleOverlayRowCount:()=>Mg,getSubtitleOverlayRows:()=>dn,parseSubtitleOverlayLayout:()=>wg,subtitleOverlayLayoutFromContentMode:()=>kg,subtitleOverlayPreviewsUpcoming:()=>sa,withSubtitleOverlayRow:()=>Bg,withSubtitleOverlayRowCount:()=>Ng,withSubtitleOverlayUpcomingPreview:()=>el});var Ju=["current","translation","romanization"],qu=["next","translation","romanization"],xg="translation",Jt="|only",Eg=e=>Ju.includes(e),_g=e=>qu.includes(e),Zu=e=>{const t=e.split("+");return t.length>3||!Eg(t[0])?null:t.slice(1).every(_g)?e:null},wg=e=>{if(typeof e!="string")return null;const t=e.endsWith(Jt),r=Zu(t?e.slice(0,-Jt.length):e);return r?t?`${r}${Jt}`:r:null},sa=e=>!e.endsWith(Jt),$u=e=>sa(e)?e:e.slice(0,-Jt.length),el=(e,t)=>{const r=$u(e);return t?r:`${r}${Jt}`},dn=e=>$u(e).split("+"),Mg=e=>dn(e).length,ua=(e,t)=>{const r=Zu(t.join("+"));return r?el(r,sa(e)):null},Ng=(e,t)=>{const r=dn(e);if(t===1){if(r.length===1)return e;const a=r.find(i=>i==="translation"||i==="romanization")??"current";return ua(e,[a])??e}const n=r.length===1?"current":r[0],o=r.length===1?[r[0]==="current"?"next":r[0]]:r.slice(1);for(;o.length<t-1;)o.push(["translation","romanization","next"].find(a=>a!==n&&!o.includes(a))??"next");return ua(e,[n,...o.slice(0,t-1)])??e},Bg=(e,t,r)=>{const n=dn(e);if(t<0||t>=n.length)return e;const o=n.map((a,i)=>i===t?r:a);if(t===0)for(let a=1;a<o.length;a+=1)o[a]===r&&(o[a]=["translation","romanization"].find(i=>!o.includes(i))??"next");return ua(e,o)??e},kg=e=>e==="romanization"?"romanization":e==="both"?"current+romanization+translation":e==="none"?"current+next":"translation",Fg={name:"Midnight Default",backgroundColor:"#09090b",primaryColor:"#f4f4f5",accentColor:"#f4f4f5",secondaryColor:"#71717a",fontStyle:"sans",animationIntensity:"normal"},Tg={name:"Daylight Default",backgroundColor:"#f5f5f4",primaryColor:"#1c1917",accentColor:"#ea580c",secondaryColor:"#44403c",fontStyle:"sans",animationIntensity:"normal"},tl=(e,t,r,n)=>{if(!e.has(t)&&e.size>=n){const o=e.keys().next();o.done||e.delete(o.value)}return e.set(t,r),r},Og=(e,t)=>{const r=new Array(e.length+1).fill(0);for(let n=1;n<=e.length;n+=1)r[n]=t(e.slice(0,n).join(""),n,r[n-1]);return r},qt=(e,t,r)=>Math.max(t,Math.min(r,e)),la=(e,t,r)=>e+(t-e)*r,Rg={r:255,g:255,b:255},Ig=e=>Number.isFinite(e),Dg=(e,t)=>`rgba(${Math.round(qt(e.r,0,255))}, ${Math.round(qt(e.g,0,255))}, ${Math.round(qt(e.b,0,255))}, ${t})`,Lg=e=>{if(!e)return"fallback";if(e.startsWith("#")){const r=e.slice(1),n=o=>Number.parseInt(o,16);return/^[0-9a-fA-F]{3}$/.test(r)?{r:n(r[0]+r[0]),g:n(r[1]+r[1]),b:n(r[2]+r[2])}:/^[0-9a-fA-F]{6}$/.test(r)?{r:n(r.slice(0,2)),g:n(r.slice(2,4)),b:n(r.slice(4,6))}:"fallback"}const t=e.match(/^rgba?\(([^)]+)\)$/);if(t){const[r,n,o]=t[1].split(",").slice(0,3).map(a=>Number.parseFloat(a.trim()));return[r,n,o].every(Ig)?{r,g:n,b:o}:"fallback"}return"passthrough"},rl=new Map,Pg=512,gn=e=>{const t=typeof e=="string"?e.trim():"";let r=rl.get(t);return r===void 0&&(r=tl(rl,t,Lg(t),Pg)),{normalized:t,parsed:r}},le=(e,t)=>{const r=qt(t,0,1),{normalized:n,parsed:o}=gn(e);return o==="passthrough"?n:Dg(o==="fallback"?Rg:o,r)},mn=e=>{const{parsed:t}=gn(e);return typeof t=="string"?null:{...t}},Ug=(e,t,r,n=1)=>{const o=qt(r,0,1),a=gn(e).parsed,i=gn(t).parsed;return typeof a=="string"||typeof i=="string"?le(o>=.5?t:e,n):`rgba(${Math.round(la(a.r,i.r,o))}, ${Math.round(la(a.g,i.g,o))}, ${Math.round(la(a.b,i.b,o))}, ${qt(n,0,1)})`},Zt=e=>Math.max(0,Math.min(1,e)),et=e=>Math.max(0,Math.min(255,Math.round(e))),At=e=>(e%360+360)%360,nl=e=>{const t=typeof e=="string"?mn(e):null;return t?{r:et(t.r),g:et(t.g),b:et(t.b)}:null},zg=({r:e,g:t,b:r})=>`#${[e,t,r].map(n=>et(n).toString(16).padStart(2,"0")).join("")}`,Vg=({r:e,g:t,b:r})=>{const n=et(e)/255,o=et(t)/255,a=et(r)/255,i=Math.max(n,o,a),s=Math.min(n,o,a),u=i-s,l=(i+s)/2;if(u===0)return{h:0,s:0,l};const c=u/(1-Math.abs(2*l-1));let d;return i===n?d=(o-a)/u%6:i===o?d=(a-n)/u+2:d=(n-o)/u+4,{h:At(d*60),s:Zt(c),l:Zt(l)}},Gg=({h:e,s:t,l:r})=>{const n=At(e),o=Zt(t),a=Zt(r),i=(1-Math.abs(2*a-1))*o,s=i*(1-Math.abs(n/60%2-1)),u=a-i/2,l=Math.floor(n/60)%6,[c,d,f]=l===0?[i,s,0]:l===1?[s,i,0]:l===2?[0,i,s]:l===3?[0,s,i]:l===4?[s,0,i]:[i,0,s];return{r:et((c+u)*255),g:et((d+u)*255),b:et((f+u)*255)}},ol=e=>{const t=nl(e);return t?Vg(t):null},Ot=e=>zg(Gg(e)),ca=e=>{const t=nl(e);if(!t)return 0;const r=n=>{const o=n/255;return o<=.03928?o/12.92:Math.pow((o+.055)/1.055,2.4)};return .2126*r(t.r)+.7152*r(t.g)+.0722*r(t.b)},fa=(e,t)=>{const r=ca(e),n=ca(t),[o,a]=r>n?[r,n]:[n,r];return(o+.05)/(a+.05)},al=(e,t)=>{const r=Math.abs(At(e)-At(t));return Math.min(r,360-r)},hn=(e,t,r,n=.02,o=50)=>{const a=ol(e);if(!a)return e;const s=ca(t)>.35?-1:1;let u=Ot(a),l=fa(u,t);for(let c=0;c<=o;c+=1){const d=Zt(a.l+s*n*c),f=Ot({...a,l:d}),g=fa(f,t);if(g>l&&(l=g,u=f),g>=r)return f;if(c>0&&(d===0||d===1))break}return u},Wg=.15,Hg=25,Qg=160,Kg=.18,da=({s:e,l:t})=>e*Math.max(0,1-Math.abs(t-.5)*1.2),il=(e,t)=>{const r=t.reduce((o,a)=>o+a.weight,0);let n=e()*r;for(const o of t)if(n-=o.weight,n<=0)return o.value;return t[t.length-1].value},Yg=(e,t)=>{if(e.length===0)return{h:t()*360,s:.35+t()*.3,l:.5};const r=e.reduce((n,o)=>da(o)>da(n)?o:n,e[0]);return da(r)>.02?r:e[0]},jg=(e,t)=>{const r=e.find(n=>{if(n.s<Wg)return!1;const o=al(n.h,t.h);return o>=Hg&&o<=Qg});return r?r.h:null},Xg=(e,t,r)=>t!==null&&r()<.65?"duotone":il(r,[{value:"analogous",weight:3},{value:"complementary",weight:2},{value:"split",weight:2},{value:"triadic",weight:1.5},{value:"monochrome",weight:e<Kg?2.5:0}]),Jg=(e,t,r,n)=>{const o=n()<.5?-1:1;switch(e){case"duotone":return r??t;case"analogous":return t+o*(20+n()*15);case"complementary":return t+150+n()*30;case"split":return t+(o<0?150:210);case"triadic":return t+o*120;default:return t}},qg=(e,t)=>{const r=e.map(s=>ol(s)).filter(s=>s!==null),n=Yg(r,t),o=jg(r,n),a=Xg(n.s,o,t),i=a==="monochrome"?0:(t()-.5)*16;return{baseHue:At(n.h),baseSaturation:n.s,baseLightness:n.l,accentHue:At(Jg(a,n.h,o,t)+i),scheme:a,tone:il(t,[{value:"ink",weight:3},{value:"tinted",weight:4},{value:"rich",weight:2.5}])}},Zg=.12,$g={warm:["\u9633\u5149\u843D\u5728\u7A97\u53F0\u4E0A\uFF0C\u6211\u5FFD\u7136\u60F3\u8D77\u4E86\u90A3\u5E74\u7684\u590F\u5929\u3002","\u6A58\u5B50\u6C7D\u6C34\u7684\u5473\u9053\uFF0C\u4E00\u6574\u4E2A\u4E0B\u5348\u90FD\u6CA1\u6709\u6563\u53BB\u3002","\u6211\u628A\u5FC3\u4E8B\u6652\u5728\u9633\u53F0\uFF0C\u98CE\u4E00\u5439\u5C31\u5168\u90FD\u8DD1\u6389\u4E86\u3002","\u70ED\u6C14\u817E\u817E\u7684\u9EC4\u660F\u91CC\uFF0C\u6211\u4EEC\u8C01\u4E5F\u6CA1\u6709\u5148\u5F00\u53E3\u3002","\u50CF\u662F\u63E1\u7740\u4E00\u9897\u521A\u51FA\u7089\u7684\u7CD6\uFF0C\u70EB\u624B\u5374\u820D\u4E0D\u5F97\u653E\u3002"],gold:["\u9EA6\u7530\u7684\u98CE\u4ECE\u8033\u8FB9\u63A0\u8FC7\uFF0C\u6211\u53C8\u60F3\u8D77\u90A3\u6761\u56DE\u5BB6\u7684\u8DEF\u3002","\u5348\u540E\u7684\u5149\u628A\u4E00\u5207\u90FD\u9540\u6210\u871C\u8272\uFF0C\u65F6\u95F4\u6162\u5F97\u50CF\u7CD6\u3002","\u6211\u628A\u8033\u673A\u585E\u8FDB\u8033\u6735\uFF0C\u6574\u4E2A\u4E16\u754C\u5FFD\u7136\u6E29\u67D4\u8D77\u6765\u3002","\u9633\u5149\u7A7F\u8FC7\u6811\u53F6\u7684\u7F1D\u9699\uFF0C\u843D\u6210\u4E00\u5730\u7EC6\u788E\u7684\u91D1\u5B50\u3002","\u9A91\u8F66\u7ECF\u8FC7\u90A3\u6761\u5DF7\u5B50\u65F6\uFF0C\u98CE\u91CC\u5168\u662F\u7A3B\u8349\u7684\u5473\u9053\u3002"],green:["\u96E8\u540E\u7684\u9752\u8349\u5473\u94BB\u8FDB\u9F3B\u8154\uFF0C\u6211\u5FFD\u7136\u60F3\u53BB\u5F88\u8FDC\u7684\u5730\u65B9\u3002","\u63A8\u5F00\u7A97\uFF0C\u6574\u4E2A\u6625\u5929\u90FD\u6D8C\u4E86\u8FDB\u6765\uFF0C\u6211\u5374\u8BF4\u4E0D\u51FA\u8BDD\u3002","\u9633\u5149\u843D\u5728\u53F6\u8109\u4E0A\uFF0C\u6211\u6570\u7740\u5B83\u4EEC\u53D1\u5446\u4E86\u4E00\u4E0B\u5348\u3002","\u5C71\u95F4\u7684\u98CE\u5F88\u8F7B\uFF0C\u628A\u6211\u5FC3\u91CC\u7684\u8936\u76B1\u4E5F\u629A\u5E73\u4E86\u3002","\u6211\u8EBA\u5728\u8349\u5730\u4E0A\uFF0C\u542C\u89C1\u8FD9\u4E2A\u4E16\u754C\u5B89\u9759\u5730\u751F\u957F\u3002"],blue:["\u6D77\u98CE\u5439\u8FC7\u667E\u6652\u7684\u767D\u886C\u886B\uFF0C\u90A3\u5E74\u590F\u5929\u8FD8\u6CA1\u6709\u7ED3\u675F\u3002","\u63A8\u5F00\u7A97\u662F\u4E00\u6574\u7247\u84DD\uFF0C\u6211\u5FFD\u7136\u4E0D\u60F3\u53BB\u4EFB\u4F55\u5730\u65B9\u4E86\u3002","\u5929\u7A7A\u84DD\u5F97\u4E0D\u50CF\u8BDD\uFF0C\u6211\u628A\u5FC3\u4E8B\u90FD\u5BC4\u7ED9\u4E86\u4E91\u3002","\u6E05\u6668\u7684\u6C34\u6C7D\u8FD8\u6CA1\u6563\uFF0C\u6574\u5EA7\u57CE\u5E02\u90FD\u662F\u6D45\u84DD\u8272\u7684\u3002","\u6211\u6CBF\u7740\u6CB3\u5824\u8D70\u4E86\u5F88\u4E45\uFF0C\u98CE\u4E00\u76F4\u5B89\u9759\u5730\u966A\u7740\u6211\u3002"],purple:["\u85B0\u8863\u8349\u7684\u5473\u9053\u5F88\u6DE1\uFF0C\u50CF\u4E00\u6BB5\u5FEB\u8981\u5FD8\u6389\u7684\u5FC3\u4E8B\u3002","\u9EC4\u660F\u628A\u4E91\u67D3\u6210\u6DE1\u7D2B\uFF0C\u6211\u7AD9\u5728\u539F\u5730\u770B\u4E86\u5F88\u4E45\u3002","\u68A6\u9192\u4E4B\u540E\u5929\u5149\u5FAE\u7D2B\uFF0C\u6211\u8FD8\u7559\u5728\u6628\u591C\u7684\u60C5\u8282\u91CC\u3002","\u7D2B\u4E01\u9999\u5F00\u4E86\u6EE1\u6811\uFF0C\u6211\u5374\u53EA\u60F3\u8D77\u4E00\u4E2A\u4EBA\u7684\u540D\u5B57\u3002","\u6211\u628A\u90A3\u5C01\u4FE1\u6298\u6210\u56DB\u6298\uFF0C\u85CF\u8FDB\u4E86\u6625\u5929\u7684\u53E3\u888B\u91CC\u3002"],neutral:["\u7070\u767D\u7684\u5929\u7A7A\u4E0B\uFF0C\u6211\u628A\u8033\u673A\u97F3\u91CF\u8C03\u5230\u4E86\u6700\u5927\u3002","\u96FE\u8FD8\u6CA1\u6563\uFF0C\u6574\u5EA7\u57CE\u5E02\u90FD\u50CF\u4E00\u5F20\u8FC7\u66DD\u7684\u65E7\u7167\u7247\u3002","\u6211\u5728\u7A7A\u8361\u7684\u623F\u95F4\u91CC\u5750\u7740\uFF0C\u9633\u5149\u6DE1\u5F97\u51E0\u4E4E\u6CA1\u6709\u3002","\u6240\u6709\u989C\u8272\u90FD\u9000\u53BB\u4E86\uFF0C\u53EA\u5269\u4E0B\u6211\u548C\u8FD9\u6BB5\u65CB\u5F8B\u3002","\u51AC\u5929\u7684\u65E9\u6668\u5F88\u5B89\u9759\uFF0C\u6211\u542C\u89C1\u81EA\u5DF1\u547C\u5438\u7684\u58F0\u97F3\u3002"]},em={warm:["\u4F59\u6E29\u8FD8\u7559\u5728\u6307\u5C16\uFF0C\u591C\u8272\u5DF2\u7ECF\u6F2B\u8FC7\u4E86\u6574\u6761\u8857\u3002","\u7089\u706B\u7184\u4E86\uFF0C\u6211\u4ECD\u5750\u5728\u539F\u5730\u60F3\u90A3\u53E5\u6CA1\u8BF4\u5B8C\u7684\u8BDD\u3002","\u6DF1\u591C\u7684\u7EA2\u706F\u4E00\u95EA\u4E00\u95EA\uFF0C\u50CF\u8C01\u6CA1\u80FD\u8BF4\u51FA\u53E3\u7684\u7231\u3002","\u6211\u5728\u6697\u5904\u70B9\u4E86\u4E00\u652F\u70DF\uFF0C\u628A\u5FC3\u4E8B\u70E7\u6210\u4E86\u7070\u70EC\u3002","\u70ED\u70C8\u8FC7\u540E\u7684\u6C89\u9ED8\u91CC\uFF0C\u6211\u542C\u89C1\u81EA\u5DF1\u7684\u5FC3\u8DF3\u3002"],gold:["\u8DEF\u706F\u628A\u5F71\u5B50\u62C9\u5F97\u5F88\u957F\uFF0C\u6211\u4E00\u4E2A\u4EBA\u6162\u6162\u8D70\u56DE\u53BB\u3002","\u591C\u91CC\u7684\u706F\u706B\u50CF\u6563\u843D\u7684\u788E\u91D1\uFF0C\u6211\u6570\u7740\u5B83\u4EEC\u5165\u7761\u3002","\u6211\u5728\u9ED1\u6697\u91CC\u56DE\u5FC6\u90A3\u4E2A\u91D1\u8272\u7684\u4E0B\u5348\uFF0C\u4E45\u4E45\u4E0D\u613F\u9192\u3002","\u79CB\u591C\u7684\u98CE\u6709\u70B9\u51C9\uFF0C\u53EF\u6211\u8FD8\u662F\u4E0D\u60F3\u65E9\u70B9\u56DE\u5BB6\u3002","\u5C4B\u91CC\u53EA\u5269\u4E00\u76CF\u6696\u706F\uFF0C\u7167\u7740\u6211\u8FD8\u6CA1\u5199\u5B8C\u7684\u4FE1\u3002"],green:["\u6DF1\u6797\u7684\u591C\u6CA1\u6709\u661F\u661F\uFF0C\u53EA\u6709\u98CE\u7A7F\u8FC7\u6811\u68A2\u7684\u58F0\u97F3\u3002","\u6211\u5728\u6697\u7EFF\u8272\u7684\u591C\u91CC\u8D70\u7740\uFF0C\u50CF\u8D70\u8FDB\u4E86\u4E00\u573A\u65E7\u68A6\u3002","\u591C\u9732\u6CBE\u6E7F\u4E86\u88E4\u811A\uFF0C\u6211\u8FD8\u820D\u4E0D\u5F97\u79BB\u5F00\u8FD9\u7247\u5B89\u9759\u3002","\u6574\u5EA7\u5C71\u90FD\u7761\u7740\u4E86\uFF0C\u53EA\u6709\u6211\u7684\u5FC3\u4E8B\u8FD8\u9192\u7740\u3002","\u82D4\u85D3\u5728\u9ED1\u6697\u91CC\u6084\u6084\u8513\u5EF6\uFF0C\u50CF\u6211\u6CA1\u8BF4\u51FA\u53E3\u7684\u601D\u5FF5\u3002"],blue:["\u6DF1\u591C\u7684\u6D77\u628A\u6240\u6709\u58F0\u97F3\u90FD\u541E\u6389\u4E86\uFF0C\u53EA\u5269\u4E0B\u547C\u5438\u3002","\u6211\u5728\u84DD\u8272\u7684\u9ED1\u6697\u91CC\u6F02\u7740\uFF0C\u8C01\u4E5F\u627E\u4E0D\u5230\u6211\u3002","\u7A97\u5916\u4E0B\u7740\u96E8\uFF0C\u6211\u628A\u6574\u4E2A\u591C\u665A\u90FD\u542C\u6210\u4E86\u6F6E\u58F0\u3002","\u661F\u661F\u6C89\u5728\u6D77\u5E95\uFF0C\u6211\u5728\u5CB8\u4E0A\u7B49\u4E00\u53E5\u665A\u5B89\u3002","\u5348\u591C\u7684\u8F66\u7A97\u5916\u4E00\u7247\u6DF1\u84DD\uFF0C\u6211\u4E0D\u60F3\u5230\u7AD9\u3002"],purple:["\u66AE\u8272\u4E00\u5BF8\u5BF8\u6C89\u4E0B\u53BB\uFF0C\u6211\u7684\u5FC3\u4E8B\u4E5F\u8DDF\u7740\u6C89\u4E86\u3002","\u7D2B\u8272\u7684\u591C\u91CC\u6211\u505A\u4E86\u4E00\u4E2A\u68A6\uFF0C\u68A6\u91CC\u5168\u662F\u65E7\u65F6\u5149\u3002","\u9713\u8679\u628A\u591C\u8272\u67D3\u6210\u66A7\u6627\u7684\u7D2B\uFF0C\u6211\u4E0D\u6562\u591A\u770B\u4E00\u773C\u3002","\u6211\u5728\u6DF1\u591C\u53CD\u590D\u64AD\u653E\u8FD9\u9996\u6B4C\uFF0C\u50CF\u53CD\u590D\u56DE\u5230\u4E86\u8FC7\u53BB\u3002","\u6708\u5149\u7A7F\u8FC7\u7A97\u5E18\u7684\u7F1D\uFF0C\u628A\u6211\u7684\u5B64\u72EC\u7167\u5F97\u5F88\u8F7B\u3002"],neutral:["\u9ED1\u767D\u7684\u591C\u91CC\uFF0C\u6211\u628A\u6240\u6709\u5FC3\u4E8B\u90FD\u8C03\u6210\u4E86\u9759\u97F3\u3002","\u58A8\u8272\u6F2B\u8FC7\u7A97\u53F0\uFF0C\u6211\u5728\u8FD9\u7247\u5B89\u9759\u91CC\u6162\u6162\u6C89\u4E0B\u53BB\u3002","\u6211\u5173\u6389\u4E86\u6240\u6709\u7684\u706F\uFF0C\u53EA\u7559\u8FD9\u9996\u6B4C\u966A\u7740\u6211\u3002","\u6DF1\u591C\u7684\u623F\u95F4\u6CA1\u6709\u989C\u8272\uFF0C\u53EA\u6709\u65CB\u5F8B\u5728\u8F7B\u8F7B\u53D1\u4EAE\u3002","\u4E16\u754C\u5B89\u9759\u5F97\u50CF\u4E00\u573A\u9ED8\u7247\uFF0C\u800C\u6211\u662F\u552F\u4E00\u7684\u89C2\u4F17\u3002"]},tm=({baseHue:e,baseSaturation:t})=>t<Zg?"neutral":e<45||e>=330?"warm":e<105?"gold":e<165?"green":e<255?"blue":"purple",sl=(e,t)=>e[Math.min(e.length-1,Math.floor(t()*e.length))],rm=(e,t)=>{const r=tm(e);return{light:sl($g[r],t),dark:sl(em[r],t)}},ul=" Built-in",nm=.12,om=["\u6708\u767D","\u94F6\u7070","\u7D20\u58A8","\u96FE\u767D","\u7070\u70EC"],ga=[{maxHue:20,prefixes:["\u7EEF\u8272","\u6731\u7802","\u73CA\u745A","\u8D64\u971E","\u77F3\u69B4"]},{maxHue:45,prefixes:["\u7425\u73C0","\u66AE\u5149","\u6A58\u5149","\u9EA6\u6D6A","\u843D\u65E5"]},{maxHue:70,prefixes:["\u938F\u91D1","\u7A3B\u9999","\u8292\u8349","\u79CB\u9EC4","\u6C99\u4E18"]},{maxHue:105,prefixes:["\u65B0\u67F3","\u9752\u82D4","\u7AF9\u9732","\u8349\u6728","\u6625\u829C"]},{maxHue:165,prefixes:["\u82D4\u75D5","\u677E\u98CE","\u8584\u8377","\u7FE1\u7FE0","\u6DF1\u6797"]},{maxHue:205,prefixes:["\u6F6E\u6C50","\u96FE\u84DD","\u6D77\u96FE","\u5929\u9752","\u6C40\u6D32"]},{maxHue:255,prefixes:["\u6DF1\u84DD","\u975B\u9752","\u7FA4\u9752","\u8FDC\u6D0B","\u84DD\u8C03"]},{maxHue:300,prefixes:["\u7D2B\u70DF","\u4E01\u9999","\u66AE\u972D","\u7D2B\u68E0","\u85B0\u8863"]},{maxHue:360,prefixes:["\u73AB\u5F71","\u6843\u592D","\u85D5\u8377","\u8537\u8587","\u80ED\u8102"]}],am=["\u7834\u6653","\u6668\u5149","\u5FAE\u5149","\u521D\u96EA","\u767D\u663C","\u6D6E\u4E91","\u65E5\u7802"],im=["\u5B50\u591C","\u591C\u8272","\u6DF1\u6F6D","\u6697\u6D8C","\u6C89\u591C","\u591C\u822A","\u661F\u5C51"],ma=(e,t)=>e[Math.min(e.length-1,Math.floor(t()*e.length))],sm=e=>ga.find(t=>e<t.maxHue)?.prefixes??ga[ga.length-1].prefixes,um=(e,t)=>{const r=e.baseSaturation<nm?om:sm(e.baseHue),n=ma(r,t);return{light:`${n}${ma(am,t)}${ul}`,dark:`${n}${ma(im,t)}${ul}`}},lm=9,ll=3.2,cm=4.5,fm=.04,dm={ink:{darkLightness:[.055,.085],darkSaturation:[.1,.22],lightLightness:[.94,.965],lightSaturation:[.05,.12]},tinted:{darkLightness:[.075,.11],darkSaturation:[.2,.36],lightLightness:[.92,.95],lightSaturation:[.1,.2]},rich:{darkLightness:[.095,.14],darkSaturation:[.32,.5],lightLightness:[.9,.935],lightSaturation:[.18,.3]}},gm={light:{saturation:[.15,.4],lightness:[.1,.2]},dark:{saturation:[.1,.3],lightness:[.9,.96]}},mm={light:{saturation:[.55,.88],lightness:[.38,.55]},dark:{saturation:[.55,.92],lightness:[.55,.72]}},hm={light:{saturation:[.15,.45],lightness:[.32,.46]},dark:{saturation:[.15,.45],lightness:[.62,.76]}},bt=(e,[t,r])=>t+e()*(r-t),pm=(e,t,r)=>{const n=(t-e+540)%360-180;return At(e+n*r)},vm=(e,t,r)=>{const n=dm[t.tone],o=e==="dark"?n.darkLightness:n.lightLightness,a=e==="dark"?n.darkSaturation:n.lightSaturation,i=.55+.45*Zt(t.baseSaturation/.7);return Ot({h:t.baseHue,s:Math.max(fm,bt(r,a)*i),l:bt(r,o)})},Sm=(e,t,r,n,o)=>{const a=mm[e],i=bt(o,a.saturation),s=bt(o,a.lightness),u=hn(Ot({h:t.accentHue,s:i,l:s}),r,ll);return al(t.accentHue,t.baseHue)<15&&fa(u,n)<1.3?hn(Ot({h:At(t.accentHue+40),s:i,l:s}),r,ll):u},cl=(e,t,r,n,o)=>{const a=vm(e,t,r),i=gm[e],s=hn(Ot({h:t.baseHue,s:bt(r,i.saturation),l:bt(r,i.lightness)}),a,lm),u=Sm(e,t,a,s,r),l=hm[e],c=hn(Ot({h:pm(t.baseHue,t.accentHue,.2+r()*.4),s:bt(r,l.saturation),l:bt(r,l.lightness)}),a,cm);return{name:n,description:o,backgroundColor:a,primaryColor:s,accentColor:u,secondaryColor:c,fontStyle:"sans",animationIntensity:"normal",wordColors:[],lyricsIcons:[],provider:"Built-in"}},ym=({coverColors:e=[],random:t=Math.random}={})=>{const r=qg(e,t),n=um(r,t),o=rm(r,t);return{light:cl("light",r,t,n.light,o.light),dark:cl("dark",r,t,n.dark,o.dark)}},ha=4,Am=128,$t=(e,t)=>{let r=255,n=0;for(const o of e)r=Math.min(r,o[t]),n=Math.max(n,o[t]);return n-r},bm=e=>{if(e.colors.length<2)return null;const t={r:$t(e.colors,"r"),g:$t(e.colors,"g"),b:$t(e.colors,"b")},r=Object.keys(t).reduce((l,c)=>t[c]>t[l]?c:l,"r"),n=[...e.colors].sort((l,c)=>l[r]-c[r]),o=e.weight/2;let a=0,i=1;for(let l=0;l<n.length-1&&(a+=n[l].weight,i=l+1,!(a>=o));l+=1);const s=n.slice(0,i),u=n.slice(i);return[{colors:s,weight:s.reduce((l,c)=>l+c.weight,0)},{colors:u,weight:u.reduce((l,c)=>l+c.weight,0)}]},Cm=e=>{const t=e.colors.reduce((r,n)=>({r:r.r+n.r*n.weight,g:r.g+n.g*n.weight,b:r.b+n.b*n.weight}),{r:0,g:0,b:0});return{r:Math.round(t.r/e.weight),g:Math.round(t.g/e.weight),b:Math.round(t.b/e.weight),weight:e.weight}},xm=({r:e,g:t,b:r})=>`#${e.toString(16).padStart(2,"0")}${t.toString(16).padStart(2,"0")}${r.toString(16).padStart(2,"0")}`,Em=(e,t=5)=>{if(t<=0)return[];const r=new Map;for(let a=0;a<e.length;a+=4){if(e[a+3]<Am)continue;const i=e[a],s=e[a+1],u=e[a+2],l=i>>ha<<8|s>>ha<<4|u>>ha,c=r.get(l);c?(c.r+=i,c.g+=s,c.b+=u,c.weight+=1):r.set(l,{r:i,g:s,b:u,weight:1})}const n=[...r.values()].map(a=>({r:Math.round(a.r/a.weight),g:Math.round(a.g/a.weight),b:Math.round(a.b/a.weight),weight:a.weight}));if(n.length===0)return[];const o=[{colors:n,weight:n.reduce((a,i)=>a+i.weight,0)}];for(;o.length<Math.min(t,n.length);){let a=-1,i=-1;for(let u=0;u<o.length;u+=1){const l=o[u];if(l.colors.length<2)continue;const d=Math.max($t(l.colors,"r"),$t(l.colors,"g"),$t(l.colors,"b"))*Math.sqrt(l.weight);d>i&&(i=d,a=u)}if(a<0)break;const s=bm(o[a]);if(!s)break;o.splice(a,1,...s)}return o.map(Cm).sort((a,i)=>i.weight-a.weight).map(xm)},fl=(e,{silent:t=!1}={})=>new Promise(r=>{const n=new Image;n.crossOrigin="Anonymous",n.onload=()=>{const o=document.createElement("canvas"),a=o.getContext("2d");if(!a){r(null);return}const i=50,s=50;o.width=i,o.height=s;try{a.drawImage(n,0,0,i,s),r(a.getImageData(0,0,i,s).data)}catch(u){t||console.warn("Failed to read image pixels for color extraction",u),r(null)}},n.onerror=o=>{t||console.warn("Failed to load image for color extraction",o),r(null)},n.src=e}),_m=(e,t)=>{const r=[];for(let i=0;i<e.length;i+=8){const s=e[i],u=e[i+1],l=e[i+2];if(e[i+3]<128)continue;const d=Math.max(s,u,l),f=Math.min(s,u,l),g=(d+f)/2;(d===f?0:(d-f)/(255-Math.abs(d+f-255)))>.2&&g>30&&g<220?r.push({r:s,g:u,b:l}):r.length<100&&r.push({r:s,g:u,b:l})}r.sort((i,s)=>{const u=(Math.max(i.r,i.g,i.b)-Math.min(i.r,i.g,i.b))/255;return(Math.max(s.r,s.g,s.b)-Math.min(s.r,s.g,s.b))/255-u});const o=[],a=20;for(const i of r){if(o.length>=t)break;(o.every(u=>Math.sqrt(Math.pow(i.r-u.r,2)+Math.pow(i.g-u.g,2)+Math.pow(i.b-u.b,2))>a)||o.length===0)&&o.push(i)}return o.map(i=>{const s=i.r.toString(16).padStart(2,"0"),u=i.g.toString(16).padStart(2,"0"),l=i.b.toString(16).padStart(2,"0");return`#${s}${u}${l}`})},wm=async(e,t=5)=>{const r=await fl(e);return r?_m(r,t):[]},Mm=async(e,t=5)=>{const r=await fl(e);return r?Em(r,t):[]};K(),K();var Nm=(e,t,r,n)=>{const o=!t&&e!==null&&e.coverUrl.startsWith("blob:")&&e.coverUrl!==n,a=e&&e.seed===r&&!o?e:null;return a||!t?.coverUrl?a:{seed:t.seed,coverUrl:t.coverUrl}},Bm=(e,t,r)=>{const[n,o]=Ae(null),a=Nm(n,e,e?e.seed:t,r);return a!==n&&o(a),a?.coverUrl??(e?e.coverUrl:r)};K(),K();var er=kt(null),pn=()=>{const e=st(er);return _e(()=>{e?.claim()},[e]),Je(()=>e?.drawn(),[e])},dl=kt(!1),km=()=>st(dl),gl=globalThis.__MP_REACT__||{},pa=gl.createElement,be=gl.Fragment;function Fm(e,t,r){const n={};let o;for(const a of Object.keys(t||{}))if(a==="children")o=t[a];else{if(a==="key")continue;n[a]=t[a]}return r!==void 0&&(n.key=r),Array.isArray(o)?pa.apply(null,[e,n].concat(o)):o===void 0?pa(e,n):pa(e,n,o)}function S(e,t,r){return Fm(e,t,r)}var ee=S,va={},vn=e=>va[e],ml=Ge.createContext(void 0);function hl(e){const t=st(er),r=z(!1),n=$(()=>({claim(){r.current=!0,t?.claim()},drawn(){t?.drawn(),e?.(!0)}}),[t,e]);return _e(()=>{r.current||e?.(!0)},[e]),n}function Tm(e,t){function r({children:n,onReady:o}){const a=hl(o);return t?S(t.Provider,{value:a,children:n}):S(be,{children:n})}for(const[n,o]of Object.entries(e))va[n]||(va[n]={...o,render:a=>S(r,{onReady:a.setFrameReady,children:o.render(a)})})}var Om={cadenza:(nd(),ve(Vi)),cappella:(ad(),ve(ji)),claddagh:(id(),ve(Ji)),classic:(sd(),ve(rs)),diorama:(dd(),ve(ls)),fume:(gd(),ve(fs)),hanabi:(pd(),ve(ps)),lumiere:(Sd(),ve(ys)),machi:(bd(),ve(Bs)),metaphor:(xd(),ve(Ts)),miro:(Ed(),ve(Rs)),monet:(Md(),ve(Vs)),nebbia:(Bd(),ve(qs)),partita:(kd(),ve(ru)),pendolo:(Td(),ve(ou)),sonnet:(Od(),ve(iu)),tempera:(Rd(),ve(uu)),tilt:(Id(),ve(fu)),tune:(Ld(),ve(gu))},pl=Object.values(Om).map(e=>e.default),Sa=new Map;pl.forEach(e=>{if(Sa.has(e.mode))throw new Error(`[VisualizerTuningRegistry] Duplicate adapter for "${e.mode}"`);Sa.set(e.mode,e)});var vl=(e,t,r)=>{const n=Sa.get(e),o=r?.[e],a=r&&t.visualizerTunings!==r?{...t,visualizerTunings:r}:t;return n?.apply&&o?n.apply(a,o):a},Rm={},i3=Object.values(Rm).map(e=>e.default),Sl=e=>{const t={};return pl.forEach(r=>{const n=e[r.settingsKey];n!==void 0&&(t[r.mode]=n)}),t},Im=["cadenza","cappella","claddagh","classic","diorama","miro","nebbia","fume","hanabi","lumiere","machi","metaphor","monet","partita","pendolo","sonnet","still","tempera","tilt","tune"],Dm=["common","latent","monet","nomand","sora","url"],tr="latent",s3=new Set(Im),u3=new Set(Dm);K();var Z="M12 2.6l2.95 5.98 6.6.96-4.78 4.66 1.13 6.58L12 17.68l-5.9 3.1 1.13-6.58L2.45 9.54l6.6-.96L12 2.6z";function V(e){return function(r){const n=Number(r&&r.size)||24;return Ge.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:n,height:n,viewBox:"0 0 24 24",fill:"currentColor",stroke:"currentColor",strokeWidth:1,"aria-hidden":"true",style:r&&r.style,className:r&&r.className},Ge.createElement("path",{d:e}))}}var l3=V(Z),c3=V("M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 5a4 4 0 1 1 0 8 4 4 0 0 1 0-8z"),Lm=V(Z),Pm=V(Z),yl=V(Z),Um=V(Z),zm=V(Z),Vm=V("M4 4h16v16H4z"),f3=V(Z),d3=V(Z),g3=V("M4 16L16 4l4 4L8 20H4zM13 20h8"),m3=V("M3 7l4-4 4 4M7 3v17M13 17l4 4 4-4M17 21V4"),h3=V("M12 2v20M3 7l18 10M3 17L21 7M9 4l3 3 3-3M9 20l3-3 3 3"),p3=V("M2 9a7 7 0 1 0 14 0 7 7 0 1 0-14 0M8 15a7 7 0 1 0 14 0 7 7 0 1 0-14 0"),v3=V(Z),S3=V("M12 5v14M5 12h14"),y3=V(Z),A3=V(Z),b3=V(Z),C3=V(Z),x3=V(Z),E3=V(Z),_3=V("M21 12a9 9 0 1 1-2.64-6.36M21 3v6h-6"),w3=V(Z),M3=V(Z),N3=V(Z),B3=V(Z),k3=V(Z),F3=V(Z),T3=V(Z),O3=V(Z),R3=V(Z),I3=V(Z),D3=V("M4 7h3l2-3h6l2 3h3v12H4zM12 10a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"),L3=V("M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c4 4 4 14 0 18M12 3c-4 4-4 14 0 18"),P3=V("M6 6l12 12M18 6L6 18"),U3=V("M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 2v20a10 10 0 0 0 0-20z"),z3=V("M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM20 4L8.5 15.5M20 20L8.5 8.5"),V3=V(Z),G3=V(Z),W3=V(Z),H3=V(Z),Q3=V(Z),rr=e=>e,nr=e=>null,Rt=e=>null,ya=(e,t)=>{const r=e.indexOf(t);return e[(r+1)%e.length]??e[0]};K();var K3=Ge.createContext(null),Aa=()=>null,Gm=Aa,Wm=Aa,Sn=Aa;K(),K();var Ie=typeof MPFramer<"u"&&MPFramer!==null?MPFramer:typeof globalThis<"u"&&globalThis.MPFramer||{},Hm=new Proxy({},{get:(e,t)=>function(n){return Ge.createElement(t,n)}}),tt=Ie.motion||Hm,yn=Ie.AnimatePresence||(e=>e&&e.children||null),Y3=Ie.MotionConfig||(e=>e&&e.children||null),j3=Ie.LayoutGroup||(e=>e&&e.children||null),X3=Ie.useMotionValue||function(t){let r=t;return{get:()=>r,set:n=>{r=n},on:()=>()=>{},subscribe:()=>()=>{},destroy:()=>{}}},Qm=Ie.useSpring||(e=>e),ba=Ie.useTransform||((e,t)=>({get:()=>typeof t=="function"?t(e&&typeof e.get=="function"?e.get():e):0,set:()=>{},on:()=>()=>{},subscribe:()=>()=>{},destroy:()=>{}})),Km=Ie.useMotionValueEvent||function(t,r,n){Ge.useEffect(()=>{if(!t||typeof t.on!="function")return;const o=t.on(r,n);return r==="change"&&typeof t.get=="function"&&n(t.get()),typeof o=="function"?o:void 0},[t,r,n])},J3=Ie.useDragControls||(()=>({start:()=>{},subscribe:()=>()=>{}})),we=Ie.motionValue||(e=>{let t=e;return{get:()=>t,set:r=>{t=r},on:()=>()=>{},subscribe:()=>()=>{},destroy:()=>{}}}),q3=Ie.useReducedMotion||(()=>!1),Z3=Ie.animate||(()=>({stop:()=>{}})),$3=Ie.useIsPresent||(()=>!0),eb=Ie.Reorder,Al="data-picture-arriving";K();var Ym=e=>Math.max(0,Math.min(1,e)),bl=(e,t)=>t>=1?1:Ym((e-t)/(1-t)),jm=e=>1-(1-e)**3,Xm=(e,t)=>e.length===t.length&&e.every((r,n)=>r===t[n]),Ca=(e,t,r)=>{const n=e.join("|"),o=$(()=>n.split("|"),[n]),[a,i]=Ae(o),s=z(o);return ce(()=>{const u=s.current,l=m=>{s.current=m,i(m)};if(Xm(u,o))return;if(t<=0||u.length!==o.length){l(o);return}const c=m=>m>=1?o:o.map((p,v)=>Ug(u[v],p,m)),d=r?.get()??1;if(r&&d<1){const m=p=>l(c(bl(p,d)));return r.on("change",m)}const f=performance.now();let g=0;const h=m=>{const p=Math.min(1,(m-f)/t);l(c(p>=1?1:jm(p))),p<1&&(g=at(h))};return g=at(h),()=>mt(g)},[o,t,r]),t<=0?o:a},Ct=24,It=96,Jm=()=>{if(typeof navigator>"u")return!1;const e=navigator.userAgent,t=/iPad|iPhone|iPod/i.test(e)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,r=/WebKit/i.test(e),n=/CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo|YaBrowser|GSA/i.test(e);return t&&r&&!n},qm=e=>new Promise(t=>{if(typeof document>"u"){t(null);return}const r=new Image;r.crossOrigin="anonymous",r.decoding="async",r.onload=()=>{try{const n=document.createElement("canvas"),o=document.createElement("canvas");n.width=Ct,n.height=Ct,o.width=It,o.height=It;const a=n.getContext("2d"),i=o.getContext("2d");if(!a||!i){t(null);return}const s=r.naturalWidth||r.width,u=r.naturalHeight||r.height,l=Math.min(s,u),c=Math.max(0,(s-l)/2),d=Math.max(0,(u-l)/2);a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",a.drawImage(r,c,d,l,l,0,0,Ct,Ct),i.imageSmoothingEnabled=!0,i.imageSmoothingQuality="high",i.globalAlpha=1,i.drawImage(n,0,0,Ct,Ct,0,0,It,It),[{x:-8,y:-8,size:It+16,alpha:.22},{x:6,y:0,size:It,alpha:.14},{x:0,y:6,size:It,alpha:.14}].forEach(({x:g,y:h,size:m,alpha:p})=>{i.globalAlpha=p,i.drawImage(n,0,0,Ct,Ct,g,h,m,m)}),i.globalAlpha=1,t(o.toDataURL("image/jpeg",.72))}catch(n){console.warn("[FluidBackground] Failed to build soft focus cover",n),t(null)}},r.onerror=()=>t(null),r.src=e}),xa=320,Zm=640,$m=1e3,Cl=(e,t)=>{e.fillStyle="#000",e.fillStyle=t;const r=String(e.fillStyle),[n,o,a]=r.startsWith("#")?[1,3,5].map(i=>parseInt(r.slice(i,i+2),16)):r.match(/[\d.]+/g)??["0","0","0"];return[r,`rgba(${n}, ${o}, ${a}, 0)`]},Ea=(e,t)=>{const r=document.createElement("canvas");return r.width=e,r.height=t,r},or=null,eh=()=>{if(or!==null)return or;try{const e=Ea(4,1).getContext("2d",{willReadFrequently:!0});!e||typeof e.filter!="string"?or=!1:(e.filter="blur(1px)",e.fillStyle="#fff",e.fillRect(2,0,1,1),or=e.getImageData(1,0,1,1).data[3]>0)}catch{or=!1}return or},th=(e,t)=>{const{width:r,height:n}=e,o=r/Math.max(1,t*2.5),a=[];let i=r,s=n;for(;i/2>=o&&i>2&&s>2;)i=Math.ceil(i/2),s=Math.ceil(s/2),a.push([i,s]);const u=[...a,...a.slice(0,-1).reverse(),[r,n]];let l=e;for(const[c,d]of u){const f=Ea(c,d),g=f.getContext("2d");if(!g)return l;g.imageSmoothingEnabled=!0,g.imageSmoothingQuality="high",g.drawImage(l,0,0,c,d),l=f}return l},rh=(e,t,r,n)=>{const o=Ea(t,r),a=o.getContext("2d");if(!a)return null;const i=Math.max(t/e.width,r/e.height)*1.5,s=e.width*i,u=e.height*i,l=40*1.5*t/n,c=eh();return c&&(a.filter=`blur(${l}px)`),a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",a.drawImage(e,(t-s)/2,(r-u)/2,s,u),c?o:th(o,l)},nh=(e,t,r,n)=>{const o=e.getContext("2d");if(!o)return;const{width:a,height:i}=e;if(o.clearRect(0,0,a,i),!t)return;o.drawImage(t,0,0,a,i);const s=Math.hypot(a,i),u=a*i/s,l=i/s*u,c=a/s*u,d=o.createLinearGradient(a/2-l,i/2-c,a/2+l,i/2+c),[f,g]=Cl(o,r),[h,m]=Cl(o,n);d.addColorStop(0,f),d.addColorStop(.5,g),d.addColorStop(.5,m),d.addColorStop(1,h),o.globalCompositeOperation="overlay",o.globalAlpha=.4,o.fillStyle=d,o.fillRect(0,0,a,i),o.globalCompositeOperation="source-over",o.globalAlpha=1},oh=({image:e,primaryColor:t,secondaryColor:r,onDrawn:n})=>{const o=z(null),[a,i]=Ae(null);_e(()=>{const c=o.current;if(!c)return;const d=()=>{const g=c.clientWidth,h=c.clientHeight;i(m=>m&&m.width===g&&m.height===h?m:{width:g,height:h})};if(d(),typeof ResizeObserver>"u")return;const f=new ResizeObserver(d);return f.observe(c),()=>f.disconnect()},[]);const s=z(n);_e(()=>{s.current=n});const u=z(!1),l=z(null);return _e(()=>{const c=o.current;if(!c||!a)return;if(a.width>0&&a.height>0){const f=Math.max(1,Math.round(xa*a.height/a.width));(c.width!==xa||c.height!==f)&&(c.width=xa,c.height=f);let g=l.current;e?(!g||g.image!==e||g.width!==c.width||g.height!==c.height||g.cssWidth!==a.width)&&(g={image:e,width:c.width,height:c.height,cssWidth:a.width,canvas:rh(e,c.width,c.height,a.width)}):g=null,l.current=g,nh(c,g?.canvas??null,t,r)}if(u.current)return;const d=at(()=>{u.current=!0,s.current()});return()=>mt(d)},[a,e,t,r]),S("canvas",{ref:o,"aria-hidden":"true",className:"absolute inset-0 w-full h-full"})},ah=it(({coverUrl:e,theme:t})=>{const r=$(Jm,[]),[n,o]=Ae(null),[a,i]=Ca([t.primaryColor,t.secondaryColor],$m);ce(()=>{let A=!1;return!r||!e?(o(null),()=>{A=!0}):(o(null),qm(e).then(_=>{A||o(_)}),()=>{A=!0})},[e,r]);const s=pn(),u=z(0),[l,c]=Ae([]),[d,f]=Ae(()=>new Set),g=z(new Set);ce(()=>{const A=new Set(l.map(_=>_.image));g.current.forEach(_=>{A.has(_)||(_.close(),g.current.delete(_))})},[l]),ce(()=>()=>{g.current.forEach(A=>A.close()),g.current.clear()},[]),ce(()=>{if(r)return;if(!e){c([]);return}let A=!1;const _=new Image;return _.decoding="async",_.src=e,_.decode().then(()=>{const F=Math.min(1,Zm/Math.max(_.naturalWidth,_.naturalHeight));return createImageBitmap(_,{resizeWidth:Math.max(1,Math.round(_.naturalWidth*F)),resizeHeight:Math.max(1,Math.round(_.naturalHeight*F)),resizeQuality:"high"})}).then(F=>{if(A){F.close();return}g.current.add(F),c(k=>{const D=k[k.length-1];return D&&D.sourceCover===e?k:(u.current+=1,[...D?[D]:[],{image:F,sourceCover:e,key:u.current}])})},()=>{A||(c(F=>F.length>0?F:(u.current+=1,[{image:null,sourceCover:e,key:u.current}])),s())}),()=>{A=!0}},[e,r,s]);const h=km(),m=z(h);_e(()=>{m.current=h});const[p,v]=Ae(null);ce(()=>{(!e||r)&&s()},[e,r,s]);const C=Je(A=>{m.current&&v(A),f(_=>_.has(A)?_:new Set(_).add(A)),s()},[s]),[x,E]=Ae(null),y=l[l.length-1],M=!!e&&!r&&!(y&&y.sourceCover===e&&y.key===x),L=r?n??e??null:null,B=r&&!!n,b=$(()=>({transform:`scale(${B?1.28:1.2}) translateZ(0)`,opacity:B?.94:.3,willChange:"transform, opacity",backfaceVisibility:"hidden",WebkitBackfaceVisibility:"hidden"}),[B]);return ee("div",{className:"absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0",style:{isolation:"isolate",contain:"paint",transform:"translateZ(0)"},...M?{[Al]:""}:{},children:[e?ee(be,{children:[r?S("img",{src:L??e,alt:"","aria-hidden":"true",draggable:!1,decoding:"async",className:"absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-out",style:b}):ee(be,{children:[S("div",{className:"absolute inset-0 w-full h-full transition-colors duration-1000",style:{backgroundColor:t.backgroundColor,opacity:.8}}),l.map((A,_)=>{const F=_===l.length-1,k=d.has(A.key);return S(tt.div,{className:"absolute inset-0 w-full h-full",style:{willChange:"opacity"},initial:{opacity:F?0:1},animate:{opacity:F&&!k?0:1},transition:{duration:A.key===p?0:1.5,ease:"easeInOut"},onAnimationComplete:()=>{F&&k&&(c(D=>D.filter(U=>U.key===A.key)),f(D=>D.has(A.key)?new Set([A.key]):D),E(A.key))},children:S(oh,{image:A.image,primaryColor:a,secondaryColor:i,onDrawn:()=>C(A.key)})},A.key)})]}),r&&ee(be,{children:[!B&&S("img",{src:e,alt:"","aria-hidden":"true",draggable:!1,decoding:"async",className:"absolute inset-0 w-full h-full object-cover",style:{transform:"scale(1.36) translateZ(0)",opacity:.12,willChange:"transform, opacity",backfaceVisibility:"hidden",WebkitBackfaceVisibility:"hidden"}}),S("div",{className:"absolute inset-0 w-full h-full",style:{backgroundColor:t.backgroundColor,opacity:.28}}),S("div",{className:"absolute inset-0 w-full h-full",style:{background:`radial-gradient(circle at 20% 20%, ${t.accentColor}55 0%, transparent 42%), radial-gradient(circle at 80% 28%, ${t.secondaryColor}50 0%, transparent 44%), radial-gradient(circle at 50% 78%, ${t.primaryColor}28 0%, transparent 52%)`,opacity:B?.52:.7}})]})]}):S("div",{className:"absolute inset-0 w-full h-full transition-colors duration-1000",style:{backgroundColor:t.backgroundColor,opacity:.8}}),(!e||r||y&&!y.image)&&S("div",{className:"absolute inset-0 w-full h-full",style:{background:`linear-gradient(to bottom right, ${a}, transparent, ${i})`,opacity:r?.2:.4,mixBlendMode:r?"normal":"overlay"}})]})},(e,t)=>{if(e.coverUrl!==t.coverUrl)return!1;const r=e.theme,n=t.theme;return r.backgroundColor===n.backgroundColor&&r.primaryColor===n.primaryColor&&r.secondaryColor===n.secondaryColor}),ih=ah;K(),K();var Er=null,_a=null,wa=!1,An=new Map,Ma=new Map,Na=new Set,Ba=new Set,xl=0,sh=e=>typeof e=="object"&&e!==null&&"$$typeof"in e&&"render"in e,uh=e=>e.replace(/(?:^|-)(\w)/g,(t,r)=>r.toUpperCase()),lh=e=>{const t=new Map,r=new Map,n=Object.keys(e);return[o=>o,o=>`${o}Icon`,o=>`Lucide${o}`].forEach(o=>{n.forEach(a=>{const i=o(uh(a));t.has(i)||(t.set(i,a),r.has(i.toLowerCase())||r.set(i.toLowerCase(),i))})}),{loaders:e,keysByName:t,namesByLowercase:r}},bn=()=>{xl+=1,Ba.forEach(e=>e())},ch=()=>(_a??=Promise.resolve().then(()=>(ug(),Qu)).then(e=>(Er=lh(e.default),wa=!1,bn(),Er)).catch(e=>{throw _a=null,wa=!0,bn(),e}),_a),fh=(e,t)=>{if(An.has(t))return Promise.resolve();let r=Ma.get(t);return r||(r=e.loaders[t]().then(n=>{sh(n.default)&&(An.set(t,n.default),Na.delete(t),bn())}).catch(()=>{Na.add(t),bn()}).finally(()=>Ma.delete(t)),Ma.set(t,r)),r},ka=e=>typeof e=="string"?e.trim():"",dh=async e=>{const t=(e??[]).map(ka).filter(Boolean);if(t.length===0)return;let r;try{r=await ch()}catch{return}await Promise.all(t.map(n=>{const o=r.keysByName.has(n)?n:r.namesByLowercase.get(n.toLowerCase()),a=o?r.keysByName.get(o):void 0;return a?fh(r,a):void 0}))},gh=e=>{const t=Er?.keysByName.get(ka(e));return t?An.get(t)??null:null},mh=e=>{const t=ka(e);if(!t)return"missing";if(!Er)return wa?"missing":"loading";const r=Er.keysByName.get(t);return r?An.has(r)?"ready":Na.has(r)?"missing":"loading":"missing"},hh=e=>(Ba.add(e),()=>{Ba.delete(e)}),El=()=>xl,ph=e=>{const t=e?.join(`
`)??"";return ce(()=>{t&&dh(t.split(`
`))},[t]),Pi(hh,El,El)},vh=e=>{switch(e.type){case"circle":return"bass";case"square":return"lowMid";case"triangle":return"mid";case"cross":return"treble";default:return"default"}},Sh=e=>e==="triangle"?"polygon(50% 0%, 0% 100%, 100% 100%)":e==="cross"?"polygon(20% 0%, 0% 20%, 30% 50%, 0% 80%, 20% 100%, 50% 70%, 80% 100%, 100% 80%, 70% 50%, 100% 20%, 80% 0%, 50% 30%)":"none",yh=(e,t)=>{const n=(e.type==="circle"||e.type==="square")&&!e.filled;return{border:n?`1px solid ${t.secondaryColor}`:"none",backgroundColor:n?"transparent":t.secondaryColor,borderRadius:e.type==="circle"?"50%":"0%",opacity:e.opacity,clipPath:Sh(e.type)}},Ah=e=>({left:`${e.initialX}%`,top:`${e.initialY}%`,width:e.size,height:e.size,animationDuration:`${e.duration}s`,animationDelay:`${e.delay}s`,"--geometric-dir":e.reverse?-1:1,"--geometric-rotate":`${e.initialRotation}deg`}),bh=(e,t)=>{if(e.iconSlot===null||t.length===0)return null;const r=t[Math.floor(e.iconSlot*t.length)];return mh(r)==="loading"?"loading":gh(r)},Ch=({disabled:e=!1})=>e?null:S("div",{className:"absolute inset-0 pointer-events-none",style:{background:"radial-gradient(circle, transparent 40%, rgba(0,0,0,0.6) 100%)"}}),xh=({theme:e,audioPower:t,audioBands:r,shapes:n,particles:o,hideShapes:a,disableVignette:i,paused:s})=>{const u=d=>{const g=Qm(d||t,{stiffness:300,damping:30});return ba(g,[10,200],[.95,1.45])},l={bass:u(r?.bass),lowMid:u(r?.lowMid),mid:u(r?.mid),vocal:u(r?.vocal),treble:u(r?.treble),default:u(t)},c=e.lyricsIcons||[];return ee("div",{className:s?"absolute inset-0 geometric-paused":"absolute inset-0",children:[!a&&ee(be,{children:[n.map(d=>{const f=bh(d,c),g=f==="loading"?null:f;return ee("div",{className:"absolute geometric-drift",style:Ah(d),children:[S(tt.div,{className:"w-full h-full transition-[color,background-color,border-color,opacity] duration-1000",style:{...yh(d,e),...f!==null?{opacity:0}:{},scale:l[vh(d)]}}),d.iconSlot!==null&&S("div",{className:"absolute inset-0 transition-opacity duration-1000",style:{opacity:g?1:0},children:S(tt.div,{className:"w-full h-full flex items-center justify-center geometric-pulse transition-colors duration-1000",style:{color:e.secondaryColor,scale:l.vocal,animationDuration:`${d.duration*.5}s`,animationDelay:`${d.delay}s`,"--geometric-peak":d.opacity*3},children:g&&S(g,{size:d.size,strokeWidth:1,absoluteStrokeWidth:!0})})})]},d.id)}),o.map(d=>S("div",{className:"absolute rounded-full geometric-rise transition-colors duration-1000",style:{backgroundColor:e.accentColor,width:d.size,height:d.size,left:`${d.left}%`,top:`${d.top}%`,animationDuration:`${d.duration}s`,animationDelay:`${d.delay}s`,"--geometric-peak":d.opacity}},`p-${d.id}`))]}),S(Ch,{disabled:i})]})},Eh=({theme:e,audioPower:t,audioBands:r,seed:n,hideShapes:o=!1,disableVignette:a=!1,paused:i=!1})=>{ph(e.lyricsIcons);const s=$(()=>{const l=["circle","square","triangle","cross"];let c=0;return Array.from({length:15}).map((d,f)=>{const g=c<6&&Math.random()>.7?Math.random():null;return g!==null&&(c+=1),{id:f,type:l[Math.floor(Math.random()*l.length)],iconSlot:g,initialX:Math.random()*100,initialY:Math.random()*100,size:40+Math.random()*100,duration:g!==null?20+Math.random()*20:30+Math.random()*30,delay:Math.random()*5,opacity:.11+Math.random()*.08,reverse:Math.random()>.5,filled:Math.random()<.3,initialRotation:Math.random()*360}})},[n]),u=$(()=>Array.from({length:20}).map((l,c)=>({id:c,size:Math.random()*4+1,left:Math.random()*100,top:Math.random()*100,opacity:Math.random()*.3,duration:15+Math.random()*20,delay:Math.random()*10})),[n]);return S(tt.div,{className:"absolute inset-0",initial:!1,animate:{opacity:1},exit:{opacity:0},transition:{duration:.6,ease:"easeInOut"},children:S(xh,{theme:e,audioPower:t,audioBands:r,shapes:s,particles:u,hideShapes:o,disableVignette:a,paused:i})})},_h=Ge.memo(e=>{const t=String(e.seed??"default");return S("div",{className:"absolute inset-0 overflow-hidden pointer-events-none",children:S(yn,{mode:"sync",children:S(Eh,{...e},t)})})},(e,t)=>{if(e.seed!==t.seed||e.audioPower!==t.audioPower||e.hideShapes!==t.hideShapes||e.disableVignette!==t.disableVignette||e.paused!==t.paused)return!1;const r=e.audioBands,n=t.audioBands;if(!r!=!n)return!1;let o=!0;if(r&&n&&(o=r.bass===n.bass&&r.lowMid===n.lowMid&&r.mid===n.mid&&r.vocal===n.vocal&&r.treble===n.treble),!o)return!1;const a=e.theme,i=t.theme,s=a.backgroundColor===i.backgroundColor&&a.primaryColor===i.primaryColor&&a.secondaryColor===i.secondaryColor&&a.accentColor===i.accentColor,u=!!(a.lyricsIcons===i.lyricsIcons||a.lyricsIcons?.length===i.lyricsIcons?.length&&a.lyricsIcons?.every((l,c)=>l===i.lyricsIcons?.[c]));return s&&u}),wh=_h,Mh=rr({mode:"common",order:10,labelKey:"options.visualizerBackgroundModeCommon",labelFallback:"Common",glyph:ee(be,{children:[S("path",{d:"M4 17l5-8 5 8z"}),S("circle",{cx:"17.5",cy:"8.5",r:"3",opacity:"0.55"})]}),command:{title:"Background: Common",description:"Switch background to general layout",keywords:["background general","common","general","\u901A\u7528\u80CC\u666F","ty","\u80CC\u666F\u5207\u6362\u5230 \u901A\u7528","\u80CC\u666F\u5207\u6362\u5230\u901A\u7528"]},song:({config:e,coverUrl:t,seed:r,staticMode:n})=>[n?null:r??null,e?.common?.useCoverColorBg?t??null:null],render:({config:e,theme:t,coverUrl:r,audioPower:n,audioBands:o,seed:a,staticMode:i,paused:s})=>{const u=e?.common,l=u?.useCoverColorBg??!1;return ee(be,{children:[l&&S("div",{className:"absolute inset-0 z-0",children:S(ih,{coverUrl:r,theme:t})}),S("div",{className:"absolute inset-0 z-0 transition-all duration-1000",style:{backgroundColor:t.backgroundColor,opacity:l?u?.opacity??.75:1}}),!i&&S("div",{className:"absolute inset-0 z-0",children:S(wh,{theme:t,audioPower:n,audioBands:o,seed:a,hideShapes:u?.disableGeometricBackground??!1,disableVignette:u?.disableVignette??!1,paused:s})})]})},renderSettingsPanel:e=>S(Sn,{...e}),renderQuickControls:({config:e,actions:t,t:r})=>{const n=e?.common?.useCoverColorBg??!1,o=!(e?.common?.disableVignette??!1);return ee(be,{children:[S(Rt,{active:n,label:r(n?"theme.addCoverColor":"theme.useDefaultColor"),onToggle:()=>t?.common?.onCoverColorChange?.(!n),children:S(Pm,{size:14})}),S(Rt,{active:o,label:r("options.visualizerVignette"),onToggle:()=>t?.common?.onDisableVignetteChange?.(o),children:S(Lm,{size:14})})]})},resetSettings:e=>{e?.common?.onOpacityChange?.(.75),e?.common?.onCoverColorChange?.(!1),e?.common?.onDisableVignetteChange?.(!1),e?.common?.onDisableGeometricChange?.(!1)}});ie(),K(),K();var Nh=`#version 300 es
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
      }`,_l=1920*1080*4,Bh=class{parentElement;canvasElement;gl;program=null;uniformLocations={};fragmentShader;rafId=null;lastRenderTime=0;currentFrame=0;speed=0;currentSpeed=0;providedUniforms;mipmaps=[];hasBeenDisposed=!1;resolutionChanged=!0;textures=new Map;minPixelRatio;maxPixelCount;isSafari=Th();uniformCache={};textureUnitMap=new Map;ownerDocument;constructor(e,t,r,n,o=0,a=0,i=2,s=_l,u=[]){if(e?.nodeType===1)this.parentElement=e;else throw new Error("Paper Shaders: parent element must be an HTMLElement");if(this.ownerDocument=e.ownerDocument,!this.ownerDocument.querySelector("style[data-paper-shader]")){const d=this.ownerDocument.createElement("style");d.innerHTML=Fh,d.setAttribute("data-paper-shader",""),this.ownerDocument.head.prepend(d)}const l=this.ownerDocument.createElement("canvas");this.canvasElement=l,this.parentElement.prepend(l),this.fragmentShader=t,this.providedUniforms=r,this.mipmaps=u,this.currentFrame=a,this.minPixelRatio=i,this.maxPixelCount=s;const c=l.getContext("webgl2",n);if(!c)throw new Error("Paper Shaders: WebGL is not supported in this browser");this.gl=c,this.initProgram(),this.setupPositionAttribute(),this.setupUniforms(),this.setUniformValues(this.providedUniforms),this.setupResizeObserver(),visualViewport?.addEventListener("resize",this.handleVisualViewportChange),this.setupIntersectionObserver(),this.setSpeed(o),this.parentElement.setAttribute("data-paper-shader",""),this.parentElement.paperShaderMount=this,this.ownerDocument.addEventListener("visibilitychange",this.handleDocumentVisibilityChange)}initProgram=()=>{const e=kh(this.gl,Nh,this.fragmentShader);e&&(this.program=e)};setupPositionAttribute=()=>{const e=this.gl.getAttribLocation(this.program,"a_position"),t=this.gl.createBuffer();this.gl.bindBuffer(this.gl.ARRAY_BUFFER,t);const r=[-1,-1,1,-1,-1,1,-1,1,1,-1,1,1];this.gl.bufferData(this.gl.ARRAY_BUFFER,new Float32Array(r),this.gl.STATIC_DRAW),this.gl.enableVertexAttribArray(e),this.gl.vertexAttribPointer(e,2,this.gl.FLOAT,!1,0,0)};setupUniforms=()=>{const e={u_time:this.gl.getUniformLocation(this.program,"u_time"),u_pixelRatio:this.gl.getUniformLocation(this.program,"u_pixelRatio"),u_resolution:this.gl.getUniformLocation(this.program,"u_resolution")};Object.entries(this.providedUniforms).forEach(([t,r])=>{if(e[t]=this.gl.getUniformLocation(this.program,t),r instanceof HTMLImageElement){const n=`${t}AspectRatio`;e[n]=this.gl.getUniformLocation(this.program,n)}}),this.uniformLocations=e};renderScale=1;parentWidth=0;parentHeight=0;parentDevicePixelWidth=0;parentDevicePixelHeight=0;devicePixelsSupported=!1;intersectionObserver=null;isInViewport=!0;resizeObserver=null;setupResizeObserver=()=>{this.resizeObserver=new ResizeObserver(([e])=>{if(e?.borderBoxSize[0]){const t=e.devicePixelContentBoxSize?.[0];t!==void 0&&(this.devicePixelsSupported=!0,this.parentDevicePixelWidth=t.inlineSize,this.parentDevicePixelHeight=t.blockSize),this.parentWidth=e.borderBoxSize[0].inlineSize,this.parentHeight=e.borderBoxSize[0].blockSize}this.handleResize()}),this.resizeObserver.observe(this.parentElement)};setupIntersectionObserver=()=>{const e=this.ownerDocument.defaultView;e?.IntersectionObserver&&(this.intersectionObserver=new e.IntersectionObserver(([t])=>{this.isInViewport=t?.isIntersecting??!0,this.updateCurrentSpeed()}),this.intersectionObserver.observe(this.parentElement))};handleVisualViewportChange=()=>{this.resizeObserver?.disconnect(),this.setupResizeObserver()};handleResize=()=>{let e=0,t=0;const r=Math.max(1,window.devicePixelRatio),n=visualViewport?.scale??1;if(this.devicePixelsSupported){const l=Math.max(1,this.minPixelRatio/r);e=this.parentDevicePixelWidth*l*n,t=this.parentDevicePixelHeight*l*n}else{let l=Math.max(r,this.minPixelRatio)*n;if(this.isSafari){const c=Oh(this.ownerDocument);l*=Math.max(1,c)}e=Math.round(this.parentWidth)*l,t=Math.round(this.parentHeight)*l}const o=Math.sqrt(this.maxPixelCount)/Math.sqrt(e*t),a=Math.min(1,o),i=Math.round(e*a),s=Math.round(t*a),u=i/Math.round(this.parentWidth);(this.canvasElement.width!==i||this.canvasElement.height!==s||this.renderScale!==u)&&(this.renderScale=u,this.canvasElement.width=i,this.canvasElement.height=s,this.resolutionChanged=!0,this.gl.viewport(0,0,this.gl.canvas.width,this.gl.canvas.height),this.render(performance.now()))};render=e=>{if(this.hasBeenDisposed)return;if(this.program===null){console.warn("Tried to render before program or gl was initialized");return}const t=e-this.lastRenderTime;this.lastRenderTime=e,this.currentSpeed!==0&&(this.currentFrame+=t*this.currentSpeed),this.gl.clear(this.gl.COLOR_BUFFER_BIT),this.gl.useProgram(this.program),this.gl.uniform1f(this.uniformLocations.u_time,this.currentFrame*.001),this.resolutionChanged&&(this.gl.uniform2f(this.uniformLocations.u_resolution,this.gl.canvas.width,this.gl.canvas.height),this.gl.uniform1f(this.uniformLocations.u_pixelRatio,this.renderScale),this.resolutionChanged=!1),this.gl.drawArrays(this.gl.TRIANGLES,0,6),this.currentSpeed!==0?this.requestRender():this.rafId=null};requestRender=()=>{this.rafId!==null&&mt(this.rafId),this.rafId=at(this.render)};setTextureUniform=(e,t)=>{if(!t.complete||t.naturalWidth===0)throw new Error(`Paper Shaders: image for uniform ${e} must be fully loaded`);const r=this.textures.get(e);r&&this.gl.deleteTexture(r),this.textureUnitMap.has(e)||this.textureUnitMap.set(e,this.textureUnitMap.size);const n=this.textureUnitMap.get(e);this.gl.activeTexture(this.gl.TEXTURE0+n);const o=this.gl.createTexture();this.gl.bindTexture(this.gl.TEXTURE_2D,o),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_S,this.gl.CLAMP_TO_EDGE),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_T,this.gl.CLAMP_TO_EDGE),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MIN_FILTER,this.gl.LINEAR),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MAG_FILTER,this.gl.LINEAR),this.gl.texImage2D(this.gl.TEXTURE_2D,0,this.gl.RGBA,this.gl.RGBA,this.gl.UNSIGNED_BYTE,t),this.mipmaps.includes(e)&&(this.gl.generateMipmap(this.gl.TEXTURE_2D),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MIN_FILTER,this.gl.LINEAR_MIPMAP_LINEAR));const a=this.gl.getError();if(a!==this.gl.NO_ERROR||o===null){console.error("Paper Shaders: WebGL error when uploading texture:",a);return}this.textures.set(e,o);const i=this.uniformLocations[e];if(i){this.gl.uniform1i(i,n);const s=`${e}AspectRatio`,u=this.uniformLocations[s];if(u){const l=t.naturalWidth/t.naturalHeight;this.gl.uniform1f(u,l)}}};areUniformValuesEqual=(e,t)=>e===t?!0:Array.isArray(e)&&Array.isArray(t)&&e.length===t.length?e.every((r,n)=>this.areUniformValuesEqual(r,t[n])):!1;setUniformValues=e=>{this.gl.useProgram(this.program),Object.entries(e).forEach(([t,r])=>{let n=r;if(r instanceof HTMLImageElement&&(n=`${r.src.slice(0,200)}|${r.naturalWidth}x${r.naturalHeight}`),this.areUniformValuesEqual(this.uniformCache[t],n))return;this.uniformCache[t]=n;const o=this.uniformLocations[t];if(!o){console.warn(`Uniform location for ${t} not found`);return}if(r instanceof HTMLImageElement)this.setTextureUniform(t,r);else if(Array.isArray(r)){let a=null,i=null;if(r[0]!==void 0&&Array.isArray(r[0])){const s=r[0].length;if(r.every(u=>u.length===s))a=r.flat(),i=s;else{console.warn(`All child arrays must be the same length for ${t}`);return}}else a=r,i=a.length;switch(i){case 2:this.gl.uniform2fv(o,a);break;case 3:this.gl.uniform3fv(o,a);break;case 4:this.gl.uniform4fv(o,a);break;case 9:this.gl.uniformMatrix3fv(o,!1,a);break;case 16:this.gl.uniformMatrix4fv(o,!1,a);break;default:console.warn(`Unsupported uniform array length: ${i}`)}}else typeof r=="number"?this.gl.uniform1f(o,r):typeof r=="boolean"?this.gl.uniform1i(o,r?1:0):console.warn(`Unsupported uniform type for ${t}: ${typeof r}`)})};getCurrentFrame=()=>this.currentFrame;setFrame=e=>{this.currentFrame=e,this.lastRenderTime=performance.now(),this.render(performance.now())};setSpeed=(e=1)=>{this.speed=e,this.updateCurrentSpeed()};updateCurrentSpeed=()=>{this.setCurrentSpeed(this.ownerDocument.hidden||!this.isInViewport?0:this.speed)};setCurrentSpeed=e=>{this.currentSpeed=e,this.rafId===null&&e!==0&&(this.lastRenderTime=performance.now(),this.rafId=at(this.render)),this.rafId!==null&&e===0&&(mt(this.rafId),this.rafId=null)};setMaxPixelCount=(e=_l)=>{this.maxPixelCount=e,this.handleResize()};setMinPixelRatio=(e=2)=>{this.minPixelRatio=e,this.handleResize()};setUniforms=e=>{this.setUniformValues(e),this.providedUniforms={...this.providedUniforms,...e},this.render(performance.now())};handleDocumentVisibilityChange=()=>{this.updateCurrentSpeed()};dispose=()=>{this.hasBeenDisposed=!0,this.rafId!==null&&(mt(this.rafId),this.rafId=null),this.gl&&this.program&&(this.textures.forEach(e=>{this.gl.deleteTexture(e)}),this.textures.clear(),this.gl.deleteProgram(this.program),this.program=null,this.gl.bindBuffer(this.gl.ARRAY_BUFFER,null),this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER,null),this.gl.bindRenderbuffer(this.gl.RENDERBUFFER,null),this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,null),this.gl.getError()),this.resizeObserver&&(this.resizeObserver.disconnect(),this.resizeObserver=null),this.intersectionObserver&&(this.intersectionObserver.disconnect(),this.intersectionObserver=null),visualViewport?.removeEventListener("resize",this.handleVisualViewportChange),this.ownerDocument.removeEventListener("visibilitychange",this.handleDocumentVisibilityChange),this.uniformLocations={},this.canvasElement.remove(),delete this.parentElement.paperShaderMount}};function wl(e,t,r){const n=e.createShader(t);return n?(e.shaderSource(n,r),e.compileShader(n),e.getShaderParameter(n,e.COMPILE_STATUS)?n:(console.error("An error occurred compiling the shaders: "+e.getShaderInfoLog(n)),e.deleteShader(n),null)):null}function kh(e,t,r){const n=e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT),o=n?n.precision:null;o&&o<23&&(t=t.replace(/precision\s+(lowp|mediump)\s+float;/g,"precision highp float;"),r=r.replace(/precision\s+(lowp|mediump)\s+float/g,"precision highp float").replace(/\b(uniform|varying|attribute)\s+(lowp|mediump)\s+(\w+)/g,"$1 highp $3"));const a=wl(e,e.VERTEX_SHADER,t),i=wl(e,e.FRAGMENT_SHADER,r);if(!a||!i)return null;const s=e.createProgram();return s?(e.attachShader(s,a),e.attachShader(s,i),e.linkProgram(s),e.getProgramParameter(s,e.LINK_STATUS)?(e.detachShader(s,a),e.detachShader(s,i),e.deleteShader(a),e.deleteShader(i),s):(console.error("Unable to initialize the shader program: "+e.getProgramInfoLog(s)),e.deleteProgram(s),e.deleteShader(a),e.deleteShader(i),null)):null}var Fh=`@layer paper-shaders {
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
      }`;function Th(){const e=navigator.userAgent.toLowerCase();return e.includes("safari")&&!e.includes("chrome")&&!e.includes("android")}function Oh(e){const t=visualViewport?.scale??1,r=visualViewport?.width??window.innerWidth,n=window.innerWidth-e.documentElement.clientWidth,o=t*r+n,a=outerWidth/o,i=Math.round(100*a);return i%5===0?i/100:i===33?.3333333333333333:i===67?.6666666666666666:i===133?1.3333333333333333:a}var se={fit:"contain",scale:1,rotation:0,offsetX:0,offsetY:0,originX:.5,originY:.5,worldWidth:0,worldHeight:0},Fa={fit:"none",scale:1,rotation:0,offsetX:0,offsetY:0,originX:.5,originY:.5,worldWidth:0,worldHeight:0},Dt={none:0,contain:1,cover:2},Lt=`
      #define TWO_PI 6.28318530718
      #define PI 3.14159265358979323846
      `,_r=`
      vec2 rotate(vec2 uv, float th) {
        return mat2(cos(th), sin(th), -sin(th), cos(th)) * uv;
      }
      `,Rh=`
        float hash11(float p) {
          p = fract(p * 0.3183099) + 0.1;
          p *= p + 19.19;
          return fract(p * p);
        }
      `,ar=`
        float hash21(vec2 p) {
          p = fract(p * vec2(0.3183099, 0.3678794)) + 0.1;
          p += dot(p, p + 19.19);
          return fract(p.x * p.y);
        }
      `,Ih=`
        float randomR(vec2 p) {
          vec2 uv = floor(p) / 100. + .5;
          return texture(u_noiseTexture, fract(uv)).r;
        }
      `,Dh=`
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
      `,Lh=`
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
      `,Ml={maxColorCount:10},Ph=`#version 300 es
      precision mediump float;
      
      uniform float u_time;
      
      uniform vec4 u_colors[${Ml.maxColorCount}];
      uniform float u_colorsCount;
      
      uniform float u_distortion;
      uniform float u_swirl;
      uniform float u_grainMixer;
      uniform float u_grainOverlay;
      
      in vec2 v_objectUV;
      out vec4 fragColor;
      
      ${Lt}
      ${_r}
      ${ar}
      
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
      
        for (int i = 0; i < ${Ml.maxColorCount}; i++) {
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
      `,Uh=`#version 300 es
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
      
      ${Dh}
      ${Lt}
      ${Rh}
      ${ar}
      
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
      `,zh={simplex:1,warp:2,dots:3,wave:4,ripple:5,swirl:6,sphere:7},Nl={random:1,"2x2":2,"4x4":3,"8x8":4},Vh=`#version 300 es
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
      
      ${Lt}
      ${_r}
      ${Ih}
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
      
      ${Lh}
      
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
      `,Gh=`#version 300 es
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
      
      ${Lt}
      ${_r}
      ${ar}
      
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
      `,Wh={lines:1,linesIrregular:2,wave:3,zigzag:4,pattern:5},Hh={prism:1,lens:2,contour:3,cascade:4,flat:5},Qh=`#version 300 es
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
      
      
      ${ar}
      ${Lt}
      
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
      `,Kh={maxSamples:50},Yh=`#version 300 es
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
      
      ${Lt}
      ${ar}
      ${_r}
      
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
      
        for (int i = 0; i < ${Kh.maxSamples}; i++) {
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
      `,jh=`#version 300 es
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
      
      ${Lt}
      ${_r}
      ${ar}
      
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
      `,Xh={classic:0,gooey:1,holes:2,soft:3},Jh={square:0,hex:1};function Pe(e){if(Array.isArray(e))return e.length===4?e:e.length===3?[...e,1]:ir;if(typeof e!="string")return ir;let t,r,n,o=1;if(e.startsWith("#"))[t,r,n,o]=qh(e);else if(e.startsWith("rgb")){const a=Zh(e);if(a===null)return ir;[t,r,n,o]=a}else if(e.startsWith("hsl")){const a=$h(e);if(a===null)return ir;[t,r,n,o]=e1(a)}else return console.error("Unsupported color format",e),ir;return[Cn(t,0,1),Cn(r,0,1),Cn(n,0,1),Cn(o,0,1)]}function qh(e){if(e=e.replace(/^#/,""),(e.length===3||e.length===4)&&(e=e.split("").map(a=>a+a).join("")),e.length===6&&(e=e+"ff"),!/^[0-9a-f]{8}$/i.test(e))return console.warn("Invalid hex color"),ir;const t=parseInt(e.slice(0,2),16)/255,r=parseInt(e.slice(2,4),16)/255,n=parseInt(e.slice(4,6),16)/255,o=parseInt(e.slice(6,8),16)/255;return[t,r,n,o]}function Zh(e){const t=e.match(/^rgba?\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*([0-9.]+))?\s*\)$/i);return t?[parseInt(t[1]??"0")/255,parseInt(t[2]??"0")/255,parseInt(t[3]??"0")/255,t[4]===void 0?1:parseFloat(t[4])]:null}function $h(e){const t=e.match(/^hsla?\s*\(\s*(\d+)\s*,\s*(\d+)%\s*,\s*(\d+)%\s*(?:,\s*([0-9.]+))?\s*\)$/i);return t?[parseInt(t[1]??"0"),parseInt(t[2]??"0"),parseInt(t[3]??"0"),t[4]===void 0?1:parseFloat(t[4])]:null}function e1(e){const[t,r,n,o]=e,a=t/360,i=r/100,s=n/100;let u,l,c;if(r===0)u=l=c=s;else{const d=(h,m,p)=>(p<0&&(p+=1),p>1&&(p-=1),p<.16666666666666666?h+(m-h)*6*p:p<.5?m:p<.6666666666666666?h+(m-h)*(.6666666666666666-p)*6:h),f=s<.5?s*(1+i):s+i-s*i,g=2*s-f;u=d(g,f,a+.3333333333333333),l=d(g,f,a),c=d(g,f,a-.3333333333333333)}return[u,l,c,o]}var Cn=(e,t,r)=>Math.min(Math.max(e,t),r),ir=[.5,.5,.5,1];function t1(){if(typeof window>"u")return;const e=new Image;return e.src=r1,e}var r1="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAMAAAD04JH5AAADAFBMVEUCAQMBAf7/AgMD/wID//7+/wT+A/4FAmYIAqIKnw7+//4EAisEAUgGBIYIewkFVhEJjAoFAuEFA8GWAv6T/gz+AzER/25z/wu1/w1nAggL/049BQUC/y39BrckAQQp/wr+AZYNOvx9AQkN/pELUvMFaAZTBAgIRgsO/7cJNQT+YgkLwRELIf5O/wlP/v79/q4IGAYLK4+kAQ1tAv4IdMpc/4xNMBF2/lQN2vTFAws9BLf9/3kJJgsMRF3+HwkLxfv9BVL8BHEN/9gMsg7cA/13/vv9OAqWA0sOofP9TAsIe/4FQqoF4Q/aAgsQwnKQAwa5BP0JW21NqgmY/f3Z/wkI7whGjAr7oAkLrGGf/JH8jg4zAj4R0Qr+xQ8VZv1Y/8O6//wfA/5bAT79/lQ1AGn8egkKdom0BgYOsfjtBAVDBoz9/zG0A238P/tsbQ/+A9rIig/HCEtvIgrM/1lwBWgIlmr62Q5qA5FndnEIXa+PthUMrqiRfw6SAodE/0cQm6UOirP5swuMCrEOjvo/dBVSA/79KvCgSBL9M1E/TwjUag/e//2WdPZ2TQ9ZMvfPxRD7aPpmOFqXSPu3pww5B/wR00wTgVf3y6dXW137ffv3c7GNj/icJG+4xvYQ61++CZOVll8p//uXzgyTKg6m/1L47w3cAY8EI1T7xvgKbkr7UsGBJPNsB7xL2wuvd5z3svmDmgipcGT8jez8oP0R6bNYuVpUxRn9LZVkqIijYxK7K/dZBtjH/71ZT/1myfz52fVm2WBfk0vxUFj+Vfv9/9plbfz3yl6VUl+flbNijrpfpfz5TZSGRKAI15X14pSt4vwQKMHOTQlKifz1sKW6A9u2A7R65waprffGcfeY/8iyUsFh3rn4lGERMUHJolveAs+PBdb5iZFuX8S8SH7Ekfe8Lwy0t5cLwsD3s2TzbHXa/478nLtNQ6NtstW15QvaKgr25FJm4vyXwFlPInIPId79dUr77fmr18BGdLHIS/mGx6dKw64L7v6k32XMJrWl8ELA3C70AAAgAElEQVR42gTBCTyUeQMA4P97zIx3ZjDvHGaMYQxjhhm33BGTY8h95sodkaNkXVGhKGdUri+SIxQ6nG36VUhS0rnZ6tsVfR2ibKlta7/d5wH7kMaTxlOVozEoHgU29/ayNC9YlrZdyVT+Lf/dAsDDc/xfzX+MLBa2LK23goK0aXhCxZ8qIAdXYj+c8zviDOtRkhEtRxNajHWLuCtdcfQqV2mgRlpDD6wJpKpBrGON27qa4nNeQOU8ViU0pZ2eCMN5mWO7bfR17Q9ItpsqgZJNJcJSq6cSWiV4q1zIDMmkqzAdpqT8gI5G3qm3YEyliPPG9kiwF7P99ghNn7zLs9EXFvFdLmlOdKBAp2ZyGTcI4JuBPYrWyGCYwgFwOhTmHeYC0zEDSp1iX3W71cqoW332M++OAYJUrEySVX0c5lzmDgLcAQ1yFVVOgQ5l+j1k6TEBidTUek7OF4T2kDYo2eVGwOrglKyGBXYyBrxFv9ptR16B+BJ0IFCsryJve0ZEuzNjLeEcw/0aK/kyku6JW0BiicnCBFptKAQRRNRrtmUV/YOn6GNMHXddsFf1YZCHMnFWgcyp2gnLOWTTBcVQVvM/FTgJAHl0NWHHzL0eqzuRXTDCEO03DoThV3kezhrtpNqKW0Bb3MSSAJMmmVnLEpexS8JrmYOr4KXz1cUmByty3N/sbEzBSP8tfGSCJ3caYDhymsPdGbwO4HAl/+PYDCZNf+H6kofkNk4N4Zn6NM4y1lJD7Tt2gyklnrR48dgbfHXgd9uzHvpamm3wKhcaLcawXWxL5T97dL7MeW3aZ7NDWksVZyZv8VQyjm94CDU7UjtbedqOCvB2DdE+wFC6a5JcEIgkKRJ8cfTGmW/2jMS5LEWWKiGY0BFaDNQ++2+sOifPMQ7CcHeFx+PPpcbzRoy4IKmVwHg/1842BwoGc2qlRVoNjCF59oXsrcBgVEP4u1GIX7jshIMqqPdbGTRJzMXcyyyiNG5fr5qFrUVntrktt4QdJugkr1kzNJCK1roWpTraix9JVMpZcsxGYsJlGiSyEgOFZzHy6YVlilnicmxUVkdX/PetzMBk92PNJNkIaLhmA30XPCrMuncWxOZK9kpLnqpYOOsLFFmaf2Mk8OH+BbwPH7HBX2KGI0Ns80gleH+Y6k0YZcF0sWgpoJA30BBbG59XaKyBHoxFtc2p9sFvyXqo2v2aRKN+1HLPshCibfZESAESYsLXmz3tT4wNMp0Wali+VPN93JIJaQ0AcXGrNMnSS0YASPcaNh32NhO0sWHKPhrNVpCBzyk4EWR/PnmKE+3s2cDO+YF6OddPNx7G4AIrZBPldw6tcss4bqzb6hBy6ccf3YaBSNRBFELueRFp7DXWNMFVAT9J1LNTntEyEI2gJS64oyKMKvSRrbpPQGE0rEEmHyqCl2oQravq51FwJXG0m/pPdRA6Xp3sSLdwGwNytaLg3g3VEE2eFESy/GijQPwmYPjwJT+bH/ax0dNT0NZAFQxyIqKzET00vUDuJ+T25QGCclaGZiJBxsjtz3YMZ0PPsq751h0ldwbZstMgHfnauk/7n1eZxEmYIPf5wPt0KJvg2V9bcYWGgua/Lvn/xG5q98tPLcGzHaac2+Cbs3niyPtGgfYgBT2OHgxvhGxzApoPxPoCOtUNCXX+ojW0ug7DOuyrOOG5GkWhaAzx6ZyGE8qbCPS1oxzPjcWSrG/ICNaNMKsra8bIlQVvmRQ/FY4WiHhnrVz/VfdOiOu6u66gG3NKogJ/0rGdbC+iPN1pbZ4HQAZODS+mC2z9dNBqSzd6mTQWKq+EI3fXgJQdqfqz6jY6Fbs4sWT/QkaLUOBnMhWRmSdrpTy769BcCql1UOmaqtFbDA9d7qEox8Lpa+TPXX+xm40jrB7EBK1lwu6IMud9xh7NBZCbq6PNN/QdTu0BVa2neF+s8b1dGns5tMGxQIP/+fiY60jZNp9n5D9MLm4NLWO2gXVG4xwDXHeHXMFEAITOVUGJRoBUwOV3miiTEPPzLrwDm74zFsW9zkfCASQvPi2RaF9qJ2HHWMJNxCHzDym6tNfXiEe28ZnjmHVGwlSvfgBo4afqcoTh4NNq7QQ1KrPJW+1uHEK1VvTghGa0DAePo8D6D1NCYgEPY239D/RQSUMxWJsAIi5KEp/3/9LH1wSTwl8/mfekwWyIhAwMPErzWxVSL7sFnFT1NqJ+Zb8hX4cqwyucXdUVkaqNeVL7abNtJV++aASn/d+Fw9qlVwplz4SqpVw5CBK7nq483nxbZ8p/8TtFwr8oD5uhq+lxfovd0x4+MHo1Wv14SJzqBo9Un1KCZ8NWfbA7jLeoMjnCcS8bjtKuxii0+0RPZlLS6NdhNKHeN2NSdCswa+K+aGFUTD9MLW9R7mhPT5i88TZvV5rWtuek07W/vBev9eJznPGkM8FrCZ53AB8+Ig7vKms99yRb5fpyoQssijTwz0i22O+HvjsjyGXpqseb4t4j6YW86PfJF2cnjmy8EKVF8sIomGUdVGBquOIDIlHsrgPkJEzw7KovqHB/kS+NPgs9nG9FkG1MJiA0GNwTyj5dRS0uiWTfSLf7jpL0ioLExajL/OJPkUbA6CIdKjpU6XrSY/6mE5Z1IDBoHX7tGx9fFkJZQPrPIW49pj9oUEykkiolzaein8mBh/C/0eAzYoFXHWJxYZWrv/ayPmcWsjfWyDy8ndnmPTldcJ05MaxOoIHWPcND2SOan44Wc1Oxyk59KHbiXwbrxB3qvAEA+Pd3zc3MkDFmxjG3K4ZxjHHfFXKNI691kyRLjmRCUmTQWnQo6XS8JNFBsTkqiRQpijalraTe1VPbpa1394/4PM+naUIl5jb9OQw4tXHsFyAoD/x8vmlYJu23hfowcTnJOXSMUdKum4IqKUd4HJguRiprd/Etw9K/NJ+UKE+T2v39ms2JRGhtNDxShw6kmZEdsr6fwVSzZUCgj/xK8CaD46MMqjtVmEE0DTPS7yo7so402lkAAr5A9TA8YbapYO+4tLHK+uBAqCsdrmkNB/tSNQxgrZRiBjhVSt904TQbBmEDW36UhZEwZN9TbWh1vtrLVYdkQKayJHgjO5aVftyaOhbtIVFjq0gImWcFJbXqPp+aGTaOzHzPptvWbli/tEz5BHs2WdU4y01sOWIdG+CPWbxSDnQ/KbYgddG1ggtPPUFvXeLdNH2EoslAveJl8GUVaLs6WWsoo3G2Q8KnvSkrNV13rJm4fF2jG2NKE3FMgjWPyCyVVZXDxk0WKQyzIcdGvhovfXwvS237WZN3PvX9Dh50V1CMuemc5AkPWBJzzlg8giqz/M3mICBajNsO3PSuByw3zV51gCTybHlfu/R+zXwVekhzN1C0gZCgqc3x8EUR5Mt8LndPRv3AbLnf2ZMLJ2TZBapthY8hSsIET5/vpH1T7/l1IKZl4pTp2eMVFT8J+1JyElnizM32GmBQTaTDJOwuvPCV3QDonD/6xjwgR6SA92MF+v+Xlo/BDyOZJpkM7QFh73uKxzX9hlDol/x5HVESyPM/HNyF6MwCg866UWXm9Jd2xsjrXyEKgjl11K41nEwzFzjyP0V9T87dStAustB/MkOwBaQoOCNG0+6dfSw2YIL2d+aAFbtewoPIATWJC+6il2nDFDx8Vlxg2a22oZG4My48gnrQEcDxOuE71wz51mkfvC3B8gjF04baNRpg6SGoHIAc+zB2Qqqn9yEzCXfpmpdN2kxdkiMQ/W/X7iT/RzkpBGvlGrx2Bs4pl3s8Akl3mRTsubk3x+CQH47r1ZNgECzf7IP0nV8lRUj1XqsW9+wNI0+oAx/lOGVsHcmalqdAqT/Rb+rp3wthEPxjXI6irxhTZc9U20OHSbYAJCX6MKHYW/P8XRlyam7KHfk5VTu8Tmebd889NmQ7hiuPb6bQu8inM/FOXkO7iEWd9hgyBVEErR+8P+Om2lFcXGp8DGe734LHfS2Pk7/pzSwPvdrkd7/NgVo0V8s5ir4NYME0CzGbOVoiygQKh+vexBN5PkUBa1bYInKhFqBi7f3FP9xdy5wmH5ByEL6YmlsN4H+lvQJBG8TSvwBmhcGUafV9uPlIYlkx7S81YuG+rzfC3Eb07PGLSnvKO1ujlkiGMoliWkYJ6XYpHzhP4z5odeImZqKxZT1hFN+arPz5Dw2e00ODXsBCGrf4jB+45ZT7UrN7VBRUYgrUJx0WkxNyMCSxRCIYwgyqxP8Zv9VC+6aiUgB0eIt08YI0fh2ZFRqSilUuRRvmt5jejdoSCjfaRFSca6RXh9kVAjX/OeC8Fbgdo+Ffx9K0zF8p4sLEk27kG2vWNThL82M/h1BScI2Kr8fOKkYdh+WXxAYVPhsD11sx5SDIEyx5CGwE1cQ3osdYdlEP3/AZPwvH8oc1WdqXU/OM6fdPELtY9JRSNHEepmC3ZWgsLZss2H2qwq00xxA81SAexVdwbL1ektQlJeVMZAGObIMXLK5lkb95dhjMzkc/Lq17iiAPa1uAovfIZZLe/kaNzRCUCr39gjN5YW18DwBEKdQkVriaJc5BKEHi5s3DEMukQIe9bStXDHyciJ0Xv84FSgb6OW6WuhFqtyjdjWTw/jt87MnpqzC9LTP5d6vqhMo3Y4u6dwfNAzL++6ah0G8ahltlcWiZPeGtcG104UJ67f4QMwOqq/jMIFw8leQ9VsbOhuOtjYqx9cXIaiBcng3fueAQPIz7hl+NJ2ltWAECQIyl81LAaRwlbECUyuuxtH/i/nb25kFilIsdm9q0qzIVxbO2/dyBPwsOdwI/A1NIhXctIgDDfKCMOLIhEHXE0TYiDRDEMkzWtQ9aBbO3WRIhTdI8MGpPh+xE3SEvZM3TsaSkSwo8aIp7vcBPSpNIUWc9dx2ihGIUfcCMA6h6H0sgzlYo2LzwzsSBG/vPLUKBRAIDClNo2hylJMPNHUF6/FyCi7vsPpUBU5f1Zryco/9dyqeIEYzdzRL4fhRqyDTW1lv0jlQjuBtfaUaKBPI7Hr/G7RcawKWd8xytCCHq0tGrABFlLf+tFnXvcFRUS9SdsaU+DOI67yy47KiS86yVHnkbvbnhw7R5+QMX6efQ0ueOVdVkKZ5o+0GzRYPc72WXnZ220/EEPvQ2mJs9umccvaJ9JQDlWujkWdH+bCuOl6OBriPwtt/6D57aofIHy0JVbraWRZDo7xiUeThF4JL+APjur4ftrBDOoDbMmJGGRvnl0iv71YPgcPgMSa8PT1ZvFkRgx3zPM6BFff0dTJbRNIHNd92hlQTTuYNVd2W6Pu7Myx+NgVOiFPeih7aHHc/Dn2tVtPIQZTLWhr1BSVJzNpZo72uzoDQW1D6KG7aCPz+193FdMxFtZ/hYE8idJqfsq7jHo6USnTep5tp8D4LWtSPqIJS9+U4cc8Ym8lJ94wuv8uj5DlIsflhtItJUoeNhAnkdEmUMIsLbGt6thjaw5suLGIwXg96aII8ttrigpcKpcdmqmOegLraj5h8AAQj+90zF3YhqscELTAFaWZuUAQMThYiUb/FNHAlDUttdbQAyP0iCmwvBlXj3bwwGkEZxh7Y8fY1TB+UUdVfjDXKAaoLYaWGWCmVzzxQxUQK7wSFq7btNyjcmKx2vXgKNSocDI3W0q3gacABoST1YfO0NC0OZ3VJ2PUAwXIcsOj7fJ6GGGw3hkT0GAMOIASUuHGB1NI2BNAAuhQtFj2vT4FWOBwA8AZQCJQw8v+fPYq97G8tFNng/7Ieg+y8KHAcI5wACkQOUMBG9bgUsiYNGzPHqgpWonRw8Fzw7aDForw4oGUkSvQQ4H18ev2sHhEVc+aMCAykFFh8LmGKQVJKhIlOdALmkAKIDBkf5txoCxwKdUAz0ToWOJaUGAeneA3pOjwFyZwApO7V3akpwjkl8oyOFoQqEjYfUC0cBHVCoAzuMMH42EggBKSJqxhsQWwBEu1doBqQKAktnbzMzwTSck8w4yPZwGjYeKiAjDxSHIz0HE3EjHAUOAk5RLXQHqIsOrysqUAHM8BmGZRVNw6Mi1QOeAQRaLLABABIkQAM0yABTbYCxYAC+HWBJ00xdN0r3YZU7ubbjAi0CrjFHxLMzaNEjFLz+4ScStCg4r358a5kbAtifbaHcTY18qVrMIdEEISdanHgWFdkBnM8/SEkTKfoHaS1aNTmZvNwAflsqqgZLAjBXyAMFyrIpbAVGV6oAKrCcPqAr45KYS/sfi9mObGiSlB0D+wALckOOCGOriDK83ywNfxUfTw5tHzwDGiJaJ4SU9holF5fx3X6qZhsRAQeNjT8E/kvHIKvUY1sAUZAea4Onlj9sE68EoEUB458HLCDmAB8MIw6JSiQAN73SPLEOfGU31KMYEYrTousmiyRtBTQ7ClaT3ANP6uFYKL84ahsIP6ssogAAK2ks+AYESgB6V3UYAypGWgKVqngClwwJ4MMim9fqCAHJWh0U5DQ7OVAdSk8dtdOMDCrNkgSBo/c0qyIuBDEFbkh0SUHxE+47GQEo0sga4YD6zesDkgAXwjKzLArVShiyFFWSYXkS3iSlNQsBUb4kAQKUESNv4bFLCMoBtfxJAAAACsmEpW4PjIM0DDK2ZbpZmBCz6FoZBgXsbtnLKab9EAxgAVmSeUimBgihp8IvMSfWAwTyz2AE0IhEJxVzmmrwNT0PncoCGQXQtXwua50xk3uPDI1DfqKHdklTBVYAioGcInu/CGIX1GcrkE1cTAHQHxBAprY2Ib/AxT4WBxZveQAd5CwBQsaMPgkdmgYbVQpqCW6JAP29BmFQDW+aDAMuXCMvfT9WrGXn00cmaaaXZvgDOV/4nwXQKgfTiEmisC6eemBCMrpfiElpnHRef3auBiVEA0qLWeFLEAUBBa5BCblqmQV/CgAZ1UEFS2EgCvpyuAMpGyc9BVooZsCBADmIoACXkboDAEwGNNmnABevAQcGNhceIVFDux3uWIIEPQAsjr5l1g8ClQpMAwJsOVsOFi0Uvq4cDl8PEVl0AAdaC6mFaVQiDNeeA9ECv47hpTZ7Qk1VRRwbdRax8vFXryTiYolAIwprBlZ0pa+KKl5wBU1lQRMCjFIw0l0YdXYDC6i9MgDUC6kp3+A48fLH86hBDQILLQBhZJ5hWwInm3QIHgYZEWvbV70xWqoFLAPERDLK4HM5/cWVKbX8bAMEE7o/Am2aue5ZF6OcLqqvVu8EC6f8aJbYBZOWXW5xKyBANEqjA6AskyIoAf5MBQGnKBpoPTABR+0/oFUHAU1VAKsOqV5NYgBBHwZZh1rUncwDCp7sSWwDQTYKBQdpCzmIrMgNN5QDEbEvW2QFgmmkKFOns0WDQamWLPHDNVGTniIfRQ5HqfKsg8Uue/ER8pZHd+ebUSOm7KgF63WiTIhrWg6oJYgEMYc0LhWELTvncXdcgScC3S+BnrjLYYsZK1PXQ4GJZugCuQAClGncjGcMCJwGMHx8c7mRwoVCQAMJPQO/MQBbcs68Zz2lDQgs/R85PVvPAzRJwGkC7MYIF/UDBRoHd1GhwYuAEoXDO6sFqIIUr3wOHGmZFK1zH11Bh8iGFWc8HgEoQwXvQRxHJDEUBTF/AplEfWUmWSMJpiEUvAcghlFGEQtETwA/BxQAeDBBt1IYKa4cADo6WpUuAAMg0w4DBroB1hgTiAJ/RN9REX0qcIM3Fb7b2AEEm+mOawIEXgFg1ne8ByE6fvMKVpI3IjdsAQETBiWUmjZGDQhjQTF8FgldAgNRNiACM16kCBXhkWoUp+4SP+hEEghL9k9wZjlmc6scT6cUqAASj5U5aTAbAwOEl3ICCG25JR4ffsEKYfUNKIkoY2UMcAkXDqEhrGQ2b2RrqaXjAx81CAUWeXVrAI4mGDm6bXtoAwYVMi4GSk5PUVtclscH8gIhvXQ9UiUA1unQH3gHBwkwq/5SRAaUD0GYbE0QL2MAiQbzlasuGxcYAwE0vhmvfgAe3CW/9BQfAiZ8Tnxx5COM3BRtf6U+K/tpYA+lJQO+LQPteW4WmCHRYyCQALcpWAIX8w0S5CQPI1seMBmCcEAegczCb/8FJpCzbAWD3H5NorMaMENXbcyM+SqnzMa1KAA9KRESUQB+C5mbhqFe5lVYhRtCGAK/a7AxcRIgu2O0PwDuLixjUViaEgz3FA0zqDci2tBRCSARPgRBM/NkGRlZeCFnHlEiyaQrgIgQyl66REcXNJslVzwimlyANCOKfrhClEyKOdFL7hiibMlFBQQg1jaLPAADCPz3BFXbRsbE1+oiTTkKCl8XnvRMQbUbRUgqR+ICSw/lJnACx3kIAhaIfB8W/BnkAGo4MoPAYEEA7RTnB5Sg3RinVnQRBQYS8wR+CaYzXT07BdYMDs8Gu44ABtULIyJHDl9wejIEAGo6jg0VoCpEOI0/YewzCgIzcEmGYDY8+rhtRfEyZQblSwUeDSI/X7sFhPM8FQbc4nCqKe0BtEIkeVqJcscyajxYOUfpyk2ANDYfAOmZD6zJTRSBDpgL/N5wnUqyClKcYB05MI1UBooALCvUhuAcyf9sJiv8GyJRzX/IQQCyC3ZBSzwcO9sXB4AIlRE2vh0HBpcF5grsAQPnqAA7obcALildiZ92TM224bdMmAwPQINWrPd+RCgHJxgDfwMv0YKRlEBHJnpxkJytDXXpANUtIEdWWmUSBAcJCSPkZZ0GEy8MDKof72cdh+oTQjqaLH0McSmDa3cQnJ6lQ0N/+aitLGabIwgrEzCvmmp/o49p5V0GNlRLPRbu2UehI31oa8rgCQhEB6mYuZpU0KMCA2URBW47L4EFCEEgFz8IC8xlQBN3t0iRJY+oxFKsIMEPAMBxbQZ5ChYjF24zfKVBA5UGcHmAAsQ3Zgwn9mMueQ53L9/rahkcB2PJEpl5AIasYhP/UBsSETYp00xgawArAIQDBEgPegICAY7xP353eEuT/Ty9fCWnKMRFNQQACMlLA661MINMsM2jlS7bJr8GyFo0bmasanYGCDqsgIONKQqkAGeBYAkHowDYzhhEM59lCAFQLOH9SCzwQAl9AQZI8AdUPFsoFXJbAAEoFp1vvyL6CQ8nDsdymYQNX0B+FM0EBi+IBmIX5R0i5ed+S0/eRBB2EQBmGBUDWLTLNyEHJKJOPiJaTmkSDpwQNgYCGQqA1LUHqtAwOYMi/of0CMIHTBipAIYEO2MKkkC1BQPDFD4Ax8nmll9bNkZ7bmwv1wIH6qkQQndEHQYPeXxUrLUnE28cVsctUWoZGjYVKWe9VAI7RFHZnmsoBWVmYD4xTWNtGZ9wFawr+wAASdAIf6sAjAbfucWuRAx4jNliQHDSAII30QYUYqZ4xSGTct2+WT1bCnw+AJcbNXKKSE8ZFR+fPATWLFkeHQcVH4CxT9sDtA1cAFADBk8ZBBaRRpJovyFHBAEoMwPaXYvvOh8bfQxDvxShtHKe4KQeeg/AXhcIJKBkjxwgXgB+PCAtPifdTwusJGdXJibqGQzCPyySkBZJpz9En7iGYiCX83wDeQbt1TdkV6IAAGxhL0wERTmBBzESBRUdFRMctnmVblQLazgBAsJXtHhcHCclXRoeywgpDynhVqyFWAZBYTWCEviIXzaHwMxdN05xDT5FAwDkBC0TbBYFo2ssKCNOTQkodAEG0uYMXix5sMvSBZxfQ3Egc5k+AjwvJQOEN9rFpuYXv4oFPCULWRr5AKprOYWuCATtAAlKBrcGkIICAd6cnwxqtl0lfz/5+hUR6q/mHdbFA68Qz8syO8Gibp8LetHFNF8tRAV0bEYORkJhTRQFxAMdPwUJMicmXlQKBmMsZwKoAMA1DGAAEQEnMhcBtQZgNggLxcHiAoCFFYEMAd91E7K+4vHKXBbOfJrOAG1E1YEkqxGsNwUr0w0pR2MitIQ5BlqXAA1atwMCSgBYnTuUtAxxNg0ApC4fgrhL7D5sQQM+pLcGg2RmHwIZNZPGC/cI+3Dbb8WlBSCJ/uO2txmjCBULLyHgqeRjEBLnACxYAkBvBQE2owNsMXy0kzWqADm6Oh7HbSK2kQ53AIoKAFWwN02IAuhiBIQgP30OBTUCcpQr5T2fJjB+bUd/2g5Go9sMv5CrnFlpfAWsi+mamCLtIz5VFsBrbb4AM42rGna4cyoQ2eMO3z8NN8BeNKCKBQp3jFrOL+zqP9WWCQukQGBjmPsTAChybv4zgnVctaQ+ynQlaFQJtTPSxEAsRLwRAK0pStgs2M0EBQtIBmKomNWHKHU1uDIsAg2kEHvlUc5/AgICJ34VcpskFZHSgGFydLhFCo6nCXFfWXgIGgY6R9CKIkFdswK6euK1SRkYAxdXV1Z+9UWpQQOzIqloZy0FIoAZfxX7FAEasEKHC04pAAbnGP4CkFFkEZniWC3xBD13ADNArAFjkW8nICQKAOvmzBI8y+QwMBUgcrY0WJdtSxl0hFiiptgP3hDTlmpdVwDTCwZ0BDrZS0eTQt5GALQLQQJcPsQNOkguZZwCIMTEeadTAyR+ijoz4Qo4VzZZAAAlkSVs6VUcZJepUq0Svzx14BNIbWLpMC7XFJGvfVpoWr+cAI4twmWi2I9wqgwAaiwDPtB9E7z2SlYSA4hvaKQ1nAZ/MnZ2kRZ5P60FIq16lCYDVwVsKAx1BqPRgzsOZvKTPIoBn9kCKTDuDtMFqtp2nRYWNRw6ZBc0MvZ2DYu0CLhiWBeCK9jSZwBQ2CySAafnVwKo3rdJXGWGUQv5gHlWsQQUAFUmWXi4AQNX/oqvEnkEUKG6tlZ9QkzDT1jLpmR9fWCg4wByAi0AWeNCBgYJ12ItvmMCNwrVZkYzcU5GBs8aT0XcqZ04IN6FTgQuL9dZDbIa1W0ER64dUb07oB0eE80fZ8/do84xBFGBcwGbppkJq530TW9GuGMsjLJLNAWrBU0KAKYedUoDH3QB0iGTAE7OOxuOVL8BIAMPUxKLA7HUBjHBHEQvFD87HYE40ZqAAXEF3+EI/FQAACAASURBVAA5VAcYSqwlTR4TFY8AFHwtHQXQhYMABwj490xjbrxCQRY1FA0MBmQdfy8KK5JQK5jIhiNb0AgjOAP7zB0TqcsihQUwRXSdVE4CD0RhWQx6EEYLhhYAeoE3P05iEwbgIiTEHEUiq1SOJcmGFl7Xv0dlavCgAliw5QDiemOUAuaucf5lhTXGhc5AoiqoZFu0WZDr+oQYAoJy3YAB2FsNETiWuCXLoc1tIQasfWYAMgQUTgYARFslHwpiRDUs1hBRoB0bQ7+s0NKTRd1E/RCeHiCeUK9JN5EAdJfznAEq8htHb5ADuUQCf8tY/UgQKaRCDSYrhAiA7UateS9WPksK2cYTfUrVpCTmA0SUrFBkXh0Am/veTf7P7Lb4DU8aKbKXz0zdwW3XchzRimAwkx59hHaKO2GnMbYaFW0YBYkNxWp1SEXiNNCm5g3DNIMgtw+ShZNpOpYq/Q8AswmkIiOEHX99N+JMMAC+JKYI7yrXvJWhZgcNbtz2wQA+bk7APAHTMxnOjSWcrcbzX+OZWahITJEaSlVq6X0QGs2kD7jsDlU8ixd3KQOKAgHdAVMANmNMOIuMjEusSjd7Aw4HHBUmlmJgCkxWYk4Veq5jVQ9CFDiuddoVjHF4dDYARDwtTkEhkSROFdWSdDsWaCj4BExuaA8OTiCxBNJIORyAAoMOTk1iT5wDLiZJBrs7VV4uAKKQCxESEKAfymPGhzOP0pVhBGA8ol5iCxpyOoZZFCJJRRXFTm8sA7PfEnuAEgFx0kBskwNQZhyzMLaesB4SdgBuQAKmhMetRhYAICQAP7EL9S9J8rk7xDAYgIxMIlDWBG0DAW8BYAdGkayHGwwrAi4b/r5sA0rCezgdXjtnijaFR5eSBAz/aVQ+mggCDxmYem6hDQtN369pqjuUEgAYD0BSUCT2CaA0BkkSSiDM6jOEQDOFjTDiIQAVX1TPI7bMwK6hF1sFT16bBoFTnVAAFcgndTYODzc/52xpHRZyNxDDkQBPhGMNhklGAbYDJLs3NFGGnC8lCpbuAl06ZWbRM0QQJgfnBAVVCyqR6L9SLIHQDAVNGpYiAIc1AJk8AIAA0TfDOzNArLrhf7hEtVMnMAEBCT81VCmAL7wJ+AKFpQS0Xx0tbQDcQgEJZzcdBW4AOQB2yAAFEeGWwhWAatIHABBbsCfCPlQAikYBjxdYEHgjNAUNL8OWdGkAXgMfOQDJ05gDZyTItT4pIibKF7+xXSp4Shfkxy9Vylsra8P4h50uKHAGw0KZJbkH2GZs1xvMPI3ddzg1sNxcsWHdA6IsCN0GeRJtVDCuDUWwaQAlQj0Ad2Ca6wMJA8+cfEoKOwP0EoXGHg6EdQUZaed7cUveOVMeswMfGy++GDwFsSsb6S9ehSIqVZF71JbZh6LBFLIRDiAACUrQGh3yN1sIIYIkUOeTKl1MTeQYCiMBFATQgh+ynTsCSAOav9AxNUF/AClE0gY7BIsUJiVNABBFJRT2FwgAslkF4mtM9lMDI6AGHrsDBEMhcPQBAnwmdg8o7YkIzxJYkJ77A35vQ2M8AOfeGivv6N1CumQj+RUGPQOXLeEAqgIp1Ig6o3nGdRl8PTUJyQFDEAJ/KNdr3gkIBywcNHDoiAfNW0CHClyw+AbbsU+ruOwbBAncmpU0WePmFgtJd4UAHD+zLgBSQQAugirUKWA8ERwyAjfDPLchDh3EdJRQgbHANWS4bDX2QWzJ2mJZh18YFTBxVgJsBe9gFSoE7VZXKLlzBo5G6q7l1hLxmQMMA6MLWH9PJUb3QgGZC4SBAx0BINreFj822QBjNwMgk00EK/kAtPUvcwxhc8cPRQBSsLgAbRwSGiMBLa5gDN0OekNWCnc1aV9sqeReuiznCC+PLMjJAh4xhq9iAwgOI3IvvyBg2TibaC5IlpM0Lkp8BdcGL9/LB3D9u3oJVwBZDSkkPQIITsjVS5NtqzukBoSUItLaLUeGQlRph9bxmRwAOCK8upGsTd/aP9AhFkwjBnErDQYAAT28k+5LG8IaPTLcvCciEHIbDW8PS3F7ZABuCV2xjgQ+9MHk5jktIvwbTCddCpWOGVBD4QIOfa+MURkdX70FKoRNAA08ttApUKfTq7tHm6YZAJYNRtEWHxgn4AKWIzQrKipAgSK8tk9aOQpky24DUkQGZnVQoRUBP0NDRI/UwgIAMfAoEBSLZDEgLRO1Br6SV38EF7rXIx/JAQ8E3EALBQcSgN0AFFDXMM+Lcw4EFpWDb2knRW/mRYYdfAUdfQLwWhkUCJQyms1ksgTMpHhbAHil+gEBS7anHDTwiRpCrmULHlgkaWl2VL1GDsrg1apysgeLQcKytiGpZUOcDMqz7zAAQwIiuAc+MjjuBK+JmoanK95NcXD4JyZd2Nh5dmU8IRLLDQdeCTYLvtBn6g+P6dw9JTYeVpoGi4ogu1N/K1HYkQC/YBpZAtrEZABeIfY1qIPPzFLFqQ4DDANRwxLNOQFjDca2WfiWsYh/pDePNz8H8AwduiJsSFkTWQRoen8WGw4Ahh81nyQBP5AGhR0E26ZwQ6DHcrwHTrJhA8yogTgLH9PiAFsgFGUJZgB2SLsyWzN9ASa5CB0yXwEJCam2WKEPNT54YlMBn+0OZwAdDwgEA9SnqxNDFoEDQT0NGaOFEHRADFm8F23JWUQQGhMCArWvLhNCfHChBBcNC6QNK40boQEAO+lRHA2CUxLhZyStpJ7pkDc/Cj5S9VMYHgC1PkR/KyVZmwEdKqJACDEcjSYbdxq+AKHVJUhxUMLPdHUdbAACCP33H9UAA8AELkYySGs1NZFvoAsnLu86CBTGMDtrpS3xOIHVHOVVSwUjxA3XFS3diDMPLbOzB9k7Wc9QwVJ5rhsB6E8S1AAGLXom2BIGMhblrl1bFXIYjQSmRiUtBVEKRbNsx4GKS0NiJC+HPpi9LQ76mjyf6OVwqBcGUmYEXgMTd2A6HWqzv7eGEQxBjkcBU/NVLCeshKpDLHJlq2tKGXeSSwFCJS0yAwEd0QEQYULiWW5o1uMgCv2UbVQVInoFKCv7FzYEEgB+31t4HjUs6mheCcGtRwxkMsMlBBHf1b0ADh8dZLtXOJM2kDUSjgxbWZmpAjISVgRbC4sCJugEjdR31gAp7hMAnkgTM5YXSQOZPGsHOAKwefkwknwPEBMqfn0NhJUI15ICbM0TWmmseAWuYeBQiaoWCRAA1AKbxAo92wPXEUQw7wDfnSIrnG4CGV3YXaBnPavwW4OXApQBfZxDwQ1iC6MENCEJAOKZqDFUARg48iFDTDLhNwWjqH4WHAE7PALJFQV7EwMBmYl4Mx4WDqsCAVgA3AQC/Ncp2LMA2aotBnxeNApPDKe9EVSiGS9JMEtKwJUIlwMUDac5oIEPRnapEikLMwAhzQUgJ3QiA/CiOgqWe23hYA0ZAglKDSQZOAEOC72KBJoavjfOPF3IWRciaEYtEzhLKwC2bklkNZgpRwI6WBtPAw+npsDsD6wU0TJ18JCbBy4aNIHPCstFAhRbFzkDOiYSlyULWoWJuUmHMaMPQhe5B3kbXkVL5bZfW0cOMzb+WAAAkGLfDwBkZAAVpGI4umrpsOchSIGKAzcBIjSXoBNokAlDLAFxFpsCbPTQTw5xswgtiyR9QVUGBDzWTAaVDqEAbCsATiO9za1IUezkU2NfcW/LHFaJ0Z8ACSpJVAV9AnL57hOjBs+jBFaPVyvne8dqLUfbF8GOEKVCDVsBLgxdJgBoClkAqUMmZS9cZrUUCgko/DTSHhYGPC75Dm1CIhnzGV44TgJ57DncEMTOEBWMAIEzFCASqi8BMQDtz2WwAChwVFEFYF5qEVJU837Uyx7fUGxE1YBGgu1N0nEsGiYBARCJGiv7nw4CCctmfyoGrnruhwzdwJUyHQMCWypq8T6caAAE20uVHZAlymbvOgSEAwDthEIcfAVjEQBvBRkXkhxrAm2ikI8RNt45FNuOoFokRRdegaaQOtexKJK1HiUAJWEDJgZz22IINjqFaReWG/QEzfsCRBPGyDdYRgcCrzIksE9ZRSXiAdKtH2VYAuzuqgMa3rADi5QGUH9vDzLeOQIEWwAJV4ubXVPDh5EkEzIVBjBkdMcxmAdVxQcDjxzkZr7HeTUzAQ3p9AaLaZGNHWb007EKkvOzc+9NfzgpIllL5myLFbQLygM4XgYF1J2Tvk0uFwIOEtlkSmFFA/yLJ80NAoMAXcbeHgxwl1jcouxbixCh2lPHTFx3qtaG2fp20wrwOgAL5yMrCgRJvQQtg38vXwf6doIW284PZBpHpsBJPzedw5AHCAEMS7YabRQzbkW6L7ndADPqNCkhAZiLdAMYfiZIPOYjGAwGD9Y6vGuiItqzLShPPJ6nT1V7ZoqepyOwL/dvFVxifBwAiHaMARYTQUxgAgACKxRvBh4kjk4AAwUq3gAAEeZC8yAMw5i22C0+GDtgBDwBXg98AwkROUA8S8YCBF903leViZjUa90cdTEOBrwDXHw1Bg8SIAD9EsSgIQwFDEcasGfBcl/3AGhtMD6YjLVaO7gLSl0BA32wU8o5AecqKYOtbh4BdQNIjo0geknWgXWS7wGzHxZ0A3NqHQEBcwCtNqlyt+c0AOkASngGAApBSYNSsGARwxoqz0NA/ggLh2AmkXEAlkauySUDu3QbBNpQUzkdYm+uYokbAjUmTZkCjHh5Zg4uAQ1OY2Z3mUl9vCwNoKYnFjSlbmiP4RmPUKK7eZ0DPgnn0ZqDmJDuA98yAQ+aL1PCSm9NBjcyE3BMmwCmEOyvBOilD8z03gZJS04dEK5yxwBKUnLULgA795xy0+1MXWEPe0MSTWdOSllnH4JfHofxViJmgMVAnbIMYSY+wAUMGScQ1g8AYqARnwEBAwBI5pMFeFOj84MHBNMeuweIjvkDExPKh9omslGCSVgAiN7YEB44Qpp2LiBjPdarEADOBIQdaOdMeA1XMJ8TpvwQ2tGMe61kiAcdEAoCrtBNJ2/Rhs5WfILCBiM/lIG64B5EVH5MfuQS8x03Za2ACu7cEw7NMQ8fIgA9EhYzJYmjV4svwhdqDI+guRTTWvBAXB1UdpDG1QI4DIY3NMjq48cHAg/PbAeQEFlY8rE5ClIACwBx5RxSJp0jQxFhGENVSjUQBQw2iMOKTHxkGjWS9SnbArELcrY0rwyMZT8ShykQV+FwUJMuUgaIWSeyRBZdbRACRCCiiSAml2AEGGImDUh7HGwsHG5KaxaGKsADQ18qC6KJsaYtDUsAATMPnDFfNa8EAH09YH2HsN5GykhFWAxNkwAGCSh0Vh/nMSOlhmUY7RVMBADQmDc6QPpXOVQoBbAMOyECuunUyxPgsQ0ETnBwRXQBAD4Z9IYX3tRMpbUBBbEOtydiCAIYue+9ssJjHgR/2AeVIIGbAmlLYUymQyRwZQTXBlCWmgNl48hVM7QSIL0CdJNSu2lFnk8fiZUZPRFODQCEH0ExjxJKSHJHTWlhSvJmIZZqczI+ADBfRQ6D4Q78UtkAAwsBw2I4MWsZlxhDLwD/BwD4WAUGCne4shiGGyeronSUAQXP5UkAOZ+BfwIRRANQS2eyNSEDcP67cPQAAA5dPwTl5Eg5FHSFGiQZF6BZBxttv2GoyEQFB0xSNBUW/EssG1aRABX0L0oXTk9w9P/nm+ZVMmhBQhcIGxhYOHHoHwNzJldxFQB0KHapYgBDkY+WKIQBBS3cJQYOvmYAR0qKAE8GApuhVQDTKawrE0mPBQG0gt28GoU0YHBDwfqHHhjbkDpoSWVWA6kEs0e1jAIvmkyegpM6G1IBXUzELwUOM2kAISwmADRsQ0MwYxeYL/A6RQABzliwKBgSK4MIxgogDTzGA86dDMa+XUMCLkazOuVDGApvbCfg4CQac2iJU8SvkQMoMrD+PQICV+oinEEdBm0iJT4MyAhTZgFYEnkWnG9xn0y74ilvXe25Jbli4UIJQAJDDjXiA4QDDSiVdiMi/rXIbh7VAPAPxA4UU/bFj9kDQwQKkZtHAlmRGwAt1n4c5uKmg4kORgd5WBq/V17bNiFuAu4AXIauVmwyb1tJ3gLMkljMvYJpCGEM79RBkhofAX06o1gaLwLwTDaMDQEFuzw6UlE9ASVc4VhyijlwMBC8q5TXBwY+MsgHe0VJoAJjlgAUvh8zAAcyNgUYl0e7u2JdGR5GbEOPBQRZBIQBZnrZAvJGzYKVQg8nTwskXgRp1hvgBRwEizz0V35fMqtosBADNwJ5EsGJBAriES8rADV+1ohgBwcBL3YBFAiISgIAAaiaHtpdDgh2Oj1Dg8G1gzdxdGkYQwW7CQCTNDW1GGtT5qJptqfhAAM2bhqP/YwZCWvDU8wVZmt9qQ2yMo6+KHLZ/dslAgWy5BanAIcBnb5hcjI7WBZ6AqTuASP9LHZRiHh0WQ1dJzgqMXGNqSWF7duSohXEqt3EAck4ZwUVVX45ChZEIBYeFnpOC5wPIwA/Gt0cIcKsoqTJPZ1UTRMBWA9OMqWcK8/YAIvfnzBhEwXifwgthgYgEecXBAsQZSVfVQ0ER3w4TgE8iE6ZEIwoFTYzUwGwt2El03Wp4Q2IALsOJnVYBGZdKCUBwQAqAFqlQEZJRbtrwqcgXlIIUx2NcEShuvIBbgq0XVCNBAKhUT4JQB/OBgqIf3FzY6V7OyKAOAoBASg2GU9GAA4AfSMKojG0m5gyqAe3MXWTUgDAAgxFtBcbx3gCmAYBRCEIaWdBmXYDgQdPhQMSeVkjt+IFTuC6Ij8N8+cIOhMxFvN0DJU7rf6eCTpJ9QNR1LoQQQMgEY26fApxVC5HOGr9sKU9GORpdSRjAW4rUEs3GgRFo9IJvYmKIxn3EuAwADMMjc+dCqyePSGpQbkhEXoVHwb9SJ5eMR3zbXZ4JW2BqZVw2l7pIXRrAhSAEAVRS84yK4rNO2l2wNVcCFW7FQwbADpohDhH+ALV5AgD4rQpGReMQ9tkmLIzbxPPHStlIdXCbS1hCEj4yktcH8cO9QspuSFFc2sfFMjhw8WBfwH4AL00SwUDOthSQB54xEsG0i0ACE7WuddaHtLJZxcCSUEYrDRF7xRceFE3AC2x0k8HnShj+8mn1AICDQvHh7yrNLLpdSMBOF7XG0MIKTpg3XePZSgxj4EUDQW6ERczAmkHACMqRzp7jwLBHE1J+9rgGE0jMKR9eAC3iUeONakBJAvMALJ5jyVnHDpo4HcqIQQqJDKFNBhoGQpAAb6m34tpMCwA0p2et1pv9wIkr2yOkSgpxQLKc1IqDDsWJgQWiFnICOdG5B2pQ1FQEqBk2k0FSQ8oLkFGe38tCE61lDAABt0AMaACES7m5uDMWkOQJp0/Hg41dp5mhRNyv+xrYjkRExpXAACXB7ToUYIOVBcRGpltVbe8OYgfXFsByY4hGhkpkyoB7hcF6K0uvEqfZ3griUwBA1c/lD66CQFPcuK8UwRxQHrjeyZEa4w1vRQqYTgxzxgQEhpdGRUUHRNnf4vqR4ObYGCWlrtDMwhWI0ZhExohPDYcfbYDowruYrcukRU+j0IGABZOTatOWA6DbwRHWnODFRc4PImVa24k7ATGb0kbQpcSsL4YFbkgARWhBHl6vFpBPRSyVmOdTmIXefPQCLgLUWUpNV+MAwdW3p10p0eu5BxC504BVIXy9c4JWFeJA2BjBxPZAnIBVQAZhQU1ADH4DjnMGeNHLOhzGY0L6yQtbYoXAJyb6u1PF7UZ5yAt4JwGYldYBd0VembYLQBnVTpvhSA/ckID5KwqDCHKBp0YAiR0oOcfXFD5GQY+oUJH5JqHAR8UBB9QqIcTPwQDE/cukJsaOVIbAuUBaxEVKvd3i2+Q8BAfV8nGOwKY/DtMAgkLMOnoHpCTARcGXgIUhPyYDnVrAExDQSJ1gGIMGgtYAytm5mAuUxtoB58TXTtv6wUAa0NdRSmbkMUEc15QPzEmWRQCSiw5cA1VoRQfWtxc+T0F03kr1T9b7QirrbwAXiw9TpIQLwMRz1BPIlLVz2C9KLQez0US9jMGnUkwCDWWKKWkjQlmXDZjQFxL7nsoey5VQwonAARTHV+7T2o2FlIjAghKc4pLVFWlP5YBH+iWBrccMUpWvxfLgF2Uc3GlpxBgKSA1C26DD6lECOuPBZ1vBhzxaoJkOfOGBXEfH4SpqLmcqQgHLqpA2FJvoLGFBTTtEVwPgIAWD5czgF1YKwbKK0omhid9pnsG3sdBFgMCnWEwrAt/AAxsDcl3PWYuBXYZt/VAEHZFRyu9ERMlZA7aGdcCBgAJCPb3D2AtAxKrHCcRQEh3PMxxSgZzhpKkABTYngRSabRPLwAEwOdIZ7q4CXUDSQBW4y0NAs3GAJEzApI+A3ch8L5wJxDHl31utHwtomsfuOkYFHczQFQ9YpEkspI90XQaQREGQDYArfYUTT1n+WnEVRlkMK0YFEehewNFXB9Qf7NnPPRJozTB8ggFWhokACEeqsVTFD4NFOtfQSlGkYutE1BndA5zBjM1zCAsKWfDYBYCKsZanqqU8mgF3ANrEAI/HOsHDjgi8oycUYmlahbDEym+E2RZoJ7CuZQvFIZ+Jo+CNsk+dvgAXSsCovgCRS0tyH+aFYaA2V8ApQLIFAW2ZfgiAlIEuwIO4Ap2I1xnL9wAdig3UgIGf6YE6DbBBHsBdxUYPHjSAHNWkIRV4yToTJo9fHKeIa32X0luKS0KMxP3Ko1eRBJCWkIMxCT0QmGFVau4JCE8fyjMBrtGXRFQD0ey3ylvRggAFQMds0jrARM9SsnGPBPwES6Nxm00yQBywllTABaqCdwPMUoO5Qd85Skqddq+OgvwnB0cAXVO92EWHA4IdbRkNjHKtgz1P9igRVKWJTcjwZrR8wLfBG0HCOFOoHq8bxdTQkAxKg8nE1DGHtA3kQgro0sY9PUYwjnZqgN5FQeHiEMAFRkElNIELGVYpCzs7psuagceOx6VnFMNPy/MDQe9BwEqPVUNBAhc0tpXAFewAxZ+AKsGSriss+52JIsIOj6JVHuNtiQnblFpaV8ED8LHvw4EmBgHL1UP5gNrBQ0SQdz+AxUBqnMDNuBtmgbCMweoGxIq9AbOQIyvOd0DVEUOXzQAcJCuFF52j5Jz5aHRQ5YwMny8QQJcFYgAF1sGkRMQBTDDzDdfK4SKytaorCm44gSOswA1lc1IVWqFuh+6x3LnBSUAE2QIWigFHb3YC1BVDwWdb4eIFzrNRimjqSKpwzltIIWEdI49Mh06XQYKBw41oWjUAHwgEoKXEKItKQEDAAsANWhxAN8K2QR2g1UjAts3mDkh2jA/LHK7BM5OEQ6oBqLLHj0aA3U3MX2Kb1wEBNIHNul/ogAnOGEERQWVVxvZA01dshtiBA9sUJqjJEs0APzrxA5TLhld+ImbOIIBSAJ5CsWQ9nwDE4EAmwYAFsoF28p6D1uFMYMFfgYtE6qkNwAATiwqvE9QADoAAQBqF4wG3QAumBeeN0klpFMCJGmFA9QrBAiYUiAsAFvNnm/HCXOBHKIZXyFlQikDC34xeT4IqQES+kh8NAMYAUEAvgB0HiVoCiMIbI4DGSYNQndiOymW01MRHDwWzs/FkmNBosBbZlMJj0LSAQJUiguvPQAHSxcATgAEbkceKlAmA966PQGGvYaul2NcZG64cOS55stIjxIVAZyuYlwBAVoJLrV6cSQeOwLpDQQb3gMFBUOMOKCAHgTAJd/0fsZGRCZz9eoBhQZ9Lx+BmQgjUNWgNZEbkzIzJz7Kn22XMHV5p49UihqXk6EAeqS6kDqzQcAcjElhAwsAIw4bkjXuBXHmkwJFAT8NLgCQSA9fAmoWAII8yBinKIFM5qNFDVITCBY3q1P2BKNnIPIJoA1wSGtOVkMVL0wuW3qGmRItFEJdIwMNRwI4VlZyFA5ntqYu3bk8FuzvX73m+0e8MiSObrkfXIS3PqwgW30csgKb+sNWNAqkAUAHHBcAHisPF8KyNVwdjib4CQEEqB8BBk3RmxoOcAYqEdnBQnikHk+GCzazSTmuSQXIjV1IPVWWBJEz61wSEA0AQA89r+DVIWexHfEtWzwaxWhXkAxh4jFolqsEVsMROEk9ijfAAR5jTmj6exsBtYRyIiMoZ/4tVhPlPMTKWBfLMQIxUwEAmQxJGCMFSwPjJwj2GUxYFhcWg5u0ntEASB9dCwNnhlcp7wADVo2t9ZEqG8wJWw3bW4IBpoWxDiGWcPxTjgYaN78JGGW0oA4BFsFpqTAKAAQ80REueg8DlcPFnx1jXTAK5NnxwgEb60cNmUb1gDo4IDUGyQgCAW8uBE8AClg+kQEACiJyVT5uW8RBG87AFApFlOwHAicmhoIYJ5YKAQzVZCfCeuuSnEUSeZckEiordDgJUX3LlPazKnfNjiIeqMxVZAZZADTEEkZ8EXGL+gFGwrjaTHyCEb//H6AY7NQKJgsWLAEZPFuLZnZGRnQtp1EuJRVuJTGdca2pHwCthB51+ZgAuXp+lRMyJ2SAgrYB6m0Q+/4YDM6aKGi/fSuVCQVuWtMBKztbqWEoa85PVdo7zihmsFxiXjnaYQAUn5bbKOh6s08RBhjdaU82QD8htgUalV8OGmIHAFTgUJyiMgTgxg8fON4ZAaBIgnxJeaqd1gRvBBMITAdGJWRKWx0lAVHR0j4AdvYAdQNaQJUDRHlHml5cSLMjaYxAqHmbAaTZAZcZ5s6JLJGip7sCXaw2LCRnK1YMO4sFRAgVWgfXMfc+zt038JeI6lkCDQU5yCGeZRBOA9aMG3e0AZ7cmQmKjgeCWvmJnn7yAwY8uoEEL1wLBADizps1VFIzm5UYtBHFT5Qy46UAsQTBZCwPgljNPekNGEwdic0FR1JmP5AAhShTl4MCWwq2By1NKlUqzQQGAidkywDoSgYGtQ8JRdefJLqPjw5YsD85GiBWlRsDZ2GzVDkCvRSyUzIq16YUXEBLd2kGn+rLIwAAAK1JREFUf54DD3C0WwmGPi9OSjpCA0A7fFwUZTm0ktDZLl5VXmbFDDQACl7+QSry5QCM2bfNC+WAFj1LAzLsiwEBaQCW/1EGcMN/tG8OViQtylulBUxRADYm5SEBRAcAARkeMC5iRNgZhOoxnz4oHApa6gD3ASdbmF188wxpDZVKUL4RUhTSSRvrQAZLDcgauImabgJzkXIaALePAXot1j6Bdwe3AXoQAnXMFVuCApGWbjuRvTu7AAAAAElFTkSuQmCC",n1="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";K();function o1(e){const t=z(void 0),r=Je(n=>{const o=e.map(a=>{if(a!=null){if(typeof a=="function"){const i=a,s=i(n);return typeof s=="function"?s:()=>{i(null)}}return a.current=n,()=>{a.current=null}}});return()=>{o.forEach(a=>a?.())}},e);return $(()=>e.every(n=>n==null)?null:n=>{t.current&&(t.current(),t.current=void 0),n!=null&&(t.current=r(n))},e)}function Bl(e){if(e.naturalWidth<1024&&e.naturalHeight<1024){if(e.naturalWidth<1||e.naturalHeight<1)return;const t=e.naturalWidth/e.naturalHeight;e.width=Math.round(t>1?1024*t:1024),e.height=Math.round(t>1?1024:1024/t)}}async function kl(e){const t={},r=[],n=a=>{try{return a.startsWith("/")||new URL(a),!0}catch{return!1}},o=a=>{try{return a.startsWith("/")?!1:new URL(a,window.location.origin).origin!==window.location.origin}catch{return!1}};return Object.entries(e).forEach(([a,i])=>{if(typeof i=="string"){const s=i||n1;if(!n(s)){console.warn(`Uniform "${a}" has invalid URL "${s}". Skipping image loading.`);return}const u=new Promise((l,c)=>{const d=new Image;o(s)&&(d.crossOrigin="anonymous"),d.onload=()=>{Bl(d),t[a]=d,l()},d.onerror=()=>{console.error(`Could not set uniforms. Failed to load image at ${s}`),c()},d.src=s});r.push(u)}else if(i instanceof HTMLImageElement){const s=i.decode().then(()=>{Bl(i),t[a]=i});r.push(s)}else t[a]=i}),await Promise.all(r),t}var xt=Ye(function({fragmentShader:t,uniforms:r,webGlContextAttributes:n,speed:o=0,frame:a=0,width:i,height:s,minPixelRatio:u,maxPixelCount:l,mipmaps:c,style:d,...f},g){const[h,m]=Ae(!1),p=z(null),v=z(null),C=z(n);ce(()=>((async()=>{const y=await kl(r);p.current&&!v.current&&(v.current=new Bh(p.current,t,y,C.current,o,a,u,l,c),m(!0))})(),()=>{v.current?.dispose(),v.current=null}),[t]),ce(()=>{let E=!1;return(async()=>{const M=await kl(r);E||v.current?.setUniforms(M)})(),()=>{E=!0}},[r,h]),ce(()=>{v.current?.setSpeed(o)},[o,h]),ce(()=>{v.current?.setMaxPixelCount(l)},[l,h]),ce(()=>{v.current?.setMinPixelRatio(u)},[u,h]),ce(()=>{v.current?.setFrame(a)},[a,h]);const x=o1([p,g]);return S("div",{ref:x,style:i!==void 0||s!==void 0?{width:typeof i=="string"&&isNaN(+i)===!1?+i:i,height:typeof s=="string"&&isNaN(+s)===!1?+s:s,...d}:d,...f})});xt.displayName="ShaderMount",K();function wr(e,t){if(Object.keys(e).length!==Object.keys(t).length)return!1;for(const r in e){if(r==="colors"){const n=Array.isArray(e.colors),o=Array.isArray(t.colors);if(!n||!o){if(Object.is(e.colors,t.colors)===!1)return!1;continue}if(e.colors?.length!==t.colors?.length||!e.colors?.every((a,i)=>a===t.colors?.[i]))return!1;continue}if(Object.is(e[r],t[r])===!1)return!1}return!0}var Me={name:"Default",params:{...se,speed:1,frame:0,colors:["#e0eaff","#241d9a","#f75092","#9f50d3"],distortion:.8,swirl:.1,grainMixer:0,grainOverlay:0}},tb={name:"Purple",params:{...se,speed:.6,frame:0,colors:["#aaa7d7","#3c2b8e"],distortion:1,swirl:1,grainMixer:0,grainOverlay:0}},rb={name:"Beach",params:{...se,speed:.1,frame:0,colors:["#bcecf6","#00aaff","#00f7ff","#ffd447"],distortion:.8,swirl:.35,grainMixer:0,grainOverlay:0}},nb={name:"Ink",params:{...se,speed:1,frame:0,colors:["#ffffff","#000000"],distortion:1,swirl:.2,rotation:90,grainMixer:0,grainOverlay:0}},a1=it(Ye(function({speed:t=Me.params.speed,frame:r=Me.params.frame,colors:n=Me.params.colors,distortion:o=Me.params.distortion,swirl:a=Me.params.swirl,grainMixer:i=Me.params.grainMixer,grainOverlay:s=Me.params.grainOverlay,fit:u=Me.params.fit,rotation:l=Me.params.rotation,scale:c=Me.params.scale,originX:d=Me.params.originX,originY:f=Me.params.originY,offsetX:g=Me.params.offsetX,offsetY:h=Me.params.offsetY,worldWidth:m=Me.params.worldWidth,worldHeight:p=Me.params.worldHeight,...v},C){const x={u_colors:n.map(Pe),u_colorsCount:n.length,u_distortion:o,u_swirl:a,u_grainMixer:i,u_grainOverlay:s,u_fit:Dt[u],u_rotation:l,u_scale:c,u_offsetX:g,u_offsetY:h,u_originX:d,u_originY:f,u_worldWidth:m,u_worldHeight:p};return S(xt,{...v,ref:C,speed:t,frame:r,fragmentShader:Ph,uniforms:x})}),wr);K();var Ne={name:"Default",params:{...Fa,speed:1,frame:0,scale:.6,colorBack:"#000000",colorFront:"#00b2ff",shape:"sphere",type:"4x4",size:2}},ob={name:"Sine Wave",params:{...Fa,speed:1,frame:0,colorBack:"#730d54",colorFront:"#00becc",shape:"wave",type:"4x4",size:11,scale:1.2}},ab={name:"Bugs",params:{...Fa,speed:1,frame:0,colorBack:"#000000",colorFront:"#008000",shape:"dots",type:"random",size:9}},ib={name:"Ripple",params:{...se,speed:1,frame:0,colorBack:"#603520",colorFront:"#c67953",shape:"ripple",type:"2x2",size:3}},sb={name:"Swirl",params:{...se,speed:1,frame:0,colorBack:"#00000000",colorFront:"#47a8e1",shape:"swirl",type:"8x8",size:2}},ub={name:"Warp",params:{...se,speed:1,frame:0,colorBack:"#301c2a",colorFront:"#56ae6c",shape:"warp",type:"4x4",size:2.5}},i1=it(Ye(function({speed:t=Ne.params.speed,frame:r=Ne.params.frame,colorBack:n=Ne.params.colorBack,colorFront:o=Ne.params.colorFront,shape:a=Ne.params.shape,type:i=Ne.params.type,pxSize:s,size:u=s===void 0?Ne.params.size:s,fit:l=Ne.params.fit,scale:c=Ne.params.scale,rotation:d=Ne.params.rotation,originX:f=Ne.params.originX,originY:g=Ne.params.originY,offsetX:h=Ne.params.offsetX,offsetY:m=Ne.params.offsetY,worldWidth:p=Ne.params.worldWidth,worldHeight:v=Ne.params.worldHeight,...C},x){const E={u_colorBack:Pe(n),u_colorFront:Pe(o),u_shape:zh[a],u_type:Nl[i],u_pxSize:u,u_fit:Dt[l],u_scale:c,u_rotation:d,u_offsetX:h,u_offsetY:m,u_originX:f,u_originY:g,u_worldWidth:p,u_worldHeight:v};return S(xt,{...C,ref:x,speed:t,frame:r,fragmentShader:Uh,uniforms:E})}));K();var ge={name:"Default",params:{...se,fit:"cover",scale:.6,speed:0,frame:0,colorFront:"#9fadbc",colorBack:"#ffffff",contrast:.3,roughness:.4,fiber:.3,fiberSize:.2,crumples:.3,crumpleSize:.35,folds:.65,foldCount:5,fade:0,drops:.2,seed:5.8}},lb={name:"Abstract",params:{...se,fit:"cover",speed:0,frame:0,scale:.6,colorFront:"#00eeff",colorBack:"#ff0a81",contrast:.85,roughness:0,fiber:.1,fiberSize:.2,crumples:0,crumpleSize:.3,folds:1,foldCount:3,fade:0,drops:.2,seed:2.2}},cb={name:"Cardboard",params:{...se,fit:"cover",speed:0,frame:0,scale:.6,colorFront:"#c7b89e",colorBack:"#999180",contrast:.4,roughness:0,fiber:.35,fiberSize:.14,crumples:.7,crumpleSize:.1,folds:0,foldCount:1,fade:0,drops:.1,seed:1.6}},fb={name:"Details",params:{...se,speed:0,frame:0,fit:"cover",scale:3,colorFront:"#00000000",colorBack:"#00000000",contrast:0,roughness:1,fiber:.27,fiberSize:.22,crumples:1,crumpleSize:.5,folds:1,foldCount:15,fade:0,drops:0,seed:6}},s1=it(Ye(function({speed:t=ge.params.speed,frame:r=ge.params.frame,colorFront:n=ge.params.colorFront,colorBack:o=ge.params.colorBack,image:a="",contrast:i=ge.params.contrast,roughness:s=ge.params.roughness,fiber:u=ge.params.fiber,crumples:l=ge.params.crumples,folds:c=ge.params.folds,drops:d=ge.params.drops,seed:f=ge.params.seed,fiberScale:g,fiberSize:h=g===void 0?ge.params.fiberSize:.2/g,crumplesScale:m,crumpleSize:p=m===void 0?ge.params.crumpleSize:.2/m,blur:v,fade:C=v===void 0?ge.params.fade:v,foldsNumber:x,foldCount:E=x===void 0?ge.params.foldCount:x,fit:y=ge.params.fit,scale:M=ge.params.scale,rotation:L=ge.params.rotation,originX:B=ge.params.originX,originY:b=ge.params.originY,offsetX:A=ge.params.offsetX,offsetY:_=ge.params.offsetY,worldWidth:F=ge.params.worldWidth,worldHeight:k=ge.params.worldHeight,...D},U){const H=typeof window<"u"&&{u_noiseTexture:t1()},N={u_image:a,u_colorFront:Pe(n),u_colorBack:Pe(o),u_contrast:i,u_roughness:s,u_fiber:u,u_fiberSize:h,u_crumples:l,u_crumpleSize:p,u_foldCount:E,u_folds:c,u_fade:C,u_drops:d,u_seed:f,...H,u_fit:Dt[y],u_scale:M,u_rotation:L,u_offsetX:A,u_offsetY:_,u_originX:B,u_originY:b,u_worldWidth:F,u_worldHeight:k};return S(xt,{...D,ref:U,speed:t,frame:r,fragmentShader:Vh,mipmaps:["u_image"],uniforms:N})}),wr);K();var X={name:"Default",params:{...se,fit:"cover",speed:0,frame:0,colorBack:"#00000000",colorShadow:"#000000",colorHighlight:"#ffffff",shadows:.25,size:.5,angle:0,distortionShape:"prism",highlights:.1,shape:"lines",distortion:.5,shift:0,blur:0,edges:.25,stretch:0,margin:0,marginLeft:0,marginRight:0,marginTop:0,marginBottom:0,grainMixer:0,grainOverlay:0}},db={name:"Waves",params:{...se,fit:"cover",scale:1.2,speed:0,frame:0,colorBack:"#00000000",colorShadow:"#000000",colorHighlight:"#ffffff",shadows:0,size:.9,angle:0,distortionShape:"contour",highlights:0,shape:"wave",distortion:.5,shift:0,blur:.1,edges:.5,stretch:1,margin:0,marginLeft:0,marginRight:0,marginTop:0,marginBottom:0,grainMixer:0,grainOverlay:.05}},gb={name:"Abstract",params:{...se,fit:"cover",scale:4,speed:0,frame:0,colorBack:"#00000000",colorShadow:"#000000",colorHighlight:"#ffffff",shadows:0,size:.7,angle:30,distortionShape:"flat",highlights:0,shape:"linesIrregular",distortion:1,shift:0,blur:1,edges:.5,stretch:1,margin:0,marginLeft:0,marginRight:0,marginTop:0,marginBottom:0,grainMixer:.1,grainOverlay:.1}},mb={name:"Folds",params:{...se,fit:"cover",speed:0,frame:0,colorBack:"#00000000",colorShadow:"#000000",colorHighlight:"#ffffff",shadows:.4,size:.4,angle:0,distortionShape:"cascade",highlights:0,shape:"lines",distortion:.75,shift:0,blur:.25,edges:.5,stretch:0,margin:.1,marginLeft:.1,marginRight:.1,marginTop:.1,marginBottom:.1,grainMixer:0,grainOverlay:0}},u1=it(Ye(function({speed:t=X.params.speed,frame:r=X.params.frame,colorBack:n=X.params.colorBack,colorShadow:o=X.params.colorShadow,colorHighlight:a=X.params.colorHighlight,image:i="",shadows:s=X.params.shadows,angle:u=X.params.angle,distortion:l=X.params.distortion,distortionShape:c=X.params.distortionShape,highlights:d=X.params.highlights,shape:f=X.params.shape,shift:g=X.params.shift,blur:h=X.params.blur,edges:m=X.params.edges,margin:p,marginLeft:v=p??X.params.marginLeft,marginRight:C=p??X.params.marginRight,marginTop:x=p??X.params.marginTop,marginBottom:E=p??X.params.marginBottom,grainMixer:y=X.params.grainMixer,grainOverlay:M=X.params.grainOverlay,stretch:L=X.params.stretch,count:B,size:b=B===void 0?X.params.size:Math.pow(1/(B*1.6),1/6)/.7-.5,fit:A=X.params.fit,scale:_=X.params.scale,rotation:F=X.params.rotation,originX:k=X.params.originX,originY:D=X.params.originY,offsetX:U=X.params.offsetX,offsetY:H=X.params.offsetY,worldWidth:N=X.params.worldWidth,worldHeight:I=X.params.worldHeight,...O},W){const te={u_image:i,u_colorBack:Pe(n),u_colorShadow:Pe(o),u_colorHighlight:Pe(a),u_shadows:s,u_size:b,u_angle:u,u_distortion:l,u_shift:g,u_blur:h,u_edges:m,u_stretch:L,u_distortionShape:Hh[c],u_highlights:d,u_shape:Wh[f],u_marginLeft:v,u_marginRight:C,u_marginTop:x,u_marginBottom:E,u_grainMixer:y,u_grainOverlay:M,u_fit:Dt[A],u_scale:_,u_rotation:F,u_offsetX:U,u_offsetY:H,u_originX:k,u_originY:D,u_worldWidth:N,u_worldHeight:I};return S(xt,{...O,ref:W,speed:t,frame:r,fragmentShader:Gh,mipmaps:["u_image"],uniforms:te})}));K();var xe={name:"Default",params:{...se,fit:"cover",speed:0,frame:0,colorFront:"#94ffaf",colorBack:"#000c38",colorHighlight:"#eaff94",type:"8x8",size:2,colorSteps:2,originalColors:!1,inverted:!1}},hb={name:"Retro",params:{...se,fit:"cover",speed:0,frame:0,colorFront:"#eeeeee",colorBack:"#5452ff",colorHighlight:"#eeeeee",type:"2x2",size:3,colorSteps:1,originalColors:!0,inverted:!1}},pb={name:"Noise",params:{...se,fit:"cover",speed:0,frame:0,colorFront:"#a2997c",colorBack:"#000000",colorHighlight:"#ededed",type:"random",size:1,colorSteps:1,originalColors:!1,inverted:!1}},vb={name:"Natural",params:{...se,fit:"cover",speed:0,frame:0,colorFront:"#ffffff",colorBack:"#000000",colorHighlight:"#ffffff",type:"8x8",size:2,colorSteps:5,originalColors:!0,inverted:!1}},l1=it(Ye(function({speed:t=xe.params.speed,frame:r=xe.params.frame,colorFront:n=xe.params.colorFront,colorBack:o=xe.params.colorBack,colorHighlight:a=xe.params.colorHighlight,image:i="",type:s=xe.params.type,colorSteps:u=xe.params.colorSteps,originalColors:l=xe.params.originalColors,inverted:c=xe.params.inverted,pxSize:d,size:f=d===void 0?xe.params.size:d,fit:g=xe.params.fit,scale:h=xe.params.scale,rotation:m=xe.params.rotation,originX:p=xe.params.originX,originY:v=xe.params.originY,offsetX:C=xe.params.offsetX,offsetY:x=xe.params.offsetY,worldWidth:E=xe.params.worldWidth,worldHeight:y=xe.params.worldHeight,...M},L){const B={u_image:i,u_colorFront:Pe(n),u_colorBack:Pe(o),u_colorHighlight:Pe(a),u_type:Nl[s],u_pxSize:f,u_colorSteps:u,u_originalColors:l,u_inverted:c,u_fit:Dt[g],u_rotation:m,u_scale:h,u_offsetX:C,u_offsetY:x,u_originX:p,u_originY:v,u_worldWidth:E,u_worldHeight:y};return S(xt,{...M,ref:L,speed:t,frame:r,fragmentShader:Qh,uniforms:B})}),wr);K();var J={name:"Default",params:{...se,scale:1,fit:"contain",speed:0,frame:0,spread:.6,bias:1,angle:0,perspective:.1,count:35,dispersion:1,dispersionShift:0,dispersionColor:.6,focusCenter:.8,focusEdges:1,swirl:.35,noise:0,noiseFrequency:.25,noiseOffset:0,lensBulge:0,lensCircle:0,grainMixer:0,grainOverlay:0,imageX:0,imageY:0}},Sb={name:"Fisheye",params:{...se,scale:1,fit:"contain",speed:0,frame:0,spread:.7,bias:1,angle:0,perspective:.75,count:15,dispersion:1,dispersionShift:0,dispersionColor:.7,focusCenter:.9,focusEdges:1,swirl:1,noise:0,noiseFrequency:.25,noiseOffset:0,lensBulge:.95,lensCircle:1,grainMixer:.5,grainOverlay:0,imageX:0,imageY:0}},yb={name:"Duotone",params:{...se,fit:"contain",speed:0,frame:0,spread:.1,bias:0,angle:0,perspective:0,count:2,dispersion:1,dispersionShift:0,dispersionColor:.1,focusCenter:0,focusEdges:0,swirl:0,noise:0,noiseFrequency:.25,noiseOffset:0,lensBulge:0,lensCircle:0,grainMixer:.1,grainOverlay:.3,imageX:0,imageY:0}},Ab={name:"Smoke",params:{...se,scale:1,fit:"contain",speed:0,frame:0,spread:.65,bias:-1,angle:0,perspective:.4,count:50,dispersion:0,dispersionShift:0,dispersionColor:.31,focusCenter:0,focusEdges:.6,swirl:0,noise:1,noiseFrequency:.35,noiseOffset:.3,lensBulge:0,lensCircle:0,grainMixer:0,grainOverlay:0,imageX:0,imageY:0}},c1=it(Ye(function({speed:t=J.params.speed,frame:r=J.params.frame,image:n="",spread:o=J.params.spread,bias:a=J.params.bias,angle:i=J.params.angle,perspective:s=J.params.perspective,count:u=J.params.count,dispersion:l=J.params.dispersion,dispersionShift:c=J.params.dispersionShift,dispersionColor:d=J.params.dispersionColor,focusCenter:f=J.params.focusCenter,focusEdges:g=J.params.focusEdges,swirl:h=J.params.swirl,noise:m=J.params.noise,noiseFrequency:p=J.params.noiseFrequency,noiseOffset:v=J.params.noiseOffset,lensBulge:C=J.params.lensBulge,lensCircle:x=J.params.lensCircle,grainMixer:E=J.params.grainMixer,grainOverlay:y=J.params.grainOverlay,imageX:M=J.params.imageX,imageY:L=J.params.imageY,fit:B=J.params.fit,scale:b=J.params.scale,rotation:A=J.params.rotation,originX:_=J.params.originX,originY:F=J.params.originY,offsetX:k=J.params.offsetX,offsetY:D=J.params.offsetY,worldWidth:U=J.params.worldWidth,worldHeight:H=J.params.worldHeight,...N},I){const O={u_image:n,u_spread:o,u_bias:a,u_angle:i,u_perspective:s,u_count:u,u_dispersion:l,u_dispersionShift:c,u_dispersionColor:d,u_focusCenter:f,u_focusEdges:g,u_swirl:h,u_noise:m,u_noiseFrequency:p,u_noiseOffset:v,u_lensBulge:C,u_lensCircle:x,u_grainMixer:E,u_grainOverlay:y,u_imageX:M,u_imageY:L,u_fit:Dt[B],u_rotation:A,u_scale:b,u_offsetX:k,u_offsetY:D,u_originX:_,u_originY:F,u_worldWidth:U,u_worldHeight:H};return S(xt,{...N,ref:I,speed:t,frame:r,fragmentShader:Yh,mipmaps:["u_image"],uniforms:O})}),wr);K();var pe={name:"Default",params:{...se,fit:"cover",speed:0,frame:0,colorBack:"#f2f1e8",colorFront:"#2b2b2b",size:.5,radius:1.25,contrast:.4,originalColors:!1,inverted:!1,grainMixer:.2,grainOverlay:.2,grainSize:.5,grid:"hex",type:"gooey"}},bb={name:"LED screen",params:{...se,fit:"cover",speed:0,frame:0,colorBack:"#000000",colorFront:"#29ff7b",size:.5,radius:1.5,contrast:.3,originalColors:!1,inverted:!1,grainMixer:0,grainOverlay:0,grainSize:.5,grid:"square",type:"soft"}},Cb={name:"Mosaic",params:{...se,fit:"cover",speed:0,frame:0,colorBack:"#000000",colorFront:"#b2aeae",size:.6,radius:2,contrast:.01,originalColors:!0,inverted:!1,grainMixer:0,grainOverlay:0,grainSize:.5,grid:"hex",type:"classic"}},xb={name:"Round and square",params:{...se,fit:"cover",speed:0,frame:0,colorBack:"#141414",colorFront:"#ff8000",size:.8,radius:1,contrast:1,originalColors:!1,inverted:!0,grainMixer:.05,grainOverlay:.3,grainSize:.5,grid:"square",type:"holes"}},f1=it(Ye(function({speed:t=pe.params.speed,frame:r=pe.params.frame,colorFront:n=pe.params.colorFront,colorBack:o=pe.params.colorBack,image:a="",size:i=pe.params.size,radius:s=pe.params.radius,contrast:u=pe.params.contrast,originalColors:l=pe.params.originalColors,inverted:c=pe.params.inverted,grainMixer:d=pe.params.grainMixer,grainOverlay:f=pe.params.grainOverlay,grainSize:g=pe.params.grainSize,grid:h=pe.params.grid,type:m=pe.params.type,fit:p=pe.params.fit,scale:v=pe.params.scale,rotation:C=pe.params.rotation,originX:x=pe.params.originX,originY:E=pe.params.originY,offsetX:y=pe.params.offsetX,offsetY:M=pe.params.offsetY,worldWidth:L=pe.params.worldWidth,worldHeight:B=pe.params.worldHeight,...b},A){const _={u_image:a,u_colorFront:Pe(n),u_colorBack:Pe(o),u_size:i,u_radius:s,u_contrast:u,u_originalColors:l,u_inverted:c,u_grainMixer:d,u_grainOverlay:f,u_grainSize:g,u_grid:Jh[h],u_type:Xh[m],u_fit:Dt[p],u_rotation:C,u_scale:v,u_offsetX:y,u_offsetY:M,u_originX:x,u_originY:E,u_worldWidth:L,u_worldHeight:B};return S(xt,{...b,ref:A,speed:t,frame:r,fragmentShader:jh,uniforms:_})}),wr);ie();var Fl=(e,t,r)=>{const n=e.setUniformValues;if(r&&typeof n=="function"){n(t);return}e.setUniforms(t)},Ta=Object.freeze({antialias:!1,depth:!1}),Tl=e=>(t=>{if(e.current=t,!!t)return()=>{e.current=null;const r=t.paperShaderMount?.canvasElement;if(!r)return;const n=r.getContext("webgl2");queueMicrotask(()=>{!n||r.isConnected||n.isContextLost()||n.getExtension("WEBGL_lose_context")?.loseContext()})}}),Ol=32,d1=80,Eb=Ol+d1,g1=56,_b=g1+16,wb=we(0),Mb=we(0),Nb=we(0),Bb=we(0),kb=we(0),Fb=we(0),Tb=we(0),Ob=we(0),Rb=we(0),Ib=we(0),Db=we(new Uint8Array(0)),m1=we(0),h1=we(0),Lb=we(Ol),Pb=we(0),Ub=we(0),p1=(e=[],t=1)=>({events:e,trackScale:t,lastBeat:null,lastDownbeat:null,cursor:0,lastTime:null,beatImpact:0,downbeatImpact:0,rotationSign:1,firedBeats:0,firedDownbeats:0,lastFiredT:null}),v1=()=>{try{return typeof localStorage<"u"&&localStorage.getItem("folia.dev.beatFxDebug")==="1"}catch{return!1}},Rl=v1()?{beats:0,downbeats:0,lastT:null,heardT:null,source:"none",note:null,trackKey:null,eventCount:0,latencyMs:0,beatImpact:0,downbeatImpact:0}:null;Rl&&typeof window<"u"&&(window.__foliaBeatFx=Rl);var S1=p1(),y1=null,Il=0,A1={},b1=e=>A1[e]??0,C1=()=>y1!==null&&(S1.events.length>0||Il>0&&performance.now()<Il),x1={on:!0,strength:1},Et={sonnetLensTear:"sonnet.lensTear",dioramaRipple:"diorama.ripple",pendoloDrumhead:"pendolo.drumhead",pendoloGearBeats:"pendolo.gearBeats",latentPulse:"latent.pulse",hanabiBeatBursts:"hanabi.beatBursts",hanabiBeatPulse:"hanabi.beatPulse",temperaInkFlash:"tempera.inkFlash",machiNeonPulse:"machi.neonPulse",machiDrumRipple:"machi.drumRipple",machiScreenFlash:"machi.screenFlash",nebbiaDrizzleRide:"nebbia.drizzleRide",nebbiaSnowRide:"nebbia.snowRide",nebbiaAquaBeat:"nebbia.aquaBeat",metaphorAnnihilation:"metaphor.annihilation",tuneActorBeat:"tune.actorBeat"},zb=[Et.sonnetLensTear,Et.dioramaRipple],E1=(e,t)=>e.effects[t]??x1,Vb=[Et.pendoloDrumhead,Et.temperaInkFlash,Et.machiDrumRipple,Et.machiScreenFlash],_1=e=>e.mode!=="off",w1=(e,t)=>_1(e)&&!t.retired&&E1(e,t.id).on,Dl=1280*720,M1=.12,N1=300,_t=e=>Math.min(1,Math.max(0,e/255)),B1=e=>Math.min(2,Math.max(0,e)),Oa=e=>Math.min(1,Math.max(0,e)),Pt=(e,t,r)=>e+(t-e)*r,k1=(e,t,r,n,o)=>{const a=_t(e)*.22+_t(t)*.18+_t(r)*.22+_t(n)*.28+_t(o)*.1;return Math.pow(a,.55)},F1=(e,t,r)=>Math.max(r*.84,Oa((e-t)*7)),Ll=(e,t)=>Oa(e*.42+t*.85),T1=(e,t)=>Math.max(e,t),O1=(e,t,r)=>r?Ll(e,t):Oa(e),Pl=(e,t,r,n)=>B1(n?e*M1:Pt(e,t,r)),R1=(e,t,r)=>{const n=e[0]??t.secondaryColor;if(r==="cover-only"){const s=e[1]??n,u=e[2]??s,l=e[3]??n,c=e[4]??s,d=e[5]??u;return{ditheringBack:u,ditheringFront:n,mesh:[n,s,u,l,c,d]}}const o=e[1]??t.primaryColor,a=e[2]??n,i=e[3]??o;return{ditheringBack:t.backgroundColor,ditheringFront:n,mesh:[n,o,a,i,t.backgroundColor,t.accentColor]}},I1=({theme:e,coverUrl:t,audioPower:r,audioBands:n,staticMode:o,paused:a,tuning:i,blendMs:s=0,blendProgress:u})=>{const l=z(null),c=z(null),d=$(()=>Tl(l),[]),f=$(()=>Tl(c),[]),g=z(null),h=z(null),m=z(a),p=z(a?0:1),[v,C]=Ae([]),x=i??Se,E=x.displayMode!=="mesh",y=x.displayMode!=="dithering";m.current=a;const M=pn();ce(()=>{let k=!0;return t?(Mm(t,6).then(D=>{k&&(C(D),M())}),()=>{k=!1}):(C([]),M(),()=>{k=!1})},[t,M]);const L=$(()=>R1(v,e,x.colorSource),[v,e,x.colorSource]),B=Ca([e.backgroundColor,L.ditheringBack,L.ditheringFront,...L.mesh],s,u),[b,A,_]=B,F=$(()=>({ditheringBack:A,ditheringFront:_,mesh:B.slice(3)}),[B,A,_]);return ce(()=>{const k=l.current?.paperShaderMount,D=c.current?.paperShaderMount;if(o){k?.setSpeed(0),D?.setSpeed(0);return}let U=0;const H=new WeakMap,N=(Re,ue,ot)=>{let me=H.get(Re);me||(me={},H.set(Re,me)),me[ue]!==ot&&(me[ue]=ot,Re.style[ue]=ot)};let I=0,O=0,W=0,te=0,fe=0,oe=0,re=null;const Oe=(Re,ue)=>Pt(Pl(Re,ue,te,!0),Pl(Re,ue,te,!1),p.current),Xe=Re=>{U=at(Xe);const ue=m.current,ot=re===null?0:1-Math.exp((re-Re)/N1);re=Re,p.current=Pt(p.current,ue?0:1,ot);const me=ue?0:_t(r.get()),e3=ue?0:_t(n.bass.get()),Yn=ue?0:k1(n.bass.get(),n.lowMid.get(),n.mid.get(),n.vocal.get(),n.treble.get()),t3=ue?0:_t(Math.max(n.mid.get(),n.vocal.get()));I=Pt(I,me,.12),O=Pt(O,e3,.16),W=Pt(W,t3,.13),oe=x.enhancedBeatResponse?F1(Yn,fe,oe):0,fe=Yn;const Ff=!ue&&C1()&&b1(Et.latentPulse)>0?Ll(Yn,T1(m1.get(),h1.get())):O1(Yn,oe,x.enhancedBeatResponse);te=Pt(te,Ff,Ff>te?.42:.14);const Ni=l.current?.paperShaderMount,Bi=c.current?.paperShaderMount;if(Ni){const Fr=Oe(x.ditheringSpeed,x.ditheringAudioSpeed);Ni.setSpeed(Fr),Fl(Ni,{u_pxSize:Math.max(.5,x.ditheringSize-O*x.ditheringSize*.34)},Fr!==0)}if(Bi){const Fr=Oe(x.meshSpeed,x.meshAudioSpeed);Bi.setSpeed(Fr),Fl(Bi,{u_distortion:x.meshDistortion+I*.62,u_swirl:x.meshSwirl+W*.38},Fr!==0)}g.current&&(N(g.current,"opacity",y?`${Math.min(1,x.ditheringOpacity+O*.25)}`:"1"),N(g.current,"transform",`scale(${1.015+O*.025})`)),h.current&&(N(h.current,"filter",`saturate(${1.04+W*.34}) brightness(${.94+I*.16})`),N(h.current,"transform",`scale(${1.025+I*.018})`))};return U=at(Xe),()=>mt(U)},[n,r,y,o,x]),ee("div",{className:"absolute inset-0 z-0 overflow-hidden",style:{backgroundColor:b,pointerEvents:"none"},children:[y&&S("div",{ref:h,className:"absolute inset-0",style:{transform:"scale(1.025)",transformOrigin:"center"},children:S(a1,{ref:f,width:"100%",height:"100%",colors:F.mesh,distortion:x.meshDistortion,swirl:x.meshSwirl,grainMixer:0,grainOverlay:.01,speed:o?0:x.meshSpeed,minPixelRatio:1,maxPixelCount:Dl,webGlContextAttributes:Ta,style:{width:"100%",height:"100%"}})}),E&&S("div",{ref:g,className:"absolute inset-0",style:{mixBlendMode:y?"soft-light":"normal",opacity:y?x.ditheringOpacity:1,transform:"scale(1.015)",transformOrigin:"center"},children:S(i1,{ref:d,width:"100%",height:"100%",colorBack:F.ditheringBack,colorFront:F.ditheringFront,shape:"warp",type:"4x4",size:x.ditheringSize,speed:o?0:x.ditheringSpeed,minPixelRatio:1,maxPixelCount:Dl,webGlContextAttributes:Ta,style:{width:"100%",height:"100%"}})}),x.overlayEnabled&&x.overlayOpacity>0&&S("div",{className:"absolute inset-0",style:{backgroundColor:b,opacity:x.overlayOpacity}})]})},D1=Ge.memo(I1),L1=["dithering","mesh","both"],P1={dithering:"options.latentDisplayDithering",mesh:"options.latentDisplayMesh",both:"options.latentDisplayBoth"},U1=["cover-theme","cover-only"],z1={"cover-theme":"options.latentColorSourceCoverTheme","cover-only":"options.latentColorSourceCoverOnly"},V1=rr({mode:"latent",order:35,labelKey:"options.visualizerBackgroundModeLatent",labelFallback:"Latent",glyph:ee(be,{children:[S("path",{d:"M4.5 7.5h.01M9 7.5h.01M13.5 7.5h.01M18 7.5h.01",strokeWidth:"2.2",opacity:"0.55"}),S("path",{d:"M3 15c3-3.5 6-3.5 9 0s6 3.5 9 0"})]}),command:{title:"Background: Latent",description:"Switch background to cover-colored audio-reactive shaders",keywords:["latent","latent background","shader background","\u9690\u73B0","\u9690\u73B0\u80CC\u666F","\u97F3\u9891\u54CD\u5E94\u80CC\u666F"]},beatEffects:[{id:Et.latentPulse,nameKey:"options.beatEffect_latentPulse",descKey:"options.beatEffect_latentPulseDesc",source:"beats",retired:!0}],render:({config:e,theme:t,coverUrl:r,audioPower:n,audioBands:o,staticMode:a,paused:i,blendMs:s,blendProgress:u})=>S(D1,{theme:t,coverUrl:r,audioPower:n,audioBands:o,staticMode:a,paused:i,tuning:e?.latent?.tuning,blendMs:s,blendProgress:u}),renderSettingsPanel:({config:e,actions:t,...r})=>S(Sn,{...r,tuning:e?.latent?.tuning??Se,onTuningChange:t?.latent?.onTuningChange}),renderQuickControls:({config:e,actions:t,t:r})=>{const n=e?.latent?.tuning??Se,o=r(P1[n.displayMode]),a=r(z1[n.colorSource]);return ee(be,{children:[S(nr,{label:o,title:`${r("options.latentDisplayMode")}: ${o}`,onClick:()=>t?.latent?.onTuningChange?.({displayMode:ya(L1,n.displayMode)})}),S(nr,{label:a,title:`${r("options.latentColorSource")}: ${a}`,onClick:()=>t?.latent?.onTuningChange?.({colorSource:ya(U1,n.colorSource)})}),S(Rt,{active:n.overlayEnabled,label:r("options.nomandBackgroundOverlay"),onToggle:()=>t?.latent?.onTuningChange?.({overlayEnabled:!n.overlayEnabled}),children:S(yl,{size:14})})]})},resetSettings:e=>e?.latent?.onResetTuning?.()});ie(),K(),ie();var Ul=1920,zl=1080,G1={r:10,g:10,b:12},W1={r:245,g:245,b:245},je=(e,t,r)=>Math.min(r,Math.max(t,e)),Qe=(e,t,r)=>e+(t-e)*r,xn=(e,t,r)=>.2126*e+.7152*t+.0722*r,H1=(e,t)=>{const r=xn(e.r,e.g,e.b),n=xn(t.r,t.g,t.b);return r<=n?{shadow:e,highlight:t}:{shadow:t,highlight:e}},Q1=(e,t,r,n)=>{const o=t.width,a=t.height;if(!o||!a)return;const i=Math.max(r/o,n/a),s=o*i,u=a*i,l=(r-s)/2,c=(n-u)/2;e.drawImage(t,l,c,s,u)},En=(e,t)=>{const r=mn(e);return r?{r:je(r.r,0,255),g:je(r.g,0,255),b:je(r.b,0,255)}:t},K1=(e,t,r,n)=>{const{shadow:o,highlight:a}=H1(t,n);if(e<=.55){const s=e/.55;return{r:Qe(o.r,r.r,s),g:Qe(o.g,r.g,s),b:Qe(o.b,r.b,s)}}const i=(e-.55)/.45;return{r:Qe(r.r,a.r,i),g:Qe(r.g,a.g,i),b:Qe(r.b,a.b,i)}},Y1=(e,t,r,n,o)=>{const a=je(o.backgroundGrayscale,0,1),i=je(o.backgroundSaturation,0,2),s=je(o.backgroundWash,0,1);if(a<=0&&Math.abs(i-1)<.001&&s<=0)return;const u=e.getImageData(0,0,t,r),l=u.data,c=En(n.backgroundColor,G1),d=En(n.accentColor,c),f=En(n.primaryColor,W1),g=En(o.backgroundWashCustomColor,d),h=o.backgroundWashColorMode==="custom"?g:d;for(let m=0;m<l.length;m+=4){let p=l[m],v=l[m+1],C=l[m+2];if(l[m+3]===0)continue;const E=xn(p,v,C);if(a>0&&(p=Qe(p,E,a),v=Qe(v,E,a),C=Qe(C,E,a)),Math.abs(i-1)>=.001){const y=xn(p,v,C);p=y+(p-y)*i,v=y+(v-y)*i,C=y+(C-y)*i}if(s>0){const y=K1(je(E/255,0,1),c,h,f);p=Qe(p,y.r,s),v=Qe(v,y.g,s),C=Qe(C,y.b,s)}l[m]=Math.round(je(p,0,255)),l[m+1]=Math.round(je(v,0,255)),l[m+2]=Math.round(je(C,0,255))}e.putImageData(u,0,0)},j1=(e,t,r,n,o)=>{const a=je(o.backgroundOverlayOpacity,0,1),i=e.createLinearGradient(0,0,t,r);i.addColorStop(0,le(n.accentColor,.08+a*.62)),i.addColorStop(.44,le(n.backgroundColor,.16+a*.58)),i.addColorStop(1,le(n.primaryColor,.06+a*.36)),e.fillStyle=i,e.fillRect(0,0,t,r);const s=e.createRadialGradient(t*.18,r*.34,0,t*.18,r*.34,t*.55);s.addColorStop(0,le(n.accentColor,a*.42)),s.addColorStop(1,le(n.backgroundColor,0)),e.fillStyle=s,e.fillRect(0,0,t,r);const u=e.createLinearGradient(t*.45,0,t,0);if(u.addColorStop(0,le(n.backgroundColor,0)),u.addColorStop(1,le(n.backgroundColor,.18+a*.38)),e.fillStyle=u,e.fillRect(0,0,t,r),o.backgroundStreaksEnabled!==!1){e.fillStyle=le(n.backgroundColor,.1+a*.08);for(let l=0;l<18;l+=1){const c=l*127%t,d=l*211%r-40;e.fillRect(c,d,1,r*.28)}}},X1=(e,t,r,n,o)=>{const{width:a,height:i}=e.canvas;e.fillStyle=r.backgroundColor,e.fillRect(0,0,a,i),e.save(),o!==null&&(e.filter=`blur(${o}px)`),Q1(e,t,a,i),e.restore(),Y1(e,a,i,r,n),j1(e,a,i,r,n)},sr=new Map,J1=(e,t,r)=>Math.min(r,Math.max(t,e)),Vl=({coverUrl:e,monetBackgroundImage:t,tuning:r})=>r.backgroundSource==="uploaded-global"?t?.url??e??null:e??t?.url??null,q1=async e=>{const t=new Image;!e.startsWith("blob:")&&!e.startsWith("data:")&&(t.crossOrigin="anonymous"),t.decoding="async";const r=new Promise((n,o)=>{t.onload=()=>n(),t.onerror=()=>o(new Error(`Failed to load image: ${e}`))});t.src=e;try{await t.decode()}catch{await r}return t},Gl=({coverUrl:e,monetBackgroundImage:t,theme:r,tuning:n})=>JSON.stringify({sourceUrl:Vl({coverUrl:e,monetBackgroundImage:t,tuning:n}),uploadedId:n.backgroundSource==="uploaded-global"?t?.id??null:null,theme:{backgroundColor:r.backgroundColor,primaryColor:r.primaryColor,accentColor:r.accentColor},tuning:{backgroundSource:n.backgroundSource,backgroundBlurPx:n.backgroundBlurPx,backgroundOverlayOpacity:n.backgroundOverlayOpacity,backgroundGrayscale:n.backgroundGrayscale,backgroundSaturation:n.backgroundSaturation,backgroundWash:n.backgroundWash,backgroundWashColorMode:n.backgroundWashColorMode,backgroundWashCustomColor:n.backgroundWashCustomColor,backgroundStreaksEnabled:n.backgroundStreaksEnabled}}),ur=null,Wl=()=>{if(ur!==null)return ur;if(typeof document>"u")return!1;try{const e=document.createElement("canvas");e.width=2,e.height=2;const t=e.getContext("2d");return!t||typeof t.filter!="string"?(ur=!1,!1):(t.fillStyle="#000000",t.fillRect(0,0,2,2),t.filter="blur(1px)",t.fillStyle="#ffffff",t.fillRect(0,0,1,1),ur=t.getImageData(1,1,1,1).data[0]>0,ur)}catch{return ur=!1,!1}},Z1=async e=>{try{const t=typeof OffscreenCanvas<"u"?new OffscreenCanvas(Ul,zl):Object.assign(document.createElement("canvas"),{width:Ul,height:zl}),r=t.getContext("2d");if(!r)throw new Error("no 2D context");return X1(r,e.image,e.colors,e.tuning,e.blurPx),"convertToBlob"in t?await t.convertToBlob({type:"image/jpeg",quality:.92}):await new Promise(o=>{t.toBlob(a=>o(a),"image/jpeg",.92)})}catch(t){return console.warn("[MonetBackground] The picture could not be painted:",t),null}finally{e.image.close()}},Hl=[],Ra=!1,Ia=()=>{if(Ra)return;const e=Hl.shift();if(e){if(!e.wanted()){e.request.image.close(),e.settle(void 0),Ia();return}Ra=!0,Z1(e.request).then(t=>{Ra=!1,e.settle(t),Ia()})}},$1=(e,t)=>new Promise(r=>{Hl.push({request:e,wanted:t,settle:r}),Ia()}),ep=async(e,t)=>{const r=Vl(e);if(!r)return null;const n=await createImageBitmap(await q1(r)),o=await $1({image:n,colors:{backgroundColor:e.theme.backgroundColor,primaryColor:e.theme.primaryColor,accentColor:e.theme.accentColor},tuning:e.tuning,blurPx:Wl()?J1(e.tuning.backgroundBlurPx,0,60):null},t);if(!o)return o;const a=URL.createObjectURL(o),i=new Image;i.src=a;try{await i.decode()}catch(s){throw URL.revokeObjectURL(a),s}return a},Ql=e=>{const t=Gl(e);let r=sr.get(t);if(!r){const a={url:Promise.resolve(null),holders:0},i=()=>a.holders>0?!0:(sr.get(t)===a&&sr.delete(t),!1),s=()=>{sr.get(t)===a&&sr.delete(t)};a.url=ep(e,i).then(u=>(u===null&&s(),u??null),u=>(console.warn("[MonetBackground] The picture could not be made:",u),s(),null)),sr.set(t,a),r=a}const n=r;n.holders+=1;let o=!1;return{url:n.url,release:()=>{o||(o=!0,n.holders-=1)}}},tp=240,Da=76,Kl=156,rp=3.4,np=.035,op=.01,ap=12.9898,ip=78.233,sp=39.425,Yl=(e,t)=>(e%t+t)%t,jl=(e,t)=>{const r=Math.sin(e*127.1+t*311.7)*43758.5453;return r-Math.floor(r)},up=e=>e*e*(3-2*e),Xl=(e,t,r)=>{const n=Math.floor(e),o=jl(Yl(n,t),r),a=jl(Yl(n+1,t),r);return o+(a-o)*up(e-n)},La=(e,t)=>{const r=Xl(e,Da,t),n=Xl(e*2,Da*2,t+17.31);return(r*.68+n*.32)*2-1},Pa=e=>{const t=e.reduce((r,n)=>Math.max(r,Math.abs(n)),0);return t>0?e.map(r=>r/t):e},lp=e=>{const t=Math.min(1,Math.max(0,e)),r=rp*t,n=1+r/100*2+op,o=np*t,a=[],i=[],s=[];for(let f=0;f<=Kl;f+=1){const g=Da*f/Kl;a.push(La(g,ap)),i.push(La(g,ip)),s.push(La(g,sp))}const u=Pa(a),l=Pa(i),c=Pa(s);return{keyframes:u.map((f,g)=>({transform:`translate3d(${(f*r).toFixed(4)}%, ${(l[g]*r).toFixed(4)}%, 0) scale(${(n+o*((c[g]+1)/2)).toFixed(5)})`})),durationMs:tp*1e3,maxTravelPercent:r,minScale:n}},Jl=e=>{if(typeof window>"u"||typeof window.matchMedia!="function")return!1;try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}},cp=180,Ua=(e,t,r)=>Math.min(r,Math.max(t,e)),fp=(e,t,r,n)=>{ce(()=>{const o=e.current;if(!o||!t||r<=0||typeof o.animate!="function"||n)return;const a=lp(r),i=o.animate(a.keyframes,{duration:a.durationMs,iterations:1/0,easing:"linear"});return()=>i.cancel()},[t,e,r,n])},ql=(e,t,r)=>r.backgroundSource==="uploaded-global"?t?.url??e??null:e??t?.url??null,dp=({coverUrl:e,monetBackgroundImage:t,theme:r,isDaylight:n=!1,tuning:o=ae,transparentBackground:a=!1,staticMode:i=!1})=>{const[s,u]=Ae(null),[l,c]=Ae(!1),d=ql(e,t,o),f=pn(),[g,h]=Ae(null),m=z(null),p=$(()=>`linear-gradient(135deg, ${le(r.accentColor,.22)}, ${le(r.backgroundColor,.96)} 50%, ${le(r.primaryColor,.18)})`,[r]),v=$(()=>`linear-gradient(90deg, ${le(r.backgroundColor,.18)} 0%, ${le(r.backgroundColor,.32)} 34%, ${le(r.backgroundColor,.66)} 70%, ${le(r.backgroundColor,.82)} 100%)`,[r]),C=$(()=>Gl({coverUrl:e,monetBackgroundImage:t,theme:r,tuning:o}),[e,t,r,o]);ce(()=>{let I=!1,O;if(!d||a)return u(null),c(!1),f(),()=>{I=!0};c(!0);const W={coverUrl:e,monetBackgroundImage:t,theme:r,tuning:o},te=d!==m.current?Ql(W):null;let fe=null;return O=window.setTimeout(()=>{fe=Ql(W),fe.url.then(oe=>{I||(u(re=>re===oe?re:oe),c(!1),m.current=d,oe&&h(re=>re??oe),f())})},cp),()=>{I=!0,O!==void 0&&window.clearTimeout(O),te?.release(),fe?.release()}},[C,d,a,f]);const x=z(null),E=Ua(o.backgroundDriftStrength??0,0,1),y=!!o.backgroundDriftEnabled&&!i&&E>0,M=Jl("monetBackground");fp(x,y,E,M);const L=$(()=>y?{willChange:"transform"}:void 0,[y]),b=$(()=>Wl(),[])?0:o.backgroundBlurPx,A=$(()=>b<=0?{}:{filter:`blur(${b}px)`,WebkitFilter:`blur(${b}px)`,transform:"scale(1.1) translateZ(0)"},[b]);if(a)return null;const _=s?`url(${s})`:d?`linear-gradient(135deg, ${le(r.accentColor,.2)}, ${le(r.backgroundColor,.78)}), url(${d})`:p,F=l?{[Al]:""}:{},k=s||d||"fallback",D=k===g?!1:{opacity:0};if(o.backgroundLayout==="full-overlay")return ee("div",{className:"absolute inset-0 z-0 overflow-hidden",...F,children:[S("div",{ref:x,className:"absolute inset-0",style:L,children:S(yn,{initial:!1,children:S(tt.div,{initial:D,animate:{opacity:1},exit:{opacity:0},transition:{duration:.8,ease:"easeInOut"},className:"absolute inset-0",style:{backgroundColor:r.backgroundColor,backgroundImage:_,backgroundSize:"cover",backgroundPosition:"center",...A}},k)})}),S("div",{className:"absolute inset-0",style:{background:v}})]});const H=(n?.7:.3)+Ua(o.backgroundOverlayOpacity,0,1)*.16,N=Ua(50+o.backgroundHalfPaneOffsetX,10,90);return ee("div",{className:"absolute inset-0 z-0 overflow-hidden",...F,children:[S("div",{className:"absolute inset-0",style:{backgroundColor:r.backgroundColor,backgroundImage:p}}),S(yn,{initial:!1,children:s||d?S("div",{className:"absolute inset-y-0 left-0 w-[72%] sm:w-[68%] lg:w-[60%] overflow-hidden",style:{WebkitMaskImage:"linear-gradient(90deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.94) 48%, rgba(0,0,0,0.46) 74%, rgba(0,0,0,0) 100%)",maskImage:"linear-gradient(90deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.94) 48%, rgba(0,0,0,0.46) 74%, rgba(0,0,0,0) 100%)"},children:S("div",{ref:x,className:"absolute inset-0",style:L,children:S(tt.div,{initial:D,animate:{opacity:H},exit:{opacity:0},transition:{duration:.8,ease:"easeInOut"},className:"absolute inset-0",style:{backgroundImage:_,backgroundRepeat:"no-repeat",backgroundSize:"cover",backgroundPosition:`${N}% center`,...A}},k)})}):null}),S("div",{className:"absolute inset-0",style:{background:`linear-gradient(90deg, ${le(r.backgroundColor,.14)} 0%, ${le(r.backgroundColor,.28)} 28%, ${le(r.backgroundColor,.62)} 64%, ${le(r.backgroundColor,.86)} 100%)`}}),S("div",{className:"absolute inset-0",style:{backgroundImage:`radial-gradient(circle at 18% 34%, ${le(r.accentColor,.18)}, transparent 36%)`,backgroundSize:"cover",backgroundPosition:"center"}}),S("div",{className:"absolute inset-0",style:{background:v}})]})},gp=dp,mp=new Set(["blob:","data:","file:","filesystem:"]),hp=/(?:^|\.)(?:kugou\.com|kgimg\.com)$/i,Zl=/(\/(?:stdmusic|soft\/collection)\/)(\d+)(\/)/,pp=/^img\d*(?:\.(?:sycdn|kwcdn))?\.kuwo\.cn$/i,za=/^(\/star\/(?:albumcover|starheads)\/)(\d+)(\/)/,vp=240,$l=800,Sp=new Set(["y.gtimg.cn","y.qq.com"]),ec=/(T00[12])(?:R(\d+)x\d+)?(M000)/,tc=300,rc=800,yp=1200,Ap="qpic.y.qq.com",nc=/^(\/music_cover\/[^/]+\/)(\d+)$/,Va=[150,300,600],bp=/(?:^|\.)mzstatic\.com$/i,oc=/\/(\d+)x(\d+)([a-z]{2})?\.(jpe?g|png|webp)$/i,Cp=5e3,xp=/\.(?:googleusercontent|ggpht)\.com$/i,Ga=/=w(\d+)-h(\d+)((?:-[^=/]*)?)$/,Wa=[512,1024],ac=e=>{const t=Math.max(1,Math.round(e));return Wa.find(r=>r>=t)??Wa[Wa.length-1]},Ep=(e,t)=>(e.searchParams.set("size",String(ac(t))),e.toString()),_p=e=>hp.test(e.hostname)&&Zl.test(e.pathname),wp=(e,t)=>(e.pathname=e.pathname.replace(Zl,`$1${t}$3`),e.toString()),ic=e=>pp.test(e.hostname)&&za.test(e.pathname),_n=(e,t)=>(e.pathname=e.pathname.replace(za,`$1${t}$3`),e.toString()),sc=e=>Sp.has(e.hostname)&&ec.test(e.pathname),Mp=e=>e.hostname===Ap&&nc.test(e.pathname),Np=(e,t)=>{const r=Va.find(n=>n>=t)??Va[Va.length-1];return e.pathname=e.pathname.replace(nc,`$1${r}`),e.toString()},uc=e=>e&&e[1]===e[2]?Number(e[1]):null,lc=e=>bp.test(e.hostname)&&uc(oc.exec(e.pathname))!==null,cc=(e,t)=>(e.pathname=e.pathname.replace(oc,(r,n,o,a="",i)=>`/${t}x${t}${a}.${i}`),e.toString()),fc=e=>xp.test(e.hostname)&&uc(Ga.exec(e.pathname))!==null,Bp=(e,t)=>(e.pathname=e.pathname.replace(Ga,(r,n,o,a)=>`=w${t}-h${t}${a}`),e.toString()),dc=(e,t)=>(e.pathname=e.pathname.replace(ec,t?`$1R${t}x${t}$3`:"$1$3"),e.toString()),gc=e=>{const t=e?.trim()??"";if(!t)return"";try{const r=new URL(t);if(r.hostname.includes("126.net")&&r.searchParams.has("param"))return r.searchParams.delete("param"),r.toString();if(ic(r)){const n=Number(za.exec(r.pathname)?.[2]);return _n(r,Math.max(mc,n))}return lc(r)?cc(r,Cp):fc(r)?(r.pathname=r.pathname.replace(Ga,"=s0"),r.toString()):sc(r)?dc(r,null):t}catch{return t}},kp=(e,t)=>{const r=e?.trim()??"";if(!r)return"";const n=Math.max(1,Math.round(t));try{const o=new URL(r);if(mp.has(o.protocol))return r;if(o.protocol==="folia-cover:")return Ep(o,n);if(_p(o))return wp(o,n);if(ic(o))return n<=256?_n(o,vp):n<=$l?_n(o,$l):_n(o,Math.min(n,mc));if(sc(o)){const a=n<=tc?tc:n<=rc?rc:yp;return dc(o,a)}return Mp(o)?Np(o,n):lc(o)?cc(o,n):fc(o)?Bp(o,n):o.hostname.includes("126.net")?`${o.origin}${o.pathname}?param=${n}y${n}`:o.pathname.includes("getCoverArt")?(o.searchParams.set("size",String(n)),o.toString()):r}catch{if(r.startsWith("/__folia_cover/")){const o=new URL(r,"https://folia.local");return o.searchParams.set("size",String(ac(n))),`${o.pathname}${o.search}`}return r.includes("126.net")?`${r.split("?")[0]}?param=${n}y${n}`:r}},mc=1200,Fp={"cover-derived":"options.monetBackgroundSourceCover","uploaded-global":"options.monetBackgroundSourceUploaded"},hc=e=>e&&gc(e),Tp=rr({mode:"monet",order:20,labelKey:"options.visualizerBackgroundModeMonet",labelFallback:"Monet",glyph:ee(be,{children:[S("rect",{x:"3.5",y:"4.5",width:"17",height:"15",rx:"2"}),S("path",{d:"M20.5 8.5L8 19.5",opacity:"0.55"})]}),song:({config:e,coverUrl:t})=>[ql(hc(t),e?.customImage,e?.monet?.tuning??ae)],render:({config:e,coverUrl:t,theme:r,isDaylight:n,staticMode:o})=>S(gp,{coverUrl:hc(t),monetBackgroundImage:e?.customImage,theme:r,isDaylight:n,tuning:e?.monet?.tuning,transparentBackground:e?.transparent,staticMode:o}),renderSettingsPanel:({config:e,actions:t,t:r,onSliderPointerDown:n,onSliderCommit:o})=>S(Gm,{t:r,tuning:e?.monet?.tuning??ae,onTuningChange:t?.monet?.onTuningChange,monetBackgroundImage:e?.customImage,onUploadMonetBackgroundImage:t?.customImage?.onUpload,onClearMonetBackgroundImage:t?.customImage?.onClear,isLoadingMonetBackgroundImage:t?.customImage?.isLoading,onSliderPointerDown:n,onSliderCommit:o}),renderQuickControls:({config:e,actions:t,t:r})=>{const n=e?.monet?.tuning??ae,o=n.backgroundLayout==="full-overlay",a=r(o?"options.monetLayoutFullOverlay":"options.monetLayoutHalfPane"),i=c=>t?.monet?.onTuningChange?.(c),s=n.backgroundSource,u=r(Fp[s]),l=!!e?.customImage;return ee(be,{children:[S(nr,{label:a,title:`${r("options.monetBackgroundLayout")}: ${a}`,onClick:()=>i({backgroundLayout:o?"half-pane-gradient":"full-overlay"})}),S(nr,{label:u,title:`${r("options.monetBackgroundSource")}: ${u}`,disabled:!l&&s==="cover-derived",onClick:()=>i({backgroundSource:l&&s==="cover-derived"?"uploaded-global":"cover-derived"})}),S(Rt,{active:n.backgroundStreaksEnabled,label:r("options.monetBackgroundStreaksEnabled"),onToggle:()=>i({backgroundStreaksEnabled:!n.backgroundStreaksEnabled}),children:S(Um,{size:14})}),S(Rt,{active:n.backgroundDriftEnabled,label:r("options.monetBackgroundDriftEnabled"),onToggle:()=>i({backgroundDriftEnabled:!n.backgroundDriftEnabled}),children:S(zm,{size:14})})]})},resetSettings:e=>e?.monet?.onResetTuning?.()});ie(),K(),ie();var lr=1.8,Op=.01,Rp=16/9,pc={fiberSize:.2,crumples:.35,crumpleSize:.35,folds:.65,foldCount:5,drops:.2,seed:5.8},vc={perspective:.4,count:20,focusCenter:.55,focusEdges:.8,swirl:.08,lensCircle:.1},Ha=e=>Math.min(1,Math.max(0,e)),Ip=e=>Math.min(lr,Math.max(1,e)),wn=e=>e<=1?1:Ip(e+Op),Dp=e=>wn(1/(1-2*Math.min(Math.max(e,0),.45))),Sc=(e,t,r)=>r&&!t?!e:e,Lp=(e,t,r)=>Sc(!e,t,r),Pp=(e,t)=>{const{folds:r,crumples:n,drops:o}=pc,a=2*r+1.5*n+.2*o+.75*Ha(e)+.1*Ha(t);return Dp(.02*a)},Up=(e,t)=>{const r=.5*Math.hypot(Rp,1),n=Ha(t),a=.7*Math.pow(n,1.3+2.7*n)*(1-vc.focusEdges),i=Math.max(.35,1-a/r);if(e<=0)return wn(1/i);const s=Math.min(e,1)*1.4,u=d=>{const f=2*r/d;return Math.tan(f*s)/Math.tan(s)/f};let l=Math.max(1,2*r*s/1.45);if(l>=lr||u(lr)>lr*i)return lr;if(l===1&&u(1)<=i)return wn(1/i);let c=lr;for(let d=0;d<32;d+=1){const f=(l+c)/2;u(f)>f*i?l=f:c=f}return wn(c)},zp=(e,t)=>{const r=pn();ce(()=>{if(t===null){r();return}let n=0;const o=()=>{n=at(e.current?.paperShaderMount?r:o)};return o(),()=>mt(n)},[e,t,r])},yc=(e,t,r)=>r.imageSource==="uploaded-global"?t?.url??e:e??t?.url,Vp=({coverUrl:e,monetBackgroundImage:t,tuning:r,theme:n,isDaylight:o})=>{const a={...q,...r},i=yc(e,t,a),s=z(null);if(zp(s,i?`${i}:${a.effect}`:null),!i)return S("div",{className:"absolute inset-0 z-0",style:{backgroundColor:n.backgroundColor}});const u=()=>{const l={width:"100%",height:"100%",ref:s,image:i,fit:"cover",minPixelRatio:1,maxPixelCount:2073600,webGlContextAttributes:Ta,style:{width:"100%",height:"100%"}};switch(a.effect){case"fluted-glass":return S(u1,{...l,colorBack:n.backgroundColor,colorShadow:n.secondaryColor,colorHighlight:n.primaryColor,shadows:.25,size:a.flutedGlassSize,distortion:a.flutedGlassDistortion,blur:a.flutedGlassBlur,shape:"lines",distortionShape:"prism",highlights:.1,edges:.25},`${i}:fluted-glass`);case"paper-texture":return S(s1,{...l,...pc,colorFront:n.accentColor,colorBack:n.backgroundColor,contrast:a.paperTextureContrast,roughness:a.paperTextureRoughness,fiber:a.paperTextureFiber,scale:Pp(a.paperTextureRoughness,a.paperTextureFiber)},`${i}:paper-texture`);case"halftone-dots":return S(f1,{...l,colorBack:n.backgroundColor,colorFront:n.accentColor,size:a.halftoneDotsSize,radius:a.halftoneDotsRadius,contrast:a.halftoneDotsContrast,originalColors:a.halftoneDotsOriginalColors,inverted:Lp(a.halftoneDotsInverted,a.halftoneDotsOriginalColors,o),grid:"hex",type:"gooey",grainMixer:.12,grainOverlay:.06,grainSize:.5},`${i}:halftone-dots`);case"lens-distortion":return S(c1,{...l,...vc,spread:a.lensDistortionSpread,dispersion:a.lensDistortionDispersion,lensBulge:a.lensDistortionBulge,scale:Up(a.lensDistortionBulge,a.lensDistortionSpread)},`${i}:lens-distortion`);default:return S(l1,{...l,colorBack:n.backgroundColor,colorFront:n.accentColor,colorHighlight:n.primaryColor,originalColors:a.originalColors,inverted:Sc(a.inverted,a.originalColors,o),type:a.ditheringType,size:a.size,colorSteps:a.colorSteps},`${i}:dithering`)}};return ee("div",{className:"absolute inset-0 z-0 overflow-hidden",style:{backgroundColor:n.backgroundColor,pointerEvents:"none"},children:[u(),a.overlayEnabled&&a.overlayOpacity>0&&S("div",{className:"absolute inset-0",style:{backgroundColor:n.backgroundColor,opacity:a.overlayOpacity}})]})},Gp=Ge.memo(Vp),Wp=["dithering","fluted-glass","paper-texture","halftone-dots","lens-distortion"],Hp={dithering:"options.nomandBackgroundEffectDithering","fluted-glass":"options.nomandBackgroundEffectFlutedGlass","paper-texture":"options.nomandBackgroundEffectPaperTexture","halftone-dots":"options.nomandBackgroundEffectHalftoneDots","lens-distortion":"options.nomandBackgroundEffectLensDistortion"},Qp={"cover-derived":"options.monetBackgroundSourceCover","uploaded-global":"options.monetBackgroundSourceUploaded"},Ac=e=>e&&gc(e),Kp=rr({mode:"nomand",order:30,labelKey:"options.visualizerBackgroundModeNomand",labelFallback:"Nomand",glyph:ee(be,{children:[S("rect",{x:"4",y:"4",width:"6.5",height:"6.5",rx:"0.8"}),S("rect",{x:"13.5",y:"4",width:"6.5",height:"6.5",rx:"0.8",opacity:"0.45"}),S("rect",{x:"4",y:"13.5",width:"6.5",height:"6.5",rx:"0.8",opacity:"0.45"}),S("rect",{x:"13.5",y:"13.5",width:"6.5",height:"6.5",rx:"0.8"})]}),command:{title:"Background: Nomand",description:"Switch background to theme-colored image dithering",keywords:["nomand","dithering","dither","shader background","\u6F2B\u6E38","\u50CF\u7D20\u753B","\u50CF\u7D20\u753B\u80CC\u666F","\u6296\u52A8\u80CC\u666F","\u7F51\u70B9\u80CC\u666F","\u4E3B\u9898\u8272\u80CC\u666F"]},song:({config:e,coverUrl:t})=>[yc(Ac(t),e?.customImage,{...q,...e?.nomand?.tuning})??null],render:({config:e,coverUrl:t,theme:r,isDaylight:n})=>S(Gp,{coverUrl:Ac(t),monetBackgroundImage:e?.customImage,tuning:e?.nomand?.tuning,theme:r,isDaylight:n}),renderSettingsPanel:({config:e,actions:t,...r})=>S(Sn,{...r,tuning:e?.nomand?.tuning??q,onTuningChange:t?.nomand?.onTuningChange,monetBackgroundImage:e?.customImage,onUploadMonetBackgroundImage:t?.customImage?.onUpload,onClearMonetBackgroundImage:t?.customImage?.onClear,isLoadingMonetBackgroundImage:t?.customImage?.isLoading}),renderQuickControls:({config:e,actions:t,t:r})=>{const n=e?.nomand?.tuning??q,o=l=>t?.nomand?.onTuningChange?.(l),a=n.imageSource,i=r(Qp[a]),s=!!e?.customImage,u=r(Hp[n.effect]);return ee(be,{children:[S(nr,{label:i,title:`${r("options.nomandBackgroundSource")}: ${i}`,disabled:!s&&a==="cover-derived",onClick:()=>o({imageSource:s&&a==="cover-derived"?"uploaded-global":"cover-derived"})}),S(nr,{label:u,title:`${r("options.nomandBackgroundEffect")}: ${u}`,onClick:()=>o({effect:ya(Wp,n.effect)})}),S(Rt,{active:n.overlayEnabled,label:r("options.nomandBackgroundOverlay"),onToggle:()=>o({overlayEnabled:!n.overlayEnabled}),children:S(yl,{size:14})})]})},resetSettings:e=>e?.nomand?.onResetTuning?.()});ie(),K();var Qa=Float32Array;function Ka(e,t,r){const n=new Qa(3);return e&&(n[0]=e),t&&(n[1]=t),r&&(n[2]=r),n}function Yp(e,t,r){return r=r||new Qa(3),r[0]=e[0]+t[0],r[1]=e[1]+t[1],r[2]=e[2]+t[2],r}function jp(e,t,r){return r=r||new Qa(3),r[0]=e[0]*t[0],r[1]=e[1]*t[1],r[2]=e[2]*t[2],r}var bc=Float32Array;function Xp(e){return e=e||new bc(16),e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=1,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=1,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}function Jp(e,t){t=t||new bc(16);const r=e[0],n=e[1],o=e[2],a=e[3],i=e[4],s=e[5],u=e[6],l=e[7],c=e[8],d=e[9],f=e[10],g=e[11],h=e[12],m=e[13],p=e[14],v=e[15],C=f*v,x=p*g,E=u*v,y=p*l,M=u*g,L=f*l,B=o*v,b=p*a,A=o*g,_=f*a,F=o*l,k=u*a,D=c*m,U=h*d,H=i*m,N=h*s,I=i*d,O=c*s,W=r*m,te=h*n,fe=r*d,oe=c*n,re=r*s,Oe=i*n,Xe=C*s+y*d+M*m-(x*s+E*d+L*m),Re=x*n+B*d+_*m-(C*n+b*d+A*m),ue=E*n+b*s+F*m-(y*n+B*s+k*m),ot=L*n+A*s+k*d-(M*n+_*s+F*d),me=1/(r*Xe+i*Re+c*ue+h*ot);return t[0]=me*Xe,t[1]=me*Re,t[2]=me*ue,t[3]=me*ot,t[4]=me*(x*i+E*c+L*h-(C*i+y*c+M*h)),t[5]=me*(C*r+b*c+A*h-(x*r+B*c+_*h)),t[6]=me*(y*r+B*i+k*h-(E*r+b*i+F*h)),t[7]=me*(M*r+_*i+F*c-(L*r+A*i+k*c)),t[8]=me*(D*l+N*g+I*v-(U*l+H*g+O*v)),t[9]=me*(U*a+W*g+oe*v-(D*a+te*g+fe*v)),t[10]=me*(H*a+te*l+re*v-(N*a+W*l+Oe*v)),t[11]=me*(O*a+fe*l+Oe*g-(I*a+oe*l+re*g)),t[12]=me*(H*f+O*p+U*u-(I*p+D*u+N*f)),t[13]=me*(fe*p+D*o+te*f-(W*f+oe*p+U*o)),t[14]=me*(W*u+Oe*p+N*o-(re*p+H*o+te*u)),t[15]=me*(re*f+I*o+oe*u-(fe*u+Oe*f+O*o)),t}function qp(e,t,r){r=r||Ka();const n=t[0],o=t[1],a=t[2],i=n*e[3]+o*e[7]+a*e[11]+e[15];return r[0]=(n*e[0]+o*e[4]+a*e[8]+e[12])/i,r[1]=(n*e[1]+o*e[5]+a*e[9]+e[13])/i,r[2]=(n*e[2]+o*e[6]+a*e[10]+e[14])/i,r}function Zp(e,t,r){r=r||Ka();const n=t[0],o=t[1],a=t[2];return r[0]=n*e[0]+o*e[4]+a*e[8],r[1]=n*e[1]+o*e[5]+a*e[9],r[2]=n*e[2]+o*e[6]+a*e[10],r}var Ya=5120,Mr=5121,ja=5122,Xa=5123,Ja=5124,qa=5125,Za=5126,$p=32819,e2=32820,t2=33635,r2=5131,n2=33640,o2=35899,a2=35902,i2=36269,s2=34042,Cc={};{const e=Cc;e[Ya]=Int8Array,e[Mr]=Uint8Array,e[ja]=Int16Array,e[Xa]=Uint16Array,e[Ja]=Int32Array,e[qa]=Uint32Array,e[Za]=Float32Array,e[$p]=Uint16Array,e[e2]=Uint16Array,e[t2]=Uint16Array,e[r2]=Uint16Array,e[n2]=Uint32Array,e[o2]=Uint32Array,e[a2]=Uint32Array,e[i2]=Uint32Array,e[s2]=Uint32Array}function $a(e){if(e instanceof Int8Array)return Ya;if(e instanceof Uint8Array||e instanceof Uint8ClampedArray)return Mr;if(e instanceof Int16Array)return ja;if(e instanceof Uint16Array)return Xa;if(e instanceof Int32Array)return Ja;if(e instanceof Uint32Array)return qa;if(e instanceof Float32Array)return Za;throw new Error("unsupported typed array type")}function xc(e){if(e===Int8Array)return Ya;if(e===Uint8Array||e===Uint8ClampedArray)return Mr;if(e===Int16Array)return ja;if(e===Uint16Array)return Xa;if(e===Int32Array)return Ja;if(e===Uint32Array)return qa;if(e===Float32Array)return Za;throw new Error("unsupported typed array type")}function u2(e){const t=Cc[e];if(!t)throw new Error("unknown gl type");return t}var Mn=typeof SharedArrayBuffer<"u"?function(t){return t&&t.buffer&&(t.buffer instanceof ArrayBuffer||t.buffer instanceof SharedArrayBuffer)}:function(t){return t&&t.buffer&&t.buffer instanceof ArrayBuffer};function l2(...e){console.error(...e)}function c2(...e){console.warn(...e)}var Ec=new Map;function _c(e,t){if(!e||typeof e!="object")return!1;let r=Ec.get(t);r||(r=new WeakMap,Ec.set(t,r));let n=r.get(e);if(n===void 0){const o=Object.prototype.toString.call(e);n=o.substring(8,o.length-1)===t,r.set(e,n)}return n}function f2(e,t){return typeof WebGLBuffer<"u"&&_c(t,"WebGLBuffer")}function wc(e,t){return typeof WebGLTexture<"u"&&_c(t,"WebGLTexture")}var Mc=35044,wt=34962,Nc=34963,d2=34660,g2=5120,m2=5121,h2=5122,p2=5123,v2=5124,S2=5125,Bc=5126,kc={attribPrefix:""};function y2(e,t,r,n,o){e.bindBuffer(t,r),e.bufferData(t,n,o||Mc)}function ei(e,t,r,n){if(f2(e,t))return t;r=r||wt;const o=e.createBuffer();return y2(e,r,o,t,n),o}function Fc(e){return e==="indices"}function A2(e){return e===Int8Array||e===Uint8Array}function Tc(e){return e.length?e:e.data}var b2=/coord|texture/i,C2=/color|colour/i;function x2(e,t){let r;if(b2.test(e)?r=2:C2.test(e)?r=4:r=3,t%r>0)throw new Error(`Can not guess numComponents for attribute '${e}'. Tried ${r} but ${t} values is not evenly divisible by ${r}. You should specify it.`);return r}function Oc(e,t,r){return e.numComponents||e.size||x2(t,r||Tc(e).length)}function Nn(e,t){if(Mn(e))return e;if(Mn(e.data))return e.data;Array.isArray(e)&&(e={data:e});let r=e.type?ti(e.type):void 0;return r||(Fc(t)?r=Uint16Array:r=Float32Array),new r(e.data)}function E2(e){return typeof e=="number"?e:e?xc(e):Bc}function ti(e){return typeof e=="number"?u2(e):e||Float32Array}function _2(e,t){return{buffer:t.buffer,numValues:24,type:E2(t.type),arrayType:ti(t.type)}}function w2(e,t){const r=t.data||t,n=ti(t.type),o=r*n.BYTES_PER_ELEMENT,a=e.createBuffer();return e.bindBuffer(wt,a),e.bufferData(wt,o,t.drawType||Mc),{buffer:a,numValues:r,type:xc(n),arrayType:n}}function M2(e,t,r){const n=Nn(t,r);return{arrayType:n.constructor,buffer:ei(e,n,void 0,t.drawType),type:$a(n),numValues:0}}function N2(e,t){const r={};return Object.keys(t).forEach(function(n){if(!Fc(n)){const o=t[n],a=o.attrib||o.name||o.attribName||kc.attribPrefix+n;if(o.value){if(!Array.isArray(o.value)&&!Mn(o.value))throw new Error("array.value is not array or typedarray");r[a]={value:o.value}}else{let i;o.buffer&&o.buffer instanceof WebGLBuffer?i=_2:typeof o=="number"||typeof o.data=="number"?i=w2:i=M2;const{buffer:s,type:u,numValues:l,arrayType:c}=i(e,o,n),d=o.normalize!==void 0?o.normalize:A2(c),f=Oc(o,n,l);r[a]={buffer:s,numComponents:f,type:u,normalize:d,stride:o.stride||0,offset:o.offset||0,divisor:o.divisor===void 0?void 0:o.divisor,drawType:o.drawType}}}}),e.bindBuffer(wt,null),r}function B2(e,t){return t===g2||t===m2?1:t===h2||t===p2?2:t===v2||t===S2||t===Bc?4:0}var cr=["position","positions","a_position"];function k2(e){let t,r;for(r=0;r<cr.length&&(t=cr[r],!(t in e));++r);r===cr.length&&(t=Object.keys(e)[0]);const n=e[t],o=Tc(n).length;if(o===void 0)return 1;const a=Oc(n,t),i=o/a;if(o%a>0)throw new Error(`numComponents ${a} not correct for length ${o}`);return i}function F2(e,t){let r,n;for(n=0;n<cr.length&&(r=cr[n],!(r in t||(r=kc.attribPrefix+r,r in t)));++n);n===cr.length&&(r=Object.keys(t)[0]);const o=t[r];if(!o.buffer)return 1;e.bindBuffer(wt,o.buffer);const a=e.getBufferParameter(wt,d2);e.bindBuffer(wt,null);const i=B2(e,o.type),s=a/i,u=o.numComponents||o.size,l=s/u;if(l%1!==0)throw new Error(`numComponents ${u} not correct for length ${length}`);return l}function Rc(e,t,r){const n=N2(e,t),o=Object.assign({},r||{});o.attribs=Object.assign({},r?r.attribs:{},n);const a=t.indices;if(a){const i=Nn(a,"indices");o.indices=ei(e,i,Nc),o.numElements=i.length,o.elementType=$a(i)}else o.numElements||(o.numElements=F2(e,o.attribs));return o}function T2(e,t,r){const n=r==="indices"?Nc:wt,o=Nn(t,r);return ei(e,o,n)}function O2(e,t){const r={};return Object.keys(t).forEach(function(n){r[n]=T2(e,t[n],n)}),t.indices?(r.numElements=t.indices.length,r.elementType=$a(Nn(t.indices))):r.numElements=k2(t),r}function R2(e,t){let r=0;return e.push=function(){for(let n=0;n<arguments.length;++n){const o=arguments[n];if(o instanceof Array||Mn(o))for(let a=0;a<o.length;++a)e[r++]=o[a];else e[r++]=o}},e.reset=function(n){r=n||0},e.numComponents=t,Object.defineProperty(e,"numElements",{get:function(){return this.length/this.numComponents|0}}),e}function Y(e,t,r){const n=r||Float32Array;return R2(new n(e*t),e)}function ri(e,t,r){const n=e.length,o=new Float32Array(3);for(let a=0;a<n;a+=3)r(t,[e[a],e[a+1],e[a+2]],o),e[a]=o[0],e[a+1]=o[1],e[a+2]=o[2]}function I2(e,t,r){r=r||Ka();const n=t[0],o=t[1],a=t[2];return r[0]=n*e[0]+o*e[1]+a*e[2],r[1]=n*e[4]+o*e[5]+a*e[6],r[2]=n*e[8]+o*e[9]+a*e[10],r}function D2(e,t){return ri(e,t,Zp),e}function L2(e,t){return ri(e,Jp(t),I2),e}function P2(e,t){return ri(e,t,qp),e}function U2(e,t){return Object.keys(e).forEach(function(r){const n=e[r];r.indexOf("pos")>=0?P2(n,t):r.indexOf("tan")>=0||r.indexOf("binorm")>=0?D2(n,t):r.indexOf("norm")>=0&&L2(n,t)}),e}function Ic(e,t,r){return e=e||2,t=t||0,r=r||0,e*=.5,{position:{numComponents:2,data:[t+-1*e,r+-1*e,t+1*e,r+-1*e,t+-1*e,r+1*e,t+1*e,r+1*e]},normal:[0,0,1,0,0,1,0,0,1,0,0,1],texcoord:[0,0,1,0,0,1,1,1],indices:[0,1,2,2,1,3]}}function Dc(e,t,r,n,o){e=e||1,t=t||1,r=r||1,n=n||1,o=o||Xp();const a=(r+1)*(n+1),i=Y(3,a),s=Y(3,a),u=Y(2,a);for(let f=0;f<=n;f++)for(let g=0;g<=r;g++){const h=g/r,m=f/n;i.push(e*h-e*.5,0,t*m-t*.5),s.push(0,1,0),u.push(h,m)}const l=r+1,c=Y(3,r*n*2,Uint16Array);for(let f=0;f<n;f++)for(let g=0;g<r;g++)c.push((f+0)*l+g,(f+1)*l+g,(f+0)*l+g+1),c.push((f+1)*l+g,(f+1)*l+g+1,(f+0)*l+g+1);return U2({position:i,normal:s,texcoord:u,indices:c},o)}function Lc(e,t,r,n,o,a,i){if(t<=0||r<=0)throw new Error("subdivisionAxis and subdivisionHeight must be > 0");n=n||0,o=o||Math.PI,a=a||0,i=i||Math.PI*2;const s=o-n,u=i-a,l=(t+1)*(r+1),c=Y(3,l),d=Y(3,l),f=Y(2,l);for(let m=0;m<=r;m++)for(let p=0;p<=t;p++){const v=p/t,C=m/r,x=u*v+a,E=s*C+n,y=Math.sin(x),M=Math.cos(x),L=Math.sin(E),B=Math.cos(E),b=M*L,A=B,_=y*L;c.push(e*b,e*A,e*_),d.push(b,A,_),f.push(1-v,C)}const g=t+1,h=Y(3,t*r*2,Uint16Array);for(let m=0;m<t;m++)for(let p=0;p<r;p++)h.push((p+0)*g+m,(p+0)*g+m+1,(p+1)*g+m),h.push((p+1)*g+m,(p+0)*g+m+1,(p+1)*g+m+1);return{position:c,normal:d,texcoord:f,indices:h}}var z2=[[3,7,5,1],[6,2,0,4],[6,7,3,2],[0,1,5,4],[7,6,4,5],[2,3,1,0]];function Pc(e){e=e||1;const t=e/2,r=[[-t,-t,-t],[+t,-t,-t],[-t,+t,-t],[+t,+t,-t],[-t,-t,+t],[+t,-t,+t],[-t,+t,+t],[+t,+t,+t]],n=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],o=[[1,0],[0,0],[0,1],[1,1]],a=24,i=Y(3,a),s=Y(3,a),u=Y(2,a),l=Y(3,12,Uint16Array);for(let c=0;c<6;++c){const d=z2[c];for(let g=0;g<4;++g){const h=r[d[g]],m=n[c],p=o[g];i.push(h),s.push(m),u.push(p)}const f=4*c;l.push(f+0,f+1,f+2),l.push(f+0,f+2,f+3)}return{position:i,normal:s,texcoord:u,indices:l}}function ni(e,t,r,n,o,a,i){if(n<3)throw new Error("radialSubdivisions must be 3 or greater");if(o<1)throw new Error("verticalSubdivisions must be 1 or greater");const s=a===void 0?!0:a,u=i===void 0?!0:i,l=(s?2:0)+(u?2:0),c=(n+1)*(o+1+l),d=Y(3,c),f=Y(3,c),g=Y(2,c),h=Y(3,n*(o+l/2)*2,Uint16Array),m=n+1,p=Math.atan2(e-t,r),v=Math.cos(p),C=Math.sin(p),x=s?-2:0,E=o+(u?2:0);for(let y=x;y<=E;++y){let M=y/o,L=r*M,B;y<0?(L=0,M=1,B=e):y>o?(L=r,M=1,B=t):B=e+(t-e)*(y/o),(y===-2||y===o+2)&&(B=0,M=0),L-=r/2;for(let b=0;b<m;++b){const A=Math.sin(b*Math.PI*2/n),_=Math.cos(b*Math.PI*2/n);d.push(A*B,L,_*B),y<0?f.push(0,-1,0):y>o?f.push(0,1,0):B===0?f.push(0,0,0):f.push(A*v,C,_*v),g.push(b/n,1-M)}}for(let y=0;y<o+l;++y)if(!(y===1&&s||y===o+l-2&&u))for(let M=0;M<n;++M)h.push(m*(y+0)+0+M,m*(y+0)+1+M,m*(y+1)+1+M),h.push(m*(y+0)+0+M,m*(y+1)+1+M,m*(y+1)+0+M);return{position:d,normal:f,texcoord:g,indices:h}}function Uc(e,t){t=t||[];const r=[];for(let n=0;n<e.length;n+=4){const o=e[n],a=e.slice(n+1,n+4);a.push.apply(a,t);for(let i=0;i<o;++i)r.push.apply(r,a)}return r}function zc(){const e=[0,0,0,0,150,0,30,0,0,0,150,0,30,150,0,30,0,0,30,0,0,30,30,0,100,0,0,30,30,0,100,30,0,100,0,0,30,60,0,30,90,0,67,60,0,30,90,0,67,90,0,67,60,0,0,0,30,30,0,30,0,150,30,0,150,30,30,0,30,30,150,30,30,0,30,100,0,30,30,30,30,30,30,30,100,0,30,100,30,30,30,60,30,67,60,30,30,90,30,30,90,30,67,60,30,67,90,30,0,0,0,100,0,0,100,0,30,0,0,0,100,0,30,0,0,30,100,0,0,100,30,0,100,30,30,100,0,0,100,30,30,100,0,30,30,30,0,30,30,30,100,30,30,30,30,0,100,30,30,100,30,0,30,30,0,30,60,30,30,30,30,30,30,0,30,60,0,30,60,30,30,60,0,67,60,30,30,60,30,30,60,0,67,60,0,67,60,30,67,60,0,67,90,30,67,60,30,67,60,0,67,90,0,67,90,30,30,90,0,30,90,30,67,90,30,30,90,0,67,90,30,67,90,0,30,90,0,30,150,30,30,90,30,30,90,0,30,150,0,30,150,30,0,150,0,0,150,30,30,150,30,0,150,0,30,150,30,30,150,0,0,0,0,0,0,30,0,150,30,0,0,0,0,150,30,0,150,0],t=[.22,.19,.22,.79,.34,.19,.22,.79,.34,.79,.34,.19,.34,.19,.34,.31,.62,.19,.34,.31,.62,.31,.62,.19,.34,.43,.34,.55,.49,.43,.34,.55,.49,.55,.49,.43,0,0,1,0,0,1,0,1,1,0,1,1,0,0,1,0,0,1,0,1,1,0,1,1,0,0,1,0,0,1,0,1,1,0,1,1,0,0,1,0,1,1,0,0,1,1,0,1,0,0,1,0,1,1,0,0,1,1,0,1,0,0,0,1,1,1,0,0,1,1,1,0,0,0,1,1,0,1,0,0,1,0,1,1,0,0,1,1,0,1,0,0,1,0,1,1,0,0,1,1,0,1,0,0,1,0,1,1,0,0,0,1,1,1,0,0,1,1,1,0,0,0,1,1,0,1,0,0,1,0,1,1,0,0,0,1,1,1,0,0,1,1,1,0,0,0,0,1,1,1,0,0,1,1,1,0],r=Uc([18,0,0,1,18,0,0,-1,6,0,1,0,6,1,0,0,6,0,-1,0,6,1,0,0,6,0,1,0,6,1,0,0,6,0,-1,0,6,1,0,0,6,0,-1,0,6,-1,0,0]),n=Uc([18,200,70,120,18,80,70,200,6,70,200,210,6,200,200,70,6,210,100,70,6,210,160,70,6,70,180,210,6,100,70,210,6,76,210,100,6,140,210,80,6,90,130,110,6,160,160,220],[255]),o=e.length/3,a={position:Y(3,o),texcoord:Y(2,o),normal:Y(3,o),color:Y(4,o,Uint8Array),indices:Y(3,o/3,Uint16Array)};a.position.push(e),a.texcoord.push(t),a.normal.push(r),a.color.push(n);for(let i=0;i<o;++i)a.indices.push(i);return a}function Vc(e,t,r,n,o,a,i){if(o<=0)throw new Error("subdivisionDown must be > 0");a=a||0,i=i||1;const s=2,u=i-a,l=(o+1)*2*(2+s),c=Y(3,l),d=Y(3,l),f=Y(2,l);function g(C,x,E){return C+(x-C)*E}function h(C,x,E,y,M,L){for(let B=0;B<=o;B++){const b=x/(s-1),A=B/o,_=(b-.5)*2,F=(a+A*u)*Math.PI,k=Math.sin(F),D=Math.cos(F),U=g(e,C,k),H=_*n,N=D*e,I=k*U;c.push(H,N,I);const O=Yp(jp([0,k,D],E),y);d.push(O),f.push(b*M+L,A)}}for(let C=0;C<s;C++){const x=(C/(s-1)-.5)*2;h(t,C,[1,1,1],[0,0,0],1,0),h(t,C,[0,0,0],[x,0,0],0,0),h(r,C,[1,1,1],[0,0,0],1,0),h(r,C,[0,0,0],[x,0,0],0,1)}const m=Y(3,o*2*(2+s),Uint16Array);function p(C,x){for(let E=0;E<o;++E)m.push(C+E+0,C+E+1,x+E+0),m.push(C+E+1,x+E+1,x+E+0)}const v=o+1;return p(v*0,v*4),p(v*5,v*7),p(v*6,v*2),p(v*3,v*1),{position:c,normal:d,texcoord:f,indices:m}}function Gc(e,t,r,n,o,a){return ni(e,e,t,r,n,o,a)}function Wc(e,t,r,n,o,a){if(r<3)throw new Error("radialSubdivisions must be 3 or greater");if(n<3)throw new Error("verticalSubdivisions must be 3 or greater");o=o||0,a=a||Math.PI*2;const i=a-o,s=r+1,u=n+1,l=s*u,c=Y(3,l),d=Y(3,l),f=Y(2,l),g=Y(3,r*n*2,Uint16Array);for(let h=0;h<u;++h){const m=h/n,p=m*Math.PI*2,v=Math.sin(p),C=e+v*t,x=Math.cos(p),E=x*t;for(let y=0;y<s;++y){const M=y/r,L=o+M*i,B=Math.sin(L),b=Math.cos(L),A=B*C,_=b*C,F=B*v,k=b*v;c.push(A,E,_),d.push(F,x,k),f.push(M,1-m)}}for(let h=0;h<n;++h)for(let m=0;m<r;++m){const p=1+m,v=1+h;g.push(s*h+m,s*v+m,s*h+p),g.push(s*v+m,s*v+p,s*h+p)}return{position:c,normal:d,texcoord:f,indices:g}}function Hc(e,t,r,n,o){if(t<3)throw new Error("divisions must be at least 3");r=r||1,o=o||1,n=n||0;const a=(t+1)*(r+1),i=Y(3,a),s=Y(3,a),u=Y(2,a),l=Y(3,r*t*2,Uint16Array);let c=0;const d=e-n,f=t+1;for(let g=0;g<=r;++g){const h=n+d*Math.pow(g/r,o);for(let m=0;m<=t;++m){const p=2*Math.PI*m/t,v=h*Math.cos(p),C=h*Math.sin(p);if(i.push(v,0,C),s.push(0,1,0),u.push(1-m/t,g/r),g>0&&m!==t){const x=c+(m+1),E=c+m,y=c+m-f,M=c+(m+1)-f;l.push(x,E,y),l.push(x,y,M)}}c+=t+1}return{position:i,normal:s,texcoord:u,indices:l}}function rt(e){return function(t){const r=e.apply(this,Array.prototype.slice.call(arguments,1));return O2(t,r)}}function nt(e){return function(t){const r=e.apply(null,Array.prototype.slice.call(arguments,1));return Rc(t,r)}}var Gb=nt(zc),Wb=rt(zc),Hb=nt(Pc),Qb=rt(Pc),Kb=nt(Dc),Yb=rt(Dc),jb=nt(Lc),Xb=rt(Lc),Jb=nt(ni),qb=rt(ni),Zb=nt(Ic),$b=rt(Ic),e6=nt(Vc),t6=rt(Vc),r6=nt(Gc),n6=rt(Gc),o6=nt(Wc),a6=rt(Wc),i6=nt(Hc),s6=rt(Hc);function oi(e){return!!e.texStorage2D}var ai=(function(){const e={},t={};function r(n){const o=n.constructor.name;if(!e[o]){for(const a in n)if(typeof n[a]=="number"){const i=t[n[a]];t[n[a]]=i?`${i} | ${a}`:a}e[o]=!0}}return function(o,a){return r(o),t[a]||(typeof a=="number"?`0x${a.toString(16)}`:a)}})(),u6={textureColor:new Uint8Array([128,192,255,255]),textureOptions:{},crossOrigin:void 0},V2=6406,Qc=6407,Kc=6408,G2=6409,W2=6410,H2=6402,Q2=34041,K2=33319,Y2=33320,j2=6403,X2=36244,J2=36248,q2=36249,Z2={};{const e=Z2;e[V2]={numColorComponents:1},e[G2]={numColorComponents:1},e[W2]={numColorComponents:2},e[Qc]={numColorComponents:3},e[Kc]={numColorComponents:4},e[j2]={numColorComponents:1},e[X2]={numColorComponents:1},e[K2]={numColorComponents:2},e[Y2]={numColorComponents:2},e[Qc]={numColorComponents:3},e[J2]={numColorComponents:3},e[Kc]={numColorComponents:4},e[q2]={numColorComponents:4},e[H2]={numColorComponents:1},e[Q2]={numColorComponents:2}}var ii=l2;function Yc(e){return typeof document<"u"&&document.getElementById?document.getElementById(e):null}var Bn=33984,kn=34962,$2=34963,ev=35713,tv=35714,rv=35632,nv=35633,ov=35981,jc=35718,av=35721,iv=35971,sv=35382,uv=35396,lv=35398,cv=35392,fv=35395,Fn=5126,Xc=35664,Jc=35665,qc=35666,si=5124,Zc=35667,$c=35668,e0=35669,t0=35670,r0=35671,n0=35672,o0=35673,a0=35674,i0=35675,s0=35676,dv=35678,gv=35680,mv=35679,hv=35682,pv=35685,vv=35686,Sv=35687,yv=35688,Av=35689,bv=35690,Cv=36289,xv=36292,Ev=36293,ui=5125,u0=36294,l0=36295,c0=36296,_v=36298,wv=36299,Mv=36300,Nv=36303,Bv=36306,kv=36307,Fv=36308,Tv=36311,Tn=3553,On=34067,li=32879,Rn=35866,G={};function f0(e,t){return G[t].bindPoint}function Ov(e,t){return function(r){e.uniform1f(t,r)}}function Rv(e,t){return function(r){e.uniform1fv(t,r)}}function Iv(e,t){return function(r){e.uniform2fv(t,r)}}function Dv(e,t){return function(r){e.uniform3fv(t,r)}}function Lv(e,t){return function(r){e.uniform4fv(t,r)}}function d0(e,t){return function(r){e.uniform1i(t,r)}}function g0(e,t){return function(r){e.uniform1iv(t,r)}}function m0(e,t){return function(r){e.uniform2iv(t,r)}}function h0(e,t){return function(r){e.uniform3iv(t,r)}}function p0(e,t){return function(r){e.uniform4iv(t,r)}}function Pv(e,t){return function(r){e.uniform1ui(t,r)}}function Uv(e,t){return function(r){e.uniform1uiv(t,r)}}function zv(e,t){return function(r){e.uniform2uiv(t,r)}}function Vv(e,t){return function(r){e.uniform3uiv(t,r)}}function Gv(e,t){return function(r){e.uniform4uiv(t,r)}}function Wv(e,t){return function(r){e.uniformMatrix2fv(t,!1,r)}}function Hv(e,t){return function(r){e.uniformMatrix3fv(t,!1,r)}}function Qv(e,t){return function(r){e.uniformMatrix4fv(t,!1,r)}}function Kv(e,t){return function(r){e.uniformMatrix2x3fv(t,!1,r)}}function Yv(e,t){return function(r){e.uniformMatrix3x2fv(t,!1,r)}}function jv(e,t){return function(r){e.uniformMatrix2x4fv(t,!1,r)}}function Xv(e,t){return function(r){e.uniformMatrix4x2fv(t,!1,r)}}function Jv(e,t){return function(r){e.uniformMatrix3x4fv(t,!1,r)}}function qv(e,t){return function(r){e.uniformMatrix4x3fv(t,!1,r)}}function Fe(e,t,r,n){const o=f0(e,t);return oi(e)?function(a){let i,s;!a||wc(e,a)?(i=a,s=null):(i=a.texture,s=a.sampler),e.uniform1i(n,r),e.activeTexture(Bn+r),e.bindTexture(o,i),e.bindSampler(r,s)}:function(a){e.uniform1i(n,r),e.activeTexture(Bn+r),e.bindTexture(o,a)}}function Te(e,t,r,n,o){const a=f0(e,t),i=new Int32Array(o);for(let s=0;s<o;++s)i[s]=r+s;return oi(e)?function(s){e.uniform1iv(n,i),s.forEach(function(u,l){e.activeTexture(Bn+i[l]);let c,d;!u||wc(e,u)?(c=u,d=null):(c=u.texture,d=u.sampler),e.bindSampler(r,d),e.bindTexture(a,c)})}:function(s){e.uniform1iv(n,i),s.forEach(function(u,l){e.activeTexture(Bn+i[l]),e.bindTexture(a,u)})}}G[Fn]={Type:Float32Array,size:4,setter:Ov,arraySetter:Rv},G[Xc]={Type:Float32Array,size:8,setter:Iv,cols:2},G[Jc]={Type:Float32Array,size:12,setter:Dv,cols:3},G[qc]={Type:Float32Array,size:16,setter:Lv,cols:4},G[si]={Type:Int32Array,size:4,setter:d0,arraySetter:g0},G[Zc]={Type:Int32Array,size:8,setter:m0,cols:2},G[$c]={Type:Int32Array,size:12,setter:h0,cols:3},G[e0]={Type:Int32Array,size:16,setter:p0,cols:4},G[ui]={Type:Uint32Array,size:4,setter:Pv,arraySetter:Uv},G[u0]={Type:Uint32Array,size:8,setter:zv,cols:2},G[l0]={Type:Uint32Array,size:12,setter:Vv,cols:3},G[c0]={Type:Uint32Array,size:16,setter:Gv,cols:4},G[t0]={Type:Uint32Array,size:4,setter:d0,arraySetter:g0},G[r0]={Type:Uint32Array,size:8,setter:m0,cols:2},G[n0]={Type:Uint32Array,size:12,setter:h0,cols:3},G[o0]={Type:Uint32Array,size:16,setter:p0,cols:4},G[a0]={Type:Float32Array,size:32,setter:Wv,rows:2,cols:2},G[i0]={Type:Float32Array,size:48,setter:Hv,rows:3,cols:3},G[s0]={Type:Float32Array,size:64,setter:Qv,rows:4,cols:4},G[pv]={Type:Float32Array,size:32,setter:Kv,rows:2,cols:3},G[vv]={Type:Float32Array,size:32,setter:jv,rows:2,cols:4},G[Sv]={Type:Float32Array,size:48,setter:Yv,rows:3,cols:2},G[yv]={Type:Float32Array,size:48,setter:Jv,rows:3,cols:4},G[Av]={Type:Float32Array,size:64,setter:Xv,rows:4,cols:2},G[bv]={Type:Float32Array,size:64,setter:qv,rows:4,cols:3},G[dv]={Type:null,size:0,setter:Fe,arraySetter:Te,bindPoint:Tn},G[gv]={Type:null,size:0,setter:Fe,arraySetter:Te,bindPoint:On},G[mv]={Type:null,size:0,setter:Fe,arraySetter:Te,bindPoint:li},G[hv]={Type:null,size:0,setter:Fe,arraySetter:Te,bindPoint:Tn},G[Cv]={Type:null,size:0,setter:Fe,arraySetter:Te,bindPoint:Rn},G[xv]={Type:null,size:0,setter:Fe,arraySetter:Te,bindPoint:Rn},G[Ev]={Type:null,size:0,setter:Fe,arraySetter:Te,bindPoint:On},G[_v]={Type:null,size:0,setter:Fe,arraySetter:Te,bindPoint:Tn},G[wv]={Type:null,size:0,setter:Fe,arraySetter:Te,bindPoint:li},G[Mv]={Type:null,size:0,setter:Fe,arraySetter:Te,bindPoint:On},G[Nv]={Type:null,size:0,setter:Fe,arraySetter:Te,bindPoint:Rn},G[Bv]={Type:null,size:0,setter:Fe,arraySetter:Te,bindPoint:Tn},G[kv]={Type:null,size:0,setter:Fe,arraySetter:Te,bindPoint:li},G[Fv]={Type:null,size:0,setter:Fe,arraySetter:Te,bindPoint:On},G[Tv]={Type:null,size:0,setter:Fe,arraySetter:Te,bindPoint:Rn};function In(e,t){return function(r){if(r.value)switch(e.disableVertexAttribArray(t),r.value.length){case 4:e.vertexAttrib4fv(t,r.value);break;case 3:e.vertexAttrib3fv(t,r.value);break;case 2:e.vertexAttrib2fv(t,r.value);break;case 1:e.vertexAttrib1fv(t,r.value);break;default:throw new Error("the length of a float constant value must be between 1 and 4!")}else e.bindBuffer(kn,r.buffer),e.enableVertexAttribArray(t),e.vertexAttribPointer(t,r.numComponents||r.size,r.type||Fn,r.normalize||!1,r.stride||0,r.offset||0),e.vertexAttribDivisor&&e.vertexAttribDivisor(t,r.divisor||0)}}function Mt(e,t){return function(r){if(r.value)if(e.disableVertexAttribArray(t),r.value.length===4)e.vertexAttrib4iv(t,r.value);else throw new Error("The length of an integer constant value must be 4!");else e.bindBuffer(kn,r.buffer),e.enableVertexAttribArray(t),e.vertexAttribIPointer(t,r.numComponents||r.size,r.type||si,r.stride||0,r.offset||0),e.vertexAttribDivisor&&e.vertexAttribDivisor(t,r.divisor||0)}}function Dn(e,t){return function(r){if(r.value)if(e.disableVertexAttribArray(t),r.value.length===4)e.vertexAttrib4uiv(t,r.value);else throw new Error("The length of an unsigned integer constant value must be 4!");else e.bindBuffer(kn,r.buffer),e.enableVertexAttribArray(t),e.vertexAttribIPointer(t,r.numComponents||r.size,r.type||ui,r.stride||0,r.offset||0),e.vertexAttribDivisor&&e.vertexAttribDivisor(t,r.divisor||0)}}function ci(e,t,r){const n=r.size,o=r.count;return function(a){e.bindBuffer(kn,a.buffer);const i=a.size||a.numComponents||n,s=i/o,u=a.type||Fn,c=G[u].size*i,d=a.normalize||!1,f=a.offset||0,g=c/o;for(let h=0;h<o;++h)e.enableVertexAttribArray(t+h),e.vertexAttribPointer(t+h,s,u,d,c,f+g*h),e.vertexAttribDivisor&&e.vertexAttribDivisor(t+h,a.divisor||0)}}var Ce={};Ce[Fn]={size:4,setter:In},Ce[Xc]={size:8,setter:In},Ce[Jc]={size:12,setter:In},Ce[qc]={size:16,setter:In},Ce[si]={size:4,setter:Mt},Ce[Zc]={size:8,setter:Mt},Ce[$c]={size:12,setter:Mt},Ce[e0]={size:16,setter:Mt},Ce[ui]={size:4,setter:Dn},Ce[u0]={size:8,setter:Dn},Ce[l0]={size:12,setter:Dn},Ce[c0]={size:16,setter:Dn},Ce[t0]={size:4,setter:Mt},Ce[r0]={size:8,setter:Mt},Ce[n0]={size:12,setter:Mt},Ce[o0]={size:16,setter:Mt},Ce[a0]={size:4,setter:ci,count:2},Ce[i0]={size:9,setter:ci,count:3},Ce[s0]={size:16,setter:ci,count:4};var Zv=/ERROR:\s*\d+:(\d+)/gi;function $v(e,t="",r=0){const n=[...t.matchAll(Zv)],o=new Map(n.map((a,i)=>{const s=parseInt(a[1]),u=n[i+1],l=u?u.index:t.length,c=t.substring(a.index,l);return[s-1,c]}));return e.split(`
`).map((a,i)=>{const s=o.get(i);return`${i+1+r}: ${a}${s?`
      
      ^^^ ${s}`:""}`}).join(`
`)}var v0=/^[ \t]*\n/;function S0(e){let t=0;return v0.test(e)&&(t=1,e=e.replace(v0,"")),{lineOffset:t,shaderSource:e}}function eS(e,t){return e.errorCallback(t),e.callback&&setTimeout(()=>{e.callback(`${t}
      ${e.errors.join(`
`)}`)}),null}function tS(e,t,r,n){if(n=n||ii,!e.getShaderParameter(r,ev)){const a=e.getShaderInfoLog(r),{lineOffset:i,shaderSource:s}=S0(e.getShaderSource(r)),u=`${$v(s,a,i)}
      Error compiling ${ai(e,t)}: ${a}`;return n(u),u}return""}function Nr(e,t,r){let n,o,a;if(typeof t=="function"&&(r=t,t=void 0),typeof e=="function")r=e,e=void 0;else if(e&&!Array.isArray(e)){const l=e;r=l.errorCallback,e=l.attribLocations,n=l.transformFeedbackVaryings,o=l.transformFeedbackMode,a=l.callback}const i=r||ii,s=[],u={errorCallback(l,...c){s.push(l),i(l,...c)},transformFeedbackVaryings:n,transformFeedbackMode:o,callback:a,errors:s};{let l={};Array.isArray(e)?e.forEach(function(c,d){l[c]=t?t[d]:d}):l=e||{},u.attribLocations=l}return u}var rS=["VERTEX_SHADER","FRAGMENT_SHADER"];function nS(e,t){if(t.indexOf("frag")>=0)return rv;if(t.indexOf("vert")>=0)return nv}function oS(e,t,r){const n=e.getAttachedShaders(t);for(const o of n)r.has(o)||e.deleteShader(o);e.deleteProgram(t)}var aS=(e=0)=>new Promise(t=>setTimeout(t,e));function y0(e,t,r){const n=e.createProgram(),{attribLocations:o,transformFeedbackVaryings:a,transformFeedbackMode:i}=Nr(r);for(let s=0;s<t.length;++s){let u=t[s];if(typeof u=="string"){const l=Yc(u),c=l?l.text:u;let d=e[rS[s]];l&&l.type&&(d=nS(e,l.type)||d),u=e.createShader(d),e.shaderSource(u,S0(c).shaderSource),e.compileShader(u)}e.attachShader(n,u)}Object.entries(o).forEach(([s,u])=>e.bindAttribLocation(n,u,s));{let s=a;s&&(s.attribs&&(s=s.attribs),Array.isArray(s)||(s=Object.keys(s)),e.transformFeedbackVaryings(n,s,i||ov))}return e.linkProgram(n),n}function A0(e,t,r,n,o){const a=Nr(r,n,o),i=new Set(t),s=y0(e,t,a);function u(l,c){const d=C0(l,c,a.errorCallback);return d&&oS(l,c,i),d}if(a.callback){b0(e,s).then(()=>{const l=u(e,s);a.callback(l,l?void 0:s)});return}return u(e,s)?void 0:s}function Ln(e){return function(t,r,...n){return new Promise((o,a)=>{const i=Nr(...n);i.callback=(s,u)=>{s?a(s):o(u)},e(t,r,i)})}}var l6=Ln(A0),c6=Ln(w0);async function b0(e,t){const r=e.getExtension("KHR_parallel_shader_compile"),n=r?(a,i)=>a.getProgramParameter(i,r.COMPLETION_STATUS_KHR):()=>!0;let o=0;do await aS(o),o=16.666666666666668;while(!n(e,t))}async function iS(e,t){for(const r of Object.values(t))await b0(e,r)}function C0(e,t,r){if(r=r||ii,!e.getProgramParameter(t,tv)){const o=e.getProgramInfoLog(t);r(`Error in program linking: ${o}`);const i=e.getAttachedShaders(t).map(s=>tS(e,e.getShaderParameter(s,e.SHADER_TYPE),s,r));return`${o}
      ${i.filter(s=>s).join(`
`)}`}}function sS(e,t,r,n,o){return A0(e,t,r,n,o)}function x0(e){const t=e.name;return t.startsWith("gl_")||t.startsWith("webgl_")}var uS=/(\.|\[|]|\w+)/g,lS=e=>e>="0"&&e<="9";function cS(e,t,r,n){const o=e.split(uS).filter(s=>s!=="");let a=0,i="";for(;;){const s=o[a++];i+=s;const u=lS(s[0]),l=u?parseInt(s):s;if(u&&(i+=o[a++]),a===o.length){r[l]=t;break}else{const d=o[a++],f=d==="[",g=r[l]||(f?[]:{});r[l]=g,r=g,n[i]=n[i]||(function(h){return function(m){E0(h,m)}})(g),i+=d}}}function fS(e,t){let r=0;function n(s,u,l){const c=u.name.endsWith("[0]"),d=u.type,f=G[d];if(!f)throw new Error(`unknown type: 0x${d.toString(16)}`);let g;if(f.bindPoint){const h=r;r+=u.size,c?g=f.arraySetter(e,d,h,l,u.size):g=f.setter(e,d,h,l,u.size)}else f.arraySetter&&c?g=f.arraySetter(e,l):g=f.setter(e,l);return g.location=l,g}const o={},a={},i=e.getProgramParameter(t,jc);for(let s=0;s<i;++s){const u=e.getActiveUniform(t,s);if(x0(u))continue;let l=u.name;l.endsWith("[0]")&&(l=l.substr(0,l.length-3));const c=e.getUniformLocation(t,u.name);if(c){const d=n(t,u,c);o[l]=d,cS(l,d,a,o)}}return o}function dS(e,t){const r={},n=e.getProgramParameter(t,iv);for(let o=0;o<n;++o){const a=e.getTransformFeedbackVarying(t,o);r[a.name]={index:o,type:a.type,size:a.size}}return r}function gS(e,t){const r=e.getProgramParameter(t,jc),n=[],o=[];for(let s=0;s<r;++s){o.push(s),n.push({});const u=e.getActiveUniform(t,s);n[s].name=u.name}[["UNIFORM_TYPE","type"],["UNIFORM_SIZE","size"],["UNIFORM_BLOCK_INDEX","blockNdx"],["UNIFORM_OFFSET","offset"]].forEach(function(s){const u=s[0],l=s[1];e.getActiveUniforms(t,o,e[u]).forEach(function(c,d){n[d][l]=c})});const a={},i=e.getProgramParameter(t,sv);for(let s=0;s<i;++s){const u=e.getActiveUniformBlockName(t,s),l={index:e.getUniformBlockIndex(t,u),usedByVertexShader:e.getActiveUniformBlockParameter(t,s,uv),usedByFragmentShader:e.getActiveUniformBlockParameter(t,s,lv),size:e.getActiveUniformBlockParameter(t,s,cv),uniformIndices:e.getActiveUniformBlockParameter(t,s,fv)};l.used=l.usedByVertexShader||l.usedByFragmentShader,a[u]=l}return{blockSpecs:a,uniformData:n}}function E0(e,t){for(const r in t){const n=e[r];typeof n=="function"?n(t[r]):E0(e[r],t[r])}}function _0(e,...t){const r=e.uniformSetters||e,n=t.length;for(let o=0;o<n;++o){const a=t[o];if(Array.isArray(a)){const i=a.length;for(let s=0;s<i;++s)_0(r,a[s])}else for(const i in a){const s=r[i];s&&s(a[i])}}}function mS(e,t){const r={},n=e.getProgramParameter(t,av);for(let o=0;o<n;++o){const a=e.getActiveAttrib(t,o);if(x0(a))continue;const i=e.getAttribLocation(t,a.name),s=Ce[a.type],u=s.setter(e,i,s);u.location=i,r[a.name]=u}return r}function hS(e,t){for(const r in t){const n=e[r];n&&n(t[r])}}function pS(e,t,r){r.vertexArrayObject?e.bindVertexArray(r.vertexArrayObject):(hS(t.attribSetters||t,r.attribs),r.indices&&e.bindBuffer($2,r.indices))}function fi(e,t){const r=fS(e,t),n=mS(e,t),o={program:t,uniformSetters:r,attribSetters:n,uniformLocations:Object.fromEntries(Object.entries(r).map(([a,i])=>[a,i.location])),attribLocations:Object.fromEntries(Object.entries(n).map(([a,i])=>[a,i.location]))};return oi(e)&&(o.uniformBlockSpec=gS(e,t),o.transformFeedbackInfo=dS(e,t)),o}var vS=/\s|{|}|;/;function w0(e,t,r,n,o){const a=Nr(r,n,o),i=[];if(t=t.map(function(l){if(!vS.test(l)){const c=Yc(l);if(c)l=c.text;else{const d=`no element with id: ${l}`;a.errorCallback(d),i.push(d)}}return l}),i.length)return eS(a,"");const s=a.callback;s&&(a.callback=(l,c)=>{s(l,l?void 0:fi(e,c))});const u=sS(e,t,a);return u?fi(e,u):null}function M0(e,t,r,n,o){for(const[a,i]of Object.entries(t)){const s={...o},u=r[a];Array.isArray(u)||Object.assign(s,u);const l=C0(e,i,s.errorCallback);if(l){for(const c of Object.values(t)){const d=e.getAttachedShaders(c);e.deleteProgram(c);for(const f of d)n.has(f)||e.deleteShader(f)}return l}}}function N0(e,t,r={}){const n=new Set,o=Object.fromEntries(Object.entries(t).map(([i,s])=>{const u={...r},l=Array.isArray(s)?s:s.shaders;return Array.isArray(s)||Object.assign(u,s),l.forEach(n.add,n),[i,y0(e,l,u)]}));if(r.callback){iS(e,o).then(()=>{const i=M0(e,o,t,n,r);r.callback(i,i?void 0:o)});return}return M0(e,o,t,n,r)?void 0:o}function SS(e,t,r){r=Nr(r);function n(i,s){return Object.fromEntries(Object.entries(s).map(([u,l])=>[u,fi(i,l)]))}const o=r.callback;o&&(r.callback=(i,s)=>{o(i,i?void 0:n(e,s))});const a=N0(e,t,r);if(!(o||!a))return n(e,a)}var f6=Ln(N0),d6=Ln(SS),yS=4,B0=5123;function AS(e,t,r,n,o,a){r=r===void 0?yS:r;const i=t.indices,s=t.elementType,u=n===void 0?t.numElements:n;o=o===void 0?0:o,s||i?a!==void 0?e.drawElementsInstanced(r,u,s===void 0?B0:t.elementType,o,a):e.drawElements(r,u,s===void 0?B0:t.elementType,o):a!==void 0?e.drawArraysInstanced(r,o,u,a):e.drawArrays(r,o,u)}var bS=6402,CS=33190,xS=36012,ES=35056,_S=36013,wS=32854,MS=32855,NS=36194,k0=33189,F0=6401,T0=36168,O0=34041,Pn=36096,R0=36128,di=33306,ft={};ft[O0]=di,ft[F0]=R0,ft[T0]=R0,ft[bS]=Pn,ft[k0]=Pn,ft[CS]=Pn,ft[xS]=Pn,ft[ES]=di,ft[_S]=di;var Ut={};Ut[wS]=!0,Ut[MS]=!0,Ut[NS]=!0,Ut[O0]=!0,Ut[k0]=!0,Ut[F0]=!0,Ut[T0]=!0;var BS={addExtensionsToContext:!0},kS=/^(.*?)_/;function FS(e,t){ai(e,0);const r=e.getExtension(t);if(r){const n={},o=kS.exec(t)[1],a="_"+o;for(const i in r){const s=r[i],u=typeof s=="function",l=u?o:a;let c=i;i.endsWith(l)&&(c=i.substring(0,i.length-l.length)),e[c]!==void 0?!u&&e[c]!==s&&c2(c,e[c],s,i):u?e[c]=(function(d){return function(){return d.apply(r,arguments)}})(s):(e[c]=s,n[c]=s)}n.constructor={name:r.constructor.name},ai(n,0)}return r}var I0=["ANGLE_instanced_arrays","EXT_blend_minmax","EXT_color_buffer_float","EXT_color_buffer_half_float","EXT_disjoint_timer_query","EXT_disjoint_timer_query_webgl2","EXT_frag_depth","EXT_sRGB","EXT_shader_texture_lod","EXT_texture_compression_bptc","EXT_texture_compression_rgtc","EXT_texture_filter_anisotropic","OES_element_index_uint","OES_standard_derivatives","OES_texture_float","OES_texture_float_linear","OES_texture_half_float","OES_texture_half_float_linear","OES_vertex_array_object","WEBGL_color_buffer_float","WEBGL_compressed_texture_atc","WEBGL_compressed_texture_etc1","WEBGL_compressed_texture_etc","WEBGL_compressed_texture_pvrtc","WEBGL_compressed_texture_s3tc","WEBGL_compressed_texture_s3tc_srgb","WEBGL_depth_texture","WEBGL_draw_buffers"];function TS(e){for(let t=0;t<I0.length;++t)FS(e,I0[t])}function OS(e,t){const r=["webgl2","webgl","experimental-webgl"];let n=null;for(let o=0;o<r.length;++o)if(n=e.getContext(r[o],t),n){BS.addExtensionsToContext&&TS(n);break}return n}function RS(e,t){return OS(e,t)}function IS(e,t){t=t||1,t=Math.max(0,t);const r=e.clientWidth*t|0,n=e.clientHeight*t|0;return e.width!==r||e.height!==n?(e.width=r,e.height=n,!0):!1}var D0=150,DS=`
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
      `,LS=`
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
      `,PS=({theme:e,isDaylight:t,paused:r=!1,blendMs:n=0,blendProgress:o})=>{const a=z(null),i=z(null),s=z(0),u=z(null),[l,c]=Ca([e.primaryColor,e.accentColor],n,o),d=mn(l)||(t?{r:0,g:0,b:0}:{r:255,g:255,b:255}),f=[d.r/255,d.g/255,d.b/255],g=mn(c)||d,h=[g.r/255,g.g/255,g.b/255],m=t?[1,1,1]:[0,0,0],p=z(r),v=z(f),C=z(h),x=z(m);return p.current=r,v.current=f,C.current=h,x.current=m,ce(()=>{const E=a.current;if(!E)return;const y=RS(E,{alpha:!1,depth:!1,antialias:!1});if(!y)return;const M=w0(y,[DS,LS],D=>{console.error("SoraBackground twgl program error:",D)});if(!M)return;const L=new Float32Array(D0);for(let D=0;D<D0;D++)L[D]=D;const b=Rc(y,{a_index:{numComponents:1,data:L}});let A=null;const _=()=>{i.current===null&&(i.current=at(F))},F=D=>{if(i.current=null,!p.current&&A!==null){const N=(D-A)/1e3;s.current+=N}A=p.current?null:D,IS(E),y.viewport(0,0,y.canvas.width,y.canvas.height);const U=x.current;y.clearColor(U[0],U[1],U[2],1),y.clear(y.COLOR_BUFFER_BIT),y.enable(y.BLEND),y.blendFunc(y.ONE,y.ONE_MINUS_SRC_ALPHA);const H={u_resolution:[y.canvas.width,y.canvas.height],u_time:s.current,u_particle_color:v.current,u_particle_accent_color:C.current};y.useProgram(M.program),pS(y,M,b),_0(M,H),AS(y,b,y.POINTS),p.current||_()},k=new ResizeObserver(_);return k.observe(E),u.current=_,_(),()=>{u.current=null,k.disconnect(),i.current!==null&&(mt(i.current),i.current=null),y.deleteProgram(M.program),b.attribs&&b.attribs.a_index&&b.attribs.a_index.buffer&&y.deleteBuffer(b.attribs.a_index.buffer)}},[]),ce(()=>{u.current?.()},[r,t,l,c]),S("canvas",{ref:a,className:"absolute inset-0 w-full h-full block pointer-events-none",style:{width:"100%",height:"100%",willChange:"transform",transform:"translateZ(0)"}})},US=PS,zS=rr({mode:"sora",order:50,labelKey:"options.visualizerBackgroundModeSora",labelFallback:"Sora",glyph:ee(be,{children:[S("path",{d:"M12 5.5l1.2 2.9 2.9 1.2-2.9 1.2L12 13.7l-1.2-2.9-2.9-1.2 2.9-1.2z"}),S("path",{d:"M5.5 16.5h.01M18 15.5h.01M7 7h.01",strokeWidth:"2.2",opacity:"0.5"})]}),command:{title:"Background: Sora",description:"Switch background to Sora (starry sky) layout",keywords:["sora","starry sky","star","\u661F\u7A7A","\u7A7A","\u80CC\u666F\u5207\u6362\u5230 \u7A7A","\u80CC\u666F\u5207\u6362\u5230\u7A7A","\u80CC\u666F\u5207\u6362\u5230Sora","\u80CC\u666F\u5207\u6362\u5230\u661F\u7A7A"]},render:({config:e,theme:t,isDaylight:r,paused:n,staticMode:o,blendMs:a,blendProgress:i})=>S("div",{className:"absolute inset-0 z-0",style:{backgroundColor:r?"#ffffff":"#000000"},children:!e?.sora?.tuning?.blank&&S(US,{theme:t,isDaylight:r,paused:n||o,blendMs:a,blendProgress:i})}),renderSettingsPanel:({config:e,actions:t,t:r})=>S(Sn,{t:r,tuning:e?.sora?.tuning??Lr,onTuningChange:t?.sora?.onTuningChange}),renderQuickControls:({config:e,actions:t,t:r})=>{const n=e?.sora?.tuning??Lr;return S(Rt,{active:n.blank,label:r("options.soraBlank"),onToggle:()=>t?.sora?.onTuningChange?.({blank:!n.blank}),children:S(Vm,{size:14})})},resetSettings:e=>e?.sora?.onResetTuning?.()});K();var VS=({urlBackgroundList:e=[],urlBackgroundSelectedId:t=null})=>{const r=$(()=>ju(e.find(i=>i.id===t)),[e,t]),n=z(null),[o,a]=Ae(!1);return ce(()=>{a(!1);const i=n.current;if(!i)return;const s=i.getBoundingClientRect();if(s.width>0&&s.height>0){a(!0);return}const u=new ResizeObserver(l=>{for(const c of l){const{width:d,height:f}=c.contentRect;d>0&&f>0&&(a(!0),u.disconnect())}});return u.observe(i),()=>{u.disconnect()}},[r]),r?.url?ee("div",{ref:n,className:"absolute inset-0 z-0 overflow-hidden",children:[o&&S("iframe",{src:r.url,title:r.note||r.url,className:"w-full h-full border-0",style:{pointerEvents:"none"},sandbox:"allow-scripts",allowFullScreen:!0},r.url),S("div",{className:"absolute inset-0",style:{background:"linear-gradient(to bottom, rgba(0,0,0,0.15), rgba(0,0,0,0.35))",pointerEvents:"none"}})]}):null},GS=VS,WS=rr({mode:"url",order:40,labelKey:"options.visualizerBackgroundModeUrl",labelFallback:"Embed",glyph:ee(be,{children:[S("rect",{x:"3.5",y:"5",width:"17",height:"14",rx:"2"}),S("path",{d:"M3.5 9.5h17",opacity:"0.55"})]}),command:{title:"Background: Embedded Background",description:"Switch background to embedded webpage mode",keywords:["embedded background","embed background","background embed","background url","url background","url","webpage","\u5D4C\u5165\u80CC\u666F","\u7F51\u9875\u80CC\u666F","\u80CC\u666F\u5207\u6362\u5230 \u5D4C\u5165\u80CC\u666F","\u80CC\u666F\u5207\u6362\u5230\u5D4C\u5165\u80CC\u666F"]},render:({config:e})=>S(GS,{urlBackgroundList:e?.url?.items,urlBackgroundSelectedId:e?.url?.selectedId}),renderSettingsPanel:({config:e,actions:t,...r})=>S(Wm,{...r,urlBackgroundList:e?.url?.items,urlBackgroundSelectedId:e?.url?.selectedId,onAddUrlBackgroundItem:t?.url?.onAdd,onUpdateUrlBackgroundItem:t?.url?.onUpdate,onDeleteUrlBackgroundItem:t?.url?.onDelete,onSetUrlBackgroundSelectedId:t?.url?.onSelect})}),Un=[Mh,Tp,Kp,V1,zS,WS].sort((e,t)=>e.order-t.order),zn={};for(const e of Un)zn[e.mode]=e;var HS=Un,QS=e=>typeof e=="string"&&!!zn[e],Vn=e=>zn[e]??zn[tr]??Un[0],KS=Un.map(e=>e.mode);K();var YS=100,jS=900,L0=10,XS=e=>{if(typeof e!="number"||!Number.isFinite(e))return null;const t=Math.min(jS,Math.max(YS,e));return Math.round(t/L0)*L0},P0=(e,t)=>XS(e?.fontWeight)??t,U0='"\u7345\u5C3E\u56DB\u5B63\u6625\u52A0\u7CD6SC"',z0={sans:'"Inter", "Noto Sans CJK SC", "Noto Sans JP", "Source Han Sans SC", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Helvetica Neue", Arial, sans-serif',serif:`${U0}, "Iowan Old Style", "Noto Serif CJK SC", "Noto Serif JP", "Source Han Serif SC", "Songti SC", "STSong", "Georgia", serif`,mono:'"IBM Plex Mono", "Sarasa Mono SC", "Noto Sans Mono CJK SC", "Noto Sans Mono", "SFMono-Regular", Consolas, monospace'},V0={sans:'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", "Inter", "Helvetica Neue", Arial, "Noto Sans CJK SC", "Source Han Sans SC", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans JP", "Source Han Sans JP", "Hiragino Sans", "Yu Gothic", Meiryo, sans-serif',serif:`${U0}, "Folia Noto Serif SC", "Iowan Old Style", Georgia, "Times New Roman", "Noto Serif CJK SC", "Source Han Serif SC", "Songti SC", "STSong", "SimSun", "Noto Serif JP", "Source Han Serif JP", "Yu Mincho", "MS PMincho", serif`,mono:'Consolas, "IBM Plex Mono", "SFMono-Regular", Menlo, Monaco, "Sarasa Mono SC", "Noto Sans Mono CJK SC", "SimHei", "DengXian", "Microsoft YaHei UI", "Microsoft YaHei", "Noto Sans Mono CJK JP", "MS Gothic", monospace'},JS=new Set(["serif","sans-serif","monospace","cursive","fantasy","system-ui","ui-serif","ui-sans-serif","ui-monospace","ui-rounded","emoji","math","fangsong"]),qS=e=>`"${e.replace(/["\\]/g,"\\$&")}"`,G0=e=>e.trim().replace(/^['"]|['"]$/g,"").trim(),ZS=e=>{const t=G0(e);return t?JS.has(t.toLowerCase())?t:qS(t):null},$S=e=>{const t=new Set,r=[];return e?.forEach(n=>{const o=G0(n??"");if(!o)return;const a=o.toLocaleLowerCase();t.has(a)||(t.add(a),r.push(o))}),r},W0=e=>{const t=[...e.fontFamily?[e.fontFamily]:[],...e.fontFamilyStack??[]];return t.length===0?[]:$S(t).map(ZS).filter(r=>!!r)},ey=e=>z0[e]??z0.sans,ty=e=>{const t=ey(e.fontStyle),r=W0(e);return r.length===0?t:`${r.join(", ")}, ${t}`},ry=e=>{const t=V0[e.fontStyle]??V0.sans,r=W0(e);return r.length===0?t:`${r.join(", ")}, ${t}`},H0=typeof Intl<"u"&&Intl.Segmenter?new Intl.Segmenter(void 0,{granularity:"grapheme"}):null,gi=e=>e?H0?Array.from(H0.segment(e),({segment:t})=>t):Array.from(e):[],Gn=(e,t,r,n)=>{const o=gi(e);if(o.length===0)return[];const i=Math.max(r-t,0)/o.length;return o.map((s,u)=>({char:s,startTime:t+i*u,endTime:u===o.length-1?r:t+i*(u+1),...typeof n=="number"?{wordIndex:n}:{}}))},ny=(e,t)=>e.syllables?.length?e.syllables.flatMap(r=>Gn(r.text,r.startTime,r.endTime,t)):Gn(e.text,e.startTime,e.endTime,t),oy=(e,t,r)=>{if(t.length===0)return r;for(let n=r;n<=e.length-t.length;n+=1){let o=!0;for(let a=0;a<t.length;a+=1)if(e[n+a]!==t[a]){o=!1;break}if(o)return n}return-1},ay=e=>{const t=gi(e.fullText);if(t.length===0)return[];if(e.words.length===0)return Gn(e.fullText,e.startTime,e.endTime);const r=[];let n=0,o=e.startTime;e.words.forEach((a,i)=>{const s=gi(a.text);if(s.length===0)return;const u=oy(t,s,n),l=u>=0?u:n,c=Math.min(l+s.length,t.length);for(let f=n;f<l;f+=1)r[f]={char:t[f],startTime:a.startTime,endTime:a.startTime};const d=ny(a,i);for(let f=0;f<c-l;f+=1){const g=d[f]??Gn(s[f]??"",a.startTime,a.endTime,i)[0];g&&(r[l+f]={...g,char:t[l+f]},o=Math.max(o,g.endTime))}n=Math.max(n,c)});for(let a=0;a<t.length;a+=1)r[a]||(r[a]={char:t[a],startTime:o,endTime:o});return r},iy=["BN","BN","BN","BN","BN","BN","BN","BN","BN","S","B","S","WS","B","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","B","B","B","S","WS","ON","ON","ET","ET","ET","ON","ON","ON","ON","ON","ES","CS","ES","CS","CS","EN","EN","EN","EN","EN","EN","EN","EN","EN","EN","CS","ON","ON","ON","ON","ON","ON","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","ON","ON","ON","ON","ON","ON","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","ON","ON","ON","ON","BN","BN","BN","BN","BN","BN","B","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","CS","ON","ET","ET","ET","ET","ON","ON","ON","ON","L","ON","ON","BN","ON","ON","ET","ET","EN","EN","ON","L","ON","ON","ON","EN","L","ON","ON","ON","ON","ON","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","ON","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","ON","L","L","L","L","L","L","L","L"],Q0=[[697,698,"ON"],[706,719,"ON"],[722,735,"ON"],[741,749,"ON"],[751,767,"ON"],[768,879,"NSM"],[884,885,"ON"],[894,894,"ON"],[900,901,"ON"],[903,903,"ON"],[1014,1014,"ON"],[1155,1161,"NSM"],[1418,1418,"ON"],[1421,1422,"ON"],[1423,1423,"ET"],[1424,1424,"R"],[1425,1469,"NSM"],[1470,1470,"R"],[1471,1471,"NSM"],[1472,1472,"R"],[1473,1474,"NSM"],[1475,1475,"R"],[1476,1477,"NSM"],[1478,1478,"R"],[1479,1479,"NSM"],[1480,1535,"R"],[1536,1541,"AN"],[1542,1543,"ON"],[1544,1544,"AL"],[1545,1546,"ET"],[1547,1547,"AL"],[1548,1548,"CS"],[1549,1549,"AL"],[1550,1551,"ON"],[1552,1562,"NSM"],[1563,1610,"AL"],[1611,1631,"NSM"],[1632,1641,"AN"],[1642,1642,"ET"],[1643,1644,"AN"],[1645,1647,"AL"],[1648,1648,"NSM"],[1649,1749,"AL"],[1750,1756,"NSM"],[1757,1757,"AN"],[1758,1758,"ON"],[1759,1764,"NSM"],[1765,1766,"AL"],[1767,1768,"NSM"],[1769,1769,"ON"],[1770,1773,"NSM"],[1774,1775,"AL"],[1776,1785,"EN"],[1786,1808,"AL"],[1809,1809,"NSM"],[1810,1839,"AL"],[1840,1866,"NSM"],[1867,1957,"AL"],[1958,1968,"NSM"],[1969,1983,"AL"],[1984,2026,"R"],[2027,2035,"NSM"],[2036,2037,"R"],[2038,2041,"ON"],[2042,2044,"R"],[2045,2045,"NSM"],[2046,2069,"R"],[2070,2073,"NSM"],[2074,2074,"R"],[2075,2083,"NSM"],[2084,2084,"R"],[2085,2087,"NSM"],[2088,2088,"R"],[2089,2093,"NSM"],[2094,2136,"R"],[2137,2139,"NSM"],[2140,2143,"R"],[2144,2191,"AL"],[2192,2193,"AN"],[2194,2198,"AL"],[2199,2207,"NSM"],[2208,2249,"AL"],[2250,2273,"NSM"],[2274,2274,"AN"],[2275,2306,"NSM"],[2362,2362,"NSM"],[2364,2364,"NSM"],[2369,2376,"NSM"],[2381,2381,"NSM"],[2385,2391,"NSM"],[2402,2403,"NSM"],[2433,2433,"NSM"],[2492,2492,"NSM"],[2497,2500,"NSM"],[2509,2509,"NSM"],[2530,2531,"NSM"],[2546,2547,"ET"],[2555,2555,"ET"],[2558,2558,"NSM"],[2561,2562,"NSM"],[2620,2620,"NSM"],[2625,2626,"NSM"],[2631,2632,"NSM"],[2635,2637,"NSM"],[2641,2641,"NSM"],[2672,2673,"NSM"],[2677,2677,"NSM"],[2689,2690,"NSM"],[2748,2748,"NSM"],[2753,2757,"NSM"],[2759,2760,"NSM"],[2765,2765,"NSM"],[2786,2787,"NSM"],[2801,2801,"ET"],[2810,2815,"NSM"],[2817,2817,"NSM"],[2876,2876,"NSM"],[2879,2879,"NSM"],[2881,2884,"NSM"],[2893,2893,"NSM"],[2901,2902,"NSM"],[2914,2915,"NSM"],[2946,2946,"NSM"],[3008,3008,"NSM"],[3021,3021,"NSM"],[3059,3064,"ON"],[3065,3065,"ET"],[3066,3066,"ON"],[3072,3072,"NSM"],[3076,3076,"NSM"],[3132,3132,"NSM"],[3134,3136,"NSM"],[3142,3144,"NSM"],[3146,3149,"NSM"],[3157,3158,"NSM"],[3170,3171,"NSM"],[3192,3198,"ON"],[3201,3201,"NSM"],[3260,3260,"NSM"],[3276,3277,"NSM"],[3298,3299,"NSM"],[3328,3329,"NSM"],[3387,3388,"NSM"],[3393,3396,"NSM"],[3405,3405,"NSM"],[3426,3427,"NSM"],[3457,3457,"NSM"],[3530,3530,"NSM"],[3538,3540,"NSM"],[3542,3542,"NSM"],[3633,3633,"NSM"],[3636,3642,"NSM"],[3647,3647,"ET"],[3655,3662,"NSM"],[3761,3761,"NSM"],[3764,3772,"NSM"],[3784,3790,"NSM"],[3864,3865,"NSM"],[3893,3893,"NSM"],[3895,3895,"NSM"],[3897,3897,"NSM"],[3898,3901,"ON"],[3953,3966,"NSM"],[3968,3972,"NSM"],[3974,3975,"NSM"],[3981,3991,"NSM"],[3993,4028,"NSM"],[4038,4038,"NSM"],[4141,4144,"NSM"],[4146,4151,"NSM"],[4153,4154,"NSM"],[4157,4158,"NSM"],[4184,4185,"NSM"],[4190,4192,"NSM"],[4209,4212,"NSM"],[4226,4226,"NSM"],[4229,4230,"NSM"],[4237,4237,"NSM"],[4253,4253,"NSM"],[4957,4959,"NSM"],[5008,5017,"ON"],[5120,5120,"ON"],[5760,5760,"WS"],[5787,5788,"ON"],[5906,5908,"NSM"],[5938,5939,"NSM"],[5970,5971,"NSM"],[6002,6003,"NSM"],[6068,6069,"NSM"],[6071,6077,"NSM"],[6086,6086,"NSM"],[6089,6099,"NSM"],[6107,6107,"ET"],[6109,6109,"NSM"],[6128,6137,"ON"],[6144,6154,"ON"],[6155,6157,"NSM"],[6158,6158,"BN"],[6159,6159,"NSM"],[6277,6278,"NSM"],[6313,6313,"NSM"],[6432,6434,"NSM"],[6439,6440,"NSM"],[6450,6450,"NSM"],[6457,6459,"NSM"],[6464,6464,"ON"],[6468,6469,"ON"],[6622,6655,"ON"],[6679,6680,"NSM"],[6683,6683,"NSM"],[6742,6742,"NSM"],[6744,6750,"NSM"],[6752,6752,"NSM"],[6754,6754,"NSM"],[6757,6764,"NSM"],[6771,6780,"NSM"],[6783,6783,"NSM"],[6832,6877,"NSM"],[6880,6891,"NSM"],[6912,6915,"NSM"],[6964,6964,"NSM"],[6966,6970,"NSM"],[6972,6972,"NSM"],[6978,6978,"NSM"],[7019,7027,"NSM"],[7040,7041,"NSM"],[7074,7077,"NSM"],[7080,7081,"NSM"],[7083,7085,"NSM"],[7142,7142,"NSM"],[7144,7145,"NSM"],[7149,7149,"NSM"],[7151,7153,"NSM"],[7212,7219,"NSM"],[7222,7223,"NSM"],[7376,7378,"NSM"],[7380,7392,"NSM"],[7394,7400,"NSM"],[7405,7405,"NSM"],[7412,7412,"NSM"],[7416,7417,"NSM"],[7616,7679,"NSM"],[8125,8125,"ON"],[8127,8129,"ON"],[8141,8143,"ON"],[8157,8159,"ON"],[8173,8175,"ON"],[8189,8190,"ON"],[8192,8202,"WS"],[8203,8205,"BN"],[8207,8207,"R"],[8208,8231,"ON"],[8232,8232,"WS"],[8233,8233,"B"],[8234,8238,"BN"],[8239,8239,"CS"],[8240,8244,"ET"],[8245,8259,"ON"],[8260,8260,"CS"],[8261,8286,"ON"],[8287,8287,"WS"],[8288,8303,"BN"],[8304,8304,"EN"],[8308,8313,"EN"],[8314,8315,"ES"],[8316,8318,"ON"],[8320,8329,"EN"],[8330,8331,"ES"],[8332,8334,"ON"],[8352,8399,"ET"],[8400,8432,"NSM"],[8448,8449,"ON"],[8451,8454,"ON"],[8456,8457,"ON"],[8468,8468,"ON"],[8470,8472,"ON"],[8478,8483,"ON"],[8485,8485,"ON"],[8487,8487,"ON"],[8489,8489,"ON"],[8494,8494,"ET"],[8506,8507,"ON"],[8512,8516,"ON"],[8522,8525,"ON"],[8528,8543,"ON"],[8585,8587,"ON"],[8592,8721,"ON"],[8722,8722,"ES"],[8723,8723,"ET"],[8724,9013,"ON"],[9083,9108,"ON"],[9110,9257,"ON"],[9280,9290,"ON"],[9312,9351,"ON"],[9352,9371,"EN"],[9450,9899,"ON"],[9901,10239,"ON"],[10496,11123,"ON"],[11126,11263,"ON"],[11493,11498,"ON"],[11503,11505,"NSM"],[11513,11519,"ON"],[11647,11647,"NSM"],[11744,11775,"NSM"],[11776,11869,"ON"],[11904,11929,"ON"],[11931,12019,"ON"],[12032,12245,"ON"],[12272,12287,"ON"],[12288,12288,"WS"],[12289,12292,"ON"],[12296,12320,"ON"],[12330,12333,"NSM"],[12336,12336,"ON"],[12342,12343,"ON"],[12349,12351,"ON"],[12441,12442,"NSM"],[12443,12444,"ON"],[12448,12448,"ON"],[12539,12539,"ON"],[12736,12773,"ON"],[12783,12783,"ON"],[12829,12830,"ON"],[12880,12895,"ON"],[12924,12926,"ON"],[12977,12991,"ON"],[13004,13007,"ON"],[13175,13178,"ON"],[13278,13279,"ON"],[13311,13311,"ON"],[19904,19967,"ON"],[42128,42182,"ON"],[42509,42511,"ON"],[42607,42610,"NSM"],[42611,42611,"ON"],[42612,42621,"NSM"],[42622,42623,"ON"],[42654,42655,"NSM"],[42736,42737,"NSM"],[42752,42785,"ON"],[42888,42888,"ON"],[43010,43010,"NSM"],[43014,43014,"NSM"],[43019,43019,"NSM"],[43045,43046,"NSM"],[43048,43051,"ON"],[43052,43052,"NSM"],[43064,43065,"ET"],[43124,43127,"ON"],[43204,43205,"NSM"],[43232,43249,"NSM"],[43263,43263,"NSM"],[43302,43309,"NSM"],[43335,43345,"NSM"],[43392,43394,"NSM"],[43443,43443,"NSM"],[43446,43449,"NSM"],[43452,43453,"NSM"],[43493,43493,"NSM"],[43561,43566,"NSM"],[43569,43570,"NSM"],[43573,43574,"NSM"],[43587,43587,"NSM"],[43596,43596,"NSM"],[43644,43644,"NSM"],[43696,43696,"NSM"],[43698,43700,"NSM"],[43703,43704,"NSM"],[43710,43711,"NSM"],[43713,43713,"NSM"],[43756,43757,"NSM"],[43766,43766,"NSM"],[43882,43883,"ON"],[44005,44005,"NSM"],[44008,44008,"NSM"],[44013,44013,"NSM"],[64285,64285,"R"],[64286,64286,"NSM"],[64287,64296,"R"],[64297,64297,"ES"],[64298,64335,"R"],[64336,64450,"AL"],[64451,64466,"ON"],[64467,64829,"AL"],[64830,64847,"ON"],[64848,64911,"AL"],[64912,64913,"ON"],[64914,64967,"AL"],[64968,64975,"ON"],[64976,65007,"BN"],[65008,65020,"AL"],[65021,65023,"ON"],[65024,65039,"NSM"],[65040,65049,"ON"],[65056,65071,"NSM"],[65072,65103,"ON"],[65104,65104,"CS"],[65105,65105,"ON"],[65106,65106,"CS"],[65108,65108,"ON"],[65109,65109,"CS"],[65110,65118,"ON"],[65119,65119,"ET"],[65120,65121,"ON"],[65122,65123,"ES"],[65124,65126,"ON"],[65128,65128,"ON"],[65129,65130,"ET"],[65131,65131,"ON"],[65136,65278,"AL"],[65279,65279,"BN"],[65281,65282,"ON"],[65283,65285,"ET"],[65286,65290,"ON"],[65291,65291,"ES"],[65292,65292,"CS"],[65293,65293,"ES"],[65294,65295,"CS"],[65296,65305,"EN"],[65306,65306,"CS"],[65307,65312,"ON"],[65339,65344,"ON"],[65371,65381,"ON"],[65504,65505,"ET"],[65506,65508,"ON"],[65509,65510,"ET"],[65512,65518,"ON"],[65520,65528,"BN"],[65529,65533,"ON"],[65534,65535,"BN"],[65793,65793,"ON"],[65856,65932,"ON"],[65936,65948,"ON"],[65952,65952,"ON"],[66045,66045,"NSM"],[66272,66272,"NSM"],[66273,66299,"EN"],[66422,66426,"NSM"],[67584,67870,"R"],[67871,67871,"ON"],[67872,68096,"R"],[68097,68099,"NSM"],[68100,68100,"R"],[68101,68102,"NSM"],[68103,68107,"R"],[68108,68111,"NSM"],[68112,68151,"R"],[68152,68154,"NSM"],[68155,68158,"R"],[68159,68159,"NSM"],[68160,68324,"R"],[68325,68326,"NSM"],[68327,68408,"R"],[68409,68415,"ON"],[68416,68863,"R"],[68864,68899,"AL"],[68900,68903,"NSM"],[68904,68911,"AL"],[68912,68921,"AN"],[68922,68927,"AL"],[68928,68937,"AN"],[68938,68968,"R"],[68969,68973,"NSM"],[68974,68974,"ON"],[68975,69215,"R"],[69216,69246,"AN"],[69247,69290,"R"],[69291,69292,"NSM"],[69293,69311,"R"],[69312,69327,"AL"],[69328,69336,"ON"],[69337,69369,"AL"],[69370,69375,"NSM"],[69376,69423,"R"],[69424,69445,"AL"],[69446,69456,"NSM"],[69457,69487,"AL"],[69488,69505,"R"],[69506,69509,"NSM"],[69510,69631,"R"],[69633,69633,"NSM"],[69688,69702,"NSM"],[69714,69733,"ON"],[69744,69744,"NSM"],[69747,69748,"NSM"],[69759,69761,"NSM"],[69811,69814,"NSM"],[69817,69818,"NSM"],[69826,69826,"NSM"],[69888,69890,"NSM"],[69927,69931,"NSM"],[69933,69940,"NSM"],[70003,70003,"NSM"],[70016,70017,"NSM"],[70070,70078,"NSM"],[70089,70092,"NSM"],[70095,70095,"NSM"],[70191,70193,"NSM"],[70196,70196,"NSM"],[70198,70199,"NSM"],[70206,70206,"NSM"],[70209,70209,"NSM"],[70367,70367,"NSM"],[70371,70378,"NSM"],[70400,70401,"NSM"],[70459,70460,"NSM"],[70464,70464,"NSM"],[70502,70508,"NSM"],[70512,70516,"NSM"],[70587,70592,"NSM"],[70606,70606,"NSM"],[70608,70608,"NSM"],[70610,70610,"NSM"],[70625,70626,"NSM"],[70712,70719,"NSM"],[70722,70724,"NSM"],[70726,70726,"NSM"],[70750,70750,"NSM"],[70835,70840,"NSM"],[70842,70842,"NSM"],[70847,70848,"NSM"],[70850,70851,"NSM"],[71090,71093,"NSM"],[71100,71101,"NSM"],[71103,71104,"NSM"],[71132,71133,"NSM"],[71219,71226,"NSM"],[71229,71229,"NSM"],[71231,71232,"NSM"],[71264,71276,"ON"],[71339,71339,"NSM"],[71341,71341,"NSM"],[71344,71349,"NSM"],[71351,71351,"NSM"],[71453,71453,"NSM"],[71455,71455,"NSM"],[71458,71461,"NSM"],[71463,71467,"NSM"],[71727,71735,"NSM"],[71737,71738,"NSM"],[71995,71996,"NSM"],[71998,71998,"NSM"],[72003,72003,"NSM"],[72148,72151,"NSM"],[72154,72155,"NSM"],[72160,72160,"NSM"],[72193,72198,"NSM"],[72201,72202,"NSM"],[72243,72248,"NSM"],[72251,72254,"NSM"],[72263,72263,"NSM"],[72273,72278,"NSM"],[72281,72283,"NSM"],[72330,72342,"NSM"],[72344,72345,"NSM"],[72544,72544,"NSM"],[72546,72548,"NSM"],[72550,72550,"NSM"],[72752,72758,"NSM"],[72760,72765,"NSM"],[72850,72871,"NSM"],[72874,72880,"NSM"],[72882,72883,"NSM"],[72885,72886,"NSM"],[73009,73014,"NSM"],[73018,73018,"NSM"],[73020,73021,"NSM"],[73023,73029,"NSM"],[73031,73031,"NSM"],[73104,73105,"NSM"],[73109,73109,"NSM"],[73111,73111,"NSM"],[73459,73460,"NSM"],[73472,73473,"NSM"],[73526,73530,"NSM"],[73536,73536,"NSM"],[73538,73538,"NSM"],[73562,73562,"NSM"],[73685,73692,"ON"],[73693,73696,"ET"],[73697,73713,"ON"],[78912,78912,"NSM"],[78919,78933,"NSM"],[90398,90409,"NSM"],[90413,90415,"NSM"],[92912,92916,"NSM"],[92976,92982,"NSM"],[94031,94031,"NSM"],[94095,94098,"NSM"],[94178,94178,"ON"],[94180,94180,"NSM"],[113821,113822,"NSM"],[113824,113827,"BN"],[117760,117973,"ON"],[118e3,118009,"EN"],[118010,118012,"ON"],[118016,118451,"ON"],[118458,118480,"ON"],[118496,118512,"ON"],[118528,118573,"NSM"],[118576,118598,"NSM"],[119143,119145,"NSM"],[119155,119162,"BN"],[119163,119170,"NSM"],[119173,119179,"NSM"],[119210,119213,"NSM"],[119273,119274,"ON"],[119296,119361,"ON"],[119362,119364,"NSM"],[119365,119365,"ON"],[119552,119638,"ON"],[120513,120513,"ON"],[120539,120539,"ON"],[120571,120571,"ON"],[120597,120597,"ON"],[120629,120629,"ON"],[120655,120655,"ON"],[120687,120687,"ON"],[120713,120713,"ON"],[120745,120745,"ON"],[120771,120771,"ON"],[120782,120831,"EN"],[121344,121398,"NSM"],[121403,121452,"NSM"],[121461,121461,"NSM"],[121476,121476,"NSM"],[121499,121503,"NSM"],[121505,121519,"NSM"],[122880,122886,"NSM"],[122888,122904,"NSM"],[122907,122913,"NSM"],[122915,122916,"NSM"],[122918,122922,"NSM"],[123023,123023,"NSM"],[123184,123190,"NSM"],[123566,123566,"NSM"],[123628,123631,"NSM"],[123647,123647,"ET"],[124140,124143,"NSM"],[124398,124399,"NSM"],[124643,124643,"NSM"],[124646,124646,"NSM"],[124654,124655,"NSM"],[124661,124661,"NSM"],[124928,125135,"R"],[125136,125142,"NSM"],[125143,125251,"R"],[125252,125258,"NSM"],[125259,126063,"R"],[126064,126143,"AL"],[126144,126207,"R"],[126208,126287,"AL"],[126288,126463,"R"],[126464,126703,"AL"],[126704,126705,"ON"],[126706,126719,"AL"],[126720,126975,"R"],[126976,127019,"ON"],[127024,127123,"ON"],[127136,127150,"ON"],[127153,127167,"ON"],[127169,127183,"ON"],[127185,127221,"ON"],[127232,127242,"EN"],[127243,127247,"ON"],[127279,127279,"ON"],[127338,127343,"ON"],[127405,127405,"ON"],[127584,127589,"ON"],[127744,128728,"ON"],[128732,128748,"ON"],[128752,128764,"ON"],[128768,128985,"ON"],[128992,129003,"ON"],[129008,129008,"ON"],[129024,129035,"ON"],[129040,129095,"ON"],[129104,129113,"ON"],[129120,129159,"ON"],[129168,129197,"ON"],[129200,129211,"ON"],[129216,129217,"ON"],[129232,129240,"ON"],[129280,129623,"ON"],[129632,129645,"ON"],[129648,129660,"ON"],[129664,129674,"ON"],[129678,129734,"ON"],[129736,129736,"ON"],[129741,129756,"ON"],[129759,129770,"ON"],[129775,129784,"ON"],[129792,129938,"ON"],[129940,130031,"ON"],[130032,130041,"EN"],[130042,130042,"ON"],[131070,131071,"BN"],[196606,196607,"BN"],[262142,262143,"BN"],[327678,327679,"BN"],[393214,393215,"BN"],[458750,458751,"BN"],[524286,524287,"BN"],[589822,589823,"BN"],[655358,655359,"BN"],[720894,720895,"BN"],[786430,786431,"BN"],[851966,851967,"BN"],[917502,917759,"BN"],[917760,917999,"NSM"],[918e3,921599,"BN"],[983038,983039,"BN"],[1048574,1048575,"BN"],[1114110,1114111,"BN"]];function sy(e){if(e<=255)return iy[e];let t=0,r=Q0.length-1;for(;t<=r;){const n=t+r>>1,o=Q0[n];if(e<o[0]){r=n-1;continue}if(e>o[1]){t=n+1;continue}return o[2]}return"L"}function uy(e){const t=e.length;if(t===0)return null;const r=new Array(t);let n=!1,o=0,a=null;for(let i=0;i<t;){const s=e.charCodeAt(i);let u=s,l=1;if(s>=55296&&s<=56319&&i+1<t){const d=e.charCodeAt(i+1);d>=56320&&d<=57343&&(u=(s-55296<<10)+(d-56320)+65536,l=2)}const c=sy(u);(c==="R"||c==="AL"||c==="AN")&&(n=!0);for(let d=0;d<l;d++)r[i+d]=c;c==="B"&&(n&&(a??=new Int8Array(t),a[i]=K0(r,a,o,i)),o=i+l,n=!1),i+=l}return n&&(a??=new Int8Array(t),K0(r,a,o,t)),a}function K0(e,t,r,n){let o=0;for(let u=r;u<n;u++){const l=e[u];if(l==="L"){o=0;break}if(l==="R"||l==="AL"){o=1;break}}const a=o&1?"R":"L",i=a;let s=i;for(let u=r;u<n;u++)e[u]==="NSM"?e[u]=s:s=e[u];s=i;for(let u=r;u<n;u++){const l=e[u];l==="EN"?e[u]=s==="AL"?"AN":"EN":(l==="R"||l==="L"||l==="AL")&&(s=l)}for(let u=r;u<n;u++)e[u]==="AL"&&(e[u]="R");for(let u=r+1;u<n-1;u++)e[u]==="ES"&&e[u-1]==="EN"&&e[u+1]==="EN"&&(e[u]="EN"),e[u]==="CS"&&(e[u-1]==="EN"||e[u-1]==="AN")&&e[u+1]===e[u-1]&&(e[u]=e[u-1]);for(let u=r;u<n;u++){if(e[u]!=="EN")continue;let l;for(l=u-1;l>=r&&e[l]==="ET";l--)e[l]="EN";for(l=u+1;l<n&&e[l]==="ET";l++)e[l]="EN"}for(let u=r;u<n;u++){const l=e[u];(l==="WS"||l==="ES"||l==="ET"||l==="CS")&&(e[u]="ON")}s=i;for(let u=r;u<n;u++){const l=e[u];l==="EN"?e[u]=s==="L"?"L":"EN":(l==="R"||l==="L")&&(s=l)}for(let u=r;u<n;u++){if(e[u]!=="ON")continue;let l=u+1;for(;l<n&&e[l]==="ON";)l++;const c=u>r?e[u-1]:i,d=l<n?e[l]:i,f=c!=="L"?"R":"L";if(f===(d!=="L"?"R":"L"))for(let h=u;h<l;h++)e[h]=f;u=l-1}for(let u=r;u<n;u++)e[u]==="ON"&&(e[u]=a);for(let u=r;u<n;u++){const l=e[u];let c=o;(o&1)===0?l==="R"?c++:(l==="AN"||l==="EN")&&(c+=2):(l==="L"||l==="AN"||l==="EN")&&c++,t[u]=c}return o}function ly(e,t){const r=uy(e);if(r===null)return null;const n=new Int8Array(t.length);for(let o=0;o<t.length;o++)n[o]=r[t[o]];return n}var cy=/[ \t\n\r\f]+/g,fy=/[\t\n\r\f]| {2,}|^ | $/;function dy(e){if(!fy.test(e))return e;let t=e.replace(cy," ");return t.charCodeAt(0)===32&&(t=t.slice(1)),t.length>0&&t.charCodeAt(t.length-1)===32&&(t=t.slice(0,-1)),t}function gy(e){return/[\r\f]/.test(e)?e.replace(/\r\n/g,`
`).replace(/[\r\f]/g,`
`):e}var mi=null;function zt(){return mi===null&&(mi=new Intl.Segmenter(void 0,{granularity:"grapheme"})),mi}var hi=null,my;function hy(){return hi===null&&(hi=new Intl.Segmenter(my,{granularity:"word"})),hi}var py=new RegExp("\\p{Script=Arabic}","u"),dt=new RegExp("\\p{M}","u"),Br=new RegExp("\\p{Nd}","u");function Y0(e){return py.test(e)}var vy=/[\u3000-\u30FF\u3130-\u318F\u3400-\u4DBF\u4E00-\u9FFF\uAC00-\uD7AF\uF900-\uFAFF\uFF00-\uFFEF\u{20000}-\u{2A6DF}\u{2A700}-\u{2EE5D}\u{2F800}-\u{2FA1F}\u{30000}-\u{33479}]/u;function Ue(e){return vy.test(e)}function Sy(e){const t=kr(e);return t!==null&&(pi.has(t)||Vt.has(t))}var yy=new Set(["\xA0","\u202F","\u2060","\uFEFF"]),Ay=new Set(["-","\u2010","\u2013","\u2014"]);function by(e){const t=kr(e);return t!==null&&yy.has(t)}function Cy(e){const t=kr(e);return t!==null&&Ay.has(t)}function j0(e,t){return by(e)?!1:t?!(Sy(e)||Cy(e)):!0}var pi=new Set(["\uFF0C","\uFF0E","\uFF01","\uFF1A","\uFF1B","\uFF1F","\u3001","\u3002","\u30FB","\uFF09","\u3015","\u3009","\u300B","\u300D","\u300F","\u3011","\u3017","\u3019","\u301B","\u30FC","\u3005","\u303B","\u309D","\u309E","\u30FD","\u30FE"]),Wn=new Set(['"',"(","[","{","\xA1","\xBF","\u201C","\u2018","\u201A","\u201E","\xAB","\u2039","\u2E18","\uFF08","\u3014","\u3008","\u300A","\u300C","\u300E","\u3010","\u3016","\u3018","\u301A"]),vi=new Set(["'","\u2019"]),Vt=new Set([".",",","!","?",":",";","\u060C","\u061B","\u061F","\u0964","\u0965","\u104A","\u104B","\u104C","\u104D","\u104F",")","]","}","%",'"',"\u201D","\u2019","\xBB","\u203A","\u2026"]),xy=new Set([":",".","\u060C","\u061B"]),Ey=new Set(["\u104F"]),_y=new Set(["\u201D","\u2019","\xBB","\u203A","\u300D","\u300F","\u3011","\u300B","\u3009","\u3015","\uFF09"]);function wy(e){if(Si(e))return!0;let t=!1;for(const r of e){if(Vt.has(r)||Gt(r)){t=!0;continue}if(!(t&&dt.test(r)))return!1}return t}function My(e){for(const t of e)if(!pi.has(t)&&!Vt.has(t))return!1;return e.length>0}function Ny(e){if(Si(e))return!0;for(const t of e)if(!Wn.has(t)&&!vi.has(t)&&!dt.test(t)&&!Gt(t))return!1;return e.length>0}function Si(e){let t=!1;for(const r of e)if(!(r==="\\"||dt.test(r))){if(Wn.has(r)||Vt.has(r)||vi.has(r)){t=!0;continue}return!1}return t}function fr(e,t){const r=t-1;if(r<=0)return Math.max(r,0);const n=e.charCodeAt(r);if(n<56320||n>57343)return r;const o=r-1;if(o<0)return r;const a=e.charCodeAt(o);return a>=55296&&a<=56319?o:r}function kr(e){if(e.length===0)return null;const t=fr(e,e.length);return e.slice(t)}function By(e){for(const t of e)if(!dt.test(t))return t;return null}function yi(e,t=e.length){for(;t>0;){const r=fr(e,t),n=e.slice(r,t);if(!dt.test(n))return n;t=r}return null}var ky=[36,37,43,43,92,92,162,165,176,177,1423,1423,1545,1547,1642,1642,2046,2047,2546,2547,2553,2555,2801,2801,3065,3065,3449,3449,3647,3647,6107,6107,8240,8247,8279,8279,8352,8399,8451,8451,8457,8457,8470,8470,8722,8723,43064,43064,65020,65020,65129,65130,65284,65285,65504,65505,65509,65510,73693,73696,123647,123647,126124,126124,126128,126128];function Fy(e,t){for(let r=0;r<t.length;r+=2)if(e>=t[r]&&e<=t[r+1])return!0;return!1}function Gt(e){const t=e.codePointAt(0);return t!==void 0&&Fy(t,ky)}function Ty(e){const t=yi(e);return t!==null&&Gt(t)}function Oy(e){const t=By(e);return t!==null&&Br.test(t)}function Ry(e){let t=e.length;for(;t>0;){const r=fr(e,t),n=e.slice(r,t);if(dt.test(n)||Wn.has(n)||vi.has(n)){t=r;continue}break}return t<=0||t===e.length?null:{head:e.slice(0,t),tail:e.slice(t)}}function Iy(e,t,r){return r==="text"&&!t&&e.length===1&&e!=="-"&&e!=="\u2014"?e:null}function X0(e,t){return e&&t!==null&&xy.has(t)}function Dy(e){const t=kr(e);return t!==null&&Ey.has(t)}function Ly(e){if(e.length<2||e[0]!==" ")return null;const t=e.slice(1);return new RegExp("^\\p{M}+$","u").test(t)?{space:" ",marks:t}:null}function Ai(e){let t=e.length;for(;t>0;){const r=fr(e,t),n=e.slice(r,t);if(_y.has(n))return!0;if(!Vt.has(n))return!1;t=r}return!1}function Py(e,t){if(t==="pre-wrap"){if(e===" ")return"preserved-space";if(e==="	")return"tab";if(e===`
`)return"hard-break"}return e===" "?"space":e==="\xA0"||e==="\u202F"||e==="\u2060"||e==="\uFEFF"?"glue":e==="\u200B"?"zero-width-break":e==="\xAD"?"soft-hyphen":"text"}var Uy=/[\x20\t\n\xA0\xAD\u200B\u202F\u2060\uFEFF]/;function Nt(e){return e.length===1?e[0]:e.join("")}function J0(e,t){const r=[];for(let n=e.length-1;n>=0;n--)r.push(e[n]);return r.push(t),Nt(r)}function zy(e,t,r,n){if(!Uy.test(e))return[{text:e,isWordLike:t,kind:"text",start:r}];const o=[];let a=null,i=0,s=!1,u=0;for(const l of e){const c=Py(l,n),d=c==="text"&&t;if(a!==null&&c===a&&d===s){u+=l.length;continue}a!==null&&o.push({text:e.slice(i,u),isWordLike:s,kind:a,start:r+i}),a=c,i=u,s=d,u+=l.length}return a!==null&&o.push({text:e.slice(i),isWordLike:s,kind:a,start:r+i}),o}function bi(e){return e==="space"||e==="preserved-space"||e==="zero-width-break"||e==="hard-break"}var Vy=/^[A-Za-z][A-Za-z0-9+.-]*:$/;function q0(e,t){const r=e.texts[t];return r.startsWith("www.")?!0:Vy.test(r)&&t+1<e.len&&e.kinds[t+1]==="text"&&e.texts[t+1]==="//"}function Gy(e){return e.includes("?")&&(e.includes("://")||e.startsWith("www."))}function Wy(e,t,r){const n=[],o=[],a=[],i=[];for(let s=0;s<e.len;s++){const u=e.starts[s];let l=e.texts[s],c=e.isWordLike[s];const d=e.kinds[s];let f=-1;if(d==="text"&&q0(e,s)){const v=[l];let C=s+1;for(;C<e.len&&!bi(e.kinds[C])&&gt(t,e.starts[C],r)!==!1;){f<0&&q0(e,C)&&(f=e.starts[C]);const x=e.texts[C];if(v.push(x),c=!0,C++,x.includes("?"))break}l=Nt(v),s=C-1}if(n.push(l),o.push(c),a.push(d),i.push(u),!Gy(l))continue;const g=s+1;if(g>=e.len||bi(e.kinds[g]))continue;const h=[],m=f<0?e.starts[g]:f;let p=g;for(;p<e.len&&!bi(e.kinds[p])&&gt(t,e.starts[p],r)!==!1;)h.push(e.texts[p]),p++;h.length>0&&(n.push(Nt(h)),o.push(!0),a.push("text"),i.push(m),s=p-1)}return{len:n.length,texts:n,isWordLike:o,kinds:a,starts:i}}var Hy=new Set([":","-","/","\xD7",",",".","+","\u2013","\u2014"]),Qy=/[\p{P}\p{S}\p{Co}]/u,Z0=new RegExp("\\p{Emoji_Presentation}","u"),Ky=new Set(["?","\u058A","-","\u2010","\u2012","\u2013","\u2014","\u2026","\u203C","\u203D","\u2049"]);function Yy(e){return e>=33&&e<=47&&e!==45||e>=58&&e<=64&&e!==63||e>=91&&e<=96||e>=123&&e<=126}function $0(e){const t=e.charCodeAt(0);return t<128?Yy(t):!Ky.has(e)&&!Z0.test(e)&&Qy.test(e)}function ef(e){let t=!1;for(const r of e)if(!dt.test(r)){if(!$0(r))return!1;t=!0}return t}function jy(e){for(let t=e.length;t>0;){const r=fr(e,t),n=e.slice(r,t);if(dt.test(n)){t=r;continue}return $0(n)||Gt(n)}return!1}var Ci=/[A-Za-z#&*<=>@^_`~]/;function tf(e,t){return e.charCodeAt(0)<128&&t.charCodeAt(0)<128}function gt(e,t,r){if(!r.geckoAsciiLineBreaks||t<=0||t>=e.length)return null;const n=yi(e,t),o=String.fromCodePoint(e.codePointAt(t));if(n===null||!tf(n,o))return null;const a=Gt(n),i=Gt(o);return!a&&!i?null:!!(o===")"||o==="]"||o==="}"||"!,.:;?/".includes(o)||"([{".includes(n)||n==='"'||n==="'"||o==='"'||o==="'"||o==="|"||o==="-"||a&&Ci.test(o)||Ci.test(n)&&i||i&&(")]}".includes(n)||/[0-9]/.test(n))||a&&("([{".includes(o)||/[0-9]/.test(o)))}function Hn(e,t,r,n=e.length){const o=t[0];if(o===void 0||!"([{".includes(o))return null;const a=yi(e,n);return a===null?null:r.geckoAsciiLineBreaks&&tf(a,o)?Ci.test(a)||Br.test(a)||`"'([{`.includes(a)||Gt(a):a.charCodeAt(0)>=128?!Ue(a)&&/[\p{L}\p{N}]/u.test(a)?!0:null:/[A-Za-z0-9]/.test(a)||"$'(/<@[^_`{".includes(a)}function Xy(e,t,r,n,o){if(r[0]==="-"&&Ue(e))return!0;if(Ue(e)||Ue(r))return!1;const a=Hn(e,r,o);if(a!==null)return a;const i=!t&&ef(e),s=!n&&ef(r),u=Ty(e),l=(t||u)&&jy(e);return!i&&!s&&!l?!1:(t||i||u)&&(n||s)}function rf(e){for(const t of e)if(Br.test(t))return!0;return!1}function Qn(e){if(e.length===0)return!1;for(const t of e)if(!(Br.test(t)||Hy.has(t)))return!1;return!0}function Jy(e,t,r){const n=[],o=[],a=[],i=[];function s(u,l){if(u.includes("-")){const c=u.split("-");let d=c.length>1;for(let f=0;f<c.length;f++){const g=c[f];if(!d)break;(g.length===0||!rf(g)||!Qn(g))&&(d=!1)}if(d){let f=0;for(let g=0;g<c.length;g++){const h=c[g],m=g<c.length-1?`${h}-`:h;n.push(m),o.push(!0),a.push("text"),i.push(l+f),f+=m.length}return}}n.push(u),o.push(!0),a.push("text"),i.push(l)}for(let u=0;u<e.len;u++){const l=e.texts[u],c=e.kinds[u];if(c==="text"&&Qn(l)&&rf(l)){const d=[l];let f=u+1;for(;f<e.len&&e.kinds[f]==="text"&&Qn(e.texts[f])&&gt(t,e.starts[f],r)!==!1;)d.push(e.texts[f]),f++;s(Nt(d),e.starts[u]),u=f-1;continue}n.push(l),o.push(e.isWordLike[u]),a.push(c),i.push(e.starts[u])}return{len:n.length,texts:n,isWordLike:o,kinds:a,starts:i}}function qy(e,t,r){const n=[],o=[],a=[],i=[];let s=0;for(;s<e.len;){const u=e.texts[s],l=e.kinds[s],c=e.isWordLike[s];if(l==="text"){const d=[u];let f=s+1,g=c;for(;f<e.len&&e.kinds[f]==="text"&&(gt(t,e.starts[f],r)??Xy(e.texts[f-1],e.isWordLike[f-1],e.texts[f],e.isWordLike[f],r));){const h=e.texts[f];d.push(h),g=g||e.isWordLike[f],f++}if(f>s+1){n.push(Nt(d)),o.push(g),a.push("text"),i.push(e.starts[s]),s=f;continue}}n.push(u),o.push(c),a.push(l),i.push(e.starts[s]),s++}return{len:n.length,texts:n,isWordLike:o,kinds:a,starts:i}}function Zy(e){const t=[],r=[],n=[],o=[];let a=0;for(;a<e.len;){const i=[e.texts[a]];let s=e.isWordLike[a],u=e.kinds[a],l=e.starts[a];if(u==="glue"){const c=[i[0]],d=l;for(a++;a<e.len&&e.kinds[a]==="glue";)c.push(e.texts[a]),a++;const f=Nt(c);if(a<e.len&&e.kinds[a]==="text")i[0]=f,i.push(e.texts[a]),s=e.isWordLike[a],u="text",l=d,a++;else{t.push(f),r.push(!1),n.push("glue"),o.push(d);continue}}else a++;if(u==="text")for(;a<e.len&&e.kinds[a]==="glue";){const c=[];for(;a<e.len&&e.kinds[a]==="glue";)c.push(e.texts[a]),a++;const d=Nt(c);if(a<e.len&&e.kinds[a]==="text"){i.push(d,e.texts[a]),s=s||e.isWordLike[a],a++;continue}i.push(d)}t.push(Nt(i)),r.push(s),n.push(u),o.push(l)}return{len:t.length,texts:t,isWordLike:r,kinds:n,starts:o}}function $y(e){const{texts:t,kinds:r,starts:n}=e;for(let o=0;o<t.length-1;o++){if(r[o]!=="text"||r[o+1]!=="text"||!Ue(t[o])||!Ue(t[o+1]))continue;const a=Ry(t[o]);a!==null&&(t[o]=a.head,t[o+1]=a.tail+t[o+1],n[o+1]=n[o]+a.head.length)}}function eA(e,t,r){const n=hy();let o=0;const a=[],i=[],s=[],u=[];let l=!1,c=0,d=0,f=!1,g="text",h=null,m=!1,p=!1,v=!1,C=!1,x=!1;for(const b of n.segment(e))for(const A of zy(b.segment,b.isWordLike??!1,b.index,r)){const _=A.kind==="text",F=Iy(A.text,A.isWordLike,A.kind),k=Ue(A.text),D=Y0(A.text),U=kr(A.text),H=Ai(A.text),N=Dy(A.text),I=A.start+A.text.length,O=gt(e,A.start,t)??(m||k?null:Hn(e,A.text,t,A.start));let W=!1;if(t.carryCJKAfterClosingQuote&&_&&l&&g==="text"&&k&&m&&v)W=!0;else if(_&&l&&g==="text"&&My(A.text)&&m)W=!0;else if(_&&l&&g==="text"&&C)W=!0;else if(_&&l&&g==="text"&&A.isWordLike&&D&&x)W=!0;else if(F!==null&&l&&g==="text"&&h===F&&O!==!1){d=I;continue}else _&&!A.isWordLike&&l&&g==="text"&&!m&&(wy(A.text)||A.text==="-"&&f)&&(W=!0);_&&l&&g==="text"&&O!==null&&(W=O),W?(d=I,f=f||A.isWordLike,h=null,m=m||k,p=p||D,v=H,C=N,x=X0(p,U)):(l&&(a[o]=e.slice(c,d),i[o]=f,s[o]=g,u[o]=c,o++),l=!0,c=A.start,d=I,f=A.isWordLike,g=A.kind,h=F,m=k,p=D,v=H,C=N,x=X0(D,U))}l&&(a[o]=e.slice(c,d),i[o]=f,s[o]=g,u[o]=c,o++);for(let b=1;b<o;b++)s[b]==="text"&&!i[b]&&Si(a[b])&&s[b-1]==="text"&&!Ue(a[b-1])&&(gt(e,u[b],t)??Hn(e,a[b],t,u[b]))!==!1&&(a[b-1]+=a[b],i[b-1]=i[b-1]||i[b],a[b]="");let E=-1,y=null;for(let b=o-1;b>=0;b--){const A=a[b];if(A.length===0)continue;const _=y?.at(-1)??(E>=0?a[E]:null);if(s[b]==="text"&&!i[b]&&_!==null&&s[E]==="text"&&((gt(e,u[b]+A.length,t)??(Ny(A)&&Hn(A,_,t)!==!1))||A==="-"&&Oy(_))){y===null&&(y=[]),y.push(A),u[E]=u[b],a[b]="";continue}y!==null&&(a[E]=J0(y,a[E]),y=null),E=b}y!==null&&(a[E]=J0(y,a[E]));let M=0;for(let b=0;b<o;b++){const A=a[b];A.length!==0&&(M!==b&&(a[M]=A,i[M]=i[b],s[M]=s[b],u[M]=u[b]),M++)}a.length=M,i.length=M,s.length=M,u.length=M;const L=Zy({len:M,texts:a,isWordLike:i,kinds:s,starts:u}),B=qy(Jy(Wy(L,e,t),e,t),e,t);$y(B);for(let b=0;b<B.len-1;b++){const A=Ly(B.texts[b]);A!==null&&(B.kinds[b]!=="space"&&B.kinds[b]!=="preserved-space"||B.kinds[b+1]!=="text"||!Y0(B.texts[b+1])||(B.texts[b]=A.space,B.isWordLike[b]=!1,B.kinds[b]=B.kinds[b]==="preserved-space"?"preserved-space":"space",B.texts[b+1]=A.marks+B.texts[b+1],B.starts[b+1]=B.starts[b]+A.space.length))}return B}function tA(e,t,r){if(t.len<=1)return t;const n=[],o=[],a=[],i=[];let s=-1,u=!1;function l(f){n.push(t.texts[f]),o.push(t.isWordLike[f]),a.push("text"),i.push(t.starts[f])}function c(f,g){let h=!1;for(let v=f;v<g;v++)h=h||t.isWordLike[v];const m=t.starts[f],p=g<t.len?t.starts[g]:e.length;n.push(e.slice(m,p)),o.push(h),a.push("text"),i.push(m)}function d(f){if(!(s<0)){if(u)s+1===f?l(s):c(s,f);else for(let g=s;g<f;g++)l(g);s=-1,u=!1}}for(let f=0;f<t.len;f++){const g=t.texts[f],h=t.kinds[f];if(h==="text"){s>=0&&(!j0(t.texts[f-1],r.breakKeepAllAfterPunctuation)||gt(e,t.starts[f],r)===!1)&&d(f),s<0&&(s=f),u=u||Ue(g);continue}d(f),n.push(g),o.push(t.isWordLike[f]),a.push(h),i.push(t.starts[f])}return d(t.len),{len:n.length,texts:n,isWordLike:o,kinds:a,starts:i}}function nf(e,t){const r=e.charCodeAt(t+1);if(r<128){if(r<48||r>57)return!1}else{const n=e.codePointAt(t+1);if(n===void 0||!Br.test(String.fromCodePoint(n)))return!1}for(let n=t;n>0;){const o=fr(e,n),a=e.slice(o,n);if(!dt.test(a))return Ue(a)||!/[\p{L}\p{N}]/u.test(a);n=o}return!0}function rA(e,t){const r=[];let n=0,o=0,a=!1,i=!1,s=!1,u=!1,l=!1;function c(){o!==n&&(r.push({text:e.slice(n,o),start:n,overflow:a?u?"grapheme":"none":"word-like"}),n=o,a=!1,i=!1,s=!1,u=!1,l=!1)}function d(g,h,m){n=h,o=h+g.length,a=m,u=g==="-",i=Ai(g),s=Wn.has(g)}function f(g,h){o+=g.length,a=a||h,u=u||g==="-";const m=Ai(g);g.length===1&&Vt.has(g)?i=i||m:i=m,s=!1}for(const g of zt().segment(e)){const h=g.segment,m=Ue(h);if(o===n){d(h,g.index,m);continue}const p=h==="-"&&a;if(p&&nf(e,g.index)&&(l=!0),s||pi.has(h)||Vt.has(h)||p||l&&!m||t.carryCJKAfterClosingQuote&&m&&i){f(h,m);continue}if(!a&&!m){f(h,m);continue}c(),d(h,g.index,m)}return c(),r}function nA(e,t,r){if(t.length<=1)return t;const n=[];let o=-1,a=!1;function i(u,l){const c=t[u].start,d=l<t.length?t[l].start:e.length;n.push({text:e.slice(c,d),start:c,overflow:"word-like"})}function s(u){if(!(o<0)){if(a)o+1===u?n.push(t[o]):i(o,u);else for(let l=o;l<u;l++)n.push(t[l]);o=-1,a=!1}}for(let u=0;u<t.length;u++){const l=t[u];o>=0&&(!j0(t[u-1].text,r.breakKeepAllAfterPunctuation)||gt(e,l.start,r)===!1)&&s(u),o<0&&(o=u),a=a||Ue(l.text)}return s(t.length),n}function oA(e,t,r){const n=rA(e,t);return r==="keep-all"?nA(e,n,t):n}function aA(e){return e==="-"||e==="\u058A"||e==="\u2010"||e==="\u2012"||e==="\u2013"||e==="\u2014"}function iA(e){if(e.length===0||new RegExp("\\p{Cf}","u").test(e))return!1;for(const{segment:t}of zt().segment(e)){const r=String.fromCodePoint(t.codePointAt(0));if(!/[\p{P}\p{S}]/u.test(r)||Z0.test(r)||t.includes("\uFE0F")||new RegExp("\\p{Emoji_Modifier}","u").test(r))return!1}return!0}function sA(e){if(!/[-\u058A\u2010\u2012\u2013\u2014]/u.test(e))return null;const t=[];let r=0;for(const n of zt().segment(e)){r++;const o=n.segment==="-"&&nf(e,n.index);aA(n.segment)&&!o&&t.push(r)}return t.length===0?null:t}function uA(e,t,r="normal",n="normal"){const o=r==="pre-wrap"?gy(e):dy(e);if(o.length===0)return{normalized:o,len:0,texts:[],isWordLike:[],kinds:[],starts:[]};const a=eA(o,t,r),i=n==="keep-all"?tA(o,a,t):a;return{normalized:o,...i}}var dr=null,of=new Map,gr=null,lA=96,cA=new RegExp("\\p{Emoji_Presentation}","u"),fA=/[\p{Emoji_Presentation}\p{Extended_Pictographic}\p{Regional_Indicator}\uFE0F\u20E3]/u,af=new Map;function xi(){if(dr!==null)return dr;if(typeof OffscreenCanvas<"u")return dr=new OffscreenCanvas(1,1).getContext("2d"),dr;if(typeof document<"u")return dr=document.createElement("canvas").getContext("2d"),dr;throw new Error("Text measurement requires OffscreenCanvas or a DOM canvas context.")}function dA(e){let t=of.get(e);return t||(t=new Map,of.set(e,t)),t}function Bt(e,t){let r=t.get(e);return r===void 0&&(r={width:xi().measureText(e).width},t.set(e,r)),r}function Kn(){if(gr!==null)return gr;if(typeof navigator>"u")return gr={geckoAsciiLineBreaks:!1,lineFitEpsilon:.005,carryCJKAfterClosingQuote:!1,breakKeepAllAfterPunctuation:!0,preferPrefixWidthsForBreakableRuns:!1},gr;const e=navigator.userAgent,r=navigator.vendor==="Apple Computer, Inc."&&e.includes("Safari/")&&!e.includes("Chrome/")&&!e.includes("Chromium/")&&!e.includes("CriOS/")&&!e.includes("FxiOS/")&&!e.includes("EdgiOS/"),n=e.includes("Chrome/")||e.includes("Chromium/")||e.includes("CriOS/")||e.includes("Edg/");return gr={geckoAsciiLineBreaks:e.includes("Firefox/")&&!e.includes("FxiOS/"),lineFitEpsilon:r?.015625:.005,carryCJKAfterClosingQuote:n,breakKeepAllAfterPunctuation:!r,preferPrefixWidthsForBreakableRuns:r},gr}function gA(e){const t=e.match(/(?:^|\D)(\d+(?:\.\d+)?)\s*px/);return t?parseFloat(t[1]):16}function mA(e){return cA.test(e)||e.includes("\uFE0F")}function hA(e){return fA.test(e)}function pA(e){let t=af.get(e);if(t!==void 0)return t;const r=gA(e),n=xi();n.font=e;const o=n.measureText("\u{1F600}").width;if(t=0,o>r+.5&&typeof document<"u"&&document.body!==null){const a=document.createElement("span");a.style.font=e,a.style.display="inline-block",a.style.visibility="hidden",a.style.position="absolute",a.textContent="\u{1F600}",document.body.appendChild(a);const i=a.getBoundingClientRect().width;document.body.removeChild(a),o-i>.5&&(t=o-i)}return af.set(e,t),t}function vA(e){let t=0;const r=zt();for(const n of r.segment(e))mA(n.segment)&&t++;return t}function SA(e,t){return t.emojiCount===void 0&&(t.emojiCount=vA(e)),t.emojiCount}function Wt(e,t,r){return r===0?t.width:t.width-SA(e,t)*r}function yA(e,t,r,n,o){if(t.breakableFitAdvances!==void 0&&t.breakableFitMode===o)return t.breakableFitAdvances;t.breakableFitMode=o;const a=zt(),i=[];for(const c of a.segment(e))i.push(c.segment);if(i.length<=1)return t.breakableFitAdvances=null,t.breakableFitAdvances;if(o==="sum-graphemes"){const c=[];for(const d of i){const f=Bt(d,r);c.push(Wt(d,f,n))}return t.breakableFitAdvances=c,t.breakableFitAdvances}if(o==="pair-context"||i.length>lA){const c=[];let d=null,f=0;for(const g of i){const h=Bt(g,r),m=Wt(g,h,n);if(d===null)c.push(m);else{const p=d+g,v=Bt(p,r);c.push(Wt(p,v,n)-f)}d=g,f=m}return t.breakableFitAdvances=c,t.breakableFitAdvances}const s=[];let u="",l=0;for(const c of i){u+=c;const d=Bt(u,r),f=Wt(u,d,n);s.push(f-l),l=f}return t.breakableFitAdvances=s,t.breakableFitAdvances}function AA(e,t){const r=xi();r.font=e;const n=dA(e),o=t?pA(e):0;return{cache:n,emojiCorrection:o}}function sf(e,t,r){return r===0&&t>0&&t<e.length&&e[t-1]==="soft-hyphen"}function bA(e){return e==="space"||e==="zero-width-break"||e==="soft-hyphen"}function uf(e){return e==="space"||e==="preserved-space"||e==="tab"||e==="zero-width-break"||e==="soft-hyphen"}function lf(e,t,r=e.widths.length){for(;t<r;){const n=e.kinds[t];if(!bA(n))break;t++}return t}function CA(e,t){if(t<=0)return 0;const r=e%t;return Math.abs(r)<=1e-6?t:t-r}function xA(e,t,r){return e.letterSpacing!==0&&t&&e.spacingGraphemeCounts[r]>0?e.letterSpacing:0}function Ei(e,t){return t===0?0:e+t}function EA(e,t){return e.letterSpacing!==0&&e.spacingGraphemeCounts[t]>0?e.letterSpacing:0}function _A(e,t,r,n,o){const a=t==="tab"?o+EA(e,r):e.lineEndFitAdvances[r];return Ei(n,a)}function cf(e,t,r,n){const o=t==="tab"?0:e.lineEndFitAdvances[r];return Ei(n,o)}function ff(e,t,r,n,o){const a=t==="tab"?o:e.lineEndPaintAdvances[r];return Ei(n,a)}function wA(e,t,r){return e.letterSpacing!==0&&t?r+e.letterSpacing:r}function MA(e,t){return e.letterSpacing===0?t:t+e.letterSpacing}function _i(e,t,r){let n=t;if(n>=e.length||e[n]>=r)return n;let o=e.length;for(n++;n<o;){const a=Math.floor((n+o)/2);e[a]<r?n=a+1:o=a}return n}function NA(e,t,r,n,o){if(e.letterSpacing===0)return 0;if(o>0)return e.spacingGraphemeCounts[n]>0?e.letterSpacing:0;if(sf(e.kinds,n,o))return 0;for(let a=n-1;a>=t;a--){const i=e.kinds[a];if(!(i==="space"||i==="zero-width-break"||i==="hard-break"||i==="soft-hyphen"))return a===t&&r>0||e.spacingGraphemeCounts[a]>0?e.letterSpacing:0}return 0}function BA(e,t,r,n,o,a){return t+NA(e,r,n,o,a)}function kA(e,t){let r=0,n=e.chunks.length;for(;r<n;){const o=Math.floor((r+n)/2);t<e.chunks[o].consumedEndSegmentIndex?n=o:r=o+1}return r<e.chunks.length?r:-1}function df(e,t,r){let n=r.segmentIndex;if(r.graphemeIndex>0)return t;for(let o=t;o<e.chunks.length;o++){const a=e.chunks[o];if(a.startSegmentIndex===a.endSegmentIndex&&n===a.startSegmentIndex||(n<a.startSegmentIndex&&(n=a.startSegmentIndex),n=lf(e,n,a.endSegmentIndex),n<a.endSegmentIndex))return r.segmentIndex=n,r.graphemeIndex=0,o;if(a.consumedEndSegmentIndex>=e.widths.length)return-1;n=a.consumedEndSegmentIndex,r.segmentIndex=n,r.graphemeIndex=0}return-1}function FA(e,t){if(t.segmentIndex>=e.widths.length)return-1;const r=kA(e,t.segmentIndex);return r<0?-1:df(e,r,t)}function TA(e,t,r){if(r.segmentIndex>=e.widths.length)return-1;let n=t;for(;n<e.chunks.length&&r.segmentIndex>=e.chunks[n].consumedEndSegmentIndex;)n++;return n>=e.chunks.length?-1:df(e,n,r)}function OA(e,t,r){const{widths:n,kinds:o,breakableFitAdvances:a,breakablePreferredBreaks:i}=e;if(n.length===0)return 0;const u=Kn().lineFitEpsilon,l=t+u;let c=0,d=0,f=!1,g=0,h=0,m=0,p=0,v=-1,C=0;function x(){v=-1,C=0}function E(A=m,_=p,F=d){c++,r?.(F,g,h,A,_),d=0,f=!1,x()}function y(A,_){f=!0,g=A,h=0,m=A+1,p=0,d=_}function M(A,_,F){f=!0,g=A,h=_,m=A,p=_+1,d=F}function L(A,_){if(!f){y(A,_);return}d+=_,m=A+1,p=0}function B(A,_){const F=a[A],k=i[A]??null;let D=k===null?-1:_i(k,0,_+1),U=-1,H=0,N=_;for(;N<F.length;){const I=F[N];if(!f)M(A,N,I);else if(d+I>l){if(k!==null&&U>_){E(A,U,H),N=U,D=_i(k,D,N+1),U=-1,H=0;continue}E(),M(A,N,I)}else d+=I,m=A,p=N+1;const O=N+1;k!==null&&k[D]===O&&(U=O,H=d,D++),N++}f&&m===A&&p===F.length&&(m=A+1,p=0)}let b=0;for(;b<n.length&&!(!f&&(b=lf(e,b),b>=n.length));){const A=n[b],_=o[b],F=uf(_);if(!f){A>l&&a[b]!==null?B(b,0):y(b,A),F&&(v=b+1,C=d-A),b++;continue}if(d+A>l){if(F){L(b,A),E(b+1,0,d-A),b++;continue}if(v>=0){if(m>v||m===v&&p>0){E();continue}E(v,0,C);continue}if(A>l&&a[b]!==null){E(),B(b,0),b++;continue}E();continue}L(b,A),F&&(v=b+1,C=d-A),b++}return f&&E(),c}function RA(e,t,r){if(e.simpleLineWalkFastPath)return OA(e,t,r);const n={segmentIndex:0,graphemeIndex:0},o=FA(e,n);return IA(e,n,o,t,r).lineCount}function IA(e,t,r,n,o,a=Number.POSITIVE_INFINITY){const{widths:i,kinds:s,breakableFitAdvances:u,breakablePreferredBreaks:l,discretionaryHyphenWidth:c}=e,f=Kn().lineFitEpsilon,g=n+f;let h,m,p,v,C,x,E,y,M,L;function B(){return L==="soft-hyphen"&&E===C&&x===0?M:p}function b(N=C,I=x,O=B()){return v?(t.segmentIndex=N,t.graphemeIndex=I,BA(e,O,h,m,N,I)):null}function A(N,I){v=!0,C=N+1,x=0,p=I}function _(N,I,O){v=!0,C=N,x=I+1,p=O}function F(N,I){if(!v){A(N,I);return}p+=I,C=N+1,x=0}function k(N,I,O,W,te,fe){if(!I)return;const oe=cf(e,N,O,te),re=ff(e,N,O,te,W);E=O+1,y=p-fe+oe,M=p-fe+re,L=N}function D(N,I){const O=u[N],W=l[N]??null;let te=W===null?-1:_i(W,0,I+1),fe=-1,oe=0;for(let re=I;re<O.length;re++){const Oe=O[re];if(!v)_(N,re,Oe);else{const Re=wA(e,!0,Oe),ue=p+Re;if(MA(e,ue)>g)return W!==null&&fe>I?b(N,fe,oe):b();p=ue,C=N,x=re+1}const Xe=re+1;W!==null&&W[te]===Xe&&(fe=Xe,oe=p,te++)}return v&&C===N&&x===O.length&&(C=N+1,x=0),null}let U=0,H=null;for(;r>=0&&U<a;){h=t.segmentIndex,m=t.graphemeIndex,p=0,v=!1,C=t.segmentIndex,x=t.graphemeIndex,E=-1,y=0,M=0,L=null;const N=e.chunks[r];let I=null;if(N.startSegmentIndex===N.endSegmentIndex)t.segmentIndex=N.consumedEndSegmentIndex,t.graphemeIndex=0,I=0;else{e:for(let O=t.segmentIndex;O<N.endSegmentIndex;O++){const W=s[O],te=uf(W),fe=O===t.segmentIndex?t.graphemeIndex:0,oe=xA(e,v,O),re=W==="tab"?CA(p+oe,e.tabStopAdvance):i[O],Oe=oe+re,Xe=_A(e,W,O,oe,re);if(W==="soft-hyphen"&&fe===0){v&&(C=O+1,x=0,O+1<N.endSegmentIndex&&(E=O+1,y=p+c,M=p+c,L=W));continue}if(!v){if(fe>0){const ue=D(O,fe);if(ue!==null){I=ue;break e}}else if(Xe>g&&u[O]!==null){const ue=D(O,0);if(ue!==null){I=ue;break e}}else A(O,re);k(W,te,O,re,oe,Oe);continue}if(p+Xe>g){const ue=p+cf(e,W,O,oe),ot=p+ff(e,W,O,oe,re);if(te&&ue<=g){F(O,Oe),I=b(O+1,0,ot);break e}if(E>=0&&y<=g){if(C>E||C===E&&x>0){I=b();break e}I=b(E,0,M);break e}I=b();break e}F(O,Oe),k(W,te,O,re,oe,Oe)}I===null&&(I=E===N.consumedEndSegmentIndex&&x===0?b(N.consumedEndSegmentIndex,0,M):b(N.consumedEndSegmentIndex,0,p))}if(I===null)break;H=I,U++,o?.(I,h,m,t.segmentIndex,t.graphemeIndex),U<a&&(r=TA(e,r,t))}return{lineCount:U,lastLineWidth:H}}var gf=new WeakMap;function mf(e,t,r){let n=r.get(e);if(n!==void 0)return n;n=[0];const o=zt();for(const a of o.segment(t[e]))n.push(a.index+a.segment.length);return r.set(e,n),n}function DA(e){let t=gf.get(e);return t!==void 0||(t=new Map,gf.set(e,t)),t}function LA(e,t,r,n,o,a){let i="";for(let s=r;s<o;s++)if(!(e.kinds[s]==="soft-hyphen"||e.kinds[s]==="hard-break"))if(s===r&&n>0){const u=mf(s,e.segments,t);i+=e.segments[s].slice(u[n])}else i+=e.segments[s];if(a>0){const s=mf(o,e.segments,t);i+=e.segments[o].slice(s[r===o?n:0],s[a])}return sf(e.kinds,o,a)?i+"-":i}function PA(e){return e?{widths:[],lineEndFitAdvances:[],lineEndPaintAdvances:[],kinds:[],simpleLineWalkFastPath:!0,segLevels:null,breakableFitAdvances:[],breakablePreferredBreaks:[],letterSpacing:0,spacingGraphemeCounts:[],discretionaryHyphenWidth:0,tabStopAdvance:0,chunks:[],segments:[]}:{widths:[],lineEndFitAdvances:[],lineEndPaintAdvances:[],kinds:[],simpleLineWalkFastPath:!0,segLevels:null,breakableFitAdvances:[],breakablePreferredBreaks:[],letterSpacing:0,spacingGraphemeCounts:[],discretionaryHyphenWidth:0,tabStopAdvance:0,chunks:[]}}function hf(e,t){if(t==="zero-width-break"||t==="soft-hyphen"||t==="hard-break")return 0;if(t==="tab")return 1;let r=0;const n=zt();for(const o of n.segment(e))r++;return r}function UA(e,t,r){return t>1?e+(t-1)*r:e}function zA(e,t,r,n,o){const a=Kn(),{cache:i,emojiCorrection:s}=AA(t,hA(e.normalized)),u=Wt("-",Bt("-",i),s)+(o===0?0:o*2),c=Wt(" ",Bt(" ",i),s)*8,d=o!==0;if(e.len===0)return PA(r);const f=[],g=[],h=[],m=[];let p=!d;const v=r?[]:null,C=[],x=[],E=[],y=r?[]:null,M=[];let L=0;function B(_,F,k,D,U,H,N,I,O){U!=="text"&&U!=="space"&&U!=="zero-width-break"&&(p=!1),f.push(F),g.push(k),h.push(D),m.push(U),v?.push(H),C.push(N),x.push(I),d&&E.push(O),y!==null&&y.push(_)}function b(_,F,k,D,U){const H=d?hf(_,k):0,N=UA(Wt(_,F,s),H,o),I=k==="space"||k==="preserved-space"||k==="zero-width-break"?0:N,O=I===0?0:I+(H>0?o:0),W=k==="space"||k==="zero-width-break"?0:N;if(U&&_.length>1){let te="sum-graphemes";o!==0?te="segment-prefixes":Qn(_)?te="pair-context":a.preferPrefixWidthsForBreakableRuns&&(te="segment-prefixes");const fe=yA(_,F,i,s,te),oe=fe===null||n==="keep-all"?null:sA(_);B(_,N,O,W,k,D,fe,oe,H);return}B(_,N,O,W,k,D,null,null,H)}for(let _=0;_<e.len;_++){const F=e.texts[_],k=e.kinds[_],D=e.starts[_];if(k==="soft-hyphen"){B(F,0,u,u,k,D,null,null,0);continue}if(k==="hard-break"){const U=f.length;B(F,0,0,0,k,D,null,null,0),M.push({startSegmentIndex:L,endSegmentIndex:U,consumedEndSegmentIndex:f.length}),L=f.length;continue}if(k==="tab"){B(F,0,0,0,k,D,null,null,d?hf(F,k):0);continue}if(k==="text"&&Ue(F)){const U=oA(F,a,n);for(let H=0;H<U.length;H++){const N=U[H],I=Bt(N.text,i);b(N.text,I,"text",D+N.start,N.overflow==="grapheme"||e.isWordLike[_]&&(n==="keep-all"||N.overflow==="word-like"))}continue}b(F,Bt(F,i),k,D,k==="text"&&(e.isWordLike[_]||iA(F)))}L<f.length&&M.push({startSegmentIndex:L,endSegmentIndex:f.length,consumedEndSegmentIndex:f.length});const A=v===null?null:ly(e.normalized,v);return y!==null?{widths:f,lineEndFitAdvances:g,lineEndPaintAdvances:h,kinds:m,simpleLineWalkFastPath:p,segLevels:A,breakableFitAdvances:C,breakablePreferredBreaks:x,letterSpacing:o,spacingGraphemeCounts:E,discretionaryHyphenWidth:u,tabStopAdvance:c,chunks:M,segments:y}:{widths:f,lineEndFitAdvances:g,lineEndPaintAdvances:h,kinds:m,simpleLineWalkFastPath:p,segLevels:A,breakableFitAdvances:C,breakablePreferredBreaks:x,letterSpacing:o,spacingGraphemeCounts:E,discretionaryHyphenWidth:u,tabStopAdvance:c,chunks:M}}function VA(e,t,r,n){const o=n?.wordBreak??"normal",a=n?.letterSpacing??0,i=uA(e,Kn(),n?.whiteSpace,o);return zA(i,t,r,o,a)}function GA(e,t,r){return VA(e,t,!0,r)}function g6(e){return e}function WA(e,t,r,n,o,a,i){return{text:LA(e,t,n,o,a,i),width:r,start:{segmentIndex:n,graphemeIndex:o},end:{segmentIndex:a,graphemeIndex:i}}}function HA(e,t,r){const n=[];if(e.widths.length===0)return{lineCount:0,height:0,lines:n};const o=DA(e),a=RA(e,t,(i,s,u,l,c)=>{n.push(WA(e,o,i,s,u,l,c))});return{lineCount:a,height:a*r,lines:n}}var QA=e=>e==="both"?"translation":e,KA=(e,t)=>e?.find(r=>r.role===t&&r.text.trim())?.text.trim()??null,YA=(e,t)=>(t==="translation"?e.translation:e.romanization)?.trim()||KA(e.alternateTexts,t),jA=(e,t)=>{const r=QA(t);return!e||r==="none"?null:YA(e,r)},XA=(e,t=!0)=>e??(t?"translation":"none"),JA=/[\u4e00-\u9fa5\u3040-\u30ff\uac00-\ud7af]/,qA=e=>JA.test(e),pf=e=>e.toLowerCase().replace(/[^\w]/g,""),ZA=e=>{if(!e||typeof e!="object"||!("word"in e))return"";const t=e.word;return typeof t=="string"?t.trim():""},$A=e=>{if(!e||typeof e!="object"||!("color"in e))return"";const t=e.color;return typeof t=="string"?t:""},e5=(e,t,r,{keywordColoringEnabled:n=!0,cjkMatchMode:o="target-contains-token"}={})=>{if(!n||!t||t.length===0)return r;const a=e.trim();if(!a)return r;const i=t.find(s=>{const u=ZA(s);if(!u)return!1;if(qA(a))return o==="exact"?u===a:o==="bidirectional-contains"?u.includes(a)||a.includes(u):u.includes(a);const l=u.split(/\s+/).map(pf).filter(Boolean),c=pf(a);return!!c&&l.includes(c)});return $A(i)||r},vf=16,t5=1280,r5=420,Sf=new Map,yf=typeof Intl<"u"?new Intl.Segmenter(void 0,{granularity:"grapheme"}):null,n5=(e,t,r)=>{const n=typeof window<"u"?window.innerWidth:t5;return Math.min(r*vf,Math.max(e*vf,n*(t/100)))},o5=e=>e?yf?Array.from(yf.segment(e),({segment:t})=>t):Array.from(e):[],a5=(e,t,r)=>{const n=GA(e||" ",r);return HA(n,99999,t*1.2).lines[0]?.width??Math.max(e.length,1)*t*.6},i5=(e,t,r)=>`${t}|${r}|${e}`,s5=(e,t,r)=>{const n=i5(e,t,r),o=Sf.get(n);if(o)return o;const a=Og(o5(e),i=>a5(i,t,r));return tl(Sf,n,a,r5)},u5=e=>e?e.backgroundVocals?.length?e.backgroundVocals:e.backgroundVocal?[e.backgroundVocal]:[]:[],l5=e=>e.flatMap(t=>u5(t)).sort((t,r)=>t.startTime-r.startTime||t.endTime-r.endTime),c5=(e,t,r=!0)=>jA(e,XA(t,r)),f5=(e,t)=>t<e.startTime?"waiting":t<=e.endTime?"active":"passed",d5=(e,t)=>{if(e.words.length===0)return[{key:"full",text:e.text,status:"active"}];const r=[];let n=0;return e.words.forEach((o,a)=>{const i=e.text.indexOf(o.text,n);i<0||(i>n&&r.push({key:`static-${n}`,text:e.text.slice(n,i),status:"static"}),r.push({key:`word-${a}-${o.startTime}`,text:o.text,status:f5(o,t)}),n=i+o.text.length)}),n<e.text.length&&r.push({key:`static-${n}`,text:e.text.slice(n),status:"static"}),r.length>0?r:[{key:"full",text:e.text,status:"active"}]},g5=(e,t)=>{const r=e.filter(o=>o.text.trim()&&t>=o.startTime&&t<=o.endTime).sort((o,a)=>o.startTime-a.startTime||o.endTime-a.endTime).map((o,a)=>({key:`${o.startTime}-${o.endTime}-${o.text}-${a}`,vocal:o,tokens:d5(o,t)}));return{signature:r.map(o=>`${o.key}:${o.tokens.map(a=>a.status).join(",")}`).join("|"),lines:r}},m5={signature:"",lines:[]},h5=76,p5=kt(h5),v5=e=>{const t=[];let r=0;return e.words.forEach((n,o)=>{const a=e.text.indexOf(n.text,r);a<0||(a>r&&t.push({key:`static-${r}`,text:e.text.slice(r,a)}),t.push({key:`word-${o}-${n.startTime}`,text:n.text,word:n}),r=a+n.text.length)}),r<e.text.length&&t.push({key:`static-${r}`,text:e.text.slice(r)}),t.length>0?t:[{key:"full",text:e.text}]},S5=e=>({fullText:e.text,startTime:e.startTime,endTime:e.endTime,words:e.words}),y5=({vocal:e,currentTime:t,theme:r,subtitleFontScale:n})=>{const o=n5(.95,1.8,1.3)*n,a=P0(r,500),i=ty(r),s=`${a} ${o}px ${i}`,u=$(()=>v5(e),[e]),l=$(()=>ay(S5(e)),[e]),c=$(()=>s5(e.text,o,s),[o,s,e.text]),d=ba(t,m=>{const p=c[c.length-1]??0;if(m<=e.startTime)return 0;if(m>=e.endTime)return p;const v=Math.min(l.length,c.length-1);for(let C=0;C<v;C+=1){const x=l[C],E=Math.max(e.startTime,x.startTime),y=Math.max(E,x.endTime),M=c[C]??0,L=c[C+1]??M;if(m<E)return M;if(m<=y)return M+(L-M)*((m-E)/Math.max(.001,y-E))}return p}),f=Math.round(Math.max(o*.85,16)),g=ba(d,m=>{const p=Math.max(Math.min(o*1.35,36),18),v=m+f,C=Math.max(v-p,0);return`linear-gradient(90deg, #000 0px, #000 ${C}px, rgba(0,0,0,0.86) ${Math.max(C,v-p*.5)}px, transparent ${v}px, transparent 100%)`}),h=m=>u.map(p=>{const v=p.word?e5(p.word.text,r.wordColors,r.accentColor,{cjkMatchMode:"exact"}):r.secondaryColor;return S("span",{style:m?{color:v,WebkitTextFillColor:v}:{color:le(v,.56)},children:p.text},p.key)});return ee("span",{className:"relative inline-block overflow-visible whitespace-pre-wrap break-words",style:{fontFamily:i,fontSize:`clamp(${(.95*n).toFixed(3)}rem, ${(1.8*n).toFixed(3)}vw, ${(1.3*n).toFixed(3)}rem)`,fontWeight:a,lineHeight:1.3},children:[h(!1),S(tt.span,{"aria-hidden":!0,className:"pointer-events-none absolute block whitespace-pre-wrap",style:{left:-f,right:-f,top:-f,padding:f,WebkitMaskImage:g,maskImage:g,WebkitMaskSize:"100% 100%",maskSize:"100% 100%",WebkitMaskRepeat:"no-repeat",maskRepeat:"no-repeat"},children:S("span",{className:"block whitespace-pre-wrap break-words",children:h(!0)})})]})},A5=({currentTime:e,lines:t,showText:r,theme:n,subtitleTheme:o,isPlayerChromeHidden:a=!1,hideTranslationSubtitle:i=!1,showSubtitleTranslation:s=!0,subtitleContentMode:u,showHarmonySubtitle:l=!0,harmonySubtitleBackground:c=!0,subtitleFontScale:d=1})=>{const f=$(()=>l5(t),[t]),g=Je(E=>r&&l?g5(f,E):m5,[f,l,r]),h=g(e.get()),[m,p]=Ae(h),v=z(h.signature),C=Je(E=>{const y=g(E);v.current!==y.signature&&(v.current=y.signature,p(y))},[g]);ce(()=>{C(e.get())},[e,C]),Km(e,"change",C);const x=st(p5);return S(yn,{children:m.lines.length>0&&S(tt.div,{initial:{opacity:0,y:-12},animate:{opacity:1,y:0},exit:{opacity:0,y:-12},transition:{opacity:{duration:.2,ease:"easeOut"},y:{duration:.2,ease:"easeOut"}},className:"pointer-events-none absolute left-0 right-0 z-30 flex flex-col items-center gap-1.5 px-5 text-center",style:{top:x},children:ee("div",{className:`relative isolate flex max-w-full flex-col items-center gap-1.5 ${c?"px-4 py-2":""}`,children:[c&&S("div",{"aria-hidden":"true",className:"pointer-events-none absolute -inset-x-10 -inset-y-6 z-0 blur-2xl",style:{background:`radial-gradient(ellipse at center, ${le(n.backgroundColor,.7)} 0%, ${le(n.backgroundColor,.42)} 48%, transparent 78%)`,transform:"translateZ(0)",WebkitTransform:"translateZ(0)",WebkitBackfaceVisibility:"hidden"}}),m.lines.map(E=>{const y=i?null:c5(E.vocal,u,s);return ee(tt.div,{initial:{opacity:0,scale:.97},animate:{opacity:1,scale:1},exit:{opacity:0,scale:.97},className:"relative z-10 max-w-4xl overflow-visible whitespace-pre-wrap break-words",children:[S(y5,{vocal:E.vocal,currentTime:e,theme:o??n,subtitleFontScale:d}),y&&S(tt.div,{initial:{opacity:0,y:-4},animate:{opacity:.82,y:0},className:"mt-0.5",style:{color:(o??n).secondaryColor,fontFamily:ry(o??n),fontSize:`clamp(${(.72*d).toFixed(3)}rem, ${(1.2*d).toFixed(3)}vw, ${(.9*d).toFixed(3)}rem)`,fontWeight:P0(o??n,400),lineHeight:1.3},children:y})]},E.key)})]})},"visualizer-harmony-overlay")})},b5=A5;K(),K();var C5=e=>{if(e.config?.transparent)return null;const t=e.config?.mode??tr;return Vn(t).render(e)},Af=C5;function x5(e){const t=st(ml),[r,n]=Ae(!t),o=Je(()=>{n(!0),t?.(!0)},[t]),a=hl(o);return Ge.useEffect(()=>{if(r)return;const i=setTimeout(o,1e3);return()=>clearTimeout(i)},[r,o]),S(er.Provider,{value:a,children:S("div",{className:"absolute inset-0",style:{visibility:r?void 0:"hidden"},children:S(Af,{...e})})})}var bf=()=>null,E5={};K(),K();var _5=(e,t)=>{const r=(e.enter.delay??0)+e.enter.duration;return{leave:{...e.leave,delay:0,duration:r,easing:"linear"},enter:{...e.enter,delay:0,duration:r,easing:"linear"},progress:t}},Cf=(e,t,r)=>{const n=Math.min(1,Math.max(0,t.get()));if(n>=1)return e.playState==="paused"&&e.play(),null;let o=!0;const a=()=>{o=!1,s()},i=u=>{if(!o)return;const l=bl(u,n);if(l>=1){a(),e.finish();return}e.currentTime=l*r};e.pause();const s=t.on("change",i);return i(t.get()),()=>{o&&(a(),e.play())}},xf=()=>{},Ef=e=>e.map(t=>({...t,waits:!1})),w5=(e,t,r,n)=>{const o=e[e.length-1],a=o.leaving&&e.length>1?e.slice(0,-1):e,i=a[a.length-1];if(i.value===t)return r?i.waits&&!n?Ef(e):e:e.length===1&&!i.waits?e:[{...i,waits:!1}];const s={key:o.key+1,value:t,leaving:!1,comesIn:r,waits:r&&n};if(!r)return[s];const u=a.length>1?a[a.length-2]:null;return i.waits?u?u.value===t?[{...u,leaving:!1,waits:!1}]:[{...u,waits:s.waits},s]:[s]:u?.value===t?[{...u,leaving:!1,waits:!1},{...i,leaving:!0,waits:!1}]:[{...i,leaving:!0,waits:s.waits},s]},M5=(e,t)=>{const r=e[e.length-1];return r.key===t&&r.waits?Ef(e):e},N5=1e3,_f=(e,t,r)=>{const[n,o]=Ae(()=>[{key:0,value:e,leaving:!1,comesIn:!1,waits:!1}]),a=w5(n,e,t,r);a!==n&&o(a);const i=Je(u=>{o(l=>l.filter(c=>c.key!==u))},[]),s=Je(u=>{o(l=>M5(l,u))},[]);return[a,i,s]},wf=(e,t,r,n,o)=>{const a=z(null),i=z(null),[s]=Ae(()=>t.comesIn&&r?{...r.enter,progress:r.progress}:null),{key:u,leaving:l,waits:c}=t;_e(()=>{const g=e.current;if(!s||!g||typeof g.animate!="function")return;const{from:h,delay:m,duration:p,easing:v}=s,C=g.animate([{...h,offset:0}],{delay:m,duration:p,easing:v,fill:"backwards"});a.current=C;const x=o?.();return x&&C.finished.then(x,x),()=>{i.current?.(),C.cancel(),x?.()}},[e,s,o]);const d=c&&!l,f=!!s?.progress&&r?.progress===s?.progress;_e(()=>{const g=a.current;g&&(d?g.pause():f&&s?.progress?i.current??=Cf(g,s.progress,(s.delay??0)+s.duration)??xf:(i.current?.(),i.current=xf,g.playState==="paused"&&g.play()))},[s,d,f]),_e(()=>{if(!l)return;const g=e.current;if(!r||!g||typeof g.animate!="function"){n(u);return}if(c)return;const h=a.current;if(h?.playState==="running"||h?.playState==="paused"){try{h.commitStyles()}catch{}i.current?.(),h.cancel()}const{to:m,...p}=r.leave,v=g.animate([{...m,offset:1}],{...p,fill:"forwards"});v.onfinish=()=>n(u);const C=(p.delay??0)+p.duration,x=r.progress?Cf(v,r.progress,C):null,E=x?void 0:window.setTimeout(()=>n(u),C+N5),y=o?.();return()=>{window.clearTimeout(E),x?.(),v.cancel(),y?.()}},[e,l,c,r,n,u,o])},B5=1e3,Mf=(e,t)=>t&&!e?.transparent?e?.mode??tr:null,Nf=(e,t)=>Mf(e,!0)===t?e:{...e,mode:t,transparent:!1},k5=(e,t,r)=>{const n=Mf(e.config,t);if(n===null)return null;const o=r?Vn(n).song?.({...e,config:Nf(e.config,n)})??[]:[];return JSON.stringify([n,...o])},F5=e=>JSON.parse(e)[0],T5=e=>({...e,leave:{to:{opacity:1,filter:"none",transform:"none"},duration:(e.enter.delay??0)+e.enter.duration,easing:"linear"}}),O5=({background:e,inputs:t,now:r,transition:n,styleWaits:o,onLeft:a,onStart:i,render:s})=>{const u=z(null);wf(u,e,n,a);const{key:l,value:c,leaving:d}=e,f=d||o||c!==r,g=z(t),h=g.current,m=f?{...t,config:h.config,coverUrl:h.coverUrl,seed:h.seed,theme:h.theme}:t;_e(()=>{g.current=m});const p=e.waits&&!d,v=z(!1),C=z(o),x=z(!1),E=z(!1),y=Je(()=>{v.current&&x.current&&!C.current&&i(l)},[i,l]),M=$(()=>({claim:()=>{E.current=!0},drawn:()=>{x.current=!0,y()}}),[y]);if(_e(()=>{E.current||(x.current=!0)},[]),_e(()=>(v.current=p,C.current=o,y(),()=>{v.current=!1}),[p,o,y]),ce(()=>{if(!p)return;const B=window.setTimeout(()=>M.drawn(),B5);return()=>window.clearTimeout(B)},[p,M]),c===null)return null;const L=F5(c);return S("div",{ref:u,className:"absolute inset-0",inert:d,"data-visualizer-background":L,children:S(er.Provider,{value:M,children:S(dl.Provider,{value:e.waits&&!d,children:s({...m,config:Nf(m.config,L)})})})})},R5=({inputs:e,drawn:t,transition:r,waits:n,render:o})=>{const a=r!==null,i=k5(e,t,a),s=lo(i),[u,l,c]=_f(s,a,a),d=$(()=>r?T5(r):null,[r]),f=u.findIndex(h=>!h.leaving),g=f>=0&&u[f].value!==null;return S(be,{children:u.map((h,m)=>S(O5,{background:h,inputs:e,now:i,transition:h.leaving&&g&&m<f?d:r,styleWaits:n,onLeft:l,onStart:c,render:o},h.key))})},I5=R5,D5=!1,wi=kt(null),L5=({theme:e,audioPower:t,audioBands:r,sharedProps:n,renderBackground:o,transition:a=null,waits:i=!1})=>{const s=n?.staticMode??!1,u=n?.paused??!1;return ee(be,{children:[S(I5,{inputs:{config:n?.background,theme:e,isDaylight:n?.isDaylight??!1,coverUrl:kp(n?.coverUrl,1024)||void 0,audioPower:t,audioBands:r,seed:n?.seed,staticMode:s||(n?.backgroundStaticMode??!1),paused:u,blendMs:a?(a.enter.delay??0)+a.enter.duration:0,blendProgress:a?.progress},drawn:o,transition:a,waits:i,render:l=>S(x5,{...l})}),!n?.isPreviewMode&&!s&&D5&&S(E5,{paused:u})]})},P5=({entry:e,props:t,transition:r,waits:n,children:o})=>{const[a,i]=Ae(null),s=$(()=>({pointerArea:a}),[a]),u=!t.isPreviewMode&&!t.staticMode,l={theme:t.theme,isDaylight:t.isDaylight??!1,paused:t.paused??!1};return ee("div",{ref:i,className:"relative w-full h-full overflow-hidden",style:{opacity:t.visualizerOpacity??1},children:[S(L5,{theme:t.theme,audioPower:t.audioPower,audioBands:t.audioBands,sharedProps:e.background?{...t,background:e.background(t)}:t,renderBackground:e.background!==!1,transition:r,waits:n}),u&&S(bf,{slot:"player.stage.back",...l}),S(wi.Provider,{value:s,children:o}),u&&S(bf,{slot:"player.stage.front",...l,className:"absolute inset-0 pointer-events-none z-20"})]})},U5=P5;K(),K();var Mi=0,Bf=new Set,kf=()=>{Mi+=1;let e=!1;return()=>{if(e||(e=!0,Mi-=1,Mi>0))return;const t=[...Bf];Bf.clear(),t.forEach(r=>r())}},z5=1500,V5=kt(null),G5=(e,t)=>{const r=t!==null,[n,o,a]=_f(e,r,r),i=n[n.length-1],s=i.waits?i.key:null;return ce(()=>{if(s===null)return;const u=window.setTimeout(()=>a(s),z5);return()=>window.clearTimeout(u)},[s,a]),{styles:n,onLeft:o,onStart:a,waits:i.waits}},W5=({style:e,transition:t,onLeft:r,onStart:n,children:o})=>{const a=z(null);wf(a,e,t,r,kf);const{key:i,leaving:s}=e,u=st(wi),l=$(()=>u&&s?{...u,pointerArea:null}:u,[u,s]),c=e.waits&&!s,d=z(c);_e(()=>(d.current=c,()=>{d.current=!1}),[c]);const f=z(!1),g=$(()=>({claim:()=>{f.current=!0},drawn:()=>{d.current&&n(i)}}),[n,i]);return _e(()=>{!f.current&&d.current&&n(i)},[n,i]),S("div",{ref:a,className:"absolute inset-0",style:{pointerEvents:"none"},inert:s,"data-visualizer-style":e.value,children:S(wi.Provider,{value:l,children:S(er.Provider,{value:g,children:o})})})},H5=({styleSwitch:e,transition:t,renderStyle:r})=>{const{styles:n,onLeft:o,onStart:a}=e,i=st(V5);return S(be,{children:n.map(s=>S(W5,{style:s,transition:t,onLeft:o,onStart:a,children:i?i(s.value,r(s.value)):r(s.value)},s.key))})},Q5=H5,K5={leave:{to:{opacity:0,filter:"blur(8px)",transform:"scale(1.02)"},duration:360,easing:"cubic-bezier(0.4, 0, 1, 1)"},enter:{from:{opacity:0,filter:"blur(8px)",transform:"scale(1.02)"},delay:80,duration:520,easing:"cubic-bezier(0.16, 1, 0.3, 1)"}},Y5=K5,j5=({mode:e,animateStyleSwitch:t=!1,...r})=>{const n=lo(e),o=vn(n),a={...r,background:{...r.background,mode:r.background?.mode??tr}},i=vl(n,a,r.visualizerTunings),s=Jl("uiMicroMotion"),u=t&&!i.staticMode&&!s?Y5:null,l=u?i.songHandoff??null:null,c=l?.progress??null,d=$(()=>u&&c?_5(u,c):u,[u,c]),f=l||!i.songHandoff?i:{...i,songHandoff:null},g=Bm(l,i.seed,i.coverUrl),h=l?{...f,coverUrl:g,seed:l.seed,theme:l.theme}:g===f.coverUrl?f:{...f,coverUrl:g},m=G5(n,u),p=u!==null&&e!==n;_e(()=>p?kf():void 0,[p]);const v=C=>vn(C).render(C===n?f:vl(C,a,r.visualizerTunings));return ee(be,{children:[S(Ge.Suspense,{fallback:null,children:S(U5,{entry:o,props:h,transition:d,waits:m.waits,children:S(Q5,{styleSwitch:m,transition:u,renderStyle:v})})}),S(b5,{currentTime:i.currentTime,lines:i.lines,showText:i.showText??!0,theme:i.theme,subtitleTheme:i.subtitleTheme,isPlayerChromeHidden:i.isPlayerChromeHidden,hideTranslationSubtitle:i.hideTranslationSubtitle,showSubtitleTranslation:i.showSubtitleTranslation,subtitleContentMode:i.subtitleContentMode,showHarmonySubtitle:i.showHarmonySubtitle,harmonySubtitleBackground:i.harmonySubtitleBackground,subtitleFontScale:i.subtitleFontScale})]})},X5=j5;ie();var J5=e=>{const t=vn(e.visualizerMode);return t.background===!1||e.pageTransparent?!1:t.showsBackground?.(Sl(e))??!0},q5=e=>{const t=vn(e.visualizerMode),r=t.beatEffectOnScreen,n=r?Sl(e):null,o=r?(t.beatEffects??[]).filter(s=>r(s.id,n,!!e.pageTransparent)):t.beatEffects??[];if(!J5(e))return o;const a=e.visualizerBackgroundMode??tr,i=Vn(a).beatEffects??[];return i.length?[...o,...i]:o},Z5=e=>q5(e).filter(t=>w1(e.smartBeat,t)),$5=(e,t,r)=>{const n=t||!e.wordColors?.length,o=r||!e.lyricsIcons?.length;return n&&o?e:{...e,...n?{}:{wordColors:[]},...o?{}:{lyricsIcons:[]}}};return ve(Yu)})();/* @license twgl.js 7.0.0 Copyright (c) 2015, Gregg Tavares All Rights Reserved.
Available via the MIT license.
see: http://github.com/greggman/twgl.js for details *//*! Bundled license information:

lucide-react/dist/esm/shared/src/utils/toKebabCase.mjs:
lucide-react/dist/esm/shared/src/utils/toLucideIconData.mjs:
lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs:
lucide-react/dist/esm/shared/src/utils/toPascalCase.mjs:
lucide-react/dist/esm/shared/src/utils/mergeClasses.mjs:
lucide-react/dist/esm/shared/src/build/defaultAttributes.mjs:
lucide-react/dist/esm/shared/src/build/buildLucideIconNode.mjs:
lucide-react/dist/esm/shared/src/build/buildLucideIconForReact.mjs:
lucide-react/dist/esm/shared/src/utils/hasA11yProp.mjs:
lucide-react/dist/esm/context.mjs:
lucide-react/dist/esm/Icon.mjs:
lucide-react/dist/esm/createLucideIcon.mjs:
lucide-react/dist/esm/icons/moon.mjs:
lucide-react/dist/esm/icons/cloud-rain.mjs:
lucide-react/dist/esm/icons/heart.mjs:
lucide-react/dist/esm/icons/leaf.mjs:
lucide-react/dist/esm/icons/sparkles.mjs:
lucide-react/dist/esm/icons/sun.mjs:
lucide-react/dist/esm/icons/flame.mjs:
lucide-react/dist/esm/icons/clock.mjs:
lucide-react/dist/esm/icons/eighth-notes.mjs:
lucide-react/dist/esm/icons/music.mjs:
lucide-react/dist/esm/icons/star.mjs:
  (**
   * @license lucide-react v1.73.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/return typeof ze>"u"?null:ze}function Of(ze,hr){try{return hr()}catch(Tr){return typeof console<"u"&&console.warn&&console.warn("[dsh-music] "+ze+" bundle unavailable:",Tr&&Tr.message),null}}return{setFrameScheduler:function(ze){mr=ze},backgrounds:Of("backgrounds",Tf)}}});
