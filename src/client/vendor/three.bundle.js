function __mpThreeBundle() {
  var MPThreeBundle=(()=>{var Vo=Object.defineProperty;var If=Object.getOwnPropertyDescriptor;var Pf=Object.getOwnPropertyNames;var Lf=Object.prototype.hasOwnProperty;var Nf=(e,t)=>{for(var i in t)Vo(e,i,{get:t[i],enumerable:!0})},Df=(e,t,i,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of Pf(t))!Lf.call(e,a)&&a!==i&&Vo(e,a,{get:()=>t[a],enumerable:!(r=If(t,a))||r.enumerable});return e};var Uf=e=>Df(Vo({},"__esModule",{value:!0}),e);var L1={};Nf(L1,{ACESFilmicToneMapping:()=>Ql,AddEquation:()=>tr,AddOperation:()=>$c,AdditiveAnimationBlendMode:()=>uh,AdditiveBlending:()=>Ll,AgXToneMapping:()=>th,AlphaFormat:()=>lh,AlwaysCompare:()=>ud,AlwaysDepth:()=>Rs,AlwaysStencilFunc:()=>Fl,AmbientLight:()=>$p,AnimationAction:()=>cf,AnimationClip:()=>yn,AnimationLoader:()=>w0,AnimationMixer:()=>i_,AnimationObjectGroup:()=>e_,AnimationUtils:()=>S0,ArcCurve:()=>Qd,ArrayCamera:()=>of,ArrowHelper:()=>R_,AttachedBindMode:()=>Ul,Audio:()=>hf,AudioAnalyser:()=>W0,AudioContext:()=>zh,AudioListener:()=>G0,AudioLoader:()=>F0,AxesHelper:()=>I_,BackSide:()=>Wt,BasicDepthPacking:()=>rd,BasicShadowMap:()=>Vf,BatchedMesh:()=>Fd,BezierInterpolant:()=>Xp,Bone:()=>gh,BooleanKeyframeTrack:()=>zr,Box2:()=>ff,Box3:()=>Ft,Box3Helper:()=>A_,BoxGeometry:()=>En,BoxHelper:()=>w_,BufferAttribute:()=>lt,BufferGeometry:()=>Ye,BufferGeometryLoader:()=>nf,ByteType:()=>ah,Cache:()=>Ti,Camera:()=>Uo,CameraHelper:()=>E_,CanvasTexture:()=>Gg,CapsuleGeometry:()=>Hd,CatmullRomCurve3:()=>ep,CineonToneMapping:()=>$l,CircleGeometry:()=>Xd,ClampToEdgeWrapping:()=>Kt,Clock:()=>u_,Color:()=>ve,ColorKeyframeTrack:()=>Dh,ColorManagement:()=>Qe,Compatibility:()=>Cm,CompressedArrayTexture:()=>zg,CompressedCubeTexture:()=>Vg,CompressedTexture:()=>Io,CompressedTextureLoader:()=>A0,ConeGeometry:()=>yh,ConstantAlphaFactor:()=>Zc,ConstantColorFactor:()=>qc,Controls:()=>L_,CubeCamera:()=>sf,CubeDepthTexture:()=>Gd,CubeReflectionMapping:()=>wi,CubeRefractionMapping:()=>or,CubeTexture:()=>Tn,CubeTextureLoader:()=>C0,CubeUVReflectionMapping:()=>ba,CubicBezierCurve:()=>Sh,CubicBezierCurve3:()=>tp,CubicInterpolant:()=>Hp,CullFaceBack:()=>Pl,CullFaceFront:()=>Pc,CullFaceFrontBack:()=>zf,CullFaceNone:()=>Ic,Curve:()=>_i,CurvePath:()=>rp,CustomBlending:()=>Nc,CustomToneMapping:()=>eh,CylinderGeometry:()=>xh,Cylindrical:()=>d_,Data3DTexture:()=>Ao,DataArrayTexture:()=>wo,DataTexture:()=>oi,DataTextureLoader:()=>R0,DataUtils:()=>cg,DecrementStencilOp:()=>nm,DecrementWrapStencilOp:()=>om,DefaultLoadingManager:()=>qp,DepthFormat:()=>Ci,DepthStencilFormat:()=>rr,DepthTexture:()=>Fr,DetachedBindMode:()=>Qc,DirectionalLight:()=>Kp,DirectionalLightHelper:()=>T_,DiscreteInterpolant:()=>Wp,DodecahedronGeometry:()=>Jd,DoubleSide:()=>Si,DstAlphaFactor:()=>kc,DstColorFactor:()=>Wc,DynamicCopyUsage:()=>Sm,DynamicDrawUsage:()=>gm,DynamicReadUsage:()=>xm,EdgesGeometry:()=>$d,EllipseCurve:()=>Po,EqualCompare:()=>od,EqualDepth:()=>Ps,EqualStencilFunc:()=>cm,EquirectangularReflectionMapping:()=>qa,EquirectangularRefractionMapping:()=>Ya,Euler:()=>Hi,EventDispatcher:()=>gi,ExternalTexture:()=>vh,ExtrudeGeometry:()=>hp,FileLoader:()=>Wi,Float16BufferAttribute:()=>vg,Float32BufferAttribute:()=>be,FloatType:()=>kt,Fog:()=>bd,FogExp2:()=>Md,FramebufferTexture:()=>Bg,FrontSide:()=>Gi,Frustum:()=>Or,FrustumArray:()=>Ud,GLBufferAttribute:()=>l_,GLSL1:()=>Tm,GLSL3:()=>Bl,GreaterCompare:()=>ld,GreaterDepth:()=>Ns,GreaterEqualCompare:()=>Eo,GreaterEqualDepth:()=>Ls,GreaterEqualStencilFunc:()=>mm,GreaterStencilFunc:()=>pm,GridHelper:()=>S_,Group:()=>ma,HTMLTexture:()=>kg,HalfFloatType:()=>Ai,HemisphereLight:()=>Yp,HemisphereLightHelper:()=>M_,IcosahedronGeometry:()=>cp,ImageBitmapLoader:()=>O0,ImageLoader:()=>Mn,ImageUtils:()=>_d,IncrementStencilOp:()=>am,IncrementWrapStencilOp:()=>sm,InstancedBufferAttribute:()=>ya,InstancedBufferGeometry:()=>af,InstancedInterleavedBuffer:()=>o_,InstancedMesh:()=>Dd,Int16BufferAttribute:()=>gg,Int32BufferAttribute:()=>_g,Int8BufferAttribute:()=>pg,IntType:()=>_o,InterleavedBuffer:()=>Ro,InterleavedBufferAttribute:()=>mn,Interpolant:()=>wa,InterpolateBezier:()=>Ol,InterpolateDiscrete:()=>ln,InterpolateLinear:()=>co,InterpolateSmooth:()=>Ms,InterpolationSamplingMode:()=>Am,InterpolationSamplingType:()=>wm,InvertStencilOp:()=>lm,KeepStencilOp:()=>Ar,KeyframeTrack:()=>ui,LOD:()=>Id,LatheGeometry:()=>pp,Layers:()=>Co,LessCompare:()=>sd,LessDepth:()=>Is,LessEqualCompare:()=>To,LessEqualDepth:()=>Dr,LessEqualStencilFunc:()=>dm,LessStencilFunc:()=>um,Light:()=>dr,LightProbe:()=>ef,Line:()=>ur,Line3:()=>g_,LineBasicMaterial:()=>jt,LineCurve:()=>bh,LineCurve3:()=>ip,LineDashedMaterial:()=>Vp,LineLoop:()=>Bd,LineSegments:()=>Ri,LinearFilter:()=>gt,LinearInterpolant:()=>Nh,LinearMipMapLinearFilter:()=>Xf,LinearMipMapNearestFilter:()=>Wf,LinearMipmapLinearFilter:()=>bi,LinearMipmapNearestFilter:()=>Za,LinearSRGBColorSpace:()=>un,LinearToneMapping:()=>Jl,LinearTransfer:()=>cn,Loader:()=>$t,LoaderUtils:()=>Wl,LoadingManager:()=>Oh,LoopOnce:()=>ed,LoopPingPong:()=>id,LoopRepeat:()=>td,MOUSE:()=>Ff,Material:()=>Nt,MaterialBlending:()=>Gf,MaterialLoader:()=>tf,MathUtils:()=>Km,Matrix2:()=>p_,Matrix3:()=>Xe,Matrix4:()=>He,MaxEquation:()=>Fc,Mesh:()=>wt,MeshBasicMaterial:()=>cr,MeshDepthMaterial:()=>Ph,MeshDistanceMaterial:()=>Lh,MeshLambertMaterial:()=>Bp,MeshMatcapMaterial:()=>zp,MeshNormalMaterial:()=>Fp,MeshPhongMaterial:()=>Up,MeshPhysicalMaterial:()=>Dp,MeshStandardMaterial:()=>Ih,MeshToonMaterial:()=>Op,MinEquation:()=>Oc,MirroredRepeatWrapping:()=>nn,MixOperation:()=>Kc,MultiplyBlending:()=>Dl,MultiplyOperation:()=>Sn,NearestFilter:()=>Tt,NearestMipMapLinearFilter:()=>Hf,NearestMipMapNearestFilter:()=>kf,NearestMipmapLinearFilter:()=>pa,NearestMipmapNearestFilter:()=>rh,NeutralToneMapping:()=>ih,NeverCompare:()=>nd,NeverDepth:()=>Cs,NeverStencilFunc:()=>hm,NoBlending:()=>Ei,NoColorSpace:()=>Fi,NoNormalPacking:()=>Qf,NoToneMapping:()=>mi,NormalAnimationBlendMode:()=>bo,NormalBlending:()=>Lr,NormalGAPacking:()=>tm,NormalRGPacking:()=>em,NotEqualCompare:()=>hd,NotEqualDepth:()=>Ds,NotEqualStencilFunc:()=>fm,NumberKeyframeTrack:()=>No,Object3D:()=>st,ObjectLoader:()=>D0,ObjectSpaceNormalMap:()=>ad,OctahedronGeometry:()=>Ah,OneFactor:()=>zc,OneMinusConstantAlphaFactor:()=>Jc,OneMinusConstantColorFactor:()=>Yc,OneMinusDstAlphaFactor:()=>Hc,OneMinusDstColorFactor:()=>Xc,OneMinusSrcAlphaFactor:()=>As,OneMinusSrcColorFactor:()=>Gc,OrthographicCamera:()=>An,PCFShadowMap:()=>ja,PCFSoftShadowMap:()=>Lc,PMREMGenerator:()=>ql,Path:()=>gn,PerspectiveCamera:()=>Pt,Plane:()=>er,PlaneGeometry:()=>Lo,PlaneHelper:()=>C_,PointLight:()=>Jp,PointLightHelper:()=>x_,Points:()=>zd,PointsMaterial:()=>_h,PolarGridHelper:()=>b_,PolyhedronGeometry:()=>Ea,PositionalAudio:()=>H0,PropertyBinding:()=>ut,PropertyMixer:()=>uf,QuadraticBezierCurve:()=>Th,QuadraticBezierCurve3:()=>Eh,Quaternion:()=>Xt,QuaternionKeyframeTrack:()=>Do,QuaternionLinearInterpolant:()=>jp,R11_EAC_Format:()=>ks,RED_GREEN_RGTC2_Format:()=>on,RED_RGTC1_Format:()=>lo,REVISION:()=>Of,RG11_EAC_Format:()=>sn,RGBADepthPacking:()=>Jf,RGBAFormat:()=>Ht,RGBAIntegerFormat:()=>So,RGBA_ASTC_10x10_Format:()=>io,RGBA_ASTC_10x5_Format:()=>Qs,RGBA_ASTC_10x6_Format:()=>eo,RGBA_ASTC_10x8_Format:()=>to,RGBA_ASTC_12x10_Format:()=>ro,RGBA_ASTC_12x12_Format:()=>ao,RGBA_ASTC_4x4_Format:()=>Xs,RGBA_ASTC_5x4_Format:()=>js,RGBA_ASTC_5x5_Format:()=>qs,RGBA_ASTC_6x5_Format:()=>Ys,RGBA_ASTC_6x6_Format:()=>Zs,RGBA_ASTC_8x5_Format:()=>Js,RGBA_ASTC_8x6_Format:()=>Ks,RGBA_ASTC_8x8_Format:()=>$s,RGBA_BPTC_Format:()=>no,RGBA_ETC2_EAC_Format:()=>Gs,RGBA_PVRTC_2BPPV1_Format:()=>Bs,RGBA_PVRTC_4BPPV1_Format:()=>Fs,RGBA_S3TC_DXT1_Format:()=>Ka,RGBA_S3TC_DXT3_Format:()=>$a,RGBA_S3TC_DXT5_Format:()=>Qa,RGBDepthPacking:()=>Kf,RGBFormat:()=>hh,RGBIntegerFormat:()=>jf,RGB_BPTC_SIGNED_Format:()=>so,RGB_BPTC_UNSIGNED_Format:()=>oo,RGB_ETC1_Format:()=>zs,RGB_ETC2_Format:()=>Vs,RGB_PVRTC_2BPPV1_Format:()=>Os,RGB_PVRTC_4BPPV1_Format:()=>Us,RGB_S3TC_DXT1_Format:()=>Ja,RGDepthPacking:()=>$f,RGFormat:()=>lr,RGIntegerFormat:()=>Mo,RawShaderMaterial:()=>Rh,Ray:()=>Ta,Raycaster:()=>h_,RectAreaLight:()=>Qp,RedFormat:()=>yo,RedIntegerFormat:()=>bn,ReinhardToneMapping:()=>Kl,RenderTarget:()=>dh,RenderTarget3D:()=>r_,RepeatWrapping:()=>an,ReplaceStencilOp:()=>rm,ReverseSubtractEquation:()=>Uc,RingGeometry:()=>_p,SIGNED_R11_EAC_Format:()=>Hs,SIGNED_RED_GREEN_RGTC2_Format:()=>uo,SIGNED_RED_RGTC1_Format:()=>ho,SIGNED_RG11_EAC_Format:()=>Ws,SRGBColorSpace:()=>Zt,SRGBTransfer:()=>at,Scene:()=>Ed,ShaderChunk:()=>Ze,ShaderLib:()=>fi,ShaderMaterial:()=>hi,ShadowMaterial:()=>Pp,Shape:()=>wn,ShapeGeometry:()=>xp,ShapePath:()=>P_,ShapeUtils:()=>zi,ShortType:()=>nh,Skeleton:()=>Ld,SkeletonHelper:()=>v_,SkinnedMesh:()=>Pd,Source:()=>ar,Sphere:()=>Lt,SphereGeometry:()=>Ch,Spherical:()=>c_,SphericalHarmonics3:()=>Bh,SplineCurve:()=>wh,SpotLight:()=>Zp,SpotLightHelper:()=>__,Sprite:()=>Rd,SpriteMaterial:()=>mh,SrcAlphaFactor:()=>ws,SrcAlphaSaturateFactor:()=>jc,SrcColorFactor:()=>Vc,StaticCopyUsage:()=>Mm,StaticDrawUsage:()=>dn,StaticReadUsage:()=>vm,StereoCamera:()=>B0,StreamCopyUsage:()=>bm,StreamDrawUsage:()=>_m,StreamReadUsage:()=>ym,StringKeyframeTrack:()=>Vr,SubtractEquation:()=>Dc,SubtractiveBlending:()=>Nl,TOUCH:()=>Bf,TangentSpaceNormalMap:()=>ki,TetrahedronGeometry:()=>Sp,Texture:()=>Rt,TextureLoader:()=>I0,TextureUtils:()=>F_,Timer:()=>lf,TimestampQuery:()=>Em,TorusGeometry:()=>Tp,TorusKnotGeometry:()=>wp,Triangle:()=>ir,TriangleFanDrawMode:()=>Zf,TriangleStripDrawMode:()=>Yf,TrianglesDrawMode:()=>qf,TubeGeometry:()=>Cp,UVMapping:()=>go,Uint16BufferAttribute:()=>ph,Uint32BufferAttribute:()=>fh,Uint8BufferAttribute:()=>fg,Uint8ClampedBufferAttribute:()=>mg,Uniform:()=>a_,UniformsGroup:()=>s_,UniformsLib:()=>de,UniformsUtils:()=>Np,UnsignedByteType:()=>Jt,UnsignedInt101111Type:()=>oh,UnsignedInt248Type:()=>va,UnsignedInt5999Type:()=>sh,UnsignedIntType:()=>li,UnsignedShort4444Type:()=>vo,UnsignedShort5551Type:()=>xo,UnsignedShortType:()=>_a,VSMShadowMap:()=>da,Vector2:()=>K,Vector3:()=>C,Vector4:()=>ct,VectorKeyframeTrack:()=>Uh,VideoFrameTexture:()=>Fg,VideoTexture:()=>Vd,WebGL3DRenderTarget:()=>ig,WebGLArrayRenderTarget:()=>tg,WebGLCoordinateSystem:()=>ii,WebGLCubeRenderTarget:()=>kh,WebGLRenderTarget:()=>ai,WebGLRenderer:()=>P1,WebGLUtils:()=>Sf,WebGPUCoordinateSystem:()=>Ur,WebXRController:()=>Ts,WireframeGeometry:()=>Ip,WrapAroundEnding:()=>hn,ZeroCurvatureEnding:()=>Rr,ZeroFactor:()=>Bc,ZeroSlopeEnding:()=>Ir,ZeroStencilOp:()=>im,createCanvasElement:()=>dd,error:()=>Pe,getConsoleFunction:()=>Lm,log:()=>fn,setConsoleFunction:()=>Pm,warn:()=>ue,warnOnce:()=>sr});var Of="185",Ff={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Bf={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ic=0,Pl=1,Pc=2,zf=3,Vf=0,ja=1,Lc=2,da=3,Gi=0,Wt=1,Si=2,Ei=0,Lr=1,Ll=2,Nl=3,Dl=4,Nc=5,Gf=6,tr=100,Dc=101,Uc=102,Oc=103,Fc=104,Bc=200,zc=201,Vc=202,Gc=203,ws=204,As=205,kc=206,Hc=207,Wc=208,Xc=209,jc=210,qc=211,Yc=212,Zc=213,Jc=214,Cs=0,Rs=1,Is=2,Dr=3,Ps=4,Ls=5,Ns=6,Ds=7,Sn=0,Kc=1,$c=2,mi=0,Jl=1,Kl=2,$l=3,Ql=4,eh=5,th=6,ih=7,Ul="attached",Qc="detached",go=300,wi=301,or=302,qa=303,Ya=304,ba=306,an=1e3,Kt=1001,nn=1002,Tt=1003,rh=1004,kf=1004,pa=1005,Hf=1005,gt=1006,Za=1007,Wf=1007,bi=1008,Xf=1008,Jt=1009,ah=1010,nh=1011,_a=1012,_o=1013,li=1014,kt=1015,Ai=1016,vo=1017,xo=1018,va=1020,sh=35902,oh=35899,lh=1021,hh=1022,Ht=1023,Ci=1026,rr=1027,yo=1028,bn=1029,lr=1030,Mo=1031,jf=1032,So=1033,Ja=33776,Ka=33777,$a=33778,Qa=33779,Us=35840,Os=35841,Fs=35842,Bs=35843,zs=36196,Vs=37492,Gs=37496,ks=37488,Hs=37489,sn=37490,Ws=37491,Xs=37808,js=37809,qs=37810,Ys=37811,Zs=37812,Js=37813,Ks=37814,$s=37815,Qs=37816,eo=37817,to=37818,io=37819,ro=37820,ao=37821,no=36492,so=36494,oo=36495,lo=36283,ho=36284,on=36285,uo=36286,ed=2200,td=2201,id=2202,ln=2300,co=2301,Ms=2302,Ol=2303,Rr=2400,Ir=2401,hn=2402,bo=2500,uh=2501,qf=0,Yf=1,Zf=2,rd=3200,Jf=3201,Kf=3202,$f=3203,ki=0,ad=1,Fi="",Zt="srgb",un="srgb-linear",cn="linear",at="srgb",Qf="",em="rg",tm="ga",im=0,Ar=7680,rm=7681,am=7682,nm=7683,sm=34055,om=34056,lm=5386,hm=512,um=513,cm=514,dm=515,pm=516,fm=517,mm=518,Fl=519,nd=512,sd=513,od=514,To=515,ld=516,hd=517,Eo=518,ud=519,dn=35044,gm=35048,_m=35040,vm=35045,xm=35049,ym=35041,Mm=35046,Sm=35050,bm=35042,Tm="100",Bl="300 es",ii=2e3,Ur=2001,Em={COMPUTE:"compute",RENDER:"render"},wm={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},Am={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},Cm={TEXTURE_COMPARE:"depthTextureCompare"};function Rm(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var Im={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function fa(e,t){return new Im[e](t)}function cd(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function pn(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function dd(){let e=pn("canvas");return e.style.display="block",e}var $h={},hr=null;function Pm(e){hr=e}function Lm(){return hr}function fn(...e){let t="THREE."+e.shift();hr?hr("log",t,...e):console.log(t,...e)}function pd(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let i=e[1];i&&i.isStackTrace?e[0]+=" "+i.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function ue(...e){e=pd(e);let t="THREE."+e.shift();if(hr)hr("warn",t,...e);else{let i=e[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...e)}}function Pe(...e){e=pd(e);let t="THREE."+e.shift();if(hr)hr("error",t,...e);else{let i=e[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...e)}}function sr(...e){let t=e.join(" ");t in $h||($h[t]=!0,ue(...e))}function Nm(e,t,i){return new Promise(function(r,a){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,i);break;default:r()}}setTimeout(n,i)})}var Dm={[Cs]:Rs,[Is]:Ns,[Ps]:Ds,[Dr]:Ls,[Rs]:Cs,[Ns]:Is,[Ds]:Ps,[Ls]:Dr},gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,n=r.length;a<n;a++)r[a].call(this,e);e.target=null}}},Dt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qh=1234567,Nr=Math.PI/180,xa=180/Math.PI;function ri(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Dt[e&255]+Dt[e>>8&255]+Dt[e>>16&255]+Dt[e>>24&255]+"-"+Dt[t&255]+Dt[t>>8&255]+"-"+Dt[t>>16&15|64]+Dt[t>>24&255]+"-"+Dt[i&63|128]+Dt[i>>8&255]+"-"+Dt[i>>16&255]+Dt[i>>24&255]+Dt[r&255]+Dt[r>>8&255]+Dt[r>>16&255]+Dt[r>>24&255]).toLowerCase()}function Ve(e,t,i){return Math.max(t,Math.min(i,e))}function ch(e,t){return(e%t+t)%t}function Um(e,t,i,r,a){return r+(e-t)*(a-r)/(i-t)}function Om(e,t,i){return e!==t?(i-e)/(t-e):0}function en(e,t,i){return(1-i)*e+i*t}function Fm(e,t,i,r){return en(e,t,1-Math.exp(-i*r))}function Bm(e,t=1){return t-Math.abs(ch(e,t*2)-t)}function zm(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*(3-2*e))}function Vm(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*e*(e*(e*6-15)+10))}function Gm(e,t){return e+Math.floor(Math.random()*(t-e+1))}function km(e,t){return e+Math.random()*(t-e)}function Hm(e){return e*(.5-Math.random())}function Wm(e){e!==void 0&&(Qh=e);let t=Qh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Xm(e){return e*Nr}function jm(e){return e*xa}function qm(e){return(e&e-1)===0&&e!==0}function Ym(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function Zm(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function Jm(e,t,i,r,a){let n=Math.cos,s=Math.sin,o=n(i/2),l=s(i/2),h=n((t+r)/2),u=s((t+r)/2),d=n((t-r)/2),c=s((t-r)/2),p=n((r-t)/2),g=s((r-t)/2);switch(a){case"XYX":e.set(o*u,l*d,l*c,o*h);break;case"YZY":e.set(l*c,o*u,l*d,o*h);break;case"ZXZ":e.set(l*d,l*c,o*u,o*h);break;case"XZX":e.set(o*u,l*g,l*p,o*h);break;case"YXY":e.set(l*p,o*u,l*g,o*h);break;case"ZYZ":e.set(l*g,l*p,o*u,o*h);break;default:ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function Gt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function qe(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Km={DEG2RAD:Nr,RAD2DEG:xa,generateUUID:ri,clamp:Ve,euclideanModulo:ch,mapLinear:Um,inverseLerp:Om,lerp:en,damp:Fm,pingpong:Bm,smoothstep:zm,smootherstep:Vm,randInt:Gm,randFloat:km,randFloatSpread:Hm,seededRandom:Wm,degToRad:Xm,radToDeg:jm,isPowerOfTwo:qm,ceilPowerOfTwo:Ym,floorPowerOfTwo:Zm,setQuaternionFromProperEuler:Jm,normalize:qe,denormalize:Gt},K=class fd{static{fd.prototype.isVector2=!0}constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,r=this.y,a=t.elements;return this.x=a[0]*i+a[3]*r+a[6],this.y=a[1]*i+a[4]*r+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Ve(this.x,t.x,i.x),this.y=Ve(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=Ve(this.x,t,i),this.y=Ve(this.y,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Ve(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(Ve(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let r=Math.cos(i),a=Math.sin(i),n=this.x-t.x,s=this.y-t.y;return this.x=n*r-s*a+t.x,this.y=n*a+s*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,n,s){let o=i[r+0],l=i[r+1],h=i[r+2],u=i[r+3],d=a[n+0],c=a[n+1],p=a[n+2],g=a[n+3];if(u!==g||o!==d||l!==c||h!==p){let _=o*d+l*c+h*p+u*g;_<0&&(d=-d,c=-c,p=-p,g=-g,_=-_);let m=1-s;if(_<.9995){let f=Math.acos(_),S=Math.sin(f);m=Math.sin(m*f)/S,s=Math.sin(s*f)/S,o=o*m+d*s,l=l*m+c*s,h=h*m+p*s,u=u*m+g*s}else{o=o*m+d*s,l=l*m+c*s,h=h*m+p*s,u=u*m+g*s;let f=1/Math.sqrt(o*o+l*l+h*h+u*u);o*=f,l*=f,h*=f,u*=f}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,a,n){let s=i[r],o=i[r+1],l=i[r+2],h=i[r+3],u=a[n],d=a[n+1],c=a[n+2],p=a[n+3];return e[t]=s*p+h*u+o*c-l*d,e[t+1]=o*p+h*d+l*u-s*c,e[t+2]=l*p+h*c+s*d-o*u,e[t+3]=h*p-s*u-o*d-l*c,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,n=e._order,s=Math.cos,o=Math.sin,l=s(i/2),h=s(r/2),u=s(a/2),d=o(i/2),c=o(r/2),p=o(a/2);switch(n){case"XYZ":this._x=d*h*u+l*c*p,this._y=l*c*u-d*h*p,this._z=l*h*p+d*c*u,this._w=l*h*u-d*c*p;break;case"YXZ":this._x=d*h*u+l*c*p,this._y=l*c*u-d*h*p,this._z=l*h*p-d*c*u,this._w=l*h*u+d*c*p;break;case"ZXY":this._x=d*h*u-l*c*p,this._y=l*c*u+d*h*p,this._z=l*h*p+d*c*u,this._w=l*h*u-d*c*p;break;case"ZYX":this._x=d*h*u-l*c*p,this._y=l*c*u+d*h*p,this._z=l*h*p-d*c*u,this._w=l*h*u+d*c*p;break;case"YZX":this._x=d*h*u+l*c*p,this._y=l*c*u+d*h*p,this._z=l*h*p-d*c*u,this._w=l*h*u-d*c*p;break;case"XZY":this._x=d*h*u-l*c*p,this._y=l*c*u-d*h*p,this._z=l*h*p+d*c*u,this._w=l*h*u+d*c*p;break;default:ue("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],h=t[6],u=t[10],d=i+s+u;if(d>0){let c=.5/Math.sqrt(d+1);this._w=.25/c,this._x=(h-o)*c,this._y=(a-l)*c,this._z=(n-r)*c}else if(i>s&&i>u){let c=2*Math.sqrt(1+i-s-u);this._w=(h-o)/c,this._x=.25*c,this._y=(r+n)/c,this._z=(a+l)/c}else if(s>u){let c=2*Math.sqrt(1+s-i-u);this._w=(a-l)/c,this._x=(r+n)/c,this._y=.25*c,this._z=(o+h)/c}else{let c=2*Math.sqrt(1+u-i-s);this._w=(n-r)/c,this._x=(a+l)/c,this._y=(o+h)/c,this._z=.25*c}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ve(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=t._x,o=t._y,l=t._z,h=t._w;return this._x=i*h+n*s+r*l-a*o,this._y=r*h+n*o+a*s-i*l,this._z=a*h+n*l+i*o-r*s,this._w=n*h-i*s-r*o-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=this.dot(e);s<0&&(i=-i,r=-r,a=-a,n=-n,s=-s);let o=1-t;if(s<.9995){let l=Math.acos(s),h=Math.sin(l);o=Math.sin(o*l)/h,t=Math.sin(t*l)/h,this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class md{static{md.prototype.isVector3=!0}constructor(t=0,i=0,r=0){this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(eu.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(eu.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[3]*r+n[6]*a,this.y=n[1]*i+n[4]*r+n[7]*a,this.z=n[2]*i+n[5]*r+n[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=t.elements,s=1/(n[3]*i+n[7]*r+n[11]*a+n[15]);return this.x=(n[0]*i+n[4]*r+n[8]*a+n[12])*s,this.y=(n[1]*i+n[5]*r+n[9]*a+n[13])*s,this.z=(n[2]*i+n[6]*r+n[10]*a+n[14])*s,this}applyQuaternion(t){let i=this.x,r=this.y,a=this.z,n=t.x,s=t.y,o=t.z,l=t.w,h=2*(s*a-o*r),u=2*(o*i-n*a),d=2*(n*r-s*i);return this.x=i+l*h+s*d-o*u,this.y=r+l*u+o*h-n*d,this.z=a+l*d+n*u-s*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[4]*r+n[8]*a,this.y=n[1]*i+n[5]*r+n[9]*a,this.z=n[2]*i+n[6]*r+n[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Ve(this.x,t.x,i.x),this.y=Ve(this.y,t.y,i.y),this.z=Ve(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=Ve(this.x,t,i),this.y=Ve(this.y,t,i),this.z=Ve(this.z,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Ve(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let r=t.x,a=t.y,n=t.z,s=i.x,o=i.y,l=i.z;return this.x=a*l-n*o,this.y=n*s-r*l,this.z=r*o-a*s,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return Go.copy(this).projectOnVector(t),this.sub(Go)}reflect(t){return this.sub(Go.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(Ve(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y,a=this.z-t.z;return i*i+r*r+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){let a=Math.sin(i)*t;return this.x=a*Math.sin(r),this.y=Math.cos(i)*t,this.z=a*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=a,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Go=new C,eu=new Xt,Xe=class gd{static{gd.prototype.isMatrix3=!0}constructor(t,i,r,a,n,s,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,h)}set(t,i,r,a,n,s,o,l,h){let u=this.elements;return u[0]=t,u[1]=a,u[2]=o,u[3]=i,u[4]=n,u[5]=l,u[6]=r,u[7]=s,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[3],l=r[6],h=r[1],u=r[4],d=r[7],c=r[2],p=r[5],g=r[8],_=a[0],m=a[3],f=a[6],S=a[1],M=a[4],x=a[7],w=a[2],A=a[5],R=a[8];return n[0]=s*_+o*S+l*w,n[3]=s*m+o*M+l*A,n[6]=s*f+o*x+l*R,n[1]=h*_+u*S+d*w,n[4]=h*m+u*M+d*A,n[7]=h*f+u*x+d*R,n[2]=c*_+p*S+g*w,n[5]=c*m+p*M+g*A,n[8]=c*f+p*x+g*R,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],u=t[8];return i*s*u-i*o*h-r*n*u+r*o*l+a*n*h-a*s*l}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],u=t[8],d=u*s-o*h,c=o*l-u*n,p=h*n-s*l,g=i*d+r*c+a*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=d*_,t[1]=(a*h-u*r)*_,t[2]=(o*r-a*s)*_,t[3]=c*_,t[4]=(u*i-a*l)*_,t[5]=(a*n-o*i)*_,t[6]=p*_,t[7]=(r*l-h*i)*_,t[8]=(s*i-r*n)*_,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,a,n,s,o){let l=Math.cos(n),h=Math.sin(n);return this.set(r*l,r*h,-r*(l*s+h*o)+s+t,-a*h,a*l,-a*(-h*s+l*o)+o+i,0,0,1),this}scale(t,i){return sr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ko.makeScale(t,i)),this}rotate(t){return sr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ko.makeRotation(-t)),this}translate(t,i){return sr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ko.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<9;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ko=new Xe,tu=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),iu=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $m(){let e={enabled:!0,workingColorSpace:un,spaces:{},convert:function(a,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer===at&&(a.r=Vi(a.r),a.g=Vi(a.g),a.b=Vi(a.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===at&&(a.r=ga(a.r),a.g=ga(a.g),a.b=ga(a.b))),a},workingToColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},colorSpaceToWorking:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Fi?cn:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,s){return a.copy(this.spaces[n].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,n){return sr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(a,n)},toWorkingColorSpace:function(a,n){return sr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(a,n)}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[un]:{primaries:t,whitePoint:r,transfer:cn,toXYZ:tu,fromXYZ:iu,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:t,whitePoint:r,transfer:at,toXYZ:tu,fromXYZ:iu,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),e}var Qe=$m();function Vi(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function ga(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Hr,_d=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Hr===void 0&&(Hr=pn("canvas")),Hr.width=e.width,Hr.height=e.height;let r=Hr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Hr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=pn("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=Vi(a[n]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Vi(t[i]/255)*255):t[i]=Vi(t[i]);return{data:t,width:e.width,height:e.height}}else return ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Qm=0,ar=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=ri(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,s=r.length;n<s;n++)r[n].isDataTexture?a.push(Ho(r[n].image)):a.push(Ho(r[n]))}else a=Ho(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function Ho(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?_d.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(ue("Texture: Unable to serialize Texture."),{})}var eg=0,Wo=new C,Rt=class Ss extends gi{constructor(t=Ss.DEFAULT_IMAGE,i=Ss.DEFAULT_MAPPING,r=Kt,a=Kt,n=gt,s=bi,o=Ht,l=Jt,h=Ss.DEFAULT_ANISOTROPY,u=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=ri(),this.name="",this.source=new ar(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new K(0,0),this.repeat=new K(1,1),this.center=new K(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Wo).x}get height(){return this.source.getSize(Wo).y}get depth(){return this.source.getSize(Wo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){ue(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];if(a===void 0){ue(`Texture.setValues(): property '${i}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==go)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case an:t.x=t.x-Math.floor(t.x);break;case Kt:t.x=t.x<0?0:1;break;case nn:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case an:t.y=t.y-Math.floor(t.y);break;case Kt:t.y=t.y<0?0:1;break;case nn:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Rt.DEFAULT_IMAGE=null;Rt.DEFAULT_MAPPING=go;Rt.DEFAULT_ANISOTROPY=1;var ct=class vd{static{vd.prototype.isVector4=!0}constructor(t=0,i=0,r=0,a=1){this.x=t,this.y=i,this.z=r,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,a){return this.x=t,this.y=i,this.z=r,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=this.w,s=t.elements;return this.x=s[0]*i+s[4]*r+s[8]*a+s[12]*n,this.y=s[1]*i+s[5]*r+s[9]*a+s[13]*n,this.z=s[2]*i+s[6]*r+s[10]*a+s[14]*n,this.w=s[3]*i+s[7]*r+s[11]*a+s[15]*n,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,a,n,s=t.elements,o=s[0],l=s[4],h=s[8],u=s[1],d=s[5],c=s[9],p=s[2],g=s[6],_=s[10];if(Math.abs(l-u)<.01&&Math.abs(h-p)<.01&&Math.abs(c-g)<.01){if(Math.abs(l+u)<.1&&Math.abs(h+p)<.1&&Math.abs(c+g)<.1&&Math.abs(o+d+_-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let f=(o+1)/2,S=(d+1)/2,M=(_+1)/2,x=(l+u)/4,w=(h+p)/4,A=(c+g)/4;return f>S&&f>M?f<.01?(r=0,a=.707106781,n=.707106781):(r=Math.sqrt(f),a=x/r,n=w/r):S>M?S<.01?(r=.707106781,a=0,n=.707106781):(a=Math.sqrt(S),r=x/a,n=A/a):M<.01?(r=.707106781,a=.707106781,n=0):(n=Math.sqrt(M),r=w/n,a=A/n),this.set(r,a,n,i),this}let m=Math.sqrt((g-c)*(g-c)+(h-p)*(h-p)+(u-l)*(u-l));return Math.abs(m)<.001&&(m=1),this.x=(g-c)/m,this.y=(h-p)/m,this.z=(u-l)/m,this.w=Math.acos((o+d+_-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Ve(this.x,t.x,i.x),this.y=Ve(this.y,t.y,i.y),this.z=Ve(this.z,t.z,i.z),this.w=Ve(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=Ve(this.x,t,i),this.y=Ve(this.y,t,i),this.z=Ve(this.z,t,i),this.w=Ve(this.w,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Ve(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dh=class extends gi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t),this.textures=[];let r={width:e,height:t,depth:i.depth},a=new Rt(r),n=i.count;for(let s=0;s<n;s++)this.textures[s]=a.clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:gt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new ar(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ai=class extends dh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},wo=class extends Rt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=Kt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},tg=class extends ai{constructor(e=1,t=1,i=1,r={}){super(e,t,r),this.isWebGLArrayRenderTarget=!0,this.depth=i,this.texture=new wo(null,e,t,i),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},Ao=class extends Rt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=Kt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ig=class extends ai{constructor(e=1,t=1,i=1,r={}){super(e,t,r),this.isWebGL3DRenderTarget=!0,this.depth=i,this.texture=new Ao(null,e,t,i),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},He=class zl{static{zl.prototype.isMatrix4=!0}constructor(t,i,r,a,n,s,o,l,h,u,d,c,p,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,h,u,d,c,p,g,_,m)}set(t,i,r,a,n,s,o,l,h,u,d,c,p,g,_,m){let f=this.elements;return f[0]=t,f[4]=i,f[8]=r,f[12]=a,f[1]=n,f[5]=s,f[9]=o,f[13]=l,f[2]=h,f[6]=u,f[10]=d,f[14]=c,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zl().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let i=this.elements,r=t.elements,a=1/Wr.setFromMatrixColumn(t,0).length(),n=1/Wr.setFromMatrixColumn(t,1).length(),s=1/Wr.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,n=t.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(a),h=Math.sin(a),u=Math.cos(n),d=Math.sin(n);if(t.order==="XYZ"){let c=s*u,p=s*d,g=o*u,_=o*d;i[0]=l*u,i[4]=-l*d,i[8]=h,i[1]=p+g*h,i[5]=c-_*h,i[9]=-o*l,i[2]=_-c*h,i[6]=g+p*h,i[10]=s*l}else if(t.order==="YXZ"){let c=l*u,p=l*d,g=h*u,_=h*d;i[0]=c+_*o,i[4]=g*o-p,i[8]=s*h,i[1]=s*d,i[5]=s*u,i[9]=-o,i[2]=p*o-g,i[6]=_+c*o,i[10]=s*l}else if(t.order==="ZXY"){let c=l*u,p=l*d,g=h*u,_=h*d;i[0]=c-_*o,i[4]=-s*d,i[8]=g+p*o,i[1]=p+g*o,i[5]=s*u,i[9]=_-c*o,i[2]=-s*h,i[6]=o,i[10]=s*l}else if(t.order==="ZYX"){let c=s*u,p=s*d,g=o*u,_=o*d;i[0]=l*u,i[4]=g*h-p,i[8]=c*h+_,i[1]=l*d,i[5]=_*h+c,i[9]=p*h-g,i[2]=-h,i[6]=o*l,i[10]=s*l}else if(t.order==="YZX"){let c=s*l,p=s*h,g=o*l,_=o*h;i[0]=l*u,i[4]=_-c*d,i[8]=g*d+p,i[1]=d,i[5]=s*u,i[9]=-o*u,i[2]=-h*u,i[6]=p*d+g,i[10]=c-_*d}else if(t.order==="XZY"){let c=s*l,p=s*h,g=o*l,_=o*h;i[0]=l*u,i[4]=-d,i[8]=h*u,i[1]=c*d+_,i[5]=s*u,i[9]=p*d-g,i[2]=g*d-p,i[6]=o*u,i[10]=_*d+c}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rg,t,ag)}lookAt(t,i,r){let a=this.elements;return ei.subVectors(t,i),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),qi.crossVectors(r,ei),qi.lengthSq()===0&&(Math.abs(r.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),qi.crossVectors(r,ei)),qi.normalize(),In.crossVectors(ei,qi),a[0]=qi.x,a[4]=In.x,a[8]=ei.x,a[1]=qi.y,a[5]=In.y,a[9]=ei.y,a[2]=qi.z,a[6]=In.z,a[10]=ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[4],l=r[8],h=r[12],u=r[1],d=r[5],c=r[9],p=r[13],g=r[2],_=r[6],m=r[10],f=r[14],S=r[3],M=r[7],x=r[11],w=r[15],A=a[0],R=a[4],v=a[8],T=a[12],N=a[1],I=a[5],F=a[9],X=a[13],G=a[2],k=a[6],j=a[10],z=a[14],Q=a[3],ie=a[7],re=a[11],_e=a[15];return n[0]=s*A+o*N+l*G+h*Q,n[4]=s*R+o*I+l*k+h*ie,n[8]=s*v+o*F+l*j+h*re,n[12]=s*T+o*X+l*z+h*_e,n[1]=u*A+d*N+c*G+p*Q,n[5]=u*R+d*I+c*k+p*ie,n[9]=u*v+d*F+c*j+p*re,n[13]=u*T+d*X+c*z+p*_e,n[2]=g*A+_*N+m*G+f*Q,n[6]=g*R+_*I+m*k+f*ie,n[10]=g*v+_*F+m*j+f*re,n[14]=g*T+_*X+m*z+f*_e,n[3]=S*A+M*N+x*G+w*Q,n[7]=S*R+M*I+x*k+w*ie,n[11]=S*v+M*F+x*j+w*re,n[15]=S*T+M*X+x*z+w*_e,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[12],s=t[1],o=t[5],l=t[9],h=t[13],u=t[2],d=t[6],c=t[10],p=t[14],g=t[3],_=t[7],m=t[11],f=t[15],S=l*p-h*c,M=o*p-h*d,x=o*c-l*d,w=s*p-h*u,A=s*c-l*u,R=s*d-o*u;return i*(_*S-m*M+f*x)-r*(g*S-m*w+f*A)+a*(g*M-_*w+f*R)-n*(g*x-_*A+m*R)}determinantAffine(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],h=t[6],u=t[10];return i*(s*u-o*h)-r*(n*u-o*l)+a*(n*h-s*l)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],u=t[8],d=t[9],c=t[10],p=t[11],g=t[12],_=t[13],m=t[14],f=t[15],S=i*o-r*s,M=i*l-a*s,x=i*h-n*s,w=r*l-a*o,A=r*h-n*o,R=a*h-n*l,v=u*_-d*g,T=u*m-c*g,N=u*f-p*g,I=d*m-c*_,F=d*f-p*_,X=c*f-p*m,G=S*X-M*F+x*I+w*N-A*T+R*v;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/G;return t[0]=(o*X-l*F+h*I)*k,t[1]=(a*F-r*X-n*I)*k,t[2]=(_*R-m*A+f*w)*k,t[3]=(c*A-d*R-p*w)*k,t[4]=(l*N-s*X-h*T)*k,t[5]=(i*X-a*N+n*T)*k,t[6]=(m*x-g*R-f*M)*k,t[7]=(u*R-c*x+p*M)*k,t[8]=(s*F-o*N+h*v)*k,t[9]=(r*N-i*F-n*v)*k,t[10]=(g*A-_*x+f*S)*k,t[11]=(d*x-u*A-p*S)*k,t[12]=(o*T-s*I-l*v)*k,t[13]=(i*I-r*T+a*v)*k,t[14]=(_*M-g*w-m*S)*k,t[15]=(u*w-d*M+c*S)*k,this}scale(t){let i=this.elements,r=t.x,a=t.y,n=t.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,s=t.x,o=t.y,l=t.z,h=n*s,u=n*o;return this.set(h*s+r,h*o-a*l,h*l+a*o,0,h*o+a*l,u*o+r,u*l-a*s,0,h*l-a*o,u*l+a*s,n*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,n,s){return this.set(1,r,n,0,t,1,s,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,n=i._x,s=i._y,o=i._z,l=i._w,h=n+n,u=s+s,d=o+o,c=n*h,p=n*u,g=n*d,_=s*u,m=s*d,f=o*d,S=l*h,M=l*u,x=l*d,w=r.x,A=r.y,R=r.z;return a[0]=(1-(_+f))*w,a[1]=(p+x)*w,a[2]=(g-M)*w,a[3]=0,a[4]=(p-x)*A,a[5]=(1-(c+f))*A,a[6]=(m+S)*A,a[7]=0,a[8]=(g+M)*R,a[9]=(m-S)*R,a[10]=(1-(c+_))*R,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];let n=this.determinantAffine();if(n===0)return r.set(1,1,1),i.identity(),this;let s=Wr.set(a[0],a[1],a[2]).length(),o=Wr.set(a[4],a[5],a[6]).length(),l=Wr.set(a[8],a[9],a[10]).length();n<0&&(s=-s),ci.copy(this);let h=1/s,u=1/o,d=1/l;return ci.elements[0]*=h,ci.elements[1]*=h,ci.elements[2]*=h,ci.elements[4]*=u,ci.elements[5]*=u,ci.elements[6]*=u,ci.elements[8]*=d,ci.elements[9]*=d,ci.elements[10]*=d,i.setFromRotationMatrix(ci),r.x=s,r.y=o,r.z=l,this}makePerspective(t,i,r,a,n,s,o=ii,l=!1){let h=this.elements,u=2*n/(i-t),d=2*n/(r-a),c=(i+t)/(i-t),p=(r+a)/(r-a),g,_;if(l)g=n/(s-n),_=s*n/(s-n);else if(o===ii)g=-(s+n)/(s-n),_=-2*s*n/(s-n);else if(o===Ur)g=-s/(s-n),_=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=c,h[12]=0,h[1]=0,h[5]=d,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=g,h[14]=_,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,i,r,a,n,s,o=ii,l=!1){let h=this.elements,u=2/(i-t),d=2/(r-a),c=-(i+t)/(i-t),p=-(r+a)/(r-a),g,_;if(l)g=1/(s-n),_=s/(s-n);else if(o===ii)g=-2/(s-n),_=-(s+n)/(s-n);else if(o===Ur)g=-1/(s-n),_=-n/(s-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=0,h[12]=c,h[1]=0,h[5]=d,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=g,h[14]=_,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},Wr=new C,ci=new He,rg=new C(0,0,0),ag=new C(1,1,1),qi=new C,In=new C,ei=new C,ru=new He,au=new Xt,Hi=class xd{constructor(t=0,i=0,r=0,a=xd.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,n=a[0],s=a[4],o=a[8],l=a[1],h=a[5],u=a[9],d=a[2],c=a[6],p=a[10];switch(i){case"XYZ":this._y=Math.asin(Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(c,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,n),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-Ve(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(c,p),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(Ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-d,n)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ve(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(c,h),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-u,p),this._y=0);break;default:ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return ru.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ru,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return au.setFromEuler(this),this.setFromQuaternion(au,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hi.DEFAULT_ORDER="XYZ";var Co=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ng=0,nu=new C,Xr=new Xt,Pi=new He,Pn=new C,Ra=new C,sg=new C,og=new Xt,su=new C(1,0,0),ou=new C(0,1,0),lu=new C(0,0,1),hu={type:"added"},lg={type:"removed"},jr={type:"childadded",child:null},Xo={type:"childremoved",child:null},st=class bs extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=bs.DEFAULT_UP.clone();let t=new C,i=new Hi,r=new Xt,a=new C(1,1,1);function n(){r.setFromEuler(i,!1)}function s(){i.setFromQuaternion(r,void 0,!1)}i._onChange(n),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new He},normalMatrix:{value:new Xe}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=bs.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=bs.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Xr.setFromAxisAngle(t,i),this.quaternion.multiply(Xr),this}rotateOnWorldAxis(t,i){return Xr.setFromAxisAngle(t,i),this.quaternion.premultiply(Xr),this}rotateX(t){return this.rotateOnAxis(su,t)}rotateY(t){return this.rotateOnAxis(ou,t)}rotateZ(t){return this.rotateOnAxis(lu,t)}translateOnAxis(t,i){return nu.copy(t).applyQuaternion(this.quaternion),this.position.add(nu.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(su,t)}translateY(t){return this.translateOnAxis(ou,t)}translateZ(t){return this.translateOnAxis(lu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?Pn.copy(t):Pn.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),Ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(Ra,Pn,this.up):Pi.lookAt(Pn,Ra,this.up),this.quaternion.setFromRotationMatrix(Pi),a&&(Pi.extractRotation(a.matrixWorld),Xr.setFromRotationMatrix(Pi),this.quaternion.premultiply(Xr.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Pe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hu),jr.child=t,this.dispatchEvent(jr),jr.child=null):Pe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(lg),Xo.child=t,this.dispatchEvent(Xo),Xo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hu),jr.child=t,this.dispatchEvent(jr),jr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(t,i);if(n!==void 0)return n}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,t,sg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,og,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,r=t.y,a=t.z,n=this.matrix.elements;n[12]+=i-n[0]*i-n[4]*r-n[8]*a,n[13]+=r-n[1]*i-n[5]*r-n[9]*a,n[14]+=a-n[2]*i-n[6]*r-n[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i,r=!1){let a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0,r)}}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),this.static!==!1&&(a.static=this.static),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let d=l[h];n(t.shapes,d)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(n(t.materials,this.material[l]));a.material=o}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(t.animations,l))}}if(i){let o=s(t.geometries),l=s(t.materials),h=s(t.textures),u=s(t.images),d=s(t.shapes),c=s(t.skeletons),p=s(t.animations),g=s(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),h.length>0&&(r.textures=h),u.length>0&&(r.images=u),d.length>0&&(r.shapes=d),c.length>0&&(r.skeletons=c),p.length>0&&(r.animations=p),g.length>0&&(r.nodes=g)}return r.object=a,r;function s(o){let l=[];for(let h in o){let u=o[h];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}};st.DEFAULT_UP=new C(0,1,0);st.DEFAULT_MATRIX_AUTO_UPDATE=!0;st.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ma=class extends st{constructor(){super(),this.isGroup=!0,this.type="Group"}},hg={type:"move"},Ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ma,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ma,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ma,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,n=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let g of e.hand.values()){let _=t.getJointPose(g,i),m=this._getHandJoint(l,g);_!==null&&(m.matrix.fromArray(_.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=_.radius),m.visible=_!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),c=.02,p=.005;l.inputState.pinching&&d>c+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=c-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(hg)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ma;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},yd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},Ln={h:0,s:0,l:0};function jo(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var ve=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,Qe.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Qe.workingColorSpace){if(e=ch(e,1),t=Ve(t,0,1),i=Ve(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,n=2*i-a;this.r=jo(n,a,e+1/3),this.g=jo(n,a,e),this.b=jo(n,a,e-1/3)}return Qe.colorSpaceToWorking(this,r),this}setStyle(e,t=Zt){function i(a){a!==void 0&&parseFloat(a)<1&&ue("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=r[1],s=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:ue("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){let i=yd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}copyLinearToSRGB(e){return this.r=ga(e.r),this.g=ga(e.g),this.b=ga(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return Qe.workingToColorSpace(Ut.copy(this),e),Math.round(Ve(Ut.r*255,0,255))*65536+Math.round(Ve(Ut.g*255,0,255))*256+Math.round(Ve(Ut.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(Ut.copy(this),t);let i=Ut.r,r=Ut.g,a=Ut.b,n=Math.max(i,r,a),s=Math.min(i,r,a),o,l,h=(s+n)/2;if(s===n)o=0,l=0;else{let u=n-s;switch(l=h<=.5?u/(n+s):u/(2-n-s),n){case i:o=(r-a)/u+(r<a?6:0);break;case r:o=(a-i)/u+2;break;case a:o=(i-r)/u+4;break}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(Ut.copy(this),t),e.r=Ut.r,e.g=Ut.g,e.b=Ut.b,e}getStyle(e=Zt){Qe.workingToColorSpace(Ut.copy(this),e);let t=Ut.r,i=Ut.g,r=Ut.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(Ln);let i=en(Yi.h,Ln.h,t),r=en(Yi.s,Ln.s,t),a=en(Yi.l,Ln.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ut=new ve;ve.NAMES=yd;var Md=class Sd{constructor(t,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new ve(t),this.density=i}clone(){return new Sd(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},bd=class Td{constructor(t,i=1,r=1e3){this.isFog=!0,this.name="",this.color=new ve(t),this.near=i,this.far=r}clone(){return new Td(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ed=class extends st{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hi,this.environmentIntensity=1,this.environmentRotation=new Hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},di=new C,Li=new C,qo=new C,Ni=new C,qr=new C,Yr=new C,uu=new C,Yo=new C,Zo=new C,Jo=new C,Ko=new ct,$o=new ct,Qo=new ct,ir=class ua{constructor(t=new C,i=new C,r=new C){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),di.subVectors(t,i),a.cross(di);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,i,r,a,n){di.subVectors(a,i),Li.subVectors(r,i),qo.subVectors(t,i);let s=di.dot(di),o=di.dot(Li),l=di.dot(qo),h=Li.dot(Li),u=Li.dot(qo),d=s*h-o*o;if(d===0)return n.set(0,0,0),null;let c=1/d,p=(h*l-o*u)*c,g=(s*u-o*l)*c;return n.set(1-p-g,g,p)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(t,i,r,a,n,s,o,l){return this.getBarycoord(t,i,r,a,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,Ni.x),l.addScaledVector(s,Ni.y),l.addScaledVector(o,Ni.z),l)}static getInterpolatedAttribute(t,i,r,a,n,s){return Ko.setScalar(0),$o.setScalar(0),Qo.setScalar(0),Ko.fromBufferAttribute(t,i),$o.fromBufferAttribute(t,r),Qo.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(Ko,n.x),s.addScaledVector($o,n.y),s.addScaledVector(Qo,n.z),s}static isFrontFacing(t,i,r,a){return di.subVectors(r,i),Li.subVectors(t,i),di.cross(Li).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),di.cross(Li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ua.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return ua.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,n){return ua.getInterpolation(t,this.a,this.b,this.c,i,r,a,n)}containsPoint(t){return ua.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ua.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,n=this.c,s,o;qr.subVectors(a,r),Yr.subVectors(n,r),Yo.subVectors(t,r);let l=qr.dot(Yo),h=Yr.dot(Yo);if(l<=0&&h<=0)return i.copy(r);Zo.subVectors(t,a);let u=qr.dot(Zo),d=Yr.dot(Zo);if(u>=0&&d<=u)return i.copy(a);let c=l*d-u*h;if(c<=0&&l>=0&&u<=0)return s=l/(l-u),i.copy(r).addScaledVector(qr,s);Jo.subVectors(t,n);let p=qr.dot(Jo),g=Yr.dot(Jo);if(g>=0&&p<=g)return i.copy(n);let _=p*h-l*g;if(_<=0&&h>=0&&g<=0)return o=h/(h-g),i.copy(r).addScaledVector(Yr,o);let m=u*g-p*d;if(m<=0&&d-u>=0&&p-g>=0)return uu.subVectors(n,a),o=(d-u)/(d-u+(p-g)),i.copy(a).addScaledVector(uu,o);let f=1/(m+_+c);return s=_*f,o=c*f,i.copy(r).addScaledVector(qr,s).addScaledVector(Yr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ft=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,pi):pi.fromBufferAttribute(a,n),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Nn.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Nn.copy(i.boundingBox)),Nn.applyMatrix4(e.matrixWorld),this.union(Nn)}let r=e.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ia),Dn.subVectors(this.max,Ia),Zr.subVectors(e.a,Ia),Jr.subVectors(e.b,Ia),Kr.subVectors(e.c,Ia),Zi.subVectors(Jr,Zr),Ji.subVectors(Kr,Jr),mr.subVectors(Zr,Kr);let t=[0,-Zi.z,Zi.y,0,-Ji.z,Ji.y,0,-mr.z,mr.y,Zi.z,0,-Zi.x,Ji.z,0,-Ji.x,mr.z,0,-mr.x,-Zi.y,Zi.x,0,-Ji.y,Ji.x,0,-mr.y,mr.x,0];return!el(t,Zr,Jr,Kr,Dn)||(t=[1,0,0,0,1,0,0,0,1],!el(t,Zr,Jr,Kr,Dn))?!1:(Un.crossVectors(Zi,Ji),t=[Un.x,Un.y,Un.z],el(t,Zr,Jr,Kr,Dn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Di=[new C,new C,new C,new C,new C,new C,new C,new C],pi=new C,Nn=new Ft,Zr=new C,Jr=new C,Kr=new C,Zi=new C,Ji=new C,mr=new C,Ia=new C,Dn=new C,Un=new C,gr=new C;function el(e,t,i,r,a){for(let n=0,s=e.length-3;n<=s;n+=3){gr.fromArray(e,n);let o=a.x*Math.abs(gr.x)+a.y*Math.abs(gr.y)+a.z*Math.abs(gr.z),l=t.dot(gr),h=i.dot(gr),u=r.dot(gr);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>o)return!1}return!0}var Bi=ug();function ug(){let e=new ArrayBuffer(4),t=new Float32Array(e),i=new Uint32Array(e),r=new Uint32Array(512),a=new Uint32Array(512);for(let l=0;l<256;++l){let h=l-127;h<-27?(r[l]=0,r[l|256]=32768,a[l]=24,a[l|256]=24):h<-14?(r[l]=1024>>-h-14,r[l|256]=1024>>-h-14|32768,a[l]=-h-1,a[l|256]=-h-1):h<=15?(r[l]=h+15<<10,r[l|256]=h+15<<10|32768,a[l]=13,a[l|256]=13):h<128?(r[l]=31744,r[l|256]=64512,a[l]=24,a[l|256]=24):(r[l]=31744,r[l|256]=64512,a[l]=13,a[l|256]=13)}let n=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,u=0;for(;(h&8388608)===0;)h<<=1,u-=8388608;h&=-8388609,u+=947912704,n[l]=h|u}for(let l=1024;l<2048;++l)n[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:i,baseTable:r,shiftTable:a,mantissaTable:n,exponentTable:s,offsetTable:o}}function Yt(e){Math.abs(e)>65504&&ue("DataUtils.toHalfFloat(): Value out of range."),e=Ve(e,-65504,65504),Bi.floatView[0]=e;let t=Bi.uint32View[0],i=t>>23&511;return Bi.baseTable[i]+((t&8388607)>>Bi.shiftTable[i])}function Ha(e){let t=e>>10;return Bi.uint32View[0]=Bi.mantissaTable[Bi.offsetTable[t]+(e&1023)]+Bi.exponentTable[t],Bi.floatView[0]}var cg=class{static toHalfFloat(e){return Yt(e)}static fromHalfFloat(e){return Ha(e)}},Et=new C,On=new K,dg=0,lt=class extends gi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=dn,this.updateRanges=[],this.gpuType=kt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)On.fromBufferAttribute(this,t),On.applyMatrix3(e),this.setXY(t,On.x,On.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Gt(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=qe(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Gt(t,this.array)),t}setX(e,t){return this.normalized&&(t=qe(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Gt(t,this.array)),t}setY(e,t){return this.normalized&&(t=qe(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Gt(t,this.array)),t}setZ(e,t){return this.normalized&&(t=qe(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Gt(t,this.array)),t}setW(e,t){return this.normalized&&(t=qe(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=qe(t,this.array),i=qe(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=qe(t,this.array),i=qe(i,this.array),r=qe(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=qe(t,this.array),i=qe(i,this.array),r=qe(r,this.array),a=qe(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==dn&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}},pg=class extends lt{constructor(e,t,i){super(new Int8Array(e),t,i)}},fg=class extends lt{constructor(e,t,i){super(new Uint8Array(e),t,i)}},mg=class extends lt{constructor(e,t,i){super(new Uint8ClampedArray(e),t,i)}},gg=class extends lt{constructor(e,t,i){super(new Int16Array(e),t,i)}},ph=class extends lt{constructor(e,t,i){super(new Uint16Array(e),t,i)}},_g=class extends lt{constructor(e,t,i){super(new Int32Array(e),t,i)}},fh=class extends lt{constructor(e,t,i){super(new Uint32Array(e),t,i)}},vg=class extends lt{constructor(e,t,i){super(new Uint16Array(e),t,i),this.isFloat16BufferAttribute=!0}getX(e){let t=Ha(this.array[e*this.itemSize]);return this.normalized&&(t=Gt(t,this.array)),t}setX(e,t){return this.normalized&&(t=qe(t,this.array)),this.array[e*this.itemSize]=Yt(t),this}getY(e){let t=Ha(this.array[e*this.itemSize+1]);return this.normalized&&(t=Gt(t,this.array)),t}setY(e,t){return this.normalized&&(t=qe(t,this.array)),this.array[e*this.itemSize+1]=Yt(t),this}getZ(e){let t=Ha(this.array[e*this.itemSize+2]);return this.normalized&&(t=Gt(t,this.array)),t}setZ(e,t){return this.normalized&&(t=qe(t,this.array)),this.array[e*this.itemSize+2]=Yt(t),this}getW(e){let t=Ha(this.array[e*this.itemSize+3]);return this.normalized&&(t=Gt(t,this.array)),t}setW(e,t){return this.normalized&&(t=qe(t,this.array)),this.array[e*this.itemSize+3]=Yt(t),this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=qe(t,this.array),i=qe(i,this.array)),this.array[e+0]=Yt(t),this.array[e+1]=Yt(i),this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=qe(t,this.array),i=qe(i,this.array),r=qe(r,this.array)),this.array[e+0]=Yt(t),this.array[e+1]=Yt(i),this.array[e+2]=Yt(r),this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=qe(t,this.array),i=qe(i,this.array),r=qe(r,this.array),a=qe(a,this.array)),this.array[e+0]=Yt(t),this.array[e+1]=Yt(i),this.array[e+2]=Yt(r),this.array[e+3]=Yt(a),this}},be=class extends lt{constructor(e,t,i){super(new Float32Array(e),t,i)}},xg=new Ft,Pa=new C,tl=new C,Lt=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):xg.setFromPoints(e).getCenter(i);let r=0;for(let a=0,n=e.length;a<n;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pa.subVectors(e,this.center);let t=Pa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Pa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pa.copy(e.center).add(tl)),this.expandByPoint(Pa.copy(e.center).sub(tl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},yg=0,si=new He,il=new st,$r=new C,ti=new Ft,La=new Ft,It=new C,Ye=class wd extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rm(t)?fh:ph)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new Xe().getNormalMatrix(t);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return si.makeRotationFromQuaternion(t),this.applyMatrix4(si),this}rotateX(t){return si.makeRotationX(t),this.applyMatrix4(si),this}rotateY(t){return si.makeRotationY(t),this.applyMatrix4(si),this}rotateZ(t){return si.makeRotationZ(t),this.applyMatrix4(si),this}translate(t,i,r){return si.makeTranslation(t,i,r),this.applyMatrix4(si),this}scale(t,i,r){return si.makeScale(t,i,r),this.applyMatrix4(si),this}lookAt(t){return il.lookAt(t),il.updateMatrix(),this.applyMatrix4(il.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($r).negate(),this.translate($r.x,$r.y,$r.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,n=t.length;a<n;a++){let s=t[a];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new be(r,3))}else{let r=Math.min(t.length,i.count);for(let a=0;a<r;a++){let n=t[a];i.setXYZ(a,n.x,n.y,n.z||0)}t.length>i.count&&ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ft);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];ti.setFromBufferAttribute(n),this.morphTargetsRelative?(It.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(It),It.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(It)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Lt);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let r=this.boundingSphere.center;if(ti.setFromBufferAttribute(t),i)for(let n=0,s=i.length;n<s;n++){let o=i[n];La.setFromBufferAttribute(o),this.morphTargetsRelative?(It.addVectors(ti.min,La.min),ti.expandByPoint(It),It.addVectors(ti.max,La.max),ti.expandByPoint(It)):(ti.expandByPoint(La.min),ti.expandByPoint(La.max))}ti.getCenter(r);let a=0;for(let n=0,s=t.count;n<s;n++)It.fromBufferAttribute(t,n),a=Math.max(a,r.distanceToSquared(It));if(i)for(let n=0,s=i.length;n<s;n++){let o=i[n],l=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)It.fromBufferAttribute(o,h),l&&($r.fromBufferAttribute(t,h),It.add($r)),a=Math.max(a,r.distanceToSquared(It))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Pe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Pe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,n=i.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==r.count)&&(s=new lt(new Float32Array(4*r.count),4),this.setAttribute("tangent",s));let o=[],l=[];for(let v=0;v<r.count;v++)o[v]=new C,l[v]=new C;let h=new C,u=new C,d=new C,c=new K,p=new K,g=new K,_=new C,m=new C;function f(v,T,N){h.fromBufferAttribute(r,v),u.fromBufferAttribute(r,T),d.fromBufferAttribute(r,N),c.fromBufferAttribute(n,v),p.fromBufferAttribute(n,T),g.fromBufferAttribute(n,N),u.sub(h),d.sub(h),p.sub(c),g.sub(c);let I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(I),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(I),o[v].add(_),o[T].add(_),o[N].add(_),l[v].add(m),l[T].add(m),l[N].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let v=0,T=S.length;v<T;++v){let N=S[v],I=N.start,F=N.count;for(let X=I,G=I+F;X<G;X+=3)f(t.getX(X+0),t.getX(X+1),t.getX(X+2))}let M=new C,x=new C,w=new C,A=new C;function R(v){w.fromBufferAttribute(a,v),A.copy(w);let T=o[v];M.copy(T),M.sub(w.multiplyScalar(w.dot(T))).normalize(),x.crossVectors(A,T);let N=x.dot(l[v])<0?-1:1;s.setXYZW(v,M.x,M.y,M.z,N)}for(let v=0,T=S.length;v<T;++v){let N=S[v],I=N.start,F=N.count;for(let X=I,G=I+F;X<G;X+=3)R(t.getX(X+0)),R(t.getX(X+1)),R(t.getX(X+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new lt(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let c=0,p=r.count;c<p;c++)r.setXYZ(c,0,0,0);let a=new C,n=new C,s=new C,o=new C,l=new C,h=new C,u=new C,d=new C;if(t)for(let c=0,p=t.count;c<p;c+=3){let g=t.getX(c+0),_=t.getX(c+1),m=t.getX(c+2);a.fromBufferAttribute(i,g),n.fromBufferAttribute(i,_),s.fromBufferAttribute(i,m),u.subVectors(s,n),d.subVectors(a,n),u.cross(d),o.fromBufferAttribute(r,g),l.fromBufferAttribute(r,_),h.fromBufferAttribute(r,m),o.add(u),l.add(u),h.add(u),r.setXYZ(g,o.x,o.y,o.z),r.setXYZ(_,l.x,l.y,l.z),r.setXYZ(m,h.x,h.y,h.z)}else for(let c=0,p=i.count;c<p;c+=3)a.fromBufferAttribute(i,c+0),n.fromBufferAttribute(i,c+1),s.fromBufferAttribute(i,c+2),u.subVectors(s,n),d.subVectors(a,n),u.cross(d),r.setXYZ(c+0,u.x,u.y,u.z),r.setXYZ(c+1,u.x,u.y,u.z),r.setXYZ(c+2,u.x,u.y,u.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)It.fromBufferAttribute(t,i),It.normalize(),t.setXYZ(i,It.x,It.y,It.z)}toNonIndexed(){function t(o,l){let h=o.array,u=o.itemSize,d=o.normalized,c=new h.constructor(l.length*u),p=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*u;for(let f=0;f<u;f++)c[g++]=h[p++]}return new lt(c,u,d)}if(this.index===null)return ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new wd,r=this.index.array,a=this.attributes;for(let o in a){let l=a[o],h=t(l,r);i.setAttribute(o,h)}let n=this.morphAttributes;for(let o in n){let l=[],h=n[o];for(let u=0,d=h.length;u<d;u++){let c=h[u],p=t(c,r);l.push(p)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let h=s[o];i.addGroup(h.start,h.count,h.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let h=r[l];t.data.attributes[l]=h.toJSON(t.data)}let a={},n=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let d=0,c=h.length;d<c;d++){let p=h[d];u.push(p.toJSON(t.data))}u.length>0&&(a[l]=u,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let a=t.attributes;for(let h in a){let u=a[h];this.setAttribute(h,u.clone(i))}let n=t.morphAttributes;for(let h in n){let u=[],d=n[h];for(let c=0,p=d.length;c<p;c++)u.push(d[c].clone(i));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let h=0,u=s.length;h<u;h++){let d=s[h];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ro=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=dn,this.updateRanges=[],this.version=0,this.uuid=ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},zt=new C,mn=class Ad{constructor(t,i,r,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=r,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,r=this.data.count;i<r;i++)zt.fromBufferAttribute(this,i),zt.applyMatrix4(t),this.setXYZ(i,zt.x,zt.y,zt.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)zt.fromBufferAttribute(this,i),zt.applyNormalMatrix(t),this.setXYZ(i,zt.x,zt.y,zt.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)zt.fromBufferAttribute(this,i),zt.transformDirection(t),this.setXYZ(i,zt.x,zt.y,zt.z);return this}getComponent(t,i){let r=this.array[t*this.data.stride+this.offset+i];return this.normalized&&(r=Gt(r,this.array)),r}setComponent(t,i,r){return this.normalized&&(r=qe(r,this.array)),this.data.array[t*this.data.stride+this.offset+i]=r,this}setX(t,i){return this.normalized&&(i=qe(i,this.array)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=qe(i,this.array)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=qe(i,this.array)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=qe(i,this.array)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=Gt(i,this.array)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=Gt(i,this.array)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=Gt(i,this.array)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=Gt(i,this.array)),i}setXY(t,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(i=qe(i,this.array),r=qe(r,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this}setXYZ(t,i,r,a){return t=t*this.data.stride+this.offset,this.normalized&&(i=qe(i,this.array),r=qe(r,this.array),a=qe(a,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=a,this}setXYZW(t,i,r,a,n){return t=t*this.data.stride+this.offset,this.normalized&&(i=qe(i,this.array),r=qe(r,this.array),a=qe(a,this.array),n=qe(n,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=a,this.data.array[t+3]=n,this}clone(t){if(t===void 0){fn("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)i.push(this.data.array[a+n])}return new lt(new this.array.constructor(i),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ad(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){fn("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)i.push(this.data.array[a+n])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Mg=0,Nt=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=ri(),this.name="",this.type="Material",this.blending=Lr,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ws,this.blendDst=As,this.blendEquation=tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ve(0,0,0),this.blendAlpha=0,this.depthFunc=Dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ar,this.stencilZFail=Ar,this.stencilZPass=Ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ue(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Lr&&(i.blending=this.blending),this.side!==Gi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ws&&(i.blendSrc=this.blendSrc),this.blendDst!==As&&(i.blendDst=this.blendDst),this.blendEquation!==tr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Dr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ar&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ar&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ar&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(t){let a=r(e.textures),n=r(e.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new K().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new K().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},mh=class extends Nt{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qr,Na=new C,ea=new C,ta=new C,ia=new K,Da=new K,Cd=new He,Fn=new C,Ua=new C,Bn=new C,cu=new K,rl=new K,du=new K,Rd=class extends st{constructor(e=new mh){if(super(),this.isSprite=!0,this.type="Sprite",Qr===void 0){Qr=new Ye;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ro(t,5);Qr.setIndex([0,1,2,0,2,3]),Qr.setAttribute("position",new mn(i,3,0,!1)),Qr.setAttribute("uv",new mn(i,2,3,!1))}this.geometry=Qr,this.material=e,this.center=new K(.5,.5),this.count=1}raycast(e,t){e.camera===null&&Pe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ea.setFromMatrixScale(this.matrixWorld),Cd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ta.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ea.multiplyScalar(-ta.z);let i=this.material.rotation,r,a;i!==0&&(a=Math.cos(i),r=Math.sin(i));let n=this.center;zn(Fn.set(-.5,-.5,0),ta,n,ea,r,a),zn(Ua.set(.5,-.5,0),ta,n,ea,r,a),zn(Bn.set(.5,.5,0),ta,n,ea,r,a),cu.set(0,0),rl.set(1,0),du.set(1,1);let s=e.ray.intersectTriangle(Fn,Ua,Bn,!1,Na);if(s===null&&(zn(Ua.set(-.5,.5,0),ta,n,ea,r,a),rl.set(0,1),s=e.ray.intersectTriangle(Fn,Bn,Ua,!1,Na),s===null))return;let o=e.ray.origin.distanceTo(Na);o<e.near||o>e.far||t.push({distance:o,point:Na.clone(),uv:ir.getInterpolation(Na,Fn,Ua,Bn,cu,rl,du,new K),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function zn(e,t,i,r,a,n){ia.subVectors(e,i).addScalar(.5).multiply(r),a!==void 0?(Da.x=n*ia.x-a*ia.y,Da.y=a*ia.x+n*ia.y):Da.copy(ia),e.copy(t),e.x+=Da.x,e.y+=Da.y,e.applyMatrix4(Cd)}var Vn=new C,pu=new C,Id=class extends st{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let i=0,r=t.length;i<r;i++){let a=t[i];this.addLevel(a.object.clone(),a.distance,a.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,i=0){t=Math.abs(t);let r=this.levels,a;for(a=0;a<r.length&&!(t<r[a].distance);a++);return r.splice(a,0,{distance:t,hysteresis:i,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let i=0;i<t.length;i++)if(t[i].distance===e){let r=t.splice(i,1);return this.remove(r[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let i,r;for(i=1,r=t.length;i<r;i++){let a=t[i].distance;if(t[i].object.visible&&(a-=a*t[i].hysteresis),e<a)break}return t[i-1].object}return null}raycast(e,t){if(this.levels.length>0){Vn.setFromMatrixPosition(this.matrixWorld);let i=e.ray.origin.distanceTo(Vn);this.getObjectForDistance(i).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){Vn.setFromMatrixPosition(e.matrixWorld),pu.setFromMatrixPosition(this.matrixWorld);let i=Vn.distanceTo(pu)/e.zoom;t[0].object.visible=!0;let r,a;for(r=1,a=t.length;r<a;r++){let n=t[r].distance;if(t[r].object.visible&&(n-=n*t[r].hysteresis),i>=n)t[r-1].object.visible=!1,t[r].object.visible=!0;else break}for(this._currentLevel=r-1;r<a;r++)t[r].object.visible=!1}}toJSON(e){let t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];let i=this.levels;for(let r=0,a=i.length;r<a;r++){let n=i[r];t.object.levels.push({object:n.object.uuid,distance:n.distance,hysteresis:n.hysteresis})}return t}},Ui=new C,al=new C,Gn=new C,Ki=new C,nl=new C,kn=new C,sl=new C,Ta=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ui.copy(this.origin).addScaledVector(this.direction,t),Ui.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){al.copy(e).add(t).multiplyScalar(.5),Gn.copy(t).sub(e).normalize(),Ki.copy(this.origin).sub(al);let a=e.distanceTo(t)*.5,n=-this.direction.dot(Gn),s=Ki.dot(this.direction),o=-Ki.dot(Gn),l=Ki.lengthSq(),h=Math.abs(1-n*n),u,d,c,p;if(h>0)if(u=n*o-s,d=n*s-o,p=a*h,u>=0)if(d>=-p)if(d<=p){let g=1/h;u*=g,d*=g,c=u*(u+n*d+2*s)+d*(n*u+d+2*o)+l}else d=a,u=Math.max(0,-(n*d+s)),c=-u*u+d*(d+2*o)+l;else d=-a,u=Math.max(0,-(n*d+s)),c=-u*u+d*(d+2*o)+l;else d<=-p?(u=Math.max(0,-(-n*a+s)),d=u>0?-a:Math.min(Math.max(-a,-o),a),c=-u*u+d*(d+2*o)+l):d<=p?(u=0,d=Math.min(Math.max(-a,-o),a),c=d*(d+2*o)+l):(u=Math.max(0,-(n*a+s)),d=u>0?a:Math.min(Math.max(-a,-o),a),c=-u*u+d*(d+2*o)+l);else d=n>0?-a:a,u=Math.max(0,-(n*d+s)),c=-u*u+d*(d+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(al).addScaledVector(Gn,d),c}intersectSphere(e,t){Ui.subVectors(e.center,this.origin);let i=Ui.dot(this.direction),r=Ui.dot(Ui)-i*i,a=e.radius*e.radius;if(r>a)return null;let n=Math.sqrt(a-r),s=i-n,o=i+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,n,s,o,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),h>=0?(a=(e.min.y-d.y)*h,n=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,n=(e.min.y-d.y)*h),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),u>=0?(s=(e.min.z-d.z)*u,o=(e.max.z-d.z)*u):(s=(e.max.z-d.z)*u,o=(e.min.z-d.z)*u),i>o||s>r)||((s>i||i!==i)&&(i=s),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ui)!==null}intersectTriangle(e,t,i,r,a){nl.subVectors(t,e),kn.subVectors(i,e),sl.crossVectors(nl,kn);let n=this.direction.dot(sl),s;if(n>0){if(r)return null;s=1}else if(n<0)s=-1,n=-n;else return null;Ki.subVectors(this.origin,e);let o=s*this.direction.dot(kn.crossVectors(Ki,kn));if(o<0)return null;let l=s*this.direction.dot(nl.cross(Ki));if(l<0||o+l>n)return null;let h=-s*Ki.dot(sl);return h<0?null:this.at(h/n,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},cr=class extends Nt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=Sn,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fu=new He,_r=new Ta,Hn=new Lt,mu=new C,Wn=new C,Xn=new C,jn=new C,ol=new C,qn=new C,gu=new C,Yn=new C,wt=class extends st{constructor(e=new Ye,t=new cr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,n=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let s=this.morphTargetInfluences;if(a&&s){qn.set(0,0,0);for(let o=0,l=a.length;o<l;o++){let h=s[o],u=a[o];h!==0&&(ol.fromBufferAttribute(u,e),n?qn.addScaledVector(ol,h):qn.addScaledVector(ol.sub(t),h))}t.add(qn)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Hn.copy(i.boundingSphere),Hn.applyMatrix4(a),_r.copy(e.ray).recast(e.near),!(Hn.containsPoint(_r.origin)===!1&&(_r.intersectSphere(Hn,mu)===null||_r.origin.distanceToSquared(mu)>(e.far-e.near)**2))&&(fu.copy(a).invert(),_r.copy(e.ray).applyMatrix4(fu),!(i.boundingBox!==null&&_r.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,_r)))}_computeIntersections(e,t,i){let r,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,c=a.drawRange;if(s!==null)if(Array.isArray(n))for(let p=0,g=d.length;p<g;p++){let _=d[p],m=n[_.materialIndex],f=Math.max(_.start,c.start),S=Math.min(s.count,Math.min(_.start+_.count,c.start+c.count));for(let M=f,x=S;M<x;M+=3){let w=s.getX(M),A=s.getX(M+1),R=s.getX(M+2);r=Zn(this,m,e,i,l,h,u,w,A,R),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let p=Math.max(0,c.start),g=Math.min(s.count,c.start+c.count);for(let _=p,m=g;_<m;_+=3){let f=s.getX(_),S=s.getX(_+1),M=s.getX(_+2);r=Zn(this,n,e,i,l,h,u,f,S,M),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(n))for(let p=0,g=d.length;p<g;p++){let _=d[p],m=n[_.materialIndex],f=Math.max(_.start,c.start),S=Math.min(o.count,Math.min(_.start+_.count,c.start+c.count));for(let M=f,x=S;M<x;M+=3){let w=M,A=M+1,R=M+2;r=Zn(this,m,e,i,l,h,u,w,A,R),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let p=Math.max(0,c.start),g=Math.min(o.count,c.start+c.count);for(let _=p,m=g;_<m;_+=3){let f=_,S=_+1,M=_+2;r=Zn(this,n,e,i,l,h,u,f,S,M),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}};function Sg(e,t,i,r,a,n,s,o){let l;if(t.side===Wt?l=r.intersectTriangle(s,n,a,!0,o):l=r.intersectTriangle(a,n,s,t.side===Gi,o),l===null)return null;Yn.copy(o),Yn.applyMatrix4(e.matrixWorld);let h=i.ray.origin.distanceTo(Yn);return h<i.near||h>i.far?null:{distance:h,point:Yn.clone(),object:e}}function Zn(e,t,i,r,a,n,s,o,l,h){e.getVertexPosition(o,Wn),e.getVertexPosition(l,Xn),e.getVertexPosition(h,jn);let u=Sg(e,t,i,r,Wn,Xn,jn,gu);if(u){let d=new C;ir.getBarycoord(gu,Wn,Xn,jn,d),a&&(u.uv=ir.getInterpolatedAttribute(a,o,l,h,d,new K)),n&&(u.uv1=ir.getInterpolatedAttribute(n,o,l,h,d,new K)),s&&(u.normal=ir.getInterpolatedAttribute(s,o,l,h,d,new C),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let c={a:o,b:l,c:h,normal:new C,materialIndex:0};ir.getNormal(Wn,Xn,jn,c.normal),u.face=c,u.barycoord=d}return u}var Oa=new ct,_u=new ct,vu=new ct,bg=new ct,xu=new He,Jn=new C,ll=new Lt,yu=new He,hl=new Ta,Pd=class extends wt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ul,this.bindMatrix=new He,this.bindMatrixInverse=new He,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ft),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Jn),this.boundingBox.expandByPoint(Jn)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Lt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Jn),this.boundingSphere.expandByPoint(Jn)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ll.copy(this.boundingSphere),ll.applyMatrix4(r),e.ray.intersectsSphere(ll)!==!1&&(yu.copy(r).invert(),hl.copy(e.ray).applyMatrix4(yu),!(this.boundingBox!==null&&hl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,hl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ct,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ul?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Qc?this.bindMatrixInverse.copy(this.bindMatrix).invert():ue("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;_u.fromBufferAttribute(r.attributes.skinIndex,e),vu.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Oa.copy(t),t.set(0,0,0,0)):(Oa.set(...t,1),t.set(0,0,0)),Oa.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){let n=vu.getComponent(a);if(n!==0){let s=_u.getComponent(a);xu.multiplyMatrices(i.bones[s].matrixWorld,i.boneInverses[s]),t.addScaledVector(bg.copy(Oa).applyMatrix4(xu),n)}}return t.isVector4&&(t.w=Oa.w),t.applyMatrix4(this.bindMatrixInverse)}},gh=class extends st{constructor(){super(),this.isBone=!0,this.type="Bone"}},oi=class extends Rt{constructor(e=null,t=1,i=1,r,a,n,s,o,l=Tt,h=Tt,u,d){super(null,n,s,o,l,h,r,a,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Mu=new He,Tg=new He,Ld=class Nd{constructor(t=[],i=[]){this.uuid=ri(),this.bones=t.slice(0),this.boneInverses=i,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,i=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),i.length===0)this.calculateInverses();else if(t.length!==i.length){ue("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let r=0,a=this.bones.length;r<a;r++)this.boneInverses.push(new He)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,i=this.bones.length;t<i;t++){let r=new He;this.bones[t]&&r.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(r)}}pose(){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];r&&r.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];r&&(r.parent&&r.parent.isBone?(r.matrix.copy(r.parent.matrixWorld).invert(),r.matrix.multiply(r.matrixWorld)):r.matrix.copy(r.matrixWorld),r.matrix.decompose(r.position,r.quaternion,r.scale))}}update(){let t=this.bones,i=this.boneInverses,r=this.boneMatrices,a=this.boneTexture;for(let n=0,s=t.length;n<s;n++){let o=t[n]?t[n].matrixWorld:Tg;Mu.multiplyMatrices(o,i[n]),Mu.toArray(r,n*16)}a!==null&&(a.needsUpdate=!0)}clone(){return new Nd(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let i=new Float32Array(t*t*4);i.set(this.boneMatrices);let r=new oi(i,t,t,Ht,kt);return r.needsUpdate=!0,this.boneMatrices=i,this.boneTexture=r,this}getBoneByName(t){for(let i=0,r=this.bones.length;i<r;i++){let a=this.bones[i];if(a.name===t)return a}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,i){this.uuid=t.uuid;for(let r=0,a=t.bones.length;r<a;r++){let n=t.bones[r],s=i[n];s===void 0&&(ue("Skeleton: No bone found with UUID:",n),s=new gh),this.bones.push(s),this.boneInverses.push(new He().fromArray(t.boneInverses[r]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let i=this.bones,r=this.boneInverses;for(let a=0,n=i.length;a<n;a++){let s=i[a];t.bones.push(s.uuid);let o=r[a];t.boneInverses.push(o.toArray())}return t}},ya=class extends lt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ra=new He,Su=new He,Kn=[],bu=new Ft,Eg=new He,Fa=new wt,Ba=new Lt,Dd=class extends wt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ya(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Eg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ft),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ra),bu.copy(e.boundingBox).applyMatrix4(ra),this.boundingBox.union(bu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Lt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ra),Ba.copy(e.boundingSphere).applyMatrix4(ra),this.boundingSphere.union(Ba)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,n=e*a+1;for(let s=0;s<i.length;s++)i[s]=r[n+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Fa.geometry=this.geometry,Fa.material=this.material,Fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ba.copy(this.boundingSphere),Ba.applyMatrix4(i),e.ray.intersectsSphere(Ba)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,ra),Su.multiplyMatrices(i,ra),Fa.matrixWorld=Su,Fa.raycast(e,Kn);for(let n=0,s=Kn.length;n<s;n++){let o=Kn[n];o.instanceId=a,o.object=this,t.push(o)}Kn.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ya(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new oi(new Float32Array(r*this.count),r,this.count,yo,kt));let a=this.morphTexture.source.data.data,n=0;for(let l=0;l<i.length;l++)n+=i[l];let s=this.geometry.morphTargetsRelative?1:1-n,o=r*e;return a[o]=s,a.set(i,o+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ul=new C,wg=new C,Ag=new Xe,er=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=ul.subVectors(i,t).cross(wg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(ul),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(n<0||n>1)?null:t.copy(e.start).addScaledVector(r,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Ag.getNormalMatrix(e),r=this.coplanarPoint(ul).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},vr=new Lt,Cg=new K(.5,.5),$n=new C,Or=class{constructor(e=new er,t=new er,i=new er,r=new er,a=new er,n=new er){this.planes=[e,t,i,r,a,n]}set(e,t,i,r,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ii,i=!1){let r=this.planes,a=e.elements,n=a[0],s=a[1],o=a[2],l=a[3],h=a[4],u=a[5],d=a[6],c=a[7],p=a[8],g=a[9],_=a[10],m=a[11],f=a[12],S=a[13],M=a[14],x=a[15];if(r[0].setComponents(l-n,c-h,m-p,x-f).normalize(),r[1].setComponents(l+n,c+h,m+p,x+f).normalize(),r[2].setComponents(l+s,c+u,m+g,x+S).normalize(),r[3].setComponents(l-s,c-u,m-g,x-S).normalize(),i)r[4].setComponents(o,d,_,M).normalize(),r[5].setComponents(l-o,c-d,m-_,x-M).normalize();else if(r[4].setComponents(l-o,c-d,m-_,x-M).normalize(),t===ii)r[5].setComponents(l+o,c+d,m+_,x+M).normalize();else if(t===Ur)r[5].setComponents(o,d,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vr)}intersectsSprite(e){vr.center.set(0,0,0);let t=Cg.distanceTo(e.center);return vr.radius=.7071067811865476+t,vr.applyMatrix4(e.matrixWorld),this.intersectsSphere(vr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if($n.x=r.normal.x>0?e.max.x:e.min.x,$n.y=r.normal.y>0?e.max.y:e.min.y,$n.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint($n)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Tu=new He,Ud=class Od{constructor(){this.coordinateSystem=ii,this._frustums=[],this._count=0}setFromArrayCamera(t){let i=t.cameras,r=this._frustums;for(let a=0;a<i.length;a++){let n=i[a];Tu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),r[a]===void 0&&(r[a]=new Or),r[a].setFromProjectionMatrix(Tu,n.coordinateSystem,n.reversedDepth)}return this._count=i.length,this}intersectsObject(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(t))return!0;return!1}intersectsSprite(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(t))return!0;return!1}intersectsBox(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(t))return!0;return!1}containsPoint(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let i=this._frustums,r=t._frustums;for(let a=0;a<t._count;a++)i[a]===void 0&&(i[a]=new Or),i[a].copy(r[a]);return this._count=t._count,this}clone(){return new Od().copy(this)}};function cl(e,t){return e-t}function Rg(e,t){return e.z-t.z}function Ig(e,t){return t.z-e.z}var Pg=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let a=this.pool,n=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let s=a[this.index];n.push(s),this.index++,s.start=e,s.count=t,s.z=i,s.index=r}reset(){this.list.length=0,this.index=0}},qt=new He,Lg=new ve(1,1,1),Ng=new Or,Dg=new Ud,Qn=new Ft,xr=new Lt,za=new C,Eu=new C,Ug=new C,dl=new Pg,Ot=new wt,es=[];function Og(e,t,i=0){let r=t.itemSize;if(e.isInterleavedBufferAttribute||e.array.constructor!==t.array.constructor){let a=e.count;for(let n=0;n<a;n++)for(let s=0;s<r;s++)t.setComponent(n+i,s,e.getComponent(n,s))}else t.array.set(e.array,i*r);t.needsUpdate=!0}function yr(e,t){if(e.constructor!==t.constructor){let i=Math.min(e.length,t.length);for(let r=0;r<i;r++)t[r]=e[r]}else{let i=Math.min(e.length,t.length);t.set(new e.constructor(e.buffer,0,i))}}var Fd=class extends wt{constructor(e,t,i=t*2,r){super(new Ye,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=i,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),i=new oi(t,e,e,Ht,kt);this._matricesTexture=i}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),i=new oi(t,e,e,bn,li);this._indirectTexture=i}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),i=new oi(t,e,e,Ht,kt);i.colorSpace=Qe.workingColorSpace,this._colorsTexture=i}_initializeGeometry(e){let t=this.geometry,i=this._maxVertexCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(let a in e.attributes){let n=e.getAttribute(a),{array:s,itemSize:o,normalized:l}=n,h=new s.constructor(i*o),u=new lt(h,o,l);t.setAttribute(a,u)}if(e.getIndex()!==null){let a=i>65535?new Uint32Array(r):new Uint16Array(r);t.setIndex(new lt(a,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let i in t.attributes){if(!e.hasAttribute(i))throw new Error(`THREE.BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);let r=e.getAttribute(i),a=t.getAttribute(i);if(r.itemSize!==a.itemSize||r.normalized!==a.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ft);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let a=t[i].geometryIndex;this.getMatrixAt(i,qt),this.getBoundingBoxAt(a,Qn).applyMatrix4(qt),e.union(Qn)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Lt);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let a=t[i].geometryIndex;this.getMatrixAt(i,qt),this.getBoundingSphereAt(a,xr).applyMatrix4(qt),e.union(xr)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let t={visible:!0,active:!0,geometryIndex:e},i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(cl),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=t):(i=this._instanceInfo.length,this._instanceInfo.push(t));let r=this._matricesTexture;qt.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(Lg.toArray(a.image.data,i*4),a.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,i=-1){this._initializeGeometry(e),this._validateGeometry(e);let r={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},a=this._geometryInfo;r.vertexStart=this._nextVertexStart,r.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let n=e.getIndex();if(n!==null&&(r.indexStart=this._nextIndexStart,r.reservedIndexCount=i===-1?n.count:i),r.indexStart!==-1&&r.indexStart+r.reservedIndexCount>this._maxIndexCount||r.vertexStart+r.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let s;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(cl),s=this._availableGeometryIds.shift(),a[s]=r):(s=this._geometryCount,this._geometryCount++,a.push(r)),this.setGeometryAt(s,e),this._nextIndexStart=r.indexStart+r.reservedIndexCount,this._nextVertexStart=r.vertexStart+r.reservedVertexCount,s}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let i=this.geometry,r=i.getIndex()!==null,a=i.getIndex(),n=t.getIndex(),s=this._geometryInfo[e];if(r&&n.count>s.reservedIndexCount||t.attributes.position.count>s.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let o=s.vertexStart,l=s.reservedVertexCount;s.vertexCount=t.getAttribute("position").count;for(let h in i.attributes){let u=t.getAttribute(h),d=i.getAttribute(h);Og(u,d,o);let c=u.itemSize;for(let p=u.count,g=l;p<g;p++){let _=o+p;for(let m=0;m<c;m++)d.setComponent(_,m,0)}d.needsUpdate=!0,d.addUpdateRange(o*c,l*c)}if(r){let h=s.indexStart,u=s.reservedIndexCount;s.indexCount=t.getIndex().count;for(let d=0;d<n.count;d++)a.setX(h+d,o+n.getX(d));for(let d=n.count,c=u;d<c;d++)a.setX(h+d,o);a.needsUpdate=!0,a.addUpdateRange(h,s.reservedIndexCount)}return s.start=r?s.indexStart:s.vertexStart,s.count=r?s.indexCount:s.vertexCount,s.boundingBox=null,t.boundingBox!==null&&(s.boundingBox=t.boundingBox.clone()),s.boundingSphere=null,t.boundingSphere!==null&&(s.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let i=this._instanceInfo;for(let r=0,a=i.length;r<a;r++)i[r].active&&i[r].geometryIndex===e&&this.deleteInstance(r);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,i=this._geometryInfo,r=i.map((n,s)=>s).sort((n,s)=>i[n].vertexStart-i[s].vertexStart),a=this.geometry;for(let n=0,s=i.length;n<s;n++){let o=r[n],l=i[o];if(l.active!==!1){if(a.index!==null){if(l.indexStart!==t){let{indexStart:h,vertexStart:u,reservedIndexCount:d}=l,c=a.index,p=c.array,g=e-u;for(let _=h;_<h+d;_++)p[_]=p[_]+g;c.array.copyWithin(t,h,h+d),c.addUpdateRange(t,d),c.needsUpdate=!0,l.indexStart=t}t+=l.reservedIndexCount}if(l.vertexStart!==e){let{vertexStart:h,reservedVertexCount:u}=l,d=a.attributes;for(let c in d){let p=d[c],{array:g,itemSize:_}=p;g.copyWithin(e*_,h*_,(h+u)*_),p.addUpdateRange(e*_,u*_),p.needsUpdate=!0}l.vertexStart=e}e+=l.reservedVertexCount,l.start=a.index?l.indexStart:l.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingBox===null){let a=new Ft,n=i.index,s=i.attributes.position;for(let o=r.start,l=r.start+r.count;o<l;o++){let h=o;n&&(h=n.getX(h)),a.expandByPoint(za.fromBufferAttribute(s,h))}r.boundingBox=a}return t.copy(r.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingSphere===null){let a=new Lt;this.getBoundingBoxAt(e,Qn),Qn.getCenter(a.center);let n=i.index,s=i.attributes.position,o=0;for(let l=r.start,h=r.start+r.count;l<h;l++){let u=l;n&&(u=n.getX(u)),za.fromBufferAttribute(s,u),o=Math.max(o,a.center.distanceToSquared(za))}a.radius=Math.sqrt(o),r.boundingSphere=a}return t.copy(r.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let i=this._matricesTexture,r=this._matricesTexture.image.data;return t.toArray(r,e*16),i.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let i=this._geometryInfo[e];return t.vertexStart=i.vertexStart,t.vertexCount=i.vertexCount,t.reservedVertexCount=i.reservedVertexCount,t.indexStart=i.indexStart,t.indexCount=i.indexCount,t.reservedIndexCount=i.reservedIndexCount,t.start=i.start,t.count=i.count,t}setInstanceCount(e){let t=this._availableInstanceIds,i=this._instanceInfo;for(t.sort(cl);t[t.length-1]===i.length-1;)i.pop(),t.pop();if(e<i.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let r=new Int32Array(e),a=new Int32Array(e);yr(this._multiDrawCounts,r),yr(this._multiDrawStarts,a),this._multiDrawCounts=r,this._multiDrawStarts=a,this._maxInstanceCount=e;let n=this._indirectTexture,s=this._matricesTexture,o=this._colorsTexture;n.dispose(),this._initIndirectTexture(),yr(n.image.data,this._indirectTexture.image.data),s.dispose(),this._initMatricesTexture(),yr(s.image.data,this._matricesTexture.image.data),o&&(o.dispose(),this._initColorsTexture(),yr(o.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let i=[...this._geometryInfo].filter(n=>n.active);if(Math.max(...i.map(n=>n.vertexStart+n.reservedVertexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...i.map(n=>n.indexStart+n.reservedIndexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Ye,this._initializeGeometry(r));let a=this.geometry;r.index&&yr(r.index.array,a.index.array);for(let n in r.attributes)yr(r.attributes[n].array,a.attributes[n].array)}raycast(e,t){let i=this._instanceInfo,r=this._geometryInfo,a=this.matrixWorld,n=this.geometry;Ot.material=this.material,Ot.geometry.index=n.index,Ot.geometry.attributes=n.attributes,Ot.geometry.boundingBox===null&&(Ot.geometry.boundingBox=new Ft),Ot.geometry.boundingSphere===null&&(Ot.geometry.boundingSphere=new Lt);for(let s=0,o=i.length;s<o;s++){if(!i[s].visible||!i[s].active)continue;let l=i[s].geometryIndex,h=r[l];Ot.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(s,Ot.matrixWorld).premultiply(a),this.getBoundingBoxAt(l,Ot.geometry.boundingBox),this.getBoundingSphereAt(l,Ot.geometry.boundingSphere),Ot.raycast(e,es);for(let u=0,d=es.length;u<d;u++){let c=es[u];c.object=this,c.batchId=s,t.push(c)}es.length=0}Ot.material=null,Ot.geometry.index=null,Ot.geometry.attributes={},Ot.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,i,r,a){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let n=r.getIndex(),s=n===null?1:n.array.BYTES_PER_ELEMENT,o=1;a.wireframe&&(o=2,s=r.attributes.position.count>65535?4:2);let l=this._instanceInfo,h=this._multiDrawStarts,u=this._multiDrawCounts,d=this._geometryInfo,c=this.perObjectFrustumCulled,p=this._indirectTexture,g=p.image.data,_=i.isArrayCamera?Dg:Ng;c&&(i.isArrayCamera?_.setFromArrayCamera(i):(qt.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(this.matrixWorld),_.setFromProjectionMatrix(qt,i.coordinateSystem,i.reversedDepth)));let m=0;if(this.sortObjects){qt.copy(this.matrixWorld).invert(),za.setFromMatrixPosition(i.matrixWorld).applyMatrix4(qt),Eu.set(0,0,-1).transformDirection(i.matrixWorld).transformDirection(qt);for(let M=0,x=l.length;M<x;M++)if(l[M].visible&&l[M].active){let w=l[M].geometryIndex;this.getMatrixAt(M,qt),this.getBoundingSphereAt(w,xr).applyMatrix4(qt);let A=!1;if(c&&(A=!_.intersectsSphere(xr)),!A){let R=d[w],v=Ug.subVectors(xr.center,za).dot(Eu);dl.push(R.start,R.count,v,M)}}let f=dl.list,S=this.customSort;S===null?f.sort(a.transparent?Ig:Rg):S.call(this,f,i);for(let M=0,x=f.length;M<x;M++){let w=f[M];h[m]=w.start*s*o,u[m]=w.count*o,g[m]=w.index,m++}dl.reset()}else for(let f=0,S=l.length;f<S;f++)if(l[f].visible&&l[f].active){let M=l[f].geometryIndex,x=!1;if(c&&(this.getMatrixAt(f,qt),this.getBoundingSphereAt(M,xr).applyMatrix4(qt),x=!_.intersectsSphere(xr)),!x){let w=d[M];h[m]=w.start*s*o,u[m]=w.count*o,g[m]=f,m++}}p.needsUpdate=!0,this._multiDrawCount=m,this._visibilityChanged=!1}onBeforeShadow(e,t,i,r,a,n){this.onBeforeRender(e,null,r,a,n)}},jt=class extends Nt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},po=new C,fo=new C,wu=new He,Va=new Ta,ts=new Lt,pl=new C,Au=new C,ur=class extends st{constructor(e=new Ye,t=new jt){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,a=t.count;r<a;r++)po.fromBufferAttribute(t,r-1),fo.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=po.distanceTo(fo);e.setAttribute("lineDistance",new be(i,1))}else ue("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ts.copy(i.boundingSphere),ts.applyMatrix4(r),ts.radius+=a,e.ray.intersectsSphere(ts)===!1)return;wu.copy(r).invert(),Va.copy(e.ray).applyMatrix4(wu);let s=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let d=Math.max(0,n.start),c=Math.min(h.count,n.start+n.count);for(let p=d,g=c-1;p<g;p+=l){let _=h.getX(p),m=h.getX(p+1),f=is(this,e,Va,o,_,m,p);f&&t.push(f)}if(this.isLineLoop){let p=h.getX(c-1),g=h.getX(d),_=is(this,e,Va,o,p,g,c-1);_&&t.push(_)}}else{let d=Math.max(0,n.start),c=Math.min(u.count,n.start+n.count);for(let p=d,g=c-1;p<g;p+=l){let _=is(this,e,Va,o,p,p+1,p);_&&t.push(_)}if(this.isLineLoop){let p=is(this,e,Va,o,c-1,d,c-1);p&&t.push(p)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};function is(e,t,i,r,a,n,s){let o=e.geometry.attributes.position;if(po.fromBufferAttribute(o,a),fo.fromBufferAttribute(o,n),i.distanceSqToSegment(po,fo,pl,Au)>r)return;pl.applyMatrix4(e.matrixWorld);let l=t.ray.origin.distanceTo(pl);if(!(l<t.near||l>t.far))return{distance:l,point:Au.clone().applyMatrix4(e.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:e}}var Cu=new C,Ru=new C,Ri=class extends ur{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,a=t.count;r<a;r+=2)Cu.fromBufferAttribute(t,r),Ru.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Cu.distanceTo(Ru);e.setAttribute("lineDistance",new be(i,1))}else ue("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Bd=class extends ur{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},_h=class extends Nt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Iu=new He,Vl=new Ta,rs=new Lt,as=new C,zd=class extends st{constructor(e=new Ye,t=new _h){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),rs.copy(i.boundingSphere),rs.applyMatrix4(r),rs.radius+=a,e.ray.intersectsSphere(rs)===!1)return;Iu.copy(r).invert(),Vl.copy(e.ray).applyMatrix4(Iu);let s=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=i.index,h=i.attributes.position;if(l!==null){let u=Math.max(0,n.start),d=Math.min(l.count,n.start+n.count);for(let c=u,p=d;c<p;c++){let g=l.getX(c);as.fromBufferAttribute(h,g),Pu(as,g,o,r,e,t,this)}}else{let u=Math.max(0,n.start),d=Math.min(h.count,n.start+n.count);for(let c=u,p=d;c<p;c++)as.fromBufferAttribute(h,c),Pu(as,c,o,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};function Pu(e,t,i,r,a,n,s){let o=Vl.distanceSqToPoint(e);if(o<i){let l=new C;Vl.closestPointToPoint(e,l),l.applyMatrix4(r);let h=a.ray.origin.distanceTo(l);if(h<a.near||h>a.far)return;n.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}var Vd=class extends Rt{constructor(e,t,i,r,a=gt,n=gt,s,o,l){super(e,t,i,r,a,n,s,o,l),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function u(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;!("requestVideoFrameCallback"in e)&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},Fg=class extends Vd{constructor(e,t,i,r,a,n,s,o){super({},e,t,i,r,a,n,s,o),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}},Bg=class extends Rt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Tt,this.minFilter=Tt,this.generateMipmaps=!1,this.needsUpdate=!0}},Io=class extends Rt{constructor(e,t,i,r,a,n,s,o,l,h,u,d){super(null,n,s,o,l,h,r,a,u,d),this.isCompressedTexture=!0,this.image={width:t,height:i},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},zg=class extends Io{constructor(e,t,i,r,a,n){super(e,t,i,a,n),this.isCompressedArrayTexture=!0,this.image.depth=r,this.wrapR=Kt,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Vg=class extends Io{constructor(e,t,i){super(void 0,e[0].width,e[0].height,t,i,wi),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},Tn=class extends Rt{constructor(e=[],t=wi,i,r,a,n,s,o,l,h){super(e,t,i,r,a,n,s,o,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Gg=class extends Rt{constructor(e,t,i,r,a,n,s,o,l){super(e,t,i,r,a,n,s,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},kg=class extends Rt{constructor(e,t,i,r,a,n,s,o,l){super(e,t,i,r,a,n,s,o,l),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let h=e?e.parentNode:null;h!==null&&"requestPaint"in h&&(h.onpaint=()=>{this.needsUpdate=!0},h.requestPaint())}dispose(){let e=this.image?this.image.parentNode:null;e!==null&&"onpaint"in e&&(e.onpaint=null),super.dispose()}},Fr=class extends Rt{constructor(e,t,i=li,r,a,n,s=Tt,o=Tt,l,h=Ci,u=1){if(h!==Ci&&h!==rr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,r,a,n,s,o,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ar(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Gd=class extends Fr{constructor(e,t=li,i=wi,r,a,n=Tt,s=Tt,o,l=Ci){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,r,a,n,s,o,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},vh=class extends Rt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},En=class kd extends Ye{constructor(t=1,i=1,r=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],h=[],u=[],d=[],c=0,p=0;g("z","y","x",-1,-1,r,i,t,s,n,0),g("z","y","x",1,-1,r,i,-t,s,n,1),g("x","z","y",1,1,t,r,i,a,s,2),g("x","z","y",1,-1,t,r,-i,a,s,3),g("x","y","z",1,-1,t,i,r,a,n,4),g("x","y","z",-1,-1,t,i,-r,a,n,5),this.setIndex(l),this.setAttribute("position",new be(h,3)),this.setAttribute("normal",new be(u,3)),this.setAttribute("uv",new be(d,2));function g(_,m,f,S,M,x,w,A,R,v,T){let N=x/R,I=w/v,F=x/2,X=w/2,G=A/2,k=R+1,j=v+1,z=0,Q=0,ie=new C;for(let re=0;re<j;re++){let _e=re*I-X;for(let Ce=0;Ce<k;Ce++){let it=Ce*N-F;ie[_]=it*S,ie[m]=_e*M,ie[f]=G,h.push(ie.x,ie.y,ie.z),ie[_]=0,ie[m]=0,ie[f]=A>0?1:-1,u.push(ie.x,ie.y,ie.z),d.push(Ce/R),d.push(1-re/v),z+=1}}for(let re=0;re<v;re++)for(let _e=0;_e<R;_e++){let Ce=c+_e+k*re,it=c+_e+k*(re+1),nt=c+(_e+1)+k*(re+1),q=c+(_e+1)+k*re;l.push(Ce,it,q),l.push(it,nt,q),Q+=6}o.addGroup(p,Q,T),p+=Q,c+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kd(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Hd=class Wd extends Ye{constructor(t=1,i=1,r=4,a=8,n=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:i,capSegments:r,radialSegments:a,heightSegments:n},i=Math.max(0,i),r=Math.max(1,Math.floor(r)),a=Math.max(3,Math.floor(a)),n=Math.max(1,Math.floor(n));let s=[],o=[],l=[],h=[],u=i/2,d=Math.PI/2*t,c=i,p=2*d+c,g=r*2+n,_=a+1,m=new C,f=new C;for(let S=0;S<=g;S++){let M=0,x=0,w=0,A=0;if(S<=r){let T=S/r,N=T*Math.PI/2;x=-u-t*Math.cos(N),w=t*Math.sin(N),A=-t*Math.cos(N),M=T*d}else if(S<=r+n){let T=(S-r)/n;x=-u+T*i,w=t,A=0,M=d+T*c}else{let T=(S-r-n)/r,N=T*Math.PI/2;x=u+t*Math.sin(N),w=t*Math.cos(N),A=t*Math.sin(N),M=d+c+T*d}let R=Math.max(0,Math.min(1,M/p)),v=0;S===0?v=.5/a:S===g&&(v=-.5/a);for(let T=0;T<=a;T++){let N=T/a,I=N*Math.PI*2,F=Math.sin(I),X=Math.cos(I);f.x=-w*X,f.y=x,f.z=w*F,o.push(f.x,f.y,f.z),m.set(-w*X,A,w*F),m.normalize(),l.push(m.x,m.y,m.z),h.push(N+v,R)}if(S>0){let T=(S-1)*_;for(let N=0;N<a;N++){let I=T+N,F=T+N+1,X=S*_+N,G=S*_+N+1;s.push(I,F,X),s.push(F,G,X)}}}this.setIndex(s),this.setAttribute("position",new be(o,3)),this.setAttribute("normal",new be(l,3)),this.setAttribute("uv",new be(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wd(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Xd=class jd extends Ye{constructor(t=1,i=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:r,thetaLength:a},i=Math.max(3,i);let n=[],s=[],o=[],l=[],h=new C,u=new K;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,c=3;d<=i;d++,c+=3){let p=r+d/i*a;h.x=t*Math.cos(p),h.y=t*Math.sin(p),s.push(h.x,h.y,h.z),o.push(0,0,1),u.x=(s[c]/t+1)/2,u.y=(s[c+1]/t+1)/2,l.push(u.x,u.y)}for(let d=1;d<=i;d++)n.push(d,d+1,0);this.setIndex(n),this.setAttribute("position",new be(s,3)),this.setAttribute("normal",new be(o,3)),this.setAttribute("uv",new be(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jd(t.radius,t.segments,t.thetaStart,t.thetaLength)}},xh=class qd extends Ye{constructor(t=1,i=1,r=1,a=32,n=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:l};let h=this;a=Math.floor(a),n=Math.floor(n);let u=[],d=[],c=[],p=[],g=0,_=[],m=r/2,f=0;S(),s===!1&&(t>0&&M(!0),i>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new be(d,3)),this.setAttribute("normal",new be(c,3)),this.setAttribute("uv",new be(p,2));function S(){let x=new C,w=new C,A=0,R=(i-t)/r;for(let v=0;v<=n;v++){let T=[],N=v/n,I=N*(i-t)+t;for(let F=0;F<=a;F++){let X=F/a,G=X*l+o,k=Math.sin(G),j=Math.cos(G);w.x=I*k,w.y=-N*r+m,w.z=I*j,d.push(w.x,w.y,w.z),x.set(k,R,j).normalize(),c.push(x.x,x.y,x.z),p.push(X,1-N),T.push(g++)}_.push(T)}for(let v=0;v<a;v++)for(let T=0;T<n;T++){let N=_[T][v],I=_[T+1][v],F=_[T+1][v+1],X=_[T][v+1];(t>0||T!==0)&&(u.push(N,I,X),A+=3),(i>0||T!==n-1)&&(u.push(I,F,X),A+=3)}h.addGroup(f,A,0),f+=A}function M(x){let w=g,A=new K,R=new C,v=0,T=x===!0?t:i,N=x===!0?1:-1;for(let F=1;F<=a;F++)d.push(0,m*N,0),c.push(0,N,0),p.push(.5,.5),g++;let I=g;for(let F=0;F<=a;F++){let X=F/a*l+o,G=Math.cos(X),k=Math.sin(X);R.x=T*k,R.y=m*N,R.z=T*G,d.push(R.x,R.y,R.z),c.push(0,N,0),A.x=G*.5+.5,A.y=k*.5*N+.5,p.push(A.x,A.y),g++}for(let F=0;F<a;F++){let X=w+F,G=I+F;x===!0?u.push(G,G+1,X):u.push(G+1,G,X),v+=3}h.addGroup(f,v,x===!0?1:2),f+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qd(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yh=class Yd extends xh{constructor(t=1,i=1,r=32,a=1,n=!1,s=0,o=Math.PI*2){super(0,t,i,r,a,n,s,o),this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:r,heightSegments:a,openEnded:n,thetaStart:s,thetaLength:o}}static fromJSON(t){return new Yd(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ea=class Zd extends Ye{constructor(t=[],i=[],r=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:r,detail:a};let n=[],s=[];o(a),h(r),u(),this.setAttribute("position",new be(n,3)),this.setAttribute("normal",new be(n.slice(),3)),this.setAttribute("uv",new be(s,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let M=new C,x=new C,w=new C;for(let A=0;A<i.length;A+=3)p(i[A+0],M),p(i[A+1],x),p(i[A+2],w),l(M,x,w,S)}function l(S,M,x,w){let A=w+1,R=[];for(let v=0;v<=A;v++){R[v]=[];let T=S.clone().lerp(x,v/A),N=M.clone().lerp(x,v/A),I=A-v;for(let F=0;F<=I;F++)F===0&&v===A?R[v][F]=T:R[v][F]=T.clone().lerp(N,F/I)}for(let v=0;v<A;v++)for(let T=0;T<2*(A-v)-1;T++){let N=Math.floor(T/2);T%2===0?(c(R[v][N+1]),c(R[v+1][N]),c(R[v][N])):(c(R[v][N+1]),c(R[v+1][N+1]),c(R[v+1][N]))}}function h(S){let M=new C;for(let x=0;x<n.length;x+=3)M.x=n[x+0],M.y=n[x+1],M.z=n[x+2],M.normalize().multiplyScalar(S),n[x+0]=M.x,n[x+1]=M.y,n[x+2]=M.z}function u(){let S=new C;for(let M=0;M<n.length;M+=3){S.x=n[M+0],S.y=n[M+1],S.z=n[M+2];let x=m(S)/2/Math.PI+.5,w=f(S)/Math.PI+.5;s.push(x,1-w)}g(),d()}function d(){for(let S=0;S<s.length;S+=6){let M=s[S+0],x=s[S+2],w=s[S+4],A=Math.max(M,x,w),R=Math.min(M,x,w);A>.9&&R<.1&&(M<.2&&(s[S+0]+=1),x<.2&&(s[S+2]+=1),w<.2&&(s[S+4]+=1))}}function c(S){n.push(S.x,S.y,S.z)}function p(S,M){let x=S*3;M.x=t[x+0],M.y=t[x+1],M.z=t[x+2]}function g(){let S=new C,M=new C,x=new C,w=new C,A=new K,R=new K,v=new K;for(let T=0,N=0;T<n.length;T+=9,N+=6){S.set(n[T+0],n[T+1],n[T+2]),M.set(n[T+3],n[T+4],n[T+5]),x.set(n[T+6],n[T+7],n[T+8]),A.set(s[N+0],s[N+1]),R.set(s[N+2],s[N+3]),v.set(s[N+4],s[N+5]),w.copy(S).add(M).add(x).divideScalar(3);let I=m(w);_(A,N+0,S,I),_(R,N+2,M,I),_(v,N+4,x,I)}}function _(S,M,x,w){w<0&&S.x===1&&(s[M]=S.x-1),x.x===0&&x.z===0&&(s[M]=w/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function f(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zd(t.vertices,t.indices,t.radius,t.detail)}},Jd=class Kd extends Ea{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,a=1/r,n=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-a,-r,0,-a,r,0,a,-r,0,a,r,-a,-r,0,-a,r,0,a,-r,0,a,r,0,-r,0,-a,r,0,-a,-r,0,a,r,0,a],s=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(n,s,t,i),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Kd(t.radius,t.detail)}},ns=new C,ss=new C,fl=new C,os=new ir,$d=class extends Ye{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(Nr*t),a=e.getIndex(),n=e.getAttribute("position"),s=a?a.count:n.count,o=[0,0,0],l=["a","b","c"],h=new Array(3),u={},d=[];for(let c=0;c<s;c+=3){a?(o[0]=a.getX(c),o[1]=a.getX(c+1),o[2]=a.getX(c+2)):(o[0]=c,o[1]=c+1,o[2]=c+2);let{a:p,b:g,c:_}=os;if(p.fromBufferAttribute(n,o[0]),g.fromBufferAttribute(n,o[1]),_.fromBufferAttribute(n,o[2]),os.getNormal(fl),h[0]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,h[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,h[2]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let m=0;m<3;m++){let f=(m+1)%3,S=h[m],M=h[f],x=os[l[m]],w=os[l[f]],A=`${S}_${M}`,R=`${M}_${S}`;R in u&&u[R]?(fl.dot(u[R].normal)<=r&&(d.push(x.x,x.y,x.z),d.push(w.x,w.y,w.z)),u[R]=null):A in u||(u[A]={index0:o[m],index1:o[f],normal:fl.clone()})}}for(let c in u)if(u[c]){let{index0:p,index1:g}=u[c];ns.fromBufferAttribute(n,p),ss.fromBufferAttribute(n,g),d.push(ns.x,ns.y,ns.z),d.push(ss.x,ss.y,ss.z)}this.setAttribute("position",new be(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},_i=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ue("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let n=1;n<=e;n++)i=this.getPoint(n/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,a=i.length,n;t?n=t:n=e*i[a-1];let s=0,o=a-1,l;for(;s<=o;)if(r=Math.floor(s+(o-s)/2),l=i[r]-n,l<0)s=r+1;else if(l>0)o=r-1;else{o=r;break}if(r=o,i[r]===n)return r/(a-1);let h=i[r],u=i[r+1]-h,d=(n-h)/u;return(r+d)/(a-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),n=this.getPoint(r),s=t||(a.isVector2?new K:new C);return s.copy(n).sub(a).normalize(),s}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new C,r=[],a=[],n=[],s=new C,o=new He;for(let c=0;c<=e;c++){let p=c/e;r[c]=this.getTangentAt(p,new C)}a[0]=new C,n[0]=new C;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),s.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],s),n[0].crossVectors(r[0],a[0]);for(let c=1;c<=e;c++){if(a[c]=a[c-1].clone(),n[c]=n[c-1].clone(),s.crossVectors(r[c-1],r[c]),s.length()>Number.EPSILON){s.normalize();let p=Math.acos(Ve(r[c-1].dot(r[c]),-1,1));a[c].applyMatrix4(o.makeRotationAxis(s,p))}n[c].crossVectors(r[c],a[c])}if(t===!0){let c=Math.acos(Ve(a[0].dot(a[e]),-1,1));c/=e,r[0].dot(s.crossVectors(a[0],a[e]))>0&&(c=-c);for(let p=1;p<=e;p++)a[p].applyMatrix4(o.makeRotationAxis(r[p],c*p)),n[p].crossVectors(r[p],a[p])}return{tangents:r,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Po=class extends _i{constructor(e=0,t=0,i=1,r=1,a=0,n=Math.PI*2,s=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=n,this.aClockwise=s,this.aRotation=o}getPoint(e,t=new K){let i=t,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,n=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(n?a=0:a=r),this.aClockwise===!0&&!n&&(a===r?a=-r:a=a-r);let s=this.aStartAngle+e*a,o=this.aX+this.xRadius*Math.cos(s),l=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=o-this.aX,c=l-this.aY;o=d*h-c*u+this.aX,l=d*u+c*h+this.aY}return i.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Qd=class extends Po{constructor(e,t,i,r,a,n){super(e,t,i,i,r,a,n),this.isArcCurve=!0,this.type="ArcCurve"}};function Mh(){let e=0,t=0,i=0,r=0;function a(n,s,o,l){e=n,t=o,i=-3*n+3*s-2*o-l,r=2*n-2*s+o+l}return{initCatmullRom:function(n,s,o,l,h){a(s,o,h*(o-n),h*(l-s))},initNonuniformCatmullRom:function(n,s,o,l,h,u,d){let c=(s-n)/h-(o-n)/(h+u)+(o-s)/u,p=(o-s)/u-(l-s)/(u+d)+(l-o)/d;c*=u,p*=u,a(s,o,c,p)},calc:function(n){let s=n*n,o=s*n;return e+t*n+i*s+r*o}}}var Lu=new C,Nu=new C,ml=new Mh,gl=new Mh,_l=new Mh,ep=class extends _i{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new C){let i=t,r=this.points,a=r.length,n=(a-(this.closed?0:1))*e,s=Math.floor(n),o=n-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/a)+1)*a:o===0&&s===a-1&&(s=a-2,o=1);let l,h;this.closed||s>0?l=r[(s-1)%a]:(Nu.subVectors(r[0],r[1]).add(r[0]),l=Nu);let u=r[s%a],d=r[(s+1)%a];if(this.closed||s+2<a?h=r[(s+2)%a]:(Lu.subVectors(r[a-1],r[a-2]).add(r[a-1]),h=Lu),this.curveType==="centripetal"||this.curveType==="chordal"){let c=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),c),g=Math.pow(u.distanceToSquared(d),c),_=Math.pow(d.distanceToSquared(h),c);g<1e-4&&(g=1),p<1e-4&&(p=g),_<1e-4&&(_=g),ml.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,p,g,_),gl.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,p,g,_),_l.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,p,g,_)}else this.curveType==="catmullrom"&&(ml.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),gl.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),_l.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(ml.calc(o),gl.calc(o),_l.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new C().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Du(e,t,i,r,a){let n=(r-t)*.5,s=(a-i)*.5,o=e*e,l=e*o;return(2*i-2*r+n+s)*l+(-3*i+3*r-2*n-s)*o+n*e+i}function Hg(e,t){let i=1-e;return i*i*t}function Wg(e,t){return 2*(1-e)*e*t}function Xg(e,t){return e*e*t}function tn(e,t,i,r){return Hg(e,t)+Wg(e,i)+Xg(e,r)}function jg(e,t){let i=1-e;return i*i*i*t}function qg(e,t){let i=1-e;return 3*i*i*e*t}function Yg(e,t){return 3*(1-e)*e*e*t}function Zg(e,t){return e*e*e*t}function rn(e,t,i,r,a){return jg(e,t)+qg(e,i)+Yg(e,r)+Zg(e,a)}var Sh=class extends _i{constructor(e=new K,t=new K,i=new K,r=new K){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new K){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(rn(e,r.x,a.x,n.x,s.x),rn(e,r.y,a.y,n.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},tp=class extends _i{constructor(e=new C,t=new C,i=new C,r=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new C){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(rn(e,r.x,a.x,n.x,s.x),rn(e,r.y,a.y,n.y,s.y),rn(e,r.z,a.z,n.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bh=class extends _i{constructor(e=new K,t=new K){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new K){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ip=class extends _i{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Th=class extends _i{constructor(e=new K,t=new K,i=new K){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new K){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(tn(e,r.x,a.x,n.x),tn(e,r.y,a.y,n.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Eh=class extends _i{constructor(e=new C,t=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new C){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(tn(e,r.x,a.x,n.x),tn(e,r.y,a.y,n.y),tn(e,r.z,a.z,n.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wh=class extends _i{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new K){let i=t,r=this.points,a=(r.length-1)*e,n=Math.floor(a),s=a-n,o=r[n===0?n:n-1],l=r[n],h=r[n>r.length-2?r.length-1:n+1],u=r[n>r.length-3?r.length-1:n+2];return i.set(Du(s,o.x,l.x,h.x,u.x),Du(s,o.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new K().fromArray(r))}return this}},mo=Object.freeze({__proto__:null,ArcCurve:Qd,CatmullRomCurve3:ep,CubicBezierCurve:Sh,CubicBezierCurve3:tp,EllipseCurve:Po,LineCurve:bh,LineCurve3:ip,QuadraticBezierCurve:Th,QuadraticBezierCurve3:Eh,SplineCurve:wh}),rp=class extends _i{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mo[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let n=r[a]-i,s=this.curves[a],o=s.getLength(),l=o===0?0:1-n/o;return s.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let n=a[r],s=n.isEllipseCurve?e*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?e*n.points.length:e,o=n.getPoints(s);for(let l=0;l<o.length;l++){let h=o[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new mo[r.type]().fromJSON(r))}return this}},gn=class extends rp{constructor(e){super(),this.type="Path",this.currentPoint=new K,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new bh(this.currentPoint.clone(),new K(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new Th(this.currentPoint.clone(),new K(e,t),new K(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,n){let s=new Sh(this.currentPoint.clone(),new K(e,t),new K(i,r),new K(a,n));return this.curves.push(s),this.currentPoint.set(a,n),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new wh(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,n){let s=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+s,t+o,i,r,a,n),this}absarc(e,t,i,r,a,n){return this.absellipse(e,t,i,i,r,a,n),this}ellipse(e,t,i,r,a,n,s,o){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,a,n,s,o),this}absellipse(e,t,i,r,a,n,s,o){let l=new Po(e,t,i,r,a,n,s,o);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},wn=class extends gn{constructor(e){super(e),this.uuid=ri(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new gn().fromJSON(r))}return this}};function Jg(e,t,i=2){let r=t&&t.length,a=r?t[0]*i:e.length,n=ap(e,0,a,i,!0),s=[];if(!n||n.next===n.prev)return s;let o,l,h;if(r&&(n=t0(e,t,n,i)),e.length>80*i){o=e[0],l=e[1];let u=o,d=l;for(let c=i;c<a;c+=i){let p=e[c],g=e[c+1];p<o&&(o=p),g<l&&(l=g),p>u&&(u=p),g>d&&(d=g)}h=Math.max(u-o,d-l),h=h!==0?32767/h:0}return _n(n,s,i,o,l,h,0),s}function ap(e,t,i,r,a){let n;if(a===d0(e,t,i,r)>0)for(let s=t;s<i;s+=r)n=Uu(s/r|0,e[s],e[s+1],n);else for(let s=i-r;s>=t;s-=r)n=Uu(s/r|0,e[s],e[s+1],n);return n&&Ma(n,n.next)&&(xn(n),n=n.next),n}function Br(e,t){if(!e)return e;t||(t=e);let i=e,r;do if(r=!1,!i.steiner&&(Ma(i,i.next)||vt(i.prev,i,i.next)===0)){if(xn(i),i=t=i.prev,i===i.next)break;r=!0}else i=i.next;while(r||i!==t);return t}function _n(e,t,i,r,a,n,s){if(!e)return;!s&&n&&s0(e,r,a,n);let o=e;for(;e.prev!==e.next;){let l=e.prev,h=e.next;if(n?$g(e,r,a,n):Kg(e)){t.push(l.i,e.i,h.i),xn(e),e=h.next,o=h.next;continue}if(e=h,e===o){s?s===1?(e=Qg(Br(e),t),_n(e,t,i,r,a,n,2)):s===2&&e0(e,t,i,r,a,n):_n(Br(e),t,i,r,a,n,1);break}}}function Kg(e){let t=e.prev,i=e,r=e.next;if(vt(t,i,r)>=0)return!1;let a=t.x,n=i.x,s=r.x,o=t.y,l=i.y,h=r.y,u=Math.min(a,n,s),d=Math.min(o,l,h),c=Math.max(a,n,s),p=Math.max(o,l,h),g=r.next;for(;g!==t;){if(g.x>=u&&g.x<=c&&g.y>=d&&g.y<=p&&Wa(a,o,n,l,s,h,g.x,g.y)&&vt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function $g(e,t,i,r){let a=e.prev,n=e,s=e.next;if(vt(a,n,s)>=0)return!1;let o=a.x,l=n.x,h=s.x,u=a.y,d=n.y,c=s.y,p=Math.min(o,l,h),g=Math.min(u,d,c),_=Math.max(o,l,h),m=Math.max(u,d,c),f=Gl(p,g,t,i,r),S=Gl(_,m,t,i,r),M=e.prevZ,x=e.nextZ;for(;M&&M.z>=f&&x&&x.z<=S;){if(M.x>=p&&M.x<=_&&M.y>=g&&M.y<=m&&M!==a&&M!==s&&Wa(o,u,l,d,h,c,M.x,M.y)&&vt(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=p&&x.x<=_&&x.y>=g&&x.y<=m&&x!==a&&x!==s&&Wa(o,u,l,d,h,c,x.x,x.y)&&vt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=f;){if(M.x>=p&&M.x<=_&&M.y>=g&&M.y<=m&&M!==a&&M!==s&&Wa(o,u,l,d,h,c,M.x,M.y)&&vt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=S;){if(x.x>=p&&x.x<=_&&x.y>=g&&x.y<=m&&x!==a&&x!==s&&Wa(o,u,l,d,h,c,x.x,x.y)&&vt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Qg(e,t){let i=e;do{let r=i.prev,a=i.next.next;!Ma(r,a)&&sp(r,i,i.next,a)&&vn(r,a)&&vn(a,r)&&(t.push(r.i,i.i,a.i),xn(i),xn(i.next),i=e=a),i=i.next}while(i!==e);return Br(i)}function e0(e,t,i,r,a,n){let s=e;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&h0(s,o)){let l=op(s,o);s=Br(s,s.next),l=Br(l,l.next),_n(s,t,i,r,a,n,0),_n(l,t,i,r,a,n,0);return}o=o.next}s=s.next}while(s!==e)}function t0(e,t,i,r){let a=[];for(let n=0,s=t.length;n<s;n++){let o=t[n]*r,l=n<s-1?t[n+1]*r:e.length,h=ap(e,o,l,r,!1);h===h.next&&(h.steiner=!0),a.push(l0(h))}a.sort(i0);for(let n=0;n<a.length;n++)i=r0(a[n],i);return i}function i0(e,t){let i=e.x-t.x;if(i===0&&(i=e.y-t.y,i===0)){let r=(e.next.y-e.y)/(e.next.x-e.x),a=(t.next.y-t.y)/(t.next.x-t.x);i=r-a}return i}function r0(e,t){let i=a0(e,t);if(!i)return t;let r=op(i,e);return Br(r,r.next),Br(i,i.next)}function a0(e,t){let i=t,r=e.x,a=e.y,n=-1/0,s;if(Ma(e,i))return i;do{if(Ma(e,i.next))return i.next;if(a<=i.y&&a>=i.next.y&&i.next.y!==i.y){let d=i.x+(a-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(d<=r&&d>n&&(n=d,s=i.x<i.next.x?i:i.next,d===r))return s}i=i.next}while(i!==t);if(!s)return null;let o=s,l=s.x,h=s.y,u=1/0;i=s;do{if(r>=i.x&&i.x>=l&&r!==i.x&&np(a<h?r:n,a,l,h,a<h?n:r,a,i.x,i.y)){let d=Math.abs(a-i.y)/(r-i.x);vn(i,e)&&(d<u||d===u&&(i.x>s.x||i.x===s.x&&n0(s,i)))&&(s=i,u=d)}i=i.next}while(i!==o);return s}function n0(e,t){return vt(e.prev,e,t.prev)<0&&vt(t.next,e,e.next)<0}function s0(e,t,i,r){let a=e;do a.z===0&&(a.z=Gl(a.x,a.y,t,i,r)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==e);a.prevZ.nextZ=null,a.prevZ=null,o0(a)}function o0(e){let t,i=1;do{let r=e,a;e=null;let n=null;for(t=0;r;){t++;let s=r,o=0;for(let h=0;h<i&&(o++,s=s.nextZ,!!s);h++);let l=i;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||r.z<=s.z)?(a=r,r=r.nextZ,o--):(a=s,s=s.nextZ,l--),n?n.nextZ=a:e=a,a.prevZ=n,n=a;r=s}n.nextZ=null,i*=2}while(t>1);return e}function Gl(e,t,i,r,a){return e=(e-i)*a|0,t=(t-r)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function l0(e){let t=e,i=e;do(t.x<i.x||t.x===i.x&&t.y<i.y)&&(i=t),t=t.next;while(t!==e);return i}function np(e,t,i,r,a,n,s,o){return(a-s)*(t-o)>=(e-s)*(n-o)&&(e-s)*(r-o)>=(i-s)*(t-o)&&(i-s)*(n-o)>=(a-s)*(r-o)}function Wa(e,t,i,r,a,n,s,o){return!(e===s&&t===o)&&np(e,t,i,r,a,n,s,o)}function h0(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!u0(e,t)&&(vn(e,t)&&vn(t,e)&&c0(e,t)&&(vt(e.prev,e,t.prev)||vt(e,t.prev,t))||Ma(e,t)&&vt(e.prev,e,e.next)>0&&vt(t.prev,t,t.next)>0)}function vt(e,t,i){return(t.y-e.y)*(i.x-t.x)-(t.x-e.x)*(i.y-t.y)}function Ma(e,t){return e.x===t.x&&e.y===t.y}function sp(e,t,i,r){let a=hs(vt(e,t,i)),n=hs(vt(e,t,r)),s=hs(vt(i,r,e)),o=hs(vt(i,r,t));return!!(a!==n&&s!==o||a===0&&ls(e,i,t)||n===0&&ls(e,r,t)||s===0&&ls(i,e,r)||o===0&&ls(i,t,r))}function ls(e,t,i){return t.x<=Math.max(e.x,i.x)&&t.x>=Math.min(e.x,i.x)&&t.y<=Math.max(e.y,i.y)&&t.y>=Math.min(e.y,i.y)}function hs(e){return e>0?1:e<0?-1:0}function u0(e,t){let i=e;do{if(i.i!==e.i&&i.next.i!==e.i&&i.i!==t.i&&i.next.i!==t.i&&sp(i,i.next,e,t))return!0;i=i.next}while(i!==e);return!1}function vn(e,t){return vt(e.prev,e,e.next)<0?vt(e,t,e.next)>=0&&vt(e,e.prev,t)>=0:vt(e,t,e.prev)<0||vt(e,e.next,t)<0}function c0(e,t){let i=e,r=!1,a=(e.x+t.x)/2,n=(e.y+t.y)/2;do i.y>n!=i.next.y>n&&i.next.y!==i.y&&a<(i.next.x-i.x)*(n-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==e);return r}function op(e,t){let i=kl(e.i,e.x,e.y),r=kl(t.i,t.x,t.y),a=e.next,n=t.prev;return e.next=t,t.prev=e,i.next=a,a.prev=i,r.next=i,i.prev=r,n.next=r,r.prev=n,r}function Uu(e,t,i,r){let a=kl(e,t,i);return r?(a.next=r.next,a.prev=r,r.next.prev=a,r.next=a):(a.prev=a,a.next=a),a}function xn(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function kl(e,t,i){return{i:e,x:t,y:i,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function d0(e,t,i,r){let a=0;for(let n=t,s=i-r;n<i;n+=r)a+=(e[s]-e[n])*(e[n+1]+e[s+1]),s=n;return a}var p0=class{static triangulate(e,t,i=2){return Jg(e,t,i)}},zi=class lp{static area(t){let i=t.length,r=0;for(let a=i-1,n=0;n<i;a=n++)r+=t[a].x*t[n].y-t[n].x*t[a].y;return r*.5}static isClockWise(t){return lp.area(t)<0}static triangulateShape(t,i){let r=[],a=[],n=[];Ou(t),Fu(r,t);let s=t.length;i.forEach(Ou);for(let l=0;l<i.length;l++)a.push(s),s+=i[l].length,Fu(r,i[l]);let o=p0.triangulate(r,a);for(let l=0;l<o.length;l+=3)n.push(o.slice(l,l+3));return n}};function Ou(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Fu(e,t){for(let i=0;i<t.length;i++)e.push(t[i].x),e.push(t[i].y)}var hp=class up extends Ye{constructor(t=new wn([new K(.5,.5),new K(-.5,.5),new K(-.5,-.5),new K(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:i},t=Array.isArray(t)?t:[t];let r=this,a=[],n=[];for(let o=0,l=t.length;o<l;o++){let h=t[o];s(h)}this.setAttribute("position",new be(a,3)),this.setAttribute("uv",new be(n,2)),this.computeVertexNormals();function s(o){let l=[],h=i.curveSegments!==void 0?i.curveSegments:12,u=i.steps!==void 0?i.steps:1,d=i.depth!==void 0?i.depth:1,c=i.bevelEnabled!==void 0?i.bevelEnabled:!0,p=i.bevelThickness!==void 0?i.bevelThickness:.2,g=i.bevelSize!==void 0?i.bevelSize:p-.1,_=i.bevelOffset!==void 0?i.bevelOffset:0,m=i.bevelSegments!==void 0?i.bevelSegments:3,f=i.extrudePath,S=i.UVGenerator!==void 0?i.UVGenerator:f0,M,x=!1,w,A,R,v;if(f){M=f.getSpacedPoints(u),x=!0,c=!1;let Z=f.isCatmullRomCurve3?f.closed:!1;w=f.computeFrenetFrames(u,Z),A=new C,R=new C,v=new C}c||(m=0,p=0,g=0,_=0);let T=o.extractPoints(h),N=T.shape,I=T.holes;if(!zi.isClockWise(N)){N=N.reverse();for(let Z=0,ae=I.length;Z<ae;Z++){let ne=I[Z];zi.isClockWise(ne)&&(I[Z]=ne.reverse())}}function F(Z){let ae=10000000000000001e-36,ne=Z[0];for(let ye=1;ye<=Z.length;ye++){let Se=ye%Z.length,Re=Z[Se],De=Re.x-ne.x,We=Re.y-ne.y,je=De*De+We*We,P=Math.max(Math.abs(Re.x),Math.abs(Re.y),Math.abs(ne.x),Math.abs(ne.y)),mt=ae*P*P;if(je<=mt){Z.splice(Se,1),ye--;continue}ne=Re}}F(N),I.forEach(F);let X=I.length,G=N;for(let Z=0;Z<X;Z++){let ae=I[Z];N=N.concat(ae)}function k(Z,ae,ne){return ae||Pe("ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(ae,ne)}let j=N.length;function z(Z,ae,ne){let ye,Se,Re,De=Z.x-ae.x,We=Z.y-ae.y,je=ne.x-Z.x,P=ne.y-Z.y,mt=De*De+We*We,et=De*P-We*je;if(Math.abs(et)>Number.EPSILON){let Ke=Math.sqrt(mt),E=Math.sqrt(je*je+P*P),y=ae.x-We/Ke,L=ae.y+De/Ke,H=ne.x-P/E,J=ne.y+je/E,he=((H-y)*P-(J-L)*je)/(De*P-We*je);ye=y+De*he-Z.x,Se=L+We*he-Z.y;let pe=ye*ye+Se*Se;if(pe<=2)return new K(ye,Se);Re=Math.sqrt(pe/2)}else{let Ke=!1;De>Number.EPSILON?je>Number.EPSILON&&(Ke=!0):De<-Number.EPSILON?je<-Number.EPSILON&&(Ke=!0):Math.sign(We)===Math.sign(P)&&(Ke=!0),Ke?(ye=-We,Se=De,Re=Math.sqrt(mt)):(ye=De,Se=We,Re=Math.sqrt(mt/2))}return new K(ye/Re,Se/Re)}let Q=[];for(let Z=0,ae=G.length,ne=ae-1,ye=Z+1;Z<ae;Z++,ne++,ye++)ne===ae&&(ne=0),ye===ae&&(ye=0),Q[Z]=z(G[Z],G[ne],G[ye]);let ie=[],re,_e=Q.concat();for(let Z=0,ae=X;Z<ae;Z++){let ne=I[Z];re=[];for(let ye=0,Se=ne.length,Re=Se-1,De=ye+1;ye<Se;ye++,Re++,De++)Re===Se&&(Re=0),De===Se&&(De=0),re[ye]=z(ne[ye],ne[Re],ne[De]);ie.push(re),_e=_e.concat(re)}let Ce;if(m===0)Ce=zi.triangulateShape(G,I);else{let Z=[],ae=[];for(let ne=0;ne<m;ne++){let ye=ne/m,Se=p*Math.cos(ye*Math.PI/2),Re=g*Math.sin(ye*Math.PI/2)+_;for(let De=0,We=G.length;De<We;De++){let je=k(G[De],Q[De],Re);ce(je.x,je.y,-Se),ye===0&&Z.push(je)}for(let De=0,We=X;De<We;De++){let je=I[De];re=ie[De];let P=[];for(let mt=0,et=je.length;mt<et;mt++){let Ke=k(je[mt],re[mt],Re);ce(Ke.x,Ke.y,-Se),ye===0&&P.push(Ke)}ye===0&&ae.push(P)}}Ce=zi.triangulateShape(Z,ae)}let it=Ce.length,nt=g+_;for(let Z=0;Z<j;Z++){let ae=c?k(N[Z],_e[Z],nt):N[Z];x?(R.copy(w.normals[0]).multiplyScalar(ae.x),A.copy(w.binormals[0]).multiplyScalar(ae.y),v.copy(M[0]).add(R).add(A),ce(v.x,v.y,v.z)):ce(ae.x,ae.y,0)}for(let Z=1;Z<=u;Z++)for(let ae=0;ae<j;ae++){let ne=c?k(N[ae],_e[ae],nt):N[ae];x?(R.copy(w.normals[Z]).multiplyScalar(ne.x),A.copy(w.binormals[Z]).multiplyScalar(ne.y),v.copy(M[Z]).add(R).add(A),ce(v.x,v.y,v.z)):ce(ne.x,ne.y,d/u*Z)}for(let Z=m-1;Z>=0;Z--){let ae=Z/m,ne=p*Math.cos(ae*Math.PI/2),ye=g*Math.sin(ae*Math.PI/2)+_;for(let Se=0,Re=G.length;Se<Re;Se++){let De=k(G[Se],Q[Se],ye);ce(De.x,De.y,d+ne)}for(let Se=0,Re=I.length;Se<Re;Se++){let De=I[Se];re=ie[Se];for(let We=0,je=De.length;We<je;We++){let P=k(De[We],re[We],ye);x?ce(P.x,P.y+M[u-1].y,M[u-1].x+ne):ce(P.x,P.y,d+ne)}}}q(),oe();function q(){let Z=a.length/3;if(c){let ae=0,ne=j*ae;for(let ye=0;ye<it;ye++){let Se=Ce[ye];Ne(Se[2]+ne,Se[1]+ne,Se[0]+ne)}ae=u+m*2,ne=j*ae;for(let ye=0;ye<it;ye++){let Se=Ce[ye];Ne(Se[0]+ne,Se[1]+ne,Se[2]+ne)}}else{for(let ae=0;ae<it;ae++){let ne=Ce[ae];Ne(ne[2],ne[1],ne[0])}for(let ae=0;ae<it;ae++){let ne=Ce[ae];Ne(ne[0]+j*u,ne[1]+j*u,ne[2]+j*u)}}r.addGroup(Z,a.length/3-Z,0)}function oe(){let Z=a.length/3,ae=0;xe(G,ae),ae+=G.length;for(let ne=0,ye=I.length;ne<ye;ne++){let Se=I[ne];xe(Se,ae),ae+=Se.length}r.addGroup(Z,a.length/3-Z,1)}function xe(Z,ae){let ne=Z.length;for(;--ne>=0;){let ye=ne,Se=ne-1;Se<0&&(Se=Z.length-1);for(let Re=0,De=u+m*2;Re<De;Re++){let We=j*Re,je=j*(Re+1),P=ae+ye+We,mt=ae+Se+We,et=ae+Se+je,Ke=ae+ye+je;Be(P,mt,et,Ke)}}}function ce(Z,ae,ne){l.push(Z),l.push(ae),l.push(ne)}function Ne(Z,ae,ne){Le(Z),Le(ae),Le(ne);let ye=a.length/3,Se=S.generateTopUV(r,a,ye-3,ye-2,ye-1);Je(Se[0]),Je(Se[1]),Je(Se[2])}function Be(Z,ae,ne,ye){Le(Z),Le(ae),Le(ye),Le(ae),Le(ne),Le(ye);let Se=a.length/3,Re=S.generateSideWallUV(r,a,Se-6,Se-3,Se-2,Se-1);Je(Re[0]),Je(Re[1]),Je(Re[3]),Je(Re[1]),Je(Re[2]),Je(Re[3])}function Le(Z){a.push(l[Z*3+0]),a.push(l[Z*3+1]),a.push(l[Z*3+2])}function Je(Z){n.push(Z.x),n.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes,r=this.parameters.options;return m0(i,r,t)}static fromJSON(t,i){let r=[];for(let n=0,s=t.shapes.length;n<s;n++){let o=i[t.shapes[n]];r.push(o)}let a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new mo[a.type]().fromJSON(a)),new up(r,t.options)}},f0={generateTopUV:function(e,t,i,r,a){let n=t[i*3],s=t[i*3+1],o=t[r*3],l=t[r*3+1],h=t[a*3],u=t[a*3+1];return[new K(n,s),new K(o,l),new K(h,u)]},generateSideWallUV:function(e,t,i,r,a,n){let s=t[i*3],o=t[i*3+1],l=t[i*3+2],h=t[r*3],u=t[r*3+1],d=t[r*3+2],c=t[a*3],p=t[a*3+1],g=t[a*3+2],_=t[n*3],m=t[n*3+1],f=t[n*3+2];return Math.abs(o-u)<Math.abs(s-h)?[new K(s,1-l),new K(h,1-d),new K(c,1-g),new K(_,1-f)]:[new K(o,1-l),new K(u,1-d),new K(p,1-g),new K(m,1-f)]}};function m0(e,t,i){if(i.shapes=[],Array.isArray(e))for(let r=0,a=e.length;r<a;r++){let n=e[r];i.shapes.push(n.uuid)}else i.shapes.push(e.uuid);return i.options=Object.assign({},t),t.extrudePath!==void 0&&(i.options.extrudePath=t.extrudePath.toJSON()),i}var cp=class dp extends Ea{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,a=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],n=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,n,t,i),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new dp(t.radius,t.detail)}},pp=class fp extends Ye{constructor(t=[new K(0,-.5),new K(.5,0),new K(0,.5)],i=12,r=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:i,phiStart:r,phiLength:a},i=Math.floor(i),a=Ve(a,0,Math.PI*2);let n=[],s=[],o=[],l=[],h=[],u=1/i,d=new C,c=new K,p=new C,g=new C,_=new C,m=0,f=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:m=t[S+1].x-t[S].x,f=t[S+1].y-t[S].y,p.x=f*1,p.y=-m,p.z=f*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[S+1].x-t[S].x,f=t[S+1].y-t[S].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(g)}for(let S=0;S<=i;S++){let M=r+S*u*a,x=Math.sin(M),w=Math.cos(M);for(let A=0;A<=t.length-1;A++){d.x=t[A].x*x,d.y=t[A].y,d.z=t[A].x*w,s.push(d.x,d.y,d.z),c.x=S/i,c.y=A/(t.length-1),o.push(c.x,c.y);let R=l[3*A+0]*x,v=l[3*A+1],T=l[3*A+0]*w;h.push(R,v,T)}}for(let S=0;S<i;S++)for(let M=0;M<t.length-1;M++){let x=M+S*t.length,w=x,A=x+t.length,R=x+t.length+1,v=x+1;n.push(w,A,v),n.push(R,v,A)}this.setIndex(n),this.setAttribute("position",new be(s,3)),this.setAttribute("uv",new be(o,2)),this.setAttribute("normal",new be(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fp(t.points,t.segments,t.phiStart,t.phiLength)}},Ah=class mp extends Ea{constructor(t=1,i=0){let r=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],a=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(r,a,t,i),this.type="OctahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new mp(t.radius,t.detail)}},Lo=class gp extends Ye{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let n=t/2,s=i/2,o=Math.floor(r),l=Math.floor(a),h=o+1,u=l+1,d=t/o,c=i/l,p=[],g=[],_=[],m=[];for(let f=0;f<u;f++){let S=f*c-s;for(let M=0;M<h;M++){let x=M*d-n;g.push(x,-S,0),_.push(0,0,1),m.push(M/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let S=0;S<o;S++){let M=S+h*f,x=S+h*(f+1),w=S+1+h*(f+1),A=S+1+h*f;p.push(M,x,A),p.push(x,w,A)}this.setIndex(p),this.setAttribute("position",new be(g,3)),this.setAttribute("normal",new be(_,3)),this.setAttribute("uv",new be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gp(t.width,t.height,t.widthSegments,t.heightSegments)}},_p=class vp extends Ye{constructor(t=.5,i=1,r=32,a=1,n=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:r,phiSegments:a,thetaStart:n,thetaLength:s},r=Math.max(3,r),a=Math.max(1,a);let o=[],l=[],h=[],u=[],d=t,c=(i-t)/a,p=new C,g=new K;for(let _=0;_<=a;_++){for(let m=0;m<=r;m++){let f=n+m/r*s;p.x=d*Math.cos(f),p.y=d*Math.sin(f),l.push(p.x,p.y,p.z),h.push(0,0,1),g.x=(p.x/i+1)/2,g.y=(p.y/i+1)/2,u.push(g.x,g.y)}d+=c}for(let _=0;_<a;_++){let m=_*(r+1);for(let f=0;f<r;f++){let S=f+m,M=S,x=S+r+1,w=S+r+2,A=S+1;o.push(M,x,A),o.push(x,w,A)}}this.setIndex(o),this.setAttribute("position",new be(l,3)),this.setAttribute("normal",new be(h,3)),this.setAttribute("uv",new be(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vp(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},xp=class yp extends Ye{constructor(t=new wn([new K(0,.5),new K(-.5,-.5),new K(.5,-.5)]),i=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:i};let r=[],a=[],n=[],s=[],o=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let u=0;u<t.length;u++)h(t[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(r),this.setAttribute("position",new be(a,3)),this.setAttribute("normal",new be(n,3)),this.setAttribute("uv",new be(s,2));function h(u){let d=a.length/3,c=u.extractPoints(i),p=c.shape,g=c.holes;zi.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,f=g.length;m<f;m++){let S=g[m];zi.isClockWise(S)===!0&&(g[m]=S.reverse())}let _=zi.triangulateShape(p,g);for(let m=0,f=g.length;m<f;m++){let S=g[m];p=p.concat(S)}for(let m=0,f=p.length;m<f;m++){let S=p[m];a.push(S.x,S.y,0),n.push(0,0,1),s.push(S.x,S.y)}for(let m=0,f=_.length;m<f;m++){let S=_[m],M=S[0]+d,x=S[1]+d,w=S[2]+d;r.push(M,x,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes;return g0(i,t)}static fromJSON(t,i){let r=[];for(let a=0,n=t.shapes.length;a<n;a++){let s=i[t.shapes[a]];r.push(s)}return new yp(r,t.curveSegments)}};function g0(e,t){if(t.shapes=[],Array.isArray(e))for(let i=0,r=e.length;i<r;i++){let a=e[i];t.shapes.push(a.uuid)}else t.shapes.push(e.uuid);return t}var Ch=class Mp extends Ye{constructor(t=1,i=32,r=16,a=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:n,thetaStart:s,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(s+o,Math.PI),h=0,u=[],d=new C,c=new C,p=[],g=[],_=[],m=[];for(let f=0;f<=r;f++){let S=[],M=f/r,x=s+M*o,w=t*Math.cos(x),A=Math.sqrt(t*t-w*w),R=0;f===0&&s===0?R=.5/i:f===r&&l===Math.PI&&(R=-.5/i);for(let v=0;v<=i;v++){let T=v/i,N=a+T*n;d.x=-A*Math.cos(N),d.y=w,d.z=A*Math.sin(N),g.push(d.x,d.y,d.z),c.copy(d).normalize(),_.push(c.x,c.y,c.z),m.push(T+R,1-M),S.push(h++)}u.push(S)}for(let f=0;f<r;f++)for(let S=0;S<i;S++){let M=u[f][S+1],x=u[f][S],w=u[f+1][S],A=u[f+1][S+1];(f!==0||s>0)&&p.push(M,x,A),(f!==r-1||l<Math.PI)&&p.push(x,w,A)}this.setIndex(p),this.setAttribute("position",new be(g,3)),this.setAttribute("normal",new be(_,3)),this.setAttribute("uv",new be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mp(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Sp=class bp extends Ea{constructor(t=1,i=0){let r=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],a=[2,1,0,0,3,2,1,3,0,2,3,1];super(r,a,t,i),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new bp(t.radius,t.detail)}},Tp=class Ep extends Ye{constructor(t=1,i=.4,r=12,a=48,n=Math.PI*2,s=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:r,tubularSegments:a,arc:n,thetaStart:s,thetaLength:o},r=Math.floor(r),a=Math.floor(a);let l=[],h=[],u=[],d=[],c=new C,p=new C,g=new C;for(let _=0;_<=r;_++){let m=s+_/r*o;for(let f=0;f<=a;f++){let S=f/a*n;p.x=(t+i*Math.cos(m))*Math.cos(S),p.y=(t+i*Math.cos(m))*Math.sin(S),p.z=i*Math.sin(m),h.push(p.x,p.y,p.z),c.x=t*Math.cos(S),c.y=t*Math.sin(S),g.subVectors(p,c).normalize(),u.push(g.x,g.y,g.z),d.push(f/a),d.push(_/r)}}for(let _=1;_<=r;_++)for(let m=1;m<=a;m++){let f=(a+1)*_+m-1,S=(a+1)*(_-1)+m-1,M=(a+1)*(_-1)+m,x=(a+1)*_+m;l.push(f,S,x),l.push(S,M,x)}this.setIndex(l),this.setAttribute("position",new be(h,3)),this.setAttribute("normal",new be(u,3)),this.setAttribute("uv",new be(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ep(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},wp=class Ap extends Ye{constructor(t=1,i=.4,r=64,a=8,n=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:i,tubularSegments:r,radialSegments:a,p:n,q:s},r=Math.floor(r),a=Math.floor(a);let o=[],l=[],h=[],u=[],d=new C,c=new C,p=new C,g=new C,_=new C,m=new C,f=new C;for(let M=0;M<=r;++M){let x=M/r*n*Math.PI*2;S(x,n,s,t,p),S(x+.01,n,s,t,g),m.subVectors(g,p),f.addVectors(g,p),_.crossVectors(m,f),f.crossVectors(_,m),_.normalize(),f.normalize();for(let w=0;w<=a;++w){let A=w/a*Math.PI*2,R=-i*Math.cos(A),v=i*Math.sin(A);d.x=p.x+(R*f.x+v*_.x),d.y=p.y+(R*f.y+v*_.y),d.z=p.z+(R*f.z+v*_.z),l.push(d.x,d.y,d.z),c.subVectors(d,p).normalize(),h.push(c.x,c.y,c.z),u.push(M/r),u.push(w/a)}}for(let M=1;M<=r;M++)for(let x=1;x<=a;x++){let w=(a+1)*(M-1)+(x-1),A=(a+1)*M+(x-1),R=(a+1)*M+x,v=(a+1)*(M-1)+x;o.push(w,A,v),o.push(A,R,v)}this.setIndex(o),this.setAttribute("position",new be(l,3)),this.setAttribute("normal",new be(h,3)),this.setAttribute("uv",new be(u,2));function S(M,x,w,A,R){let v=Math.cos(M),T=Math.sin(M),N=w/x*M,I=Math.cos(N);R.x=A*(2+I)*.5*v,R.y=A*(2+I)*T*.5,R.z=A*Math.sin(N)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ap(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},Cp=class Rp extends Ye{constructor(t=new Eh(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),i=64,r=1,a=8,n=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:i,radius:r,radialSegments:a,closed:n};let s=t.computeFrenetFrames(i,n);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new C,l=new C,h=new K,u=new C,d=[],c=[],p=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new be(d,3)),this.setAttribute("normal",new be(c,3)),this.setAttribute("uv",new be(p,2));function _(){for(let M=0;M<i;M++)m(M);m(n===!1?i:0),S(),f()}function m(M){u=t.getPointAt(M/i,u);let x=s.normals[M],w=s.binormals[M];for(let A=0;A<=a;A++){let R=A/a*Math.PI*2,v=Math.sin(R),T=-Math.cos(R);l.x=T*x.x+v*w.x,l.y=T*x.y+v*w.y,l.z=T*x.z+v*w.z,l.normalize(),c.push(l.x,l.y,l.z),o.x=u.x+r*l.x,o.y=u.y+r*l.y,o.z=u.z+r*l.z,d.push(o.x,o.y,o.z)}}function f(){for(let M=1;M<=i;M++)for(let x=1;x<=a;x++){let w=(a+1)*(M-1)+(x-1),A=(a+1)*M+(x-1),R=(a+1)*M+x,v=(a+1)*(M-1)+x;g.push(w,A,v),g.push(A,R,v)}}function S(){for(let M=0;M<=i;M++)for(let x=0;x<=a;x++)h.x=M/i,h.y=x/a,p.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Rp(new mo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Ip=class extends Ye{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new C,a=new C;if(e.index!==null){let n=e.attributes.position,s=e.index,o=e.groups;o.length===0&&(o=[{start:0,count:s.count,materialIndex:0}]);for(let l=0,h=o.length;l<h;++l){let u=o[l],d=u.start,c=u.count;for(let p=d,g=d+c;p<g;p+=3)for(let _=0;_<3;_++){let m=s.getX(p+_),f=s.getX(p+(_+1)%3);r.fromBufferAttribute(n,m),a.fromBufferAttribute(n,f),Bu(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let n=e.attributes.position;for(let s=0,o=n.count/3;s<o;s++)for(let l=0;l<3;l++){let h=3*s+l,u=3*s+(l+1)%3;r.fromBufferAttribute(n,h),a.fromBufferAttribute(n,u),Bu(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new be(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Bu(e,t,i){let r=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`,a=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`;return i.has(r)===!0||i.has(a)===!0?!1:(i.add(r),i.add(a),!0)}var zu=Object.freeze({__proto__:null,BoxGeometry:En,CapsuleGeometry:Hd,CircleGeometry:Xd,ConeGeometry:yh,CylinderGeometry:xh,DodecahedronGeometry:Jd,EdgesGeometry:$d,ExtrudeGeometry:hp,IcosahedronGeometry:cp,LatheGeometry:pp,OctahedronGeometry:Ah,PlaneGeometry:Lo,PolyhedronGeometry:Ea,RingGeometry:_p,ShapeGeometry:xp,SphereGeometry:Ch,TetrahedronGeometry:Sp,TorusGeometry:Tp,TorusKnotGeometry:wp,TubeGeometry:Cp,WireframeGeometry:Ip}),Pp=class extends Nt{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ve(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Sa(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];if(Vu(a))a.isRenderTargetTexture?(ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone();else if(Array.isArray(a))if(Vu(a[0])){let n=[];for(let s=0,o=a.length;s<o;s++)n[s]=a[s].clone();t[i][r]=n}else t[i][r]=a.slice();else t[i][r]=a}}return t}function Vt(e){let t={};for(let i=0;i<e.length;i++){let r=Sa(e[i]);for(let a in r)t[a]=r[a]}return t}function Vu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function _0(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function Lp(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qe.workingColorSpace}var Np={clone:Sa,merge:Vt},v0=`void main() {
  	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
  }`,x0=`void main() {
  	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
  }`,hi=class extends Nt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=v0,this.fragmentShader=x0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Sa(e.uniforms),this.uniformsGroups=_0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new ve().setHex(r.value);break;case"v2":this.uniforms[i].value=new K().fromArray(r.value);break;case"v3":this.uniforms[i].value=new C().fromArray(r.value);break;case"v4":this.uniforms[i].value=new ct().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Xe().fromArray(r.value);break;case"m4":this.uniforms[i].value=new He().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Rh=class extends hi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ih=class extends Nt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ki,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Dp=class extends Ih{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new K(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ve(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Up=class extends Nt{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ve(16777215),this.specular=new ve(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ki,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=Sn,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Op=class extends Nt{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new ve(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ki,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Fp=class extends Nt{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ki,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},Bp=class extends Nt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ki,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=Sn,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ph=class extends Nt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Lh=class extends Nt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},zp=class extends Nt{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new ve(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ki,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}},Vp=class extends jt{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function Pr(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Gp(e){function t(a,n){return e[a]-e[n]}let i=e.length,r=new Array(i);for(let a=0;a!==i;++a)r[a]=a;return r.sort(t),r}function Hl(e,t,i){let r=e.length,a=new e.constructor(r);for(let n=0,s=0;s!==r;++n){let o=i[n]*t;for(let l=0;l!==t;++l)a[s++]=e[o+l]}return a}function kp(e,t,i,r){let a=1,n=e[0];for(;n!==void 0&&n[r]===void 0;)n=e[a++];if(n===void 0)return;let s=n[r];if(s!==void 0)if(Array.isArray(s))do s=n[r],s!==void 0&&(t.push(n.time),i.push(...s)),n=e[a++];while(n!==void 0);else if(s.toArray!==void 0)do s=n[r],s!==void 0&&(t.push(n.time),s.toArray(i,i.length)),n=e[a++];while(n!==void 0);else do s=n[r],s!==void 0&&(t.push(n.time),i.push(s)),n=e[a++];while(n!==void 0)}function y0(e,t,i,r,a=30){let n=e.clone();n.name=t;let s=[];for(let l=0;l<n.tracks.length;++l){let h=n.tracks[l],u=h.getValueSize(),d=[],c=[];for(let p=0;p<h.times.length;++p){let g=h.times[p]*a;if(!(g<i||g>=r)){d.push(h.times[p]);for(let _=0;_<u;++_)c.push(h.values[p*u+_])}}d.length!==0&&(h.times=Pr(d,h.times.constructor),h.values=Pr(c,h.values.constructor),s.push(h))}n.tracks=s;let o=1/0;for(let l=0;l<n.tracks.length;++l)o>n.tracks[l].times[0]&&(o=n.tracks[l].times[0]);for(let l=0;l<n.tracks.length;++l)n.tracks[l].shift(-1*o);return n.resetDuration(),n}function M0(e,t=0,i=e,r=30){r<=0&&(r=30);let a=i.tracks.length,n=t/r;for(let s=0;s<a;++s){let o=i.tracks[s],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let h=e.tracks.find(function(f){return f.name===o.name&&f.ValueTypeName===l});if(h===void 0)continue;let u=0,d=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=d/3);let c=0,p=h.getValueSize();h.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(c=p/3);let g=o.times.length-1,_;if(n<=o.times[0]){let f=u,S=d-u;_=o.values.slice(f,S)}else if(n>=o.times[g]){let f=g*d+u,S=f+d-u;_=o.values.slice(f,S)}else{let f=o.createInterpolant(),S=u,M=d-u;f.evaluate(n),_=f.resultBuffer.slice(S,M)}l==="quaternion"&&new Xt().fromArray(_).normalize().conjugate().toArray(_);let m=h.times.length;for(let f=0;f<m;++f){let S=f*p+c;if(l==="quaternion")Xt.multiplyQuaternionsFlat(h.values,S,_,0,h.values,S);else{let M=p-c*2;for(let x=0;x<M;++x)h.values[S+x]-=_[x]}}}return e.blendMode=uh,e}var S0=class{static convertArray(e,t){return Pr(e,t)}static isTypedArray(e){return cd(e)}static getKeyframeOrder(e){return Gp(e)}static sortedArray(e,t,i){return Hl(e,t,i)}static flattenJSON(e,t,i,r){kp(e,t,i,r)}static subclip(e,t,i,r,a=30){return y0(e,t,i,r,a)}static makeClipAdditive(e,t=0,i=e,r=30){return M0(e,t,i,r)}},wa=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];e:{t:{let n;i:{r:if(!(e<r)){for(let s=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(a=r,r=t[++i],e<r)break t}n=t.length;break i}if(!(e>=a)){let s=t[1];e<s&&(i=2,a=s);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=a,a=t[--i-1],e>=a)break t}n=i,i=0;break i}break e}for(;i<n;){let s=i+n>>>1;e<t[s]?n=s:i=s+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let n=0;n!==r;++n)t[n]=i[a+n];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Hp=class extends wa{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rr,endingEnd:Rr}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,n=e+1,s=r[a],o=r[n];if(s===void 0)switch(this.getSettings_().endingStart){case Ir:a=e,s=2*t-i;break;case hn:a=r.length-2,s=t+r[a]-r[a+1];break;default:a=e,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case Ir:n=e,o=2*i-t;break;case hn:n=1,o=i+r[1]-r[0];break;default:n=e-1,o=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-i),this._offsetPrev=a*h,this._offsetNext=n*h}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,c=this._weightNext,p=(i-t)/(r-t),g=p*p,_=g*p,m=-d*_+2*d*g-d*p,f=(1+d)*_+(-1.5-2*d)*g+(-.5+d)*p+1,S=(-1-c)*_+(1.5+c)*g+.5*p,M=c*_-c*g;for(let x=0;x!==s;++x)a[x]=m*n[h+x]+f*n[l+x]+S*n[o+x]+M*n[u+x];return a}},Nh=class extends wa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=(i-t)/(r-t),u=1-h;for(let d=0;d!==s;++d)a[d]=n[l+d]*u+n[o+d]*h;return a}},Wp=class extends wa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Xp=class extends wa{interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-t)/(r-t),g=1-p;for(let _=0;_!==s;++_)a[_]=n[l+_]*g+n[o+_]*p;return a}let d=s*2,c=e-1;for(let p=0;p!==s;++p){let g=n[l+p],_=n[o+p],m=c*d+p*2,f=u[m],S=u[m+1],M=e*d+p*2,x=h[M],w=h[M+1],A=(i-t)/(r-t),R,v,T,N,I;for(let F=0;F<8;F++){R=A*A,v=R*A,T=1-A,N=T*T,I=N*T;let X=I*t+3*N*A*f+3*T*R*x+v*r-i;if(Math.abs(X)<1e-10)break;let G=3*N*(f-t)+6*T*A*(x-f)+3*R*(r-x);if(Math.abs(G)<1e-10)break;A=A-X/G,A=Math.max(0,Math.min(1,A))}a[p]=I*g+3*N*A*S+3*T*R*w+v*_}return a}},ui=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Pr(t,this.TimeBufferType),this.values=Pr(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Pr(e.times,Array),values:Pr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Wp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Nh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Hp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Xp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ln:t=this.InterpolantFactoryMethodDiscrete;break;case co:t=this.InterpolantFactoryMethodLinear;break;case Ms:t=this.InterpolantFactoryMethodSmooth;break;case Ol:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ue("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ln;case this.InterpolantFactoryMethodLinear:return co;case this.InterpolantFactoryMethodSmooth:return Ms;case this.InterpolantFactoryMethodBezier:return Ol}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,n=r-1;for(;a!==r&&i[a]<e;)++a;for(;n!==-1&&i[n]>t;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Pe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(Pe("KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){Pe("KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(n!==null&&n>o){Pe("KeyframeTrack: Out of order keys.",this,s,o,n),e=!1;break}n=o}if(r!==void 0&&cd(r))for(let s=0,o=r.length;s!==o;++s){let l=r[s];if(isNaN(l)){Pe("KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Ms,a=e.length-1,n=1;for(let s=1;s<a;++s){let o=!1,l=e[s],h=e[s+1];if(l!==h&&(s!==1||l!==e[0]))if(r)o=!0;else{let u=s*i,d=u-i,c=u+i;for(let p=0;p!==i;++p){let g=t[u+p];if(g!==t[d+p]||g!==t[c+p]){o=!0;break}}}if(o){if(s!==n){e[n]=e[s];let u=s*i,d=n*i;for(let c=0;c!==i;++c)t[d+c]=t[u+c]}++n}}if(a>0){e[n]=e[a];for(let s=a*i,o=n*i,l=0;l!==i;++l)t[o+l]=t[s+l];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};ui.prototype.ValueTypeName="";ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=co;var zr=class extends ui{constructor(e,t,i){super(e,t,i)}};zr.prototype.ValueTypeName="bool";zr.prototype.ValueBufferType=Array;zr.prototype.DefaultInterpolation=ln;zr.prototype.InterpolantFactoryMethodLinear=void 0;zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Dh=class extends ui{constructor(e,t,i,r){super(e,t,i,r)}};Dh.prototype.ValueTypeName="color";var No=class extends ui{constructor(e,t,i,r){super(e,t,i,r)}};No.prototype.ValueTypeName="number";var jp=class extends wa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(i-t)/(r-t),l=e*s;for(let h=l+s;l!==h;l+=4)Xt.slerpFlat(a,0,n,l-s,n,l,o);return a}},Do=class extends ui{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new jp(this.times,this.values,this.getValueSize(),e)}};Do.prototype.ValueTypeName="quaternion";Do.prototype.InterpolantFactoryMethodSmooth=void 0;var Vr=class extends ui{constructor(e,t,i){super(e,t,i)}};Vr.prototype.ValueTypeName="string";Vr.prototype.ValueBufferType=Array;Vr.prototype.DefaultInterpolation=ln;Vr.prototype.InterpolantFactoryMethodLinear=void 0;Vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Uh=class extends ui{constructor(e,t,i,r){super(e,t,i,r)}};Uh.prototype.ValueTypeName="vector";var yn=class{constructor(e="",t=-1,i=[],r=bo){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=ri(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,r=1/(e.fps||1);for(let n=0,s=i.length;n!==s;++n)t.push(T0(i[n]).scale(r));let a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a.userData=JSON.parse(e.userData||"{}"),a}static toJSON(e){let t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let a=0,n=i.length;a!==n;++a)t.push(ui.toJSON(i[a]));return r}static CreateFromMorphTargetSequence(e,t,i,r){let a=t.length,n=[];for(let s=0;s<a;s++){let o=[],l=[];o.push((s+a-1)%a,s,(s+1)%a),l.push(0,1,0);let h=Gp(o);o=Hl(o,1,h),l=Hl(l,1,h),!r&&o[0]===0&&(o.push(a),l.push(l[0])),n.push(new No(".morphTargetInfluences["+t[s].name+"]",o,l).scale(1/i))}return new this(e,-1,n)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let r={},a=/^([\w-]*?)([\d]+)$/;for(let s=0,o=e.length;s<o;s++){let l=e[s],h=l.name.match(a);if(h&&h.length>1){let u=h[1],d=r[u];d||(r[u]=d=[]),d.push(l)}}let n=[];for(let s in r)n.push(this.CreateFromMorphTargetSequence(s,r[s],t,i));return n}resetDuration(){let e=this.tracks,t=0;for(let i=0,r=e.length;i!==r;++i){let a=this.tracks[i];t=Math.max(t,a.times[a.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function b0(e){switch(e.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return No;case"vector":case"vector2":case"vector3":case"vector4":return Uh;case"color":return Dh;case"quaternion":return Do;case"bool":case"boolean":return zr;case"string":return Vr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+e)}function T0(e){if(e.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=b0(e.type);if(e.times===void 0){let i=[],r=[];kp(e.keys,i,r,"value"),e.times=i,e.values=r}return t.parse!==void 0?t.parse(e):new t(e.name,e.times,e.values,e.interpolation)}var Ti={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Gu(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Gu(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Gu(e){try{let t=e.slice(e.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Oh=class{constructor(e,t,i){let r=this,a=!1,n=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){s++,a===!1&&r.onStart!==void 0&&r.onStart(h,n,s),a=!0},this.itemEnd=function(h){n++,r.onProgress!==void 0&&r.onProgress(h,n,s),n===s&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let c=l[u],p=l[u+1];if(c.global&&(c.lastIndex=0),c.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},qp=new Oh,$t=class{constructor(e){this.manager=e!==void 0?e:qp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};$t.DEFAULT_MATERIAL_NAME="__DEFAULT";var Oi={},E0=class extends Error{constructor(e,t){super(e),this.response=t}},Wi=class extends $t{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=Ti.get(`file:${e}`);if(a!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0);return}if(Oi[e]!==void 0){Oi[e].push({onLoad:t,onProgress:i,onError:r});return}Oi[e]=[],Oi[e].push({onLoad:t,onProgress:i,onError:r});let n=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),s=this.mimeType,o=this.responseType;fetch(n).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&ue("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Oi[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),c=d?parseInt(d):0,p=c!==0,g=0,_=new ReadableStream({start(m){f();function f(){u.read().then(({done:S,value:M})=>{if(S)m.close();else{g+=M.byteLength;let x=new ProgressEvent("progress",{lengthComputable:p,loaded:g,total:c});for(let w=0,A=h.length;w<A;w++){let R=h[w];R.onProgress&&R.onProgress(x)}m.enqueue(M),f()}},S=>{m.error(S)})}}});return new Response(_)}else throw new E0(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(o){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,s));case"json":return l.json();default:if(s==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(s),u=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(u);return l.arrayBuffer().then(c=>d.decode(c))}}}).then(l=>{Ti.add(`file:${e}`,l);let h=Oi[e];delete Oi[e];for(let u=0,d=h.length;u<d;u++){let c=h[u];c.onLoad&&c.onLoad(l)}}).catch(l=>{let h=Oi[e];if(h===void 0)throw this.manager.itemError(e),l;delete Oi[e];for(let u=0,d=h.length;u<d;u++){let c=h[u];c.onError&&c.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},w0=class extends $t{constructor(e){super(e)}load(e,t,i,r){let a=this,n=new Wi(this.manager);n.setPath(this.path),n.setRequestHeader(this.requestHeader),n.setWithCredentials(this.withCredentials),n.load(e,function(s){try{t(a.parse(JSON.parse(s)))}catch(o){r?r(o):Pe(o),a.manager.itemError(e)}},i,r)}parse(e){let t=[];for(let i=0;i<e.length;i++){let r=yn.parse(e[i]);t.push(r)}return t}},A0=class extends $t{constructor(e){super(e)}load(e,t,i,r){let a=this,n=[],s=new Io,o=new Wi(this.manager);o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(a.withCredentials);let l=0;function h(u){o.load(e[u],function(d){let c=a.parse(d,!0);n[u]={width:c.width,height:c.height,format:c.format,mipmaps:c.mipmaps},l+=1,l===6&&(c.mipmapCount===1&&(s.minFilter=gt),s.image=n,s.format=c.format,s.needsUpdate=!0,t&&t(s))},i,r)}if(Array.isArray(e))for(let u=0,d=e.length;u<d;++u)h(u);else o.load(e,function(u){let d=a.parse(u,!0);if(d.isCubemap){let c=d.mipmaps.length/d.mipmapCount;for(let p=0;p<c;p++){n[p]={mipmaps:[]};for(let g=0;g<d.mipmapCount;g++)n[p].mipmaps.push(d.mipmaps[p*d.mipmapCount+g]),n[p].format=d.format,n[p].width=d.width,n[p].height=d.height}s.image=n}else s.image.width=d.width,s.image.height=d.height,s.mipmaps=d.mipmaps;d.mipmapCount===1&&(s.minFilter=gt),s.format=d.format,s.needsUpdate=!0,t&&t(s)},i,r);return s}},aa=new WeakMap,Mn=class extends $t{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,n=Ti.get(`image:${e}`);if(n!==void 0){if(n.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(n),a.manager.itemEnd(e)},0);else{let u=aa.get(n);u===void 0&&(u=[],aa.set(n,u)),u.push({onLoad:t,onError:r})}return n}let s=pn("img");function o(){h(),t&&t(this);let u=aa.get(this)||[];for(let d=0;d<u.length;d++){let c=u[d];c.onLoad&&c.onLoad(this)}aa.delete(this),a.manager.itemEnd(e)}function l(u){h(),r&&r(u),Ti.remove(`image:${e}`);let d=aa.get(this)||[];for(let c=0;c<d.length;c++){let p=d[c];p.onError&&p.onError(u)}aa.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){s.removeEventListener("load",o,!1),s.removeEventListener("error",l,!1)}return s.addEventListener("load",o,!1),s.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(s.crossOrigin=this.crossOrigin),Ti.add(`image:${e}`,s),a.manager.itemStart(e),s.src=e,s}},C0=class extends $t{constructor(e){super(e)}load(e,t,i,r){let a=new Tn;a.colorSpace=Zt;let n=new Mn(this.manager);n.setCrossOrigin(this.crossOrigin),n.setPath(this.path);let s=0;function o(l){n.load(e[l],function(h){a.images[l]=h,s++,s===6&&(a.needsUpdate=!0,t&&t(a))},void 0,r)}for(let l=0;l<e.length;++l)o(l);return a}},R0=class extends $t{constructor(e){super(e)}load(e,t,i,r){let a=this,n=new oi,s=new Wi(this.manager);return s.setResponseType("arraybuffer"),s.setRequestHeader(this.requestHeader),s.setPath(this.path),s.setWithCredentials(a.withCredentials),s.load(e,function(o){let l;try{l=a.parse(o)}catch(h){r!==void 0?r(h):Pe(h);return}a._applyTexData(n,l),t&&t(n,l)},i,r),n}createDataTexture(e){let t=new oi;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:Kt,e.wrapT=t.wrapT!==void 0?t.wrapT:Kt,e.magFilter=t.magFilter!==void 0?t.magFilter:gt,e.minFilter=t.minFilter!==void 0?t.minFilter:gt,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=bi),t.mipmapCount===1&&(e.minFilter=gt),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},I0=class extends $t{constructor(e){super(e)}load(e,t,i,r){let a=new Rt,n=new Mn(this.manager);return n.setCrossOrigin(this.crossOrigin),n.setPath(this.path),n.load(e,function(s){a.image=s,a.needsUpdate=!0,t!==void 0&&t(a)},i,r),a}},dr=class extends st{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ve(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Yp=class extends dr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(st.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},vl=new He,ku=new C,Hu=new C,Fh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new K(512,512),this.mapType=Jt,this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Or,this._frameExtents=new K(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;ku.setFromMatrixPosition(e.matrixWorld),t.position.copy(ku),Hu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hu),t.updateMatrixWorld(),vl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vl,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===Ur||t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(vl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},us=new C,cs=new Xt,yi=new C,Uo=class extends st{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(us,cs,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(us,cs,yi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(us,cs,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(us,cs,yi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},$i=new C,Wu=new K,Xu=new K,Pt=class extends Uo{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Nr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xa*2*Math.atan(Math.tan(Nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($i.x,$i.y).multiplyScalar(-e/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set($i.x,$i.y).multiplyScalar(-e/$i.z)}getViewSize(e,t){return this.getViewBounds(e,Wu,Xu),t.subVectors(Xu,Wu)}setViewOffset(e,t,i,r,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Nr*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*r/o,t-=n.offsetY*i/l,r*=n.width/o,i*=n.height/l}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},P0=class extends Fh{constructor(){super(new Pt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=xa*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(i!==t.fov||r!==t.aspect||a!==t.far)&&(t.fov=i,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Zp=class extends dr{constructor(e,t,i=0,r=Math.PI/3,a=0,n=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(st.DEFAULT_UP),this.updateMatrix(),this.target=new st,this.distance=i,this.angle=r,this.penumbra=a,this.decay=n,this.map=null,this.shadow=new P0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},L0=class extends Fh{constructor(){super(new Pt(90,1,.5,500)),this.isPointLightShadow=!0}},Jp=class extends dr{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new L0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},An=class extends Uo{constructor(e=-1,t=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,n=i+e,s=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=h*this.view.offsetY,o=s-h*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},N0=class extends Fh{constructor(){super(new An(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Kp=class extends dr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(st.DEFAULT_UP),this.updateMatrix(),this.target=new st,this.shadow=new N0}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},$p=class extends dr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},Qp=class extends dr{constructor(e,t,i=10,r=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=i,this.height=r}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},Bh=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new C)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let i=e.x,r=e.y,a=e.z,n=this.coefficients;return t.copy(n[0]).multiplyScalar(.282095),t.addScaledVector(n[1],.488603*r),t.addScaledVector(n[2],.488603*a),t.addScaledVector(n[3],.488603*i),t.addScaledVector(n[4],1.092548*(i*r)),t.addScaledVector(n[5],1.092548*(r*a)),t.addScaledVector(n[6],.315392*(3*a*a-1)),t.addScaledVector(n[7],1.092548*(i*a)),t.addScaledVector(n[8],.546274*(i*i-r*r)),t}getIrradianceAt(e,t){let i=e.x,r=e.y,a=e.z,n=this.coefficients;return t.copy(n[0]).multiplyScalar(.886227),t.addScaledVector(n[1],2*.511664*r),t.addScaledVector(n[2],2*.511664*a),t.addScaledVector(n[3],2*.511664*i),t.addScaledVector(n[4],2*.429043*i*r),t.addScaledVector(n[5],2*.429043*r*a),t.addScaledVector(n[6],.743125*a*a-.247708),t.addScaledVector(n[7],2*.429043*i*a),t.addScaledVector(n[8],.429043*(i*i-r*r)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let i=0;i<9;i++)this.coefficients[i].addScaledVector(e.coefficients[i],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let i=0;i<9;i++)this.coefficients[i].lerp(e.coefficients[i],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let i=this.coefficients;for(let r=0;r<9;r++)i[r].fromArray(e,t+r*3);return this}toArray(e=[],t=0){let i=this.coefficients;for(let r=0;r<9;r++)i[r].toArray(e,t+r*3);return e}static getBasisAt(e,t){let i=e.x,r=e.y,a=e.z;t[0]=.282095,t[1]=.488603*r,t[2]=.488603*a,t[3]=.488603*i,t[4]=1.092548*i*r,t[5]=1.092548*r*a,t[6]=.315392*(3*a*a-1),t[7]=1.092548*i*a,t[8]=.546274*(i*i-r*r)}},ef=class extends dr{constructor(e=new Bh,t=1){super(void 0,t),this.isLightProbe=!0,this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},ju={},tf=class rf extends $t{constructor(t){super(t),this.textures={}}load(t,i,r,a){let n=this,s=new Wi(n.manager);s.setPath(n.path),s.setRequestHeader(n.requestHeader),s.setWithCredentials(n.withCredentials),s.load(t,function(o){try{i(n.parse(JSON.parse(o)))}catch(l){a?a(l):Pe(l),n.manager.itemError(t)}},r,a)}parse(t){let i=this.createMaterialFromType(t.type);return i.fromJSON(t,this.textures),i}setTextures(t){return this.textures=t,this}createMaterialFromType(t){return rf.createMaterialFromType(t)}static createMaterialFromType(t){let i={ShadowMaterial:Pp,SpriteMaterial:mh,RawShaderMaterial:Rh,ShaderMaterial:hi,PointsMaterial:_h,MeshPhysicalMaterial:Dp,MeshStandardMaterial:Ih,MeshPhongMaterial:Up,MeshToonMaterial:Op,MeshNormalMaterial:Fp,MeshLambertMaterial:Bp,MeshDepthMaterial:Ph,MeshDistanceMaterial:Lh,MeshBasicMaterial:cr,MeshMatcapMaterial:zp,LineDashedMaterial:Vp,LineBasicMaterial:jt,Material:Nt,...ju}[t],r;return i===void 0?(sr(`MaterialLoader: Unknown material type "${t}". Use .registerMaterial() before starting the deserialization process.`),r=new Nt):r=new i,r}static registerMaterial(t,i){ju[t]=i}},Wl=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},af=class extends Ye{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},nf=class extends $t{constructor(e){super(e)}load(e,t,i,r){let a=this,n=new Wi(a.manager);n.setPath(a.path),n.setRequestHeader(a.requestHeader),n.setWithCredentials(a.withCredentials),n.load(e,function(s){try{t(a.parse(JSON.parse(s)))}catch(o){r?r(o):Pe(o),a.manager.itemError(e)}},i,r)}parse(e){let t={},i={};function r(d,c){if(t[c]!==void 0)return t[c];let p=d.interleavedBuffers[c],g=a(d,p.buffer),_=fa(p.type,g),m=new Ro(_,p.stride);return m.uuid=p.uuid,t[c]=m,m}function a(d,c){if(i[c]!==void 0)return i[c];let p=d.arrayBuffers[c],g=new Uint32Array(p).buffer;return i[c]=g,g}let n=e.isInstancedBufferGeometry?new af:new Ye,s=e.data.index;if(s!==void 0){let d=fa(s.type,s.array);n.setIndex(new lt(d,1))}let o=e.data.attributes;for(let d in o){let c=o[d],p;if(c.isInterleavedBufferAttribute){let g=r(e.data,c.data);p=new mn(g,c.itemSize,c.offset,c.normalized)}else{let g=fa(c.type,c.array),_=c.isInstancedBufferAttribute?ya:lt;p=new _(g,c.itemSize,c.normalized)}c.name!==void 0&&(p.name=c.name),c.usage!==void 0&&p.setUsage(c.usage),n.setAttribute(d,p)}let l=e.data.morphAttributes;if(l)for(let d in l){let c=l[d],p=[];for(let g=0,_=c.length;g<_;g++){let m=c[g],f;if(m.isInterleavedBufferAttribute){let S=r(e.data,m.data);f=new mn(S,m.itemSize,m.offset,m.normalized)}else{let S=fa(m.type,m.array);f=new lt(S,m.itemSize,m.normalized)}m.name!==void 0&&(f.name=m.name),p.push(f)}n.morphAttributes[d]=p}e.data.morphTargetsRelative&&(n.morphTargetsRelative=!0);let h=e.data.groups||e.data.drawcalls||e.data.offsets;if(h!==void 0)for(let d=0,c=h.length;d!==c;++d){let p=h[d];n.addGroup(p.start,p.count,p.materialIndex)}let u=e.data.boundingSphere;return u!==void 0&&(n.boundingSphere=new Lt().fromJSON(u)),e.name&&(n.name=e.name),e.userData&&(n.userData=e.userData),n}},xl={},D0=class extends $t{constructor(e){super(e)}load(e,t,i,r){let a=this,n=this.path===""?Wl.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||n;let s=new Wi(this.manager);s.setPath(this.path),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(o){let l=null;try{l=JSON.parse(o)}catch(u){r!==void 0&&r(u),Pe("ObjectLoader: Can't parse "+e+".",u.message);return}let h=l.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){r!==void 0&&r(new Error("THREE.ObjectLoader: Can't load "+e)),Pe("ObjectLoader: Can't load "+e);return}a.parse(l,t)},i,r)}async loadAsync(e,t){let i=this,r=this.path===""?Wl.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||r;let a=new Wi(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials);let n=await a.loadAsync(e,t),s;try{s=JSON.parse(n)}catch(l){throw new Error("THREE.ObjectLoader: Can't parse "+e+". "+l.message)}let o=s.metadata;if(o===void 0||o.type===void 0||o.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await i.parseAsync(s)}parse(e,t){let i=this.parseAnimations(e.animations),r=this.parseShapes(e.shapes),a=this.parseGeometries(e.geometries,r),n=this.parseImages(e.images,function(){t!==void 0&&t(l)}),s=this.parseTextures(e.textures,n),o=this.parseMaterials(e.materials,s),l=this.parseObject(e.object,a,o,s,i),h=this.parseSkeletons(e.skeletons,l);if(this.bindSkeletons(l,h),this.bindLightTargets(l),t!==void 0){let u=!1;for(let d in n)if(n[d].data instanceof HTMLImageElement){u=!0;break}u===!1&&t(l)}return l}async parseAsync(e){let t=this.parseAnimations(e.animations),i=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,i),a=await this.parseImagesAsync(e.images),n=this.parseTextures(e.textures,a),s=this.parseMaterials(e.materials,n),o=this.parseObject(e.object,r,s,n,t),l=this.parseSkeletons(e.skeletons,o);return this.bindSkeletons(o,l),this.bindLightTargets(o),o}static registerGeometry(e,t){xl[e]=t}parseShapes(e){let t={};if(e!==void 0)for(let i=0,r=e.length;i<r;i++){let a=new wn().fromJSON(e[i]);t[a.uuid]=a}return t}parseSkeletons(e,t){let i={},r={};if(t.traverse(function(a){a.isBone&&(r[a.uuid]=a)}),e!==void 0)for(let a=0,n=e.length;a<n;a++){let s=new Ld().fromJSON(e[a],r);i[s.uuid]=s}return i}parseGeometries(e,t){let i={};if(e!==void 0){let r=new nf;for(let a=0,n=e.length;a<n;a++){let s,o=e[a];switch(o.type){case"BufferGeometry":case"InstancedBufferGeometry":s=r.parse(o);break;default:o.type in zu?s=zu[o.type].fromJSON(o,t):o.type in xl?s=xl[o.type].fromJSON(o,t):ue(`ObjectLoader: Unknown geometry type "${o.type}". Use .registerGeometry() before starting the deserialization process.`)}s.uuid=o.uuid,o.name!==void 0&&(s.name=o.name),o.userData!==void 0&&(s.userData=o.userData),i[o.uuid]=s}}return i}parseMaterials(e,t){let i={},r={};if(e!==void 0){let a=new tf;a.setTextures(t);for(let n=0,s=e.length;n<s;n++){let o=e[n];i[o.uuid]===void 0&&(i[o.uuid]=a.parse(o)),r[o.uuid]=i[o.uuid]}}return r}parseAnimations(e){let t={};if(e!==void 0)for(let i=0;i<e.length;i++){let r=e[i],a=yn.parse(r);t[a.uuid]=a}return t}parseImages(e,t){let i=this,r={},a;function n(o){return o=i.manager.resolveURL(o),i.manager.itemStart(o),a.load(o,function(){i.manager.itemEnd(o)},void 0,function(){i.manager.itemError(o),i.manager.itemEnd(o)})}function s(o){if(typeof o=="string"){let l=o,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(l)?l:i.resourcePath+l;return n(h)}else return o.data?{data:fa(o.type,o.data),width:o.width,height:o.height}:null}if(e!==void 0&&e.length>0){let o=new Oh(t);a=new Mn(o),a.setCrossOrigin(this.crossOrigin);for(let l=0,h=e.length;l<h;l++){let u=e[l],d=u.url;if(Array.isArray(d)){let c=[];for(let p=0,g=d.length;p<g;p++){let _=d[p],m=s(_);m!==null&&(m instanceof HTMLImageElement?c.push(m):c.push(new oi(m.data,m.width,m.height)))}r[u.uuid]=new ar(c)}else{let c=s(u.url);r[u.uuid]=new ar(c)}}}return r}async parseImagesAsync(e){let t=this,i={},r;async function a(n){if(typeof n=="string"){let s=n,o=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(s)?s:t.resourcePath+s;return await r.loadAsync(o)}else return n.data?{data:fa(n.type,n.data),width:n.width,height:n.height}:null}if(e!==void 0&&e.length>0){r=new Mn(this.manager),r.setCrossOrigin(this.crossOrigin);for(let n=0,s=e.length;n<s;n++){let o=e[n],l=o.url;if(Array.isArray(l)){let h=[];for(let u=0,d=l.length;u<d;u++){let c=l[u],p=await a(c);p!==null&&(p instanceof HTMLImageElement?h.push(p):h.push(new oi(p.data,p.width,p.height)))}i[o.uuid]=new ar(h)}else{let h=await a(o.url);i[o.uuid]=new ar(h)}}}return i}parseTextures(e,t){function i(a,n){return typeof a=="number"?a:(ue("ObjectLoader.parseTexture: Constant should be in numeric form.",a),n[a])}let r={};if(e!==void 0)for(let a=0,n=e.length;a<n;a++){let s=e[a];s.image===void 0&&ue('ObjectLoader: No "image" specified for',s.uuid),t[s.image]===void 0&&ue("ObjectLoader: Undefined image",s.image);let o=t[s.image],l=o.data,h;Array.isArray(l)?(h=new Tn,l.length===6&&(h.needsUpdate=!0)):(l&&l.data?h=new oi:h=new Rt,l&&(h.needsUpdate=!0)),h.source=o,h.uuid=s.uuid,s.name!==void 0&&(h.name=s.name),s.mapping!==void 0&&(h.mapping=i(s.mapping,U0)),s.channel!==void 0&&(h.channel=s.channel),s.offset!==void 0&&h.offset.fromArray(s.offset),s.repeat!==void 0&&h.repeat.fromArray(s.repeat),s.center!==void 0&&h.center.fromArray(s.center),s.rotation!==void 0&&(h.rotation=s.rotation),s.wrap!==void 0&&(h.wrapS=i(s.wrap[0],qu),h.wrapT=i(s.wrap[1],qu)),s.format!==void 0&&(h.format=s.format),s.internalFormat!==void 0&&(h.internalFormat=s.internalFormat),s.type!==void 0&&(h.type=s.type),s.colorSpace!==void 0&&(h.colorSpace=s.colorSpace),s.minFilter!==void 0&&(h.minFilter=i(s.minFilter,Yu)),s.magFilter!==void 0&&(h.magFilter=i(s.magFilter,Yu)),s.anisotropy!==void 0&&(h.anisotropy=s.anisotropy),s.flipY!==void 0&&(h.flipY=s.flipY),s.generateMipmaps!==void 0&&(h.generateMipmaps=s.generateMipmaps),s.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=s.premultiplyAlpha),s.unpackAlignment!==void 0&&(h.unpackAlignment=s.unpackAlignment),s.compareFunction!==void 0&&(h.compareFunction=s.compareFunction),s.normalized!==void 0&&(h.normalized=s.normalized),s.userData!==void 0&&(h.userData=s.userData),r[s.uuid]=h}return r}parseObject(e,t,i,r,a){let n;function s(d){return t[d]===void 0&&ue("ObjectLoader: Undefined geometry",d),t[d]}function o(d){if(d!==void 0){if(Array.isArray(d)){let c=[];for(let p=0,g=d.length;p<g;p++){let _=d[p];i[_]===void 0&&ue("ObjectLoader: Undefined material",_),c.push(i[_])}return c}return i[d]===void 0&&ue("ObjectLoader: Undefined material",d),i[d]}}function l(d){return r[d]===void 0&&ue("ObjectLoader: Undefined texture",d),r[d]}let h,u;switch(e.type){case"Scene":n=new Ed,e.background!==void 0&&(Number.isInteger(e.background)?n.background=new ve(e.background):n.background=l(e.background)),e.environment!==void 0&&(n.environment=l(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?n.fog=new bd(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(n.fog=new Md(e.fog.color,e.fog.density)),e.fog.name!==""&&(n.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(n.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(n.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&n.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(n.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&n.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":n=new Pt(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(n.focus=e.focus),e.zoom!==void 0&&(n.zoom=e.zoom),e.filmGauge!==void 0&&(n.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(n.filmOffset=e.filmOffset),e.view!==void 0&&(n.view=Object.assign({},e.view));break;case"OrthographicCamera":n=new An(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(n.zoom=e.zoom),e.view!==void 0&&(n.view=Object.assign({},e.view));break;case"AmbientLight":n=new $p(e.color,e.intensity);break;case"DirectionalLight":n=new Kp(e.color,e.intensity),n.target=e.target||"";break;case"PointLight":n=new Jp(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":n=new Qp(e.color,e.intensity,e.width,e.height);break;case"SpotLight":n=new Zp(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),n.target=e.target||"";break;case"HemisphereLight":n=new Yp(e.color,e.groundColor,e.intensity);break;case"LightProbe":let d=new Bh().fromArray(e.sh);n=new ef(d,e.intensity);break;case"SkinnedMesh":h=s(e.geometry),u=o(e.material),n=new Pd(h,u),e.bindMode!==void 0&&(n.bindMode=e.bindMode),e.bindMatrix!==void 0&&n.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(n.skeleton=e.skeleton);break;case"Mesh":h=s(e.geometry),u=o(e.material),n=new wt(h,u);break;case"InstancedMesh":h=s(e.geometry),u=o(e.material);let c=e.count,p=e.instanceMatrix,g=e.instanceColor;n=new Dd(h,u,c),n.instanceMatrix=new ya(new Float32Array(p.array),16),g!==void 0&&(n.instanceColor=new ya(new Float32Array(g.array),g.itemSize));break;case"BatchedMesh":h=s(e.geometry),u=o(e.material),n=new Fd(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,u),n.geometry=h,n.perObjectFrustumCulled=e.perObjectFrustumCulled,n.sortObjects=e.sortObjects,n._drawRanges=e.drawRanges,n._reservedRanges=e.reservedRanges,n._geometryInfo=e.geometryInfo.map(_=>{let m=null,f=null;return _.boundingBox!==void 0&&(m=new Ft().fromJSON(_.boundingBox)),_.boundingSphere!==void 0&&(f=new Lt().fromJSON(_.boundingSphere)),{..._,boundingBox:m,boundingSphere:f}}),n._instanceInfo=e.instanceInfo,n._availableInstanceIds=e._availableInstanceIds,n._availableGeometryIds=e._availableGeometryIds,n._nextIndexStart=e.nextIndexStart,n._nextVertexStart=e.nextVertexStart,n._geometryCount=e.geometryCount,n._maxInstanceCount=e.maxInstanceCount,n._maxVertexCount=e.maxVertexCount,n._maxIndexCount=e.maxIndexCount,n._geometryInitialized=e.geometryInitialized,n._matricesTexture=l(e.matricesTexture.uuid),n._indirectTexture=l(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(n._colorsTexture=l(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(n.boundingSphere=new Lt().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(n.boundingBox=new Ft().fromJSON(e.boundingBox));break;case"LOD":n=new Id;break;case"Line":n=new ur(s(e.geometry),o(e.material));break;case"LineLoop":n=new Bd(s(e.geometry),o(e.material));break;case"LineSegments":n=new Ri(s(e.geometry),o(e.material));break;case"PointCloud":case"Points":n=new zd(s(e.geometry),o(e.material));break;case"Sprite":n=new Rd(o(e.material));break;case"Group":n=new ma;break;case"Bone":n=new gh;break;default:n=new st}if(n.uuid=e.uuid,e.name!==void 0&&(n.name=e.name),e.matrix!==void 0?(n.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(n.matrixAutoUpdate=e.matrixAutoUpdate),n.matrixAutoUpdate&&n.matrix.decompose(n.position,n.quaternion,n.scale)):(e.position!==void 0&&n.position.fromArray(e.position),e.rotation!==void 0&&n.rotation.fromArray(e.rotation),e.quaternion!==void 0&&n.quaternion.fromArray(e.quaternion),e.scale!==void 0&&n.scale.fromArray(e.scale)),e.up!==void 0&&n.up.fromArray(e.up),e.pivot!==void 0&&(n.pivot=new C().fromArray(e.pivot)),e.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),e.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=e.morphTargetInfluences.slice()),e.castShadow!==void 0&&(n.castShadow=e.castShadow),e.receiveShadow!==void 0&&(n.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(n.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(n.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(n.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(n.shadow.radius=e.shadow.radius),e.shadow.mapSize!==void 0&&n.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.camera!==void 0&&(n.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(n.visible=e.visible),e.frustumCulled!==void 0&&(n.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(n.renderOrder=e.renderOrder),e.static!==void 0&&(n.static=e.static),e.userData!==void 0&&(n.userData=e.userData),e.layers!==void 0&&(n.layers.mask=e.layers),e.children!==void 0){let d=e.children;for(let c=0;c<d.length;c++)n.add(this.parseObject(d[c],t,i,r,a))}if(e.animations!==void 0){let d=e.animations;for(let c=0;c<d.length;c++){let p=d[c];n.animations.push(a[p])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(n.autoUpdate=e.autoUpdate);let d=e.levels;for(let c=0;c<d.length;c++){let p=d[c],g=n.getObjectByProperty("uuid",p.object);g!==void 0&&n.addLevel(g,p.distance,p.hysteresis)}}return n}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(i){if(i.isSkinnedMesh===!0&&i.skeleton!==void 0){let r=t[i.skeleton];r===void 0?ue("ObjectLoader: No skeleton found with UUID:",i.skeleton):i.bind(r,i.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let i=t.target,r=e.getObjectByProperty("uuid",i);r!==void 0?t.target=r:t.target=new st}})}},U0={UVMapping:go,CubeReflectionMapping:wi,CubeRefractionMapping:or,EquirectangularReflectionMapping:qa,EquirectangularRefractionMapping:Ya,CubeUVReflectionMapping:ba},qu={RepeatWrapping:an,ClampToEdgeWrapping:Kt,MirroredRepeatWrapping:nn},Yu={NearestFilter:Tt,NearestMipmapNearestFilter:rh,NearestMipmapLinearFilter:pa,LinearFilter:gt,LinearMipmapNearestFilter:Za,LinearMipmapLinearFilter:bi},yl=new WeakMap,O0=class extends $t{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ue("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ue("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,n=Ti.get(`image-bitmap:${e}`);if(n!==void 0){if(a.manager.itemStart(e),n.then){n.then(l=>{yl.has(n)===!0?(r&&r(yl.get(n)),a.manager.itemError(e),a.manager.itemEnd(e)):(t&&t(l),a.manager.itemEnd(e))});return}setTimeout(function(){t&&t(n),a.manager.itemEnd(e)},0);return}let s={};s.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",s.headers=this.requestHeader,s.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let o=fetch(e,s).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(a.options,{colorSpaceConversion:"none"}))}).then(function(l){Ti.add(`image-bitmap:${e}`,l),t&&t(l),a.manager.itemEnd(e)}).catch(function(l){r&&r(l),yl.set(o,l),Ti.remove(`image-bitmap:${e}`),a.manager.itemError(e),a.manager.itemEnd(e)});Ti.add(`image-bitmap:${e}`,o),a.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},ds,zh=class{static getContext(){return ds===void 0&&(ds=new(window.AudioContext||window.webkitAudioContext)),ds}static setContext(e){ds=e}},F0=class extends $t{constructor(e){super(e)}load(e,t,i,r){let a=this,n=new Wi(this.manager);n.setResponseType("arraybuffer"),n.setPath(this.path),n.setRequestHeader(this.requestHeader),n.setWithCredentials(this.withCredentials),n.load(e,function(o){try{let l=o.slice(0),h=zh.getContext(),u=e+"#decode";a.manager.itemStart(u),h.decodeAudioData(l,function(d){t(d),a.manager.itemEnd(u)}).catch(function(d){s(d),a.manager.itemEnd(u)})}catch(l){s(l)}},i,r);function s(o){r?r(o):Pe(o),a.manager.itemError(e)}}},Zu=new He,Ju=new He,Mr=new He,B0=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Pt,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Pt,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,Mr.copy(e.projectionMatrix);let i=t.eyeSep/2,r=i*t.near/t.focus,a=t.near*Math.tan(Nr*t.fov*.5)/t.zoom,n,s;Ju.elements[12]=-i,Zu.elements[12]=i,n=-a*t.aspect+r,s=a*t.aspect+r,Mr.elements[0]=2*t.near/(s-n),Mr.elements[8]=(s+n)/(s-n),this.cameraL.projectionMatrix.copy(Mr),n=-a*t.aspect-r,s=a*t.aspect-r,Mr.elements[0]=2*t.near/(s-n),Mr.elements[8]=(s+n)/(s-n),this.cameraR.projectionMatrix.copy(Mr)}this.cameraL.matrix.copy(e.matrixWorld).multiply(Ju),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(e.matrixWorld).multiply(Zu),this.cameraR.matrixWorldNeedsUpdate=!0}},na=-90,sa=1,sf=class extends st{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Pt(na,sa,e,t);r.layers=this.layers,this.add(r);let a=new Pt(na,sa,e,t);a.layers=this.layers,this.add(a);let n=new Pt(na,sa,e,t);n.layers=this.layers,this.add(n);let s=new Pt(na,sa,e,t);s.layers=this.layers,this.add(s);let o=new Pt(na,sa,e,t);o.layers=this.layers,this.add(o);let l=new Pt(na,sa,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,n,s,o]=t;for(let l of t)this.remove(l);if(e===ii)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Ur)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),c=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,c),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},of=class extends Pt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},lf=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=z0.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function z0(){this._document.hidden===!1&&this.reset()}var Sr=new C,Ml=new Xt,V0=new C,br=new C,Tr=new C,G0=class extends st{constructor(){super(),this.type="AudioListener",this.context=zh.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new lf}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e),this._timer.update();let t=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(Sr,Ml,V0),br.set(0,0,-1).applyQuaternion(Ml),Tr.set(0,1,0).applyQuaternion(Ml),t.positionX){let i=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(Sr.x,i),t.positionY.linearRampToValueAtTime(Sr.y,i),t.positionZ.linearRampToValueAtTime(Sr.z,i),t.forwardX.linearRampToValueAtTime(br.x,i),t.forwardY.linearRampToValueAtTime(br.y,i),t.forwardZ.linearRampToValueAtTime(br.z,i),t.upX.linearRampToValueAtTime(Tr.x,i),t.upY.linearRampToValueAtTime(Tr.y,i),t.upZ.linearRampToValueAtTime(Tr.z,i)}else t.setPosition(Sr.x,Sr.y,Sr.z),t.setOrientation(br.x,br.y,br.z,Tr.x,Tr.y,Tr.z)}},hf=class extends st{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){ue("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){ue("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){ue("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){ue("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){ue("Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(ue("Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){ue("Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType!=="buffer"?(ue("Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}},Er=new C,Ku=new Xt,k0=new C,wr=new C,H0=class extends hf{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,i){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=i,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(Er,Ku,k0),wr.set(0,0,1).applyQuaternion(Ku);let t=this.panner;if(t.positionX){let i=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(Er.x,i),t.positionY.linearRampToValueAtTime(Er.y,i),t.positionZ.linearRampToValueAtTime(Er.z,i),t.orientationX.linearRampToValueAtTime(wr.x,i),t.orientationY.linearRampToValueAtTime(wr.y,i),t.orientationZ.linearRampToValueAtTime(wr.z,i)}else t.setPosition(Er.x,Er.y,Er.z),t.setOrientation(wr.x,wr.y,wr.z)}},W0=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let i=0;i<t.length;i++)e+=t[i];return e/t.length}},uf=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let r,a,n;switch(t){case"quaternion":r=this._slerp,a=this._slerpAdditive,n=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":r=this._select,a=this._select,n=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:r=this._lerp,a=this._lerpAdditive,n=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=a,this._setIdentity=n,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,r=this.valueSize,a=e*r+r,n=this.cumulativeWeight;if(n===0){for(let s=0;s!==r;++s)i[a+s]=i[s];n=t}else{n+=t;let s=t/n;this._mixBufferRegion(i,a,0,s,r)}this.cumulativeWeight=n}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,r=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,r=e*t+t,a=this.cumulativeWeight,n=this.cumulativeWeightAdditive,s=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,a<1){let o=t*this._origIndex;this._mixBufferRegion(i,r,o,1-a,t)}n>0&&this._mixBufferRegionAdditive(i,r,this._addIndex*t,1,t);for(let o=t,l=t+t;o!==l;++o)if(i[o]!==i[o+t]){s.setValue(i,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,r=i*this._origIndex;e.getValue(t,r);for(let a=i,n=r;a!==n;++a)t[a]=t[r+a%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,r,a){if(r>=.5)for(let n=0;n!==a;++n)e[t+n]=e[i+n]}_slerp(e,t,i,r){Xt.slerpFlat(e,t,e,t,e,i,r)}_slerpAdditive(e,t,i,r,a){let n=this._workIndex*a;Xt.multiplyQuaternionsFlat(e,n,e,t,e,i),Xt.slerpFlat(e,t,e,t,e,n,r)}_lerp(e,t,i,r,a){let n=1-r;for(let s=0;s!==a;++s){let o=t+s;e[o]=e[o]*n+e[i+s]*r}}_lerpAdditive(e,t,i,r,a){for(let n=0;n!==a;++n){let s=t+n;e[s]=e[s]+e[i+n]*r}}},Vh="\\[\\]\\.:\\/",X0=new RegExp("["+Vh+"]","g"),Gh="[^"+Vh+"]",j0="[^"+Vh.replace("\\.","")+"]",q0=/((?:WC+[\/:])*)/.source.replace("WC",Gh),Y0=/(WCOD+)?/.source.replace("WCOD",j0),Z0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gh),J0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gh),K0=new RegExp("^"+q0+Y0+Z0+J0+"$"),$0=["material","materials","bones","map"],Q0=class{constructor(e,t,i){let r=i||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ut=class ca{constructor(t,i,r){this.path=i,this.parsedPath=r||ca.parseTrackName(i),this.node=ca.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new ca.Composite(t,i,r):new ca(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(X0,"")}static parseTrackName(t){let i=K0.exec(t);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);$0.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,n=i.propertyIndex;if(t||(t=ca.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let h=i.objectIndex;switch(r){case"materials":if(!t.material){Pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Pe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Pe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Pe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){Pe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(h!==void 0){if(t[h]===void 0){Pe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let s=t[a];if(s===void 0){let h=i.nodeName;Pe("PropertyBinding: Trying to update property for track: "+h+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){Pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ut.Composite=Q0;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var e_=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=ri(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let i=0,r=arguments.length;i!==r;++i)e[arguments[i].uuid]=i;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,i=this._paths,r=this._parsedPaths,a=this._bindings,n=a.length,s,o=e.length,l=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){let d=arguments[h],c=d.uuid,p=t[c];if(p===void 0){p=o++,t[c]=p,e.push(d);for(let g=0,_=n;g!==_;++g)a[g].push(new ut(d,i[g],r[g]))}else if(p<l){s=e[p];let g=--l,_=e[g];t[_.uuid]=p,e[p]=_,t[c]=g,e[g]=d;for(let m=0,f=n;m!==f;++m){let S=a[m],M=S[g],x=S[p];S[p]=M,x===void 0&&(x=new ut(d,i[m],r[m])),S[g]=x}}else e[p]!==s&&Pe("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=l}remove(){let e=this._objects,t=this._indicesByUUID,i=this._bindings,r=i.length,a=this.nCachedObjects_;for(let n=0,s=arguments.length;n!==s;++n){let o=arguments[n],l=o.uuid,h=t[l];if(h!==void 0&&h>=a){let u=a++,d=e[u];t[d.uuid]=h,e[h]=d,t[l]=u,e[u]=o;for(let c=0,p=r;c!==p;++c){let g=i[c],_=g[u],m=g[h];g[h]=_,g[u]=m}}}this.nCachedObjects_=a}uncache(){let e=this._objects,t=this._indicesByUUID,i=this._bindings,r=i.length,a=this.nCachedObjects_,n=e.length;for(let s=0,o=arguments.length;s!==o;++s){let l=arguments[s],h=l.uuid,u=t[h];if(u!==void 0)if(delete t[h],u<a){let d=--a,c=e[d],p=--n,g=e[p];t[c.uuid]=u,e[u]=c,t[g.uuid]=d,e[d]=g,e.pop();for(let _=0,m=r;_!==m;++_){let f=i[_],S=f[d],M=f[p];f[u]=S,f[d]=M,f.pop()}}else{let d=--n,c=e[d];d>0&&(t[c.uuid]=u),e[u]=c,e.pop();for(let p=0,g=r;p!==g;++p){let _=i[p];_[u]=_[d],_.pop()}}}this.nCachedObjects_=a}subscribe_(e,t){let i=this._bindingsIndicesByPath,r=i[e],a=this._bindings;if(r!==void 0)return a[r];let n=this._paths,s=this._parsedPaths,o=this._objects,l=o.length,h=this.nCachedObjects_,u=new Array(l);r=a.length,i[e]=r,n.push(e),s.push(t),a.push(u);for(let d=h,c=o.length;d!==c;++d){let p=o[d];u[d]=new ut(p,e,t)}return u}unsubscribe_(e){let t=this._bindingsIndicesByPath,i=t[e];if(i!==void 0){let r=this._paths,a=this._parsedPaths,n=this._bindings,s=n.length-1,o=n[s],l=e[s];t[l]=i,n[i]=o,n.pop(),a[i]=a[s],a.pop(),r[i]=r[s],r.pop()}}},cf=class{constructor(e,t,i=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=r;let a=t.tracks,n=a.length,s=new Array(n),o={endingStart:Rr,endingEnd:Rr};for(let l=0;l!==n;++l){let h=a[l].createInterpolant(null);s[l]=h,h.settings=o}this._interpolantSettings=o,this._interpolants=s,this._propertyBindings=new Array(n),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=td,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i=!1){if(e.fadeOut(t),this.fadeIn(t),i===!0){let r=this._clip.duration,a=e._clip.duration,n=a/r,s=r/a;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,n,t),this.warp(s,1,t)}return this}crossFadeTo(e,t,i=!1){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let r=this._mixer,a=r.time,n=this.timeScale,s=this._timeScaleInterpolant;s===null&&(s=r._lendControlInterpolant(),this._timeScaleInterpolant=s);let o=s.parameterPositions,l=s.sampleValues;return o[0]=a,o[1]=a+i,l[0]=e/n,l[1]=t/n,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,r){if(!this.enabled){this._updateWeight(e);return}let a=this._startTime;if(a!==null){let o=(e-a)*i;o<0||i===0?t=0:(this._startTime=null,t=i*o)}t*=this._updateTimeScale(e);let n=this._updateTime(t),s=this._updateWeight(e);if(s>0){let o=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case uh:for(let h=0,u=o.length;h!==u;++h)o[h].evaluate(n),l[h].accumulateAdditive(s);break;case bo:default:for(let h=0,u=o.length;h!==u;++h)o[h].evaluate(n),l[h].accumulate(r,s)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let r=i.evaluate(e)[0];t*=r,e>i.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let r=i.evaluate(e)[0];t*=r,e>i.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,r=this.time+e,a=this._loopCount,n=i===id;if(e===0)return a===-1?r:n&&(a&1)===1?t-r:r;if(i===ed){a===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(a===-1&&(e>=0?(a=0,this._setEndings(!0,this.repetitions===0,n)):this._setEndings(this.repetitions===0,!0,n)),r>=t||r<0){let s=Math.floor(r/t);r-=t*s,a+=Math.abs(s);let o=this.repetitions-a;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(o===1){let l=e<0;this._setEndings(l,!l,n)}else this._setEndings(!1,!1,n);this._loopCount=a,this.time=r,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:s})}}else this._loopCount=a,this.time=r;if(n&&(a&1)===1)return t-r}return r}_setEndings(e,t,i){let r=this._interpolantSettings;i?(r.endingStart=Ir,r.endingEnd=Ir):(e?r.endingStart=this.zeroSlopeAtStart?Ir:Rr:r.endingStart=hn,t?r.endingEnd=this.zeroSlopeAtEnd?Ir:Rr:r.endingEnd=hn)}_scheduleFading(e,t,i){let r=this._mixer,a=r.time,n=this._weightInterpolant;n===null&&(n=r._lendControlInterpolant(),this._weightInterpolant=n);let s=n.parameterPositions,o=n.sampleValues;return s[0]=a,o[0]=t,s[1]=a+e,o[1]=i,this}},t_=new Float32Array(1),i_=class extends gi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let i=e._localRoot||this._root,r=e._clip.tracks,a=r.length,n=e._propertyBindings,s=e._interpolants,o=i.uuid,l=this._bindingsByRootAndName,h=l[o];h===void 0&&(h={},l[o]=h);for(let u=0;u!==a;++u){let d=r[u],c=d.name,p=h[c];if(p!==void 0)++p.referenceCount,n[u]=p;else{if(p=n[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,o,c));continue}let g=t&&t._propertyBindings[u].binding.parsedPath;p=new uf(ut.create(i,c,g),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,o,c),n[u]=p}s[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,r=e._clip.uuid,a=this._actionsByClip[r];this._bindAction(e,a&&a.knownActions[0]),this._addInactiveAction(e,r,i)}let t=e._propertyBindings;for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.useCount++===0&&(this._lendBinding(a),a.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,r=t.length;i!==r;++i){let a=t[i];--a.useCount===0&&(a.restoreOriginalState(),this._takeBackBinding(a))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let r=this._actions,a=this._actionsByClip,n=a[t];if(n===void 0)n={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,a[t]=n;else{let s=n.knownActions;e._byClipCacheIndex=s.length,s.push(e)}e._cacheIndex=r.length,r.push(e),n.actionByRoot[i]=e}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],r=e._cacheIndex;i._cacheIndex=r,t[r]=i,t.pop(),e._cacheIndex=null;let a=e._clip.uuid,n=this._actionsByClip,s=n[a],o=s.knownActions,l=o[o.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,o[h]=l,o.pop(),e._byClipCacheIndex=null;let u=s.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],o.length===0&&delete n[a],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,r=t.length;i!==r;++i){let a=t[i];--a.referenceCount===0&&this._removeInactiveBinding(a)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,r=this._nActiveActions++,a=t[r];e._cacheIndex=r,t[r]=e,a._cacheIndex=i,t[i]=a}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,r=--this._nActiveActions,a=t[r];e._cacheIndex=r,t[r]=e,a._cacheIndex=i,t[i]=a}_addInactiveBinding(e,t,i){let r=this._bindingsByRootAndName,a=this._bindings,n=r[t];n===void 0&&(n={},r[t]=n),n[i]=e,e._cacheIndex=a.length,a.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,r=i.rootNode.uuid,a=i.path,n=this._bindingsByRootAndName,s=n[r],o=t[t.length-1],l=e._cacheIndex;o._cacheIndex=l,t[l]=o,t.pop(),delete s[a],Object.keys(s).length===0&&delete n[r]}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,r=this._nActiveBindings++,a=t[r];e._cacheIndex=r,t[r]=e,a._cacheIndex=i,t[i]=a}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,r=--this._nActiveBindings,a=t[r];e._cacheIndex=r,t[r]=e,a._cacheIndex=i,t[i]=a}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new Nh(new Float32Array(2),new Float32Array(2),1,t_),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,r=--this._nActiveControlInterpolants,a=t[r];e.__cacheIndex=r,t[r]=e,a.__cacheIndex=i,t[i]=a}clipAction(e,t,i){let r=t||this._root,a=r.uuid,n=typeof e=="string"?yn.findByName(r,e):e,s=n!==null?n.uuid:e,o=this._actionsByClip[s],l=null;if(i===void 0&&(n!==null?i=n.blendMode:i=bo),o!==void 0){let u=o.actionByRoot[a];if(u!==void 0&&u.blendMode===i)return u;l=o.knownActions[0],n===null&&(n=l._clip)}if(n===null)return null;let h=new cf(this,n,t,i);return this._bindAction(h,l),this._addInactiveAction(h,s,a),h}existingAction(e,t){let i=t||this._root,r=i.uuid,a=typeof e=="string"?yn.findByName(i,e):e,n=a?a.uuid:e,s=this._actionsByClip[n];return s!==void 0&&s.actionByRoot[r]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,r=this.time+=e,a=Math.sign(e),n=this._accuIndex^=1;for(let l=0;l!==i;++l)t[l]._update(r,e,a,n);let s=this._bindings,o=this._nActiveBindings;for(let l=0;l!==o;++l)s[l].apply(n);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,r=this._actionsByClip,a=r[i];if(a!==void 0){let n=a.knownActions;for(let s=0,o=n.length;s!==o;++s){let l=n[s];this._deactivateAction(l);let h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete r[i]}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let n in i){let s=i[n].actionByRoot,o=s[t];o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let r=this._bindingsByRootAndName,a=r[t];if(a!==void 0)for(let n in a){let s=a[n];s.restoreOriginalState(),this._removeInactiveBinding(s)}}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}},r_=class extends dh{constructor(e=1,t=1,i=1,r={}){super(e,t,r),this.isRenderTarget3D=!0,this.depth=i,this.texture=new Ao(null,e,t,i),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},a_=class df{constructor(t){this.value=t}clone(){return new df(this.value.clone===void 0?this.value:this.value.clone())}},n_=0,s_=class extends gi{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:n_++}),this.name="",this.usage=dn,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let i=0,r=t.length;i<r;i++){let a=Array.isArray(t[i])?t[i]:[t[i]];for(let n=0;n<a.length;n++)this.uniforms.push(a[n].clone())}return this}clone(){return new this.constructor().copy(this)}},o_=class extends Ro{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},l_=class{constructor(e,t,i,r,a,n=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=i,this.elementSize=r,this.count=a,this.normalized=n,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},$u=new He,h_=class{constructor(e,t,i=0,r=1/0){this.ray=new Ta(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Co,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Pe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return $u.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($u),this}intersectObject(e,t=!0,i=[]){return Xl(e,this,i,t),i.sort(Qu),i}intersectObjects(e,t=!0,i=[]){for(let r=0,a=e.length;r<a;r++)Xl(e[r],this,i,t);return i.sort(Qu),i}};function Qu(e,t){return e.distance-t.distance}function Xl(e,t,i,r){let a=!0;if(e.layers.test(t.layers)&&e.raycast(t,i)===!1&&(a=!1),a===!0&&r===!0){let n=e.children;for(let s=0,o=n.length;s<o;s++)Xl(n[s],t,i,!0)}}var u_=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,ue("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},c_=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ve(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Ve(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},d_=class{constructor(e=1,t=0,i=0){this.radius=e,this.theta=t,this.y=i}set(e,t,i){return this.radius=e,this.theta=t,this.y=i,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+i*i),this.theta=Math.atan2(e,i),this.y=t,this}clone(){return new this.constructor().copy(this)}},p_=class pf{static{pf.prototype.isMatrix2=!0}constructor(t,i,r,a){this.elements=[1,0,0,1],t!==void 0&&this.set(t,i,r,a)}identity(){return this.set(1,0,0,1),this}fromArray(t,i=0){for(let r=0;r<4;r++)this.elements[r]=t[r+i];return this}set(t,i,r,a){let n=this.elements;return n[0]=t,n[2]=i,n[1]=r,n[3]=a,this}},ec=new K,ff=class{constructor(e=new K(1/0,1/0),t=new K(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ec.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ec).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},tc=new C,ps=new C,oa=new C,la=new C,Sl=new C,f_=new C,m_=new C,g_=class{constructor(e=new C,t=new C){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){tc.subVectors(e,this.start),ps.subVectors(this.end,this.start);let i=ps.dot(ps);if(i===0)return 0;let r=ps.dot(tc)/i;return t&&(r=Ve(r,0,1)),r}closestPointToPoint(e,t,i){let r=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=f_,i=m_){let r=10000000000000001e-32,a,n,s=this.start,o=e.start,l=this.end,h=e.end;oa.subVectors(l,s),la.subVectors(h,o),Sl.subVectors(s,o);let u=oa.dot(oa),d=la.dot(la),c=la.dot(Sl);if(u<=r&&d<=r)return t.copy(s),i.copy(o),t.sub(i),t.dot(t);if(u<=r)a=0,n=c/d,n=Ve(n,0,1);else{let p=oa.dot(Sl);if(d<=r)n=0,a=Ve(-p/u,0,1);else{let g=oa.dot(la),_=u*d-g*g;_!==0?a=Ve((g*c-p*d)/_,0,1):a=0,n=(g*a+c)/d,n<0?(n=0,a=Ve(-p/u,0,1)):n>1&&(n=1,a=Ve((g-p)/u,0,1))}}return t.copy(s).addScaledVector(oa,a),i.copy(o).addScaledVector(la,n),t.distanceToSquared(i)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},ic=new C,__=class extends st{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let i=new Ye,r=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let n=0,s=1,o=32;n<o;n++,s++){let l=n/o*Math.PI*2,h=s/o*Math.PI*2;r.push(Math.cos(l),Math.sin(l),1,Math.cos(h),Math.sin(h),1)}i.setAttribute("position",new be(r,3));let a=new jt({fog:!1,toneMapped:!1});this.cone=new Ri(i,a),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),ic.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(ic),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Qi=new C,fs=new He,bl=new He,v_=class extends Ri{constructor(e){let t=mf(e),i=new Ye,r=[],a=[];for(let l=0;l<t.length;l++){let h=t[l];h.parent&&h.parent.isBone&&(r.push(0,0,0),r.push(0,0,0),a.push(0,0,0),a.push(0,0,0))}i.setAttribute("position",new be(r,3)),i.setAttribute("color",new be(a,3));let n=new jt({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(i,n),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let s=new ve(255),o=new ve(65280);this.setColors(s,o)}updateMatrixWorld(e){let t=this.bones,i=this.geometry,r=i.getAttribute("position");bl.copy(this.root.matrixWorld).invert();for(let a=0,n=0;a<t.length;a++){let s=t[a];s.parent&&s.parent.isBone&&(fs.multiplyMatrices(bl,s.matrixWorld),Qi.setFromMatrixPosition(fs),r.setXYZ(n,Qi.x,Qi.y,Qi.z),fs.multiplyMatrices(bl,s.parent.matrixWorld),Qi.setFromMatrixPosition(fs),r.setXYZ(n+1,Qi.x,Qi.y,Qi.z),n+=2)}i.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let i=this.geometry.getAttribute("color");for(let r=0;r<i.count;r+=2)i.setXYZ(r,e.r,e.g,e.b),i.setXYZ(r+1,t.r,t.g,t.b);return i.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};function mf(e){let t=[];e.isBone===!0&&t.push(e);for(let i=0;i<e.children.length;i++)t.push(...mf(e.children[i]));return t}var x_=class extends wt{constructor(e,t,i){let r=new Ch(t,4,2),a=new cr({wireframe:!0,fog:!1,toneMapped:!1});super(r,a),this.light=e,this.color=i,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},y_=new C,rc=new ve,ac=new ve,M_=class extends st{constructor(e,t,i){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=i,this.type="HemisphereLightHelper";let r=new Ah(t);r.rotateY(Math.PI*.5),this.material=new cr({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let a=r.getAttribute("position"),n=new Float32Array(a.count*3);r.setAttribute("color",new lt(n,3)),this.add(new wt(r,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");rc.copy(this.light.color),ac.copy(this.light.groundColor);for(let i=0,r=t.count;i<r;i++){let a=i<r/2?rc:ac;t.setXYZ(i,a.r,a.g,a.b)}t.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),e.lookAt(y_.setFromMatrixPosition(this.light.matrixWorld).negate())}},S_=class extends Ri{constructor(e=10,t=10,i=4473924,r=8947848){i=new ve(i),r=new ve(r);let a=t/2,n=e/t,s=e/2,o=[],l=[];for(let d=0,c=0,p=-s;d<=t;d++,p+=n){o.push(-s,0,p,s,0,p),o.push(p,0,-s,p,0,s);let g=d===a?i:r;g.toArray(l,c),c+=3,g.toArray(l,c),c+=3,g.toArray(l,c),c+=3,g.toArray(l,c),c+=3}let h=new Ye;h.setAttribute("position",new be(o,3)),h.setAttribute("color",new be(l,3));let u=new jt({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},b_=class extends Ri{constructor(e=10,t=16,i=8,r=64,a=4473924,n=8947848){a=new ve(a),n=new ve(n);let s=[],o=[];if(t>1)for(let u=0;u<t;u++){let d=u/t*(Math.PI*2),c=Math.sin(d)*e,p=Math.cos(d)*e;s.push(0,0,0),s.push(c,0,p);let g=u&1?a:n;o.push(g.r,g.g,g.b),o.push(g.r,g.g,g.b)}for(let u=0;u<i;u++){let d=u&1?a:n,c=e-e/i*u;for(let p=0;p<r;p++){let g=p/r*(Math.PI*2),_=Math.sin(g)*c,m=Math.cos(g)*c;s.push(_,0,m),o.push(d.r,d.g,d.b),g=(p+1)/r*(Math.PI*2),_=Math.sin(g)*c,m=Math.cos(g)*c,s.push(_,0,m),o.push(d.r,d.g,d.b)}}let l=new Ye;l.setAttribute("position",new be(s,3)),l.setAttribute("color",new be(o,3));let h=new jt({vertexColors:!0,toneMapped:!1});super(l,h),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},nc=new C,ms=new C,sc=new C,T_=class extends st{constructor(e,t,i){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=i,this.type="DirectionalLightHelper",t===void 0&&(t=1);let r=new Ye;r.setAttribute("position",new be([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let a=new jt({fog:!1,toneMapped:!1});this.lightPlane=new ur(r,a),this.add(this.lightPlane),r=new Ye,r.setAttribute("position",new be([0,0,0,0,0,1],3)),this.targetLine=new ur(r,a),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),nc.setFromMatrixPosition(this.light.matrixWorld),ms.setFromMatrixPosition(this.light.target.matrixWorld),sc.subVectors(ms,nc),this.lightPlane.lookAt(ms),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(ms),this.targetLine.scale.z=sc.length()}},gs=new C,yt=new Uo,E_=class extends Ri{constructor(e){let t=new Ye,i=new jt({color:16777215,vertexColors:!0,toneMapped:!1}),r=[],a=[],n={};s("n1","n2"),s("n2","n4"),s("n4","n3"),s("n3","n1"),s("f1","f2"),s("f2","f4"),s("f4","f3"),s("f3","f1"),s("n1","f1"),s("n2","f2"),s("n3","f3"),s("n4","f4"),s("p","n1"),s("p","n2"),s("p","n3"),s("p","n4"),s("u1","u2"),s("u2","u3"),s("u3","u1"),s("c","t"),s("p","c"),s("cn1","cn2"),s("cn3","cn4"),s("cf1","cf2"),s("cf3","cf4");function s(p,g){o(p),o(g)}function o(p){r.push(0,0,0),a.push(0,0,0),n[p]===void 0&&(n[p]=[]),n[p].push(r.length/3-1)}t.setAttribute("position",new be(r,3)),t.setAttribute("color",new be(a,3)),super(t,i),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=n,this.update();let l=new ve(16755200),h=new ve(16711680),u=new ve(43775),d=new ve(16777215),c=new ve(3355443);this.setColors(l,h,u,d,c)}setColors(e,t,i,r,a){let n=this.geometry.getAttribute("color");return n.setXYZ(0,e.r,e.g,e.b),n.setXYZ(1,e.r,e.g,e.b),n.setXYZ(2,e.r,e.g,e.b),n.setXYZ(3,e.r,e.g,e.b),n.setXYZ(4,e.r,e.g,e.b),n.setXYZ(5,e.r,e.g,e.b),n.setXYZ(6,e.r,e.g,e.b),n.setXYZ(7,e.r,e.g,e.b),n.setXYZ(8,e.r,e.g,e.b),n.setXYZ(9,e.r,e.g,e.b),n.setXYZ(10,e.r,e.g,e.b),n.setXYZ(11,e.r,e.g,e.b),n.setXYZ(12,e.r,e.g,e.b),n.setXYZ(13,e.r,e.g,e.b),n.setXYZ(14,e.r,e.g,e.b),n.setXYZ(15,e.r,e.g,e.b),n.setXYZ(16,e.r,e.g,e.b),n.setXYZ(17,e.r,e.g,e.b),n.setXYZ(18,e.r,e.g,e.b),n.setXYZ(19,e.r,e.g,e.b),n.setXYZ(20,e.r,e.g,e.b),n.setXYZ(21,e.r,e.g,e.b),n.setXYZ(22,e.r,e.g,e.b),n.setXYZ(23,e.r,e.g,e.b),n.setXYZ(24,t.r,t.g,t.b),n.setXYZ(25,t.r,t.g,t.b),n.setXYZ(26,t.r,t.g,t.b),n.setXYZ(27,t.r,t.g,t.b),n.setXYZ(28,t.r,t.g,t.b),n.setXYZ(29,t.r,t.g,t.b),n.setXYZ(30,t.r,t.g,t.b),n.setXYZ(31,t.r,t.g,t.b),n.setXYZ(32,i.r,i.g,i.b),n.setXYZ(33,i.r,i.g,i.b),n.setXYZ(34,i.r,i.g,i.b),n.setXYZ(35,i.r,i.g,i.b),n.setXYZ(36,i.r,i.g,i.b),n.setXYZ(37,i.r,i.g,i.b),n.setXYZ(38,r.r,r.g,r.b),n.setXYZ(39,r.r,r.g,r.b),n.setXYZ(40,a.r,a.g,a.b),n.setXYZ(41,a.r,a.g,a.b),n.setXYZ(42,a.r,a.g,a.b),n.setXYZ(43,a.r,a.g,a.b),n.setXYZ(44,a.r,a.g,a.b),n.setXYZ(45,a.r,a.g,a.b),n.setXYZ(46,a.r,a.g,a.b),n.setXYZ(47,a.r,a.g,a.b),n.setXYZ(48,a.r,a.g,a.b),n.setXYZ(49,a.r,a.g,a.b),n.needsUpdate=!0,this}update(){let e=this.geometry,t=this.pointMap,i=1,r=1,a,n;if(yt.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)a=1,n=0;else if(this.camera.coordinateSystem===ii)a=-1,n=1;else if(this.camera.coordinateSystem===Ur)a=0,n=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);bt("c",t,e,yt,0,0,a),bt("t",t,e,yt,0,0,n),bt("n1",t,e,yt,-i,-r,a),bt("n2",t,e,yt,i,-r,a),bt("n3",t,e,yt,-i,r,a),bt("n4",t,e,yt,i,r,a),bt("f1",t,e,yt,-i,-r,n),bt("f2",t,e,yt,i,-r,n),bt("f3",t,e,yt,-i,r,n),bt("f4",t,e,yt,i,r,n),bt("u1",t,e,yt,i*.7,r*1.1,a),bt("u2",t,e,yt,-i*.7,r*1.1,a),bt("u3",t,e,yt,0,r*2,a),bt("cf1",t,e,yt,-i,0,n),bt("cf2",t,e,yt,i,0,n),bt("cf3",t,e,yt,0,-r,n),bt("cf4",t,e,yt,0,r,n),bt("cn1",t,e,yt,-i,0,a),bt("cn2",t,e,yt,i,0,a),bt("cn3",t,e,yt,0,-r,a),bt("cn4",t,e,yt,0,r,a),e.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};function bt(e,t,i,r,a,n,s){gs.set(a,n,s).unproject(r);let o=t[e];if(o!==void 0){let l=i.getAttribute("position");for(let h=0,u=o.length;h<u;h++)l.setXYZ(o[h],gs.x,gs.y,gs.z)}}var _s=new Ft,w_=class extends Ri{constructor(e,t=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=new Float32Array(24),a=new Ye;a.setIndex(new lt(i,1)),a.setAttribute("position",new lt(r,3)),super(a,new jt({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&_s.setFromObject(this.object),_s.isEmpty())return;let e=_s.min,t=_s.max,i=this.geometry.attributes.position,r=i.array;r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=e.x,r[4]=t.y,r[5]=t.z,r[6]=e.x,r[7]=e.y,r[8]=t.z,r[9]=t.x,r[10]=e.y,r[11]=t.z,r[12]=t.x,r[13]=t.y,r[14]=e.z,r[15]=e.x,r[16]=t.y,r[17]=e.z,r[18]=e.x,r[19]=e.y,r[20]=e.z,r[21]=t.x,r[22]=e.y,r[23]=e.z,i.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},A_=class extends Ri{constructor(e,t=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],a=new Ye;a.setIndex(new lt(i,1)),a.setAttribute("position",new be(r,3)),super(a,new jt({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}},C_=class extends ur{constructor(e,t=1,i=16776960){let r=i,a=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],n=new Ye;n.setAttribute("position",new be(a,3)),n.computeBoundingSphere(),super(n,new jt({color:r,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let s=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],o=new Ye;o.setAttribute("position",new be(s,3)),o.computeBoundingSphere(),this.add(new wt(o,new cr({color:r,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},oc=new C,vs,Tl,R_=class extends st{constructor(e=new C(0,0,1),t=new C(0,0,0),i=1,r=16776960,a=i*.2,n=a*.2){super(),this.type="ArrowHelper",vs===void 0&&(vs=new Ye,vs.setAttribute("position",new be([0,0,0,0,1,0],3)),Tl=new yh(.5,1,5,1),Tl.translate(0,-.5,0)),this.position.copy(t),this.line=new ur(vs,new jt({color:r,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new wt(Tl,new cr({color:r,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(i,a,n)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{oc.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(oc,t)}}setLength(e,t=e*.2,i=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(i,t,i),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},I_=class extends Ri{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],i=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],r=new Ye;r.setAttribute("position",new be(t,3)),r.setAttribute("color",new be(i,3));let a=new jt({vertexColors:!0,toneMapped:!1});super(r,a),this.type="AxesHelper"}setColors(e,t,i){let r=new ve,a=this.geometry.attributes.color.array;return r.set(e),r.toArray(a,0),r.toArray(a,3),r.set(t),r.toArray(a,6),r.toArray(a,9),r.set(i),r.toArray(a,12),r.toArray(a,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},P_=class{constructor(){this.type="ShapePath",this.color=new ve,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new gn,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,i,r){return this.currentPath.quadraticCurveTo(e,t,i,r),this}bezierCurveTo(e,t,i,r,a,n){return this.currentPath.bezierCurveTo(e,t,i,r,a,n),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(o,l){let h=!1,u=l.length;for(let d=0,c=u-1;d<u;c=d++){let p=l[d],g=l[c];p.y>o.y!=g.y>o.y&&o.x<(g.x-p.x)*(o.y-p.y)/(g.y-p.y)+p.x&&(h=!h)}return h}function t(o,l){let h=l.getCenter(new K);if(e(h,o))return h;let u=h.y,d=[],c=o.length;for(let p=0;p<c;p++){let g=o[p],_=o[(p+1)%c];if(g.y>u!=_.y>u){let m=g.x+(u-g.y)*(_.x-g.x)/(_.y-g.y);d.push(m)}}return d.length>1&&(d.sort((p,g)=>p-g),h.x=(d[0]+d[1])/2),h}let i=this.userData.style&&this.userData.style.fillRule||"nonzero";i!=="nonzero"&&i!=="evenodd"&&(ue('Fill-rule "'+i+'" is not supported, falling back to "nonzero".'),i="nonzero");let r=i==="nonzero"?(o=>o!==0):(o=>(o&1)!==0),a=[];for(let o of this.subPaths){let l=o.getPoints();if(l.length<3)continue;let h=zi.area(l);if(h===0)continue;let u=new ff;for(let d=0;d<l.length;d++)u.expandByPoint(l[d]);a.push({subPath:o,points:l,boundingBox:u,interiorPoint:t(l,u),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}a.sort((o,l)=>l.absArea-o.absArea);for(let o=0;o<a.length;o++){let l=a[o],h=0;for(let u=o-1;u>=0;u--){let d=a[u];if(d.boundingBox.containsBox(l.boundingBox)&&e(l.interiorPoint,d.points)){l.container=d.exclude?d.container:d,h=d.winding,l.winding+=h;break}}r(l.winding)===r(h)&&(l.exclude=!0)}for(let o of a)o.exclude||(o.role=o.container===null||o.container.role==="hole"?"outer":"hole");let n=[],s=new Map;for(let o of a){if(o.exclude||o.role!=="outer")continue;let l=new wn;l.curves=o.subPath.curves,n.push(l),s.set(o,l)}for(let o of a){if(o.exclude||o.role!=="hole")continue;let l=s.get(o.container);if(!l)continue;let h=new gn;h.curves=o.subPath.curves,l.holes.push(h)}return n}},L_=class extends gi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){ue("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function N_(e,t){let i=e.image&&e.image.width?e.image.width/e.image.height:1;return i>t?(e.repeat.x=1,e.repeat.y=i/t,e.offset.x=0,e.offset.y=(1-e.repeat.y)/2):(e.repeat.x=t/i,e.repeat.y=1,e.offset.x=(1-e.repeat.x)/2,e.offset.y=0),e}function D_(e,t){let i=e.image&&e.image.width?e.image.width/e.image.height:1;return i>t?(e.repeat.x=t/i,e.repeat.y=1,e.offset.x=(1-e.repeat.x)/2,e.offset.y=0):(e.repeat.x=1,e.repeat.y=i/t,e.offset.x=0,e.offset.y=(1-e.repeat.y)/2),e}function U_(e){return e.repeat.x=1,e.repeat.y=1,e.offset.x=0,e.offset.y=0,e}function jl(e,t,i,r){let a=O_(r);switch(i){case lh:return e*t;case yo:return e*t/a.components*a.byteLength;case bn:return e*t/a.components*a.byteLength;case lr:return e*t*2/a.components*a.byteLength;case Mo:return e*t*2/a.components*a.byteLength;case hh:return e*t*3/a.components*a.byteLength;case Ht:return e*t*4/a.components*a.byteLength;case So:return e*t*4/a.components*a.byteLength;case Ja:case Ka:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case $a:case Qa:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Os:case Bs:return Math.max(e,16)*Math.max(t,8)/4;case Us:case Fs:return Math.max(e,8)*Math.max(t,8)/2;case zs:case Vs:case ks:case Hs:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Gs:case sn:case Ws:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Xs:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case js:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case qs:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Ys:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Zs:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Js:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ks:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case $s:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Qs:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case eo:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case to:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case io:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ro:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ao:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case no:case so:case oo:return Math.ceil(e/4)*Math.ceil(t/4)*16;case lo:case ho:return Math.ceil(e/4)*Math.ceil(t/4)*8;case on:case uo:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function O_(e){switch(e){case Jt:case ah:return{byteLength:1,components:1};case _a:case nh:case Ai:return{byteLength:2,components:1};case vo:case xo:return{byteLength:2,components:4};case li:case _o:case kt:return{byteLength:4,components:1};case sh:case oh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}var F_=class{static contain(e,t){return N_(e,t)}static cover(e,t){return D_(e,t)}static fill(e){return U_(e)}static getByteLength(e,t,i,r){return jl(e,t,i,r)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"185"}}));typeof window<"u"&&(window.__THREE__?ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="185");function gf(){let e=null,t=!1,i=null,r=null;function a(n,s){i(n,s),r=e.requestAnimationFrame(a)}return{start:function(){t!==!0&&i!==null&&e!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(n){i=n},setContext:function(n){e=n}}}function B_(e){let t=new WeakMap;function i(o,l){let h=o.array,u=o.usage,d=h.byteLength,c=e.createBuffer();e.bindBuffer(l,c),e.bufferData(l,h,u),o.onUploadCallback();let p;if(h instanceof Float32Array)p=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=e.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?p=e.HALF_FLOAT:p=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=e.SHORT;else if(h instanceof Uint32Array)p=e.UNSIGNED_INT;else if(h instanceof Int32Array)p=e.INT;else if(h instanceof Int8Array)p=e.BYTE;else if(h instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:c,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function r(o,l,h){let u=l.array,d=l.updateRanges;if(e.bindBuffer(h,o),d.length===0)e.bufferSubData(h,0,u);else{d.sort((p,g)=>p.start-g.start);let c=0;for(let p=1;p<d.length;p++){let g=d[c],_=d[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++c,d[c]=_)}d.length=c+1;for(let p=0,g=d.length;p<g;p++){let _=d[p];e.bufferSubData(h,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function n(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,i(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,o,l),h.version=o.version}}return{get:a,remove:n,update:s}}var z_=`#ifdef USE_ALPHAHASH
  	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
  #endif`,V_=`#ifdef USE_ALPHAHASH
  	const float ALPHA_HASH_SCALE = 0.05;
  	float hash2D( vec2 value ) {
  		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
  	}
  	float hash3D( vec3 value ) {
  		return hash2D( vec2( hash2D( value.xy ), value.z ) );
  	}
  	float getAlphaHashThreshold( vec3 position ) {
  		float maxDeriv = max(
  			length( dFdx( position.xyz ) ),
  			length( dFdy( position.xyz ) )
  		);
  		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
  		vec2 pixScales = vec2(
  			exp2( floor( log2( pixScale ) ) ),
  			exp2( ceil( log2( pixScale ) ) )
  		);
  		vec2 alpha = vec2(
  			hash3D( floor( pixScales.x * position.xyz ) ),
  			hash3D( floor( pixScales.y * position.xyz ) )
  		);
  		float lerpFactor = fract( log2( pixScale ) );
  		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
  		float a = min( lerpFactor, 1.0 - lerpFactor );
  		vec3 cases = vec3(
  			x * x / ( 2.0 * a * ( 1.0 - a ) ),
  			( x - 0.5 * a ) / ( 1.0 - a ),
  			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
  		);
  		float threshold = ( x < ( 1.0 - a ) )
  			? ( ( x < a ) ? cases.x : cases.y )
  			: cases.z;
  		return clamp( threshold , 1.0e-6, 1.0 );
  	}
  #endif`,G_=`#ifdef USE_ALPHAMAP
  	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
  #endif`,k_=`#ifdef USE_ALPHAMAP
  	uniform sampler2D alphaMap;
  #endif`,H_=`#ifdef USE_ALPHATEST
  	#ifdef ALPHA_TO_COVERAGE
  	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
  	if ( diffuseColor.a == 0.0 ) discard;
  	#else
  	if ( diffuseColor.a < alphaTest ) discard;
  	#endif
  #endif`,W_=`#ifdef USE_ALPHATEST
  	uniform float alphaTest;
  #endif`,X_=`#ifdef USE_AOMAP
  	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
  	reflectedLight.indirectDiffuse *= ambientOcclusion;
  	#if defined( USE_CLEARCOAT ) 
  		clearcoatSpecularIndirect *= ambientOcclusion;
  	#endif
  	#if defined( USE_SHEEN ) 
  		sheenSpecularIndirect *= ambientOcclusion;
  	#endif
  	#if defined( USE_ENVMAP ) && defined( STANDARD )
  		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
  		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
  	#endif
  #endif`,j_=`#ifdef USE_AOMAP
  	uniform sampler2D aoMap;
  	uniform float aoMapIntensity;
  #endif`,q_=`#ifdef USE_BATCHING
  	#if ! defined( GL_ANGLE_multi_draw )
  	#define gl_DrawID _gl_DrawID
  	uniform int _gl_DrawID;
  	#endif
  	uniform highp sampler2D batchingTexture;
  	uniform highp usampler2D batchingIdTexture;
  	mat4 getBatchingMatrix( const in float i ) {
  		int size = textureSize( batchingTexture, 0 ).x;
  		int j = int( i ) * 4;
  		int x = j % size;
  		int y = j / size;
  		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
  		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
  		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
  		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
  		return mat4( v1, v2, v3, v4 );
  	}
  	float getIndirectIndex( const in int i ) {
  		int size = textureSize( batchingIdTexture, 0 ).x;
  		int x = i % size;
  		int y = i / size;
  		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
  	}
  #endif
  #ifdef USE_BATCHING_COLOR
  	uniform sampler2D batchingColorTexture;
  	vec4 getBatchingColor( const in float i ) {
  		int size = textureSize( batchingColorTexture, 0 ).x;
  		int j = int( i );
  		int x = j % size;
  		int y = j / size;
  		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
  	}
  #endif`,Y_=`#ifdef USE_BATCHING
  	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
  #endif`,Z_=`vec3 transformed = vec3( position );
  #ifdef USE_ALPHAHASH
  	vPosition = vec3( position );
  #endif`,J_=`vec3 objectNormal = vec3( normal );
  #ifdef USE_TANGENT
  	vec3 objectTangent = vec3( tangent.xyz );
  #endif`,K_=`float G_BlinnPhong_Implicit( ) {
  	return 0.25;
  }
  float D_BlinnPhong( const in float shininess, const in float dotNH ) {
  	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
  }
  vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
  	vec3 halfDir = normalize( lightDir + viewDir );
  	float dotNH = saturate( dot( normal, halfDir ) );
  	float dotVH = saturate( dot( viewDir, halfDir ) );
  	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
  	float G = G_BlinnPhong_Implicit( );
  	float D = D_BlinnPhong( shininess, dotNH );
  	return F * ( G * D );
  } // validated`,$_=`#ifdef USE_IRIDESCENCE
  	const mat3 XYZ_TO_REC709 = mat3(
  		 3.2404542, -0.9692660,  0.0556434,
  		-1.5371385,  1.8760108, -0.2040259,
  		-0.4985314,  0.0415560,  1.0572252
  	);
  	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
  		vec3 sqrtF0 = sqrt( fresnel0 );
  		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
  	}
  	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
  		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
  	}
  	float IorToFresnel0( float transmittedIor, float incidentIor ) {
  		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
  	}
  	vec3 evalSensitivity( float OPD, vec3 shift ) {
  		float phase = 2.0 * PI * OPD * 1.0e-9;
  		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
  		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
  		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
  		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
  		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
  		xyz /= 1.0685e-7;
  		vec3 rgb = XYZ_TO_REC709 * xyz;
  		return rgb;
  	}
  	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
  		vec3 I;
  		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
  		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
  		float cosTheta2Sq = 1.0 - sinTheta2Sq;
  		if ( cosTheta2Sq < 0.0 ) {
  			return vec3( 1.0 );
  		}
  		float cosTheta2 = sqrt( cosTheta2Sq );
  		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
  		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
  		float T121 = 1.0 - R12;
  		float phi12 = 0.0;
  		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
  		float phi21 = PI - phi12;
  		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
  		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
  		vec3 phi23 = vec3( 0.0 );
  		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
  		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
  		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
  		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
  		vec3 phi = vec3( phi21 ) + phi23;
  		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
  		vec3 r123 = sqrt( R123 );
  		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
  		vec3 C0 = R12 + Rs;
  		I = C0;
  		vec3 Cm = Rs - T121;
  		for ( int m = 1; m <= 2; ++ m ) {
  			Cm *= r123;
  			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
  			I += Cm * Sm;
  		}
  		return max( I, vec3( 0.0 ) );
  	}
  #endif`,Q_=`#ifdef USE_BUMPMAP
  	uniform sampler2D bumpMap;
  	uniform float bumpScale;
  	vec2 dHdxy_fwd() {
  		vec2 dSTdx = dFdx( vBumpMapUv );
  		vec2 dSTdy = dFdy( vBumpMapUv );
  		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
  		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
  		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
  		return vec2( dBx, dBy );
  	}
  	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
  		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
  		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
  		vec3 vN = surf_norm;
  		vec3 R1 = cross( vSigmaY, vN );
  		vec3 R2 = cross( vN, vSigmaX );
  		float fDet = dot( vSigmaX, R1 ) * faceDirection;
  		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
  		return normalize( abs( fDet ) * surf_norm - vGrad );
  	}
  #endif`,ev=`#if NUM_CLIPPING_PLANES > 0
  	vec4 plane;
  	#ifdef ALPHA_TO_COVERAGE
  		float distanceToPlane, distanceGradient;
  		float clipOpacity = 1.0;
  		#pragma unroll_loop_start
  		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
  			plane = clippingPlanes[ i ];
  			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
  			distanceGradient = fwidth( distanceToPlane ) / 2.0;
  			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
  			if ( clipOpacity == 0.0 ) discard;
  		}
  		#pragma unroll_loop_end
  		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
  			float unionClipOpacity = 1.0;
  			#pragma unroll_loop_start
  			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
  				plane = clippingPlanes[ i ];
  				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
  				distanceGradient = fwidth( distanceToPlane ) / 2.0;
  				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
  			}
  			#pragma unroll_loop_end
  			clipOpacity *= 1.0 - unionClipOpacity;
  		#endif
  		diffuseColor.a *= clipOpacity;
  		if ( diffuseColor.a == 0.0 ) discard;
  	#else
  		#pragma unroll_loop_start
  		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
  			plane = clippingPlanes[ i ];
  			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
  		}
  		#pragma unroll_loop_end
  		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
  			bool clipped = true;
  			#pragma unroll_loop_start
  			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
  				plane = clippingPlanes[ i ];
  				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
  			}
  			#pragma unroll_loop_end
  			if ( clipped ) discard;
  		#endif
  	#endif
  #endif`,tv=`#if NUM_CLIPPING_PLANES > 0
  	varying vec3 vClipPosition;
  	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
  #endif`,iv=`#if NUM_CLIPPING_PLANES > 0
  	varying vec3 vClipPosition;
  #endif`,rv=`#if NUM_CLIPPING_PLANES > 0
  	vClipPosition = - mvPosition.xyz;
  #endif`,av=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
  	diffuseColor *= vColor;
  #endif`,nv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
  	varying vec4 vColor;
  #endif`,sv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
  	varying vec4 vColor;
  #endif`,ov=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
  	vColor = vec4( 1.0 );
  #endif
  #ifdef USE_COLOR_ALPHA
  	vColor *= color;
  #elif defined( USE_COLOR )
  	vColor.rgb *= color;
  #endif
  #ifdef USE_INSTANCING_COLOR
  	vColor.rgb *= instanceColor.rgb;
  #endif
  #ifdef USE_BATCHING_COLOR
  	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
  #endif`,lv=`#define PI 3.141592653589793
  #define PI2 6.283185307179586
  #define PI_HALF 1.5707963267948966
  #define RECIPROCAL_PI 0.3183098861837907
  #define RECIPROCAL_PI2 0.15915494309189535
  #define EPSILON 1e-6
  #ifndef saturate
  #define saturate( a ) clamp( a, 0.0, 1.0 )
  #endif
  #define whiteComplement( a ) ( 1.0 - saturate( a ) )
  float pow2( const in float x ) { return x*x; }
  vec3 pow2( const in vec3 x ) { return x*x; }
  float pow3( const in float x ) { return x*x*x; }
  float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
  float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
  float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
  highp float rand( const in vec2 uv ) {
  	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
  	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
  	return fract( sin( sn ) * c );
  }
  #ifdef HIGH_PRECISION
  	float precisionSafeLength( vec3 v ) { return length( v ); }
  #else
  	float precisionSafeLength( vec3 v ) {
  		float maxComponent = max3( abs( v ) );
  		return length( v / maxComponent ) * maxComponent;
  	}
  #endif
  struct IncidentLight {
  	vec3 color;
  	vec3 direction;
  	bool visible;
  };
  struct ReflectedLight {
  	vec3 directDiffuse;
  	vec3 directSpecular;
  	vec3 indirectDiffuse;
  	vec3 indirectSpecular;
  };
  #ifdef USE_ALPHAHASH
  	varying vec3 vPosition;
  #endif
  vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
  	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
  }
  #define inverseTransformDirection transformDirectionByInverseViewMatrix
  vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
  	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
  }
  vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
  	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
  }
  bool isPerspectiveMatrix( mat4 m ) {
  	return m[ 2 ][ 3 ] == - 1.0;
  }
  vec2 equirectUv( in vec3 dir ) {
  	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
  	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
  	return vec2( u, v );
  }
  vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
  	return RECIPROCAL_PI * diffuseColor;
  }
  vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
  	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
  	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
  }
  float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
  	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
  	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
  } // validated`,hv=`#ifdef ENVMAP_TYPE_CUBE_UV
  	#define cubeUV_minMipLevel 4.0
  	#define cubeUV_minTileSize 16.0
  	float getFace( vec3 direction ) {
  		vec3 absDirection = abs( direction );
  		float face = - 1.0;
  		if ( absDirection.x > absDirection.z ) {
  			if ( absDirection.x > absDirection.y )
  				face = direction.x > 0.0 ? 0.0 : 3.0;
  			else
  				face = direction.y > 0.0 ? 1.0 : 4.0;
  		} else {
  			if ( absDirection.z > absDirection.y )
  				face = direction.z > 0.0 ? 2.0 : 5.0;
  			else
  				face = direction.y > 0.0 ? 1.0 : 4.0;
  		}
  		return face;
  	}
  	vec2 getUV( vec3 direction, float face ) {
  		vec2 uv;
  		if ( face == 0.0 ) {
  			uv = vec2( direction.z, direction.y ) / abs( direction.x );
  		} else if ( face == 1.0 ) {
  			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
  		} else if ( face == 2.0 ) {
  			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
  		} else if ( face == 3.0 ) {
  			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
  		} else if ( face == 4.0 ) {
  			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
  		} else {
  			uv = vec2( direction.x, direction.y ) / abs( direction.z );
  		}
  		return 0.5 * ( uv + 1.0 );
  	}
  	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
  		float face = getFace( direction );
  		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
  		mipInt = max( mipInt, cubeUV_minMipLevel );
  		float faceSize = exp2( mipInt );
  		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
  		if ( face > 2.0 ) {
  			uv.y += faceSize;
  			face -= 3.0;
  		}
  		uv.x += face * faceSize;
  		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
  		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
  		uv.x *= CUBEUV_TEXEL_WIDTH;
  		uv.y *= CUBEUV_TEXEL_HEIGHT;
  		#ifdef texture2DGradEXT
  			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
  		#else
  			return texture2D( envMap, uv ).rgb;
  		#endif
  	}
  	#define cubeUV_r0 1.0
  	#define cubeUV_m0 - 2.0
  	#define cubeUV_r1 0.8
  	#define cubeUV_m1 - 1.0
  	#define cubeUV_r4 0.4
  	#define cubeUV_m4 2.0
  	#define cubeUV_r5 0.305
  	#define cubeUV_m5 3.0
  	#define cubeUV_r6 0.21
  	#define cubeUV_m6 4.0
  	float roughnessToMip( float roughness ) {
  		float mip = 0.0;
  		if ( roughness >= cubeUV_r1 ) {
  			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
  		} else if ( roughness >= cubeUV_r4 ) {
  			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
  		} else if ( roughness >= cubeUV_r5 ) {
  			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
  		} else if ( roughness >= cubeUV_r6 ) {
  			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
  		} else {
  			mip = - 2.0 * log2( 1.16 * roughness );		}
  		return mip;
  	}
  	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
  		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
  		float mipF = fract( mip );
  		float mipInt = floor( mip );
  		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
  		if ( mipF == 0.0 ) {
  			return vec4( color0, 1.0 );
  		} else {
  			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
  			return vec4( mix( color0, color1, mipF ), 1.0 );
  		}
  	}
  #endif`,uv=`vec3 transformedNormal = objectNormal;
  #ifdef USE_TANGENT
  	vec3 transformedTangent = objectTangent;
  #endif
  #ifdef USE_BATCHING
  	mat3 bm = mat3( batchingMatrix );
  	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
  	transformedNormal = bm * transformedNormal;
  	#ifdef USE_TANGENT
  		transformedTangent = bm * transformedTangent;
  	#endif
  #endif
  #ifdef USE_INSTANCING
  	mat3 im = mat3( instanceMatrix );
  	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
  	transformedNormal = im * transformedNormal;
  	#ifdef USE_TANGENT
  		transformedTangent = im * transformedTangent;
  	#endif
  #endif
  transformedNormal = normalMatrix * transformedNormal;
  #ifdef FLIP_SIDED
  	transformedNormal = - transformedNormal;
  #endif
  #ifdef USE_TANGENT
  	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
  #endif`,cv=`#ifdef USE_DISPLACEMENTMAP
  	uniform sampler2D displacementMap;
  	uniform float displacementScale;
  	uniform float displacementBias;
  #endif`,dv=`#ifdef USE_DISPLACEMENTMAP
  	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
  #endif`,pv=`#ifdef USE_EMISSIVEMAP
  	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
  	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
  		emissiveColor = sRGBTransferEOTF( emissiveColor );
  	#endif
  	totalEmissiveRadiance *= emissiveColor.rgb;
  #endif`,fv=`#ifdef USE_EMISSIVEMAP
  	uniform sampler2D emissiveMap;
  #endif`,mv="gl_FragColor = linearToOutputTexel( gl_FragColor );",gv=`vec4 LinearTransferOETF( in vec4 value ) {
  	return value;
  }
  vec4 sRGBTransferEOTF( in vec4 value ) {
  	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
  }
  vec4 sRGBTransferOETF( in vec4 value ) {
  	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
  }`,_v=`#ifdef USE_ENVMAP
  	#ifdef ENV_WORLDPOS
  		vec3 cameraToFrag;
  		if ( isOrthographic ) {
  			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
  		} else {
  			cameraToFrag = normalize( vWorldPosition - cameraPosition );
  		}
  		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
  		#ifdef ENVMAP_MODE_REFLECTION
  			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
  		#else
  			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
  		#endif
  	#else
  		vec3 reflectVec = vReflect;
  	#endif
  	#ifdef ENVMAP_TYPE_CUBE
  		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
  		#ifdef ENVMAP_BLENDING_MULTIPLY
  			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
  		#elif defined( ENVMAP_BLENDING_MIX )
  			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
  		#elif defined( ENVMAP_BLENDING_ADD )
  			outgoingLight += envColor.xyz * specularStrength * reflectivity;
  		#endif
  	#endif
  #endif`,vv=`#ifdef USE_ENVMAP
  	uniform float envMapIntensity;
  	uniform mat3 envMapRotation;
  	#ifdef ENVMAP_TYPE_CUBE
  		uniform samplerCube envMap;
  	#else
  		uniform sampler2D envMap;
  	#endif
  #endif`,xv=`#ifdef USE_ENVMAP
  	uniform float reflectivity;
  	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
  		#define ENV_WORLDPOS
  	#endif
  	#ifdef ENV_WORLDPOS
  		varying vec3 vWorldPosition;
  		uniform float refractionRatio;
  	#else
  		varying vec3 vReflect;
  	#endif
  #endif`,yv=`#ifdef USE_ENVMAP
  	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
  		#define ENV_WORLDPOS
  	#endif
  	#ifdef ENV_WORLDPOS
  		
  		varying vec3 vWorldPosition;
  	#else
  		varying vec3 vReflect;
  		uniform float refractionRatio;
  	#endif
  #endif`,Mv=`#ifdef USE_ENVMAP
  	#ifdef ENV_WORLDPOS
  		vWorldPosition = worldPosition.xyz;
  	#else
  		vec3 cameraToVertex;
  		if ( isOrthographic ) {
  			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
  		} else {
  			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
  		}
  		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
  		#ifdef ENVMAP_MODE_REFLECTION
  			vReflect = reflect( cameraToVertex, worldNormal );
  		#else
  			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
  		#endif
  	#endif
  #endif`,Sv=`#ifdef USE_FOG
  	vFogDepth = - mvPosition.z;
  #endif`,bv=`#ifdef USE_FOG
  	varying float vFogDepth;
  #endif`,Tv=`#ifdef USE_FOG
  	#ifdef FOG_EXP2
  		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
  	#else
  		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
  	#endif
  	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
  #endif`,Ev=`#ifdef USE_FOG
  	uniform vec3 fogColor;
  	varying float vFogDepth;
  	#ifdef FOG_EXP2
  		uniform float fogDensity;
  	#else
  		uniform float fogNear;
  		uniform float fogFar;
  	#endif
  #endif`,wv=`#ifdef USE_GRADIENTMAP
  	uniform sampler2D gradientMap;
  #endif
  vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
  	float dotNL = dot( normal, lightDirection );
  	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
  	#ifdef USE_GRADIENTMAP
  		return vec3( texture2D( gradientMap, coord ).r );
  	#else
  		vec2 fw = fwidth( coord ) * 0.5;
  		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
  	#endif
  }`,Av=`#ifdef USE_LIGHTMAP
  	uniform sampler2D lightMap;
  	uniform float lightMapIntensity;
  #endif`,Cv=`LambertMaterial material;
  material.diffuseColor = diffuseColor.rgb;
  material.specularStrength = specularStrength;`,Rv=`varying vec3 vViewPosition;
  struct LambertMaterial {
  	vec3 diffuseColor;
  	float specularStrength;
  };
  void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
  	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
  	vec3 irradiance = dotNL * directLight.color;
  	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
  }
  void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
  	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
  }
  #define RE_Direct				RE_Direct_Lambert
  #define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Iv=`uniform bool receiveShadow;
  uniform vec3 ambientLightColor;
  #if defined( USE_LIGHT_PROBES )
  	uniform vec3 lightProbe[ 9 ];
  #endif
  vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
  	float x = normal.x, y = normal.y, z = normal.z;
  	vec3 result = shCoefficients[ 0 ] * 0.886227;
  	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
  	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
  	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
  	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
  	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
  	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
  	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
  	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
  	return result;
  }
  vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
  	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
  	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
  	return irradiance;
  }
  vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
  	vec3 irradiance = ambientLightColor;
  	return irradiance;
  }
  float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
  	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
  	if ( cutoffDistance > 0.0 ) {
  		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
  	}
  	return distanceFalloff;
  }
  float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
  	return smoothstep( coneCosine, penumbraCosine, angleCosine );
  }
  #if NUM_DIR_LIGHTS > 0
  	struct DirectionalLight {
  		vec3 direction;
  		vec3 color;
  	};
  	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
  	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
  		light.color = directionalLight.color;
  		light.direction = directionalLight.direction;
  		light.visible = true;
  	}
  #endif
  #if NUM_POINT_LIGHTS > 0
  	struct PointLight {
  		vec3 position;
  		vec3 color;
  		float distance;
  		float decay;
  	};
  	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
  	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
  		vec3 lVector = pointLight.position - geometryPosition;
  		light.direction = normalize( lVector );
  		float lightDistance = length( lVector );
  		light.color = pointLight.color;
  		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
  		light.visible = ( light.color != vec3( 0.0 ) );
  	}
  #endif
  #if NUM_SPOT_LIGHTS > 0
  	struct SpotLight {
  		vec3 position;
  		vec3 direction;
  		vec3 color;
  		float distance;
  		float decay;
  		float coneCos;
  		float penumbraCos;
  	};
  	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
  	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
  		vec3 lVector = spotLight.position - geometryPosition;
  		light.direction = normalize( lVector );
  		float angleCos = dot( light.direction, spotLight.direction );
  		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
  		if ( spotAttenuation > 0.0 ) {
  			float lightDistance = length( lVector );
  			light.color = spotLight.color * spotAttenuation;
  			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
  			light.visible = ( light.color != vec3( 0.0 ) );
  		} else {
  			light.color = vec3( 0.0 );
  			light.visible = false;
  		}
  	}
  #endif
  #if NUM_RECT_AREA_LIGHTS > 0
  	struct RectAreaLight {
  		vec3 color;
  		vec3 position;
  		vec3 halfWidth;
  		vec3 halfHeight;
  	};
  	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
  	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
  #endif
  #if NUM_HEMI_LIGHTS > 0
  	struct HemisphereLight {
  		vec3 direction;
  		vec3 skyColor;
  		vec3 groundColor;
  	};
  	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
  	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
  		float dotNL = dot( normal, hemiLight.direction );
  		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
  		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
  		return irradiance;
  	}
  #endif
  #include <lightprobes_pars_fragment>`,Pv=`#ifdef USE_ENVMAP
  	vec3 getIBLIrradiance( const in vec3 normal ) {
  		#ifdef ENVMAP_TYPE_CUBE_UV
  			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
  			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
  			return PI * envMapColor.rgb * envMapIntensity;
  		#else
  			return vec3( 0.0 );
  		#endif
  	}
  	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
  		#ifdef ENVMAP_TYPE_CUBE_UV
  			vec3 reflectVec = reflect( - viewDir, normal );
  			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
  			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
  			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
  			return envMapColor.rgb * envMapIntensity;
  		#else
  			return vec3( 0.0 );
  		#endif
  	}
  	#ifdef USE_ANISOTROPY
  		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
  			#ifdef ENVMAP_TYPE_CUBE_UV
  				vec3 bentNormal = cross( bitangent, viewDir );
  				bentNormal = normalize( cross( bentNormal, bitangent ) );
  				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
  				return getIBLRadiance( viewDir, bentNormal, roughness );
  			#else
  				return vec3( 0.0 );
  			#endif
  		}
  	#endif
  #endif`,Lv=`ToonMaterial material;
  material.diffuseColor = diffuseColor.rgb;`,Nv=`varying vec3 vViewPosition;
  struct ToonMaterial {
  	vec3 diffuseColor;
  };
  void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
  	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
  	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
  }
  void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
  	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
  }
  #define RE_Direct				RE_Direct_Toon
  #define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dv=`BlinnPhongMaterial material;
  material.diffuseColor = diffuseColor.rgb;
  material.specularColor = specular;
  material.specularShininess = shininess;
  material.specularStrength = specularStrength;`,Uv=`varying vec3 vViewPosition;
  struct BlinnPhongMaterial {
  	vec3 diffuseColor;
  	vec3 specularColor;
  	float specularShininess;
  	float specularStrength;
  };
  void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
  	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
  	vec3 irradiance = dotNL * directLight.color;
  	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
  	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
  }
  void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
  	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
  }
  #define RE_Direct				RE_Direct_BlinnPhong
  #define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ov=`PhysicalMaterial material;
  material.diffuseColor = diffuseColor.rgb;
  material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
  material.metalness = metalnessFactor;
  vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
  float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
  material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
  material.roughness = min( material.roughness, 1.0 );
  #ifdef IOR
  	material.ior = ior;
  	#ifdef USE_SPECULAR
  		float specularIntensityFactor = specularIntensity;
  		vec3 specularColorFactor = specularColor;
  		#ifdef USE_SPECULAR_COLORMAP
  			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
  		#endif
  		#ifdef USE_SPECULAR_INTENSITYMAP
  			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
  		#endif
  		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
  	#else
  		float specularIntensityFactor = 1.0;
  		vec3 specularColorFactor = vec3( 1.0 );
  		material.specularF90 = 1.0;
  	#endif
  	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
  	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
  #else
  	material.specularColor = vec3( 0.04 );
  	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
  	material.specularF90 = 1.0;
  #endif
  #ifdef USE_CLEARCOAT
  	material.clearcoat = clearcoat;
  	material.clearcoatRoughness = clearcoatRoughness;
  	material.clearcoatF0 = vec3( 0.04 );
  	material.clearcoatF90 = 1.0;
  	#ifdef USE_CLEARCOATMAP
  		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
  	#endif
  	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
  		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
  	#endif
  	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
  	material.clearcoatRoughness += geometryRoughness;
  	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
  #endif
  #ifdef USE_DISPERSION
  	material.dispersion = dispersion;
  #endif
  #ifdef USE_IRIDESCENCE
  	material.iridescence = iridescence;
  	material.iridescenceIOR = iridescenceIOR;
  	#ifdef USE_IRIDESCENCEMAP
  		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
  	#endif
  	#ifdef USE_IRIDESCENCE_THICKNESSMAP
  		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
  	#else
  		material.iridescenceThickness = iridescenceThicknessMaximum;
  	#endif
  #endif
  #ifdef USE_SHEEN
  	material.sheenColor = sheenColor;
  	#ifdef USE_SHEEN_COLORMAP
  		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
  	#endif
  	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
  	#ifdef USE_SHEEN_ROUGHNESSMAP
  		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
  	#endif
  #endif
  #ifdef USE_ANISOTROPY
  	#ifdef USE_ANISOTROPYMAP
  		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
  		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
  		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
  	#else
  		vec2 anisotropyV = anisotropyVector;
  	#endif
  	material.anisotropy = length( anisotropyV );
  	if( material.anisotropy == 0.0 ) {
  		anisotropyV = vec2( 1.0, 0.0 );
  	} else {
  		anisotropyV /= material.anisotropy;
  		material.anisotropy = saturate( material.anisotropy );
  	}
  	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
  	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
  	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
  #endif`,Fv=`uniform sampler2D dfgLUT;
  struct PhysicalMaterial {
  	vec3 diffuseColor;
  	vec3 diffuseContribution;
  	vec3 specularColor;
  	vec3 specularColorBlended;
  	float roughness;
  	float metalness;
  	float specularF90;
  	float dispersion;
  	#ifdef USE_CLEARCOAT
  		float clearcoat;
  		float clearcoatRoughness;
  		vec3 clearcoatF0;
  		float clearcoatF90;
  	#endif
  	#ifdef USE_IRIDESCENCE
  		float iridescence;
  		float iridescenceIOR;
  		float iridescenceThickness;
  		vec3 iridescenceFresnel;
  		vec3 iridescenceF0;
  		vec3 iridescenceFresnelDielectric;
  		vec3 iridescenceFresnelMetallic;
  	#endif
  	#ifdef USE_SHEEN
  		vec3 sheenColor;
  		float sheenRoughness;
  	#endif
  	#ifdef IOR
  		float ior;
  	#endif
  	#ifdef USE_TRANSMISSION
  		float transmission;
  		float transmissionAlpha;
  		float thickness;
  		float attenuationDistance;
  		vec3 attenuationColor;
  	#endif
  	#ifdef USE_ANISOTROPY
  		float anisotropy;
  		float alphaT;
  		vec3 anisotropyT;
  		vec3 anisotropyB;
  	#endif
  };
  vec3 clearcoatSpecularDirect = vec3( 0.0 );
  vec3 clearcoatSpecularIndirect = vec3( 0.0 );
  vec3 sheenSpecularDirect = vec3( 0.0 );
  vec3 sheenSpecularIndirect = vec3(0.0 );
  vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
      float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
      float x2 = x * x;
      float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
      return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
  }
  float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
  	float a2 = pow2( alpha );
  	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
  	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
  	return 0.5 / max( gv + gl, EPSILON );
  }
  float D_GGX( const in float alpha, const in float dotNH ) {
  	float a2 = pow2( alpha );
  	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
  	return RECIPROCAL_PI * a2 / pow2( denom );
  }
  #ifdef USE_ANISOTROPY
  	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
  		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
  		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
  		return 0.5 / max( gv + gl, EPSILON );
  	}
  	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
  		float a2 = alphaT * alphaB;
  		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
  		highp float v2 = dot( v, v );
  		float w2 = a2 / v2;
  		return RECIPROCAL_PI * a2 * pow2 ( w2 );
  	}
  #endif
  #ifdef USE_CLEARCOAT
  	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
  		vec3 f0 = material.clearcoatF0;
  		float f90 = material.clearcoatF90;
  		float roughness = material.clearcoatRoughness;
  		float alpha = pow2( roughness );
  		vec3 halfDir = normalize( lightDir + viewDir );
  		float dotNL = saturate( dot( normal, lightDir ) );
  		float dotNV = saturate( dot( normal, viewDir ) );
  		float dotNH = saturate( dot( normal, halfDir ) );
  		float dotVH = saturate( dot( viewDir, halfDir ) );
  		vec3 F = F_Schlick( f0, f90, dotVH );
  		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
  		float D = D_GGX( alpha, dotNH );
  		return F * ( V * D );
  	}
  #endif
  vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
  	vec3 f0 = material.specularColorBlended;
  	float f90 = material.specularF90;
  	float roughness = material.roughness;
  	float alpha = pow2( roughness );
  	vec3 halfDir = normalize( lightDir + viewDir );
  	float dotNL = saturate( dot( normal, lightDir ) );
  	float dotNV = saturate( dot( normal, viewDir ) );
  	float dotNH = saturate( dot( normal, halfDir ) );
  	float dotVH = saturate( dot( viewDir, halfDir ) );
  	vec3 F = F_Schlick( f0, f90, dotVH );
  	#ifdef USE_IRIDESCENCE
  		F = mix( F, material.iridescenceFresnel, material.iridescence );
  	#endif
  	#ifdef USE_ANISOTROPY
  		float dotTL = dot( material.anisotropyT, lightDir );
  		float dotTV = dot( material.anisotropyT, viewDir );
  		float dotTH = dot( material.anisotropyT, halfDir );
  		float dotBL = dot( material.anisotropyB, lightDir );
  		float dotBV = dot( material.anisotropyB, viewDir );
  		float dotBH = dot( material.anisotropyB, halfDir );
  		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
  		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
  	#else
  		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
  		float D = D_GGX( alpha, dotNH );
  	#endif
  	return F * ( V * D );
  }
  vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
  	const float LUT_SIZE = 64.0;
  	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
  	const float LUT_BIAS = 0.5 / LUT_SIZE;
  	float dotNV = saturate( dot( N, V ) );
  	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
  	uv = uv * LUT_SCALE + LUT_BIAS;
  	return uv;
  }
  float LTC_ClippedSphereFormFactor( const in vec3 f ) {
  	float l = length( f );
  	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
  }
  vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
  	float x = dot( v1, v2 );
  	float y = abs( x );
  	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
  	float b = 3.4175940 + ( 4.1616724 + y ) * y;
  	float v = a / b;
  	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
  	return cross( v1, v2 ) * theta_sintheta;
  }
  vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
  	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
  	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
  	vec3 lightNormal = cross( v1, v2 );
  	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
  	vec3 T1, T2;
  	T1 = normalize( V - N * dot( V, N ) );
  	T2 = - cross( N, T1 );
  	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
  	vec3 coords[ 4 ];
  	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
  	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
  	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
  	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
  	coords[ 0 ] = normalize( coords[ 0 ] );
  	coords[ 1 ] = normalize( coords[ 1 ] );
  	coords[ 2 ] = normalize( coords[ 2 ] );
  	coords[ 3 ] = normalize( coords[ 3 ] );
  	vec3 vectorFormFactor = vec3( 0.0 );
  	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
  	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
  	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
  	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
  	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
  	return vec3( result );
  }
  #if defined( USE_SHEEN )
  float D_Charlie( float roughness, float dotNH ) {
  	float alpha = pow2( roughness );
  	float invAlpha = 1.0 / alpha;
  	float cos2h = dotNH * dotNH;
  	float sin2h = max( 1.0 - cos2h, 0.0078125 );
  	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
  }
  float V_Neubelt( float dotNV, float dotNL ) {
  	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
  }
  vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
  	vec3 halfDir = normalize( lightDir + viewDir );
  	float dotNL = saturate( dot( normal, lightDir ) );
  	float dotNV = saturate( dot( normal, viewDir ) );
  	float dotNH = saturate( dot( normal, halfDir ) );
  	float D = D_Charlie( sheenRoughness, dotNH );
  	float V = V_Neubelt( dotNV, dotNL );
  	return sheenColor * ( D * V );
  }
  #endif
  float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
  	float dotNV = saturate( dot( normal, viewDir ) );
  	float r2 = roughness * roughness;
  	float rInv = 1.0 / ( roughness + 0.1 );
  	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
  	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
  	float DG = exp( a * dotNV + b );
  	return saturate( DG );
  }
  vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
  	float dotNV = saturate( dot( normal, viewDir ) );
  	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
  	return specularColor * fab.x + specularF90 * fab.y;
  }
  #ifdef USE_IRIDESCENCE
  void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
  #else
  void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
  #endif
  	float dotNV = saturate( dot( normal, viewDir ) );
  	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
  	#ifdef USE_IRIDESCENCE
  		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
  	#else
  		vec3 Fr = specularColor;
  	#endif
  	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
  	float Ess = fab.x + fab.y;
  	float Ems = 1.0 - Ess;
  	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
  	singleScatter += FssEss;
  	multiScatter += Fms * Ems;
  }
  vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
  	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
  	float dotNL = saturate( dot( normal, lightDir ) );
  	float dotNV = saturate( dot( normal, viewDir ) );
  	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
  	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
  	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
  	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
  	float Ess_V = dfgV.x + dfgV.y;
  	float Ess_L = dfgL.x + dfgL.y;
  	float Ems_V = 1.0 - Ess_V;
  	float Ems_L = 1.0 - Ess_L;
  	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
  	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
  	float compensationFactor = Ems_V * Ems_L;
  	vec3 multiScatter = Fms * compensationFactor;
  	return singleScatter + multiScatter;
  }
  #if NUM_RECT_AREA_LIGHTS > 0
  	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
  		vec3 normal = geometryNormal;
  		vec3 viewDir = geometryViewDir;
  		vec3 position = geometryPosition;
  		vec3 lightPos = rectAreaLight.position;
  		vec3 halfWidth = rectAreaLight.halfWidth;
  		vec3 halfHeight = rectAreaLight.halfHeight;
  		vec3 lightColor = rectAreaLight.color;
  		float roughness = material.roughness;
  		vec3 rectCoords[ 4 ];
  		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
  		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
  		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
  		vec2 uv = LTC_Uv( normal, viewDir, roughness );
  		vec4 t1 = texture2D( ltc_1, uv );
  		vec4 t2 = texture2D( ltc_2, uv );
  		mat3 mInv = mat3(
  			vec3( t1.x, 0, t1.y ),
  			vec3(    0, 1,    0 ),
  			vec3( t1.z, 0, t1.w )
  		);
  		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
  		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
  		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
  		#ifdef USE_CLEARCOAT
  			vec3 Ncc = geometryClearcoatNormal;
  			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
  			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
  			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
  			mat3 mInvClearcoat = mat3(
  				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
  				vec3(             0, 1,             0 ),
  				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
  			);
  			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
  			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
  		#endif
  	}
  #endif
  void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
  	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
  	vec3 irradiance = dotNL * directLight.color;
  	#ifdef USE_CLEARCOAT
  		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
  		vec3 ccIrradiance = dotNLcc * directLight.color;
  		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
  	#endif
  	#ifdef USE_SHEEN
   
   		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
   
   		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
   		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
   
   		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
   
   		irradiance *= sheenEnergyComp;
   
   	#endif
  	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
  	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
  }
  void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
  	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
  	#ifdef USE_SHEEN
  		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
  		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
  		diffuse *= sheenEnergyComp;
  	#endif
  	reflectedLight.indirectDiffuse += diffuse;
  }
  void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
  	#ifdef USE_CLEARCOAT
  		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
  	#endif
  	#ifdef USE_SHEEN
  		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
   	#endif
  	vec3 singleScatteringDielectric = vec3( 0.0 );
  	vec3 multiScatteringDielectric = vec3( 0.0 );
  	vec3 singleScatteringMetallic = vec3( 0.0 );
  	vec3 multiScatteringMetallic = vec3( 0.0 );
  	#ifdef USE_IRIDESCENCE
  		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
  		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
  	#else
  		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
  		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
  	#endif
  	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
  	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
  	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
  	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
  	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
  	vec3 indirectSpecular = radiance * singleScattering;
  	indirectSpecular += multiScattering * cosineWeightedIrradiance;
  	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
  	#ifdef USE_SHEEN
  		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
  		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
  		indirectSpecular *= sheenEnergyComp;
  		indirectDiffuse *= sheenEnergyComp;
  	#endif
  	reflectedLight.indirectSpecular += indirectSpecular;
  	reflectedLight.indirectDiffuse += indirectDiffuse;
  }
  #define RE_Direct				RE_Direct_Physical
  #define RE_Direct_RectArea		RE_Direct_RectArea_Physical
  #define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
  #define RE_IndirectSpecular		RE_IndirectSpecular_Physical
  float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
  	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
  }`,Bv=`
  vec3 geometryPosition = - vViewPosition;
  vec3 geometryNormal = normal;
  vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
  vec3 geometryClearcoatNormal = vec3( 0.0 );
  #ifdef USE_CLEARCOAT
  	geometryClearcoatNormal = clearcoatNormal;
  #endif
  #ifdef USE_IRIDESCENCE
  	float dotNVi = saturate( dot( normal, geometryViewDir ) );
  	if ( material.iridescenceThickness == 0.0 ) {
  		material.iridescence = 0.0;
  	} else {
  		material.iridescence = saturate( material.iridescence );
  	}
  	if ( material.iridescence > 0.0 ) {
  		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
  		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
  		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
  		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
  	}
  #endif
  IncidentLight directLight;
  #if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
  	PointLight pointLight;
  	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
  	PointLightShadow pointLightShadow;
  	#endif
  	#pragma unroll_loop_start
  	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
  		pointLight = pointLights[ i ];
  		getPointLightInfo( pointLight, geometryPosition, directLight );
  		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
  		pointLightShadow = pointLightShadows[ i ];
  		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
  		#endif
  		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
  	}
  	#pragma unroll_loop_end
  #endif
  #if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
  	SpotLight spotLight;
  	vec4 spotColor;
  	vec3 spotLightCoord;
  	bool inSpotLightMap;
  	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
  	SpotLightShadow spotLightShadow;
  	#endif
  	#pragma unroll_loop_start
  	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
  		spotLight = spotLights[ i ];
  		getSpotLightInfo( spotLight, geometryPosition, directLight );
  		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
  		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
  		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
  		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
  		#else
  		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
  		#endif
  		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
  			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
  			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
  			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
  			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
  		#endif
  		#undef SPOT_LIGHT_MAP_INDEX
  		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
  		spotLightShadow = spotLightShadows[ i ];
  		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
  		#endif
  		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
  	}
  	#pragma unroll_loop_end
  #endif
  #if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
  	DirectionalLight directionalLight;
  	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
  	DirectionalLightShadow directionalLightShadow;
  	#endif
  	#pragma unroll_loop_start
  	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
  		directionalLight = directionalLights[ i ];
  		getDirectionalLightInfo( directionalLight, directLight );
  		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
  		directionalLightShadow = directionalLightShadows[ i ];
  		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
  		#endif
  		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
  	}
  	#pragma unroll_loop_end
  #endif
  #if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
  	RectAreaLight rectAreaLight;
  	#pragma unroll_loop_start
  	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
  		rectAreaLight = rectAreaLights[ i ];
  		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
  	}
  	#pragma unroll_loop_end
  #endif
  #if defined( RE_IndirectDiffuse )
  	vec3 iblIrradiance = vec3( 0.0 );
  	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
  	#if defined( USE_LIGHT_PROBES )
  		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
  	#endif
  	#if ( NUM_HEMI_LIGHTS > 0 )
  		#pragma unroll_loop_start
  		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
  			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
  		}
  		#pragma unroll_loop_end
  	#endif
  	#ifdef USE_LIGHT_PROBES_GRID
  		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
  		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
  		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
  	#endif
  #endif
  #if defined( RE_IndirectSpecular )
  	vec3 radiance = vec3( 0.0 );
  	vec3 clearcoatRadiance = vec3( 0.0 );
  #endif`,zv=`#if defined( RE_IndirectDiffuse )
  	#ifdef USE_LIGHTMAP
  		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
  		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
  		irradiance += lightMapIrradiance;
  	#endif
  	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
  		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
  			iblIrradiance += getIBLIrradiance( geometryNormal );
  		#endif
  	#endif
  #endif
  #if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
  	#ifdef USE_ANISOTROPY
  		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
  	#else
  		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
  	#endif
  	#ifdef USE_CLEARCOAT
  		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
  	#endif
  #endif`,Vv=`#if defined( RE_IndirectDiffuse )
  	#if defined( LAMBERT ) || defined( PHONG )
  		irradiance += iblIrradiance;
  	#endif
  	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
  #endif
  #if defined( RE_IndirectSpecular )
  	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
  #endif`,Gv=`#ifdef USE_LIGHT_PROBES_GRID
  uniform highp sampler3D probesSH;
  uniform vec3 probesMin;
  uniform vec3 probesMax;
  uniform vec3 probesResolution;
  vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
  	vec3 res = probesResolution;
  	vec3 gridRange = probesMax - probesMin;
  	vec3 resMinusOne = res - 1.0;
  	vec3 probeSpacing = gridRange / resMinusOne;
  	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
  	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
  	uvw = uvw * resMinusOne / res + 0.5 / res;
  	float nz          = res.z;
  	float paddedSlices = nz + 2.0;
  	float atlasDepth  = 7.0 * paddedSlices;
  	float uvZBase     = uvw.z * nz + 1.0;
  	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
  	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
  	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
  	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
  	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
  	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
  	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
  	vec3 c0 = s0.xyz;
  	vec3 c1 = vec3( s0.w, s1.xy );
  	vec3 c2 = vec3( s1.zw, s2.x );
  	vec3 c3 = s2.yzw;
  	vec3 c4 = s3.xyz;
  	vec3 c5 = vec3( s3.w, s4.xy );
  	vec3 c6 = vec3( s4.zw, s5.x );
  	vec3 c7 = s5.yzw;
  	vec3 c8 = s6.xyz;
  	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
  	vec3 result = c0 * 0.886227;
  	result += c1 * 2.0 * 0.511664 * y;
  	result += c2 * 2.0 * 0.511664 * z;
  	result += c3 * 2.0 * 0.511664 * x;
  	result += c4 * 2.0 * 0.429043 * x * y;
  	result += c5 * 2.0 * 0.429043 * y * z;
  	result += c6 * ( 0.743125 * z * z - 0.247708 );
  	result += c7 * 2.0 * 0.429043 * x * z;
  	result += c8 * 0.429043 * ( x * x - y * y );
  	return max( result, vec3( 0.0 ) );
  }
  #endif`,kv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
  	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
  #endif`,Hv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
  	uniform float logDepthBufFC;
  	varying float vFragDepth;
  	varying float vIsPerspective;
  #endif`,Wv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
  	varying float vFragDepth;
  	varying float vIsPerspective;
  #endif`,Xv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
  	vFragDepth = 1.0 + gl_Position.w;
  	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
  #endif`,jv=`#ifdef USE_MAP
  	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
  	#ifdef DECODE_VIDEO_TEXTURE
  		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
  	#endif
  	diffuseColor *= sampledDiffuseColor;
  #endif`,qv=`#ifdef USE_MAP
  	uniform sampler2D map;
  #endif`,Yv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
  	#if defined( USE_POINTS_UV )
  		vec2 uv = vUv;
  	#else
  		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
  	#endif
  #endif
  #ifdef USE_MAP
  	diffuseColor *= texture2D( map, uv );
  #endif
  #ifdef USE_ALPHAMAP
  	diffuseColor.a *= texture2D( alphaMap, uv ).g;
  #endif`,Zv=`#if defined( USE_POINTS_UV )
  	varying vec2 vUv;
  #else
  	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
  		uniform mat3 uvTransform;
  	#endif
  #endif
  #ifdef USE_MAP
  	uniform sampler2D map;
  #endif
  #ifdef USE_ALPHAMAP
  	uniform sampler2D alphaMap;
  #endif`,Jv=`float metalnessFactor = metalness;
  #ifdef USE_METALNESSMAP
  	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
  	metalnessFactor *= texelMetalness.b;
  #endif`,Kv=`#ifdef USE_METALNESSMAP
  	uniform sampler2D metalnessMap;
  #endif`,$v=`#ifdef USE_INSTANCING_MORPH
  	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
  	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
  	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
  		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
  	}
  #endif`,Qv=`#if defined( USE_MORPHCOLORS )
  	vColor *= morphTargetBaseInfluence;
  	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
  		#if defined( USE_COLOR_ALPHA )
  			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
  		#elif defined( USE_COLOR )
  			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
  		#endif
  	}
  #endif`,ex=`#ifdef USE_MORPHNORMALS
  	objectNormal *= morphTargetBaseInfluence;
  	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
  		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
  	}
  #endif`,tx=`#ifdef USE_MORPHTARGETS
  	#ifndef USE_INSTANCING_MORPH
  		uniform float morphTargetBaseInfluence;
  		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
  	#endif
  	uniform sampler2DArray morphTargetsTexture;
  	uniform ivec2 morphTargetsTextureSize;
  	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
  		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
  		int y = texelIndex / morphTargetsTextureSize.x;
  		int x = texelIndex - y * morphTargetsTextureSize.x;
  		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
  		return texelFetch( morphTargetsTexture, morphUV, 0 );
  	}
  #endif`,ix=`#ifdef USE_MORPHTARGETS
  	transformed *= morphTargetBaseInfluence;
  	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
  		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
  	}
  #endif`,rx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
  #ifdef FLAT_SHADED
  	vec3 fdx = dFdx( vViewPosition );
  	vec3 fdy = dFdy( vViewPosition );
  	vec3 normal = normalize( cross( fdx, fdy ) );
  #else
  	vec3 normal = normalize( vNormal );
  	#ifdef DOUBLE_SIDED
  		normal *= faceDirection;
  	#endif
  #endif
  #if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
  	#ifdef USE_TANGENT
  		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
  	#else
  		mat3 tbn = getTangentFrame( - vViewPosition, normal,
  		#if defined( USE_NORMALMAP )
  			vNormalMapUv
  		#elif defined( USE_CLEARCOAT_NORMALMAP )
  			vClearcoatNormalMapUv
  		#else
  			vUv
  		#endif
  		);
  	#endif
  	#ifdef DOUBLE_SIDED
  		tbn[0] *= faceDirection;
  		tbn[1] *= faceDirection;
  	#endif
  #endif
  #ifdef USE_CLEARCOAT_NORMALMAP
  	#ifdef USE_TANGENT
  		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
  	#else
  		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
  	#endif
  	#ifdef DOUBLE_SIDED
  		tbn2[0] *= faceDirection;
  		tbn2[1] *= faceDirection;
  	#endif
  #endif
  vec3 nonPerturbedNormal = normal;`,ax=`#ifdef USE_NORMALMAP_OBJECTSPACE
  	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
  	#ifdef FLIP_SIDED
  		normal = - normal;
  	#endif
  	#ifdef DOUBLE_SIDED
  		normal = normal * faceDirection;
  	#endif
  	normal = normalize( normalMatrix * normal );
  #elif defined( USE_NORMALMAP_TANGENTSPACE )
  	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
  	#if defined( USE_PACKED_NORMALMAP )
  		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
  	#endif
  	mapN.xy *= normalScale;
  	normal = normalize( tbn * mapN );
  #elif defined( USE_BUMPMAP )
  	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
  #endif`,nx=`#ifndef FLAT_SHADED
  	varying vec3 vNormal;
  	#ifdef USE_TANGENT
  		varying vec3 vTangent;
  		varying vec3 vBitangent;
  	#endif
  #endif`,sx=`#ifndef FLAT_SHADED
  	varying vec3 vNormal;
  	#ifdef USE_TANGENT
  		varying vec3 vTangent;
  		varying vec3 vBitangent;
  	#endif
  #endif`,ox=`#ifndef FLAT_SHADED
  	vNormal = normalize( transformedNormal );
  	#ifdef USE_TANGENT
  		vTangent = normalize( transformedTangent );
  		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
  		#ifdef FLIP_SIDED
  			vBitangent = - vBitangent;
  		#endif
  	#endif
  #endif`,lx=`#ifdef USE_NORMALMAP
  	uniform sampler2D normalMap;
  	uniform vec2 normalScale;
  #endif
  #ifdef USE_NORMALMAP_OBJECTSPACE
  	uniform mat3 normalMatrix;
  #endif
  #if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
  	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
  		vec3 q0 = dFdx( eye_pos.xyz );
  		vec3 q1 = dFdy( eye_pos.xyz );
  		vec2 st0 = dFdx( uv.st );
  		vec2 st1 = dFdy( uv.st );
  		vec3 N = surf_norm;
  		vec3 q1perp = cross( q1, N );
  		vec3 q0perp = cross( N, q0 );
  		vec3 T = q1perp * st0.x + q0perp * st1.x;
  		vec3 B = q1perp * st0.y + q0perp * st1.y;
  		float det = max( dot( T, T ), dot( B, B ) );
  		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
  		return mat3( T * scale, B * scale, N );
  	}
  #endif`,hx=`#ifdef USE_CLEARCOAT
  	vec3 clearcoatNormal = nonPerturbedNormal;
  #endif`,ux=`#ifdef USE_CLEARCOAT_NORMALMAP
  	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
  	clearcoatMapN.xy *= clearcoatNormalScale;
  	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
  #endif`,cx=`#ifdef USE_CLEARCOATMAP
  	uniform sampler2D clearcoatMap;
  #endif
  #ifdef USE_CLEARCOAT_NORMALMAP
  	uniform sampler2D clearcoatNormalMap;
  	uniform vec2 clearcoatNormalScale;
  #endif
  #ifdef USE_CLEARCOAT_ROUGHNESSMAP
  	uniform sampler2D clearcoatRoughnessMap;
  #endif`,dx=`#ifdef USE_IRIDESCENCEMAP
  	uniform sampler2D iridescenceMap;
  #endif
  #ifdef USE_IRIDESCENCE_THICKNESSMAP
  	uniform sampler2D iridescenceThicknessMap;
  #endif`,px=`#ifdef OPAQUE
  diffuseColor.a = 1.0;
  #endif
  #ifdef USE_TRANSMISSION
  diffuseColor.a *= material.transmissionAlpha;
  #endif
  gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fx=`vec3 packNormalToRGB( const in vec3 normal ) {
  	return normalize( normal ) * 0.5 + 0.5;
  }
  vec3 unpackRGBToNormal( const in vec3 rgb ) {
  	return 2.0 * rgb.xyz - 1.0;
  }
  const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
  const float Inv255 = 1. / 255.;
  const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
  const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
  const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
  const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
  vec4 packDepthToRGBA( const in float v ) {
  	if( v <= 0.0 )
  		return vec4( 0., 0., 0., 0. );
  	if( v >= 1.0 )
  		return vec4( 1., 1., 1., 1. );
  	float vuf;
  	float af = modf( v * PackFactors.a, vuf );
  	float bf = modf( vuf * ShiftRight8, vuf );
  	float gf = modf( vuf * ShiftRight8, vuf );
  	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
  }
  vec3 packDepthToRGB( const in float v ) {
  	if( v <= 0.0 )
  		return vec3( 0., 0., 0. );
  	if( v >= 1.0 )
  		return vec3( 1., 1., 1. );
  	float vuf;
  	float bf = modf( v * PackFactors.b, vuf );
  	float gf = modf( vuf * ShiftRight8, vuf );
  	return vec3( vuf * Inv255, gf * PackUpscale, bf );
  }
  vec2 packDepthToRG( const in float v ) {
  	if( v <= 0.0 )
  		return vec2( 0., 0. );
  	if( v >= 1.0 )
  		return vec2( 1., 1. );
  	float vuf;
  	float gf = modf( v * 256., vuf );
  	return vec2( vuf * Inv255, gf );
  }
  float unpackRGBAToDepth( const in vec4 v ) {
  	return dot( v, UnpackFactors4 );
  }
  float unpackRGBToDepth( const in vec3 v ) {
  	return dot( v, UnpackFactors3 );
  }
  float unpackRGToDepth( const in vec2 v ) {
  	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
  }
  vec4 pack2HalfToRGBA( const in vec2 v ) {
  	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
  	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
  }
  vec2 unpackRGBATo2Half( const in vec4 v ) {
  	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
  }
  float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
  	return ( viewZ + near ) / ( near - far );
  }
  float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
  	#ifdef USE_REVERSED_DEPTH_BUFFER
  	
  		return depth * ( far - near ) - far;
  	#else
  		return depth * ( near - far ) - near;
  	#endif
  }
  float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
  	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
  }
  float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
  	
  	#ifdef USE_REVERSED_DEPTH_BUFFER
  		return ( near * far ) / ( ( near - far ) * depth - near );
  	#else
  		return ( near * far ) / ( ( far - near ) * depth - far );
  	#endif
  }`,mx=`#ifdef PREMULTIPLIED_ALPHA
  	gl_FragColor.rgb *= gl_FragColor.a;
  #endif`,gx=`vec4 mvPosition = vec4( transformed, 1.0 );
  #ifdef USE_BATCHING
  	mvPosition = batchingMatrix * mvPosition;
  #endif
  #ifdef USE_INSTANCING
  	mvPosition = instanceMatrix * mvPosition;
  #endif
  mvPosition = modelViewMatrix * mvPosition;
  gl_Position = projectionMatrix * mvPosition;`,_x=`#ifdef DITHERING
  	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
  #endif`,vx=`#ifdef DITHERING
  	vec3 dithering( vec3 color ) {
  		float grid_position = rand( gl_FragCoord.xy );
  		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
  		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
  		return color + dither_shift_RGB;
  	}
  #endif`,xx=`float roughnessFactor = roughness;
  #ifdef USE_ROUGHNESSMAP
  	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
  	roughnessFactor *= texelRoughness.g;
  #endif`,yx=`#ifdef USE_ROUGHNESSMAP
  	uniform sampler2D roughnessMap;
  #endif`,Mx=`#if NUM_SPOT_LIGHT_COORDS > 0
  	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
  #endif
  #if NUM_SPOT_LIGHT_MAPS > 0
  	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
  #endif
  #ifdef USE_SHADOWMAP
  	#if NUM_DIR_LIGHT_SHADOWS > 0
  		#if defined( SHADOWMAP_TYPE_PCF )
  			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
  		#else
  			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
  		#endif
  		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
  		struct DirectionalLightShadow {
  			float shadowIntensity;
  			float shadowBias;
  			float shadowNormalBias;
  			float shadowRadius;
  			vec2 shadowMapSize;
  		};
  		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
  	#endif
  	#if NUM_SPOT_LIGHT_SHADOWS > 0
  		#if defined( SHADOWMAP_TYPE_PCF )
  			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
  		#else
  			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
  		#endif
  		struct SpotLightShadow {
  			float shadowIntensity;
  			float shadowBias;
  			float shadowNormalBias;
  			float shadowRadius;
  			vec2 shadowMapSize;
  		};
  		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
  	#endif
  	#if NUM_POINT_LIGHT_SHADOWS > 0
  		#if defined( SHADOWMAP_TYPE_PCF )
  			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
  		#elif defined( SHADOWMAP_TYPE_BASIC )
  			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
  		#endif
  		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
  		struct PointLightShadow {
  			float shadowIntensity;
  			float shadowBias;
  			float shadowNormalBias;
  			float shadowRadius;
  			vec2 shadowMapSize;
  			float shadowCameraNear;
  			float shadowCameraFar;
  		};
  		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
  	#endif
  	#if defined( SHADOWMAP_TYPE_PCF )
  		float interleavedGradientNoise( vec2 position ) {
  			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
  		}
  		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
  			const float goldenAngle = 2.399963229728653;
  			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
  			float theta = float( sampleIndex ) * goldenAngle + phi;
  			return vec2( cos( theta ), sin( theta ) ) * r;
  		}
  	#endif
  	#if defined( SHADOWMAP_TYPE_PCF )
  		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
  			float shadow = 1.0;
  			shadowCoord.xyz /= shadowCoord.w;
  			shadowCoord.z += shadowBias;
  			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
  			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
  			if ( frustumTest ) {
  				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
  				float radius = shadowRadius * texelSize.x;
  				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
  				shadow = (
  					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
  					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
  					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
  					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
  					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
  				) * 0.2;
  			}
  			return mix( 1.0, shadow, shadowIntensity );
  		}
  	#elif defined( SHADOWMAP_TYPE_VSM )
  		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
  			float shadow = 1.0;
  			shadowCoord.xyz /= shadowCoord.w;
  			#ifdef USE_REVERSED_DEPTH_BUFFER
  				shadowCoord.z -= shadowBias;
  			#else
  				shadowCoord.z += shadowBias;
  			#endif
  			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
  			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
  			if ( frustumTest ) {
  				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
  				float mean = distribution.x;
  				float variance = distribution.y * distribution.y;
  				#ifdef USE_REVERSED_DEPTH_BUFFER
  					float hard_shadow = step( mean, shadowCoord.z );
  				#else
  					float hard_shadow = step( shadowCoord.z, mean );
  				#endif
  				
  				if ( hard_shadow == 1.0 ) {
  					shadow = 1.0;
  				} else {
  					variance = max( variance, 0.0000001 );
  					float d = shadowCoord.z - mean;
  					float p_max = variance / ( variance + d * d );
  					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
  					shadow = max( hard_shadow, p_max );
  				}
  			}
  			return mix( 1.0, shadow, shadowIntensity );
  		}
  	#else
  		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
  			float shadow = 1.0;
  			shadowCoord.xyz /= shadowCoord.w;
  			#ifdef USE_REVERSED_DEPTH_BUFFER
  				shadowCoord.z -= shadowBias;
  			#else
  				shadowCoord.z += shadowBias;
  			#endif
  			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
  			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
  			if ( frustumTest ) {
  				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
  				#ifdef USE_REVERSED_DEPTH_BUFFER
  					shadow = step( depth, shadowCoord.z );
  				#else
  					shadow = step( shadowCoord.z, depth );
  				#endif
  			}
  			return mix( 1.0, shadow, shadowIntensity );
  		}
  	#endif
  	#if NUM_POINT_LIGHT_SHADOWS > 0
  	#if defined( SHADOWMAP_TYPE_PCF )
  	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
  		float shadow = 1.0;
  		vec3 lightToPosition = shadowCoord.xyz;
  		vec3 bd3D = normalize( lightToPosition );
  		vec3 absVec = abs( lightToPosition );
  		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
  		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
  			#ifdef USE_REVERSED_DEPTH_BUFFER
  				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
  				dp -= shadowBias;
  			#else
  				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
  				dp += shadowBias;
  			#endif
  			float texelSize = shadowRadius / shadowMapSize.x;
  			vec3 absDir = abs( bd3D );
  			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
  			tangent = normalize( cross( bd3D, tangent ) );
  			vec3 bitangent = cross( bd3D, tangent );
  			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
  			vec2 sample0 = vogelDiskSample( 0, 5, phi );
  			vec2 sample1 = vogelDiskSample( 1, 5, phi );
  			vec2 sample2 = vogelDiskSample( 2, 5, phi );
  			vec2 sample3 = vogelDiskSample( 3, 5, phi );
  			vec2 sample4 = vogelDiskSample( 4, 5, phi );
  			shadow = (
  				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
  				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
  				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
  				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
  				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
  			) * 0.2;
  		}
  		return mix( 1.0, shadow, shadowIntensity );
  	}
  	#elif defined( SHADOWMAP_TYPE_BASIC )
  	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
  		float shadow = 1.0;
  		vec3 lightToPosition = shadowCoord.xyz;
  		vec3 absVec = abs( lightToPosition );
  		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
  		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
  			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
  			dp += shadowBias;
  			vec3 bd3D = normalize( lightToPosition );
  			float depth = textureCube( shadowMap, bd3D ).r;
  			#ifdef USE_REVERSED_DEPTH_BUFFER
  				depth = 1.0 - depth;
  			#endif
  			shadow = step( dp, depth );
  		}
  		return mix( 1.0, shadow, shadowIntensity );
  	}
  	#endif
  	#endif
  #endif`,Sx=`#if NUM_SPOT_LIGHT_COORDS > 0
  	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
  	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
  #endif
  #ifdef USE_SHADOWMAP
  	#if NUM_DIR_LIGHT_SHADOWS > 0
  		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
  		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
  		struct DirectionalLightShadow {
  			float shadowIntensity;
  			float shadowBias;
  			float shadowNormalBias;
  			float shadowRadius;
  			vec2 shadowMapSize;
  		};
  		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
  	#endif
  	#if NUM_SPOT_LIGHT_SHADOWS > 0
  		struct SpotLightShadow {
  			float shadowIntensity;
  			float shadowBias;
  			float shadowNormalBias;
  			float shadowRadius;
  			vec2 shadowMapSize;
  		};
  		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
  	#endif
  	#if NUM_POINT_LIGHT_SHADOWS > 0
  		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
  		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
  		struct PointLightShadow {
  			float shadowIntensity;
  			float shadowBias;
  			float shadowNormalBias;
  			float shadowRadius;
  			vec2 shadowMapSize;
  			float shadowCameraNear;
  			float shadowCameraFar;
  		};
  		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
  	#endif
  #endif`,bx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
  	#ifdef HAS_NORMAL
  		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
  	#else
  		vec3 shadowWorldNormal = vec3( 0.0 );
  	#endif
  	vec4 shadowWorldPosition;
  #endif
  #if defined( USE_SHADOWMAP )
  	#if NUM_DIR_LIGHT_SHADOWS > 0
  		#pragma unroll_loop_start
  		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
  			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
  			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
  		}
  		#pragma unroll_loop_end
  	#endif
  	#if NUM_POINT_LIGHT_SHADOWS > 0
  		#pragma unroll_loop_start
  		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
  			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
  			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
  		}
  		#pragma unroll_loop_end
  	#endif
  #endif
  #if NUM_SPOT_LIGHT_COORDS > 0
  	#pragma unroll_loop_start
  	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
  		shadowWorldPosition = worldPosition;
  		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
  			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
  		#endif
  		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
  	}
  	#pragma unroll_loop_end
  #endif`,Tx=`float getShadowMask() {
  	float shadow = 1.0;
  	#ifdef USE_SHADOWMAP
  	#if NUM_DIR_LIGHT_SHADOWS > 0
  	DirectionalLightShadow directionalLight;
  	#pragma unroll_loop_start
  	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
  		directionalLight = directionalLightShadows[ i ];
  		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
  	}
  	#pragma unroll_loop_end
  	#endif
  	#if NUM_SPOT_LIGHT_SHADOWS > 0
  	SpotLightShadow spotLight;
  	#pragma unroll_loop_start
  	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
  		spotLight = spotLightShadows[ i ];
  		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
  	}
  	#pragma unroll_loop_end
  	#endif
  	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
  	PointLightShadow pointLight;
  	#pragma unroll_loop_start
  	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
  		pointLight = pointLightShadows[ i ];
  		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
  	}
  	#pragma unroll_loop_end
  	#endif
  	#endif
  	return shadow;
  }`,Ex=`#ifdef USE_SKINNING
  	mat4 boneMatX = getBoneMatrix( skinIndex.x );
  	mat4 boneMatY = getBoneMatrix( skinIndex.y );
  	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
  	mat4 boneMatW = getBoneMatrix( skinIndex.w );
  #endif`,wx=`#ifdef USE_SKINNING
  	uniform mat4 bindMatrix;
  	uniform mat4 bindMatrixInverse;
  	uniform highp sampler2D boneTexture;
  	mat4 getBoneMatrix( const in float i ) {
  		int size = textureSize( boneTexture, 0 ).x;
  		int j = int( i ) * 4;
  		int x = j % size;
  		int y = j / size;
  		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
  		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
  		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
  		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
  		return mat4( v1, v2, v3, v4 );
  	}
  #endif`,Ax=`#ifdef USE_SKINNING
  	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
  	vec4 skinned = vec4( 0.0 );
  	skinned += boneMatX * skinVertex * skinWeight.x;
  	skinned += boneMatY * skinVertex * skinWeight.y;
  	skinned += boneMatZ * skinVertex * skinWeight.z;
  	skinned += boneMatW * skinVertex * skinWeight.w;
  	transformed = ( bindMatrixInverse * skinned ).xyz;
  #endif`,Cx=`#ifdef USE_SKINNING
  	mat4 skinMatrix = mat4( 0.0 );
  	skinMatrix += skinWeight.x * boneMatX;
  	skinMatrix += skinWeight.y * boneMatY;
  	skinMatrix += skinWeight.z * boneMatZ;
  	skinMatrix += skinWeight.w * boneMatW;
  	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
  	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
  	#ifdef USE_TANGENT
  		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
  	#endif
  #endif`,Rx=`float specularStrength;
  #ifdef USE_SPECULARMAP
  	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
  	specularStrength = texelSpecular.r;
  #else
  	specularStrength = 1.0;
  #endif`,Ix=`#ifdef USE_SPECULARMAP
  	uniform sampler2D specularMap;
  #endif`,Px=`#if defined( TONE_MAPPING )
  	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
  #endif`,Lx=`#ifndef saturate
  #define saturate( a ) clamp( a, 0.0, 1.0 )
  #endif
  uniform float toneMappingExposure;
  vec3 LinearToneMapping( vec3 color ) {
  	return saturate( toneMappingExposure * color );
  }
  vec3 ReinhardToneMapping( vec3 color ) {
  	color *= toneMappingExposure;
  	return saturate( color / ( vec3( 1.0 ) + color ) );
  }
  vec3 CineonToneMapping( vec3 color ) {
  	color *= toneMappingExposure;
  	color = max( vec3( 0.0 ), color - 0.004 );
  	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
  }
  vec3 RRTAndODTFit( vec3 v ) {
  	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
  	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
  	return a / b;
  }
  vec3 ACESFilmicToneMapping( vec3 color ) {
  	const mat3 ACESInputMat = mat3(
  		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
  		vec3( 0.04823, 0.01566, 0.83777 )
  	);
  	const mat3 ACESOutputMat = mat3(
  		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
  		vec3( -0.07367, -0.00605,  1.07602 )
  	);
  	color *= toneMappingExposure / 0.6;
  	color = ACESInputMat * color;
  	color = RRTAndODTFit( color );
  	color = ACESOutputMat * color;
  	return saturate( color );
  }
  const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
  	vec3( 1.6605, - 0.1246, - 0.0182 ),
  	vec3( - 0.5876, 1.1329, - 0.1006 ),
  	vec3( - 0.0728, - 0.0083, 1.1187 )
  );
  const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
  	vec3( 0.6274, 0.0691, 0.0164 ),
  	vec3( 0.3293, 0.9195, 0.0880 ),
  	vec3( 0.0433, 0.0113, 0.8956 )
  );
  vec3 agxDefaultContrastApprox( vec3 x ) {
  	vec3 x2 = x * x;
  	vec3 x4 = x2 * x2;
  	return + 15.5 * x4 * x2
  		- 40.14 * x4 * x
  		+ 31.96 * x4
  		- 6.868 * x2 * x
  		+ 0.4298 * x2
  		+ 0.1191 * x
  		- 0.00232;
  }
  vec3 AgXToneMapping( vec3 color ) {
  	const mat3 AgXInsetMatrix = mat3(
  		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
  		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
  		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
  	);
  	const mat3 AgXOutsetMatrix = mat3(
  		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
  		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
  		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
  	);
  	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
  	color *= toneMappingExposure;
  	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
  	color = AgXInsetMatrix * color;
  	color = max( color, 1e-10 );	color = log2( color );
  	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
  	color = clamp( color, 0.0, 1.0 );
  	color = agxDefaultContrastApprox( color );
  	color = AgXOutsetMatrix * color;
  	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
  	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
  	color = clamp( color, 0.0, 1.0 );
  	return color;
  }
  vec3 NeutralToneMapping( vec3 color ) {
  	const float StartCompression = 0.8 - 0.04;
  	const float Desaturation = 0.15;
  	color *= toneMappingExposure;
  	float x = min( color.r, min( color.g, color.b ) );
  	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
  	color -= offset;
  	float peak = max( color.r, max( color.g, color.b ) );
  	if ( peak < StartCompression ) return color;
  	float d = 1. - StartCompression;
  	float newPeak = 1. - d * d / ( peak + d - StartCompression );
  	color *= newPeak / peak;
  	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
  	return mix( color, vec3( newPeak ), g );
  }
  vec3 CustomToneMapping( vec3 color ) { return color; }`,Nx=`#ifdef USE_TRANSMISSION
  	material.transmission = transmission;
  	material.transmissionAlpha = 1.0;
  	material.thickness = thickness;
  	material.attenuationDistance = attenuationDistance;
  	material.attenuationColor = attenuationColor;
  	#ifdef USE_TRANSMISSIONMAP
  		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
  	#endif
  	#ifdef USE_THICKNESSMAP
  		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
  	#endif
  	vec3 pos = vWorldPosition;
  	vec3 v = normalize( cameraPosition - pos );
  	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
  	vec4 transmitted = getIBLVolumeRefraction(
  		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
  		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
  		material.attenuationColor, material.attenuationDistance );
  	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
  	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
  #endif`,Dx=`#ifdef USE_TRANSMISSION
  	uniform float transmission;
  	uniform float thickness;
  	uniform float attenuationDistance;
  	uniform vec3 attenuationColor;
  	#ifdef USE_TRANSMISSIONMAP
  		uniform sampler2D transmissionMap;
  	#endif
  	#ifdef USE_THICKNESSMAP
  		uniform sampler2D thicknessMap;
  	#endif
  	uniform vec2 transmissionSamplerSize;
  	uniform sampler2D transmissionSamplerMap;
  	uniform mat4 modelMatrix;
  	uniform mat4 projectionMatrix;
  	varying vec3 vWorldPosition;
  	float w0( float a ) {
  		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
  	}
  	float w1( float a ) {
  		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
  	}
  	float w2( float a ){
  		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
  	}
  	float w3( float a ) {
  		return ( 1.0 / 6.0 ) * ( a * a * a );
  	}
  	float g0( float a ) {
  		return w0( a ) + w1( a );
  	}
  	float g1( float a ) {
  		return w2( a ) + w3( a );
  	}
  	float h0( float a ) {
  		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
  	}
  	float h1( float a ) {
  		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
  	}
  	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
  		uv = uv * texelSize.zw + 0.5;
  		vec2 iuv = floor( uv );
  		vec2 fuv = fract( uv );
  		float g0x = g0( fuv.x );
  		float g1x = g1( fuv.x );
  		float h0x = h0( fuv.x );
  		float h1x = h1( fuv.x );
  		float h0y = h0( fuv.y );
  		float h1y = h1( fuv.y );
  		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
  		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
  		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
  		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
  		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
  			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
  	}
  	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
  		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
  		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
  		vec2 fLodSizeInv = 1.0 / fLodSize;
  		vec2 cLodSizeInv = 1.0 / cLodSize;
  		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
  		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
  		return mix( fSample, cSample, fract( lod ) );
  	}
  	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
  		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
  		vec3 modelScale;
  		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
  		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
  		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
  		return normalize( refractionVector ) * thickness * modelScale;
  	}
  	float applyIorToRoughness( const in float roughness, const in float ior ) {
  		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
  	}
  	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
  		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
  		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
  	}
  	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
  		if ( isinf( attenuationDistance ) ) {
  			return vec3( 1.0 );
  		} else {
  			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
  			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
  		}
  	}
  	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
  		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
  		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
  		const in vec3 attenuationColor, const in float attenuationDistance ) {
  		vec4 transmittedLight;
  		vec3 transmittance;
  		#ifdef USE_DISPERSION
  			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
  			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
  			for ( int i = 0; i < 3; i ++ ) {
  				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
  				vec3 refractedRayExit = position + transmissionRay;
  				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
  				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
  				refractionCoords += 1.0;
  				refractionCoords /= 2.0;
  				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
  				transmittedLight[ i ] = transmissionSample[ i ];
  				transmittedLight.a += transmissionSample.a;
  				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
  			}
  			transmittedLight.a /= 3.0;
  		#else
  			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
  			vec3 refractedRayExit = position + transmissionRay;
  			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
  			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
  			refractionCoords += 1.0;
  			refractionCoords /= 2.0;
  			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
  			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
  		#endif
  		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
  		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
  		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
  		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
  	}
  #endif`,Ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
  	varying vec2 vUv;
  #endif
  #ifdef USE_MAP
  	varying vec2 vMapUv;
  #endif
  #ifdef USE_ALPHAMAP
  	varying vec2 vAlphaMapUv;
  #endif
  #ifdef USE_LIGHTMAP
  	varying vec2 vLightMapUv;
  #endif
  #ifdef USE_AOMAP
  	varying vec2 vAoMapUv;
  #endif
  #ifdef USE_BUMPMAP
  	varying vec2 vBumpMapUv;
  #endif
  #ifdef USE_NORMALMAP
  	varying vec2 vNormalMapUv;
  #endif
  #ifdef USE_EMISSIVEMAP
  	varying vec2 vEmissiveMapUv;
  #endif
  #ifdef USE_METALNESSMAP
  	varying vec2 vMetalnessMapUv;
  #endif
  #ifdef USE_ROUGHNESSMAP
  	varying vec2 vRoughnessMapUv;
  #endif
  #ifdef USE_ANISOTROPYMAP
  	varying vec2 vAnisotropyMapUv;
  #endif
  #ifdef USE_CLEARCOATMAP
  	varying vec2 vClearcoatMapUv;
  #endif
  #ifdef USE_CLEARCOAT_NORMALMAP
  	varying vec2 vClearcoatNormalMapUv;
  #endif
  #ifdef USE_CLEARCOAT_ROUGHNESSMAP
  	varying vec2 vClearcoatRoughnessMapUv;
  #endif
  #ifdef USE_IRIDESCENCEMAP
  	varying vec2 vIridescenceMapUv;
  #endif
  #ifdef USE_IRIDESCENCE_THICKNESSMAP
  	varying vec2 vIridescenceThicknessMapUv;
  #endif
  #ifdef USE_SHEEN_COLORMAP
  	varying vec2 vSheenColorMapUv;
  #endif
  #ifdef USE_SHEEN_ROUGHNESSMAP
  	varying vec2 vSheenRoughnessMapUv;
  #endif
  #ifdef USE_SPECULARMAP
  	varying vec2 vSpecularMapUv;
  #endif
  #ifdef USE_SPECULAR_COLORMAP
  	varying vec2 vSpecularColorMapUv;
  #endif
  #ifdef USE_SPECULAR_INTENSITYMAP
  	varying vec2 vSpecularIntensityMapUv;
  #endif
  #ifdef USE_TRANSMISSIONMAP
  	uniform mat3 transmissionMapTransform;
  	varying vec2 vTransmissionMapUv;
  #endif
  #ifdef USE_THICKNESSMAP
  	uniform mat3 thicknessMapTransform;
  	varying vec2 vThicknessMapUv;
  #endif`,Ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
  	varying vec2 vUv;
  #endif
  #ifdef USE_MAP
  	uniform mat3 mapTransform;
  	varying vec2 vMapUv;
  #endif
  #ifdef USE_ALPHAMAP
  	uniform mat3 alphaMapTransform;
  	varying vec2 vAlphaMapUv;
  #endif
  #ifdef USE_LIGHTMAP
  	uniform mat3 lightMapTransform;
  	varying vec2 vLightMapUv;
  #endif
  #ifdef USE_AOMAP
  	uniform mat3 aoMapTransform;
  	varying vec2 vAoMapUv;
  #endif
  #ifdef USE_BUMPMAP
  	uniform mat3 bumpMapTransform;
  	varying vec2 vBumpMapUv;
  #endif
  #ifdef USE_NORMALMAP
  	uniform mat3 normalMapTransform;
  	varying vec2 vNormalMapUv;
  #endif
  #ifdef USE_DISPLACEMENTMAP
  	uniform mat3 displacementMapTransform;
  	varying vec2 vDisplacementMapUv;
  #endif
  #ifdef USE_EMISSIVEMAP
  	uniform mat3 emissiveMapTransform;
  	varying vec2 vEmissiveMapUv;
  #endif
  #ifdef USE_METALNESSMAP
  	uniform mat3 metalnessMapTransform;
  	varying vec2 vMetalnessMapUv;
  #endif
  #ifdef USE_ROUGHNESSMAP
  	uniform mat3 roughnessMapTransform;
  	varying vec2 vRoughnessMapUv;
  #endif
  #ifdef USE_ANISOTROPYMAP
  	uniform mat3 anisotropyMapTransform;
  	varying vec2 vAnisotropyMapUv;
  #endif
  #ifdef USE_CLEARCOATMAP
  	uniform mat3 clearcoatMapTransform;
  	varying vec2 vClearcoatMapUv;
  #endif
  #ifdef USE_CLEARCOAT_NORMALMAP
  	uniform mat3 clearcoatNormalMapTransform;
  	varying vec2 vClearcoatNormalMapUv;
  #endif
  #ifdef USE_CLEARCOAT_ROUGHNESSMAP
  	uniform mat3 clearcoatRoughnessMapTransform;
  	varying vec2 vClearcoatRoughnessMapUv;
  #endif
  #ifdef USE_SHEEN_COLORMAP
  	uniform mat3 sheenColorMapTransform;
  	varying vec2 vSheenColorMapUv;
  #endif
  #ifdef USE_SHEEN_ROUGHNESSMAP
  	uniform mat3 sheenRoughnessMapTransform;
  	varying vec2 vSheenRoughnessMapUv;
  #endif
  #ifdef USE_IRIDESCENCEMAP
  	uniform mat3 iridescenceMapTransform;
  	varying vec2 vIridescenceMapUv;
  #endif
  #ifdef USE_IRIDESCENCE_THICKNESSMAP
  	uniform mat3 iridescenceThicknessMapTransform;
  	varying vec2 vIridescenceThicknessMapUv;
  #endif
  #ifdef USE_SPECULARMAP
  	uniform mat3 specularMapTransform;
  	varying vec2 vSpecularMapUv;
  #endif
  #ifdef USE_SPECULAR_COLORMAP
  	uniform mat3 specularColorMapTransform;
  	varying vec2 vSpecularColorMapUv;
  #endif
  #ifdef USE_SPECULAR_INTENSITYMAP
  	uniform mat3 specularIntensityMapTransform;
  	varying vec2 vSpecularIntensityMapUv;
  #endif
  #ifdef USE_TRANSMISSIONMAP
  	uniform mat3 transmissionMapTransform;
  	varying vec2 vTransmissionMapUv;
  #endif
  #ifdef USE_THICKNESSMAP
  	uniform mat3 thicknessMapTransform;
  	varying vec2 vThicknessMapUv;
  #endif`,Fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
  	vUv = vec3( uv, 1 ).xy;
  #endif
  #ifdef USE_MAP
  	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
  #endif
  #ifdef USE_ALPHAMAP
  	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
  #endif
  #ifdef USE_LIGHTMAP
  	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
  #endif
  #ifdef USE_AOMAP
  	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
  #endif
  #ifdef USE_BUMPMAP
  	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
  #endif
  #ifdef USE_NORMALMAP
  	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
  #endif
  #ifdef USE_DISPLACEMENTMAP
  	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
  #endif
  #ifdef USE_EMISSIVEMAP
  	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
  #endif
  #ifdef USE_METALNESSMAP
  	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
  #endif
  #ifdef USE_ROUGHNESSMAP
  	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
  #endif
  #ifdef USE_ANISOTROPYMAP
  	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
  #endif
  #ifdef USE_CLEARCOATMAP
  	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
  #endif
  #ifdef USE_CLEARCOAT_NORMALMAP
  	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
  #endif
  #ifdef USE_CLEARCOAT_ROUGHNESSMAP
  	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
  #endif
  #ifdef USE_IRIDESCENCEMAP
  	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
  #endif
  #ifdef USE_IRIDESCENCE_THICKNESSMAP
  	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
  #endif
  #ifdef USE_SHEEN_COLORMAP
  	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
  #endif
  #ifdef USE_SHEEN_ROUGHNESSMAP
  	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
  #endif
  #ifdef USE_SPECULARMAP
  	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
  #endif
  #ifdef USE_SPECULAR_COLORMAP
  	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
  #endif
  #ifdef USE_SPECULAR_INTENSITYMAP
  	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
  #endif
  #ifdef USE_TRANSMISSIONMAP
  	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
  #endif
  #ifdef USE_THICKNESSMAP
  	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
  #endif`,Bx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
  	vec4 worldPosition = vec4( transformed, 1.0 );
  	#ifdef USE_BATCHING
  		worldPosition = batchingMatrix * worldPosition;
  	#endif
  	#ifdef USE_INSTANCING
  		worldPosition = instanceMatrix * worldPosition;
  	#endif
  	worldPosition = modelMatrix * worldPosition;
  #endif`,zx=`varying vec2 vUv;
  uniform mat3 uvTransform;
  void main() {
  	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
  	gl_Position = vec4( position.xy, 1.0, 1.0 );
  }`,Vx=`uniform sampler2D t2D;
  uniform float backgroundIntensity;
  varying vec2 vUv;
  void main() {
  	vec4 texColor = texture2D( t2D, vUv );
  	#ifdef DECODE_VIDEO_TEXTURE
  		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
  	#endif
  	texColor.rgb *= backgroundIntensity;
  	gl_FragColor = texColor;
  	#include <tonemapping_fragment>
  	#include <colorspace_fragment>
  }`,Gx=`varying vec3 vWorldDirection;
  #include <common>
  void main() {
  	vWorldDirection = transformDirection( position, modelMatrix );
  	#include <begin_vertex>
  	#include <project_vertex>
  	gl_Position.z = gl_Position.w;
  }`,kx=`#ifdef ENVMAP_TYPE_CUBE
  	uniform samplerCube envMap;
  #elif defined( ENVMAP_TYPE_CUBE_UV )
  	uniform sampler2D envMap;
  #endif
  uniform float backgroundBlurriness;
  uniform float backgroundIntensity;
  uniform mat3 backgroundRotation;
  varying vec3 vWorldDirection;
  #include <cube_uv_reflection_fragment>
  void main() {
  	#ifdef ENVMAP_TYPE_CUBE
  		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
  	#elif defined( ENVMAP_TYPE_CUBE_UV )
  		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
  	#else
  		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
  	#endif
  	texColor.rgb *= backgroundIntensity;
  	gl_FragColor = texColor;
  	#include <tonemapping_fragment>
  	#include <colorspace_fragment>
  }`,Hx=`varying vec3 vWorldDirection;
  #include <common>
  void main() {
  	vWorldDirection = transformDirection( position, modelMatrix );
  	#include <begin_vertex>
  	#include <project_vertex>
  	gl_Position.z = gl_Position.w;
  }`,Wx=`uniform samplerCube tCube;
  uniform float tFlip;
  uniform float opacity;
  varying vec3 vWorldDirection;
  void main() {
  	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
  	gl_FragColor = texColor;
  	gl_FragColor.a *= opacity;
  	#include <tonemapping_fragment>
  	#include <colorspace_fragment>
  }`,Xx=`#include <common>
  #include <batching_pars_vertex>
  #include <uv_pars_vertex>
  #include <displacementmap_pars_vertex>
  #include <morphtarget_pars_vertex>
  #include <skinning_pars_vertex>
  #include <logdepthbuf_pars_vertex>
  #include <clipping_planes_pars_vertex>
  varying vec2 vHighPrecisionZW;
  void main() {
  	#include <uv_vertex>
  	#include <batching_vertex>
  	#include <skinbase_vertex>
  	#include <morphinstance_vertex>
  	#ifdef USE_DISPLACEMENTMAP
  		#include <beginnormal_vertex>
  		#include <morphnormal_vertex>
  		#include <skinnormal_vertex>
  	#endif
  	#include <begin_vertex>
  	#include <morphtarget_vertex>
  	#include <skinning_vertex>
  	#include <displacementmap_vertex>
  	#include <project_vertex>
  	#include <logdepthbuf_vertex>
  	#include <clipping_planes_vertex>
  	vHighPrecisionZW = gl_Position.zw;
  }`,jx=`#if DEPTH_PACKING == 3200
  	uniform float opacity;
  #endif
  #include <common>
  #include <packing>
  #include <uv_pars_fragment>
  #include <map_pars_fragment>
  #include <alphamap_pars_fragment>
  #include <alphatest_pars_fragment>
  #include <alphahash_pars_fragment>
  #include <logdepthbuf_pars_fragment>
  #include <clipping_planes_pars_fragment>
  varying vec2 vHighPrecisionZW;
  void main() {
  	vec4 diffuseColor = vec4( 1.0 );
  	#include <clipping_planes_fragment>
  	#if DEPTH_PACKING == 3200
  		diffuseColor.a = opacity;
  	#endif
  	#include <map_fragment>
  	#include <alphamap_fragment>
  	#include <alphatest_fragment>
  	#include <alphahash_fragment>
  	#include <logdepthbuf_fragment>
  	#ifdef USE_REVERSED_DEPTH_BUFFER
  		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
  	#else
  		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
  	#endif
  	#if DEPTH_PACKING == 3200
  		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
  	#elif DEPTH_PACKING == 3201
  		gl_FragColor = packDepthToRGBA( fragCoordZ );
  	#elif DEPTH_PACKING == 3202
  		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
  	#elif DEPTH_PACKING == 3203
  		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
  	#endif
  }`,qx=`#define DISTANCE
  varying vec3 vWorldPosition;
  #include <common>
  #include <batching_pars_vertex>
  #include <uv_pars_vertex>
  #include <displacementmap_pars_vertex>
  #include <morphtarget_pars_vertex>
  #include <skinning_pars_vertex>
  #include <clipping_planes_pars_vertex>
  void main() {
  	#include <uv_vertex>
  	#include <batching_vertex>
  	#include <skinbase_vertex>
  	#include <morphinstance_vertex>
  	#ifdef USE_DISPLACEMENTMAP
  		#include <beginnormal_vertex>
  		#include <morphnormal_vertex>
  		#include <skinnormal_vertex>
  	#endif
  	#include <begin_vertex>
  	#include <morphtarget_vertex>
  	#include <skinning_vertex>
  	#include <displacementmap_vertex>
  	#include <project_vertex>
  	#include <worldpos_vertex>
  	#include <clipping_planes_vertex>
  	vWorldPosition = worldPosition.xyz;
  }`,Yx=`#define DISTANCE
  uniform vec3 referencePosition;
  uniform float nearDistance;
  uniform float farDistance;
  varying vec3 vWorldPosition;
  #include <common>
  #include <uv_pars_fragment>
  #include <map_pars_fragment>
  #include <alphamap_pars_fragment>
  #include <alphatest_pars_fragment>
  #include <alphahash_pars_fragment>
  #include <clipping_planes_pars_fragment>
  void main() {
  	vec4 diffuseColor = vec4( 1.0 );
  	#include <clipping_planes_fragment>
  	#include <map_fragment>
  	#include <alphamap_fragment>
  	#include <alphatest_fragment>
  	#include <alphahash_fragment>
  	float dist = length( vWorldPosition - referencePosition );
  	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
  	dist = saturate( dist );
  	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
  }`,Zx=`varying vec3 vWorldDirection;
  #include <common>
  void main() {
  	vWorldDirection = transformDirection( position, modelMatrix );
  	#include <begin_vertex>
  	#include <project_vertex>
  }`,Jx=`uniform sampler2D tEquirect;
  varying vec3 vWorldDirection;
  #include <common>
  void main() {
  	vec3 direction = normalize( vWorldDirection );
  	vec2 sampleUV = equirectUv( direction );
  	gl_FragColor = texture2D( tEquirect, sampleUV );
  	#include <tonemapping_fragment>
  	#include <colorspace_fragment>
  }`,Kx=`uniform float scale;
  attribute float lineDistance;
  varying float vLineDistance;
  #include <common>
  #include <uv_pars_vertex>
  #include <color_pars_vertex>
  #include <fog_pars_vertex>
  #include <morphtarget_pars_vertex>
  #include <logdepthbuf_pars_vertex>
  #include <clipping_planes_pars_vertex>
  void main() {
  	vLineDistance = scale * lineDistance;
  	#include <uv_vertex>
  	#include <color_vertex>
  	#include <morphinstance_vertex>
  	#include <morphcolor_vertex>
  	#include <begin_vertex>
  	#include <morphtarget_vertex>
  	#include <project_vertex>
  	#include <logdepthbuf_vertex>
  	#include <clipping_planes_vertex>
  	#include <fog_vertex>
  }`,$x=`uniform vec3 diffuse;
  uniform float opacity;
  uniform float dashSize;
  uniform float totalSize;
  varying float vLineDistance;
  #include <common>
  #include <color_pars_fragment>
  #include <uv_pars_fragment>
  #include <map_pars_fragment>
  #include <fog_pars_fragment>
  #include <logdepthbuf_pars_fragment>
  #include <clipping_planes_pars_fragment>
  void main() {
  	vec4 diffuseColor = vec4( diffuse, opacity );
  	#include <clipping_planes_fragment>
  	if ( mod( vLineDistance, totalSize ) > dashSize ) {
  		discard;
  	}
  	vec3 outgoingLight = vec3( 0.0 );
  	#include <logdepthbuf_fragment>
  	#include <map_fragment>
  	#include <color_fragment>
  	outgoingLight = diffuseColor.rgb;
  	#include <opaque_fragment>
  	#include <tonemapping_fragment>
  	#include <colorspace_fragment>
  	#include <fog_fragment>
  	#include <premultiplied_alpha_fragment>
  }`,Qx=`#include <common>
  #include <batching_pars_vertex>
  #include <uv_pars_vertex>
  #include <envmap_pars_vertex>
  #include <color_pars_vertex>
  #include <fog_pars_vertex>
  #include <morphtarget_pars_vertex>
  #include <skinning_pars_vertex>
  #include <logdepthbuf_pars_vertex>
  #include <clipping_planes_pars_vertex>
  void main() {
  	#include <uv_vertex>
  	#include <color_vertex>
  	#include <morphinstance_vertex>
  	#include <morphcolor_vertex>
  	#include <batching_vertex>
  	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
  		#include <beginnormal_vertex>
  		#include <morphnormal_vertex>
  		#include <skinbase_vertex>
  		#include <skinnormal_vertex>
  		#include <defaultnormal_vertex>
  	#endif
  	#include <begin_vertex>
  	#include <morphtarget_vertex>
  	#include <skinning_vertex>
  	#include <project_vertex>
  	#include <logdepthbuf_vertex>
  	#include <clipping_planes_vertex>
  	#include <worldpos_vertex>
  	#include <envmap_vertex>
  	#include <fog_vertex>
  }`,ey=`uniform vec3 diffuse;
  uniform float opacity;
  #ifndef FLAT_SHADED
  	varying vec3 vNormal;
  #endif
  #include <common>
  #include <dithering_pars_fragment>
  #include <color_pars_fragment>
  #include <uv_pars_fragment>
  #include <map_pars_fragment>
  #include <alphamap_pars_fragment>
  #include <alphatest_pars_fragment>
  #include <alphahash_pars_fragment>
  #include <aomap_pars_fragment>
  #include <lightmap_pars_fragment>
  #include <envmap_common_pars_fragment>
  #include <envmap_pars_fragment>
  #include <fog_pars_fragment>
  #include <specularmap_pars_fragment>
  #include <logdepthbuf_pars_fragment>
  #include <clipping_planes_pars_fragment>
  void main() {
  	vec4 diffuseColor = vec4( diffuse, opacity );
  	#include <clipping_planes_fragment>
  	#include <logdepthbuf_fragment>
  	#include <map_fragment>
  	#include <color_fragment>
  	#include <alphamap_fragment>
  	#include <alphatest_fragment>
  	#include <alphahash_fragment>
  	#include <specularmap_fragment>
  	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
  	#ifdef USE_LIGHTMAP
  		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
  		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
  	#else
  		reflectedLight.indirectDiffuse += vec3( 1.0 );
  	#endif
  	#include <aomap_fragment>
  	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
  	vec3 outgoingLight = reflectedLight.indirectDiffuse;
  	#include <envmap_fragment>
  	#include <opaque_fragment>
  	#include <tonemapping_fragment>
  	#include <colorspace_fragment>
  	#include <fog_fragment>
  	#include <premultiplied_alpha_fragment>
  	#include <dithering_fragment>
  }`,ty=`#define LAMBERT
  varying vec3 vViewPosition;
  #include <common>
  #include <batching_pars_vertex>
  #include <uv_pars_vertex>
  #include <displacementmap_pars_vertex>
  #include <envmap_pars_vertex>
  #include <color_pars_vertex>
  #include <fog_pars_vertex>
  #include <normal_pars_vertex>
  #include <morphtarget_pars_vertex>
  #include <skinning_pars_vertex>
  #include <shadowmap_pars_vertex>
  #include <logdepthbuf_pars_vertex>
  #include <clipping_planes_pars_vertex>
  void main() {
  	#include <uv_vertex>
  	#include <color_vertex>
  	#include <morphinstance_vertex>
  	#include <morphcolor_vertex>
  	#include <batching_vertex>
  	#include <beginnormal_vertex>
  	#include <morphnormal_vertex>
  	#include <skinbase_vertex>
  	#include <skinnormal_vertex>
  	#include <defaultnormal_vertex>
  	#include <normal_vertex>
  	#include <begin_vertex>
  	#include <morphtarget_vertex>
  	#include <skinning_vertex>
  	#include <displacementmap_vertex>
  	#include <project_vertex>
  	#include <logdepthbuf_vertex>
  	#include <clipping_planes_vertex>
  	vViewPosition = - mvPosition.xyz;
  	#include <worldpos_vertex>
  	#include <envmap_vertex>
  	#include <shadowmap_vertex>
  	#include <fog_vertex>
  }`,iy=`#define LAMBERT
  uniform vec3 diffuse;
  uniform vec3 emissive;
  uniform float opacity;
  #include <common>
  #include <dithering_pars_fragment>
  #include <color_pars_fragment>
  #include <uv_pars_fragment>
  #include <map_pars_fragment>
  #include <alphamap_pars_fragment>
  #include <alphatest_pars_fragment>
  #include <alphahash_pars_fragment>
  #include <aomap_pars_fragment>
  #include <lightmap_pars_fragment>
  #include <emissivemap_pars_fragment>
  #include <cube_uv_reflection_fragment>
  #include <envmap_common_pars_fragment>
  #include <envmap_pars_fragment>
  #include <envmap_physical_pars_fragment>
  #include <fog_pars_fragment>
  #include <bsdfs>
  #include <lights_pars_begin>
  #include <normal_pars_fragment>
  #include <lights_lambert_pars_fragment>
  #include <shadowmap_pars_fragment>
  #include <bumpmap_pars_fragment>
  #include <normalmap_pars_fragment>
  #include <specularmap_pars_fragment>
  #include <logdepthbuf_pars_fragment>
  #include <clipping_planes_pars_fragment>
  void main() {
  	vec4 diffuseColor = vec4( diffuse, opacity );
  	#include <clipping_planes_fragment>
  	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
  	vec3 totalEmissiveRadiance = emissive;
  	#include <logdepthbuf_fragment>
  	#include <map_fragment>
  	#include <color_fragment>
  	#include <alphamap_fragment>
  	#include <alphatest_fragment>
  	#include <alphahash_fragment>
  	#include <specularmap_fragment>
  	#include <normal_fragment_begin>
  	#include <normal_fragment_maps>
  	#include <emissivemap_fragment>
  	#include <lights_lambert_fragment>
  	#include <lights_fragment_begin>
  	#include <lights_fragment_maps>
  	#include <lights_fragment_end>
  	#include <aomap_fragment>
  	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
  	#include <envmap_fragment>
  	#include <opaque_fragment>
  	#include <tonemapping_fragment>
  	#include <colorspace_fragment>
  	#include <fog_fragment>
  	#include <premultiplied_alpha_fragment>
  	#include <dithering_fragment>
  }`,ry=`#define MATCAP
  varying vec3 vViewPosition;
  #include <common>
  #include <batching_pars_vertex>
  #include <uv_pars_vertex>
  #include <color_pars_vertex>
  #include <displacementmap_pars_vertex>
  #include <fog_pars_vertex>
  #include <normal_pars_vertex>
  #include <morphtarget_pars_vertex>
  #include <skinning_pars_vertex>
  #include <logdepthbuf_pars_vertex>
  #include <clipping_planes_pars_vertex>
  void main() {
  	#include <uv_vertex>
  	#include <color_vertex>
  	#include <morphinstance_vertex>
  	#include <morphcolor_vertex>
  	#include <batching_vertex>
  	#include <beginnormal_vertex>
  	#include <morphnormal_vertex>
  	#include <skinbase_vertex>
  	#include <skinnormal_vertex>
  	#include <defaultnormal_vertex>
  	#include <normal_vertex>
  	#include <begin_vertex>
  	#include <morphtarget_vertex>
  	#include <skinning_vertex>
  	#include <displacementmap_vertex>
  	#include <project_vertex>
  	#include <logdepthbuf_vertex>
  	#include <clipping_planes_vertex>
  	#include <fog_vertex>
  	vViewPosition = - mvPosition.xyz;
  }`,ay=`#define MATCAP
  uniform vec3 diffuse;
  uniform float opacity;
  uniform sampler2D matcap;
  varying vec3 vViewPosition;
  #include <common>
  #include <dithering_pars_fragment>
  #include <color_pars_fragment>
  #include <uv_pars_fragment>
  #include <map_pars_fragment>
  #include <alphamap_pars_fragment>
  #include <alphatest_pars_fragment>
  #include <alphahash_pars_fragment>
  #include <fog_pars_fragment>
  #include <normal_pars_fragment>
  #include <bumpmap_pars_fragment>
  #include <normalmap_pars_fragment>
  #include <logdepthbuf_pars_fragment>
  #include <clipping_planes_pars_fragment>
  void main() {
  	vec4 diffuseColor = vec4( diffuse, opacity );
  	#include <clipping_planes_fragment>
  	#include <logdepthbuf_fragment>
  	#include <map_fragment>
  	#include <color_fragment>
  	#include <alphamap_fragment>
  	#include <alphatest_fragment>
  	#include <alphahash_fragment>
  	#include <normal_fragment_begin>
  	#include <normal_fragment_maps>
  	vec3 viewDir = normalize( vViewPosition );
  	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
  	vec3 y = cross( viewDir, x );
  	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
  	#ifdef USE_MATCAP
  		vec4 matcapColor = texture2D( matcap, uv );
  	#else
  		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
  	#endif
  	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
  	#include <opaque_fragment>
  	#include <tonemapping_fragment>
  	#include <colorspace_fragment>
  	#include <fog_fragment>
  	#include <premultiplied_alpha_fragment>
  	#include <dithering_fragment>
  }`,ny=`#define NORMAL
  #if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
  	varying vec3 vViewPosition;
  #endif
  #include <common>
  #include <batching_pars_vertex>
  #include <uv_pars_vertex>
  #include <displacementmap_pars_vertex>
  #include <normal_pars_vertex>
  #include <morphtarget_pars_vertex>
  #include <skinning_pars_vertex>
  #include <logdepthbuf_pars_vertex>
  #include <clipping_planes_pars_vertex>
  void main() {
  	#include <uv_vertex>
  	#include <batching_vertex>
  	#include <beginnormal_vertex>
  	#include <morphinstance_vertex>
  	#include <morphnormal_vertex>
  	#include <skinbase_vertex>
  	#include <skinnormal_vertex>
  	#include <defaultnormal_vertex>
  	#include <normal_vertex>
  	#include <begin_vertex>
  	#include <morphtarget_vertex>
  	#include <skinning_vertex>
  	#include <displacementmap_vertex>
  	#include <project_vertex>
  	#include <logdepthbuf_vertex>
  	#include <clipping_planes_vertex>
  #if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
  	vViewPosition = - mvPosition.xyz;
  #endif
  }`,sy=`#define NORMAL
  uniform float opacity;
  #if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
  	varying vec3 vViewPosition;
  #endif
  #include <uv_pars_fragment>
  #include <normal_pars_fragment>
  #include <bumpmap_pars_fragment>
  #include <normalmap_pars_fragment>
  #include <logdepthbuf_pars_fragment>
  #include <clipping_planes_pars_fragment>
  void main() {
  	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
  	#include <clipping_planes_fragment>
  	#include <logdepthbuf_fragment>
  	#include <normal_fragment_begin>
  	#include <normal_fragment_maps>
  	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
  	#ifdef OPAQUE
  		gl_FragColor.a = 1.0;
  	#endif
  }`,oy=`#define PHONG
  varying vec3 vViewPosition;
  #include <common>
  #include <batching_pars_vertex>
  #include <uv_pars_vertex>
  #include <displacementmap_pars_vertex>
  #include <envmap_pars_vertex>
  #include <color_pars_vertex>
  #include <fog_pars_vertex>
  #include <normal_pars_vertex>
  #include <morphtarget_pars_vertex>
  #include <skinning_pars_vertex>
  #include <shadowmap_pars_vertex>
  #include <logdepthbuf_pars_vertex>
  #include <clipping_planes_pars_vertex>
  void main() {
  	#include <uv_vertex>
  	#include <color_vertex>
  	#include <morphcolor_vertex>
  	#include <batching_vertex>
  	#include <beginnormal_vertex>
  	#include <morphinstance_vertex>
  	#include <morphnormal_vertex>
  	#include <skinbase_vertex>
  	#include <skinnormal_vertex>
  	#include <defaultnormal_vertex>
  	#include <normal_vertex>
  	#include <begin_vertex>
  	#include <morphtarget_vertex>
  	#include <skinning_vertex>
  	#include <displacementmap_vertex>
  	#include <project_vertex>
  	#include <logdepthbuf_vertex>
  	#include <clipping_planes_vertex>
  	vViewPosition = - mvPosition.xyz;
  	#include <worldpos_vertex>
  	#include <envmap_vertex>
  	#include <shadowmap_vertex>
  	#include <fog_vertex>
  }`,ly=`#define PHONG
  uniform vec3 diffuse;
  uniform vec3 emissive;
  uniform vec3 specular;
  uniform float shininess;
  uniform float opacity;
  #include <common>
  #include <dithering_pars_fragment>
  #include <color_pars_fragment>
  #include <uv_pars_fragment>
  #include <map_pars_fragment>
  #include <alphamap_pars_fragment>
  #include <alphatest_pars_fragment>
  #include <alphahash_pars_fragment>
  #include <aomap_pars_fragment>
  #include <lightmap_pars_fragment>
  #include <emissivemap_pars_fragment>
  #include <cube_uv_reflection_fragment>
  #include <envmap_common_pars_fragment>
  #include <envmap_pars_fragment>
  #include <envmap_physical_pars_fragment>
  #include <fog_pars_fragment>
  #include <bsdfs>
  #include <lights_pars_begin>
  #include <normal_pars_fragment>
  #include <lights_phong_pars_fragment>
  #include <shadowmap_pars_fragment>
  #include <bumpmap_pars_fragment>
  #include <normalmap_pars_fragment>
  #include <specularmap_pars_fragment>
  #include <logdepthbuf_pars_fragment>
  #include <clipping_planes_pars_fragment>
  void main() {
  	vec4 diffuseColor = vec4( diffuse, opacity );
  	#include <clipping_planes_fragment>
  	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
  	vec3 totalEmissiveRadiance = emissive;
  	#include <logdepthbuf_fragment>
  	#include <map_fragment>
  	#include <color_fragment>
  	#include <alphamap_fragment>
  	#include <alphatest_fragment>
  	#include <alphahash_fragment>
  	#include <specularmap_fragment>
  	#include <normal_fragment_begin>
  	#include <normal_fragment_maps>
  	#include <emissivemap_fragment>
  	#include <lights_phong_fragment>
  	#include <lights_fragment_begin>
  	#include <lights_fragment_maps>
  	#include <lights_fragment_end>
  	#include <aomap_fragment>
  	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
  	#include <envmap_fragment>
  	#include <opaque_fragment>
  	#include <tonemapping_fragment>
  	#include <colorspace_fragment>
  	#include <fog_fragment>
  	#include <premultiplied_alpha_fragment>
  	#include <dithering_fragment>
  }`,hy=`#define STANDARD
  varying vec3 vViewPosition;
  #ifdef USE_TRANSMISSION
  	varying vec3 vWorldPosition;
  #endif
  #include <common>
  #include <batching_pars_vertex>
  #include <uv_pars_vertex>
  #include <displacementmap_pars_vertex>
  #include <color_pars_vertex>
  #include <fog_pars_vertex>
  #include <normal_pars_vertex>
  #include <morphtarget_pars_vertex>
  #include <skinning_pars_vertex>
  #include <shadowmap_pars_vertex>
  #include <logdepthbuf_pars_vertex>
  #include <clipping_planes_pars_vertex>
  void main() {
  	#include <uv_vertex>
  	#include <color_vertex>
  	#include <morphinstance_vertex>
  	#include <morphcolor_vertex>
  	#include <batching_vertex>
  	#include <beginnormal_vertex>
  	#include <morphnormal_vertex>
  	#include <skinbase_vertex>
  	#include <skinnormal_vertex>
  	#include <defaultnormal_vertex>
  	#include <normal_vertex>
  	#include <begin_vertex>
  	#include <morphtarget_vertex>
  	#include <skinning_vertex>
  	#include <displacementmap_vertex>
  	#include <project_vertex>
  	#include <logdepthbuf_vertex>
  	#include <clipping_planes_vertex>
  	vViewPosition = - mvPosition.xyz;
  	#include <worldpos_vertex>
  	#include <shadowmap_vertex>
  	#include <fog_vertex>
  #ifdef USE_TRANSMISSION
  	vWorldPosition = worldPosition.xyz;
  #endif
  }`,uy=`#define STANDARD
  #ifdef PHYSICAL
  	#define IOR
  	#define USE_SPECULAR
  #endif
  uniform vec3 diffuse;
  uniform vec3 emissive;
  uniform float roughness;
  uniform float metalness;
  uniform float opacity;
  #ifdef IOR
  	uniform float ior;
  #endif
  #ifdef USE_SPECULAR
  	uniform float specularIntensity;
  	uniform vec3 specularColor;
  	#ifdef USE_SPECULAR_COLORMAP
  		uniform sampler2D specularColorMap;
  	#endif
  	#ifdef USE_SPECULAR_INTENSITYMAP
  		uniform sampler2D specularIntensityMap;
  	#endif
  #endif
  #ifdef USE_CLEARCOAT
  	uniform float clearcoat;
  	uniform float clearcoatRoughness;
  #endif
  #ifdef USE_DISPERSION
  	uniform float dispersion;
  #endif
  #ifdef USE_IRIDESCENCE
  	uniform float iridescence;
  	uniform float iridescenceIOR;
  	uniform float iridescenceThicknessMinimum;
  	uniform float iridescenceThicknessMaximum;
  #endif
  #ifdef USE_SHEEN
  	uniform vec3 sheenColor;
  	uniform float sheenRoughness;
  	#ifdef USE_SHEEN_COLORMAP
  		uniform sampler2D sheenColorMap;
  	#endif
  	#ifdef USE_SHEEN_ROUGHNESSMAP
  		uniform sampler2D sheenRoughnessMap;
  	#endif
  #endif
  #ifdef USE_ANISOTROPY
  	uniform vec2 anisotropyVector;
  	#ifdef USE_ANISOTROPYMAP
  		uniform sampler2D anisotropyMap;
  	#endif
  #endif
  varying vec3 vViewPosition;
  #include <common>
  #include <dithering_pars_fragment>
  #include <color_pars_fragment>
  #include <uv_pars_fragment>
  #include <map_pars_fragment>
  #include <alphamap_pars_fragment>
  #include <alphatest_pars_fragment>
  #include <alphahash_pars_fragment>
  #include <aomap_pars_fragment>
  #include <lightmap_pars_fragment>
  #include <emissivemap_pars_fragment>
  #include <iridescence_fragment>
  #include <cube_uv_reflection_fragment>
  #include <envmap_common_pars_fragment>
  #include <envmap_physical_pars_fragment>
  #include <fog_pars_fragment>
  #include <lights_pars_begin>
  #include <normal_pars_fragment>
  #include <lights_physical_pars_fragment>
  #include <transmission_pars_fragment>
  #include <shadowmap_pars_fragment>
  #include <bumpmap_pars_fragment>
  #include <normalmap_pars_fragment>
  #include <clearcoat_pars_fragment>
  #include <iridescence_pars_fragment>
  #include <roughnessmap_pars_fragment>
  #include <metalnessmap_pars_fragment>
  #include <logdepthbuf_pars_fragment>
  #include <clipping_planes_pars_fragment>
  void main() {
  	vec4 diffuseColor = vec4( diffuse, opacity );
  	#include <clipping_planes_fragment>
  	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
  	vec3 totalEmissiveRadiance = emissive;
  	#include <logdepthbuf_fragment>
  	#include <map_fragment>
  	#include <color_fragment>
  	#include <alphamap_fragment>
  	#include <alphatest_fragment>
  	#include <alphahash_fragment>
  	#include <roughnessmap_fragment>
  	#include <metalnessmap_fragment>
  	#include <normal_fragment_begin>
  	#include <normal_fragment_maps>
  	#include <clearcoat_normal_fragment_begin>
  	#include <clearcoat_normal_fragment_maps>
  	#include <emissivemap_fragment>
  	#include <lights_physical_fragment>
  	#include <lights_fragment_begin>
  	#include <lights_fragment_maps>
  	#include <lights_fragment_end>
  	#include <aomap_fragment>
  	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
  	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
  	#include <transmission_fragment>
  	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
  	#ifdef USE_SHEEN
   
  		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
   
   	#endif
  	#ifdef USE_CLEARCOAT
  		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
  		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
  		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
  	#endif
  	#include <opaque_fragment>
  	#include <tonemapping_fragment>
  	#include <colorspace_fragment>
  	#include <fog_fragment>
  	#include <premultiplied_alpha_fragment>
  	#include <dithering_fragment>
  }`,cy=`#define TOON
  varying vec3 vViewPosition;
  #include <common>
  #include <batching_pars_vertex>
  #include <uv_pars_vertex>
  #include <displacementmap_pars_vertex>
  #include <color_pars_vertex>
  #include <fog_pars_vertex>
  #include <normal_pars_vertex>
  #include <morphtarget_pars_vertex>
  #include <skinning_pars_vertex>
  #include <shadowmap_pars_vertex>
  #include <logdepthbuf_pars_vertex>
  #include <clipping_planes_pars_vertex>
  void main() {
  	#include <uv_vertex>
  	#include <color_vertex>
  	#include <morphinstance_vertex>
  	#include <morphcolor_vertex>
  	#include <batching_vertex>
  	#include <beginnormal_vertex>
  	#include <morphnormal_vertex>
  	#include <skinbase_vertex>
  	#include <skinnormal_vertex>
  	#include <defaultnormal_vertex>
  	#include <normal_vertex>
  	#include <begin_vertex>
  	#include <morphtarget_vertex>
  	#include <skinning_vertex>
  	#include <displacementmap_vertex>
  	#include <project_vertex>
  	#include <logdepthbuf_vertex>
  	#include <clipping_planes_vertex>
  	vViewPosition = - mvPosition.xyz;
  	#include <worldpos_vertex>
  	#include <shadowmap_vertex>
  	#include <fog_vertex>
  }`,dy=`#define TOON
  uniform vec3 diffuse;
  uniform vec3 emissive;
  uniform float opacity;
  #include <common>
  #include <dithering_pars_fragment>
  #include <color_pars_fragment>
  #include <uv_pars_fragment>
  #include <map_pars_fragment>
  #include <alphamap_pars_fragment>
  #include <alphatest_pars_fragment>
  #include <alphahash_pars_fragment>
  #include <aomap_pars_fragment>
  #include <lightmap_pars_fragment>
  #include <emissivemap_pars_fragment>
  #include <gradientmap_pars_fragment>
  #include <fog_pars_fragment>
  #include <bsdfs>
  #include <lights_pars_begin>
  #include <normal_pars_fragment>
  #include <lights_toon_pars_fragment>
  #include <shadowmap_pars_fragment>
  #include <bumpmap_pars_fragment>
  #include <normalmap_pars_fragment>
  #include <logdepthbuf_pars_fragment>
  #include <clipping_planes_pars_fragment>
  void main() {
  	vec4 diffuseColor = vec4( diffuse, opacity );
  	#include <clipping_planes_fragment>
  	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
  	vec3 totalEmissiveRadiance = emissive;
  	#include <logdepthbuf_fragment>
  	#include <map_fragment>
  	#include <color_fragment>
  	#include <alphamap_fragment>
  	#include <alphatest_fragment>
  	#include <alphahash_fragment>
  	#include <normal_fragment_begin>
  	#include <normal_fragment_maps>
  	#include <emissivemap_fragment>
  	#include <lights_toon_fragment>
  	#include <lights_fragment_begin>
  	#include <lights_fragment_maps>
  	#include <lights_fragment_end>
  	#include <aomap_fragment>
  	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
  	#include <opaque_fragment>
  	#include <tonemapping_fragment>
  	#include <colorspace_fragment>
  	#include <fog_fragment>
  	#include <premultiplied_alpha_fragment>
  	#include <dithering_fragment>
  }`,py=`uniform float size;
  uniform float scale;
  #include <common>
  #include <color_pars_vertex>
  #include <fog_pars_vertex>
  #include <morphtarget_pars_vertex>
  #include <logdepthbuf_pars_vertex>
  #include <clipping_planes_pars_vertex>
  #ifdef USE_POINTS_UV
  	varying vec2 vUv;
  	uniform mat3 uvTransform;
  #endif
  void main() {
  	#ifdef USE_POINTS_UV
  		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
  	#endif
  	#include <color_vertex>
  	#include <morphinstance_vertex>
  	#include <morphcolor_vertex>
  	#include <begin_vertex>
  	#include <morphtarget_vertex>
  	#include <project_vertex>
  	gl_PointSize = size;
  	#ifdef USE_SIZEATTENUATION
  		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
  		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
  	#endif
  	#include <logdepthbuf_vertex>
  	#include <clipping_planes_vertex>
  	#include <worldpos_vertex>
  	#include <fog_vertex>
  }`,fy=`uniform vec3 diffuse;
  uniform float opacity;
  #include <common>
  #include <color_pars_fragment>
  #include <map_particle_pars_fragment>
  #include <alphatest_pars_fragment>
  #include <alphahash_pars_fragment>
  #include <fog_pars_fragment>
  #include <logdepthbuf_pars_fragment>
  #include <clipping_planes_pars_fragment>
  void main() {
  	vec4 diffuseColor = vec4( diffuse, opacity );
  	#include <clipping_planes_fragment>
  	vec3 outgoingLight = vec3( 0.0 );
  	#include <logdepthbuf_fragment>
  	#include <map_particle_fragment>
  	#include <color_fragment>
  	#include <alphatest_fragment>
  	#include <alphahash_fragment>
  	outgoingLight = diffuseColor.rgb;
  	#include <opaque_fragment>
  	#include <tonemapping_fragment>
  	#include <colorspace_fragment>
  	#include <fog_fragment>
  	#include <premultiplied_alpha_fragment>
  }`,my=`#include <common>
  #include <batching_pars_vertex>
  #include <fog_pars_vertex>
  #include <morphtarget_pars_vertex>
  #include <skinning_pars_vertex>
  #include <logdepthbuf_pars_vertex>
  #include <shadowmap_pars_vertex>
  void main() {
  	#include <batching_vertex>
  	#include <beginnormal_vertex>
  	#include <morphinstance_vertex>
  	#include <morphnormal_vertex>
  	#include <skinbase_vertex>
  	#include <skinnormal_vertex>
  	#include <defaultnormal_vertex>
  	#include <begin_vertex>
  	#include <morphtarget_vertex>
  	#include <skinning_vertex>
  	#include <project_vertex>
  	#include <logdepthbuf_vertex>
  	#include <worldpos_vertex>
  	#include <shadowmap_vertex>
  	#include <fog_vertex>
  }`,gy=`uniform vec3 color;
  uniform float opacity;
  #include <common>
  #include <fog_pars_fragment>
  #include <bsdfs>
  #include <lights_pars_begin>
  #include <logdepthbuf_pars_fragment>
  #include <shadowmap_pars_fragment>
  #include <shadowmask_pars_fragment>
  void main() {
  	#include <logdepthbuf_fragment>
  	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
  	#include <tonemapping_fragment>
  	#include <colorspace_fragment>
  	#include <fog_fragment>
  	#include <premultiplied_alpha_fragment>
  }`,_y=`uniform float rotation;
  uniform vec2 center;
  #include <common>
  #include <uv_pars_vertex>
  #include <fog_pars_vertex>
  #include <logdepthbuf_pars_vertex>
  #include <clipping_planes_pars_vertex>
  void main() {
  	#include <uv_vertex>
  	vec4 mvPosition = modelViewMatrix[ 3 ];
  	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
  	#ifndef USE_SIZEATTENUATION
  		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
  		if ( isPerspective ) scale *= - mvPosition.z;
  	#endif
  	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
  	vec2 rotatedPosition;
  	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
  	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
  	mvPosition.xy += rotatedPosition;
  	gl_Position = projectionMatrix * mvPosition;
  	#include <logdepthbuf_vertex>
  	#include <clipping_planes_vertex>
  	#include <fog_vertex>
  }`,vy=`uniform vec3 diffuse;
  uniform float opacity;
  #include <common>
  #include <uv_pars_fragment>
  #include <map_pars_fragment>
  #include <alphamap_pars_fragment>
  #include <alphatest_pars_fragment>
  #include <alphahash_pars_fragment>
  #include <fog_pars_fragment>
  #include <logdepthbuf_pars_fragment>
  #include <clipping_planes_pars_fragment>
  void main() {
  	vec4 diffuseColor = vec4( diffuse, opacity );
  	#include <clipping_planes_fragment>
  	vec3 outgoingLight = vec3( 0.0 );
  	#include <logdepthbuf_fragment>
  	#include <map_fragment>
  	#include <alphamap_fragment>
  	#include <alphatest_fragment>
  	#include <alphahash_fragment>
  	outgoingLight = diffuseColor.rgb;
  	#include <opaque_fragment>
  	#include <tonemapping_fragment>
  	#include <colorspace_fragment>
  	#include <fog_fragment>
  }`,Ze={alphahash_fragment:z_,alphahash_pars_fragment:V_,alphamap_fragment:G_,alphamap_pars_fragment:k_,alphatest_fragment:H_,alphatest_pars_fragment:W_,aomap_fragment:X_,aomap_pars_fragment:j_,batching_pars_vertex:q_,batching_vertex:Y_,begin_vertex:Z_,beginnormal_vertex:J_,bsdfs:K_,iridescence_fragment:$_,bumpmap_pars_fragment:Q_,clipping_planes_fragment:ev,clipping_planes_pars_fragment:tv,clipping_planes_pars_vertex:iv,clipping_planes_vertex:rv,color_fragment:av,color_pars_fragment:nv,color_pars_vertex:sv,color_vertex:ov,common:lv,cube_uv_reflection_fragment:hv,defaultnormal_vertex:uv,displacementmap_pars_vertex:cv,displacementmap_vertex:dv,emissivemap_fragment:pv,emissivemap_pars_fragment:fv,colorspace_fragment:mv,colorspace_pars_fragment:gv,envmap_fragment:_v,envmap_common_pars_fragment:vv,envmap_pars_fragment:xv,envmap_pars_vertex:yv,envmap_physical_pars_fragment:Pv,envmap_vertex:Mv,fog_vertex:Sv,fog_pars_vertex:bv,fog_fragment:Tv,fog_pars_fragment:Ev,gradientmap_pars_fragment:wv,lightmap_pars_fragment:Av,lights_lambert_fragment:Cv,lights_lambert_pars_fragment:Rv,lights_pars_begin:Iv,lights_toon_fragment:Lv,lights_toon_pars_fragment:Nv,lights_phong_fragment:Dv,lights_phong_pars_fragment:Uv,lights_physical_fragment:Ov,lights_physical_pars_fragment:Fv,lights_fragment_begin:Bv,lights_fragment_maps:zv,lights_fragment_end:Vv,lightprobes_pars_fragment:Gv,logdepthbuf_fragment:kv,logdepthbuf_pars_fragment:Hv,logdepthbuf_pars_vertex:Wv,logdepthbuf_vertex:Xv,map_fragment:jv,map_pars_fragment:qv,map_particle_fragment:Yv,map_particle_pars_fragment:Zv,metalnessmap_fragment:Jv,metalnessmap_pars_fragment:Kv,morphinstance_vertex:$v,morphcolor_vertex:Qv,morphnormal_vertex:ex,morphtarget_pars_vertex:tx,morphtarget_vertex:ix,normal_fragment_begin:rx,normal_fragment_maps:ax,normal_pars_fragment:nx,normal_pars_vertex:sx,normal_vertex:ox,normalmap_pars_fragment:lx,clearcoat_normal_fragment_begin:hx,clearcoat_normal_fragment_maps:ux,clearcoat_pars_fragment:cx,iridescence_pars_fragment:dx,opaque_fragment:px,packing:fx,premultiplied_alpha_fragment:mx,project_vertex:gx,dithering_fragment:_x,dithering_pars_fragment:vx,roughnessmap_fragment:xx,roughnessmap_pars_fragment:yx,shadowmap_pars_fragment:Mx,shadowmap_pars_vertex:Sx,shadowmap_vertex:bx,shadowmask_pars_fragment:Tx,skinbase_vertex:Ex,skinning_pars_vertex:wx,skinning_vertex:Ax,skinnormal_vertex:Cx,specularmap_fragment:Rx,specularmap_pars_fragment:Ix,tonemapping_fragment:Px,tonemapping_pars_fragment:Lx,transmission_fragment:Nx,transmission_pars_fragment:Dx,uv_pars_fragment:Ux,uv_pars_vertex:Ox,uv_vertex:Fx,worldpos_vertex:Bx,background_vert:zx,background_frag:Vx,backgroundCube_vert:Gx,backgroundCube_frag:kx,cube_vert:Hx,cube_frag:Wx,depth_vert:Xx,depth_frag:jx,distance_vert:qx,distance_frag:Yx,equirect_vert:Zx,equirect_frag:Jx,linedashed_vert:Kx,linedashed_frag:$x,meshbasic_vert:Qx,meshbasic_frag:ey,meshlambert_vert:ty,meshlambert_frag:iy,meshmatcap_vert:ry,meshmatcap_frag:ay,meshnormal_vert:ny,meshnormal_frag:sy,meshphong_vert:oy,meshphong_frag:ly,meshphysical_vert:hy,meshphysical_frag:uy,meshtoon_vert:cy,meshtoon_frag:dy,points_vert:py,points_frag:fy,shadow_vert:my,shadow_frag:gy,sprite_vert:_y,sprite_frag:vy},de={common:{diffuse:{value:new ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new K(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new C},probesMax:{value:new C},probesResolution:{value:new C}},points:{diffuse:{value:new ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new ve(16777215)},opacity:{value:1},center:{value:new K(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},fi={basic:{uniforms:Vt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Vt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new ve(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Vt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new ve(0)},specular:{value:new ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Vt([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Vt([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new ve(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Vt([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Vt([de.points,de.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Vt([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Vt([de.common,de.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Vt([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Vt([de.sprite,de.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:Vt([de.common,de.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:Vt([de.lights,de.fog,{color:{value:new ve(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};fi.physical={uniforms:Vt([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new K(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new K},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new ve(0)},specularColor:{value:new ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new K},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var xs={r:0,b:0,g:0},xy=new He,_f=new Xe;_f.set(-1,0,0,0,1,0,0,0,1);function yy(e,t,i,r,a,n){let s=new ve(0),o=a===!0?0:1,l,h,u=null,d=0,c=null;function p(S){let M=S.isScene===!0?S.background:null;if(M&&M.isTexture){let x=S.backgroundBlurriness>0;M=t.get(M,x)}return M}function g(S){let M=!1,x=p(S);x===null?m(s,o):x&&x.isColor&&(m(x,1),M=!0);let w=e.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,n):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,n),(e.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function _(S,M){let x=p(M);x&&(x.isCubeTexture||x.mapping===ba)?(h===void 0&&(h=new wt(new En(1,1,1),new hi({name:"BackgroundCubeMaterial",uniforms:Sa(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(xy.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(_f),h.material.toneMapped=Qe.getTransfer(x.colorSpace)!==at,(u!==x||d!==x.version||c!==e.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,c=e.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new wt(new Lo(2,2),new hi({name:"BackgroundMaterial",uniforms:Sa(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(x.colorSpace)!==at,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||c!==e.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,c=e.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function m(S,M){S.getRGB(xs,Lp(e)),i.buffers.color.setClear(xs.r,xs.g,xs.b,M,n)}function f(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(S,M=1){s.set(S),o=M,m(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,m(s,o)},render:g,addToRenderList:_,dispose:f}}function My(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=c(null),n=a,s=!1;function o(I,F,X,G,k){let j=!1,z=d(I,G,X,F);n!==z&&(n=z,h(n.object)),j=p(I,G,X,k),j&&g(I,G,X,k),k!==null&&t.update(k,e.ELEMENT_ARRAY_BUFFER),(j||s)&&(s=!1,x(I,F,X,G),k!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return e.createVertexArray()}function h(I){return e.bindVertexArray(I)}function u(I){return e.deleteVertexArray(I)}function d(I,F,X,G){let k=G.wireframe===!0,j=r[F.id];j===void 0&&(j={},r[F.id]=j);let z=I.isInstancedMesh===!0?I.id:0,Q=j[z];Q===void 0&&(Q={},j[z]=Q);let ie=Q[X.id];ie===void 0&&(ie={},Q[X.id]=ie);let re=ie[k];return re===void 0&&(re=c(l()),ie[k]=re),re}function c(I){let F=[],X=[],G=[];for(let k=0;k<i;k++)F[k]=0,X[k]=0,G[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:X,attributeDivisors:G,object:I,attributes:{},index:null}}function p(I,F,X,G){let k=n.attributes,j=F.attributes,z=0,Q=X.getAttributes();for(let ie in Q)if(Q[ie].location>=0){let re=k[ie],_e=j[ie];if(_e===void 0&&(ie==="instanceMatrix"&&I.instanceMatrix&&(_e=I.instanceMatrix),ie==="instanceColor"&&I.instanceColor&&(_e=I.instanceColor)),re===void 0||re.attribute!==_e||_e&&re.data!==_e.data)return!0;z++}return n.attributesNum!==z||n.index!==G}function g(I,F,X,G){let k={},j=F.attributes,z=0,Q=X.getAttributes();for(let ie in Q)if(Q[ie].location>=0){let re=j[ie];re===void 0&&(ie==="instanceMatrix"&&I.instanceMatrix&&(re=I.instanceMatrix),ie==="instanceColor"&&I.instanceColor&&(re=I.instanceColor));let _e={};_e.attribute=re,re&&re.data&&(_e.data=re.data),k[ie]=_e,z++}n.attributes=k,n.attributesNum=z,n.index=G}function _(){let I=n.newAttributes;for(let F=0,X=I.length;F<X;F++)I[F]=0}function m(I){f(I,0)}function f(I,F){let X=n.newAttributes,G=n.enabledAttributes,k=n.attributeDivisors;X[I]=1,G[I]===0&&(e.enableVertexAttribArray(I),G[I]=1),k[I]!==F&&(e.vertexAttribDivisor(I,F),k[I]=F)}function S(){let I=n.newAttributes,F=n.enabledAttributes;for(let X=0,G=F.length;X<G;X++)F[X]!==I[X]&&(e.disableVertexAttribArray(X),F[X]=0)}function M(I,F,X,G,k,j,z){z===!0?e.vertexAttribIPointer(I,F,X,k,j):e.vertexAttribPointer(I,F,X,G,k,j)}function x(I,F,X,G){_();let k=G.attributes,j=X.getAttributes(),z=F.defaultAttributeValues;for(let Q in j){let ie=j[Q];if(ie.location>=0){let re=k[Q];if(re===void 0&&(Q==="instanceMatrix"&&I.instanceMatrix&&(re=I.instanceMatrix),Q==="instanceColor"&&I.instanceColor&&(re=I.instanceColor)),re!==void 0){let _e=re.normalized,Ce=re.itemSize,it=t.get(re);if(it===void 0)continue;let nt=it.buffer,q=it.type,oe=it.bytesPerElement,xe=q===e.INT||q===e.UNSIGNED_INT||re.gpuType===_o;if(re.isInterleavedBufferAttribute){let ce=re.data,Ne=ce.stride,Be=re.offset;if(ce.isInstancedInterleavedBuffer){for(let Le=0;Le<ie.locationSize;Le++)f(ie.location+Le,ce.meshPerAttribute);I.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Le=0;Le<ie.locationSize;Le++)m(ie.location+Le);e.bindBuffer(e.ARRAY_BUFFER,nt);for(let Le=0;Le<ie.locationSize;Le++)M(ie.location+Le,Ce/ie.locationSize,q,_e,Ne*oe,(Be+Ce/ie.locationSize*Le)*oe,xe)}else{if(re.isInstancedBufferAttribute){for(let ce=0;ce<ie.locationSize;ce++)f(ie.location+ce,re.meshPerAttribute);I.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let ce=0;ce<ie.locationSize;ce++)m(ie.location+ce);e.bindBuffer(e.ARRAY_BUFFER,nt);for(let ce=0;ce<ie.locationSize;ce++)M(ie.location+ce,Ce/ie.locationSize,q,_e,Ce*oe,Ce/ie.locationSize*ce*oe,xe)}}else if(z!==void 0){let _e=z[Q];if(_e!==void 0)switch(_e.length){case 2:e.vertexAttrib2fv(ie.location,_e);break;case 3:e.vertexAttrib3fv(ie.location,_e);break;case 4:e.vertexAttrib4fv(ie.location,_e);break;default:e.vertexAttrib1fv(ie.location,_e)}}}}S()}function w(){T();for(let I in r){let F=r[I];for(let X in F){let G=F[X];for(let k in G){let j=G[k];for(let z in j)u(j[z].object),delete j[z];delete G[k]}}delete r[I]}}function A(I){if(r[I.id]===void 0)return;let F=r[I.id];for(let X in F){let G=F[X];for(let k in G){let j=G[k];for(let z in j)u(j[z].object),delete j[z];delete G[k]}}delete r[I.id]}function R(I){for(let F in r){let X=r[F];for(let G in X){let k=X[G];if(k[I.id]===void 0)continue;let j=k[I.id];for(let z in j)u(j[z].object),delete j[z];delete k[I.id]}}}function v(I){for(let F in r){let X=r[F],G=I.isInstancedMesh===!0?I.id:0,k=X[G];if(k!==void 0){for(let j in k){let z=k[j];for(let Q in z)u(z[Q].object),delete z[Q];delete k[j]}delete X[G],Object.keys(X).length===0&&delete r[F]}}}function T(){N(),s=!0,n!==a&&(n=a,h(n.object))}function N(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:T,resetDefaultState:N,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfObject:v,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function Sy(e,t,i){let r;function a(l){r=l}function n(l,h){e.drawArrays(r,l,h),i.update(h,r,1)}function s(l,h,u){u!==0&&(e.drawArraysInstanced(r,l,h,u),i.update(h,r,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,l,0,h,0,u);let d=0;for(let c=0;c<u;c++)d+=h[c];i.update(d,r,1)}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=o}function by(e,t,i,r){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(R){return!(R!==Ht&&r.convert(R)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let v=R===Ai&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Jt&&r.convert(R)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==kt&&!v)}function l(R){if(R==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=i.precision!==void 0?i.precision:"highp",u=l(h);u!==h&&(ue("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let d=i.logarithmicDepthBuffer===!0,c=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control");i.reversedDepthBuffer===!0&&c===!1&&ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),S=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),M=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),w=e.getParameter(e.MAX_SAMPLES),A=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:c,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:x,maxSamples:w,samples:A}}function Ty(e){let t=this,i=null,r=0,a=!1,n=!1,s=new er,o=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,c){let p=d.length!==0||c||r!==0||a;return a=c,r=d.length,p},this.beginShadows=function(){n=!0,u(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(d,c){i=u(d,c,0)},this.setState=function(d,c,p){let g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,f=e.get(d);if(!a||g===null||g.length===0||n&&!m)n?u(null):h();else{let S=n?0:r,M=S*4,x=f.clippingState||null;l.value=x,x=u(g,c,M,p);for(let w=0;w!==M;++w)x[w]=i[w];f.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function h(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(d,c,p,g){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let f=p+_*4,S=c.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<f)&&(m=new Float32Array(f));for(let M=0,x=p;M!==_;++M,x+=4)s.copy(d[M]).applyMatrix4(S,o),s.normal.toArray(m,x),m[x+3]=s.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var nr=4,lc=[.125,.215,.35,.446,.526,.582],Cr=20,Ey=256,Ga=new An,hc=new ve,El=null,wl=0,Al=0,Cl=!1,wy=new C,ql=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,r=100,a={}){let{size:n=256,position:s=wy}=a;El=this._renderer.getRenderTarget(),wl=this._renderer.getActiveCubeFace(),Al=this._renderer.getActiveMipmapLevel(),Cl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(n);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,i,r,o,s),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(El,wl,Al),this._renderer.xr.enabled=Cl,e.scissorTest=!1,ha(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===wi||e.mapping===or?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),El=this._renderer.getRenderTarget(),wl=this._renderer.getActiveCubeFace(),Al=this._renderer.getActiveMipmapLevel(),Cl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:gt,minFilter:gt,generateMipmaps:!1,type:Ai,format:Ht,colorSpace:un,depthBuffer:!1},r=uc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uc(e,t,i);let{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Ay(a)),this._blurMaterial=Ry(a,e,t),this._ggxMaterial=Cy(a,e,t)}return r}_compileMaterial(e){let t=new wt(new Ye,e);this._renderer.compile(t,Ga)}_sceneToCubeUV(e,t,i,r,a){let n=new Pt(90,1,t,i),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,h=l.autoClear,u=l.toneMapping;l.getClearColor(hc),l.toneMapping=mi,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(r),l.clearDepth(),l.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new wt(new En,new cr({name:"PMREM.Background",side:Wt,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,c=d.material,p=!1,g=e.background;g?g.isColor&&(c.color.copy(g),e.background=null,p=!0):(c.color.copy(hc),p=!0);for(let _=0;_<6;_++){let m=_%3;m===0?(n.up.set(0,s[_],0),n.position.set(a.x,a.y,a.z),n.lookAt(a.x+o[_],a.y,a.z)):m===1?(n.up.set(0,0,s[_]),n.position.set(a.x,a.y,a.z),n.lookAt(a.x,a.y+o[_],a.z)):(n.up.set(0,s[_],0),n.position.set(a.x,a.y,a.z),n.lookAt(a.x,a.y,a.z+o[_]));let f=this._cubeSize;ha(r,m*f,_>2?f:0,f,f),l.setRenderTarget(r),p&&l.render(d,n),l.render(e,n)}l.toneMapping=u,l.autoClear=h,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===wi||e.mapping===or;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=dc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cc());let a=r?this._cubemapMaterial:this._equirectMaterial,n=this._lodMeshes[0];n.material=a;let s=a.uniforms;s.envMap.value=e;let o=this._cubeSize;ha(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(n,Ga)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let a=1;a<r;a++)this._applyGGXFilter(e,a-1,a);t.autoClear=i}_applyGGXFilter(e,t,i){let r=this._renderer,a=this._pingPongRenderTarget,n=this._ggxMaterial,s=this._lodMeshes[i];s.material=n;let o=n.uniforms,l=i/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(l*l-h*h),d=0+l*1.25,c=u*d,{_lodMax:p}=this,g=this._sizeLods[i],_=3*g*(i>p-nr?i-p+nr:0),m=4*(this._cubeSize-g);o.envMap.value=e.texture,o.roughness.value=c,o.mipInt.value=p-t,ha(a,_,m,3*g,2*g),r.setRenderTarget(a),r.render(s,Ga),o.envMap.value=a.texture,o.roughness.value=0,o.mipInt.value=p-i,ha(e,_,m,3*g,2*g),r.setRenderTarget(e),r.render(s,Ga)}_blur(e,t,i,r,a){let n=this._pingPongRenderTarget;this._halfBlur(e,n,t,i,r,"latitudinal",a),this._halfBlur(n,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,n,s){let o=this._renderer,l=this._blurMaterial;n!=="latitudinal"&&n!=="longitudinal"&&Pe("blur direction must be either latitudinal or longitudinal!");let h=3,u=this._lodMeshes[r];u.material=l;let d=l.uniforms,c=this._sizeLods[i]-1,p=isFinite(a)?Math.PI/(2*c):2*Math.PI/(2*Cr-1),g=a/p,_=isFinite(a)?1+Math.floor(h*g):Cr;_>Cr&&ue(`sigmaRadians, ${a}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${Cr}`);let m=[],f=0;for(let A=0;A<Cr;++A){let R=A/g,v=Math.exp(-R*R/2);m.push(v),A===0?f+=v:A<_&&(f+=2*v)}for(let A=0;A<m.length;A++)m[A]=m[A]/f;d.envMap.value=e.texture,d.samples.value=_,d.weights.value=m,d.latitudinal.value=n==="latitudinal",s&&(d.poleAxis.value=s);let{_lodMax:S}=this;d.dTheta.value=p,d.mipInt.value=S-i;let M=this._sizeLods[r],x=3*M*(r>S-nr?r-S+nr:0),w=4*(this._cubeSize-M);ha(t,x,w,3*M,2*M),o.setRenderTarget(t),o.render(u,Ga)}};function Ay(e){let t=[],i=[],r=[],a=e,n=e-nr+1+lc.length;for(let s=0;s<n;s++){let o=Math.pow(2,a);t.push(o);let l=1/o;s>e-nr?l=lc[s-e+nr-1]:s===0&&(l=0),i.push(l);let h=1/(o-2),u=-h,d=1+h,c=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,g=6,_=3,m=2,f=1,S=new Float32Array(_*g*p),M=new Float32Array(m*g*p),x=new Float32Array(f*g*p);for(let A=0;A<p;A++){let R=A%3*2/3-1,v=A>2?0:-1,T=[R,v,0,R+2/3,v,0,R+2/3,v+1,0,R,v,0,R+2/3,v+1,0,R,v+1,0];S.set(T,_*g*A),M.set(c,m*g*A);let N=[A,A,A,A,A,A];x.set(N,f*g*A)}let w=new Ye;w.setAttribute("position",new lt(S,_)),w.setAttribute("uv",new lt(M,m)),w.setAttribute("faceIndex",new lt(x,f)),r.push(new wt(w,null)),a>nr&&a--}return{lodMeshes:r,sizeLods:t,sigmas:i}}function uc(e,t,i){let r=new ai(e,t,i);return r.texture.mapping=ba,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function ha(e,t,i,r,a){e.viewport.set(t,i,r,a),e.scissor.set(t,i,r,a)}function Cy(e,t,i){return new hi({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Ey,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Oo(),fragmentShader:`
  
  			precision highp float;
  			precision highp int;
  
  			varying vec3 vOutputDirection;
  
  			uniform sampler2D envMap;
  			uniform float roughness;
  			uniform float mipInt;
  
  			#define ENVMAP_TYPE_CUBE_UV
  			#include <cube_uv_reflection_fragment>
  
  			#define PI 3.14159265359
  
  			// Van der Corput radical inverse
  			float radicalInverse_VdC(uint bits) {
  				bits = (bits << 16u) | (bits >> 16u);
  				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
  				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
  				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
  				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
  				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
  			}
  
  			// Hammersley sequence
  			vec2 hammersley(uint i, uint N) {
  				return vec2(float(i) / float(N), radicalInverse_VdC(i));
  			}
  
  			// GGX VNDF importance sampling (Eric Heitz 2018)
  			// "Sampling the GGX Distribution of Visible Normals"
  			// https://jcgt.org/published/0007/04/01/
  			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
  				float alpha = roughness * roughness;
  
  				// Section 4.1: Orthonormal basis
  				vec3 T1 = vec3(1.0, 0.0, 0.0);
  				vec3 T2 = cross(V, T1);
  
  				// Section 4.2: Parameterization of projected area
  				float r = sqrt(Xi.x);
  				float phi = 2.0 * PI * Xi.y;
  				float t1 = r * cos(phi);
  				float t2 = r * sin(phi);
  				float s = 0.5 * (1.0 + V.z);
  				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;
  
  				// Section 4.3: Reprojection onto hemisphere
  				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;
  
  				// Section 3.4: Transform back to ellipsoid configuration
  				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
  			}
  
  			void main() {
  				vec3 N = normalize(vOutputDirection);
  				vec3 V = N; // Assume view direction equals normal for pre-filtering
  
  				vec3 prefilteredColor = vec3(0.0);
  				float totalWeight = 0.0;
  
  				// For very low roughness, just sample the environment directly
  				if (roughness < 0.001) {
  					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
  					return;
  				}
  
  				// Tangent space basis for VNDF sampling
  				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
  				vec3 tangent = normalize(cross(up, N));
  				vec3 bitangent = cross(N, tangent);
  
  				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
  					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));
  
  					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
  					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);
  
  					// Transform H back to world space
  					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
  					vec3 L = normalize(2.0 * dot(V, H) * H - V);
  
  					float NdotL = max(dot(N, L), 0.0);
  
  					if(NdotL > 0.0) {
  						// Sample environment at fixed mip level
  						// VNDF importance sampling handles the distribution filtering
  						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);
  
  						// Weight by NdotL for the split-sum approximation
  						// VNDF PDF naturally accounts for the visible microfacet distribution
  						prefilteredColor += sampleColor * NdotL;
  						totalWeight += NdotL;
  					}
  				}
  
  				if (totalWeight > 0.0) {
  					prefilteredColor = prefilteredColor / totalWeight;
  				}
  
  				gl_FragColor = vec4(prefilteredColor, 1.0);
  			}
  		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Ry(e,t,i){let r=new Float32Array(Cr),a=new C(0,1,0);return new hi({name:"SphericalGaussianBlur",defines:{n:Cr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Oo(),fragmentShader:`
  
  			precision mediump float;
  			precision mediump int;
  
  			varying vec3 vOutputDirection;
  
  			uniform sampler2D envMap;
  			uniform int samples;
  			uniform float weights[ n ];
  			uniform bool latitudinal;
  			uniform float dTheta;
  			uniform float mipInt;
  			uniform vec3 poleAxis;
  
  			#define ENVMAP_TYPE_CUBE_UV
  			#include <cube_uv_reflection_fragment>
  
  			vec3 getSample( float theta, vec3 axis ) {
  
  				float cosTheta = cos( theta );
  				// Rodrigues' axis-angle rotation
  				vec3 sampleDirection = vOutputDirection * cosTheta
  					+ cross( axis, vOutputDirection ) * sin( theta )
  					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );
  
  				return bilinearCubeUV( envMap, sampleDirection, mipInt );
  
  			}
  
  			void main() {
  
  				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );
  
  				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {
  
  					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );
  
  				}
  
  				axis = normalize( axis );
  
  				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
  				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );
  
  				for ( int i = 1; i < n; i++ ) {
  
  					if ( i >= samples ) {
  
  						break;
  
  					}
  
  					float theta = dTheta * float( i );
  					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
  					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );
  
  				}
  
  			}
  		`,blending:Ei,depthTest:!1,depthWrite:!1})}function cc(){return new hi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Oo(),fragmentShader:`
  
  			precision mediump float;
  			precision mediump int;
  
  			varying vec3 vOutputDirection;
  
  			uniform sampler2D envMap;
  
  			#include <common>
  
  			void main() {
  
  				vec3 outputDirection = normalize( vOutputDirection );
  				vec2 uv = equirectUv( outputDirection );
  
  				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );
  
  			}
  		`,blending:Ei,depthTest:!1,depthWrite:!1})}function dc(){return new hi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Oo(),fragmentShader:`
  
  			precision mediump float;
  			precision mediump int;
  
  			uniform float flipEnvMap;
  
  			varying vec3 vOutputDirection;
  
  			uniform samplerCube envMap;
  
  			void main() {
  
  				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );
  
  			}
  		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Oo(){return`
  
  		precision mediump float;
  		precision mediump int;
  
  		attribute float faceIndex;
  
  		varying vec3 vOutputDirection;
  
  		// RH coordinate system; PMREM face-indexing convention
  		vec3 getDirection( vec2 uv, float face ) {
  
  			uv = 2.0 * uv - 1.0;
  
  			vec3 direction = vec3( uv, 1.0 );
  
  			if ( face == 0.0 ) {
  
  				direction = direction.zyx; // ( 1, v, u ) pos x
  
  			} else if ( face == 1.0 ) {
  
  				direction = direction.xzy;
  				direction.xz *= -1.0; // ( -u, 1, -v ) pos y
  
  			} else if ( face == 2.0 ) {
  
  				direction.x *= -1.0; // ( -u, v, 1 ) pos z
  
  			} else if ( face == 3.0 ) {
  
  				direction = direction.zyx;
  				direction.xz *= -1.0; // ( -1, v, -u ) neg x
  
  			} else if ( face == 4.0 ) {
  
  				direction = direction.xzy;
  				direction.xy *= -1.0; // ( -u, -1, v ) neg y
  
  			} else if ( face == 5.0 ) {
  
  				direction.z *= -1.0; // ( u, v, -1 ) neg z
  
  			}
  
  			return direction;
  
  		}
  
  		void main() {
  
  			vOutputDirection = getDirection( uv, faceIndex );
  			gl_Position = vec4( position, 1.0 );
  
  		}
  	`}var kh=class extends ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Tn(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`
  
  				varying vec3 vWorldDirection;
  
  				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
  
  					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
  
  				}
  
  				void main() {
  
  					vWorldDirection = transformDirection( position, modelMatrix );
  
  					#include <begin_vertex>
  					#include <project_vertex>
  
  				}
  			`,fragmentShader:`
  
  				uniform sampler2D tEquirect;
  
  				varying vec3 vWorldDirection;
  
  				#include <common>
  
  				void main() {
  
  					vec3 direction = normalize( vWorldDirection );
  
  					vec2 sampleUV = equirectUv( direction );
  
  					gl_FragColor = texture2D( tEquirect, sampleUV );
  
  				}
  			`},r=new En(5,5,5),a=new hi({name:"CubemapFromEquirect",uniforms:Sa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Wt,blending:Ei});a.uniforms.tEquirect.value=t;let n=new wt(r,a),s=t.minFilter;return t.minFilter===bi&&(t.minFilter=gt),new sf(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,r);e.setRenderTarget(a)}};function Iy(e){let t=new WeakMap,i=new WeakMap,r=null;function a(c,p=!1){return c==null?null:p?s(c):n(c)}function n(c){if(c&&c.isTexture){let p=c.mapping;if(p===qa||p===Ya)if(t.has(c)){let g=t.get(c).texture;return o(g,c.mapping)}else{let g=c.image;if(g&&g.height>0){let _=new kh(g.height);return _.fromEquirectangularTexture(e,c),t.set(c,_),c.addEventListener("dispose",h),o(_.texture,c.mapping)}else return null}}return c}function s(c){if(c&&c.isTexture){let p=c.mapping,g=p===qa||p===Ya,_=p===wi||p===or;if(g||_){let m=i.get(c),f=m!==void 0?m.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==f)return r===null&&(r=new ql(e)),m=g?r.fromEquirectangular(c,m):r.fromCubemap(c,m),m.texture.pmremVersion=c.pmremVersion,i.set(c,m),m.texture;if(m!==void 0)return m.texture;{let S=c.image;return g&&S&&S.height>0||_&&S&&l(S)?(r===null&&(r=new ql(e)),m=g?r.fromEquirectangular(c):r.fromCubemap(c),m.texture.pmremVersion=c.pmremVersion,i.set(c,m),c.addEventListener("dispose",u),m.texture):null}}}return c}function o(c,p){return p===qa?c.mapping=wi:p===Ya&&(c.mapping=or),c}function l(c){let p=0,g=6;for(let _=0;_<g;_++)c[_]!==void 0&&p++;return p===g}function h(c){let p=c.target;p.removeEventListener("dispose",h);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function u(c){let p=c.target;p.removeEventListener("dispose",u);let g=i.get(p);g!==void 0&&(i.delete(p),g.dispose())}function d(){t=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:a,dispose:d}}function Py(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a=e.getExtension(r);return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&sr("WebGLRenderer: "+r+" extension not supported."),a}}}function Ly(e,t,i,r){let a={},n=new WeakMap;function s(d){let c=d.target;c.index!==null&&t.remove(c.index);for(let g in c.attributes)t.remove(c.attributes[g]);c.removeEventListener("dispose",s),delete a[c.id];let p=n.get(c);p&&(t.remove(p),n.delete(c)),r.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,i.memory.geometries--}function o(d,c){return a[c.id]===!0||(c.addEventListener("dispose",s),a[c.id]=!0,i.memory.geometries++),c}function l(d){let c=d.attributes;for(let p in c)t.update(c[p],e.ARRAY_BUFFER)}function h(d){let c=[],p=d.index,g=d.attributes.position,_=0;if(g===void 0)return;if(p!==null){let S=p.array;_=p.version;for(let M=0,x=S.length;M<x;M+=3){let w=S[M+0],A=S[M+1],R=S[M+2];c.push(w,A,A,R,R,w)}}else{let S=g.array;_=g.version;for(let M=0,x=S.length/3-1;M<x;M+=3){let w=M+0,A=M+1,R=M+2;c.push(w,A,A,R,R,w)}}let m=new(g.count>=65535?fh:ph)(c,1);m.version=_;let f=n.get(d);f&&t.remove(f),n.set(d,m)}function u(d){let c=n.get(d);if(c){let p=d.index;p!==null&&c.version<p.version&&h(d)}else h(d);return n.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function Ny(e,t,i){let r;function a(d){r=d}let n,s;function o(d){n=d.type,s=d.bytesPerElement}function l(d,c){e.drawElements(r,c,n,d*s),i.update(c,r,1)}function h(d,c,p){p!==0&&(e.drawElementsInstanced(r,c,n,d*s,p),i.update(c,r,p))}function u(d,c,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,c,0,n,d,0,p);let g=0;for(let _=0;_<p;_++)g+=c[_];i.update(g,r,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=u}function Dy(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,s,o){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=o*(n/3);break;case e.LINES:i.lines+=o*(n/2);break;case e.LINE_STRIP:i.lines+=o*(n-1);break;case e.LINE_LOOP:i.lines+=o*n;break;case e.POINTS:i.points+=o*n;break;default:Pe("WebGLInfo: Unknown draw mode:",s);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function Uy(e,t,i){let r=new WeakMap,a=new ct;function n(s,o,l){let h=s.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,c=r.get(o);if(c===void 0||c.count!==d){let p=function(){v.dispose(),r.delete(o),o.removeEventListener("dispose",p)};c!==void 0&&c.texture.dispose();let g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],x=0;g===!0&&(x=1),_===!0&&(x=2),m===!0&&(x=3);let w=o.attributes.position.count*x,A=1;w>t.maxTextureSize&&(A=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let R=new Float32Array(w*A*4*d),v=new wo(R,w,A,d);v.type=kt,v.needsUpdate=!0;let T=x*4;for(let N=0;N<d;N++){let I=f[N],F=S[N],X=M[N],G=w*A*4*N;for(let k=0;k<I.count;k++){let j=k*T;g===!0&&(a.fromBufferAttribute(I,k),R[G+j+0]=a.x,R[G+j+1]=a.y,R[G+j+2]=a.z,R[G+j+3]=0),_===!0&&(a.fromBufferAttribute(F,k),R[G+j+4]=a.x,R[G+j+5]=a.y,R[G+j+6]=a.z,R[G+j+7]=0),m===!0&&(a.fromBufferAttribute(X,k),R[G+j+8]=a.x,R[G+j+9]=a.y,R[G+j+10]=a.z,R[G+j+11]=X.itemSize===4?a.w:1)}}c={count:d,texture:v,size:new K(w,A)},r.set(o,c),o.addEventListener("dispose",p)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,i);else{let p=0;for(let _=0;_<h.length;_++)p+=h[_];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",g),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",c.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",c.size)}return{update:n}}function Oy(e,t,i,r,a){let n=new WeakMap;function s(h){let u=a.render.frame,d=h.geometry,c=t.get(h,d);if(n.get(c)!==u&&(t.update(c),n.set(c,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),n.get(h)!==u&&(i.update(h.instanceMatrix,e.ARRAY_BUFFER),h.instanceColor!==null&&i.update(h.instanceColor,e.ARRAY_BUFFER),n.set(h,u))),h.isSkinnedMesh){let p=h.skeleton;n.get(p)!==u&&(p.update(),n.set(p,u))}return c}function o(){n=new WeakMap}function l(h){let u=h.target;u.removeEventListener("dispose",l),r.releaseStatesOfObject(u),i.remove(u.instanceMatrix),u.instanceColor!==null&&i.remove(u.instanceColor)}return{update:s,dispose:o}}var Fy={[Jl]:"LINEAR_TONE_MAPPING",[Kl]:"REINHARD_TONE_MAPPING",[$l]:"CINEON_TONE_MAPPING",[Ql]:"ACES_FILMIC_TONE_MAPPING",[th]:"AGX_TONE_MAPPING",[ih]:"NEUTRAL_TONE_MAPPING",[eh]:"CUSTOM_TONE_MAPPING"};function By(e,t,i,r,a,n){let s=new ai(t,i,{type:e,depthBuffer:a,stencilBuffer:n,samples:r?4:0,depthTexture:a?new Fr(t,i):void 0}),o=new ai(t,i,{type:Ai,depthBuffer:!1,stencilBuffer:!1}),l=new Ye;l.setAttribute("position",new be([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new be([0,2,0,0,2,0],2));let h=new Rh({uniforms:{tDiffuse:{value:null}},vertexShader:`
  			precision highp float;
  
  			uniform mat4 modelViewMatrix;
  			uniform mat4 projectionMatrix;
  
  			attribute vec3 position;
  			attribute vec2 uv;
  
  			varying vec2 vUv;
  
  			void main() {
  				vUv = uv;
  				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
  			}`,fragmentShader:`
  			precision highp float;
  
  			uniform sampler2D tDiffuse;
  
  			varying vec2 vUv;
  
  			#include <tonemapping_pars_fragment>
  			#include <colorspace_pars_fragment>
  
  			void main() {
  				gl_FragColor = texture2D( tDiffuse, vUv );
  
  				#ifdef LINEAR_TONE_MAPPING
  					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
  				#elif defined( REINHARD_TONE_MAPPING )
  					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
  				#elif defined( CINEON_TONE_MAPPING )
  					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
  				#elif defined( ACES_FILMIC_TONE_MAPPING )
  					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
  				#elif defined( AGX_TONE_MAPPING )
  					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
  				#elif defined( NEUTRAL_TONE_MAPPING )
  					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
  				#elif defined( CUSTOM_TONE_MAPPING )
  					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
  				#endif
  
  				#ifdef SRGB_TRANSFER
  					gl_FragColor = sRGBTransferOETF( gl_FragColor );
  				#endif
  			}`,depthTest:!1,depthWrite:!1}),u=new wt(l,h),d=new An(-1,1,1,-1,0,1),c=null,p=null,g=!1,_,m=null,f=[],S=!1;this.setSize=function(M,x){s.setSize(M,x),o.setSize(M,x);for(let w=0;w<f.length;w++){let A=f[w];A.setSize&&A.setSize(M,x)}},this.setEffects=function(M){f=M,S=f.length>0&&f[0].isRenderPass===!0;let x=s.width,w=s.height;for(let A=0;A<f.length;A++){let R=f[A];R.setSize&&R.setSize(x,w)}},this.begin=function(M,x){if(g||M.toneMapping===mi&&f.length===0)return!1;if(m=x,x!==null){let w=x.width,A=x.height;(s.width!==w||s.height!==A)&&this.setSize(w,A)}return S===!1&&M.setRenderTarget(s),_=M.toneMapping,M.toneMapping=mi,!0},this.hasRenderPass=function(){return S},this.end=function(M,x){M.toneMapping=_,g=!0;let w=s,A=o;for(let R=0;R<f.length;R++){let v=f[R];if(v.enabled!==!1&&(v.render(M,A,w,x),v.needsSwap!==!1)){let T=w;w=A,A=T}}if(c!==M.outputColorSpace||p!==M.toneMapping){c=M.outputColorSpace,p=M.toneMapping,h.defines={},Qe.getTransfer(c)===at&&(h.defines.SRGB_TRANSFER="");let R=Fy[p];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=w.texture,M.setRenderTarget(m),M.render(u,d),m=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){s.depthTexture&&s.depthTexture.dispose(),s.dispose(),o.dispose(),l.dispose(),h.dispose()}}var vf=new Rt,Yl=new Fr(1,1),xf=new wo,yf=new Ao,Mf=new Tn,pc=[],fc=[],mc=new Float32Array(16),gc=new Float32Array(9),_c=new Float32Array(4);function Aa(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,n=pc[a];if(n===void 0&&(n=new Float32Array(a),pc[a]=n),t!==0){r.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=i,e[s].toArray(n,o)}return n}function At(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function Ct(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function Fo(e,t){let i=fc[t];i===void 0&&(i=new Int32Array(t),fc[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function zy(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function Vy(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(At(i,t))return;e.uniform2fv(this.addr,t),Ct(i,t)}}function Gy(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(At(i,t))return;e.uniform3fv(this.addr,t),Ct(i,t)}}function ky(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(At(i,t))return;e.uniform4fv(this.addr,t),Ct(i,t)}}function Hy(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(At(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ct(i,t)}else{if(At(i,r))return;_c.set(r),e.uniformMatrix2fv(this.addr,!1,_c),Ct(i,r)}}function Wy(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(At(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ct(i,t)}else{if(At(i,r))return;gc.set(r),e.uniformMatrix3fv(this.addr,!1,gc),Ct(i,r)}}function Xy(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(At(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ct(i,t)}else{if(At(i,r))return;mc.set(r),e.uniformMatrix4fv(this.addr,!1,mc),Ct(i,r)}}function jy(e,t){let i=this.cache;i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function qy(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(At(i,t))return;e.uniform2iv(this.addr,t),Ct(i,t)}}function Yy(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(At(i,t))return;e.uniform3iv(this.addr,t),Ct(i,t)}}function Zy(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(At(i,t))return;e.uniform4iv(this.addr,t),Ct(i,t)}}function Jy(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function Ky(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(At(i,t))return;e.uniform2uiv(this.addr,t),Ct(i,t)}}function $y(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(At(i,t))return;e.uniform3uiv(this.addr,t),Ct(i,t)}}function Qy(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(At(i,t))return;e.uniform4uiv(this.addr,t),Ct(i,t)}}function eM(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_2D_SHADOW?(Yl.compareFunction=i.isReversedDepthBuffer()?Eo:To,n=Yl):n=vf,i.setTexture2D(t||n,a)}function tM(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||yf,a)}function iM(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTextureCube(t||Mf,a)}function rM(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||xf,a)}function aM(e){switch(e){case 5126:return zy;case 35664:return Vy;case 35665:return Gy;case 35666:return ky;case 35674:return Hy;case 35675:return Wy;case 35676:return Xy;case 5124:case 35670:return jy;case 35667:case 35671:return qy;case 35668:case 35672:return Yy;case 35669:case 35673:return Zy;case 5125:return Jy;case 36294:return Ky;case 36295:return $y;case 36296:return Qy;case 35678:case 36198:case 36298:case 36306:case 35682:return eM;case 35679:case 36299:case 36307:return tM;case 35680:case 36300:case 36308:case 36293:return iM;case 36289:case 36303:case 36311:case 36292:return rM}}function nM(e,t){e.uniform1fv(this.addr,t)}function sM(e,t){let i=Aa(t,this.size,2);e.uniform2fv(this.addr,i)}function oM(e,t){let i=Aa(t,this.size,3);e.uniform3fv(this.addr,i)}function lM(e,t){let i=Aa(t,this.size,4);e.uniform4fv(this.addr,i)}function hM(e,t){let i=Aa(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function uM(e,t){let i=Aa(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function cM(e,t){let i=Aa(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function dM(e,t){e.uniform1iv(this.addr,t)}function pM(e,t){e.uniform2iv(this.addr,t)}function fM(e,t){e.uniform3iv(this.addr,t)}function mM(e,t){e.uniform4iv(this.addr,t)}function gM(e,t){e.uniform1uiv(this.addr,t)}function _M(e,t){e.uniform2uiv(this.addr,t)}function vM(e,t){e.uniform3uiv(this.addr,t)}function xM(e,t){e.uniform4uiv(this.addr,t)}function yM(e,t,i){let r=this.cache,a=t.length,n=Fo(i,a);At(r,n)||(e.uniform1iv(this.addr,n),Ct(r,n));let s;this.type===e.SAMPLER_2D_SHADOW?s=Yl:s=vf;for(let o=0;o!==a;++o)i.setTexture2D(t[o]||s,n[o])}function MM(e,t,i){let r=this.cache,a=t.length,n=Fo(i,a);At(r,n)||(e.uniform1iv(this.addr,n),Ct(r,n));for(let s=0;s!==a;++s)i.setTexture3D(t[s]||yf,n[s])}function SM(e,t,i){let r=this.cache,a=t.length,n=Fo(i,a);At(r,n)||(e.uniform1iv(this.addr,n),Ct(r,n));for(let s=0;s!==a;++s)i.setTextureCube(t[s]||Mf,n[s])}function bM(e,t,i){let r=this.cache,a=t.length,n=Fo(i,a);At(r,n)||(e.uniform1iv(this.addr,n),Ct(r,n));for(let s=0;s!==a;++s)i.setTexture2DArray(t[s]||xf,n[s])}function TM(e){switch(e){case 5126:return nM;case 35664:return sM;case 35665:return oM;case 35666:return lM;case 35674:return hM;case 35675:return uM;case 35676:return cM;case 5124:case 35670:return dM;case 35667:case 35671:return pM;case 35668:case 35672:return fM;case 35669:case 35673:return mM;case 5125:return gM;case 36294:return _M;case 36295:return vM;case 36296:return xM;case 35678:case 36198:case 36298:case 36306:case 35682:return yM;case 35679:case 36299:case 36307:return MM;case 35680:case 36300:case 36308:case 36293:return SM;case 36289:case 36303:case 36311:case 36292:return bM}}var EM=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=aM(t.type)}},wM=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=TM(t.type)}},AM=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let s=r[a];s.setValue(e,t[s.id],i)}}},Rl=/(\w+)(\])?(\[|\.)?/g;function vc(e,t){e.seq.push(t),e.map[t.id]=t}function CM(e,t,i){let r=e.name,a=r.length;for(Rl.lastIndex=0;;){let n=Rl.exec(r),s=Rl.lastIndex,o=n[1],l=n[2]==="]",h=n[3];if(l&&(o=o|0),h===void 0||h==="["&&s+2===a){vc(i,h===void 0?new EM(o,e,t):new wM(o,e,t));break}else{let u=i.map[o];u===void 0&&(u=new AM(o),vc(i,u)),i=u}}}var Es=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n),o=e.getUniformLocation(t,s.name);CM(s,o,this)}let r=[],a=[];for(let n of this.seq)n.type===e.SAMPLER_2D_SHADOW||n.type===e.SAMPLER_CUBE_SHADOW||n.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(n):a.push(n);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,n=t.length;a!==n;++a){let s=t[a],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let n=e[r];n.id in t&&i.push(n)}return i}};function xc(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var RM=37297,IM=0;function PM(e,t){let i=e.split(`
  `),r=[],a=Math.max(t-6,0),n=Math.min(t+6,i.length);for(let s=a;s<n;s++){let o=s+1;r.push(`${o===t?">":" "} ${o}: ${i[s]}`)}return r.join(`
  `)}var yc=new Xe;function LM(e){Qe._getMatrix(yc,Qe.workingColorSpace,e);let t=`mat3( ${yc.elements.map(i=>i.toFixed(4))} )`;switch(Qe.getTransfer(e)){case cn:return[t,"LinearTransferOETF"];case at:return[t,"sRGBTransferOETF"];default:return ue("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Mc(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return i.toUpperCase()+`
  
  `+a+`
  
  `+PM(e.getShaderSource(t),s)}else return a}function NM(e,t){let i=LM(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
  `)}var DM={[Jl]:"Linear",[Kl]:"Reinhard",[$l]:"Cineon",[Ql]:"ACESFilmic",[th]:"AgX",[ih]:"Neutral",[eh]:"Custom"};function UM(e,t){let i=DM[t];return i===void 0?(ue("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var ys=new C;function OM(){Qe.getLuminanceCoefficients(ys);let e=ys.x.toFixed(4),t=ys.y.toFixed(4),i=ys.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
  `)}function FM(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xa).join(`
  `)}function BM(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
  `)}function zM(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let n=e.getActiveAttrib(t,a),s=n.name,o=1;n.type===e.FLOAT_MAT2&&(o=2),n.type===e.FLOAT_MAT3&&(o=3),n.type===e.FLOAT_MAT4&&(o=4),i[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:o}}return i}function Xa(e){return e!==""}function Sc(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function bc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var VM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zl(e){return e.replace(VM,kM)}var GM=new Map;function kM(e,t){let i=Ze[t];if(i===void 0){let r=GM.get(t);if(r!==void 0)i=Ze[r],ue('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Zl(i)}var HM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tc(e){return e.replace(HM,WM)}function WM(e,t,i,r){let a="";for(let n=parseInt(t);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function Ec(e){let t=`precision ${e.precision} float;
  	precision ${e.precision} int;
  	precision ${e.precision} sampler2D;
  	precision ${e.precision} samplerCube;
  	precision ${e.precision} sampler3D;
  	precision ${e.precision} sampler2DArray;
  	precision ${e.precision} sampler2DShadow;
  	precision ${e.precision} samplerCubeShadow;
  	precision ${e.precision} sampler2DArrayShadow;
  	precision ${e.precision} isampler2D;
  	precision ${e.precision} isampler3D;
  	precision ${e.precision} isamplerCube;
  	precision ${e.precision} isampler2DArray;
  	precision ${e.precision} usampler2D;
  	precision ${e.precision} usampler3D;
  	precision ${e.precision} usamplerCube;
  	precision ${e.precision} usampler2DArray;
  	`;return e.precision==="highp"?t+=`
  #define HIGH_PRECISION`:e.precision==="mediump"?t+=`
  #define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
  #define LOW_PRECISION`),t}var XM={[ja]:"SHADOWMAP_TYPE_PCF",[da]:"SHADOWMAP_TYPE_VSM"};function jM(e){return XM[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var qM={[wi]:"ENVMAP_TYPE_CUBE",[or]:"ENVMAP_TYPE_CUBE",[ba]:"ENVMAP_TYPE_CUBE_UV"};function YM(e){return e.envMap===!1?"ENVMAP_TYPE_CUBE":qM[e.envMapMode]||"ENVMAP_TYPE_CUBE"}var ZM={[or]:"ENVMAP_MODE_REFRACTION"};function JM(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":ZM[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var KM={[Sn]:"ENVMAP_BLENDING_MULTIPLY",[Kc]:"ENVMAP_BLENDING_MIX",[$c]:"ENVMAP_BLENDING_ADD"};function $M(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":KM[e.combine]||"ENVMAP_BLENDING_NONE"}function QM(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let i=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function e1(e,t,i,r){let a=e.getContext(),n=i.defines,s=i.vertexShader,o=i.fragmentShader,l=jM(i),h=YM(i),u=JM(i),d=$M(i),c=QM(i),p=FM(i),g=BM(n),_=a.createProgram(),m,f,S=i.glslVersion?"#version "+i.glslVersion+`
  `:"";i.isRawShaderMaterial?(m=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g].filter(Xa).join(`
  `),m.length>0&&(m+=`
  `),f=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g].filter(Xa).join(`
  `),f.length>0&&(f+=`
  `)):(m=[Ec(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+u:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
  `].filter(Xa).join(`
  `),f=[Ec(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.envMap?"#define "+u:"",i.envMap?"#define "+d:"",c?"#define CUBEUV_TEXEL_WIDTH "+c.texelWidth:"",c?"#define CUBEUV_TEXEL_HEIGHT "+c.texelHeight:"",c?"#define CUBEUV_MAX_MIP "+c.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==mi?"#define TONE_MAPPING":"",i.toneMapping!==mi?Ze.tonemapping_pars_fragment:"",i.toneMapping!==mi?UM("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,NM("linearToOutputTexel",i.outputColorSpace),OM(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
  `].filter(Xa).join(`
  `)),s=Zl(s),s=Sc(s,i),s=bc(s,i),o=Zl(o),o=Sc(o,i),o=bc(o,i),s=Tc(s),o=Tc(o),i.isRawShaderMaterial!==!0&&(S=`#version 300 es
  `,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
  `)+`
  `+m,f=["#define varying in",i.glslVersion===Bl?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Bl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
  `)+`
  `+f);let M=S+m+s,x=S+f+o,w=xc(a,a.VERTEX_SHADER,M),A=xc(a,a.FRAGMENT_SHADER,x);a.attachShader(_,w),a.attachShader(_,A),i.index0AttributeName!==void 0?a.bindAttribLocation(_,0,i.index0AttributeName):i.hasPositionAttribute===!0&&a.bindAttribLocation(_,0,"position"),a.linkProgram(_);function R(I){if(e.debug.checkShaderErrors){let F=a.getProgramInfoLog(_)||"",X=a.getShaderInfoLog(w)||"",G=a.getShaderInfoLog(A)||"",k=F.trim(),j=X.trim(),z=G.trim(),Q=!0,ie=!0;if(a.getProgramParameter(_,a.LINK_STATUS)===!1)if(Q=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,_,w,A);else{let re=Mc(a,w,"vertex"),_e=Mc(a,A,"fragment");Pe("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(_,a.VALIDATE_STATUS)+`
  
  Material Name: `+I.name+`
  Material Type: `+I.type+`
  
  Program Info Log: `+k+`
  `+re+`
  `+_e)}else k!==""?ue("WebGLProgram: Program Info Log:",k):(j===""||z==="")&&(ie=!1);ie&&(I.diagnostics={runnable:Q,programLog:k,vertexShader:{log:j,prefix:m},fragmentShader:{log:z,prefix:f}})}a.deleteShader(w),a.deleteShader(A),v=new Es(a,_),T=zM(a,_)}let v;this.getUniforms=function(){return v===void 0&&R(this),v};let T;this.getAttributes=function(){return T===void 0&&R(this),T};let N=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=a.getProgramParameter(_,RM)),N},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(_),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=IM++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=A,this}var t1=0,i1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new r1(e),t.set(e,i)),i}},r1=class{constructor(e){this.id=t1++,this.code=e,this.usedTimes=0}};function a1(e){return e===lr||e===sn||e===on}function n1(e,t,i,r,a,n){let s=new Co,o=new i1,l=new Set,h=[],u=new Map,d=r.logarithmicDepthBuffer,c=r.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return l.add(v),v===0?"uv":`uv${v}`}function _(v,T,N,I,F,X){let G=I.fog,k=F.geometry,j=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,Q=t.get(v.envMap||j,z),ie=Q&&Q.mapping===ba?Q.image.height:null,re=p[v.type];v.precision!==null&&(c=r.getMaxPrecision(v.precision),c!==v.precision&&ue("WebGLProgram.getParameters:",v.precision,"not supported, using",c,"instead."));let _e=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Ce=_e!==void 0?_e.length:0,it=0;k.morphAttributes.position!==void 0&&(it=1),k.morphAttributes.normal!==void 0&&(it=2),k.morphAttributes.color!==void 0&&(it=3);let nt,q,oe,xe;if(re){let ze=fi[re];nt=ze.vertexShader,q=ze.fragmentShader}else{nt=v.vertexShader,q=v.fragmentShader;let ze=o.getVertexShaderStage(v),Bt=o.getFragmentShaderStage(v);o.update(v,ze,Bt),oe=ze.id,xe=Bt.id}let ce=e.getRenderTarget(),Ne=e.state.buffers.depth.getReversed(),Be=F.isInstancedMesh===!0,Le=F.isBatchedMesh===!0,Je=!!v.map,Z=!!v.matcap,ae=!!Q,ne=!!v.aoMap,ye=!!v.lightMap,Se=!!v.bumpMap&&v.wireframe===!1,Re=!!v.normalMap,De=!!v.displacementMap,We=!!v.emissiveMap,je=!!v.metalnessMap,P=!!v.roughnessMap,mt=v.anisotropy>0,et=v.clearcoat>0,Ke=v.dispersion>0,E=v.iridescence>0,y=v.sheen>0,L=v.transmission>0,H=mt&&!!v.anisotropyMap,J=et&&!!v.clearcoatMap,he=et&&!!v.clearcoatNormalMap,pe=et&&!!v.clearcoatRoughnessMap,U=E&&!!v.iridescenceMap,se=E&&!!v.iridescenceThicknessMap,fe=y&&!!v.sheenColorMap,we=y&&!!v.sheenRoughnessMap,te=!!v.specularMap,Ue=!!v.specularColorMap,Oe=!!v.specularIntensityMap,ke=L&&!!v.transmissionMap,rt=L&&!!v.thicknessMap,D=!!v.gradientMap,Y=!!v.alphaMap,$=v.alphaTest>0,Me=!!v.alphaHash,Ae=!!v.extensions,ee=mi;v.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(ee=e.toneMapping);let me={shaderID:re,shaderType:v.type,shaderName:v.name,vertexShader:nt,fragmentShader:q,defines:v.defines,customVertexShaderID:oe,customFragmentShaderID:xe,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:c,batching:Le,batchingColor:Le&&F._colorsTexture!==null,instancing:Be,instancingColor:Be&&F.instanceColor!==null,instancingMorph:Be&&F.morphTexture!==null,outputColorSpace:ce===null?e.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Qe.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Je,matcap:Z,envMap:ae,envMapMode:ae&&Q.mapping,envMapCubeUVHeight:ie,aoMap:ne,lightMap:ye,bumpMap:Se,normalMap:Re,displacementMap:De,emissiveMap:We,normalMapObjectSpace:Re&&v.normalMapType===ad,normalMapTangentSpace:Re&&v.normalMapType===ki,packedNormalMap:Re&&v.normalMapType===ki&&a1(v.normalMap.format),metalnessMap:je,roughnessMap:P,anisotropy:mt,anisotropyMap:H,clearcoat:et,clearcoatMap:J,clearcoatNormalMap:he,clearcoatRoughnessMap:pe,dispersion:Ke,iridescence:E,iridescenceMap:U,iridescenceThicknessMap:se,sheen:y,sheenColorMap:fe,sheenRoughnessMap:we,specularMap:te,specularColorMap:Ue,specularIntensityMap:Oe,transmission:L,transmissionMap:ke,thicknessMap:rt,gradientMap:D,opaque:v.transparent===!1&&v.blending===Lr&&v.alphaToCoverage===!1,alphaMap:Y,alphaTest:$,alphaHash:Me,combine:v.combine,mapUv:Je&&g(v.map.channel),aoMapUv:ne&&g(v.aoMap.channel),lightMapUv:ye&&g(v.lightMap.channel),bumpMapUv:Se&&g(v.bumpMap.channel),normalMapUv:Re&&g(v.normalMap.channel),displacementMapUv:De&&g(v.displacementMap.channel),emissiveMapUv:We&&g(v.emissiveMap.channel),metalnessMapUv:je&&g(v.metalnessMap.channel),roughnessMapUv:P&&g(v.roughnessMap.channel),anisotropyMapUv:H&&g(v.anisotropyMap.channel),clearcoatMapUv:J&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:he&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:U&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:se&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:we&&g(v.sheenRoughnessMap.channel),specularMapUv:te&&g(v.specularMap.channel),specularColorMapUv:Ue&&g(v.specularColorMap.channel),specularIntensityMapUv:Oe&&g(v.specularIntensityMap.channel),transmissionMapUv:ke&&g(v.transmissionMap.channel),thicknessMapUv:rt&&g(v.thicknessMap.channel),alphaMapUv:Y&&g(v.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Re||mt),vertexNormals:!!k.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!k.attributes.uv&&(Je||Y),fog:!!G,useFog:v.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||k.attributes.normal===void 0&&Re===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ne,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Ce,morphTextureStride:it,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:X.length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:v.dithering,shadowMapEnabled:e.shadowMap.enabled&&N.length>0,shadowMapType:e.shadowMap.type,toneMapping:ee,decodeVideoTexture:Je&&v.map.isVideoTexture===!0&&Qe.getTransfer(v.map.colorSpace)===at,decodeVideoTextureEmissive:We&&v.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(v.emissiveMap.colorSpace)===at,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Si,flipSided:v.side===Wt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ae&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&v.extensions.multiDraw===!0||Le)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return me.vertexUv1s=l.has(1),me.vertexUv2s=l.has(2),me.vertexUv3s=l.has(3),l.clear(),me}function m(v){let T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(let N in v.defines)T.push(N),T.push(v.defines[N]);return v.isRawShaderMaterial===!1&&(f(T,v),S(T,v),T.push(e.outputColorSpace)),T.push(v.customProgramCacheKey),T.join()}function f(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapCubeUVHeight),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.morphAttributeCount),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbes),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function S(v,T){s.disableAll(),T.instancing&&s.enable(0),T.instancingColor&&s.enable(1),T.instancingMorph&&s.enable(2),T.matcap&&s.enable(3),T.envMap&&s.enable(4),T.normalMapObjectSpace&&s.enable(5),T.normalMapTangentSpace&&s.enable(6),T.clearcoat&&s.enable(7),T.iridescence&&s.enable(8),T.alphaTest&&s.enable(9),T.vertexColors&&s.enable(10),T.vertexAlphas&&s.enable(11),T.vertexUv1s&&s.enable(12),T.vertexUv2s&&s.enable(13),T.vertexUv3s&&s.enable(14),T.vertexTangents&&s.enable(15),T.anisotropy&&s.enable(16),T.alphaHash&&s.enable(17),T.batching&&s.enable(18),T.dispersion&&s.enable(19),T.batchingColor&&s.enable(20),T.gradientMap&&s.enable(21),T.packedNormalMap&&s.enable(22),T.vertexNormals&&s.enable(23),v.push(s.mask),s.disableAll(),T.fog&&s.enable(0),T.useFog&&s.enable(1),T.flatShading&&s.enable(2),T.logarithmicDepthBuffer&&s.enable(3),T.reversedDepthBuffer&&s.enable(4),T.skinning&&s.enable(5),T.morphTargets&&s.enable(6),T.morphNormals&&s.enable(7),T.morphColors&&s.enable(8),T.premultipliedAlpha&&s.enable(9),T.shadowMapEnabled&&s.enable(10),T.doubleSided&&s.enable(11),T.flipSided&&s.enable(12),T.useDepthPacking&&s.enable(13),T.dithering&&s.enable(14),T.transmission&&s.enable(15),T.sheen&&s.enable(16),T.opaque&&s.enable(17),T.pointsUvs&&s.enable(18),T.decodeVideoTexture&&s.enable(19),T.decodeVideoTextureEmissive&&s.enable(20),T.alphaToCoverage&&s.enable(21),T.numLightProbeGrids>0&&s.enable(22),T.hasPositionAttribute&&s.enable(23),v.push(s.mask)}function M(v){let T=p[v.type],N;if(T){let I=fi[T];N=Np.clone(I.uniforms)}else N=v.uniforms;return N}function x(v,T){let N=u.get(T);return N!==void 0?++N.usedTimes:(N=new e1(e,T,v,a),h.push(N),u.set(T,N)),N}function w(v){if(--v.usedTimes===0){let T=h.indexOf(v);h[T]=h[h.length-1],h.pop(),u.delete(v.cacheKey),v.destroy()}}function A(v){o.remove(v)}function R(){o.dispose()}return{getParameters:_,getProgramCacheKey:m,getUniforms:M,acquireProgram:x,releaseProgram:w,releaseShaderCache:A,programs:h,dispose:R}}function s1(){let e=new WeakMap;function t(s){return e.has(s)}function i(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function r(s){e.delete(s)}function a(s,o,l){e.get(s)[o]=l}function n(){e=new WeakMap}return{has:t,get:i,remove:r,update:a,dispose:n}}function o1(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function wc(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Ac(){let e=[],t=0,i=[],r=[],a=[];function n(){t=0,i.length=0,r.length=0,a.length=0}function s(c){let p=0;return c.isInstancedMesh&&(p+=2),c.isSkinnedMesh&&(p+=1),p}function o(c,p,g,_,m,f){let S=e[t];return S===void 0?(S={id:c.id,object:c,geometry:p,material:g,materialVariant:s(c),groupOrder:_,renderOrder:c.renderOrder,z:m,group:f},e[t]=S):(S.id=c.id,S.object=c,S.geometry=p,S.material=g,S.materialVariant=s(c),S.groupOrder=_,S.renderOrder=c.renderOrder,S.z=m,S.group=f),t++,S}function l(c,p,g,_,m,f){let S=o(c,p,g,_,m,f);g.transmission>0?r.push(S):g.transparent===!0?a.push(S):i.push(S)}function h(c,p,g,_,m,f){let S=o(c,p,g,_,m,f);g.transmission>0?r.unshift(S):g.transparent===!0?a.unshift(S):i.unshift(S)}function u(c,p,g){i.length>1&&i.sort(c||o1),r.length>1&&r.sort(p||wc),a.length>1&&a.sort(p||wc),g&&(i.reverse(),r.reverse(),a.reverse())}function d(){for(let c=t,p=e.length;c<p;c++){let g=e[c];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:i,transmissive:r,transparent:a,init:n,push:l,unshift:h,finish:d,sort:u}}function l1(){let e=new WeakMap;function t(r,a){let n=e.get(r),s;return n===void 0?(s=new Ac,e.set(r,[s])):a>=n.length?(s=new Ac,n.push(s)):s=n[a],s}function i(){e=new WeakMap}return{get:t,dispose:i}}function h1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new C,color:new ve};break;case"SpotLight":i={position:new C,direction:new C,color:new ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new C,color:new ve,distance:0,decay:0};break;case"HemisphereLight":i={direction:new C,skyColor:new ve,groundColor:new ve};break;case"RectAreaLight":i={color:new ve,position:new C,halfWidth:new C,halfHeight:new C};break}return e[t.id]=i,i}}}function u1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var c1=0;function d1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function p1(e){let t=new h1,i=u1(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)r.probe.push(new C);let a=new C,n=new He,s=new He;function o(h){let u=0,d=0,c=0;for(let T=0;T<9;T++)r.probe[T].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,S=0,M=0,x=0,w=0,A=0,R=0;h.sort(d1);for(let T=0,N=h.length;T<N;T++){let I=h[T],F=I.color,X=I.intensity,G=I.distance,k=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===lr?k=I.shadow.map.texture:k=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=F.r*X,d+=F.g*X,c+=F.b*X;else if(I.isLightProbe){for(let j=0;j<9;j++)r.probe[j].addScaledVector(I.sh.coefficients[j],X);R++}else if(I.isDirectionalLight){let j=t.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let z=I.shadow,Q=i.get(I);Q.shadowIntensity=z.intensity,Q.shadowBias=z.bias,Q.shadowNormalBias=z.normalBias,Q.shadowRadius=z.radius,Q.shadowMapSize=z.mapSize,r.directionalShadow[p]=Q,r.directionalShadowMap[p]=k,r.directionalShadowMatrix[p]=I.shadow.matrix,S++}r.directional[p]=j,p++}else if(I.isSpotLight){let j=t.get(I);j.position.setFromMatrixPosition(I.matrixWorld),j.color.copy(F).multiplyScalar(X),j.distance=G,j.coneCos=Math.cos(I.angle),j.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),j.decay=I.decay,r.spot[_]=j;let z=I.shadow;if(I.map&&(r.spotLightMap[w]=I.map,w++,z.updateMatrices(I),I.castShadow&&A++),r.spotLightMatrix[_]=z.matrix,I.castShadow){let Q=i.get(I);Q.shadowIntensity=z.intensity,Q.shadowBias=z.bias,Q.shadowNormalBias=z.normalBias,Q.shadowRadius=z.radius,Q.shadowMapSize=z.mapSize,r.spotShadow[_]=Q,r.spotShadowMap[_]=k,x++}_++}else if(I.isRectAreaLight){let j=t.get(I);j.color.copy(F).multiplyScalar(X),j.halfWidth.set(I.width*.5,0,0),j.halfHeight.set(0,I.height*.5,0),r.rectArea[m]=j,m++}else if(I.isPointLight){let j=t.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),j.distance=I.distance,j.decay=I.decay,I.castShadow){let z=I.shadow,Q=i.get(I);Q.shadowIntensity=z.intensity,Q.shadowBias=z.bias,Q.shadowNormalBias=z.normalBias,Q.shadowRadius=z.radius,Q.shadowMapSize=z.mapSize,Q.shadowCameraNear=z.camera.near,Q.shadowCameraFar=z.camera.far,r.pointShadow[g]=Q,r.pointShadowMap[g]=k,r.pointShadowMatrix[g]=I.shadow.matrix,M++}r.point[g]=j,g++}else if(I.isHemisphereLight){let j=t.get(I);j.skyColor.copy(I.color).multiplyScalar(X),j.groundColor.copy(I.groundColor).multiplyScalar(X),r.hemi[f]=j,f++}}m>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=de.LTC_FLOAT_1,r.rectAreaLTC2=de.LTC_FLOAT_2):(r.rectAreaLTC1=de.LTC_HALF_1,r.rectAreaLTC2=de.LTC_HALF_2)),r.ambient[0]=u,r.ambient[1]=d,r.ambient[2]=c;let v=r.hash;(v.directionalLength!==p||v.pointLength!==g||v.spotLength!==_||v.rectAreaLength!==m||v.hemiLength!==f||v.numDirectionalShadows!==S||v.numPointShadows!==M||v.numSpotShadows!==x||v.numSpotMaps!==w||v.numLightProbes!==R)&&(r.directional.length=p,r.spot.length=_,r.rectArea.length=m,r.point.length=g,r.hemi.length=f,r.directionalShadow.length=S,r.directionalShadowMap.length=S,r.pointShadow.length=M,r.pointShadowMap.length=M,r.spotShadow.length=x,r.spotShadowMap.length=x,r.directionalShadowMatrix.length=S,r.pointShadowMatrix.length=M,r.spotLightMatrix.length=x+w-A,r.spotLightMap.length=w,r.numSpotLightShadowsWithMaps=A,r.numLightProbes=R,v.directionalLength=p,v.pointLength=g,v.spotLength=_,v.rectAreaLength=m,v.hemiLength=f,v.numDirectionalShadows=S,v.numPointShadows=M,v.numSpotShadows=x,v.numSpotMaps=w,v.numLightProbes=R,r.version=c1++)}function l(h,u){let d=0,c=0,p=0,g=0,_=0,m=u.matrixWorldInverse;for(let f=0,S=h.length;f<S;f++){let M=h[f];if(M.isDirectionalLight){let x=r.directional[d];x.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(a),x.direction.transformDirection(m),d++}else if(M.isSpotLight){let x=r.spot[p];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(a),x.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let x=r.rectArea[g];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),s.identity(),n.copy(M.matrixWorld),n.premultiply(m),s.extractRotation(n),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(s),x.halfHeight.applyMatrix4(s),g++}else if(M.isPointLight){let x=r.point[c];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),c++}else if(M.isHemisphereLight){let x=r.hemi[_];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:r}}function Cc(e){let t=new p1(e),i=[],r=[],a=[];function n(c){d.camera=c,i.length=0,r.length=0,a.length=0}function s(c){i.push(c)}function o(c){r.push(c)}function l(c){a.push(c)}function h(){t.setup(i)}function u(c){t.setupView(i,c)}let d={lightsArray:i,shadowsArray:r,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:n,state:d,setupLights:h,setupLightsView:u,pushLight:s,pushShadow:o,pushLightProbeGrid:l}}function f1(e){let t=new WeakMap;function i(a,n=0){let s=t.get(a),o;return s===void 0?(o=new Cc(e),t.set(a,[o])):n>=s.length?(o=new Cc(e),s.push(o)):o=s[n],o}function r(){t=new WeakMap}return{get:i,dispose:r}}var m1=`void main() {
  	gl_Position = vec4( position, 1.0 );
  }`,g1=`uniform sampler2D shadow_pass;
  uniform vec2 resolution;
  uniform float radius;
  void main() {
  	const float samples = float( VSM_SAMPLES );
  	float mean = 0.0;
  	float squared_mean = 0.0;
  	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
  	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
  	for ( float i = 0.0; i < samples; i ++ ) {
  		float uvOffset = uvStart + i * uvStride;
  		#ifdef HORIZONTAL_PASS
  			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
  			mean += distribution.x;
  			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
  		#else
  			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
  			mean += depth;
  			squared_mean += depth * depth;
  		#endif
  	}
  	mean = mean / samples;
  	squared_mean = squared_mean / samples;
  	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
  	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
  }`,_1=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],v1=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],Rc=new He,ka=new C,Il=new C;function x1(e,t,i){let r=new Or,a=new K,n=new K,s=new ct,o=new Ph,l=new Lh,h={},u=i.maxTextureSize,d={[Gi]:Wt,[Wt]:Gi,[Si]:Si},c=new hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new K},radius:{value:4}},vertexShader:m1,fragmentShader:g1}),p=c.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ye;g.setAttribute("position",new lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new wt(g,c),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ja;let f=this.type;this.render=function(A,R,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===Lc&&(ue("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=ja);let T=e.getRenderTarget(),N=e.getActiveCubeFace(),I=e.getActiveMipmapLevel(),F=e.state;F.setBlending(Ei),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let X=f!==this.type;X&&R.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(k=>k.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,k=A.length;G<k;G++){let j=A[G],z=j.shadow;if(z===void 0){ue("WebGLShadowMap:",j,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;a.copy(z.mapSize);let Q=z.getFrameExtents();a.multiply(Q),n.copy(z.mapSize),(a.x>u||a.y>u)&&(a.x>u&&(n.x=Math.floor(u/Q.x),a.x=n.x*Q.x,z.mapSize.x=n.x),a.y>u&&(n.y=Math.floor(u/Q.y),a.y=n.y*Q.y,z.mapSize.y=n.y));let ie=e.state.buffers.depth.getReversed();if(z.camera._reversedDepth=ie,z.map===null||X===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===da){if(j.isPointLight){ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new ai(a.x,a.y,{format:lr,type:Ai,minFilter:gt,magFilter:gt,generateMipmaps:!1}),z.map.texture.name=j.name+".shadowMap",z.map.depthTexture=new Fr(a.x,a.y,kt),z.map.depthTexture.name=j.name+".shadowMapDepth",z.map.depthTexture.format=Ci,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Tt,z.map.depthTexture.magFilter=Tt}else j.isPointLight?(z.map=new kh(a.x),z.map.depthTexture=new Gd(a.x,li)):(z.map=new ai(a.x,a.y),z.map.depthTexture=new Fr(a.x,a.y,li)),z.map.depthTexture.name=j.name+".shadowMap",z.map.depthTexture.format=Ci,this.type===ja?(z.map.depthTexture.compareFunction=ie?Eo:To,z.map.depthTexture.minFilter=gt,z.map.depthTexture.magFilter=gt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Tt,z.map.depthTexture.magFilter=Tt);z.camera.updateProjectionMatrix()}let re=z.map.isWebGLCubeRenderTarget?6:1;for(let _e=0;_e<re;_e++){if(z.map.isWebGLCubeRenderTarget)e.setRenderTarget(z.map,_e),e.clear();else{_e===0&&(e.setRenderTarget(z.map),e.clear());let Ce=z.getViewport(_e);s.set(n.x*Ce.x,n.y*Ce.y,n.x*Ce.z,n.y*Ce.w),F.viewport(s)}if(j.isPointLight){let Ce=z.camera,it=z.matrix,nt=j.distance||Ce.far;nt!==Ce.far&&(Ce.far=nt,Ce.updateProjectionMatrix()),ka.setFromMatrixPosition(j.matrixWorld),Ce.position.copy(ka),Il.copy(Ce.position),Il.add(_1[_e]),Ce.up.copy(v1[_e]),Ce.lookAt(Il),Ce.updateMatrixWorld(),it.makeTranslation(-ka.x,-ka.y,-ka.z),Rc.multiplyMatrices(Ce.projectionMatrix,Ce.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Rc,Ce.coordinateSystem,Ce.reversedDepth)}else z.updateMatrices(j);r=z.getFrustum(),x(R,v,z.camera,j,this.type)}z.isPointLightShadow!==!0&&this.type===da&&S(z,v),z.needsUpdate=!1}f=this.type,m.needsUpdate=!1,e.setRenderTarget(T,N,I)};function S(A,R){let v=t.update(_);c.defines.VSM_SAMPLES!==A.blurSamples&&(c.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,c.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new ai(a.x,a.y,{format:lr,type:Ai})),c.uniforms.shadow_pass.value=A.map.depthTexture,c.uniforms.resolution.value=A.mapSize,c.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(R,null,v,c,_,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(R,null,v,p,_,null)}function M(A,R,v,T){let N=null,I=v.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)N=I;else if(N=v.isPointLight===!0?l:o,e.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let F=N.uuid,X=R.uuid,G=h[F];G===void 0&&(G={},h[F]=G);let k=G[X];k===void 0&&(k=N.clone(),G[X]=k,R.addEventListener("dispose",w)),N=k}if(N.visible=R.visible,N.wireframe=R.wireframe,T===da?N.side=R.shadowSide!==null?R.shadowSide:R.side:N.side=R.shadowSide!==null?R.shadowSide:d[R.side],N.alphaMap=R.alphaMap,N.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,N.map=R.map,N.clipShadows=R.clipShadows,N.clippingPlanes=R.clippingPlanes,N.clipIntersection=R.clipIntersection,N.displacementMap=R.displacementMap,N.displacementScale=R.displacementScale,N.displacementBias=R.displacementBias,N.wireframeLinewidth=R.wireframeLinewidth,N.linewidth=R.linewidth,v.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let F=e.properties.get(N);F.light=v}return N}function x(A,R,v,T,N){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&N===da)&&(!A.frustumCulled||r.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,A.matrixWorld);let F=t.update(A),X=A.material;if(Array.isArray(X)){let G=F.groups;for(let k=0,j=G.length;k<j;k++){let z=G[k],Q=X[z.materialIndex];if(Q&&Q.visible){let ie=M(A,Q,T,N);A.onBeforeShadow(e,A,R,v,F,ie,z),e.renderBufferDirect(v,null,F,ie,A,z),A.onAfterShadow(e,A,R,v,F,ie,z)}}}else if(X.visible){let G=M(A,X,T,N);A.onBeforeShadow(e,A,R,v,F,G,null),e.renderBufferDirect(v,null,F,G,A,null),A.onAfterShadow(e,A,R,v,F,G,null)}}let I=A.children;for(let F=0,X=I.length;F<X;F++)x(I[F],R,v,T,N)}function w(A){A.target.removeEventListener("dispose",w);for(let R in h){let v=h[R],T=A.target.uuid;T in v&&(v[T].dispose(),delete v[T])}}}function y1(e,t){function i(){let D=!1,Y=new ct,$=null,Me=new ct(0,0,0,0);return{setMask:function(Ae){$!==Ae&&!D&&(e.colorMask(Ae,Ae,Ae,Ae),$=Ae)},setLocked:function(Ae){D=Ae},setClear:function(Ae,ee,me,ze,Bt){Bt===!0&&(Ae*=ze,ee*=ze,me*=ze),Y.set(Ae,ee,me,ze),Me.equals(Y)===!1&&(e.clearColor(Ae,ee,me,ze),Me.copy(Y))},reset:function(){D=!1,$=null,Me.set(-1,0,0,0)}}}function r(){let D=!1,Y=!1,$=null,Me=null,Ae=null;return{setReversed:function(ee){if(Y!==ee){let me=t.get("EXT_clip_control");ee?me.clipControlEXT(me.LOWER_LEFT_EXT,me.ZERO_TO_ONE_EXT):me.clipControlEXT(me.LOWER_LEFT_EXT,me.NEGATIVE_ONE_TO_ONE_EXT),Y=ee;let ze=Ae;Ae=null,this.setClear(ze)}},getReversed:function(){return Y},setTest:function(ee){ee?ce(e.DEPTH_TEST):Ne(e.DEPTH_TEST)},setMask:function(ee){$!==ee&&!D&&(e.depthMask(ee),$=ee)},setFunc:function(ee){if(Y&&(ee=Dm[ee]),Me!==ee){switch(ee){case Cs:e.depthFunc(e.NEVER);break;case Rs:e.depthFunc(e.ALWAYS);break;case Is:e.depthFunc(e.LESS);break;case Dr:e.depthFunc(e.LEQUAL);break;case Ps:e.depthFunc(e.EQUAL);break;case Ls:e.depthFunc(e.GEQUAL);break;case Ns:e.depthFunc(e.GREATER);break;case Ds:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Me=ee}},setLocked:function(ee){D=ee},setClear:function(ee){Ae!==ee&&(Ae=ee,Y&&(ee=1-ee),e.clearDepth(ee))},reset:function(){D=!1,$=null,Me=null,Ae=null,Y=!1}}}function a(){let D=!1,Y=null,$=null,Me=null,Ae=null,ee=null,me=null,ze=null,Bt=null;return{setTest:function(dt){D||(dt?ce(e.STENCIL_TEST):Ne(e.STENCIL_TEST))},setMask:function(dt){Y!==dt&&!D&&(e.stencilMask(dt),Y=dt)},setFunc:function(dt,vi,Ii){($!==dt||Me!==vi||Ae!==Ii)&&(e.stencilFunc(dt,vi,Ii),$=dt,Me=vi,Ae=Ii)},setOp:function(dt,vi,Ii){(ee!==dt||me!==vi||ze!==Ii)&&(e.stencilOp(dt,vi,Ii),ee=dt,me=vi,ze=Ii)},setLocked:function(dt){D=dt},setClear:function(dt){Bt!==dt&&(e.clearStencil(dt),Bt=dt)},reset:function(){D=!1,Y=null,$=null,Me=null,Ae=null,ee=null,me=null,ze=null,Bt=null}}}let n=new i,s=new r,o=new a,l=new WeakMap,h=new WeakMap,u={},d={},c={},p=new WeakMap,g=[],_=null,m=!1,f=null,S=null,M=null,x=null,w=null,A=null,R=null,v=new ve(0,0,0),T=0,N=!1,I=null,F=null,X=null,G=null,k=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Q=0,ie=e.getParameter(e.VERSION);ie.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(ie)[1]),z=Q>=1):ie.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),z=Q>=2);let re=null,_e={},Ce=e.getParameter(e.SCISSOR_BOX),it=e.getParameter(e.VIEWPORT),nt=new ct().fromArray(Ce),q=new ct().fromArray(it);function oe(D,Y,$,Me){let Ae=new Uint8Array(4),ee=e.createTexture();e.bindTexture(D,ee),e.texParameteri(D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(D,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let me=0;me<$;me++)D===e.TEXTURE_3D||D===e.TEXTURE_2D_ARRAY?e.texImage3D(Y,0,e.RGBA,1,1,Me,0,e.RGBA,e.UNSIGNED_BYTE,Ae):e.texImage2D(Y+me,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Ae);return ee}let xe={};xe[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),xe[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),xe[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),o.setClear(0),ce(e.DEPTH_TEST),s.setFunc(Dr),Se(!1),Re(Pl),ce(e.CULL_FACE),ne(Ei);function ce(D){u[D]!==!0&&(e.enable(D),u[D]=!0)}function Ne(D){u[D]!==!1&&(e.disable(D),u[D]=!1)}function Be(D,Y){return c[D]!==Y?(e.bindFramebuffer(D,Y),c[D]=Y,D===e.DRAW_FRAMEBUFFER&&(c[e.FRAMEBUFFER]=Y),D===e.FRAMEBUFFER&&(c[e.DRAW_FRAMEBUFFER]=Y),!0):!1}function Le(D,Y){let $=g,Me=!1;if(D){$=p.get(Y),$===void 0&&($=[],p.set(Y,$));let Ae=D.textures;if($.length!==Ae.length||$[0]!==e.COLOR_ATTACHMENT0){for(let ee=0,me=Ae.length;ee<me;ee++)$[ee]=e.COLOR_ATTACHMENT0+ee;$.length=Ae.length,Me=!0}}else $[0]!==e.BACK&&($[0]=e.BACK,Me=!0);Me&&e.drawBuffers($)}function Je(D){return _!==D?(e.useProgram(D),_=D,!0):!1}let Z={[tr]:e.FUNC_ADD,[Dc]:e.FUNC_SUBTRACT,[Uc]:e.FUNC_REVERSE_SUBTRACT};Z[Oc]=e.MIN,Z[Fc]=e.MAX;let ae={[Bc]:e.ZERO,[zc]:e.ONE,[Vc]:e.SRC_COLOR,[ws]:e.SRC_ALPHA,[jc]:e.SRC_ALPHA_SATURATE,[Wc]:e.DST_COLOR,[kc]:e.DST_ALPHA,[Gc]:e.ONE_MINUS_SRC_COLOR,[As]:e.ONE_MINUS_SRC_ALPHA,[Xc]:e.ONE_MINUS_DST_COLOR,[Hc]:e.ONE_MINUS_DST_ALPHA,[qc]:e.CONSTANT_COLOR,[Yc]:e.ONE_MINUS_CONSTANT_COLOR,[Zc]:e.CONSTANT_ALPHA,[Jc]:e.ONE_MINUS_CONSTANT_ALPHA};function ne(D,Y,$,Me,Ae,ee,me,ze,Bt,dt){if(D===Ei){m===!0&&(Ne(e.BLEND),m=!1);return}if(m===!1&&(ce(e.BLEND),m=!0),D!==Nc){if(D!==f||dt!==N){if((S!==tr||w!==tr)&&(e.blendEquation(e.FUNC_ADD),S=tr,w=tr),dt)switch(D){case Lr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ll:e.blendFunc(e.ONE,e.ONE);break;case Nl:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Dl:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Pe("WebGLState: Invalid blending: ",D);break}else switch(D){case Lr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ll:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Nl:Pe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dl:Pe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Pe("WebGLState: Invalid blending: ",D);break}M=null,x=null,A=null,R=null,v.set(0,0,0),T=0,f=D,N=dt}return}Ae=Ae||Y,ee=ee||$,me=me||Me,(Y!==S||Ae!==w)&&(e.blendEquationSeparate(Z[Y],Z[Ae]),S=Y,w=Ae),($!==M||Me!==x||ee!==A||me!==R)&&(e.blendFuncSeparate(ae[$],ae[Me],ae[ee],ae[me]),M=$,x=Me,A=ee,R=me),(ze.equals(v)===!1||Bt!==T)&&(e.blendColor(ze.r,ze.g,ze.b,Bt),v.copy(ze),T=Bt),f=D,N=!1}function ye(D,Y){D.side===Si?Ne(e.CULL_FACE):ce(e.CULL_FACE);let $=D.side===Wt;Y&&($=!$),Se($),D.blending===Lr&&D.transparent===!1?ne(Ei):ne(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),s.setFunc(D.depthFunc),s.setTest(D.depthTest),s.setMask(D.depthWrite),n.setMask(D.colorWrite);let Me=D.stencilWrite;o.setTest(Me),Me&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),We(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):Ne(e.SAMPLE_ALPHA_TO_COVERAGE)}function Se(D){I!==D&&(D?e.frontFace(e.CW):e.frontFace(e.CCW),I=D)}function Re(D){D!==Ic?(ce(e.CULL_FACE),D!==F&&(D===Pl?e.cullFace(e.BACK):D===Pc?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ne(e.CULL_FACE),F=D}function De(D){D!==X&&(z&&e.lineWidth(D),X=D)}function We(D,Y,$){D?(ce(e.POLYGON_OFFSET_FILL),(G!==Y||k!==$)&&(G=Y,k=$,s.getReversed()&&(Y=-Y),e.polygonOffset(Y,$))):Ne(e.POLYGON_OFFSET_FILL)}function je(D){D?ce(e.SCISSOR_TEST):Ne(e.SCISSOR_TEST)}function P(D){D===void 0&&(D=e.TEXTURE0+j-1),re!==D&&(e.activeTexture(D),re=D)}function mt(D,Y,$){$===void 0&&(re===null?$=e.TEXTURE0+j-1:$=re);let Me=_e[$];Me===void 0&&(Me={type:void 0,texture:void 0},_e[$]=Me),(Me.type!==D||Me.texture!==Y)&&(re!==$&&(e.activeTexture($),re=$),e.bindTexture(D,Y||xe[D]),Me.type=D,Me.texture=Y)}function et(){let D=_e[re];D!==void 0&&D.type!==void 0&&(e.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Ke(){try{e.compressedTexImage2D(...arguments)}catch(D){Pe("WebGLState:",D)}}function E(){try{e.compressedTexImage3D(...arguments)}catch(D){Pe("WebGLState:",D)}}function y(){try{e.texSubImage2D(...arguments)}catch(D){Pe("WebGLState:",D)}}function L(){try{e.texSubImage3D(...arguments)}catch(D){Pe("WebGLState:",D)}}function H(){try{e.compressedTexSubImage2D(...arguments)}catch(D){Pe("WebGLState:",D)}}function J(){try{e.compressedTexSubImage3D(...arguments)}catch(D){Pe("WebGLState:",D)}}function he(){try{e.texStorage2D(...arguments)}catch(D){Pe("WebGLState:",D)}}function pe(){try{e.texStorage3D(...arguments)}catch(D){Pe("WebGLState:",D)}}function U(){try{e.texImage2D(...arguments)}catch(D){Pe("WebGLState:",D)}}function se(){try{e.texImage3D(...arguments)}catch(D){Pe("WebGLState:",D)}}function fe(D){return d[D]!==void 0?d[D]:e.getParameter(D)}function we(D,Y){d[D]!==Y&&(e.pixelStorei(D,Y),d[D]=Y)}function te(D){nt.equals(D)===!1&&(e.scissor(D.x,D.y,D.z,D.w),nt.copy(D))}function Ue(D){q.equals(D)===!1&&(e.viewport(D.x,D.y,D.z,D.w),q.copy(D))}function Oe(D,Y){let $=h.get(Y);$===void 0&&($=new WeakMap,h.set(Y,$));let Me=$.get(D);Me===void 0&&(Me=e.getUniformBlockIndex(Y,D.name),$.set(D,Me))}function ke(D,Y){let $=h.get(Y).get(D);l.get(Y)!==$&&(e.uniformBlockBinding(Y,$,D.__bindingPointIndex),l.set(Y,$))}function rt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},re=null,_e={},c={},p=new WeakMap,g=[],_=null,m=!1,f=null,S=null,M=null,x=null,w=null,A=null,R=null,v=new ve(0,0,0),T=0,N=!1,I=null,F=null,X=null,G=null,k=null,nt.set(0,0,e.canvas.width,e.canvas.height),q.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),o.reset()}return{buffers:{color:n,depth:s,stencil:o},enable:ce,disable:Ne,bindFramebuffer:Be,drawBuffers:Le,useProgram:Je,setBlending:ne,setMaterial:ye,setFlipSided:Se,setCullFace:Re,setLineWidth:De,setPolygonOffset:We,setScissorTest:je,activeTexture:P,bindTexture:mt,unbindTexture:et,compressedTexImage2D:Ke,compressedTexImage3D:E,texImage2D:U,texImage3D:se,pixelStorei:we,getParameter:fe,updateUBOMapping:Oe,uniformBlockBinding:ke,texStorage2D:he,texStorage3D:pe,texSubImage2D:y,texSubImage3D:L,compressedTexSubImage2D:H,compressedTexSubImage3D:J,scissor:te,viewport:Ue,reset:rt}}function M1(e,t,i,r,a,n,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new K,u=new WeakMap,d=new Set,c,p=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(E,y){return g?new OffscreenCanvas(E,y):pn("canvas")}function m(E,y,L){let H=1,J=Ke(E);if((J.width>L||J.height>L)&&(H=L/Math.max(J.width,J.height)),H<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let he=Math.floor(H*J.width),pe=Math.floor(H*J.height);c===void 0&&(c=_(he,pe));let U=y?_(he,pe):c;return U.width=he,U.height=pe,U.getContext("2d").drawImage(E,0,0,he,pe),ue("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+he+"x"+pe+")."),U}else return"data"in E&&ue("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),E;return E}function f(E){return E.generateMipmaps}function S(E){e.generateMipmap(E)}function M(E){return E.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?e.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function x(E,y,L,H,J,he=!1){if(E!==null){if(e[E]!==void 0)return e[E];ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let pe;H&&(pe=t.get("EXT_texture_norm16"),pe||ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let U=y;if(y===e.RED&&(L===e.FLOAT&&(U=e.R32F),L===e.HALF_FLOAT&&(U=e.R16F),L===e.UNSIGNED_BYTE&&(U=e.R8),L===e.UNSIGNED_SHORT&&pe&&(U=pe.R16_EXT),L===e.SHORT&&pe&&(U=pe.R16_SNORM_EXT)),y===e.RED_INTEGER&&(L===e.UNSIGNED_BYTE&&(U=e.R8UI),L===e.UNSIGNED_SHORT&&(U=e.R16UI),L===e.UNSIGNED_INT&&(U=e.R32UI),L===e.BYTE&&(U=e.R8I),L===e.SHORT&&(U=e.R16I),L===e.INT&&(U=e.R32I)),y===e.RG&&(L===e.FLOAT&&(U=e.RG32F),L===e.HALF_FLOAT&&(U=e.RG16F),L===e.UNSIGNED_BYTE&&(U=e.RG8),L===e.UNSIGNED_SHORT&&pe&&(U=pe.RG16_EXT),L===e.SHORT&&pe&&(U=pe.RG16_SNORM_EXT)),y===e.RG_INTEGER&&(L===e.UNSIGNED_BYTE&&(U=e.RG8UI),L===e.UNSIGNED_SHORT&&(U=e.RG16UI),L===e.UNSIGNED_INT&&(U=e.RG32UI),L===e.BYTE&&(U=e.RG8I),L===e.SHORT&&(U=e.RG16I),L===e.INT&&(U=e.RG32I)),y===e.RGB_INTEGER&&(L===e.UNSIGNED_BYTE&&(U=e.RGB8UI),L===e.UNSIGNED_SHORT&&(U=e.RGB16UI),L===e.UNSIGNED_INT&&(U=e.RGB32UI),L===e.BYTE&&(U=e.RGB8I),L===e.SHORT&&(U=e.RGB16I),L===e.INT&&(U=e.RGB32I)),y===e.RGBA_INTEGER&&(L===e.UNSIGNED_BYTE&&(U=e.RGBA8UI),L===e.UNSIGNED_SHORT&&(U=e.RGBA16UI),L===e.UNSIGNED_INT&&(U=e.RGBA32UI),L===e.BYTE&&(U=e.RGBA8I),L===e.SHORT&&(U=e.RGBA16I),L===e.INT&&(U=e.RGBA32I)),y===e.RGB&&(L===e.UNSIGNED_SHORT&&pe&&(U=pe.RGB16_EXT),L===e.SHORT&&pe&&(U=pe.RGB16_SNORM_EXT),L===e.UNSIGNED_INT_5_9_9_9_REV&&(U=e.RGB9_E5),L===e.UNSIGNED_INT_10F_11F_11F_REV&&(U=e.R11F_G11F_B10F)),y===e.RGBA){let se=he?cn:Qe.getTransfer(J);L===e.FLOAT&&(U=e.RGBA32F),L===e.HALF_FLOAT&&(U=e.RGBA16F),L===e.UNSIGNED_BYTE&&(U=se===at?e.SRGB8_ALPHA8:e.RGBA8),L===e.UNSIGNED_SHORT&&pe&&(U=pe.RGBA16_EXT),L===e.SHORT&&pe&&(U=pe.RGBA16_SNORM_EXT),L===e.UNSIGNED_SHORT_4_4_4_4&&(U=e.RGBA4),L===e.UNSIGNED_SHORT_5_5_5_1&&(U=e.RGB5_A1)}return(U===e.R16F||U===e.R32F||U===e.RG16F||U===e.RG32F||U===e.RGBA16F||U===e.RGBA32F)&&t.get("EXT_color_buffer_float"),U}function w(E,y){let L;return E?y===null||y===li||y===va?L=e.DEPTH24_STENCIL8:y===kt?L=e.DEPTH32F_STENCIL8:y===_a&&(L=e.DEPTH24_STENCIL8,ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===li||y===va?L=e.DEPTH_COMPONENT24:y===kt?L=e.DEPTH_COMPONENT32F:y===_a&&(L=e.DEPTH_COMPONENT16),L}function A(E,y){return f(E)===!0||E.isFramebufferTexture&&E.minFilter!==Tt&&E.minFilter!==gt?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function R(E){let y=E.target;y.removeEventListener("dispose",R),T(y),y.isVideoTexture&&u.delete(y),y.isHTMLTexture&&d.delete(y)}function v(E){let y=E.target;y.removeEventListener("dispose",v),I(y)}function T(E){let y=r.get(E);if(y.__webglInit===void 0)return;let L=E.source,H=p.get(L);if(H){let J=H[y.__cacheKey];J.usedTimes--,J.usedTimes===0&&N(E),Object.keys(H).length===0&&p.delete(L)}r.remove(E)}function N(E){let y=r.get(E);e.deleteTexture(y.__webglTexture);let L=E.source,H=p.get(L);delete H[y.__cacheKey],s.memory.textures--}function I(E){let y=r.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),r.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(y.__webglFramebuffer[H]))for(let J=0;J<y.__webglFramebuffer[H].length;J++)e.deleteFramebuffer(y.__webglFramebuffer[H][J]);else e.deleteFramebuffer(y.__webglFramebuffer[H]);y.__webglDepthbuffer&&e.deleteRenderbuffer(y.__webglDepthbuffer[H])}else{if(Array.isArray(y.__webglFramebuffer))for(let H=0;H<y.__webglFramebuffer.length;H++)e.deleteFramebuffer(y.__webglFramebuffer[H]);else e.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&e.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&e.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let H=0;H<y.__webglColorRenderbuffer.length;H++)y.__webglColorRenderbuffer[H]&&e.deleteRenderbuffer(y.__webglColorRenderbuffer[H]);y.__webglDepthRenderbuffer&&e.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let L=E.textures;for(let H=0,J=L.length;H<J;H++){let he=r.get(L[H]);he.__webglTexture&&(e.deleteTexture(he.__webglTexture),s.memory.textures--),r.remove(L[H])}r.remove(E)}let F=0;function X(){F=0}function G(){return F}function k(E){F=E}function j(){let E=F;return E>=a.maxTextures&&ue("WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+a.maxTextures),F+=1,E}function z(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function Q(E,y){let L=r.get(E);if(E.isVideoTexture&&mt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&L.__version!==E.version){let H=E.image;if(H===null)ue("WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)ue("WebGLRenderer: Texture marked for update but image is incomplete");else{Ne(L,E,y);return}}else E.isExternalTexture&&(L.__webglTexture=E.sourceTexture?E.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,L.__webglTexture,e.TEXTURE0+y)}function ie(E,y){let L=r.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&L.__version!==E.version){Ne(L,E,y);return}else E.isExternalTexture&&(L.__webglTexture=E.sourceTexture?E.sourceTexture:null);i.bindTexture(e.TEXTURE_2D_ARRAY,L.__webglTexture,e.TEXTURE0+y)}function re(E,y){let L=r.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&L.__version!==E.version){Ne(L,E,y);return}i.bindTexture(e.TEXTURE_3D,L.__webglTexture,e.TEXTURE0+y)}function _e(E,y){let L=r.get(E);if(E.isCubeDepthTexture!==!0&&E.version>0&&L.__version!==E.version){Be(L,E,y);return}i.bindTexture(e.TEXTURE_CUBE_MAP,L.__webglTexture,e.TEXTURE0+y)}let Ce={[an]:e.REPEAT,[Kt]:e.CLAMP_TO_EDGE,[nn]:e.MIRRORED_REPEAT},it={[Tt]:e.NEAREST,[rh]:e.NEAREST_MIPMAP_NEAREST,[pa]:e.NEAREST_MIPMAP_LINEAR,[gt]:e.LINEAR,[Za]:e.LINEAR_MIPMAP_NEAREST,[bi]:e.LINEAR_MIPMAP_LINEAR},nt={[nd]:e.NEVER,[ud]:e.ALWAYS,[sd]:e.LESS,[To]:e.LEQUAL,[od]:e.EQUAL,[Eo]:e.GEQUAL,[ld]:e.GREATER,[hd]:e.NOTEQUAL};function q(E,y){if(y.type===kt&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===gt||y.magFilter===Za||y.magFilter===pa||y.magFilter===bi||y.minFilter===gt||y.minFilter===Za||y.minFilter===pa||y.minFilter===bi)&&ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(E,e.TEXTURE_WRAP_S,Ce[y.wrapS]),e.texParameteri(E,e.TEXTURE_WRAP_T,Ce[y.wrapT]),(E===e.TEXTURE_3D||E===e.TEXTURE_2D_ARRAY)&&e.texParameteri(E,e.TEXTURE_WRAP_R,Ce[y.wrapR]),e.texParameteri(E,e.TEXTURE_MAG_FILTER,it[y.magFilter]),e.texParameteri(E,e.TEXTURE_MIN_FILTER,it[y.minFilter]),y.compareFunction&&(e.texParameteri(E,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(E,e.TEXTURE_COMPARE_FUNC,nt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Tt||y.minFilter!==pa&&y.minFilter!==bi||y.type===kt&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||r.get(y).__currentAnisotropy){let L=t.get("EXT_texture_filter_anisotropic");e.texParameterf(E,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,a.getMaxAnisotropy())),r.get(y).__currentAnisotropy=y.anisotropy}}}function oe(E,y){let L=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",R));let H=y.source,J=p.get(H);J===void 0&&(J={},p.set(H,J));let he=z(y);if(he!==E.__cacheKey){J[he]===void 0&&(J[he]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,L=!0),J[he].usedTimes++;let pe=J[E.__cacheKey];pe!==void 0&&(J[E.__cacheKey].usedTimes--,pe.usedTimes===0&&N(y)),E.__cacheKey=he,E.__webglTexture=J[he].texture}return L}function xe(E,y,L){return Math.floor(Math.floor(E/L)/y)}function ce(E,y,L,H){let J=E.updateRanges;if(J.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,y.width,y.height,L,H,y.data);else{J.sort((fe,we)=>fe.start-we.start);let he=0;for(let fe=1;fe<J.length;fe++){let we=J[he],te=J[fe],Ue=we.start+we.count,Oe=xe(te.start,y.width,4),ke=xe(we.start,y.width,4);te.start<=Ue+1&&Oe===ke&&xe(te.start+te.count-1,y.width,4)===Oe?we.count=Math.max(we.count,te.start+te.count-we.start):(++he,J[he]=te)}J.length=he+1;let pe=i.getParameter(e.UNPACK_ROW_LENGTH),U=i.getParameter(e.UNPACK_SKIP_PIXELS),se=i.getParameter(e.UNPACK_SKIP_ROWS);i.pixelStorei(e.UNPACK_ROW_LENGTH,y.width);for(let fe=0,we=J.length;fe<we;fe++){let te=J[fe],Ue=Math.floor(te.start/4),Oe=Math.ceil(te.count/4),ke=Ue%y.width,rt=Math.floor(Ue/y.width),D=Oe;i.pixelStorei(e.UNPACK_SKIP_PIXELS,ke),i.pixelStorei(e.UNPACK_SKIP_ROWS,rt),i.texSubImage2D(e.TEXTURE_2D,0,ke,rt,D,1,L,H,y.data)}E.clearUpdateRanges(),i.pixelStorei(e.UNPACK_ROW_LENGTH,pe),i.pixelStorei(e.UNPACK_SKIP_PIXELS,U),i.pixelStorei(e.UNPACK_SKIP_ROWS,se)}}function Ne(E,y,L){let H=e.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(H=e.TEXTURE_2D_ARRAY),y.isData3DTexture&&(H=e.TEXTURE_3D);let J=oe(E,y),he=y.source;i.bindTexture(H,E.__webglTexture,e.TEXTURE0+L);let pe=r.get(he);if(he.version!==pe.__version||J===!0){if(i.activeTexture(e.TEXTURE0+L),!(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)){let Y=Qe.getPrimaries(Qe.workingColorSpace),$=y.colorSpace===Fi?null:Qe.getPrimaries(y.colorSpace),Me=y.colorSpace===Fi||Y===$?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me)}i.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment);let U=m(y.image,!1,a.maxTextureSize);U=et(y,U);let se=n.convert(y.format,y.colorSpace),fe=n.convert(y.type),we=x(y.internalFormat,se,fe,y.normalized,y.colorSpace,y.isVideoTexture);q(H,y);let te,Ue=y.mipmaps,Oe=y.isVideoTexture!==!0,ke=pe.__version===void 0||J===!0,rt=he.dataReady,D=A(y,U);if(y.isDepthTexture)we=w(y.format===rr,y.type),ke&&(Oe?i.texStorage2D(e.TEXTURE_2D,1,we,U.width,U.height):i.texImage2D(e.TEXTURE_2D,0,we,U.width,U.height,0,se,fe,null));else if(y.isDataTexture)if(Ue.length>0){Oe&&ke&&i.texStorage2D(e.TEXTURE_2D,D,we,Ue[0].width,Ue[0].height);for(let Y=0,$=Ue.length;Y<$;Y++)te=Ue[Y],Oe?rt&&i.texSubImage2D(e.TEXTURE_2D,Y,0,0,te.width,te.height,se,fe,te.data):i.texImage2D(e.TEXTURE_2D,Y,we,te.width,te.height,0,se,fe,te.data);y.generateMipmaps=!1}else Oe?(ke&&i.texStorage2D(e.TEXTURE_2D,D,we,U.width,U.height),rt&&ce(y,U,se,fe)):i.texImage2D(e.TEXTURE_2D,0,we,U.width,U.height,0,se,fe,U.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Oe&&ke&&i.texStorage3D(e.TEXTURE_2D_ARRAY,D,we,Ue[0].width,Ue[0].height,U.depth);for(let Y=0,$=Ue.length;Y<$;Y++)if(te=Ue[Y],y.format!==Ht)if(se!==null)if(Oe){if(rt)if(y.layerUpdates.size>0){let Me=jl(te.width,te.height,y.format,y.type);for(let Ae of y.layerUpdates){let ee=te.data.subarray(Ae*Me/te.data.BYTES_PER_ELEMENT,(Ae+1)*Me/te.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Y,0,0,Ae,te.width,te.height,1,se,ee)}y.clearLayerUpdates()}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Y,0,0,0,te.width,te.height,U.depth,se,te.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Y,we,te.width,te.height,U.depth,0,te.data,0,0);else ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Oe?rt&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,Y,0,0,0,te.width,te.height,U.depth,se,fe,te.data):i.texImage3D(e.TEXTURE_2D_ARRAY,Y,we,te.width,te.height,U.depth,0,se,fe,te.data)}else{Oe&&ke&&i.texStorage2D(e.TEXTURE_2D,D,we,Ue[0].width,Ue[0].height);for(let Y=0,$=Ue.length;Y<$;Y++)te=Ue[Y],y.format!==Ht?se!==null?Oe?rt&&i.compressedTexSubImage2D(e.TEXTURE_2D,Y,0,0,te.width,te.height,se,te.data):i.compressedTexImage2D(e.TEXTURE_2D,Y,we,te.width,te.height,0,te.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Oe?rt&&i.texSubImage2D(e.TEXTURE_2D,Y,0,0,te.width,te.height,se,fe,te.data):i.texImage2D(e.TEXTURE_2D,Y,we,te.width,te.height,0,se,fe,te.data)}else if(y.isDataArrayTexture)if(Oe){if(ke&&i.texStorage3D(e.TEXTURE_2D_ARRAY,D,we,U.width,U.height,U.depth),rt)if(y.layerUpdates.size>0){let Y=jl(U.width,U.height,y.format,y.type);for(let $ of y.layerUpdates){let Me=U.data.subarray($*Y/U.data.BYTES_PER_ELEMENT,($+1)*Y/U.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,$,U.width,U.height,1,se,fe,Me)}y.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,U.width,U.height,U.depth,se,fe,U.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,we,U.width,U.height,U.depth,0,se,fe,U.data);else if(y.isData3DTexture)Oe?(ke&&i.texStorage3D(e.TEXTURE_3D,D,we,U.width,U.height,U.depth),rt&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,U.width,U.height,U.depth,se,fe,U.data)):i.texImage3D(e.TEXTURE_3D,0,we,U.width,U.height,U.depth,0,se,fe,U.data);else if(y.isFramebufferTexture){if(ke)if(Oe)i.texStorage2D(e.TEXTURE_2D,D,we,U.width,U.height);else{let Y=U.width,$=U.height;for(let Me=0;Me<D;Me++)i.texImage2D(e.TEXTURE_2D,Me,we,Y,$,0,se,fe,null),Y>>=1,$>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in e){let Y=e.canvas;if(Y.hasAttribute("layoutsubtree")||Y.setAttribute("layoutsubtree","true"),U.parentNode!==Y){Y.appendChild(U),d.add(y),Y.onpaint=$=>{let Me=$.changedElements;for(let Ae of d)Me.includes(Ae.image)&&(Ae.needsUpdate=!0)},Y.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,U);else{let $=e.RGBA,Me=e.RGBA,Ae=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,$,Me,Ae,U)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(Ue.length>0){if(Oe&&ke){let Y=Ke(Ue[0]);i.texStorage2D(e.TEXTURE_2D,D,we,Y.width,Y.height)}for(let Y=0,$=Ue.length;Y<$;Y++)te=Ue[Y],Oe?rt&&i.texSubImage2D(e.TEXTURE_2D,Y,0,0,se,fe,te):i.texImage2D(e.TEXTURE_2D,Y,we,se,fe,te);y.generateMipmaps=!1}else if(Oe){if(ke){let Y=Ke(U);i.texStorage2D(e.TEXTURE_2D,D,we,Y.width,Y.height)}rt&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,se,fe,U)}else i.texImage2D(e.TEXTURE_2D,0,we,se,fe,U);f(y)&&S(H),pe.__version=he.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function Be(E,y,L){if(y.image.length!==6)return;let H=oe(E,y),J=y.source;i.bindTexture(e.TEXTURE_CUBE_MAP,E.__webglTexture,e.TEXTURE0+L);let he=r.get(J);if(J.version!==he.__version||H===!0){i.activeTexture(e.TEXTURE0+L);let pe=Qe.getPrimaries(Qe.workingColorSpace),U=y.colorSpace===Fi?null:Qe.getPrimaries(y.colorSpace),se=y.colorSpace===Fi||pe===U?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let fe=y.isCompressedTexture||y.image[0].isCompressedTexture,we=y.image[0]&&y.image[0].isDataTexture,te=[];for(let ee=0;ee<6;ee++)!fe&&!we?te[ee]=m(y.image[ee],!0,a.maxCubemapSize):te[ee]=we?y.image[ee].image:y.image[ee],te[ee]=et(y,te[ee]);let Ue=te[0],Oe=n.convert(y.format,y.colorSpace),ke=n.convert(y.type),rt=x(y.internalFormat,Oe,ke,y.normalized,y.colorSpace),D=y.isVideoTexture!==!0,Y=he.__version===void 0||H===!0,$=J.dataReady,Me=A(y,Ue);q(e.TEXTURE_CUBE_MAP,y);let Ae;if(fe){D&&Y&&i.texStorage2D(e.TEXTURE_CUBE_MAP,Me,rt,Ue.width,Ue.height);for(let ee=0;ee<6;ee++){Ae=te[ee].mipmaps;for(let me=0;me<Ae.length;me++){let ze=Ae[me];y.format!==Ht?Oe!==null?D?$&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,me,0,0,ze.width,ze.height,Oe,ze.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,me,rt,ze.width,ze.height,0,ze.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?$&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,me,0,0,ze.width,ze.height,Oe,ke,ze.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,me,rt,ze.width,ze.height,0,Oe,ke,ze.data)}}}else{if(Ae=y.mipmaps,D&&Y){Ae.length>0&&Me++;let ee=Ke(te[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,Me,rt,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(we){D?$&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,te[ee].width,te[ee].height,Oe,ke,te[ee].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,rt,te[ee].width,te[ee].height,0,Oe,ke,te[ee].data);for(let me=0;me<Ae.length;me++){let ze=Ae[me].image[ee].image;D?$&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,me+1,0,0,ze.width,ze.height,Oe,ke,ze.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,me+1,rt,ze.width,ze.height,0,Oe,ke,ze.data)}}else{D?$&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Oe,ke,te[ee]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,rt,Oe,ke,te[ee]);for(let me=0;me<Ae.length;me++){let ze=Ae[me];D?$&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,me+1,0,0,Oe,ke,ze.image[ee]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,me+1,rt,Oe,ke,ze.image[ee])}}}f(y)&&S(e.TEXTURE_CUBE_MAP),he.__version=J.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function Le(E,y,L,H,J,he){let pe=n.convert(L.format,L.colorSpace),U=n.convert(L.type),se=x(L.internalFormat,pe,U,L.normalized,L.colorSpace),fe=r.get(y),we=r.get(L);if(we.__renderTarget=y,!fe.__hasExternalTextures){let te=Math.max(1,y.width>>he),Ue=Math.max(1,y.height>>he);J===e.TEXTURE_3D||J===e.TEXTURE_2D_ARRAY?i.texImage3D(J,he,se,te,Ue,y.depth,0,pe,U,null):i.texImage2D(J,he,se,te,Ue,0,pe,U,null)}i.bindFramebuffer(e.FRAMEBUFFER,E),P(y)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,H,J,we.__webglTexture,0,je(y)):(J===e.TEXTURE_2D||J>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,H,J,we.__webglTexture,he),i.bindFramebuffer(e.FRAMEBUFFER,null)}function Je(E,y,L){if(e.bindRenderbuffer(e.RENDERBUFFER,E),y.depthBuffer){let H=y.depthTexture,J=H&&H.isDepthTexture?H.type:null,he=w(y.stencilBuffer,J),pe=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;P(y)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,je(y),he,y.width,y.height):L?e.renderbufferStorageMultisample(e.RENDERBUFFER,je(y),he,y.width,y.height):e.renderbufferStorage(e.RENDERBUFFER,he,y.width,y.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,pe,e.RENDERBUFFER,E)}else{let H=y.textures;for(let J=0;J<H.length;J++){let he=H[J],pe=n.convert(he.format,he.colorSpace),U=n.convert(he.type),se=x(he.internalFormat,pe,U,he.normalized,he.colorSpace);P(y)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,je(y),se,y.width,y.height):L?e.renderbufferStorageMultisample(e.RENDERBUFFER,je(y),se,y.width,y.height):e.renderbufferStorage(e.RENDERBUFFER,se,y.width,y.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Z(E,y,L){let H=y.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(e.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=r.get(y.depthTexture);if(J.__renderTarget=y,(!J.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),H){if(J.__webglInit===void 0&&(J.__webglInit=!0,y.depthTexture.addEventListener("dispose",R)),J.__webglTexture===void 0){J.__webglTexture=e.createTexture(),i.bindTexture(e.TEXTURE_CUBE_MAP,J.__webglTexture),q(e.TEXTURE_CUBE_MAP,y.depthTexture);let fe=n.convert(y.depthTexture.format),we=n.convert(y.depthTexture.type),te;y.depthTexture.format===Ci?te=e.DEPTH_COMPONENT24:y.depthTexture.format===rr&&(te=e.DEPTH24_STENCIL8);for(let Ue=0;Ue<6;Ue++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,te,y.width,y.height,0,fe,we,null)}}else Q(y.depthTexture,0);let he=J.__webglTexture,pe=je(y),U=H?e.TEXTURE_CUBE_MAP_POSITIVE_X+L:e.TEXTURE_2D,se=y.depthTexture.format===rr?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(y.depthTexture.format===Ci)P(y)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,se,U,he,0,pe):e.framebufferTexture2D(e.FRAMEBUFFER,se,U,he,0);else if(y.depthTexture.format===rr)P(y)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,se,U,he,0,pe):e.framebufferTexture2D(e.FRAMEBUFFER,se,U,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ae(E){let y=r.get(E),L=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let H=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),H){let J=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,H.removeEventListener("dispose",J)};H.addEventListener("dispose",J),y.__depthDisposeCallback=J}y.__boundDepthTexture=H}if(E.depthTexture&&!y.__autoAllocateDepthBuffer)if(L)for(let H=0;H<6;H++)Z(y.__webglFramebuffer[H],E,H);else{let H=E.texture.mipmaps;H&&H.length>0?Z(y.__webglFramebuffer[0],E,0):Z(y.__webglFramebuffer,E,0)}else if(L){y.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(i.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[H]),y.__webglDepthbuffer[H]===void 0)y.__webglDepthbuffer[H]=e.createRenderbuffer(),Je(y.__webglDepthbuffer[H],E,!1);else{let J=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,he=y.__webglDepthbuffer[H];e.bindRenderbuffer(e.RENDERBUFFER,he),e.framebufferRenderbuffer(e.FRAMEBUFFER,J,e.RENDERBUFFER,he)}}else{let H=E.texture.mipmaps;if(H&&H.length>0?i.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=e.createRenderbuffer(),Je(y.__webglDepthbuffer,E,!1);else{let J=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,he=y.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,he),e.framebufferRenderbuffer(e.FRAMEBUFFER,J,e.RENDERBUFFER,he)}}i.bindFramebuffer(e.FRAMEBUFFER,null)}function ne(E,y,L){let H=r.get(E);y!==void 0&&Le(H.__webglFramebuffer,E,E.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),L!==void 0&&ae(E)}function ye(E){let y=E.texture,L=r.get(E),H=r.get(y);E.addEventListener("dispose",v);let J=E.textures,he=E.isWebGLCubeRenderTarget===!0,pe=J.length>1;if(pe||(H.__webglTexture===void 0&&(H.__webglTexture=e.createTexture()),H.__version=y.version,s.memory.textures++),he){L.__webglFramebuffer=[];for(let U=0;U<6;U++)if(y.mipmaps&&y.mipmaps.length>0){L.__webglFramebuffer[U]=[];for(let se=0;se<y.mipmaps.length;se++)L.__webglFramebuffer[U][se]=e.createFramebuffer()}else L.__webglFramebuffer[U]=e.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){L.__webglFramebuffer=[];for(let U=0;U<y.mipmaps.length;U++)L.__webglFramebuffer[U]=e.createFramebuffer()}else L.__webglFramebuffer=e.createFramebuffer();if(pe)for(let U=0,se=J.length;U<se;U++){let fe=r.get(J[U]);fe.__webglTexture===void 0&&(fe.__webglTexture=e.createTexture(),s.memory.textures++)}if(E.samples>0&&P(E)===!1){L.__webglMultisampledFramebuffer=e.createFramebuffer(),L.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let U=0;U<J.length;U++){let se=J[U];L.__webglColorRenderbuffer[U]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,L.__webglColorRenderbuffer[U]);let fe=n.convert(se.format,se.colorSpace),we=n.convert(se.type),te=x(se.internalFormat,fe,we,se.normalized,se.colorSpace,E.isXRRenderTarget===!0),Ue=je(E);e.renderbufferStorageMultisample(e.RENDERBUFFER,Ue,te,E.width,E.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+U,e.RENDERBUFFER,L.__webglColorRenderbuffer[U])}e.bindRenderbuffer(e.RENDERBUFFER,null),E.depthBuffer&&(L.__webglDepthRenderbuffer=e.createRenderbuffer(),Je(L.__webglDepthRenderbuffer,E,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(he){i.bindTexture(e.TEXTURE_CUBE_MAP,H.__webglTexture),q(e.TEXTURE_CUBE_MAP,y);for(let U=0;U<6;U++)if(y.mipmaps&&y.mipmaps.length>0)for(let se=0;se<y.mipmaps.length;se++)Le(L.__webglFramebuffer[U][se],E,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+U,se);else Le(L.__webglFramebuffer[U],E,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+U,0);f(y)&&S(e.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(pe){for(let U=0,se=J.length;U<se;U++){let fe=J[U],we=r.get(fe),te=e.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(te=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(te,we.__webglTexture),q(te,fe),Le(L.__webglFramebuffer,E,fe,e.COLOR_ATTACHMENT0+U,te,0),f(fe)&&S(te)}i.unbindTexture()}else{let U=e.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(U=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(U,H.__webglTexture),q(U,y),y.mipmaps&&y.mipmaps.length>0)for(let se=0;se<y.mipmaps.length;se++)Le(L.__webglFramebuffer[se],E,y,e.COLOR_ATTACHMENT0,U,se);else Le(L.__webglFramebuffer,E,y,e.COLOR_ATTACHMENT0,U,0);f(y)&&S(U),i.unbindTexture()}E.depthBuffer&&ae(E)}function Se(E){let y=E.textures;for(let L=0,H=y.length;L<H;L++){let J=y[L];if(f(J)){let he=M(E),pe=r.get(J).__webglTexture;i.bindTexture(he,pe),S(he),i.unbindTexture()}}}let Re=[],De=[];function We(E){if(E.samples>0){if(P(E)===!1){let y=E.textures,L=E.width,H=E.height,J=e.COLOR_BUFFER_BIT,he=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,pe=r.get(E),U=y.length>1;if(U)for(let fe=0;fe<y.length;fe++)i.bindFramebuffer(e.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+fe,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,pe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+fe,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer);let se=E.texture.mipmaps;se&&se.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let fe=0;fe<y.length;fe++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(J|=e.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(J|=e.STENCIL_BUFFER_BIT)),U){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,pe.__webglColorRenderbuffer[fe]);let we=r.get(y[fe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,we,0)}e.blitFramebuffer(0,0,L,H,0,0,L,H,J,e.NEAREST),l===!0&&(Re.length=0,De.length=0,Re.push(e.COLOR_ATTACHMENT0+fe),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Re.push(he),De.push(he),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,De)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Re))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),U)for(let fe=0;fe<y.length;fe++){i.bindFramebuffer(e.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+fe,e.RENDERBUFFER,pe.__webglColorRenderbuffer[fe]);let we=r.get(y[fe]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,pe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+fe,e.TEXTURE_2D,we,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let y=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[y])}}}function je(E){return Math.min(a.maxSamples,E.samples)}function P(E){let y=r.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function mt(E){let y=s.render.frame;u.get(E)!==y&&(u.set(E,y),E.update())}function et(E,y){let L=E.colorSpace,H=E.format,J=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||L!==un&&L!==Fi&&(Qe.getTransfer(L)===at?(H!==Ht||J!==Jt)&&ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Pe("WebGLTextures: Unsupported texture color space:",L)),y}function Ke(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(h.width=E.naturalWidth||E.width,h.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(h.width=E.displayWidth,h.height=E.displayHeight):(h.width=E.width,h.height=E.height),h}this.allocateTextureUnit=j,this.resetTextureUnits=X,this.getTextureUnits=G,this.setTextureUnits=k,this.setTexture2D=Q,this.setTexture2DArray=ie,this.setTexture3D=re,this.setTextureCube=_e,this.rebindTextures=ne,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=Se,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=P,this.isReversedDepthBuffer=function(){return i.buffers.depth.getReversed()}}function Sf(e,t){function i(r,a=Fi){let n,s=Qe.getTransfer(a);if(r===Jt)return e.UNSIGNED_BYTE;if(r===vo)return e.UNSIGNED_SHORT_4_4_4_4;if(r===xo)return e.UNSIGNED_SHORT_5_5_5_1;if(r===sh)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===oh)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===ah)return e.BYTE;if(r===nh)return e.SHORT;if(r===_a)return e.UNSIGNED_SHORT;if(r===_o)return e.INT;if(r===li)return e.UNSIGNED_INT;if(r===kt)return e.FLOAT;if(r===Ai)return e.HALF_FLOAT;if(r===lh)return e.ALPHA;if(r===hh)return e.RGB;if(r===Ht)return e.RGBA;if(r===Ci)return e.DEPTH_COMPONENT;if(r===rr)return e.DEPTH_STENCIL;if(r===yo)return e.RED;if(r===bn)return e.RED_INTEGER;if(r===lr)return e.RG;if(r===Mo)return e.RG_INTEGER;if(r===So)return e.RGBA_INTEGER;if(r===Ja||r===Ka||r===$a||r===Qa)if(s===at)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(r===Ja)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ka)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===$a)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Qa)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(r===Ja)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ka)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===$a)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Qa)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Us||r===Os||r===Fs||r===Bs)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(r===Us)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Os)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Fs)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Bs)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===zs||r===Vs||r===Gs||r===ks||r===Hs||r===sn||r===Ws)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(r===zs||r===Vs)return s===at?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(r===Gs)return s===at?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(r===ks)return n.COMPRESSED_R11_EAC;if(r===Hs)return n.COMPRESSED_SIGNED_R11_EAC;if(r===sn)return n.COMPRESSED_RG11_EAC;if(r===Ws)return n.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Xs||r===js||r===qs||r===Ys||r===Zs||r===Js||r===Ks||r===$s||r===Qs||r===eo||r===to||r===io||r===ro||r===ao)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(r===Xs)return s===at?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===js)return s===at?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===qs)return s===at?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Ys)return s===at?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Zs)return s===at?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Js)return s===at?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ks)return s===at?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===$s)return s===at?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Qs)return s===at?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===eo)return s===at?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===to)return s===at?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===io)return s===at?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===ro)return s===at?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===ao)return s===at?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===no||r===so||r===oo)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(r===no)return s===at?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===so)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===oo)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===lo||r===ho||r===on||r===uo)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(r===lo)return n.COMPRESSED_RED_RGTC1_EXT;if(r===ho)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===on)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===uo)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===va?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}var S1=`
  void main() {
  
  	gl_Position = vec4( position, 1.0 );
  
  }`,b1=`
  uniform sampler2DArray depthColor;
  uniform float depthWidth;
  uniform float depthHeight;
  
  void main() {
  
  	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );
  
  	if ( coord.x >= 1.0 ) {
  
  		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;
  
  	} else {
  
  		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;
  
  	}
  
  }`,T1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new vh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new hi({vertexShader:S1,fragmentShader:b1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new wt(new Lo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},E1=class extends gi{constructor(e,t){super();let i=this,r=null,a=1,n=null,s="local-floor",o=1,l=null,h=null,u=null,d=null,c=null,p=null,g=typeof XRWebGLBinding<"u",_=new T1,m={},f=t.getContextAttributes(),S=null,M=null,x=[],w=[],A=new K,R=null,v=new Pt;v.viewport=new ct;let T=new Pt;T.viewport=new ct;let N=[v,T],I=new of,F=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let oe=x[q];return oe===void 0&&(oe=new Ts,x[q]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(q){let oe=x[q];return oe===void 0&&(oe=new Ts,x[q]=oe),oe.getGripSpace()},this.getHand=function(q){let oe=x[q];return oe===void 0&&(oe=new Ts,x[q]=oe),oe.getHandSpace()};function G(q){let oe=w.indexOf(q.inputSource);if(oe===-1)return;let xe=x[oe];xe!==void 0&&(xe.update(q.inputSource,q.frame,l||n),xe.dispatchEvent({type:q.type,data:q.inputSource}))}function k(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",j);for(let q=0;q<x.length;q++){let oe=w[q];oe!==null&&(w[q]=null,x[q].disconnect(oe))}F=null,X=null,_.reset();for(let q in m)delete m[q];e.setRenderTarget(S),c=null,d=null,u=null,r=null,M=null,nt.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){a=q,i.isPresenting===!0&&ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){s=q,i.isPresenting===!0&&ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return d!==null?d:c},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",k),r.addEventListener("inputsourceschange",j),f.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(A),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,xe=null,ce=null;f.depth&&(ce=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=f.stencil?rr:Ci,xe=f.stencil?va:li);let Ne={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:a};u=this.getBinding(),d=u.createProjectionLayer(Ne),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new ai(d.textureWidth,d.textureHeight,{format:Ht,type:Jt,depthTexture:new Fr(d.textureWidth,d.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let oe={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:a};c=new XRWebGLLayer(r,t,oe),r.updateRenderState({baseLayer:c}),e.setPixelRatio(1),e.setSize(c.framebufferWidth,c.framebufferHeight,!1),M=new ai(c.framebufferWidth,c.framebufferHeight,{format:Ht,type:Jt,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await r.requestReferenceSpace(s),nt.setContext(r),nt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function j(q){for(let oe=0;oe<q.removed.length;oe++){let xe=q.removed[oe],ce=w.indexOf(xe);ce>=0&&(w[ce]=null,x[ce].disconnect(xe))}for(let oe=0;oe<q.added.length;oe++){let xe=q.added[oe],ce=w.indexOf(xe);if(ce===-1){for(let Be=0;Be<x.length;Be++)if(Be>=w.length){w.push(xe),ce=Be;break}else if(w[Be]===null){w[Be]=xe,ce=Be;break}if(ce===-1)break}let Ne=x[ce];Ne&&Ne.connect(xe)}}let z=new C,Q=new C;function ie(q,oe,xe){z.setFromMatrixPosition(oe.matrixWorld),Q.setFromMatrixPosition(xe.matrixWorld);let ce=z.distanceTo(Q),Ne=oe.projectionMatrix.elements,Be=xe.projectionMatrix.elements,Le=Ne[14]/(Ne[10]-1),Je=Ne[14]/(Ne[10]+1),Z=(Ne[9]+1)/Ne[5],ae=(Ne[9]-1)/Ne[5],ne=(Ne[8]-1)/Ne[0],ye=(Be[8]+1)/Be[0],Se=Le*ne,Re=Le*ye,De=ce/(-ne+ye),We=De*-ne;if(oe.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(We),q.translateZ(De),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ne[10]===-1)q.projectionMatrix.copy(oe.projectionMatrix),q.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let je=Le+De,P=Je+De,mt=Se-We,et=Re+(ce-We),Ke=Z*Je/P*je,E=ae*Je/P*je;q.projectionMatrix.makePerspective(mt,et,Ke,E,je,P),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function re(q,oe){oe===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(oe.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let oe=q.near,xe=q.far;_.texture!==null&&(_.depthNear>0&&(oe=_.depthNear),_.depthFar>0&&(xe=_.depthFar)),I.near=T.near=v.near=oe,I.far=T.far=v.far=xe,(F!==I.near||X!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,X=I.far),I.layers.mask=q.layers.mask|6,v.layers.mask=I.layers.mask&-5,T.layers.mask=I.layers.mask&-3;let ce=q.parent,Ne=I.cameras;re(I,ce);for(let Be=0;Be<Ne.length;Be++)re(Ne[Be],ce);Ne.length===2?ie(I,v,T):I.projectionMatrix.copy(v.projectionMatrix),_e(q,I,ce)};function _e(q,oe,xe){xe===null?q.matrix.copy(oe.matrixWorld):(q.matrix.copy(xe.matrixWorld),q.matrix.invert(),q.matrix.multiply(oe.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(oe.projectionMatrix),q.projectionMatrixInverse.copy(oe.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=xa*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&c===null))return o},this.setFoveation=function(q){o=q,d!==null&&(d.fixedFoveation=q),c!==null&&c.fixedFoveation!==void 0&&(c.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(I)},this.getCameraTexture=function(q){return m[q]};let Ce=null;function it(q,oe){if(h=oe.getViewerPose(l||n),p=oe,h!==null){let xe=h.views;c!==null&&(e.setRenderTargetFramebuffer(M,c.framebuffer),e.setRenderTarget(M));let ce=!1;xe.length!==I.cameras.length&&(I.cameras.length=0,ce=!0);for(let Be=0;Be<xe.length;Be++){let Le=xe[Be],Je=null;if(c!==null)Je=c.getViewport(Le);else{let ae=u.getViewSubImage(d,Le);Je=ae.viewport,Be===0&&(e.setRenderTargetTextures(M,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(M))}let Z=N[Be];Z===void 0&&(Z=new Pt,Z.layers.enable(Be),Z.viewport=new ct,N[Be]=Z),Z.matrix.fromArray(Le.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(Le.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(Je.x,Je.y,Je.width,Je.height),Be===0&&(I.matrix.copy(Z.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ce===!0&&I.cameras.push(Z)}let Ne=r.enabledFeatures;if(Ne&&Ne.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){u=i.getBinding();let Be=u.getDepthInformation(xe[0]);Be&&Be.isValid&&Be.texture&&_.init(Be,r.renderState)}if(Ne&&Ne.includes("camera-access")&&g){e.state.unbindTexture(),u=i.getBinding();for(let Be=0;Be<xe.length;Be++){let Le=xe[Be].camera;if(Le){let Je=m[Le];Je||(Je=new vh,m[Le]=Je);let Z=u.getCameraImage(Le);Je.sourceTexture=Z}}}}for(let xe=0;xe<x.length;xe++){let ce=w[xe],Ne=x[xe];ce!==null&&Ne!==void 0&&Ne.update(ce,oe,l||n)}Ce&&Ce(q,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),p=null}let nt=new gf;nt.setAnimationLoop(it),this.setAnimationLoop=function(q){Ce=q},this.dispose=function(){}}},w1=new He,bf=new Xe;bf.set(-1,0,0,0,1,0,0,0,1);function A1(e,t){function i(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function r(m,f){f.color.getRGB(m.fogColor.value,Lp(e)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function a(m,f,S,M,x){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?n(m,f):f.isMeshLambertMaterial?(n(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(n(m,f),d(m,f)):f.isMeshPhongMaterial?(n(m,f),u(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(n(m,f),c(m,f),f.isMeshPhysicalMaterial&&p(m,f,x)):f.isMeshMatcapMaterial?(n(m,f),g(m,f)):f.isMeshDepthMaterial?n(m,f):f.isMeshDistanceMaterial?(n(m,f),_(m,f)):f.isMeshNormalMaterial?n(m,f):f.isLineBasicMaterial?(s(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,S,M):f.isSpriteMaterial?h(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function n(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,i(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,i(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,i(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Wt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,i(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Wt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,i(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,i(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,i(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let S=t.get(f),M=S.envMap,x=S.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(w1.makeRotationFromEuler(x)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(bf),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,i(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,i(f.aoMap,m.aoMapTransform))}function s(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,i(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,S,M){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*S,m.scale.value=M*.5,f.map&&(m.map.value=f.map,i(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,i(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,i(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,i(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function c(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,i(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,i(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,S){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,i(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,i(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,i(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,i(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,i(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Wt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,i(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,i(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,i(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,i(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,i(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,i(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,i(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){let S=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function C1(e,t,i,r){let a={},n={},s=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,w){let A=w.program;r.uniformBlockBinding(x,A)}function h(x,w){let A=a[x.id];A===void 0&&(m(x),A=u(x),a[x.id]=A,x.addEventListener("dispose",S));let R=w.program;r.updateUBOMapping(x,R);let v=t.render.frame;n[x.id]!==v&&(c(x),n[x.id]=v)}function u(x){let w=d();x.__bindingPointIndex=w;let A=e.createBuffer(),R=x.__size,v=x.usage;return e.bindBuffer(e.UNIFORM_BUFFER,A),e.bufferData(e.UNIFORM_BUFFER,R,v),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,w,A),A}function d(){for(let x=0;x<o;x++)if(s.indexOf(x)===-1)return s.push(x),x;return Pe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function c(x){let w=a[x.id],A=x.uniforms,R=x.__cache;e.bindBuffer(e.UNIFORM_BUFFER,w);for(let v=0,T=A.length;v<T;v++){let N=A[v];if(Array.isArray(N))for(let I=0,F=N.length;I<F;I++)p(N[I],v,I,R);else p(N,v,0,R)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(x,w,A,R){if(_(x,w,A,R)===!0){let v=x.__offset,T=x.value;if(Array.isArray(T)){let N=0;for(let I=0;I<T.length;I++){let F=T[I],X=f(F);g(F,x.__data,N),typeof F!="number"&&typeof F!="boolean"&&!F.isMatrix3&&!ArrayBuffer.isView(F)&&(N+=X.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(T,x.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,v,x.__data)}}function g(x,w,A){typeof x=="number"||typeof x=="boolean"?w[0]=x:x.isMatrix3?(w[0]=x.elements[0],w[1]=x.elements[1],w[2]=x.elements[2],w[3]=0,w[4]=x.elements[3],w[5]=x.elements[4],w[6]=x.elements[5],w[7]=0,w[8]=x.elements[6],w[9]=x.elements[7],w[10]=x.elements[8],w[11]=0):ArrayBuffer.isView(x)?w.set(new x.constructor(x.buffer,x.byteOffset,w.length)):x.toArray(w,A)}function _(x,w,A,R){let v=x.value,T=w+"_"+A;if(R[T]===void 0)return typeof v=="number"||typeof v=="boolean"?R[T]=v:ArrayBuffer.isView(v)?R[T]=v.slice():R[T]=v.clone(),!0;{let N=R[T];if(typeof v=="number"||typeof v=="boolean"){if(N!==v)return R[T]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(N.equals(v)===!1)return N.copy(v),!0}}return!1}function m(x){let w=x.uniforms,A=0,R=16;for(let T=0,N=w.length;T<N;T++){let I=Array.isArray(w[T])?w[T]:[w[T]];for(let F=0,X=I.length;F<X;F++){let G=I[F],k=Array.isArray(G.value)?G.value:[G.value];for(let j=0,z=k.length;j<z;j++){let Q=k[j],ie=f(Q),re=A%R,_e=re%ie.boundary,Ce=re+_e;A+=_e,Ce!==0&&R-Ce<ie.storage&&(A+=R-Ce),G.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=A,A+=ie.storage}}}let v=A%R;return v>0&&(A+=R-v),x.__size=A,x.__cache={},this}function f(x){let w={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(w.boundary=4,w.storage=4):x.isVector2?(w.boundary=8,w.storage=8):x.isVector3||x.isColor?(w.boundary=16,w.storage=12):x.isVector4?(w.boundary=16,w.storage=16):x.isMatrix3?(w.boundary=48,w.storage=48):x.isMatrix4?(w.boundary=64,w.storage=64):x.isTexture?ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(w.boundary=16,w.storage=x.byteLength):ue("WebGLRenderer: Unsupported uniform value type.",x),w}function S(x){let w=x.target;w.removeEventListener("dispose",S);let A=s.indexOf(w.__bindingPointIndex);s.splice(A,1),e.deleteBuffer(a[w.id]),delete a[w.id],delete n[w.id]}function M(){for(let x in a)e.deleteBuffer(a[x]);s=[],a={},n={}}return{bind:l,update:h,dispose:M}}var R1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mi=null;function I1(){return Mi===null&&(Mi=new oi(R1,16,16,lr,Ai),Mi.name="DFG_LUT",Mi.minFilter=gt,Mi.magFilter=gt,Mi.wrapS=Kt,Mi.wrapT=Kt,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}var P1=class{constructor(e={}){let{canvas:t=dd(),context:i=null,depth:r=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:c=Jt}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=n;let g=c,_=new Set([So,Mo,bn]),m=new Set([Jt,li,_a,va,vo,xo]),f=new Uint32Array(4),S=new Int32Array(4),M=new C,x=null,w=null,A=[],R=[],v=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,N=!1,I=null,F=null,X=null,G=null;this._outputColorSpace=Zt;let k=0,j=0,z=null,Q=-1,ie=null,re=new ct,_e=new ct,Ce=null,it=new ve(0),nt=0,q=t.width,oe=t.height,xe=1,ce=null,Ne=null,Be=new ct(0,0,q,oe),Le=new ct(0,0,q,oe),Je=!1,Z=new Or,ae=!1,ne=!1,ye=new He,Se=new C,Re=new ct,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},We=!1;function je(){return z===null?xe:1}let P=i;function mt(b,O){return t.getContext(b,O)}try{let b={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r185"),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",Bt,!1),t.addEventListener("webglcontextcreationerror",dt,!1),P===null){let O="webgl2";if(P=mt(O,b),P===null)throw mt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(b){throw Pe("WebGLRenderer: "+b.message),b}let et,Ke,E,y,L,H,J,he,pe,U,se,fe,we,te,Ue,Oe,ke,rt,D,Y,$,Me,Ae;function ee(){et=new Py(P),et.init(),$=new Sf(P,et),Ke=new by(P,et,e,$),E=new y1(P,et),Ke.reversedDepthBuffer&&d&&E.buffers.depth.setReversed(!0),F=P.createFramebuffer(),X=P.createFramebuffer(),G=P.createFramebuffer(),y=new Dy(P),L=new s1,H=new M1(P,et,E,L,Ke,$,y),J=new Iy(T),he=new B_(P),Me=new My(P,he),pe=new Ly(P,he,y,Me),U=new Oy(P,pe,he,Me,y),rt=new Uy(P,Ke,H),Ue=new Ty(L),se=new n1(T,J,et,Ke,Me,Ue),fe=new A1(T,L),we=new l1,te=new f1(et),ke=new yy(T,J,E,U,p,o),Oe=new x1(T,U,Ke),Ae=new C1(P,y,Ke,E),D=new Sy(P,et,y),Y=new Ny(P,et,y),y.programs=se.programs,T.capabilities=Ke,T.extensions=et,T.properties=L,T.renderLists=we,T.shadowMap=Oe,T.state=E,T.info=y}ee(),g!==Jt&&(v=new By(g,t.width,t.height,s,r,a));let me=new E1(T,P);this.xr=me,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let b=et.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=et.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(b){b!==void 0&&(xe=b,this.setSize(q,oe,!1))},this.getSize=function(b){return b.set(q,oe)},this.setSize=function(b,O,W=!0){if(me.isPresenting){ue("WebGLRenderer: Can't change size while VR device is presenting.");return}q=b,oe=O,t.width=Math.floor(b*xe),t.height=Math.floor(O*xe),W===!0&&(t.style.width=b+"px",t.style.height=O+"px"),v!==null&&v.setSize(t.width,t.height),this.setViewport(0,0,b,O)},this.getDrawingBufferSize=function(b){return b.set(q*xe,oe*xe).floor()},this.setDrawingBufferSize=function(b,O,W){q=b,oe=O,xe=W,t.width=Math.floor(b*W),t.height=Math.floor(O*W),this.setViewport(0,0,b,O)},this.setEffects=function(b){if(g===Jt){Pe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let O=0;O<b.length;O++)if(b[O].isOutputPass===!0){ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}v.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(re)},this.getViewport=function(b){return b.copy(Be)},this.setViewport=function(b,O,W,V){b.isVector4?Be.set(b.x,b.y,b.z,b.w):Be.set(b,O,W,V),E.viewport(re.copy(Be).multiplyScalar(xe).round())},this.getScissor=function(b){return b.copy(Le)},this.setScissor=function(b,O,W,V){b.isVector4?Le.set(b.x,b.y,b.z,b.w):Le.set(b,O,W,V),E.scissor(_e.copy(Le).multiplyScalar(xe).round())},this.getScissorTest=function(){return Je},this.setScissorTest=function(b){E.setScissorTest(Je=b)},this.setOpaqueSort=function(b){ce=b},this.setTransparentSort=function(b){Ne=b},this.getClearColor=function(b){return b.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(b=!0,O=!0,W=!0){let V=0;if(b){let B=!1;if(z!==null){let le=z.texture.format;B=_.has(le)}if(B){let le=z.texture.type,ge=m.has(le),Te=ke.getClearColor(),Ee=ke.getClearAlpha(),Ge=Te.r,$e=Te.g,tt=Te.b;ge?(f[0]=Ge,f[1]=$e,f[2]=tt,f[3]=Ee,P.clearBufferuiv(P.COLOR,0,f)):(S[0]=Ge,S[1]=$e,S[2]=tt,S[3]=Ee,P.clearBufferiv(P.COLOR,0,S))}else V|=P.COLOR_BUFFER_BIT}O&&(V|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(V|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&P.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),I=b},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Bt,!1),t.removeEventListener("webglcontextcreationerror",dt,!1),ke.dispose(),we.dispose(),te.dispose(),L.dispose(),J.dispose(),U.dispose(),Me.dispose(),Ae.dispose(),se.dispose(),me.dispose(),me.removeEventListener("sessionstart",Wh),me.removeEventListener("sessionend",Xh),pr.stop()};function ze(b){b.preventDefault(),fn("WebGLRenderer: Context Lost."),N=!0}function Bt(){fn("WebGLRenderer: Context Restored."),N=!1;let b=y.autoReset,O=Oe.enabled,W=Oe.autoUpdate,V=Oe.needsUpdate,B=Oe.type;ee(),y.autoReset=b,Oe.enabled=O,Oe.autoUpdate=W,Oe.needsUpdate=V,Oe.type=B}function dt(b){Pe("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function vi(b){let O=b.target;O.removeEventListener("dispose",vi),Ii(O)}function Ii(b){Tf(b),L.remove(b)}function Tf(b){let O=L.get(b).programs;O!==void 0&&(O.forEach(function(W){se.releaseProgram(W)}),b.isShaderMaterial&&se.releaseShaderCache(b))}this.renderBufferDirect=function(b,O,W,V,B,le){O===null&&(O=De);let ge=B.isMesh&&B.matrixWorld.determinantAffine()<0,Te=Af(b,O,W,V,B);E.setMaterial(V,ge);let Ee=W.index,Ge=1;if(V.wireframe===!0){if(Ee=pe.getWireframeAttribute(W),Ee===void 0)return;Ge=2}let $e=W.drawRange,tt=W.attributes.position,Fe=$e.start*Ge,pt=($e.start+$e.count)*Ge;le!==null&&(Fe=Math.max(Fe,le.start*Ge),pt=Math.min(pt,(le.start+le.count)*Ge)),Ee!==null?(Fe=Math.max(Fe,0),pt=Math.min(pt,Ee.count)):tt!=null&&(Fe=Math.max(Fe,0),pt=Math.min(pt,tt.count));let Mt=pt-Fe;if(Mt<0||Mt===1/0)return;Me.setup(B,V,Te,W,Ee);let _t,ft=D;if(Ee!==null&&(_t=he.get(Ee),ft=Y,ft.setIndex(_t)),B.isMesh)V.wireframe===!0?(E.setLineWidth(V.wireframeLinewidth*je()),ft.setMode(P.LINES)):ft.setMode(P.TRIANGLES);else if(B.isLine){let xt=V.linewidth;xt===void 0&&(xt=1),E.setLineWidth(xt*je()),B.isLineSegments?ft.setMode(P.LINES):B.isLineLoop?ft.setMode(P.LINE_LOOP):ft.setMode(P.LINE_STRIP)}else B.isPoints?ft.setMode(P.POINTS):B.isSprite&&ft.setMode(P.TRIANGLES);if(B.isBatchedMesh)if(et.get("WEBGL_multi_draw"))ft.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let xt=B._multiDrawStarts,Ie=B._multiDrawCounts,Qt=B._multiDrawCount,fr=Ee?he.get(Ee).bytesPerElement:1,ni=L.get(V).currentProgram.getUniforms();for(let xi=0;xi<Qt;xi++)ni.setValue(P,"_gl_DrawID",xi),ft.render(xt[xi]/fr,Ie[xi])}else if(B.isInstancedMesh)ft.renderInstances(Fe,Mt,B.count);else if(W.isInstancedBufferGeometry){let xt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ie=Math.min(W.instanceCount,xt);ft.renderInstances(Fe,Mt,Ie)}else ft.render(Fe,Mt)};function Hh(b,O,W){b.transparent===!0&&b.side===Si&&b.forceSinglePass===!1?(b.side=Wt,b.needsUpdate=!0,Rn(b,O,W),b.side=Gi,b.needsUpdate=!0,Rn(b,O,W),b.side=Si):Rn(b,O,W)}this.compile=function(b,O,W=null){W===null&&(W=b),w=te.get(W),w.init(O),R.push(w),W.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(w.pushLight(B),B.castShadow&&w.pushShadow(B))}),b!==W&&b.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(w.pushLight(B),B.castShadow&&w.pushShadow(B))}),w.setupLights();let V=new Set;return b.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let le=B.material;if(le)if(Array.isArray(le))for(let ge=0;ge<le.length;ge++){let Te=le[ge];Hh(Te,W,B),V.add(Te)}else Hh(le,W,B),V.add(le)}),w=R.pop(),V},this.compileAsync=function(b,O,W=null){let V=this.compile(b,O,W);return new Promise(B=>{function le(){if(V.forEach(function(ge){L.get(ge).currentProgram.isReady()&&V.delete(ge)}),V.size===0){B(b);return}setTimeout(le,10)}et.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let Bo=null;function Ef(b){Bo&&Bo(b)}function Wh(){pr.stop()}function Xh(){pr.start()}let pr=new gf;pr.setAnimationLoop(Ef),typeof self<"u"&&pr.setContext(self),this.setAnimationLoop=function(b){Bo=b,me.setAnimationLoop(b),b===null?pr.stop():pr.start()},me.addEventListener("sessionstart",Wh),me.addEventListener("sessionend",Xh),this.render=function(b,O){if(O!==void 0&&O.isCamera!==!0){Pe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;I!==null&&I.renderStart(b,O);let W=me.enabled===!0&&me.isPresenting===!0,V=v!==null&&(z===null||W)&&v.begin(T,z);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(v===null||v.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(O),O=me.getCamera()),b.isScene===!0&&b.onBeforeRender(T,b,O,z),w=te.get(b,R.length),w.init(O),w.state.textureUnits=H.getTextureUnits(),R.push(w),ye.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Z.setFromProjectionMatrix(ye,ii,O.reversedDepth),ne=this.localClippingEnabled,ae=Ue.init(this.clippingPlanes,ne),x=we.get(b,A.length),x.init(),A.push(x),me.enabled===!0&&me.isPresenting===!0){let le=T.xr.getDepthSensingMesh();le!==null&&zo(le,O,-1/0,T.sortObjects)}zo(b,O,0,T.sortObjects),x.finish(),T.sortObjects===!0&&x.sort(ce,Ne,O.reversedDepth),We=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,We&&ke.addToRenderList(x,b),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ae===!0&&Ue.beginShadows();let B=w.state.shadowsArray;if(Oe.render(B,b,O),ae===!0&&Ue.endShadows(),(V&&v.hasRenderPass())===!1){let le=x.opaque,ge=x.transmissive;if(w.setupLights(),O.isArrayCamera){let Te=O.cameras;if(ge.length>0)for(let Ee=0,Ge=Te.length;Ee<Ge;Ee++){let $e=Te[Ee];qh(le,ge,b,$e)}We&&ke.render(b);for(let Ee=0,Ge=Te.length;Ee<Ge;Ee++){let $e=Te[Ee];jh(x,b,$e,$e.viewport)}}else ge.length>0&&qh(le,ge,b,O),We&&ke.render(b),jh(x,b,O)}z!==null&&j===0&&(H.updateMultisampleRenderTarget(z),H.updateRenderTargetMipmap(z)),V&&v.end(T),b.isScene===!0&&b.onAfterRender(T,b,O),Me.resetDefaultState(),Q=-1,ie=null,R.pop(),R.length>0?(w=R[R.length-1],H.setTextureUnits(w.state.textureUnits),ae===!0&&Ue.setGlobalState(T.clippingPlanes,w.state.camera)):w=null,A.pop(),A.length>0?x=A[A.length-1]:x=null,I!==null&&I.renderEnd()};function zo(b,O,W,V){if(b.visible===!1)return;if(b.layers.test(O.layers)){if(b.isGroup)W=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(O);else if(b.isLightProbeGrid)w.pushLightProbeGrid(b);else if(b.isLight)w.pushLight(b),b.castShadow&&w.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Z.intersectsSprite(b)){V&&Re.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ye);let le=U.update(b),ge=b.material;ge.visible&&x.push(b,le,ge,W,Re.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Z.intersectsObject(b))){let le=U.update(b),ge=b.material;if(V&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Re.copy(b.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),Re.copy(le.boundingSphere.center)),Re.applyMatrix4(b.matrixWorld).applyMatrix4(ye)),Array.isArray(ge)){let Te=le.groups;for(let Ee=0,Ge=Te.length;Ee<Ge;Ee++){let $e=Te[Ee],tt=ge[$e.materialIndex];tt&&tt.visible&&x.push(b,le,tt,W,Re.z,$e)}}else ge.visible&&x.push(b,le,ge,W,Re.z,null)}}let B=b.children;for(let le=0,ge=B.length;le<ge;le++)zo(B[le],O,W,V)}function jh(b,O,W,V){let{opaque:B,transmissive:le,transparent:ge}=b;w.setupLightsView(W),ae===!0&&Ue.setGlobalState(T.clippingPlanes,W),V&&E.viewport(re.copy(V)),B.length>0&&Cn(B,O,W),le.length>0&&Cn(le,O,W),ge.length>0&&Cn(ge,O,W),E.buffers.depth.setTest(!0),E.buffers.depth.setMask(!0),E.buffers.color.setMask(!0),E.setPolygonOffset(!1)}function qh(b,O,W,V){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[V.id]===void 0){let tt=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[V.id]=new ai(1,1,{generateMipmaps:!0,type:tt?Ai:Jt,minFilter:bi,samples:Math.max(4,Ke.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}let B=w.state.transmissionRenderTarget[V.id],le=V.viewport||re;B.setSize(le.z*T.transmissionResolutionScale,le.w*T.transmissionResolutionScale);let ge=T.getRenderTarget(),Te=T.getActiveCubeFace(),Ee=T.getActiveMipmapLevel();T.setRenderTarget(B),T.getClearColor(it),nt=T.getClearAlpha(),nt<1&&T.setClearColor(16777215,.5),T.clear(),We&&ke.render(W);let Ge=T.toneMapping;T.toneMapping=mi;let $e=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),w.setupLightsView(V),ae===!0&&Ue.setGlobalState(T.clippingPlanes,V),Cn(b,W,V),H.updateMultisampleRenderTarget(B),H.updateRenderTargetMipmap(B),et.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let Fe=0,pt=O.length;Fe<pt;Fe++){let Mt=O[Fe],{object:_t,geometry:ft,material:xt,group:Ie}=Mt;if(xt.side===Si&&_t.layers.test(V.layers)){let Qt=xt.side;xt.side=Wt,xt.needsUpdate=!0,Yh(_t,W,V,ft,xt,Ie),xt.side=Qt,xt.needsUpdate=!0,tt=!0}}tt===!0&&(H.updateMultisampleRenderTarget(B),H.updateRenderTargetMipmap(B))}T.setRenderTarget(ge,Te,Ee),T.setClearColor(it,nt),$e!==void 0&&(V.viewport=$e),T.toneMapping=Ge}function Cn(b,O,W){let V=O.isScene===!0?O.overrideMaterial:null;for(let B=0,le=b.length;B<le;B++){let ge=b[B],{object:Te,geometry:Ee,group:Ge}=ge,$e=ge.material;$e.allowOverride===!0&&V!==null&&($e=V),Te.layers.test(W.layers)&&Yh(Te,O,W,Ee,$e,Ge)}}function Yh(b,O,W,V,B,le){b.onBeforeRender(T,O,W,V,B,le),b.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),B.onBeforeRender(T,O,W,V,b,le),B.transparent===!0&&B.side===Si&&B.forceSinglePass===!1?(B.side=Wt,B.needsUpdate=!0,T.renderBufferDirect(W,O,V,B,b,le),B.side=Gi,B.needsUpdate=!0,T.renderBufferDirect(W,O,V,B,b,le),B.side=Si):T.renderBufferDirect(W,O,V,B,b,le),b.onAfterRender(T,O,W,V,B,le)}function Rn(b,O,W){O.isScene!==!0&&(O=De);let V=L.get(b),B=w.state.lights,le=w.state.shadowsArray,ge=B.state.version,Te=se.getParameters(b,B.state,le,O,W,w.state.lightProbeGridArray),Ee=se.getProgramCacheKey(Te),Ge=V.programs;V.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?O.environment:null,V.fog=O.fog;let $e=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;V.envMap=J.get(b.envMap||V.environment,$e),V.envMapRotation=V.environment!==null&&b.envMap===null?O.environmentRotation:b.envMapRotation,Ge===void 0&&(b.addEventListener("dispose",vi),Ge=new Map,V.programs=Ge);let tt=Ge.get(Ee);if(tt!==void 0){if(V.currentProgram===tt&&V.lightsStateVersion===ge)return Jh(b,Te),tt}else Te.uniforms=se.getUniforms(b),I!==null&&b.isNodeMaterial&&I.build(b,W,Te),b.onBeforeCompile(Te,T),tt=se.acquireProgram(Te,Ee),Ge.set(Ee,tt),V.uniforms=Te.uniforms;let Fe=V.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Fe.clippingPlanes=Ue.uniform),Jh(b,Te),V.needsLights=Rf(b),V.lightsStateVersion=ge,V.needsLights&&(Fe.ambientLightColor.value=B.state.ambient,Fe.lightProbe.value=B.state.probe,Fe.directionalLights.value=B.state.directional,Fe.directionalLightShadows.value=B.state.directionalShadow,Fe.spotLights.value=B.state.spot,Fe.spotLightShadows.value=B.state.spotShadow,Fe.rectAreaLights.value=B.state.rectArea,Fe.ltc_1.value=B.state.rectAreaLTC1,Fe.ltc_2.value=B.state.rectAreaLTC2,Fe.pointLights.value=B.state.point,Fe.pointLightShadows.value=B.state.pointShadow,Fe.hemisphereLights.value=B.state.hemi,Fe.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Fe.spotLightMatrix.value=B.state.spotLightMatrix,Fe.spotLightMap.value=B.state.spotLightMap,Fe.pointShadowMatrix.value=B.state.pointShadowMatrix),V.lightProbeGrid=w.state.lightProbeGridArray.length>0,V.currentProgram=tt,V.uniformsList=null,tt}function Zh(b){if(b.uniformsList===null){let O=b.currentProgram.getUniforms();b.uniformsList=Es.seqWithValue(O.seq,b.uniforms)}return b.uniformsList}function Jh(b,O){let W=L.get(b);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.batchingColor=O.batchingColor,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.instancingMorph=O.instancingMorph,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function wf(b,O){if(b.length===0)return null;if(b.length===1)return b[0].texture!==null?b[0]:null;M.setFromMatrixPosition(O.matrixWorld);for(let W=0,V=b.length;W<V;W++){let B=b[W];if(B.texture!==null&&B.boundingBox.containsPoint(M))return B}return null}function Af(b,O,W,V,B){O.isScene!==!0&&(O=De),H.resetTextureUnits();let le=O.fog,ge=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?O.environment:null,Te=z===null?T.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Qe.workingColorSpace,Ee=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ge=J.get(V.envMap||ge,Ee),$e=V.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,tt=!!W.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Fe=!!W.morphAttributes.position,pt=!!W.morphAttributes.normal,Mt=!!W.morphAttributes.color,_t=mi;V.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(_t=T.toneMapping);let ft=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,xt=ft!==void 0?ft.length:0,Ie=L.get(V),Qt=w.state.lights;if(ae===!0&&(ne===!0||b!==ie)){let ot=b===ie&&V.id===Q;Ue.setState(V,b,ot)}let fr=!1;V.version===Ie.__version?(Ie.needsLights&&Ie.lightsStateVersion!==Qt.state.version||Ie.outputColorSpace!==Te||B.isBatchedMesh&&Ie.batching===!1||!B.isBatchedMesh&&Ie.batching===!0||B.isBatchedMesh&&Ie.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ie.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ie.instancing===!1||!B.isInstancedMesh&&Ie.instancing===!0||B.isSkinnedMesh&&Ie.skinning===!1||!B.isSkinnedMesh&&Ie.skinning===!0||B.isInstancedMesh&&Ie.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ie.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ie.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ie.instancingMorph===!1&&B.morphTexture!==null||Ie.envMap!==Ge||V.fog===!0&&Ie.fog!==le||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==Ue.numPlanes||Ie.numIntersection!==Ue.numIntersection)||Ie.vertexAlphas!==$e||Ie.vertexTangents!==tt||Ie.morphTargets!==Fe||Ie.morphNormals!==pt||Ie.morphColors!==Mt||Ie.toneMapping!==_t||Ie.morphTargetsCount!==xt||!!Ie.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(fr=!0):(fr=!0,Ie.__version=V.version);let ni=Ie.currentProgram;fr===!0&&(ni=Rn(V,O,B),I&&V.isNodeMaterial&&I.onUpdateProgram(V,ni,Ie));let xi=!1,Xi=!1,Gr=!1,ht=ni.getUniforms(),St=Ie.uniforms;if(E.useProgram(ni.program)&&(xi=!0,Xi=!0,Gr=!0),V.id!==Q&&(Q=V.id,Xi=!0),Ie.needsLights){let ot=wf(w.state.lightProbeGridArray,B);Ie.lightProbeGrid!==ot&&(Ie.lightProbeGrid=ot,Xi=!0)}if(xi||ie!==b){E.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ht.setValue(P,"projectionMatrix",b.projectionMatrix),ht.setValue(P,"viewMatrix",b.matrixWorldInverse);let ot=ht.map.cameraPosition;ot!==void 0&&ot.setValue(P,Se.setFromMatrixPosition(b.matrixWorld)),Ke.logarithmicDepthBuffer&&ht.setValue(P,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ht.setValue(P,"isOrthographic",b.isOrthographicCamera===!0),ie!==b&&(ie=b,Xi=!0,Gr=!0)}if(Ie.needsLights&&(Qt.state.directionalShadowMap.length>0&&ht.setValue(P,"directionalShadowMap",Qt.state.directionalShadowMap,H),Qt.state.spotShadowMap.length>0&&ht.setValue(P,"spotShadowMap",Qt.state.spotShadowMap,H),Qt.state.pointShadowMap.length>0&&ht.setValue(P,"pointShadowMap",Qt.state.pointShadowMap,H)),B.isSkinnedMesh){ht.setOptional(P,B,"bindMatrix"),ht.setOptional(P,B,"bindMatrixInverse");let ot=B.skeleton;ot&&(ot.boneTexture===null&&ot.computeBoneTexture(),ht.setValue(P,"boneTexture",ot.boneTexture,H))}B.isBatchedMesh&&(ht.setOptional(P,B,"batchingTexture"),ht.setValue(P,"batchingTexture",B._matricesTexture,H),ht.setOptional(P,B,"batchingIdTexture"),ht.setValue(P,"batchingIdTexture",B._indirectTexture,H),ht.setOptional(P,B,"batchingColorTexture"),B._colorsTexture!==null&&ht.setValue(P,"batchingColorTexture",B._colorsTexture,H));let ji=W.morphAttributes;if((ji.position!==void 0||ji.normal!==void 0||ji.color!==void 0)&&rt.update(B,W,ni),(Xi||Ie.receiveShadow!==B.receiveShadow)&&(Ie.receiveShadow=B.receiveShadow,ht.setValue(P,"receiveShadow",B.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&O.environment!==null&&(St.envMapIntensity.value=O.environmentIntensity),St.dfgLUT!==void 0&&(St.dfgLUT.value=I1()),Xi){if(ht.setValue(P,"toneMappingExposure",T.toneMappingExposure),Ie.needsLights&&Cf(St,Gr),le&&V.fog===!0&&fe.refreshFogUniforms(St,le),fe.refreshMaterialUniforms(St,V,xe,oe,w.state.transmissionRenderTarget[b.id]),Ie.needsLights&&Ie.lightProbeGrid){let ot=Ie.lightProbeGrid;St.probesSH.value=ot.texture,St.probesMin.value.copy(ot.boundingBox.min),St.probesMax.value.copy(ot.boundingBox.max),St.probesResolution.value.copy(ot.resolution)}Es.upload(P,Zh(Ie),St,H)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Es.upload(P,Zh(Ie),St,H),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ht.setValue(P,"center",B.center),ht.setValue(P,"modelViewMatrix",B.modelViewMatrix),ht.setValue(P,"normalMatrix",B.normalMatrix),ht.setValue(P,"modelMatrix",B.matrixWorld),V.uniformsGroups!==void 0){let ot=V.uniformsGroups;for(let Ca=0,kr=ot.length;Ca<kr;Ca++){let Kh=ot[Ca];Ae.update(Kh,ni),Ae.bind(Kh,ni)}}return ni}function Cf(b,O){b.ambientLightColor.needsUpdate=O,b.lightProbe.needsUpdate=O,b.directionalLights.needsUpdate=O,b.directionalLightShadows.needsUpdate=O,b.pointLights.needsUpdate=O,b.pointLightShadows.needsUpdate=O,b.spotLights.needsUpdate=O,b.spotLightShadows.needsUpdate=O,b.rectAreaLights.needsUpdate=O,b.hemisphereLights.needsUpdate=O}function Rf(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(b,O,W){let V=L.get(b);V.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),L.get(b.texture).__webglTexture=O,L.get(b.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:W,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,O){let W=L.get(b);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(b,O=0,W=0){z=b,k=O,j=W;let V=null,B=!1,le=!1;if(b){let ge=L.get(b);if(ge.__useDefaultFramebuffer!==void 0){E.bindFramebuffer(P.FRAMEBUFFER,ge.__webglFramebuffer),re.copy(b.viewport),_e.copy(b.scissor),Ce=b.scissorTest,E.viewport(re),E.scissor(_e),E.setScissorTest(Ce),Q=-1;return}else if(ge.__webglFramebuffer===void 0)H.setupRenderTarget(b);else if(ge.__hasExternalTextures)H.rebindTextures(b,L.get(b.texture).__webglTexture,L.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ge=b.depthTexture;if(ge.__boundDepthTexture!==Ge){if(Ge!==null&&L.has(Ge)&&(b.width!==Ge.image.width||b.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");H.setupDepthRenderbuffer(b)}}let Te=b.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(le=!0);let Ee=L.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ee[O])?V=Ee[O][W]:V=Ee[O],B=!0):b.samples>0&&H.useMultisampledRTT(b)===!1?V=L.get(b).__webglMultisampledFramebuffer:Array.isArray(Ee)?V=Ee[W]:V=Ee,re.copy(b.viewport),_e.copy(b.scissor),Ce=b.scissorTest}else re.copy(Be).multiplyScalar(xe).floor(),_e.copy(Le).multiplyScalar(xe).floor(),Ce=Je;if(W!==0&&(V=F),E.bindFramebuffer(P.FRAMEBUFFER,V)&&E.drawBuffers(b,V),E.viewport(re),E.scissor(_e),E.setScissorTest(Ce),B){let ge=L.get(b.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+O,ge.__webglTexture,W)}else if(le){let ge=O;for(let Te=0;Te<b.textures.length;Te++){let Ee=L.get(b.textures[Te]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Te,Ee.__webglTexture,W,ge)}}else if(b!==null&&W!==0){let ge=L.get(b.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ge.__webglTexture,W)}Q=-1},this.readRenderTargetPixels=function(b,O,W,V,B,le,ge,Te=0){if(!(b&&b.isWebGLRenderTarget)){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=L.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ge!==void 0&&(Ee=Ee[ge]),Ee){E.bindFramebuffer(P.FRAMEBUFFER,Ee);try{let Ge=b.textures[Te],$e=Ge.format,tt=Ge.type;if(b.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Te),!Ke.textureFormatReadable($e)){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ke.textureTypeReadable(tt)){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=b.width-V&&W>=0&&W<=b.height-B&&P.readPixels(O,W,V,B,$.convert($e),$.convert(tt),le)}finally{let Ge=z!==null?L.get(z).__webglFramebuffer:null;E.bindFramebuffer(P.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(b,O,W,V,B,le,ge,Te=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=L.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ge!==void 0&&(Ee=Ee[ge]),Ee)if(O>=0&&O<=b.width-V&&W>=0&&W<=b.height-B){E.bindFramebuffer(P.FRAMEBUFFER,Ee);let Ge=b.textures[Te],$e=Ge.format,tt=Ge.type;if(b.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Te),!Ke.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ke.textureTypeReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Fe=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Fe),P.bufferData(P.PIXEL_PACK_BUFFER,le.byteLength,P.STREAM_READ),P.readPixels(O,W,V,B,$.convert($e),$.convert(tt),0);let pt=z!==null?L.get(z).__webglFramebuffer:null;E.bindFramebuffer(P.FRAMEBUFFER,pt);let Mt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Nm(P,Mt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Fe),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,le),P.deleteBuffer(Fe),P.deleteSync(Mt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,O=null,W=0){let V=Math.pow(2,-W),B=Math.floor(b.image.width*V),le=Math.floor(b.image.height*V),ge=O!==null?O.x:0,Te=O!==null?O.y:0;H.setTexture2D(b,0),P.copyTexSubImage2D(P.TEXTURE_2D,W,0,0,ge,Te,B,le),E.unbindTexture()},this.copyTextureToTexture=function(b,O,W=null,V=null,B=0,le=0){let ge,Te,Ee,Ge,$e,tt,Fe,pt,Mt,_t=b.isCompressedTexture?b.mipmaps[le]:b.image;if(W!==null)ge=W.max.x-W.min.x,Te=W.max.y-W.min.y,Ee=W.isBox3?W.max.z-W.min.z:1,Ge=W.min.x,$e=W.min.y,tt=W.isBox3?W.min.z:0;else{let St=Math.pow(2,-B);ge=Math.floor(_t.width*St),Te=Math.floor(_t.height*St),b.isDataArrayTexture?Ee=_t.depth:b.isData3DTexture?Ee=Math.floor(_t.depth*St):Ee=1,Ge=0,$e=0,tt=0}V!==null?(Fe=V.x,pt=V.y,Mt=V.z):(Fe=0,pt=0,Mt=0);let ft=$.convert(O.format),xt=$.convert(O.type),Ie;O.isData3DTexture?(H.setTexture3D(O,0),Ie=P.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(H.setTexture2DArray(O,0),Ie=P.TEXTURE_2D_ARRAY):(H.setTexture2D(O,0),Ie=P.TEXTURE_2D),E.activeTexture(P.TEXTURE0),E.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,O.flipY),E.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),E.pixelStorei(P.UNPACK_ALIGNMENT,O.unpackAlignment);let Qt=E.getParameter(P.UNPACK_ROW_LENGTH),fr=E.getParameter(P.UNPACK_IMAGE_HEIGHT),ni=E.getParameter(P.UNPACK_SKIP_PIXELS),xi=E.getParameter(P.UNPACK_SKIP_ROWS),Xi=E.getParameter(P.UNPACK_SKIP_IMAGES);E.pixelStorei(P.UNPACK_ROW_LENGTH,_t.width),E.pixelStorei(P.UNPACK_IMAGE_HEIGHT,_t.height),E.pixelStorei(P.UNPACK_SKIP_PIXELS,Ge),E.pixelStorei(P.UNPACK_SKIP_ROWS,$e),E.pixelStorei(P.UNPACK_SKIP_IMAGES,tt);let Gr=b.isDataArrayTexture||b.isData3DTexture,ht=O.isDataArrayTexture||O.isData3DTexture;if(b.isDepthTexture){let St=L.get(b),ji=L.get(O),ot=L.get(St.__renderTarget),Ca=L.get(ji.__renderTarget);E.bindFramebuffer(P.READ_FRAMEBUFFER,ot.__webglFramebuffer),E.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ca.__webglFramebuffer);for(let kr=0;kr<Ee;kr++)Gr&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,L.get(b).__webglTexture,B,tt+kr),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,L.get(O).__webglTexture,le,Mt+kr)),P.blitFramebuffer(Ge,$e,ge,Te,Fe,pt,ge,Te,P.DEPTH_BUFFER_BIT,P.NEAREST);E.bindFramebuffer(P.READ_FRAMEBUFFER,null),E.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(B!==0||b.isRenderTargetTexture||L.has(b)){let St=L.get(b),ji=L.get(O);E.bindFramebuffer(P.READ_FRAMEBUFFER,X),E.bindFramebuffer(P.DRAW_FRAMEBUFFER,G);for(let ot=0;ot<Ee;ot++)Gr?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,St.__webglTexture,B,tt+ot):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,St.__webglTexture,B),ht?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ji.__webglTexture,le,Mt+ot):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ji.__webglTexture,le),B!==0?P.blitFramebuffer(Ge,$e,ge,Te,Fe,pt,ge,Te,P.COLOR_BUFFER_BIT,P.NEAREST):ht?P.copyTexSubImage3D(Ie,le,Fe,pt,Mt+ot,Ge,$e,ge,Te):P.copyTexSubImage2D(Ie,le,Fe,pt,Ge,$e,ge,Te);E.bindFramebuffer(P.READ_FRAMEBUFFER,null),E.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else ht?b.isDataTexture||b.isData3DTexture?P.texSubImage3D(Ie,le,Fe,pt,Mt,ge,Te,Ee,ft,xt,_t.data):O.isCompressedArrayTexture?P.compressedTexSubImage3D(Ie,le,Fe,pt,Mt,ge,Te,Ee,ft,_t.data):P.texSubImage3D(Ie,le,Fe,pt,Mt,ge,Te,Ee,ft,xt,_t):b.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,le,Fe,pt,ge,Te,ft,xt,_t.data):b.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,le,Fe,pt,_t.width,_t.height,ft,_t.data):P.texSubImage2D(P.TEXTURE_2D,le,Fe,pt,ge,Te,ft,xt,_t);E.pixelStorei(P.UNPACK_ROW_LENGTH,Qt),E.pixelStorei(P.UNPACK_IMAGE_HEIGHT,fr),E.pixelStorei(P.UNPACK_SKIP_PIXELS,ni),E.pixelStorei(P.UNPACK_SKIP_ROWS,xi),E.pixelStorei(P.UNPACK_SKIP_IMAGES,Xi),le===0&&O.generateMipmaps&&P.generateMipmap(Ie),E.unbindTexture()},this.initRenderTarget=function(b){L.get(b).__webglFramebuffer===void 0&&H.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?H.setTextureCube(b,0):b.isData3DTexture?H.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?H.setTexture2DArray(b,0):H.setTexture2D(b,0),E.unbindTexture()},this.resetState=function(){k=0,j=0,z=null,E.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}};return Uf(L1);})();
  
  return typeof MPThreeBundle === "undefined" ? null : MPThreeBundle
}
