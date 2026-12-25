window.__ModuleLoader__.load({id:"dsh-music-panel",chunk:"client.backgrounds.js",deps:[],factory:function(U2){"use strict";var Jt=null;function je(Ie){return Jt?Jt.request(Ie):window.requestAnimationFrame(Ie)}function tt(Ie){Jt?Jt.cancel(Ie):window.cancelAnimationFrame(Ie)}function Tu(){var Ie=(()=>{var qt=Object.defineProperty,pr=Object.getOwnPropertyDescriptor,Ba=Object.getOwnPropertyNames,Ru=Object.prototype.hasOwnProperty,W=(e,t,r)=>function(){if(r)throw r[0];try{return e&&(t=(0,e[Ba(e)[0]])(e=0)),t}catch(o){throw r=[o],o}},he=(e,t)=>{for(var r in t)qt(e,r,{get:t[r],enumerable:!0})},Iu=(e,t,r,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of Ba(t))!Ru.call(e,o)&&o!==r&&qt(e,o,{get:()=>t[o],enumerable:!(n=pr(t,o))||n.enumerable});return e},pe=e=>Iu(qt({},"__esModule",{value:!0}),e),rt,fn,dn,xe,gn,vr,mn,Le,hn,ka,Zt,pn,vn,Ta,Sn,yn,Oa,An,Sr,Ra,bn,yr,Ia,La,Fa,xn,wn,_n,Mn,$,Ar,Et,Bt,$t,br,Ue,ie=W({"folia/src/types.ts"(){rt={enableWordRotation:!0,breathingFloatMultiplier:1,useLegacyLayout:!1,wordSpacing:.7,avoidOverlap:!1},fn={render:{scale:"global",antialias:"global"},fontScale:1.12,widthRatio:.72,motionAmount:1,glowIntensity:1,beamIntensity:0},dn={showGuideLines:!0,useSemanticLayout:!0,staggerMin:20,staggerMax:100,avoidOverlap:!1},xe={render:{scale:"global",antialias:"global"},hidePrintSymbols:!1,disableGeometricBackground:!0,backgroundObjectOpacity:.5,textHoldRatio:1,cameraTrackingMode:"smooth",cameraSpeed:1,glowIntensity:1,heroScale:1},gn={focusScaleRatio:.65,radiusScale:1,ellipseTiltDeg:45,showAxisLine:!0,letterSpacingOffset:0,positionX:0,positionY:0,showTranslation:!1,translationScale:1,translationLetterSpacingOffset:0},vr={showEmoMessages:!0,emojiPackSource:"builtin",avatarSource:"cover"},mn={splitProbability:.75,tiltStyleProbability:.35,colorScheme:"default"},Le={render:{scale:"global",antialias:"global"},arcRadius:.42,arcAngleDeg:100,wheelCenterX:0,wheelCenterY:.5,tickSnappiness:2,activeScale:1.25,showGearDecor:"subtle",showCenterGradient:!0,showCoverOnWatchFace:!1,enableLineGlow:!1,mirrorLayout:!1,tiltDeg:0,tiltAxisDeg:0,parallaxDepth:1,hubView:!1,hubViewHeight:1.4,hubViewBack:1.2},hn={render:{scale:"global",antialias:"global"},cameraIntensity:1,typographyMotion:1,mgDensity:1,showOnlyText:!1,showGuide:!0,showBackgroundMg:!0,showFixedGeo:!0,showGiantDecorativeText:!0,showBackgroundDecor:!0,enableTransitions:!0,outerFrameMode:"full",textureResolution:1.5,postProcessEnabled:!1,postProcessGrain:.2,postProcessContrast:0,postProcessRgbShift:0,postProcessHalftone:0,postProcessVignette:.85,postProcessLensDistortion:.3,postProcessLensDispersion:.6},ka=16,Zt={align:"free",verticalAlign:"bottom",scale:.7,opacity:1},pn={render:{scale:"global",antialias:"global"},cameraIntensity:1,glyphMotion:1,wholeLineLyrics:!1,glyphSettleStretch:.5,depthOfField:1,depthPan:1,glyphDepth:1,colorMode:"duo",showBlocks:!0,showDecor:!0,showCornerMarks:!0,textInversion:!0,layerImages:[],layerImageDepth:"back",layerImageFrequency:.6,enableTransitions:!0,textureResolution:1.5,postProcessEnabled:!0,postProcessTextureCompression:!1,postProcessGrain:.2,postProcessContrast:0,postProcessRgbShift:0,postProcessVignette:.85,postProcessLensDistortion:.3},vn={render:{scale:"global",antialias:"global"},lightIntensity:1,audioResponse:1,fogDensity:1,darkField:.75,moteAmount:1,bloom:1,textBloom:1,unlitOpacity:.22,windowNeighbors:2,decay:1,echo:1,fogOctaves:5,lineArt:!0,frontBokeh:!0,trails:!0,hideTrails:!1,seamlessTransitions:!0,overlayFrame:!0,textOnly:!1,keywordColors:!0,themeIcons:!0,themeColorMix:.3,renderQuality:"full"},Ta={enabled:!0,mode:"clouds",strands:!0,blobs:!0,ribbons:!0,rings:!0},Sn=96,yn=1536,Oa=24,An=4,Sr=48,Ra=2,bn=1,yr=4,Ia=1,La=.65,Fa=1.6,xn=La,wn=Fa,_n=.1,Mn=1.5,$={render:{scale:"global",antialias:"global"},cameraSpeed:1,motionAmount:1,audioReactivity:1,geometryVisibility:Ta,particleDensity:576,particleScale:1,particleGlowEnabled:!0,particleGlowIntensity:.65,showParticles:!0,backgroundParticleCircumference:28,backgroundParticleRadial:2,glowEnabled:!0,glowIntensity:1,soulEnabled:!0,soulIntensity:1,soulActiveEnabled:!1,gradientEnabled:!1,gradientIntensity:1,keywordColoringEnabled:!0},Ar=["auto","always","hidden"],Et={backgroundSource:"cover-derived",backgroundLayout:"full-overlay",backgroundBlurPx:6,backgroundOverlayOpacity:.74,backgroundGrayscale:0,backgroundSaturation:1.05,backgroundWash:.34,backgroundHalfPaneOffsetX:0,backgroundWashColorMode:"theme",backgroundWashCustomColor:"#8fb7ff",backgroundDriftEnabled:!0,backgroundDriftStrength:.5,backgroundStreaksEnabled:!0},Bt={imageSource:"cover-derived",effect:"dithering",ditheringType:"8x8",size:3,colorSteps:4,originalColors:!1,inverted:!1,flutedGlassSize:.5,flutedGlassDistortion:.5,flutedGlassBlur:.08,paperTextureContrast:.32,paperTextureRoughness:.42,paperTextureFiber:.3,halftoneDotsSize:.5,halftoneDotsRadius:1.25,halftoneDotsContrast:.4,halftoneDotsOriginalColors:!1,halftoneDotsInverted:!1,lensDistortionSpread:.45,lensDistortionBulge:.3,lensDistortionDispersion:.65,overlayEnabled:!0,overlayOpacity:.35},$t={displayMode:"both",colorSource:"cover-theme",dynamicOnlyInPlayer:!0,enhancedBeatResponse:!0,ditheringSpeed:.1,ditheringAudioSpeed:1.2,ditheringSize:2.5,ditheringOpacity:.55,meshSpeed:.3,meshAudioSpeed:2,meshDistortion:.8,meshSwirl:.1,overlayEnabled:!0,overlayOpacity:.35},br={blank:!1},Ue={render:{scale:"global",antialias:"global"},keywordColoringEnabled:!0,showDescription:!0,descriptionVisibility:"auto",showAudioVisualization:!0,audioStyle:"bar",fontScale:1.2,portraitSource:"cover",portraitOffsetX:0,portraitStyle:"square",showPortraitDragHanger:!0,portraitHangerVisibility:"auto",mirrorLayout:!1,customDescription:""}}}),xr,Pa,Da,we,Fe=W({"folia/src/utils/lyricRenderQuality.ts"(){xr=[.5,.75,1,1.5,2],Pa={scale:"global",antialias:"global"},Da=e=>xr.includes(e),we=e=>{const t=e&&typeof e=="object"?e:{};return{scale:Da(t.scale)?t.scale:"global",antialias:t.antialias==="on"||t.antialias==="off"?t.antialias:"global"}}}}),C,L,ce,P,ve,de=W({"folia/src/components/visualizer/tuningDefinition.ts"(){C=(e,t,r)=>r===void 0?{type:"number",min:e,max:t}:{type:"number",min:e,max:t,step:r},L={type:"boolean"},ce=e=>({type:"choice",options:e}),P=(e,t,r,n)=>typeof e=="number"&&Number.isFinite(e)?Math.min(n,Math.max(r,e)):t,ve=e=>({...e,read:t=>t?.[e.mode]??e.defaults})}}),Ua={};he(Ua,{default:()=>Va});var Va,Lu=W({"folia/src/components/visualizer/cadenza/tuning.ts"(){ie(),Fe(),de(),Va=ve({mode:"cadenza",defaults:fn,settingsKey:"cadenzaTuning",settingsSetterKey:"handleSetCadenzaTuning",settingsResetterKey:"handleResetCadenzaTuning",storage:{key:"cadenza_tuning",olderKeys:["cadenze_tuning"],read:e=>({...fn,...e,beamIntensity:0,render:we(e.render)}),merge:(e,t)=>({...e,...t,beamIntensity:0,render:we(t.render??e.render)}),resetNotice:"notifications.cadenzaReset",reset:(e,t)=>({...e,render:t.render})},apply:(e,t)=>({...e,cadenzaTuning:t})})}}),za,kt,Ga=W({"folia/src/i18n/config.ts"(){za={language:"zh",t:(e,t)=>typeof t=="string"?t:e,changeLanguage:async()=>{}},kt=za}}),wr,Wa=W({"folia/src/stores/useStatusMessageStore.ts"(){wr=e=>{}}}),er,Tt,Ha=W({"folia/src/stores/useVisualizerAssetStore.ts"(){er={cappellaAvatars:[],cappellaEmoji:[],cappellaEmojiPack:null,cappellaCustomAvatarImages:[],cappellaCustomEmojiImages:[],isLoadingCappellaCustomAvatarPack:!1,isLoadingCappellaCustomEmojiPack:!1,monetPortraitImage:null,isLoadingMonetPortraitImage:!1,storedMonetPortraitImage:null,temperaLayerImageAssets:[]},Tt=e=>{const t=typeof window<"u"?window.__mpVisualizerAssets:null,r=t?{...er,...t}:er;return typeof e=="function"?e(r):r},Tt.setState=e=>{Object.assign(er,e)},Tt.getState=()=>er}}),Qa,Fu=W({"src/folia-adapters/components/visualizer/cappella/customPacks.ts"(){Qa=()=>({})}}),Ka={};he(Ka,{default:()=>Ya,resolveStoredCappellaTuning:()=>Nn});var Cn,Nn,En,Ya,Pu=W({"folia/src/components/visualizer/cappella/tuning.ts"(){Ga(),Wa(),Ha(),ie(),de(),Fu(),Cn=e=>e==="builtin"||e==="color"||e==="cover"||e==="custom"?e:vr.avatarSource,Nn=e=>({showEmoMessages:e.showEmoMessages??vr.showEmoMessages,emojiPackSource:e.emojiPackSource==="custom"?"custom":"builtin",avatarSource:Cn(e.avatarSource)}),En=e=>e.emojiPackSource==="custom"&&Tt.getState().storedCappellaEmojiPack.length===0,Ya=ve({mode:"cappella",defaults:vr,modKeys:{showEmoMessages:L,avatarSource:ce(["cover","builtin","color"])},settingsKey:"cappellaTuning",settingsSetterKey:"handleSetCappellaTuning",settingsResetterKey:"handleResetCappellaTuning",storage:{key:"cappella_tuning",read:Nn,merge:(e,t)=>({showEmoMessages:t.showEmoMessages??e.showEmoMessages,emojiPackSource:En(t)?"builtin":t.emojiPackSource??e.emojiPackSource,avatarSource:Cn(t.avatarSource??e.avatarSource)}),onChange:e=>{En(e)&&wr({type:"info",text:kt.t("notifications.uploadEmojiFirst")})},resetNotice:"notifications.cappellaReset",actions:Qa},apply:(e,t)=>({...e,cappellaTuning:t})})}}),ja={};he(ja,{CLADDAGH_POSITION_LIMIT_PERCENT:()=>nt,default:()=>$a});var ht,Xa,Ja,qa,Bn,nt,kn,Za,Tn,$a,Du=W({"folia/src/components/visualizer/claddagh/tuning.ts"(){ie(),de(),ht=(e,t)=>(r,n)=>{const o=typeof r=="number"?r:parseFloat(r);return Number.isFinite(o)?Math.min(t,Math.max(e,o)):n},Xa=ht(0,1.5),Ja=ht(.5,1.5),qa=ht(0,60),Bn=ht(-5,20),nt=40,kn=ht(-nt,nt),Za=ht(.5,2),Tn=(e,t)=>({focusScaleRatio:Xa(e.focusScaleRatio??t.focusScaleRatio,t.focusScaleRatio),radiusScale:Ja(e.radiusScale??t.radiusScale,t.radiusScale),ellipseTiltDeg:qa(e.ellipseTiltDeg??t.ellipseTiltDeg,t.ellipseTiltDeg),showAxisLine:typeof e.showAxisLine=="boolean"?e.showAxisLine:t.showAxisLine,letterSpacingOffset:Bn(e.letterSpacingOffset??t.letterSpacingOffset,t.letterSpacingOffset),positionX:kn(e.positionX??t.positionX,t.positionX??0),positionY:kn(e.positionY??t.positionY,t.positionY??0),showTranslation:typeof e.showTranslation=="boolean"?e.showTranslation:t.showTranslation??!1,translationScale:Za(e.translationScale??t.translationScale,t.translationScale??1),translationLetterSpacingOffset:Bn(e.translationLetterSpacingOffset??t.translationLetterSpacingOffset,t.translationLetterSpacingOffset??0)}),$a=ve({mode:"claddagh",defaults:gn,modKeys:{focusScaleRatio:C(0,1.5),radiusScale:C(.5,1.5),ellipseTiltDeg:C(0,60),showAxisLine:L,letterSpacingOffset:C(-5,20),positionX:C(-nt,nt),positionY:C(-nt,nt),showTranslation:L,translationScale:C(.5,2),translationLetterSpacingOffset:C(-5,20)},settingsKey:"claddaghTuning",settingsSetterKey:"handleSetCladdaghTuning",settingsResetterKey:"handleResetCladdaghTuning",storage:{key:"claddagh_tuning",read:e=>Tn(e,gn),merge:(e,t)=>Tn(t,e),resetNotice:"notifications.claddaghReset"},apply:(e,t)=>({...e,claddaghTuning:t})})}}),ei={};he(ei,{default:()=>ti});var tr,rr,ti,Uu=W({"folia/src/components/visualizer/classic/tuning.ts"(){ie(),de(),tr=(e,t)=>Number.isFinite(e)?Math.min(2,Math.max(0,e)):t,rr=rt.wordSpacing??.7,ti=ve({mode:"classic",defaults:rt,modKeys:{enableWordRotation:L,useLegacyLayout:L,breathingFloatMultiplier:C(0,2),wordSpacing:C(0,2),avoidOverlap:L},settingsKey:"classicTuning",settingsSetterKey:"handleSetClassicTuning",settingsResetterKey:"handleResetClassicTuning",storage:{key:"classic_tuning",read:e=>({enableWordRotation:e.enableWordRotation??rt.enableWordRotation,breathingFloatMultiplier:tr(e.breathingFloatMultiplier??rt.breathingFloatMultiplier,rt.breathingFloatMultiplier),useLegacyLayout:e.useLegacyLayout??rt.useLegacyLayout,wordSpacing:tr(e.wordSpacing??rr,rr),avoidOverlap:e.avoidOverlap??rt.avoidOverlap}),merge:(e,t)=>({enableWordRotation:t.enableWordRotation??e.enableWordRotation,breathingFloatMultiplier:tr(t.breathingFloatMultiplier??e.breathingFloatMultiplier,e.breathingFloatMultiplier),useLegacyLayout:t.useLegacyLayout??e.useLegacyLayout,wordSpacing:tr(t.wordSpacing??e.wordSpacing??rr,e.wordSpacing??rr),avoidOverlap:t.avoidOverlap??e.avoidOverlap}),resetNotice:"notifications.classicReset"},apply:(e,t)=>({...e,classicTuning:t})})}}),Vu,zu=W({"folia/src/components/visualizer/diorama/cameraPath.ts"(){ie(),Vu=Math.PI/180}}),ri,ni,oi,Gu,ai,ii,Wu=W({"folia/src/components/visualizer/diorama/dioramaMoteField.ts"(){ie(),zu(),ri=2,ni=5,oi=ri+ni+1,Gu=oi*Sr*yr,ai=e=>Math.round(Math.min(Sr,Math.max(An,Number.isFinite(e)?e:$.backgroundParticleCircumference))),ii=e=>Math.round(Math.min(yr,Math.max(bn,Number.isFinite(e)?e:$.backgroundParticleRadial)))}}),si={};he(si,{default:()=>li,resolveStoredDioramaTuning:()=>_r});var _r,li,Hu=W({"folia/src/components/visualizer/diorama/tuning.ts"(){ie(),Fe(),de(),Wu(),_r=e=>({cameraSpeed:Math.min(1.85,Math.max(.55,e.cameraSpeed??$.cameraSpeed)),motionAmount:Math.min(1.6,Math.max(.4,e.motionAmount??$.motionAmount)),audioReactivity:Math.min(1.5,Math.max(0,e.audioReactivity??$.audioReactivity)),geometryVisibility:{enabled:e.geometryVisibility?.enabled??$.geometryVisibility.enabled,mode:e.geometryVisibility?.mode??$.geometryVisibility.mode,strands:e.geometryVisibility?.strands??$.geometryVisibility.strands,blobs:e.geometryVisibility?.blobs??$.geometryVisibility.blobs,ribbons:e.geometryVisibility?.ribbons??$.geometryVisibility.ribbons,rings:e.geometryVisibility?.rings??$.geometryVisibility.rings},particleDensity:Math.round(Math.min(yn,Math.max(Sn,e.particleDensity??$.particleDensity))),particleScale:Math.min(wn,Math.max(xn,e.particleScale??$.particleScale)),particleGlowEnabled:e.particleGlowEnabled??$.particleGlowEnabled,particleGlowIntensity:Math.min(Mn,Math.max(_n,e.particleGlowIntensity??$.particleGlowIntensity)),showParticles:e.showParticles??$.showParticles,backgroundParticleCircumference:ai(e.backgroundParticleCircumference??$.backgroundParticleCircumference),backgroundParticleRadial:ii(e.backgroundParticleRadial??$.backgroundParticleRadial),glowEnabled:e.glowEnabled??$.glowEnabled,glowIntensity:Math.min(1.5,Math.max(.1,e.glowIntensity??$.glowIntensity)),soulEnabled:e.soulEnabled??$.soulEnabled,soulIntensity:Math.min(1.5,Math.max(.1,e.soulIntensity??$.soulIntensity)),soulActiveEnabled:e.soulActiveEnabled??$.soulActiveEnabled,gradientEnabled:e.gradientEnabled??$.gradientEnabled,gradientIntensity:Math.min(1.5,Math.max(.1,e.gradientIntensity??$.gradientIntensity)),keywordColoringEnabled:e.keywordColoringEnabled??$.keywordColoringEnabled,render:we(e.render)}),li=ve({mode:"diorama",defaults:$,modKeys:{cameraSpeed:C(.55,1.85),motionAmount:C(.4,1.6),audioReactivity:C(0,1.5),particleDensity:C(Sn,yn,Oa),particleScale:C(xn,wn),particleGlowEnabled:L,particleGlowIntensity:C(_n,Mn),showParticles:L,backgroundParticleCircumference:C(An,Sr,Ra),backgroundParticleRadial:C(bn,yr,Ia),glowEnabled:L,glowIntensity:C(.1,1.5),soulEnabled:L,soulIntensity:C(.1,1.5),soulActiveEnabled:L,gradientEnabled:L,gradientIntensity:C(.1,1.5),keywordColoringEnabled:L},settingsKey:"dioramaTuning",settingsSetterKey:"handleSetDioramaTuning",settingsResetterKey:"handleResetDioramaTuning",storage:{key:"diorama_tuning",read:_r,merge:(e,t)=>_r({...e,...t,geometryVisibility:t.geometryVisibility?{...e.geometryVisibility,...t.geometryVisibility}:e.geometryVisibility}),resetNotice:"notifications.dioramaReset"},apply:(e,t)=>({...e,dioramaTuning:t})})}}),ci={};he(ci,{default:()=>ui});var Ot,On,Rn,In,Ln,Fn,Pn,ui,Qu=W({"folia/src/components/visualizer/fume/tuning.ts"(){ie(),Fe(),de(),Ot=(e,t)=>(r,n)=>Number.isFinite(r)?Math.min(t,Math.max(e,r)):n,On=Ot(.55,1.85),Rn=Ot(0,1.8),In=Ot(0,1),Ln=Ot(.82,1.32),Fn=Ot(0,1),Pn=e=>e==="stepped"||e==="smooth"?e:xe.cameraTrackingMode,ui=ve({mode:"fume",defaults:xe,modKeys:{hidePrintSymbols:L,disableGeometricBackground:L,backgroundObjectOpacity:C(0,1),textHoldRatio:C(0,1),cameraSpeed:C(.55,1.85),cameraTrackingMode:ce(["stepped","smooth"]),glowIntensity:C(0,1.8),heroScale:C(.82,1.32)},settingsKey:"fumeTuning",settingsSetterKey:"handleSetFumeTuning",settingsResetterKey:"handleResetFumeTuning",storage:{key:"fume_tuning",read:e=>{const t=e.textHoldStyle==="dimmed"?.5:xe.textHoldRatio;return{hidePrintSymbols:e.hidePrintSymbols??xe.hidePrintSymbols,disableGeometricBackground:e.disableGeometricBackground??xe.disableGeometricBackground,backgroundObjectOpacity:In(e.backgroundObjectOpacity??xe.backgroundObjectOpacity,xe.backgroundObjectOpacity),textHoldRatio:Fn(e.textHoldRatio??t,xe.textHoldRatio),cameraTrackingMode:Pn(e.cameraTrackingMode),cameraSpeed:On(e.cameraSpeed??xe.cameraSpeed,xe.cameraSpeed),glowIntensity:Rn(e.glowIntensity??xe.glowIntensity,xe.glowIntensity),heroScale:Ln(e.heroScale??xe.heroScale,xe.heroScale),render:we(e.render)}},merge:(e,t)=>({hidePrintSymbols:t.hidePrintSymbols??e.hidePrintSymbols,disableGeometricBackground:t.disableGeometricBackground??e.disableGeometricBackground,backgroundObjectOpacity:In(t.backgroundObjectOpacity??e.backgroundObjectOpacity,e.backgroundObjectOpacity),textHoldRatio:Fn(t.textHoldRatio??e.textHoldRatio,e.textHoldRatio),cameraTrackingMode:Pn(t.cameraTrackingMode??e.cameraTrackingMode),cameraSpeed:On(t.cameraSpeed??e.cameraSpeed,e.cameraSpeed),glowIntensity:Rn(t.glowIntensity??e.glowIntensity,e.glowIntensity),heroScale:Ln(t.heroScale??e.heroScale,e.heroScale),render:we(t.render??e.render)}),resetNotice:"notifications.fumeReset"},apply:(e,t)=>({...e,fumeTuning:t})})}}),Ku=W({"folia/src/components/visualizer/pixi/pixiTextureBudget.ts"(){}}),Mr,fi=W({"folia/src/components/visualizer/hanabi/types.ts"(){Mr={render:{scale:"global",antialias:"global"},colorMode:"mixed",sparkAmount:1,ornamentAmount:1,textMotion:1,blockOpacity:1,riseSpeed:1,spin:1,ambient:1,glow:1,bloom:.8,chorusBloom:1.3,launches:!0,overlayFrame:!0,textOnly:!1,sky:.85,collage:1,renderQuality:"full"}}}),di,gi,Dn,Yu=W({"folia/src/components/visualizer/hanabi/hanabiTuning.ts"(){Fe(),Ku(),de(),fi(),di=["theme","vivid","mixed"],gi=["full","balanced","low"],Dn=e=>{const t={...Mr,...e&&typeof e=="object"?e:{}},r=Mr;return{render:we(t.render),colorMode:di.includes(t.colorMode)?t.colorMode:r.colorMode,sparkAmount:P(t.sparkAmount,r.sparkAmount,0,2),ornamentAmount:P(t.ornamentAmount,r.ornamentAmount,0,2),textMotion:P(t.textMotion,r.textMotion,0,2),blockOpacity:P(t.blockOpacity,r.blockOpacity,0,1),riseSpeed:P(t.riseSpeed,r.riseSpeed,0,2),spin:P(t.spin,r.spin,0,2),ambient:P(t.ambient,r.ambient,0,2),glow:P(t.glow,r.glow,0,2),bloom:P(t.bloom,r.bloom,0,2),chorusBloom:P(t.chorusBloom,r.chorusBloom,0,2),launches:t.launches!==!1,overlayFrame:t.overlayFrame!==!1,textOnly:t.textOnly===!0,sky:P(t.sky,r.sky,0,1),collage:P(t.collage,r.collage,0,2),renderQuality:gi.includes(t.renderQuality)?t.renderQuality:r.renderQuality}}}}),mi={};he(mi,{default:()=>hi});var hi,ju=W({"folia/src/components/visualizer/hanabi/tuning.ts"(){de(),Yu(),fi(),hi=ve({mode:"hanabi",defaults:Mr,modKeys:{colorMode:ce(["theme","vivid","mixed"]),sparkAmount:C(0,2),ornamentAmount:C(0,2),textMotion:C(0,2),blockOpacity:C(0,1),riseSpeed:C(0,2),spin:C(0,2),ambient:C(0,2),glow:C(0,2),bloom:C(0,2),chorusBloom:C(0,2),launches:L,overlayFrame:L,textOnly:L,sky:C(0,1),collage:C(0,2)},settingsKey:"hanabiTuning",settingsSetterKey:"handleSetHanabiTuning",settingsResetterKey:"handleResetHanabiTuning",storage:{key:"hanabi_tuning",read:Dn,merge:(e,t)=>Dn({...e,...t}),resetNotice:"notifications.hanabiReset"}})}}),ke,We,pi,Un,Xu=W({"folia/src/utils/lumiereTuning.ts"(){ie(),Fe(),ke=(e,t,r,n)=>typeof e=="number"&&Number.isFinite(e)?Math.min(n,Math.max(r,e)):t,We=(e,t)=>typeof e=="boolean"?e:t,pi=["full","balanced","low"],Un=e=>{const t=e&&typeof e=="object"?e:{},r=vn,n=ke(t.fogOctaves,r.fogOctaves,2,6);return{render:we(t.render),lightIntensity:ke(t.lightIntensity,r.lightIntensity,.3,2),audioResponse:ke(t.audioResponse,r.audioResponse,0,2),fogDensity:ke(t.fogDensity,r.fogDensity,0,2),darkField:ke(t.darkField,r.darkField,0,1),moteAmount:ke(t.moteAmount,r.moteAmount,0,2),bloom:ke(t.bloom,r.bloom,0,2),textBloom:ke(t.textBloom,r.textBloom,0,2),unlitOpacity:ke(t.unlitOpacity,r.unlitOpacity,.05,.6),windowNeighbors:t.windowNeighbors===1||t.windowNeighbors===2?t.windowNeighbors:r.windowNeighbors,decay:ke(t.decay,r.decay,0,2),echo:ke(t.echo,r.echo,0,2),fogOctaves:Math.round(n),lineArt:We(t.lineArt,r.lineArt),frontBokeh:We(t.frontBokeh,r.frontBokeh),trails:We(t.trails,r.trails),hideTrails:We(t.hideTrails,r.hideTrails),seamlessTransitions:We(t.seamlessTransitions,r.seamlessTransitions),overlayFrame:We(t.overlayFrame,r.overlayFrame),textOnly:We(t.textOnly,r.textOnly),keywordColors:We(t.keywordColors,r.keywordColors),themeIcons:We(t.themeIcons,r.themeIcons),themeColorMix:ke(t.themeColorMix,r.themeColorMix,0,1),renderQuality:pi.includes(t.renderQuality)?t.renderQuality:r.renderQuality}}}}),vi={};he(vi,{default:()=>Si});var Si,Ju=W({"folia/src/components/visualizer/lumiere/tuning.ts"(){ie(),Xu(),de(),Si=ve({mode:"lumiere",defaults:vn,modKeys:{lightIntensity:C(.3,2),audioResponse:C(0,2),fogDensity:C(0,2),darkField:C(0,1),moteAmount:C(0,2),bloom:C(0,2),textBloom:C(0,2),unlitOpacity:C(.05,.6),windowNeighbors:C(1,2,1),decay:C(0,2),echo:C(0,2),lineArt:L,frontBokeh:L,trails:L,hideTrails:L,seamlessTransitions:L,overlayFrame:L,textOnly:L,keywordColors:L,themeIcons:L,themeColorMix:C(0,1)},settingsKey:"lumiereTuning",settingsSetterKey:"handleSetLumiereTuning",settingsResetterKey:"handleResetLumiereTuning",storage:{key:"lumiere_tuning",read:Un,merge:(e,t)=>Un({...e,...t}),resetNotice:"notifications.lumiereReset"},apply:(e,t)=>({...e,lumiereTuning:t})})}}),qu=W({"folia/src/components/visualizer/visualizerSeedHash.ts"(){}}),Cr,Vn,zn,Gn,Wn,Hn,Te,nr,yi,Ai,ot,Qn,Nr,bi,Kn,or,Yn,Er,xi=W({"folia/src/components/visualizer/machi/types.ts"(){Cr=["konbini","station","kowloon"],Vn=["auto","day","dusk","night"],zn=["auto","clear","rain","snow","fog"],Gn=["default","custom"],Wn=["center","lyrics","manual"],Hn={azimuth:{min:-75,max:75},elevation:{min:-12,max:40},zoom:{min:.5,max:2.8},panX:{min:-5,max:5},panZ:{min:-5,max:5}},Te={aperture:{min:1.4,max:16},dof:{min:0,max:2},dofRange:{min:.3,max:3},tiltShift:{min:0,max:1},focusOffset:{min:-10,max:10}},nr={min:.25,max:3},yi=[1,.75,.5],Ai=["off","fxaa","smaa","ssaa"],ot="global",Qn=["off","low","high"],Nr=2,bi={high:{renderScale:ot,antialias:ot,shadows:"high",reflections:"high",glow:!0},balanced:{renderScale:ot,antialias:"fxaa",shadows:"low",reflections:"low",glow:!0},low:{renderScale:.75,antialias:"off",shadows:"off",reflections:"off",glow:!1}},Kn={...bi.high,adaptive:!0,revision:Nr},or={azimuth:0,elevation:0,zoom:1,panX:0,panZ:0},Yn={konbini:or,station:or,kowloon:or},Er={scene:"auto",timeOfDay:"auto",weather:"auto",camera:"default",views:Yn,motion:!1,motionSpeed:1,aperture:8,dof:1,dofRange:1,tiltShift:.3,focus:"center",focusOffset:0,simulatedBeat:!0,quality:Kn}}}),wi,_i,Mi,Ci,jn,Zu=W({"folia/src/components/visualizer/machi/machiTuning.ts"(){de(),qu(),xi(),wi=["auto",...Cr],_i=e=>{const t=e&&typeof e=="object"?e:{},r=n=>P(t[n],or[n],Hn[n].min,Hn[n].max);return{azimuth:r("azimuth"),elevation:r("elevation"),zoom:r("zoom"),panX:r("panX"),panZ:r("panZ")}},Mi=(e,t)=>{const r=e&&typeof e=="object"?e:null;return!r&&t===void 0?Yn:Object.fromEntries(Cr.map(n=>[n,_i(r?r[n]:t)]))},Ci=e=>{const t=e&&typeof e=="object"?e:{},r=Kn,n=(a,i,s)=>a.includes(i)?i:s,o=t.revision!==Nr;return{renderScale:o&&t.renderScale===1?ot:n([ot,...yi],t.renderScale,r.renderScale),antialias:o&&t.antialias==="smaa"?ot:n([ot,...Ai],t.antialias,r.antialias),shadows:n(Qn,t.shadows,r.shadows),reflections:n(Qn,t.reflections,r.reflections),glow:typeof t.glow=="boolean"?t.glow:r.glow,adaptive:typeof t.adaptive=="boolean"?t.adaptive:r.adaptive,revision:Nr}},jn=e=>{const t=e&&typeof e=="object"?e:{},r={...Er,...t},n=Er,o=a=>P(r[a],n[a],Te[a].min,Te[a].max);return{scene:wi.includes(r.scene)?r.scene:n.scene,timeOfDay:Vn.includes(r.timeOfDay)?r.timeOfDay:n.timeOfDay,weather:zn.includes(r.weather)?r.weather:n.weather,camera:Gn.includes(r.camera)?r.camera:n.camera,views:Mi(t.views,t.view),motion:typeof r.motion=="boolean"?r.motion:n.motion,motionSpeed:P(r.motionSpeed,n.motionSpeed,nr.min,nr.max),aperture:o("aperture"),dof:o("dof"),dofRange:o("dofRange"),tiltShift:o("tiltShift"),focus:Wn.includes(r.focus)?r.focus:n.focus,focusOffset:o("focusOffset"),simulatedBeat:typeof r.simulatedBeat=="boolean"?r.simulatedBeat:n.simulatedBeat,quality:Ci(r.quality)}}}}),Ni={};he(Ni,{default:()=>Ei});var Ei,$u=W({"folia/src/components/visualizer/machi/tuning.ts"(){de(),Zu(),xi(),Ei=ve({mode:"machi",defaults:Er,modKeys:{scene:ce(["auto",...Cr]),timeOfDay:ce(Vn),weather:ce(zn),camera:ce(Gn),motion:L,motionSpeed:C(nr.min,nr.max),aperture:C(Te.aperture.min,Te.aperture.max),dof:C(Te.dof.min,Te.dof.max),dofRange:C(Te.dofRange.min,Te.dofRange.max),tiltShift:C(Te.tiltShift.min,Te.tiltShift.max),focus:ce(Wn),focusOffset:C(Te.focusOffset.min,Te.focusOffset.max),simulatedBeat:L},settingsKey:"machiTuning",settingsSetterKey:"handleSetMachiTuning",settingsResetterKey:"handleResetMachiTuning",storage:{key:"machi_tuning",read:jn,merge:(e,t)=>jn({...e,...t}),resetNotice:"notifications.machiReset"}})}}),ar,Bi,Xn,ef=W({"folia/src/components/visualizer/metaphor/types.ts"(){Fe(),ar={cutPace:{min:.4,max:2},cameraMotion:{min:0,max:2},flow:{min:0,max:2},blobs:{min:0,max:2},halftone:{min:.5,max:2.5},grain:{min:0,max:2}},Bi=["negative","flip","keywordColors","transitions"],Xn={render:Pa,cutPace:1,cameraMotion:1,flow:1,blobs:1,halftone:1,grain:1,negative:!0,flip:!1,keywordColors:!1,transitions:!0}}}),ki={};he(ki,{default:()=>Ti,normalizeMetaphorTuning:()=>Br});var Br,Ti,tf=W({"folia/src/components/visualizer/metaphor/tuning.ts"(){Fe(),de(),ef(),Br=e=>{const t=e&&typeof e=="object"?e:{},r=Xn,n=Object.fromEntries(Object.keys(ar).map(a=>[a,P(t[a],r[a],ar[a].min,ar[a].max)])),o=Object.fromEntries(Bi.map(a=>[a,typeof t[a]=="boolean"?t[a]:r[a]]));return{render:we(t.render),...n,...o}},Ti=ve({mode:"metaphor",defaults:Xn,modKeys:{...Object.fromEntries(Object.entries(ar).map(([e,{min:t,max:r}])=>[e,C(t,r)])),negative:L,flip:L,keywordColors:L,transitions:L},settingsKey:"metaphorTuning",settingsSetterKey:"handleSetMetaphorTuning",settingsResetterKey:"handleResetMetaphorTuning",storage:{key:"metaphor_tuning",read:Br,merge:(e,t)=>Br({...e,...t}),resetNotice:"notifications.metaphorReset"}})}}),Oi,Ri,Ii,Li,rf=W({"folia/src/services/monetPortraitImage.ts"(){Oi=e=>!1,Ri=e=>({id:"",url:""}),Ii=async e=>{},Li=async()=>{}}}),Fi,nf=W({"folia/src/components/visualizer/monet/portraitUpload.ts"(){Ga(),rf(),Wa(),Ha(),Fi=({held:e,hold:t})=>({handleUploadMonetPortraitImage:async r=>{const n=r[0];if(!n)return{ok:!1,error:kt.t("notifications.selectImageFile")};if(!Oi(n))return{ok:!1,error:kt.t("notifications.unsupportedImageFormat")};const o=Ri(n);return await Ii(o),Tt.setState({storedMonetPortraitImage:o}),wr({type:"success",text:kt.t("notifications.monetPortraitUpdated")}),{ok:!0}},handleClearMonetPortraitImage:async()=>{await Li();const r=e();r.portraitSource==="custom"&&t({...r,portraitSource:"cover"}),Tt.setState({storedMonetPortraitImage:null,monetPortraitImage:null}),wr({type:"info",text:kt.t("notifications.monetPortraitCleared")})}})}}),Pi={};he(Pi,{MONET_CUSTOM_DESCRIPTION_MAX_LENGTH:()=>Jn,default:()=>Gi,resolveMonetChromeVisibility:()=>Rt,resolveStoredMonetTuning:()=>kr});var Di,Ui,Vi,Rt,Jn,zi,kr,Gi,of=W({"folia/src/components/visualizer/monet/tuning.ts"(){ie(),Fe(),de(),nf(),Di=(e,t)=>Number.isFinite(e)?Math.min(1.5,Math.max(.7,e)):t,Ui=e=>e==="custom"||e==="none"?e:Ue.portraitSource,Vi=e=>Ar.includes(e),Rt=(e,t,r="auto")=>t===!1?"hidden":Vi(e)?e:t===!0&&r==="hidden"?"auto":r,Jn=120,zi=e=>typeof e=="string"?e.slice(0,Jn):"",kr=e=>{const t=Rt(e.descriptionVisibility,e.showDescription),r=Rt(e.portraitHangerVisibility,e.showPortraitDragHanger);return{keywordColoringEnabled:e.keywordColoringEnabled??Ue.keywordColoringEnabled,showDescription:t!=="hidden",descriptionVisibility:t,showAudioVisualization:e.showAudioVisualization??Ue.showAudioVisualization,audioStyle:e.audioStyle==="line"?"line":Ue.audioStyle,fontScale:Di(e.fontScale??Ue.fontScale,Ue.fontScale),portraitSource:Ui(e.portraitSource),portraitOffsetX:typeof e.portraitOffsetX=="number"?Math.min(0,Math.max(-150,e.portraitOffsetX)):Ue.portraitOffsetX??0,portraitStyle:e.portraitStyle==="rectangular"?"rectangular":Ue.portraitStyle,showPortraitDragHanger:r!=="hidden",portraitHangerVisibility:r,mirrorLayout:typeof e.mirrorLayout=="boolean"?e.mirrorLayout:Ue.mirrorLayout??!1,customDescription:zi(e.customDescription),render:we(e.render)}},Gi=ve({mode:"monet",defaults:Ue,modKeys:{keywordColoringEnabled:L,showDescription:L,descriptionVisibility:ce(Ar),portraitHangerVisibility:ce(Ar),showAudioVisualization:L,audioStyle:ce(["bar","line"]),fontScale:C(.7,1.5),portraitStyle:ce(["square","rectangular"]),mirrorLayout:L},settingsKey:"monetTuning",settingsSetterKey:"handleSetMonetTuning",settingsResetterKey:"handleResetMonetTuning",storage:{key:"monet_tuning",read:kr,merge:(e,t)=>{const r=Rt(t.descriptionVisibility,t.showDescription,e.descriptionVisibility),n=Rt(t.portraitHangerVisibility,t.showPortraitDragHanger,e.portraitHangerVisibility);return kr({...e,...t,descriptionVisibility:r,showDescription:r!=="hidden",portraitHangerVisibility:n,showPortraitDragHanger:n!=="hidden"})},resetNotice:"notifications.monetReset",actions:Fi},apply:(e,t)=>({...e,monetTuning:t,onMonetTuningChange:e.onMonetTuningChange??e.onVisualizerTuningChange})})}}),Wi,Hi,qn,Zn,$n,eo,to,Qi,Ki,pt,ro,af=W({"folia/src/components/visualizer/nebbia/types.ts"(){Wi=["write","fade","breath"],Hi=["fog","fingers"],qn=["ribbon","lines2","lines3","cross","pillar","header","badge","columns","orbit"],Zn=["spot","buildings","lights","cars","road"],$n=["slant","straight","off"],eo=["night","aquarium","backdrop"],to=["rain","dew","snow"],Qi={night:"rain",aquarium:"dew"},Ki=24,pt={jitter:{min:0,max:1.5},warp:{min:0,max:1.5},mist:{min:.2,max:1},hold:{min:0,max:6},refog:{min:.5,max:12},strokeWidth:{min:.04,max:.16},writeSpeed:{min:.4,max:2.5},doodle:{min:0,max:1},busSpeed:{min:0,max:3},neon:{min:0,max:2},spot:{min:0,max:2},spotX:{min:0,max:1},rainHit:{min:0,max:3},rainBig:{min:0,max:2},bump:{min:0,max:2.5},jellies:{min:0,max:Ki},jellySize:{min:.5,max:1.8},bubbles:{min:0,max:1},dew:{min:0,max:1.5},dewSize:{min:.5,max:2},dewGlint:{min:0,max:2},snow:{min:0,max:3},snowSize:{min:.5,max:2},snowMelt:{min:.25,max:3}},ro={render:{scale:"global",antialias:"global"},appear:["write","fade"],fade:["fog"],layouts:[...qn],behind:"night",glass:"rain",scenery:[...Zn],rain:"slant",credits:!0,jitter:.6,warp:.6,mist:.75,hold:1.2,refog:4,strokeWidth:.09,writeSpeed:1,doodle:.3,busSpeed:1,neon:1,spot:.5,spotX:.8,rainHit:1,rainBig:1,bump:1,jellies:16,jellySize:1,bubbles:.6,dew:1,dewSize:1,dewGlint:1,snow:1,snowSize:1,snowMelt:1}}}),Yi={};he(Yi,{default:()=>Ji,normalizeNebbiaTuning:()=>Or});var Tr,ji,Xi,no,Or,Ji,sf=W({"folia/src/components/visualizer/nebbia/tuning.ts"(){Fe(),de(),af(),Tr=(e,t,r)=>{const n=Array.isArray(t)?e.filter(o=>t.includes(o)):[];return n.length?n:[...r]},ji={auto:["write","fade"],write:["write"],fade:["fade"]},Xi={fog:["fog"],fingers:["fingers"],mix:["fog","fingers"]},no=(e,t)=>{if(e!==void 0)return we(e);const r=we(null);if(t===void 0)return r;const n=P(t,1,.5,2);if(n===1)return r;const o=xr.reduce((a,i)=>Math.abs(i-n)<=Math.abs(a-n)?i:a,xr[0]);return{...r,scale:o}},Or=e=>{const t=e&&typeof e=="object"?e:{},r=ro,n=Object.fromEntries(Object.keys(pt).map(s=>[s,P(t[s],r[s],pt[s].min,pt[s].max)])),o=t.appear??ji[String(t.appearMode)],a=t.fade??Xi[String(t.fadeMode)],i=eo.find(s=>s===t.behind)??r.behind;return{render:no(t.render,t.resolution),appear:Tr(Wi,o,r.appear),fade:Tr(Hi,a,r.fade),layouts:Tr(qn,t.layouts,r.layouts),behind:i,glass:to.find(s=>s===t.glass)??Qi[i]??r.glass,scenery:Array.isArray(t.scenery)?Zn.filter(s=>t.scenery.includes(s)):[...r.scenery],rain:$n.find(s=>s===t.rain)??r.rain,credits:typeof t.credits=="boolean"?t.credits:r.credits,...n}},Ji=ve({mode:"nebbia",defaults:ro,modKeys:{behind:ce(eo),glass:ce(to),rain:ce($n),credits:L,...Object.fromEntries(Object.entries(pt).map(([e,{min:t,max:r}])=>[e,C(t,r)])),jellies:C(pt.jellies.min,pt.jellies.max,1)},settingsKey:"nebbiaTuning",settingsSetterKey:"handleSetNebbiaTuning",settingsResetterKey:"handleResetNebbiaTuning",storage:{key:"nebbia_tuning",read:Or,merge:(e,t)=>{const r=t.resolution,n=t.render===void 0&&r!==void 0?{...t,render:no(void 0,r)}:t;return Or({...e,...n})},resetNotice:"notifications.nebbiaReset"}})}}),qi={};he(qi,{default:()=>Zi});var oo,ao,Zi,lf=W({"folia/src/components/visualizer/partita/tuning.ts"(){ie(),de(),oo=(e,t)=>Number.isFinite(e)?Math.min(180,Math.max(0,e)):t,ao=(e,t)=>{const r=oo(e.staggerMin??t.staggerMin,t.staggerMin),n=oo(e.staggerMax??t.staggerMax,t.staggerMax);return{showGuideLines:e.showGuideLines??t.showGuideLines,useSemanticLayout:e.useSemanticLayout??t.useSemanticLayout,staggerMin:Math.min(r,n),staggerMax:Math.max(r,n),avoidOverlap:e.avoidOverlap??t.avoidOverlap}},Zi=ve({mode:"partita",defaults:dn,modKeys:{showGuideLines:L,useSemanticLayout:L,staggerMin:C(0,180),staggerMax:C(0,180),avoidOverlap:L},modPatch:(e,t)=>t.staggerMin!==void 0&&t.staggerMax===void 0&&t.staggerMin>e.staggerMax?{...t,staggerMax:t.staggerMin}:t.staggerMax!==void 0&&t.staggerMin===void 0&&t.staggerMax<e.staggerMin?{...t,staggerMin:t.staggerMax}:t,settingsKey:"partitaTuning",settingsSetterKey:"handleSetPartitaTuning",settingsResetterKey:"handleResetPartitaTuning",storage:{key:"partita_tuning",read:e=>ao(e,dn),merge:(e,t)=>ao(t,e),resetNotice:"notifications.partitaReset"},apply:(e,t)=>({...e,partitaTuning:t})})}}),ir,io,so,lo,co,cf=W({"folia/src/components/visualizer/pendolo/pendoloDialProjection.ts"(){ir=70,io=.4,so=3,lo=.2,co=3}}),$i={};he($i,{default:()=>es});var uo,es,uf=W({"folia/src/components/visualizer/pendolo/tuning.ts"(){ie(),Fe(),cf(),de(),uo=(e,t)=>({render:e.render===void 0?t.render??Le.render:we(e.render),arcRadius:P(e.arcRadius,t.arcRadius,.25,.8),arcAngleDeg:P(e.arcAngleDeg,t.arcAngleDeg,40,160),wheelCenterX:P(e.wheelCenterX,t.wheelCenterX,-.3,.5),wheelCenterY:P(e.wheelCenterY,t.wheelCenterY,.2,.8),tickSnappiness:P(e.tickSnappiness,t.tickSnappiness,.5,2),activeScale:P(e.activeScale,t.activeScale,1,1.6),showGearDecor:e.showGearDecor==="none"||e.showGearDecor==="subtle"||e.showGearDecor==="full"?e.showGearDecor:t.showGearDecor,showCenterGradient:typeof e.showCenterGradient=="boolean"?e.showCenterGradient:t.showCenterGradient??Le.showCenterGradient,showCoverOnWatchFace:typeof e.showCoverOnWatchFace=="boolean"?e.showCoverOnWatchFace:t.showCoverOnWatchFace??Le.showCoverOnWatchFace,enableLineGlow:typeof e.enableLineGlow=="boolean"?e.enableLineGlow:t.enableLineGlow??Le.enableLineGlow,mirrorLayout:typeof e.mirrorLayout=="boolean"?e.mirrorLayout:t.mirrorLayout??Le.mirrorLayout,tiltDeg:P(e.tiltDeg,t.tiltDeg??0,-ir,ir),tiltAxisDeg:P(e.tiltAxisDeg,t.tiltAxisDeg??0,-90,90),parallaxDepth:P(e.parallaxDepth,t.parallaxDepth??Le.parallaxDepth??1,0,2),hubView:typeof e.hubView=="boolean"?e.hubView:t.hubView??Le.hubView,hubViewHeight:P(e.hubViewHeight,t.hubViewHeight??Le.hubViewHeight??1.4,io,so),hubViewBack:P(e.hubViewBack,t.hubViewBack??Le.hubViewBack??1.2,lo,co)}),es=ve({mode:"pendolo",defaults:Le,modKeys:{wheelCenterX:C(-.2,.4),arcRadius:C(.25,.8),arcAngleDeg:C(40,160),tickSnappiness:C(.5,2),activeScale:C(1,1.6),showGearDecor:ce(["none","subtle","full"]),showCenterGradient:L,showCoverOnWatchFace:L,enableLineGlow:L,mirrorLayout:L,tiltDeg:C(-ir,ir),tiltAxisDeg:C(-90,90),parallaxDepth:C(0,2),hubView:L,hubViewHeight:C(io,so),hubViewBack:C(lo,co)},settingsKey:"pendoloTuning",settingsSetterKey:"handleSetPendoloTuning",settingsResetterKey:"handleResetPendoloTuning",storage:{key:"pendolo_tuning",read:e=>uo(e,Le),merge:(e,t)=>uo(t,e),resetNotice:"notifications.pendoloReset"},apply:(e,t)=>({...e,pendoloTuning:t})})}}),ts={};he(ts,{default:()=>rs});var Xe,fo,rs,ff=W({"folia/src/components/visualizer/sonnet/tuning.ts"(){ie(),Fe(),de(),Xe=(e,t)=>typeof e=="boolean"?e:t,fo=(e,t)=>({render:we({...t.render,...e.render??{}}),cameraIntensity:P(e.cameraIntensity,t.cameraIntensity,0,2),typographyMotion:P(e.typographyMotion,t.typographyMotion,0,2),mgDensity:P(e.mgDensity,t.mgDensity,0,2),showOnlyText:Xe(e.showOnlyText,t.showOnlyText),showGuide:Xe(e.showGuide,t.showGuide),showBackgroundMg:Xe(e.showBackgroundMg,t.showBackgroundMg),showFixedGeo:Xe(e.showFixedGeo,t.showFixedGeo),showGiantDecorativeText:Xe(e.showGiantDecorativeText,t.showGiantDecorativeText),showBackgroundDecor:Xe(e.showBackgroundDecor,t.showBackgroundDecor),enableTransitions:Xe(e.enableTransitions,t.enableTransitions),outerFrameMode:e.outerFrameMode==="none"||e.outerFrameMode==="frame"||e.outerFrameMode==="full"?e.outerFrameMode:t.outerFrameMode,textureResolution:P(e.textureResolution,t.textureResolution,.5,4),postProcessEnabled:Xe(e.postProcessEnabled,t.postProcessEnabled),postProcessGrain:P(e.postProcessGrain,t.postProcessGrain,0,1),postProcessContrast:P(e.postProcessContrast,t.postProcessContrast,0,1),postProcessRgbShift:P(e.postProcessRgbShift,t.postProcessRgbShift,0,1),postProcessHalftone:P(e.postProcessHalftone,t.postProcessHalftone,0,1),postProcessVignette:P(e.postProcessVignette,t.postProcessVignette,0,2),postProcessLensDistortion:P(e.postProcessLensDistortion,t.postProcessLensDistortion,0,2),postProcessLensDispersion:P(e.postProcessLensDispersion,t.postProcessLensDispersion,0,1)}),rs=ve({mode:"sonnet",defaults:hn,modKeys:{cameraIntensity:C(0,2),typographyMotion:C(0,2),mgDensity:C(0,2),showOnlyText:L,showGuide:L,showBackgroundMg:L,showFixedGeo:L,showGiantDecorativeText:L,showBackgroundDecor:L,enableTransitions:L,outerFrameMode:ce(["none","frame","full"]),postProcessEnabled:L,postProcessGrain:C(0,1),postProcessContrast:C(0,1),postProcessRgbShift:C(0,1),postProcessHalftone:C(0,1),postProcessVignette:C(0,2),postProcessLensDistortion:C(0,2),postProcessLensDispersion:C(0,1)},settingsKey:"sonnetTuning",settingsSetterKey:"handleSetSonnetTuning",settingsResetterKey:"handleResetSonnetTuning",storage:{key:"sonnet_tuning",read:e=>fo(e,hn),merge:(e,t)=>fo(t,e),resetNotice:"notifications.sonnetReset"},apply:(e,t)=>({...e,sonnetTuning:t})})}}),ns={};he(ns,{default:()=>as,resolveStoredTemperaTuning:()=>mo});var Je,os,go,mo,as,df=W({"folia/src/components/visualizer/tempera/tuning.ts"(){ie(),Fe(),de(),Je=(e,t)=>typeof e=="boolean"?e:t,os=e=>Array.isArray(e)?e.flatMap(t=>{if(!t||typeof t!="object")return[];const r=t;if(typeof r.id!="string"||!r.id)return[];const n=r.align,o=r.verticalAlign;return[{id:r.id,name:typeof r.name=="string"?r.name:r.id,align:n==="left"||n==="center"||n==="right"||n==="free"?n:Zt.align,verticalAlign:o==="top"||o==="center"||o==="bottom"||o==="free"?o:Zt.verticalAlign,scale:P(r.scale,Zt.scale,.05,2),opacity:P(r.opacity,Zt.opacity,0,1)}]}).slice(0,ka):[],go=(e,t)=>({render:we({...t.render,...e.render??{}}),cameraIntensity:P(e.cameraIntensity,t.cameraIntensity,0,2),glyphMotion:P(e.glyphMotion,t.glyphMotion,0,2),wholeLineLyrics:Je(e.wholeLineLyrics,t.wholeLineLyrics),glyphSettleStretch:P(e.glyphSettleStretch,t.glyphSettleStretch,0,1),depthOfField:P(e.depthOfField,t.depthOfField,0,2),depthPan:P(e.depthPan,t.depthPan,0,2),glyphDepth:P(e.glyphDepth,t.glyphDepth,0,2),colorMode:e.colorMode==="duo"||e.colorMode==="mono"||e.colorMode==="gradient"?e.colorMode:t.colorMode,textInversion:Je(e.textInversion,t.textInversion),layerImages:e.layerImages?os(e.layerImages):t.layerImages,layerImageDepth:e.layerImageDepth==="front"||e.layerImageDepth==="back"?e.layerImageDepth:t.layerImageDepth,layerImageFrequency:P(e.layerImageFrequency,t.layerImageFrequency,0,1),showBlocks:Je(e.showBlocks,t.showBlocks),showDecor:Je(e.showDecor,t.showDecor),showCornerMarks:Je(e.showCornerMarks,t.showCornerMarks),enableTransitions:Je(e.enableTransitions,t.enableTransitions),textureResolution:P(e.textureResolution,t.textureResolution,.5,4),postProcessEnabled:Je(e.postProcessEnabled,t.postProcessEnabled),postProcessTextureCompression:Je(e.postProcessTextureCompression,t.postProcessTextureCompression),postProcessGrain:P(e.postProcessGrain,t.postProcessGrain,0,1),postProcessContrast:P(e.postProcessContrast,t.postProcessContrast,0,1),postProcessRgbShift:P(e.postProcessRgbShift,t.postProcessRgbShift,0,1),postProcessVignette:P(e.postProcessVignette,t.postProcessVignette,0,2),postProcessLensDistortion:P(e.postProcessLensDistortion,t.postProcessLensDistortion,0,2)}),mo=e=>go(e,pn),as=ve({mode:"tempera",defaults:pn,modKeys:{cameraIntensity:C(0,2),glyphMotion:C(0,2),wholeLineLyrics:L,glyphSettleStretch:C(0,1),depthOfField:C(0,2),depthPan:C(0,2),glyphDepth:C(0,2),colorMode:ce(["duo","mono","gradient"]),showBlocks:L,showDecor:L,showCornerMarks:L,textInversion:L,layerImageDepth:ce(["back","front"]),layerImageFrequency:C(0,1),enableTransitions:L,postProcessEnabled:L,postProcessGrain:C(0,1),postProcessContrast:C(0,1),postProcessRgbShift:C(0,1),postProcessVignette:C(0,2),postProcessLensDistortion:C(0,2)},settingsKey:"temperaTuning",settingsSetterKey:"handleSetTemperaTuning",settingsResetterKey:"handleResetTemperaTuning",storage:{key:"tempera_tuning",read:mo,merge:(e,t)=>go(t,e),resetNotice:"notifications.temperaReset"},preview:(e,t)=>({...e,textureResolution:t.textureResolution}),apply:(e,t)=>({...e,temperaTuning:t})})}}),is={};he(is,{default:()=>ss});var ho,ss,gf=W({"folia/src/components/visualizer/tilt/tuning.ts"(){ie(),de(),ho=(e,t)=>({splitProbability:Math.min(1,Math.max(0,e.splitProbability??t.splitProbability)),tiltStyleProbability:Math.min(1,Math.max(0,e.tiltStyleProbability??t.tiltStyleProbability)),colorScheme:e.colorScheme??t.colorScheme}),ss=ve({mode:"tilt",defaults:mn,modKeys:{splitProbability:C(0,1),tiltStyleProbability:C(0,1),colorScheme:ce(["default","swap","accentAll","primaryAll"])},settingsKey:"tiltTuning",settingsSetterKey:"handleSetTiltTuning",settingsResetterKey:"handleResetTiltTuning",storage:{key:"tilt_tuning",read:e=>ho(e,mn),merge:(e,t)=>ho(t,e),resetNotice:"notifications.tiltReset"},apply:(e,t)=>({...e,tiltTuning:t})})}}),ls={};he(ls,{characters:()=>Rr,default:()=>fs,defaults:()=>It,nextScene:()=>mf,normalizeCharacter:()=>cs,normalizeScene:()=>us,sceneChoices:()=>Ir,scenes:()=>at});function cs(e){return Rr.find(t=>t===e)??It.character}function us(e){return Ir.find(t=>t===e)??It.scene}function mf(e,t){if(e==="auto")return at[((t??-1)+1)%at.length];const r=at.indexOf(e);return r===at.length-1?"auto":at[r+1]}var Rr,at,Ir,It,po,fs,hf=W({"folia/src/components/visualizer/tune/tuning.ts"(){de(),Rr=["original","chatgpt","claude","deepseek","gemini","folia","kimi","glm"],at=["flight","hills","room","snow"],Ir=["auto",...at],It={character:"original",scene:"auto",keywordColors:!0},po=e=>({character:cs(e?.character),scene:us(e?.scene),keywordColors:typeof e?.keywordColors=="boolean"?e.keywordColors:It.keywordColors}),fs=ve({mode:"tune",defaults:It,modKeys:{character:ce(Rr),scene:ce(Ir),keywordColors:L},settingsKey:"tuneTuning",settingsSetterKey:"handleSetTuneTuning",settingsResetterKey:"handleResetTuneTuning",storage:{key:"tune_tuning",read:e=>po(e),merge:(e,t)=>po({...e,...t}),resetNotice:"notifications.tuneReset"}})}}),ds={};he(ds,{DEFAULT_LATENT_BACKGROUND_TUNING:()=>$t,DEFAULT_MONET_BACKGROUND_TUNING:()=>Et,DEFAULT_NOMAND_BACKGROUND_TUNING:()=>Bt,DEFAULT_SORA_BACKGROUND_TUNING:()=>br,DEFAULT_VISUALIZER_BACKGROUND_MODE:()=>lr,FirstFrameContext:()=>Lt,OpeningContext:()=>vs,VISUALIZER_BACKGROUND_MODE_IDS:()=>Rp,VISUALIZER_BACKGROUND_REGISTRY:()=>Tp,VisualizerBackgroundRenderer:()=>yu,VisualizerRenderer:()=>F2,getVisualizerBackgroundRegistryEntry:()=>fa,hasVisualizerBackgroundMode:()=>Op,registerStyles:()=>Af});var _e=globalThis.__MP_REACT__||{},Q=typeof _e.memo=="function"&&typeof _e.forwardRef=="function"?_e:Object.assign({},_e,{memo:typeof _e.memo=="function"?_e.memo:e=>e,forwardRef:typeof _e.forwardRef=="function"?_e.forwardRef:e=>e,createContext:typeof _e.createContext=="function"?_e.createContext:e=>({Provider:t=>t.children,Consumer:()=>null,_currentValue:e}),useContext:typeof _e.useContext=="function"?_e.useContext:()=>null,lazy:typeof _e.lazy=="function"?_e.lazy:()=>()=>null,Suspense:_e.Suspense||(e=>e&&e.children||null)}),Ve=Q,V2=Q.Children,z2=Q.createElement,G2=Q.cloneElement,W2=Q.isValidElement,sr=Q.createContext,it=Q.forwardRef,st=Q.memo,H2=Q.Component,Q2=Q.Fragment,K2=Q.StrictMode,Y2=Q.Activity,Se=Q.useState,j2=Q.useReducer,ue=Q.useEffect,Me=Q.useLayoutEffect||Q.useEffect,X2=Q.useInsertionEffect||Q.useLayoutEffect||Q.useEffect,U=Q.useRef,ee=Q.useMemo,qe=Q.useCallback,vt=Q.useContext,J2=Q.useId||(()=>""),q2=Q.useImperativeHandle,Z2=Q.useDebugValue||(()=>{}),$2=Q.useSyncExternalStore||(()=>{}),eS=Q.useTransition||(()=>[!1,e=>e()]),gs=Q.useDeferredValue||(e=>e),tS=Q.startTransition||(e=>e()),rS=Q.useOptimistic||(e=>e),nS=Q.use,oS=Q.createRef,aS=Q.Suspense,iS=Q.lazy,sS=Q.PureComponent,lS=Q.version,pf=(e,t,r,n)=>{const o=!t&&e!==null&&e.coverUrl.startsWith("blob:")&&e.coverUrl!==n,a=e&&e.seed===r&&!o?e:null;return a||!t?.coverUrl?a:{seed:t.seed,coverUrl:t.coverUrl}},vf=(e,t,r)=>{const[n,o]=Se(null),a=pf(n,e,e?e.seed:t,r);return a!==n&&o(a),a?.coverUrl??(e?e.coverUrl:r)},Lt=sr(null),Lr=()=>{const e=vt(Lt);return Me(()=>{e?.claim()},[e]),qe(()=>e?.drawn(),[e])},ms=sr(!1),Sf=()=>vt(ms),hs=globalThis.__MP_REACT__||{},vo=hs.createElement,ge=hs.Fragment;function yf(e,t,r){const n={};let o;for(const a of Object.keys(t||{}))if(a==="children")o=t[a];else{if(a==="key")continue;n[a]=t[a]}return r!==void 0&&(n.key=r),Array.isArray(o)?vo.apply(null,[e,n].concat(o)):o===void 0?vo(e,n):vo(e,n,o)}function v(e,t,r){return yf(e,t,r)}var J=v,So={},ps=e=>So[e],vs=Ve.createContext(void 0);function Ss(e){const t=vt(Lt),r=U(!1),n=ee(()=>({claim(){r.current=!0,t?.claim()},drawn(){t?.drawn(),e?.(!0)}}),[t,e]);return Me(()=>{r.current||e?.(!0)},[e]),n}function Af(e,t){function r({children:n,onReady:o}){const a=Ss(o);return t?v(t.Provider,{value:a,children:n}):v(ge,{children:n})}for(const[n,o]of Object.entries(e))So[n]||(So[n]={...o,render:a=>v(r,{onReady:a.setFrameReady,children:o.render(a)})})}var bf={cadenza:(Lu(),pe(Ua)),cappella:(Pu(),pe(Ka)),claddagh:(Du(),pe(ja)),classic:(Uu(),pe(ei)),diorama:(Hu(),pe(si)),fume:(Qu(),pe(ci)),hanabi:(ju(),pe(mi)),lumiere:(Ju(),pe(vi)),machi:($u(),pe(Ni)),metaphor:(tf(),pe(ki)),monet:(of(),pe(Pi)),nebbia:(sf(),pe(Yi)),partita:(lf(),pe(qi)),pendolo:(uf(),pe($i)),sonnet:(ff(),pe(ts)),tempera:(df(),pe(ns)),tilt:(gf(),pe(is)),tune:(hf(),pe(ls))},xf=Object.values(bf).map(e=>e.default),yo=new Map;xf.forEach(e=>{if(yo.has(e.mode))throw new Error(`[VisualizerTuningRegistry] Duplicate adapter for "${e.mode}"`);yo.set(e.mode,e)});var ys=(e,t,r)=>{const n=yo.get(e),o=r?.[e],a=r&&t.visualizerTunings!==r?{...t,visualizerTunings:r}:t;return n?.apply&&o?n.apply(a,o):a},wf={},cS=Object.values(wf).map(e=>e.default),_f=["cadenza","claddagh","classic","diorama","nebbia","fume","hanabi","lumiere","machi","monet","partita","pendolo","sonnet","still","tempera","tilt"],Mf=["common","latent","monet","nomand","sora","url"],lr="latent",uS=new Set(_f),fS=new Set(Mf),X="M12 2.6l2.95 5.98 6.6.96-4.78 4.66 1.13 6.58L12 17.68l-5.9 3.1 1.13-6.58L2.45 9.54l6.6-.96L12 2.6z";function H(e){return function(r){const n=Number(r&&r.size)||24;return Ve.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:n,height:n,viewBox:"0 0 24 24",fill:"currentColor",stroke:"currentColor",strokeWidth:1,"aria-hidden":"true",style:r&&r.style,className:r&&r.className},Ve.createElement("path",{d:e}))}}var dS=H(X),gS=H("M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 5a4 4 0 1 1 0 8 4 4 0 0 1 0-8z"),Cf=H(X),Nf=H(X),As=H(X),Ef=H(X),Bf=H(X),kf=H("M4 4h16v16H4z"),mS=H(X),hS=H(X),pS=H(X),vS=H("M12 5v14M5 12h14"),SS=H(X),yS=H(X),AS=H(X),bS=H(X),xS=H(X),wS=H(X),_S=H("M21 12a9 9 0 1 1-2.64-6.36M21 3v6h-6"),MS=H(X),CS=H(X),NS=H(X),ES=H(X),BS=H(X),kS=H(X),TS=H(X),OS=H(X),RS=H(X),IS=H(X),LS=H("M4 7h3l2-3h6l2 3h3v12H4zM12 10a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"),FS=H("M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c4 4 4 14 0 18M12 3c-4 4-4 14 0 18"),PS=H("M6 6l12 12M18 6L6 18"),DS=H("M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 2v20a10 10 0 0 0 0-20z"),US=H("M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM20 4L8.5 15.5M20 20L8.5 8.5"),VS=H(X),zS=H(X),GS=H(X),WS=H(X),HS=H(X),Ft=e=>e,Pt=e=>null,St=e=>null,Ao=(e,t)=>{const r=e.indexOf(t);return e[(r+1)%e.length]??e[0]},QS=Ve.createContext(null),bo=()=>null,Tf=bo,Of=bo,Fr=bo,Pe=typeof MPFramer<"u"&&MPFramer!==null?MPFramer:typeof globalThis<"u"&&globalThis.MPFramer||{},Rf=new Proxy({},{get:(e,t)=>function(n){return Ve.createElement(t,n)}}),He=Pe.motion||Rf,Pr=Pe.AnimatePresence||(e=>e&&e.children||null),KS=Pe.MotionConfig||(e=>e&&e.children||null),YS=Pe.LayoutGroup||(e=>e&&e.children||null),jS=Pe.useMotionValue||function(t){let r=t;return{get:()=>r,set:n=>{r=n},on:()=>()=>{},subscribe:()=>()=>{},destroy:()=>{}}},If=Pe.useSpring||(e=>e),xo=Pe.useTransform||((e,t)=>({get:()=>typeof t=="function"?t(e&&typeof e.get=="function"?e.get():e):0,set:()=>{},on:()=>()=>{},subscribe:()=>()=>{},destroy:()=>{}})),Lf=Pe.useMotionValueEvent||function(t,r,n){Ve.useEffect(()=>{if(!t||typeof t.on!="function")return;const o=t.on(r,n);return r==="change"&&typeof t.get=="function"&&n(t.get()),typeof o=="function"?o:void 0},[t,r,n])},XS=Pe.useDragControls||(()=>({start:()=>{},subscribe:()=>()=>{}})),bs=Pe.motionValue||(e=>{let t=e;return{get:()=>t,set:r=>{t=r},on:()=>()=>{},subscribe:()=>()=>{},destroy:()=>{}}}),JS=Pe.useReducedMotion||(()=>!1),qS=Pe.animate||(()=>({stop:()=>{}})),xs="data-picture-arriving",ws=(e,t,r,n)=>{if(!e.has(t)&&e.size>=n){const o=e.keys().next();o.done||e.delete(o.value)}return e.set(t,r),r},Ff=(e,t)=>{const r=new Array(e.length+1).fill(0);for(let n=1;n<=e.length;n+=1)r[n]=t(e.slice(0,n).join(""),n,r[n-1]);return r},Dt=(e,t,r)=>Math.max(t,Math.min(r,e)),wo=(e,t,r)=>e+(t-e)*r,Pf={r:255,g:255,b:255},Df=e=>Number.isFinite(e),Uf=(e,t)=>`rgba(${Math.round(Dt(e.r,0,255))}, ${Math.round(Dt(e.g,0,255))}, ${Math.round(Dt(e.b,0,255))}, ${t})`,Vf=e=>{if(!e)return"fallback";if(e.startsWith("#")){const r=e.slice(1),n=o=>Number.parseInt(o,16);return/^[0-9a-fA-F]{3}$/.test(r)?{r:n(r[0]+r[0]),g:n(r[1]+r[1]),b:n(r[2]+r[2])}:/^[0-9a-fA-F]{6}$/.test(r)?{r:n(r.slice(0,2)),g:n(r.slice(2,4)),b:n(r.slice(4,6))}:"fallback"}const t=e.match(/^rgba?\(([^)]+)\)$/);if(t){const[r,n,o]=t[1].split(",").slice(0,3).map(a=>Number.parseFloat(a.trim()));return[r,n,o].every(Df)?{r,g:n,b:o}:"fallback"}return"passthrough"},_s=new Map,zf=512,Dr=e=>{const t=typeof e=="string"?e.trim():"";let r=_s.get(t);return r===void 0&&(r=ws(_s,t,Vf(t),zf)),{normalized:t,parsed:r}},oe=(e,t)=>{const r=Dt(t,0,1),{normalized:n,parsed:o}=Dr(e);return o==="passthrough"?n:Uf(o==="fallback"?Pf:o,r)},_o=e=>{const{parsed:t}=Dr(e);return typeof t=="string"?null:{...t}},Gf=(e,t,r,n=1)=>{const o=Dt(r,0,1),a=Dr(e).parsed,i=Dr(t).parsed;return typeof a=="string"||typeof i=="string"?oe(o>=.5?t:e,n):`rgba(${Math.round(wo(a.r,i.r,o))}, ${Math.round(wo(a.g,i.g,o))}, ${Math.round(wo(a.b,i.b,o))}, ${Dt(n,0,1)})`},Wf=e=>Math.max(0,Math.min(1,e)),Ms=(e,t)=>t>=1?1:Wf((e-t)/(1-t)),Hf=e=>1-(1-e)**3,Qf=(e,t)=>e.length===t.length&&e.every((r,n)=>r===t[n]),Mo=(e,t,r)=>{const n=e.join("|"),o=ee(()=>n.split("|"),[n]),[a,i]=Se(o),s=U(o);return ue(()=>{const l=s.current,c=m=>{s.current=m,i(m)};if(Qf(l,o))return;if(t<=0||l.length!==o.length){c(o);return}const u=m=>m>=1?o:o.map((h,S)=>Gf(l[S],h,m)),d=r?.get()??1;if(r&&d<1){const m=h=>c(u(Ms(h,d)));return r.on("change",m)}const f=performance.now();let g=0;const p=m=>{const h=Math.min(1,(m-f)/t);c(u(h>=1?1:Hf(h))),h<1&&(g=je(p))};return g=je(p),()=>tt(g)},[o,t,r]),t<=0?o:a},lt=24,yt=96,Kf=()=>{if(typeof navigator>"u")return!1;const e=navigator.userAgent,t=/iPad|iPhone|iPod/i.test(e)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,r=/WebKit/i.test(e),n=/CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo|YaBrowser|GSA/i.test(e);return t&&r&&!n},Yf=e=>new Promise(t=>{if(typeof document>"u"){t(null);return}const r=new Image;r.crossOrigin="anonymous",r.decoding="async",r.onload=()=>{try{const n=document.createElement("canvas"),o=document.createElement("canvas");n.width=lt,n.height=lt,o.width=yt,o.height=yt;const a=n.getContext("2d"),i=o.getContext("2d");if(!a||!i){t(null);return}const s=r.naturalWidth||r.width,l=r.naturalHeight||r.height,c=Math.min(s,l),u=Math.max(0,(s-c)/2),d=Math.max(0,(l-c)/2);a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",a.drawImage(r,u,d,c,c,0,0,lt,lt),i.imageSmoothingEnabled=!0,i.imageSmoothingQuality="high",i.globalAlpha=1,i.drawImage(n,0,0,lt,lt,0,0,yt,yt),[{x:-8,y:-8,size:yt+16,alpha:.22},{x:6,y:0,size:yt,alpha:.14},{x:0,y:6,size:yt,alpha:.14}].forEach(({x:g,y:p,size:m,alpha:h})=>{i.globalAlpha=h,i.drawImage(n,0,0,lt,lt,g,p,m,m)}),i.globalAlpha=1,t(o.toDataURL("image/jpeg",.72))}catch(n){console.warn("[FluidBackground] Failed to build soft focus cover",n),t(null)}},r.onerror=()=>t(null),r.src=e}),Co=320,jf=640,Xf=1e3,Cs=(e,t)=>{e.fillStyle="#000",e.fillStyle=t;const r=String(e.fillStyle),[n,o,a]=r.startsWith("#")?[1,3,5].map(i=>parseInt(r.slice(i,i+2),16)):r.match(/[\d.]+/g)??["0","0","0"];return[r,`rgba(${n}, ${o}, ${a}, 0)`]},No=(e,t)=>{const r=document.createElement("canvas");return r.width=e,r.height=t,r},Ut=null,Jf=()=>{if(Ut!==null)return Ut;try{const e=No(4,1).getContext("2d",{willReadFrequently:!0});!e||typeof e.filter!="string"?Ut=!1:(e.filter="blur(1px)",e.fillStyle="#fff",e.fillRect(2,0,1,1),Ut=e.getImageData(1,0,1,1).data[3]>0)}catch{Ut=!1}return Ut},qf=(e,t)=>{const{width:r,height:n}=e,o=r/Math.max(1,t*2.5),a=[];let i=r,s=n;for(;i/2>=o&&i>2&&s>2;)i=Math.ceil(i/2),s=Math.ceil(s/2),a.push([i,s]);const l=[...a,...a.slice(0,-1).reverse(),[r,n]];let c=e;for(const[u,d]of l){const f=No(u,d),g=f.getContext("2d");if(!g)return c;g.imageSmoothingEnabled=!0,g.imageSmoothingQuality="high",g.drawImage(c,0,0,u,d),c=f}return c},Zf=(e,t,r,n)=>{const o=No(t,r),a=o.getContext("2d");if(!a)return null;const i=Math.max(t/e.width,r/e.height)*1.5,s=e.width*i,l=e.height*i,c=40*1.5*t/n,u=Jf();return u&&(a.filter=`blur(${c}px)`),a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",a.drawImage(e,(t-s)/2,(r-l)/2,s,l),u?o:qf(o,c)},$f=(e,t,r,n)=>{const o=e.getContext("2d");if(!o)return;const{width:a,height:i}=e;if(o.clearRect(0,0,a,i),!t)return;o.drawImage(t,0,0,a,i);const s=Math.hypot(a,i),l=a*i/s,c=i/s*l,u=a/s*l,d=o.createLinearGradient(a/2-c,i/2-u,a/2+c,i/2+u),[f,g]=Cs(o,r),[p,m]=Cs(o,n);d.addColorStop(0,f),d.addColorStop(.5,g),d.addColorStop(.5,m),d.addColorStop(1,p),o.globalCompositeOperation="overlay",o.globalAlpha=.4,o.fillStyle=d,o.fillRect(0,0,a,i),o.globalCompositeOperation="source-over",o.globalAlpha=1},ed=({image:e,primaryColor:t,secondaryColor:r,onDrawn:n})=>{const o=U(null),[a,i]=Se(null);Me(()=>{const u=o.current;if(!u)return;const d=()=>{const g=u.clientWidth,p=u.clientHeight;i(m=>m&&m.width===g&&m.height===p?m:{width:g,height:p})};if(d(),typeof ResizeObserver>"u")return;const f=new ResizeObserver(d);return f.observe(u),()=>f.disconnect()},[]);const s=U(n);Me(()=>{s.current=n});const l=U(!1),c=U(null);return Me(()=>{const u=o.current;if(!u||!a)return;if(a.width>0&&a.height>0){const f=Math.max(1,Math.round(Co*a.height/a.width));(u.width!==Co||u.height!==f)&&(u.width=Co,u.height=f);let g=c.current;e?(!g||g.image!==e||g.width!==u.width||g.height!==u.height||g.cssWidth!==a.width)&&(g={image:e,width:u.width,height:u.height,cssWidth:a.width,canvas:Zf(e,u.width,u.height,a.width)}):g=null,c.current=g,$f(u,g?.canvas??null,t,r)}if(l.current)return;const d=je(()=>{l.current=!0,s.current()});return()=>tt(d)},[a,e,t,r]),v("canvas",{ref:o,"aria-hidden":"true",className:"absolute inset-0 w-full h-full"})},td=st(({coverUrl:e,theme:t})=>{const r=ee(Kf,[]),[n,o]=Se(null),[a,i]=Mo([t.primaryColor,t.secondaryColor],Xf);ue(()=>{let A=!1;return!r||!e?(o(null),()=>{A=!0}):(o(null),Yf(e).then(M=>{A||o(M)}),()=>{A=!0})},[e,r]);const s=Lr(),l=U(0),[c,u]=Se([]),[d,f]=Se(()=>new Set),g=U(new Set);ue(()=>{const A=new Set(c.map(M=>M.image));g.current.forEach(M=>{A.has(M)||(M.close(),g.current.delete(M))})},[c]),ue(()=>()=>{g.current.forEach(A=>A.close()),g.current.clear()},[]),ue(()=>{if(r)return;if(!e){u([]);return}let A=!1;const M=new Image;return M.decoding="async",M.src=e,M.decode().then(()=>{const T=Math.min(1,jf/Math.max(M.naturalWidth,M.naturalHeight));return createImageBitmap(M,{resizeWidth:Math.max(1,Math.round(M.naturalWidth*T)),resizeHeight:Math.max(1,Math.round(M.naturalHeight*T)),resizeQuality:"high"})}).then(T=>{if(A){T.close();return}g.current.add(T),u(k=>{const I=k[k.length-1];return I&&I.sourceCover===e?k:(l.current+=1,[...I?[I]:[],{image:T,sourceCover:e,key:l.current}])})},()=>{A||(u(T=>T.length>0?T:(l.current+=1,[{image:null,sourceCover:e,key:l.current}])),s())}),()=>{A=!0}},[e,r,s]);const p=Sf(),m=U(p);Me(()=>{m.current=p});const[h,S]=Se(null);ue(()=>{(!e||r)&&s()},[e,r,s]);const x=qe(A=>{m.current&&S(A),f(M=>M.has(A)?M:new Set(M).add(A)),s()},[s]),[w,_]=Se(null),y=c[c.length-1],N=!!e&&!r&&!(y&&y.sourceCover===e&&y.key===w),F=r?n??e??null:null,B=r&&!!n,b=ee(()=>({transform:`scale(${B?1.28:1.2}) translateZ(0)`,opacity:B?.94:.3,willChange:"transform, opacity",backfaceVisibility:"hidden",WebkitBackfaceVisibility:"hidden"}),[B]);return J("div",{className:"absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0",style:{isolation:"isolate",contain:"paint",transform:"translateZ(0)"},...N?{[xs]:""}:{},children:[e?J(ge,{children:[r?v("img",{src:F??e,alt:"","aria-hidden":"true",draggable:!1,decoding:"async",className:"absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-out",style:b}):J(ge,{children:[v("div",{className:"absolute inset-0 w-full h-full transition-colors duration-1000",style:{backgroundColor:t.backgroundColor,opacity:.8}}),c.map((A,M)=>{const T=M===c.length-1,k=d.has(A.key);return v(He.div,{className:"absolute inset-0 w-full h-full",style:{willChange:"opacity"},initial:{opacity:T?0:1},animate:{opacity:T&&!k?0:1},transition:{duration:A.key===h?0:1.5,ease:"easeInOut"},onAnimationComplete:()=>{T&&k&&(u(I=>I.filter(D=>D.key===A.key)),f(I=>I.has(A.key)?new Set([A.key]):I),_(A.key))},children:v(ed,{image:A.image,primaryColor:a,secondaryColor:i,onDrawn:()=>x(A.key)})},A.key)})]}),r&&J(ge,{children:[!B&&v("img",{src:e,alt:"","aria-hidden":"true",draggable:!1,decoding:"async",className:"absolute inset-0 w-full h-full object-cover",style:{transform:"scale(1.36) translateZ(0)",opacity:.12,willChange:"transform, opacity",backfaceVisibility:"hidden",WebkitBackfaceVisibility:"hidden"}}),v("div",{className:"absolute inset-0 w-full h-full",style:{backgroundColor:t.backgroundColor,opacity:.28}}),v("div",{className:"absolute inset-0 w-full h-full",style:{background:`radial-gradient(circle at 20% 20%, ${t.accentColor}55 0%, transparent 42%), radial-gradient(circle at 80% 28%, ${t.secondaryColor}50 0%, transparent 44%), radial-gradient(circle at 50% 78%, ${t.primaryColor}28 0%, transparent 52%)`,opacity:B?.52:.7}})]})]}):v("div",{className:"absolute inset-0 w-full h-full transition-colors duration-1000",style:{backgroundColor:t.backgroundColor,opacity:.8}}),(!e||r||y&&!y.image)&&v("div",{className:"absolute inset-0 w-full h-full",style:{background:`linear-gradient(to bottom right, ${a}, transparent, ${i})`,opacity:r?.2:.4,mixBlendMode:r?"normal":"overlay"}})]})},(e,t)=>{if(e.coverUrl!==t.coverUrl)return!1;const r=e.theme,n=t.theme;return r.backgroundColor===n.backgroundColor&&r.primaryColor===n.primaryColor&&r.secondaryColor===n.secondaryColor}),rd=td,nd=e=>0,od=e=>null,ad=e=>"ready",id=e=>{switch(e.type){case"circle":return"bass";case"square":return"lowMid";case"triangle":return"mid";case"cross":return"treble";default:return"default"}},sd=e=>e==="triangle"?"polygon(50% 0%, 0% 100%, 100% 100%)":e==="cross"?"polygon(20% 0%, 0% 20%, 30% 50%, 0% 80%, 20% 100%, 50% 70%, 80% 100%, 100% 80%, 70% 50%, 100% 20%, 80% 0%, 50% 30%)":"none",ld=(e,t)=>{const n=(e.type==="circle"||e.type==="square")&&!e.filled;return{border:n?`1px solid ${t.secondaryColor}`:"none",backgroundColor:n?"transparent":t.secondaryColor,borderRadius:e.type==="circle"?"50%":"0%",opacity:e.opacity,clipPath:sd(e.type)}},cd=e=>({left:`${e.initialX}%`,top:`${e.initialY}%`,width:e.size,height:e.size,animationDuration:`${e.duration}s`,animationDelay:`${e.delay}s`,"--geometric-dir":e.reverse?-1:1,"--geometric-rotate":`${e.initialRotation}deg`}),ud=(e,t)=>{if(e.iconSlot===null||t.length===0)return null;const r=t[Math.floor(e.iconSlot*t.length)];return ad(r)==="loading"?"loading":od(r)},fd=({disabled:e=!1})=>e?null:v("div",{className:"absolute inset-0 pointer-events-none",style:{background:"radial-gradient(circle, transparent 40%, rgba(0,0,0,0.6) 100%)"}}),dd=({theme:e,audioPower:t,audioBands:r,shapes:n,particles:o,hideShapes:a,disableVignette:i,paused:s})=>{const l=d=>{const g=If(d||t,{stiffness:300,damping:30});return xo(g,[10,200],[.95,1.45])},c={bass:l(r?.bass),lowMid:l(r?.lowMid),mid:l(r?.mid),vocal:l(r?.vocal),treble:l(r?.treble),default:l(t)},u=e.lyricsIcons||[];return J("div",{className:s?"absolute inset-0 geometric-paused":"absolute inset-0",children:[!a&&J(ge,{children:[n.map(d=>{const f=ud(d,u),g=f==="loading"?null:f;return J("div",{className:"absolute geometric-drift",style:cd(d),children:[v(He.div,{className:"w-full h-full transition-[color,background-color,border-color,opacity] duration-1000",style:{...ld(d,e),...f!==null?{opacity:0}:{},scale:c[id(d)]}}),d.iconSlot!==null&&v("div",{className:"absolute inset-0 transition-opacity duration-1000",style:{opacity:g?1:0},children:v(He.div,{className:"w-full h-full flex items-center justify-center geometric-pulse transition-colors duration-1000",style:{color:e.secondaryColor,scale:c.vocal,animationDuration:`${d.duration*.5}s`,animationDelay:`${d.delay}s`,"--geometric-peak":d.opacity*3},children:g&&v(g,{size:d.size,strokeWidth:1,absoluteStrokeWidth:!0})})})]},d.id)}),o.map(d=>v("div",{className:"absolute rounded-full geometric-rise transition-colors duration-1000",style:{backgroundColor:e.accentColor,width:d.size,height:d.size,left:`${d.left}%`,top:`${d.top}%`,animationDuration:`${d.duration}s`,animationDelay:`${d.delay}s`,"--geometric-peak":d.opacity}},`p-${d.id}`))]}),v(fd,{disabled:i})]})},gd=({theme:e,audioPower:t,audioBands:r,seed:n,hideShapes:o=!1,disableVignette:a=!1,paused:i=!1})=>{nd(e.lyricsIcons);const s=ee(()=>{const c=["circle","square","triangle","cross"];let u=0;return Array.from({length:15}).map((d,f)=>{const g=u<6&&Math.random()>.7?Math.random():null;return g!==null&&(u+=1),{id:f,type:c[Math.floor(Math.random()*c.length)],iconSlot:g,initialX:Math.random()*100,initialY:Math.random()*100,size:40+Math.random()*100,duration:g!==null?20+Math.random()*20:30+Math.random()*30,delay:Math.random()*5,opacity:.11+Math.random()*.08,reverse:Math.random()>.5,filled:Math.random()<.3,initialRotation:Math.random()*360}})},[n]),l=ee(()=>Array.from({length:20}).map((c,u)=>({id:u,size:Math.random()*4+1,left:Math.random()*100,top:Math.random()*100,opacity:Math.random()*.3,duration:15+Math.random()*20,delay:Math.random()*10})),[n]);return v(He.div,{className:"absolute inset-0",initial:!1,animate:{opacity:1},exit:{opacity:0},transition:{duration:.6,ease:"easeInOut"},children:v(dd,{theme:e,audioPower:t,audioBands:r,shapes:s,particles:l,hideShapes:o,disableVignette:a,paused:i})})},md=Ve.memo(e=>{const t=String(e.seed??"default");return v("div",{className:"absolute inset-0 overflow-hidden pointer-events-none",children:v(Pr,{mode:"sync",children:v(gd,{...e},t)})})},(e,t)=>{if(e.seed!==t.seed||e.audioPower!==t.audioPower||e.hideShapes!==t.hideShapes||e.disableVignette!==t.disableVignette||e.paused!==t.paused)return!1;const r=e.audioBands,n=t.audioBands;if(!r!=!n)return!1;let o=!0;if(r&&n&&(o=r.bass===n.bass&&r.lowMid===n.lowMid&&r.mid===n.mid&&r.vocal===n.vocal&&r.treble===n.treble),!o)return!1;const a=e.theme,i=t.theme,s=a.backgroundColor===i.backgroundColor&&a.primaryColor===i.primaryColor&&a.secondaryColor===i.secondaryColor&&a.accentColor===i.accentColor,l=!!(a.lyricsIcons===i.lyricsIcons||a.lyricsIcons?.length===i.lyricsIcons?.length&&a.lyricsIcons?.every((c,u)=>c===i.lyricsIcons?.[u]));return s&&l}),hd=md,pd=Ft({mode:"common",order:10,labelKey:"options.visualizerBackgroundModeCommon",labelFallback:"Common",glyph:J(ge,{children:[v("path",{d:"M4 17l5-8 5 8z"}),v("circle",{cx:"17.5",cy:"8.5",r:"3",opacity:"0.55"})]}),command:{title:"Background: Common",description:"Switch background to general layout",keywords:["background general","common","general","\u901A\u7528\u80CC\u666F","ty","\u80CC\u666F\u5207\u6362\u5230 \u901A\u7528","\u80CC\u666F\u5207\u6362\u5230\u901A\u7528"]},song:({config:e,coverUrl:t,seed:r,staticMode:n})=>[n?null:r??null,e?.common?.useCoverColorBg?t??null:null],render:({config:e,theme:t,coverUrl:r,audioPower:n,audioBands:o,seed:a,staticMode:i,paused:s})=>{const l=e?.common,c=l?.useCoverColorBg??!1;return J(ge,{children:[c&&v("div",{className:"absolute inset-0 z-0",children:v(rd,{coverUrl:r,theme:t})}),v("div",{className:"absolute inset-0 z-0 transition-all duration-1000",style:{backgroundColor:t.backgroundColor,opacity:c?l?.opacity??.75:1}}),!i&&v("div",{className:"absolute inset-0 z-0",children:v(hd,{theme:t,audioPower:n,audioBands:o,seed:a,hideShapes:l?.disableGeometricBackground??!1,disableVignette:l?.disableVignette??!1,paused:s})})]})},renderSettingsPanel:e=>v(Fr,{...e}),renderQuickControls:({config:e,actions:t,t:r})=>{const n=e?.common?.useCoverColorBg??!1,o=!(e?.common?.disableVignette??!1);return J(ge,{children:[v(St,{active:n,label:r(n?"theme.addCoverColor":"theme.useDefaultColor"),onToggle:()=>t?.common?.onCoverColorChange?.(!n),children:v(Nf,{size:14})}),v(St,{active:o,label:r("options.visualizerVignette"),onToggle:()=>t?.common?.onDisableVignetteChange?.(o),children:v(Cf,{size:14})})]})},resetSettings:e=>{e?.common?.onOpacityChange?.(.75),e?.common?.onCoverColorChange?.(!1),e?.common?.onDisableVignetteChange?.(!1),e?.common?.onDisableGeometricChange?.(!1)}});ie();var vd=`#version 300 es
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
      }`,Ns=1920*1080*4,Sd=class{parentElement;canvasElement;gl;program=null;uniformLocations={};fragmentShader;rafId=null;lastRenderTime=0;currentFrame=0;speed=0;currentSpeed=0;providedUniforms;mipmaps=[];hasBeenDisposed=!1;resolutionChanged=!0;textures=new Map;minPixelRatio;maxPixelCount;isSafari=bd();uniformCache={};textureUnitMap=new Map;ownerDocument;constructor(e,t,r,n,o=0,a=0,i=2,s=Ns,l=[]){if(e?.nodeType===1)this.parentElement=e;else throw new Error("Paper Shaders: parent element must be an HTMLElement");if(this.ownerDocument=e.ownerDocument,!this.ownerDocument.querySelector("style[data-paper-shader]")){const d=this.ownerDocument.createElement("style");d.innerHTML=Ad,d.setAttribute("data-paper-shader",""),this.ownerDocument.head.prepend(d)}const c=this.ownerDocument.createElement("canvas");this.canvasElement=c,this.parentElement.prepend(c),this.fragmentShader=t,this.providedUniforms=r,this.mipmaps=l,this.currentFrame=a,this.minPixelRatio=i,this.maxPixelCount=s;const u=c.getContext("webgl2",n);if(!u)throw new Error("Paper Shaders: WebGL is not supported in this browser");this.gl=u,this.initProgram(),this.setupPositionAttribute(),this.setupUniforms(),this.setUniformValues(this.providedUniforms),this.setupResizeObserver(),visualViewport?.addEventListener("resize",this.handleVisualViewportChange),this.setupIntersectionObserver(),this.setSpeed(o),this.parentElement.setAttribute("data-paper-shader",""),this.parentElement.paperShaderMount=this,this.ownerDocument.addEventListener("visibilitychange",this.handleDocumentVisibilityChange)}initProgram=()=>{const e=yd(this.gl,vd,this.fragmentShader);e&&(this.program=e)};setupPositionAttribute=()=>{const e=this.gl.getAttribLocation(this.program,"a_position"),t=this.gl.createBuffer();this.gl.bindBuffer(this.gl.ARRAY_BUFFER,t);const r=[-1,-1,1,-1,-1,1,-1,1,1,-1,1,1];this.gl.bufferData(this.gl.ARRAY_BUFFER,new Float32Array(r),this.gl.STATIC_DRAW),this.gl.enableVertexAttribArray(e),this.gl.vertexAttribPointer(e,2,this.gl.FLOAT,!1,0,0)};setupUniforms=()=>{const e={u_time:this.gl.getUniformLocation(this.program,"u_time"),u_pixelRatio:this.gl.getUniformLocation(this.program,"u_pixelRatio"),u_resolution:this.gl.getUniformLocation(this.program,"u_resolution")};Object.entries(this.providedUniforms).forEach(([t,r])=>{if(e[t]=this.gl.getUniformLocation(this.program,t),r instanceof HTMLImageElement){const n=`${t}AspectRatio`;e[n]=this.gl.getUniformLocation(this.program,n)}}),this.uniformLocations=e};renderScale=1;parentWidth=0;parentHeight=0;parentDevicePixelWidth=0;parentDevicePixelHeight=0;devicePixelsSupported=!1;intersectionObserver=null;isInViewport=!0;resizeObserver=null;setupResizeObserver=()=>{this.resizeObserver=new ResizeObserver(([e])=>{if(e?.borderBoxSize[0]){const t=e.devicePixelContentBoxSize?.[0];t!==void 0&&(this.devicePixelsSupported=!0,this.parentDevicePixelWidth=t.inlineSize,this.parentDevicePixelHeight=t.blockSize),this.parentWidth=e.borderBoxSize[0].inlineSize,this.parentHeight=e.borderBoxSize[0].blockSize}this.handleResize()}),this.resizeObserver.observe(this.parentElement)};setupIntersectionObserver=()=>{const e=this.ownerDocument.defaultView;e?.IntersectionObserver&&(this.intersectionObserver=new e.IntersectionObserver(([t])=>{this.isInViewport=t?.isIntersecting??!0,this.updateCurrentSpeed()}),this.intersectionObserver.observe(this.parentElement))};handleVisualViewportChange=()=>{this.resizeObserver?.disconnect(),this.setupResizeObserver()};handleResize=()=>{let e=0,t=0;const r=Math.max(1,window.devicePixelRatio),n=visualViewport?.scale??1;if(this.devicePixelsSupported){const c=Math.max(1,this.minPixelRatio/r);e=this.parentDevicePixelWidth*c*n,t=this.parentDevicePixelHeight*c*n}else{let c=Math.max(r,this.minPixelRatio)*n;if(this.isSafari){const u=xd(this.ownerDocument);c*=Math.max(1,u)}e=Math.round(this.parentWidth)*c,t=Math.round(this.parentHeight)*c}const o=Math.sqrt(this.maxPixelCount)/Math.sqrt(e*t),a=Math.min(1,o),i=Math.round(e*a),s=Math.round(t*a),l=i/Math.round(this.parentWidth);(this.canvasElement.width!==i||this.canvasElement.height!==s||this.renderScale!==l)&&(this.renderScale=l,this.canvasElement.width=i,this.canvasElement.height=s,this.resolutionChanged=!0,this.gl.viewport(0,0,this.gl.canvas.width,this.gl.canvas.height),this.render(performance.now()))};render=e=>{if(this.hasBeenDisposed)return;if(this.program===null){console.warn("Tried to render before program or gl was initialized");return}const t=e-this.lastRenderTime;this.lastRenderTime=e,this.currentSpeed!==0&&(this.currentFrame+=t*this.currentSpeed),this.gl.clear(this.gl.COLOR_BUFFER_BIT),this.gl.useProgram(this.program),this.gl.uniform1f(this.uniformLocations.u_time,this.currentFrame*.001),this.resolutionChanged&&(this.gl.uniform2f(this.uniformLocations.u_resolution,this.gl.canvas.width,this.gl.canvas.height),this.gl.uniform1f(this.uniformLocations.u_pixelRatio,this.renderScale),this.resolutionChanged=!1),this.gl.drawArrays(this.gl.TRIANGLES,0,6),this.currentSpeed!==0?this.requestRender():this.rafId=null};requestRender=()=>{this.rafId!==null&&tt(this.rafId),this.rafId=je(this.render)};setTextureUniform=(e,t)=>{if(!t.complete||t.naturalWidth===0)throw new Error(`Paper Shaders: image for uniform ${e} must be fully loaded`);const r=this.textures.get(e);r&&this.gl.deleteTexture(r),this.textureUnitMap.has(e)||this.textureUnitMap.set(e,this.textureUnitMap.size);const n=this.textureUnitMap.get(e);this.gl.activeTexture(this.gl.TEXTURE0+n);const o=this.gl.createTexture();this.gl.bindTexture(this.gl.TEXTURE_2D,o),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_S,this.gl.CLAMP_TO_EDGE),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_T,this.gl.CLAMP_TO_EDGE),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MIN_FILTER,this.gl.LINEAR),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MAG_FILTER,this.gl.LINEAR),this.gl.texImage2D(this.gl.TEXTURE_2D,0,this.gl.RGBA,this.gl.RGBA,this.gl.UNSIGNED_BYTE,t),this.mipmaps.includes(e)&&(this.gl.generateMipmap(this.gl.TEXTURE_2D),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MIN_FILTER,this.gl.LINEAR_MIPMAP_LINEAR));const a=this.gl.getError();if(a!==this.gl.NO_ERROR||o===null){console.error("Paper Shaders: WebGL error when uploading texture:",a);return}this.textures.set(e,o);const i=this.uniformLocations[e];if(i){this.gl.uniform1i(i,n);const s=`${e}AspectRatio`,l=this.uniformLocations[s];if(l){const c=t.naturalWidth/t.naturalHeight;this.gl.uniform1f(l,c)}}};areUniformValuesEqual=(e,t)=>e===t?!0:Array.isArray(e)&&Array.isArray(t)&&e.length===t.length?e.every((r,n)=>this.areUniformValuesEqual(r,t[n])):!1;setUniformValues=e=>{this.gl.useProgram(this.program),Object.entries(e).forEach(([t,r])=>{let n=r;if(r instanceof HTMLImageElement&&(n=`${r.src.slice(0,200)}|${r.naturalWidth}x${r.naturalHeight}`),this.areUniformValuesEqual(this.uniformCache[t],n))return;this.uniformCache[t]=n;const o=this.uniformLocations[t];if(!o){console.warn(`Uniform location for ${t} not found`);return}if(r instanceof HTMLImageElement)this.setTextureUniform(t,r);else if(Array.isArray(r)){let a=null,i=null;if(r[0]!==void 0&&Array.isArray(r[0])){const s=r[0].length;if(r.every(l=>l.length===s))a=r.flat(),i=s;else{console.warn(`All child arrays must be the same length for ${t}`);return}}else a=r,i=a.length;switch(i){case 2:this.gl.uniform2fv(o,a);break;case 3:this.gl.uniform3fv(o,a);break;case 4:this.gl.uniform4fv(o,a);break;case 9:this.gl.uniformMatrix3fv(o,!1,a);break;case 16:this.gl.uniformMatrix4fv(o,!1,a);break;default:console.warn(`Unsupported uniform array length: ${i}`)}}else typeof r=="number"?this.gl.uniform1f(o,r):typeof r=="boolean"?this.gl.uniform1i(o,r?1:0):console.warn(`Unsupported uniform type for ${t}: ${typeof r}`)})};getCurrentFrame=()=>this.currentFrame;setFrame=e=>{this.currentFrame=e,this.lastRenderTime=performance.now(),this.render(performance.now())};setSpeed=(e=1)=>{this.speed=e,this.updateCurrentSpeed()};updateCurrentSpeed=()=>{this.setCurrentSpeed(this.ownerDocument.hidden||!this.isInViewport?0:this.speed)};setCurrentSpeed=e=>{this.currentSpeed=e,this.rafId===null&&e!==0&&(this.lastRenderTime=performance.now(),this.rafId=je(this.render)),this.rafId!==null&&e===0&&(tt(this.rafId),this.rafId=null)};setMaxPixelCount=(e=Ns)=>{this.maxPixelCount=e,this.handleResize()};setMinPixelRatio=(e=2)=>{this.minPixelRatio=e,this.handleResize()};setUniforms=e=>{this.setUniformValues(e),this.providedUniforms={...this.providedUniforms,...e},this.render(performance.now())};handleDocumentVisibilityChange=()=>{this.updateCurrentSpeed()};dispose=()=>{this.hasBeenDisposed=!0,this.rafId!==null&&(tt(this.rafId),this.rafId=null),this.gl&&this.program&&(this.textures.forEach(e=>{this.gl.deleteTexture(e)}),this.textures.clear(),this.gl.deleteProgram(this.program),this.program=null,this.gl.bindBuffer(this.gl.ARRAY_BUFFER,null),this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER,null),this.gl.bindRenderbuffer(this.gl.RENDERBUFFER,null),this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,null),this.gl.getError()),this.resizeObserver&&(this.resizeObserver.disconnect(),this.resizeObserver=null),this.intersectionObserver&&(this.intersectionObserver.disconnect(),this.intersectionObserver=null),visualViewport?.removeEventListener("resize",this.handleVisualViewportChange),this.ownerDocument.removeEventListener("visibilitychange",this.handleDocumentVisibilityChange),this.uniformLocations={},this.canvasElement.remove(),delete this.parentElement.paperShaderMount}};function Es(e,t,r){const n=e.createShader(t);return n?(e.shaderSource(n,r),e.compileShader(n),e.getShaderParameter(n,e.COMPILE_STATUS)?n:(console.error("An error occurred compiling the shaders: "+e.getShaderInfoLog(n)),e.deleteShader(n),null)):null}function yd(e,t,r){const n=e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT),o=n?n.precision:null;o&&o<23&&(t=t.replace(/precision\s+(lowp|mediump)\s+float;/g,"precision highp float;"),r=r.replace(/precision\s+(lowp|mediump)\s+float/g,"precision highp float").replace(/\b(uniform|varying|attribute)\s+(lowp|mediump)\s+(\w+)/g,"$1 highp $3"));const a=Es(e,e.VERTEX_SHADER,t),i=Es(e,e.FRAGMENT_SHADER,r);if(!a||!i)return null;const s=e.createProgram();return s?(e.attachShader(s,a),e.attachShader(s,i),e.linkProgram(s),e.getProgramParameter(s,e.LINK_STATUS)?(e.detachShader(s,a),e.detachShader(s,i),e.deleteShader(a),e.deleteShader(i),s):(console.error("Unable to initialize the shader program: "+e.getProgramInfoLog(s)),e.deleteProgram(s),e.deleteShader(a),e.deleteShader(i),null)):null}var Ad=`@layer paper-shaders {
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
      }`;function bd(){const e=navigator.userAgent.toLowerCase();return e.includes("safari")&&!e.includes("chrome")&&!e.includes("android")}function xd(e){const t=visualViewport?.scale??1,r=visualViewport?.width??window.innerWidth,n=window.innerWidth-e.documentElement.clientWidth,o=t*r+n,a=outerWidth/o,i=Math.round(100*a);return i%5===0?i/100:i===33?.3333333333333333:i===67?.6666666666666666:i===133?1.3333333333333333:a}var re={fit:"contain",scale:1,rotation:0,offsetX:0,offsetY:0,originX:.5,originY:.5,worldWidth:0,worldHeight:0},Eo={fit:"none",scale:1,rotation:0,offsetX:0,offsetY:0,originX:.5,originY:.5,worldWidth:0,worldHeight:0},At={none:0,contain:1,cover:2},bt=`
      #define TWO_PI 6.28318530718
      #define PI 3.14159265358979323846
      `,cr=`
      vec2 rotate(vec2 uv, float th) {
        return mat2(cos(th), sin(th), -sin(th), cos(th)) * uv;
      }
      `,wd=`
        float hash11(float p) {
          p = fract(p * 0.3183099) + 0.1;
          p *= p + 19.19;
          return fract(p * p);
        }
      `,Vt=`
        float hash21(vec2 p) {
          p = fract(p * vec2(0.3183099, 0.3678794)) + 0.1;
          p += dot(p, p + 19.19);
          return fract(p.x * p.y);
        }
      `,_d=`
        float randomR(vec2 p) {
          vec2 uv = floor(p) / 100. + .5;
          return texture(u_noiseTexture, fract(uv)).r;
        }
      `,Md=`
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
      `,Cd=`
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
      `,Bs={maxColorCount:10},Nd=`#version 300 es
      precision mediump float;
      
      uniform float u_time;
      
      uniform vec4 u_colors[${Bs.maxColorCount}];
      uniform float u_colorsCount;
      
      uniform float u_distortion;
      uniform float u_swirl;
      uniform float u_grainMixer;
      uniform float u_grainOverlay;
      
      in vec2 v_objectUV;
      out vec4 fragColor;
      
      ${bt}
      ${cr}
      ${Vt}
      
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
      
        for (int i = 0; i < ${Bs.maxColorCount}; i++) {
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
      `,Ed=`#version 300 es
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
      
      ${Md}
      ${bt}
      ${wd}
      ${Vt}
      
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
      `,Bd={simplex:1,warp:2,dots:3,wave:4,ripple:5,swirl:6,sphere:7},ks={random:1,"2x2":2,"4x4":3,"8x8":4},kd=`#version 300 es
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
      
      ${bt}
      ${cr}
      ${_d}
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
      
      ${Cd}
      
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
      `,Td=`#version 300 es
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
      
      ${bt}
      ${cr}
      ${Vt}
      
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
      `,Od={lines:1,linesIrregular:2,wave:3,zigzag:4,pattern:5},Rd={prism:1,lens:2,contour:3,cascade:4,flat:5},Id=`#version 300 es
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
      
      
      ${Vt}
      ${bt}
      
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
      `,Ld={maxSamples:50},Fd=`#version 300 es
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
      
      ${bt}
      ${Vt}
      ${cr}
      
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
      
        for (int i = 0; i < ${Ld.maxSamples}; i++) {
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
      `,Pd=`#version 300 es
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
      
      ${bt}
      ${cr}
      ${Vt}
      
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
      `,Dd={classic:0,gooey:1,holes:2,soft:3},Ud={square:0,hex:1};function Oe(e){if(Array.isArray(e))return e.length===4?e:e.length===3?[...e,1]:zt;if(typeof e!="string")return zt;let t,r,n,o=1;if(e.startsWith("#"))[t,r,n,o]=Vd(e);else if(e.startsWith("rgb")){const a=zd(e);if(a===null)return zt;[t,r,n,o]=a}else if(e.startsWith("hsl")){const a=Gd(e);if(a===null)return zt;[t,r,n,o]=Wd(a)}else return console.error("Unsupported color format",e),zt;return[Ur(t,0,1),Ur(r,0,1),Ur(n,0,1),Ur(o,0,1)]}function Vd(e){if(e=e.replace(/^#/,""),(e.length===3||e.length===4)&&(e=e.split("").map(a=>a+a).join("")),e.length===6&&(e=e+"ff"),!/^[0-9a-f]{8}$/i.test(e))return console.warn("Invalid hex color"),zt;const t=parseInt(e.slice(0,2),16)/255,r=parseInt(e.slice(2,4),16)/255,n=parseInt(e.slice(4,6),16)/255,o=parseInt(e.slice(6,8),16)/255;return[t,r,n,o]}function zd(e){const t=e.match(/^rgba?\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*([0-9.]+))?\s*\)$/i);return t?[parseInt(t[1]??"0")/255,parseInt(t[2]??"0")/255,parseInt(t[3]??"0")/255,t[4]===void 0?1:parseFloat(t[4])]:null}function Gd(e){const t=e.match(/^hsla?\s*\(\s*(\d+)\s*,\s*(\d+)%\s*,\s*(\d+)%\s*(?:,\s*([0-9.]+))?\s*\)$/i);return t?[parseInt(t[1]??"0"),parseInt(t[2]??"0"),parseInt(t[3]??"0"),t[4]===void 0?1:parseFloat(t[4])]:null}function Wd(e){const[t,r,n,o]=e,a=t/360,i=r/100,s=n/100;let l,c,u;if(r===0)l=c=u=s;else{const d=(p,m,h)=>(h<0&&(h+=1),h>1&&(h-=1),h<.16666666666666666?p+(m-p)*6*h:h<.5?m:h<.6666666666666666?p+(m-p)*(.6666666666666666-h)*6:p),f=s<.5?s*(1+i):s+i-s*i,g=2*s-f;l=d(g,f,a+.3333333333333333),c=d(g,f,a),u=d(g,f,a-.3333333333333333)}return[l,c,u,o]}var Ur=(e,t,r)=>Math.min(Math.max(e,t),r),zt=[.5,.5,.5,1];function Hd(){if(typeof window>"u")return;const e=new Image;return e.src=Qd,e}var Qd="data:image/png;base64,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",Kd="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";function Yd(e){const t=U(void 0),r=qe(n=>{const o=e.map(a=>{if(a!=null){if(typeof a=="function"){const i=a,s=i(n);return typeof s=="function"?s:()=>{i(null)}}return a.current=n,()=>{a.current=null}}});return()=>{o.forEach(a=>a?.())}},e);return ee(()=>e.every(n=>n==null)?null:n=>{t.current&&(t.current(),t.current=void 0),n!=null&&(t.current=r(n))},e)}function Ts(e){if(e.naturalWidth<1024&&e.naturalHeight<1024){if(e.naturalWidth<1||e.naturalHeight<1)return;const t=e.naturalWidth/e.naturalHeight;e.width=Math.round(t>1?1024*t:1024),e.height=Math.round(t>1?1024:1024/t)}}async function Os(e){const t={},r=[],n=a=>{try{return a.startsWith("/")||new URL(a),!0}catch{return!1}},o=a=>{try{return a.startsWith("/")?!1:new URL(a,window.location.origin).origin!==window.location.origin}catch{return!1}};return Object.entries(e).forEach(([a,i])=>{if(typeof i=="string"){const s=i||Kd;if(!n(s)){console.warn(`Uniform "${a}" has invalid URL "${s}". Skipping image loading.`);return}const l=new Promise((c,u)=>{const d=new Image;o(s)&&(d.crossOrigin="anonymous"),d.onload=()=>{Ts(d),t[a]=d,c()},d.onerror=()=>{console.error(`Could not set uniforms. Failed to load image at ${s}`),u()},d.src=s});r.push(l)}else if(i instanceof HTMLImageElement){const s=i.decode().then(()=>{Ts(i),t[a]=i});r.push(s)}else t[a]=i}),await Promise.all(r),t}var ct=it(function({fragmentShader:t,uniforms:r,webGlContextAttributes:n,speed:o=0,frame:a=0,width:i,height:s,minPixelRatio:l,maxPixelCount:c,mipmaps:u,style:d,...f},g){const[p,m]=Se(!1),h=U(null),S=U(null),x=U(n);ue(()=>((async()=>{const y=await Os(r);h.current&&!S.current&&(S.current=new Sd(h.current,t,y,x.current,o,a,l,c,u),m(!0))})(),()=>{S.current?.dispose(),S.current=null}),[t]),ue(()=>{let _=!1;return(async()=>{const N=await Os(r);_||S.current?.setUniforms(N)})(),()=>{_=!0}},[r,p]),ue(()=>{S.current?.setSpeed(o)},[o,p]),ue(()=>{S.current?.setMaxPixelCount(c)},[c,p]),ue(()=>{S.current?.setMinPixelRatio(l)},[l,p]),ue(()=>{S.current?.setFrame(a)},[a,p]);const w=Yd([h,g]);return v("div",{ref:w,style:i!==void 0||s!==void 0?{width:typeof i=="string"&&isNaN(+i)===!1?+i:i,height:typeof s=="string"&&isNaN(+s)===!1?+s:s,...d}:d,...f})});ct.displayName="ShaderMount";function ur(e,t){if(Object.keys(e).length!==Object.keys(t).length)return!1;for(const r in e){if(r==="colors"){const n=Array.isArray(e.colors),o=Array.isArray(t.colors);if(!n||!o){if(Object.is(e.colors,t.colors)===!1)return!1;continue}if(e.colors?.length!==t.colors?.length||!e.colors?.every((a,i)=>a===t.colors?.[i]))return!1;continue}if(Object.is(e[r],t[r])===!1)return!1}return!0}var Ae={name:"Default",params:{...re,speed:1,frame:0,colors:["#e0eaff","#241d9a","#f75092","#9f50d3"],distortion:.8,swirl:.1,grainMixer:0,grainOverlay:0}},ZS={name:"Purple",params:{...re,speed:.6,frame:0,colors:["#aaa7d7","#3c2b8e"],distortion:1,swirl:1,grainMixer:0,grainOverlay:0}},$S={name:"Beach",params:{...re,speed:.1,frame:0,colors:["#bcecf6","#00aaff","#00f7ff","#ffd447"],distortion:.8,swirl:.35,grainMixer:0,grainOverlay:0}},ey={name:"Ink",params:{...re,speed:1,frame:0,colors:["#ffffff","#000000"],distortion:1,swirl:.2,rotation:90,grainMixer:0,grainOverlay:0}},jd=st(it(function({speed:t=Ae.params.speed,frame:r=Ae.params.frame,colors:n=Ae.params.colors,distortion:o=Ae.params.distortion,swirl:a=Ae.params.swirl,grainMixer:i=Ae.params.grainMixer,grainOverlay:s=Ae.params.grainOverlay,fit:l=Ae.params.fit,rotation:c=Ae.params.rotation,scale:u=Ae.params.scale,originX:d=Ae.params.originX,originY:f=Ae.params.originY,offsetX:g=Ae.params.offsetX,offsetY:p=Ae.params.offsetY,worldWidth:m=Ae.params.worldWidth,worldHeight:h=Ae.params.worldHeight,...S},x){const w={u_colors:n.map(Oe),u_colorsCount:n.length,u_distortion:o,u_swirl:a,u_grainMixer:i,u_grainOverlay:s,u_fit:At[l],u_rotation:c,u_scale:u,u_offsetX:g,u_offsetY:p,u_originX:d,u_originY:f,u_worldWidth:m,u_worldHeight:h};return v(ct,{...S,ref:x,speed:t,frame:r,fragmentShader:Nd,uniforms:w})}),ur),be={name:"Default",params:{...Eo,speed:1,frame:0,scale:.6,colorBack:"#000000",colorFront:"#00b2ff",shape:"sphere",type:"4x4",size:2}},ty={name:"Sine Wave",params:{...Eo,speed:1,frame:0,colorBack:"#730d54",colorFront:"#00becc",shape:"wave",type:"4x4",size:11,scale:1.2}},ry={name:"Bugs",params:{...Eo,speed:1,frame:0,colorBack:"#000000",colorFront:"#008000",shape:"dots",type:"random",size:9}},ny={name:"Ripple",params:{...re,speed:1,frame:0,colorBack:"#603520",colorFront:"#c67953",shape:"ripple",type:"2x2",size:3}},oy={name:"Swirl",params:{...re,speed:1,frame:0,colorBack:"#00000000",colorFront:"#47a8e1",shape:"swirl",type:"8x8",size:2}},ay={name:"Warp",params:{...re,speed:1,frame:0,colorBack:"#301c2a",colorFront:"#56ae6c",shape:"warp",type:"4x4",size:2.5}},Xd=st(it(function({speed:t=be.params.speed,frame:r=be.params.frame,colorBack:n=be.params.colorBack,colorFront:o=be.params.colorFront,shape:a=be.params.shape,type:i=be.params.type,pxSize:s,size:l=s===void 0?be.params.size:s,fit:c=be.params.fit,scale:u=be.params.scale,rotation:d=be.params.rotation,originX:f=be.params.originX,originY:g=be.params.originY,offsetX:p=be.params.offsetX,offsetY:m=be.params.offsetY,worldWidth:h=be.params.worldWidth,worldHeight:S=be.params.worldHeight,...x},w){const _={u_colorBack:Oe(n),u_colorFront:Oe(o),u_shape:Bd[a],u_type:ks[i],u_pxSize:l,u_fit:At[c],u_scale:u,u_rotation:d,u_offsetX:p,u_offsetY:m,u_originX:f,u_originY:g,u_worldWidth:h,u_worldHeight:S};return v(ct,{...x,ref:w,speed:t,frame:r,fragmentShader:Ed,uniforms:_})})),se={name:"Default",params:{...re,fit:"cover",scale:.6,speed:0,frame:0,colorFront:"#9fadbc",colorBack:"#ffffff",contrast:.3,roughness:.4,fiber:.3,fiberSize:.2,crumples:.3,crumpleSize:.35,folds:.65,foldCount:5,fade:0,drops:.2,seed:5.8}},iy={name:"Abstract",params:{...re,fit:"cover",speed:0,frame:0,scale:.6,colorFront:"#00eeff",colorBack:"#ff0a81",contrast:.85,roughness:0,fiber:.1,fiberSize:.2,crumples:0,crumpleSize:.3,folds:1,foldCount:3,fade:0,drops:.2,seed:2.2}},sy={name:"Cardboard",params:{...re,fit:"cover",speed:0,frame:0,scale:.6,colorFront:"#c7b89e",colorBack:"#999180",contrast:.4,roughness:0,fiber:.35,fiberSize:.14,crumples:.7,crumpleSize:.1,folds:0,foldCount:1,fade:0,drops:.1,seed:1.6}},ly={name:"Details",params:{...re,speed:0,frame:0,fit:"cover",scale:3,colorFront:"#00000000",colorBack:"#00000000",contrast:0,roughness:1,fiber:.27,fiberSize:.22,crumples:1,crumpleSize:.5,folds:1,foldCount:15,fade:0,drops:0,seed:6}},Jd=st(it(function({speed:t=se.params.speed,frame:r=se.params.frame,colorFront:n=se.params.colorFront,colorBack:o=se.params.colorBack,image:a="",contrast:i=se.params.contrast,roughness:s=se.params.roughness,fiber:l=se.params.fiber,crumples:c=se.params.crumples,folds:u=se.params.folds,drops:d=se.params.drops,seed:f=se.params.seed,fiberScale:g,fiberSize:p=g===void 0?se.params.fiberSize:.2/g,crumplesScale:m,crumpleSize:h=m===void 0?se.params.crumpleSize:.2/m,blur:S,fade:x=S===void 0?se.params.fade:S,foldsNumber:w,foldCount:_=w===void 0?se.params.foldCount:w,fit:y=se.params.fit,scale:N=se.params.scale,rotation:F=se.params.rotation,originX:B=se.params.originX,originY:b=se.params.originY,offsetX:A=se.params.offsetX,offsetY:M=se.params.offsetY,worldWidth:T=se.params.worldWidth,worldHeight:k=se.params.worldHeight,...I},D){const G=typeof window<"u"&&{u_noiseTexture:Hd()},E={u_image:a,u_colorFront:Oe(n),u_colorBack:Oe(o),u_contrast:i,u_roughness:s,u_fiber:l,u_fiberSize:p,u_crumples:c,u_crumpleSize:h,u_foldCount:_,u_folds:u,u_fade:x,u_drops:d,u_seed:f,...G,u_fit:At[y],u_scale:N,u_rotation:F,u_offsetX:A,u_offsetY:M,u_originX:B,u_originY:b,u_worldWidth:T,u_worldHeight:k};return v(ct,{...I,ref:D,speed:t,frame:r,fragmentShader:kd,mipmaps:["u_image"],uniforms:E})}),ur),Y={name:"Default",params:{...re,fit:"cover",speed:0,frame:0,colorBack:"#00000000",colorShadow:"#000000",colorHighlight:"#ffffff",shadows:.25,size:.5,angle:0,distortionShape:"prism",highlights:.1,shape:"lines",distortion:.5,shift:0,blur:0,edges:.25,stretch:0,margin:0,marginLeft:0,marginRight:0,marginTop:0,marginBottom:0,grainMixer:0,grainOverlay:0}},cy={name:"Waves",params:{...re,fit:"cover",scale:1.2,speed:0,frame:0,colorBack:"#00000000",colorShadow:"#000000",colorHighlight:"#ffffff",shadows:0,size:.9,angle:0,distortionShape:"contour",highlights:0,shape:"wave",distortion:.5,shift:0,blur:.1,edges:.5,stretch:1,margin:0,marginLeft:0,marginRight:0,marginTop:0,marginBottom:0,grainMixer:0,grainOverlay:.05}},uy={name:"Abstract",params:{...re,fit:"cover",scale:4,speed:0,frame:0,colorBack:"#00000000",colorShadow:"#000000",colorHighlight:"#ffffff",shadows:0,size:.7,angle:30,distortionShape:"flat",highlights:0,shape:"linesIrregular",distortion:1,shift:0,blur:1,edges:.5,stretch:1,margin:0,marginLeft:0,marginRight:0,marginTop:0,marginBottom:0,grainMixer:.1,grainOverlay:.1}},fy={name:"Folds",params:{...re,fit:"cover",speed:0,frame:0,colorBack:"#00000000",colorShadow:"#000000",colorHighlight:"#ffffff",shadows:.4,size:.4,angle:0,distortionShape:"cascade",highlights:0,shape:"lines",distortion:.75,shift:0,blur:.25,edges:.5,stretch:0,margin:.1,marginLeft:.1,marginRight:.1,marginTop:.1,marginBottom:.1,grainMixer:0,grainOverlay:0}},qd=st(it(function({speed:t=Y.params.speed,frame:r=Y.params.frame,colorBack:n=Y.params.colorBack,colorShadow:o=Y.params.colorShadow,colorHighlight:a=Y.params.colorHighlight,image:i="",shadows:s=Y.params.shadows,angle:l=Y.params.angle,distortion:c=Y.params.distortion,distortionShape:u=Y.params.distortionShape,highlights:d=Y.params.highlights,shape:f=Y.params.shape,shift:g=Y.params.shift,blur:p=Y.params.blur,edges:m=Y.params.edges,margin:h,marginLeft:S=h??Y.params.marginLeft,marginRight:x=h??Y.params.marginRight,marginTop:w=h??Y.params.marginTop,marginBottom:_=h??Y.params.marginBottom,grainMixer:y=Y.params.grainMixer,grainOverlay:N=Y.params.grainOverlay,stretch:F=Y.params.stretch,count:B,size:b=B===void 0?Y.params.size:Math.pow(1/(B*1.6),1/6)/.7-.5,fit:A=Y.params.fit,scale:M=Y.params.scale,rotation:T=Y.params.rotation,originX:k=Y.params.originX,originY:I=Y.params.originY,offsetX:D=Y.params.offsetX,offsetY:G=Y.params.offsetY,worldWidth:E=Y.params.worldWidth,worldHeight:R=Y.params.worldHeight,...O},z){const q={u_image:i,u_colorBack:Oe(n),u_colorShadow:Oe(o),u_colorHighlight:Oe(a),u_shadows:s,u_size:b,u_angle:l,u_distortion:c,u_shift:g,u_blur:p,u_edges:m,u_stretch:F,u_distortionShape:Rd[u],u_highlights:d,u_shape:Od[f],u_marginLeft:S,u_marginRight:x,u_marginTop:w,u_marginBottom:_,u_grainMixer:y,u_grainOverlay:N,u_fit:At[A],u_scale:M,u_rotation:T,u_offsetX:D,u_offsetY:G,u_originX:k,u_originY:I,u_worldWidth:E,u_worldHeight:R};return v(ct,{...O,ref:z,speed:t,frame:r,fragmentShader:Td,mipmaps:["u_image"],uniforms:q})})),ye={name:"Default",params:{...re,fit:"cover",speed:0,frame:0,colorFront:"#94ffaf",colorBack:"#000c38",colorHighlight:"#eaff94",type:"8x8",size:2,colorSteps:2,originalColors:!1,inverted:!1}},dy={name:"Retro",params:{...re,fit:"cover",speed:0,frame:0,colorFront:"#eeeeee",colorBack:"#5452ff",colorHighlight:"#eeeeee",type:"2x2",size:3,colorSteps:1,originalColors:!0,inverted:!1}},gy={name:"Noise",params:{...re,fit:"cover",speed:0,frame:0,colorFront:"#a2997c",colorBack:"#000000",colorHighlight:"#ededed",type:"random",size:1,colorSteps:1,originalColors:!1,inverted:!1}},my={name:"Natural",params:{...re,fit:"cover",speed:0,frame:0,colorFront:"#ffffff",colorBack:"#000000",colorHighlight:"#ffffff",type:"8x8",size:2,colorSteps:5,originalColors:!0,inverted:!1}},Zd=st(it(function({speed:t=ye.params.speed,frame:r=ye.params.frame,colorFront:n=ye.params.colorFront,colorBack:o=ye.params.colorBack,colorHighlight:a=ye.params.colorHighlight,image:i="",type:s=ye.params.type,colorSteps:l=ye.params.colorSteps,originalColors:c=ye.params.originalColors,inverted:u=ye.params.inverted,pxSize:d,size:f=d===void 0?ye.params.size:d,fit:g=ye.params.fit,scale:p=ye.params.scale,rotation:m=ye.params.rotation,originX:h=ye.params.originX,originY:S=ye.params.originY,offsetX:x=ye.params.offsetX,offsetY:w=ye.params.offsetY,worldWidth:_=ye.params.worldWidth,worldHeight:y=ye.params.worldHeight,...N},F){const B={u_image:i,u_colorFront:Oe(n),u_colorBack:Oe(o),u_colorHighlight:Oe(a),u_type:ks[s],u_pxSize:f,u_colorSteps:l,u_originalColors:c,u_inverted:u,u_fit:At[g],u_rotation:m,u_scale:p,u_offsetX:x,u_offsetY:w,u_originX:h,u_originY:S,u_worldWidth:_,u_worldHeight:y};return v(ct,{...N,ref:F,speed:t,frame:r,fragmentShader:Id,uniforms:B})}),ur),j={name:"Default",params:{...re,scale:1,fit:"contain",speed:0,frame:0,spread:.6,bias:1,angle:0,perspective:.1,count:35,dispersion:1,dispersionShift:0,dispersionColor:.6,focusCenter:.8,focusEdges:1,swirl:.35,noise:0,noiseFrequency:.25,noiseOffset:0,lensBulge:0,lensCircle:0,grainMixer:0,grainOverlay:0,imageX:0,imageY:0}},hy={name:"Fisheye",params:{...re,scale:1,fit:"contain",speed:0,frame:0,spread:.7,bias:1,angle:0,perspective:.75,count:15,dispersion:1,dispersionShift:0,dispersionColor:.7,focusCenter:.9,focusEdges:1,swirl:1,noise:0,noiseFrequency:.25,noiseOffset:0,lensBulge:.95,lensCircle:1,grainMixer:.5,grainOverlay:0,imageX:0,imageY:0}},py={name:"Duotone",params:{...re,fit:"contain",speed:0,frame:0,spread:.1,bias:0,angle:0,perspective:0,count:2,dispersion:1,dispersionShift:0,dispersionColor:.1,focusCenter:0,focusEdges:0,swirl:0,noise:0,noiseFrequency:.25,noiseOffset:0,lensBulge:0,lensCircle:0,grainMixer:.1,grainOverlay:.3,imageX:0,imageY:0}},vy={name:"Smoke",params:{...re,scale:1,fit:"contain",speed:0,frame:0,spread:.65,bias:-1,angle:0,perspective:.4,count:50,dispersion:0,dispersionShift:0,dispersionColor:.31,focusCenter:0,focusEdges:.6,swirl:0,noise:1,noiseFrequency:.35,noiseOffset:.3,lensBulge:0,lensCircle:0,grainMixer:0,grainOverlay:0,imageX:0,imageY:0}},$d=st(it(function({speed:t=j.params.speed,frame:r=j.params.frame,image:n="",spread:o=j.params.spread,bias:a=j.params.bias,angle:i=j.params.angle,perspective:s=j.params.perspective,count:l=j.params.count,dispersion:c=j.params.dispersion,dispersionShift:u=j.params.dispersionShift,dispersionColor:d=j.params.dispersionColor,focusCenter:f=j.params.focusCenter,focusEdges:g=j.params.focusEdges,swirl:p=j.params.swirl,noise:m=j.params.noise,noiseFrequency:h=j.params.noiseFrequency,noiseOffset:S=j.params.noiseOffset,lensBulge:x=j.params.lensBulge,lensCircle:w=j.params.lensCircle,grainMixer:_=j.params.grainMixer,grainOverlay:y=j.params.grainOverlay,imageX:N=j.params.imageX,imageY:F=j.params.imageY,fit:B=j.params.fit,scale:b=j.params.scale,rotation:A=j.params.rotation,originX:M=j.params.originX,originY:T=j.params.originY,offsetX:k=j.params.offsetX,offsetY:I=j.params.offsetY,worldWidth:D=j.params.worldWidth,worldHeight:G=j.params.worldHeight,...E},R){const O={u_image:n,u_spread:o,u_bias:a,u_angle:i,u_perspective:s,u_count:l,u_dispersion:c,u_dispersionShift:u,u_dispersionColor:d,u_focusCenter:f,u_focusEdges:g,u_swirl:p,u_noise:m,u_noiseFrequency:h,u_noiseOffset:S,u_lensBulge:x,u_lensCircle:w,u_grainMixer:_,u_grainOverlay:y,u_imageX:N,u_imageY:F,u_fit:At[B],u_rotation:A,u_scale:b,u_offsetX:k,u_offsetY:I,u_originX:M,u_originY:T,u_worldWidth:D,u_worldHeight:G};return v(ct,{...E,ref:R,speed:t,frame:r,fragmentShader:Fd,mipmaps:["u_image"],uniforms:O})}),ur),fe={name:"Default",params:{...re,fit:"cover",speed:0,frame:0,colorBack:"#f2f1e8",colorFront:"#2b2b2b",size:.5,radius:1.25,contrast:.4,originalColors:!1,inverted:!1,grainMixer:.2,grainOverlay:.2,grainSize:.5,grid:"hex",type:"gooey"}},Sy={name:"LED screen",params:{...re,fit:"cover",speed:0,frame:0,colorBack:"#000000",colorFront:"#29ff7b",size:.5,radius:1.5,contrast:.3,originalColors:!1,inverted:!1,grainMixer:0,grainOverlay:0,grainSize:.5,grid:"square",type:"soft"}},yy={name:"Mosaic",params:{...re,fit:"cover",speed:0,frame:0,colorBack:"#000000",colorFront:"#b2aeae",size:.6,radius:2,contrast:.01,originalColors:!0,inverted:!1,grainMixer:0,grainOverlay:0,grainSize:.5,grid:"hex",type:"classic"}},Ay={name:"Round and square",params:{...re,fit:"cover",speed:0,frame:0,colorBack:"#141414",colorFront:"#ff8000",size:.8,radius:1,contrast:1,originalColors:!1,inverted:!0,grainMixer:.05,grainOverlay:.3,grainSize:.5,grid:"square",type:"holes"}},e0=st(it(function({speed:t=fe.params.speed,frame:r=fe.params.frame,colorFront:n=fe.params.colorFront,colorBack:o=fe.params.colorBack,image:a="",size:i=fe.params.size,radius:s=fe.params.radius,contrast:l=fe.params.contrast,originalColors:c=fe.params.originalColors,inverted:u=fe.params.inverted,grainMixer:d=fe.params.grainMixer,grainOverlay:f=fe.params.grainOverlay,grainSize:g=fe.params.grainSize,grid:p=fe.params.grid,type:m=fe.params.type,fit:h=fe.params.fit,scale:S=fe.params.scale,rotation:x=fe.params.rotation,originX:w=fe.params.originX,originY:_=fe.params.originY,offsetX:y=fe.params.offsetX,offsetY:N=fe.params.offsetY,worldWidth:F=fe.params.worldWidth,worldHeight:B=fe.params.worldHeight,...b},A){const M={u_image:a,u_colorFront:Oe(n),u_colorBack:Oe(o),u_size:i,u_radius:s,u_contrast:l,u_originalColors:c,u_inverted:u,u_grainMixer:d,u_grainOverlay:f,u_grainSize:g,u_grid:Ud[p],u_type:Dd[m],u_fit:At[h],u_rotation:x,u_scale:S,u_offsetX:y,u_offsetY:N,u_originX:w,u_originY:_,u_worldWidth:F,u_worldHeight:B};return v(ct,{...b,ref:A,speed:t,frame:r,fragmentShader:Pd,uniforms:M})}),ur);ie();var Bo=4,t0=128,Gt=(e,t)=>{let r=255,n=0;for(const o of e)r=Math.min(r,o[t]),n=Math.max(n,o[t]);return n-r},r0=e=>{if(e.colors.length<2)return null;const t={r:Gt(e.colors,"r"),g:Gt(e.colors,"g"),b:Gt(e.colors,"b")},r=Object.keys(t).reduce((c,u)=>t[u]>t[c]?u:c,"r"),n=[...e.colors].sort((c,u)=>c[r]-u[r]),o=e.weight/2;let a=0,i=1;for(let c=0;c<n.length-1&&(a+=n[c].weight,i=c+1,!(a>=o));c+=1);const s=n.slice(0,i),l=n.slice(i);return[{colors:s,weight:s.reduce((c,u)=>c+u.weight,0)},{colors:l,weight:l.reduce((c,u)=>c+u.weight,0)}]},n0=e=>{const t=e.colors.reduce((r,n)=>({r:r.r+n.r*n.weight,g:r.g+n.g*n.weight,b:r.b+n.b*n.weight}),{r:0,g:0,b:0});return{r:Math.round(t.r/e.weight),g:Math.round(t.g/e.weight),b:Math.round(t.b/e.weight),weight:e.weight}},o0=({r:e,g:t,b:r})=>`#${e.toString(16).padStart(2,"0")}${t.toString(16).padStart(2,"0")}${r.toString(16).padStart(2,"0")}`,a0=(e,t=5)=>{if(t<=0)return[];const r=new Map;for(let a=0;a<e.length;a+=4){if(e[a+3]<t0)continue;const i=e[a],s=e[a+1],l=e[a+2],c=i>>Bo<<8|s>>Bo<<4|l>>Bo,u=r.get(c);u?(u.r+=i,u.g+=s,u.b+=l,u.weight+=1):r.set(c,{r:i,g:s,b:l,weight:1})}const n=[...r.values()].map(a=>({r:Math.round(a.r/a.weight),g:Math.round(a.g/a.weight),b:Math.round(a.b/a.weight),weight:a.weight}));if(n.length===0)return[];const o=[{colors:n,weight:n.reduce((a,i)=>a+i.weight,0)}];for(;o.length<Math.min(t,n.length);){let a=-1,i=-1;for(let l=0;l<o.length;l+=1){const c=o[l];if(c.colors.length<2)continue;const d=Math.max(Gt(c.colors,"r"),Gt(c.colors,"g"),Gt(c.colors,"b"))*Math.sqrt(c.weight);d>i&&(i=d,a=l)}if(a<0)break;const s=r0(o[a]);if(!s)break;o.splice(a,1,...s)}return o.map(n0).sort((a,i)=>i.weight-a.weight).map(o0)},i0=(e,{silent:t=!1}={})=>new Promise(r=>{const n=new Image;n.crossOrigin="Anonymous",n.onload=()=>{const o=document.createElement("canvas"),a=o.getContext("2d");if(!a){r(null);return}const i=50,s=50;o.width=i,o.height=s;try{a.drawImage(n,0,0,i,s),r(a.getImageData(0,0,i,s).data)}catch(l){t||console.warn("Failed to read image pixels for color extraction",l),r(null)}},n.onerror=o=>{t||console.warn("Failed to load image for color extraction",o),r(null)},n.src=e}),s0=async(e,t=5)=>{const r=await i0(e);return r?a0(r,t):[]},Rs=(e,t,r)=>{const n=e.setUniformValues;if(r&&typeof n=="function"){n(t);return}e.setUniforms(t)},ko=Object.freeze({antialias:!1,depth:!1}),Is=e=>(t=>{if(e.current=t,!!t)return()=>{e.current=null;const r=t.paperShaderMount?.canvasElement;if(!r)return;const n=r.getContext("webgl2");queueMicrotask(()=>{!n||r.isConnected||n.isContextLost()||n.getExtension("WEBGL_lose_context")?.loseContext()})}}),l0=bs(0),c0=bs(0),u0=()=>!1,f0=e=>0,Ls={sonnetLensTear:"sonnet.lensTear",dioramaRipple:"diorama.ripple",pendoloDrumhead:"pendolo.drumhead",pendoloGearBeats:"pendolo.gearBeats",latentPulse:"latent.pulse",hanabiBeatBursts:"hanabi.beatBursts",hanabiBeatPulse:"hanabi.beatPulse",temperaInkFlash:"tempera.inkFlash",machiNeonPulse:"machi.neonPulse",machiDrumRipple:"machi.drumRipple",machiScreenFlash:"machi.screenFlash",nebbiaDrizzleRide:"nebbia.drizzleRide",nebbiaAquaBeat:"nebbia.aquaBeat",metaphorAnnihilation:"metaphor.annihilation",tuneActorBeat:"tune.actorBeat"},Fs=1280*720,d0=.12,g0=300,ut=e=>Math.min(1,Math.max(0,e/255)),m0=e=>Math.min(2,Math.max(0,e)),To=e=>Math.min(1,Math.max(0,e)),xt=(e,t,r)=>e+(t-e)*r,h0=(e,t,r,n,o)=>{const a=ut(e)*.22+ut(t)*.18+ut(r)*.22+ut(n)*.28+ut(o)*.1;return Math.pow(a,.55)},p0=(e,t,r)=>Math.max(r*.84,To((e-t)*7)),Ps=(e,t)=>To(e*.42+t*.85),v0=(e,t)=>Math.max(e,t),S0=(e,t,r)=>r?Ps(e,t):To(e),Ds=(e,t,r,n)=>m0(n?e*d0:xt(e,t,r)),y0=(e,t,r)=>{const n=e[0]??t.secondaryColor;if(r==="cover-only"){const s=e[1]??n,l=e[2]??s,c=e[3]??n,u=e[4]??s,d=e[5]??l;return{ditheringBack:l,ditheringFront:n,mesh:[n,s,l,c,u,d]}}const o=e[1]??t.primaryColor,a=e[2]??n,i=e[3]??o;return{ditheringBack:t.backgroundColor,ditheringFront:n,mesh:[n,o,a,i,t.backgroundColor,t.accentColor]}},A0=({theme:e,coverUrl:t,audioPower:r,audioBands:n,staticMode:o,paused:a,tuning:i,blendMs:s=0,blendProgress:l})=>{const c=U(null),u=U(null),d=ee(()=>Is(c),[]),f=ee(()=>Is(u),[]),g=U(null),p=U(null),m=U(a),h=U(a?0:1),[S,x]=Se([]),w=i??$t,_=w.displayMode!=="mesh",y=w.displayMode!=="dithering";m.current=a;const N=Lr();ue(()=>{let k=!0;return t?(s0(t,6).then(I=>{k&&(x(I),N())}),()=>{k=!1}):(x([]),N(),()=>{k=!1})},[t,N]);const F=ee(()=>y0(S,e,w.colorSource),[S,e,w.colorSource]),B=Mo([e.backgroundColor,F.ditheringBack,F.ditheringFront,...F.mesh],s,l),[b,A,M]=B,T=ee(()=>({ditheringBack:A,ditheringFront:M,mesh:B.slice(3)}),[B,A,M]);return ue(()=>{const k=c.current?.paperShaderMount,I=u.current?.paperShaderMount;if(o){k?.setSpeed(0),I?.setSpeed(0);return}let D=0;const G=new WeakMap,E=(Be,ne,Ye)=>{let le=G.get(Be);le||(le={},G.set(Be,le)),le[ne]!==Ye&&(le[ne]=Ye,Be.style[ne]=Ye)};let R=0,O=0,z=0,q=0,ae=0,te=0,Z=null;const Ee=(Be,ne)=>xt(Ds(Be,ne,q,!0),Ds(Be,ne,q,!1),h.current),Ge=Be=>{D=je(Ge);const ne=m.current,Ye=Z===null?0:1-Math.exp((Z-Be)/g0);Z=Be,h.current=xt(h.current,ne?0:1,Ye);const le=ne?0:ut(r.get()),P2=ne?0:ut(n.bass.get()),un=ne?0:h0(n.bass.get(),n.lowMid.get(),n.mid.get(),n.vocal.get(),n.treble.get()),D2=ne?0:ut(Math.max(n.mid.get(),n.vocal.get()));R=xt(R,le,.12),O=xt(O,P2,.16),z=xt(z,D2,.13),te=w.enhancedBeatResponse?p0(un,ae,te):0,ae=un;const ku=!ne&&u0()&&f0(Ls.latentPulse)>0?Ps(un,v0(l0.get(),c0.get())):S0(un,te,w.enhancedBeatResponse);q=xt(q,ku,ku>q?.42:.14);const Na=c.current?.paperShaderMount,Ea=u.current?.paperShaderMount;if(Na){const hr=Ee(w.ditheringSpeed,w.ditheringAudioSpeed);Na.setSpeed(hr),Rs(Na,{u_pxSize:Math.max(.5,w.ditheringSize-O*w.ditheringSize*.34)},hr!==0)}if(Ea){const hr=Ee(w.meshSpeed,w.meshAudioSpeed);Ea.setSpeed(hr),Rs(Ea,{u_distortion:w.meshDistortion+R*.62,u_swirl:w.meshSwirl+z*.38},hr!==0)}g.current&&(E(g.current,"opacity",y?`${Math.min(1,w.ditheringOpacity+O*.25)}`:"1"),E(g.current,"transform",`scale(${1.015+O*.025})`)),p.current&&(E(p.current,"filter",`saturate(${1.04+z*.34}) brightness(${.94+R*.16})`),E(p.current,"transform",`scale(${1.025+R*.018})`))};return D=je(Ge),()=>tt(D)},[n,r,y,o,w]),J("div",{className:"absolute inset-0 z-0 overflow-hidden",style:{backgroundColor:b,pointerEvents:"none"},children:[y&&v("div",{ref:p,className:"absolute inset-0",style:{transform:"scale(1.025)",transformOrigin:"center"},children:v(jd,{ref:f,width:"100%",height:"100%",colors:T.mesh,distortion:w.meshDistortion,swirl:w.meshSwirl,grainMixer:0,grainOverlay:.01,speed:o?0:w.meshSpeed,minPixelRatio:1,maxPixelCount:Fs,webGlContextAttributes:ko,style:{width:"100%",height:"100%"}})}),_&&v("div",{ref:g,className:"absolute inset-0",style:{mixBlendMode:y?"soft-light":"normal",opacity:y?w.ditheringOpacity:1,transform:"scale(1.015)",transformOrigin:"center"},children:v(Xd,{ref:d,width:"100%",height:"100%",colorBack:T.ditheringBack,colorFront:T.ditheringFront,shape:"warp",type:"4x4",size:w.ditheringSize,speed:o?0:w.ditheringSpeed,minPixelRatio:1,maxPixelCount:Fs,webGlContextAttributes:ko,style:{width:"100%",height:"100%"}})}),w.overlayEnabled&&w.overlayOpacity>0&&v("div",{className:"absolute inset-0",style:{backgroundColor:b,opacity:w.overlayOpacity}})]})},b0=Ve.memo(A0),x0=["dithering","mesh","both"],w0={dithering:"options.latentDisplayDithering",mesh:"options.latentDisplayMesh",both:"options.latentDisplayBoth"},_0=["cover-theme","cover-only"],M0={"cover-theme":"options.latentColorSourceCoverTheme","cover-only":"options.latentColorSourceCoverOnly"},C0=Ft({mode:"latent",order:35,labelKey:"options.visualizerBackgroundModeLatent",labelFallback:"Latent",glyph:J(ge,{children:[v("path",{d:"M4.5 7.5h.01M9 7.5h.01M13.5 7.5h.01M18 7.5h.01",strokeWidth:"2.2",opacity:"0.55"}),v("path",{d:"M3 15c3-3.5 6-3.5 9 0s6 3.5 9 0"})]}),command:{title:"Background: Latent",description:"Switch background to cover-colored audio-reactive shaders",keywords:["latent","latent background","shader background","\u9690\u73B0","\u9690\u73B0\u80CC\u666F","\u97F3\u9891\u54CD\u5E94\u80CC\u666F"]},beatEffects:[{id:Ls.latentPulse,nameKey:"options.beatEffect_latentPulse",descKey:"options.beatEffect_latentPulseDesc",source:"beats",retired:!0}],render:({config:e,theme:t,coverUrl:r,audioPower:n,audioBands:o,staticMode:a,paused:i,blendMs:s,blendProgress:l})=>v(b0,{theme:t,coverUrl:r,audioPower:n,audioBands:o,staticMode:a,paused:i,tuning:e?.latent?.tuning,blendMs:s,blendProgress:l}),renderSettingsPanel:({config:e,actions:t,...r})=>v(Fr,{...r,tuning:e?.latent?.tuning??$t,onTuningChange:t?.latent?.onTuningChange}),renderQuickControls:({config:e,actions:t,t:r})=>{const n=e?.latent?.tuning??$t,o=r(w0[n.displayMode]),a=r(M0[n.colorSource]);return J(ge,{children:[v(Pt,{label:o,title:`${r("options.latentDisplayMode")}: ${o}`,onClick:()=>t?.latent?.onTuningChange?.({displayMode:Ao(x0,n.displayMode)})}),v(Pt,{label:a,title:`${r("options.latentColorSource")}: ${a}`,onClick:()=>t?.latent?.onTuningChange?.({colorSource:Ao(_0,n.colorSource)})}),v(St,{active:n.overlayEnabled,label:r("options.nomandBackgroundOverlay"),onToggle:()=>t?.latent?.onTuningChange?.({overlayEnabled:!n.overlayEnabled}),children:v(As,{size:14})})]})},resetSettings:e=>e?.latent?.onResetTuning?.()});ie(),ie();var Us=1920,Vs=1080,N0={r:10,g:10,b:12},E0={r:245,g:245,b:245},ze=(e,t,r)=>Math.min(r,Math.max(t,e)),De=(e,t,r)=>e+(t-e)*r,Vr=(e,t,r)=>.2126*e+.7152*t+.0722*r,B0=(e,t)=>{const r=Vr(e.r,e.g,e.b),n=Vr(t.r,t.g,t.b);return r<=n?{shadow:e,highlight:t}:{shadow:t,highlight:e}},k0=(e,t,r,n)=>{const o=t.width,a=t.height;if(!o||!a)return;const i=Math.max(r/o,n/a),s=o*i,l=a*i,c=(r-s)/2,u=(n-l)/2;e.drawImage(t,c,u,s,l)},zr=(e,t)=>{const r=_o(e);return r?{r:ze(r.r,0,255),g:ze(r.g,0,255),b:ze(r.b,0,255)}:t},T0=(e,t,r,n)=>{const{shadow:o,highlight:a}=B0(t,n);if(e<=.55){const s=e/.55;return{r:De(o.r,r.r,s),g:De(o.g,r.g,s),b:De(o.b,r.b,s)}}const i=(e-.55)/.45;return{r:De(r.r,a.r,i),g:De(r.g,a.g,i),b:De(r.b,a.b,i)}},O0=(e,t,r,n,o)=>{const a=ze(o.backgroundGrayscale,0,1),i=ze(o.backgroundSaturation,0,2),s=ze(o.backgroundWash,0,1);if(a<=0&&Math.abs(i-1)<.001&&s<=0)return;const l=e.getImageData(0,0,t,r),c=l.data,u=zr(n.backgroundColor,N0),d=zr(n.accentColor,u),f=zr(n.primaryColor,E0),g=zr(o.backgroundWashCustomColor,d),p=o.backgroundWashColorMode==="custom"?g:d;for(let m=0;m<c.length;m+=4){let h=c[m],S=c[m+1],x=c[m+2];if(c[m+3]===0)continue;const _=Vr(h,S,x);if(a>0&&(h=De(h,_,a),S=De(S,_,a),x=De(x,_,a)),Math.abs(i-1)>=.001){const y=Vr(h,S,x);h=y+(h-y)*i,S=y+(S-y)*i,x=y+(x-y)*i}if(s>0){const y=T0(ze(_/255,0,1),u,p,f);h=De(h,y.r,s),S=De(S,y.g,s),x=De(x,y.b,s)}c[m]=Math.round(ze(h,0,255)),c[m+1]=Math.round(ze(S,0,255)),c[m+2]=Math.round(ze(x,0,255))}e.putImageData(l,0,0)},R0=(e,t,r,n,o)=>{const a=ze(o.backgroundOverlayOpacity,0,1),i=e.createLinearGradient(0,0,t,r);i.addColorStop(0,oe(n.accentColor,.08+a*.62)),i.addColorStop(.44,oe(n.backgroundColor,.16+a*.58)),i.addColorStop(1,oe(n.primaryColor,.06+a*.36)),e.fillStyle=i,e.fillRect(0,0,t,r);const s=e.createRadialGradient(t*.18,r*.34,0,t*.18,r*.34,t*.55);s.addColorStop(0,oe(n.accentColor,a*.42)),s.addColorStop(1,oe(n.backgroundColor,0)),e.fillStyle=s,e.fillRect(0,0,t,r);const l=e.createLinearGradient(t*.45,0,t,0);if(l.addColorStop(0,oe(n.backgroundColor,0)),l.addColorStop(1,oe(n.backgroundColor,.18+a*.38)),e.fillStyle=l,e.fillRect(0,0,t,r),o.backgroundStreaksEnabled!==!1){e.fillStyle=oe(n.backgroundColor,.1+a*.08);for(let c=0;c<18;c+=1){const u=c*127%t,d=c*211%r-40;e.fillRect(u,d,1,r*.28)}}},I0=(e,t,r,n,o)=>{const{width:a,height:i}=e.canvas;e.fillStyle=r.backgroundColor,e.fillRect(0,0,a,i),e.save(),o!==null&&(e.filter=`blur(${o}px)`),k0(e,t,a,i),e.restore(),O0(e,a,i,r,n),R0(e,a,i,r,n)},Wt=new Map,L0=(e,t,r)=>Math.min(r,Math.max(t,e)),zs=({coverUrl:e,monetBackgroundImage:t,tuning:r})=>r.backgroundSource==="uploaded-global"?t?.url??e??null:e??t?.url??null,F0=async e=>{const t=new Image;!e.startsWith("blob:")&&!e.startsWith("data:")&&(t.crossOrigin="anonymous"),t.decoding="async";const r=new Promise((n,o)=>{t.onload=()=>n(),t.onerror=()=>o(new Error(`Failed to load image: ${e}`))});t.src=e;try{await t.decode()}catch{await r}return t},Gs=({coverUrl:e,monetBackgroundImage:t,theme:r,tuning:n})=>JSON.stringify({sourceUrl:zs({coverUrl:e,monetBackgroundImage:t,tuning:n}),uploadedId:n.backgroundSource==="uploaded-global"?t?.id??null:null,theme:{backgroundColor:r.backgroundColor,primaryColor:r.primaryColor,accentColor:r.accentColor},tuning:{backgroundSource:n.backgroundSource,backgroundBlurPx:n.backgroundBlurPx,backgroundOverlayOpacity:n.backgroundOverlayOpacity,backgroundGrayscale:n.backgroundGrayscale,backgroundSaturation:n.backgroundSaturation,backgroundWash:n.backgroundWash,backgroundWashColorMode:n.backgroundWashColorMode,backgroundWashCustomColor:n.backgroundWashCustomColor,backgroundStreaksEnabled:n.backgroundStreaksEnabled}}),Ht=null,Ws=()=>{if(Ht!==null)return Ht;if(typeof document>"u")return!1;try{const e=document.createElement("canvas");e.width=2,e.height=2;const t=e.getContext("2d");return!t||typeof t.filter!="string"?(Ht=!1,!1):(t.fillStyle="#000000",t.fillRect(0,0,2,2),t.filter="blur(1px)",t.fillStyle="#ffffff",t.fillRect(0,0,1,1),Ht=t.getImageData(1,1,1,1).data[0]>0,Ht)}catch{return Ht=!1,!1}},P0=async e=>{try{const t=typeof OffscreenCanvas<"u"?new OffscreenCanvas(Us,Vs):Object.assign(document.createElement("canvas"),{width:Us,height:Vs}),r=t.getContext("2d");if(!r)throw new Error("no 2D context");return I0(r,e.image,e.colors,e.tuning,e.blurPx),"convertToBlob"in t?await t.convertToBlob({type:"image/jpeg",quality:.92}):await new Promise(o=>{t.toBlob(a=>o(a),"image/jpeg",.92)})}catch(t){return console.warn("[MonetBackground] The picture could not be painted:",t),null}finally{e.image.close()}},Hs=[],Oo=!1,Ro=()=>{if(Oo)return;const e=Hs.shift();if(e){if(!e.wanted()){e.request.image.close(),e.settle(void 0),Ro();return}Oo=!0,P0(e.request).then(t=>{Oo=!1,e.settle(t),Ro()})}},D0=(e,t)=>new Promise(r=>{Hs.push({request:e,wanted:t,settle:r}),Ro()}),U0=async(e,t)=>{const r=zs(e);if(!r)return null;const n=await createImageBitmap(await F0(r)),o=await D0({image:n,colors:{backgroundColor:e.theme.backgroundColor,primaryColor:e.theme.primaryColor,accentColor:e.theme.accentColor},tuning:e.tuning,blurPx:Ws()?L0(e.tuning.backgroundBlurPx,0,60):null},t);if(!o)return o;const a=URL.createObjectURL(o),i=new Image;i.src=a;try{await i.decode()}catch(s){throw URL.revokeObjectURL(a),s}return a},Qs=e=>{const t=Gs(e);let r=Wt.get(t);if(!r){const a={url:Promise.resolve(null),holders:0},i=()=>a.holders>0?!0:(Wt.get(t)===a&&Wt.delete(t),!1),s=()=>{Wt.get(t)===a&&Wt.delete(t)};a.url=U0(e,i).then(l=>(l===null&&s(),l??null),l=>(console.warn("[MonetBackground] The picture could not be made:",l),s(),null)),Wt.set(t,a),r=a}const n=r;n.holders+=1;let o=!1;return{url:n.url,release:()=>{o||(o=!0,n.holders-=1)}}},V0=240,Io=76,Ks=156,z0=3.4,G0=.035,W0=.01,H0=12.9898,Q0=78.233,K0=39.425,Ys=(e,t)=>(e%t+t)%t,js=(e,t)=>{const r=Math.sin(e*127.1+t*311.7)*43758.5453;return r-Math.floor(r)},Y0=e=>e*e*(3-2*e),Xs=(e,t,r)=>{const n=Math.floor(e),o=js(Ys(n,t),r),a=js(Ys(n+1,t),r);return o+(a-o)*Y0(e-n)},Lo=(e,t)=>{const r=Xs(e,Io,t),n=Xs(e*2,Io*2,t+17.31);return(r*.68+n*.32)*2-1},Fo=e=>{const t=e.reduce((r,n)=>Math.max(r,Math.abs(n)),0);return t>0?e.map(r=>r/t):e},j0=e=>{const t=Math.min(1,Math.max(0,e)),r=z0*t,n=1+r/100*2+W0,o=G0*t,a=[],i=[],s=[];for(let f=0;f<=Ks;f+=1){const g=Io*f/Ks;a.push(Lo(g,H0)),i.push(Lo(g,Q0)),s.push(Lo(g,K0))}const l=Fo(a),c=Fo(i),u=Fo(s);return{keyframes:l.map((f,g)=>({transform:`translate3d(${(f*r).toFixed(4)}%, ${(c[g]*r).toFixed(4)}%, 0) scale(${(n+o*((u[g]+1)/2)).toFixed(5)})`})),durationMs:V0*1e3,maxTravelPercent:r,minScale:n}},Js=e=>{if(typeof window>"u"||typeof window.matchMedia!="function")return!1;try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}},X0=180,Po=(e,t,r)=>Math.min(r,Math.max(t,e)),J0=(e,t,r,n)=>{ue(()=>{const o=e.current;if(!o||!t||r<=0||typeof o.animate!="function"||n)return;const a=j0(r),i=o.animate(a.keyframes,{duration:a.durationMs,iterations:1/0,easing:"linear"});return()=>i.cancel()},[t,e,r,n])},qs=(e,t,r)=>r.backgroundSource==="uploaded-global"?t?.url??e??null:e??t?.url??null,q0=({coverUrl:e,monetBackgroundImage:t,theme:r,isDaylight:n=!1,tuning:o=Et,transparentBackground:a=!1,staticMode:i=!1})=>{const[s,l]=Se(null),[c,u]=Se(!1),d=qs(e,t,o),f=Lr(),[g,p]=Se(null),m=U(null),h=ee(()=>`linear-gradient(135deg, ${oe(r.accentColor,.22)}, ${oe(r.backgroundColor,.96)} 50%, ${oe(r.primaryColor,.18)})`,[r]),S=ee(()=>`linear-gradient(90deg, ${oe(r.backgroundColor,.18)} 0%, ${oe(r.backgroundColor,.32)} 34%, ${oe(r.backgroundColor,.66)} 70%, ${oe(r.backgroundColor,.82)} 100%)`,[r]),x=ee(()=>Gs({coverUrl:e,monetBackgroundImage:t,theme:r,tuning:o}),[e,t,r,o]);ue(()=>{let R=!1,O;if(!d||a)return l(null),u(!1),f(),()=>{R=!0};u(!0);const z={coverUrl:e,monetBackgroundImage:t,theme:r,tuning:o},q=d!==m.current?Qs(z):null;let ae=null;return O=window.setTimeout(()=>{ae=Qs(z),ae.url.then(te=>{R||(l(Z=>Z===te?Z:te),u(!1),m.current=d,te&&p(Z=>Z??te),f())})},X0),()=>{R=!0,O!==void 0&&window.clearTimeout(O),q?.release(),ae?.release()}},[x,d,a,f]);const w=U(null),_=Po(o.backgroundDriftStrength??0,0,1),y=!!o.backgroundDriftEnabled&&!i&&_>0,N=Js("monetBackground");J0(w,y,_,N);const F=ee(()=>y?{willChange:"transform"}:void 0,[y]),b=ee(()=>Ws(),[])?0:o.backgroundBlurPx,A=ee(()=>b<=0?{}:{filter:`blur(${b}px)`,WebkitFilter:`blur(${b}px)`,transform:"scale(1.1) translateZ(0)"},[b]);if(a)return null;const M=s?`url(${s})`:d?`linear-gradient(135deg, ${oe(r.accentColor,.2)}, ${oe(r.backgroundColor,.78)}), url(${d})`:h,T=c?{[xs]:""}:{},k=s||d||"fallback",I=k===g?!1:{opacity:0};if(o.backgroundLayout==="full-overlay")return J("div",{className:"absolute inset-0 z-0 overflow-hidden",...T,children:[v("div",{ref:w,className:"absolute inset-0",style:F,children:v(Pr,{initial:!1,children:v(He.div,{initial:I,animate:{opacity:1},exit:{opacity:0},transition:{duration:.8,ease:"easeInOut"},className:"absolute inset-0",style:{backgroundColor:r.backgroundColor,backgroundImage:M,backgroundSize:"cover",backgroundPosition:"center",...A}},k)})}),v("div",{className:"absolute inset-0",style:{background:S}})]});const G=(n?.7:.3)+Po(o.backgroundOverlayOpacity,0,1)*.16,E=Po(50+o.backgroundHalfPaneOffsetX,10,90);return J("div",{className:"absolute inset-0 z-0 overflow-hidden",...T,children:[v("div",{className:"absolute inset-0",style:{backgroundColor:r.backgroundColor,backgroundImage:h}}),v(Pr,{initial:!1,children:s||d?v("div",{className:"absolute inset-y-0 left-0 w-[72%] sm:w-[68%] lg:w-[60%] overflow-hidden",style:{WebkitMaskImage:"linear-gradient(90deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.94) 48%, rgba(0,0,0,0.46) 74%, rgba(0,0,0,0) 100%)",maskImage:"linear-gradient(90deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.94) 48%, rgba(0,0,0,0.46) 74%, rgba(0,0,0,0) 100%)"},children:v("div",{ref:w,className:"absolute inset-0",style:F,children:v(He.div,{initial:I,animate:{opacity:G},exit:{opacity:0},transition:{duration:.8,ease:"easeInOut"},className:"absolute inset-0",style:{backgroundImage:M,backgroundRepeat:"no-repeat",backgroundSize:"cover",backgroundPosition:`${E}% center`,...A}},k)})}):null}),v("div",{className:"absolute inset-0",style:{background:`linear-gradient(90deg, ${oe(r.backgroundColor,.14)} 0%, ${oe(r.backgroundColor,.28)} 28%, ${oe(r.backgroundColor,.62)} 64%, ${oe(r.backgroundColor,.86)} 100%)`}}),v("div",{className:"absolute inset-0",style:{backgroundImage:`radial-gradient(circle at 18% 34%, ${oe(r.accentColor,.18)}, transparent 36%)`,backgroundSize:"cover",backgroundPosition:"center"}}),v("div",{className:"absolute inset-0",style:{background:S}})]})},Z0=q0,$0=new Set(["blob:","data:","file:","filesystem:"]),eg=/(?:^|\.)(?:kugou\.com|kgimg\.com)$/i,Zs=/(\/(?:stdmusic|soft\/collection)\/)(\d+)(\/)/,tg=/^img\d*(?:\.(?:sycdn|kwcdn))?\.kuwo\.cn$/i,Do=/^(\/star\/(?:albumcover|starheads)\/)(\d+)(\/)/,rg=240,$s=800,ng=new Set(["y.gtimg.cn","y.qq.com"]),el=/(T00[12])(?:R(\d+)x\d+)?(M000)/,tl=300,rl=800,og=1200,ag="qpic.y.qq.com",nl=/^(\/music_cover\/[^/]+\/)(\d+)$/,Uo=[150,300,600],ig=/(?:^|\.)mzstatic\.com$/i,ol=/\/(\d+)x(\d+)([a-z]{2})?\.(jpe?g|png|webp)$/i,sg=5e3,lg=/\.(?:googleusercontent|ggpht)\.com$/i,Vo=/=w(\d+)-h(\d+)((?:-[^=/]*)?)$/,zo=[512,1024],al=e=>{const t=Math.max(1,Math.round(e));return zo.find(r=>r>=t)??zo[zo.length-1]},cg=(e,t)=>(e.searchParams.set("size",String(al(t))),e.toString()),ug=e=>eg.test(e.hostname)&&Zs.test(e.pathname),fg=(e,t)=>(e.pathname=e.pathname.replace(Zs,`$1${t}$3`),e.toString()),il=e=>tg.test(e.hostname)&&Do.test(e.pathname),Gr=(e,t)=>(e.pathname=e.pathname.replace(Do,`$1${t}$3`),e.toString()),sl=e=>ng.has(e.hostname)&&el.test(e.pathname),dg=e=>e.hostname===ag&&nl.test(e.pathname),gg=(e,t)=>{const r=Uo.find(n=>n>=t)??Uo[Uo.length-1];return e.pathname=e.pathname.replace(nl,`$1${r}`),e.toString()},ll=e=>e&&e[1]===e[2]?Number(e[1]):null,cl=e=>ig.test(e.hostname)&&ll(ol.exec(e.pathname))!==null,ul=(e,t)=>(e.pathname=e.pathname.replace(ol,(r,n,o,a="",i)=>`/${t}x${t}${a}.${i}`),e.toString()),fl=e=>lg.test(e.hostname)&&ll(Vo.exec(e.pathname))!==null,mg=(e,t)=>(e.pathname=e.pathname.replace(Vo,(r,n,o,a)=>`=w${t}-h${t}${a}`),e.toString()),dl=(e,t)=>(e.pathname=e.pathname.replace(el,t?`$1R${t}x${t}$3`:"$1$3"),e.toString()),gl=e=>{const t=e?.trim()??"";if(!t)return"";try{const r=new URL(t);if(r.hostname.includes("126.net")&&r.searchParams.has("param"))return r.searchParams.delete("param"),r.toString();if(il(r)){const n=Number(Do.exec(r.pathname)?.[2]);return Gr(r,Math.max(ml,n))}return cl(r)?ul(r,sg):fl(r)?(r.pathname=r.pathname.replace(Vo,"=s0"),r.toString()):sl(r)?dl(r,null):t}catch{return t}},hg=(e,t)=>{const r=e?.trim()??"";if(!r)return"";const n=Math.max(1,Math.round(t));try{const o=new URL(r);if($0.has(o.protocol))return r;if(o.protocol==="folia-cover:")return cg(o,n);if(ug(o))return fg(o,n);if(il(o))return n<=256?Gr(o,rg):n<=$s?Gr(o,$s):Gr(o,Math.min(n,ml));if(sl(o)){const a=n<=tl?tl:n<=rl?rl:og;return dl(o,a)}return dg(o)?gg(o,n):cl(o)?ul(o,n):fl(o)?mg(o,n):o.hostname.includes("126.net")?`${o.origin}${o.pathname}?param=${n}y${n}`:o.pathname.includes("getCoverArt")?(o.searchParams.set("size",String(n)),o.toString()):r}catch{if(r.startsWith("/__folia_cover/")){const o=new URL(r,"https://folia.local");return o.searchParams.set("size",String(al(n))),`${o.pathname}${o.search}`}return r.includes("126.net")?`${r.split("?")[0]}?param=${n}y${n}`:r}},ml=1200,pg={"cover-derived":"options.monetBackgroundSourceCover","uploaded-global":"options.monetBackgroundSourceUploaded"},hl=e=>e&&gl(e),vg=Ft({mode:"monet",order:20,labelKey:"options.visualizerBackgroundModeMonet",labelFallback:"Monet",glyph:J(ge,{children:[v("rect",{x:"3.5",y:"4.5",width:"17",height:"15",rx:"2"}),v("path",{d:"M20.5 8.5L8 19.5",opacity:"0.55"})]}),song:({config:e,coverUrl:t})=>[qs(hl(t),e?.customImage,e?.monet?.tuning??Et)],render:({config:e,coverUrl:t,theme:r,isDaylight:n,staticMode:o})=>v(Z0,{coverUrl:hl(t),monetBackgroundImage:e?.customImage,theme:r,isDaylight:n,tuning:e?.monet?.tuning,transparentBackground:e?.transparent,staticMode:o}),renderSettingsPanel:({config:e,actions:t,t:r,onSliderPointerDown:n,onSliderCommit:o})=>v(Tf,{t:r,tuning:e?.monet?.tuning??Et,onTuningChange:t?.monet?.onTuningChange,monetBackgroundImage:e?.customImage,onUploadMonetBackgroundImage:t?.customImage?.onUpload,onClearMonetBackgroundImage:t?.customImage?.onClear,isLoadingMonetBackgroundImage:t?.customImage?.isLoading,onSliderPointerDown:n,onSliderCommit:o}),renderQuickControls:({config:e,actions:t,t:r})=>{const n=e?.monet?.tuning??Et,o=n.backgroundLayout==="full-overlay",a=r(o?"options.monetLayoutFullOverlay":"options.monetLayoutHalfPane"),i=u=>t?.monet?.onTuningChange?.(u),s=n.backgroundSource,l=r(pg[s]),c=!!e?.customImage;return J(ge,{children:[v(Pt,{label:a,title:`${r("options.monetBackgroundLayout")}: ${a}`,onClick:()=>i({backgroundLayout:o?"half-pane-gradient":"full-overlay"})}),v(Pt,{label:l,title:`${r("options.monetBackgroundSource")}: ${l}`,disabled:!c&&s==="cover-derived",onClick:()=>i({backgroundSource:c&&s==="cover-derived"?"uploaded-global":"cover-derived"})}),v(St,{active:n.backgroundStreaksEnabled,label:r("options.monetBackgroundStreaksEnabled"),onToggle:()=>i({backgroundStreaksEnabled:!n.backgroundStreaksEnabled}),children:v(Ef,{size:14})}),v(St,{active:n.backgroundDriftEnabled,label:r("options.monetBackgroundDriftEnabled"),onToggle:()=>i({backgroundDriftEnabled:!n.backgroundDriftEnabled}),children:v(Bf,{size:14})})]})},resetSettings:e=>e?.monet?.onResetTuning?.()});ie(),ie();var Qt=1.8,Sg=.01,yg=16/9,pl={fiberSize:.2,crumples:.35,crumpleSize:.35,folds:.65,foldCount:5,drops:.2,seed:5.8},vl={perspective:.4,count:20,focusCenter:.55,focusEdges:.8,swirl:.08,lensCircle:.1},Go=e=>Math.min(1,Math.max(0,e)),Ag=e=>Math.min(Qt,Math.max(1,e)),Wr=e=>e<=1?1:Ag(e+Sg),bg=e=>Wr(1/(1-2*Math.min(Math.max(e,0),.45))),Sl=(e,t,r)=>r&&!t?!e:e,xg=(e,t,r)=>Sl(!e,t,r),wg=(e,t)=>{const{folds:r,crumples:n,drops:o}=pl,a=2*r+1.5*n+.2*o+.75*Go(e)+.1*Go(t);return bg(.02*a)},_g=(e,t)=>{const r=.5*Math.hypot(yg,1),n=Go(t),a=.7*Math.pow(n,1.3+2.7*n)*(1-vl.focusEdges),i=Math.max(.35,1-a/r);if(e<=0)return Wr(1/i);const s=Math.min(e,1)*1.4,l=d=>{const f=2*r/d;return Math.tan(f*s)/Math.tan(s)/f};let c=Math.max(1,2*r*s/1.45);if(c>=Qt||l(Qt)>Qt*i)return Qt;if(c===1&&l(1)<=i)return Wr(1/i);let u=Qt;for(let d=0;d<32;d+=1){const f=(c+u)/2;l(f)>f*i?c=f:u=f}return Wr(u)},Mg=(e,t)=>{const r=Lr();ue(()=>{if(t===null){r();return}let n=0;const o=()=>{n=je(e.current?.paperShaderMount?r:o)};return o(),()=>tt(n)},[e,t,r])},yl=(e,t,r)=>r.imageSource==="uploaded-global"?t?.url??e:e??t?.url,Cg=({coverUrl:e,monetBackgroundImage:t,tuning:r,theme:n,isDaylight:o})=>{const a={...Bt,...r},i=yl(e,t,a),s=U(null);if(Mg(s,i?`${i}:${a.effect}`:null),!i)return v("div",{className:"absolute inset-0 z-0",style:{backgroundColor:n.backgroundColor}});const l=()=>{const c={width:"100%",height:"100%",ref:s,image:i,fit:"cover",minPixelRatio:1,maxPixelCount:2073600,webGlContextAttributes:ko,style:{width:"100%",height:"100%"}};switch(a.effect){case"fluted-glass":return v(qd,{...c,colorBack:n.backgroundColor,colorShadow:n.secondaryColor,colorHighlight:n.primaryColor,shadows:.25,size:a.flutedGlassSize,distortion:a.flutedGlassDistortion,blur:a.flutedGlassBlur,shape:"lines",distortionShape:"prism",highlights:.1,edges:.25},`${i}:fluted-glass`);case"paper-texture":return v(Jd,{...c,...pl,colorFront:n.accentColor,colorBack:n.backgroundColor,contrast:a.paperTextureContrast,roughness:a.paperTextureRoughness,fiber:a.paperTextureFiber,scale:wg(a.paperTextureRoughness,a.paperTextureFiber)},`${i}:paper-texture`);case"halftone-dots":return v(e0,{...c,colorBack:n.backgroundColor,colorFront:n.accentColor,size:a.halftoneDotsSize,radius:a.halftoneDotsRadius,contrast:a.halftoneDotsContrast,originalColors:a.halftoneDotsOriginalColors,inverted:xg(a.halftoneDotsInverted,a.halftoneDotsOriginalColors,o),grid:"hex",type:"gooey",grainMixer:.12,grainOverlay:.06,grainSize:.5},`${i}:halftone-dots`);case"lens-distortion":return v($d,{...c,...vl,spread:a.lensDistortionSpread,dispersion:a.lensDistortionDispersion,lensBulge:a.lensDistortionBulge,scale:_g(a.lensDistortionBulge,a.lensDistortionSpread)},`${i}:lens-distortion`);default:return v(Zd,{...c,colorBack:n.backgroundColor,colorFront:n.accentColor,colorHighlight:n.primaryColor,originalColors:a.originalColors,inverted:Sl(a.inverted,a.originalColors,o),type:a.ditheringType,size:a.size,colorSteps:a.colorSteps},`${i}:dithering`)}};return J("div",{className:"absolute inset-0 z-0 overflow-hidden",style:{backgroundColor:n.backgroundColor,pointerEvents:"none"},children:[l(),a.overlayEnabled&&a.overlayOpacity>0&&v("div",{className:"absolute inset-0",style:{backgroundColor:n.backgroundColor,opacity:a.overlayOpacity}})]})},Ng=Ve.memo(Cg),Eg=["dithering","fluted-glass","paper-texture","halftone-dots","lens-distortion"],Bg={dithering:"options.nomandBackgroundEffectDithering","fluted-glass":"options.nomandBackgroundEffectFlutedGlass","paper-texture":"options.nomandBackgroundEffectPaperTexture","halftone-dots":"options.nomandBackgroundEffectHalftoneDots","lens-distortion":"options.nomandBackgroundEffectLensDistortion"},kg={"cover-derived":"options.monetBackgroundSourceCover","uploaded-global":"options.monetBackgroundSourceUploaded"},Al=e=>e&&gl(e),Tg=Ft({mode:"nomand",order:30,labelKey:"options.visualizerBackgroundModeNomand",labelFallback:"Nomand",glyph:J(ge,{children:[v("rect",{x:"4",y:"4",width:"6.5",height:"6.5",rx:"0.8"}),v("rect",{x:"13.5",y:"4",width:"6.5",height:"6.5",rx:"0.8",opacity:"0.45"}),v("rect",{x:"4",y:"13.5",width:"6.5",height:"6.5",rx:"0.8",opacity:"0.45"}),v("rect",{x:"13.5",y:"13.5",width:"6.5",height:"6.5",rx:"0.8"})]}),command:{title:"Background: Nomand",description:"Switch background to theme-colored image dithering",keywords:["nomand","dithering","dither","shader background","\u6F2B\u6E38","\u50CF\u7D20\u753B","\u50CF\u7D20\u753B\u80CC\u666F","\u6296\u52A8\u80CC\u666F","\u7F51\u70B9\u80CC\u666F","\u4E3B\u9898\u8272\u80CC\u666F"]},song:({config:e,coverUrl:t})=>[yl(Al(t),e?.customImage,{...Bt,...e?.nomand?.tuning})??null],render:({config:e,coverUrl:t,theme:r,isDaylight:n})=>v(Ng,{coverUrl:Al(t),monetBackgroundImage:e?.customImage,tuning:e?.nomand?.tuning,theme:r,isDaylight:n}),renderSettingsPanel:({config:e,actions:t,...r})=>v(Fr,{...r,tuning:e?.nomand?.tuning??Bt,onTuningChange:t?.nomand?.onTuningChange,monetBackgroundImage:e?.customImage,onUploadMonetBackgroundImage:t?.customImage?.onUpload,onClearMonetBackgroundImage:t?.customImage?.onClear,isLoadingMonetBackgroundImage:t?.customImage?.isLoading}),renderQuickControls:({config:e,actions:t,t:r})=>{const n=e?.nomand?.tuning??Bt,o=c=>t?.nomand?.onTuningChange?.(c),a=n.imageSource,i=r(kg[a]),s=!!e?.customImage,l=r(Bg[n.effect]);return J(ge,{children:[v(Pt,{label:i,title:`${r("options.nomandBackgroundSource")}: ${i}`,disabled:!s&&a==="cover-derived",onClick:()=>o({imageSource:s&&a==="cover-derived"?"uploaded-global":"cover-derived"})}),v(Pt,{label:l,title:`${r("options.nomandBackgroundEffect")}: ${l}`,onClick:()=>o({effect:Ao(Eg,n.effect)})}),v(St,{active:n.overlayEnabled,label:r("options.nomandBackgroundOverlay"),onToggle:()=>o({overlayEnabled:!n.overlayEnabled}),children:v(As,{size:14})})]})},resetSettings:e=>e?.nomand?.onResetTuning?.()});ie();var Wo=Float32Array;function Ho(e,t,r){const n=new Wo(3);return e&&(n[0]=e),t&&(n[1]=t),r&&(n[2]=r),n}function Og(e,t,r){return r=r||new Wo(3),r[0]=e[0]+t[0],r[1]=e[1]+t[1],r[2]=e[2]+t[2],r}function Rg(e,t,r){return r=r||new Wo(3),r[0]=e[0]*t[0],r[1]=e[1]*t[1],r[2]=e[2]*t[2],r}var bl=Float32Array;function Ig(e){return e=e||new bl(16),e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=1,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=1,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}function Lg(e,t){t=t||new bl(16);const r=e[0],n=e[1],o=e[2],a=e[3],i=e[4],s=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],g=e[11],p=e[12],m=e[13],h=e[14],S=e[15],x=f*S,w=h*g,_=l*S,y=h*c,N=l*g,F=f*c,B=o*S,b=h*a,A=o*g,M=f*a,T=o*c,k=l*a,I=u*m,D=p*d,G=i*m,E=p*s,R=i*d,O=u*s,z=r*m,q=p*n,ae=r*d,te=u*n,Z=r*s,Ee=i*n,Ge=x*s+y*d+N*m-(w*s+_*d+F*m),Be=w*n+B*d+M*m-(x*n+b*d+A*m),ne=_*n+b*s+T*m-(y*n+B*s+k*m),Ye=F*n+A*s+k*d-(N*n+M*s+T*d),le=1/(r*Ge+i*Be+u*ne+p*Ye);return t[0]=le*Ge,t[1]=le*Be,t[2]=le*ne,t[3]=le*Ye,t[4]=le*(w*i+_*u+F*p-(x*i+y*u+N*p)),t[5]=le*(x*r+b*u+A*p-(w*r+B*u+M*p)),t[6]=le*(y*r+B*i+k*p-(_*r+b*i+T*p)),t[7]=le*(N*r+M*i+T*u-(F*r+A*i+k*u)),t[8]=le*(I*c+E*g+R*S-(D*c+G*g+O*S)),t[9]=le*(D*a+z*g+te*S-(I*a+q*g+ae*S)),t[10]=le*(G*a+q*c+Z*S-(E*a+z*c+Ee*S)),t[11]=le*(O*a+ae*c+Ee*g-(R*a+te*c+Z*g)),t[12]=le*(G*f+O*h+D*l-(R*h+I*l+E*f)),t[13]=le*(ae*h+I*o+q*f-(z*f+te*h+D*o)),t[14]=le*(z*l+Ee*h+E*o-(Z*h+G*o+q*l)),t[15]=le*(Z*f+R*o+te*l-(ae*l+Ee*f+O*o)),t}function Fg(e,t,r){r=r||Ho();const n=t[0],o=t[1],a=t[2],i=n*e[3]+o*e[7]+a*e[11]+e[15];return r[0]=(n*e[0]+o*e[4]+a*e[8]+e[12])/i,r[1]=(n*e[1]+o*e[5]+a*e[9]+e[13])/i,r[2]=(n*e[2]+o*e[6]+a*e[10]+e[14])/i,r}function Pg(e,t,r){r=r||Ho();const n=t[0],o=t[1],a=t[2];return r[0]=n*e[0]+o*e[4]+a*e[8],r[1]=n*e[1]+o*e[5]+a*e[9],r[2]=n*e[2]+o*e[6]+a*e[10],r}var Qo=5120,fr=5121,Ko=5122,Yo=5123,jo=5124,Xo=5125,Jo=5126,Dg=32819,Ug=32820,Vg=33635,zg=5131,Gg=33640,Wg=35899,Hg=35902,Qg=36269,Kg=34042,xl={};{const e=xl;e[Qo]=Int8Array,e[fr]=Uint8Array,e[Ko]=Int16Array,e[Yo]=Uint16Array,e[jo]=Int32Array,e[Xo]=Uint32Array,e[Jo]=Float32Array,e[Dg]=Uint16Array,e[Ug]=Uint16Array,e[Vg]=Uint16Array,e[zg]=Uint16Array,e[Gg]=Uint32Array,e[Wg]=Uint32Array,e[Hg]=Uint32Array,e[Qg]=Uint32Array,e[Kg]=Uint32Array}function qo(e){if(e instanceof Int8Array)return Qo;if(e instanceof Uint8Array||e instanceof Uint8ClampedArray)return fr;if(e instanceof Int16Array)return Ko;if(e instanceof Uint16Array)return Yo;if(e instanceof Int32Array)return jo;if(e instanceof Uint32Array)return Xo;if(e instanceof Float32Array)return Jo;throw new Error("unsupported typed array type")}function wl(e){if(e===Int8Array)return Qo;if(e===Uint8Array||e===Uint8ClampedArray)return fr;if(e===Int16Array)return Ko;if(e===Uint16Array)return Yo;if(e===Int32Array)return jo;if(e===Uint32Array)return Xo;if(e===Float32Array)return Jo;throw new Error("unsupported typed array type")}function Yg(e){const t=xl[e];if(!t)throw new Error("unknown gl type");return t}var Hr=typeof SharedArrayBuffer<"u"?function(t){return t&&t.buffer&&(t.buffer instanceof ArrayBuffer||t.buffer instanceof SharedArrayBuffer)}:function(t){return t&&t.buffer&&t.buffer instanceof ArrayBuffer};function jg(...e){console.error(...e)}function Xg(...e){console.warn(...e)}var _l=new Map;function Ml(e,t){if(!e||typeof e!="object")return!1;let r=_l.get(t);r||(r=new WeakMap,_l.set(t,r));let n=r.get(e);if(n===void 0){const o=Object.prototype.toString.call(e);n=o.substring(8,o.length-1)===t,r.set(e,n)}return n}function Jg(e,t){return typeof WebGLBuffer<"u"&&Ml(t,"WebGLBuffer")}function Cl(e,t){return typeof WebGLTexture<"u"&&Ml(t,"WebGLTexture")}var Nl=35044,ft=34962,El=34963,qg=34660,Zg=5120,$g=5121,em=5122,tm=5123,rm=5124,nm=5125,Bl=5126,kl={attribPrefix:""};function om(e,t,r,n,o){e.bindBuffer(t,r),e.bufferData(t,n,o||Nl)}function Zo(e,t,r,n){if(Jg(e,t))return t;r=r||ft;const o=e.createBuffer();return om(e,r,o,t,n),o}function Tl(e){return e==="indices"}function am(e){return e===Int8Array||e===Uint8Array}function Ol(e){return e.length?e:e.data}var im=/coord|texture/i,sm=/color|colour/i;function lm(e,t){let r;if(im.test(e)?r=2:sm.test(e)?r=4:r=3,t%r>0)throw new Error(`Can not guess numComponents for attribute '${e}'. Tried ${r} but ${t} values is not evenly divisible by ${r}. You should specify it.`);return r}function Rl(e,t,r){return e.numComponents||e.size||lm(t,r||Ol(e).length)}function Qr(e,t){if(Hr(e))return e;if(Hr(e.data))return e.data;Array.isArray(e)&&(e={data:e});let r=e.type?$o(e.type):void 0;return r||(Tl(t)?r=Uint16Array:r=Float32Array),new r(e.data)}function cm(e){return typeof e=="number"?e:e?wl(e):Bl}function $o(e){return typeof e=="number"?Yg(e):e||Float32Array}function um(e,t){return{buffer:t.buffer,numValues:24,type:cm(t.type),arrayType:$o(t.type)}}function fm(e,t){const r=t.data||t,n=$o(t.type),o=r*n.BYTES_PER_ELEMENT,a=e.createBuffer();return e.bindBuffer(ft,a),e.bufferData(ft,o,t.drawType||Nl),{buffer:a,numValues:r,type:wl(n),arrayType:n}}function dm(e,t,r){const n=Qr(t,r);return{arrayType:n.constructor,buffer:Zo(e,n,void 0,t.drawType),type:qo(n),numValues:0}}function gm(e,t){const r={};return Object.keys(t).forEach(function(n){if(!Tl(n)){const o=t[n],a=o.attrib||o.name||o.attribName||kl.attribPrefix+n;if(o.value){if(!Array.isArray(o.value)&&!Hr(o.value))throw new Error("array.value is not array or typedarray");r[a]={value:o.value}}else{let i;o.buffer&&o.buffer instanceof WebGLBuffer?i=um:typeof o=="number"||typeof o.data=="number"?i=fm:i=dm;const{buffer:s,type:l,numValues:c,arrayType:u}=i(e,o,n),d=o.normalize!==void 0?o.normalize:am(u),f=Rl(o,n,c);r[a]={buffer:s,numComponents:f,type:l,normalize:d,stride:o.stride||0,offset:o.offset||0,divisor:o.divisor===void 0?void 0:o.divisor,drawType:o.drawType}}}}),e.bindBuffer(ft,null),r}function mm(e,t){return t===Zg||t===$g?1:t===em||t===tm?2:t===rm||t===nm||t===Bl?4:0}var Kt=["position","positions","a_position"];function hm(e){let t,r;for(r=0;r<Kt.length&&(t=Kt[r],!(t in e));++r);r===Kt.length&&(t=Object.keys(e)[0]);const n=e[t],o=Ol(n).length;if(o===void 0)return 1;const a=Rl(n,t),i=o/a;if(o%a>0)throw new Error(`numComponents ${a} not correct for length ${o}`);return i}function pm(e,t){let r,n;for(n=0;n<Kt.length&&(r=Kt[n],!(r in t||(r=kl.attribPrefix+r,r in t)));++n);n===Kt.length&&(r=Object.keys(t)[0]);const o=t[r];if(!o.buffer)return 1;e.bindBuffer(ft,o.buffer);const a=e.getBufferParameter(ft,qg);e.bindBuffer(ft,null);const i=mm(e,o.type),s=a/i,l=o.numComponents||o.size,c=s/l;if(c%1!==0)throw new Error(`numComponents ${l} not correct for length ${length}`);return c}function Il(e,t,r){const n=gm(e,t),o=Object.assign({},r||{});o.attribs=Object.assign({},r?r.attribs:{},n);const a=t.indices;if(a){const i=Qr(a,"indices");o.indices=Zo(e,i,El),o.numElements=i.length,o.elementType=qo(i)}else o.numElements||(o.numElements=pm(e,o.attribs));return o}function vm(e,t,r){const n=r==="indices"?El:ft,o=Qr(t,r);return Zo(e,o,n)}function Sm(e,t){const r={};return Object.keys(t).forEach(function(n){r[n]=vm(e,t[n],n)}),t.indices?(r.numElements=t.indices.length,r.elementType=qo(Qr(t.indices))):r.numElements=hm(t),r}function ym(e,t){let r=0;return e.push=function(){for(let n=0;n<arguments.length;++n){const o=arguments[n];if(o instanceof Array||Hr(o))for(let a=0;a<o.length;++a)e[r++]=o[a];else e[r++]=o}},e.reset=function(n){r=n||0},e.numComponents=t,Object.defineProperty(e,"numElements",{get:function(){return this.length/this.numComponents|0}}),e}function K(e,t,r){const n=r||Float32Array;return ym(new n(e*t),e)}function ea(e,t,r){const n=e.length,o=new Float32Array(3);for(let a=0;a<n;a+=3)r(t,[e[a],e[a+1],e[a+2]],o),e[a]=o[0],e[a+1]=o[1],e[a+2]=o[2]}function Am(e,t,r){r=r||Ho();const n=t[0],o=t[1],a=t[2];return r[0]=n*e[0]+o*e[1]+a*e[2],r[1]=n*e[4]+o*e[5]+a*e[6],r[2]=n*e[8]+o*e[9]+a*e[10],r}function bm(e,t){return ea(e,t,Pg),e}function xm(e,t){return ea(e,Lg(t),Am),e}function wm(e,t){return ea(e,t,Fg),e}function _m(e,t){return Object.keys(e).forEach(function(r){const n=e[r];r.indexOf("pos")>=0?wm(n,t):r.indexOf("tan")>=0||r.indexOf("binorm")>=0?bm(n,t):r.indexOf("norm")>=0&&xm(n,t)}),e}function Ll(e,t,r){return e=e||2,t=t||0,r=r||0,e*=.5,{position:{numComponents:2,data:[t+-1*e,r+-1*e,t+1*e,r+-1*e,t+-1*e,r+1*e,t+1*e,r+1*e]},normal:[0,0,1,0,0,1,0,0,1,0,0,1],texcoord:[0,0,1,0,0,1,1,1],indices:[0,1,2,2,1,3]}}function Fl(e,t,r,n,o){e=e||1,t=t||1,r=r||1,n=n||1,o=o||Ig();const a=(r+1)*(n+1),i=K(3,a),s=K(3,a),l=K(2,a);for(let f=0;f<=n;f++)for(let g=0;g<=r;g++){const p=g/r,m=f/n;i.push(e*p-e*.5,0,t*m-t*.5),s.push(0,1,0),l.push(p,m)}const c=r+1,u=K(3,r*n*2,Uint16Array);for(let f=0;f<n;f++)for(let g=0;g<r;g++)u.push((f+0)*c+g,(f+1)*c+g,(f+0)*c+g+1),u.push((f+1)*c+g,(f+1)*c+g+1,(f+0)*c+g+1);return _m({position:i,normal:s,texcoord:l,indices:u},o)}function Pl(e,t,r,n,o,a,i){if(t<=0||r<=0)throw new Error("subdivisionAxis and subdivisionHeight must be > 0");n=n||0,o=o||Math.PI,a=a||0,i=i||Math.PI*2;const s=o-n,l=i-a,c=(t+1)*(r+1),u=K(3,c),d=K(3,c),f=K(2,c);for(let m=0;m<=r;m++)for(let h=0;h<=t;h++){const S=h/t,x=m/r,w=l*S+a,_=s*x+n,y=Math.sin(w),N=Math.cos(w),F=Math.sin(_),B=Math.cos(_),b=N*F,A=B,M=y*F;u.push(e*b,e*A,e*M),d.push(b,A,M),f.push(1-S,x)}const g=t+1,p=K(3,t*r*2,Uint16Array);for(let m=0;m<t;m++)for(let h=0;h<r;h++)p.push((h+0)*g+m,(h+0)*g+m+1,(h+1)*g+m),p.push((h+1)*g+m,(h+0)*g+m+1,(h+1)*g+m+1);return{position:u,normal:d,texcoord:f,indices:p}}var Mm=[[3,7,5,1],[6,2,0,4],[6,7,3,2],[0,1,5,4],[7,6,4,5],[2,3,1,0]];function Dl(e){e=e||1;const t=e/2,r=[[-t,-t,-t],[+t,-t,-t],[-t,+t,-t],[+t,+t,-t],[-t,-t,+t],[+t,-t,+t],[-t,+t,+t],[+t,+t,+t]],n=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],o=[[1,0],[0,0],[0,1],[1,1]],a=24,i=K(3,a),s=K(3,a),l=K(2,a),c=K(3,12,Uint16Array);for(let u=0;u<6;++u){const d=Mm[u];for(let g=0;g<4;++g){const p=r[d[g]],m=n[u],h=o[g];i.push(p),s.push(m),l.push(h)}const f=4*u;c.push(f+0,f+1,f+2),c.push(f+0,f+2,f+3)}return{position:i,normal:s,texcoord:l,indices:c}}function ta(e,t,r,n,o,a,i){if(n<3)throw new Error("radialSubdivisions must be 3 or greater");if(o<1)throw new Error("verticalSubdivisions must be 1 or greater");const s=a===void 0?!0:a,l=i===void 0?!0:i,c=(s?2:0)+(l?2:0),u=(n+1)*(o+1+c),d=K(3,u),f=K(3,u),g=K(2,u),p=K(3,n*(o+c/2)*2,Uint16Array),m=n+1,h=Math.atan2(e-t,r),S=Math.cos(h),x=Math.sin(h),w=s?-2:0,_=o+(l?2:0);for(let y=w;y<=_;++y){let N=y/o,F=r*N,B;y<0?(F=0,N=1,B=e):y>o?(F=r,N=1,B=t):B=e+(t-e)*(y/o),(y===-2||y===o+2)&&(B=0,N=0),F-=r/2;for(let b=0;b<m;++b){const A=Math.sin(b*Math.PI*2/n),M=Math.cos(b*Math.PI*2/n);d.push(A*B,F,M*B),y<0?f.push(0,-1,0):y>o?f.push(0,1,0):B===0?f.push(0,0,0):f.push(A*S,x,M*S),g.push(b/n,1-N)}}for(let y=0;y<o+c;++y)if(!(y===1&&s||y===o+c-2&&l))for(let N=0;N<n;++N)p.push(m*(y+0)+0+N,m*(y+0)+1+N,m*(y+1)+1+N),p.push(m*(y+0)+0+N,m*(y+1)+1+N,m*(y+1)+0+N);return{position:d,normal:f,texcoord:g,indices:p}}function Ul(e,t){t=t||[];const r=[];for(let n=0;n<e.length;n+=4){const o=e[n],a=e.slice(n+1,n+4);a.push.apply(a,t);for(let i=0;i<o;++i)r.push.apply(r,a)}return r}function Vl(){const e=[0,0,0,0,150,0,30,0,0,0,150,0,30,150,0,30,0,0,30,0,0,30,30,0,100,0,0,30,30,0,100,30,0,100,0,0,30,60,0,30,90,0,67,60,0,30,90,0,67,90,0,67,60,0,0,0,30,30,0,30,0,150,30,0,150,30,30,0,30,30,150,30,30,0,30,100,0,30,30,30,30,30,30,30,100,0,30,100,30,30,30,60,30,67,60,30,30,90,30,30,90,30,67,60,30,67,90,30,0,0,0,100,0,0,100,0,30,0,0,0,100,0,30,0,0,30,100,0,0,100,30,0,100,30,30,100,0,0,100,30,30,100,0,30,30,30,0,30,30,30,100,30,30,30,30,0,100,30,30,100,30,0,30,30,0,30,60,30,30,30,30,30,30,0,30,60,0,30,60,30,30,60,0,67,60,30,30,60,30,30,60,0,67,60,0,67,60,30,67,60,0,67,90,30,67,60,30,67,60,0,67,90,0,67,90,30,30,90,0,30,90,30,67,90,30,30,90,0,67,90,30,67,90,0,30,90,0,30,150,30,30,90,30,30,90,0,30,150,0,30,150,30,0,150,0,0,150,30,30,150,30,0,150,0,30,150,30,30,150,0,0,0,0,0,0,30,0,150,30,0,0,0,0,150,30,0,150,0],t=[.22,.19,.22,.79,.34,.19,.22,.79,.34,.79,.34,.19,.34,.19,.34,.31,.62,.19,.34,.31,.62,.31,.62,.19,.34,.43,.34,.55,.49,.43,.34,.55,.49,.55,.49,.43,0,0,1,0,0,1,0,1,1,0,1,1,0,0,1,0,0,1,0,1,1,0,1,1,0,0,1,0,0,1,0,1,1,0,1,1,0,0,1,0,1,1,0,0,1,1,0,1,0,0,1,0,1,1,0,0,1,1,0,1,0,0,0,1,1,1,0,0,1,1,1,0,0,0,1,1,0,1,0,0,1,0,1,1,0,0,1,1,0,1,0,0,1,0,1,1,0,0,1,1,0,1,0,0,1,0,1,1,0,0,0,1,1,1,0,0,1,1,1,0,0,0,1,1,0,1,0,0,1,0,1,1,0,0,0,1,1,1,0,0,1,1,1,0,0,0,0,1,1,1,0,0,1,1,1,0],r=Ul([18,0,0,1,18,0,0,-1,6,0,1,0,6,1,0,0,6,0,-1,0,6,1,0,0,6,0,1,0,6,1,0,0,6,0,-1,0,6,1,0,0,6,0,-1,0,6,-1,0,0]),n=Ul([18,200,70,120,18,80,70,200,6,70,200,210,6,200,200,70,6,210,100,70,6,210,160,70,6,70,180,210,6,100,70,210,6,76,210,100,6,140,210,80,6,90,130,110,6,160,160,220],[255]),o=e.length/3,a={position:K(3,o),texcoord:K(2,o),normal:K(3,o),color:K(4,o,Uint8Array),indices:K(3,o/3,Uint16Array)};a.position.push(e),a.texcoord.push(t),a.normal.push(r),a.color.push(n);for(let i=0;i<o;++i)a.indices.push(i);return a}function zl(e,t,r,n,o,a,i){if(o<=0)throw new Error("subdivisionDown must be > 0");a=a||0,i=i||1;const s=2,l=i-a,c=(o+1)*2*(2+s),u=K(3,c),d=K(3,c),f=K(2,c);function g(x,w,_){return x+(w-x)*_}function p(x,w,_,y,N,F){for(let B=0;B<=o;B++){const b=w/(s-1),A=B/o,M=(b-.5)*2,T=(a+A*l)*Math.PI,k=Math.sin(T),I=Math.cos(T),D=g(e,x,k),G=M*n,E=I*e,R=k*D;u.push(G,E,R);const O=Og(Rg([0,k,I],_),y);d.push(O),f.push(b*N+F,A)}}for(let x=0;x<s;x++){const w=(x/(s-1)-.5)*2;p(t,x,[1,1,1],[0,0,0],1,0),p(t,x,[0,0,0],[w,0,0],0,0),p(r,x,[1,1,1],[0,0,0],1,0),p(r,x,[0,0,0],[w,0,0],0,1)}const m=K(3,o*2*(2+s),Uint16Array);function h(x,w){for(let _=0;_<o;++_)m.push(x+_+0,x+_+1,w+_+0),m.push(x+_+1,w+_+1,w+_+0)}const S=o+1;return h(S*0,S*4),h(S*5,S*7),h(S*6,S*2),h(S*3,S*1),{position:u,normal:d,texcoord:f,indices:m}}function Gl(e,t,r,n,o,a){return ta(e,e,t,r,n,o,a)}function Wl(e,t,r,n,o,a){if(r<3)throw new Error("radialSubdivisions must be 3 or greater");if(n<3)throw new Error("verticalSubdivisions must be 3 or greater");o=o||0,a=a||Math.PI*2;const i=a-o,s=r+1,l=n+1,c=s*l,u=K(3,c),d=K(3,c),f=K(2,c),g=K(3,r*n*2,Uint16Array);for(let p=0;p<l;++p){const m=p/n,h=m*Math.PI*2,S=Math.sin(h),x=e+S*t,w=Math.cos(h),_=w*t;for(let y=0;y<s;++y){const N=y/r,F=o+N*i,B=Math.sin(F),b=Math.cos(F),A=B*x,M=b*x,T=B*S,k=b*S;u.push(A,_,M),d.push(T,w,k),f.push(N,1-m)}}for(let p=0;p<n;++p)for(let m=0;m<r;++m){const h=1+m,S=1+p;g.push(s*p+m,s*S+m,s*p+h),g.push(s*S+m,s*S+h,s*p+h)}return{position:u,normal:d,texcoord:f,indices:g}}function Hl(e,t,r,n,o){if(t<3)throw new Error("divisions must be at least 3");r=r||1,o=o||1,n=n||0;const a=(t+1)*(r+1),i=K(3,a),s=K(3,a),l=K(2,a),c=K(3,r*t*2,Uint16Array);let u=0;const d=e-n,f=t+1;for(let g=0;g<=r;++g){const p=n+d*Math.pow(g/r,o);for(let m=0;m<=t;++m){const h=2*Math.PI*m/t,S=p*Math.cos(h),x=p*Math.sin(h);if(i.push(S,0,x),s.push(0,1,0),l.push(1-m/t,g/r),g>0&&m!==t){const w=u+(m+1),_=u+m,y=u+m-f,N=u+(m+1)-f;c.push(w,_,y),c.push(w,y,N)}}u+=t+1}return{position:i,normal:s,texcoord:l,indices:c}}function Qe(e){return function(t){const r=e.apply(this,Array.prototype.slice.call(arguments,1));return Sm(t,r)}}function Ke(e){return function(t){const r=e.apply(null,Array.prototype.slice.call(arguments,1));return Il(t,r)}}var by=Ke(Vl),xy=Qe(Vl),wy=Ke(Dl),_y=Qe(Dl),My=Ke(Fl),Cy=Qe(Fl),Ny=Ke(Pl),Ey=Qe(Pl),By=Ke(ta),ky=Qe(ta),Ty=Ke(Ll),Oy=Qe(Ll),Ry=Ke(zl),Iy=Qe(zl),Ly=Ke(Gl),Fy=Qe(Gl),Py=Ke(Wl),Dy=Qe(Wl),Uy=Ke(Hl),Vy=Qe(Hl);function ra(e){return!!e.texStorage2D}var na=(function(){const e={},t={};function r(n){const o=n.constructor.name;if(!e[o]){for(const a in n)if(typeof n[a]=="number"){const i=t[n[a]];t[n[a]]=i?`${i} | ${a}`:a}e[o]=!0}}return function(o,a){return r(o),t[a]||(typeof a=="number"?`0x${a.toString(16)}`:a)}})(),zy={textureColor:new Uint8Array([128,192,255,255]),textureOptions:{},crossOrigin:void 0},Cm=6406,Ql=6407,Kl=6408,Nm=6409,Em=6410,Bm=6402,km=34041,Tm=33319,Om=33320,Rm=6403,Im=36244,Lm=36248,Fm=36249,Pm={};{const e=Pm;e[Cm]={numColorComponents:1},e[Nm]={numColorComponents:1},e[Em]={numColorComponents:2},e[Ql]={numColorComponents:3},e[Kl]={numColorComponents:4},e[Rm]={numColorComponents:1},e[Im]={numColorComponents:1},e[Tm]={numColorComponents:2},e[Om]={numColorComponents:2},e[Ql]={numColorComponents:3},e[Lm]={numColorComponents:3},e[Kl]={numColorComponents:4},e[Fm]={numColorComponents:4},e[Bm]={numColorComponents:1},e[km]={numColorComponents:2}}var oa=jg;function Yl(e){return typeof document<"u"&&document.getElementById?document.getElementById(e):null}var Kr=33984,Yr=34962,Dm=34963,Um=35713,Vm=35714,zm=35632,Gm=35633,Wm=35981,jl=35718,Hm=35721,Qm=35971,Km=35382,Ym=35396,jm=35398,Xm=35392,Jm=35395,jr=5126,Xl=35664,Jl=35665,ql=35666,aa=5124,Zl=35667,$l=35668,ec=35669,tc=35670,rc=35671,nc=35672,oc=35673,ac=35674,ic=35675,sc=35676,qm=35678,Zm=35680,$m=35679,eh=35682,th=35685,rh=35686,nh=35687,oh=35688,ah=35689,ih=35690,sh=36289,lh=36292,ch=36293,ia=5125,lc=36294,cc=36295,uc=36296,uh=36298,fh=36299,dh=36300,gh=36303,mh=36306,hh=36307,ph=36308,vh=36311,Xr=3553,Jr=34067,sa=32879,qr=35866,V={};function fc(e,t){return V[t].bindPoint}function Sh(e,t){return function(r){e.uniform1f(t,r)}}function yh(e,t){return function(r){e.uniform1fv(t,r)}}function Ah(e,t){return function(r){e.uniform2fv(t,r)}}function bh(e,t){return function(r){e.uniform3fv(t,r)}}function xh(e,t){return function(r){e.uniform4fv(t,r)}}function dc(e,t){return function(r){e.uniform1i(t,r)}}function gc(e,t){return function(r){e.uniform1iv(t,r)}}function mc(e,t){return function(r){e.uniform2iv(t,r)}}function hc(e,t){return function(r){e.uniform3iv(t,r)}}function pc(e,t){return function(r){e.uniform4iv(t,r)}}function wh(e,t){return function(r){e.uniform1ui(t,r)}}function _h(e,t){return function(r){e.uniform1uiv(t,r)}}function Mh(e,t){return function(r){e.uniform2uiv(t,r)}}function Ch(e,t){return function(r){e.uniform3uiv(t,r)}}function Nh(e,t){return function(r){e.uniform4uiv(t,r)}}function Eh(e,t){return function(r){e.uniformMatrix2fv(t,!1,r)}}function Bh(e,t){return function(r){e.uniformMatrix3fv(t,!1,r)}}function kh(e,t){return function(r){e.uniformMatrix4fv(t,!1,r)}}function Th(e,t){return function(r){e.uniformMatrix2x3fv(t,!1,r)}}function Oh(e,t){return function(r){e.uniformMatrix3x2fv(t,!1,r)}}function Rh(e,t){return function(r){e.uniformMatrix2x4fv(t,!1,r)}}function Ih(e,t){return function(r){e.uniformMatrix4x2fv(t,!1,r)}}function Lh(e,t){return function(r){e.uniformMatrix3x4fv(t,!1,r)}}function Fh(e,t){return function(r){e.uniformMatrix4x3fv(t,!1,r)}}function Ce(e,t,r,n){const o=fc(e,t);return ra(e)?function(a){let i,s;!a||Cl(e,a)?(i=a,s=null):(i=a.texture,s=a.sampler),e.uniform1i(n,r),e.activeTexture(Kr+r),e.bindTexture(o,i),e.bindSampler(r,s)}:function(a){e.uniform1i(n,r),e.activeTexture(Kr+r),e.bindTexture(o,a)}}function Ne(e,t,r,n,o){const a=fc(e,t),i=new Int32Array(o);for(let s=0;s<o;++s)i[s]=r+s;return ra(e)?function(s){e.uniform1iv(n,i),s.forEach(function(l,c){e.activeTexture(Kr+i[c]);let u,d;!l||Cl(e,l)?(u=l,d=null):(u=l.texture,d=l.sampler),e.bindSampler(r,d),e.bindTexture(a,u)})}:function(s){e.uniform1iv(n,i),s.forEach(function(l,c){e.activeTexture(Kr+i[c]),e.bindTexture(a,l)})}}V[jr]={Type:Float32Array,size:4,setter:Sh,arraySetter:yh},V[Xl]={Type:Float32Array,size:8,setter:Ah,cols:2},V[Jl]={Type:Float32Array,size:12,setter:bh,cols:3},V[ql]={Type:Float32Array,size:16,setter:xh,cols:4},V[aa]={Type:Int32Array,size:4,setter:dc,arraySetter:gc},V[Zl]={Type:Int32Array,size:8,setter:mc,cols:2},V[$l]={Type:Int32Array,size:12,setter:hc,cols:3},V[ec]={Type:Int32Array,size:16,setter:pc,cols:4},V[ia]={Type:Uint32Array,size:4,setter:wh,arraySetter:_h},V[lc]={Type:Uint32Array,size:8,setter:Mh,cols:2},V[cc]={Type:Uint32Array,size:12,setter:Ch,cols:3},V[uc]={Type:Uint32Array,size:16,setter:Nh,cols:4},V[tc]={Type:Uint32Array,size:4,setter:dc,arraySetter:gc},V[rc]={Type:Uint32Array,size:8,setter:mc,cols:2},V[nc]={Type:Uint32Array,size:12,setter:hc,cols:3},V[oc]={Type:Uint32Array,size:16,setter:pc,cols:4},V[ac]={Type:Float32Array,size:32,setter:Eh,rows:2,cols:2},V[ic]={Type:Float32Array,size:48,setter:Bh,rows:3,cols:3},V[sc]={Type:Float32Array,size:64,setter:kh,rows:4,cols:4},V[th]={Type:Float32Array,size:32,setter:Th,rows:2,cols:3},V[rh]={Type:Float32Array,size:32,setter:Rh,rows:2,cols:4},V[nh]={Type:Float32Array,size:48,setter:Oh,rows:3,cols:2},V[oh]={Type:Float32Array,size:48,setter:Lh,rows:3,cols:4},V[ah]={Type:Float32Array,size:64,setter:Ih,rows:4,cols:2},V[ih]={Type:Float32Array,size:64,setter:Fh,rows:4,cols:3},V[qm]={Type:null,size:0,setter:Ce,arraySetter:Ne,bindPoint:Xr},V[Zm]={Type:null,size:0,setter:Ce,arraySetter:Ne,bindPoint:Jr},V[$m]={Type:null,size:0,setter:Ce,arraySetter:Ne,bindPoint:sa},V[eh]={Type:null,size:0,setter:Ce,arraySetter:Ne,bindPoint:Xr},V[sh]={Type:null,size:0,setter:Ce,arraySetter:Ne,bindPoint:qr},V[lh]={Type:null,size:0,setter:Ce,arraySetter:Ne,bindPoint:qr},V[ch]={Type:null,size:0,setter:Ce,arraySetter:Ne,bindPoint:Jr},V[uh]={Type:null,size:0,setter:Ce,arraySetter:Ne,bindPoint:Xr},V[fh]={Type:null,size:0,setter:Ce,arraySetter:Ne,bindPoint:sa},V[dh]={Type:null,size:0,setter:Ce,arraySetter:Ne,bindPoint:Jr},V[gh]={Type:null,size:0,setter:Ce,arraySetter:Ne,bindPoint:qr},V[mh]={Type:null,size:0,setter:Ce,arraySetter:Ne,bindPoint:Xr},V[hh]={Type:null,size:0,setter:Ce,arraySetter:Ne,bindPoint:sa},V[ph]={Type:null,size:0,setter:Ce,arraySetter:Ne,bindPoint:Jr},V[vh]={Type:null,size:0,setter:Ce,arraySetter:Ne,bindPoint:qr};function Zr(e,t){return function(r){if(r.value)switch(e.disableVertexAttribArray(t),r.value.length){case 4:e.vertexAttrib4fv(t,r.value);break;case 3:e.vertexAttrib3fv(t,r.value);break;case 2:e.vertexAttrib2fv(t,r.value);break;case 1:e.vertexAttrib1fv(t,r.value);break;default:throw new Error("the length of a float constant value must be between 1 and 4!")}else e.bindBuffer(Yr,r.buffer),e.enableVertexAttribArray(t),e.vertexAttribPointer(t,r.numComponents||r.size,r.type||jr,r.normalize||!1,r.stride||0,r.offset||0),e.vertexAttribDivisor&&e.vertexAttribDivisor(t,r.divisor||0)}}function dt(e,t){return function(r){if(r.value)if(e.disableVertexAttribArray(t),r.value.length===4)e.vertexAttrib4iv(t,r.value);else throw new Error("The length of an integer constant value must be 4!");else e.bindBuffer(Yr,r.buffer),e.enableVertexAttribArray(t),e.vertexAttribIPointer(t,r.numComponents||r.size,r.type||aa,r.stride||0,r.offset||0),e.vertexAttribDivisor&&e.vertexAttribDivisor(t,r.divisor||0)}}function $r(e,t){return function(r){if(r.value)if(e.disableVertexAttribArray(t),r.value.length===4)e.vertexAttrib4uiv(t,r.value);else throw new Error("The length of an unsigned integer constant value must be 4!");else e.bindBuffer(Yr,r.buffer),e.enableVertexAttribArray(t),e.vertexAttribIPointer(t,r.numComponents||r.size,r.type||ia,r.stride||0,r.offset||0),e.vertexAttribDivisor&&e.vertexAttribDivisor(t,r.divisor||0)}}function la(e,t,r){const n=r.size,o=r.count;return function(a){e.bindBuffer(Yr,a.buffer);const i=a.size||a.numComponents||n,s=i/o,l=a.type||jr,u=V[l].size*i,d=a.normalize||!1,f=a.offset||0,g=u/o;for(let p=0;p<o;++p)e.enableVertexAttribArray(t+p),e.vertexAttribPointer(t+p,s,l,d,u,f+g*p),e.vertexAttribDivisor&&e.vertexAttribDivisor(t+p,a.divisor||0)}}var me={};me[jr]={size:4,setter:Zr},me[Xl]={size:8,setter:Zr},me[Jl]={size:12,setter:Zr},me[ql]={size:16,setter:Zr},me[aa]={size:4,setter:dt},me[Zl]={size:8,setter:dt},me[$l]={size:12,setter:dt},me[ec]={size:16,setter:dt},me[ia]={size:4,setter:$r},me[lc]={size:8,setter:$r},me[cc]={size:12,setter:$r},me[uc]={size:16,setter:$r},me[tc]={size:4,setter:dt},me[rc]={size:8,setter:dt},me[nc]={size:12,setter:dt},me[oc]={size:16,setter:dt},me[ac]={size:4,setter:la,count:2},me[ic]={size:9,setter:la,count:3},me[sc]={size:16,setter:la,count:4};var Ph=/ERROR:\s*\d+:(\d+)/gi;function Dh(e,t="",r=0){const n=[...t.matchAll(Ph)],o=new Map(n.map((a,i)=>{const s=parseInt(a[1]),l=n[i+1],c=l?l.index:t.length,u=t.substring(a.index,c);return[s-1,u]}));return e.split(`
`).map((a,i)=>{const s=o.get(i);return`${i+1+r}: ${a}${s?`
      
      ^^^ ${s}`:""}`}).join(`
`)}var vc=/^[ \t]*\n/;function Sc(e){let t=0;return vc.test(e)&&(t=1,e=e.replace(vc,"")),{lineOffset:t,shaderSource:e}}function Uh(e,t){return e.errorCallback(t),e.callback&&setTimeout(()=>{e.callback(`${t}
      ${e.errors.join(`
`)}`)}),null}function Vh(e,t,r,n){if(n=n||oa,!e.getShaderParameter(r,Um)){const a=e.getShaderInfoLog(r),{lineOffset:i,shaderSource:s}=Sc(e.getShaderSource(r)),l=`${Dh(s,a,i)}
      Error compiling ${na(e,t)}: ${a}`;return n(l),l}return""}function dr(e,t,r){let n,o,a;if(typeof t=="function"&&(r=t,t=void 0),typeof e=="function")r=e,e=void 0;else if(e&&!Array.isArray(e)){const c=e;r=c.errorCallback,e=c.attribLocations,n=c.transformFeedbackVaryings,o=c.transformFeedbackMode,a=c.callback}const i=r||oa,s=[],l={errorCallback(c,...u){s.push(c),i(c,...u)},transformFeedbackVaryings:n,transformFeedbackMode:o,callback:a,errors:s};{let c={};Array.isArray(e)?e.forEach(function(u,d){c[u]=t?t[d]:d}):c=e||{},l.attribLocations=c}return l}var zh=["VERTEX_SHADER","FRAGMENT_SHADER"];function Gh(e,t){if(t.indexOf("frag")>=0)return zm;if(t.indexOf("vert")>=0)return Gm}function Wh(e,t,r){const n=e.getAttachedShaders(t);for(const o of n)r.has(o)||e.deleteShader(o);e.deleteProgram(t)}var Hh=(e=0)=>new Promise(t=>setTimeout(t,e));function yc(e,t,r){const n=e.createProgram(),{attribLocations:o,transformFeedbackVaryings:a,transformFeedbackMode:i}=dr(r);for(let s=0;s<t.length;++s){let l=t[s];if(typeof l=="string"){const c=Yl(l),u=c?c.text:l;let d=e[zh[s]];c&&c.type&&(d=Gh(e,c.type)||d),l=e.createShader(d),e.shaderSource(l,Sc(u).shaderSource),e.compileShader(l)}e.attachShader(n,l)}Object.entries(o).forEach(([s,l])=>e.bindAttribLocation(n,l,s));{let s=a;s&&(s.attribs&&(s=s.attribs),Array.isArray(s)||(s=Object.keys(s)),e.transformFeedbackVaryings(n,s,i||Wm))}return e.linkProgram(n),n}function Ac(e,t,r,n,o){const a=dr(r,n,o),i=new Set(t),s=yc(e,t,a);function l(c,u){const d=xc(c,u,a.errorCallback);return d&&Wh(c,u,i),d}if(a.callback){bc(e,s).then(()=>{const c=l(e,s);a.callback(c,c?void 0:s)});return}return l(e,s)?void 0:s}function en(e){return function(t,r,...n){return new Promise((o,a)=>{const i=dr(...n);i.callback=(s,l)=>{s?a(s):o(l)},e(t,r,i)})}}var Gy=en(Ac),Wy=en(Cc);async function bc(e,t){const r=e.getExtension("KHR_parallel_shader_compile"),n=r?(a,i)=>a.getProgramParameter(i,r.COMPLETION_STATUS_KHR):()=>!0;let o=0;do await Hh(o),o=16.666666666666668;while(!n(e,t))}async function Qh(e,t){for(const r of Object.values(t))await bc(e,r)}function xc(e,t,r){if(r=r||oa,!e.getProgramParameter(t,Vm)){const o=e.getProgramInfoLog(t);r(`Error in program linking: ${o}`);const i=e.getAttachedShaders(t).map(s=>Vh(e,e.getShaderParameter(s,e.SHADER_TYPE),s,r));return`${o}
      ${i.filter(s=>s).join(`
`)}`}}function Kh(e,t,r,n,o){return Ac(e,t,r,n,o)}function wc(e){const t=e.name;return t.startsWith("gl_")||t.startsWith("webgl_")}var Yh=/(\.|\[|]|\w+)/g,jh=e=>e>="0"&&e<="9";function Xh(e,t,r,n){const o=e.split(Yh).filter(s=>s!=="");let a=0,i="";for(;;){const s=o[a++];i+=s;const l=jh(s[0]),c=l?parseInt(s):s;if(l&&(i+=o[a++]),a===o.length){r[c]=t;break}else{const d=o[a++],f=d==="[",g=r[c]||(f?[]:{});r[c]=g,r=g,n[i]=n[i]||(function(p){return function(m){_c(p,m)}})(g),i+=d}}}function Jh(e,t){let r=0;function n(s,l,c){const u=l.name.endsWith("[0]"),d=l.type,f=V[d];if(!f)throw new Error(`unknown type: 0x${d.toString(16)}`);let g;if(f.bindPoint){const p=r;r+=l.size,u?g=f.arraySetter(e,d,p,c,l.size):g=f.setter(e,d,p,c,l.size)}else f.arraySetter&&u?g=f.arraySetter(e,c):g=f.setter(e,c);return g.location=c,g}const o={},a={},i=e.getProgramParameter(t,jl);for(let s=0;s<i;++s){const l=e.getActiveUniform(t,s);if(wc(l))continue;let c=l.name;c.endsWith("[0]")&&(c=c.substr(0,c.length-3));const u=e.getUniformLocation(t,l.name);if(u){const d=n(t,l,u);o[c]=d,Xh(c,d,a,o)}}return o}function qh(e,t){const r={},n=e.getProgramParameter(t,Qm);for(let o=0;o<n;++o){const a=e.getTransformFeedbackVarying(t,o);r[a.name]={index:o,type:a.type,size:a.size}}return r}function Zh(e,t){const r=e.getProgramParameter(t,jl),n=[],o=[];for(let s=0;s<r;++s){o.push(s),n.push({});const l=e.getActiveUniform(t,s);n[s].name=l.name}[["UNIFORM_TYPE","type"],["UNIFORM_SIZE","size"],["UNIFORM_BLOCK_INDEX","blockNdx"],["UNIFORM_OFFSET","offset"]].forEach(function(s){const l=s[0],c=s[1];e.getActiveUniforms(t,o,e[l]).forEach(function(u,d){n[d][c]=u})});const a={},i=e.getProgramParameter(t,Km);for(let s=0;s<i;++s){const l=e.getActiveUniformBlockName(t,s),c={index:e.getUniformBlockIndex(t,l),usedByVertexShader:e.getActiveUniformBlockParameter(t,s,Ym),usedByFragmentShader:e.getActiveUniformBlockParameter(t,s,jm),size:e.getActiveUniformBlockParameter(t,s,Xm),uniformIndices:e.getActiveUniformBlockParameter(t,s,Jm)};c.used=c.usedByVertexShader||c.usedByFragmentShader,a[l]=c}return{blockSpecs:a,uniformData:n}}function _c(e,t){for(const r in t){const n=e[r];typeof n=="function"?n(t[r]):_c(e[r],t[r])}}function Mc(e,...t){const r=e.uniformSetters||e,n=t.length;for(let o=0;o<n;++o){const a=t[o];if(Array.isArray(a)){const i=a.length;for(let s=0;s<i;++s)Mc(r,a[s])}else for(const i in a){const s=r[i];s&&s(a[i])}}}function $h(e,t){const r={},n=e.getProgramParameter(t,Hm);for(let o=0;o<n;++o){const a=e.getActiveAttrib(t,o);if(wc(a))continue;const i=e.getAttribLocation(t,a.name),s=me[a.type],l=s.setter(e,i,s);l.location=i,r[a.name]=l}return r}function ep(e,t){for(const r in t){const n=e[r];n&&n(t[r])}}function tp(e,t,r){r.vertexArrayObject?e.bindVertexArray(r.vertexArrayObject):(ep(t.attribSetters||t,r.attribs),r.indices&&e.bindBuffer(Dm,r.indices))}function ca(e,t){const r=Jh(e,t),n=$h(e,t),o={program:t,uniformSetters:r,attribSetters:n,uniformLocations:Object.fromEntries(Object.entries(r).map(([a,i])=>[a,i.location])),attribLocations:Object.fromEntries(Object.entries(n).map(([a,i])=>[a,i.location]))};return ra(e)&&(o.uniformBlockSpec=Zh(e,t),o.transformFeedbackInfo=qh(e,t)),o}var rp=/\s|{|}|;/;function Cc(e,t,r,n,o){const a=dr(r,n,o),i=[];if(t=t.map(function(c){if(!rp.test(c)){const u=Yl(c);if(u)c=u.text;else{const d=`no element with id: ${c}`;a.errorCallback(d),i.push(d)}}return c}),i.length)return Uh(a,"");const s=a.callback;s&&(a.callback=(c,u)=>{s(c,c?void 0:ca(e,u))});const l=Kh(e,t,a);return l?ca(e,l):null}function Nc(e,t,r,n,o){for(const[a,i]of Object.entries(t)){const s={...o},l=r[a];Array.isArray(l)||Object.assign(s,l);const c=xc(e,i,s.errorCallback);if(c){for(const u of Object.values(t)){const d=e.getAttachedShaders(u);e.deleteProgram(u);for(const f of d)n.has(f)||e.deleteShader(f)}return c}}}function Ec(e,t,r={}){const n=new Set,o=Object.fromEntries(Object.entries(t).map(([i,s])=>{const l={...r},c=Array.isArray(s)?s:s.shaders;return Array.isArray(s)||Object.assign(l,s),c.forEach(n.add,n),[i,yc(e,c,l)]}));if(r.callback){Qh(e,o).then(()=>{const i=Nc(e,o,t,n,r);r.callback(i,i?void 0:o)});return}return Nc(e,o,t,n,r)?void 0:o}function np(e,t,r){r=dr(r);function n(i,s){return Object.fromEntries(Object.entries(s).map(([l,c])=>[l,ca(i,c)]))}const o=r.callback;o&&(r.callback=(i,s)=>{o(i,i?void 0:n(e,s))});const a=Ec(e,t,r);if(!(o||!a))return n(e,a)}var Hy=en(Ec),Qy=en(np),op=4,Bc=5123;function ap(e,t,r,n,o,a){r=r===void 0?op:r;const i=t.indices,s=t.elementType,l=n===void 0?t.numElements:n;o=o===void 0?0:o,s||i?a!==void 0?e.drawElementsInstanced(r,l,s===void 0?Bc:t.elementType,o,a):e.drawElements(r,l,s===void 0?Bc:t.elementType,o):a!==void 0?e.drawArraysInstanced(r,o,l,a):e.drawArrays(r,o,l)}var ip=6402,sp=33190,lp=36012,cp=35056,up=36013,fp=32854,dp=32855,gp=36194,kc=33189,Tc=6401,Oc=36168,Rc=34041,tn=36096,Ic=36128,ua=33306,Ze={};Ze[Rc]=ua,Ze[Tc]=Ic,Ze[Oc]=Ic,Ze[ip]=tn,Ze[kc]=tn,Ze[sp]=tn,Ze[lp]=tn,Ze[cp]=ua,Ze[up]=ua;var wt={};wt[fp]=!0,wt[dp]=!0,wt[gp]=!0,wt[Rc]=!0,wt[kc]=!0,wt[Tc]=!0,wt[Oc]=!0;var mp={addExtensionsToContext:!0},hp=/^(.*?)_/;function pp(e,t){na(e,0);const r=e.getExtension(t);if(r){const n={},o=hp.exec(t)[1],a="_"+o;for(const i in r){const s=r[i],l=typeof s=="function",c=l?o:a;let u=i;i.endsWith(c)&&(u=i.substring(0,i.length-c.length)),e[u]!==void 0?!l&&e[u]!==s&&Xg(u,e[u],s,i):l?e[u]=(function(d){return function(){return d.apply(r,arguments)}})(s):(e[u]=s,n[u]=s)}n.constructor={name:r.constructor.name},na(n,0)}return r}var Lc=["ANGLE_instanced_arrays","EXT_blend_minmax","EXT_color_buffer_float","EXT_color_buffer_half_float","EXT_disjoint_timer_query","EXT_disjoint_timer_query_webgl2","EXT_frag_depth","EXT_sRGB","EXT_shader_texture_lod","EXT_texture_compression_bptc","EXT_texture_compression_rgtc","EXT_texture_filter_anisotropic","OES_element_index_uint","OES_standard_derivatives","OES_texture_float","OES_texture_float_linear","OES_texture_half_float","OES_texture_half_float_linear","OES_vertex_array_object","WEBGL_color_buffer_float","WEBGL_compressed_texture_atc","WEBGL_compressed_texture_etc1","WEBGL_compressed_texture_etc","WEBGL_compressed_texture_pvrtc","WEBGL_compressed_texture_s3tc","WEBGL_compressed_texture_s3tc_srgb","WEBGL_depth_texture","WEBGL_draw_buffers"];function vp(e){for(let t=0;t<Lc.length;++t)pp(e,Lc[t])}function Sp(e,t){const r=["webgl2","webgl","experimental-webgl"];let n=null;for(let o=0;o<r.length;++o)if(n=e.getContext(r[o],t),n){mp.addExtensionsToContext&&vp(n);break}return n}function yp(e,t){return Sp(e,t)}function Ap(e,t){t=t||1,t=Math.max(0,t);const r=e.clientWidth*t|0,n=e.clientHeight*t|0;return e.width!==r||e.height!==n?(e.width=r,e.height=n,!0):!1}var Fc=150,bp=`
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
      `,xp=`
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
      `,wp=({theme:e,isDaylight:t,paused:r=!1,blendMs:n=0,blendProgress:o})=>{const a=U(null),i=U(null),s=U(0),l=U(null),[c,u]=Mo([e.primaryColor,e.accentColor],n,o),d=_o(c)||(t?{r:0,g:0,b:0}:{r:255,g:255,b:255}),f=[d.r/255,d.g/255,d.b/255],g=_o(u)||d,p=[g.r/255,g.g/255,g.b/255],m=t?[1,1,1]:[0,0,0],h=U(r),S=U(f),x=U(p),w=U(m);return h.current=r,S.current=f,x.current=p,w.current=m,ue(()=>{const _=a.current;if(!_)return;const y=yp(_,{alpha:!1,depth:!1,antialias:!1});if(!y)return;const N=Cc(y,[bp,xp],I=>{console.error("SoraBackground twgl program error:",I)});if(!N)return;const F=new Float32Array(Fc);for(let I=0;I<Fc;I++)F[I]=I;const b=Il(y,{a_index:{numComponents:1,data:F}});let A=null;const M=()=>{i.current===null&&(i.current=je(T))},T=I=>{if(i.current=null,!h.current&&A!==null){const E=(I-A)/1e3;s.current+=E}A=h.current?null:I,Ap(_),y.viewport(0,0,y.canvas.width,y.canvas.height);const D=w.current;y.clearColor(D[0],D[1],D[2],1),y.clear(y.COLOR_BUFFER_BIT),y.enable(y.BLEND),y.blendFunc(y.ONE,y.ONE_MINUS_SRC_ALPHA);const G={u_resolution:[y.canvas.width,y.canvas.height],u_time:s.current,u_particle_color:S.current,u_particle_accent_color:x.current};y.useProgram(N.program),tp(y,N,b),Mc(N,G),ap(y,b,y.POINTS),h.current||M()},k=new ResizeObserver(M);return k.observe(_),l.current=M,M(),()=>{l.current=null,k.disconnect(),i.current!==null&&(tt(i.current),i.current=null),y.deleteProgram(N.program),b.attribs&&b.attribs.a_index&&b.attribs.a_index.buffer&&y.deleteBuffer(b.attribs.a_index.buffer)}},[]),ue(()=>{l.current?.()},[r,t,c,u]),v("canvas",{ref:a,className:"absolute inset-0 w-full h-full block pointer-events-none",style:{width:"100%",height:"100%",willChange:"transform",transform:"translateZ(0)"}})},_p=wp,Mp=Ft({mode:"sora",order:50,labelKey:"options.visualizerBackgroundModeSora",labelFallback:"Sora",glyph:J(ge,{children:[v("path",{d:"M12 5.5l1.2 2.9 2.9 1.2-2.9 1.2L12 13.7l-1.2-2.9-2.9-1.2 2.9-1.2z"}),v("path",{d:"M5.5 16.5h.01M18 15.5h.01M7 7h.01",strokeWidth:"2.2",opacity:"0.5"})]}),command:{title:"Background: Sora",description:"Switch background to Sora (starry sky) layout",keywords:["sora","starry sky","star","\u661F\u7A7A","\u7A7A","\u80CC\u666F\u5207\u6362\u5230 \u7A7A","\u80CC\u666F\u5207\u6362\u5230\u7A7A","\u80CC\u666F\u5207\u6362\u5230Sora","\u80CC\u666F\u5207\u6362\u5230\u661F\u7A7A"]},render:({config:e,theme:t,isDaylight:r,paused:n,staticMode:o,blendMs:a,blendProgress:i})=>v("div",{className:"absolute inset-0 z-0",style:{backgroundColor:r?"#ffffff":"#000000"},children:!e?.sora?.tuning?.blank&&v(_p,{theme:t,isDaylight:r,paused:n||o,blendMs:a,blendProgress:i})}),renderSettingsPanel:({config:e,actions:t,t:r})=>v(Fr,{t:r,tuning:e?.sora?.tuning??br,onTuningChange:t?.sora?.onTuningChange}),renderQuickControls:({config:e,actions:t,t:r})=>{const n=e?.sora?.tuning??br;return v(St,{active:n.blank,label:r("options.soraBlank"),onToggle:()=>t?.sora?.onTuningChange?.({blank:!n.blank}),children:v(kf,{size:14})})},resetSettings:e=>e?.sora?.onResetTuning?.()}),Cp=e=>{if(typeof e!="string")return null;const t=e.trim();if(!t)return null;const r=t.includes("://")?t:`https://${t}`;try{const n=new URL(r);return n.protocol==="http:"||n.protocol==="https:"?n.href:null}catch{return null}},Np=e=>{if(!e||typeof e!="object")return null;const t=e,r=typeof t.id=="string"?t.id.trim():"",n=Cp(t.url);if(!r||!n)return null;const o=typeof t.note=="string"&&t.note.trim()?t.note.trim():n;return{id:r,url:n,note:o}},Ep=({urlBackgroundList:e=[],urlBackgroundSelectedId:t=null})=>{const r=ee(()=>Np(e.find(i=>i.id===t)),[e,t]),n=U(null),[o,a]=Se(!1);return ue(()=>{a(!1);const i=n.current;if(!i)return;const s=i.getBoundingClientRect();if(s.width>0&&s.height>0){a(!0);return}const l=new ResizeObserver(c=>{for(const u of c){const{width:d,height:f}=u.contentRect;d>0&&f>0&&(a(!0),l.disconnect())}});return l.observe(i),()=>{l.disconnect()}},[r]),r?.url?J("div",{ref:n,className:"absolute inset-0 z-0 overflow-hidden",children:[o&&v("iframe",{src:r.url,title:r.note||r.url,className:"w-full h-full border-0",style:{pointerEvents:"none"},sandbox:"allow-scripts",allowFullScreen:!0},r.url),v("div",{className:"absolute inset-0",style:{background:"linear-gradient(to bottom, rgba(0,0,0,0.15), rgba(0,0,0,0.35))",pointerEvents:"none"}})]}):null},Bp=Ep,kp=Ft({mode:"url",order:40,labelKey:"options.visualizerBackgroundModeUrl",labelFallback:"Embed",glyph:J(ge,{children:[v("rect",{x:"3.5",y:"5",width:"17",height:"14",rx:"2"}),v("path",{d:"M3.5 9.5h17",opacity:"0.55"})]}),command:{title:"Background: Embedded Background",description:"Switch background to embedded webpage mode",keywords:["embedded background","embed background","background embed","background url","url background","url","webpage","\u5D4C\u5165\u80CC\u666F","\u7F51\u9875\u80CC\u666F","\u80CC\u666F\u5207\u6362\u5230 \u5D4C\u5165\u80CC\u666F","\u80CC\u666F\u5207\u6362\u5230\u5D4C\u5165\u80CC\u666F"]},render:({config:e})=>v(Bp,{urlBackgroundList:e?.url?.items,urlBackgroundSelectedId:e?.url?.selectedId}),renderSettingsPanel:({config:e,actions:t,...r})=>v(Of,{...r,urlBackgroundList:e?.url?.items,urlBackgroundSelectedId:e?.url?.selectedId,onAddUrlBackgroundItem:t?.url?.onAdd,onUpdateUrlBackgroundItem:t?.url?.onUpdate,onDeleteUrlBackgroundItem:t?.url?.onDelete,onSetUrlBackgroundSelectedId:t?.url?.onSelect})}),rn=[pd,vg,Tg,C0,Mp,kp].sort((e,t)=>e.order-t.order),nn={};for(const e of rn)nn[e.mode]=e;var Tp=rn,Op=e=>typeof e=="string"&&!!nn[e],fa=e=>nn[e]??nn[lr]??rn[0],Rp=rn.map(e=>e.mode),Ip=100,Lp=900,Pc=10,Fp=e=>{if(typeof e!="number"||!Number.isFinite(e))return null;const t=Math.min(Lp,Math.max(Ip,e));return Math.round(t/Pc)*Pc},Dc=(e,t)=>Fp(e?.fontWeight)??t,Uc='"\u7345\u5C3E\u56DB\u5B63\u6625\u52A0\u7CD6SC"',Vc={sans:'"Inter", "Noto Sans CJK SC", "Noto Sans JP", "Source Han Sans SC", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Helvetica Neue", Arial, sans-serif',serif:`${Uc}, "Iowan Old Style", "Noto Serif CJK SC", "Noto Serif JP", "Source Han Serif SC", "Songti SC", "STSong", "Georgia", serif`,mono:'"IBM Plex Mono", "Sarasa Mono SC", "Noto Sans Mono CJK SC", "Noto Sans Mono", "SFMono-Regular", Consolas, monospace'},zc={sans:'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", "Inter", "Helvetica Neue", Arial, "Noto Sans CJK SC", "Source Han Sans SC", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans JP", "Source Han Sans JP", "Hiragino Sans", "Yu Gothic", Meiryo, sans-serif',serif:`${Uc}, "Folia Noto Serif SC", "Iowan Old Style", Georgia, "Times New Roman", "Noto Serif CJK SC", "Source Han Serif SC", "Songti SC", "STSong", "SimSun", "Noto Serif JP", "Source Han Serif JP", "Yu Mincho", "MS PMincho", serif`,mono:'Consolas, "IBM Plex Mono", "SFMono-Regular", Menlo, Monaco, "Sarasa Mono SC", "Noto Sans Mono CJK SC", "SimHei", "DengXian", "Microsoft YaHei UI", "Microsoft YaHei", "Noto Sans Mono CJK JP", "MS Gothic", monospace'},Pp=new Set(["serif","sans-serif","monospace","cursive","fantasy","system-ui","ui-serif","ui-sans-serif","ui-monospace","ui-rounded","emoji","math","fangsong"]),Dp=e=>`"${e.replace(/["\\]/g,"\\$&")}"`,Gc=e=>e.trim().replace(/^['"]|['"]$/g,"").trim(),Up=e=>{const t=Gc(e);return t?Pp.has(t.toLowerCase())?t:Dp(t):null},Vp=e=>{const t=new Set,r=[];return e?.forEach(n=>{const o=Gc(n??"");if(!o)return;const a=o.toLocaleLowerCase();t.has(a)||(t.add(a),r.push(o))}),r},Wc=e=>{const t=[...e.fontFamily?[e.fontFamily]:[],...e.fontFamilyStack??[]];return t.length===0?[]:Vp(t).map(Up).filter(r=>!!r)},zp=e=>Vc[e]??Vc.sans,Gp=e=>{const t=zp(e.fontStyle),r=Wc(e);return r.length===0?t:`${r.join(", ")}, ${t}`},Wp=e=>{const t=zc[e.fontStyle]??zc.sans,r=Wc(e);return r.length===0?t:`${r.join(", ")}, ${t}`},Hc=typeof Intl<"u"&&Intl.Segmenter?new Intl.Segmenter(void 0,{granularity:"grapheme"}):null,da=e=>e?Hc?Array.from(Hc.segment(e),({segment:t})=>t):Array.from(e):[],on=(e,t,r,n)=>{const o=da(e);if(o.length===0)return[];const i=Math.max(r-t,0)/o.length;return o.map((s,l)=>({char:s,startTime:t+i*l,endTime:l===o.length-1?r:t+i*(l+1),...typeof n=="number"?{wordIndex:n}:{}}))},Hp=(e,t)=>e.syllables?.length?e.syllables.flatMap(r=>on(r.text,r.startTime,r.endTime,t)):on(e.text,e.startTime,e.endTime,t),Qp=(e,t,r)=>{if(t.length===0)return r;for(let n=r;n<=e.length-t.length;n+=1){let o=!0;for(let a=0;a<t.length;a+=1)if(e[n+a]!==t[a]){o=!1;break}if(o)return n}return-1},Kp=e=>{const t=da(e.fullText);if(t.length===0)return[];if(e.words.length===0)return on(e.fullText,e.startTime,e.endTime);const r=[];let n=0,o=e.startTime;e.words.forEach((a,i)=>{const s=da(a.text);if(s.length===0)return;const l=Qp(t,s,n),c=l>=0?l:n,u=Math.min(c+s.length,t.length);for(let f=n;f<c;f+=1)r[f]={char:t[f],startTime:a.startTime,endTime:a.startTime};const d=Hp(a,i);for(let f=0;f<u-c;f+=1){const g=d[f]??on(s[f]??"",a.startTime,a.endTime,i)[0];g&&(r[c+f]={...g,char:t[c+f]},o=Math.max(o,g.endTime))}n=Math.max(n,u)});for(let a=0;a<t.length;a+=1)r[a]||(r[a]={char:t[a],startTime:o,endTime:o});return r},Yp=["BN","BN","BN","BN","BN","BN","BN","BN","BN","S","B","S","WS","B","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","B","B","B","S","WS","ON","ON","ET","ET","ET","ON","ON","ON","ON","ON","ES","CS","ES","CS","CS","EN","EN","EN","EN","EN","EN","EN","EN","EN","EN","CS","ON","ON","ON","ON","ON","ON","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","ON","ON","ON","ON","ON","ON","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","ON","ON","ON","ON","BN","BN","BN","BN","BN","BN","B","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","CS","ON","ET","ET","ET","ET","ON","ON","ON","ON","L","ON","ON","BN","ON","ON","ET","ET","EN","EN","ON","L","ON","ON","ON","EN","L","ON","ON","ON","ON","ON","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","ON","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","ON","L","L","L","L","L","L","L","L"],Qc=[[697,698,"ON"],[706,719,"ON"],[722,735,"ON"],[741,749,"ON"],[751,767,"ON"],[768,879,"NSM"],[884,885,"ON"],[894,894,"ON"],[900,901,"ON"],[903,903,"ON"],[1014,1014,"ON"],[1155,1161,"NSM"],[1418,1418,"ON"],[1421,1422,"ON"],[1423,1423,"ET"],[1424,1424,"R"],[1425,1469,"NSM"],[1470,1470,"R"],[1471,1471,"NSM"],[1472,1472,"R"],[1473,1474,"NSM"],[1475,1475,"R"],[1476,1477,"NSM"],[1478,1478,"R"],[1479,1479,"NSM"],[1480,1535,"R"],[1536,1541,"AN"],[1542,1543,"ON"],[1544,1544,"AL"],[1545,1546,"ET"],[1547,1547,"AL"],[1548,1548,"CS"],[1549,1549,"AL"],[1550,1551,"ON"],[1552,1562,"NSM"],[1563,1610,"AL"],[1611,1631,"NSM"],[1632,1641,"AN"],[1642,1642,"ET"],[1643,1644,"AN"],[1645,1647,"AL"],[1648,1648,"NSM"],[1649,1749,"AL"],[1750,1756,"NSM"],[1757,1757,"AN"],[1758,1758,"ON"],[1759,1764,"NSM"],[1765,1766,"AL"],[1767,1768,"NSM"],[1769,1769,"ON"],[1770,1773,"NSM"],[1774,1775,"AL"],[1776,1785,"EN"],[1786,1808,"AL"],[1809,1809,"NSM"],[1810,1839,"AL"],[1840,1866,"NSM"],[1867,1957,"AL"],[1958,1968,"NSM"],[1969,1983,"AL"],[1984,2026,"R"],[2027,2035,"NSM"],[2036,2037,"R"],[2038,2041,"ON"],[2042,2044,"R"],[2045,2045,"NSM"],[2046,2069,"R"],[2070,2073,"NSM"],[2074,2074,"R"],[2075,2083,"NSM"],[2084,2084,"R"],[2085,2087,"NSM"],[2088,2088,"R"],[2089,2093,"NSM"],[2094,2136,"R"],[2137,2139,"NSM"],[2140,2143,"R"],[2144,2191,"AL"],[2192,2193,"AN"],[2194,2198,"AL"],[2199,2207,"NSM"],[2208,2249,"AL"],[2250,2273,"NSM"],[2274,2274,"AN"],[2275,2306,"NSM"],[2362,2362,"NSM"],[2364,2364,"NSM"],[2369,2376,"NSM"],[2381,2381,"NSM"],[2385,2391,"NSM"],[2402,2403,"NSM"],[2433,2433,"NSM"],[2492,2492,"NSM"],[2497,2500,"NSM"],[2509,2509,"NSM"],[2530,2531,"NSM"],[2546,2547,"ET"],[2555,2555,"ET"],[2558,2558,"NSM"],[2561,2562,"NSM"],[2620,2620,"NSM"],[2625,2626,"NSM"],[2631,2632,"NSM"],[2635,2637,"NSM"],[2641,2641,"NSM"],[2672,2673,"NSM"],[2677,2677,"NSM"],[2689,2690,"NSM"],[2748,2748,"NSM"],[2753,2757,"NSM"],[2759,2760,"NSM"],[2765,2765,"NSM"],[2786,2787,"NSM"],[2801,2801,"ET"],[2810,2815,"NSM"],[2817,2817,"NSM"],[2876,2876,"NSM"],[2879,2879,"NSM"],[2881,2884,"NSM"],[2893,2893,"NSM"],[2901,2902,"NSM"],[2914,2915,"NSM"],[2946,2946,"NSM"],[3008,3008,"NSM"],[3021,3021,"NSM"],[3059,3064,"ON"],[3065,3065,"ET"],[3066,3066,"ON"],[3072,3072,"NSM"],[3076,3076,"NSM"],[3132,3132,"NSM"],[3134,3136,"NSM"],[3142,3144,"NSM"],[3146,3149,"NSM"],[3157,3158,"NSM"],[3170,3171,"NSM"],[3192,3198,"ON"],[3201,3201,"NSM"],[3260,3260,"NSM"],[3276,3277,"NSM"],[3298,3299,"NSM"],[3328,3329,"NSM"],[3387,3388,"NSM"],[3393,3396,"NSM"],[3405,3405,"NSM"],[3426,3427,"NSM"],[3457,3457,"NSM"],[3530,3530,"NSM"],[3538,3540,"NSM"],[3542,3542,"NSM"],[3633,3633,"NSM"],[3636,3642,"NSM"],[3647,3647,"ET"],[3655,3662,"NSM"],[3761,3761,"NSM"],[3764,3772,"NSM"],[3784,3790,"NSM"],[3864,3865,"NSM"],[3893,3893,"NSM"],[3895,3895,"NSM"],[3897,3897,"NSM"],[3898,3901,"ON"],[3953,3966,"NSM"],[3968,3972,"NSM"],[3974,3975,"NSM"],[3981,3991,"NSM"],[3993,4028,"NSM"],[4038,4038,"NSM"],[4141,4144,"NSM"],[4146,4151,"NSM"],[4153,4154,"NSM"],[4157,4158,"NSM"],[4184,4185,"NSM"],[4190,4192,"NSM"],[4209,4212,"NSM"],[4226,4226,"NSM"],[4229,4230,"NSM"],[4237,4237,"NSM"],[4253,4253,"NSM"],[4957,4959,"NSM"],[5008,5017,"ON"],[5120,5120,"ON"],[5760,5760,"WS"],[5787,5788,"ON"],[5906,5908,"NSM"],[5938,5939,"NSM"],[5970,5971,"NSM"],[6002,6003,"NSM"],[6068,6069,"NSM"],[6071,6077,"NSM"],[6086,6086,"NSM"],[6089,6099,"NSM"],[6107,6107,"ET"],[6109,6109,"NSM"],[6128,6137,"ON"],[6144,6154,"ON"],[6155,6157,"NSM"],[6158,6158,"BN"],[6159,6159,"NSM"],[6277,6278,"NSM"],[6313,6313,"NSM"],[6432,6434,"NSM"],[6439,6440,"NSM"],[6450,6450,"NSM"],[6457,6459,"NSM"],[6464,6464,"ON"],[6468,6469,"ON"],[6622,6655,"ON"],[6679,6680,"NSM"],[6683,6683,"NSM"],[6742,6742,"NSM"],[6744,6750,"NSM"],[6752,6752,"NSM"],[6754,6754,"NSM"],[6757,6764,"NSM"],[6771,6780,"NSM"],[6783,6783,"NSM"],[6832,6877,"NSM"],[6880,6891,"NSM"],[6912,6915,"NSM"],[6964,6964,"NSM"],[6966,6970,"NSM"],[6972,6972,"NSM"],[6978,6978,"NSM"],[7019,7027,"NSM"],[7040,7041,"NSM"],[7074,7077,"NSM"],[7080,7081,"NSM"],[7083,7085,"NSM"],[7142,7142,"NSM"],[7144,7145,"NSM"],[7149,7149,"NSM"],[7151,7153,"NSM"],[7212,7219,"NSM"],[7222,7223,"NSM"],[7376,7378,"NSM"],[7380,7392,"NSM"],[7394,7400,"NSM"],[7405,7405,"NSM"],[7412,7412,"NSM"],[7416,7417,"NSM"],[7616,7679,"NSM"],[8125,8125,"ON"],[8127,8129,"ON"],[8141,8143,"ON"],[8157,8159,"ON"],[8173,8175,"ON"],[8189,8190,"ON"],[8192,8202,"WS"],[8203,8205,"BN"],[8207,8207,"R"],[8208,8231,"ON"],[8232,8232,"WS"],[8233,8233,"B"],[8234,8238,"BN"],[8239,8239,"CS"],[8240,8244,"ET"],[8245,8259,"ON"],[8260,8260,"CS"],[8261,8286,"ON"],[8287,8287,"WS"],[8288,8303,"BN"],[8304,8304,"EN"],[8308,8313,"EN"],[8314,8315,"ES"],[8316,8318,"ON"],[8320,8329,"EN"],[8330,8331,"ES"],[8332,8334,"ON"],[8352,8399,"ET"],[8400,8432,"NSM"],[8448,8449,"ON"],[8451,8454,"ON"],[8456,8457,"ON"],[8468,8468,"ON"],[8470,8472,"ON"],[8478,8483,"ON"],[8485,8485,"ON"],[8487,8487,"ON"],[8489,8489,"ON"],[8494,8494,"ET"],[8506,8507,"ON"],[8512,8516,"ON"],[8522,8525,"ON"],[8528,8543,"ON"],[8585,8587,"ON"],[8592,8721,"ON"],[8722,8722,"ES"],[8723,8723,"ET"],[8724,9013,"ON"],[9083,9108,"ON"],[9110,9257,"ON"],[9280,9290,"ON"],[9312,9351,"ON"],[9352,9371,"EN"],[9450,9899,"ON"],[9901,10239,"ON"],[10496,11123,"ON"],[11126,11263,"ON"],[11493,11498,"ON"],[11503,11505,"NSM"],[11513,11519,"ON"],[11647,11647,"NSM"],[11744,11775,"NSM"],[11776,11869,"ON"],[11904,11929,"ON"],[11931,12019,"ON"],[12032,12245,"ON"],[12272,12287,"ON"],[12288,12288,"WS"],[12289,12292,"ON"],[12296,12320,"ON"],[12330,12333,"NSM"],[12336,12336,"ON"],[12342,12343,"ON"],[12349,12351,"ON"],[12441,12442,"NSM"],[12443,12444,"ON"],[12448,12448,"ON"],[12539,12539,"ON"],[12736,12773,"ON"],[12783,12783,"ON"],[12829,12830,"ON"],[12880,12895,"ON"],[12924,12926,"ON"],[12977,12991,"ON"],[13004,13007,"ON"],[13175,13178,"ON"],[13278,13279,"ON"],[13311,13311,"ON"],[19904,19967,"ON"],[42128,42182,"ON"],[42509,42511,"ON"],[42607,42610,"NSM"],[42611,42611,"ON"],[42612,42621,"NSM"],[42622,42623,"ON"],[42654,42655,"NSM"],[42736,42737,"NSM"],[42752,42785,"ON"],[42888,42888,"ON"],[43010,43010,"NSM"],[43014,43014,"NSM"],[43019,43019,"NSM"],[43045,43046,"NSM"],[43048,43051,"ON"],[43052,43052,"NSM"],[43064,43065,"ET"],[43124,43127,"ON"],[43204,43205,"NSM"],[43232,43249,"NSM"],[43263,43263,"NSM"],[43302,43309,"NSM"],[43335,43345,"NSM"],[43392,43394,"NSM"],[43443,43443,"NSM"],[43446,43449,"NSM"],[43452,43453,"NSM"],[43493,43493,"NSM"],[43561,43566,"NSM"],[43569,43570,"NSM"],[43573,43574,"NSM"],[43587,43587,"NSM"],[43596,43596,"NSM"],[43644,43644,"NSM"],[43696,43696,"NSM"],[43698,43700,"NSM"],[43703,43704,"NSM"],[43710,43711,"NSM"],[43713,43713,"NSM"],[43756,43757,"NSM"],[43766,43766,"NSM"],[43882,43883,"ON"],[44005,44005,"NSM"],[44008,44008,"NSM"],[44013,44013,"NSM"],[64285,64285,"R"],[64286,64286,"NSM"],[64287,64296,"R"],[64297,64297,"ES"],[64298,64335,"R"],[64336,64450,"AL"],[64451,64466,"ON"],[64467,64829,"AL"],[64830,64847,"ON"],[64848,64911,"AL"],[64912,64913,"ON"],[64914,64967,"AL"],[64968,64975,"ON"],[64976,65007,"BN"],[65008,65020,"AL"],[65021,65023,"ON"],[65024,65039,"NSM"],[65040,65049,"ON"],[65056,65071,"NSM"],[65072,65103,"ON"],[65104,65104,"CS"],[65105,65105,"ON"],[65106,65106,"CS"],[65108,65108,"ON"],[65109,65109,"CS"],[65110,65118,"ON"],[65119,65119,"ET"],[65120,65121,"ON"],[65122,65123,"ES"],[65124,65126,"ON"],[65128,65128,"ON"],[65129,65130,"ET"],[65131,65131,"ON"],[65136,65278,"AL"],[65279,65279,"BN"],[65281,65282,"ON"],[65283,65285,"ET"],[65286,65290,"ON"],[65291,65291,"ES"],[65292,65292,"CS"],[65293,65293,"ES"],[65294,65295,"CS"],[65296,65305,"EN"],[65306,65306,"CS"],[65307,65312,"ON"],[65339,65344,"ON"],[65371,65381,"ON"],[65504,65505,"ET"],[65506,65508,"ON"],[65509,65510,"ET"],[65512,65518,"ON"],[65520,65528,"BN"],[65529,65533,"ON"],[65534,65535,"BN"],[65793,65793,"ON"],[65856,65932,"ON"],[65936,65948,"ON"],[65952,65952,"ON"],[66045,66045,"NSM"],[66272,66272,"NSM"],[66273,66299,"EN"],[66422,66426,"NSM"],[67584,67870,"R"],[67871,67871,"ON"],[67872,68096,"R"],[68097,68099,"NSM"],[68100,68100,"R"],[68101,68102,"NSM"],[68103,68107,"R"],[68108,68111,"NSM"],[68112,68151,"R"],[68152,68154,"NSM"],[68155,68158,"R"],[68159,68159,"NSM"],[68160,68324,"R"],[68325,68326,"NSM"],[68327,68408,"R"],[68409,68415,"ON"],[68416,68863,"R"],[68864,68899,"AL"],[68900,68903,"NSM"],[68904,68911,"AL"],[68912,68921,"AN"],[68922,68927,"AL"],[68928,68937,"AN"],[68938,68968,"R"],[68969,68973,"NSM"],[68974,68974,"ON"],[68975,69215,"R"],[69216,69246,"AN"],[69247,69290,"R"],[69291,69292,"NSM"],[69293,69311,"R"],[69312,69327,"AL"],[69328,69336,"ON"],[69337,69369,"AL"],[69370,69375,"NSM"],[69376,69423,"R"],[69424,69445,"AL"],[69446,69456,"NSM"],[69457,69487,"AL"],[69488,69505,"R"],[69506,69509,"NSM"],[69510,69631,"R"],[69633,69633,"NSM"],[69688,69702,"NSM"],[69714,69733,"ON"],[69744,69744,"NSM"],[69747,69748,"NSM"],[69759,69761,"NSM"],[69811,69814,"NSM"],[69817,69818,"NSM"],[69826,69826,"NSM"],[69888,69890,"NSM"],[69927,69931,"NSM"],[69933,69940,"NSM"],[70003,70003,"NSM"],[70016,70017,"NSM"],[70070,70078,"NSM"],[70089,70092,"NSM"],[70095,70095,"NSM"],[70191,70193,"NSM"],[70196,70196,"NSM"],[70198,70199,"NSM"],[70206,70206,"NSM"],[70209,70209,"NSM"],[70367,70367,"NSM"],[70371,70378,"NSM"],[70400,70401,"NSM"],[70459,70460,"NSM"],[70464,70464,"NSM"],[70502,70508,"NSM"],[70512,70516,"NSM"],[70587,70592,"NSM"],[70606,70606,"NSM"],[70608,70608,"NSM"],[70610,70610,"NSM"],[70625,70626,"NSM"],[70712,70719,"NSM"],[70722,70724,"NSM"],[70726,70726,"NSM"],[70750,70750,"NSM"],[70835,70840,"NSM"],[70842,70842,"NSM"],[70847,70848,"NSM"],[70850,70851,"NSM"],[71090,71093,"NSM"],[71100,71101,"NSM"],[71103,71104,"NSM"],[71132,71133,"NSM"],[71219,71226,"NSM"],[71229,71229,"NSM"],[71231,71232,"NSM"],[71264,71276,"ON"],[71339,71339,"NSM"],[71341,71341,"NSM"],[71344,71349,"NSM"],[71351,71351,"NSM"],[71453,71453,"NSM"],[71455,71455,"NSM"],[71458,71461,"NSM"],[71463,71467,"NSM"],[71727,71735,"NSM"],[71737,71738,"NSM"],[71995,71996,"NSM"],[71998,71998,"NSM"],[72003,72003,"NSM"],[72148,72151,"NSM"],[72154,72155,"NSM"],[72160,72160,"NSM"],[72193,72198,"NSM"],[72201,72202,"NSM"],[72243,72248,"NSM"],[72251,72254,"NSM"],[72263,72263,"NSM"],[72273,72278,"NSM"],[72281,72283,"NSM"],[72330,72342,"NSM"],[72344,72345,"NSM"],[72544,72544,"NSM"],[72546,72548,"NSM"],[72550,72550,"NSM"],[72752,72758,"NSM"],[72760,72765,"NSM"],[72850,72871,"NSM"],[72874,72880,"NSM"],[72882,72883,"NSM"],[72885,72886,"NSM"],[73009,73014,"NSM"],[73018,73018,"NSM"],[73020,73021,"NSM"],[73023,73029,"NSM"],[73031,73031,"NSM"],[73104,73105,"NSM"],[73109,73109,"NSM"],[73111,73111,"NSM"],[73459,73460,"NSM"],[73472,73473,"NSM"],[73526,73530,"NSM"],[73536,73536,"NSM"],[73538,73538,"NSM"],[73562,73562,"NSM"],[73685,73692,"ON"],[73693,73696,"ET"],[73697,73713,"ON"],[78912,78912,"NSM"],[78919,78933,"NSM"],[90398,90409,"NSM"],[90413,90415,"NSM"],[92912,92916,"NSM"],[92976,92982,"NSM"],[94031,94031,"NSM"],[94095,94098,"NSM"],[94178,94178,"ON"],[94180,94180,"NSM"],[113821,113822,"NSM"],[113824,113827,"BN"],[117760,117973,"ON"],[118e3,118009,"EN"],[118010,118012,"ON"],[118016,118451,"ON"],[118458,118480,"ON"],[118496,118512,"ON"],[118528,118573,"NSM"],[118576,118598,"NSM"],[119143,119145,"NSM"],[119155,119162,"BN"],[119163,119170,"NSM"],[119173,119179,"NSM"],[119210,119213,"NSM"],[119273,119274,"ON"],[119296,119361,"ON"],[119362,119364,"NSM"],[119365,119365,"ON"],[119552,119638,"ON"],[120513,120513,"ON"],[120539,120539,"ON"],[120571,120571,"ON"],[120597,120597,"ON"],[120629,120629,"ON"],[120655,120655,"ON"],[120687,120687,"ON"],[120713,120713,"ON"],[120745,120745,"ON"],[120771,120771,"ON"],[120782,120831,"EN"],[121344,121398,"NSM"],[121403,121452,"NSM"],[121461,121461,"NSM"],[121476,121476,"NSM"],[121499,121503,"NSM"],[121505,121519,"NSM"],[122880,122886,"NSM"],[122888,122904,"NSM"],[122907,122913,"NSM"],[122915,122916,"NSM"],[122918,122922,"NSM"],[123023,123023,"NSM"],[123184,123190,"NSM"],[123566,123566,"NSM"],[123628,123631,"NSM"],[123647,123647,"ET"],[124140,124143,"NSM"],[124398,124399,"NSM"],[124643,124643,"NSM"],[124646,124646,"NSM"],[124654,124655,"NSM"],[124661,124661,"NSM"],[124928,125135,"R"],[125136,125142,"NSM"],[125143,125251,"R"],[125252,125258,"NSM"],[125259,126063,"R"],[126064,126143,"AL"],[126144,126207,"R"],[126208,126287,"AL"],[126288,126463,"R"],[126464,126703,"AL"],[126704,126705,"ON"],[126706,126719,"AL"],[126720,126975,"R"],[126976,127019,"ON"],[127024,127123,"ON"],[127136,127150,"ON"],[127153,127167,"ON"],[127169,127183,"ON"],[127185,127221,"ON"],[127232,127242,"EN"],[127243,127247,"ON"],[127279,127279,"ON"],[127338,127343,"ON"],[127405,127405,"ON"],[127584,127589,"ON"],[127744,128728,"ON"],[128732,128748,"ON"],[128752,128764,"ON"],[128768,128985,"ON"],[128992,129003,"ON"],[129008,129008,"ON"],[129024,129035,"ON"],[129040,129095,"ON"],[129104,129113,"ON"],[129120,129159,"ON"],[129168,129197,"ON"],[129200,129211,"ON"],[129216,129217,"ON"],[129232,129240,"ON"],[129280,129623,"ON"],[129632,129645,"ON"],[129648,129660,"ON"],[129664,129674,"ON"],[129678,129734,"ON"],[129736,129736,"ON"],[129741,129756,"ON"],[129759,129770,"ON"],[129775,129784,"ON"],[129792,129938,"ON"],[129940,130031,"ON"],[130032,130041,"EN"],[130042,130042,"ON"],[131070,131071,"BN"],[196606,196607,"BN"],[262142,262143,"BN"],[327678,327679,"BN"],[393214,393215,"BN"],[458750,458751,"BN"],[524286,524287,"BN"],[589822,589823,"BN"],[655358,655359,"BN"],[720894,720895,"BN"],[786430,786431,"BN"],[851966,851967,"BN"],[917502,917759,"BN"],[917760,917999,"NSM"],[918e3,921599,"BN"],[983038,983039,"BN"],[1048574,1048575,"BN"],[1114110,1114111,"BN"]];function jp(e){if(e<=255)return Yp[e];let t=0,r=Qc.length-1;for(;t<=r;){const n=t+r>>1,o=Qc[n];if(e<o[0]){r=n-1;continue}if(e>o[1]){t=n+1;continue}return o[2]}return"L"}function Xp(e){const t=e.length;if(t===0)return null;const r=new Array(t);let n=!1,o=0,a=null;for(let i=0;i<t;){const s=e.charCodeAt(i);let l=s,c=1;if(s>=55296&&s<=56319&&i+1<t){const d=e.charCodeAt(i+1);d>=56320&&d<=57343&&(l=(s-55296<<10)+(d-56320)+65536,c=2)}const u=jp(l);(u==="R"||u==="AL"||u==="AN")&&(n=!0);for(let d=0;d<c;d++)r[i+d]=u;u==="B"&&(n&&(a??=new Int8Array(t),a[i]=Kc(r,a,o,i)),o=i+c,n=!1),i+=c}return n&&(a??=new Int8Array(t),Kc(r,a,o,t)),a}function Kc(e,t,r,n){let o=0;for(let l=r;l<n;l++){const c=e[l];if(c==="L"){o=0;break}if(c==="R"||c==="AL"){o=1;break}}const a=o&1?"R":"L",i=a;let s=i;for(let l=r;l<n;l++)e[l]==="NSM"?e[l]=s:s=e[l];s=i;for(let l=r;l<n;l++){const c=e[l];c==="EN"?e[l]=s==="AL"?"AN":"EN":(c==="R"||c==="L"||c==="AL")&&(s=c)}for(let l=r;l<n;l++)e[l]==="AL"&&(e[l]="R");for(let l=r+1;l<n-1;l++)e[l]==="ES"&&e[l-1]==="EN"&&e[l+1]==="EN"&&(e[l]="EN"),e[l]==="CS"&&(e[l-1]==="EN"||e[l-1]==="AN")&&e[l+1]===e[l-1]&&(e[l]=e[l-1]);for(let l=r;l<n;l++){if(e[l]!=="EN")continue;let c;for(c=l-1;c>=r&&e[c]==="ET";c--)e[c]="EN";for(c=l+1;c<n&&e[c]==="ET";c++)e[c]="EN"}for(let l=r;l<n;l++){const c=e[l];(c==="WS"||c==="ES"||c==="ET"||c==="CS")&&(e[l]="ON")}s=i;for(let l=r;l<n;l++){const c=e[l];c==="EN"?e[l]=s==="L"?"L":"EN":(c==="R"||c==="L")&&(s=c)}for(let l=r;l<n;l++){if(e[l]!=="ON")continue;let c=l+1;for(;c<n&&e[c]==="ON";)c++;const u=l>r?e[l-1]:i,d=c<n?e[c]:i,f=u!=="L"?"R":"L";if(f===(d!=="L"?"R":"L"))for(let p=l;p<c;p++)e[p]=f;l=c-1}for(let l=r;l<n;l++)e[l]==="ON"&&(e[l]=a);for(let l=r;l<n;l++){const c=e[l];let u=o;(o&1)===0?c==="R"?u++:(c==="AN"||c==="EN")&&(u+=2):(c==="L"||c==="AN"||c==="EN")&&u++,t[l]=u}return o}function Jp(e,t){const r=Xp(e);if(r===null)return null;const n=new Int8Array(t.length);for(let o=0;o<t.length;o++)n[o]=r[t[o]];return n}var qp=/[ \t\n\r\f]+/g,Zp=/[\t\n\r\f]| {2,}|^ | $/;function $p(e){if(!Zp.test(e))return e;let t=e.replace(qp," ");return t.charCodeAt(0)===32&&(t=t.slice(1)),t.length>0&&t.charCodeAt(t.length-1)===32&&(t=t.slice(0,-1)),t}function e1(e){return/[\r\f]/.test(e)?e.replace(/\r\n/g,`
`).replace(/[\r\f]/g,`
`):e}var ga=null;function _t(){return ga===null&&(ga=new Intl.Segmenter(void 0,{granularity:"grapheme"})),ga}var ma=null,t1;function r1(){return ma===null&&(ma=new Intl.Segmenter(t1,{granularity:"word"})),ma}var n1=new RegExp("\\p{Script=Arabic}","u"),$e=new RegExp("\\p{M}","u"),gr=new RegExp("\\p{Nd}","u");function Yc(e){return n1.test(e)}var o1=/[\u3000-\u30FF\u3130-\u318F\u3400-\u4DBF\u4E00-\u9FFF\uAC00-\uD7AF\uF900-\uFAFF\uFF00-\uFFEF\u{20000}-\u{2A6DF}\u{2A700}-\u{2EE5D}\u{2F800}-\u{2FA1F}\u{30000}-\u{33479}]/u;function Re(e){return o1.test(e)}function a1(e){const t=mr(e);return t!==null&&(ha.has(t)||Mt.has(t))}var i1=new Set(["\xA0","\u202F","\u2060","\uFEFF"]),s1=new Set(["-","\u2010","\u2013","\u2014"]);function l1(e){const t=mr(e);return t!==null&&i1.has(t)}function c1(e){const t=mr(e);return t!==null&&s1.has(t)}function jc(e,t){return l1(e)?!1:t?!(a1(e)||c1(e)):!0}var ha=new Set(["\uFF0C","\uFF0E","\uFF01","\uFF1A","\uFF1B","\uFF1F","\u3001","\u3002","\u30FB","\uFF09","\u3015","\u3009","\u300B","\u300D","\u300F","\u3011","\u3017","\u3019","\u301B","\u30FC","\u3005","\u303B","\u309D","\u309E","\u30FD","\u30FE"]),an=new Set(['"',"(","[","{","\xA1","\xBF","\u201C","\u2018","\u201A","\u201E","\xAB","\u2039","\u2E18","\uFF08","\u3014","\u3008","\u300A","\u300C","\u300E","\u3010","\u3016","\u3018","\u301A"]),pa=new Set(["'","\u2019"]),Mt=new Set([".",",","!","?",":",";","\u060C","\u061B","\u061F","\u0964","\u0965","\u104A","\u104B","\u104C","\u104D","\u104F",")","]","}","%",'"',"\u201D","\u2019","\xBB","\u203A","\u2026"]),u1=new Set([":",".","\u060C","\u061B"]),f1=new Set(["\u104F"]),d1=new Set(["\u201D","\u2019","\xBB","\u203A","\u300D","\u300F","\u3011","\u300B","\u3009","\u3015","\uFF09"]);function g1(e){if(va(e))return!0;let t=!1;for(const r of e){if(Mt.has(r)||Ct(r)){t=!0;continue}if(!(t&&$e.test(r)))return!1}return t}function m1(e){for(const t of e)if(!ha.has(t)&&!Mt.has(t))return!1;return e.length>0}function h1(e){if(va(e))return!0;for(const t of e)if(!an.has(t)&&!pa.has(t)&&!$e.test(t)&&!Ct(t))return!1;return e.length>0}function va(e){let t=!1;for(const r of e)if(!(r==="\\"||$e.test(r))){if(an.has(r)||Mt.has(r)||pa.has(r)){t=!0;continue}return!1}return t}function Yt(e,t){const r=t-1;if(r<=0)return Math.max(r,0);const n=e.charCodeAt(r);if(n<56320||n>57343)return r;const o=r-1;if(o<0)return r;const a=e.charCodeAt(o);return a>=55296&&a<=56319?o:r}function mr(e){if(e.length===0)return null;const t=Yt(e,e.length);return e.slice(t)}function p1(e){for(const t of e)if(!$e.test(t))return t;return null}function Sa(e,t=e.length){for(;t>0;){const r=Yt(e,t),n=e.slice(r,t);if(!$e.test(n))return n;t=r}return null}var v1=[36,37,43,43,92,92,162,165,176,177,1423,1423,1545,1547,1642,1642,2046,2047,2546,2547,2553,2555,2801,2801,3065,3065,3449,3449,3647,3647,6107,6107,8240,8247,8279,8279,8352,8399,8451,8451,8457,8457,8470,8470,8722,8723,43064,43064,65020,65020,65129,65130,65284,65285,65504,65505,65509,65510,73693,73696,123647,123647,126124,126124,126128,126128];function S1(e,t){for(let r=0;r<t.length;r+=2)if(e>=t[r]&&e<=t[r+1])return!0;return!1}function Ct(e){const t=e.codePointAt(0);return t!==void 0&&S1(t,v1)}function y1(e){const t=Sa(e);return t!==null&&Ct(t)}function A1(e){const t=p1(e);return t!==null&&gr.test(t)}function b1(e){let t=e.length;for(;t>0;){const r=Yt(e,t),n=e.slice(r,t);if($e.test(n)||an.has(n)||pa.has(n)){t=r;continue}break}return t<=0||t===e.length?null:{head:e.slice(0,t),tail:e.slice(t)}}function x1(e,t,r){return r==="text"&&!t&&e.length===1&&e!=="-"&&e!=="\u2014"?e:null}function Xc(e,t){return e&&t!==null&&u1.has(t)}function w1(e){const t=mr(e);return t!==null&&f1.has(t)}function _1(e){if(e.length<2||e[0]!==" ")return null;const t=e.slice(1);return new RegExp("^\\p{M}+$","u").test(t)?{space:" ",marks:t}:null}function ya(e){let t=e.length;for(;t>0;){const r=Yt(e,t),n=e.slice(r,t);if(d1.has(n))return!0;if(!Mt.has(n))return!1;t=r}return!1}function M1(e,t){if(t==="pre-wrap"){if(e===" ")return"preserved-space";if(e==="	")return"tab";if(e===`
`)return"hard-break"}return e===" "?"space":e==="\xA0"||e==="\u202F"||e==="\u2060"||e==="\uFEFF"?"glue":e==="\u200B"?"zero-width-break":e==="\xAD"?"soft-hyphen":"text"}var C1=/[\x20\t\n\xA0\xAD\u200B\u202F\u2060\uFEFF]/;function gt(e){return e.length===1?e[0]:e.join("")}function Jc(e,t){const r=[];for(let n=e.length-1;n>=0;n--)r.push(e[n]);return r.push(t),gt(r)}function N1(e,t,r,n){if(!C1.test(e))return[{text:e,isWordLike:t,kind:"text",start:r}];const o=[];let a=null,i=0,s=!1,l=0;for(const c of e){const u=M1(c,n),d=u==="text"&&t;if(a!==null&&u===a&&d===s){l+=c.length;continue}a!==null&&o.push({text:e.slice(i,l),isWordLike:s,kind:a,start:r+i}),a=u,i=l,s=d,l+=c.length}return a!==null&&o.push({text:e.slice(i),isWordLike:s,kind:a,start:r+i}),o}function Aa(e){return e==="space"||e==="preserved-space"||e==="zero-width-break"||e==="hard-break"}var E1=/^[A-Za-z][A-Za-z0-9+.-]*:$/;function qc(e,t){const r=e.texts[t];return r.startsWith("www.")?!0:E1.test(r)&&t+1<e.len&&e.kinds[t+1]==="text"&&e.texts[t+1]==="//"}function B1(e){return e.includes("?")&&(e.includes("://")||e.startsWith("www."))}function k1(e,t,r){const n=[],o=[],a=[],i=[];for(let s=0;s<e.len;s++){const l=e.starts[s];let c=e.texts[s],u=e.isWordLike[s];const d=e.kinds[s];let f=-1;if(d==="text"&&qc(e,s)){const S=[c];let x=s+1;for(;x<e.len&&!Aa(e.kinds[x])&&et(t,e.starts[x],r)!==!1;){f<0&&qc(e,x)&&(f=e.starts[x]);const w=e.texts[x];if(S.push(w),u=!0,x++,w.includes("?"))break}c=gt(S),s=x-1}if(n.push(c),o.push(u),a.push(d),i.push(l),!B1(c))continue;const g=s+1;if(g>=e.len||Aa(e.kinds[g]))continue;const p=[],m=f<0?e.starts[g]:f;let h=g;for(;h<e.len&&!Aa(e.kinds[h])&&et(t,e.starts[h],r)!==!1;)p.push(e.texts[h]),h++;p.length>0&&(n.push(gt(p)),o.push(!0),a.push("text"),i.push(m),s=h-1)}return{len:n.length,texts:n,isWordLike:o,kinds:a,starts:i}}var T1=new Set([":","-","/","\xD7",",",".","+","\u2013","\u2014"]),O1=/[\p{P}\p{S}\p{Co}]/u,Zc=new RegExp("\\p{Emoji_Presentation}","u"),R1=new Set(["?","\u058A","-","\u2010","\u2012","\u2013","\u2014","\u2026","\u203C","\u203D","\u2049"]);function I1(e){return e>=33&&e<=47&&e!==45||e>=58&&e<=64&&e!==63||e>=91&&e<=96||e>=123&&e<=126}function $c(e){const t=e.charCodeAt(0);return t<128?I1(t):!R1.has(e)&&!Zc.test(e)&&O1.test(e)}function eu(e){let t=!1;for(const r of e)if(!$e.test(r)){if(!$c(r))return!1;t=!0}return t}function L1(e){for(let t=e.length;t>0;){const r=Yt(e,t),n=e.slice(r,t);if($e.test(n)){t=r;continue}return $c(n)||Ct(n)}return!1}var ba=/[A-Za-z#&*<=>@^_`~]/;function tu(e,t){return e.charCodeAt(0)<128&&t.charCodeAt(0)<128}function et(e,t,r){if(!r.geckoAsciiLineBreaks||t<=0||t>=e.length)return null;const n=Sa(e,t),o=String.fromCodePoint(e.codePointAt(t));if(n===null||!tu(n,o))return null;const a=Ct(n),i=Ct(o);return!a&&!i?null:!!(o===")"||o==="]"||o==="}"||"!,.:;?/".includes(o)||"([{".includes(n)||n==='"'||n==="'"||o==='"'||o==="'"||o==="|"||o==="-"||a&&ba.test(o)||ba.test(n)&&i||i&&(")]}".includes(n)||/[0-9]/.test(n))||a&&("([{".includes(o)||/[0-9]/.test(o)))}function sn(e,t,r,n=e.length){const o=t[0];if(o===void 0||!"([{".includes(o))return null;const a=Sa(e,n);return a===null?null:r.geckoAsciiLineBreaks&&tu(a,o)?ba.test(a)||gr.test(a)||`"'([{`.includes(a)||Ct(a):a.charCodeAt(0)>=128?!Re(a)&&/[\p{L}\p{N}]/u.test(a)?!0:null:/[A-Za-z0-9]/.test(a)||"$'(/<@[^_`{".includes(a)}function F1(e,t,r,n,o){if(r[0]==="-"&&Re(e))return!0;if(Re(e)||Re(r))return!1;const a=sn(e,r,o);if(a!==null)return a;const i=!t&&eu(e),s=!n&&eu(r),l=y1(e),c=(t||l)&&L1(e);return!i&&!s&&!c?!1:(t||i||l)&&(n||s)}function ru(e){for(const t of e)if(gr.test(t))return!0;return!1}function ln(e){if(e.length===0)return!1;for(const t of e)if(!(gr.test(t)||T1.has(t)))return!1;return!0}function P1(e,t,r){const n=[],o=[],a=[],i=[];function s(l,c){if(l.includes("-")){const u=l.split("-");let d=u.length>1;for(let f=0;f<u.length;f++){const g=u[f];if(!d)break;(g.length===0||!ru(g)||!ln(g))&&(d=!1)}if(d){let f=0;for(let g=0;g<u.length;g++){const p=u[g],m=g<u.length-1?`${p}-`:p;n.push(m),o.push(!0),a.push("text"),i.push(c+f),f+=m.length}return}}n.push(l),o.push(!0),a.push("text"),i.push(c)}for(let l=0;l<e.len;l++){const c=e.texts[l],u=e.kinds[l];if(u==="text"&&ln(c)&&ru(c)){const d=[c];let f=l+1;for(;f<e.len&&e.kinds[f]==="text"&&ln(e.texts[f])&&et(t,e.starts[f],r)!==!1;)d.push(e.texts[f]),f++;s(gt(d),e.starts[l]),l=f-1;continue}n.push(c),o.push(e.isWordLike[l]),a.push(u),i.push(e.starts[l])}return{len:n.length,texts:n,isWordLike:o,kinds:a,starts:i}}function D1(e,t,r){const n=[],o=[],a=[],i=[];let s=0;for(;s<e.len;){const l=e.texts[s],c=e.kinds[s],u=e.isWordLike[s];if(c==="text"){const d=[l];let f=s+1,g=u;for(;f<e.len&&e.kinds[f]==="text"&&(et(t,e.starts[f],r)??F1(e.texts[f-1],e.isWordLike[f-1],e.texts[f],e.isWordLike[f],r));){const p=e.texts[f];d.push(p),g=g||e.isWordLike[f],f++}if(f>s+1){n.push(gt(d)),o.push(g),a.push("text"),i.push(e.starts[s]),s=f;continue}}n.push(l),o.push(u),a.push(c),i.push(e.starts[s]),s++}return{len:n.length,texts:n,isWordLike:o,kinds:a,starts:i}}function U1(e){const t=[],r=[],n=[],o=[];let a=0;for(;a<e.len;){const i=[e.texts[a]];let s=e.isWordLike[a],l=e.kinds[a],c=e.starts[a];if(l==="glue"){const u=[i[0]],d=c;for(a++;a<e.len&&e.kinds[a]==="glue";)u.push(e.texts[a]),a++;const f=gt(u);if(a<e.len&&e.kinds[a]==="text")i[0]=f,i.push(e.texts[a]),s=e.isWordLike[a],l="text",c=d,a++;else{t.push(f),r.push(!1),n.push("glue"),o.push(d);continue}}else a++;if(l==="text")for(;a<e.len&&e.kinds[a]==="glue";){const u=[];for(;a<e.len&&e.kinds[a]==="glue";)u.push(e.texts[a]),a++;const d=gt(u);if(a<e.len&&e.kinds[a]==="text"){i.push(d,e.texts[a]),s=s||e.isWordLike[a],a++;continue}i.push(d)}t.push(gt(i)),r.push(s),n.push(l),o.push(c)}return{len:t.length,texts:t,isWordLike:r,kinds:n,starts:o}}function V1(e){const{texts:t,kinds:r,starts:n}=e;for(let o=0;o<t.length-1;o++){if(r[o]!=="text"||r[o+1]!=="text"||!Re(t[o])||!Re(t[o+1]))continue;const a=b1(t[o]);a!==null&&(t[o]=a.head,t[o+1]=a.tail+t[o+1],n[o+1]=n[o]+a.head.length)}}function z1(e,t,r){const n=r1();let o=0;const a=[],i=[],s=[],l=[];let c=!1,u=0,d=0,f=!1,g="text",p=null,m=!1,h=!1,S=!1,x=!1,w=!1;for(const b of n.segment(e))for(const A of N1(b.segment,b.isWordLike??!1,b.index,r)){const M=A.kind==="text",T=x1(A.text,A.isWordLike,A.kind),k=Re(A.text),I=Yc(A.text),D=mr(A.text),G=ya(A.text),E=w1(A.text),R=A.start+A.text.length,O=et(e,A.start,t)??(m||k?null:sn(e,A.text,t,A.start));let z=!1;if(t.carryCJKAfterClosingQuote&&M&&c&&g==="text"&&k&&m&&S)z=!0;else if(M&&c&&g==="text"&&m1(A.text)&&m)z=!0;else if(M&&c&&g==="text"&&x)z=!0;else if(M&&c&&g==="text"&&A.isWordLike&&I&&w)z=!0;else if(T!==null&&c&&g==="text"&&p===T&&O!==!1){d=R;continue}else M&&!A.isWordLike&&c&&g==="text"&&!m&&(g1(A.text)||A.text==="-"&&f)&&(z=!0);M&&c&&g==="text"&&O!==null&&(z=O),z?(d=R,f=f||A.isWordLike,p=null,m=m||k,h=h||I,S=G,x=E,w=Xc(h,D)):(c&&(a[o]=e.slice(u,d),i[o]=f,s[o]=g,l[o]=u,o++),c=!0,u=A.start,d=R,f=A.isWordLike,g=A.kind,p=T,m=k,h=I,S=G,x=E,w=Xc(I,D))}c&&(a[o]=e.slice(u,d),i[o]=f,s[o]=g,l[o]=u,o++);for(let b=1;b<o;b++)s[b]==="text"&&!i[b]&&va(a[b])&&s[b-1]==="text"&&!Re(a[b-1])&&(et(e,l[b],t)??sn(e,a[b],t,l[b]))!==!1&&(a[b-1]+=a[b],i[b-1]=i[b-1]||i[b],a[b]="");let _=-1,y=null;for(let b=o-1;b>=0;b--){const A=a[b];if(A.length===0)continue;const M=y?.at(-1)??(_>=0?a[_]:null);if(s[b]==="text"&&!i[b]&&M!==null&&s[_]==="text"&&((et(e,l[b]+A.length,t)??(h1(A)&&sn(A,M,t)!==!1))||A==="-"&&A1(M))){y===null&&(y=[]),y.push(A),l[_]=l[b],a[b]="";continue}y!==null&&(a[_]=Jc(y,a[_]),y=null),_=b}y!==null&&(a[_]=Jc(y,a[_]));let N=0;for(let b=0;b<o;b++){const A=a[b];A.length!==0&&(N!==b&&(a[N]=A,i[N]=i[b],s[N]=s[b],l[N]=l[b]),N++)}a.length=N,i.length=N,s.length=N,l.length=N;const F=U1({len:N,texts:a,isWordLike:i,kinds:s,starts:l}),B=D1(P1(k1(F,e,t),e,t),e,t);V1(B);for(let b=0;b<B.len-1;b++){const A=_1(B.texts[b]);A!==null&&(B.kinds[b]!=="space"&&B.kinds[b]!=="preserved-space"||B.kinds[b+1]!=="text"||!Yc(B.texts[b+1])||(B.texts[b]=A.space,B.isWordLike[b]=!1,B.kinds[b]=B.kinds[b]==="preserved-space"?"preserved-space":"space",B.texts[b+1]=A.marks+B.texts[b+1],B.starts[b+1]=B.starts[b]+A.space.length))}return B}function G1(e,t,r){if(t.len<=1)return t;const n=[],o=[],a=[],i=[];let s=-1,l=!1;function c(f){n.push(t.texts[f]),o.push(t.isWordLike[f]),a.push("text"),i.push(t.starts[f])}function u(f,g){let p=!1;for(let S=f;S<g;S++)p=p||t.isWordLike[S];const m=t.starts[f],h=g<t.len?t.starts[g]:e.length;n.push(e.slice(m,h)),o.push(p),a.push("text"),i.push(m)}function d(f){if(!(s<0)){if(l)s+1===f?c(s):u(s,f);else for(let g=s;g<f;g++)c(g);s=-1,l=!1}}for(let f=0;f<t.len;f++){const g=t.texts[f],p=t.kinds[f];if(p==="text"){s>=0&&(!jc(t.texts[f-1],r.breakKeepAllAfterPunctuation)||et(e,t.starts[f],r)===!1)&&d(f),s<0&&(s=f),l=l||Re(g);continue}d(f),n.push(g),o.push(t.isWordLike[f]),a.push(p),i.push(t.starts[f])}return d(t.len),{len:n.length,texts:n,isWordLike:o,kinds:a,starts:i}}function nu(e,t){const r=e.charCodeAt(t+1);if(r<128){if(r<48||r>57)return!1}else{const n=e.codePointAt(t+1);if(n===void 0||!gr.test(String.fromCodePoint(n)))return!1}for(let n=t;n>0;){const o=Yt(e,n),a=e.slice(o,n);if(!$e.test(a))return Re(a)||!/[\p{L}\p{N}]/u.test(a);n=o}return!0}function W1(e,t){const r=[];let n=0,o=0,a=!1,i=!1,s=!1,l=!1,c=!1;function u(){o!==n&&(r.push({text:e.slice(n,o),start:n,overflow:a?l?"grapheme":"none":"word-like"}),n=o,a=!1,i=!1,s=!1,l=!1,c=!1)}function d(g,p,m){n=p,o=p+g.length,a=m,l=g==="-",i=ya(g),s=an.has(g)}function f(g,p){o+=g.length,a=a||p,l=l||g==="-";const m=ya(g);g.length===1&&Mt.has(g)?i=i||m:i=m,s=!1}for(const g of _t().segment(e)){const p=g.segment,m=Re(p);if(o===n){d(p,g.index,m);continue}const h=p==="-"&&a;if(h&&nu(e,g.index)&&(c=!0),s||ha.has(p)||Mt.has(p)||h||c&&!m||t.carryCJKAfterClosingQuote&&m&&i){f(p,m);continue}if(!a&&!m){f(p,m);continue}u(),d(p,g.index,m)}return u(),r}function H1(e,t,r){if(t.length<=1)return t;const n=[];let o=-1,a=!1;function i(l,c){const u=t[l].start,d=c<t.length?t[c].start:e.length;n.push({text:e.slice(u,d),start:u,overflow:"word-like"})}function s(l){if(!(o<0)){if(a)o+1===l?n.push(t[o]):i(o,l);else for(let c=o;c<l;c++)n.push(t[c]);o=-1,a=!1}}for(let l=0;l<t.length;l++){const c=t[l];o>=0&&(!jc(t[l-1].text,r.breakKeepAllAfterPunctuation)||et(e,c.start,r)===!1)&&s(l),o<0&&(o=l),a=a||Re(c.text)}return s(t.length),n}function Q1(e,t,r){const n=W1(e,t);return r==="keep-all"?H1(e,n,t):n}function K1(e){return e==="-"||e==="\u058A"||e==="\u2010"||e==="\u2012"||e==="\u2013"||e==="\u2014"}function Y1(e){if(e.length===0||new RegExp("\\p{Cf}","u").test(e))return!1;for(const{segment:t}of _t().segment(e)){const r=String.fromCodePoint(t.codePointAt(0));if(!/[\p{P}\p{S}]/u.test(r)||Zc.test(r)||t.includes("\uFE0F")||new RegExp("\\p{Emoji_Modifier}","u").test(r))return!1}return!0}function j1(e){if(!/[-\u058A\u2010\u2012\u2013\u2014]/u.test(e))return null;const t=[];let r=0;for(const n of _t().segment(e)){r++;const o=n.segment==="-"&&nu(e,n.index);K1(n.segment)&&!o&&t.push(r)}return t.length===0?null:t}function X1(e,t,r="normal",n="normal"){const o=r==="pre-wrap"?e1(e):$p(e);if(o.length===0)return{normalized:o,len:0,texts:[],isWordLike:[],kinds:[],starts:[]};const a=z1(o,t,r),i=n==="keep-all"?G1(o,a,t):a;return{normalized:o,...i}}var jt=null,ou=new Map,Xt=null,J1=96,q1=new RegExp("\\p{Emoji_Presentation}","u"),Z1=/[\p{Emoji_Presentation}\p{Extended_Pictographic}\p{Regional_Indicator}\uFE0F\u20E3]/u,au=new Map;function xa(){if(jt!==null)return jt;if(typeof OffscreenCanvas<"u")return jt=new OffscreenCanvas(1,1).getContext("2d"),jt;if(typeof document<"u")return jt=document.createElement("canvas").getContext("2d"),jt;throw new Error("Text measurement requires OffscreenCanvas or a DOM canvas context.")}function $1(e){let t=ou.get(e);return t||(t=new Map,ou.set(e,t)),t}function mt(e,t){let r=t.get(e);return r===void 0&&(r={width:xa().measureText(e).width},t.set(e,r)),r}function cn(){if(Xt!==null)return Xt;if(typeof navigator>"u")return Xt={geckoAsciiLineBreaks:!1,lineFitEpsilon:.005,carryCJKAfterClosingQuote:!1,breakKeepAllAfterPunctuation:!0,preferPrefixWidthsForBreakableRuns:!1},Xt;const e=navigator.userAgent,r=navigator.vendor==="Apple Computer, Inc."&&e.includes("Safari/")&&!e.includes("Chrome/")&&!e.includes("Chromium/")&&!e.includes("CriOS/")&&!e.includes("FxiOS/")&&!e.includes("EdgiOS/"),n=e.includes("Chrome/")||e.includes("Chromium/")||e.includes("CriOS/")||e.includes("Edg/");return Xt={geckoAsciiLineBreaks:e.includes("Firefox/")&&!e.includes("FxiOS/"),lineFitEpsilon:r?.015625:.005,carryCJKAfterClosingQuote:n,breakKeepAllAfterPunctuation:!r,preferPrefixWidthsForBreakableRuns:r},Xt}function ev(e){const t=e.match(/(?:^|\D)(\d+(?:\.\d+)?)\s*px/);return t?parseFloat(t[1]):16}function tv(e){return q1.test(e)||e.includes("\uFE0F")}function rv(e){return Z1.test(e)}function nv(e){let t=au.get(e);if(t!==void 0)return t;const r=ev(e),n=xa();n.font=e;const o=n.measureText("\u{1F600}").width;if(t=0,o>r+.5&&typeof document<"u"&&document.body!==null){const a=document.createElement("span");a.style.font=e,a.style.display="inline-block",a.style.visibility="hidden",a.style.position="absolute",a.textContent="\u{1F600}",document.body.appendChild(a);const i=a.getBoundingClientRect().width;document.body.removeChild(a),o-i>.5&&(t=o-i)}return au.set(e,t),t}function ov(e){let t=0;const r=_t();for(const n of r.segment(e))tv(n.segment)&&t++;return t}function av(e,t){return t.emojiCount===void 0&&(t.emojiCount=ov(e)),t.emojiCount}function Nt(e,t,r){return r===0?t.width:t.width-av(e,t)*r}function iv(e,t,r,n,o){if(t.breakableFitAdvances!==void 0&&t.breakableFitMode===o)return t.breakableFitAdvances;t.breakableFitMode=o;const a=_t(),i=[];for(const u of a.segment(e))i.push(u.segment);if(i.length<=1)return t.breakableFitAdvances=null,t.breakableFitAdvances;if(o==="sum-graphemes"){const u=[];for(const d of i){const f=mt(d,r);u.push(Nt(d,f,n))}return t.breakableFitAdvances=u,t.breakableFitAdvances}if(o==="pair-context"||i.length>J1){const u=[];let d=null,f=0;for(const g of i){const p=mt(g,r),m=Nt(g,p,n);if(d===null)u.push(m);else{const h=d+g,S=mt(h,r);u.push(Nt(h,S,n)-f)}d=g,f=m}return t.breakableFitAdvances=u,t.breakableFitAdvances}const s=[];let l="",c=0;for(const u of i){l+=u;const d=mt(l,r),f=Nt(l,d,n);s.push(f-c),c=f}return t.breakableFitAdvances=s,t.breakableFitAdvances}function sv(e,t){const r=xa();r.font=e;const n=$1(e),o=t?nv(e):0;return{cache:n,emojiCorrection:o}}function iu(e,t,r){return r===0&&t>0&&t<e.length&&e[t-1]==="soft-hyphen"}function lv(e){return e==="space"||e==="zero-width-break"||e==="soft-hyphen"}function su(e){return e==="space"||e==="preserved-space"||e==="tab"||e==="zero-width-break"||e==="soft-hyphen"}function lu(e,t,r=e.widths.length){for(;t<r;){const n=e.kinds[t];if(!lv(n))break;t++}return t}function cv(e,t){if(t<=0)return 0;const r=e%t;return Math.abs(r)<=1e-6?t:t-r}function uv(e,t,r){return e.letterSpacing!==0&&t&&e.spacingGraphemeCounts[r]>0?e.letterSpacing:0}function wa(e,t){return t===0?0:e+t}function fv(e,t){return e.letterSpacing!==0&&e.spacingGraphemeCounts[t]>0?e.letterSpacing:0}function dv(e,t,r,n,o){const a=t==="tab"?o+fv(e,r):e.lineEndFitAdvances[r];return wa(n,a)}function cu(e,t,r,n){const o=t==="tab"?0:e.lineEndFitAdvances[r];return wa(n,o)}function uu(e,t,r,n,o){const a=t==="tab"?o:e.lineEndPaintAdvances[r];return wa(n,a)}function gv(e,t,r){return e.letterSpacing!==0&&t?r+e.letterSpacing:r}function mv(e,t){return e.letterSpacing===0?t:t+e.letterSpacing}function _a(e,t,r){let n=t;if(n>=e.length||e[n]>=r)return n;let o=e.length;for(n++;n<o;){const a=Math.floor((n+o)/2);e[a]<r?n=a+1:o=a}return n}function hv(e,t,r,n,o){if(e.letterSpacing===0)return 0;if(o>0)return e.spacingGraphemeCounts[n]>0?e.letterSpacing:0;if(iu(e.kinds,n,o))return 0;for(let a=n-1;a>=t;a--){const i=e.kinds[a];if(!(i==="space"||i==="zero-width-break"||i==="hard-break"||i==="soft-hyphen"))return a===t&&r>0||e.spacingGraphemeCounts[a]>0?e.letterSpacing:0}return 0}function pv(e,t,r,n,o,a){return t+hv(e,r,n,o,a)}function vv(e,t){let r=0,n=e.chunks.length;for(;r<n;){const o=Math.floor((r+n)/2);t<e.chunks[o].consumedEndSegmentIndex?n=o:r=o+1}return r<e.chunks.length?r:-1}function fu(e,t,r){let n=r.segmentIndex;if(r.graphemeIndex>0)return t;for(let o=t;o<e.chunks.length;o++){const a=e.chunks[o];if(a.startSegmentIndex===a.endSegmentIndex&&n===a.startSegmentIndex||(n<a.startSegmentIndex&&(n=a.startSegmentIndex),n=lu(e,n,a.endSegmentIndex),n<a.endSegmentIndex))return r.segmentIndex=n,r.graphemeIndex=0,o;if(a.consumedEndSegmentIndex>=e.widths.length)return-1;n=a.consumedEndSegmentIndex,r.segmentIndex=n,r.graphemeIndex=0}return-1}function Sv(e,t){if(t.segmentIndex>=e.widths.length)return-1;const r=vv(e,t.segmentIndex);return r<0?-1:fu(e,r,t)}function yv(e,t,r){if(r.segmentIndex>=e.widths.length)return-1;let n=t;for(;n<e.chunks.length&&r.segmentIndex>=e.chunks[n].consumedEndSegmentIndex;)n++;return n>=e.chunks.length?-1:fu(e,n,r)}function Av(e,t,r){const{widths:n,kinds:o,breakableFitAdvances:a,breakablePreferredBreaks:i}=e;if(n.length===0)return 0;const l=cn().lineFitEpsilon,c=t+l;let u=0,d=0,f=!1,g=0,p=0,m=0,h=0,S=-1,x=0;function w(){S=-1,x=0}function _(A=m,M=h,T=d){u++,r?.(T,g,p,A,M),d=0,f=!1,w()}function y(A,M){f=!0,g=A,p=0,m=A+1,h=0,d=M}function N(A,M,T){f=!0,g=A,p=M,m=A,h=M+1,d=T}function F(A,M){if(!f){y(A,M);return}d+=M,m=A+1,h=0}function B(A,M){const T=a[A],k=i[A]??null;let I=k===null?-1:_a(k,0,M+1),D=-1,G=0,E=M;for(;E<T.length;){const R=T[E];if(!f)N(A,E,R);else if(d+R>c){if(k!==null&&D>M){_(A,D,G),E=D,I=_a(k,I,E+1),D=-1,G=0;continue}_(),N(A,E,R)}else d+=R,m=A,h=E+1;const O=E+1;k!==null&&k[I]===O&&(D=O,G=d,I++),E++}f&&m===A&&h===T.length&&(m=A+1,h=0)}let b=0;for(;b<n.length&&!(!f&&(b=lu(e,b),b>=n.length));){const A=n[b],M=o[b],T=su(M);if(!f){A>c&&a[b]!==null?B(b,0):y(b,A),T&&(S=b+1,x=d-A),b++;continue}if(d+A>c){if(T){F(b,A),_(b+1,0,d-A),b++;continue}if(S>=0){if(m>S||m===S&&h>0){_();continue}_(S,0,x);continue}if(A>c&&a[b]!==null){_(),B(b,0),b++;continue}_();continue}F(b,A),T&&(S=b+1,x=d-A),b++}return f&&_(),u}function bv(e,t,r){if(e.simpleLineWalkFastPath)return Av(e,t,r);const n={segmentIndex:0,graphemeIndex:0},o=Sv(e,n);return xv(e,n,o,t,r).lineCount}function xv(e,t,r,n,o,a=Number.POSITIVE_INFINITY){const{widths:i,kinds:s,breakableFitAdvances:l,breakablePreferredBreaks:c,discretionaryHyphenWidth:u}=e,f=cn().lineFitEpsilon,g=n+f;let p,m,h,S,x,w,_,y,N,F;function B(){return F==="soft-hyphen"&&_===x&&w===0?N:h}function b(E=x,R=w,O=B()){return S?(t.segmentIndex=E,t.graphemeIndex=R,pv(e,O,p,m,E,R)):null}function A(E,R){S=!0,x=E+1,w=0,h=R}function M(E,R,O){S=!0,x=E,w=R+1,h=O}function T(E,R){if(!S){A(E,R);return}h+=R,x=E+1,w=0}function k(E,R,O,z,q,ae){if(!R)return;const te=cu(e,E,O,q),Z=uu(e,E,O,q,z);_=O+1,y=h-ae+te,N=h-ae+Z,F=E}function I(E,R){const O=l[E],z=c[E]??null;let q=z===null?-1:_a(z,0,R+1),ae=-1,te=0;for(let Z=R;Z<O.length;Z++){const Ee=O[Z];if(!S)M(E,Z,Ee);else{const Be=gv(e,!0,Ee),ne=h+Be;if(mv(e,ne)>g)return z!==null&&ae>R?b(E,ae,te):b();h=ne,x=E,w=Z+1}const Ge=Z+1;z!==null&&z[q]===Ge&&(ae=Ge,te=h,q++)}return S&&x===E&&w===O.length&&(x=E+1,w=0),null}let D=0,G=null;for(;r>=0&&D<a;){p=t.segmentIndex,m=t.graphemeIndex,h=0,S=!1,x=t.segmentIndex,w=t.graphemeIndex,_=-1,y=0,N=0,F=null;const E=e.chunks[r];let R=null;if(E.startSegmentIndex===E.endSegmentIndex)t.segmentIndex=E.consumedEndSegmentIndex,t.graphemeIndex=0,R=0;else{e:for(let O=t.segmentIndex;O<E.endSegmentIndex;O++){const z=s[O],q=su(z),ae=O===t.segmentIndex?t.graphemeIndex:0,te=uv(e,S,O),Z=z==="tab"?cv(h+te,e.tabStopAdvance):i[O],Ee=te+Z,Ge=dv(e,z,O,te,Z);if(z==="soft-hyphen"&&ae===0){S&&(x=O+1,w=0,O+1<E.endSegmentIndex&&(_=O+1,y=h+u,N=h+u,F=z));continue}if(!S){if(ae>0){const ne=I(O,ae);if(ne!==null){R=ne;break e}}else if(Ge>g&&l[O]!==null){const ne=I(O,0);if(ne!==null){R=ne;break e}}else A(O,Z);k(z,q,O,Z,te,Ee);continue}if(h+Ge>g){const ne=h+cu(e,z,O,te),Ye=h+uu(e,z,O,te,Z);if(q&&ne<=g){T(O,Ee),R=b(O+1,0,Ye);break e}if(_>=0&&y<=g){if(x>_||x===_&&w>0){R=b();break e}R=b(_,0,N);break e}R=b();break e}T(O,Ee),k(z,q,O,Z,te,Ee)}R===null&&(R=_===E.consumedEndSegmentIndex&&w===0?b(E.consumedEndSegmentIndex,0,N):b(E.consumedEndSegmentIndex,0,h))}if(R===null)break;G=R,D++,o?.(R,p,m,t.segmentIndex,t.graphemeIndex),D<a&&(r=yv(e,r,t))}return{lineCount:D,lastLineWidth:G}}var du=new WeakMap;function gu(e,t,r){let n=r.get(e);if(n!==void 0)return n;n=[0];const o=_t();for(const a of o.segment(t[e]))n.push(a.index+a.segment.length);return r.set(e,n),n}function wv(e){let t=du.get(e);return t!==void 0||(t=new Map,du.set(e,t)),t}function _v(e,t,r,n,o,a){let i="";for(let s=r;s<o;s++)if(!(e.kinds[s]==="soft-hyphen"||e.kinds[s]==="hard-break"))if(s===r&&n>0){const l=gu(s,e.segments,t);i+=e.segments[s].slice(l[n])}else i+=e.segments[s];if(a>0){const s=gu(o,e.segments,t);i+=e.segments[o].slice(s[r===o?n:0],s[a])}return iu(e.kinds,o,a)?i+"-":i}function Mv(e){return e?{widths:[],lineEndFitAdvances:[],lineEndPaintAdvances:[],kinds:[],simpleLineWalkFastPath:!0,segLevels:null,breakableFitAdvances:[],breakablePreferredBreaks:[],letterSpacing:0,spacingGraphemeCounts:[],discretionaryHyphenWidth:0,tabStopAdvance:0,chunks:[],segments:[]}:{widths:[],lineEndFitAdvances:[],lineEndPaintAdvances:[],kinds:[],simpleLineWalkFastPath:!0,segLevels:null,breakableFitAdvances:[],breakablePreferredBreaks:[],letterSpacing:0,spacingGraphemeCounts:[],discretionaryHyphenWidth:0,tabStopAdvance:0,chunks:[]}}function mu(e,t){if(t==="zero-width-break"||t==="soft-hyphen"||t==="hard-break")return 0;if(t==="tab")return 1;let r=0;const n=_t();for(const o of n.segment(e))r++;return r}function Cv(e,t,r){return t>1?e+(t-1)*r:e}function Nv(e,t,r,n,o){const a=cn(),{cache:i,emojiCorrection:s}=sv(t,rv(e.normalized)),l=Nt("-",mt("-",i),s)+(o===0?0:o*2),u=Nt(" ",mt(" ",i),s)*8,d=o!==0;if(e.len===0)return Mv(r);const f=[],g=[],p=[],m=[];let h=!d;const S=r?[]:null,x=[],w=[],_=[],y=r?[]:null,N=[];let F=0;function B(M,T,k,I,D,G,E,R,O){D!=="text"&&D!=="space"&&D!=="zero-width-break"&&(h=!1),f.push(T),g.push(k),p.push(I),m.push(D),S?.push(G),x.push(E),w.push(R),d&&_.push(O),y!==null&&y.push(M)}function b(M,T,k,I,D){const G=d?mu(M,k):0,E=Cv(Nt(M,T,s),G,o),R=k==="space"||k==="preserved-space"||k==="zero-width-break"?0:E,O=R===0?0:R+(G>0?o:0),z=k==="space"||k==="zero-width-break"?0:E;if(D&&M.length>1){let q="sum-graphemes";o!==0?q="segment-prefixes":ln(M)?q="pair-context":a.preferPrefixWidthsForBreakableRuns&&(q="segment-prefixes");const ae=iv(M,T,i,s,q),te=ae===null||n==="keep-all"?null:j1(M);B(M,E,O,z,k,I,ae,te,G);return}B(M,E,O,z,k,I,null,null,G)}for(let M=0;M<e.len;M++){const T=e.texts[M],k=e.kinds[M],I=e.starts[M];if(k==="soft-hyphen"){B(T,0,l,l,k,I,null,null,0);continue}if(k==="hard-break"){const D=f.length;B(T,0,0,0,k,I,null,null,0),N.push({startSegmentIndex:F,endSegmentIndex:D,consumedEndSegmentIndex:f.length}),F=f.length;continue}if(k==="tab"){B(T,0,0,0,k,I,null,null,d?mu(T,k):0);continue}if(k==="text"&&Re(T)){const D=Q1(T,a,n);for(let G=0;G<D.length;G++){const E=D[G],R=mt(E.text,i);b(E.text,R,"text",I+E.start,E.overflow==="grapheme"||e.isWordLike[M]&&(n==="keep-all"||E.overflow==="word-like"))}continue}b(T,mt(T,i),k,I,k==="text"&&(e.isWordLike[M]||Y1(T)))}F<f.length&&N.push({startSegmentIndex:F,endSegmentIndex:f.length,consumedEndSegmentIndex:f.length});const A=S===null?null:Jp(e.normalized,S);return y!==null?{widths:f,lineEndFitAdvances:g,lineEndPaintAdvances:p,kinds:m,simpleLineWalkFastPath:h,segLevels:A,breakableFitAdvances:x,breakablePreferredBreaks:w,letterSpacing:o,spacingGraphemeCounts:_,discretionaryHyphenWidth:l,tabStopAdvance:u,chunks:N,segments:y}:{widths:f,lineEndFitAdvances:g,lineEndPaintAdvances:p,kinds:m,simpleLineWalkFastPath:h,segLevels:A,breakableFitAdvances:x,breakablePreferredBreaks:w,letterSpacing:o,spacingGraphemeCounts:_,discretionaryHyphenWidth:l,tabStopAdvance:u,chunks:N}}function Ev(e,t,r,n){const o=n?.wordBreak??"normal",a=n?.letterSpacing??0,i=X1(e,cn(),n?.whiteSpace,o);return Nv(i,t,r,o,a)}function Bv(e,t,r){return Ev(e,t,!0,r)}function Ky(e){return e}function kv(e,t,r,n,o,a,i){return{text:_v(e,t,n,o,a,i),width:r,start:{segmentIndex:n,graphemeIndex:o},end:{segmentIndex:a,graphemeIndex:i}}}function Tv(e,t,r){const n=[];if(e.widths.length===0)return{lineCount:0,height:0,lines:n};const o=wv(e),a=bv(e,t,(i,s,l,c,u)=>{n.push(kv(e,o,i,s,l,c,u))});return{lineCount:a,height:a*r,lines:n}}var Ov=e=>e==="both"?"translation":e,Rv=(e,t)=>e?.find(r=>r.role===t&&r.text.trim())?.text.trim()??null,Iv=(e,t)=>(t==="translation"?e.translation:e.romanization)?.trim()||Rv(e.alternateTexts,t),Lv=(e,t)=>{const r=Ov(t);return!e||r==="none"?null:Iv(e,r)},Fv=(e,t=!0)=>e??(t?"translation":"none"),Pv=/[\u4e00-\u9fa5\u3040-\u30ff\uac00-\ud7af]/,Dv=e=>Pv.test(e),hu=e=>e.toLowerCase().replace(/[^\w]/g,""),Uv=e=>{if(!e||typeof e!="object"||!("word"in e))return"";const t=e.word;return typeof t=="string"?t.trim():""},Vv=e=>{if(!e||typeof e!="object"||!("color"in e))return"";const t=e.color;return typeof t=="string"?t:""},zv=(e,t,r,{keywordColoringEnabled:n=!0,cjkMatchMode:o="target-contains-token"}={})=>{if(!n||!t||t.length===0)return r;const a=e.trim();if(!a)return r;const i=t.find(s=>{const l=Uv(s);if(!l)return!1;if(Dv(a))return o==="exact"?l===a:o==="bidirectional-contains"?l.includes(a)||a.includes(l):l.includes(a);const c=l.split(/\s+/).map(hu).filter(Boolean),u=hu(a);return!!u&&c.includes(u)});return Vv(i)||r},pu=16,Gv=1280,Wv=420,vu=new Map,Su=typeof Intl<"u"?new Intl.Segmenter(void 0,{granularity:"grapheme"}):null,Hv=(e,t,r)=>{const n=typeof window<"u"?window.innerWidth:Gv;return Math.min(r*pu,Math.max(e*pu,n*(t/100)))},Qv=e=>e?Su?Array.from(Su.segment(e),({segment:t})=>t):Array.from(e):[],Kv=(e,t,r)=>{const n=Bv(e||" ",r);return Tv(n,99999,t*1.2).lines[0]?.width??Math.max(e.length,1)*t*.6},Yv=(e,t,r)=>`${t}|${r}|${e}`,jv=(e,t,r)=>{const n=Yv(e,t,r),o=vu.get(n);if(o)return o;const a=Ff(Qv(e),i=>Kv(i,t,r));return ws(vu,n,a,Wv)},Xv=e=>e?e.backgroundVocals?.length?e.backgroundVocals:e.backgroundVocal?[e.backgroundVocal]:[]:[],Jv=e=>e.flatMap(t=>Xv(t)).sort((t,r)=>t.startTime-r.startTime||t.endTime-r.endTime),qv=(e,t,r=!0)=>Lv(e,Fv(t,r)),Zv=(e,t)=>t<e.startTime?"waiting":t<=e.endTime?"active":"passed",$v=(e,t)=>{if(e.words.length===0)return[{key:"full",text:e.text,status:"active"}];const r=[];let n=0;return e.words.forEach((o,a)=>{const i=e.text.indexOf(o.text,n);i<0||(i>n&&r.push({key:`static-${n}`,text:e.text.slice(n,i),status:"static"}),r.push({key:`word-${a}-${o.startTime}`,text:o.text,status:Zv(o,t)}),n=i+o.text.length)}),n<e.text.length&&r.push({key:`static-${n}`,text:e.text.slice(n),status:"static"}),r.length>0?r:[{key:"full",text:e.text,status:"active"}]},e2=(e,t)=>{const r=e.filter(o=>o.text.trim()&&t>=o.startTime&&t<=o.endTime).sort((o,a)=>o.startTime-a.startTime||o.endTime-a.endTime).map((o,a)=>({key:`${o.startTime}-${o.endTime}-${o.text}-${a}`,vocal:o,tokens:$v(o,t)}));return{signature:r.map(o=>`${o.key}:${o.tokens.map(a=>a.status).join(",")}`).join("|"),lines:r}},t2={signature:"",lines:[]},r2=76,n2=sr(r2),o2=e=>{const t=[];let r=0;return e.words.forEach((n,o)=>{const a=e.text.indexOf(n.text,r);a<0||(a>r&&t.push({key:`static-${r}`,text:e.text.slice(r,a)}),t.push({key:`word-${o}-${n.startTime}`,text:n.text,word:n}),r=a+n.text.length)}),r<e.text.length&&t.push({key:`static-${r}`,text:e.text.slice(r)}),t.length>0?t:[{key:"full",text:e.text}]},a2=e=>({fullText:e.text,startTime:e.startTime,endTime:e.endTime,words:e.words}),i2=({vocal:e,currentTime:t,theme:r,subtitleFontScale:n})=>{const o=Hv(.95,1.8,1.3)*n,a=Dc(r,500),i=Gp(r),s=`${a} ${o}px ${i}`,l=ee(()=>o2(e),[e]),c=ee(()=>Kp(a2(e)),[e]),u=ee(()=>jv(e.text,o,s),[o,s,e.text]),d=xo(t,m=>{const h=u[u.length-1]??0;if(m<=e.startTime)return 0;if(m>=e.endTime)return h;const S=Math.min(c.length,u.length-1);for(let x=0;x<S;x+=1){const w=c[x],_=Math.max(e.startTime,w.startTime),y=Math.max(_,w.endTime),N=u[x]??0,F=u[x+1]??N;if(m<_)return N;if(m<=y)return N+(F-N)*((m-_)/Math.max(.001,y-_))}return h}),f=Math.round(Math.max(o*.85,16)),g=xo(d,m=>{const h=Math.max(Math.min(o*1.35,36),18),S=m+f,x=Math.max(S-h,0);return`linear-gradient(90deg, #000 0px, #000 ${x}px, rgba(0,0,0,0.86) ${Math.max(x,S-h*.5)}px, transparent ${S}px, transparent 100%)`}),p=m=>l.map(h=>{const S=h.word?zv(h.word.text,r.wordColors,r.accentColor,{cjkMatchMode:"exact"}):r.secondaryColor;return v("span",{style:m?{color:S,WebkitTextFillColor:S}:{color:oe(S,.56)},children:h.text},h.key)});return J("span",{className:"relative inline-block overflow-visible whitespace-pre-wrap break-words",style:{fontFamily:i,fontSize:`clamp(${(.95*n).toFixed(3)}rem, ${(1.8*n).toFixed(3)}vw, ${(1.3*n).toFixed(3)}rem)`,fontWeight:a,lineHeight:1.3},children:[p(!1),v(He.span,{"aria-hidden":!0,className:"pointer-events-none absolute block whitespace-pre-wrap",style:{left:-f,right:-f,top:-f,padding:f,WebkitMaskImage:g,maskImage:g,WebkitMaskSize:"100% 100%",maskSize:"100% 100%",WebkitMaskRepeat:"no-repeat",maskRepeat:"no-repeat"},children:v("span",{className:"block whitespace-pre-wrap break-words",children:p(!0)})})]})},s2=({currentTime:e,lines:t,showText:r,theme:n,subtitleTheme:o,isPlayerChromeHidden:a=!1,hideTranslationSubtitle:i=!1,showSubtitleTranslation:s=!0,subtitleContentMode:l,showHarmonySubtitle:c=!0,harmonySubtitleBackground:u=!0,subtitleFontScale:d=1})=>{const f=ee(()=>Jv(t),[t]),g=qe(_=>r&&c?e2(f,_):t2,[f,c,r]),p=g(e.get()),[m,h]=Se(p),S=U(p.signature),x=qe(_=>{const y=g(_);S.current!==y.signature&&(S.current=y.signature,h(y))},[g]);ue(()=>{x(e.get())},[e,x]),Lf(e,"change",x);const w=vt(n2);return v(Pr,{children:m.lines.length>0&&v(He.div,{initial:{opacity:0,y:-12},animate:{opacity:1,y:0},exit:{opacity:0,y:-12},transition:{opacity:{duration:.2,ease:"easeOut"},y:{duration:.2,ease:"easeOut"}},className:"pointer-events-none absolute left-0 right-0 z-30 flex flex-col items-center gap-1.5 px-5 text-center",style:{top:w},children:J("div",{className:`relative isolate flex max-w-full flex-col items-center gap-1.5 ${u?"px-4 py-2":""}`,children:[u&&v("div",{"aria-hidden":"true",className:"pointer-events-none absolute -inset-x-10 -inset-y-6 z-0 blur-2xl",style:{background:`radial-gradient(ellipse at center, ${oe(n.backgroundColor,.7)} 0%, ${oe(n.backgroundColor,.42)} 48%, transparent 78%)`,transform:"translateZ(0)",WebkitTransform:"translateZ(0)",WebkitBackfaceVisibility:"hidden"}}),m.lines.map(_=>{const y=i?null:qv(_.vocal,l,s);return J(He.div,{initial:{opacity:0,scale:.97},animate:{opacity:1,scale:1},exit:{opacity:0,scale:.97},className:"relative z-10 max-w-4xl overflow-visible whitespace-pre-wrap break-words",children:[v(i2,{vocal:_.vocal,currentTime:e,theme:o??n,subtitleFontScale:d}),y&&v(He.div,{initial:{opacity:0,y:-4},animate:{opacity:.82,y:0},className:"mt-0.5",style:{color:(o??n).secondaryColor,fontFamily:Wp(o??n),fontSize:`clamp(${(.72*d).toFixed(3)}rem, ${(1.2*d).toFixed(3)}vw, ${(.9*d).toFixed(3)}rem)`,fontWeight:Dc(o??n,400),lineHeight:1.3},children:y})]},_.key)})]})},"visualizer-harmony-overlay")})},l2=s2,c2=e=>{if(e.config?.transparent)return null;const t=e.config?.mode??lr;return fa(t).render(e)},yu=c2;function u2(e){const t=vt(vs),[r,n]=Se(!t),o=qe(()=>{n(!0),t?.(!0)},[t]),a=Ss(o);return Ve.useEffect(()=>{if(r)return;const i=setTimeout(o,1e3);return()=>clearTimeout(i)},[r,o]),v(Lt.Provider,{value:a,children:v("div",{className:"absolute inset-0",style:{visibility:r?void 0:"hidden"},children:v(yu,{...e})})})}var Au=()=>null,f2={},d2=(e,t)=>{const r=(e.enter.delay??0)+e.enter.duration;return{leave:{...e.leave,delay:0,duration:r,easing:"linear"},enter:{...e.enter,delay:0,duration:r,easing:"linear"},progress:t}},bu=(e,t,r)=>{const n=Math.min(1,Math.max(0,t.get()));if(n>=1)return e.playState==="paused"&&e.play(),null;let o=!0;const a=()=>{o=!1,s()},i=l=>{if(!o)return;const c=Ms(l,n);if(c>=1){a(),e.finish();return}e.currentTime=c*r};e.pause();const s=t.on("change",i);return i(t.get()),()=>{o&&(a(),e.play())}},xu=()=>{},wu=e=>e.map(t=>({...t,waits:!1})),g2=(e,t,r,n)=>{const o=e[e.length-1],a=o.leaving&&e.length>1?e.slice(0,-1):e,i=a[a.length-1];if(i.value===t)return r?i.waits&&!n?wu(e):e:e.length===1&&!i.waits?e:[{...i,waits:!1}];const s={key:o.key+1,value:t,leaving:!1,comesIn:r,waits:r&&n};if(!r)return[s];const l=a.length>1?a[a.length-2]:null;return i.waits?l?l.value===t?[{...l,leaving:!1,waits:!1}]:[{...l,waits:s.waits},s]:[s]:l?.value===t?[{...l,leaving:!1,waits:!1},{...i,leaving:!0,waits:!1}]:[{...i,leaving:!0,waits:s.waits},s]},m2=(e,t)=>{const r=e[e.length-1];return r.key===t&&r.waits?wu(e):e},h2=1e3,_u=(e,t,r)=>{const[n,o]=Se(()=>[{key:0,value:e,leaving:!1,comesIn:!1,waits:!1}]),a=g2(n,e,t,r);a!==n&&o(a);const i=qe(l=>{o(c=>c.filter(u=>u.key!==l))},[]),s=qe(l=>{o(c=>m2(c,l))},[]);return[a,i,s]},Mu=(e,t,r,n,o)=>{const a=U(null),i=U(null),[s]=Se(()=>t.comesIn&&r?{...r.enter,progress:r.progress}:null),{key:l,leaving:c,waits:u}=t;Me(()=>{const g=e.current;if(!s||!g||typeof g.animate!="function")return;const{from:p,delay:m,duration:h,easing:S}=s,x=g.animate([{...p,offset:0}],{delay:m,duration:h,easing:S,fill:"backwards"});a.current=x;const w=o?.();return w&&x.finished.then(w,w),()=>{i.current?.(),x.cancel(),w?.()}},[e,s,o]);const d=u&&!c,f=!!s?.progress&&r?.progress===s?.progress;Me(()=>{const g=a.current;g&&(d?g.pause():f&&s?.progress?i.current??=bu(g,s.progress,(s.delay??0)+s.duration)??xu:(i.current?.(),i.current=xu,g.playState==="paused"&&g.play()))},[s,d,f]),Me(()=>{if(!c)return;const g=e.current;if(!r||!g||typeof g.animate!="function"){n(l);return}if(u)return;const p=a.current;if(p?.playState==="running"||p?.playState==="paused"){try{p.commitStyles()}catch{}i.current?.(),p.cancel()}const{to:m,...h}=r.leave,S=g.animate([{...m,offset:1}],{...h,fill:"forwards"});S.onfinish=()=>n(l);const x=(h.delay??0)+h.duration,w=r.progress?bu(S,r.progress,x):null,_=w?void 0:window.setTimeout(()=>n(l),x+h2),y=o?.();return()=>{window.clearTimeout(_),w?.(),S.cancel(),y?.()}},[e,c,u,r,n,l,o])},p2=1e3,Cu=(e,t)=>t&&!e?.transparent?e?.mode??lr:null,Nu=(e,t)=>Cu(e,!0)===t?e:{...e,mode:t,transparent:!1},v2=(e,t,r)=>{const n=Cu(e.config,t);if(n===null)return null;const o=r?fa(n).song?.({...e,config:Nu(e.config,n)})??[]:[];return JSON.stringify([n,...o])},S2=e=>JSON.parse(e)[0],y2=e=>({...e,leave:{to:{opacity:1,filter:"none",transform:"none"},duration:(e.enter.delay??0)+e.enter.duration,easing:"linear"}}),A2=({background:e,inputs:t,now:r,transition:n,styleWaits:o,onLeft:a,onStart:i,render:s})=>{const l=U(null);Mu(l,e,n,a);const{key:c,value:u,leaving:d}=e,f=d||o||u!==r,g=U(t),p=g.current,m=f?{...t,config:p.config,coverUrl:p.coverUrl,seed:p.seed,theme:p.theme}:t;Me(()=>{g.current=m});const h=e.waits&&!d,S=U(!1),x=U(o),w=U(!1),_=U(!1),y=qe(()=>{S.current&&w.current&&!x.current&&i(c)},[i,c]),N=ee(()=>({claim:()=>{_.current=!0},drawn:()=>{w.current=!0,y()}}),[y]);if(Me(()=>{_.current||(w.current=!0)},[]),Me(()=>(S.current=h,x.current=o,y(),()=>{S.current=!1}),[h,o,y]),ue(()=>{if(!h)return;const B=window.setTimeout(()=>N.drawn(),p2);return()=>window.clearTimeout(B)},[h,N]),u===null)return null;const F=S2(u);return v("div",{ref:l,className:"absolute inset-0",inert:d,"data-visualizer-background":F,children:v(Lt.Provider,{value:N,children:v(ms.Provider,{value:e.waits&&!d,children:s({...m,config:Nu(m.config,F)})})})})},b2=({inputs:e,drawn:t,transition:r,waits:n,render:o})=>{const a=r!==null,i=v2(e,t,a),s=gs(i),[l,c,u]=_u(s,a,a),d=ee(()=>r?y2(r):null,[r]),f=l.findIndex(p=>!p.leaving),g=f>=0&&l[f].value!==null;return v(ge,{children:l.map((p,m)=>v(A2,{background:p,inputs:e,now:i,transition:p.leaving&&g&&m<f?d:r,styleWaits:n,onLeft:c,onStart:u,render:o},p.key))})},x2=b2,w2=!1,Ma=sr(null),_2=({theme:e,audioPower:t,audioBands:r,sharedProps:n,renderBackground:o,transition:a=null,waits:i=!1})=>{const s=n?.staticMode??!1,l=n?.paused??!1;return J(ge,{children:[v(x2,{inputs:{config:n?.background,theme:e,isDaylight:n?.isDaylight??!1,coverUrl:hg(n?.coverUrl,1024)||void 0,audioPower:t,audioBands:r,seed:n?.seed,staticMode:s||(n?.backgroundStaticMode??!1),paused:l,blendMs:a?(a.enter.delay??0)+a.enter.duration:0,blendProgress:a?.progress},drawn:o,transition:a,waits:i,render:c=>v(u2,{...c})}),!n?.isPreviewMode&&!s&&w2&&v(f2,{paused:l})]})},M2=({entry:e,props:t,transition:r,waits:n,children:o})=>{const[a,i]=Se(null),s=ee(()=>({pointerArea:a}),[a]),l=!t.isPreviewMode&&!t.staticMode,c={theme:t.theme,isDaylight:t.isDaylight??!1,paused:t.paused??!1};return J("div",{ref:i,className:"relative w-full h-full overflow-hidden",style:{opacity:t.visualizerOpacity??1},children:[v(_2,{theme:t.theme,audioPower:t.audioPower,audioBands:t.audioBands,sharedProps:e.background?{...t,background:e.background(t)}:t,renderBackground:e.background!==!1,transition:r,waits:n}),l&&v(Au,{slot:"player.stage.back",...c}),v(Ma.Provider,{value:s,children:o}),l&&v(Au,{slot:"player.stage.front",...c,className:"absolute inset-0 pointer-events-none z-20"})]})},C2=M2,Ca=0,Eu=new Set,Bu=()=>{Ca+=1;let e=!1;return()=>{if(e||(e=!0,Ca-=1,Ca>0))return;const t=[...Eu];Eu.clear(),t.forEach(r=>r())}},N2=1500,E2=sr(null),B2=(e,t)=>{const r=t!==null,[n,o,a]=_u(e,r,r),i=n[n.length-1],s=i.waits?i.key:null;return ue(()=>{if(s===null)return;const l=window.setTimeout(()=>a(s),N2);return()=>window.clearTimeout(l)},[s,a]),{styles:n,onLeft:o,onStart:a,waits:i.waits}},k2=({style:e,transition:t,onLeft:r,onStart:n,children:o})=>{const a=U(null);Mu(a,e,t,r,Bu);const{key:i,leaving:s}=e,l=vt(Ma),c=ee(()=>l&&s?{...l,pointerArea:null}:l,[l,s]),u=e.waits&&!s,d=U(u);Me(()=>(d.current=u,()=>{d.current=!1}),[u]);const f=U(!1),g=ee(()=>({claim:()=>{f.current=!0},drawn:()=>{d.current&&n(i)}}),[n,i]);return Me(()=>{!f.current&&d.current&&n(i)},[n,i]),v("div",{ref:a,className:"absolute inset-0",style:{pointerEvents:"none"},inert:s,"data-visualizer-style":e.value,children:v(Ma.Provider,{value:c,children:v(Lt.Provider,{value:g,children:o})})})},T2=({styleSwitch:e,transition:t,renderStyle:r})=>{const{styles:n,onLeft:o,onStart:a}=e,i=vt(E2);return v(ge,{children:n.map(s=>v(k2,{style:s,transition:t,onLeft:o,onStart:a,children:i?i(s.value,r(s.value)):r(s.value)},s.key))})},O2=T2,R2={leave:{to:{opacity:0,filter:"blur(8px)",transform:"scale(1.02)"},duration:360,easing:"cubic-bezier(0.4, 0, 1, 1)"},enter:{from:{opacity:0,filter:"blur(8px)",transform:"scale(1.02)"},delay:80,duration:520,easing:"cubic-bezier(0.16, 1, 0.3, 1)"}},I2=R2,L2=({mode:e,animateStyleSwitch:t=!1,...r})=>{const n=gs(e),o=ps(n),a={...r,background:{...r.background,mode:r.background?.mode??lr}},i=ys(n,a,r.visualizerTunings),s=Js("uiMicroMotion"),l=t&&!i.staticMode&&!s?I2:null,c=l?i.songHandoff??null:null,u=c?.progress??null,d=ee(()=>l&&u?d2(l,u):l,[l,u]),f=c||!i.songHandoff?i:{...i,songHandoff:null},g=vf(c,i.seed,i.coverUrl),p=c?{...f,coverUrl:g,seed:c.seed,theme:c.theme}:g===f.coverUrl?f:{...f,coverUrl:g},m=B2(n,l),h=l!==null&&e!==n;Me(()=>h?Bu():void 0,[h]);const S=x=>ps(x).render(x===n?f:ys(x,a,r.visualizerTunings));return J(ge,{children:[v(Ve.Suspense,{fallback:null,children:v(C2,{entry:o,props:p,transition:d,waits:m.waits,children:v(O2,{styleSwitch:m,transition:l,renderStyle:S})})}),v(l2,{currentTime:i.currentTime,lines:i.lines,showText:i.showText??!0,theme:i.theme,subtitleTheme:i.subtitleTheme,isPlayerChromeHidden:i.isPlayerChromeHidden,hideTranslationSubtitle:i.hideTranslationSubtitle,showSubtitleTranslation:i.showSubtitleTranslation,subtitleContentMode:i.subtitleContentMode,showHarmonySubtitle:i.showHarmonySubtitle,harmonySubtitleBackground:i.harmonySubtitleBackground,subtitleFontScale:i.subtitleFontScale})]})},F2=L2;return ie(),pe(ds)})();/* @license twgl.js 7.0.0 Copyright (c) 2015, Gregg Tavares All Rights Reserved.
Available via the MIT license.
see: http://github.com/greggman/twgl.js for details */return typeof Ie>"u"?null:Ie}function Ou(Ie,qt){try{return qt()}catch(pr){return typeof console<"u"&&console.warn&&console.warn("[dsh-music] "+Ie+" bundle unavailable:",pr&&pr.message),null}}return{setFrameScheduler:function(Ie){Jt=Ie},backgrounds:Ou("backgrounds",Tu)}}});
