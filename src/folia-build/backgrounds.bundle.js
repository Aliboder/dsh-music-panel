function __mpBackgroundsBundle() {
  var MPFoliaBackgrounds = (() => {
    var __defProp = Object.defineProperty;
    var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames = Object.getOwnPropertyNames;
    var __hasOwnProp = Object.prototype.hasOwnProperty;
    var __esm = (fn, res, err) => function __init() {
      if (err) throw err[0];
      try {
        return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
      } catch (e) {
        throw err = [e], e;
      }
    };
    var __export = (target, all) => {
      for (var name in all)
        __defProp(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames(from))
          if (!__hasOwnProp.call(to, key) && key !== except)
            __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

    // folia/src/types.ts
    var DEFAULT_CLASSIC_TUNING, DEFAULT_CADENZA_TUNING, DEFAULT_PARTITA_TUNING, DEFAULT_FUME_TUNING, DEFAULT_CLADDAGH_TUNING, DEFAULT_CAPPELLA_TUNING, DEFAULT_TILT_TUNING, DEFAULT_PENDOLO_TUNING, DEFAULT_SONNET_TUNING, TEMPERA_MAX_LAYER_IMAGES, DEFAULT_TEMPERA_LAYER_IMAGE, DEFAULT_TEMPERA_TUNING, DEFAULT_LUMIERE_TUNING, DEFAULT_DIORAMA_GEOMETRY_VISIBILITY, DIORAMA_PARTICLE_DENSITY_MIN, DIORAMA_PARTICLE_DENSITY_MAX, DIORAMA_PARTICLE_DENSITY_STEP, DIORAMA_MOTE_CIRCUMFERENCE_MIN, DIORAMA_MOTE_CIRCUMFERENCE_MAX, DIORAMA_MOTE_CIRCUMFERENCE_STEP, DIORAMA_MOTE_RADIAL_MIN, DIORAMA_MOTE_RADIAL_MAX, DIORAMA_MOTE_RADIAL_STEP, DIORAMA_PARTICLE_SCALE_MIN, DIORAMA_PARTICLE_SCALE_MAX, DIORAMA_PARTICLE_SIZE_MIN, DIORAMA_PARTICLE_SIZE_MAX, DIORAMA_PARTICLE_GLOW_INTENSITY_MIN, DIORAMA_PARTICLE_GLOW_INTENSITY_MAX, DEFAULT_DIORAMA_TUNING, MONET_CHROME_VISIBILITIES, DEFAULT_MONET_BACKGROUND_TUNING, DEFAULT_NOMAND_BACKGROUND_TUNING, DEFAULT_LATENT_BACKGROUND_TUNING, DEFAULT_SORA_BACKGROUND_TUNING, DEFAULT_MONET_TUNING;
    var init_types = __esm({
      "folia/src/types.ts"() {
        DEFAULT_CLASSIC_TUNING = {
          enableWordRotation: true,
          breathingFloatMultiplier: 1,
          useLegacyLayout: false,
          wordSpacing: 0.7,
          avoidOverlap: false,
          handwriting: false
        };
        DEFAULT_CADENZA_TUNING = {
          render: { scale: "global", antialias: "global" },
          fontScale: 1.12,
          widthRatio: 0.72,
          motionAmount: 1,
          glowIntensity: 1,
          beamIntensity: 0,
          handwriting: false
        };
        DEFAULT_PARTITA_TUNING = {
          showGuideLines: true,
          useSemanticLayout: true,
          staggerMin: 20,
          staggerMax: 100,
          avoidOverlap: false,
          handwriting: false
        };
        DEFAULT_FUME_TUNING = {
          render: { scale: "global", antialias: "global" },
          hidePrintSymbols: false,
          disableGeometricBackground: true,
          backgroundObjectOpacity: 0.5,
          textHoldRatio: 1,
          cameraTrackingMode: "smooth",
          cameraSpeed: 1,
          glowIntensity: 1,
          heroScale: 1,
          handwriting: false
        };
        DEFAULT_CLADDAGH_TUNING = {
          focusScaleRatio: 0.65,
          radiusScale: 1,
          ellipseTiltDeg: 45,
          showAxisLine: true,
          letterSpacingOffset: 0,
          positionX: 0,
          positionY: 0,
          showTranslation: false,
          translationScale: 1,
          translationLetterSpacingOffset: 0
        };
        DEFAULT_CAPPELLA_TUNING = {
          showEmoMessages: true,
          emojiPackSource: "builtin",
          avatarSource: "cover"
        };
        DEFAULT_TILT_TUNING = {
          splitProbability: 0.75,
          tiltStyleProbability: 0.35,
          colorScheme: "default"
        };
        DEFAULT_PENDOLO_TUNING = {
          render: { scale: "global", antialias: "global" },
          arcRadius: 0.42,
          arcAngleDeg: 100,
          wheelCenterX: 0,
          wheelCenterY: 0.5,
          tickSnappiness: 2,
          activeScale: 1.25,
          showGearDecor: "subtle",
          showCenterGradient: true,
          showCoverOnWatchFace: false,
          enableLineGlow: false,
          mirrorLayout: false,
          tiltDeg: 0,
          tiltAxisDeg: 0,
          parallaxDepth: 1,
          hubView: false,
          hubViewHeight: 1.4,
          hubViewBack: 1.2
        };
        DEFAULT_SONNET_TUNING = {
          render: { scale: "global", antialias: "global" },
          cameraIntensity: 1,
          typographyMotion: 1,
          mgDensity: 1,
          showOnlyText: false,
          showGuide: true,
          showBackgroundMg: true,
          showFixedGeo: true,
          showGiantDecorativeText: true,
          showBackgroundDecor: true,
          enableTransitions: true,
          outerFrameMode: "full",
          textureResolution: 1.5,
          postProcessEnabled: false,
          postProcessGrain: 0.2,
          postProcessContrast: 0,
          postProcessRgbShift: 0,
          postProcessHalftone: 0,
          postProcessVignette: 0.85,
          postProcessLensDistortion: 0.3,
          postProcessLensDispersion: 0.6
        };
        TEMPERA_MAX_LAYER_IMAGES = 16;
        DEFAULT_TEMPERA_LAYER_IMAGE = {
          align: "free",
          // Preserve the original character-art composition, which placed images low in the frame.
          verticalAlign: "bottom",
          scale: 0.7,
          opacity: 1
        };
        DEFAULT_TEMPERA_TUNING = {
          render: { scale: "global", antialias: "global" },
          cameraIntensity: 1,
          glyphMotion: 1,
          wholeLineLyrics: false,
          glyphSettleStretch: 0.5,
          depthOfField: 1,
          depthPan: 1,
          glyphDepth: 1,
          colorMode: "duo",
          showBlocks: true,
          showDecor: true,
          showCornerMarks: true,
          textInversion: true,
          layerImages: [],
          layerImageDepth: "back",
          layerImageFrequency: 0.6,
          enableTransitions: true,
          textureResolution: 1.5,
          postProcessEnabled: true,
          postProcessTextureCompression: false,
          postProcessGrain: 0.2,
          postProcessContrast: 0,
          postProcessRgbShift: 0,
          postProcessVignette: 0.85,
          postProcessLensDistortion: 0.3
        };
        DEFAULT_LUMIERE_TUNING = {
          render: { scale: "global", antialias: "global" },
          lightIntensity: 1,
          audioResponse: 1,
          fogDensity: 1,
          darkField: 0.75,
          moteAmount: 1,
          bloom: 1,
          textBloom: 1,
          unlitOpacity: 0.22,
          windowNeighbors: 2,
          decay: 1,
          echo: 1,
          fogOctaves: 5,
          lineArt: true,
          frontBokeh: true,
          trails: true,
          hideTrails: false,
          seamlessTransitions: true,
          overlayFrame: true,
          textOnly: false,
          keywordColors: true,
          themeIcons: true,
          themeColorMix: 0.3,
          renderQuality: "full"
        };
        DEFAULT_DIORAMA_GEOMETRY_VISIBILITY = {
          enabled: true,
          mode: "clouds",
          strands: true,
          blobs: true,
          ribbons: true,
          rings: true
        };
        DIORAMA_PARTICLE_DENSITY_MIN = 96;
        DIORAMA_PARTICLE_DENSITY_MAX = 1536;
        DIORAMA_PARTICLE_DENSITY_STEP = 24;
        DIORAMA_MOTE_CIRCUMFERENCE_MIN = 4;
        DIORAMA_MOTE_CIRCUMFERENCE_MAX = 48;
        DIORAMA_MOTE_CIRCUMFERENCE_STEP = 2;
        DIORAMA_MOTE_RADIAL_MIN = 1;
        DIORAMA_MOTE_RADIAL_MAX = 4;
        DIORAMA_MOTE_RADIAL_STEP = 1;
        DIORAMA_PARTICLE_SCALE_MIN = 0.65;
        DIORAMA_PARTICLE_SCALE_MAX = 1.6;
        DIORAMA_PARTICLE_SIZE_MIN = DIORAMA_PARTICLE_SCALE_MIN;
        DIORAMA_PARTICLE_SIZE_MAX = DIORAMA_PARTICLE_SCALE_MAX;
        DIORAMA_PARTICLE_GLOW_INTENSITY_MIN = 0.1;
        DIORAMA_PARTICLE_GLOW_INTENSITY_MAX = 1.5;
        DEFAULT_DIORAMA_TUNING = {
          render: { scale: "global", antialias: "global" },
          cameraSpeed: 1,
          motionAmount: 1,
          audioReactivity: 1,
          geometryVisibility: DEFAULT_DIORAMA_GEOMETRY_VISIBILITY,
          particleDensity: 576,
          particleScale: 1,
          particleGlowEnabled: true,
          particleGlowIntensity: 0.65,
          showParticles: true,
          backgroundParticleCircumference: 28,
          backgroundParticleRadial: 2,
          glowEnabled: true,
          glowIntensity: 1,
          soulEnabled: true,
          soulIntensity: 1,
          soulActiveEnabled: false,
          gradientEnabled: false,
          gradientIntensity: 1,
          keywordColoringEnabled: true
        };
        MONET_CHROME_VISIBILITIES = ["auto", "always", "hidden"];
        DEFAULT_MONET_BACKGROUND_TUNING = {
          backgroundSource: "cover-derived",
          backgroundLayout: "full-overlay",
          backgroundBlurPx: 6,
          backgroundOverlayOpacity: 0.74,
          backgroundGrayscale: 0,
          backgroundSaturation: 1.05,
          backgroundWash: 0.34,
          backgroundHalfPaneOffsetX: 0,
          backgroundWashColorMode: "theme",
          backgroundWashCustomColor: "#8fb7ff",
          backgroundDriftEnabled: true,
          backgroundDriftStrength: 0.5,
          backgroundStreaksEnabled: true
        };
        DEFAULT_NOMAND_BACKGROUND_TUNING = {
          imageSource: "cover-derived",
          effect: "dithering",
          ditheringType: "8x8",
          size: 3,
          colorSteps: 4,
          originalColors: false,
          inverted: false,
          flutedGlassSize: 0.5,
          flutedGlassDistortion: 0.5,
          flutedGlassBlur: 0.08,
          paperTextureContrast: 0.32,
          paperTextureRoughness: 0.42,
          paperTextureFiber: 0.3,
          halftoneDotsSize: 0.5,
          halftoneDotsRadius: 1.25,
          halftoneDotsContrast: 0.4,
          halftoneDotsOriginalColors: false,
          halftoneDotsInverted: false,
          lensDistortionSpread: 0.45,
          lensDistortionBulge: 0.3,
          lensDistortionDispersion: 0.65,
          asciiScale: 2.5,
          asciiMotion: 0.1,
          asciiOriginalColors: true,
          asciiInverted: false,
          overlayEnabled: true,
          overlayOpacity: 0.35
        };
        DEFAULT_LATENT_BACKGROUND_TUNING = {
          displayMode: "both",
          colorSource: "cover-theme",
          dynamicOnlyInPlayer: true,
          enhancedBeatResponse: true,
          ditheringSpeed: 0.1,
          ditheringAudioSpeed: 1.2,
          ditheringSize: 2.5,
          ditheringOpacity: 0.55,
          meshSpeed: 0.3,
          meshAudioSpeed: 2,
          meshDistortion: 0.8,
          meshSwirl: 0.1,
          overlayEnabled: true,
          overlayOpacity: 0.35
        };
        DEFAULT_SORA_BACKGROUND_TUNING = {
          blank: false
        };
        DEFAULT_MONET_TUNING = {
          render: { scale: "global", antialias: "global" },
          keywordColoringEnabled: true,
          showDescription: true,
          descriptionVisibility: "auto",
          showAudioVisualization: true,
          audioStyle: "bar",
          fontScale: 1.2,
          portraitSource: "cover",
          portraitOffsetX: 0,
          portraitStyle: "square",
          showPortraitDragHanger: true,
          portraitHangerVisibility: "auto",
          mirrorLayout: false,
          customDescription: ""
        };
      }
    });

    // folia/src/components/visualizer/tuningDefinition.ts
    var modNumber, MOD_SWITCH, modChoice, numberWithin, defineVisualizerTuning, defineBackgroundTuning;
    var init_tuningDefinition = __esm({
      "folia/src/components/visualizer/tuningDefinition.ts"() {
        modNumber = (min, max, step) => step === void 0 ? { type: "number", min, max } : { type: "number", min, max, step };
        MOD_SWITCH = { type: "boolean" };
        modChoice = (options) => ({ type: "choice", options });
        numberWithin = (value, fallback, min, max) => typeof value === "number" && Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback;
        defineVisualizerTuning = (definition) => ({
          ...definition,
          read: (bundle) => bundle?.[definition.mode] ?? definition.defaults
        });
        defineBackgroundTuning = (definition) => definition;
      }
    });

    // src/client/vendor/react-shim.js
    var BaseReact, React, react_shim_default, Children, createElement, cloneElement, isValidElement, createContext, forwardRef, memo, Component, Fragment, StrictMode, Activity, useState, useReducer, useEffect, useLayoutEffect, useInsertionEffect, useRef, useMemo, useCallback, useContext, useId, useImperativeHandle, useDebugValue, useSyncExternalStore, useTransition, useDeferredValue, startTransition, useOptimistic, use, createRef, Suspense, lazy, PureComponent, version;
    var init_react_shim = __esm({
      "src/client/vendor/react-shim.js"() {
        BaseReact = globalThis.__MP_REACT__ || {};
        React = typeof BaseReact.memo === "function" && typeof BaseReact.forwardRef === "function" ? BaseReact : Object.assign({}, BaseReact, {
          memo: typeof BaseReact.memo === "function" ? BaseReact.memo : (component) => component,
          forwardRef: typeof BaseReact.forwardRef === "function" ? BaseReact.forwardRef : (render) => render,
          createContext: typeof BaseReact.createContext === "function" ? BaseReact.createContext : (value) => ({ Provider: (props) => props.children, Consumer: () => null, _currentValue: value }),
          useContext: typeof BaseReact.useContext === "function" ? BaseReact.useContext : () => null,
          lazy: typeof BaseReact.lazy === "function" ? BaseReact.lazy : () => () => null,
          Suspense: BaseReact.Suspense || ((props) => props && props.children || null)
        });
        react_shim_default = React;
        Children = React.Children;
        createElement = React.createElement;
        cloneElement = React.cloneElement;
        isValidElement = React.isValidElement;
        createContext = React.createContext;
        forwardRef = React.forwardRef;
        memo = React.memo;
        Component = React.Component;
        Fragment = React.Fragment;
        StrictMode = React.StrictMode;
        Activity = React.Activity;
        useState = React.useState;
        useReducer = React.useReducer;
        useEffect = React.useEffect;
        useLayoutEffect = React.useLayoutEffect || React.useEffect;
        useInsertionEffect = React.useInsertionEffect || React.useLayoutEffect || React.useEffect;
        useRef = React.useRef;
        useMemo = React.useMemo;
        useCallback = React.useCallback;
        useContext = React.useContext;
        useId = React.useId || (() => "");
        useImperativeHandle = React.useImperativeHandle;
        useDebugValue = React.useDebugValue || (() => void 0);
        useSyncExternalStore = React.useSyncExternalStore || (() => void 0);
        useTransition = React.useTransition || (() => [false, (run) => run()]);
        useDeferredValue = React.useDeferredValue || ((value) => value);
        startTransition = React.startTransition || ((run) => run());
        useOptimistic = React.useOptimistic || ((value) => value);
        use = React.use;
        createRef = React.createRef;
        Suspense = React.Suspense;
        lazy = React.lazy;
        PureComponent = React.PureComponent;
        version = React.version;
      }
    });

    // folia/src/utils/lyricRenderQuality.ts
    var LYRIC_RENDER_SCALES, DEFAULT_LYRIC_RENDER_OVERRIDE, isLyricRenderScale, normalizeLyricRenderOverride;
    var init_lyricRenderQuality = __esm({
      "folia/src/utils/lyricRenderQuality.ts"() {
        LYRIC_RENDER_SCALES = [0.5, 0.75, 1, 1.5, 2];
        DEFAULT_LYRIC_RENDER_OVERRIDE = { scale: "global", antialias: "global" };
        isLyricRenderScale = (value) => LYRIC_RENDER_SCALES.includes(value);
        normalizeLyricRenderOverride = (raw) => {
          const input = raw && typeof raw === "object" ? raw : {};
          return {
            scale: isLyricRenderScale(input.scale) ? input.scale : "global",
            antialias: input.antialias === "on" || input.antialias === "off" ? input.antialias : "global"
          };
        };
      }
    });

    // folia/src/components/visualizer/cadenza/tuning.ts
    var tuning_exports = {};
    __export(tuning_exports, {
      default: () => tuning_default4
    });
    var tuning_default4;
    var init_tuning = __esm({
      "folia/src/components/visualizer/cadenza/tuning.ts"() {
        init_types();
        init_lyricRenderQuality();
        init_tuningDefinition();
        tuning_default4 = defineVisualizerTuning({
          mode: "cadenza",
          defaults: DEFAULT_CADENZA_TUNING,
          settingsKey: "cadenzaTuning",
          settingsSetterKey: "handleSetCadenzaTuning",
          settingsResetterKey: "handleResetCadenzaTuning",
          storage: {
            key: "cadenza_tuning",
            // The style was once spelled "cadenze".
            olderKeys: ["cadenze_tuning"],
            // The beam is gone from the style: whatever was stored or is asked for, it stays 0.
            // 分辨率覆盖（#929）：旧存档没有 render 就是全跟随全局，不认识的值回退。
            // 手写笔画：旧存档没有这一项就是关；只认布尔
            read: (stored) => ({ ...DEFAULT_CADENZA_TUNING, ...stored, beamIntensity: 0, render: normalizeLyricRenderOverride(stored.render), handwriting: stored.handwriting === true }),
            merge: (held2, patch) => ({
              ...held2,
              ...patch,
              beamIntensity: 0,
              render: normalizeLyricRenderOverride(patch.render ?? held2.render),
              handwriting: typeof patch.handwriting === "boolean" ? patch.handwriting : held2.handwriting === true
            }),
            resetNotice: "notifications.cadenzaReset",
            // 面板上只有「渲染」一组：「默认」只把它还原，fontScale 这些面板上没有的（只能靠导入得到）留着。
            // 面板上后来多了手写笔画开关，「默认」也把它还原。
            reset: (held2, defaults4) => ({ ...held2, render: defaults4.render, handwriting: defaults4.handwriting })
          },
          apply: (props, tuning) => ({ ...props, cadenzaTuning: tuning })
        });
      }
    });

    // folia/src/i18n/config.ts
    var i18n, config_default;
    var init_config = __esm({
      "folia/src/i18n/config.ts"() {
        i18n = {
          language: "zh",
          t: (key, fallback) => typeof fallback === "string" ? fallback : key,
          changeLanguage: async () => void 0
        };
        config_default = i18n;
      }
    });

    // folia/src/stores/useStatusMessageStore.ts
    var setStatusMessage;
    var init_useStatusMessageStore = __esm({
      "folia/src/stores/useStatusMessageStore.ts"() {
        setStatusMessage = (_message) => void 0;
      }
    });

    // folia/src/stores/useVisualizerAssetStore.ts
    var STATE, useVisualizerAssetStore;
    var init_useVisualizerAssetStore = __esm({
      "folia/src/stores/useVisualizerAssetStore.ts"() {
        STATE = {
          cappellaAvatars: [],
          cappellaEmoji: [],
          cappellaEmojiPack: null,
          cappellaCustomAvatarImages: [],
          cappellaCustomEmojiImages: [],
          isLoadingCappellaCustomAvatarPack: false,
          isLoadingCappellaCustomEmojiPack: false,
          monetPortraitImage: null,
          isLoadingMonetPortraitImage: false,
          storedMonetPortraitImage: null,
          temperaLayerImageAssets: []
        };
        useVisualizerAssetStore = (selector) => {
          const hostState = typeof window !== "undefined" ? window.__mpVisualizerAssets : null;
          const state2 = hostState ? { ...STATE, ...hostState } : STATE;
          if (typeof selector === "function") return selector(state2);
          return state2;
        };
        useVisualizerAssetStore.setState = (patch) => {
          Object.assign(STATE, patch);
        };
        useVisualizerAssetStore.getState = () => STATE;
      }
    });

    // src/folia-adapters/components/visualizer/cappella/customPacks.ts
    var cappellaPackActions;
    var init_customPacks = __esm({
      "src/folia-adapters/components/visualizer/cappella/customPacks.ts"() {
        cappellaPackActions = () => ({});
      }
    });

    // folia/src/components/visualizer/cappella/tuning.ts
    var tuning_exports2 = {};
    __export(tuning_exports2, {
      default: () => tuning_default5,
      resolveStoredCappellaTuning: () => resolveStoredCappellaTuning
    });
    var avatarSource, resolveStoredCappellaTuning, asksForMissingEmojiPack, tuning_default5;
    var init_tuning2 = __esm({
      "folia/src/components/visualizer/cappella/tuning.ts"() {
        init_config();
        init_useStatusMessageStore();
        init_useVisualizerAssetStore();
        init_types();
        init_tuningDefinition();
        init_customPacks();
        avatarSource = (source) => source === "builtin" || source === "color" || source === "cover" || source === "custom" ? source : DEFAULT_CAPPELLA_TUNING.avatarSource;
        resolveStoredCappellaTuning = (parsed) => ({
          showEmoMessages: parsed.showEmoMessages ?? DEFAULT_CAPPELLA_TUNING.showEmoMessages,
          emojiPackSource: parsed.emojiPackSource === "custom" ? "custom" : "builtin",
          avatarSource: avatarSource(parsed.avatarSource)
        });
        asksForMissingEmojiPack = (patch) => patch.emojiPackSource === "custom" && useVisualizerAssetStore.getState().storedCappellaEmojiPack.length === 0;
        tuning_default5 = defineVisualizerTuning({
          mode: "cappella",
          defaults: DEFAULT_CAPPELLA_TUNING,
          // What mods may read and write (folium.visualizer.setTuning): the panel's own controls, without what the picture costs.
          modKeys: {
            showEmoMessages: MOD_SWITCH,
            // 'custom' needs a picture the listener uploaded: left to the listener.
            avatarSource: modChoice(["cover", "builtin", "color"])
          },
          settingsKey: "cappellaTuning",
          settingsSetterKey: "handleSetCappellaTuning",
          settingsResetterKey: "handleResetCappellaTuning",
          storage: {
            key: "cappella_tuning",
            read: resolveStoredCappellaTuning,
            merge: (held2, patch) => ({
              showEmoMessages: patch.showEmoMessages ?? held2.showEmoMessages,
              emojiPackSource: asksForMissingEmojiPack(patch) ? "builtin" : patch.emojiPackSource ?? held2.emojiPackSource,
              avatarSource: avatarSource(patch.avatarSource ?? held2.avatarSource)
            }),
            onChange: (patch) => {
              if (asksForMissingEmojiPack(patch)) {
                setStatusMessage({ type: "info", text: config_default.t("notifications.uploadEmojiFirst") });
              }
            },
            resetNotice: "notifications.cappellaReset",
            actions: cappellaPackActions
          },
          apply: (props, tuning) => ({ ...props, cappellaTuning: tuning })
        });
      }
    });

    // folia/src/components/visualizer/claddagh/tuning.ts
    var tuning_exports3 = {};
    __export(tuning_exports3, {
      CLADDAGH_POSITION_LIMIT_PERCENT: () => CLADDAGH_POSITION_LIMIT_PERCENT,
      default: () => tuning_default6
    });
    var inRange2, focusScaleRatio, radiusScale, ellipseTiltDeg, letterSpacingOffset, CLADDAGH_POSITION_LIMIT_PERCENT, position, translationScale, resolve, tuning_default6;
    var init_tuning3 = __esm({
      "folia/src/components/visualizer/claddagh/tuning.ts"() {
        init_types();
        init_tuningDefinition();
        inRange2 = (min, max) => (value, fallback) => {
          const parsed = typeof value === "number" ? value : parseFloat(value);
          return Number.isFinite(parsed) ? Math.min(max, Math.max(min, parsed)) : fallback;
        };
        focusScaleRatio = inRange2(0, 1.5);
        radiusScale = inRange2(0.5, 1.5);
        ellipseTiltDeg = inRange2(0, 60);
        letterSpacingOffset = inRange2(-5, 20);
        CLADDAGH_POSITION_LIMIT_PERCENT = 40;
        position = inRange2(-CLADDAGH_POSITION_LIMIT_PERCENT, CLADDAGH_POSITION_LIMIT_PERCENT);
        translationScale = inRange2(0.5, 2);
        resolve = (values, base) => ({
          focusScaleRatio: focusScaleRatio(values.focusScaleRatio ?? base.focusScaleRatio, base.focusScaleRatio),
          radiusScale: radiusScale(values.radiusScale ?? base.radiusScale, base.radiusScale),
          ellipseTiltDeg: ellipseTiltDeg(values.ellipseTiltDeg ?? base.ellipseTiltDeg, base.ellipseTiltDeg),
          showAxisLine: typeof values.showAxisLine === "boolean" ? values.showAxisLine : base.showAxisLine,
          letterSpacingOffset: letterSpacingOffset(values.letterSpacingOffset ?? base.letterSpacingOffset, base.letterSpacingOffset),
          // 旧存档没有下面几项：圆环在正中，不显示翻译。
          positionX: position(values.positionX ?? base.positionX, base.positionX ?? 0),
          positionY: position(values.positionY ?? base.positionY, base.positionY ?? 0),
          showTranslation: typeof values.showTranslation === "boolean" ? values.showTranslation : base.showTranslation ?? false,
          translationScale: translationScale(values.translationScale ?? base.translationScale, base.translationScale ?? 1),
          translationLetterSpacingOffset: letterSpacingOffset(
            values.translationLetterSpacingOffset ?? base.translationLetterSpacingOffset,
            base.translationLetterSpacingOffset ?? 0
          )
        });
        tuning_default6 = defineVisualizerTuning({
          mode: "claddagh",
          defaults: DEFAULT_CLADDAGH_TUNING,
          // What mods may read and write (folium.visualizer.setTuning): the panel's own controls, without what the picture costs.
          modKeys: {
            focusScaleRatio: modNumber(0, 1.5),
            radiusScale: modNumber(0.5, 1.5),
            ellipseTiltDeg: modNumber(0, 60),
            showAxisLine: MOD_SWITCH,
            letterSpacingOffset: modNumber(-5, 20),
            positionX: modNumber(-CLADDAGH_POSITION_LIMIT_PERCENT, CLADDAGH_POSITION_LIMIT_PERCENT),
            positionY: modNumber(-CLADDAGH_POSITION_LIMIT_PERCENT, CLADDAGH_POSITION_LIMIT_PERCENT),
            showTranslation: MOD_SWITCH,
            translationScale: modNumber(0.5, 2),
            translationLetterSpacingOffset: modNumber(-5, 20)
          },
          settingsKey: "claddaghTuning",
          settingsSetterKey: "handleSetCladdaghTuning",
          settingsResetterKey: "handleResetCladdaghTuning",
          storage: {
            key: "claddagh_tuning",
            read: (stored) => resolve(stored, DEFAULT_CLADDAGH_TUNING),
            merge: (held2, patch) => resolve(patch, held2),
            resetNotice: "notifications.claddaghReset"
          },
          apply: (props, tuning) => ({ ...props, claddaghTuning: tuning })
        });
      }
    });

    // folia/src/components/visualizer/classic/tuning.ts
    var tuning_exports4 = {};
    __export(tuning_exports4, {
      default: () => tuning_default7
    });
    var zeroToTwo, DEFAULT_WORD_SPACING, tuning_default7;
    var init_tuning4 = __esm({
      "folia/src/components/visualizer/classic/tuning.ts"() {
        init_types();
        init_tuningDefinition();
        zeroToTwo = (value, fallback) => Number.isFinite(value) ? Math.min(2, Math.max(0, value)) : fallback;
        DEFAULT_WORD_SPACING = DEFAULT_CLASSIC_TUNING.wordSpacing ?? 0.7;
        tuning_default7 = defineVisualizerTuning({
          mode: "classic",
          defaults: DEFAULT_CLASSIC_TUNING,
          // What mods may read and write (folium.visualizer.setTuning): the panel's own controls, without what the picture costs.
          modKeys: {
            enableWordRotation: MOD_SWITCH,
            useLegacyLayout: MOD_SWITCH,
            breathingFloatMultiplier: modNumber(0, 2),
            wordSpacing: modNumber(0, 2),
            avoidOverlap: MOD_SWITCH
          },
          settingsKey: "classicTuning",
          settingsSetterKey: "handleSetClassicTuning",
          settingsResetterKey: "handleResetClassicTuning",
          storage: {
            key: "classic_tuning",
            read: (stored) => ({
              enableWordRotation: stored.enableWordRotation ?? DEFAULT_CLASSIC_TUNING.enableWordRotation,
              breathingFloatMultiplier: zeroToTwo(
                stored.breathingFloatMultiplier ?? DEFAULT_CLASSIC_TUNING.breathingFloatMultiplier,
                DEFAULT_CLASSIC_TUNING.breathingFloatMultiplier
              ),
              useLegacyLayout: stored.useLegacyLayout ?? DEFAULT_CLASSIC_TUNING.useLegacyLayout,
              wordSpacing: zeroToTwo(stored.wordSpacing ?? DEFAULT_WORD_SPACING, DEFAULT_WORD_SPACING),
              avoidOverlap: stored.avoidOverlap ?? DEFAULT_CLASSIC_TUNING.avoidOverlap,
              // 手写笔画：旧存档没有这一项就是关；只认布尔
              handwriting: stored.handwriting === true
            }),
            merge: (held2, patch) => ({
              enableWordRotation: patch.enableWordRotation ?? held2.enableWordRotation,
              breathingFloatMultiplier: zeroToTwo(
                patch.breathingFloatMultiplier ?? held2.breathingFloatMultiplier,
                held2.breathingFloatMultiplier
              ),
              useLegacyLayout: patch.useLegacyLayout ?? held2.useLegacyLayout,
              wordSpacing: zeroToTwo(
                patch.wordSpacing ?? held2.wordSpacing ?? DEFAULT_WORD_SPACING,
                held2.wordSpacing ?? DEFAULT_WORD_SPACING
              ),
              avoidOverlap: patch.avoidOverlap ?? held2.avoidOverlap,
              handwriting: typeof patch.handwriting === "boolean" ? patch.handwriting : held2.handwriting === true
            }),
            resetNotice: "notifications.classicReset"
          },
          apply: (props, tuning) => ({ ...props, classicTuning: tuning })
        });
      }
    });

    // folia/src/components/visualizer/diorama/cameraPath.ts
    var DEG_TO_RAD;
    var init_cameraPath = __esm({
      "folia/src/components/visualizer/diorama/cameraPath.ts"() {
        init_types();
        DEG_TO_RAD = Math.PI / 180;
      }
    });

    // folia/src/components/visualizer/diorama/dioramaMoteField.ts
    var DIORAMA_MOTE_LINES_BEHIND, DIORAMA_MOTE_LINES_AHEAD, DIORAMA_MOTE_WINDOW_LINES, DIORAMA_MOTE_MAX_POINTS, resolveDioramaMoteCircumference, resolveDioramaMoteRadial;
    var init_dioramaMoteField = __esm({
      "folia/src/components/visualizer/diorama/dioramaMoteField.ts"() {
        init_types();
        init_cameraPath();
        DIORAMA_MOTE_LINES_BEHIND = 2;
        DIORAMA_MOTE_LINES_AHEAD = 5;
        DIORAMA_MOTE_WINDOW_LINES = DIORAMA_MOTE_LINES_BEHIND + DIORAMA_MOTE_LINES_AHEAD + 1;
        DIORAMA_MOTE_MAX_POINTS = DIORAMA_MOTE_WINDOW_LINES * DIORAMA_MOTE_CIRCUMFERENCE_MAX * DIORAMA_MOTE_RADIAL_MAX;
        resolveDioramaMoteCircumference = (requested) => Math.round(Math.min(
          DIORAMA_MOTE_CIRCUMFERENCE_MAX,
          Math.max(
            DIORAMA_MOTE_CIRCUMFERENCE_MIN,
            Number.isFinite(requested) ? requested : DEFAULT_DIORAMA_TUNING.backgroundParticleCircumference
          )
        ));
        resolveDioramaMoteRadial = (requested) => Math.round(Math.min(
          DIORAMA_MOTE_RADIAL_MAX,
          Math.max(
            DIORAMA_MOTE_RADIAL_MIN,
            Number.isFinite(requested) ? requested : DEFAULT_DIORAMA_TUNING.backgroundParticleRadial
          )
        ));
      }
    });

    // folia/src/components/visualizer/diorama/tuning.ts
    var tuning_exports5 = {};
    __export(tuning_exports5, {
      default: () => tuning_default8,
      resolveStoredDioramaTuning: () => resolveStoredDioramaTuning
    });
    var resolveStoredDioramaTuning, tuning_default8;
    var init_tuning5 = __esm({
      "folia/src/components/visualizer/diorama/tuning.ts"() {
        init_types();
        init_lyricRenderQuality();
        init_tuningDefinition();
        init_dioramaMoteField();
        resolveStoredDioramaTuning = (parsed) => ({
          cameraSpeed: Math.min(1.85, Math.max(0.55, parsed.cameraSpeed ?? DEFAULT_DIORAMA_TUNING.cameraSpeed)),
          motionAmount: Math.min(1.6, Math.max(0.4, parsed.motionAmount ?? DEFAULT_DIORAMA_TUNING.motionAmount)),
          audioReactivity: Math.min(1.5, Math.max(0, parsed.audioReactivity ?? DEFAULT_DIORAMA_TUNING.audioReactivity)),
          geometryVisibility: {
            enabled: parsed.geometryVisibility?.enabled ?? DEFAULT_DIORAMA_TUNING.geometryVisibility.enabled,
            mode: parsed.geometryVisibility?.mode ?? DEFAULT_DIORAMA_TUNING.geometryVisibility.mode,
            strands: parsed.geometryVisibility?.strands ?? DEFAULT_DIORAMA_TUNING.geometryVisibility.strands,
            blobs: parsed.geometryVisibility?.blobs ?? DEFAULT_DIORAMA_TUNING.geometryVisibility.blobs,
            ribbons: parsed.geometryVisibility?.ribbons ?? DEFAULT_DIORAMA_TUNING.geometryVisibility.ribbons,
            rings: parsed.geometryVisibility?.rings ?? DEFAULT_DIORAMA_TUNING.geometryVisibility.rings
          },
          particleDensity: Math.round(Math.min(
            DIORAMA_PARTICLE_DENSITY_MAX,
            Math.max(DIORAMA_PARTICLE_DENSITY_MIN, parsed.particleDensity ?? DEFAULT_DIORAMA_TUNING.particleDensity)
          )),
          particleScale: Math.min(
            DIORAMA_PARTICLE_SIZE_MAX,
            Math.max(DIORAMA_PARTICLE_SIZE_MIN, parsed.particleScale ?? DEFAULT_DIORAMA_TUNING.particleScale)
          ),
          particleGlowEnabled: parsed.particleGlowEnabled ?? DEFAULT_DIORAMA_TUNING.particleGlowEnabled,
          particleGlowIntensity: Math.min(
            DIORAMA_PARTICLE_GLOW_INTENSITY_MAX,
            Math.max(
              DIORAMA_PARTICLE_GLOW_INTENSITY_MIN,
              parsed.particleGlowIntensity ?? DEFAULT_DIORAMA_TUNING.particleGlowIntensity
            )
          ),
          showParticles: parsed.showParticles ?? DEFAULT_DIORAMA_TUNING.showParticles,
          backgroundParticleCircumference: resolveDioramaMoteCircumference(
            parsed.backgroundParticleCircumference ?? DEFAULT_DIORAMA_TUNING.backgroundParticleCircumference
          ),
          backgroundParticleRadial: resolveDioramaMoteRadial(
            parsed.backgroundParticleRadial ?? DEFAULT_DIORAMA_TUNING.backgroundParticleRadial
          ),
          glowEnabled: parsed.glowEnabled ?? DEFAULT_DIORAMA_TUNING.glowEnabled,
          glowIntensity: Math.min(1.5, Math.max(0.1, parsed.glowIntensity ?? DEFAULT_DIORAMA_TUNING.glowIntensity)),
          soulEnabled: parsed.soulEnabled ?? DEFAULT_DIORAMA_TUNING.soulEnabled,
          soulIntensity: Math.min(1.5, Math.max(0.1, parsed.soulIntensity ?? DEFAULT_DIORAMA_TUNING.soulIntensity)),
          soulActiveEnabled: parsed.soulActiveEnabled ?? DEFAULT_DIORAMA_TUNING.soulActiveEnabled,
          gradientEnabled: parsed.gradientEnabled ?? DEFAULT_DIORAMA_TUNING.gradientEnabled,
          gradientIntensity: Math.min(1.5, Math.max(0.1, parsed.gradientIntensity ?? DEFAULT_DIORAMA_TUNING.gradientIntensity)),
          keywordColoringEnabled: parsed.keywordColoringEnabled ?? DEFAULT_DIORAMA_TUNING.keywordColoringEnabled,
          // 分辨率 / 抗锯齿覆盖（#929）：旧存档没有这一项就是全跟随全局。
          render: normalizeLyricRenderOverride(parsed.render)
        });
        tuning_default8 = defineVisualizerTuning({
          mode: "diorama",
          defaults: DEFAULT_DIORAMA_TUNING,
          // What mods may read and write (folium.visualizer.setTuning): the panel's own controls, without what the picture costs.
          modKeys: {
            cameraSpeed: modNumber(0.55, 1.85),
            motionAmount: modNumber(0.4, 1.6),
            audioReactivity: modNumber(0, 1.5),
            particleDensity: modNumber(DIORAMA_PARTICLE_DENSITY_MIN, DIORAMA_PARTICLE_DENSITY_MAX, DIORAMA_PARTICLE_DENSITY_STEP),
            particleScale: modNumber(DIORAMA_PARTICLE_SIZE_MIN, DIORAMA_PARTICLE_SIZE_MAX),
            particleGlowEnabled: MOD_SWITCH,
            particleGlowIntensity: modNumber(DIORAMA_PARTICLE_GLOW_INTENSITY_MIN, DIORAMA_PARTICLE_GLOW_INTENSITY_MAX),
            showParticles: MOD_SWITCH,
            backgroundParticleCircumference: modNumber(DIORAMA_MOTE_CIRCUMFERENCE_MIN, DIORAMA_MOTE_CIRCUMFERENCE_MAX, DIORAMA_MOTE_CIRCUMFERENCE_STEP),
            backgroundParticleRadial: modNumber(DIORAMA_MOTE_RADIAL_MIN, DIORAMA_MOTE_RADIAL_MAX, DIORAMA_MOTE_RADIAL_STEP),
            glowEnabled: MOD_SWITCH,
            glowIntensity: modNumber(0.1, 1.5),
            soulEnabled: MOD_SWITCH,
            soulIntensity: modNumber(0.1, 1.5),
            soulActiveEnabled: MOD_SWITCH,
            gradientEnabled: MOD_SWITCH,
            gradientIntensity: modNumber(0.1, 1.5),
            keywordColoringEnabled: MOD_SWITCH
          },
          settingsKey: "dioramaTuning",
          settingsSetterKey: "handleSetDioramaTuning",
          settingsResetterKey: "handleResetDioramaTuning",
          storage: {
            key: "diorama_tuning",
            read: resolveStoredDioramaTuning,
            // A change may name some of the geometry's kinds only: the others stay as they are held.
            merge: (held2, patch) => resolveStoredDioramaTuning({
              ...held2,
              ...patch,
              geometryVisibility: patch.geometryVisibility ? { ...held2.geometryVisibility, ...patch.geometryVisibility } : held2.geometryVisibility
            }),
            resetNotice: "notifications.dioramaReset"
          },
          apply: (props, tuning) => ({ ...props, dioramaTuning: tuning })
        });
      }
    });

    // folia/src/components/visualizer/fume/tuning.ts
    var tuning_exports6 = {};
    __export(tuning_exports6, {
      default: () => tuning_default9
    });
    var inRange3, cameraSpeed, glowIntensity, backgroundObjectOpacity, heroScale, textHoldRatio, cameraTrackingMode, tuning_default9;
    var init_tuning6 = __esm({
      "folia/src/components/visualizer/fume/tuning.ts"() {
        init_types();
        init_lyricRenderQuality();
        init_tuningDefinition();
        inRange3 = (min, max) => (value, fallback) => Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback;
        cameraSpeed = inRange3(0.55, 1.85);
        glowIntensity = inRange3(0, 1.8);
        backgroundObjectOpacity = inRange3(0, 1);
        heroScale = inRange3(0.82, 1.32);
        textHoldRatio = inRange3(0, 1);
        cameraTrackingMode = (value) => value === "stepped" || value === "smooth" ? value : DEFAULT_FUME_TUNING.cameraTrackingMode;
        tuning_default9 = defineVisualizerTuning({
          mode: "fume",
          defaults: DEFAULT_FUME_TUNING,
          // What mods may read and write (folium.visualizer.setTuning): the panel's own controls, without what the picture costs.
          modKeys: {
            hidePrintSymbols: MOD_SWITCH,
            disableGeometricBackground: MOD_SWITCH,
            backgroundObjectOpacity: modNumber(0, 1),
            textHoldRatio: modNumber(0, 1),
            cameraSpeed: modNumber(0.55, 1.85),
            cameraTrackingMode: modChoice(["stepped", "smooth"]),
            glowIntensity: modNumber(0, 1.8),
            heroScale: modNumber(0.82, 1.32)
          },
          settingsKey: "fumeTuning",
          settingsSetterKey: "handleSetFumeTuning",
          settingsResetterKey: "handleResetFumeTuning",
          storage: {
            key: "fume_tuning",
            read: (stored) => {
              const migratedTextHoldRatio = stored.textHoldStyle === "dimmed" ? 0.5 : DEFAULT_FUME_TUNING.textHoldRatio;
              return {
                hidePrintSymbols: stored.hidePrintSymbols ?? DEFAULT_FUME_TUNING.hidePrintSymbols,
                disableGeometricBackground: stored.disableGeometricBackground ?? DEFAULT_FUME_TUNING.disableGeometricBackground,
                backgroundObjectOpacity: backgroundObjectOpacity(
                  stored.backgroundObjectOpacity ?? DEFAULT_FUME_TUNING.backgroundObjectOpacity,
                  DEFAULT_FUME_TUNING.backgroundObjectOpacity
                ),
                textHoldRatio: textHoldRatio(stored.textHoldRatio ?? migratedTextHoldRatio, DEFAULT_FUME_TUNING.textHoldRatio),
                cameraTrackingMode: cameraTrackingMode(stored.cameraTrackingMode),
                cameraSpeed: cameraSpeed(stored.cameraSpeed ?? DEFAULT_FUME_TUNING.cameraSpeed, DEFAULT_FUME_TUNING.cameraSpeed),
                glowIntensity: glowIntensity(stored.glowIntensity ?? DEFAULT_FUME_TUNING.glowIntensity, DEFAULT_FUME_TUNING.glowIntensity),
                heroScale: heroScale(stored.heroScale ?? DEFAULT_FUME_TUNING.heroScale, DEFAULT_FUME_TUNING.heroScale),
                // 分辨率覆盖（#929）：旧存档没有这一项就是全跟随全局。
                render: normalizeLyricRenderOverride(stored.render),
                // 手写笔画：旧存档没有这一项就是关；只认布尔
                handwriting: stored.handwriting === true
              };
            },
            merge: (held2, patch) => ({
              hidePrintSymbols: patch.hidePrintSymbols ?? held2.hidePrintSymbols,
              disableGeometricBackground: patch.disableGeometricBackground ?? held2.disableGeometricBackground,
              backgroundObjectOpacity: backgroundObjectOpacity(
                patch.backgroundObjectOpacity ?? held2.backgroundObjectOpacity,
                held2.backgroundObjectOpacity
              ),
              textHoldRatio: textHoldRatio(patch.textHoldRatio ?? held2.textHoldRatio, held2.textHoldRatio),
              cameraTrackingMode: cameraTrackingMode(patch.cameraTrackingMode ?? held2.cameraTrackingMode),
              cameraSpeed: cameraSpeed(patch.cameraSpeed ?? held2.cameraSpeed, held2.cameraSpeed),
              glowIntensity: glowIntensity(patch.glowIntensity ?? held2.glowIntensity, held2.glowIntensity),
              heroScale: heroScale(patch.heroScale ?? held2.heroScale, held2.heroScale),
              render: normalizeLyricRenderOverride(patch.render ?? held2.render),
              handwriting: typeof patch.handwriting === "boolean" ? patch.handwriting : held2.handwriting
            }),
            resetNotice: "notifications.fumeReset"
          },
          apply: (props, tuning) => ({ ...props, fumeTuning: tuning })
        });
      }
    });

    // folia/src/components/visualizer/pixi/pixiTextureBudget.ts
    var init_pixiTextureBudget = __esm({
      "folia/src/components/visualizer/pixi/pixiTextureBudget.ts"() {
      }
    });

    // folia/src/components/visualizer/hanabi/types.ts
    var DEFAULT_HANABI_TUNING;
    var init_types2 = __esm({
      "folia/src/components/visualizer/hanabi/types.ts"() {
        DEFAULT_HANABI_TUNING = {
          render: { scale: "global", antialias: "global" },
          colorMode: "mixed",
          sparkAmount: 1,
          ornamentAmount: 1,
          textMotion: 1,
          blockOpacity: 1,
          riseSpeed: 1,
          spin: 1,
          ambient: 1,
          glow: 1,
          bloom: 0.8,
          chorusBloom: 1.3,
          launches: true,
          overlayFrame: true,
          textOnly: false,
          sky: 0.85,
          collage: 1,
          renderQuality: "full"
        };
      }
    });

    // folia/src/components/visualizer/hanabi/hanabiTuning.ts
    var COLOR_MODES, RENDER_QUALITIES, normalizeHanabiTuning;
    var init_hanabiTuning = __esm({
      "folia/src/components/visualizer/hanabi/hanabiTuning.ts"() {
        init_lyricRenderQuality();
        init_pixiTextureBudget();
        init_tuningDefinition();
        init_types2();
        COLOR_MODES = ["theme", "vivid", "mixed"];
        RENDER_QUALITIES = ["full", "balanced", "low"];
        normalizeHanabiTuning = (raw) => {
          const input = { ...DEFAULT_HANABI_TUNING, ...raw && typeof raw === "object" ? raw : {} };
          const d = DEFAULT_HANABI_TUNING;
          return {
            render: normalizeLyricRenderOverride(input.render),
            colorMode: COLOR_MODES.includes(input.colorMode) ? input.colorMode : d.colorMode,
            sparkAmount: numberWithin(input.sparkAmount, d.sparkAmount, 0, 2),
            ornamentAmount: numberWithin(input.ornamentAmount, d.ornamentAmount, 0, 2),
            textMotion: numberWithin(input.textMotion, d.textMotion, 0, 2),
            blockOpacity: numberWithin(input.blockOpacity, d.blockOpacity, 0, 1),
            riseSpeed: numberWithin(input.riseSpeed, d.riseSpeed, 0, 2),
            spin: numberWithin(input.spin, d.spin, 0, 2),
            ambient: numberWithin(input.ambient, d.ambient, 0, 2),
            glow: numberWithin(input.glow, d.glow, 0, 2),
            bloom: numberWithin(input.bloom, d.bloom, 0, 2),
            chorusBloom: numberWithin(input.chorusBloom, d.chorusBloom, 0, 2),
            launches: input.launches !== false,
            overlayFrame: input.overlayFrame !== false,
            textOnly: input.textOnly === true,
            sky: numberWithin(input.sky, d.sky, 0, 1),
            collage: numberWithin(input.collage, d.collage, 0, 2),
            renderQuality: RENDER_QUALITIES.includes(input.renderQuality) ? input.renderQuality : d.renderQuality
          };
        };
      }
    });

    // folia/src/components/visualizer/hanabi/tuning.ts
    var tuning_exports7 = {};
    __export(tuning_exports7, {
      default: () => tuning_default10
    });
    var tuning_default10;
    var init_tuning7 = __esm({
      "folia/src/components/visualizer/hanabi/tuning.ts"() {
        init_tuningDefinition();
        init_hanabiTuning();
        init_types2();
        tuning_default10 = defineVisualizerTuning({
          mode: "hanabi",
          defaults: DEFAULT_HANABI_TUNING,
          // What mods may read and write (folium.visualizer.setTuning): the panel's own controls, without what the picture costs.
          modKeys: {
            colorMode: modChoice(["theme", "vivid", "mixed"]),
            sparkAmount: modNumber(0, 2),
            ornamentAmount: modNumber(0, 2),
            textMotion: modNumber(0, 2),
            blockOpacity: modNumber(0, 1),
            riseSpeed: modNumber(0, 2),
            spin: modNumber(0, 2),
            ambient: modNumber(0, 2),
            glow: modNumber(0, 2),
            bloom: modNumber(0, 2),
            chorusBloom: modNumber(0, 2),
            launches: MOD_SWITCH,
            overlayFrame: MOD_SWITCH,
            textOnly: MOD_SWITCH,
            sky: modNumber(0, 1),
            collage: modNumber(0, 2)
          },
          settingsKey: "hanabiTuning",
          settingsSetterKey: "handleSetHanabiTuning",
          settingsResetterKey: "handleResetHanabiTuning",
          storage: {
            key: "hanabi_tuning",
            read: normalizeHanabiTuning,
            // Merge then normalize: the same clamp runs for slider drags, imports, sync and Folium.
            merge: (held2, patch) => normalizeHanabiTuning({ ...held2, ...patch }),
            resetNotice: "notifications.hanabiReset"
          }
        });
      }
    });

    // folia/src/utils/lumiereTuning.ts
    var clampNumber, pickBoolean, RENDER_QUALITIES2, normalizeLumiereTuning;
    var init_lumiereTuning = __esm({
      "folia/src/utils/lumiereTuning.ts"() {
        init_types();
        init_lyricRenderQuality();
        clampNumber = (value, fallback, min, max) => typeof value === "number" && Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback;
        pickBoolean = (value, fallback) => typeof value === "boolean" ? value : fallback;
        RENDER_QUALITIES2 = ["full", "balanced", "low"];
        normalizeLumiereTuning = (value) => {
          const raw = value && typeof value === "object" ? value : {};
          const d = DEFAULT_LUMIERE_TUNING;
          const fogOctaves = clampNumber(raw.fogOctaves, d.fogOctaves, 2, 6);
          return {
            // 分辨率与抗锯齿的覆盖（#929）：旧存档没有这一项就是全跟随全局。
            render: normalizeLyricRenderOverride(raw.render),
            lightIntensity: clampNumber(raw.lightIntensity, d.lightIntensity, 0.3, 2),
            audioResponse: clampNumber(raw.audioResponse, d.audioResponse, 0, 2),
            fogDensity: clampNumber(raw.fogDensity, d.fogDensity, 0, 2),
            darkField: clampNumber(raw.darkField, d.darkField, 0, 1),
            moteAmount: clampNumber(raw.moteAmount, d.moteAmount, 0, 2),
            bloom: clampNumber(raw.bloom, d.bloom, 0, 2),
            textBloom: clampNumber(raw.textBloom, d.textBloom, 0, 2),
            unlitOpacity: clampNumber(raw.unlitOpacity, d.unlitOpacity, 0.05, 0.6),
            windowNeighbors: raw.windowNeighbors === 1 || raw.windowNeighbors === 2 ? raw.windowNeighbors : d.windowNeighbors,
            decay: clampNumber(raw.decay, d.decay, 0, 2),
            echo: clampNumber(raw.echo, d.echo, 0, 2),
            fogOctaves: Math.round(fogOctaves),
            lineArt: pickBoolean(raw.lineArt, d.lineArt),
            frontBokeh: pickBoolean(raw.frontBokeh, d.frontBokeh),
            trails: pickBoolean(raw.trails, d.trails),
            hideTrails: pickBoolean(raw.hideTrails, d.hideTrails),
            seamlessTransitions: pickBoolean(raw.seamlessTransitions, d.seamlessTransitions),
            overlayFrame: pickBoolean(raw.overlayFrame, d.overlayFrame),
            textOnly: pickBoolean(raw.textOnly, d.textOnly),
            keywordColors: pickBoolean(raw.keywordColors, d.keywordColors),
            themeIcons: pickBoolean(raw.themeIcons, d.themeIcons),
            themeColorMix: clampNumber(raw.themeColorMix, d.themeColorMix, 0, 1),
            renderQuality: RENDER_QUALITIES2.includes(raw.renderQuality) ? raw.renderQuality : d.renderQuality
          };
        };
      }
    });

    // folia/src/components/visualizer/lumiere/tuning.ts
    var tuning_exports8 = {};
    __export(tuning_exports8, {
      default: () => tuning_default11
    });
    var tuning_default11;
    var init_tuning8 = __esm({
      "folia/src/components/visualizer/lumiere/tuning.ts"() {
        init_types();
        init_lumiereTuning();
        init_tuningDefinition();
        tuning_default11 = defineVisualizerTuning({
          mode: "lumiere",
          defaults: DEFAULT_LUMIERE_TUNING,
          // What mods may read and write (folium.visualizer.setTuning): the panel's own controls, without what the picture costs.
          modKeys: {
            lightIntensity: modNumber(0.3, 2),
            audioResponse: modNumber(0, 2),
            fogDensity: modNumber(0, 2),
            darkField: modNumber(0, 1),
            moteAmount: modNumber(0, 2),
            bloom: modNumber(0, 2),
            textBloom: modNumber(0, 2),
            unlitOpacity: modNumber(0.05, 0.6),
            windowNeighbors: modNumber(1, 2, 1),
            decay: modNumber(0, 2),
            echo: modNumber(0, 2),
            lineArt: MOD_SWITCH,
            frontBokeh: MOD_SWITCH,
            trails: MOD_SWITCH,
            hideTrails: MOD_SWITCH,
            seamlessTransitions: MOD_SWITCH,
            overlayFrame: MOD_SWITCH,
            textOnly: MOD_SWITCH,
            keywordColors: MOD_SWITCH,
            themeIcons: MOD_SWITCH,
            themeColorMix: modNumber(0, 1)
          },
          settingsKey: "lumiereTuning",
          settingsSetterKey: "handleSetLumiereTuning",
          settingsResetterKey: "handleResetLumiereTuning",
          storage: {
            key: "lumiere_tuning",
            read: normalizeLumiereTuning,
            // Merge then normalize: the same clamp runs for slider drags, imports, sync and Folium.
            merge: (held2, patch) => normalizeLumiereTuning({ ...held2, ...patch }),
            resetNotice: "notifications.lumiereReset"
          },
          apply: (props, tuning) => ({ ...props, lumiereTuning: tuning })
        });
      }
    });

    // folia/src/components/visualizer/visualizerSeedHash.ts
    var init_visualizerSeedHash = __esm({
      "folia/src/components/visualizer/visualizerSeedHash.ts"() {
      }
    });

    // folia/src/components/visualizer/machi/types.ts
    var MACHI_SCENE_IDS, MACHI_TIMES_OF_DAY, MACHI_WEATHERS, MACHI_CAMERA_MODES, MACHI_FOCUS_MODES, MACHI_VIEW_LIMITS, MACHI_DOF_LIMITS, MACHI_MOTION_SPEED_LIMITS, MACHI_RENDER_SCALES, MACHI_ANTIALIAS_MODES, MACHI_FOLLOW_GLOBAL, MACHI_DETAIL_LEVELS, MACHI_QUALITY_REVISION, MACHI_QUALITY_PRESETS, DEFAULT_MACHI_QUALITY, DEFAULT_MACHI_VIEW, DEFAULT_MACHI_VIEWS, DEFAULT_MACHI_TUNING;
    var init_types3 = __esm({
      "folia/src/components/visualizer/machi/types.ts"() {
        MACHI_SCENE_IDS = ["konbini", "station", "kowloon"];
        MACHI_TIMES_OF_DAY = ["auto", "day", "dusk", "night"];
        MACHI_WEATHERS = ["auto", "clear", "rain", "snow", "fog"];
        MACHI_CAMERA_MODES = ["default", "custom"];
        MACHI_FOCUS_MODES = ["center", "lyrics", "manual"];
        MACHI_VIEW_LIMITS = {
          azimuth: { min: -75, max: 75 },
          elevation: { min: -12, max: 40 },
          zoom: { min: 0.5, max: 2.8 },
          panX: { min: -5, max: 5 },
          panZ: { min: -5, max: 5 }
        };
        MACHI_DOF_LIMITS = {
          aperture: { min: 1.4, max: 16 },
          dof: { min: 0, max: 2 },
          dofRange: { min: 0.3, max: 3 },
          tiltShift: { min: 0, max: 1 },
          focusOffset: { min: -10, max: 10 }
        };
        MACHI_MOTION_SPEED_LIMITS = { min: 0.25, max: 3 };
        MACHI_RENDER_SCALES = [1, 0.75, 0.5];
        MACHI_ANTIALIAS_MODES = ["off", "fxaa", "smaa", "ssaa"];
        MACHI_FOLLOW_GLOBAL = "global";
        MACHI_DETAIL_LEVELS = ["off", "low", "high"];
        MACHI_QUALITY_REVISION = 2;
        MACHI_QUALITY_PRESETS = {
          high: { renderScale: MACHI_FOLLOW_GLOBAL, antialias: MACHI_FOLLOW_GLOBAL, shadows: "high", reflections: "high", glow: true },
          balanced: { renderScale: MACHI_FOLLOW_GLOBAL, antialias: "fxaa", shadows: "low", reflections: "low", glow: true },
          low: { renderScale: 0.75, antialias: "off", shadows: "off", reflections: "off", glow: false }
        };
        DEFAULT_MACHI_QUALITY = { ...MACHI_QUALITY_PRESETS.high, adaptive: true, revision: MACHI_QUALITY_REVISION };
        DEFAULT_MACHI_VIEW = { azimuth: 0, elevation: 0, zoom: 1, panX: 0, panZ: 0 };
        DEFAULT_MACHI_VIEWS = {
          konbini: DEFAULT_MACHI_VIEW,
          station: DEFAULT_MACHI_VIEW,
          kowloon: DEFAULT_MACHI_VIEW
        };
        DEFAULT_MACHI_TUNING = {
          scene: "auto",
          timeOfDay: "auto",
          weather: "auto",
          camera: "default",
          views: DEFAULT_MACHI_VIEWS,
          motion: false,
          motionSpeed: 1,
          aperture: 8,
          dof: 1,
          dofRange: 1,
          tiltShift: 0.3,
          focus: "center",
          focusOffset: 0,
          simulatedBeat: true,
          quality: DEFAULT_MACHI_QUALITY
        };
      }
    });

    // folia/src/components/visualizer/machi/machiTuning.ts
    var SCENE_CHOICES, normalizeMachiView, normalizeMachiViews, normalizeMachiQuality, normalizeMachiTuning;
    var init_machiTuning = __esm({
      "folia/src/components/visualizer/machi/machiTuning.ts"() {
        init_tuningDefinition();
        init_visualizerSeedHash();
        init_types3();
        SCENE_CHOICES = ["auto", ...MACHI_SCENE_IDS];
        normalizeMachiView = (raw) => {
          const input = raw && typeof raw === "object" ? raw : {};
          const field = (key) => numberWithin(input[key], DEFAULT_MACHI_VIEW[key], MACHI_VIEW_LIMITS[key].min, MACHI_VIEW_LIMITS[key].max);
          return { azimuth: field("azimuth"), elevation: field("elevation"), zoom: field("zoom"), panX: field("panX"), panZ: field("panZ") };
        };
        normalizeMachiViews = (raw, legacy) => {
          const input = raw && typeof raw === "object" ? raw : null;
          if (!input && legacy === void 0) return DEFAULT_MACHI_VIEWS;
          return Object.fromEntries(MACHI_SCENE_IDS.map((id) => [id, normalizeMachiView(input ? input[id] : legacy)]));
        };
        normalizeMachiQuality = (raw) => {
          const input = raw && typeof raw === "object" ? raw : {};
          const d = DEFAULT_MACHI_QUALITY;
          const pick = (choices, value, fallback) => choices.includes(value) ? value : fallback;
          const legacy = input.revision !== MACHI_QUALITY_REVISION;
          return {
            renderScale: legacy && input.renderScale === 1 ? MACHI_FOLLOW_GLOBAL : pick([MACHI_FOLLOW_GLOBAL, ...MACHI_RENDER_SCALES], input.renderScale, d.renderScale),
            antialias: legacy && input.antialias === "smaa" ? MACHI_FOLLOW_GLOBAL : pick([MACHI_FOLLOW_GLOBAL, ...MACHI_ANTIALIAS_MODES], input.antialias, d.antialias),
            shadows: pick(MACHI_DETAIL_LEVELS, input.shadows, d.shadows),
            reflections: pick(MACHI_DETAIL_LEVELS, input.reflections, d.reflections),
            glow: typeof input.glow === "boolean" ? input.glow : d.glow,
            adaptive: typeof input.adaptive === "boolean" ? input.adaptive : d.adaptive,
            revision: MACHI_QUALITY_REVISION
          };
        };
        normalizeMachiTuning = (raw) => {
          const stored = raw && typeof raw === "object" ? raw : {};
          const input = { ...DEFAULT_MACHI_TUNING, ...stored };
          const d = DEFAULT_MACHI_TUNING;
          const within = (key) => numberWithin(input[key], d[key], MACHI_DOF_LIMITS[key].min, MACHI_DOF_LIMITS[key].max);
          return {
            scene: SCENE_CHOICES.includes(input.scene) ? input.scene : d.scene,
            timeOfDay: MACHI_TIMES_OF_DAY.includes(input.timeOfDay) ? input.timeOfDay : d.timeOfDay,
            weather: MACHI_WEATHERS.includes(input.weather) ? input.weather : d.weather,
            camera: MACHI_CAMERA_MODES.includes(input.camera) ? input.camera : d.camera,
            views: normalizeMachiViews(stored.views, stored.view),
            motion: typeof input.motion === "boolean" ? input.motion : d.motion,
            motionSpeed: numberWithin(input.motionSpeed, d.motionSpeed, MACHI_MOTION_SPEED_LIMITS.min, MACHI_MOTION_SPEED_LIMITS.max),
            aperture: within("aperture"),
            dof: within("dof"),
            dofRange: within("dofRange"),
            tiltShift: within("tiltShift"),
            focus: MACHI_FOCUS_MODES.includes(input.focus) ? input.focus : d.focus,
            focusOffset: within("focusOffset"),
            simulatedBeat: typeof input.simulatedBeat === "boolean" ? input.simulatedBeat : d.simulatedBeat,
            quality: normalizeMachiQuality(input.quality)
          };
        };
      }
    });

    // folia/src/components/visualizer/machi/tuning.ts
    var tuning_exports9 = {};
    __export(tuning_exports9, {
      default: () => tuning_default12
    });
    var tuning_default12;
    var init_tuning9 = __esm({
      "folia/src/components/visualizer/machi/tuning.ts"() {
        init_tuningDefinition();
        init_machiTuning();
        init_types3();
        tuning_default12 = defineVisualizerTuning({
          mode: "machi",
          defaults: DEFAULT_MACHI_TUNING,
          // What mods may read and write (folium.visualizer.setTuning): the panel's own controls, without what the picture costs.
          modKeys: {
            scene: modChoice(["auto", ...MACHI_SCENE_IDS]),
            timeOfDay: modChoice(MACHI_TIMES_OF_DAY),
            weather: modChoice(MACHI_WEATHERS),
            camera: modChoice(MACHI_CAMERA_MODES),
            motion: MOD_SWITCH,
            motionSpeed: modNumber(MACHI_MOTION_SPEED_LIMITS.min, MACHI_MOTION_SPEED_LIMITS.max),
            aperture: modNumber(MACHI_DOF_LIMITS.aperture.min, MACHI_DOF_LIMITS.aperture.max),
            dof: modNumber(MACHI_DOF_LIMITS.dof.min, MACHI_DOF_LIMITS.dof.max),
            dofRange: modNumber(MACHI_DOF_LIMITS.dofRange.min, MACHI_DOF_LIMITS.dofRange.max),
            tiltShift: modNumber(MACHI_DOF_LIMITS.tiltShift.min, MACHI_DOF_LIMITS.tiltShift.max),
            focus: modChoice(MACHI_FOCUS_MODES),
            focusOffset: modNumber(MACHI_DOF_LIMITS.focusOffset.min, MACHI_DOF_LIMITS.focusOffset.max),
            simulatedBeat: MOD_SWITCH
          },
          settingsKey: "machiTuning",
          settingsSetterKey: "handleSetMachiTuning",
          settingsResetterKey: "handleResetMachiTuning",
          storage: {
            key: "machi_tuning",
            read: normalizeMachiTuning,
            // 先合并再归一化：设置面板、导入、同步、Folium 走同一套校验。
            merge: (held2, patch) => normalizeMachiTuning({ ...held2, ...patch }),
            resetNotice: "notifications.machiReset"
          }
        });
      }
    });

    // folia/src/components/visualizer/metaphor/types.ts
    var METAPHOR_LIMITS, METAPHOR_BOOLEAN_KEYS, DEFAULT_METAPHOR_TUNING;
    var init_types4 = __esm({
      "folia/src/components/visualizer/metaphor/types.ts"() {
        init_lyricRenderQuality();
        METAPHOR_LIMITS = {
          cutPace: { min: 0.4, max: 2 },
          cameraMotion: { min: 0, max: 2 },
          flow: { min: 0, max: 2 },
          blobs: { min: 0, max: 2 },
          halftone: { min: 0.5, max: 2.5 },
          grain: { min: 0, max: 2 }
        };
        METAPHOR_BOOLEAN_KEYS = ["negative", "flip", "keywordColors", "transitions"];
        DEFAULT_METAPHOR_TUNING = {
          render: DEFAULT_LYRIC_RENDER_OVERRIDE,
          cutPace: 1,
          cameraMotion: 1,
          flow: 1,
          blobs: 1,
          halftone: 1,
          grain: 1,
          negative: true,
          flip: false,
          keywordColors: false,
          transitions: true
        };
      }
    });

    // folia/src/components/visualizer/metaphor/tuning.ts
    var tuning_exports10 = {};
    __export(tuning_exports10, {
      default: () => tuning_default13,
      normalizeMetaphorTuning: () => normalizeMetaphorTuning
    });
    var normalizeMetaphorTuning, tuning_default13;
    var init_tuning10 = __esm({
      "folia/src/components/visualizer/metaphor/tuning.ts"() {
        init_lyricRenderQuality();
        init_tuningDefinition();
        init_types4();
        normalizeMetaphorTuning = (stored) => {
          const values = stored && typeof stored === "object" ? stored : {};
          const base = DEFAULT_METAPHOR_TUNING;
          const numbers = Object.fromEntries(Object.keys(METAPHOR_LIMITS).map((key) => [
            key,
            numberWithin(values[key], base[key], METAPHOR_LIMITS[key].min, METAPHOR_LIMITS[key].max)
          ]));
          const switches = Object.fromEntries(METAPHOR_BOOLEAN_KEYS.map((key) => [
            key,
            typeof values[key] === "boolean" ? values[key] : base[key]
          ]));
          return { render: normalizeLyricRenderOverride(values.render), ...numbers, ...switches };
        };
        tuning_default13 = defineVisualizerTuning({
          mode: "metaphor",
          defaults: DEFAULT_METAPHOR_TUNING,
          // What mods may read and write (folium.visualizer.setTuning): the panel's own controls, without what the picture costs.
          modKeys: {
            ...Object.fromEntries(Object.entries(METAPHOR_LIMITS).map(([key, { min, max }]) => [key, modNumber(min, max)])),
            negative: MOD_SWITCH,
            flip: MOD_SWITCH,
            keywordColors: MOD_SWITCH,
            transitions: MOD_SWITCH
          },
          settingsKey: "metaphorTuning",
          settingsSetterKey: "handleSetMetaphorTuning",
          settingsResetterKey: "handleResetMetaphorTuning",
          storage: {
            key: "metaphor_tuning",
            read: normalizeMetaphorTuning,
            // 先合并再归一化：设置面板、导入、同步、Folium 走同一套校验。
            merge: (held2, patch) => normalizeMetaphorTuning({ ...held2, ...patch }),
            resetNotice: "notifications.metaphorReset"
          }
        });
      }
    });

    // folia/src/components/visualizer/miro/tuning.ts
    var tuning_exports11 = {};
    __export(tuning_exports11, {
      default: () => tuning_default14,
      defaults: () => defaults
    });
    var defaults, normalize, tuning_default14;
    var init_tuning11 = __esm({
      "folia/src/components/visualizer/miro/tuning.ts"() {
        init_tuningDefinition();
        defaults = { snowNight: false, swapTranslation: false, transparent: false, keywordColors: true, themeColorMix: 1 };
        normalize = (stored) => {
          const value = stored && typeof stored === "object" ? stored : {};
          return {
            snowNight: value.snowNight === true && value.transparent !== true,
            swapTranslation: value.swapTranslation === true,
            transparent: typeof value.transparent === "boolean" ? value.transparent : defaults.transparent,
            keywordColors: typeof value.keywordColors === "boolean" ? value.keywordColors : defaults.keywordColors,
            themeColorMix: numberWithin(value.themeColorMix, defaults.themeColorMix, 0, 1)
          };
        };
        tuning_default14 = defineVisualizerTuning({
          mode: "miro",
          defaults,
          modKeys: { snowNight: MOD_SWITCH, swapTranslation: MOD_SWITCH, transparent: MOD_SWITCH, keywordColors: MOD_SWITCH, themeColorMix: modNumber(0, 1, 0.01) },
          settingsKey: "miroTuning",
          settingsSetterKey: "handleSetMiroTuning",
          settingsResetterKey: "handleResetMiroTuning",
          storage: {
            key: "miro_tuning",
            read: normalize,
            merge: (held2, patch) => normalize({ ...held2, ...patch.snowNight ? { transparent: false } : {}, ...patch })
          }
        });
      }
    });

    // folia/src/services/monetPortraitImage.ts
    var isSupportedMonetPortraitFile, buildStoredMonetPortraitImage, saveMonetPortraitImage, clearMonetPortraitImage;
    var init_monetPortraitImage = __esm({
      "folia/src/services/monetPortraitImage.ts"() {
        isSupportedMonetPortraitFile = (_file) => false;
        buildStoredMonetPortraitImage = (_file) => ({ id: "", url: "" });
        saveMonetPortraitImage = async (_image) => void 0;
        clearMonetPortraitImage = async () => void 0;
      }
    });

    // folia/src/components/visualizer/monet/portraitUpload.ts
    var monetPortraitActions;
    var init_portraitUpload = __esm({
      "folia/src/components/visualizer/monet/portraitUpload.ts"() {
        init_config();
        init_monetPortraitImage();
        init_useStatusMessageStore();
        init_useVisualizerAssetStore();
        monetPortraitActions = ({ held: held2, hold }) => ({
          handleUploadMonetPortraitImage: async (files) => {
            const file = files[0];
            if (!file) {
              return { ok: false, error: config_default.t("notifications.selectImageFile") };
            }
            if (!isSupportedMonetPortraitFile(file)) {
              return { ok: false, error: config_default.t("notifications.unsupportedImageFormat") };
            }
            const image = buildStoredMonetPortraitImage(file);
            await saveMonetPortraitImage(image);
            useVisualizerAssetStore.setState({ storedMonetPortraitImage: image });
            setStatusMessage({ type: "success", text: config_default.t("notifications.monetPortraitUpdated") });
            return { ok: true };
          },
          handleClearMonetPortraitImage: async () => {
            await clearMonetPortraitImage();
            const prev = held2();
            if (prev.portraitSource === "custom") {
              hold({ ...prev, portraitSource: "cover" });
            }
            useVisualizerAssetStore.setState({
              storedMonetPortraitImage: null,
              monetPortraitImage: null
            });
            setStatusMessage({ type: "info", text: config_default.t("notifications.monetPortraitCleared") });
          }
        });
      }
    });

    // folia/src/components/visualizer/monet/tuning.ts
    var tuning_exports12 = {};
    __export(tuning_exports12, {
      MONET_CUSTOM_DESCRIPTION_MAX_LENGTH: () => MONET_CUSTOM_DESCRIPTION_MAX_LENGTH,
      default: () => tuning_default15,
      resolveMonetChromeVisibility: () => resolveMonetChromeVisibility,
      resolveStoredMonetTuning: () => resolveStoredMonetTuning
    });
    var fontScale, portraitSource, isChromeVisibility, resolveMonetChromeVisibility, MONET_CUSTOM_DESCRIPTION_MAX_LENGTH, customDescription, resolveStoredMonetTuning, tuning_default15;
    var init_tuning12 = __esm({
      "folia/src/components/visualizer/monet/tuning.ts"() {
        init_types();
        init_lyricRenderQuality();
        init_tuningDefinition();
        init_portraitUpload();
        fontScale = (value, fallback) => {
          if (!Number.isFinite(value)) {
            return fallback;
          }
          return Math.min(1.5, Math.max(0.7, value));
        };
        portraitSource = (value) => value === "custom" || value === "none" ? value : DEFAULT_MONET_TUNING.portraitSource;
        isChromeVisibility = (value) => MONET_CHROME_VISIBILITIES.includes(value);
        resolveMonetChromeVisibility = (visibility, shown, fallback = "auto") => {
          if (shown === false) return "hidden";
          if (isChromeVisibility(visibility)) return visibility;
          if (shown === true && fallback === "hidden") return "auto";
          return fallback;
        };
        MONET_CUSTOM_DESCRIPTION_MAX_LENGTH = 120;
        customDescription = (value) => typeof value === "string" ? value.slice(0, MONET_CUSTOM_DESCRIPTION_MAX_LENGTH) : "";
        resolveStoredMonetTuning = (parsed) => {
          const descriptionVisibility = resolveMonetChromeVisibility(parsed.descriptionVisibility, parsed.showDescription);
          const portraitHangerVisibility = resolveMonetChromeVisibility(parsed.portraitHangerVisibility, parsed.showPortraitDragHanger);
          return {
            keywordColoringEnabled: parsed.keywordColoringEnabled ?? DEFAULT_MONET_TUNING.keywordColoringEnabled,
            showDescription: descriptionVisibility !== "hidden",
            descriptionVisibility,
            showAudioVisualization: parsed.showAudioVisualization ?? DEFAULT_MONET_TUNING.showAudioVisualization,
            audioStyle: parsed.audioStyle === "line" ? "line" : DEFAULT_MONET_TUNING.audioStyle,
            fontScale: fontScale(
              parsed.fontScale ?? DEFAULT_MONET_TUNING.fontScale,
              DEFAULT_MONET_TUNING.fontScale
            ),
            portraitSource: portraitSource(parsed.portraitSource),
            portraitOffsetX: typeof parsed.portraitOffsetX === "number" ? Math.min(0, Math.max(-150, parsed.portraitOffsetX)) : DEFAULT_MONET_TUNING.portraitOffsetX ?? 0,
            portraitStyle: parsed.portraitStyle === "rectangular" ? "rectangular" : DEFAULT_MONET_TUNING.portraitStyle,
            showPortraitDragHanger: portraitHangerVisibility !== "hidden",
            portraitHangerVisibility,
            // 镜像与自定义描述（#1124）：旧存档没有这两项，就是原来的方向和主题自带的描述。
            mirrorLayout: typeof parsed.mirrorLayout === "boolean" ? parsed.mirrorLayout : DEFAULT_MONET_TUNING.mirrorLayout ?? false,
            customDescription: customDescription(parsed.customDescription),
            // 分辨率覆盖（#929）：旧存档没有这一项就是全跟随全局。
            render: normalizeLyricRenderOverride(parsed.render)
          };
        };
        tuning_default15 = defineVisualizerTuning({
          mode: "monet",
          defaults: DEFAULT_MONET_TUNING,
          // What mods may read and write (folium.visualizer.setTuning): the panel's own controls, without what the picture costs.
          modKeys: {
            keywordColoringEnabled: MOD_SWITCH,
            showDescription: MOD_SWITCH,
            descriptionVisibility: modChoice(MONET_CHROME_VISIBILITIES),
            portraitHangerVisibility: modChoice(MONET_CHROME_VISIBILITIES),
            showAudioVisualization: MOD_SWITCH,
            audioStyle: modChoice(["bar", "line"]),
            fontScale: modNumber(0.7, 1.5),
            portraitStyle: modChoice(["square", "rectangular"]),
            mirrorLayout: MOD_SWITCH
          },
          settingsKey: "monetTuning",
          settingsSetterKey: "handleSetMonetTuning",
          settingsResetterKey: "handleResetMonetTuning",
          storage: {
            key: "monet_tuning",
            read: resolveStoredMonetTuning,
            // A patch that sets only an on/off switch moves its three-way visibility with it (resolveMonetChromeVisibility).
            // The switch is set from the result, so the held one cannot override a visibility the patch chose.
            merge: (held2, patch) => {
              const descriptionVisibility = resolveMonetChromeVisibility(patch.descriptionVisibility, patch.showDescription, held2.descriptionVisibility);
              const portraitHangerVisibility = resolveMonetChromeVisibility(patch.portraitHangerVisibility, patch.showPortraitDragHanger, held2.portraitHangerVisibility);
              return resolveStoredMonetTuning({
                ...held2,
                ...patch,
                descriptionVisibility,
                showDescription: descriptionVisibility !== "hidden",
                portraitHangerVisibility,
                showPortraitDragHanger: portraitHangerVisibility !== "hidden"
              });
            },
            resetNotice: "notifications.monetReset",
            actions: monetPortraitActions
          },
          // The portrait is dragged on the stage itself: the renderer reports the new offset through onMonetTuningChange.
          apply: (props, tuning) => ({ ...props, monetTuning: tuning, onMonetTuningChange: props.onMonetTuningChange ?? props.onVisualizerTuningChange })
        });
      }
    });

    // folia/src/components/visualizer/nebbia/types.ts
    var NEBBIA_APPEAR_STYLES, NEBBIA_FADE_STYLES, NEBBIA_LAYOUTS, NEBBIA_SCENERY, NEBBIA_RAIN, NEBBIA_BEHIND, NEBBIA_GLASS, NEBBIA_GLASS_FOR, NEBBIA_MAX_JELLIES, NEBBIA_LIMITS, DEFAULT_NEBBIA_TUNING;
    var init_types5 = __esm({
      "folia/src/components/visualizer/nebbia/types.ts"() {
        NEBBIA_APPEAR_STYLES = ["write", "fade", "breath"];
        NEBBIA_FADE_STYLES = ["fog", "fingers"];
        NEBBIA_LAYOUTS = ["ribbon", "lines2", "lines3", "cross", "pillar", "header", "badge", "columns", "orbit"];
        NEBBIA_SCENERY = ["spot", "buildings", "lights", "cars", "road"];
        NEBBIA_RAIN = ["slant", "straight", "off"];
        NEBBIA_BEHIND = ["night", "snowNight", "aquarium", "backdrop"];
        NEBBIA_GLASS = ["rain", "dew", "snow"];
        NEBBIA_GLASS_FOR = { night: "rain", snowNight: "snow", aquarium: "dew" };
        NEBBIA_MAX_JELLIES = 24;
        NEBBIA_LIMITS = {
          jitter: { min: 0, max: 1.5 },
          warp: { min: 0, max: 1.5 },
          mist: { min: 0.2, max: 1 },
          hold: { min: 0, max: 6 },
          refog: { min: 0.5, max: 12 },
          strokeWidth: { min: 0.04, max: 0.16 },
          writeSpeed: { min: 0.4, max: 2.5 },
          doodle: { min: 0, max: 1 },
          busSpeed: { min: 0, max: 3 },
          neon: { min: 0, max: 2 },
          spot: { min: 0, max: 2 },
          spotX: { min: 0, max: 1 },
          rainHit: { min: 0, max: 3 },
          rainBig: { min: 0, max: 2 },
          bump: { min: 0, max: 2.5 },
          jellies: { min: 0, max: NEBBIA_MAX_JELLIES },
          jellySize: { min: 0.5, max: 1.8 },
          bubbles: { min: 0, max: 1 },
          dew: { min: 0, max: 1.5 },
          dewSize: { min: 0.5, max: 2 },
          dewGlint: { min: 0, max: 2 },
          snow: { min: 0, max: 3 },
          snowSize: { min: 0.5, max: 2 },
          snowMelt: { min: 0.25, max: 3 },
          snowGroundMelt: { min: 0.2, max: 3 },
          snowGroundLight: { min: 0, max: 1 }
        };
        DEFAULT_NEBBIA_TUNING = {
          render: { scale: "global", antialias: "global" },
          appear: ["write", "fade"],
          fade: ["fog"],
          layouts: [...NEBBIA_LAYOUTS],
          behind: "night",
          glass: "rain",
          scenery: [...NEBBIA_SCENERY],
          rain: "slant",
          directWrite: false,
          credits: true,
          jitter: 0.6,
          warp: 0.6,
          mist: 0.75,
          hold: 1.2,
          refog: 4,
          strokeWidth: 0.09,
          writeSpeed: 1,
          doodle: 0.3,
          busSpeed: 1,
          neon: 1,
          spot: 0.5,
          spotX: 0.8,
          rainHit: 1,
          rainBig: 1,
          bump: 1,
          jellies: 16,
          jellySize: 1,
          bubbles: 0.6,
          dew: 1,
          dewSize: 1,
          dewGlint: 1,
          snow: 1,
          snowSize: 1,
          snowMelt: 1,
          snowGroundMelt: 1,
          snowGroundLight: 0.55
        };
      }
    });

    // folia/src/components/visualizer/nebbia/tuning.ts
    var tuning_exports13 = {};
    __export(tuning_exports13, {
      default: () => tuning_default16,
      nebbiaRenderTuning: () => nebbiaRenderTuning,
      normalizeNebbiaTuning: () => normalizeNebbiaTuning
    });
    var subsetOf, LEGACY_APPEAR, LEGACY_FADE, readRender, normalizeNebbiaTuning, nebbiaRenderTuning, tuning_default16;
    var init_tuning13 = __esm({
      "folia/src/components/visualizer/nebbia/tuning.ts"() {
        init_lyricRenderQuality();
        init_tuningDefinition();
        init_types5();
        subsetOf = (choices, value, fallback) => {
          const picked = Array.isArray(value) ? choices.filter((c) => value.includes(c)) : [];
          return picked.length ? picked : [...fallback];
        };
        LEGACY_APPEAR = { auto: ["write", "fade"], write: ["write"], fade: ["fade"] };
        LEGACY_FADE = { fog: ["fog"], fingers: ["fingers"], mix: ["fog", "fingers"] };
        readRender = (render, legacyResolution) => {
          if (render !== void 0) return normalizeLyricRenderOverride(render);
          const override = normalizeLyricRenderOverride(null);
          if (legacyResolution === void 0) return override;
          const resolution = numberWithin(legacyResolution, 1, 0.5, 2);
          if (resolution === 1) return override;
          const scale = LYRIC_RENDER_SCALES.reduce(
            (best, next) => Math.abs(next - resolution) <= Math.abs(best - resolution) ? next : best,
            LYRIC_RENDER_SCALES[0]
          );
          return { ...override, scale };
        };
        normalizeNebbiaTuning = (stored) => {
          const values = stored && typeof stored === "object" ? stored : {};
          const base = DEFAULT_NEBBIA_TUNING;
          const numbers = Object.fromEntries(Object.keys(NEBBIA_LIMITS).map((key) => [
            key,
            numberWithin(values[key], base[key], NEBBIA_LIMITS[key].min, NEBBIA_LIMITS[key].max)
          ]));
          const appear = values.appear ?? LEGACY_APPEAR[String(values.appearMode)];
          const fade = values.fade ?? LEGACY_FADE[String(values.fadeMode)];
          const behind = NEBBIA_BEHIND.find((b) => b === values.behind) ?? base.behind;
          return {
            render: readRender(values.render, values.resolution),
            appear: subsetOf(NEBBIA_APPEAR_STYLES, appear, base.appear),
            fade: subsetOf(NEBBIA_FADE_STYLES, fade, base.fade),
            layouts: subsetOf(NEBBIA_LAYOUTS, values.layouts, base.layouts),
            behind,
            // 没存过玻璃（旧的 tuning）时按窗外的默认搭配
            glass: NEBBIA_GLASS.find((g) => g === values.glass) ?? NEBBIA_GLASS_FOR[behind] ?? base.glass,
            // 窗外可以全关：只有没存过（旧的 tuning）才用默认
            scenery: Array.isArray(values.scenery) ? NEBBIA_SCENERY.filter((c) => values.scenery.includes(c)) : [...base.scenery],
            rain: NEBBIA_RAIN.find((r) => r === values.rain) ?? base.rain,
            directWrite: values.directWrite === true,
            credits: typeof values.credits === "boolean" ? values.credits : base.credits,
            ...numbers
          };
        };
        nebbiaRenderTuning = (tuning) => tuning.directWrite ? { ...tuning, appear: ["write"], fade: ["fog"], glass: "rain" } : tuning;
        tuning_default16 = defineVisualizerTuning({
          mode: "nebbia",
          defaults: DEFAULT_NEBBIA_TUNING,
          // What mods may read and write (folium.visualizer.setTuning): the panel's own controls, without what the picture costs.
          modKeys: {
            behind: modChoice(NEBBIA_BEHIND),
            glass: modChoice(NEBBIA_GLASS),
            rain: modChoice(NEBBIA_RAIN),
            directWrite: MOD_SWITCH,
            credits: MOD_SWITCH,
            ...Object.fromEntries(Object.entries(NEBBIA_LIMITS).map(([key, { min, max }]) => [key, modNumber(min, max)])),
            // A count of jellyfish: whole ones, as the panel's slider steps.
            jellies: modNumber(NEBBIA_LIMITS.jellies.min, NEBBIA_LIMITS.jellies.max, 1)
          },
          settingsKey: "nebbiaTuning",
          settingsSetterKey: "handleSetNebbiaTuning",
          settingsResetterKey: "handleResetNebbiaTuning",
          storage: {
            key: "nebbia_tuning",
            read: normalizeNebbiaTuning,
            // 先合并再归一化：设置面板、导入、同步走同一套校验。
            // 导入或同步来的旧配置只有 resolution、没有 render：先迁成 render，不然 held 里已有的 render 会把它盖掉。
            merge: (held2, patch) => {
              const legacyResolution = patch.resolution;
              const migrated = patch.render === void 0 && legacyResolution !== void 0 ? { ...patch, render: readRender(void 0, legacyResolution) } : patch;
              return normalizeNebbiaTuning({ ...held2, ...migrated });
            },
            resetNotice: "notifications.nebbiaReset"
          }
        });
      }
    });

    // folia/src/components/visualizer/partita/tuning.ts
    var tuning_exports14 = {};
    __export(tuning_exports14, {
      default: () => tuning_default17
    });
    var stagger, resolve2, tuning_default17;
    var init_tuning14 = __esm({
      "folia/src/components/visualizer/partita/tuning.ts"() {
        init_types();
        init_tuningDefinition();
        stagger = (value, fallback) => Number.isFinite(value) ? Math.min(180, Math.max(0, value)) : fallback;
        resolve2 = (values, base) => {
          const rawMin = stagger(values.staggerMin ?? base.staggerMin, base.staggerMin);
          const rawMax = stagger(values.staggerMax ?? base.staggerMax, base.staggerMax);
          return {
            showGuideLines: values.showGuideLines ?? base.showGuideLines,
            useSemanticLayout: values.useSemanticLayout ?? base.useSemanticLayout,
            staggerMin: Math.min(rawMin, rawMax),
            staggerMax: Math.max(rawMin, rawMax),
            avoidOverlap: values.avoidOverlap ?? base.avoidOverlap,
            // 手写笔画：旧存档没有这一项就是关；只认布尔
            handwriting: typeof values.handwriting === "boolean" ? values.handwriting : base.handwriting === true
          };
        };
        tuning_default17 = defineVisualizerTuning({
          mode: "partita",
          defaults: DEFAULT_PARTITA_TUNING,
          // What mods may read and write (folium.visualizer.setTuning): the panel's own controls, without what the picture costs.
          modKeys: {
            showGuideLines: MOD_SWITCH,
            useSemanticLayout: MOD_SWITCH,
            staggerMin: modNumber(0, 180),
            staggerMax: modNumber(0, 180),
            avoidOverlap: MOD_SWITCH
          },
          // As the panel's sliders (settingsPanels.tsx): one end moved past the other takes it along, rather than
          // the merge swapping the two. Both ends given are put in order by the merge.
          modPatch: (held2, patch) => {
            if (patch.staggerMin !== void 0 && patch.staggerMax === void 0 && patch.staggerMin > held2.staggerMax) {
              return { ...patch, staggerMax: patch.staggerMin };
            }
            if (patch.staggerMax !== void 0 && patch.staggerMin === void 0 && patch.staggerMax < held2.staggerMin) {
              return { ...patch, staggerMin: patch.staggerMax };
            }
            return patch;
          },
          settingsKey: "partitaTuning",
          settingsSetterKey: "handleSetPartitaTuning",
          settingsResetterKey: "handleResetPartitaTuning",
          storage: {
            key: "partita_tuning",
            read: (stored) => resolve2(stored, DEFAULT_PARTITA_TUNING),
            merge: (held2, patch) => resolve2(patch, held2),
            resetNotice: "notifications.partitaReset"
          },
          apply: (props, tuning) => ({ ...props, partitaTuning: tuning })
        });
      }
    });

    // folia/src/components/visualizer/pendolo/pendoloDialProjection.ts
    var PENDOLO_TILT_LIMIT_DEG, PENDOLO_HUB_VIEW_HEIGHT_MIN, PENDOLO_HUB_VIEW_HEIGHT_MAX, PENDOLO_HUB_VIEW_BACK_MIN, PENDOLO_HUB_VIEW_BACK_MAX;
    var init_pendoloDialProjection = __esm({
      "folia/src/components/visualizer/pendolo/pendoloDialProjection.ts"() {
        PENDOLO_TILT_LIMIT_DEG = 70;
        PENDOLO_HUB_VIEW_HEIGHT_MIN = 0.4;
        PENDOLO_HUB_VIEW_HEIGHT_MAX = 3;
        PENDOLO_HUB_VIEW_BACK_MIN = 0.2;
        PENDOLO_HUB_VIEW_BACK_MAX = 3;
      }
    });

    // folia/src/components/visualizer/pendolo/tuning.ts
    var tuning_exports15 = {};
    __export(tuning_exports15, {
      default: () => tuning_default18
    });
    var resolve3, tuning_default18;
    var init_tuning15 = __esm({
      "folia/src/components/visualizer/pendolo/tuning.ts"() {
        init_types();
        init_lyricRenderQuality();
        init_pendoloDialProjection();
        init_tuningDefinition();
        resolve3 = (values, base) => ({
          // 分辨率与抗锯齿（#929）：旧存档没有这一项，就是全跟随全局；不认识的值回到「跟随全局」。
          render: values.render === void 0 ? base.render ?? DEFAULT_PENDOLO_TUNING.render : normalizeLyricRenderOverride(values.render),
          arcRadius: numberWithin(values.arcRadius, base.arcRadius, 0.25, 0.8),
          arcAngleDeg: numberWithin(values.arcAngleDeg, base.arcAngleDeg, 40, 160),
          wheelCenterX: numberWithin(values.wheelCenterX, base.wheelCenterX, -0.3, 0.5),
          wheelCenterY: numberWithin(values.wheelCenterY, base.wheelCenterY, 0.2, 0.8),
          tickSnappiness: numberWithin(values.tickSnappiness, base.tickSnappiness, 0.5, 2),
          activeScale: numberWithin(values.activeScale, base.activeScale, 1, 1.6),
          showGearDecor: values.showGearDecor === "none" || values.showGearDecor === "subtle" || values.showGearDecor === "full" ? values.showGearDecor : base.showGearDecor,
          showCenterGradient: typeof values.showCenterGradient === "boolean" ? values.showCenterGradient : base.showCenterGradient ?? DEFAULT_PENDOLO_TUNING.showCenterGradient,
          showCoverOnWatchFace: typeof values.showCoverOnWatchFace === "boolean" ? values.showCoverOnWatchFace : base.showCoverOnWatchFace ?? DEFAULT_PENDOLO_TUNING.showCoverOnWatchFace,
          enableLineGlow: typeof values.enableLineGlow === "boolean" ? values.enableLineGlow : base.enableLineGlow ?? DEFAULT_PENDOLO_TUNING.enableLineGlow,
          mirrorLayout: typeof values.mirrorLayout === "boolean" ? values.mirrorLayout : base.mirrorLayout ?? DEFAULT_PENDOLO_TUNING.mirrorLayout,
          tiltDeg: numberWithin(values.tiltDeg, base.tiltDeg ?? 0, -PENDOLO_TILT_LIMIT_DEG, PENDOLO_TILT_LIMIT_DEG),
          tiltAxisDeg: numberWithin(values.tiltAxisDeg, base.tiltAxisDeg ?? 0, -90, 90),
          parallaxDepth: numberWithin(values.parallaxDepth, base.parallaxDepth ?? DEFAULT_PENDOLO_TUNING.parallaxDepth ?? 1, 0, 2),
          hubView: typeof values.hubView === "boolean" ? values.hubView : base.hubView ?? DEFAULT_PENDOLO_TUNING.hubView,
          hubViewHeight: numberWithin(
            values.hubViewHeight,
            base.hubViewHeight ?? DEFAULT_PENDOLO_TUNING.hubViewHeight ?? 1.4,
            PENDOLO_HUB_VIEW_HEIGHT_MIN,
            PENDOLO_HUB_VIEW_HEIGHT_MAX
          ),
          hubViewBack: numberWithin(
            values.hubViewBack,
            base.hubViewBack ?? DEFAULT_PENDOLO_TUNING.hubViewBack ?? 1.2,
            PENDOLO_HUB_VIEW_BACK_MIN,
            PENDOLO_HUB_VIEW_BACK_MAX
          )
        });
        tuning_default18 = defineVisualizerTuning({
          mode: "pendolo",
          defaults: DEFAULT_PENDOLO_TUNING,
          // What mods may read and write (folium.visualizer.setTuning): the panel's own controls, without what the picture costs.
          modKeys: {
            wheelCenterX: modNumber(-0.2, 0.4),
            arcRadius: modNumber(0.25, 0.8),
            arcAngleDeg: modNumber(40, 160),
            tickSnappiness: modNumber(0.5, 2),
            activeScale: modNumber(1, 1.6),
            showGearDecor: modChoice(["none", "subtle", "full"]),
            showCenterGradient: MOD_SWITCH,
            showCoverOnWatchFace: MOD_SWITCH,
            enableLineGlow: MOD_SWITCH,
            mirrorLayout: MOD_SWITCH,
            tiltDeg: modNumber(-PENDOLO_TILT_LIMIT_DEG, PENDOLO_TILT_LIMIT_DEG),
            tiltAxisDeg: modNumber(-90, 90),
            parallaxDepth: modNumber(0, 2),
            hubView: MOD_SWITCH,
            hubViewHeight: modNumber(PENDOLO_HUB_VIEW_HEIGHT_MIN, PENDOLO_HUB_VIEW_HEIGHT_MAX),
            hubViewBack: modNumber(PENDOLO_HUB_VIEW_BACK_MIN, PENDOLO_HUB_VIEW_BACK_MAX)
          },
          settingsKey: "pendoloTuning",
          settingsSetterKey: "handleSetPendoloTuning",
          settingsResetterKey: "handleResetPendoloTuning",
          storage: {
            key: "pendolo_tuning",
            read: (stored) => resolve3(stored, DEFAULT_PENDOLO_TUNING),
            merge: (held2, patch) => resolve3(patch, held2),
            resetNotice: "notifications.pendoloReset"
          },
          apply: (props, tuning) => ({ ...props, pendoloTuning: tuning })
        });
      }
    });

    // folia/src/components/visualizer/sonnet/tuning.ts
    var tuning_exports16 = {};
    __export(tuning_exports16, {
      default: () => tuning_default19
    });
    var switchOr, resolve4, tuning_default19;
    var init_tuning16 = __esm({
      "folia/src/components/visualizer/sonnet/tuning.ts"() {
        init_types();
        init_lyricRenderQuality();
        init_tuningDefinition();
        switchOr = (value, fallback) => typeof value === "boolean" ? value : fallback;
        resolve4 = (values, base) => ({
          // 分辨率与抗锯齿的覆盖（#929）：旧存档没有这项就是全跟随全局；只改一半的补丁保留另一半，不认识的值回到「跟随全局」。
          render: normalizeLyricRenderOverride({ ...base.render, ...values.render ?? {} }),
          cameraIntensity: numberWithin(values.cameraIntensity, base.cameraIntensity, 0, 2),
          typographyMotion: numberWithin(values.typographyMotion, base.typographyMotion, 0, 2),
          mgDensity: numberWithin(values.mgDensity, base.mgDensity, 0, 2),
          showOnlyText: switchOr(values.showOnlyText, base.showOnlyText),
          showGuide: switchOr(values.showGuide, base.showGuide),
          showBackgroundMg: switchOr(values.showBackgroundMg, base.showBackgroundMg),
          showFixedGeo: switchOr(values.showFixedGeo, base.showFixedGeo),
          showGiantDecorativeText: switchOr(values.showGiantDecorativeText, base.showGiantDecorativeText),
          showBackgroundDecor: switchOr(values.showBackgroundDecor, base.showBackgroundDecor),
          enableTransitions: switchOr(values.enableTransitions, base.enableTransitions),
          outerFrameMode: values.outerFrameMode === "none" || values.outerFrameMode === "frame" || values.outerFrameMode === "full" ? values.outerFrameMode : base.outerFrameMode,
          textureResolution: numberWithin(values.textureResolution, base.textureResolution, 0.5, 4),
          postProcessEnabled: switchOr(values.postProcessEnabled, base.postProcessEnabled),
          postProcessGrain: numberWithin(values.postProcessGrain, base.postProcessGrain, 0, 1),
          postProcessContrast: numberWithin(values.postProcessContrast, base.postProcessContrast, 0, 1),
          postProcessRgbShift: numberWithin(values.postProcessRgbShift, base.postProcessRgbShift, 0, 1),
          postProcessHalftone: numberWithin(values.postProcessHalftone, base.postProcessHalftone, 0, 1),
          postProcessVignette: numberWithin(values.postProcessVignette, base.postProcessVignette, 0, 2),
          postProcessLensDistortion: numberWithin(values.postProcessLensDistortion, base.postProcessLensDistortion, 0, 2),
          postProcessLensDispersion: numberWithin(values.postProcessLensDispersion, base.postProcessLensDispersion, 0, 1)
        });
        tuning_default19 = defineVisualizerTuning({
          mode: "sonnet",
          defaults: DEFAULT_SONNET_TUNING,
          // What mods may read and write (folium.visualizer.setTuning): the panel's own controls, without what the picture costs.
          modKeys: {
            cameraIntensity: modNumber(0, 2),
            typographyMotion: modNumber(0, 2),
            mgDensity: modNumber(0, 2),
            showOnlyText: MOD_SWITCH,
            showGuide: MOD_SWITCH,
            showBackgroundMg: MOD_SWITCH,
            showFixedGeo: MOD_SWITCH,
            showGiantDecorativeText: MOD_SWITCH,
            showBackgroundDecor: MOD_SWITCH,
            enableTransitions: MOD_SWITCH,
            outerFrameMode: modChoice(["none", "frame", "full"]),
            postProcessEnabled: MOD_SWITCH,
            postProcessGrain: modNumber(0, 1),
            postProcessContrast: modNumber(0, 1),
            postProcessRgbShift: modNumber(0, 1),
            postProcessHalftone: modNumber(0, 1),
            postProcessVignette: modNumber(0, 2),
            postProcessLensDistortion: modNumber(0, 2),
            postProcessLensDispersion: modNumber(0, 1)
          },
          settingsKey: "sonnetTuning",
          settingsSetterKey: "handleSetSonnetTuning",
          settingsResetterKey: "handleResetSonnetTuning",
          storage: {
            key: "sonnet_tuning",
            read: (stored) => resolve4(stored, DEFAULT_SONNET_TUNING),
            merge: (held2, patch) => resolve4(patch, held2),
            resetNotice: "notifications.sonnetReset"
          },
          apply: (props, tuning) => ({ ...props, sonnetTuning: tuning })
        });
      }
    });

    // folia/src/components/visualizer/tempera/tuning.ts
    var tuning_exports17 = {};
    __export(tuning_exports17, {
      default: () => tuning_default20,
      resolveStoredTemperaTuning: () => resolveStoredTemperaTuning
    });
    var switchOr2, sanitizeLayerImages, resolve5, resolveStoredTemperaTuning, tuning_default20;
    var init_tuning17 = __esm({
      "folia/src/components/visualizer/tempera/tuning.ts"() {
        init_types();
        init_lyricRenderQuality();
        init_tuningDefinition();
        switchOr2 = (value, fallback) => typeof value === "boolean" ? value : fallback;
        sanitizeLayerImages = (value) => {
          if (!Array.isArray(value)) return [];
          return value.flatMap((entry) => {
            if (!entry || typeof entry !== "object") return [];
            const record = entry;
            if (typeof record.id !== "string" || !record.id) return [];
            const align = record.align;
            const verticalAlign = record.verticalAlign;
            return [{
              id: record.id,
              name: typeof record.name === "string" ? record.name : record.id,
              align: align === "left" || align === "center" || align === "right" || align === "free" ? align : DEFAULT_TEMPERA_LAYER_IMAGE.align,
              verticalAlign: verticalAlign === "top" || verticalAlign === "center" || verticalAlign === "bottom" || verticalAlign === "free" ? verticalAlign : DEFAULT_TEMPERA_LAYER_IMAGE.verticalAlign,
              scale: numberWithin(record.scale, DEFAULT_TEMPERA_LAYER_IMAGE.scale, 0.05, 2),
              opacity: numberWithin(record.opacity, DEFAULT_TEMPERA_LAYER_IMAGE.opacity, 0, 1)
            }];
          }).slice(0, TEMPERA_MAX_LAYER_IMAGES);
        };
        resolve5 = (values, base) => ({
          // 分辨率与抗锯齿的覆盖（#929）：旧存档没有这项就是全跟随全局；只改一半的补丁保留另一半，不认识的值回到「跟随全局」。
          render: normalizeLyricRenderOverride({ ...base.render, ...values.render ?? {} }),
          cameraIntensity: numberWithin(values.cameraIntensity, base.cameraIntensity, 0, 2),
          glyphMotion: numberWithin(values.glyphMotion, base.glyphMotion, 0, 2),
          wholeLineLyrics: switchOr2(values.wholeLineLyrics, base.wholeLineLyrics),
          glyphSettleStretch: numberWithin(values.glyphSettleStretch, base.glyphSettleStretch, 0, 1),
          depthOfField: numberWithin(values.depthOfField, base.depthOfField, 0, 2),
          depthPan: numberWithin(values.depthPan, base.depthPan, 0, 2),
          glyphDepth: numberWithin(values.glyphDepth, base.glyphDepth, 0, 2),
          colorMode: values.colorMode === "duo" || values.colorMode === "mono" || values.colorMode === "gradient" ? values.colorMode : base.colorMode,
          textInversion: switchOr2(values.textInversion, base.textInversion),
          layerImages: values.layerImages ? sanitizeLayerImages(values.layerImages) : base.layerImages,
          layerImageDepth: values.layerImageDepth === "front" || values.layerImageDepth === "back" ? values.layerImageDepth : base.layerImageDepth,
          layerImageFrequency: numberWithin(values.layerImageFrequency, base.layerImageFrequency, 0, 1),
          showBlocks: switchOr2(values.showBlocks, base.showBlocks),
          showDecor: switchOr2(values.showDecor, base.showDecor),
          showCornerMarks: switchOr2(values.showCornerMarks, base.showCornerMarks),
          enableTransitions: switchOr2(values.enableTransitions, base.enableTransitions),
          textureResolution: numberWithin(values.textureResolution, base.textureResolution, 0.5, 4),
          postProcessEnabled: switchOr2(values.postProcessEnabled, base.postProcessEnabled),
          postProcessTextureCompression: switchOr2(values.postProcessTextureCompression, base.postProcessTextureCompression),
          postProcessGrain: numberWithin(values.postProcessGrain, base.postProcessGrain, 0, 1),
          postProcessContrast: numberWithin(values.postProcessContrast, base.postProcessContrast, 0, 1),
          postProcessRgbShift: numberWithin(values.postProcessRgbShift, base.postProcessRgbShift, 0, 1),
          postProcessVignette: numberWithin(values.postProcessVignette, base.postProcessVignette, 0, 2),
          postProcessLensDistortion: numberWithin(values.postProcessLensDistortion, base.postProcessLensDistortion, 0, 2)
        });
        resolveStoredTemperaTuning = (stored) => resolve5(stored, DEFAULT_TEMPERA_TUNING);
        tuning_default20 = defineVisualizerTuning({
          mode: "tempera",
          defaults: DEFAULT_TEMPERA_TUNING,
          // What mods may read and write (folium.visualizer.setTuning): the panel's own controls, without what the picture costs.
          modKeys: {
            cameraIntensity: modNumber(0, 2),
            glyphMotion: modNumber(0, 2),
            wholeLineLyrics: MOD_SWITCH,
            glyphSettleStretch: modNumber(0, 1),
            depthOfField: modNumber(0, 2),
            depthPan: modNumber(0, 2),
            glyphDepth: modNumber(0, 2),
            colorMode: modChoice(["duo", "mono", "gradient"]),
            showBlocks: MOD_SWITCH,
            showDecor: MOD_SWITCH,
            showCornerMarks: MOD_SWITCH,
            textInversion: MOD_SWITCH,
            layerImageDepth: modChoice(["back", "front"]),
            layerImageFrequency: modNumber(0, 1),
            enableTransitions: MOD_SWITCH,
            postProcessEnabled: MOD_SWITCH,
            postProcessGrain: modNumber(0, 1),
            postProcessContrast: modNumber(0, 1),
            postProcessRgbShift: modNumber(0, 1),
            postProcessVignette: modNumber(0, 2),
            postProcessLensDistortion: modNumber(0, 2)
          },
          settingsKey: "temperaTuning",
          settingsSetterKey: "handleSetTemperaTuning",
          settingsResetterKey: "handleResetTemperaTuning",
          storage: {
            key: "tempera_tuning",
            read: resolveStoredTemperaTuning,
            merge: (held2, patch) => resolve5(patch, held2),
            resetNotice: "notifications.temperaReset"
          },
          // The renderer's resolution reallocates the Pixi backing surface: the sample stays on the saved
          // one while its slider moves and takes the new one once it is saved.
          // render（分辨率 / 抗锯齿覆盖，#929）不用这样留：那两行是下拉和分段按钮，选了就保存，没有拖动中的草稿；
          // 而且样式窗口的小图是预览，本来就不跟这两个设置，改了只有窗口后面正在播的画面跟着变。
          preview: (draft, saved) => ({ ...draft, textureResolution: saved.textureResolution }),
          apply: (props, tuning) => ({ ...props, temperaTuning: tuning })
        });
      }
    });

    // folia/src/components/visualizer/tilt/tuning.ts
    var tuning_exports18 = {};
    __export(tuning_exports18, {
      default: () => tuning_default21
    });
    var resolve6, tuning_default21;
    var init_tuning18 = __esm({
      "folia/src/components/visualizer/tilt/tuning.ts"() {
        init_types();
        init_tuningDefinition();
        resolve6 = (values, base) => ({
          splitProbability: Math.min(1, Math.max(0, values.splitProbability ?? base.splitProbability)),
          tiltStyleProbability: Math.min(1, Math.max(0, values.tiltStyleProbability ?? base.tiltStyleProbability)),
          colorScheme: values.colorScheme ?? base.colorScheme
        });
        tuning_default21 = defineVisualizerTuning({
          mode: "tilt",
          defaults: DEFAULT_TILT_TUNING,
          // What mods may read and write (folium.visualizer.setTuning): the panel's own controls, without what the picture costs.
          modKeys: {
            splitProbability: modNumber(0, 1),
            tiltStyleProbability: modNumber(0, 1),
            colorScheme: modChoice(["default", "swap", "accentAll", "primaryAll"])
          },
          settingsKey: "tiltTuning",
          settingsSetterKey: "handleSetTiltTuning",
          settingsResetterKey: "handleResetTiltTuning",
          storage: {
            key: "tilt_tuning",
            read: (stored) => resolve6(stored, DEFAULT_TILT_TUNING),
            merge: (held2, patch) => resolve6(patch, held2),
            resetNotice: "notifications.tiltReset"
          },
          apply: (props, tuning) => ({ ...props, tiltTuning: tuning })
        });
      }
    });

    // folia/src/components/visualizer/tune/tuning.ts
    var tuning_exports19 = {};
    __export(tuning_exports19, {
      characters: () => characters,
      default: () => tuning_default22,
      defaults: () => defaults2,
      nextScene: () => nextScene,
      normalizeCharacter: () => normalizeCharacter,
      normalizeScene: () => normalizeScene,
      sceneChoices: () => sceneChoices,
      scenes: () => scenes
    });
    function normalizeCharacter(value) {
      return characters.find((id) => id === value) ?? defaults2.character;
    }
    function normalizeScene(value) {
      return sceneChoices.find((id) => id === value) ?? defaults2.scene;
    }
    function nextScene(current, shown) {
      if (current === "auto") return scenes[((shown ?? -1) + 1) % scenes.length];
      const at = scenes.indexOf(current);
      return at === scenes.length - 1 ? "auto" : scenes[at + 1];
    }
    var characters, scenes, sceneChoices, defaults2, normalize2, tuning_default22;
    var init_tuning19 = __esm({
      "folia/src/components/visualizer/tune/tuning.ts"() {
        init_tuningDefinition();
        characters = ["original", "chatgpt", "claude", "deepseek", "gemini", "folia", "kimi", "glm"];
        scenes = ["flight", "hills", "room", "snow"];
        sceneChoices = ["auto", ...scenes];
        defaults2 = { character: "original", scene: "auto", keywordColors: true };
        normalize2 = (value) => ({
          character: normalizeCharacter(value?.character),
          scene: normalizeScene(value?.scene),
          keywordColors: typeof value?.keywordColors === "boolean" ? value.keywordColors : defaults2.keywordColors
        });
        tuning_default22 = defineVisualizerTuning({
          mode: "tune",
          defaults: defaults2,
          modKeys: { character: modChoice(characters), scene: modChoice(sceneChoices), keywordColors: MOD_SWITCH },
          settingsKey: "tuneTuning",
          settingsSetterKey: "handleSetTuneTuning",
          settingsResetterKey: "handleResetTuneTuning",
          storage: {
            key: "tune_tuning",
            read: (value) => normalize2(value),
            merge: (held2, patch) => normalize2({ ...held2, ...patch }),
            resetNotice: "notifications.tuneReset"
          }
        });
      }
    });

    // node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/toKebabCase.mjs
    var toKebabCase;
    var init_toKebabCase = __esm({
      "node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/toKebabCase.mjs"() {
        toKebabCase = (string) => string?.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
      }
    });

    // node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/toLucideIconData.mjs
    function toLucideIconData(iconName, iconNode, aliases = []) {
      if (iconNode == null) {
        throw new Error("[lucide]: iconNode is required when icon name is used");
      }
      return {
        name: toKebabCase(iconName),
        size: 24,
        node: iconNode,
        ...aliases.length > 0 ? { aliases } : {}
      };
    }
    var init_toLucideIconData = __esm({
      "node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/toLucideIconData.mjs"() {
        init_toKebabCase();
      }
    });

    // node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs
    var toCamelCase;
    var init_toCamelCase = __esm({
      "node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs"() {
        toCamelCase = (string) => {
          let out = "";
          let upperNext = false;
          for (const ch of string) {
            if (ch === "-" || ch === "_" || ch <= " ") {
              upperNext = out.length > 0;
              continue;
            }
            if (out.length === 0) {
              out += ch.toLowerCase();
            } else {
              out += upperNext ? ch.toUpperCase() : ch;
            }
            upperNext = false;
          }
          return out;
        };
      }
    });

    // node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/toPascalCase.mjs
    var toPascalCase;
    var init_toPascalCase = __esm({
      "node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/toPascalCase.mjs"() {
        init_toCamelCase();
        toPascalCase = (string) => {
          const camelCase = toCamelCase(string);
          return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
        };
      }
    });

    // node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/mergeClasses.mjs
    var mergeClasses;
    var init_mergeClasses = __esm({
      "node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/mergeClasses.mjs"() {
        mergeClasses = (...classes) => classes.filter((className, index, array) => {
          return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
        }).join(" ").trim();
      }
    });

    // node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/shared/src/build/defaultAttributes.mjs
    var defaultAttributes;
    var init_defaultAttributes = __esm({
      "node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/shared/src/build/defaultAttributes.mjs"() {
        defaultAttributes = {
          xmlns: "http://www.w3.org/2000/svg",
          width: 24,
          height: 24,
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": 2,
          "stroke-linecap": "round",
          "stroke-linejoin": "round"
        };
      }
    });

    // node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconNode.mjs
    function isDefined(value) {
      return value !== null && value !== void 0;
    }
    function buildLucideIconNode(icon, params = {}) {
      const attributeNames = params.attributeNames ?? {};
      const getAttributeName = (attributeName) => attributeNames[attributeName] ?? attributeName;
      const viewBoxWidth = icon.size ?? icon.width ?? defaultAttributes["width"];
      const viewBoxHeight = icon.size ?? icon.height ?? defaultAttributes["height"];
      const aliasClassNames = icon.aliases?.filter((alias) => typeof alias === "string" && alias.trim() !== "").map((alias) => `lucide-${alias}`) ?? [];
      const iconClassNames = [...icon.name ? [`lucide-${icon.name}`] : [], ...aliasClassNames];
      const classNamesFromClassName = params.className?.split(" ").filter(Boolean) ?? [];
      const className = params.includeDefaultClasses === false ? mergeClasses(...classNamesFromClassName) : mergeClasses("lucide", ...iconClassNames, ...classNamesFromClassName);
      const calculatedStrokeWidth = params.absoluteStrokeWidth ? Number(params.strokeWidth ?? defaultAttributes["stroke-width"]) * Number(icon.size ?? icon.width ?? defaultAttributes["width"]) / Number(params.size ?? params.width ?? defaultAttributes["width"]) : params.strokeWidth ?? defaultAttributes["stroke-width"];
      const attributes = {
        ...Object.entries(defaultAttributes).reduce((attrs, [attrName, value]) => {
          attrs[getAttributeName(attrName)] = value;
          return attrs;
        }, {}),
        ..."color" in params && params.color && {
          [getAttributeName("stroke")]: params.color
        },
        ..."size" in params && isDefined(params.size) && {
          [getAttributeName("width")]: params.size,
          [getAttributeName("height")]: params.size
        },
        ..."width" in params && isDefined(params.width) && {
          [getAttributeName("width")]: params.width
        },
        ..."height" in params && isDefined(params.height) && {
          [getAttributeName("height")]: params.height
        },
        [getAttributeName("stroke-width")]: calculatedStrokeWidth,
        ...className && {
          [getAttributeName("class")]: className
        },
        [getAttributeName("viewBox")]: `0 0 ${viewBoxWidth} ${viewBoxHeight}`,
        ...params.hasA11yProp === false ? {
          [getAttributeName("aria-hidden")]: "true"
        } : {},
        ..."attributes" in params && params.attributes
      };
      return [
        "svg",
        attributes,
        icon.node.map((child) => {
          const [name, attrs, children] = child;
          const nextAttrs = params.nonScalingStroke ? { [getAttributeName("vector-effect")]: "non-scaling-stroke", ...attrs } : attrs;
          return children ? [name, nextAttrs, children] : [name, nextAttrs];
        })
      ];
    }
    var init_buildLucideIconNode = __esm({
      "node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconNode.mjs"() {
        init_defaultAttributes();
        init_mergeClasses();
      }
    });

    // node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconForReact.mjs
    function buildLucideIconForReact(icon, params = {}) {
      return buildLucideIconNode(icon, {
        ...params,
        attributeNames: {
          ...params.attributeNames,
          class: "className",
          "stroke-width": "strokeWidth",
          "stroke-linecap": "strokeLinecap",
          "stroke-linejoin": "strokeLinejoin",
          "vector-effect": "vectorEffect"
        }
      });
    }
    var init_buildLucideIconForReact = __esm({
      "node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconForReact.mjs"() {
        init_buildLucideIconNode();
      }
    });

    // node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/hasA11yProp.mjs
    var hasA11yProp;
    var init_hasA11yProp = __esm({
      "node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/hasA11yProp.mjs"() {
        hasA11yProp = (props) => {
          for (const prop in props) {
            if (prop.startsWith("aria-") || prop === "role" || prop === "title") {
              return true;
            }
          }
          return false;
        };
      }
    });

    // node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/context.mjs
    var LucideContext, useLucideContext;
    var init_context = __esm({
      "node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/context.mjs"() {
        "use strict";
        "use client";
        init_react_shim();
        LucideContext = createContext({});
        useLucideContext = () => useContext(LucideContext);
      }
    });

    // node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/Icon.mjs
    var Icon;
    var init_Icon = __esm({
      "node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/Icon.mjs"() {
        "use strict";
        "use client";
        init_react_shim();
        init_mergeClasses();
        init_buildLucideIconForReact();
        init_hasA11yProp();
        init_context();
        Icon = forwardRef(
          ({
            color,
            size,
            width,
            height,
            strokeWidth,
            absoluteStrokeWidth,
            nonScalingStroke,
            className = "",
            children,
            iconNode = [],
            icon = {
              node: iconNode,
              aliases: [],
              size: 24
            },
            ...rest
          }, ref) => {
            const {
              size: contextSize = 24,
              strokeWidth: contextStrokeWidth = 2,
              absoluteStrokeWidth: contextAbsoluteStrokeWidth = false,
              nonScalingStroke: contextNonScalingStroke = false,
              color: contextColor = "currentColor",
              className: contextClass = ""
            } = useLucideContext() ?? {};
            const hasAccessibleProp = Boolean(children) || hasA11yProp(rest);
            const [name, svgAttributes, builtIconNode = []] = buildLucideIconForReact(icon, {
              color: color ?? contextColor,
              width: width ?? size ?? contextSize,
              height: height ?? size ?? contextSize,
              strokeWidth: strokeWidth ?? contextStrokeWidth,
              absoluteStrokeWidth: absoluteStrokeWidth ?? contextAbsoluteStrokeWidth,
              nonScalingStroke: nonScalingStroke ?? contextNonScalingStroke,
              className: mergeClasses(contextClass, className),
              hasA11yProp: hasAccessibleProp,
              attributes: rest
            });
            return createElement(
              name,
              {
                ref,
                ...svgAttributes
              },
              [
                ...builtIconNode.map(([tag, attrs]) => createElement(tag, attrs)),
                ...Array.isArray(children) ? children : [children]
              ]
            );
          }
        );
      }
    });

    // node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/createLucideIcon.mjs
    function createLucideIcon(iconDataOrName, iconNode = [], aliases = []) {
      const iconData = typeof iconDataOrName === "string" ? toLucideIconData(iconDataOrName, iconNode, aliases) : iconDataOrName;
      const Component2 = forwardRef(
        ({ className, ...props }, ref) => createElement(Icon, {
          ref,
          icon: iconData,
          className,
          ...props
        })
      );
      if (iconData.name) {
        Component2.displayName = toPascalCase(iconData.name);
      }
      return Component2;
    }
    var init_createLucideIcon = __esm({
      "node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/createLucideIcon.mjs"() {
        init_react_shim();
        init_toLucideIconData();
        init_toPascalCase();
        init_Icon();
      }
    });

    // node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/moon.mjs
    var moon_exports = {};
    __export(moon_exports, {
      __iconData: () => __iconData,
      default: () => Moon
    });
    var __iconData, Moon;
    var init_moon = __esm({
      "node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/moon.mjs"() {
        init_createLucideIcon();
        __iconData = {
          name: "moon",
          size: 24,
          node: [
            [
              "path",
              {
                d: "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",
                key: "kfwtm"
              }
            ]
          ]
        };
        __iconData.node;
        Moon = createLucideIcon(__iconData);
      }
    });

    // node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/cloud-rain.mjs
    var cloud_rain_exports = {};
    __export(cloud_rain_exports, {
      __iconData: () => __iconData2,
      default: () => CloudRain
    });
    var __iconData2, CloudRain;
    var init_cloud_rain = __esm({
      "node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/cloud-rain.mjs"() {
        init_createLucideIcon();
        __iconData2 = {
          name: "cloud-rain",
          size: 24,
          node: [
            ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
            ["path", { d: "M16 14v6", key: "1j4efv" }],
            ["path", { d: "M8 14v6", key: "17c4r9" }],
            ["path", { d: "M12 16v6", key: "c8a4gj" }]
          ]
        };
        __iconData2.node;
        CloudRain = createLucideIcon(__iconData2);
      }
    });

    // node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/heart.mjs
    var heart_exports = {};
    __export(heart_exports, {
      __iconData: () => __iconData3,
      default: () => Heart
    });
    var __iconData3, Heart;
    var init_heart = __esm({
      "node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/heart.mjs"() {
        init_createLucideIcon();
        __iconData3 = {
          name: "heart",
          size: 24,
          node: [
            [
              "path",
              {
                d: "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",
                key: "mvr1a0"
              }
            ]
          ]
        };
        __iconData3.node;
        Heart = createLucideIcon(__iconData3);
      }
    });

    // node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/leaf.mjs
    var leaf_exports = {};
    __export(leaf_exports, {
      __iconData: () => __iconData4,
      default: () => Leaf
    });
    var __iconData4, Leaf;
    var init_leaf = __esm({
      "node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/leaf.mjs"() {
        init_createLucideIcon();
        __iconData4 = {
          name: "leaf",
          size: 24,
          node: [
            [
              "path",
              {
                d: "M11 20a10 10 0 0010-10 25.9 25.9 0 00-1.04-7.281 1 1 0 00-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0011 20",
                key: "1wjnjv"
              }
            ],
            ["path", { d: "M2 21a5 5 0 012.911-4.544C7.613 15.212 8.351 15.24 11 13", key: "c1ejpn" }]
          ]
        };
        __iconData4.node;
        Leaf = createLucideIcon(__iconData4);
      }
    });

    // node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/sparkles.mjs
    var sparkles_exports = {};
    __export(sparkles_exports, {
      __iconData: () => __iconData5,
      default: () => Sparkles2
    });
    var __iconData5, Sparkles2;
    var init_sparkles = __esm({
      "node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/sparkles.mjs"() {
        init_createLucideIcon();
        __iconData5 = {
          name: "sparkles",
          size: 24,
          node: [
            [
              "path",
              {
                d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
                key: "1s2grr"
              }
            ],
            ["path", { d: "M20 2v4", key: "1rf3ol" }],
            ["path", { d: "M22 4h-4", key: "gwowj6" }],
            ["circle", { cx: "4", cy: "20", r: "2", key: "6kqj1y" }]
          ],
          aliases: ["stars"]
        };
        __iconData5.node;
        Sparkles2 = createLucideIcon(__iconData5);
      }
    });

    // node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/sun.mjs
    var sun_exports = {};
    __export(sun_exports, {
      __iconData: () => __iconData6,
      default: () => Sun
    });
    var __iconData6, Sun;
    var init_sun = __esm({
      "node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/sun.mjs"() {
        init_createLucideIcon();
        __iconData6 = {
          name: "sun",
          size: 24,
          node: [
            ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }],
            ["path", { d: "M12 2v2", key: "tus03m" }],
            ["path", { d: "M12 20v2", key: "1lh1kg" }],
            ["path", { d: "m4.93 4.93 1.41 1.41", key: "149t6j" }],
            ["path", { d: "m17.66 17.66 1.41 1.41", key: "ptbguv" }],
            ["path", { d: "M2 12h2", key: "1t8f8n" }],
            ["path", { d: "M20 12h2", key: "1q8mjw" }],
            ["path", { d: "m6.34 17.66-1.41 1.41", key: "1m8zz5" }],
            ["path", { d: "m19.07 4.93-1.41 1.41", key: "1shlcs" }]
          ]
        };
        __iconData6.node;
        Sun = createLucideIcon(__iconData6);
      }
    });

    // node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/flame.mjs
    var flame_exports = {};
    __export(flame_exports, {
      __iconData: () => __iconData7,
      default: () => Flame
    });
    var __iconData7, Flame;
    var init_flame = __esm({
      "node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/flame.mjs"() {
        init_createLucideIcon();
        __iconData7 = {
          name: "flame",
          size: 24,
          node: [
            [
              "path",
              {
                d: "M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4",
                key: "1slcih"
              }
            ]
          ]
        };
        __iconData7.node;
        Flame = createLucideIcon(__iconData7);
      }
    });

    // node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/clock.mjs
    var clock_exports = {};
    __export(clock_exports, {
      __iconData: () => __iconData8,
      default: () => Clock
    });
    var __iconData8, Clock;
    var init_clock = __esm({
      "node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/clock.mjs"() {
        init_createLucideIcon();
        __iconData8 = {
          name: "clock",
          size: 24,
          node: [
            ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
            ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }]
          ]
        };
        __iconData8.node;
        Clock = createLucideIcon(__iconData8);
      }
    });

    // node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/eighth-notes.mjs
    var __iconData9, EighthNotes;
    var init_eighth_notes = __esm({
      "node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/eighth-notes.mjs"() {
        init_createLucideIcon();
        __iconData9 = {
          name: "eighth-notes",
          size: 24,
          node: [
            ["path", { d: "M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19", key: "uy6ho8" }],
            ["circle", { cx: "18", cy: "16", r: "3", key: "1hluhg" }],
            ["circle", { cx: "6", cy: "19", r: "3", key: "1kj8tv" }]
          ],
          aliases: ["music"]
        };
        __iconData9.node;
        EighthNotes = createLucideIcon(__iconData9);
      }
    });

    // node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/music.mjs
    var music_exports = {};
    __export(music_exports, {
      default: () => EighthNotes
    });
    var init_music = __esm({
      "node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/music.mjs"() {
        init_eighth_notes();
      }
    });

    // node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/star.mjs
    var star_exports = {};
    __export(star_exports, {
      __iconData: () => __iconData10,
      default: () => Star2
    });
    var __iconData10, Star2;
    var init_star = __esm({
      "node_modules/.pnpm/lucide-react@1.73.0_react@19.3.1/node_modules/lucide-react/dist/esm/icons/star.mjs"() {
        init_createLucideIcon();
        __iconData10 = {
          name: "star",
          size: 24,
          node: [
            [
              "path",
              {
                d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
                key: "r04s7s"
              }
            ]
          ]
        };
        __iconData10.node;
        Star2 = createLucideIcon(__iconData10);
      }
    });

    // src/folia-adapters/shims/theme-icons.ts
    var theme_icons_exports = {};
    __export(theme_icons_exports, {
      default: () => theme_icons_default
    });
    var theme_icons_default;
    var init_theme_icons = __esm({
      "src/folia-adapters/shims/theme-icons.ts"() {
        theme_icons_default = {
          "moon": () => Promise.resolve().then(() => (init_moon(), moon_exports)),
          "cloud-rain": () => Promise.resolve().then(() => (init_cloud_rain(), cloud_rain_exports)),
          "heart": () => Promise.resolve().then(() => (init_heart(), heart_exports)),
          "leaf": () => Promise.resolve().then(() => (init_leaf(), leaf_exports)),
          "sparkles": () => Promise.resolve().then(() => (init_sparkles(), sparkles_exports)),
          "sun": () => Promise.resolve().then(() => (init_sun(), sun_exports)),
          "flame": () => Promise.resolve().then(() => (init_flame(), flame_exports)),
          "clock": () => Promise.resolve().then(() => (init_clock(), clock_exports)),
          "music": () => Promise.resolve().then(() => (init_music(), music_exports)),
          "star": () => Promise.resolve().then(() => (init_star(), star_exports))
        };
      }
    });

    // src/folia-build/backgrounds-entry.tsx
    var backgrounds_entry_exports = {};
    __export(backgrounds_entry_exports, {
      DAYLIGHT_THEME: () => DAYLIGHT_THEME,
      DEFAULT_LATENT_BACKGROUND_TUNING: () => DEFAULT_LATENT_BACKGROUND_TUNING,
      DEFAULT_MONET_BACKGROUND_TUNING: () => DEFAULT_MONET_BACKGROUND_TUNING,
      DEFAULT_NOMAND_BACKGROUND_TUNING: () => DEFAULT_NOMAND_BACKGROUND_TUNING,
      DEFAULT_SORA_BACKGROUND_TUNING: () => DEFAULT_SORA_BACKGROUND_TUNING,
      DEFAULT_THEME: () => DEFAULT_THEME,
      DEFAULT_VISUALIZER_BACKGROUND_MODE: () => DEFAULT_VISUALIZER_BACKGROUND_MODE,
      FirstFrameContext: () => FirstFrameContext,
      OpeningContext: () => OpeningContext,
      VISUALIZER_BACKGROUND_MODE_IDS: () => VISUALIZER_BACKGROUND_MODE_IDS,
      VISUALIZER_BACKGROUND_REGISTRY: () => VISUALIZER_BACKGROUND_REGISTRY,
      VisualizerBackgroundRenderer: () => VisualizerBackgroundRenderer_default,
      VisualizerRenderer: () => VisualizerRenderer_default,
      applyAiThemeDecorationPreference: () => applyAiThemeDecorationPreference,
      extractColors: () => extractColors,
      generateBuiltinDualTheme: () => generateBuiltinDualTheme,
      getVisualizerBackgroundRegistryEntry: () => getVisualizerBackgroundRegistryEntry,
      hasVisualizerBackgroundMode: () => hasVisualizerBackgroundMode,
      liveBeatEffects: () => liveBeatEffects,
      registerStyles: () => registerStyles,
      resolveStoredLatentBackgroundTuning: () => resolveStoredLatentBackgroundTuning,
      resolveStoredMonetBackgroundTuning: () => resolveStoredMonetBackgroundTuning,
      resolveStoredNomandBackgroundTuning: () => resolveStoredNomandBackgroundTuning,
      sanitizeUrlBackgroundItem: () => sanitizeUrlBackgroundItem,
      subtitleLayout: () => subtitleOverlayLayout_exports
    });

    // folia/src/utils/urlBackground.ts
    var normalizeUrlBackgroundUrl = (value) => {
      if (typeof value !== "string") {
        return null;
      }
      const trimmed = value.trim();
      if (!trimmed) {
        return null;
      }
      const candidate = trimmed.includes("://") ? trimmed : `https://${trimmed}`;
      try {
        const parsed = new URL(candidate);
        return parsed.protocol === "http:" || parsed.protocol === "https:" ? parsed.href : null;
      } catch {
        return null;
      }
    };
    var sanitizeUrlBackgroundItem = (value) => {
      if (!value || typeof value !== "object") {
        return null;
      }
      const item = value;
      const id = typeof item.id === "string" ? item.id.trim() : "";
      const url = normalizeUrlBackgroundUrl(item.url);
      if (!id || !url) {
        return null;
      }
      const note = typeof item.note === "string" && item.note.trim() ? item.note.trim() : url;
      return { id, url, note };
    };

    // folia/src/components/visualizer/backgrounds/latent/tuning.ts
    init_types();
    init_tuningDefinition();
    var resolveLatentDisplayMode = (value) => value === "dithering" || value === "mesh" || value === "both" ? value : DEFAULT_LATENT_BACKGROUND_TUNING.displayMode;
    var resolveLatentColorSource = (value) => value === "cover-only" ? "cover-only" : DEFAULT_LATENT_BACKGROUND_TUNING.colorSource;
    var clampLatentNumber = (value, fallback, min, max) => Math.min(max, Math.max(min, typeof value === "number" && Number.isFinite(value) ? value : fallback));
    var resolveStoredLatentBackgroundTuning = (parsed) => ({
      displayMode: resolveLatentDisplayMode(parsed.displayMode),
      colorSource: resolveLatentColorSource(parsed.colorSource),
      dynamicOnlyInPlayer: typeof parsed.dynamicOnlyInPlayer === "boolean" ? parsed.dynamicOnlyInPlayer : DEFAULT_LATENT_BACKGROUND_TUNING.dynamicOnlyInPlayer,
      enhancedBeatResponse: typeof parsed.enhancedBeatResponse === "boolean" ? parsed.enhancedBeatResponse : DEFAULT_LATENT_BACKGROUND_TUNING.enhancedBeatResponse,
      ditheringSpeed: clampLatentNumber(parsed.ditheringSpeed, DEFAULT_LATENT_BACKGROUND_TUNING.ditheringSpeed, 0, 2),
      ditheringAudioSpeed: clampLatentNumber(parsed.ditheringAudioSpeed, DEFAULT_LATENT_BACKGROUND_TUNING.ditheringAudioSpeed, 0, 2),
      ditheringSize: clampLatentNumber(parsed.ditheringSize, DEFAULT_LATENT_BACKGROUND_TUNING.ditheringSize, 0.5, 8),
      ditheringOpacity: clampLatentNumber(parsed.ditheringOpacity, DEFAULT_LATENT_BACKGROUND_TUNING.ditheringOpacity, 0, 1),
      meshSpeed: clampLatentNumber(parsed.meshSpeed, DEFAULT_LATENT_BACKGROUND_TUNING.meshSpeed, 0, 2),
      meshAudioSpeed: clampLatentNumber(parsed.meshAudioSpeed, DEFAULT_LATENT_BACKGROUND_TUNING.meshAudioSpeed, 0, 2),
      meshDistortion: clampLatentNumber(parsed.meshDistortion, DEFAULT_LATENT_BACKGROUND_TUNING.meshDistortion, 0, 2),
      meshSwirl: clampLatentNumber(parsed.meshSwirl, DEFAULT_LATENT_BACKGROUND_TUNING.meshSwirl, 0, 1),
      overlayEnabled: typeof parsed.overlayEnabled === "boolean" ? parsed.overlayEnabled : DEFAULT_LATENT_BACKGROUND_TUNING.overlayEnabled,
      overlayOpacity: clampLatentNumber(parsed.overlayOpacity, DEFAULT_LATENT_BACKGROUND_TUNING.overlayOpacity, 0, 1)
    });
    var tuning_default = defineBackgroundTuning({
      mode: "latent",
      defaults: DEFAULT_LATENT_BACKGROUND_TUNING,
      settingsKey: "latentBackgroundTuning",
      settingsSetterKey: "handleSetLatentBackgroundTuning",
      settingsResetterKey: "handleResetLatentBackgroundTuning",
      storage: {
        key: "latent_background_tuning",
        read: resolveStoredLatentBackgroundTuning,
        merge: (held2, patch) => resolveStoredLatentBackgroundTuning({ ...held2, ...patch }),
        resetNotice: "notifications.latentBgReset"
      }
    });

    // folia/src/components/visualizer/backgrounds/monet/tuning.ts
    init_types();
    init_tuningDefinition();

    // src/folia-adapters/components/visualizer/backgrounds/monet/imageUpload.ts
    var monetBackgroundImageActions = () => ({});

    // folia/src/components/visualizer/backgrounds/monet/tuning.ts
    var backgroundSource = (value) => value === "uploaded-global" ? "uploaded-global" : DEFAULT_MONET_BACKGROUND_TUNING.backgroundSource;
    var backgroundLayout = (value) => value === "full-overlay" || value === "half-pane-gradient" ? value : DEFAULT_MONET_BACKGROUND_TUNING.backgroundLayout;
    var washColorMode = (value) => value === "custom" ? "custom" : DEFAULT_MONET_BACKGROUND_TUNING.backgroundWashColorMode;
    var inRange = (min, max) => (value, fallback) => Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback;
    var blurPx = inRange(0, 60);
    var unitInterval = inRange(0, 1);
    var saturation = inRange(0, 2);
    var offsetX = inRange(-40, 40);
    var hexColor = (value, fallback) => {
      if (typeof value !== "string") {
        return fallback;
      }
      const trimmed = value.trim();
      const withoutHash = trimmed.startsWith("#") ? trimmed.slice(1) : trimmed;
      if (!/^[0-9a-fA-F]{6}$/.test(withoutHash)) {
        return fallback;
      }
      return `#${withoutHash.toLowerCase()}`;
    };
    var resolveStoredMonetBackgroundTuning = (parsed) => ({
      backgroundSource: backgroundSource(parsed.backgroundSource),
      backgroundLayout: backgroundLayout(parsed.backgroundLayout),
      backgroundBlurPx: blurPx(
        parsed.backgroundBlurPx ?? DEFAULT_MONET_BACKGROUND_TUNING.backgroundBlurPx,
        DEFAULT_MONET_BACKGROUND_TUNING.backgroundBlurPx
      ),
      backgroundOverlayOpacity: unitInterval(
        parsed.backgroundOverlayOpacity ?? DEFAULT_MONET_BACKGROUND_TUNING.backgroundOverlayOpacity,
        DEFAULT_MONET_BACKGROUND_TUNING.backgroundOverlayOpacity
      ),
      backgroundGrayscale: unitInterval(
        parsed.backgroundGrayscale ?? DEFAULT_MONET_BACKGROUND_TUNING.backgroundGrayscale,
        DEFAULT_MONET_BACKGROUND_TUNING.backgroundGrayscale
      ),
      backgroundSaturation: saturation(
        parsed.backgroundSaturation ?? DEFAULT_MONET_BACKGROUND_TUNING.backgroundSaturation,
        DEFAULT_MONET_BACKGROUND_TUNING.backgroundSaturation
      ),
      backgroundWash: unitInterval(
        parsed.backgroundWash ?? DEFAULT_MONET_BACKGROUND_TUNING.backgroundWash,
        DEFAULT_MONET_BACKGROUND_TUNING.backgroundWash
      ),
      backgroundHalfPaneOffsetX: offsetX(
        parsed.backgroundHalfPaneOffsetX ?? DEFAULT_MONET_BACKGROUND_TUNING.backgroundHalfPaneOffsetX,
        DEFAULT_MONET_BACKGROUND_TUNING.backgroundHalfPaneOffsetX
      ),
      backgroundWashColorMode: washColorMode(parsed.backgroundWashColorMode),
      backgroundWashCustomColor: hexColor(
        parsed.backgroundWashCustomColor,
        DEFAULT_MONET_BACKGROUND_TUNING.backgroundWashCustomColor
      ),
      backgroundDriftEnabled: parsed.backgroundDriftEnabled ?? DEFAULT_MONET_BACKGROUND_TUNING.backgroundDriftEnabled,
      backgroundDriftStrength: unitInterval(
        parsed.backgroundDriftStrength ?? DEFAULT_MONET_BACKGROUND_TUNING.backgroundDriftStrength,
        DEFAULT_MONET_BACKGROUND_TUNING.backgroundDriftStrength
      ),
      backgroundStreaksEnabled: parsed.backgroundStreaksEnabled ?? DEFAULT_MONET_BACKGROUND_TUNING.backgroundStreaksEnabled
    });
    var tuning_default2 = defineBackgroundTuning({
      mode: "monet",
      defaults: DEFAULT_MONET_BACKGROUND_TUNING,
      settingsKey: "monetBackgroundTuning",
      settingsSetterKey: "handleSetMonetBackgroundTuning",
      settingsResetterKey: "handleResetMonetBackgroundTuning",
      storage: {
        key: "monet_background_tuning",
        // Before this background had a key of its own, its settings lay in the monet style's.
        olderKeys: ["monet_tuning"],
        read: resolveStoredMonetBackgroundTuning,
        merge: (held2, patch) => resolveStoredMonetBackgroundTuning({ ...held2, ...patch }),
        resetNotice: "notifications.monetBgReset",
        actions: monetBackgroundImageActions
      }
    });

    // folia/src/components/visualizer/backgrounds/nomand/tuning.ts
    init_types();
    init_tuningDefinition();
    var resolveNomandBackgroundSource = (value) => value === "uploaded-global" ? "uploaded-global" : DEFAULT_NOMAND_BACKGROUND_TUNING.imageSource;
    var resolveNomandDitheringType = (value) => value === "2x2" || value === "4x4" || value === "8x8" ? value : DEFAULT_NOMAND_BACKGROUND_TUNING.ditheringType;
    var resolveNomandBackgroundEffect = (value) => value === "fluted-glass" || value === "paper-texture" || value === "halftone-dots" || value === "lens-distortion" || value === "dithering" ? value : DEFAULT_NOMAND_BACKGROUND_TUNING.effect;
    var clampNomandEffectValue = (value, fallback, min = 0, max = 1) => Math.min(max, Math.max(min, typeof value === "number" && Number.isFinite(value) ? value : fallback));
    var resolveStoredNomandBackgroundTuning = (parsed) => ({
      imageSource: resolveNomandBackgroundSource(parsed.imageSource),
      effect: resolveNomandBackgroundEffect(parsed.effect),
      ditheringType: resolveNomandDitheringType(parsed.ditheringType),
      size: Math.min(20, Math.max(0.5, Number.isFinite(parsed.size) ? parsed.size : DEFAULT_NOMAND_BACKGROUND_TUNING.size)),
      colorSteps: Math.min(7, Math.max(1, Math.round(Number.isFinite(parsed.colorSteps) ? parsed.colorSteps : DEFAULT_NOMAND_BACKGROUND_TUNING.colorSteps))),
      originalColors: parsed.originalColors ?? DEFAULT_NOMAND_BACKGROUND_TUNING.originalColors,
      inverted: parsed.inverted ?? DEFAULT_NOMAND_BACKGROUND_TUNING.inverted,
      flutedGlassSize: clampNomandEffectValue(
        parsed.flutedGlassSize,
        DEFAULT_NOMAND_BACKGROUND_TUNING.flutedGlassSize,
        0.1
      ),
      flutedGlassDistortion: clampNomandEffectValue(
        parsed.flutedGlassDistortion,
        DEFAULT_NOMAND_BACKGROUND_TUNING.flutedGlassDistortion
      ),
      flutedGlassBlur: clampNomandEffectValue(
        parsed.flutedGlassBlur,
        DEFAULT_NOMAND_BACKGROUND_TUNING.flutedGlassBlur
      ),
      paperTextureContrast: clampNomandEffectValue(
        parsed.paperTextureContrast,
        DEFAULT_NOMAND_BACKGROUND_TUNING.paperTextureContrast
      ),
      paperTextureRoughness: clampNomandEffectValue(
        parsed.paperTextureRoughness,
        DEFAULT_NOMAND_BACKGROUND_TUNING.paperTextureRoughness
      ),
      paperTextureFiber: clampNomandEffectValue(
        parsed.paperTextureFiber,
        DEFAULT_NOMAND_BACKGROUND_TUNING.paperTextureFiber
      ),
      halftoneDotsSize: clampNomandEffectValue(
        parsed.halftoneDotsSize,
        DEFAULT_NOMAND_BACKGROUND_TUNING.halftoneDotsSize,
        0.1
      ),
      halftoneDotsRadius: clampNomandEffectValue(
        parsed.halftoneDotsRadius,
        DEFAULT_NOMAND_BACKGROUND_TUNING.halftoneDotsRadius,
        0.1,
        2
      ),
      halftoneDotsContrast: clampNomandEffectValue(
        parsed.halftoneDotsContrast,
        DEFAULT_NOMAND_BACKGROUND_TUNING.halftoneDotsContrast
      ),
      halftoneDotsOriginalColors: parsed.halftoneDotsOriginalColors ?? DEFAULT_NOMAND_BACKGROUND_TUNING.halftoneDotsOriginalColors,
      halftoneDotsInverted: parsed.halftoneDotsInverted ?? DEFAULT_NOMAND_BACKGROUND_TUNING.halftoneDotsInverted,
      lensDistortionSpread: clampNomandEffectValue(
        parsed.lensDistortionSpread,
        DEFAULT_NOMAND_BACKGROUND_TUNING.lensDistortionSpread
      ),
      lensDistortionBulge: clampNomandEffectValue(
        parsed.lensDistortionBulge,
        DEFAULT_NOMAND_BACKGROUND_TUNING.lensDistortionBulge,
        -1,
        1
      ),
      lensDistortionDispersion: clampNomandEffectValue(
        parsed.lensDistortionDispersion,
        DEFAULT_NOMAND_BACKGROUND_TUNING.lensDistortionDispersion
      ),
      overlayEnabled: typeof parsed.overlayEnabled === "boolean" ? parsed.overlayEnabled : DEFAULT_NOMAND_BACKGROUND_TUNING.overlayEnabled,
      overlayOpacity: Math.min(1, Math.max(
        0,
        Number.isFinite(parsed.overlayOpacity) ? parsed.overlayOpacity : DEFAULT_NOMAND_BACKGROUND_TUNING.overlayOpacity
      ))
    });
    var tuning_default3 = defineBackgroundTuning({
      mode: "nomand",
      defaults: DEFAULT_NOMAND_BACKGROUND_TUNING,
      settingsKey: "nomandBackgroundTuning",
      settingsSetterKey: "handleSetNomandBackgroundTuning",
      settingsResetterKey: "handleResetNomandBackgroundTuning",
      storage: {
        key: "nomand_background_tuning",
        read: resolveStoredNomandBackgroundTuning,
        merge: (held2, patch) => resolveStoredNomandBackgroundTuning({ ...held2, ...patch }),
        resetNotice: "notifications.nomandBgReset"
      }
    });

    // folia/src/utils/lyrics/subtitleOverlayLayout.ts
    var subtitleOverlayLayout_exports = {};
    __export(subtitleOverlayLayout_exports, {
      DEFAULT_SUBTITLE_OVERLAY_LAYOUT: () => DEFAULT_SUBTITLE_OVERLAY_LAYOUT,
      SUBTITLE_OVERLAY_FOLLOW_ROWS: () => SUBTITLE_OVERLAY_FOLLOW_ROWS,
      SUBTITLE_OVERLAY_SINGLE_ROWS: () => SUBTITLE_OVERLAY_SINGLE_ROWS,
      getSubtitleOverlayRowCount: () => getSubtitleOverlayRowCount,
      getSubtitleOverlayRows: () => getSubtitleOverlayRows,
      parseSubtitleOverlayLayout: () => parseSubtitleOverlayLayout,
      subtitleOverlayLayoutFromContentMode: () => subtitleOverlayLayoutFromContentMode,
      subtitleOverlayPreviewsUpcoming: () => subtitleOverlayPreviewsUpcoming,
      withSubtitleOverlayRow: () => withSubtitleOverlayRow,
      withSubtitleOverlayRowCount: () => withSubtitleOverlayRowCount,
      withSubtitleOverlayUpcomingPreview: () => withSubtitleOverlayUpcomingPreview
    });
    var SUBTITLE_OVERLAY_SINGLE_ROWS = ["current", "translation", "romanization"];
    var SUBTITLE_OVERLAY_FOLLOW_ROWS = ["next", "translation", "romanization"];
    var DEFAULT_SUBTITLE_OVERLAY_LAYOUT = "translation";
    var ROWS_ONLY_SUFFIX = "|only";
    var isSingleRow = (value) => SUBTITLE_OVERLAY_SINGLE_ROWS.includes(value);
    var isFollowRow = (value) => SUBTITLE_OVERLAY_FOLLOW_ROWS.includes(value);
    var parseRowsLayout = (value) => {
      const rows = value.split("+");
      if (rows.length > 3 || !isSingleRow(rows[0])) return null;
      return rows.slice(1).every(isFollowRow) ? value : null;
    };
    var parseSubtitleOverlayLayout = (value) => {
      if (typeof value !== "string") return null;
      const rowsOnly = value.endsWith(ROWS_ONLY_SUFFIX);
      const rows = parseRowsLayout(rowsOnly ? value.slice(0, -ROWS_ONLY_SUFFIX.length) : value);
      if (!rows) return null;
      return rowsOnly ? `${rows}${ROWS_ONLY_SUFFIX}` : rows;
    };
    var subtitleOverlayPreviewsUpcoming = (layout) => !layout.endsWith(ROWS_ONLY_SUFFIX);
    var rowsLayoutOf = (layout) => subtitleOverlayPreviewsUpcoming(layout) ? layout : layout.slice(0, -ROWS_ONLY_SUFFIX.length);
    var withSubtitleOverlayUpcomingPreview = (layout, previewsUpcoming) => {
      const rows = rowsLayoutOf(layout);
      return previewsUpcoming ? rows : `${rows}${ROWS_ONLY_SUFFIX}`;
    };
    var getSubtitleOverlayRows = (layout) => rowsLayoutOf(layout).split("+");
    var getSubtitleOverlayRowCount = (layout) => getSubtitleOverlayRows(layout).length;
    var replaceRows = (layout, rows) => {
      const parsed = parseRowsLayout(rows.join("+"));
      return parsed ? withSubtitleOverlayUpcomingPreview(parsed, subtitleOverlayPreviewsUpcoming(layout)) : null;
    };
    var withSubtitleOverlayRowCount = (layout, count) => {
      const rows = getSubtitleOverlayRows(layout);
      if (count === 1) {
        if (rows.length === 1) return layout;
        const single = rows.find((row) => row === "translation" || row === "romanization") ?? "current";
        return replaceRows(layout, [single]) ?? layout;
      }
      const first = rows.length === 1 ? "current" : rows[0];
      const follows = rows.length === 1 ? [rows[0] === "current" ? "next" : rows[0]] : rows.slice(1);
      while (follows.length < count - 1) {
        follows.push(["translation", "romanization", "next"].find((row) => row !== first && !follows.includes(row)) ?? "next");
      }
      return replaceRows(layout, [first, ...follows.slice(0, count - 1)]) ?? layout;
    };
    var withSubtitleOverlayRow = (layout, index, source) => {
      const rows = getSubtitleOverlayRows(layout);
      if (index < 0 || index >= rows.length) return layout;
      const next = rows.map((row, at) => at === index ? source : row);
      if (index === 0) {
        for (let at = 1; at < next.length; at += 1) {
          if (next[at] !== source) continue;
          next[at] = ["translation", "romanization"].find((row) => !next.includes(row)) ?? "next";
        }
      }
      return replaceRows(layout, next) ?? layout;
    };
    var subtitleOverlayLayoutFromContentMode = (mode) => {
      if (mode === "romanization") return "romanization";
      if (mode === "both") return "current+romanization+translation";
      if (mode === "none") return "current+next";
      return "translation";
    };

    // folia/src/services/baseThemes.ts
    var DEFAULT_THEME = {
      name: "Midnight Default",
      backgroundColor: "#09090b",
      // zinc-950
      primaryColor: "#f4f4f5",
      // zinc-100
      accentColor: "#f4f4f5",
      // zinc-100
      secondaryColor: "#71717a",
      // zinc-500
      fontStyle: "sans",
      animationIntensity: "normal"
    };
    var DAYLIGHT_THEME = {
      name: "Daylight Default",
      backgroundColor: "#f5f5f4",
      // stone-100 (Pearl White-ish)
      primaryColor: "#1c1917",
      // stone-900
      accentColor: "#ea580c",
      // orange-600
      secondaryColor: "#44403c",
      // stone-700
      fontStyle: "sans",
      animationIntensity: "normal"
    };

    // folia/src/utils/textMeasureCache.ts
    var rememberBounded = (cache, key, value, limit) => {
      if (!cache.has(key) && cache.size >= limit) {
        const oldest = cache.keys().next();
        if (!oldest.done) cache.delete(oldest.value);
      }
      cache.set(key, value);
      return value;
    };
    var measurePrefixOffsets = (graphemes, measurePrefix) => {
      const offsets = new Array(graphemes.length + 1).fill(0);
      for (let count = 1; count <= graphemes.length; count += 1) {
        offsets[count] = measurePrefix(graphemes.slice(0, count).join(""), count, offsets[count - 1]);
      }
      return offsets;
    };

    // folia/src/utils/colorMix.ts
    var clamp = (value, min, max) => Math.max(min, Math.min(max, value));
    var mix = (from, to, amount) => from + (to - from) * amount;
    var FALLBACK_RGB = { r: 255, g: 255, b: 255 };
    var isFiniteChannel = (value) => Number.isFinite(value);
    var formatRgba = (channels, alpha) => `rgba(${Math.round(clamp(channels.r, 0, 255))}, ${Math.round(clamp(channels.g, 0, 255))}, ${Math.round(clamp(channels.b, 0, 255))}, ${alpha})`;
    var readColor = (normalizedColor) => {
      if (!normalizedColor) return "fallback";
      if (normalizedColor.startsWith("#")) {
        const hex = normalizedColor.slice(1);
        const parse = (value) => Number.parseInt(value, 16);
        if (/^[0-9a-fA-F]{3}$/.test(hex)) {
          return {
            r: parse(hex[0] + hex[0]),
            g: parse(hex[1] + hex[1]),
            b: parse(hex[2] + hex[2])
          };
        }
        if (/^[0-9a-fA-F]{6}$/.test(hex)) {
          return {
            r: parse(hex.slice(0, 2)),
            g: parse(hex.slice(2, 4)),
            b: parse(hex.slice(4, 6))
          };
        }
        return "fallback";
      }
      const rgbMatch = normalizedColor.match(/^rgba?\(([^)]+)\)$/);
      if (rgbMatch) {
        const [r, g, b] = rgbMatch[1].split(",").slice(0, 3).map((part) => Number.parseFloat(part.trim()));
        if ([r, g, b].every(isFiniteChannel)) {
          return { r, g, b };
        }
        return "fallback";
      }
      return "passthrough";
    };
    var parsedColors = /* @__PURE__ */ new Map();
    var PARSED_COLOR_LIMIT = 512;
    var parseColor = (color) => {
      const normalized = typeof color === "string" ? color.trim() : "";
      let parsed = parsedColors.get(normalized);
      if (parsed === void 0) {
        parsed = rememberBounded(parsedColors, normalized, readColor(normalized), PARSED_COLOR_LIMIT);
      }
      return { normalized, parsed };
    };
    var colorWithAlpha = (color, alpha) => {
      const normalizedAlpha = clamp(alpha, 0, 1);
      const { normalized, parsed } = parseColor(color);
      if (parsed === "passthrough") return normalized;
      return formatRgba(parsed === "fallback" ? FALLBACK_RGB : parsed, normalizedAlpha);
    };
    var parseColorChannels = (color) => {
      const { parsed } = parseColor(color);
      return typeof parsed === "string" ? null : { ...parsed };
    };
    var mixColors = (from, to, amount, alpha = 1) => {
      const normalizedAmount = clamp(amount, 0, 1);
      const fromParsed = parseColor(from).parsed;
      const toParsed = parseColor(to).parsed;
      if (typeof fromParsed === "string" || typeof toParsed === "string") {
        return colorWithAlpha(normalizedAmount >= 0.5 ? to : from, alpha);
      }
      return `rgba(${Math.round(mix(fromParsed.r, toParsed.r, normalizedAmount))}, ${Math.round(mix(fromParsed.g, toParsed.g, normalizedAmount))}, ${Math.round(mix(fromParsed.b, toParsed.b, normalizedAmount))}, ${clamp(alpha, 0, 1)})`;
    };

    // folia/src/utils/themeColorMath.ts
    var clamp01 = (value) => Math.max(0, Math.min(1, value));
    var clampChannel = (value) => Math.max(0, Math.min(255, Math.round(value)));
    var normalizeHue = (hue) => (hue % 360 + 360) % 360;
    var parseThemeColor = (value) => {
      const channels = typeof value === "string" ? parseColorChannels(value) : null;
      if (!channels) {
        return null;
      }
      return {
        r: clampChannel(channels.r),
        g: clampChannel(channels.g),
        b: clampChannel(channels.b)
      };
    };
    var rgbToHex = ({ r, g, b }) => `#${[r, g, b].map((channel) => clampChannel(channel).toString(16).padStart(2, "0")).join("")}`;
    var rgbToHsl = ({ r, g, b }) => {
      const red = clampChannel(r) / 255;
      const green = clampChannel(g) / 255;
      const blue = clampChannel(b) / 255;
      const max = Math.max(red, green, blue);
      const min = Math.min(red, green, blue);
      const delta = max - min;
      const lightness = (max + min) / 2;
      if (delta === 0) {
        return { h: 0, s: 0, l: lightness };
      }
      const saturation2 = delta / (1 - Math.abs(2 * lightness - 1));
      let hue;
      if (max === red) {
        hue = (green - blue) / delta % 6;
      } else if (max === green) {
        hue = (blue - red) / delta + 2;
      } else {
        hue = (red - green) / delta + 4;
      }
      return { h: normalizeHue(hue * 60), s: clamp01(saturation2), l: clamp01(lightness) };
    };
    var hslToRgb = ({ h, s, l }) => {
      const hue = normalizeHue(h);
      const saturation2 = clamp01(s);
      const lightness = clamp01(l);
      const chroma = (1 - Math.abs(2 * lightness - 1)) * saturation2;
      const secondary = chroma * (1 - Math.abs(hue / 60 % 2 - 1));
      const offset = lightness - chroma / 2;
      const sector = Math.floor(hue / 60) % 6;
      const [r, g, b] = sector === 0 ? [chroma, secondary, 0] : sector === 1 ? [secondary, chroma, 0] : sector === 2 ? [0, chroma, secondary] : sector === 3 ? [0, secondary, chroma] : sector === 4 ? [secondary, 0, chroma] : [chroma, 0, secondary];
      return {
        r: clampChannel((r + offset) * 255),
        g: clampChannel((g + offset) * 255),
        b: clampChannel((b + offset) * 255)
      };
    };
    var hexToHsl = (color) => {
      const parsed = parseThemeColor(color);
      return parsed ? rgbToHsl(parsed) : null;
    };
    var hslToHex = (hsl) => rgbToHex(hslToRgb(hsl));
    var getRelativeLuminance = (color) => {
      const parsed = parseThemeColor(color);
      if (!parsed) return 0;
      const transform = (channel) => {
        const normalized = channel / 255;
        return normalized <= 0.03928 ? normalized / 12.92 : Math.pow((normalized + 0.055) / 1.055, 2.4);
      };
      return 0.2126 * transform(parsed.r) + 0.7152 * transform(parsed.g) + 0.0722 * transform(parsed.b);
    };
    var getContrastRatio = (foreground, background) => {
      const luminanceA = getRelativeLuminance(foreground);
      const luminanceB = getRelativeLuminance(background);
      const [lighter, darker] = luminanceA > luminanceB ? [luminanceA, luminanceB] : [luminanceB, luminanceA];
      return (lighter + 0.05) / (darker + 0.05);
    };
    var getHueDistance = (a, b) => {
      const distance = Math.abs(normalizeHue(a) - normalizeHue(b));
      return Math.min(distance, 360 - distance);
    };
    var adjustLightnessForContrast = (color, background, minRatio, step = 0.02, maxSteps = 50) => {
      const hsl = hexToHsl(color);
      if (!hsl) {
        return color;
      }
      const goDarker = getRelativeLuminance(background) > 0.35;
      const direction = goDarker ? -1 : 1;
      let bestColor = hslToHex(hsl);
      let bestRatio = getContrastRatio(bestColor, background);
      for (let index = 0; index <= maxSteps; index += 1) {
        const lightness = clamp01(hsl.l + direction * step * index);
        const candidate = hslToHex({ ...hsl, l: lightness });
        const ratio = getContrastRatio(candidate, background);
        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestColor = candidate;
        }
        if (ratio >= minRatio) {
          return candidate;
        }
        if (index > 0 && (lightness === 0 || lightness === 1)) {
          break;
        }
      }
      return bestColor;
    };

    // folia/src/utils/builtinTheme/coverPaletteAnalysis.ts
    var MIN_SUPPORT_SATURATION = 0.15;
    var MIN_SUPPORT_HUE_DISTANCE = 25;
    var MAX_SUPPORT_HUE_DISTANCE = 160;
    var MONOCHROME_SATURATION_CEILING = 0.18;
    var getCoverColorScore = ({ s, l }) => s * Math.max(0, 1 - Math.abs(l - 0.5) * 1.2);
    var pickWeighted = (random, entries2) => {
      const total = entries2.reduce((sum, entry) => sum + entry.weight, 0);
      let cursor = random() * total;
      for (const entry of entries2) {
        cursor -= entry.weight;
        if (cursor <= 0) {
          return entry.value;
        }
      }
      return entries2[entries2.length - 1].value;
    };
    var pickBaseColor = (parsedColors2, random) => {
      if (parsedColors2.length === 0) {
        return { h: random() * 360, s: 0.35 + random() * 0.3, l: 0.5 };
      }
      const scored = parsedColors2.reduce((best, candidate) => getCoverColorScore(candidate) > getCoverColorScore(best) ? candidate : best, parsedColors2[0]);
      return getCoverColorScore(scored) > 0.02 ? scored : parsedColors2[0];
    };
    var pickSupportHue = (parsedColors2, base) => {
      const support = parsedColors2.find((candidate) => {
        if (candidate.s < MIN_SUPPORT_SATURATION) return false;
        const distance = getHueDistance(candidate.h, base.h);
        return distance >= MIN_SUPPORT_HUE_DISTANCE && distance <= MAX_SUPPORT_HUE_DISTANCE;
      });
      return support ? support.h : null;
    };
    var pickScheme = (baseSaturation, supportHue, random) => {
      if (supportHue !== null && random() < 0.65) {
        return "duotone";
      }
      return pickWeighted(random, [
        { value: "analogous", weight: 3 },
        { value: "complementary", weight: 2 },
        { value: "split", weight: 2 },
        { value: "triadic", weight: 1.5 },
        { value: "monochrome", weight: baseSaturation < MONOCHROME_SATURATION_CEILING ? 2.5 : 0 }
      ]);
    };
    var resolveAccentHue = (scheme, baseHue, supportHue, random) => {
      const sign = random() < 0.5 ? -1 : 1;
      switch (scheme) {
        case "duotone":
          return supportHue ?? baseHue;
        case "analogous":
          return baseHue + sign * (20 + random() * 15);
        case "complementary":
          return baseHue + 150 + random() * 30;
        case "split":
          return baseHue + (sign < 0 ? 150 : 210);
        case "triadic":
          return baseHue + sign * 120;
        case "monochrome":
        default:
          return baseHue;
      }
    };
    var analyzeCoverPalette = (coverColors, random) => {
      const parsedColors2 = coverColors.map((color) => hexToHsl(color)).filter((color) => color !== null);
      const base = pickBaseColor(parsedColors2, random);
      const supportHue = pickSupportHue(parsedColors2, base);
      const scheme = pickScheme(base.s, supportHue, random);
      const accentJitter = scheme === "monochrome" ? 0 : (random() - 0.5) * 16;
      return {
        baseHue: normalizeHue(base.h),
        baseSaturation: base.s,
        baseLightness: base.l,
        accentHue: normalizeHue(resolveAccentHue(scheme, base.h, supportHue, random) + accentJitter),
        scheme,
        tone: pickWeighted(random, [
          { value: "ink", weight: 3 },
          { value: "tinted", weight: 4 },
          { value: "rich", weight: 2.5 }
        ])
      };
    };

    // folia/src/utils/builtinTheme/themeDescriptionTable.ts
    var NEUTRAL_SATURATION_CEILING = 0.12;
    var LIGHT_DESCRIPTIONS = {
      warm: [
        "\u9633\u5149\u843D\u5728\u7A97\u53F0\u4E0A\uFF0C\u6211\u5FFD\u7136\u60F3\u8D77\u4E86\u90A3\u5E74\u7684\u590F\u5929\u3002",
        "\u6A58\u5B50\u6C7D\u6C34\u7684\u5473\u9053\uFF0C\u4E00\u6574\u4E2A\u4E0B\u5348\u90FD\u6CA1\u6709\u6563\u53BB\u3002",
        "\u6211\u628A\u5FC3\u4E8B\u6652\u5728\u9633\u53F0\uFF0C\u98CE\u4E00\u5439\u5C31\u5168\u90FD\u8DD1\u6389\u4E86\u3002",
        "\u70ED\u6C14\u817E\u817E\u7684\u9EC4\u660F\u91CC\uFF0C\u6211\u4EEC\u8C01\u4E5F\u6CA1\u6709\u5148\u5F00\u53E3\u3002",
        "\u50CF\u662F\u63E1\u7740\u4E00\u9897\u521A\u51FA\u7089\u7684\u7CD6\uFF0C\u70EB\u624B\u5374\u820D\u4E0D\u5F97\u653E\u3002"
      ],
      gold: [
        "\u9EA6\u7530\u7684\u98CE\u4ECE\u8033\u8FB9\u63A0\u8FC7\uFF0C\u6211\u53C8\u60F3\u8D77\u90A3\u6761\u56DE\u5BB6\u7684\u8DEF\u3002",
        "\u5348\u540E\u7684\u5149\u628A\u4E00\u5207\u90FD\u9540\u6210\u871C\u8272\uFF0C\u65F6\u95F4\u6162\u5F97\u50CF\u7CD6\u3002",
        "\u6211\u628A\u8033\u673A\u585E\u8FDB\u8033\u6735\uFF0C\u6574\u4E2A\u4E16\u754C\u5FFD\u7136\u6E29\u67D4\u8D77\u6765\u3002",
        "\u9633\u5149\u7A7F\u8FC7\u6811\u53F6\u7684\u7F1D\u9699\uFF0C\u843D\u6210\u4E00\u5730\u7EC6\u788E\u7684\u91D1\u5B50\u3002",
        "\u9A91\u8F66\u7ECF\u8FC7\u90A3\u6761\u5DF7\u5B50\u65F6\uFF0C\u98CE\u91CC\u5168\u662F\u7A3B\u8349\u7684\u5473\u9053\u3002"
      ],
      green: [
        "\u96E8\u540E\u7684\u9752\u8349\u5473\u94BB\u8FDB\u9F3B\u8154\uFF0C\u6211\u5FFD\u7136\u60F3\u53BB\u5F88\u8FDC\u7684\u5730\u65B9\u3002",
        "\u63A8\u5F00\u7A97\uFF0C\u6574\u4E2A\u6625\u5929\u90FD\u6D8C\u4E86\u8FDB\u6765\uFF0C\u6211\u5374\u8BF4\u4E0D\u51FA\u8BDD\u3002",
        "\u9633\u5149\u843D\u5728\u53F6\u8109\u4E0A\uFF0C\u6211\u6570\u7740\u5B83\u4EEC\u53D1\u5446\u4E86\u4E00\u4E0B\u5348\u3002",
        "\u5C71\u95F4\u7684\u98CE\u5F88\u8F7B\uFF0C\u628A\u6211\u5FC3\u91CC\u7684\u8936\u76B1\u4E5F\u629A\u5E73\u4E86\u3002",
        "\u6211\u8EBA\u5728\u8349\u5730\u4E0A\uFF0C\u542C\u89C1\u8FD9\u4E2A\u4E16\u754C\u5B89\u9759\u5730\u751F\u957F\u3002"
      ],
      blue: [
        "\u6D77\u98CE\u5439\u8FC7\u667E\u6652\u7684\u767D\u886C\u886B\uFF0C\u90A3\u5E74\u590F\u5929\u8FD8\u6CA1\u6709\u7ED3\u675F\u3002",
        "\u63A8\u5F00\u7A97\u662F\u4E00\u6574\u7247\u84DD\uFF0C\u6211\u5FFD\u7136\u4E0D\u60F3\u53BB\u4EFB\u4F55\u5730\u65B9\u4E86\u3002",
        "\u5929\u7A7A\u84DD\u5F97\u4E0D\u50CF\u8BDD\uFF0C\u6211\u628A\u5FC3\u4E8B\u90FD\u5BC4\u7ED9\u4E86\u4E91\u3002",
        "\u6E05\u6668\u7684\u6C34\u6C7D\u8FD8\u6CA1\u6563\uFF0C\u6574\u5EA7\u57CE\u5E02\u90FD\u662F\u6D45\u84DD\u8272\u7684\u3002",
        "\u6211\u6CBF\u7740\u6CB3\u5824\u8D70\u4E86\u5F88\u4E45\uFF0C\u98CE\u4E00\u76F4\u5B89\u9759\u5730\u966A\u7740\u6211\u3002"
      ],
      purple: [
        "\u85B0\u8863\u8349\u7684\u5473\u9053\u5F88\u6DE1\uFF0C\u50CF\u4E00\u6BB5\u5FEB\u8981\u5FD8\u6389\u7684\u5FC3\u4E8B\u3002",
        "\u9EC4\u660F\u628A\u4E91\u67D3\u6210\u6DE1\u7D2B\uFF0C\u6211\u7AD9\u5728\u539F\u5730\u770B\u4E86\u5F88\u4E45\u3002",
        "\u68A6\u9192\u4E4B\u540E\u5929\u5149\u5FAE\u7D2B\uFF0C\u6211\u8FD8\u7559\u5728\u6628\u591C\u7684\u60C5\u8282\u91CC\u3002",
        "\u7D2B\u4E01\u9999\u5F00\u4E86\u6EE1\u6811\uFF0C\u6211\u5374\u53EA\u60F3\u8D77\u4E00\u4E2A\u4EBA\u7684\u540D\u5B57\u3002",
        "\u6211\u628A\u90A3\u5C01\u4FE1\u6298\u6210\u56DB\u6298\uFF0C\u85CF\u8FDB\u4E86\u6625\u5929\u7684\u53E3\u888B\u91CC\u3002"
      ],
      neutral: [
        "\u7070\u767D\u7684\u5929\u7A7A\u4E0B\uFF0C\u6211\u628A\u8033\u673A\u97F3\u91CF\u8C03\u5230\u4E86\u6700\u5927\u3002",
        "\u96FE\u8FD8\u6CA1\u6563\uFF0C\u6574\u5EA7\u57CE\u5E02\u90FD\u50CF\u4E00\u5F20\u8FC7\u66DD\u7684\u65E7\u7167\u7247\u3002",
        "\u6211\u5728\u7A7A\u8361\u7684\u623F\u95F4\u91CC\u5750\u7740\uFF0C\u9633\u5149\u6DE1\u5F97\u51E0\u4E4E\u6CA1\u6709\u3002",
        "\u6240\u6709\u989C\u8272\u90FD\u9000\u53BB\u4E86\uFF0C\u53EA\u5269\u4E0B\u6211\u548C\u8FD9\u6BB5\u65CB\u5F8B\u3002",
        "\u51AC\u5929\u7684\u65E9\u6668\u5F88\u5B89\u9759\uFF0C\u6211\u542C\u89C1\u81EA\u5DF1\u547C\u5438\u7684\u58F0\u97F3\u3002"
      ]
    };
    var DARK_DESCRIPTIONS = {
      warm: [
        "\u4F59\u6E29\u8FD8\u7559\u5728\u6307\u5C16\uFF0C\u591C\u8272\u5DF2\u7ECF\u6F2B\u8FC7\u4E86\u6574\u6761\u8857\u3002",
        "\u7089\u706B\u7184\u4E86\uFF0C\u6211\u4ECD\u5750\u5728\u539F\u5730\u60F3\u90A3\u53E5\u6CA1\u8BF4\u5B8C\u7684\u8BDD\u3002",
        "\u6DF1\u591C\u7684\u7EA2\u706F\u4E00\u95EA\u4E00\u95EA\uFF0C\u50CF\u8C01\u6CA1\u80FD\u8BF4\u51FA\u53E3\u7684\u7231\u3002",
        "\u6211\u5728\u6697\u5904\u70B9\u4E86\u4E00\u652F\u70DF\uFF0C\u628A\u5FC3\u4E8B\u70E7\u6210\u4E86\u7070\u70EC\u3002",
        "\u70ED\u70C8\u8FC7\u540E\u7684\u6C89\u9ED8\u91CC\uFF0C\u6211\u542C\u89C1\u81EA\u5DF1\u7684\u5FC3\u8DF3\u3002"
      ],
      gold: [
        "\u8DEF\u706F\u628A\u5F71\u5B50\u62C9\u5F97\u5F88\u957F\uFF0C\u6211\u4E00\u4E2A\u4EBA\u6162\u6162\u8D70\u56DE\u53BB\u3002",
        "\u591C\u91CC\u7684\u706F\u706B\u50CF\u6563\u843D\u7684\u788E\u91D1\uFF0C\u6211\u6570\u7740\u5B83\u4EEC\u5165\u7761\u3002",
        "\u6211\u5728\u9ED1\u6697\u91CC\u56DE\u5FC6\u90A3\u4E2A\u91D1\u8272\u7684\u4E0B\u5348\uFF0C\u4E45\u4E45\u4E0D\u613F\u9192\u3002",
        "\u79CB\u591C\u7684\u98CE\u6709\u70B9\u51C9\uFF0C\u53EF\u6211\u8FD8\u662F\u4E0D\u60F3\u65E9\u70B9\u56DE\u5BB6\u3002",
        "\u5C4B\u91CC\u53EA\u5269\u4E00\u76CF\u6696\u706F\uFF0C\u7167\u7740\u6211\u8FD8\u6CA1\u5199\u5B8C\u7684\u4FE1\u3002"
      ],
      green: [
        "\u6DF1\u6797\u7684\u591C\u6CA1\u6709\u661F\u661F\uFF0C\u53EA\u6709\u98CE\u7A7F\u8FC7\u6811\u68A2\u7684\u58F0\u97F3\u3002",
        "\u6211\u5728\u6697\u7EFF\u8272\u7684\u591C\u91CC\u8D70\u7740\uFF0C\u50CF\u8D70\u8FDB\u4E86\u4E00\u573A\u65E7\u68A6\u3002",
        "\u591C\u9732\u6CBE\u6E7F\u4E86\u88E4\u811A\uFF0C\u6211\u8FD8\u820D\u4E0D\u5F97\u79BB\u5F00\u8FD9\u7247\u5B89\u9759\u3002",
        "\u6574\u5EA7\u5C71\u90FD\u7761\u7740\u4E86\uFF0C\u53EA\u6709\u6211\u7684\u5FC3\u4E8B\u8FD8\u9192\u7740\u3002",
        "\u82D4\u85D3\u5728\u9ED1\u6697\u91CC\u6084\u6084\u8513\u5EF6\uFF0C\u50CF\u6211\u6CA1\u8BF4\u51FA\u53E3\u7684\u601D\u5FF5\u3002"
      ],
      blue: [
        "\u6DF1\u591C\u7684\u6D77\u628A\u6240\u6709\u58F0\u97F3\u90FD\u541E\u6389\u4E86\uFF0C\u53EA\u5269\u4E0B\u547C\u5438\u3002",
        "\u6211\u5728\u84DD\u8272\u7684\u9ED1\u6697\u91CC\u6F02\u7740\uFF0C\u8C01\u4E5F\u627E\u4E0D\u5230\u6211\u3002",
        "\u7A97\u5916\u4E0B\u7740\u96E8\uFF0C\u6211\u628A\u6574\u4E2A\u591C\u665A\u90FD\u542C\u6210\u4E86\u6F6E\u58F0\u3002",
        "\u661F\u661F\u6C89\u5728\u6D77\u5E95\uFF0C\u6211\u5728\u5CB8\u4E0A\u7B49\u4E00\u53E5\u665A\u5B89\u3002",
        "\u5348\u591C\u7684\u8F66\u7A97\u5916\u4E00\u7247\u6DF1\u84DD\uFF0C\u6211\u4E0D\u60F3\u5230\u7AD9\u3002"
      ],
      purple: [
        "\u66AE\u8272\u4E00\u5BF8\u5BF8\u6C89\u4E0B\u53BB\uFF0C\u6211\u7684\u5FC3\u4E8B\u4E5F\u8DDF\u7740\u6C89\u4E86\u3002",
        "\u7D2B\u8272\u7684\u591C\u91CC\u6211\u505A\u4E86\u4E00\u4E2A\u68A6\uFF0C\u68A6\u91CC\u5168\u662F\u65E7\u65F6\u5149\u3002",
        "\u9713\u8679\u628A\u591C\u8272\u67D3\u6210\u66A7\u6627\u7684\u7D2B\uFF0C\u6211\u4E0D\u6562\u591A\u770B\u4E00\u773C\u3002",
        "\u6211\u5728\u6DF1\u591C\u53CD\u590D\u64AD\u653E\u8FD9\u9996\u6B4C\uFF0C\u50CF\u53CD\u590D\u56DE\u5230\u4E86\u8FC7\u53BB\u3002",
        "\u6708\u5149\u7A7F\u8FC7\u7A97\u5E18\u7684\u7F1D\uFF0C\u628A\u6211\u7684\u5B64\u72EC\u7167\u5F97\u5F88\u8F7B\u3002"
      ],
      neutral: [
        "\u9ED1\u767D\u7684\u591C\u91CC\uFF0C\u6211\u628A\u6240\u6709\u5FC3\u4E8B\u90FD\u8C03\u6210\u4E86\u9759\u97F3\u3002",
        "\u58A8\u8272\u6F2B\u8FC7\u7A97\u53F0\uFF0C\u6211\u5728\u8FD9\u7247\u5B89\u9759\u91CC\u6162\u6162\u6C89\u4E0B\u53BB\u3002",
        "\u6211\u5173\u6389\u4E86\u6240\u6709\u7684\u706F\uFF0C\u53EA\u7559\u8FD9\u9996\u6B4C\u966A\u7740\u6211\u3002",
        "\u6DF1\u591C\u7684\u623F\u95F4\u6CA1\u6709\u989C\u8272\uFF0C\u53EA\u6709\u65CB\u5F8B\u5728\u8F7B\u8F7B\u53D1\u4EAE\u3002",
        "\u4E16\u754C\u5B89\u9759\u5F97\u50CF\u4E00\u573A\u9ED8\u7247\uFF0C\u800C\u6211\u662F\u552F\u4E00\u7684\u89C2\u4F17\u3002"
      ]
    };
    var resolveDescriptionFamily = ({ baseHue, baseSaturation }) => {
      if (baseSaturation < NEUTRAL_SATURATION_CEILING) return "neutral";
      if (baseHue < 45 || baseHue >= 330) return "warm";
      if (baseHue < 105) return "gold";
      if (baseHue < 165) return "green";
      if (baseHue < 255) return "blue";
      return "purple";
    };
    var pickFrom = (items, random) => items[Math.min(items.length - 1, Math.floor(random() * items.length))];
    var pickBuiltinThemeDescriptions = (palette, random) => {
      const family = resolveDescriptionFamily(palette);
      return {
        light: pickFrom(LIGHT_DESCRIPTIONS[family], random),
        dark: pickFrom(DARK_DESCRIPTIONS[family], random)
      };
    };

    // folia/src/utils/builtinTheme/themeNameTable.ts
    var BUILTIN_NAME_SUFFIX = " Built-in";
    var NEUTRAL_SATURATION_CEILING2 = 0.12;
    var NEUTRAL_PREFIXES = ["\u6708\u767D", "\u94F6\u7070", "\u7D20\u58A8", "\u96FE\u767D", "\u7070\u70EC"];
    var HUE_PREFIX_BUCKETS = [
      { maxHue: 20, prefixes: ["\u7EEF\u8272", "\u6731\u7802", "\u73CA\u745A", "\u8D64\u971E", "\u77F3\u69B4"] },
      { maxHue: 45, prefixes: ["\u7425\u73C0", "\u66AE\u5149", "\u6A58\u5149", "\u9EA6\u6D6A", "\u843D\u65E5"] },
      { maxHue: 70, prefixes: ["\u938F\u91D1", "\u7A3B\u9999", "\u8292\u8349", "\u79CB\u9EC4", "\u6C99\u4E18"] },
      { maxHue: 105, prefixes: ["\u65B0\u67F3", "\u9752\u82D4", "\u7AF9\u9732", "\u8349\u6728", "\u6625\u829C"] },
      { maxHue: 165, prefixes: ["\u82D4\u75D5", "\u677E\u98CE", "\u8584\u8377", "\u7FE1\u7FE0", "\u6DF1\u6797"] },
      { maxHue: 205, prefixes: ["\u6F6E\u6C50", "\u96FE\u84DD", "\u6D77\u96FE", "\u5929\u9752", "\u6C40\u6D32"] },
      { maxHue: 255, prefixes: ["\u6DF1\u84DD", "\u975B\u9752", "\u7FA4\u9752", "\u8FDC\u6D0B", "\u84DD\u8C03"] },
      { maxHue: 300, prefixes: ["\u7D2B\u70DF", "\u4E01\u9999", "\u66AE\u972D", "\u7D2B\u68E0", "\u85B0\u8863"] },
      { maxHue: 360, prefixes: ["\u73AB\u5F71", "\u6843\u592D", "\u85D5\u8377", "\u8537\u8587", "\u80ED\u8102"] }
    ];
    var LIGHT_SUFFIXES = ["\u7834\u6653", "\u6668\u5149", "\u5FAE\u5149", "\u521D\u96EA", "\u767D\u663C", "\u6D6E\u4E91", "\u65E5\u7802"];
    var DARK_SUFFIXES = ["\u5B50\u591C", "\u591C\u8272", "\u6DF1\u6F6D", "\u6697\u6D8C", "\u6C89\u591C", "\u591C\u822A", "\u661F\u5C51"];
    var pickFrom2 = (items, random) => items[Math.min(items.length - 1, Math.floor(random() * items.length))];
    var resolveHuePrefixes = (hue) => HUE_PREFIX_BUCKETS.find((bucket) => hue < bucket.maxHue)?.prefixes ?? HUE_PREFIX_BUCKETS[HUE_PREFIX_BUCKETS.length - 1].prefixes;
    var pickBuiltinThemeNames = (palette, random) => {
      const prefixes = palette.baseSaturation < NEUTRAL_SATURATION_CEILING2 ? NEUTRAL_PREFIXES : resolveHuePrefixes(palette.baseHue);
      const prefix = pickFrom2(prefixes, random);
      return {
        light: `${prefix}${pickFrom2(LIGHT_SUFFIXES, random)}${BUILTIN_NAME_SUFFIX}`,
        dark: `${prefix}${pickFrom2(DARK_SUFFIXES, random)}${BUILTIN_NAME_SUFFIX}`
      };
    };

    // folia/src/utils/builtinTheme/themeColorRanges.ts
    var PRIMARY_MIN_CONTRAST = 9;
    var ACCENT_MIN_CONTRAST = 3.2;
    var SECONDARY_MIN_CONTRAST = 4.5;
    var MIN_BACKGROUND_SATURATION = 0.04;
    var BACKGROUND_TONES = {
      ink: {
        darkLightness: [0.055, 0.085],
        darkSaturation: [0.1, 0.22],
        lightLightness: [0.94, 0.965],
        lightSaturation: [0.05, 0.12]
      },
      tinted: {
        darkLightness: [0.075, 0.11],
        darkSaturation: [0.2, 0.36],
        lightLightness: [0.92, 0.95],
        lightSaturation: [0.1, 0.2]
      },
      rich: {
        darkLightness: [0.095, 0.14],
        darkSaturation: [0.32, 0.5],
        lightLightness: [0.9, 0.935],
        lightSaturation: [0.18, 0.3]
      }
    };
    var PRIMARY_RANGES = {
      light: { saturation: [0.15, 0.4], lightness: [0.1, 0.2] },
      dark: { saturation: [0.1, 0.3], lightness: [0.9, 0.96] }
    };
    var ACCENT_RANGES = {
      light: { saturation: [0.55, 0.88], lightness: [0.38, 0.55] },
      dark: { saturation: [0.55, 0.92], lightness: [0.55, 0.72] }
    };
    var SECONDARY_RANGES = {
      light: { saturation: [0.15, 0.45], lightness: [0.32, 0.46] },
      dark: { saturation: [0.15, 0.45], lightness: [0.62, 0.76] }
    };

    // folia/src/utils/builtinTheme/generateBuiltinDualTheme.ts
    var between = (random, [min, max]) => min + random() * (max - min);
    var lerpHue = (from, to, amount) => {
      const delta = (to - from + 540) % 360 - 180;
      return normalizeHue(from + delta * amount);
    };
    var buildBackgroundColor = (mode, palette, random) => {
      const tone = BACKGROUND_TONES[palette.tone];
      const lightnessRange = mode === "dark" ? tone.darkLightness : tone.lightLightness;
      const saturationRange = mode === "dark" ? tone.darkSaturation : tone.lightSaturation;
      const coverWeight = 0.55 + 0.45 * clamp01(palette.baseSaturation / 0.7);
      return hslToHex({
        h: palette.baseHue,
        s: Math.max(MIN_BACKGROUND_SATURATION, between(random, saturationRange) * coverWeight),
        l: between(random, lightnessRange)
      });
    };
    var buildAccentColor = (mode, palette, backgroundColor, primaryColor, random) => {
      const ranges = ACCENT_RANGES[mode];
      const saturation2 = between(random, ranges.saturation);
      const lightness = between(random, ranges.lightness);
      const accent = adjustLightnessForContrast(
        hslToHex({ h: palette.accentHue, s: saturation2, l: lightness }),
        backgroundColor,
        ACCENT_MIN_CONTRAST
      );
      const collidesWithPrimary = getHueDistance(palette.accentHue, palette.baseHue) < 15 && getContrastRatio(accent, primaryColor) < 1.3;
      if (!collidesWithPrimary) {
        return accent;
      }
      return adjustLightnessForContrast(
        hslToHex({ h: normalizeHue(palette.accentHue + 40), s: saturation2, l: lightness }),
        backgroundColor,
        ACCENT_MIN_CONTRAST
      );
    };
    var buildModeTheme = (mode, palette, random, name, description) => {
      const backgroundColor = buildBackgroundColor(mode, palette, random);
      const primaryRanges = PRIMARY_RANGES[mode];
      const primaryColor = adjustLightnessForContrast(
        hslToHex({
          h: palette.baseHue,
          s: between(random, primaryRanges.saturation),
          l: between(random, primaryRanges.lightness)
        }),
        backgroundColor,
        PRIMARY_MIN_CONTRAST
      );
      const accentColor = buildAccentColor(mode, palette, backgroundColor, primaryColor, random);
      const secondaryRanges = SECONDARY_RANGES[mode];
      const secondaryColor = adjustLightnessForContrast(
        hslToHex({
          h: lerpHue(palette.baseHue, palette.accentHue, 0.2 + random() * 0.4),
          s: between(random, secondaryRanges.saturation),
          l: between(random, secondaryRanges.lightness)
        }),
        backgroundColor,
        SECONDARY_MIN_CONTRAST
      );
      return {
        name,
        description,
        backgroundColor,
        primaryColor,
        accentColor,
        secondaryColor,
        fontStyle: "sans",
        animationIntensity: "normal",
        wordColors: [],
        lyricsIcons: [],
        provider: "Built-in"
      };
    };
    var generateBuiltinDualTheme = ({
      coverColors = [],
      random = Math.random
    } = {}) => {
      const palette = analyzeCoverPalette(coverColors, random);
      const names = pickBuiltinThemeNames(palette, random);
      const descriptions = pickBuiltinThemeDescriptions(palette, random);
      return {
        light: buildModeTheme("light", palette, random, names.light, descriptions.light),
        dark: buildModeTheme("dark", palette, random, names.dark, descriptions.dark)
      };
    };

    // folia/src/utils/colorPalette.ts
    var QUANTIZATION_SHIFT = 4;
    var MIN_ALPHA = 128;
    var getChannelRange = (colors, channel) => {
      let min = 255;
      let max = 0;
      for (const color of colors) {
        min = Math.min(min, color[channel]);
        max = Math.max(max, color[channel]);
      }
      return max - min;
    };
    var splitBucket = (bucket) => {
      if (bucket.colors.length < 2) return null;
      const ranges = {
        r: getChannelRange(bucket.colors, "r"),
        g: getChannelRange(bucket.colors, "g"),
        b: getChannelRange(bucket.colors, "b")
      };
      const channel = Object.keys(ranges).reduce((widest, candidate) => ranges[candidate] > ranges[widest] ? candidate : widest, "r");
      const sorted = [...bucket.colors].sort((a, b) => a[channel] - b[channel]);
      const midpoint = bucket.weight / 2;
      let accumulatedWeight = 0;
      let splitIndex = 1;
      for (let index = 0; index < sorted.length - 1; index += 1) {
        accumulatedWeight += sorted[index].weight;
        splitIndex = index + 1;
        if (accumulatedWeight >= midpoint) break;
      }
      const left = sorted.slice(0, splitIndex);
      const right = sorted.slice(splitIndex);
      return [
        { colors: left, weight: left.reduce((sum, color) => sum + color.weight, 0) },
        { colors: right, weight: right.reduce((sum, color) => sum + color.weight, 0) }
      ];
    };
    var averageBucket = (bucket) => {
      const totals = bucket.colors.reduce((result, color) => ({
        r: result.r + color.r * color.weight,
        g: result.g + color.g * color.weight,
        b: result.b + color.b * color.weight
      }), { r: 0, g: 0, b: 0 });
      return {
        r: Math.round(totals.r / bucket.weight),
        g: Math.round(totals.g / bucket.weight),
        b: Math.round(totals.b / bucket.weight),
        weight: bucket.weight
      };
    };
    var toHex = ({ r, g, b }) => `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
    var extractRepresentativeColorsFromPixels = (pixels, count = 5) => {
      if (count <= 0) return [];
      const histogram = /* @__PURE__ */ new Map();
      for (let index = 0; index < pixels.length; index += 4) {
        if (pixels[index + 3] < MIN_ALPHA) continue;
        const r = pixels[index];
        const g = pixels[index + 1];
        const b = pixels[index + 2];
        const key = r >> QUANTIZATION_SHIFT << 8 | g >> QUANTIZATION_SHIFT << 4 | b >> QUANTIZATION_SHIFT;
        const existing = histogram.get(key);
        if (existing) {
          existing.r += r;
          existing.g += g;
          existing.b += b;
          existing.weight += 1;
        } else {
          histogram.set(key, { r, g, b, weight: 1 });
        }
      }
      const colors = [...histogram.values()].map((color) => ({
        r: Math.round(color.r / color.weight),
        g: Math.round(color.g / color.weight),
        b: Math.round(color.b / color.weight),
        weight: color.weight
      }));
      if (colors.length === 0) return [];
      const buckets = [{
        colors,
        weight: colors.reduce((sum, color) => sum + color.weight, 0)
      }];
      while (buckets.length < Math.min(count, colors.length)) {
        let bucketIndex = -1;
        let bestScore = -1;
        for (let index = 0; index < buckets.length; index += 1) {
          const bucket = buckets[index];
          if (bucket.colors.length < 2) continue;
          const widestRange = Math.max(
            getChannelRange(bucket.colors, "r"),
            getChannelRange(bucket.colors, "g"),
            getChannelRange(bucket.colors, "b")
          );
          const score = widestRange * Math.sqrt(bucket.weight);
          if (score > bestScore) {
            bestScore = score;
            bucketIndex = index;
          }
        }
        if (bucketIndex < 0) break;
        const split = splitBucket(buckets[bucketIndex]);
        if (!split) break;
        buckets.splice(bucketIndex, 1, ...split);
      }
      return buckets.map(averageBucket).sort((a, b) => b.weight - a.weight).map(toHex);
    };

    // folia/src/utils/colorExtractor.ts
    var loadImagePixels = (imageUrl, { silent = false } = {}) => new Promise((resolve7) => {
      const img = new Image();
      img.crossOrigin = "Anonymous";
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (!ctx) {
          resolve7(null);
          return;
        }
        const width = 50;
        const height = 50;
        canvas.width = width;
        canvas.height = height;
        try {
          ctx.drawImage(img, 0, 0, width, height);
          resolve7(ctx.getImageData(0, 0, width, height).data);
        } catch (error2) {
          if (!silent) console.warn("Failed to read image pixels for color extraction", error2);
          resolve7(null);
        }
      };
      img.onerror = (e) => {
        if (!silent) console.warn("Failed to load image for color extraction", e);
        resolve7(null);
      };
      img.src = imageUrl;
    });
    var extractVibrantColorsFromPixels = (imageData, count) => {
      const colors = [];
      const step = 2;
      for (let i = 0; i < imageData.length; i += 4 * step) {
        const r = imageData[i];
        const g = imageData[i + 1];
        const b = imageData[i + 2];
        const a = imageData[i + 3];
        if (a < 128) continue;
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        const l = (max + min) / 2;
        const saturation2 = max === min ? 0 : (max - min) / (255 - Math.abs(max + min - 255));
        if (saturation2 > 0.2 && l > 30 && l < 220) {
          colors.push({ r, g, b });
        } else if (colors.length < 100) {
          colors.push({ r, g, b });
        }
      }
      colors.sort((a, b) => {
        const satA = (Math.max(a.r, a.g, a.b) - Math.min(a.r, a.g, a.b)) / 255;
        const satB = (Math.max(b.r, b.g, b.b) - Math.min(b.r, b.g, b.b)) / 255;
        return satB - satA;
      });
      const distinctColors = [];
      const minDistance = 20;
      for (const c of colors) {
        if (distinctColors.length >= count) break;
        const isDistinct = distinctColors.every((dc) => {
          const d = Math.sqrt(
            Math.pow(c.r - dc.r, 2) + Math.pow(c.g - dc.g, 2) + Math.pow(c.b - dc.b, 2)
          );
          return d > minDistance;
        });
        if (isDistinct || distinctColors.length === 0) {
          distinctColors.push(c);
        }
      }
      return distinctColors.map((c) => {
        const hexR = c.r.toString(16).padStart(2, "0");
        const hexG = c.g.toString(16).padStart(2, "0");
        const hexB = c.b.toString(16).padStart(2, "0");
        return `#${hexR}${hexG}${hexB}`;
      });
    };
    var extractColors = async (imageUrl, count = 5) => {
      const pixels = await loadImagePixels(imageUrl);
      return pixels ? extractVibrantColorsFromPixels(pixels, count) : [];
    };
    var extractRepresentativeColors = async (imageUrl, count = 5) => {
      const pixels = await loadImagePixels(imageUrl);
      return pixels ? extractRepresentativeColorsFromPixels(pixels, count) : [];
    };

    // folia/src/components/visualizer/VisualizerRenderer.tsx
    init_react_shim();

    // folia/src/components/visualizer/useHandoffCover.ts
    init_react_shim();
    var keepHandoffCover = (kept, songHandoff, shownSeed, shownCoverUrl) => {
      const revocable = !songHandoff && kept !== null && kept.coverUrl.startsWith("blob:") && kept.coverUrl !== shownCoverUrl;
      const still = kept && kept.seed === shownSeed && !revocable ? kept : null;
      if (still || !songHandoff?.coverUrl) return still;
      return { seed: songHandoff.seed, coverUrl: songHandoff.coverUrl };
    };
    var useHandoffCover = (songHandoff, seed, coverUrl) => {
      const [kept, setKept] = useState(null);
      const next = keepHandoffCover(kept, songHandoff, songHandoff ? songHandoff.seed : seed, coverUrl);
      if (next !== kept) setKept(next);
      return next?.coverUrl ?? (songHandoff ? songHandoff.coverUrl : coverUrl);
    };

    // src/folia-adapters/components/visualizer/registry.tsx
    init_react_shim();

    // folia/src/components/visualizer/styleTransition/firstFrame.ts
    init_react_shim();
    var FirstFrameContext = createContext(null);
    var useFirstFrameDrawn = () => {
      const report = useContext(FirstFrameContext);
      useLayoutEffect(() => {
        report?.claim();
      }, [report]);
      return useCallback(() => report?.drawn(), [report]);
    };
    var LayerUnseenContext = createContext(false);
    var useLayerUnseen = () => useContext(LayerUnseenContext);

    // src/client/vendor/jsx-runtime-shim.js
    var React2 = globalThis.__MP_REACT__ || {};
    var createElement2 = React2.createElement;
    var Fragment2 = React2.Fragment;
    function build(type, props, key) {
      const attributes = {};
      let children;
      for (const name of Object.keys(props || {})) {
        if (name === "children") children = props[name];
        else if (name === "key") continue;
        else attributes[name] = props[name];
      }
      if (typeof attributes.inert === "boolean" && typeof type === "string" && React2.version?.startsWith("18.")) {
        attributes.inert = attributes.inert ? "" : void 0;
      }
      if (key !== void 0) attributes.key = key;
      if (Array.isArray(children)) {
        return createElement2.apply(null, [type, attributes].concat(children));
      }
      return children === void 0 ? createElement2(type, attributes) : createElement2(type, attributes, children);
    }
    function jsx(type, props, key) {
      return build(type, props, key);
    }
    var jsxs = jsx;

    // src/folia-adapters/components/visualizer/registry.tsx
    var entries = {};
    var getVisualizerRegistryEntry = (mode) => entries[mode];
    var OpeningContext = react_shim_default.createContext(void 0);
    function useOpeningReport(onReady) {
      const parent = useContext(FirstFrameContext);
      const claimed = useRef(false);
      const report = useMemo(() => ({
        claim() {
          claimed.current = true;
          parent?.claim();
        },
        drawn() {
          parent?.drawn();
          onReady?.(true);
        }
      }), [parent, onReady]);
      useLayoutEffect(() => {
        if (!claimed.current) onReady?.(true);
      }, [onReady]);
      return report;
    }
    function registerStyles(styles, context) {
      function StyleFrame({ children, onReady }) {
        const report = useOpeningReport(onReady);
        return context ? /* @__PURE__ */ jsx(context.Provider, { value: report, children }) : /* @__PURE__ */ jsx(Fragment2, { children });
      }
      for (const [id, entry] of Object.entries(styles)) {
        if (entries[id]) continue;
        entries[id] = {
          ...entry,
          render: (props) => /* @__PURE__ */ jsx(StyleFrame, { onReady: props.setFrameReady, children: entry.render(props) })
        };
      }
    }

    // folia/src/components/visualizer/tuningRegistry.ts
    var tuningModules = { cadenza: (init_tuning(), __toCommonJS(tuning_exports)), cappella: (init_tuning2(), __toCommonJS(tuning_exports2)), claddagh: (init_tuning3(), __toCommonJS(tuning_exports3)), classic: (init_tuning4(), __toCommonJS(tuning_exports4)), diorama: (init_tuning5(), __toCommonJS(tuning_exports5)), fume: (init_tuning6(), __toCommonJS(tuning_exports6)), hanabi: (init_tuning7(), __toCommonJS(tuning_exports7)), lumiere: (init_tuning8(), __toCommonJS(tuning_exports8)), machi: (init_tuning9(), __toCommonJS(tuning_exports9)), metaphor: (init_tuning10(), __toCommonJS(tuning_exports10)), miro: (init_tuning11(), __toCommonJS(tuning_exports11)), monet: (init_tuning12(), __toCommonJS(tuning_exports12)), nebbia: (init_tuning13(), __toCommonJS(tuning_exports13)), partita: (init_tuning14(), __toCommonJS(tuning_exports14)), pendolo: (init_tuning15(), __toCommonJS(tuning_exports15)), sonnet: (init_tuning16(), __toCommonJS(tuning_exports16)), tempera: (init_tuning17(), __toCommonJS(tuning_exports17)), tilt: (init_tuning18(), __toCommonJS(tuning_exports18)), tune: (init_tuning19(), __toCommonJS(tuning_exports19)) };
    var adapters = Object.values(tuningModules).map((module) => module.default);
    var adaptersByMode = /* @__PURE__ */ new Map();
    adapters.forEach((adapter) => {
      if (adaptersByMode.has(adapter.mode)) {
        throw new Error(`[VisualizerTuningRegistry] Duplicate adapter for "${adapter.mode}"`);
      }
      adaptersByMode.set(adapter.mode, adapter);
    });
    var applyVisualizerTuning = (mode, props, bundle) => {
      const adapter = adaptersByMode.get(mode);
      const tuning = bundle?.[mode];
      const withBundle = bundle && props.visualizerTunings !== bundle ? { ...props, visualizerTunings: bundle } : props;
      return adapter?.apply && tuning ? adapter.apply(withBundle, tuning) : withBundle;
    };
    var backgroundTuningModules = {};
    var backgroundTunings = Object.values(backgroundTuningModules).map((module) => module.default);
    var collectVisualizerTunings = (settings) => {
      const bundle = {};
      adapters.forEach((adapter) => {
        const value = settings[adapter.settingsKey];
        if (value !== void 0) {
          bundle[adapter.mode] = value;
        }
      });
      return bundle;
    };

    // folia/src/types/visualizerModes.ts
    var BUILTIN_VISUALIZER_MODES = [
      "cadenza",
      "cappella",
      "claddagh",
      "classic",
      "diorama",
      "miro",
      "nebbia",
      "fume",
      "hanabi",
      "lumiere",
      "machi",
      "metaphor",
      "monet",
      "partita",
      "pendolo",
      "sonnet",
      "still",
      "tempera",
      "tilt",
      "tune"
    ];
    var BUILTIN_VISUALIZER_BACKGROUND_MODES = [
      "common",
      "latent",
      "monet",
      "nomand",
      "sora",
      "url"
    ];
    var DEFAULT_VISUALIZER_BACKGROUND_MODE = "latent";
    var VISUALIZER_MODE_SET = new Set(BUILTIN_VISUALIZER_MODES);
    var VISUALIZER_BACKGROUND_MODE_SET = new Set(BUILTIN_VISUALIZER_BACKGROUND_MODES);

    // src/folia-adapters/shims/lucide-react.js
    init_react_shim();
    var starPath = "M12 2.6l2.95 5.98 6.6.96-4.78 4.66 1.13 6.58L12 17.68l-5.9 3.1 1.13-6.58L2.45 9.54l6.6-.96L12 2.6z";
    function makeIcon(path) {
      return function Icon2(props) {
        const size = Number(props && props.size) || 24;
        return react_shim_default.createElement(
          "svg",
          {
            xmlns: "http://www.w3.org/2000/svg",
            width: size,
            height: size,
            viewBox: "0 0 24 24",
            fill: "currentColor",
            stroke: "currentColor",
            strokeWidth: 1,
            "aria-hidden": "true",
            style: props && props.style,
            className: props && props.className
          },
          react_shim_default.createElement("path", { d: path })
        );
      };
    }
    var Star = makeIcon(starPath);
    var Disc3 = makeIcon("M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 5a4 4 0 1 1 0 8 4 4 0 0 1 0-8z");
    var Aperture = makeIcon(starPath);
    var Cone = makeIcon(starPath);
    var Layers = makeIcon(starPath);
    var Columns3 = makeIcon(starPath);
    var Wind = makeIcon(starPath);
    var Square = makeIcon("M4 4h16v16H4z");
    var ImagePlus = makeIcon(starPath);
    var Trash2 = makeIcon(starPath);
    var PenLine = makeIcon("M4 16L16 4l4 4L8 20H4zM13 20h8");
    var ArrowUpDown = makeIcon("M3 7l4-4 4 4M7 3v17M13 17l4 4 4-4M17 21V4");
    var Snowflake = makeIcon("M12 2v20M3 7l18 10M3 17L21 7M9 4l3 3 3-3M9 20l3-3 3 3");
    var Blend = makeIcon("M2 9a7 7 0 1 0 14 0 7 7 0 1 0-14 0M8 15a7 7 0 1 0 14 0 7 7 0 1 0-14 0");
    var Pencil = makeIcon(starPath);
    var Plus = makeIcon("M12 5v14M5 12h14");
    var Upload = makeIcon(starPath);
    var Smile = makeIcon(starPath);
    var SeparatorVertical = makeIcon(starPath);
    var Hourglass = makeIcon(starPath);
    var EyeOff = makeIcon(starPath);
    var RotateCcw = makeIcon(starPath);
    var RotateCw = makeIcon("M21 12a9 9 0 1 1-2.64-6.36M21 3v6h-6");
    var AlignLeft = makeIcon(starPath);
    var AudioWaveform = makeIcon(starPath);
    var Move = makeIcon(starPath);
    var Spline = makeIcon(starPath);
    var Frame = makeIcon(starPath);
    var Sparkles = makeIcon(starPath);
    var WandSparkles = makeIcon(starPath);
    var Scan = makeIcon(starPath);
    var Ghost = makeIcon(starPath);
    var Highlighter = makeIcon(starPath);
    var Camera = makeIcon("M4 7h3l2-3h6l2 3h3v12H4zM12 10a3 3 0 1 0 0 6 3 3 0 0 0 0-6z");
    var Orbit = makeIcon("M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c4 4 4 14 0 18M12 3c-4 4-4 14 0 18");
    var X = makeIcon("M6 6l12 12M18 6L6 18");
    var Contrast = makeIcon("M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 2v20a10 10 0 0 0 0-20z");
    var Scissors = makeIcon("M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM20 4L8.5 15.5M20 20L8.5 8.5");
    var ChevronRight = makeIcon(starPath);
    var ChevronDown = makeIcon(starPath);
    var Replace = makeIcon(starPath);
    var Download = makeIcon(starPath);
    var Loader2 = makeIcon(starPath);

    // folia/src/components/visualizer/backgrounds/definition.ts
    var defineVisualizerBackground = (entry) => entry;

    // folia/src/components/shared/QuickControlChip.tsx
    var QuickControlChip = (_props) => null;
    var QuickControlToggle = (_props) => null;
    var cycleValue = (values, current) => {
      const index = values.indexOf(current);
      return values[(index + 1) % values.length] ?? values[0];
    };

    // src/folia-adapters/shims/settings-card.tsx
    init_react_shim();
    var SettingsKitThemeContext = react_shim_default.createContext(null);
    var Stub = () => null;
    var MonetBackgroundSettingsCard = Stub;
    var UrlBackgroundSettingsCard = Stub;
    var settings_card_default = Stub;

    // folia/src/components/visualizer/backgrounds/common/FluidBackground.tsx
    init_react_shim();

    // src/folia-adapters/shims/framer-motion.js
    init_react_shim();
    var framer = typeof MPFramer !== "undefined" && MPFramer !== null ? MPFramer : typeof globalThis !== "undefined" && globalThis.MPFramer || {};
    var motionFallback = new Proxy({}, {
      get: (_target, tag) => function MotionFallback(props) {
        return react_shim_default.createElement(tag, props);
      }
    });
    var motion = framer.motion || motionFallback;
    var AnimatePresence = framer.AnimatePresence || ((props) => props && props.children || null);
    var MotionConfig = framer.MotionConfig || ((props) => props && props.children || null);
    var LayoutGroup = framer.LayoutGroup || ((props) => props && props.children || null);
    var useMotionValue = framer.useMotionValue || function useMotionValue2(initial) {
      let value = initial;
      return {
        get: () => value,
        set: (next) => {
          value = next;
        },
        on: () => () => {
        },
        subscribe: () => () => {
        },
        destroy: () => {
        }
      };
    };
    var useSpring = framer.useSpring || ((value) => value);
    var useTransform = framer.useTransform || ((value, map) => ({
      get: () => typeof map === "function" ? map(value && typeof value.get === "function" ? value.get() : value) : 0,
      set: () => {
      },
      on: () => () => {
      },
      subscribe: () => () => {
      },
      destroy: () => {
      }
    }));
    var useMotionValueEvent = framer.useMotionValueEvent || function useMotionValueEvent2(value, event, callback) {
      react_shim_default.useEffect(() => {
        if (!value || typeof value.on !== "function") return void 0;
        const unsubscribe = value.on(event, callback);
        if (event === "change" && typeof value.get === "function") callback(value.get());
        return typeof unsubscribe === "function" ? unsubscribe : void 0;
      }, [value, event, callback]);
    };
    var useDragControls = framer.useDragControls || (() => ({ start: () => {
    }, subscribe: () => () => {
    } }));
    var motionValue = framer.motionValue || ((initial) => {
      let value = initial;
      return {
        get: () => value,
        set: (next) => {
          value = next;
        },
        on: () => () => {
        },
        subscribe: () => () => {
        },
        destroy: () => {
        }
      };
    });
    var useReducedMotion = framer.useReducedMotion || (() => false);
    var animate = framer.animate || (() => ({ stop: () => {
    } }));
    var useIsPresent = framer.useIsPresent || (() => true);
    var Reorder = framer.Reorder;

    // folia/src/components/visualizer/preview/frozenPicture.ts
    var ARRIVING_MARK = "data-picture-arriving";

    // folia/src/components/visualizer/backgrounds/useBlendedColors.ts
    init_react_shim();

    // folia/src/services/automix/handoffProgress.ts
    var clamp012 = (value) => Math.max(0, Math.min(1, value));
    var progressSince = (value, start) => start >= 1 ? 1 : clamp012((value - start) / (1 - start));

    // folia/src/components/visualizer/backgrounds/useBlendedColors.ts
    var easeOut = (t) => 1 - (1 - t) ** 3;
    var sameColors = (left, right) => left.length === right.length && left.every((color, index) => color === right[index]);
    var useBlendedColors = (colors, durationMs, progress) => {
      const key = colors.join("|");
      const target = useMemo(() => key.split("|"), [key]);
      const [drawn, setDrawn] = useState(target);
      const drawnRef = useRef(target);
      useEffect(() => {
        const from = drawnRef.current;
        const show = (next) => {
          drawnRef.current = next;
          setDrawn(next);
        };
        if (sameColors(from, target)) return void 0;
        if (durationMs <= 0 || from.length !== target.length) {
          show(target);
          return void 0;
        }
        const mixed = (t) => t >= 1 ? target : target.map((to, index) => mixColors(from[index], to, t));
        const start = progress?.get() ?? 1;
        if (progress && start < 1) {
          const follow = (value) => show(mixed(progressSince(value, start)));
          return progress.on("change", follow);
        }
        const startedAt = performance.now();
        let frame = 0;
        const step = (now) => {
          const t = Math.min(1, (now - startedAt) / durationMs);
          show(mixed(t >= 1 ? 1 : easeOut(t)));
          if (t < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
        return () => cancelAnimationFrame(frame);
      }, [target, durationMs, progress]);
      return durationMs <= 0 ? target : drawn;
    };

    // folia/src/components/visualizer/backgrounds/common/FluidBackground.tsx
    var IOS_SOFT_FOCUS_SAMPLE_SIZE = 24;
    var IOS_SOFT_FOCUS_OUTPUT_SIZE = 96;
    var detectIOSSafari = () => {
      if (typeof navigator === "undefined") return false;
      const ua = navigator.userAgent;
      const isAppleMobile = /iPad|iPhone|iPod/i.test(ua) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
      const isWebKit = /WebKit/i.test(ua);
      const isAltIOSBrowser = /CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo|YaBrowser|GSA/i.test(ua);
      return isAppleMobile && isWebKit && !isAltIOSBrowser;
    };
    var buildSoftFocusCover = (coverUrl) => new Promise((resolve7) => {
      if (typeof document === "undefined") {
        resolve7(null);
        return;
      }
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.decoding = "async";
      img.onload = () => {
        try {
          const sourceCanvas = document.createElement("canvas");
          const outputCanvas = document.createElement("canvas");
          sourceCanvas.width = IOS_SOFT_FOCUS_SAMPLE_SIZE;
          sourceCanvas.height = IOS_SOFT_FOCUS_SAMPLE_SIZE;
          outputCanvas.width = IOS_SOFT_FOCUS_OUTPUT_SIZE;
          outputCanvas.height = IOS_SOFT_FOCUS_OUTPUT_SIZE;
          const sourceCtx = sourceCanvas.getContext("2d");
          const outputCtx = outputCanvas.getContext("2d");
          if (!sourceCtx || !outputCtx) {
            resolve7(null);
            return;
          }
          const naturalWidth = img.naturalWidth || img.width;
          const naturalHeight = img.naturalHeight || img.height;
          const squareSize2 = Math.min(naturalWidth, naturalHeight);
          const sx = Math.max(0, (naturalWidth - squareSize2) / 2);
          const sy = Math.max(0, (naturalHeight - squareSize2) / 2);
          sourceCtx.imageSmoothingEnabled = true;
          sourceCtx.imageSmoothingQuality = "high";
          sourceCtx.drawImage(
            img,
            sx,
            sy,
            squareSize2,
            squareSize2,
            0,
            0,
            IOS_SOFT_FOCUS_SAMPLE_SIZE,
            IOS_SOFT_FOCUS_SAMPLE_SIZE
          );
          outputCtx.imageSmoothingEnabled = true;
          outputCtx.imageSmoothingQuality = "high";
          outputCtx.globalAlpha = 1;
          outputCtx.drawImage(
            sourceCanvas,
            0,
            0,
            IOS_SOFT_FOCUS_SAMPLE_SIZE,
            IOS_SOFT_FOCUS_SAMPLE_SIZE,
            0,
            0,
            IOS_SOFT_FOCUS_OUTPUT_SIZE,
            IOS_SOFT_FOCUS_OUTPUT_SIZE
          );
          const softPasses = [
            { x: -8, y: -8, size: IOS_SOFT_FOCUS_OUTPUT_SIZE + 16, alpha: 0.22 },
            { x: 6, y: 0, size: IOS_SOFT_FOCUS_OUTPUT_SIZE, alpha: 0.14 },
            { x: 0, y: 6, size: IOS_SOFT_FOCUS_OUTPUT_SIZE, alpha: 0.14 }
          ];
          softPasses.forEach(({ x, y, size, alpha }) => {
            outputCtx.globalAlpha = alpha;
            outputCtx.drawImage(
              sourceCanvas,
              0,
              0,
              IOS_SOFT_FOCUS_SAMPLE_SIZE,
              IOS_SOFT_FOCUS_SAMPLE_SIZE,
              x,
              y,
              size,
              size
            );
          });
          outputCtx.globalAlpha = 1;
          resolve7(outputCanvas.toDataURL("image/jpeg", 0.72));
        } catch (error2) {
          console.warn("[FluidBackground] Failed to build soft focus cover", error2);
          resolve7(null);
        }
      };
      img.onerror = () => resolve7(null);
      img.src = coverUrl;
    });
    var COVER_CANVAS_WIDTH = 320;
    var COVER_SOURCE_MAX = 640;
    var OVERLAY_BLEND_MS = 1e3;
    var stopsOf = (ctx, color) => {
      ctx.fillStyle = "#000";
      ctx.fillStyle = color;
      const solid = String(ctx.fillStyle);
      const [r, g, b] = solid.startsWith("#") ? [1, 3, 5].map((at) => parseInt(solid.slice(at, at + 2), 16)) : solid.match(/[\d.]+/g) ?? ["0", "0", "0"];
      return [solid, `rgba(${r}, ${g}, ${b}, 0)`];
    };
    var createCanvas = (width, height) => {
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      return canvas;
    };
    var canvasBlurSupported = null;
    var canvasBlurWorks = () => {
      if (canvasBlurSupported !== null) return canvasBlurSupported;
      try {
        const ctx = createCanvas(4, 1).getContext("2d", { willReadFrequently: true });
        if (!ctx || typeof ctx.filter !== "string") {
          canvasBlurSupported = false;
        } else {
          ctx.filter = "blur(1px)";
          ctx.fillStyle = "#fff";
          ctx.fillRect(2, 0, 1, 1);
          canvasBlurSupported = ctx.getImageData(1, 0, 1, 1).data[3] > 0;
        }
      } catch {
        canvasBlurSupported = false;
      }
      return canvasBlurSupported;
    };
    var blurByScaling = (source, blurPx2) => {
      const { width: w, height: h } = source;
      const smallest = w / Math.max(1, blurPx2 * 2.5);
      const sizes = [];
      let sw = w;
      let sh = h;
      while (sw / 2 >= smallest && sw > 2 && sh > 2) {
        sw = Math.ceil(sw / 2);
        sh = Math.ceil(sh / 2);
        sizes.push([sw, sh]);
      }
      const steps = [...sizes, ...sizes.slice(0, -1).reverse(), [w, h]];
      let current = source;
      for (const [stepWidth, stepHeight] of steps) {
        const next = createCanvas(stepWidth, stepHeight);
        const ctx = next.getContext("2d");
        if (!ctx) return current;
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(current, 0, 0, stepWidth, stepHeight);
        current = next;
      }
      return current;
    };
    var bakeBlurredCover = (image, w, h, cssWidth) => {
      const baked = createCanvas(w, h);
      const ctx = baked.getContext("2d");
      if (!ctx) return null;
      const scale = Math.max(w / image.width, h / image.height) * 1.5;
      const dw = image.width * scale;
      const dh = image.height * scale;
      const blurPx2 = 40 * 1.5 * w / cssWidth;
      const filtered = canvasBlurWorks();
      if (filtered) ctx.filter = `blur(${blurPx2}px)`;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(image, (w - dw) / 2, (h - dh) / 2, dw, dh);
      return filtered ? baked : blurByScaling(baked, blurPx2);
    };
    var drawCover = (canvas, blurred, primary, secondary) => {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const { width: w, height: h } = canvas;
      ctx.clearRect(0, 0, w, h);
      if (!blurred) return;
      ctx.drawImage(blurred, 0, 0, w, h);
      const diagonal = Math.hypot(w, h);
      const half = w * h / diagonal;
      const dx = h / diagonal * half;
      const dy = w / diagonal * half;
      const gradient = ctx.createLinearGradient(w / 2 - dx, h / 2 - dy, w / 2 + dx, h / 2 + dy);
      const [primarySolid, primaryClear] = stopsOf(ctx, primary);
      const [secondarySolid, secondaryClear] = stopsOf(ctx, secondary);
      gradient.addColorStop(0, primarySolid);
      gradient.addColorStop(0.5, primaryClear);
      gradient.addColorStop(0.5, secondaryClear);
      gradient.addColorStop(1, secondarySolid);
      ctx.globalCompositeOperation = "overlay";
      ctx.globalAlpha = 0.4;
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
    };
    var CoverCanvas = ({ image, primaryColor, secondaryColor, onDrawn }) => {
      const canvasRef = useRef(null);
      const [box, setBox] = useState(null);
      useLayoutEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return void 0;
        const measure = () => {
          const width = canvas.clientWidth;
          const height = canvas.clientHeight;
          setBox((prev) => prev && prev.width === width && prev.height === height ? prev : { width, height });
        };
        measure();
        if (typeof ResizeObserver === "undefined") return void 0;
        const observer = new ResizeObserver(measure);
        observer.observe(canvas);
        return () => observer.disconnect();
      }, []);
      const onDrawnRef = useRef(onDrawn);
      useLayoutEffect(() => {
        onDrawnRef.current = onDrawn;
      });
      const reportedRef = useRef(false);
      const bakedRef = useRef(null);
      useLayoutEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas || !box) return void 0;
        if (box.width > 0 && box.height > 0) {
          const height = Math.max(1, Math.round(COVER_CANVAS_WIDTH * box.height / box.width));
          if (canvas.width !== COVER_CANVAS_WIDTH || canvas.height !== height) {
            canvas.width = COVER_CANVAS_WIDTH;
            canvas.height = height;
          }
          let baked = bakedRef.current;
          if (!image) {
            baked = null;
          } else if (!baked || baked.image !== image || baked.width !== canvas.width || baked.height !== canvas.height || baked.cssWidth !== box.width) {
            baked = {
              image,
              width: canvas.width,
              height: canvas.height,
              cssWidth: box.width,
              canvas: bakeBlurredCover(image, canvas.width, canvas.height, box.width)
            };
          }
          bakedRef.current = baked;
          drawCover(canvas, baked?.canvas ?? null, primaryColor, secondaryColor);
        }
        if (reportedRef.current) return void 0;
        const frame = requestAnimationFrame(() => {
          reportedRef.current = true;
          onDrawnRef.current();
        });
        return () => cancelAnimationFrame(frame);
      }, [box, image, primaryColor, secondaryColor]);
      return /* @__PURE__ */ jsx("canvas", { ref: canvasRef, "aria-hidden": "true", className: "absolute inset-0 w-full h-full" });
    };
    var FluidBackground = memo(({ coverUrl, theme }) => {
      const isIOSSafari = useMemo(detectIOSSafari, []);
      const [softFocusCoverUrl, setSoftFocusCoverUrl] = useState(null);
      const [overlayPrimary, overlaySecondary] = useBlendedColors([theme.primaryColor, theme.secondaryColor], OVERLAY_BLEND_MS);
      useEffect(() => {
        let cancelled = false;
        if (!isIOSSafari || !coverUrl) {
          setSoftFocusCoverUrl(null);
          return () => {
            cancelled = true;
          };
        }
        setSoftFocusCoverUrl(null);
        void buildSoftFocusCover(coverUrl).then((nextUrl) => {
          if (!cancelled) {
            setSoftFocusCoverUrl(nextUrl);
          }
        });
        return () => {
          cancelled = true;
        };
      }, [coverUrl, isIOSSafari]);
      const coverDrawn = useFirstFrameDrawn();
      const coverKeyRef = useRef(0);
      const [coverLayers, setCoverLayers] = useState([]);
      const [readyCoverKeys, setReadyCoverKeys] = useState(() => /* @__PURE__ */ new Set());
      const openBitmapsRef = useRef(/* @__PURE__ */ new Set());
      useEffect(() => {
        const drawn = new Set(coverLayers.map((layer) => layer.image));
        openBitmapsRef.current.forEach((bitmap) => {
          if (drawn.has(bitmap)) return;
          bitmap.close();
          openBitmapsRef.current.delete(bitmap);
        });
      }, [coverLayers]);
      useEffect(() => () => {
        openBitmapsRef.current.forEach((bitmap) => bitmap.close());
        openBitmapsRef.current.clear();
      }, []);
      useEffect(() => {
        if (isIOSSafari) return void 0;
        if (!coverUrl) {
          setCoverLayers([]);
          return void 0;
        }
        let cancelled = false;
        const image = new Image();
        image.decoding = "async";
        image.src = coverUrl;
        image.decode().then(() => {
          const fit = Math.min(1, COVER_SOURCE_MAX / Math.max(image.naturalWidth, image.naturalHeight));
          return createImageBitmap(image, {
            resizeWidth: Math.max(1, Math.round(image.naturalWidth * fit)),
            resizeHeight: Math.max(1, Math.round(image.naturalHeight * fit)),
            resizeQuality: "high"
          });
        }).then((bitmap) => {
          if (cancelled) {
            bitmap.close();
            return;
          }
          openBitmapsRef.current.add(bitmap);
          setCoverLayers((prev) => {
            const top = prev[prev.length - 1];
            if (top && top.sourceCover === coverUrl) return prev;
            coverKeyRef.current += 1;
            return [...top ? [top] : [], { image: bitmap, sourceCover: coverUrl, key: coverKeyRef.current }];
          });
        }, () => {
          if (cancelled) return;
          setCoverLayers((prev) => {
            if (prev.length > 0) return prev;
            coverKeyRef.current += 1;
            return [{ image: null, sourceCover: coverUrl, key: coverKeyRef.current }];
          });
          coverDrawn();
        });
        return () => {
          cancelled = true;
        };
      }, [coverUrl, isIOSSafari, coverDrawn]);
      const unseen = useLayerUnseen();
      const unseenRef = useRef(unseen);
      useLayoutEffect(() => {
        unseenRef.current = unseen;
      });
      const [atOnceCoverKey, setAtOnceCoverKey] = useState(null);
      useEffect(() => {
        if (!coverUrl || isIOSSafari) coverDrawn();
      }, [coverUrl, isIOSSafari, coverDrawn]);
      const markCoverReady = useCallback((key) => {
        if (unseenRef.current) setAtOnceCoverKey(key);
        setReadyCoverKeys((prev) => prev.has(key) ? prev : new Set(prev).add(key));
        coverDrawn();
      }, [coverDrawn]);
      const [arrivedCoverKey, setArrivedCoverKey] = useState(null);
      const topCoverLayer = coverLayers[coverLayers.length - 1];
      const isCoverArriving = Boolean(coverUrl) && !isIOSSafari && !(topCoverLayer && topCoverLayer.sourceCover === coverUrl && topCoverLayer.key === arrivedCoverKey);
      const iosDisplayCoverUrl = isIOSSafari ? softFocusCoverUrl ?? coverUrl ?? null : null;
      const isSoftFocusReady = isIOSSafari && Boolean(softFocusCoverUrl);
      const coverLayerStyle = useMemo(() => ({
        transform: `scale(${isSoftFocusReady ? 1.28 : 1.2}) translateZ(0)`,
        opacity: isSoftFocusReady ? 0.94 : 0.3,
        willChange: "transform, opacity",
        backfaceVisibility: "hidden",
        WebkitBackfaceVisibility: "hidden"
      }), [isSoftFocusReady]);
      return /* @__PURE__ */ jsxs(
        "div",
        {
          className: "absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0",
          style: {
            isolation: "isolate",
            contain: "paint",
            transform: "translateZ(0)"
          },
          ...isCoverArriving ? { [ARRIVING_MARK]: "" } : {},
          children: [
            coverUrl ? /* @__PURE__ */ jsxs(Fragment2, { children: [
              isIOSSafari ? /* @__PURE__ */ jsx(
                "img",
                {
                  src: iosDisplayCoverUrl ?? coverUrl,
                  alt: "",
                  "aria-hidden": "true",
                  draggable: false,
                  decoding: "async",
                  className: "absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-out",
                  style: coverLayerStyle
                }
              ) : /* @__PURE__ */ jsxs(Fragment2, { children: [
                /* @__PURE__ */ jsx(
                  "div",
                  {
                    className: "absolute inset-0 w-full h-full transition-colors duration-1000",
                    style: { backgroundColor: theme.backgroundColor, opacity: 0.8 }
                  }
                ),
                coverLayers.map((layer, index) => {
                  const isTop = index === coverLayers.length - 1;
                  const ready = readyCoverKeys.has(layer.key);
                  return /* @__PURE__ */ jsx(
                    motion.div,
                    {
                      className: "absolute inset-0 w-full h-full",
                      style: { willChange: "opacity" },
                      initial: { opacity: isTop ? 0 : 1 },
                      animate: { opacity: isTop && !ready ? 0 : 1 },
                      transition: { duration: layer.key === atOnceCoverKey ? 0 : 1.5, ease: "easeInOut" },
                      onAnimationComplete: () => {
                        if (isTop && ready) {
                          setCoverLayers((prev) => prev.filter((l) => l.key === layer.key));
                          setReadyCoverKeys((prev) => prev.has(layer.key) ? /* @__PURE__ */ new Set([layer.key]) : prev);
                          setArrivedCoverKey(layer.key);
                        }
                      },
                      children: /* @__PURE__ */ jsx(
                        CoverCanvas,
                        {
                          image: layer.image,
                          primaryColor: overlayPrimary,
                          secondaryColor: overlaySecondary,
                          onDrawn: () => markCoverReady(layer.key)
                        }
                      )
                    },
                    layer.key
                  );
                })
              ] }),
              isIOSSafari && /* @__PURE__ */ jsxs(Fragment2, { children: [
                !isSoftFocusReady && /* @__PURE__ */ jsx(
                  "img",
                  {
                    src: coverUrl,
                    alt: "",
                    "aria-hidden": "true",
                    draggable: false,
                    decoding: "async",
                    className: "absolute inset-0 w-full h-full object-cover",
                    style: {
                      transform: "scale(1.36) translateZ(0)",
                      opacity: 0.12,
                      willChange: "transform, opacity",
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden"
                    }
                  }
                ),
                /* @__PURE__ */ jsx(
                  "div",
                  {
                    className: "absolute inset-0 w-full h-full",
                    style: {
                      backgroundColor: theme.backgroundColor,
                      opacity: 0.28
                    }
                  }
                ),
                /* @__PURE__ */ jsx(
                  "div",
                  {
                    className: "absolute inset-0 w-full h-full",
                    style: {
                      background: `radial-gradient(circle at 20% 20%, ${theme.accentColor}55 0%, transparent 42%), radial-gradient(circle at 80% 28%, ${theme.secondaryColor}50 0%, transparent 44%), radial-gradient(circle at 50% 78%, ${theme.primaryColor}28 0%, transparent 52%)`,
                      opacity: isSoftFocusReady ? 0.52 : 0.7
                    }
                  }
                )
              ] })
            ] }) : /* @__PURE__ */ jsx(
              "div",
              {
                className: "absolute inset-0 w-full h-full transition-colors duration-1000",
                style: {
                  backgroundColor: theme.backgroundColor,
                  opacity: 0.8
                }
              }
            ),
            (!coverUrl || isIOSSafari || topCoverLayer && !topCoverLayer.image) && /* @__PURE__ */ jsx(
              "div",
              {
                className: "absolute inset-0 w-full h-full",
                style: {
                  background: `linear-gradient(to bottom right, ${overlayPrimary}, transparent, ${overlaySecondary})`,
                  opacity: isIOSSafari ? 0.2 : 0.4,
                  mixBlendMode: isIOSSafari ? "normal" : "overlay"
                }
              }
            )
          ]
        }
      );
    }, (prevProps, nextProps) => {
      if (prevProps.coverUrl !== nextProps.coverUrl) return false;
      const pTheme = prevProps.theme;
      const nTheme = nextProps.theme;
      return pTheme.backgroundColor === nTheme.backgroundColor && pTheme.primaryColor === nTheme.primaryColor && pTheme.secondaryColor === nTheme.secondaryColor;
    });
    var FluidBackground_default = FluidBackground;

    // folia/src/components/visualizer/backgrounds/common/GeometricBackground.tsx
    init_react_shim();

    // folia/src/hooks/useLucideIcons.ts
    init_react_shim();

    // folia/src/services/lucideIconResolver.ts
    var table = null;
    var tablePromise = null;
    var tableFailed = false;
    var loadedIcons = /* @__PURE__ */ new Map();
    var pendingIcons = /* @__PURE__ */ new Map();
    var failedIcons = /* @__PURE__ */ new Set();
    var listeners = /* @__PURE__ */ new Set();
    var revision = 0;
    var isLucideIcon = (value) => typeof value === "object" && value !== null && "$$typeof" in value && "render" in value;
    var toPascalCase2 = (key) => key.replace(/(?:^|-)(\w)/g, (_, char) => char.toUpperCase());
    var buildIconTable = (loaders) => {
      const keysByName = /* @__PURE__ */ new Map();
      const namesByLowercase = /* @__PURE__ */ new Map();
      const keys = Object.keys(loaders);
      [(name) => name, (name) => `${name}Icon`, (name) => `Lucide${name}`].forEach((form) => {
        keys.forEach((key) => {
          const name = form(toPascalCase2(key));
          if (keysByName.has(name)) return;
          keysByName.set(name, key);
          if (!namesByLowercase.has(name.toLowerCase())) namesByLowercase.set(name.toLowerCase(), name);
        });
      });
      return { loaders, keysByName, namesByLowercase };
    };
    var notify = () => {
      revision += 1;
      listeners.forEach((listener) => listener());
    };
    var loadIconTable = () => {
      tablePromise ??= Promise.resolve().then(() => (init_theme_icons(), theme_icons_exports)).then((module) => {
        table = buildIconTable(module.default);
        tableFailed = false;
        notify();
        return table;
      }).catch((error2) => {
        tablePromise = null;
        tableFailed = true;
        notify();
        throw error2;
      });
      return tablePromise;
    };
    var loadIconModule = (icons, key) => {
      if (loadedIcons.has(key)) return Promise.resolve();
      let pending = pendingIcons.get(key);
      if (!pending) {
        pending = icons.loaders[key]().then((module) => {
          if (!isLucideIcon(module.default)) return;
          loadedIcons.set(key, module.default);
          failedIcons.delete(key);
          notify();
        }).catch(() => {
          failedIcons.add(key);
          notify();
        }).finally(() => pendingIcons.delete(key));
        pendingIcons.set(key, pending);
      }
      return pending;
    };
    var trimName = (name) => typeof name === "string" ? name.trim() : "";
    var loadLucideIcons = async (names) => {
      const requested = (names ?? []).map(trimName).filter(Boolean);
      if (requested.length === 0) return;
      let icons;
      try {
        icons = await loadIconTable();
      } catch {
        return;
      }
      await Promise.all(requested.map((name) => {
        const canonical = icons.keysByName.has(name) ? name : icons.namesByLowercase.get(name.toLowerCase());
        const key = canonical ? icons.keysByName.get(canonical) : void 0;
        return key ? loadIconModule(icons, key) : void 0;
      }));
    };
    var resolveLucideIcon = (name) => {
      const key = table?.keysByName.get(trimName(name));
      return key ? loadedIcons.get(key) ?? null : null;
    };
    var getLucideIconStatus = (name) => {
      const trimmed = trimName(name);
      if (!trimmed) return "missing";
      if (!table) return tableFailed ? "missing" : "loading";
      const key = table.keysByName.get(trimmed);
      if (!key) return "missing";
      if (loadedIcons.has(key)) return "ready";
      return failedIcons.has(key) ? "missing" : "loading";
    };
    var subscribeLucideIcons = (listener) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    };
    var getLucideIconRevision = () => revision;

    // folia/src/hooks/useLucideIcons.ts
    var useLucideIcons = (names) => {
      const signature = names?.join("\n") ?? "";
      useEffect(() => {
        if (signature) {
          void loadLucideIcons(signature.split("\n"));
        }
      }, [signature]);
      return useSyncExternalStore(subscribeLucideIcons, getLucideIconRevision, getLucideIconRevision);
    };

    // folia/src/components/visualizer/backgrounds/common/GeometricBackground.tsx
    var getShapeScaleKey = (shape) => {
      switch (shape.type) {
        case "circle":
          return "bass";
        case "square":
          return "lowMid";
        case "triangle":
          return "mid";
        case "cross":
          return "treble";
        default:
          return "default";
      }
    };
    var getShapeClipPath = (shapeType) => {
      if (shapeType === "triangle") {
        return "polygon(50% 0%, 0% 100%, 100% 100%)";
      }
      if (shapeType === "cross") {
        return "polygon(20% 0%, 0% 20%, 30% 50%, 0% 80%, 20% 100%, 50% 70%, 80% 100%, 100% 80%, 70% 50%, 100% 20%, 80% 0%, 50% 30%)";
      }
      return "none";
    };
    var getShapeFaceStyle = (shape, theme) => {
      const isCircleOrSquare = shape.type === "circle" || shape.type === "square";
      const useStroke = isCircleOrSquare && !shape.filled;
      return {
        border: useStroke ? `1px solid ${theme.secondaryColor}` : "none",
        backgroundColor: !useStroke ? theme.secondaryColor : "transparent",
        borderRadius: shape.type === "circle" ? "50%" : "0%",
        opacity: shape.opacity,
        clipPath: getShapeClipPath(shape.type)
      };
    };
    var getShapeDriftStyle = (shape) => ({
      left: `${shape.initialX}%`,
      top: `${shape.initialY}%`,
      width: shape.size,
      height: shape.size,
      animationDuration: `${shape.duration}s`,
      animationDelay: `${shape.delay}s`,
      "--geometric-dir": shape.reverse ? -1 : 1,
      "--geometric-rotate": `${shape.initialRotation}deg`
    });
    var getShapeIcon = (shape, icons) => {
      if (shape.iconSlot === null || icons.length === 0) return null;
      const name = icons[Math.floor(shape.iconSlot * icons.length)];
      if (getLucideIconStatus(name) === "loading") return "loading";
      return resolveLucideIcon(name);
    };
    var VignetteOverlay = ({ disabled = false }) => disabled ? null : /* @__PURE__ */ jsx(
      "div",
      {
        className: "absolute inset-0 pointer-events-none",
        style: { background: "radial-gradient(circle, transparent 40%, rgba(0,0,0,0.6) 100%)" }
      }
    );
    var GeometricScene = ({ theme, audioPower: audioPower2, audioBands, shapes, particles, hideShapes, disableVignette, paused }) => {
      const useBandScale = (value) => {
        const source = value || audioPower2;
        const spring = useSpring(source, { stiffness: 300, damping: 30 });
        return useTransform(spring, [10, 200], [0.95, 1.45]);
      };
      const scales = {
        bass: useBandScale(audioBands?.bass),
        lowMid: useBandScale(audioBands?.lowMid),
        mid: useBandScale(audioBands?.mid),
        vocal: useBandScale(audioBands?.vocal),
        treble: useBandScale(audioBands?.treble),
        default: useBandScale(audioPower2)
      };
      const icons = theme.lyricsIcons || [];
      return /* @__PURE__ */ jsxs("div", { className: paused ? "absolute inset-0 geometric-paused" : "absolute inset-0", children: [
        !hideShapes && /* @__PURE__ */ jsxs(Fragment2, { children: [
          shapes.map((shape) => {
            const icon = getShapeIcon(shape, icons);
            const IconComponent = icon === "loading" ? null : icon;
            return /* @__PURE__ */ jsxs("div", { className: "absolute geometric-drift", style: getShapeDriftStyle(shape), children: [
              /* @__PURE__ */ jsx(
                motion.div,
                {
                  className: "w-full h-full transition-[color,background-color,border-color,opacity] duration-1000",
                  style: {
                    ...getShapeFaceStyle(shape, theme),
                    ...icon !== null ? { opacity: 0 } : {},
                    scale: scales[getShapeScaleKey(shape)]
                  }
                }
              ),
              shape.iconSlot !== null && /* @__PURE__ */ jsx("div", { className: "absolute inset-0 transition-opacity duration-1000", style: { opacity: IconComponent ? 1 : 0 }, children: /* @__PURE__ */ jsx(
                motion.div,
                {
                  className: "w-full h-full flex items-center justify-center geometric-pulse transition-colors duration-1000",
                  style: {
                    color: theme.secondaryColor,
                    scale: scales.vocal,
                    animationDuration: `${shape.duration * 0.5}s`,
                    animationDelay: `${shape.delay}s`,
                    "--geometric-peak": shape.opacity * 3
                  },
                  children: IconComponent && /* @__PURE__ */ jsx(IconComponent, { size: shape.size, strokeWidth: 1, absoluteStrokeWidth: true })
                }
              ) })
            ] }, shape.id);
          }),
          particles.map((particle) => /* @__PURE__ */ jsx(
            "div",
            {
              className: "absolute rounded-full geometric-rise transition-colors duration-1000",
              style: {
                backgroundColor: theme.accentColor,
                width: particle.size,
                height: particle.size,
                left: `${particle.left}%`,
                top: `${particle.top}%`,
                animationDuration: `${particle.duration}s`,
                animationDelay: `${particle.delay}s`,
                "--geometric-peak": particle.opacity
              }
            },
            `p-${particle.id}`
          ))
        ] }),
        /* @__PURE__ */ jsx(VignetteOverlay, { disabled: disableVignette })
      ] });
    };
    var GeometricLayer = ({
      theme,
      audioPower: audioPower2,
      audioBands,
      seed,
      hideShapes = false,
      disableVignette = false,
      paused = false
    }) => {
      useLucideIcons(theme.lyricsIcons);
      const shapes = useMemo(() => {
        const shapeTypes = ["circle", "square", "triangle", "cross"];
        let iconSlots = 0;
        return Array.from({ length: 15 }).map((_, index) => {
          const iconSlot = iconSlots < 6 && Math.random() > 0.7 ? Math.random() : null;
          if (iconSlot !== null) {
            iconSlots += 1;
          }
          return {
            id: index,
            type: shapeTypes[Math.floor(Math.random() * shapeTypes.length)],
            iconSlot,
            initialX: Math.random() * 100,
            initialY: Math.random() * 100,
            size: 40 + Math.random() * 100,
            duration: iconSlot !== null ? 20 + Math.random() * 20 : 30 + Math.random() * 30,
            delay: Math.random() * 5,
            opacity: 0.11 + Math.random() * 0.08,
            reverse: Math.random() > 0.5,
            filled: Math.random() < 0.3,
            initialRotation: Math.random() * 360
          };
        });
      }, [seed]);
      const particles = useMemo(() => Array.from({ length: 20 }).map((_, index) => ({
        id: index,
        size: Math.random() * 4 + 1,
        left: Math.random() * 100,
        top: Math.random() * 100,
        opacity: Math.random() * 0.3,
        duration: 15 + Math.random() * 20,
        delay: Math.random() * 10
      })), [seed]);
      return /* @__PURE__ */ jsx(
        motion.div,
        {
          className: "absolute inset-0",
          initial: false,
          animate: { opacity: 1 },
          exit: { opacity: 0 },
          transition: { duration: 0.6, ease: "easeInOut" },
          children: /* @__PURE__ */ jsx(
            GeometricScene,
            {
              theme,
              audioPower: audioPower2,
              audioBands,
              shapes,
              particles,
              hideShapes,
              disableVignette,
              paused
            }
          )
        }
      );
    };
    var GeometricBackground = react_shim_default.memo((props) => {
      const layerKey = String(props.seed ?? "default");
      return /* @__PURE__ */ jsx("div", { className: "absolute inset-0 overflow-hidden pointer-events-none", children: /* @__PURE__ */ jsx(AnimatePresence, { mode: "sync", children: /* @__PURE__ */ jsx(GeometricLayer, { ...props }, layerKey) }) });
    }, (prevProps, nextProps) => {
      if (prevProps.seed !== nextProps.seed) return false;
      if (prevProps.audioPower !== nextProps.audioPower) return false;
      if (prevProps.hideShapes !== nextProps.hideShapes) return false;
      if (prevProps.disableVignette !== nextProps.disableVignette) return false;
      if (prevProps.paused !== nextProps.paused) return false;
      const previousBands = prevProps.audioBands;
      const nextBands = nextProps.audioBands;
      if (!previousBands !== !nextBands) return false;
      let bandsEqual = true;
      if (previousBands && nextBands) {
        bandsEqual = previousBands.bass === nextBands.bass && previousBands.lowMid === nextBands.lowMid && previousBands.mid === nextBands.mid && previousBands.vocal === nextBands.vocal && previousBands.treble === nextBands.treble;
      }
      if (!bandsEqual) return false;
      const previousTheme = prevProps.theme;
      const nextTheme = nextProps.theme;
      const colorsEqual = previousTheme.backgroundColor === nextTheme.backgroundColor && previousTheme.primaryColor === nextTheme.primaryColor && previousTheme.secondaryColor === nextTheme.secondaryColor && previousTheme.accentColor === nextTheme.accentColor;
      const iconsEqual = Boolean(
        previousTheme.lyricsIcons === nextTheme.lyricsIcons || previousTheme.lyricsIcons?.length === nextTheme.lyricsIcons?.length && previousTheme.lyricsIcons?.every((value, index) => value === nextTheme.lyricsIcons?.[index])
      );
      return colorsEqual && iconsEqual;
    });
    var GeometricBackground_default = GeometricBackground;

    // folia/src/components/visualizer/backgrounds/common/entry.tsx
    var entry_default = defineVisualizerBackground({
      mode: "common",
      order: 10,
      labelKey: "options.visualizerBackgroundModeCommon",
      labelFallback: "Common",
      // 通用：几何图形氛围层
      glyph: /* @__PURE__ */ jsxs(Fragment2, { children: [
        /* @__PURE__ */ jsx("path", { d: "M4 17l5-8 5 8z" }),
        /* @__PURE__ */ jsx("circle", { cx: "17.5", cy: "8.5", r: "3", opacity: "0.55" })
      ] }),
      command: {
        title: "Background: Common",
        description: "Switch background to general layout",
        keywords: ["background general", "common", "general", "\u901A\u7528\u80CC\u666F", "ty", "\u80CC\u666F\u5207\u6362\u5230 \u901A\u7528", "\u80CC\u666F\u5207\u6362\u5230\u901A\u7528"]
      },
      // The geometry is laid out from the seed, and the cover colour layer draws the cover. The theme
      // colours change in place: the base colour glides, as it did.
      song: ({ config, coverUrl, seed, staticMode }) => [
        staticMode ? null : seed ?? null,
        config?.common?.useCoverColorBg ? coverUrl ?? null : null
      ],
      render: ({
        config,
        theme,
        coverUrl,
        audioPower: audioPower2,
        audioBands,
        seed,
        staticMode,
        paused
      }) => {
        const common = config?.common;
        const useCoverColorBg = common?.useCoverColorBg ?? false;
        return /* @__PURE__ */ jsxs(Fragment2, { children: [
          useCoverColorBg && /* @__PURE__ */ jsx("div", { className: "absolute inset-0 z-0", children: /* @__PURE__ */ jsx(FluidBackground_default, { coverUrl, theme }) }),
          /* @__PURE__ */ jsx(
            "div",
            {
              className: "absolute inset-0 z-0 transition-all duration-1000",
              style: {
                backgroundColor: theme.backgroundColor,
                opacity: useCoverColorBg ? common?.opacity ?? 0.75 : 1
              }
            }
          ),
          !staticMode && /* @__PURE__ */ jsx("div", { className: "absolute inset-0 z-0", children: /* @__PURE__ */ jsx(
            GeometricBackground_default,
            {
              theme,
              audioPower: audioPower2,
              audioBands,
              seed,
              hideShapes: common?.disableGeometricBackground ?? false,
              disableVignette: common?.disableVignette ?? false,
              paused
            }
          ) })
        ] });
      },
      renderSettingsPanel: (props) => /* @__PURE__ */ jsx(settings_card_default, { ...props }),
      renderQuickControls: ({ config, actions, t }) => {
        const useCoverColorBg = config?.common?.useCoverColorBg ?? false;
        const vignette = !(config?.common?.disableVignette ?? false);
        return /* @__PURE__ */ jsxs(Fragment2, { children: [
          /* @__PURE__ */ jsx(
            QuickControlToggle,
            {
              active: useCoverColorBg,
              label: t(useCoverColorBg ? "theme.addCoverColor" : "theme.useDefaultColor"),
              onToggle: () => actions?.common?.onCoverColorChange?.(!useCoverColorBg),
              children: /* @__PURE__ */ jsx(Cone, { size: 14 })
            }
          ),
          /* @__PURE__ */ jsx(
            QuickControlToggle,
            {
              active: vignette,
              label: t("options.visualizerVignette"),
              onToggle: () => actions?.common?.onDisableVignetteChange?.(vignette),
              children: /* @__PURE__ */ jsx(Aperture, { size: 14 })
            }
          )
        ] });
      },
      resetSettings: (actions) => {
        actions?.common?.onOpacityChange?.(0.75);
        actions?.common?.onCoverColorChange?.(false);
        actions?.common?.onDisableVignetteChange?.(false);
        actions?.common?.onDisableGeometricChange?.(false);
      }
    });

    // folia/src/components/visualizer/backgrounds/latent/entry.tsx
    init_types();

    // folia/src/components/visualizer/backgrounds/latent/LatentBackground.tsx
    init_react_shim();

    // src/folia-adapters/vendor/paper-shaders-react/dist/shader-mount.js
    init_react_shim();

    // src/folia-adapters/vendor/paper-shaders/dist/vertex-shader.js
    var vertexShaderSource = `#version 300 es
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
  }`;

    // src/folia-adapters/vendor/paper-shaders/dist/shader-mount.js
    var DEFAULT_MAX_PIXEL_COUNT = 1920 * 1080 * 4;
    var ShaderMount = class {
      parentElement;
      canvasElement;
      gl;
      program = null;
      uniformLocations = {};
      /** The fragment shader that we are using */
      fragmentShader;
      /** Stores the RAF for the render loop */
      rafId = null;
      /** Time of the last rendered frame */
      lastRenderTime = 0;
      /** Total time that we have played any animation, passed as a uniform to the shader for time-based VFX */
      currentFrame = 0;
      /** The speed that we progress through animation time (multiplies by delta time every update). Allows negatives to play in reverse. If set to 0, rAF will stop entirely so static shaders have no recurring performance costs */
      speed = 0;
      /** Actual speed used that accounts for visibility: we pause the shader if the tab is hidden or the element out of the viewport */
      currentSpeed = 0;
      /** Uniforms that are provided by the user for the specific shader being mounted (not including uniforms that this Mount adds, like time and resolution) */
      providedUniforms;
      /** Names of the uniforms that should have mipmaps generated for them */
      mipmaps = [];
      /** Just a sanity check to make sure frames don't run after we're disposed */
      hasBeenDisposed = false;
      /** If the resolution of the canvas has changed since the last render */
      resolutionChanged = true;
      /** Store textures that are provided by the user */
      textures = /* @__PURE__ */ new Map();
      minPixelRatio;
      maxPixelCount;
      isSafari = isSafari();
      uniformCache = {};
      textureUnitMap = /* @__PURE__ */ new Map();
      ownerDocument;
      constructor(parentElement, fragmentShader, uniforms, webGlContextAttributes, speed = 0, frame = 0, minPixelRatio = 2, maxPixelCount = DEFAULT_MAX_PIXEL_COUNT, mipmaps = []) {
        if (parentElement?.nodeType === 1) {
          this.parentElement = parentElement;
        } else {
          throw new Error("Paper Shaders: parent element must be an HTMLElement");
        }
        this.ownerDocument = parentElement.ownerDocument;
        if (!this.ownerDocument.querySelector("style[data-paper-shader]")) {
          const styleElement = this.ownerDocument.createElement("style");
          styleElement.innerHTML = defaultStyle;
          styleElement.setAttribute("data-paper-shader", "");
          this.ownerDocument.head.prepend(styleElement);
        }
        const canvasElement = this.ownerDocument.createElement("canvas");
        this.canvasElement = canvasElement;
        this.parentElement.prepend(canvasElement);
        this.fragmentShader = fragmentShader;
        this.providedUniforms = uniforms;
        this.mipmaps = mipmaps;
        this.currentFrame = frame;
        this.minPixelRatio = minPixelRatio;
        this.maxPixelCount = maxPixelCount;
        const gl = canvasElement.getContext("webgl2", webGlContextAttributes);
        if (!gl) {
          throw new Error("Paper Shaders: WebGL is not supported in this browser");
        }
        this.gl = gl;
        this.initProgram();
        this.setupPositionAttribute();
        this.setupUniforms();
        this.setUniformValues(this.providedUniforms);
        this.setupResizeObserver();
        visualViewport?.addEventListener("resize", this.handleVisualViewportChange);
        this.setupIntersectionObserver();
        this.setSpeed(speed);
        this.parentElement.setAttribute("data-paper-shader", "");
        this.parentElement.paperShaderMount = this;
        this.ownerDocument.addEventListener("visibilitychange", this.handleDocumentVisibilityChange);
      }
      initProgram = () => {
        const program = createProgram(this.gl, vertexShaderSource, this.fragmentShader);
        if (!program) return;
        this.program = program;
      };
      setupPositionAttribute = () => {
        const positionAttributeLocation = this.gl.getAttribLocation(this.program, "a_position");
        const positionBuffer = this.gl.createBuffer();
        this.gl.bindBuffer(this.gl.ARRAY_BUFFER, positionBuffer);
        const positions = [-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1];
        this.gl.bufferData(this.gl.ARRAY_BUFFER, new Float32Array(positions), this.gl.STATIC_DRAW);
        this.gl.enableVertexAttribArray(positionAttributeLocation);
        this.gl.vertexAttribPointer(positionAttributeLocation, 2, this.gl.FLOAT, false, 0, 0);
      };
      setupUniforms = () => {
        const uniformLocations = {
          u_time: this.gl.getUniformLocation(this.program, "u_time"),
          u_pixelRatio: this.gl.getUniformLocation(this.program, "u_pixelRatio"),
          u_resolution: this.gl.getUniformLocation(this.program, "u_resolution")
        };
        Object.entries(this.providedUniforms).forEach(([key, value]) => {
          uniformLocations[key] = this.gl.getUniformLocation(this.program, key);
          if (value instanceof HTMLImageElement) {
            const aspectRatioUniformName = `${key}AspectRatio`;
            uniformLocations[aspectRatioUniformName] = this.gl.getUniformLocation(this.program, aspectRatioUniformName);
          }
        });
        this.uniformLocations = uniformLocations;
      };
      /**
       * The scale that we should render at.
       * - Used to target 2x rendering even on 1x screens for better antialiasing
       * - Prevents the virtual resolution from going beyond the maximum resolution
       * - Accounts for the page zoom level so we render in physical device pixels rather than CSS pixels
       */
      renderScale = 1;
      parentWidth = 0;
      parentHeight = 0;
      parentDevicePixelWidth = 0;
      parentDevicePixelHeight = 0;
      devicePixelsSupported = false;
      intersectionObserver = null;
      isInViewport = true;
      resizeObserver = null;
      setupResizeObserver = () => {
        this.resizeObserver = new ResizeObserver(([entry]) => {
          if (entry?.borderBoxSize[0]) {
            const physicalPixelSize = entry.devicePixelContentBoxSize?.[0];
            if (physicalPixelSize !== void 0) {
              this.devicePixelsSupported = true;
              this.parentDevicePixelWidth = physicalPixelSize.inlineSize;
              this.parentDevicePixelHeight = physicalPixelSize.blockSize;
            }
            this.parentWidth = entry.borderBoxSize[0].inlineSize;
            this.parentHeight = entry.borderBoxSize[0].blockSize;
          }
          this.handleResize();
        });
        this.resizeObserver.observe(this.parentElement);
      };
      setupIntersectionObserver = () => {
        const view = this.ownerDocument.defaultView;
        if (!view?.IntersectionObserver) return;
        this.intersectionObserver = new view.IntersectionObserver(([entry]) => {
          this.isInViewport = entry?.isIntersecting ?? true;
          this.updateCurrentSpeed();
        });
        this.intersectionObserver.observe(this.parentElement);
      };
      // Visual viewport resize handler, mainly used to react to browser zoom changes.
      // Resize observer by itself does not react to pinch zoom, and although it usually
      // reacts to classic browser zoom, it's not guaranteed in edge cases.
      // Since timing between visual viewport changes and resize observer is complex
      // and because we'd like to know the device pixel sizes of elements, we just restart
      // the observer to get a guaranteed fresh callback regardless if it would have triggered or not.
      handleVisualViewportChange = () => {
        this.resizeObserver?.disconnect();
        this.setupResizeObserver();
      };
      /** Resize handler for when the container div changes size or the max pixel count changes and we want to resize our canvas to match */
      handleResize = () => {
        let targetPixelWidth = 0;
        let targetPixelHeight = 0;
        const dpr = Math.max(1, window.devicePixelRatio);
        const pinchZoom = visualViewport?.scale ?? 1;
        if (this.devicePixelsSupported) {
          const scaleToMeetMinPixelRatio = Math.max(1, this.minPixelRatio / dpr);
          targetPixelWidth = this.parentDevicePixelWidth * scaleToMeetMinPixelRatio * pinchZoom;
          targetPixelHeight = this.parentDevicePixelHeight * scaleToMeetMinPixelRatio * pinchZoom;
        } else {
          let targetRenderScale = Math.max(dpr, this.minPixelRatio) * pinchZoom;
          if (this.isSafari) {
            const zoomLevel = bestGuessBrowserZoom(this.ownerDocument);
            targetRenderScale *= Math.max(1, zoomLevel);
          }
          targetPixelWidth = Math.round(this.parentWidth) * targetRenderScale;
          targetPixelHeight = Math.round(this.parentHeight) * targetRenderScale;
        }
        const maxPixelCountHeadroom = Math.sqrt(this.maxPixelCount) / Math.sqrt(targetPixelWidth * targetPixelHeight);
        const scaleToMeetMaxPixelCount = Math.min(1, maxPixelCountHeadroom);
        const newWidth = Math.round(targetPixelWidth * scaleToMeetMaxPixelCount);
        const newHeight = Math.round(targetPixelHeight * scaleToMeetMaxPixelCount);
        const newRenderScale = newWidth / Math.round(this.parentWidth);
        if (this.canvasElement.width !== newWidth || this.canvasElement.height !== newHeight || this.renderScale !== newRenderScale) {
          this.renderScale = newRenderScale;
          this.canvasElement.width = newWidth;
          this.canvasElement.height = newHeight;
          this.resolutionChanged = true;
          this.gl.viewport(0, 0, this.gl.canvas.width, this.gl.canvas.height);
          this.render(performance.now());
        }
      };
      render = (currentTime2) => {
        if (this.hasBeenDisposed) return;
        if (this.program === null) {
          console.warn("Tried to render before program or gl was initialized");
          return;
        }
        const dt = currentTime2 - this.lastRenderTime;
        this.lastRenderTime = currentTime2;
        if (this.currentSpeed !== 0) {
          this.currentFrame += dt * this.currentSpeed;
        }
        this.gl.clear(this.gl.COLOR_BUFFER_BIT);
        this.gl.useProgram(this.program);
        this.gl.uniform1f(this.uniformLocations.u_time, this.currentFrame * 1e-3);
        if (this.resolutionChanged) {
          this.gl.uniform2f(this.uniformLocations.u_resolution, this.gl.canvas.width, this.gl.canvas.height);
          this.gl.uniform1f(this.uniformLocations.u_pixelRatio, this.renderScale);
          this.resolutionChanged = false;
        }
        this.gl.drawArrays(this.gl.TRIANGLES, 0, 6);
        if (this.currentSpeed !== 0) {
          this.requestRender();
        } else {
          this.rafId = null;
        }
      };
      requestRender = () => {
        if (this.rafId !== null) {
          cancelAnimationFrame(this.rafId);
        }
        this.rafId = requestAnimationFrame(this.render);
      };
      /** Creates a texture from an image and sets it into a uniform value */
      setTextureUniform = (uniformName, image) => {
        if (!image.complete || image.naturalWidth === 0) {
          throw new Error(`Paper Shaders: image for uniform ${uniformName} must be fully loaded`);
        }
        const existingTexture = this.textures.get(uniformName);
        if (existingTexture) {
          this.gl.deleteTexture(existingTexture);
        }
        if (!this.textureUnitMap.has(uniformName)) {
          this.textureUnitMap.set(uniformName, this.textureUnitMap.size);
        }
        const textureUnit = this.textureUnitMap.get(uniformName);
        this.gl.activeTexture(this.gl.TEXTURE0 + textureUnit);
        const texture = this.gl.createTexture();
        this.gl.bindTexture(this.gl.TEXTURE_2D, texture);
        this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_WRAP_S, this.gl.CLAMP_TO_EDGE);
        this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_WRAP_T, this.gl.CLAMP_TO_EDGE);
        this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_MIN_FILTER, this.gl.LINEAR);
        this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_MAG_FILTER, this.gl.LINEAR);
        this.gl.texImage2D(this.gl.TEXTURE_2D, 0, this.gl.RGBA, this.gl.RGBA, this.gl.UNSIGNED_BYTE, image);
        if (this.mipmaps.includes(uniformName)) {
          this.gl.generateMipmap(this.gl.TEXTURE_2D);
          this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_MIN_FILTER, this.gl.LINEAR_MIPMAP_LINEAR);
        }
        const error2 = this.gl.getError();
        if (error2 !== this.gl.NO_ERROR || texture === null) {
          console.error("Paper Shaders: WebGL error when uploading texture:", error2);
          return;
        }
        this.textures.set(uniformName, texture);
        const location2 = this.uniformLocations[uniformName];
        if (location2) {
          this.gl.uniform1i(location2, textureUnit);
          const aspectRatioUniformName = `${uniformName}AspectRatio`;
          const aspectRatioLocation = this.uniformLocations[aspectRatioUniformName];
          if (aspectRatioLocation) {
            const aspectRatio = image.naturalWidth / image.naturalHeight;
            this.gl.uniform1f(aspectRatioLocation, aspectRatio);
          }
        }
      };
      /** Utility: recursive equality test for all the uniforms */
      areUniformValuesEqual = (a, b) => {
        if (a === b) return true;
        if (Array.isArray(a) && Array.isArray(b) && a.length === b.length) {
          return a.every((val, i) => this.areUniformValuesEqual(val, b[i]));
        }
        return false;
      };
      /** Sets the provided uniform values into the WebGL program, can be a partial list of uniforms that have changed */
      setUniformValues = (updatedUniforms) => {
        this.gl.useProgram(this.program);
        Object.entries(updatedUniforms).forEach(([key, value]) => {
          let cacheValue = value;
          if (value instanceof HTMLImageElement) {
            cacheValue = `${value.src.slice(0, 200)}|${value.naturalWidth}x${value.naturalHeight}`;
          }
          if (this.areUniformValuesEqual(this.uniformCache[key], cacheValue)) return;
          this.uniformCache[key] = cacheValue;
          const location2 = this.uniformLocations[key];
          if (!location2) {
            console.warn(`Uniform location for ${key} not found`);
            return;
          }
          if (value instanceof HTMLImageElement) {
            this.setTextureUniform(key, value);
          } else if (Array.isArray(value)) {
            let flatArray = null;
            let valueLength = null;
            if (value[0] !== void 0 && Array.isArray(value[0])) {
              const firstChildLength = value[0].length;
              if (value.every((arr) => arr.length === firstChildLength)) {
                flatArray = value.flat();
                valueLength = firstChildLength;
              } else {
                console.warn(`All child arrays must be the same length for ${key}`);
                return;
              }
            } else {
              flatArray = value;
              valueLength = flatArray.length;
            }
            switch (valueLength) {
              case 2:
                this.gl.uniform2fv(location2, flatArray);
                break;
              case 3:
                this.gl.uniform3fv(location2, flatArray);
                break;
              case 4:
                this.gl.uniform4fv(location2, flatArray);
                break;
              case 9:
                this.gl.uniformMatrix3fv(location2, false, flatArray);
                break;
              case 16:
                this.gl.uniformMatrix4fv(location2, false, flatArray);
                break;
              default:
                console.warn(`Unsupported uniform array length: ${valueLength}`);
            }
          } else if (typeof value === "number") {
            this.gl.uniform1f(location2, value);
          } else if (typeof value === "boolean") {
            this.gl.uniform1i(location2, value ? 1 : 0);
          } else {
            console.warn(`Unsupported uniform type for ${key}: ${typeof value}`);
          }
        });
      };
      /** Gets the current total animation time from 0ms */
      getCurrentFrame = () => {
        return this.currentFrame;
      };
      /** Set a frame to get a deterministic result, frames are literally just milliseconds from zero since the animation started */
      setFrame = (newFrame) => {
        this.currentFrame = newFrame;
        this.lastRenderTime = performance.now();
        this.render(performance.now());
      };
      /** Set an animation speed (or 0 to stop animation) */
      setSpeed = (newSpeed = 1) => {
        this.speed = newSpeed;
        this.updateCurrentSpeed();
      };
      /** Apply the target speed, pausing (0) while the tab is hidden or the element is out of the viewport */
      updateCurrentSpeed = () => {
        this.setCurrentSpeed(this.ownerDocument.hidden || !this.isInViewport ? 0 : this.speed);
      };
      setCurrentSpeed = (newSpeed) => {
        this.currentSpeed = newSpeed;
        if (this.rafId === null && newSpeed !== 0) {
          this.lastRenderTime = performance.now();
          this.rafId = requestAnimationFrame(this.render);
        }
        if (this.rafId !== null && newSpeed === 0) {
          cancelAnimationFrame(this.rafId);
          this.rafId = null;
        }
      };
      /** Set the maximum pixel count for the shader, this will limit the number of pixels that will be rendered */
      setMaxPixelCount = (newMaxPixelCount = DEFAULT_MAX_PIXEL_COUNT) => {
        this.maxPixelCount = newMaxPixelCount;
        this.handleResize();
      };
      /** Set the minimum pixel ratio for the shader */
      setMinPixelRatio = (newMinPixelRatio = 2) => {
        this.minPixelRatio = newMinPixelRatio;
        this.handleResize();
      };
      /** Update the uniforms that are provided by the outside shader, can be a partial set with only the uniforms that have changed */
      setUniforms = (newUniforms) => {
        this.setUniformValues(newUniforms);
        this.providedUniforms = { ...this.providedUniforms, ...newUniforms };
        this.render(performance.now());
      };
      handleDocumentVisibilityChange = () => {
        this.updateCurrentSpeed();
      };
      /** Dispose of the shader mount, cleaning up all of the WebGL resources */
      dispose = () => {
        this.hasBeenDisposed = true;
        if (this.rafId !== null) {
          cancelAnimationFrame(this.rafId);
          this.rafId = null;
        }
        if (this.gl && this.program) {
          this.textures.forEach((texture) => {
            this.gl.deleteTexture(texture);
          });
          this.textures.clear();
          this.gl.deleteProgram(this.program);
          this.program = null;
          this.gl.bindBuffer(this.gl.ARRAY_BUFFER, null);
          this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER, null);
          this.gl.bindRenderbuffer(this.gl.RENDERBUFFER, null);
          this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, null);
          this.gl.getError();
        }
        if (this.resizeObserver) {
          this.resizeObserver.disconnect();
          this.resizeObserver = null;
        }
        if (this.intersectionObserver) {
          this.intersectionObserver.disconnect();
          this.intersectionObserver = null;
        }
        visualViewport?.removeEventListener("resize", this.handleVisualViewportChange);
        this.ownerDocument.removeEventListener("visibilitychange", this.handleDocumentVisibilityChange);
        this.uniformLocations = {};
        this.canvasElement.remove();
        delete this.parentElement.paperShaderMount;
      };
    };
    function createShader(gl, type, source) {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error("An error occurred compiling the shaders: " + gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    }
    function createProgram(gl, vertexShaderSource2, fragmentShaderSource) {
      const format = gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.MEDIUM_FLOAT);
      const precision = format ? format.precision : null;
      if (precision && precision < 23) {
        vertexShaderSource2 = vertexShaderSource2.replace(/precision\s+(lowp|mediump)\s+float;/g, "precision highp float;");
        fragmentShaderSource = fragmentShaderSource.replace(/precision\s+(lowp|mediump)\s+float/g, "precision highp float").replace(/\b(uniform|varying|attribute)\s+(lowp|mediump)\s+(\w+)/g, "$1 highp $3");
      }
      const vertexShader = createShader(gl, gl.VERTEX_SHADER, vertexShaderSource2);
      const fragmentShader = createShader(gl, gl.FRAGMENT_SHADER, fragmentShaderSource);
      if (!vertexShader || !fragmentShader) return null;
      const program = gl.createProgram();
      if (!program) return null;
      gl.attachShader(program, vertexShader);
      gl.attachShader(program, fragmentShader);
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        console.error("Unable to initialize the shader program: " + gl.getProgramInfoLog(program));
        gl.deleteProgram(program);
        gl.deleteShader(vertexShader);
        gl.deleteShader(fragmentShader);
        return null;
      }
      gl.detachShader(program, vertexShader);
      gl.detachShader(program, fragmentShader);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
      return program;
    }
    var defaultStyle = `@layer paper-shaders {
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
  }`;
    function isSafari() {
      const ua = navigator.userAgent.toLowerCase();
      return ua.includes("safari") && !ua.includes("chrome") && !ua.includes("android");
    }
    function bestGuessBrowserZoom(doc) {
      const viewportScale = visualViewport?.scale ?? 1;
      const viewportWidth = visualViewport?.width ?? window.innerWidth;
      const scrollbarWidth = window.innerWidth - doc.documentElement.clientWidth;
      const innerWidth = viewportScale * viewportWidth + scrollbarWidth;
      const ratio = outerWidth / innerWidth;
      const zoomPercentageRounded = Math.round(100 * ratio);
      if (zoomPercentageRounded % 5 === 0) {
        return zoomPercentageRounded / 100;
      }
      if (zoomPercentageRounded === 33) {
        return 1 / 3;
      }
      if (zoomPercentageRounded === 67) {
        return 2 / 3;
      }
      if (zoomPercentageRounded === 133) {
        return 4 / 3;
      }
      return ratio;
    }

    // src/folia-adapters/vendor/paper-shaders/dist/shader-sizing.js
    var defaultObjectSizing = {
      fit: "contain",
      scale: 1,
      rotation: 0,
      offsetX: 0,
      offsetY: 0,
      originX: 0.5,
      originY: 0.5,
      worldWidth: 0,
      worldHeight: 0
    };
    var defaultPatternSizing = {
      fit: "none",
      scale: 1,
      rotation: 0,
      offsetX: 0,
      offsetY: 0,
      originX: 0.5,
      originY: 0.5,
      worldWidth: 0,
      worldHeight: 0
    };
    var ShaderFitOptions = {
      none: 0,
      contain: 1,
      cover: 2
    };

    // src/folia-adapters/vendor/paper-shaders/dist/shader-utils.js
    var declarePI = `
  #define TWO_PI 6.28318530718
  #define PI 3.14159265358979323846
  `;
    var rotation2 = `
  vec2 rotate(vec2 uv, float th) {
    return mat2(cos(th), sin(th), -sin(th), cos(th)) * uv;
  }
  `;
    var proceduralHash11 = `
    float hash11(float p) {
      p = fract(p * 0.3183099) + 0.1;
      p *= p + 19.19;
      return fract(p * p);
    }
  `;
    var proceduralHash21 = `
    float hash21(vec2 p) {
      p = fract(p * vec2(0.3183099, 0.3678794)) + 0.1;
      p += dot(p, p + 19.19);
      return fract(p.x * p.y);
    }
  `;
    var textureRandomizerR = `
    float randomR(vec2 p) {
      vec2 uv = floor(p) / 100. + .5;
      return texture(u_noiseTexture, fract(uv)).r;
    }
  `;
    var simplexNoise = `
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
  `;
    var fiberNoise = `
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
  `;

    // src/folia-adapters/vendor/paper-shaders/dist/shaders/mesh-gradient.js
    var meshGradientMeta = {
      maxColorCount: 10
    };
    var meshGradientFragmentShader = `#version 300 es
  precision mediump float;
  
  uniform float u_time;
  
  uniform vec4 u_colors[${meshGradientMeta.maxColorCount}];
  uniform float u_colorsCount;
  
  uniform float u_distortion;
  uniform float u_swirl;
  uniform float u_grainMixer;
  uniform float u_grainOverlay;
  
  in vec2 v_objectUV;
  out vec4 fragColor;
  
  ${declarePI}
  ${rotation2}
  ${proceduralHash21}
  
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
  
    for (int i = 0; i < ${meshGradientMeta.maxColorCount}; i++) {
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
  `;

    // src/folia-adapters/vendor/paper-shaders/dist/shaders/dithering.js
    var ditheringFragmentShader = `#version 300 es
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
  
  ${simplexNoise}
  ${declarePI}
  ${proceduralHash11}
  ${proceduralHash21}
  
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
  `;
    var DitheringShapes = {
      simplex: 1,
      warp: 2,
      dots: 3,
      wave: 4,
      ripple: 5,
      swirl: 6,
      sphere: 7
    };
    var DitheringTypes = {
      "random": 1,
      "2x2": 2,
      "4x4": 3,
      "8x8": 4
    };

    // src/folia-adapters/vendor/paper-shaders/dist/shaders/paper-texture.js
    var paperTextureFragmentShader = `#version 300 es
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
  
  ${declarePI}
  ${rotation2}
  ${textureRandomizerR}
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
  
  ${fiberNoise}
  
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
  `;

    // src/folia-adapters/vendor/paper-shaders/dist/shaders/fluted-glass.js
    var flutedGlassFragmentShader = `#version 300 es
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
  
  ${declarePI}
  ${rotation2}
  ${proceduralHash21}
  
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
  `;
    var GlassGridShapes = {
      lines: 1,
      linesIrregular: 2,
      wave: 3,
      zigzag: 4,
      pattern: 5
    };
    var GlassDistortionShapes = {
      prism: 1,
      lens: 2,
      contour: 3,
      cascade: 4,
      flat: 5
    };

    // src/folia-adapters/vendor/paper-shaders/dist/shaders/image-dithering.js
    var imageDitheringFragmentShader = `#version 300 es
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
  
  
  ${proceduralHash21}
  ${declarePI}
  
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
  `;

    // src/folia-adapters/vendor/paper-shaders/dist/shaders/lens-distortion.js
    var lensDistortionMeta = {
      maxSamples: 50
    };
    var lensDistortionFragmentShader = `#version 300 es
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
  
  ${declarePI}
  ${proceduralHash21}
  ${rotation2}
  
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
  
    for (int i = 0; i < ${lensDistortionMeta.maxSamples}; i++) {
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
  `;

    // src/folia-adapters/vendor/paper-shaders/dist/shaders/halftone-dots.js
    var halftoneDotsFragmentShader = `#version 300 es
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
  
  ${declarePI}
  ${rotation2}
  ${proceduralHash21}
  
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
  `;
    var HalftoneDotsTypes = {
      classic: 0,
      gooey: 1,
      holes: 2,
      soft: 3
    };
    var HalftoneDotsGrids = {
      square: 0,
      hex: 1
    };

    // src/folia-adapters/vendor/paper-shaders/dist/get-shader-color-from-string.js
    function getShaderColorFromString(colorString) {
      if (Array.isArray(colorString)) {
        if (colorString.length === 4) return colorString;
        if (colorString.length === 3) return [...colorString, 1];
        return fallbackColor;
      }
      if (typeof colorString !== "string") {
        return fallbackColor;
      }
      let r, g, b, a = 1;
      if (colorString.startsWith("#")) {
        [r, g, b, a] = hexToRgba(colorString);
      } else if (colorString.startsWith("rgb")) {
        const rgba = parseRgba(colorString);
        if (rgba === null) return fallbackColor;
        [r, g, b, a] = rgba;
      } else if (colorString.startsWith("hsl")) {
        const hsla = parseHsla(colorString);
        if (hsla === null) return fallbackColor;
        [r, g, b, a] = hslaToRgba(hsla);
      } else {
        console.error("Unsupported color format", colorString);
        return fallbackColor;
      }
      return [clamp2(r, 0, 1), clamp2(g, 0, 1), clamp2(b, 0, 1), clamp2(a, 0, 1)];
    }
    function hexToRgba(hex) {
      hex = hex.replace(/^#/, "");
      if (hex.length === 3 || hex.length === 4) {
        hex = hex.split("").map((char) => char + char).join("");
      }
      if (hex.length === 6) {
        hex = hex + "ff";
      }
      if (!/^[0-9a-f]{8}$/i.test(hex)) {
        console.warn("Invalid hex color");
        return fallbackColor;
      }
      const r = parseInt(hex.slice(0, 2), 16) / 255;
      const g = parseInt(hex.slice(2, 4), 16) / 255;
      const b = parseInt(hex.slice(4, 6), 16) / 255;
      const a = parseInt(hex.slice(6, 8), 16) / 255;
      return [r, g, b, a];
    }
    function parseRgba(rgba) {
      const match = rgba.match(/^rgba?\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*([0-9.]+))?\s*\)$/i);
      if (!match) return null;
      return [
        parseInt(match[1] ?? "0") / 255,
        parseInt(match[2] ?? "0") / 255,
        parseInt(match[3] ?? "0") / 255,
        match[4] === void 0 ? 1 : parseFloat(match[4])
      ];
    }
    function parseHsla(hsla) {
      const match = hsla.match(/^hsla?\s*\(\s*(\d+)\s*,\s*(\d+)%\s*,\s*(\d+)%\s*(?:,\s*([0-9.]+))?\s*\)$/i);
      if (!match) return null;
      return [
        parseInt(match[1] ?? "0"),
        parseInt(match[2] ?? "0"),
        parseInt(match[3] ?? "0"),
        match[4] === void 0 ? 1 : parseFloat(match[4])
      ];
    }
    function hslaToRgba(hsla) {
      const [h, s, l, a] = hsla;
      const hDecimal = h / 360;
      const sDecimal = s / 100;
      const lDecimal = l / 100;
      let r, g, b;
      if (s === 0) {
        r = g = b = lDecimal;
      } else {
        const hue2rgb = (p2, q2, t) => {
          if (t < 0) t += 1;
          if (t > 1) t -= 1;
          if (t < 1 / 6) return p2 + (q2 - p2) * 6 * t;
          if (t < 1 / 2) return q2;
          if (t < 2 / 3) return p2 + (q2 - p2) * (2 / 3 - t) * 6;
          return p2;
        };
        const q = lDecimal < 0.5 ? lDecimal * (1 + sDecimal) : lDecimal + sDecimal - lDecimal * sDecimal;
        const p = 2 * lDecimal - q;
        r = hue2rgb(p, q, hDecimal + 1 / 3);
        g = hue2rgb(p, q, hDecimal);
        b = hue2rgb(p, q, hDecimal - 1 / 3);
      }
      return [r, g, b, a];
    }
    var clamp2 = (n, min, max) => Math.min(Math.max(n, min), max);
    var fallbackColor = [0.5, 0.5, 0.5, 1];

    // src/folia-adapters/vendor/paper-shaders/dist/get-shader-noise-texture.js
    function getShaderNoiseTexture() {
      if (typeof window === "undefined") {
        return void 0;
      }
      const img = new Image();
      img.src = noiseSrc;
      return img;
    }
    var noiseSrc = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAMAAAD04JH5AAADAFBMVEUCAQMBAf7/AgMD/wID//7+/wT+A/4FAmYIAqIKnw7+//4EAisEAUgGBIYIewkFVhEJjAoFAuEFA8GWAv6T/gz+AzER/25z/wu1/w1nAggL/049BQUC/y39BrckAQQp/wr+AZYNOvx9AQkN/pELUvMFaAZTBAgIRgsO/7cJNQT+YgkLwRELIf5O/wlP/v79/q4IGAYLK4+kAQ1tAv4IdMpc/4xNMBF2/lQN2vTFAws9BLf9/3kJJgsMRF3+HwkLxfv9BVL8BHEN/9gMsg7cA/13/vv9OAqWA0sOofP9TAsIe/4FQqoF4Q/aAgsQwnKQAwa5BP0JW21NqgmY/f3Z/wkI7whGjAr7oAkLrGGf/JH8jg4zAj4R0Qr+xQ8VZv1Y/8O6//wfA/5bAT79/lQ1AGn8egkKdom0BgYOsfjtBAVDBoz9/zG0A238P/tsbQ/+A9rIig/HCEtvIgrM/1lwBWgIlmr62Q5qA5FndnEIXa+PthUMrqiRfw6SAodE/0cQm6UOirP5swuMCrEOjvo/dBVSA/79KvCgSBL9M1E/TwjUag/e//2WdPZ2TQ9ZMvfPxRD7aPpmOFqXSPu3pww5B/wR00wTgVf3y6dXW137ffv3c7GNj/icJG+4xvYQ61++CZOVll8p//uXzgyTKg6m/1L47w3cAY8EI1T7xvgKbkr7UsGBJPNsB7xL2wuvd5z3svmDmgipcGT8jez8oP0R6bNYuVpUxRn9LZVkqIijYxK7K/dZBtjH/71ZT/1myfz52fVm2WBfk0vxUFj+Vfv9/9plbfz3yl6VUl+flbNijrpfpfz5TZSGRKAI15X14pSt4vwQKMHOTQlKifz1sKW6A9u2A7R65waprffGcfeY/8iyUsFh3rn4lGERMUHJolveAs+PBdb5iZFuX8S8SH7Ekfe8Lwy0t5cLwsD3s2TzbHXa/478nLtNQ6NtstW15QvaKgr25FJm4vyXwFlPInIPId79dUr77fmr18BGdLHIS/mGx6dKw64L7v6k32XMJrWl8ELA3C70AAAgAElEQVR42gTBCTyUeQMA4P97zIx3ZjDvHGaMYQxjhhm33BGTY8h95sodkaNkXVGhKGdUri+SIxQ6nG36VUhS0rnZ6tsVfR2ibKlta7/d5wH7kMaTxlOVozEoHgU29/ayNC9YlrZdyVT+Lf/dAsDDc/xfzX+MLBa2LK23goK0aXhCxZ8qIAdXYj+c8zviDOtRkhEtRxNajHWLuCtdcfQqV2mgRlpDD6wJpKpBrGON27qa4nNeQOU8ViU0pZ2eCMN5mWO7bfR17Q9ItpsqgZJNJcJSq6cSWiV4q1zIDMmkqzAdpqT8gI5G3qm3YEyliPPG9kiwF7P99ghNn7zLs9EXFvFdLmlOdKBAp2ZyGTcI4JuBPYrWyGCYwgFwOhTmHeYC0zEDSp1iX3W71cqoW332M++OAYJUrEySVX0c5lzmDgLcAQ1yFVVOgQ5l+j1k6TEBidTUek7OF4T2kDYo2eVGwOrglKyGBXYyBrxFv9ptR16B+BJ0IFCsryJve0ZEuzNjLeEcw/0aK/kyku6JW0BiicnCBFptKAQRRNRrtmUV/YOn6GNMHXddsFf1YZCHMnFWgcyp2gnLOWTTBcVQVvM/FTgJAHl0NWHHzL0eqzuRXTDCEO03DoThV3kezhrtpNqKW0Bb3MSSAJMmmVnLEpexS8JrmYOr4KXz1cUmByty3N/sbEzBSP8tfGSCJ3caYDhymsPdGbwO4HAl/+PYDCZNf+H6kofkNk4N4Zn6NM4y1lJD7Tt2gyklnrR48dgbfHXgd9uzHvpamm3wKhcaLcawXWxL5T97dL7MeW3aZ7NDWksVZyZv8VQyjm94CDU7UjtbedqOCvB2DdE+wFC6a5JcEIgkKRJ8cfTGmW/2jMS5LEWWKiGY0BFaDNQ++2+sOifPMQ7CcHeFx+PPpcbzRoy4IKmVwHg/1842BwoGc2qlRVoNjCF59oXsrcBgVEP4u1GIX7jshIMqqPdbGTRJzMXcyyyiNG5fr5qFrUVntrktt4QdJugkr1kzNJCK1roWpTraix9JVMpZcsxGYsJlGiSyEgOFZzHy6YVlilnicmxUVkdX/PetzMBk92PNJNkIaLhmA30XPCrMuncWxOZK9kpLnqpYOOsLFFmaf2Mk8OH+BbwPH7HBX2KGI0Ns80gleH+Y6k0YZcF0sWgpoJA30BBbG59XaKyBHoxFtc2p9sFvyXqo2v2aRKN+1HLPshCibfZESAESYsLXmz3tT4wNMp0Wali+VPN93JIJaQ0AcXGrNMnSS0YASPcaNh32NhO0sWHKPhrNVpCBzyk4EWR/PnmKE+3s2cDO+YF6OddPNx7G4AIrZBPldw6tcss4bqzb6hBy6ccf3YaBSNRBFELueRFp7DXWNMFVAT9J1LNTntEyEI2gJS64oyKMKvSRrbpPQGE0rEEmHyqCl2oQravq51FwJXG0m/pPdRA6Xp3sSLdwGwNytaLg3g3VEE2eFESy/GijQPwmYPjwJT+bH/ax0dNT0NZAFQxyIqKzET00vUDuJ+T25QGCclaGZiJBxsjtz3YMZ0PPsq751h0ldwbZstMgHfnauk/7n1eZxEmYIPf5wPt0KJvg2V9bcYWGgua/Lvn/xG5q98tPLcGzHaac2+Cbs3niyPtGgfYgBT2OHgxvhGxzApoPxPoCOtUNCXX+ojW0ug7DOuyrOOG5GkWhaAzx6ZyGE8qbCPS1oxzPjcWSrG/ICNaNMKsra8bIlQVvmRQ/FY4WiHhnrVz/VfdOiOu6u66gG3NKogJ/0rGdbC+iPN1pbZ4HQAZODS+mC2z9dNBqSzd6mTQWKq+EI3fXgJQdqfqz6jY6Fbs4sWT/QkaLUOBnMhWRmSdrpTy769BcCql1UOmaqtFbDA9d7qEox8Lpa+TPXX+xm40jrB7EBK1lwu6IMud9xh7NBZCbq6PNN/QdTu0BVa2neF+s8b1dGns5tMGxQIP/+fiY60jZNp9n5D9MLm4NLWO2gXVG4xwDXHeHXMFEAITOVUGJRoBUwOV3miiTEPPzLrwDm74zFsW9zkfCASQvPi2RaF9qJ2HHWMJNxCHzDym6tNfXiEe28ZnjmHVGwlSvfgBo4afqcoTh4NNq7QQ1KrPJW+1uHEK1VvTghGa0DAePo8D6D1NCYgEPY239D/RQSUMxWJsAIi5KEp/3/9LH1wSTwl8/mfekwWyIhAwMPErzWxVSL7sFnFT1NqJ+Zb8hX4cqwyucXdUVkaqNeVL7abNtJV++aASn/d+Fw9qlVwplz4SqpVw5CBK7nq483nxbZ8p/8TtFwr8oD5uhq+lxfovd0x4+MHo1Wv14SJzqBo9Un1KCZ8NWfbA7jLeoMjnCcS8bjtKuxii0+0RPZlLS6NdhNKHeN2NSdCswa+K+aGFUTD9MLW9R7mhPT5i88TZvV5rWtuek07W/vBev9eJznPGkM8FrCZ53AB8+Ig7vKms99yRb5fpyoQssijTwz0i22O+HvjsjyGXpqseb4t4j6YW86PfJF2cnjmy8EKVF8sIomGUdVGBquOIDIlHsrgPkJEzw7KovqHB/kS+NPgs9nG9FkG1MJiA0GNwTyj5dRS0uiWTfSLf7jpL0ioLExajL/OJPkUbA6CIdKjpU6XrSY/6mE5Z1IDBoHX7tGx9fFkJZQPrPIW49pj9oUEykkiolzaein8mBh/C/0eAzYoFXHWJxYZWrv/ayPmcWsjfWyDy8ndnmPTldcJ05MaxOoIHWPcND2SOan44Wc1Oxyk59KHbiXwbrxB3qvAEA+Pd3zc3MkDFmxjG3K4ZxjHHfFXKNI691kyRLjmRCUmTQWnQo6XS8JNFBsTkqiRQpijalraTe1VPbpa1394/4PM+naUIl5jb9OQw4tXHsFyAoD/x8vmlYJu23hfowcTnJOXSMUdKum4IqKUd4HJguRiprd/Etw9K/NJ+UKE+T2v39ms2JRGhtNDxShw6kmZEdsr6fwVSzZUCgj/xK8CaD46MMqjtVmEE0DTPS7yo7so402lkAAr5A9TA8YbapYO+4tLHK+uBAqCsdrmkNB/tSNQxgrZRiBjhVSt904TQbBmEDW36UhZEwZN9TbWh1vtrLVYdkQKayJHgjO5aVftyaOhbtIVFjq0gImWcFJbXqPp+aGTaOzHzPptvWbli/tEz5BHs2WdU4y01sOWIdG+CPWbxSDnQ/KbYgddG1ggtPPUFvXeLdNH2EoslAveJl8GUVaLs6WWsoo3G2Q8KnvSkrNV13rJm4fF2jG2NKE3FMgjWPyCyVVZXDxk0WKQyzIcdGvhovfXwvS237WZN3PvX9Dh50V1CMuemc5AkPWBJzzlg8giqz/M3mICBajNsO3PSuByw3zV51gCTybHlfu/R+zXwVekhzN1C0gZCgqc3x8EUR5Mt8LndPRv3AbLnf2ZMLJ2TZBapthY8hSsIET5/vpH1T7/l1IKZl4pTp2eMVFT8J+1JyElnizM32GmBQTaTDJOwuvPCV3QDonD/6xjwgR6SA92MF+v+Xlo/BDyOZJpkM7QFh73uKxzX9hlDol/x5HVESyPM/HNyF6MwCg866UWXm9Jd2xsjrXyEKgjl11K41nEwzFzjyP0V9T87dStAustB/MkOwBaQoOCNG0+6dfSw2YIL2d+aAFbtewoPIATWJC+6il2nDFDx8Vlxg2a22oZG4My48gnrQEcDxOuE71wz51mkfvC3B8gjF04baNRpg6SGoHIAc+zB2Qqqn9yEzCXfpmpdN2kxdkiMQ/W/X7iT/RzkpBGvlGrx2Bs4pl3s8Akl3mRTsubk3x+CQH47r1ZNgECzf7IP0nV8lRUj1XqsW9+wNI0+oAx/lOGVsHcmalqdAqT/Rb+rp3wthEPxjXI6irxhTZc9U20OHSbYAJCX6MKHYW/P8XRlyam7KHfk5VTu8Tmebd889NmQ7hiuPb6bQu8inM/FOXkO7iEWd9hgyBVEErR+8P+Om2lFcXGp8DGe734LHfS2Pk7/pzSwPvdrkd7/NgVo0V8s5ir4NYME0CzGbOVoiygQKh+vexBN5PkUBa1bYInKhFqBi7f3FP9xdy5wmH5ByEL6YmlsN4H+lvQJBG8TSvwBmhcGUafV9uPlIYlkx7S81YuG+rzfC3Eb07PGLSnvKO1ujlkiGMoliWkYJ6XYpHzhP4z5odeImZqKxZT1hFN+arPz5Dw2e00ODXsBCGrf4jB+45ZT7UrN7VBRUYgrUJx0WkxNyMCSxRCIYwgyqxP8Zv9VC+6aiUgB0eIt08YI0fh2ZFRqSilUuRRvmt5jejdoSCjfaRFSca6RXh9kVAjX/OeC8Fbgdo+Ffx9K0zF8p4sLEk27kG2vWNThL82M/h1BScI2Kr8fOKkYdh+WXxAYVPhsD11sx5SDIEyx5CGwE1cQ3osdYdlEP3/AZPwvH8oc1WdqXU/OM6fdPELtY9JRSNHEepmC3ZWgsLZss2H2qwq00xxA81SAexVdwbL1ektQlJeVMZAGObIMXLK5lkb95dhjMzkc/Lq17iiAPa1uAovfIZZLe/kaNzRCUCr39gjN5YW18DwBEKdQkVriaJc5BKEHi5s3DEMukQIe9bStXDHyciJ0Xv84FSgb6OW6WuhFqtyjdjWTw/jt87MnpqzC9LTP5d6vqhMo3Y4u6dwfNAzL++6ah0G8ahltlcWiZPeGtcG104UJ67f4QMwOqq/jMIFw8leQ9VsbOhuOtjYqx9cXIaiBcng3fueAQPIz7hl+NJ2ltWAECQIyl81LAaRwlbECUyuuxtH/i/nb25kFilIsdm9q0qzIVxbO2/dyBPwsOdwI/A1NIhXctIgDDfKCMOLIhEHXE0TYiDRDEMkzWtQ9aBbO3WRIhTdI8MGpPh+xE3SEvZM3TsaSkSwo8aIp7vcBPSpNIUWc9dx2ihGIUfcCMA6h6H0sgzlYo2LzwzsSBG/vPLUKBRAIDClNo2hylJMPNHUF6/FyCi7vsPpUBU5f1Zryco/9dyqeIEYzdzRL4fhRqyDTW1lv0jlQjuBtfaUaKBPI7Hr/G7RcawKWd8xytCCHq0tGrABFlLf+tFnXvcFRUS9SdsaU+DOI67yy47KiS86yVHnkbvbnhw7R5+QMX6efQ0ueOVdVkKZ5o+0GzRYPc72WXnZ220/EEPvQ2mJs9umccvaJ9JQDlWujkWdH+bCuOl6OBriPwtt/6D57aofIHy0JVbraWRZDo7xiUeThF4JL+APjur4ftrBDOoDbMmJGGRvnl0iv71YPgcPgMSa8PT1ZvFkRgx3zPM6BFff0dTJbRNIHNd92hlQTTuYNVd2W6Pu7Myx+NgVOiFPeih7aHHc/Dn2tVtPIQZTLWhr1BSVJzNpZo72uzoDQW1D6KG7aCPz+193FdMxFtZ/hYE8idJqfsq7jHo6USnTep5tp8D4LWtSPqIJS9+U4cc8Ym8lJ94wuv8uj5DlIsflhtItJUoeNhAnkdEmUMIsLbGt6thjaw5suLGIwXg96aII8ttrigpcKpcdmqmOegLraj5h8AAQj+90zF3YhqscELTAFaWZuUAQMThYiUb/FNHAlDUttdbQAyP0iCmwvBlXj3bwwGkEZxh7Y8fY1TB+UUdVfjDXKAaoLYaWGWCmVzzxQxUQK7wSFq7btNyjcmKx2vXgKNSocDI3W0q3gacABoST1YfO0NC0OZ3VJ2PUAwXIcsOj7fJ6GGGw3hkT0GAMOIASUuHGB1NI2BNAAuhQtFj2vT4FWOBwA8AZQCJQw8v+fPYq97G8tFNng/7Ieg+y8KHAcI5wACkQOUMBG9bgUsiYNGzPHqgpWonRw8Fzw7aDForw4oGUkSvQQ4H18ev2sHhEVc+aMCAykFFh8LmGKQVJKhIlOdALmkAKIDBkf5txoCxwKdUAz0ToWOJaUGAeneA3pOjwFyZwApO7V3akpwjkl8oyOFoQqEjYfUC0cBHVCoAzuMMH42EggBKSJqxhsQWwBEu1doBqQKAktnbzMzwTSck8w4yPZwGjYeKiAjDxSHIz0HE3EjHAUOAk5RLXQHqIsOrysqUAHM8BmGZRVNw6Mi1QOeAQRaLLABABIkQAM0yABTbYCxYAC+HWBJ00xdN0r3YZU7ubbjAi0CrjFHxLMzaNEjFLz+4ScStCg4r358a5kbAtifbaHcTY18qVrMIdEEISdanHgWFdkBnM8/SEkTKfoHaS1aNTmZvNwAflsqqgZLAjBXyAMFyrIpbAVGV6oAKrCcPqAr45KYS/sfi9mObGiSlB0D+wALckOOCGOriDK83ywNfxUfTw5tHzwDGiJaJ4SU9holF5fx3X6qZhsRAQeNjT8E/kvHIKvUY1sAUZAea4Onlj9sE68EoEUB458HLCDmAB8MIw6JSiQAN73SPLEOfGU31KMYEYrTousmiyRtBTQ7ClaT3ANP6uFYKL84ahsIP6ssogAAK2ks+AYESgB6V3UYAypGWgKVqngClwwJ4MMim9fqCAHJWh0U5DQ7OVAdSk8dtdOMDCrNkgSBo/c0qyIuBDEFbkh0SUHxE+47GQEo0sga4YD6zesDkgAXwjKzLArVShiyFFWSYXkS3iSlNQsBUb4kAQKUESNv4bFLCMoBtfxJAAAACsmEpW4PjIM0DDK2ZbpZmBCz6FoZBgXsbtnLKab9EAxgAVmSeUimBgihp8IvMSfWAwTyz2AE0IhEJxVzmmrwNT0PncoCGQXQtXwua50xk3uPDI1DfqKHdklTBVYAioGcInu/CGIX1GcrkE1cTAHQHxBAprY2Ib/AxT4WBxZveQAd5CwBQsaMPgkdmgYbVQpqCW6JAP29BmFQDW+aDAMuXCMvfT9WrGXn00cmaaaXZvgDOV/4nwXQKgfTiEmisC6eemBCMrpfiElpnHRef3auBiVEA0qLWeFLEAUBBa5BCblqmQV/CgAZ1UEFS2EgCvpyuAMpGyc9BVooZsCBADmIoACXkboDAEwGNNmnABevAQcGNhceIVFDux3uWIIEPQAsjr5l1g8ClQpMAwJsOVsOFi0Uvq4cDl8PEVl0AAdaC6mFaVQiDNeeA9ECv47hpTZ7Qk1VRRwbdRax8vFXryTiYolAIwprBlZ0pa+KKl5wBU1lQRMCjFIw0l0YdXYDC6i9MgDUC6kp3+A48fLH86hBDQILLQBhZJ5hWwInm3QIHgYZEWvbV70xWqoFLAPERDLK4HM5/cWVKbX8bAMEE7o/Am2aue5ZF6OcLqqvVu8EC6f8aJbYBZOWXW5xKyBANEqjA6AskyIoAf5MBQGnKBpoPTABR+0/oFUHAU1VAKsOqV5NYgBBHwZZh1rUncwDCp7sSWwDQTYKBQdpCzmIrMgNN5QDEbEvW2QFgmmkKFOns0WDQamWLPHDNVGTniIfRQ5HqfKsg8Uue/ER8pZHd+ebUSOm7KgF63WiTIhrWg6oJYgEMYc0LhWELTvncXdcgScC3S+BnrjLYYsZK1PXQ4GJZugCuQAClGncjGcMCJwGMHx8c7mRwoVCQAMJPQO/MQBbcs68Zz2lDQgs/R85PVvPAzRJwGkC7MYIF/UDBRoHd1GhwYuAEoXDO6sFqIIUr3wOHGmZFK1zH11Bh8iGFWc8HgEoQwXvQRxHJDEUBTF/AplEfWUmWSMJpiEUvAcghlFGEQtETwA/BxQAeDBBt1IYKa4cADo6WpUuAAMg0w4DBroB1hgTiAJ/RN9REX0qcIM3Fb7b2AEEm+mOawIEXgFg1ne8ByE6fvMKVpI3IjdsAQETBiWUmjZGDQhjQTF8FgldAgNRNiACM16kCBXhkWoUp+4SP+hEEghL9k9wZjlmc6scT6cUqAASj5U5aTAbAwOEl3ICCG25JR4ffsEKYfUNKIkoY2UMcAkXDqEhrGQ2b2RrqaXjAx81CAUWeXVrAI4mGDm6bXtoAwYVMi4GSk5PUVtclscH8gIhvXQ9UiUA1unQH3gHBwkwq/5SRAaUD0GYbE0QL2MAiQbzlasuGxcYAwE0vhmvfgAe3CW/9BQfAiZ8Tnxx5COM3BRtf6U+K/tpYA+lJQO+LQPteW4WmCHRYyCQALcpWAIX8w0S5CQPI1seMBmCcEAegczCb/8FJpCzbAWD3H5NorMaMENXbcyM+SqnzMa1KAA9KRESUQB+C5mbhqFe5lVYhRtCGAK/a7AxcRIgu2O0PwDuLixjUViaEgz3FA0zqDci2tBRCSARPgRBM/NkGRlZeCFnHlEiyaQrgIgQyl66REcXNJslVzwimlyANCOKfrhClEyKOdFL7hiibMlFBQQg1jaLPAADCPz3BFXbRsbE1+oiTTkKCl8XnvRMQbUbRUgqR+ICSw/lJnACx3kIAhaIfB8W/BnkAGo4MoPAYEEA7RTnB5Sg3RinVnQRBQYS8wR+CaYzXT07BdYMDs8Gu44ABtULIyJHDl9wejIEAGo6jg0VoCpEOI0/YewzCgIzcEmGYDY8+rhtRfEyZQblSwUeDSI/X7sFhPM8FQbc4nCqKe0BtEIkeVqJcscyajxYOUfpyk2ANDYfAOmZD6zJTRSBDpgL/N5wnUqyClKcYB05MI1UBooALCvUhuAcyf9sJiv8GyJRzX/IQQCyC3ZBSzwcO9sXB4AIlRE2vh0HBpcF5grsAQPnqAA7obcALildiZ92TM224bdMmAwPQINWrPd+RCgHJxgDfwMv0YKRlEBHJnpxkJytDXXpANUtIEdWWmUSBAcJCSPkZZ0GEy8MDKof72cdh+oTQjqaLH0McSmDa3cQnJ6lQ0N/+aitLGabIwgrEzCvmmp/o49p5V0GNlRLPRbu2UehI31oa8rgCQhEB6mYuZpU0KMCA2URBW47L4EFCEEgFz8IC8xlQBN3t0iRJY+oxFKsIMEPAMBxbQZ5ChYjF24zfKVBA5UGcHmAAsQ3Zgwn9mMueQ53L9/rahkcB2PJEpl5AIasYhP/UBsSETYp00xgawArAIQDBEgPegICAY7xP353eEuT/Ty9fCWnKMRFNQQACMlLA661MINMsM2jlS7bJr8GyFo0bmasanYGCDqsgIONKQqkAGeBYAkHowDYzhhEM59lCAFQLOH9SCzwQAl9AQZI8AdUPFsoFXJbAAEoFp1vvyL6CQ8nDsdymYQNX0B+FM0EBi+IBmIX5R0i5ed+S0/eRBB2EQBmGBUDWLTLNyEHJKJOPiJaTmkSDpwQNgYCGQqA1LUHqtAwOYMi/of0CMIHTBipAIYEO2MKkkC1BQPDFD4Ax8nmll9bNkZ7bmwv1wIH6qkQQndEHQYPeXxUrLUnE28cVsctUWoZGjYVKWe9VAI7RFHZnmsoBWVmYD4xTWNtGZ9wFawr+wAASdAIf6sAjAbfucWuRAx4jNliQHDSAII30QYUYqZ4xSGTct2+WT1bCnw+AJcbNXKKSE8ZFR+fPATWLFkeHQcVH4CxT9sDtA1cAFADBk8ZBBaRRpJovyFHBAEoMwPaXYvvOh8bfQxDvxShtHKe4KQeeg/AXhcIJKBkjxwgXgB+PCAtPifdTwusJGdXJibqGQzCPyySkBZJpz9En7iGYiCX83wDeQbt1TdkV6IAAGxhL0wERTmBBzESBRUdFRMctnmVblQLazgBAsJXtHhcHCclXRoeywgpDynhVqyFWAZBYTWCEviIXzaHwMxdN05xDT5FAwDkBC0TbBYFo2ssKCNOTQkodAEG0uYMXix5sMvSBZxfQ3Egc5k+AjwvJQOEN9rFpuYXv4oFPCULWRr5AKprOYWuCATtAAlKBrcGkIICAd6cnwxqtl0lfz/5+hUR6q/mHdbFA68Qz8syO8Gibp8LetHFNF8tRAV0bEYORkJhTRQFxAMdPwUJMicmXlQKBmMsZwKoAMA1DGAAEQEnMhcBtQZgNggLxcHiAoCFFYEMAd91E7K+4vHKXBbOfJrOAG1E1YEkqxGsNwUr0w0pR2MitIQ5BlqXAA1atwMCSgBYnTuUtAxxNg0ApC4fgrhL7D5sQQM+pLcGg2RmHwIZNZPGC/cI+3Dbb8WlBSCJ/uO2txmjCBULLyHgqeRjEBLnACxYAkBvBQE2owNsMXy0kzWqADm6Oh7HbSK2kQ53AIoKAFWwN02IAuhiBIQgP30OBTUCcpQr5T2fJjB+bUd/2g5Go9sMv5CrnFlpfAWsi+mamCLtIz5VFsBrbb4AM42rGna4cyoQ2eMO3z8NN8BeNKCKBQp3jFrOL+zqP9WWCQukQGBjmPsTAChybv4zgnVctaQ+ynQlaFQJtTPSxEAsRLwRAK0pStgs2M0EBQtIBmKomNWHKHU1uDIsAg2kEHvlUc5/AgICJ34VcpskFZHSgGFydLhFCo6nCXFfWXgIGgY6R9CKIkFdswK6euK1SRkYAxdXV1Z+9UWpQQOzIqloZy0FIoAZfxX7FAEasEKHC04pAAbnGP4CkFFkEZniWC3xBD13ADNArAFjkW8nICQKAOvmzBI8y+QwMBUgcrY0WJdtSxl0hFiiptgP3hDTlmpdVwDTCwZ0BDrZS0eTQt5GALQLQQJcPsQNOkguZZwCIMTEeadTAyR+ijoz4Qo4VzZZAAAlkSVs6VUcZJepUq0Svzx14BNIbWLpMC7XFJGvfVpoWr+cAI4twmWi2I9wqgwAaiwDPtB9E7z2SlYSA4hvaKQ1nAZ/MnZ2kRZ5P60FIq16lCYDVwVsKAx1BqPRgzsOZvKTPIoBn9kCKTDuDtMFqtp2nRYWNRw6ZBc0MvZ2DYu0CLhiWBeCK9jSZwBQ2CySAafnVwKo3rdJXGWGUQv5gHlWsQQUAFUmWXi4AQNX/oqvEnkEUKG6tlZ9QkzDT1jLpmR9fWCg4wByAi0AWeNCBgYJ12ItvmMCNwrVZkYzcU5GBs8aT0XcqZ04IN6FTgQuL9dZDbIa1W0ER64dUb07oB0eE80fZ8/do84xBFGBcwGbppkJq530TW9GuGMsjLJLNAWrBU0KAKYedUoDH3QB0iGTAE7OOxuOVL8BIAMPUxKLA7HUBjHBHEQvFD87HYE40ZqAAXEF3+EI/FQAACAASURBVAA5VAcYSqwlTR4TFY8AFHwtHQXQhYMABwj490xjbrxCQRY1FA0MBmQdfy8KK5JQK5jIhiNb0AgjOAP7zB0TqcsihQUwRXSdVE4CD0RhWQx6EEYLhhYAeoE3P05iEwbgIiTEHEUiq1SOJcmGFl7Xv0dlavCgAliw5QDiemOUAuaucf5lhTXGhc5AoiqoZFu0WZDr+oQYAoJy3YAB2FsNETiWuCXLoc1tIQasfWYAMgQUTgYARFslHwpiRDUs1hBRoB0bQ7+s0NKTRd1E/RCeHiCeUK9JN5EAdJfznAEq8htHb5ADuUQCf8tY/UgQKaRCDSYrhAiA7UateS9WPksK2cYTfUrVpCTmA0SUrFBkXh0Am/veTf7P7Lb4DU8aKbKXz0zdwW3XchzRimAwkx59hHaKO2GnMbYaFW0YBYkNxWp1SEXiNNCm5g3DNIMgtw+ShZNpOpYq/Q8AswmkIiOEHX99N+JMMAC+JKYI7yrXvJWhZgcNbtz2wQA+bk7APAHTMxnOjSWcrcbzX+OZWahITJEaSlVq6X0QGs2kD7jsDlU8ixd3KQOKAgHdAVMANmNMOIuMjEusSjd7Aw4HHBUmlmJgCkxWYk4Veq5jVQ9CFDiuddoVjHF4dDYARDwtTkEhkSROFdWSdDsWaCj4BExuaA8OTiCxBNJIORyAAoMOTk1iT5wDLiZJBrs7VV4uAKKQCxESEKAfymPGhzOP0pVhBGA8ol5iCxpyOoZZFCJJRRXFTm8sA7PfEnuAEgFx0kBskwNQZhyzMLaesB4SdgBuQAKmhMetRhYAICQAP7EL9S9J8rk7xDAYgIxMIlDWBG0DAW8BYAdGkayHGwwrAi4b/r5sA0rCezgdXjtnijaFR5eSBAz/aVQ+mggCDxmYem6hDQtN369pqjuUEgAYD0BSUCT2CaA0BkkSSiDM6jOEQDOFjTDiIQAVX1TPI7bMwK6hF1sFT16bBoFTnVAAFcgndTYODzc/52xpHRZyNxDDkQBPhGMNhklGAbYDJLs3NFGGnC8lCpbuAl06ZWbRM0QQJgfnBAVVCyqR6L9SLIHQDAVNGpYiAIc1AJk8AIAA0TfDOzNArLrhf7hEtVMnMAEBCT81VCmAL7wJ+AKFpQS0Xx0tbQDcQgEJZzcdBW4AOQB2yAAFEeGWwhWAatIHABBbsCfCPlQAikYBjxdYEHgjNAUNL8OWdGkAXgMfOQDJ05gDZyTItT4pIibKF7+xXSp4Shfkxy9Vylsra8P4h50uKHAGw0KZJbkH2GZs1xvMPI3ddzg1sNxcsWHdA6IsCN0GeRJtVDCuDUWwaQAlQj0Ad2Ca6wMJA8+cfEoKOwP0EoXGHg6EdQUZaed7cUveOVMeswMfGy++GDwFsSsb6S9ehSIqVZF71JbZh6LBFLIRDiAACUrQGh3yN1sIIYIkUOeTKl1MTeQYCiMBFATQgh+ynTsCSAOav9AxNUF/AClE0gY7BIsUJiVNABBFJRT2FwgAslkF4mtM9lMDI6AGHrsDBEMhcPQBAnwmdg8o7YkIzxJYkJ77A35vQ2M8AOfeGivv6N1CumQj+RUGPQOXLeEAqgIp1Ig6o3nGdRl8PTUJyQFDEAJ/KNdr3gkIBywcNHDoiAfNW0CHClyw+AbbsU+ruOwbBAncmpU0WePmFgtJd4UAHD+zLgBSQQAugirUKWA8ERwyAjfDPLchDh3EdJRQgbHANWS4bDX2QWzJ2mJZh18YFTBxVgJsBe9gFSoE7VZXKLlzBo5G6q7l1hLxmQMMA6MLWH9PJUb3QgGZC4SBAx0BINreFj822QBjNwMgk00EK/kAtPUvcwxhc8cPRQBSsLgAbRwSGiMBLa5gDN0OekNWCnc1aV9sqeReuiznCC+PLMjJAh4xhq9iAwgOI3IvvyBg2TibaC5IlpM0Lkp8BdcGL9/LB3D9u3oJVwBZDSkkPQIITsjVS5NtqzukBoSUItLaLUeGQlRph9bxmRwAOCK8upGsTd/aP9AhFkwjBnErDQYAAT28k+5LG8IaPTLcvCciEHIbDW8PS3F7ZABuCV2xjgQ+9MHk5jktIvwbTCddCpWOGVBD4QIOfa+MURkdX70FKoRNAA08ttApUKfTq7tHm6YZAJYNRtEWHxgn4AKWIzQrKipAgSK8tk9aOQpky24DUkQGZnVQoRUBP0NDRI/UwgIAMfAoEBSLZDEgLRO1Br6SV38EF7rXIx/JAQ8E3EALBQcSgN0AFFDXMM+Lcw4EFpWDb2knRW/mRYYdfAUdfQLwWhkUCJQyms1ksgTMpHhbAHil+gEBS7anHDTwiRpCrmULHlgkaWl2VL1GDsrg1apysgeLQcKytiGpZUOcDMqz7zAAQwIiuAc+MjjuBK+JmoanK95NcXD4JyZd2Nh5dmU8IRLLDQdeCTYLvtBn6g+P6dw9JTYeVpoGi4ogu1N/K1HYkQC/YBpZAtrEZABeIfY1qIPPzFLFqQ4DDANRwxLNOQFjDca2WfiWsYh/pDePNz8H8AwduiJsSFkTWQRoen8WGw4Ahh81nyQBP5AGhR0E26ZwQ6DHcrwHTrJhA8yogTgLH9PiAFsgFGUJZgB2SLsyWzN9ASa5CB0yXwEJCam2WKEPNT54YlMBn+0OZwAdDwgEA9SnqxNDFoEDQT0NGaOFEHRADFm8F23JWUQQGhMCArWvLhNCfHChBBcNC6QNK40boQEAO+lRHA2CUxLhZyStpJ7pkDc/Cj5S9VMYHgC1PkR/KyVZmwEdKqJACDEcjSYbdxq+AKHVJUhxUMLPdHUdbAACCP33H9UAA8AELkYySGs1NZFvoAsnLu86CBTGMDtrpS3xOIHVHOVVSwUjxA3XFS3diDMPLbOzB9k7Wc9QwVJ5rhsB6E8S1AAGLXom2BIGMhblrl1bFXIYjQSmRiUtBVEKRbNsx4GKS0NiJC+HPpi9LQ76mjyf6OVwqBcGUmYEXgMTd2A6HWqzv7eGEQxBjkcBU/NVLCeshKpDLHJlq2tKGXeSSwFCJS0yAwEd0QEQYULiWW5o1uMgCv2UbVQVInoFKCv7FzYEEgB+31t4HjUs6mheCcGtRwxkMsMlBBHf1b0ADh8dZLtXOJM2kDUSjgxbWZmpAjISVgRbC4sCJugEjdR31gAp7hMAnkgTM5YXSQOZPGsHOAKwefkwknwPEBMqfn0NhJUI15ICbM0TWmmseAWuYeBQiaoWCRAA1AKbxAo92wPXEUQw7wDfnSIrnG4CGV3YXaBnPavwW4OXApQBfZxDwQ1iC6MENCEJAOKZqDFUARg48iFDTDLhNwWjqH4WHAE7PALJFQV7EwMBmYl4Mx4WDqsCAVgA3AQC/Ncp2LMA2aotBnxeNApPDKe9EVSiGS9JMEtKwJUIlwMUDac5oIEPRnapEikLMwAhzQUgJ3QiA/CiOgqWe23hYA0ZAglKDSQZOAEOC72KBJoavjfOPF3IWRciaEYtEzhLKwC2bklkNZgpRwI6WBtPAw+npsDsD6wU0TJ18JCbBy4aNIHPCstFAhRbFzkDOiYSlyULWoWJuUmHMaMPQhe5B3kbXkVL5bZfW0cOMzb+WAAAkGLfDwBkZAAVpGI4umrpsOchSIGKAzcBIjSXoBNokAlDLAFxFpsCbPTQTw5xswgtiyR9QVUGBDzWTAaVDqEAbCsATiO9za1IUezkU2NfcW/LHFaJ0Z8ACSpJVAV9AnL57hOjBs+jBFaPVyvne8dqLUfbF8GOEKVCDVsBLgxdJgBoClkAqUMmZS9cZrUUCgko/DTSHhYGPC75Dm1CIhnzGV44TgJ57DncEMTOEBWMAIEzFCASqi8BMQDtz2WwAChwVFEFYF5qEVJU837Uyx7fUGxE1YBGgu1N0nEsGiYBARCJGiv7nw4CCctmfyoGrnruhwzdwJUyHQMCWypq8T6caAAE20uVHZAlymbvOgSEAwDthEIcfAVjEQBvBRkXkhxrAm2ikI8RNt45FNuOoFokRRdegaaQOtexKJK1HiUAJWEDJgZz22IINjqFaReWG/QEzfsCRBPGyDdYRgcCrzIksE9ZRSXiAdKtH2VYAuzuqgMa3rADi5QGUH9vDzLeOQIEWwAJV4ubXVPDh5EkEzIVBjBkdMcxmAdVxQcDjxzkZr7HeTUzAQ3p9AaLaZGNHWb007EKkvOzc+9NfzgpIllL5myLFbQLygM4XgYF1J2Tvk0uFwIOEtlkSmFFA/yLJ80NAoMAXcbeHgxwl1jcouxbixCh2lPHTFx3qtaG2fp20wrwOgAL5yMrCgRJvQQtg38vXwf6doIW284PZBpHpsBJPzedw5AHCAEMS7YabRQzbkW6L7ndADPqNCkhAZiLdAMYfiZIPOYjGAwGD9Y6vGuiItqzLShPPJ6nT1V7ZoqepyOwL/dvFVxifBwAiHaMARYTQUxgAgACKxRvBh4kjk4AAwUq3gAAEeZC8yAMw5i22C0+GDtgBDwBXg98AwkROUA8S8YCBF903leViZjUa90cdTEOBrwDXHw1Bg8SIAD9EsSgIQwFDEcasGfBcl/3AGhtMD6YjLVaO7gLSl0BA32wU8o5AecqKYOtbh4BdQNIjo0geknWgXWS7wGzHxZ0A3NqHQEBcwCtNqlyt+c0AOkASngGAApBSYNSsGARwxoqz0NA/ggLh2AmkXEAlkauySUDu3QbBNpQUzkdYm+uYokbAjUmTZkCjHh5Zg4uAQ1OY2Z3mUl9vCwNoKYnFjSlbmiP4RmPUKK7eZ0DPgnn0ZqDmJDuA98yAQ+aL1PCSm9NBjcyE3BMmwCmEOyvBOilD8z03gZJS04dEK5yxwBKUnLULgA795xy0+1MXWEPe0MSTWdOSllnH4JfHofxViJmgMVAnbIMYSY+wAUMGScQ1g8AYqARnwEBAwBI5pMFeFOj84MHBNMeuweIjvkDExPKh9omslGCSVgAiN7YEB44Qpp2LiBjPdarEADOBIQdaOdMeA1XMJ8TpvwQ2tGMe61kiAcdEAoCrtBNJ2/Rhs5WfILCBiM/lIG64B5EVH5MfuQS8x03Za2ACu7cEw7NMQ8fIgA9EhYzJYmjV4svwhdqDI+guRTTWvBAXB1UdpDG1QI4DIY3NMjq48cHAg/PbAeQEFlY8rE5ClIACwBx5RxSJp0jQxFhGENVSjUQBQw2iMOKTHxkGjWS9SnbArELcrY0rwyMZT8ShykQV+FwUJMuUgaIWSeyRBZdbRACRCCiiSAml2AEGGImDUh7HGwsHG5KaxaGKsADQ18qC6KJsaYtDUsAATMPnDFfNa8EAH09YH2HsN5GykhFWAxNkwAGCSh0Vh/nMSOlhmUY7RVMBADQmDc6QPpXOVQoBbAMOyECuunUyxPgsQ0ETnBwRXQBAD4Z9IYX3tRMpbUBBbEOtydiCAIYue+9ssJjHgR/2AeVIIGbAmlLYUymQyRwZQTXBlCWmgNl48hVM7QSIL0CdJNSu2lFnk8fiZUZPRFODQCEH0ExjxJKSHJHTWlhSvJmIZZqczI+ADBfRQ6D4Q78UtkAAwsBw2I4MWsZlxhDLwD/BwD4WAUGCne4shiGGyeronSUAQXP5UkAOZ+BfwIRRANQS2eyNSEDcP67cPQAAA5dPwTl5Eg5FHSFGiQZF6BZBxttv2GoyEQFB0xSNBUW/EssG1aRABX0L0oXTk9w9P/nm+ZVMmhBQhcIGxhYOHHoHwNzJldxFQB0KHapYgBDkY+WKIQBBS3cJQYOvmYAR0qKAE8GApuhVQDTKawrE0mPBQG0gt28GoU0YHBDwfqHHhjbkDpoSWVWA6kEs0e1jAIvmkyegpM6G1IBXUzELwUOM2kAISwmADRsQ0MwYxeYL/A6RQABzliwKBgSK4MIxgogDTzGA86dDMa+XUMCLkazOuVDGApvbCfg4CQac2iJU8SvkQMoMrD+PQICV+oinEEdBm0iJT4MyAhTZgFYEnkWnG9xn0y74ilvXe25Jbli4UIJQAJDDjXiA4QDDSiVdiMi/rXIbh7VAPAPxA4UU/bFj9kDQwQKkZtHAlmRGwAt1n4c5uKmg4kORgd5WBq/V17bNiFuAu4AXIauVmwyb1tJ3gLMkljMvYJpCGEM79RBkhofAX06o1gaLwLwTDaMDQEFuzw6UlE9ASVc4VhyijlwMBC8q5TXBwY+MsgHe0VJoAJjlgAUvh8zAAcyNgUYl0e7u2JdGR5GbEOPBQRZBIQBZnrZAvJGzYKVQg8nTwskXgRp1hvgBRwEizz0V35fMqtosBADNwJ5EsGJBAriES8rADV+1ohgBwcBL3YBFAiISgIAAaiaHtpdDgh2Oj1Dg8G1gzdxdGkYQwW7CQCTNDW1GGtT5qJptqfhAAM2bhqP/YwZCWvDU8wVZmt9qQ2yMo6+KHLZ/dslAgWy5BanAIcBnb5hcjI7WBZ6AqTuASP9LHZRiHh0WQ1dJzgqMXGNqSWF7duSohXEqt3EAck4ZwUVVX45ChZEIBYeFnpOC5wPIwA/Gt0cIcKsoqTJPZ1UTRMBWA9OMqWcK8/YAIvfnzBhEwXifwgthgYgEecXBAsQZSVfVQ0ER3w4TgE8iE6ZEIwoFTYzUwGwt2El03Wp4Q2IALsOJnVYBGZdKCUBwQAqAFqlQEZJRbtrwqcgXlIIUx2NcEShuvIBbgq0XVCNBAKhUT4JQB/OBgqIf3FzY6V7OyKAOAoBASg2GU9GAA4AfSMKojG0m5gyqAe3MXWTUgDAAgxFtBcbx3gCmAYBRCEIaWdBmXYDgQdPhQMSeVkjt+IFTuC6Ij8N8+cIOhMxFvN0DJU7rf6eCTpJ9QNR1LoQQQMgEY26fApxVC5HOGr9sKU9GORpdSRjAW4rUEs3GgRFo9IJvYmKIxn3EuAwADMMjc+dCqyePSGpQbkhEXoVHwb9SJ5eMR3zbXZ4JW2BqZVw2l7pIXRrAhSAEAVRS84yK4rNO2l2wNVcCFW7FQwbADpohDhH+ALV5AgD4rQpGReMQ9tkmLIzbxPPHStlIdXCbS1hCEj4yktcH8cO9QspuSFFc2sfFMjhw8WBfwH4AL00SwUDOthSQB54xEsG0i0ACE7WuddaHtLJZxcCSUEYrDRF7xRceFE3AC2x0k8HnShj+8mn1AICDQvHh7yrNLLpdSMBOF7XG0MIKTpg3XePZSgxj4EUDQW6ERczAmkHACMqRzp7jwLBHE1J+9rgGE0jMKR9eAC3iUeONakBJAvMALJ5jyVnHDpo4HcqIQQqJDKFNBhoGQpAAb6m34tpMCwA0p2et1pv9wIkr2yOkSgpxQLKc1IqDDsWJgQWiFnICOdG5B2pQ1FQEqBk2k0FSQ8oLkFGe38tCE61lDAABt0AMaACES7m5uDMWkOQJp0/Hg41dp5mhRNyv+xrYjkRExpXAACXB7ToUYIOVBcRGpltVbe8OYgfXFsByY4hGhkpkyoB7hcF6K0uvEqfZ3griUwBA1c/lD66CQFPcuK8UwRxQHrjeyZEa4w1vRQqYTgxzxgQEhpdGRUUHRNnf4vqR4ObYGCWlrtDMwhWI0ZhExohPDYcfbYDowruYrcukRU+j0IGABZOTatOWA6DbwRHWnODFRc4PImVa24k7ATGb0kbQpcSsL4YFbkgARWhBHl6vFpBPRSyVmOdTmIXefPQCLgLUWUpNV+MAwdW3p10p0eu5BxC504BVIXy9c4JWFeJA2BjBxPZAnIBVQAZhQU1ADH4DjnMGeNHLOhzGY0L6yQtbYoXAJyb6u1PF7UZ5yAt4JwGYldYBd0VembYLQBnVTpvhSA/ckID5KwqDCHKBp0YAiR0oOcfXFD5GQY+oUJH5JqHAR8UBB9QqIcTPwQDE/cukJsaOVIbAuUBaxEVKvd3i2+Q8BAfV8nGOwKY/DtMAgkLMOnoHpCTARcGXgIUhPyYDnVrAExDQSJ1gGIMGgtYAytm5mAuUxtoB58TXTtv6wUAa0NdRSmbkMUEc15QPzEmWRQCSiw5cA1VoRQfWtxc+T0F03kr1T9b7QirrbwAXiw9TpIQLwMRz1BPIlLVz2C9KLQez0US9jMGnUkwCDWWKKWkjQlmXDZjQFxL7nsoey5VQwonAARTHV+7T2o2FlIjAghKc4pLVFWlP5YBH+iWBrccMUpWvxfLgF2Uc3GlpxBgKSA1C26DD6lECOuPBZ1vBhzxaoJkOfOGBXEfH4SpqLmcqQgHLqpA2FJvoLGFBTTtEVwPgIAWD5czgF1YKwbKK0omhid9pnsG3sdBFgMCnWEwrAt/AAxsDcl3PWYuBXYZt/VAEHZFRyu9ERMlZA7aGdcCBgAJCPb3D2AtAxKrHCcRQEh3PMxxSgZzhpKkABTYngRSabRPLwAEwOdIZ7q4CXUDSQBW4y0NAs3GAJEzApI+A3ch8L5wJxDHl31utHwtomsfuOkYFHczQFQ9YpEkspI90XQaQREGQDYArfYUTT1n+WnEVRlkMK0YFEehewNFXB9Qf7NnPPRJozTB8ggFWhokACEeqsVTFD4NFOtfQSlGkYutE1BndA5zBjM1zCAsKWfDYBYCKsZanqqU8mgF3ANrEAI/HOsHDjgi8oycUYmlahbDEym+E2RZoJ7CuZQvFIZ+Jo+CNsk+dvgAXSsCovgCRS0tyH+aFYaA2V8ApQLIFAW2ZfgiAlIEuwIO4Ap2I1xnL9wAdig3UgIGf6YE6DbBBHsBdxUYPHjSAHNWkIRV4yToTJo9fHKeIa32X0luKS0KMxP3Ko1eRBJCWkIMxCT0QmGFVau4JCE8fyjMBrtGXRFQD0ey3ylvRggAFQMds0jrARM9SsnGPBPwES6Nxm00yQBywllTABaqCdwPMUoO5Qd85Skqddq+OgvwnB0cAXVO92EWHA4IdbRkNjHKtgz1P9igRVKWJTcjwZrR8wLfBG0HCOFOoHq8bxdTQkAxKg8nE1DGHtA3kQgro0sY9PUYwjnZqgN5FQeHiEMAFRkElNIELGVYpCzs7psuagceOx6VnFMNPy/MDQe9BwEqPVUNBAhc0tpXAFewAxZ+AKsGSriss+52JIsIOj6JVHuNtiQnblFpaV8ED8LHvw4EmBgHL1UP5gNrBQ0SQdz+AxUBqnMDNuBtmgbCMweoGxIq9AbOQIyvOd0DVEUOXzQAcJCuFF52j5Jz5aHRQ5YwMny8QQJcFYgAF1sGkRMQBTDDzDdfK4SKytaorCm44gSOswA1lc1IVWqFuh+6x3LnBSUAE2QIWigFHb3YC1BVDwWdb4eIFzrNRimjqSKpwzltIIWEdI49Mh06XQYKBw41oWjUAHwgEoKXEKItKQEDAAsANWhxAN8K2QR2g1UjAts3mDkh2jA/LHK7BM5OEQ6oBqLLHj0aA3U3MX2Kb1wEBNIHNul/ogAnOGEERQWVVxvZA01dshtiBA9sUJqjJEs0APzrxA5TLhld+ImbOIIBSAJ5CsWQ9nwDE4EAmwYAFsoF28p6D1uFMYMFfgYtE6qkNwAATiwqvE9QADoAAQBqF4wG3QAumBeeN0klpFMCJGmFA9QrBAiYUiAsAFvNnm/HCXOBHKIZXyFlQikDC34xeT4IqQES+kh8NAMYAUEAvgB0HiVoCiMIbI4DGSYNQndiOymW01MRHDwWzs/FkmNBosBbZlMJj0LSAQJUiguvPQAHSxcATgAEbkceKlAmA966PQGGvYaul2NcZG64cOS55stIjxIVAZyuYlwBAVoJLrV6cSQeOwLpDQQb3gMFBUOMOKCAHgTAJd/0fsZGRCZz9eoBhQZ9Lx+BmQgjUNWgNZEbkzIzJz7Kn22XMHV5p49UihqXk6EAeqS6kDqzQcAcjElhAwsAIw4bkjXuBXHmkwJFAT8NLgCQSA9fAmoWAII8yBinKIFM5qNFDVITCBY3q1P2BKNnIPIJoA1wSGtOVkMVL0wuW3qGmRItFEJdIwMNRwI4VlZyFA5ntqYu3bk8FuzvX73m+0e8MiSObrkfXIS3PqwgW30csgKb+sNWNAqkAUAHHBcAHisPF8KyNVwdjib4CQEEqB8BBk3RmxoOcAYqEdnBQnikHk+GCzazSTmuSQXIjV1IPVWWBJEz61wSEA0AQA89r+DVIWexHfEtWzwaxWhXkAxh4jFolqsEVsMROEk9ijfAAR5jTmj6exsBtYRyIiMoZ/4tVhPlPMTKWBfLMQIxUwEAmQxJGCMFSwPjJwj2GUxYFhcWg5u0ntEASB9dCwNnhlcp7wADVo2t9ZEqG8wJWw3bW4IBpoWxDiGWcPxTjgYaN78JGGW0oA4BFsFpqTAKAAQ80REueg8DlcPFnx1jXTAK5NnxwgEb60cNmUb1gDo4IDUGyQgCAW8uBE8AClg+kQEACiJyVT5uW8RBG87AFApFlOwHAicmhoIYJ5YKAQzVZCfCeuuSnEUSeZckEiordDgJUX3LlPazKnfNjiIeqMxVZAZZADTEEkZ8EXGL+gFGwrjaTHyCEb//H6AY7NQKJgsWLAEZPFuLZnZGRnQtp1EuJRVuJTGdca2pHwCthB51+ZgAuXp+lRMyJ2SAgrYB6m0Q+/4YDM6aKGi/fSuVCQVuWtMBKztbqWEoa85PVdo7zihmsFxiXjnaYQAUn5bbKOh6s08RBhjdaU82QD8htgUalV8OGmIHAFTgUJyiMgTgxg8fON4ZAaBIgnxJeaqd1gRvBBMITAdGJWRKWx0lAVHR0j4AdvYAdQNaQJUDRHlHml5cSLMjaYxAqHmbAaTZAZcZ5s6JLJGip7sCXaw2LCRnK1YMO4sFRAgVWgfXMfc+zt038JeI6lkCDQU5yCGeZRBOA9aMG3e0AZ7cmQmKjgeCWvmJnn7yAwY8uoEEL1wLBADizps1VFIzm5UYtBHFT5Qy46UAsQTBZCwPgljNPekNGEwdic0FR1JmP5AAhShTl4MCWwq2By1NKlUqzQQGAidkywDoSgYGtQ8JRdefJLqPjw5YsD85GiBWlRsDZ2GzVDkCvRSyUzIq16YUXEBLd2kGn+rLIwAAAK1JREFUf54DD3C0WwmGPi9OSjpCA0A7fFwUZTm0ktDZLl5VXmbFDDQACl7+QSry5QCM2bfNC+WAFj1LAzLsiwEBaQCW/1EGcMN/tG8OViQtylulBUxRADYm5SEBRAcAARkeMC5iRNgZhOoxnz4oHApa6gD3ASdbmF188wxpDZVKUL4RUhTSSRvrQAZLDcgauImabgJzkXIaALePAXot1j6Bdwe3AXoQAnXMFVuCApGWbjuRvTu7AAAAAElFTkSuQmCC";

    // src/folia-adapters/vendor/paper-shaders/dist/empty-pixel.js
    var emptyPixel = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";

    // src/folia-adapters/components/visualizer/backgrounds/latent/previewShader.js
    function drawPreview() {
      let gl, program;
      const locations = /* @__PURE__ */ new Map();
      function write(name, value) {
        if (!locations.has(name)) locations.set(name, gl.getUniformLocation(program, name));
        const location2 = locations.get(name);
        if (location2 === null) return;
        if (typeof value === "number") gl.uniform1f(location2, value);
        else gl.uniform4fv(location2, Array.isArray(value[0]) ? value.flat() : value);
      }
      self.onmessage = ({ data }) => {
        if (data.canvas) {
          gl = data.canvas.getContext("webgl2", data.attributes);
          if (!gl) throw Error("WebGL2 preview unavailable");
          data.canvas.addEventListener("webglcontextlost", () => self.postMessage("lost"));
          program = gl.createProgram();
          for (const [type, source] of [[gl.VERTEX_SHADER, data.vertex], [gl.FRAGMENT_SHADER, data.fragment]]) {
            const shader = gl.createShader(type);
            gl.shaderSource(shader, source);
            gl.compileShader(shader);
            gl.attachShader(program, shader);
            gl.deleteShader(shader);
          }
          gl.linkProgram(program);
          if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
          gl.useProgram(program);
          gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
          gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
          gl.enableVertexAttribArray(0);
          gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
        }
        if (data.size) {
          const [width, height, scale] = data.size;
          gl.canvas.width = width;
          gl.canvas.height = height;
          gl.viewport(0, 0, width, height);
          gl.uniform2f(gl.getUniformLocation(program, "u_resolution"), width, height);
          write("u_pixelRatio", scale);
        }
        for (const key in data.uniforms) write(key, data.uniforms[key]);
        write("u_time", data.time);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
        self.postMessage("drawn");
      };
    }
    var ShaderMount2 = class {
      constructor(parent, fragment, uniforms, attributes, speed = 0, frame = 0, minRatio, maxPixels, mipmaps) {
        if (!parent.closest(".mp-folia-studio") || !("u_pxSize" in uniforms || "u_distortion" in uniforms) || !HTMLCanvasElement.prototype.transferControlToOffscreen || typeof Worker !== "function") {
          return new ShaderMount(...arguments);
        }
        const canvas = document.createElement("canvas");
        let worker, initial, native;
        const values = { ...uniforms };
        let pending = { ...uniforms };
        let size, previous, raf, busy = false, visible = true, disposed = false;
        const schedule = () => {
          if ((size || !initial) && !busy && !raf && !disposed && !native && visible && !document.hidden) raf = requestAnimationFrame(tick);
        };
        const tick = (now) => {
          raf = 0;
          if (!visible || document.hidden) return;
          if (previous != null) frame += (now - previous) * speed;
          previous = now;
          busy = true;
          worker.postMessage({ ...initial, size, uniforms: pending, time: frame / 1e3 }, initial ? [initial.canvas] : []);
          initial = size = void 0;
          pending = {};
        };
        const measure = () => {
          const rect = parent.getBoundingClientRect();
          if (!rect.width || !rect.height || !parent.clientWidth) return;
          const ratio = Math.min(devicePixelRatio, Math.sqrt(maxPixels / (rect.width * rect.height)));
          const width = Math.max(1, Math.round(rect.width * ratio));
          size = [width, Math.max(1, Math.round(rect.height * ratio)), width / parent.clientWidth];
          schedule();
        };
        const resume = () => {
          previous = void 0;
          if (visible && !document.hidden) measure();
        };
        const observer = new ResizeObserver(measure);
        const view = new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting;
          resume();
        });
        const stop = () => {
          observer.disconnect();
          view.disconnect();
          document.removeEventListener("visibilitychange", resume);
          if (raf) cancelAnimationFrame(raf);
          worker?.terminate();
          canvas.remove();
          delete parent.paperShaderMount;
        };
        const fallback = () => {
          if (disposed || native) return;
          stop();
          native = new ShaderMount(parent, fragment, values, attributes, speed, frame, minRatio, maxPixels, mipmaps);
        };
        try {
          const url = URL.createObjectURL(new Blob(["(", drawPreview.toString(), ")()"], { type: "text/javascript" }));
          try {
            worker = new Worker(url);
          } finally {
            URL.revokeObjectURL(url);
          }
          initial = { canvas: canvas.transferControlToOffscreen(), vertex: vertexShaderSource, fragment, attributes };
        } catch {
          stop();
          return new ShaderMount(...arguments);
        }
        worker.onerror = (event) => {
          event.preventDefault();
          fallback();
        };
        worker.onmessage = ({ data }) => {
          if (data === "lost") return fallback();
          busy = false;
          if (!canvas.dataset.studioShader) canvas.dataset.studioShader = "ready";
          if (speed || size || Object.keys(pending).length) schedule();
        };
        canvas.style.cssText = "display:block;width:100%;height:100%;contain:strict";
        parent.prepend(canvas);
        parent.paperShaderMount = this;
        observer.observe(parent);
        view.observe(parent);
        document.addEventListener("visibilitychange", resume);
        this.setSpeed = (next) => {
          if (native) return native.setSpeed(next);
          if (!speed) previous = void 0;
          speed = next;
          if (speed) schedule();
        };
        this.setFrame = (next) => {
          if (native) return native.setFrame(next);
          frame = next;
          previous = void 0;
          schedule();
        };
        this.setUniforms = this.setUniformValues = (patch) => {
          if (native) return native.setUniforms(patch);
          for (const key in patch) {
            if (values[key] === patch[key]) continue;
            pending[key] = values[key] = patch[key];
            schedule();
          }
        };
        this.setMaxPixelCount = (count) => {
          if (native) return native.setMaxPixelCount(count);
          if (maxPixels !== count) {
            maxPixels = count;
            measure();
          }
        };
        this.setMinPixelRatio = (ratio) => {
          if (native) native.setMinPixelRatio(ratio);
        };
        this.dispose = () => {
          disposed = true;
          if (native) native.dispose();
          else stop();
        };
      }
    };

    // src/folia-adapters/vendor/paper-shaders-react/dist/use-merge-refs.js
    init_react_shim();
    function useMergeRefs(refs) {
      const cleanupRef = useRef(void 0);
      const refEffect = useCallback((instance) => {
        const cleanups = refs.map((ref) => {
          if (ref == null) {
            return;
          }
          if (typeof ref === "function") {
            const refCallback = ref;
            const refCleanup = refCallback(instance);
            return typeof refCleanup === "function" ? refCleanup : () => {
              refCallback(null);
            };
          }
          ref.current = instance;
          return () => {
            ref.current = null;
          };
        });
        return () => {
          cleanups.forEach((refCleanup) => refCleanup?.());
        };
      }, refs);
      return useMemo(() => {
        if (refs.every((ref) => ref == null)) {
          return null;
        }
        return (value) => {
          if (cleanupRef.current) {
            cleanupRef.current();
            cleanupRef.current = void 0;
          }
          if (value != null) {
            cleanupRef.current = refEffect(value);
          }
        };
      }, refs);
    }

    // src/folia-adapters/vendor/paper-shaders-react/dist/set-min-image-size.js
    function setMinImageSize(img) {
      if (img.naturalWidth < 1024 && img.naturalHeight < 1024) {
        if (img.naturalWidth < 1 || img.naturalHeight < 1) {
          return;
        }
        const aspect = img.naturalWidth / img.naturalHeight;
        img.width = Math.round(aspect > 1 ? 1024 * aspect : 1024);
        img.height = Math.round(aspect > 1 ? 1024 : 1024 / aspect);
      }
    }

    // src/folia-adapters/vendor/paper-shaders-react/dist/shader-mount.js
    async function processUniforms(uniformsProp) {
      const processedUniforms = {};
      const imageLoadPromises = [];
      const isValidUrl = (url) => {
        try {
          if (url.startsWith("/")) return true;
          new URL(url);
          return true;
        } catch {
          return false;
        }
      };
      const isExternalUrl = (url) => {
        try {
          if (url.startsWith("/")) return false;
          const urlObject = new URL(url, window.location.origin);
          return urlObject.origin !== window.location.origin;
        } catch {
          return false;
        }
      };
      Object.entries(uniformsProp).forEach(([key, value]) => {
        if (typeof value === "string") {
          const url = value || emptyPixel;
          if (!isValidUrl(url)) {
            console.warn(`Uniform "${key}" has invalid URL "${url}". Skipping image loading.`);
            return;
          }
          const imagePromise = new Promise((resolve7, reject) => {
            const img = new Image();
            if (isExternalUrl(url)) {
              img.crossOrigin = "anonymous";
            }
            img.onload = () => {
              setMinImageSize(img);
              processedUniforms[key] = img;
              resolve7();
            };
            img.onerror = () => {
              console.error(`Could not set uniforms. Failed to load image at ${url}`);
              reject();
            };
            img.src = url;
          });
          imageLoadPromises.push(imagePromise);
        } else if (value instanceof HTMLImageElement) {
          const imagePromise = value.decode().then(() => {
            setMinImageSize(value);
            processedUniforms[key] = value;
          });
          imageLoadPromises.push(imagePromise);
        } else {
          processedUniforms[key] = value;
        }
      });
      await Promise.all(imageLoadPromises);
      return processedUniforms;
    }
    var ShaderMount3 = forwardRef(
      function ShaderMountImpl({
        fragmentShader,
        uniforms: uniformsProp,
        webGlContextAttributes,
        speed = 0,
        frame = 0,
        width,
        height,
        minPixelRatio,
        maxPixelCount,
        mipmaps,
        style,
        ...divProps
      }, forwardedRef) {
        const [isInitialized, setIsInitialized] = useState(false);
        const divRef = useRef(null);
        const shaderMountRef = useRef(null);
        const webGlContextAttributesRef = useRef(webGlContextAttributes);
        useEffect(() => {
          const initShader = async () => {
            const uniforms = await processUniforms(uniformsProp);
            if (divRef.current && !shaderMountRef.current) {
              shaderMountRef.current = new ShaderMount2(
                divRef.current,
                fragmentShader,
                uniforms,
                webGlContextAttributesRef.current,
                speed,
                frame,
                minPixelRatio,
                maxPixelCount,
                mipmaps
              );
              setIsInitialized(true);
            }
          };
          initShader();
          return () => {
            shaderMountRef.current?.dispose();
            shaderMountRef.current = null;
          };
        }, [fragmentShader]);
        useEffect(() => {
          let isStale = false;
          const updateUniforms = async () => {
            const uniforms = await processUniforms(uniformsProp);
            if (!isStale) {
              shaderMountRef.current?.setUniforms(uniforms);
            }
          };
          updateUniforms();
          return () => {
            isStale = true;
          };
        }, [uniformsProp, isInitialized]);
        useEffect(() => {
          shaderMountRef.current?.setSpeed(speed);
        }, [speed, isInitialized]);
        useEffect(() => {
          shaderMountRef.current?.setMaxPixelCount(maxPixelCount);
        }, [maxPixelCount, isInitialized]);
        useEffect(() => {
          shaderMountRef.current?.setMinPixelRatio(minPixelRatio);
        }, [minPixelRatio, isInitialized]);
        useEffect(() => {
          shaderMountRef.current?.setFrame(frame);
        }, [frame, isInitialized]);
        const mergedRef = useMergeRefs([divRef, forwardedRef]);
        return /* @__PURE__ */ jsx(
          "div",
          {
            ref: mergedRef,
            style: width !== void 0 || height !== void 0 ? {
              width: typeof width === "string" && isNaN(+width) === false ? +width : width,
              height: typeof height === "string" && isNaN(+height) === false ? +height : height,
              ...style
            } : style,
            ...divProps
          }
        );
      }
    );
    ShaderMount3.displayName = "ShaderMount";

    // src/folia-adapters/vendor/paper-shaders-react/dist/shaders/mesh-gradient.js
    init_react_shim();

    // src/folia-adapters/vendor/paper-shaders-react/dist/color-props-are-equal.js
    function colorPropsAreEqual(prevProps, nextProps) {
      if (Object.keys(prevProps).length !== Object.keys(nextProps).length) {
        return false;
      }
      for (const key in prevProps) {
        if (key === "colors") {
          const prevIsArray = Array.isArray(prevProps.colors);
          const nextIsArray = Array.isArray(nextProps.colors);
          if (!prevIsArray || !nextIsArray) {
            if (Object.is(prevProps.colors, nextProps.colors) === false) {
              return false;
            }
            continue;
          }
          if (prevProps.colors?.length !== nextProps.colors?.length) {
            return false;
          }
          if (!prevProps.colors?.every((color, index) => color === nextProps.colors?.[index])) {
            return false;
          }
          continue;
        }
        if (Object.is(prevProps[key], nextProps[key]) === false) {
          return false;
        }
      }
      return true;
    }

    // src/folia-adapters/vendor/paper-shaders-react/dist/shaders/mesh-gradient.js
    var defaultPreset = {
      name: "Default",
      params: {
        ...defaultObjectSizing,
        speed: 1,
        frame: 0,
        colors: ["#e0eaff", "#241d9a", "#f75092", "#9f50d3"],
        distortion: 0.8,
        swirl: 0.1,
        grainMixer: 0,
        grainOverlay: 0
      }
    };
    var purplePreset = {
      name: "Purple",
      params: {
        ...defaultObjectSizing,
        speed: 0.6,
        frame: 0,
        colors: ["#aaa7d7", "#3c2b8e"],
        distortion: 1,
        swirl: 1,
        grainMixer: 0,
        grainOverlay: 0
      }
    };
    var beachPreset = {
      name: "Beach",
      params: {
        ...defaultObjectSizing,
        speed: 0.1,
        frame: 0,
        colors: ["#bcecf6", "#00aaff", "#00f7ff", "#ffd447"],
        distortion: 0.8,
        swirl: 0.35,
        grainMixer: 0,
        grainOverlay: 0
      }
    };
    var inkPreset = {
      name: "Ink",
      params: {
        ...defaultObjectSizing,
        speed: 1,
        frame: 0,
        colors: ["#ffffff", "#000000"],
        distortion: 1,
        swirl: 0.2,
        rotation: 90,
        grainMixer: 0,
        grainOverlay: 0
      }
    };
    var MeshGradient = memo(forwardRef(function MeshGradientImpl({
      // Own props
      speed = defaultPreset.params.speed,
      frame = defaultPreset.params.frame,
      colors = defaultPreset.params.colors,
      distortion = defaultPreset.params.distortion,
      swirl = defaultPreset.params.swirl,
      grainMixer = defaultPreset.params.grainMixer,
      grainOverlay = defaultPreset.params.grainOverlay,
      // Sizing props
      fit = defaultPreset.params.fit,
      rotation = defaultPreset.params.rotation,
      scale = defaultPreset.params.scale,
      originX = defaultPreset.params.originX,
      originY = defaultPreset.params.originY,
      offsetX: offsetX2 = defaultPreset.params.offsetX,
      offsetY = defaultPreset.params.offsetY,
      worldWidth = defaultPreset.params.worldWidth,
      worldHeight = defaultPreset.params.worldHeight,
      ...props
    }, ref) {
      const uniforms = {
        // Own uniforms
        u_colors: colors.map(getShaderColorFromString),
        u_colorsCount: colors.length,
        u_distortion: distortion,
        u_swirl: swirl,
        u_grainMixer: grainMixer,
        u_grainOverlay: grainOverlay,
        // Sizing uniforms
        u_fit: ShaderFitOptions[fit],
        u_rotation: rotation,
        u_scale: scale,
        u_offsetX: offsetX2,
        u_offsetY: offsetY,
        u_originX: originX,
        u_originY: originY,
        u_worldWidth: worldWidth,
        u_worldHeight: worldHeight
      };
      return /* @__PURE__ */ jsx(
        ShaderMount3,
        {
          ...props,
          ref,
          speed,
          frame,
          fragmentShader: meshGradientFragmentShader,
          uniforms
        }
      );
    }), colorPropsAreEqual);

    // src/folia-adapters/vendor/paper-shaders-react/dist/shaders/dithering.js
    init_react_shim();
    var defaultPreset2 = {
      name: "Default",
      params: {
        ...defaultPatternSizing,
        speed: 1,
        frame: 0,
        scale: 0.6,
        colorBack: "#000000",
        colorFront: "#00b2ff",
        shape: "sphere",
        type: "4x4",
        size: 2
      }
    };
    var sinePreset = {
      name: "Sine Wave",
      params: {
        ...defaultPatternSizing,
        speed: 1,
        frame: 0,
        colorBack: "#730d54",
        colorFront: "#00becc",
        shape: "wave",
        type: "4x4",
        size: 11,
        scale: 1.2
      }
    };
    var bugsPreset = {
      name: "Bugs",
      params: {
        ...defaultPatternSizing,
        speed: 1,
        frame: 0,
        colorBack: "#000000",
        colorFront: "#008000",
        shape: "dots",
        type: "random",
        size: 9
      }
    };
    var ripplePreset = {
      name: "Ripple",
      params: {
        ...defaultObjectSizing,
        speed: 1,
        frame: 0,
        colorBack: "#603520",
        colorFront: "#c67953",
        shape: "ripple",
        type: "2x2",
        size: 3
      }
    };
    var swirlPreset = {
      name: "Swirl",
      params: {
        ...defaultObjectSizing,
        speed: 1,
        frame: 0,
        colorBack: "#00000000",
        colorFront: "#47a8e1",
        shape: "swirl",
        type: "8x8",
        size: 2
      }
    };
    var warpPreset = {
      name: "Warp",
      params: {
        ...defaultObjectSizing,
        speed: 1,
        frame: 0,
        colorBack: "#301c2a",
        colorFront: "#56ae6c",
        shape: "warp",
        type: "4x4",
        size: 2.5
      }
    };
    var Dithering = memo(forwardRef(function DitheringImpl({
      // Own props
      speed = defaultPreset2.params.speed,
      frame = defaultPreset2.params.frame,
      colorBack = defaultPreset2.params.colorBack,
      colorFront = defaultPreset2.params.colorFront,
      shape = defaultPreset2.params.shape,
      type = defaultPreset2.params.type,
      pxSize,
      size = pxSize === void 0 ? defaultPreset2.params.size : pxSize,
      // Sizing props
      fit = defaultPreset2.params.fit,
      scale = defaultPreset2.params.scale,
      rotation = defaultPreset2.params.rotation,
      originX = defaultPreset2.params.originX,
      originY = defaultPreset2.params.originY,
      offsetX: offsetX2 = defaultPreset2.params.offsetX,
      offsetY = defaultPreset2.params.offsetY,
      worldWidth = defaultPreset2.params.worldWidth,
      worldHeight = defaultPreset2.params.worldHeight,
      ...props
    }, ref) {
      const uniforms = {
        // Own uniforms
        u_colorBack: getShaderColorFromString(colorBack),
        u_colorFront: getShaderColorFromString(colorFront),
        u_shape: DitheringShapes[shape],
        u_type: DitheringTypes[type],
        u_pxSize: size,
        // Sizing uniforms
        u_fit: ShaderFitOptions[fit],
        u_scale: scale,
        u_rotation: rotation,
        u_offsetX: offsetX2,
        u_offsetY: offsetY,
        u_originX: originX,
        u_originY: originY,
        u_worldWidth: worldWidth,
        u_worldHeight: worldHeight
      };
      return /* @__PURE__ */ jsx(ShaderMount3, { ...props, ref, speed, frame, fragmentShader: ditheringFragmentShader, uniforms });
    }));

    // src/folia-adapters/vendor/paper-shaders-react/dist/shaders/paper-texture.js
    init_react_shim();
    var defaultPreset3 = {
      name: "Default",
      params: {
        ...defaultObjectSizing,
        fit: "cover",
        scale: 0.6,
        speed: 0,
        frame: 0,
        colorFront: "#9fadbc",
        colorBack: "#ffffff",
        contrast: 0.3,
        roughness: 0.4,
        fiber: 0.3,
        fiberSize: 0.2,
        crumples: 0.3,
        crumpleSize: 0.35,
        folds: 0.65,
        foldCount: 5,
        fade: 0,
        drops: 0.2,
        seed: 5.8
      }
    };
    var abstractPreset = {
      name: "Abstract",
      params: {
        ...defaultObjectSizing,
        fit: "cover",
        speed: 0,
        frame: 0,
        scale: 0.6,
        colorFront: "#00eeff",
        colorBack: "#ff0a81",
        contrast: 0.85,
        roughness: 0,
        fiber: 0.1,
        fiberSize: 0.2,
        crumples: 0,
        crumpleSize: 0.3,
        folds: 1,
        foldCount: 3,
        fade: 0,
        drops: 0.2,
        seed: 2.2
      }
    };
    var cardboardPreset = {
      name: "Cardboard",
      params: {
        ...defaultObjectSizing,
        fit: "cover",
        speed: 0,
        frame: 0,
        scale: 0.6,
        colorFront: "#c7b89e",
        colorBack: "#999180",
        contrast: 0.4,
        roughness: 0,
        fiber: 0.35,
        fiberSize: 0.14,
        crumples: 0.7,
        crumpleSize: 0.1,
        folds: 0,
        foldCount: 1,
        fade: 0,
        drops: 0.1,
        seed: 1.6
      }
    };
    var detailsPreset = {
      name: "Details",
      params: {
        ...defaultObjectSizing,
        speed: 0,
        frame: 0,
        fit: "cover",
        scale: 3,
        colorFront: "#00000000",
        colorBack: "#00000000",
        contrast: 0,
        roughness: 1,
        fiber: 0.27,
        fiberSize: 0.22,
        crumples: 1,
        crumpleSize: 0.5,
        folds: 1,
        foldCount: 15,
        fade: 0,
        drops: 0,
        seed: 6
      }
    };
    var PaperTexture = memo(forwardRef(function PaperTextureImpl({
      // Own props
      speed = defaultPreset3.params.speed,
      frame = defaultPreset3.params.frame,
      colorFront = defaultPreset3.params.colorFront,
      colorBack = defaultPreset3.params.colorBack,
      image = "",
      contrast = defaultPreset3.params.contrast,
      roughness = defaultPreset3.params.roughness,
      fiber = defaultPreset3.params.fiber,
      crumples = defaultPreset3.params.crumples,
      folds = defaultPreset3.params.folds,
      drops = defaultPreset3.params.drops,
      seed = defaultPreset3.params.seed,
      // Reworked props
      fiberScale,
      fiberSize = fiberScale === void 0 ? defaultPreset3.params.fiberSize : 0.2 / fiberScale,
      crumplesScale,
      crumpleSize = crumplesScale === void 0 ? defaultPreset3.params.crumpleSize : 0.2 / crumplesScale,
      blur,
      fade = blur === void 0 ? defaultPreset3.params.fade : blur,
      foldsNumber,
      foldCount = foldsNumber === void 0 ? defaultPreset3.params.foldCount : foldsNumber,
      // Sizing props
      fit = defaultPreset3.params.fit,
      scale = defaultPreset3.params.scale,
      rotation = defaultPreset3.params.rotation,
      originX = defaultPreset3.params.originX,
      originY = defaultPreset3.params.originY,
      offsetX: offsetX2 = defaultPreset3.params.offsetX,
      offsetY = defaultPreset3.params.offsetY,
      worldWidth = defaultPreset3.params.worldWidth,
      worldHeight = defaultPreset3.params.worldHeight,
      ...props
    }, ref) {
      const noiseTexture = typeof window !== "undefined" && { u_noiseTexture: getShaderNoiseTexture() };
      const uniforms = {
        // Own uniforms
        u_image: image,
        u_colorFront: getShaderColorFromString(colorFront),
        u_colorBack: getShaderColorFromString(colorBack),
        u_contrast: contrast,
        u_roughness: roughness,
        u_fiber: fiber,
        u_fiberSize: fiberSize,
        u_crumples: crumples,
        u_crumpleSize: crumpleSize,
        u_foldCount: foldCount,
        u_folds: folds,
        u_fade: fade,
        u_drops: drops,
        u_seed: seed,
        ...noiseTexture,
        // Sizing uniforms
        u_fit: ShaderFitOptions[fit],
        u_scale: scale,
        u_rotation: rotation,
        u_offsetX: offsetX2,
        u_offsetY: offsetY,
        u_originX: originX,
        u_originY: originY,
        u_worldWidth: worldWidth,
        u_worldHeight: worldHeight
      };
      return /* @__PURE__ */ jsx(
        ShaderMount3,
        {
          ...props,
          ref,
          speed,
          frame,
          fragmentShader: paperTextureFragmentShader,
          mipmaps: ["u_image"],
          uniforms
        }
      );
    }), colorPropsAreEqual);

    // src/folia-adapters/vendor/paper-shaders-react/dist/shaders/fluted-glass.js
    init_react_shim();
    var defaultPreset4 = {
      name: "Default",
      params: {
        ...defaultObjectSizing,
        fit: "cover",
        speed: 0,
        frame: 0,
        colorBack: "#00000000",
        colorShadow: "#000000",
        colorHighlight: "#ffffff",
        shadows: 0.25,
        size: 0.5,
        angle: 0,
        distortionShape: "prism",
        highlights: 0.1,
        shape: "lines",
        distortion: 0.5,
        shift: 0,
        blur: 0,
        edges: 0.25,
        stretch: 0,
        margin: 0,
        marginLeft: 0,
        marginRight: 0,
        marginTop: 0,
        marginBottom: 0,
        grainMixer: 0,
        grainOverlay: 0
      }
    };
    var wavesPreset = {
      name: "Waves",
      params: {
        ...defaultObjectSizing,
        fit: "cover",
        scale: 1.2,
        speed: 0,
        frame: 0,
        colorBack: "#00000000",
        colorShadow: "#000000",
        colorHighlight: "#ffffff",
        shadows: 0,
        size: 0.9,
        angle: 0,
        distortionShape: "contour",
        highlights: 0,
        shape: "wave",
        distortion: 0.5,
        shift: 0,
        blur: 0.1,
        edges: 0.5,
        stretch: 1,
        margin: 0,
        marginLeft: 0,
        marginRight: 0,
        marginTop: 0,
        marginBottom: 0,
        grainMixer: 0,
        grainOverlay: 0.05
      }
    };
    var abstractPreset2 = {
      name: "Abstract",
      params: {
        ...defaultObjectSizing,
        fit: "cover",
        scale: 4,
        speed: 0,
        frame: 0,
        colorBack: "#00000000",
        colorShadow: "#000000",
        colorHighlight: "#ffffff",
        shadows: 0,
        size: 0.7,
        angle: 30,
        distortionShape: "flat",
        highlights: 0,
        shape: "linesIrregular",
        distortion: 1,
        shift: 0,
        blur: 1,
        edges: 0.5,
        stretch: 1,
        margin: 0,
        marginLeft: 0,
        marginRight: 0,
        marginTop: 0,
        marginBottom: 0,
        grainMixer: 0.1,
        grainOverlay: 0.1
      }
    };
    var foldsPreset = {
      name: "Folds",
      params: {
        ...defaultObjectSizing,
        fit: "cover",
        speed: 0,
        frame: 0,
        colorBack: "#00000000",
        colorShadow: "#000000",
        colorHighlight: "#ffffff",
        shadows: 0.4,
        size: 0.4,
        angle: 0,
        distortionShape: "cascade",
        highlights: 0,
        shape: "lines",
        distortion: 0.75,
        shift: 0,
        blur: 0.25,
        edges: 0.5,
        stretch: 0,
        margin: 0.1,
        marginLeft: 0.1,
        marginRight: 0.1,
        marginTop: 0.1,
        marginBottom: 0.1,
        grainMixer: 0,
        grainOverlay: 0
      }
    };
    var FlutedGlass = memo(forwardRef(function FlutedGlassImpl({
      // Own props
      speed = defaultPreset4.params.speed,
      frame = defaultPreset4.params.frame,
      colorBack = defaultPreset4.params.colorBack,
      colorShadow = defaultPreset4.params.colorShadow,
      colorHighlight = defaultPreset4.params.colorHighlight,
      image = "",
      shadows = defaultPreset4.params.shadows,
      angle = defaultPreset4.params.angle,
      distortion = defaultPreset4.params.distortion,
      distortionShape = defaultPreset4.params.distortionShape,
      highlights = defaultPreset4.params.highlights,
      shape = defaultPreset4.params.shape,
      shift = defaultPreset4.params.shift,
      blur = defaultPreset4.params.blur,
      edges = defaultPreset4.params.edges,
      margin,
      marginLeft = margin ?? defaultPreset4.params.marginLeft,
      marginRight = margin ?? defaultPreset4.params.marginRight,
      marginTop = margin ?? defaultPreset4.params.marginTop,
      marginBottom = margin ?? defaultPreset4.params.marginBottom,
      grainMixer = defaultPreset4.params.grainMixer,
      grainOverlay = defaultPreset4.params.grainOverlay,
      stretch = defaultPreset4.params.stretch,
      // integer `count` was deprecated in favor of the normalized `size` param
      count,
      size = count === void 0 ? defaultPreset4.params.size : Math.pow(1 / (count * 1.6), 1 / 6) / 0.7 - 0.5,
      // Sizing props
      fit = defaultPreset4.params.fit,
      scale = defaultPreset4.params.scale,
      rotation = defaultPreset4.params.rotation,
      originX = defaultPreset4.params.originX,
      originY = defaultPreset4.params.originY,
      offsetX: offsetX2 = defaultPreset4.params.offsetX,
      offsetY = defaultPreset4.params.offsetY,
      worldWidth = defaultPreset4.params.worldWidth,
      worldHeight = defaultPreset4.params.worldHeight,
      ...props
    }, ref) {
      const uniforms = {
        // Own uniforms
        u_image: image,
        u_colorBack: getShaderColorFromString(colorBack),
        u_colorShadow: getShaderColorFromString(colorShadow),
        u_colorHighlight: getShaderColorFromString(colorHighlight),
        u_shadows: shadows,
        u_size: size,
        u_angle: angle,
        u_distortion: distortion,
        u_shift: shift,
        u_blur: blur,
        u_edges: edges,
        u_stretch: stretch,
        u_distortionShape: GlassDistortionShapes[distortionShape],
        u_highlights: highlights,
        u_shape: GlassGridShapes[shape],
        u_marginLeft: marginLeft,
        u_marginRight: marginRight,
        u_marginTop: marginTop,
        u_marginBottom: marginBottom,
        u_grainMixer: grainMixer,
        u_grainOverlay: grainOverlay,
        // Sizing uniforms
        u_fit: ShaderFitOptions[fit],
        u_scale: scale,
        u_rotation: rotation,
        u_offsetX: offsetX2,
        u_offsetY: offsetY,
        u_originX: originX,
        u_originY: originY,
        u_worldWidth: worldWidth,
        u_worldHeight: worldHeight
      };
      return /* @__PURE__ */ jsx(
        ShaderMount3,
        {
          ...props,
          ref,
          speed,
          frame,
          fragmentShader: flutedGlassFragmentShader,
          mipmaps: ["u_image"],
          uniforms
        }
      );
    }));

    // src/folia-adapters/vendor/paper-shaders-react/dist/shaders/image-dithering.js
    init_react_shim();
    var defaultPreset5 = {
      name: "Default",
      params: {
        ...defaultObjectSizing,
        fit: "cover",
        // scale: 0.95,
        speed: 0,
        frame: 0,
        colorFront: "#94ffaf",
        colorBack: "#000c38",
        colorHighlight: "#eaff94",
        type: "8x8",
        size: 2,
        colorSteps: 2,
        originalColors: false,
        inverted: false
      }
    };
    var retroPreset = {
      name: "Retro",
      params: {
        ...defaultObjectSizing,
        fit: "cover",
        speed: 0,
        frame: 0,
        colorFront: "#eeeeee",
        colorBack: "#5452ff",
        colorHighlight: "#eeeeee",
        type: "2x2",
        size: 3,
        colorSteps: 1,
        originalColors: true,
        inverted: false
      }
    };
    var noisePreset = {
      name: "Noise",
      params: {
        ...defaultObjectSizing,
        fit: "cover",
        speed: 0,
        frame: 0,
        colorFront: "#a2997c",
        colorBack: "#000000",
        colorHighlight: "#ededed",
        type: "random",
        size: 1,
        colorSteps: 1,
        originalColors: false,
        inverted: false
      }
    };
    var naturalPreset = {
      name: "Natural",
      params: {
        ...defaultObjectSizing,
        fit: "cover",
        speed: 0,
        frame: 0,
        colorFront: "#ffffff",
        colorBack: "#000000",
        colorHighlight: "#ffffff",
        type: "8x8",
        size: 2,
        colorSteps: 5,
        originalColors: true,
        inverted: false
      }
    };
    var ImageDithering = memo(forwardRef(function ImageDitheringImpl({
      // Own props
      speed = defaultPreset5.params.speed,
      frame = defaultPreset5.params.frame,
      colorFront = defaultPreset5.params.colorFront,
      colorBack = defaultPreset5.params.colorBack,
      colorHighlight = defaultPreset5.params.colorHighlight,
      image = "",
      type = defaultPreset5.params.type,
      colorSteps = defaultPreset5.params.colorSteps,
      originalColors = defaultPreset5.params.originalColors,
      inverted = defaultPreset5.params.inverted,
      pxSize,
      size = pxSize === void 0 ? defaultPreset5.params.size : pxSize,
      // Sizing props
      fit = defaultPreset5.params.fit,
      scale = defaultPreset5.params.scale,
      rotation = defaultPreset5.params.rotation,
      originX = defaultPreset5.params.originX,
      originY = defaultPreset5.params.originY,
      offsetX: offsetX2 = defaultPreset5.params.offsetX,
      offsetY = defaultPreset5.params.offsetY,
      worldWidth = defaultPreset5.params.worldWidth,
      worldHeight = defaultPreset5.params.worldHeight,
      ...props
    }, ref) {
      const uniforms = {
        // Own uniforms
        u_image: image,
        u_colorFront: getShaderColorFromString(colorFront),
        u_colorBack: getShaderColorFromString(colorBack),
        u_colorHighlight: getShaderColorFromString(colorHighlight),
        u_type: DitheringTypes[type],
        u_pxSize: size,
        u_colorSteps: colorSteps,
        u_originalColors: originalColors,
        u_inverted: inverted,
        // Sizing uniforms
        u_fit: ShaderFitOptions[fit],
        u_rotation: rotation,
        u_scale: scale,
        u_offsetX: offsetX2,
        u_offsetY: offsetY,
        u_originX: originX,
        u_originY: originY,
        u_worldWidth: worldWidth,
        u_worldHeight: worldHeight
      };
      return /* @__PURE__ */ jsx(
        ShaderMount3,
        {
          ...props,
          ref,
          speed,
          frame,
          fragmentShader: imageDitheringFragmentShader,
          uniforms
        }
      );
    }), colorPropsAreEqual);

    // src/folia-adapters/vendor/paper-shaders-react/dist/shaders/lens-distortion.js
    init_react_shim();
    var defaultPreset6 = {
      name: "Default",
      params: {
        ...defaultObjectSizing,
        scale: 1,
        fit: "contain",
        speed: 0,
        frame: 0,
        spread: 0.6,
        bias: 1,
        angle: 0,
        perspective: 0.1,
        count: 35,
        dispersion: 1,
        dispersionShift: 0,
        dispersionColor: 0.6,
        focusCenter: 0.8,
        focusEdges: 1,
        swirl: 0.35,
        noise: 0,
        noiseFrequency: 0.25,
        noiseOffset: 0,
        lensBulge: 0,
        lensCircle: 0,
        grainMixer: 0,
        grainOverlay: 0,
        imageX: 0,
        imageY: 0
      }
    };
    var fisheyePreset = {
      name: "Fisheye",
      params: {
        ...defaultObjectSizing,
        scale: 1,
        fit: "contain",
        speed: 0,
        frame: 0,
        spread: 0.7,
        bias: 1,
        angle: 0,
        perspective: 0.75,
        count: 15,
        dispersion: 1,
        dispersionShift: 0,
        dispersionColor: 0.7,
        focusCenter: 0.9,
        focusEdges: 1,
        swirl: 1,
        noise: 0,
        noiseFrequency: 0.25,
        noiseOffset: 0,
        lensBulge: 0.95,
        lensCircle: 1,
        grainMixer: 0.5,
        grainOverlay: 0,
        imageX: 0,
        imageY: 0
      }
    };
    var duotonePreset = {
      name: "Duotone",
      params: {
        ...defaultObjectSizing,
        fit: "contain",
        speed: 0,
        frame: 0,
        spread: 0.1,
        bias: 0,
        angle: 0,
        perspective: 0,
        count: 2,
        dispersion: 1,
        dispersionShift: 0,
        dispersionColor: 0.1,
        focusCenter: 0,
        focusEdges: 0,
        swirl: 0,
        noise: 0,
        noiseFrequency: 0.25,
        noiseOffset: 0,
        lensBulge: 0,
        lensCircle: 0,
        grainMixer: 0.1,
        grainOverlay: 0.3,
        imageX: 0,
        imageY: 0
      }
    };
    var smokePreset = {
      name: "Smoke",
      params: {
        ...defaultObjectSizing,
        scale: 1,
        fit: "contain",
        speed: 0,
        frame: 0,
        spread: 0.65,
        bias: -1,
        angle: 0,
        perspective: 0.4,
        count: 50,
        dispersion: 0,
        dispersionShift: 0,
        dispersionColor: 0.31,
        focusCenter: 0,
        focusEdges: 0.6,
        swirl: 0,
        noise: 1,
        noiseFrequency: 0.35,
        noiseOffset: 0.3,
        lensBulge: 0,
        lensCircle: 0,
        grainMixer: 0,
        grainOverlay: 0,
        imageX: 0,
        imageY: 0
      }
    };
    var LensDistortion = memo(forwardRef(function LensDistortionImpl({
      // Own props
      speed = defaultPreset6.params.speed,
      frame = defaultPreset6.params.frame,
      image = "",
      spread = defaultPreset6.params.spread,
      bias = defaultPreset6.params.bias,
      angle = defaultPreset6.params.angle,
      perspective = defaultPreset6.params.perspective,
      count = defaultPreset6.params.count,
      dispersion = defaultPreset6.params.dispersion,
      dispersionShift = defaultPreset6.params.dispersionShift,
      dispersionColor = defaultPreset6.params.dispersionColor,
      focusCenter = defaultPreset6.params.focusCenter,
      focusEdges = defaultPreset6.params.focusEdges,
      swirl = defaultPreset6.params.swirl,
      noise = defaultPreset6.params.noise,
      noiseFrequency = defaultPreset6.params.noiseFrequency,
      noiseOffset = defaultPreset6.params.noiseOffset,
      lensBulge = defaultPreset6.params.lensBulge,
      lensCircle = defaultPreset6.params.lensCircle,
      grainMixer = defaultPreset6.params.grainMixer,
      grainOverlay = defaultPreset6.params.grainOverlay,
      imageX = defaultPreset6.params.imageX,
      imageY = defaultPreset6.params.imageY,
      // Sizing props
      fit = defaultPreset6.params.fit,
      scale = defaultPreset6.params.scale,
      rotation = defaultPreset6.params.rotation,
      originX = defaultPreset6.params.originX,
      originY = defaultPreset6.params.originY,
      offsetX: offsetX2 = defaultPreset6.params.offsetX,
      offsetY = defaultPreset6.params.offsetY,
      worldWidth = defaultPreset6.params.worldWidth,
      worldHeight = defaultPreset6.params.worldHeight,
      ...props
    }, ref) {
      const uniforms = {
        // Own uniforms
        u_image: image,
        u_spread: spread,
        u_bias: bias,
        u_angle: angle,
        u_perspective: perspective,
        u_count: count,
        u_dispersion: dispersion,
        u_dispersionShift: dispersionShift,
        u_dispersionColor: dispersionColor,
        u_focusCenter: focusCenter,
        u_focusEdges: focusEdges,
        u_swirl: swirl,
        u_noise: noise,
        u_noiseFrequency: noiseFrequency,
        u_noiseOffset: noiseOffset,
        u_lensBulge: lensBulge,
        u_lensCircle: lensCircle,
        u_grainMixer: grainMixer,
        u_grainOverlay: grainOverlay,
        u_imageX: imageX,
        u_imageY: imageY,
        // Sizing uniforms
        u_fit: ShaderFitOptions[fit],
        u_rotation: rotation,
        u_scale: scale,
        u_offsetX: offsetX2,
        u_offsetY: offsetY,
        u_originX: originX,
        u_originY: originY,
        u_worldWidth: worldWidth,
        u_worldHeight: worldHeight
      };
      return /* @__PURE__ */ jsx(
        ShaderMount3,
        {
          ...props,
          ref,
          speed,
          frame,
          fragmentShader: lensDistortionFragmentShader,
          mipmaps: ["u_image"],
          uniforms
        }
      );
    }), colorPropsAreEqual);

    // src/folia-adapters/vendor/paper-shaders-react/dist/shaders/halftone-dots.js
    init_react_shim();
    var defaultPreset7 = {
      name: "Default",
      params: {
        ...defaultObjectSizing,
        fit: "cover",
        speed: 0,
        frame: 0,
        colorBack: "#f2f1e8",
        colorFront: "#2b2b2b",
        size: 0.5,
        radius: 1.25,
        contrast: 0.4,
        originalColors: false,
        inverted: false,
        grainMixer: 0.2,
        grainOverlay: 0.2,
        grainSize: 0.5,
        grid: "hex",
        type: "gooey"
      }
    };
    var ledPreset = {
      name: "LED screen",
      params: {
        ...defaultObjectSizing,
        fit: "cover",
        speed: 0,
        frame: 0,
        colorBack: "#000000",
        colorFront: "#29ff7b",
        size: 0.5,
        radius: 1.5,
        contrast: 0.3,
        originalColors: false,
        inverted: false,
        grainMixer: 0,
        grainOverlay: 0,
        grainSize: 0.5,
        grid: "square",
        type: "soft"
      }
    };
    var netPreset = {
      name: "Mosaic",
      params: {
        ...defaultObjectSizing,
        fit: "cover",
        speed: 0,
        frame: 0,
        colorBack: "#000000",
        colorFront: "#b2aeae",
        size: 0.6,
        radius: 2,
        contrast: 0.01,
        originalColors: true,
        inverted: false,
        grainMixer: 0,
        grainOverlay: 0,
        grainSize: 0.5,
        grid: "hex",
        type: "classic"
      }
    };
    var roundAndSquarePreset = {
      name: "Round and square",
      params: {
        ...defaultObjectSizing,
        fit: "cover",
        speed: 0,
        frame: 0,
        colorBack: "#141414",
        colorFront: "#ff8000",
        size: 0.8,
        radius: 1,
        contrast: 1,
        originalColors: false,
        inverted: true,
        grainMixer: 0.05,
        grainOverlay: 0.3,
        grainSize: 0.5,
        grid: "square",
        type: "holes"
      }
    };
    var HalftoneDots = memo(forwardRef(function HalftoneDotsImpl({
      // Own props
      speed = defaultPreset7.params.speed,
      frame = defaultPreset7.params.frame,
      colorFront = defaultPreset7.params.colorFront,
      colorBack = defaultPreset7.params.colorBack,
      image = "",
      size = defaultPreset7.params.size,
      radius = defaultPreset7.params.radius,
      contrast = defaultPreset7.params.contrast,
      originalColors = defaultPreset7.params.originalColors,
      inverted = defaultPreset7.params.inverted,
      grainMixer = defaultPreset7.params.grainMixer,
      grainOverlay = defaultPreset7.params.grainOverlay,
      grainSize = defaultPreset7.params.grainSize,
      grid = defaultPreset7.params.grid,
      type = defaultPreset7.params.type,
      // Sizing props
      fit = defaultPreset7.params.fit,
      scale = defaultPreset7.params.scale,
      rotation = defaultPreset7.params.rotation,
      originX = defaultPreset7.params.originX,
      originY = defaultPreset7.params.originY,
      offsetX: offsetX2 = defaultPreset7.params.offsetX,
      offsetY = defaultPreset7.params.offsetY,
      worldWidth = defaultPreset7.params.worldWidth,
      worldHeight = defaultPreset7.params.worldHeight,
      ...props
    }, ref) {
      const uniforms = {
        // Own uniforms
        u_image: image,
        u_colorFront: getShaderColorFromString(colorFront),
        u_colorBack: getShaderColorFromString(colorBack),
        u_size: size,
        u_radius: radius,
        u_contrast: contrast,
        u_originalColors: originalColors,
        u_inverted: inverted,
        u_grainMixer: grainMixer,
        u_grainOverlay: grainOverlay,
        u_grainSize: grainSize,
        u_grid: HalftoneDotsGrids[grid],
        u_type: HalftoneDotsTypes[type],
        // Sizing uniforms
        u_fit: ShaderFitOptions[fit],
        u_rotation: rotation,
        u_scale: scale,
        u_offsetX: offsetX2,
        u_offsetY: offsetY,
        u_originX: originX,
        u_originY: originY,
        u_worldWidth: worldWidth,
        u_worldHeight: worldHeight
      };
      return /* @__PURE__ */ jsx(
        ShaderMount3,
        {
          ...props,
          ref,
          speed,
          frame,
          fragmentShader: halftoneDotsFragmentShader,
          uniforms
        }
      );
    }), colorPropsAreEqual);

    // folia/src/components/visualizer/backgrounds/latent/LatentBackground.tsx
    init_types();

    // folia/src/utils/paperShaderUniforms.ts
    var updatePaperShaderUniforms = (mount, uniforms, animating) => {
      const writer = mount.setUniformValues;
      if (animating && typeof writer === "function") {
        writer(uniforms);
        return;
      }
      mount.setUniforms(uniforms);
    };

    // folia/src/utils/paperShaderContext.ts
    var PAPER_SHADER_CONTEXT_ATTRIBUTES = Object.freeze({
      antialias: false,
      depth: false
    });
    var createPaperShaderReleaseRef = (target) => ((element) => {
      target.current = element;
      if (!element) return void 0;
      return () => {
        target.current = null;
        const canvas = element.paperShaderMount?.canvasElement;
        if (!canvas) return;
        const gl = canvas.getContext("webgl2");
        queueMicrotask(() => {
          if (!gl || canvas.isConnected || gl.isContextLost()) return;
          gl.getExtension("WEBGL_lose_context")?.loseContext();
        });
      };
    });

    // folia/src/utils/playerBottomBarLayout.ts
    var PLAYER_BOTTOM_BAR_BASE_OFFSET_PX = 32;
    var PLAYER_BOTTOM_BAR_SUBTITLE_CLEARANCE_PX = 80;
    var PLAYER_SUBTITLE_BOTTOM_PX = PLAYER_BOTTOM_BAR_BASE_OFFSET_PX + PLAYER_BOTTOM_BAR_SUBTITLE_CLEARANCE_PX;
    var COMPACT_CAPSULE_HEIGHT_PX = 56;
    var COMPACT_SUBTITLE_CLEARANCE_PX = COMPACT_CAPSULE_HEIGHT_PX + 16;

    // folia/src/stores/motionSignals.ts
    var currentTime = motionValue(0);
    var lyricCurrentTime = motionValue(0);
    var handoffProgress = motionValue(0);
    var handoffLyricCurrentTime = motionValue(0);
    var audioPower = motionValue(0);
    var bass = motionValue(0);
    var lowMid = motionValue(0);
    var mid = motionValue(0);
    var vocal = motionValue(0);
    var treble = motionValue(0);
    var spectrum = motionValue(new Uint8Array(0));
    var beatImpact = motionValue(0);
    var downbeatImpact = motionValue(0);
    var playerBottomBarLiveOffset = motionValue(PLAYER_BOTTOM_BAR_BASE_OFFSET_PX);
    var ponderPointerX = motionValue(0);
    var ponderPointerY = motionValue(0);

    // folia/src/services/beatFx/clock.ts
    var createBeatFxClockState = (events = [], trackScale = 1) => ({
      events,
      trackScale,
      lastBeat: null,
      lastDownbeat: null,
      cursor: 0,
      lastTime: null,
      beatImpact: 0,
      downbeatImpact: 0,
      rotationSign: 1,
      firedBeats: 0,
      firedDownbeats: 0,
      lastFiredT: null
    });

    // folia/src/services/beatFx/beatFxLive.ts
    var readDebugFlag = () => {
      try {
        return typeof localStorage !== "undefined" && localStorage.getItem("folia.dev.beatFxDebug") === "1";
      } catch {
        return false;
      }
    };
    var debug = readDebugFlag() ? {
      beats: 0,
      downbeats: 0,
      lastT: null,
      heardT: null,
      source: "none",
      note: null,
      trackKey: null,
      eventCount: 0,
      latencyMs: 0,
      beatImpact: 0,
      downbeatImpact: 0
    } : null;
    if (debug && typeof window !== "undefined") window.__foliaBeatFx = debug;
    var state = createBeatFxClockState();
    var trackKey = null;
    var holdUntil = 0;
    var liveEffects = {};
    var getBeatEffectStrength = (id) => liveEffects[id] ?? 0;
    var isBeatFxReady = () => trackKey !== null && (state.events.length > 0 || holdUntil > 0 && performance.now() < holdUntil);

    // folia/src/services/beatFx/beatEffects.ts
    var BEAT_EFFECT_DEFAULT = { on: true, strength: 1 };
    var BEAT_EFFECT_IDS = {
      sonnetLensTear: "sonnet.lensTear",
      dioramaRipple: "diorama.ripple",
      pendoloDrumhead: "pendolo.drumhead",
      pendoloGearBeats: "pendolo.gearBeats",
      latentPulse: "latent.pulse",
      hanabiBeatBursts: "hanabi.beatBursts",
      hanabiBeatPulse: "hanabi.beatPulse",
      temperaInkFlash: "tempera.inkFlash",
      machiNeonPulse: "machi.neonPulse",
      machiDrumRipple: "machi.drumRipple",
      machiScreenFlash: "machi.screenFlash",
      nebbiaDrizzleRide: "nebbia.drizzleRide",
      nebbiaSnowRide: "nebbia.snowRide",
      nebbiaAquaBeat: "nebbia.aquaBeat",
      metaphorAnnihilation: "metaphor.annihilation",
      tuneActorBeat: "tune.actorBeat"
    };
    var LEGACY_BEAT_LIST_EFFECT_IDS = [BEAT_EFFECT_IDS.sonnetLensTear, BEAT_EFFECT_IDS.dioramaRipple];
    var resolveBeatEffectSetting = (settings, id) => settings.effects[id] ?? BEAT_EFFECT_DEFAULT;
    var DRUM_BEAT_EFFECT_IDS = [
      BEAT_EFFECT_IDS.pendoloDrumhead,
      BEAT_EFFECT_IDS.temperaInkFlash,
      BEAT_EFFECT_IDS.machiDrumRipple,
      BEAT_EFFECT_IDS.machiScreenFlash
    ];
    var smartBeatActive = (settings) => settings.mode !== "off";
    var isBeatEffectLive = (settings, effect) => smartBeatActive(settings) && !effect.retired && resolveBeatEffectSetting(settings, effect.id).on;

    // folia/src/components/visualizer/backgrounds/latent/LatentBackground.tsx
    var MAX_SHADER_PIXELS = 1280 * 720;
    var PAUSED_SPEED_SCALE = 0.12;
    var PAUSE_EASE_MS = 300;
    var normalizeAudio = (value) => Math.min(1, Math.max(0, value / 255));
    var clampShaderSpeed = (value) => Math.min(2, Math.max(0, value));
    var clampAudioAmount = (value) => Math.min(1, Math.max(0, value));
    var easeTowards = (current, target, amount) => current + (target - current) * amount;
    var resolveLatentBroadbandEnergy = (bass2, lowMid2, mid2, vocal2, treble2) => {
      const broadbandEnergy = normalizeAudio(bass2) * 0.22 + normalizeAudio(lowMid2) * 0.18 + normalizeAudio(mid2) * 0.22 + normalizeAudio(vocal2) * 0.28 + normalizeAudio(treble2) * 0.1;
      return Math.pow(broadbandEnergy, 0.55);
    };
    var resolveLatentOnsetPulse = (currentEnergy, previousEnergy, previousPulse) => Math.max(
      previousPulse * 0.84,
      clampAudioAmount((currentEnergy - previousEnergy) * 7)
    );
    var resolveLatentBeatSpeedTarget = (broadbandEnergy, onsetPulse) => clampAudioAmount(broadbandEnergy * 0.42 + onsetPulse * 0.85);
    var resolveLatentBeatFxPulse = (beat, downbeat) => Math.max(beat, downbeat);
    var resolveLatentAudioSpeedTarget = (broadbandEnergy, onsetPulse, enhancedBeatResponse) => enhancedBeatResponse ? resolveLatentBeatSpeedTarget(broadbandEnergy, onsetPulse) : clampAudioAmount(broadbandEnergy);
    var resolveLatentShaderSpeed = (baseSpeed, audioSpeed, audioAmount, paused) => clampShaderSpeed(
      paused ? baseSpeed * PAUSED_SPEED_SCALE : easeTowards(baseSpeed, audioSpeed, audioAmount)
    );
    var resolveLatentShaderColors = (coverColors, theme, colorSource) => {
      const primary = coverColors[0] ?? theme.secondaryColor;
      if (colorSource === "cover-only") {
        const secondary2 = coverColors[1] ?? primary;
        const tertiary2 = coverColors[2] ?? secondary2;
        const quaternary2 = coverColors[3] ?? primary;
        const quinary = coverColors[4] ?? secondary2;
        const senary = coverColors[5] ?? tertiary2;
        return {
          ditheringBack: tertiary2,
          ditheringFront: primary,
          mesh: [primary, secondary2, tertiary2, quaternary2, quinary, senary]
        };
      }
      const secondary = coverColors[1] ?? theme.primaryColor;
      const tertiary = coverColors[2] ?? primary;
      const quaternary = coverColors[3] ?? secondary;
      return {
        ditheringBack: theme.backgroundColor,
        ditheringFront: primary,
        mesh: [primary, secondary, tertiary, quaternary, theme.backgroundColor, theme.accentColor]
      };
    };
    var LatentBackground = ({
      theme,
      coverUrl,
      audioPower: audioPower2,
      audioBands,
      staticMode,
      paused,
      tuning: tuningOverride,
      blendMs = 0,
      blendProgress
    }) => {
      const ditheringRef = useRef(null);
      const meshRef = useRef(null);
      const ditheringShaderRef = useMemo(() => createPaperShaderReleaseRef(ditheringRef), []);
      const meshShaderRef = useMemo(() => createPaperShaderReleaseRef(meshRef), []);
      const ditheringLayerRef = useRef(null);
      const meshLayerRef = useRef(null);
      const pausedRef = useRef(paused);
      const playingRef = useRef(paused ? 0 : 1);
      const [coverColors, setCoverColors] = useState([]);
      const tuning = tuningOverride ?? DEFAULT_LATENT_BACKGROUND_TUNING;
      const showDithering = tuning.displayMode !== "mesh";
      const showMesh = tuning.displayMode !== "dithering";
      pausedRef.current = paused;
      const colorsDrawn = useFirstFrameDrawn();
      useEffect(() => {
        let active = true;
        if (!coverUrl) {
          setCoverColors([]);
          colorsDrawn();
          return () => {
            active = false;
          };
        }
        void extractRepresentativeColors(coverUrl, 6).then((colors) => {
          if (active) {
            setCoverColors(colors);
            colorsDrawn();
          }
        });
        return () => {
          active = false;
        };
      }, [coverUrl, colorsDrawn]);
      const resolvedColors = useMemo(
        () => resolveLatentShaderColors(coverColors, theme, tuning.colorSource),
        [coverColors, theme, tuning.colorSource]
      );
      const blendedColors = useBlendedColors(
        [theme.backgroundColor, resolvedColors.ditheringBack, resolvedColors.ditheringFront, ...resolvedColors.mesh],
        blendMs,
        blendProgress
      );
      const [backgroundColor, ditheringBack, ditheringFront] = blendedColors;
      const shaderColors = useMemo(
        () => ({ ditheringBack, ditheringFront, mesh: blendedColors.slice(3) }),
        [blendedColors, ditheringBack, ditheringFront]
      );
      useEffect(() => {
        const ditheringMount = ditheringRef.current?.paperShaderMount;
        const meshMount = meshRef.current?.paperShaderMount;
        if (staticMode) {
          ditheringMount?.setSpeed(0);
          meshMount?.setSpeed(0);
          return;
        }
        let animationFrame = 0;
        const writtenStyles = /* @__PURE__ */ new WeakMap();
        const writeLayerStyle = (element, property, value) => {
          let written = writtenStyles.get(element);
          if (!written) {
            written = {};
            writtenStyles.set(element, written);
          }
          if (written[property] === value) return;
          written[property] = value;
          element.style[property] = value;
        };
        let smoothedPower = 0;
        let smoothedBass = 0;
        let smoothedMid = 0;
        let smoothedBeatSpeed = 0;
        let previousBeatEnergy = 0;
        let latentOnsetPulse = 0;
        let lastFrameAt = null;
        const speedOf = (baseSpeed, audioSpeed) => easeTowards(
          resolveLatentShaderSpeed(baseSpeed, audioSpeed, smoothedBeatSpeed, true),
          resolveLatentShaderSpeed(baseSpeed, audioSpeed, smoothedBeatSpeed, false),
          playingRef.current
        );
        const updateAudioResponse = (frameAt) => {
          animationFrame = requestAnimationFrame(updateAudioResponse);
          const isPaused = pausedRef.current;
          const pauseStep = lastFrameAt === null ? 0 : 1 - Math.exp((lastFrameAt - frameAt) / PAUSE_EASE_MS);
          lastFrameAt = frameAt;
          playingRef.current = easeTowards(playingRef.current, isPaused ? 0 : 1, pauseStep);
          const targetPower = isPaused ? 0 : normalizeAudio(audioPower2.get());
          const targetBass = isPaused ? 0 : normalizeAudio(audioBands.bass.get());
          const targetBeatEnergy = isPaused ? 0 : resolveLatentBroadbandEnergy(
            audioBands.bass.get(),
            audioBands.lowMid.get(),
            audioBands.mid.get(),
            audioBands.vocal.get(),
            audioBands.treble.get()
          );
          const targetMid = isPaused ? 0 : normalizeAudio(Math.max(audioBands.mid.get(), audioBands.vocal.get()));
          smoothedPower = easeTowards(smoothedPower, targetPower, 0.12);
          smoothedBass = easeTowards(smoothedBass, targetBass, 0.16);
          smoothedMid = easeTowards(
            smoothedMid,
            targetMid,
            0.13
          );
          latentOnsetPulse = tuning.enhancedBeatResponse ? resolveLatentOnsetPulse(
            targetBeatEnergy,
            previousBeatEnergy,
            latentOnsetPulse
          ) : 0;
          previousBeatEnergy = targetBeatEnergy;
          const beatSpeedTarget = !isPaused && isBeatFxReady() && getBeatEffectStrength(BEAT_EFFECT_IDS.latentPulse) > 0 ? resolveLatentBeatSpeedTarget(
            targetBeatEnergy,
            resolveLatentBeatFxPulse(beatImpact.get(), downbeatImpact.get())
          ) : resolveLatentAudioSpeedTarget(
            targetBeatEnergy,
            latentOnsetPulse,
            tuning.enhancedBeatResponse
          );
          smoothedBeatSpeed = easeTowards(
            smoothedBeatSpeed,
            beatSpeedTarget,
            beatSpeedTarget > smoothedBeatSpeed ? 0.42 : 0.14
          );
          const currentDitheringMount = ditheringRef.current?.paperShaderMount;
          const currentMeshMount = meshRef.current?.paperShaderMount;
          if (currentDitheringMount) {
            const ditheringSpeed = speedOf(tuning.ditheringSpeed, tuning.ditheringAudioSpeed);
            currentDitheringMount.setSpeed(ditheringSpeed);
            updatePaperShaderUniforms(currentDitheringMount, {
              u_pxSize: Math.max(0.5, tuning.ditheringSize - smoothedBass * tuning.ditheringSize * 0.34)
            }, ditheringSpeed !== 0);
          }
          if (currentMeshMount) {
            const meshSpeed = speedOf(tuning.meshSpeed, tuning.meshAudioSpeed);
            currentMeshMount.setSpeed(meshSpeed);
            updatePaperShaderUniforms(currentMeshMount, {
              u_distortion: tuning.meshDistortion + smoothedPower * 0.62,
              u_swirl: tuning.meshSwirl + smoothedMid * 0.38
            }, meshSpeed !== 0);
          }
          if (ditheringLayerRef.current) {
            writeLayerStyle(ditheringLayerRef.current, "opacity", showMesh ? `${Math.min(1, tuning.ditheringOpacity + smoothedBass * 0.25)}` : "1");
            writeLayerStyle(ditheringLayerRef.current, "transform", `scale(${1.015 + smoothedBass * 0.025})`);
          }
          if (meshLayerRef.current) {
            writeLayerStyle(meshLayerRef.current, "filter", `saturate(${1.04 + smoothedMid * 0.34}) brightness(${0.94 + smoothedPower * 0.16})`);
            writeLayerStyle(meshLayerRef.current, "transform", `scale(${1.025 + smoothedPower * 0.018})`);
          }
        };
        animationFrame = requestAnimationFrame(updateAudioResponse);
        return () => cancelAnimationFrame(animationFrame);
      }, [audioBands, audioPower2, showMesh, staticMode, tuning]);
      return /* @__PURE__ */ jsxs(
        "div",
        {
          className: "absolute inset-0 z-0 overflow-hidden",
          style: { backgroundColor, pointerEvents: "none" },
          children: [
            showMesh && /* @__PURE__ */ jsx(
              "div",
              {
                ref: meshLayerRef,
                className: "absolute inset-0",
                style: { transform: "scale(1.025)", transformOrigin: "center" },
                children: /* @__PURE__ */ jsx(
                  MeshGradient,
                  {
                    ref: meshShaderRef,
                    width: "100%",
                    height: "100%",
                    colors: shaderColors.mesh,
                    distortion: tuning.meshDistortion,
                    swirl: tuning.meshSwirl,
                    grainMixer: 0,
                    grainOverlay: 0.01,
                    speed: staticMode ? 0 : tuning.meshSpeed,
                    minPixelRatio: 1,
                    maxPixelCount: MAX_SHADER_PIXELS,
                    webGlContextAttributes: PAPER_SHADER_CONTEXT_ATTRIBUTES,
                    style: { width: "100%", height: "100%" }
                  }
                )
              }
            ),
            showDithering && /* @__PURE__ */ jsx(
              "div",
              {
                ref: ditheringLayerRef,
                className: "absolute inset-0",
                style: {
                  mixBlendMode: showMesh ? "soft-light" : "normal",
                  opacity: showMesh ? tuning.ditheringOpacity : 1,
                  transform: "scale(1.015)",
                  transformOrigin: "center"
                },
                children: /* @__PURE__ */ jsx(
                  Dithering,
                  {
                    ref: ditheringShaderRef,
                    width: "100%",
                    height: "100%",
                    colorBack: shaderColors.ditheringBack,
                    colorFront: shaderColors.ditheringFront,
                    shape: "warp",
                    type: "4x4",
                    size: tuning.ditheringSize,
                    speed: staticMode ? 0 : tuning.ditheringSpeed,
                    minPixelRatio: 1,
                    maxPixelCount: MAX_SHADER_PIXELS,
                    webGlContextAttributes: PAPER_SHADER_CONTEXT_ATTRIBUTES,
                    style: { width: "100%", height: "100%" }
                  }
                )
              }
            ),
            tuning.overlayEnabled && tuning.overlayOpacity > 0 && /* @__PURE__ */ jsx(
              "div",
              {
                className: "absolute inset-0",
                style: {
                  backgroundColor,
                  opacity: tuning.overlayOpacity
                }
              }
            )
          ]
        }
      );
    };
    var LatentBackground_default = react_shim_default.memo(LatentBackground);

    // folia/src/components/visualizer/backgrounds/latent/entry.tsx
    var LATENT_DISPLAY_MODES = ["dithering", "mesh", "both"];
    var LATENT_DISPLAY_LABEL_KEYS = {
      dithering: "options.latentDisplayDithering",
      mesh: "options.latentDisplayMesh",
      both: "options.latentDisplayBoth"
    };
    var LATENT_COLOR_SOURCES = ["cover-theme", "cover-only"];
    var LATENT_COLOR_SOURCE_LABEL_KEYS = {
      "cover-theme": "options.latentColorSourceCoverTheme",
      "cover-only": "options.latentColorSourceCoverOnly"
    };
    var entry_default2 = defineVisualizerBackground({
      mode: "latent",
      order: 35,
      labelKey: "options.visualizerBackgroundModeLatent",
      labelFallback: "Latent",
      // 隐现：上层像素点阵，下层流体
      glyph: /* @__PURE__ */ jsxs(Fragment2, { children: [
        /* @__PURE__ */ jsx("path", { d: "M4.5 7.5h.01M9 7.5h.01M13.5 7.5h.01M18 7.5h.01", strokeWidth: "2.2", opacity: "0.55" }),
        /* @__PURE__ */ jsx("path", { d: "M3 15c3-3.5 6-3.5 9 0s6 3.5 9 0" })
      ] }),
      command: {
        title: "Background: Latent",
        description: "Switch background to cover-colored audio-reactive shaders",
        keywords: ["latent", "latent background", "shader background", "\u9690\u73B0", "\u9690\u73B0\u80CC\u666F", "\u97F3\u9891\u54CD\u5E94\u80CC\u666F"]
      },
      // 智能动感模式: the beats replace the band onset in the speed pulse (LatentBackground.tsx).
      // Retired, its code kept: the user set it aside on 2026-10-17.
      beatEffects: [{
        id: BEAT_EFFECT_IDS.latentPulse,
        nameKey: "options.beatEffect_latentPulse",
        descKey: "options.beatEffect_latentPulseDesc",
        source: "beats",
        retired: true
      }],
      // No `song`: a new song's cover colours blend in place (blendMs).
      render: ({ config, theme, coverUrl, audioPower: audioPower2, audioBands, staticMode, paused, blendMs, blendProgress }) => /* @__PURE__ */ jsx(
        LatentBackground_default,
        {
          theme,
          coverUrl,
          audioPower: audioPower2,
          audioBands,
          staticMode,
          paused,
          tuning: config?.latent?.tuning,
          blendMs,
          blendProgress
        }
      ),
      renderSettingsPanel: ({ config, actions, ...props }) => /* @__PURE__ */ jsx(
        settings_card_default,
        {
          ...props,
          tuning: config?.latent?.tuning ?? DEFAULT_LATENT_BACKGROUND_TUNING,
          onTuningChange: actions?.latent?.onTuningChange
        }
      ),
      renderQuickControls: ({ config, actions, t }) => {
        const tuning = config?.latent?.tuning ?? DEFAULT_LATENT_BACKGROUND_TUNING;
        const displayLabel = t(LATENT_DISPLAY_LABEL_KEYS[tuning.displayMode]);
        const colorLabel = t(LATENT_COLOR_SOURCE_LABEL_KEYS[tuning.colorSource]);
        return /* @__PURE__ */ jsxs(Fragment2, { children: [
          /* @__PURE__ */ jsx(
            QuickControlChip,
            {
              label: displayLabel,
              title: `${t("options.latentDisplayMode")}: ${displayLabel}`,
              onClick: () => actions?.latent?.onTuningChange?.({ displayMode: cycleValue(LATENT_DISPLAY_MODES, tuning.displayMode) })
            }
          ),
          /* @__PURE__ */ jsx(
            QuickControlChip,
            {
              label: colorLabel,
              title: `${t("options.latentColorSource")}: ${colorLabel}`,
              onClick: () => actions?.latent?.onTuningChange?.({ colorSource: cycleValue(LATENT_COLOR_SOURCES, tuning.colorSource) })
            }
          ),
          /* @__PURE__ */ jsx(
            QuickControlToggle,
            {
              active: tuning.overlayEnabled,
              label: t("options.nomandBackgroundOverlay"),
              onToggle: () => actions?.latent?.onTuningChange?.({ overlayEnabled: !tuning.overlayEnabled }),
              children: /* @__PURE__ */ jsx(Layers, { size: 14 })
            }
          )
        ] });
      },
      resetSettings: (actions) => actions?.latent?.onResetTuning?.()
    });

    // folia/src/components/visualizer/backgrounds/monet/entry.tsx
    init_types();

    // folia/src/components/visualizer/backgrounds/monet/MonetBackgroundLayer.tsx
    init_react_shim();
    init_types();

    // folia/src/components/visualizer/monet/monetBackgroundPaint.ts
    var MONET_BACKGROUND_WIDTH = 1920;
    var MONET_BACKGROUND_HEIGHT = 1080;
    var FALLBACK_DARK = { r: 10, g: 10, b: 12 };
    var FALLBACK_LIGHT = { r: 245, g: 245, b: 245 };
    var clamp3 = (value, min, max) => Math.min(max, Math.max(min, value));
    var mix2 = (from, to, amount) => from + (to - from) * amount;
    var luminanceOf = (r, g, b) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
    var resolveWashEndpoints = (background, primary) => {
      const backgroundLuminance = luminanceOf(background.r, background.g, background.b);
      const primaryLuminance = luminanceOf(primary.r, primary.g, primary.b);
      return backgroundLuminance <= primaryLuminance ? { shadow: background, highlight: primary } : { shadow: primary, highlight: background };
    };
    var drawCoverCropped = (context, image, width, height) => {
      const imageWidth = image.width;
      const imageHeight = image.height;
      if (!imageWidth || !imageHeight) {
        return;
      }
      const scale = Math.max(width / imageWidth, height / imageHeight);
      const drawWidth = imageWidth * scale;
      const drawHeight = imageHeight * scale;
      const offsetX2 = (width - drawWidth) / 2;
      const offsetY = (height - drawHeight) / 2;
      context.drawImage(image, offsetX2, offsetY, drawWidth, drawHeight);
    };
    var resolveThemeChannel = (color, fallback) => {
      const parsed = parseColorChannels(color);
      return parsed ? {
        r: clamp3(parsed.r, 0, 255),
        g: clamp3(parsed.g, 0, 255),
        b: clamp3(parsed.b, 0, 255)
      } : fallback;
    };
    var resolveWashColor = (normalizedLuminance, background, accent, primary) => {
      const { shadow, highlight } = resolveWashEndpoints(background, primary);
      if (normalizedLuminance <= 0.55) {
        const amount2 = normalizedLuminance / 0.55;
        return {
          r: mix2(shadow.r, accent.r, amount2),
          g: mix2(shadow.g, accent.g, amount2),
          b: mix2(shadow.b, accent.b, amount2)
        };
      }
      const amount = (normalizedLuminance - 0.55) / 0.45;
      return {
        r: mix2(accent.r, highlight.r, amount),
        g: mix2(accent.g, highlight.g, amount),
        b: mix2(accent.b, highlight.b, amount)
      };
    };
    var applyBackgroundPostProcessing = (context, width, height, theme, tuning) => {
      const grayscale = clamp3(tuning.backgroundGrayscale, 0, 1);
      const saturation2 = clamp3(tuning.backgroundSaturation, 0, 2);
      const wash = clamp3(tuning.backgroundWash, 0, 1);
      if (grayscale <= 0 && Math.abs(saturation2 - 1) < 1e-3 && wash <= 0) {
        return;
      }
      const imageData = context.getImageData(0, 0, width, height);
      const data = imageData.data;
      const background = resolveThemeChannel(theme.backgroundColor, FALLBACK_DARK);
      const accent = resolveThemeChannel(theme.accentColor, background);
      const primary = resolveThemeChannel(theme.primaryColor, FALLBACK_LIGHT);
      const customWash = resolveThemeChannel(tuning.backgroundWashCustomColor, accent);
      const washAccent = tuning.backgroundWashColorMode === "custom" ? customWash : accent;
      for (let index = 0; index < data.length; index += 4) {
        let r = data[index];
        let g = data[index + 1];
        let b = data[index + 2];
        const alpha = data[index + 3];
        if (alpha === 0) {
          continue;
        }
        const luminance = luminanceOf(r, g, b);
        if (grayscale > 0) {
          r = mix2(r, luminance, grayscale);
          g = mix2(g, luminance, grayscale);
          b = mix2(b, luminance, grayscale);
        }
        if (Math.abs(saturation2 - 1) >= 1e-3) {
          const saturatedLuminance = luminanceOf(r, g, b);
          r = saturatedLuminance + (r - saturatedLuminance) * saturation2;
          g = saturatedLuminance + (g - saturatedLuminance) * saturation2;
          b = saturatedLuminance + (b - saturatedLuminance) * saturation2;
        }
        if (wash > 0) {
          const washColor = resolveWashColor(clamp3(luminance / 255, 0, 1), background, washAccent, primary);
          r = mix2(r, washColor.r, wash);
          g = mix2(g, washColor.g, wash);
          b = mix2(b, washColor.b, wash);
        }
        data[index] = Math.round(clamp3(r, 0, 255));
        data[index + 1] = Math.round(clamp3(g, 0, 255));
        data[index + 2] = Math.round(clamp3(b, 0, 255));
      }
      context.putImageData(imageData, 0, 0);
    };
    var paintMonetOverlay = (context, width, height, theme, tuning) => {
      const overlay = clamp3(tuning.backgroundOverlayOpacity, 0, 1);
      const overlayGradient = context.createLinearGradient(0, 0, width, height);
      overlayGradient.addColorStop(0, colorWithAlpha(theme.accentColor, 0.08 + overlay * 0.62));
      overlayGradient.addColorStop(0.44, colorWithAlpha(theme.backgroundColor, 0.16 + overlay * 0.58));
      overlayGradient.addColorStop(1, colorWithAlpha(theme.primaryColor, 0.06 + overlay * 0.36));
      context.fillStyle = overlayGradient;
      context.fillRect(0, 0, width, height);
      const leftBloom = context.createRadialGradient(width * 0.18, height * 0.34, 0, width * 0.18, height * 0.34, width * 0.55);
      leftBloom.addColorStop(0, colorWithAlpha(theme.accentColor, overlay * 0.42));
      leftBloom.addColorStop(1, colorWithAlpha(theme.backgroundColor, 0));
      context.fillStyle = leftBloom;
      context.fillRect(0, 0, width, height);
      const rightVeil = context.createLinearGradient(width * 0.45, 0, width, 0);
      rightVeil.addColorStop(0, colorWithAlpha(theme.backgroundColor, 0));
      rightVeil.addColorStop(1, colorWithAlpha(theme.backgroundColor, 0.18 + overlay * 0.38));
      context.fillStyle = rightVeil;
      context.fillRect(0, 0, width, height);
      if (tuning.backgroundStreaksEnabled === false) {
        return;
      }
      context.fillStyle = colorWithAlpha(theme.backgroundColor, 0.1 + overlay * 0.08);
      for (let index = 0; index < 18; index += 1) {
        const x = index * 127 % width;
        const y = index * 211 % height - 40;
        context.fillRect(x, y, 1, height * 0.28);
      }
    };
    var paintMonetBackground = (context, image, colors, tuning, blurPx2) => {
      const { width, height } = context.canvas;
      context.fillStyle = colors.backgroundColor;
      context.fillRect(0, 0, width, height);
      context.save();
      if (blurPx2 !== null) {
        context.filter = `blur(${blurPx2}px)`;
      }
      drawCoverCropped(context, image, width, height);
      context.restore();
      applyBackgroundPostProcessing(context, width, height, colors, tuning);
      paintMonetOverlay(context, width, height, colors, tuning);
    };

    // src/folia-adapters/components/visualizer/backgrounds/monet/monetBackgroundPipeline.ts
    var monetBackgroundCache = /* @__PURE__ */ new Map();
    var clamp4 = (value, min, max) => Math.min(max, Math.max(min, value));
    var resolveSourceUrl = ({
      coverUrl,
      monetBackgroundImage,
      tuning
    }) => tuning.backgroundSource === "uploaded-global" ? monetBackgroundImage?.url ?? coverUrl ?? null : coverUrl ?? monetBackgroundImage?.url ?? null;
    var loadImage = async (src) => {
      const image = new Image();
      if (!src.startsWith("blob:") && !src.startsWith("data:")) {
        image.crossOrigin = "anonymous";
      }
      image.decoding = "async";
      const loadPromise = new Promise((resolve7, reject) => {
        image.onload = () => resolve7();
        image.onerror = () => reject(new Error(`Failed to load image: ${src}`));
      });
      image.src = src;
      try {
        await image.decode();
      } catch {
        await loadPromise;
      }
      return image;
    };
    var getMonetBackgroundCacheKey = ({
      coverUrl,
      monetBackgroundImage,
      theme,
      tuning
    }) => JSON.stringify({
      sourceUrl: resolveSourceUrl({ coverUrl, monetBackgroundImage, tuning }),
      uploadedId: tuning.backgroundSource === "uploaded-global" ? monetBackgroundImage?.id ?? null : null,
      theme: {
        backgroundColor: theme.backgroundColor,
        primaryColor: theme.primaryColor,
        accentColor: theme.accentColor
      },
      tuning: {
        backgroundSource: tuning.backgroundSource,
        backgroundBlurPx: tuning.backgroundBlurPx,
        backgroundOverlayOpacity: tuning.backgroundOverlayOpacity,
        backgroundGrayscale: tuning.backgroundGrayscale,
        backgroundSaturation: tuning.backgroundSaturation,
        backgroundWash: tuning.backgroundWash,
        backgroundWashColorMode: tuning.backgroundWashColorMode,
        backgroundWashCustomColor: tuning.backgroundWashCustomColor,
        backgroundStreaksEnabled: tuning.backgroundStreaksEnabled
      }
    });
    var isCanvasFilterSupportedCached = null;
    var checkCanvasFilterSupport = () => {
      if (isCanvasFilterSupportedCached !== null) return isCanvasFilterSupportedCached;
      if (typeof document === "undefined") return false;
      try {
        const canvas = document.createElement("canvas");
        canvas.width = 2;
        canvas.height = 2;
        const ctx = canvas.getContext("2d");
        if (!ctx || typeof ctx.filter !== "string") {
          isCanvasFilterSupportedCached = false;
          return false;
        }
        ctx.fillStyle = "#000000";
        ctx.fillRect(0, 0, 2, 2);
        ctx.filter = "blur(1px)";
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, 1, 1);
        const imgData = ctx.getImageData(1, 1, 1, 1);
        isCanvasFilterSupportedCached = imgData.data[0] > 0;
        return isCanvasFilterSupportedCached;
      } catch {
        isCanvasFilterSupportedCached = false;
        return false;
      }
    };
    var paintPicture = async (request) => {
      try {
        const canvas = typeof OffscreenCanvas !== "undefined" ? new OffscreenCanvas(MONET_BACKGROUND_WIDTH, MONET_BACKGROUND_HEIGHT) : Object.assign(document.createElement("canvas"), {
          width: MONET_BACKGROUND_WIDTH,
          height: MONET_BACKGROUND_HEIGHT
        });
        const context = canvas.getContext("2d");
        if (!context) throw new Error("no 2D context");
        paintMonetBackground(context, request.image, request.colors, request.tuning, request.blurPx);
        const picture = "convertToBlob" in canvas ? await canvas.convertToBlob({ type: "image/jpeg", quality: 0.92 }) : await new Promise((resolve7) => {
          canvas.toBlob((blob) => resolve7(blob), "image/jpeg", 0.92);
        });
        return picture;
      } catch (error2) {
        console.warn("[MonetBackground] The picture could not be painted:", error2);
        return null;
      } finally {
        request.image.close();
      }
    };
    var queuedPaints = [];
    var painting = false;
    var paintNext = () => {
      if (painting) return;
      const job = queuedPaints.shift();
      if (!job) return;
      if (!job.wanted()) {
        job.request.image.close();
        job.settle(void 0);
        paintNext();
        return;
      }
      painting = true;
      void paintPicture(job.request).then((picture) => {
        painting = false;
        job.settle(picture);
        paintNext();
      });
    };
    var paintOffThread = (request, wanted) => new Promise((settle) => {
      queuedPaints.push({ request, wanted, settle });
      paintNext();
    });
    var buildMonetBackgroundUrl = async (options, wanted) => {
      const sourceUrl = resolveSourceUrl(options);
      if (!sourceUrl) return null;
      const image = await createImageBitmap(await loadImage(sourceUrl));
      const picture = await paintOffThread({
        image,
        colors: {
          backgroundColor: options.theme.backgroundColor,
          primaryColor: options.theme.primaryColor,
          accentColor: options.theme.accentColor
        },
        tuning: options.tuning,
        blurPx: checkCanvasFilterSupport() ? clamp4(options.tuning.backgroundBlurPx, 0, 60) : null
      }, wanted);
      if (!picture) return picture;
      const url = URL.createObjectURL(picture);
      const decoded = new Image();
      decoded.src = url;
      try {
        await decoded.decode();
      } catch (error2) {
        URL.revokeObjectURL(url);
        throw error2;
      }
      return url;
    };
    var wantMonetBackgroundUrl = (options) => {
      const cacheKey = getMonetBackgroundCacheKey(options);
      let entry = monetBackgroundCache.get(cacheKey);
      if (!entry) {
        const made = { url: Promise.resolve(null), holders: 0 };
        const wanted = () => {
          if (made.holders > 0) return true;
          if (monetBackgroundCache.get(cacheKey) === made) monetBackgroundCache.delete(cacheKey);
          return false;
        };
        const forget = () => {
          if (monetBackgroundCache.get(cacheKey) === made) monetBackgroundCache.delete(cacheKey);
        };
        made.url = buildMonetBackgroundUrl(options, wanted).then(
          (url) => {
            if (url === null) forget();
            return url ?? null;
          },
          (error2) => {
            console.warn("[MonetBackground] The picture could not be made:", error2);
            forget();
            return null;
          }
        );
        monetBackgroundCache.set(cacheKey, made);
        entry = made;
      }
      const held2 = entry;
      held2.holders += 1;
      let released = false;
      return {
        url: held2.url,
        release: () => {
          if (!released) {
            released = true;
            held2.holders -= 1;
          }
        }
      };
    };

    // folia/src/components/visualizer/backgrounds/monet/monetBackgroundDrift.ts
    var DRIFT_LOOP_SECONDS = 240;
    var DRIFT_LATTICE_POINTS = 76;
    var DRIFT_SAMPLE_COUNT = 156;
    var DRIFT_MAX_TRAVEL_PERCENT = 3.4;
    var DRIFT_BREATH_AMPLITUDE = 0.035;
    var DRIFT_OVERSCAN_MARGIN = 0.01;
    var DRIFT_SEED_X = 12.9898;
    var DRIFT_SEED_Y = 78.233;
    var DRIFT_SEED_SCALE = 39.425;
    var wrap = (value, modulus) => (value % modulus + modulus) % modulus;
    var hash = (lattice, seed) => {
      const value = Math.sin(lattice * 127.1 + seed * 311.7) * 43758.5453;
      return value - Math.floor(value);
    };
    var smoothstep = (t) => t * t * (3 - 2 * t);
    var periodicNoise = (t, points, seed) => {
      const cell = Math.floor(t);
      const from = hash(wrap(cell, points), seed);
      const to = hash(wrap(cell + 1, points), seed);
      return from + (to - from) * smoothstep(t - cell);
    };
    var periodicFbm = (t, seed) => {
      const base = periodicNoise(t, DRIFT_LATTICE_POINTS, seed);
      const detail = periodicNoise(t * 2, DRIFT_LATTICE_POINTS * 2, seed + 17.31);
      return (base * 0.68 + detail * 0.32) * 2 - 1;
    };
    var normalize3 = (samples) => {
      const peak = samples.reduce((acc, value) => Math.max(acc, Math.abs(value)), 0);
      return peak > 0 ? samples.map((value) => value / peak) : samples;
    };
    var buildMonetDriftTrack = (strength) => {
      const clamped = Math.min(1, Math.max(0, strength));
      const travelPercent = DRIFT_MAX_TRAVEL_PERCENT * clamped;
      const minScale = 1 + travelPercent / 100 * 2 + DRIFT_OVERSCAN_MARGIN;
      const breath = DRIFT_BREATH_AMPLITUDE * clamped;
      const rawX = [];
      const rawY = [];
      const rawScale = [];
      for (let index = 0; index <= DRIFT_SAMPLE_COUNT; index += 1) {
        const t = DRIFT_LATTICE_POINTS * index / DRIFT_SAMPLE_COUNT;
        rawX.push(periodicFbm(t, DRIFT_SEED_X));
        rawY.push(periodicFbm(t, DRIFT_SEED_Y));
        rawScale.push(periodicFbm(t, DRIFT_SEED_SCALE));
      }
      const x = normalize3(rawX);
      const y = normalize3(rawY);
      const scale = normalize3(rawScale);
      const keyframes = x.map((offsetX2, index) => ({
        transform: `translate3d(${(offsetX2 * travelPercent).toFixed(4)}%, ${(y[index] * travelPercent).toFixed(4)}%, 0) scale(${(minScale + breath * ((scale[index] + 1) / 2)).toFixed(5)})`
      }));
      return {
        keyframes,
        durationMs: DRIFT_LOOP_SECONDS * 1e3,
        maxTravelPercent: travelPercent,
        minScale
      };
    };

    // folia/src/hooks/useReducedMotionFor.ts
    var useReducedMotionFor = (_surface) => {
      if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
      try {
        return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      } catch {
        return false;
      }
    };

    // folia/src/components/visualizer/backgrounds/monet/MonetBackgroundLayer.tsx
    var PIPELINE_DEBOUNCE_MS = 180;
    var clamp5 = (value, min, max) => Math.min(max, Math.max(min, value));
    var useMonetBackgroundDrift = (ref, enabled, strength, reducedMotion) => {
      useEffect(() => {
        const element = ref.current;
        if (!element || !enabled || strength <= 0 || typeof element.animate !== "function") {
          return;
        }
        if (reducedMotion) return;
        const track = buildMonetDriftTrack(strength);
        const animation = element.animate(track.keyframes, {
          duration: track.durationMs,
          iterations: Infinity,
          easing: "linear"
        });
        return () => animation.cancel();
      }, [enabled, ref, strength, reducedMotion]);
    };
    var resolveMonetSourceUrl = (coverUrl, monetBackgroundImage, tuning) => tuning.backgroundSource === "uploaded-global" ? monetBackgroundImage?.url ?? coverUrl ?? null : coverUrl ?? monetBackgroundImage?.url ?? null;
    var MonetBackgroundLayer = ({
      coverUrl,
      monetBackgroundImage,
      theme,
      isDaylight = false,
      tuning = DEFAULT_MONET_BACKGROUND_TUNING,
      transparentBackground = false,
      staticMode = false
    }) => {
      const [pipelineUrl, setPipelineUrl] = useState(null);
      const [isPipelinePending, setIsPipelinePending] = useState(false);
      const sourceUrl = resolveMonetSourceUrl(coverUrl, monetBackgroundImage, tuning);
      const pictureDrawn = useFirstFrameDrawn();
      const [firstPicture, setFirstPicture] = useState(null);
      const shownSource = useRef(null);
      const fallbackGradient = useMemo(
        () => `linear-gradient(135deg, ${colorWithAlpha(theme.accentColor, 0.22)}, ${colorWithAlpha(theme.backgroundColor, 0.96)} 50%, ${colorWithAlpha(theme.primaryColor, 0.18)})`,
        [theme]
      );
      const readabilityGradient = useMemo(
        () => `linear-gradient(90deg, ${colorWithAlpha(theme.backgroundColor, 0.18)} 0%, ${colorWithAlpha(theme.backgroundColor, 0.32)} 34%, ${colorWithAlpha(theme.backgroundColor, 0.66)} 70%, ${colorWithAlpha(theme.backgroundColor, 0.82)} 100%)`,
        [theme]
      );
      const backgroundCacheKey = useMemo(
        () => getMonetBackgroundCacheKey({
          coverUrl,
          monetBackgroundImage,
          theme,
          tuning
        }),
        [coverUrl, monetBackgroundImage, theme, tuning]
      );
      useEffect(() => {
        let cancelled = false;
        let timeoutId;
        if (!sourceUrl || transparentBackground) {
          setPipelineUrl(null);
          setIsPipelinePending(false);
          pictureDrawn();
          return () => {
            cancelled = true;
          };
        }
        setIsPipelinePending(true);
        const options = { coverUrl, monetBackgroundImage, theme, tuning };
        const early = sourceUrl !== shownSource.current ? wantMonetBackgroundUrl(options) : null;
        let timed = null;
        timeoutId = window.setTimeout(() => {
          timed = wantMonetBackgroundUrl(options);
          void timed.url.then((url) => {
            if (!cancelled) {
              setPipelineUrl((current) => current === url ? current : url);
              setIsPipelinePending(false);
              shownSource.current = sourceUrl;
              if (url) {
                setFirstPicture((current) => current ?? url);
              }
              pictureDrawn();
            }
          });
        }, PIPELINE_DEBOUNCE_MS);
        return () => {
          cancelled = true;
          if (timeoutId !== void 0) {
            window.clearTimeout(timeoutId);
          }
          early?.release();
          timed?.release();
        };
      }, [backgroundCacheKey, sourceUrl, transparentBackground, pictureDrawn]);
      const driftRef = useRef(null);
      const driftStrength = clamp5(tuning.backgroundDriftStrength ?? 0, 0, 1);
      const driftEnabled = Boolean(tuning.backgroundDriftEnabled) && !staticMode && driftStrength > 0;
      const reduceBackgroundMotion = useReducedMotionFor("monetBackground");
      useMonetBackgroundDrift(driftRef, driftEnabled, driftStrength, reduceBackgroundMotion);
      const driftStyle = useMemo(
        () => driftEnabled ? { willChange: "transform" } : void 0,
        [driftEnabled]
      );
      const isCanvasFilterSupported = useMemo(() => checkCanvasFilterSupport(), []);
      const blurValue = !isCanvasFilterSupported ? tuning.backgroundBlurPx : 0;
      const blurStyle = useMemo(() => {
        if (blurValue <= 0) return {};
        return {
          filter: `blur(${blurValue}px)`,
          WebkitFilter: `blur(${blurValue}px)`,
          transform: "scale(1.1) translateZ(0)"
        };
      }, [blurValue]);
      if (transparentBackground) {
        return null;
      }
      const resolvedBackgroundImage = pipelineUrl ? `url(${pipelineUrl})` : sourceUrl ? `linear-gradient(135deg, ${colorWithAlpha(theme.accentColor, 0.2)}, ${colorWithAlpha(theme.backgroundColor, 0.78)}), url(${sourceUrl})` : fallbackGradient;
      const arriving = isPipelinePending ? { [ARRIVING_MARK]: "" } : {};
      const pictureKey = pipelineUrl || sourceUrl || "fallback";
      const comesFrom = pictureKey === firstPicture ? false : { opacity: 0 };
      if (tuning.backgroundLayout === "full-overlay") {
        return /* @__PURE__ */ jsxs("div", { className: "absolute inset-0 z-0 overflow-hidden", ...arriving, children: [
          /* @__PURE__ */ jsx("div", { ref: driftRef, className: "absolute inset-0", style: driftStyle, children: /* @__PURE__ */ jsx(AnimatePresence, { initial: false, children: /* @__PURE__ */ jsx(
            motion.div,
            {
              initial: comesFrom,
              animate: { opacity: 1 },
              exit: { opacity: 0 },
              transition: { duration: 0.8, ease: "easeInOut" },
              className: "absolute inset-0",
              style: {
                backgroundColor: theme.backgroundColor,
                backgroundImage: resolvedBackgroundImage,
                backgroundSize: "cover",
                backgroundPosition: "center",
                ...blurStyle
              }
            },
            pictureKey
          ) }) }),
          /* @__PURE__ */ jsx(
            "div",
            {
              className: "absolute inset-0",
              style: { background: readabilityGradient }
            }
          )
        ] });
      }
      const baseImageOpacity = isDaylight ? 0.7 : 0.3;
      const imageOpacity = baseImageOpacity + clamp5(tuning.backgroundOverlayOpacity, 0, 1) * 0.16;
      const imagePositionX = clamp5(50 + tuning.backgroundHalfPaneOffsetX, 10, 90);
      return /* @__PURE__ */ jsxs("div", { className: "absolute inset-0 z-0 overflow-hidden", ...arriving, children: [
        /* @__PURE__ */ jsx(
          "div",
          {
            className: "absolute inset-0",
            style: {
              backgroundColor: theme.backgroundColor,
              backgroundImage: fallbackGradient
            }
          }
        ),
        /* @__PURE__ */ jsx(AnimatePresence, { initial: false, children: pipelineUrl || sourceUrl ? /* @__PURE__ */ jsx(
          "div",
          {
            className: "absolute inset-y-0 left-0 w-[72%] sm:w-[68%] lg:w-[60%] overflow-hidden",
            style: {
              WebkitMaskImage: "linear-gradient(90deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.94) 48%, rgba(0,0,0,0.46) 74%, rgba(0,0,0,0) 100%)",
              maskImage: "linear-gradient(90deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.94) 48%, rgba(0,0,0,0.46) 74%, rgba(0,0,0,0) 100%)"
            },
            children: /* @__PURE__ */ jsx("div", { ref: driftRef, className: "absolute inset-0", style: driftStyle, children: /* @__PURE__ */ jsx(
              motion.div,
              {
                initial: comesFrom,
                animate: { opacity: imageOpacity },
                exit: { opacity: 0 },
                transition: { duration: 0.8, ease: "easeInOut" },
                className: "absolute inset-0",
                style: {
                  backgroundImage: resolvedBackgroundImage,
                  backgroundRepeat: "no-repeat",
                  backgroundSize: "cover",
                  backgroundPosition: `${imagePositionX}% center`,
                  ...blurStyle
                }
              },
              pictureKey
            ) })
          }
        ) : null }),
        /* @__PURE__ */ jsx(
          "div",
          {
            className: "absolute inset-0",
            style: {
              background: `linear-gradient(90deg, ${colorWithAlpha(theme.backgroundColor, 0.14)} 0%, ${colorWithAlpha(theme.backgroundColor, 0.28)} 28%, ${colorWithAlpha(theme.backgroundColor, 0.62)} 64%, ${colorWithAlpha(theme.backgroundColor, 0.86)} 100%)`
            }
          }
        ),
        /* @__PURE__ */ jsx(
          "div",
          {
            className: "absolute inset-0",
            style: {
              backgroundImage: `radial-gradient(circle at 18% 34%, ${colorWithAlpha(theme.accentColor, 0.18)}, transparent 36%)`,
              backgroundSize: "cover",
              backgroundPosition: "center"
            }
          }
        ),
        /* @__PURE__ */ jsx(
          "div",
          {
            className: "absolute inset-0",
            style: { background: readabilityGradient }
          }
        )
      ] });
    };
    var MonetBackgroundLayer_default = MonetBackgroundLayer;

    // folia/src/utils/coverUrl.ts
    var NON_RESIZABLE_COVER_PROTOCOLS = /* @__PURE__ */ new Set(["blob:", "data:", "file:", "filesystem:"]);
    var KUGOU_COVER_HOST_PATTERN = /(?:^|\.)(?:kugou\.com|kgimg\.com)$/i;
    var KUGOU_COVER_PATH_PATTERN = /(\/(?:stdmusic|soft\/collection)\/)(\d+)(\/)/;
    var KUWO_COVER_HOST_PATTERN = /^img\d*(?:\.(?:sycdn|kwcdn))?\.kuwo\.cn$/i;
    var KUWO_COVER_PATH_PATTERN = /^(\/star\/(?:albumcover|starheads)\/)(\d+)(\/)/;
    var KUWO_COVER_SMALL_SIZE = 240;
    var KUWO_COVER_LARGE_SIZE = 800;
    var QQ_COVER_HOSTNAMES = /* @__PURE__ */ new Set(["y.gtimg.cn", "y.qq.com"]);
    var QQ_COVER_PATH_PATTERN = /(T00[12])(?:R(\d+)x\d+)?(M000)/;
    var QQ_COVER_SMALL_SIZE = 300;
    var QQ_COVER_LARGE_SIZE = 800;
    var QQ_COVER_XL_SIZE = 1200;
    var QQ_PLAYLIST_COVER_HOSTNAME = "qpic.y.qq.com";
    var QQ_PLAYLIST_COVER_PATH_PATTERN = /^(\/music_cover\/[^/]+\/)(\d+)$/;
    var QQ_PLAYLIST_COVER_SIZES = [150, 300, 600];
    var APPLE_COVER_HOST_PATTERN = /(?:^|\.)mzstatic\.com$/i;
    var APPLE_COVER_PATH_PATTERN = /\/(\d+)x(\d+)([a-z]{2})?\.(jpe?g|png|webp)$/i;
    var APPLE_COVER_ORIGINAL_BOX = 5e3;
    var GOOGLE_COVER_HOST_PATTERN = /\.(?:googleusercontent|ggpht)\.com$/i;
    var GOOGLE_COVER_SIZE_PATTERN = /=w(\d+)-h(\d+)((?:-[^=/]*)?)$/;
    var LOCAL_COVER_THUMBNAIL_SIZES = [512, 1024];
    var resolveLocalCoverThumbnailSize = (size) => {
      const normalizedSize = Math.max(1, Math.round(size));
      return LOCAL_COVER_THUMBNAIL_SIZES.find((candidate) => candidate >= normalizedSize) ?? LOCAL_COVER_THUMBNAIL_SIZES[LOCAL_COVER_THUMBNAIL_SIZES.length - 1];
    };
    var withLocalCoverThumbnailSize = (url, size) => {
      url.searchParams.set("size", String(resolveLocalCoverThumbnailSize(size)));
      return url.toString();
    };
    var isKugouCoverUrl = (url) => KUGOU_COVER_HOST_PATTERN.test(url.hostname) && KUGOU_COVER_PATH_PATTERN.test(url.pathname);
    var withKugouCoverSize = (url, size) => {
      url.pathname = url.pathname.replace(KUGOU_COVER_PATH_PATTERN, `$1${size}$3`);
      return url.toString();
    };
    var isKuwoCoverUrl = (url) => KUWO_COVER_HOST_PATTERN.test(url.hostname) && KUWO_COVER_PATH_PATTERN.test(url.pathname);
    var withKuwoCoverSize = (url, size) => {
      url.pathname = url.pathname.replace(KUWO_COVER_PATH_PATTERN, `$1${size}$3`);
      return url.toString();
    };
    var isQqCoverUrl = (url) => QQ_COVER_HOSTNAMES.has(url.hostname) && QQ_COVER_PATH_PATTERN.test(url.pathname);
    var isQqPlaylistCoverUrl = (url) => url.hostname === QQ_PLAYLIST_COVER_HOSTNAME && QQ_PLAYLIST_COVER_PATH_PATTERN.test(url.pathname);
    var withQqPlaylistCoverSize = (url, size) => {
      const bucket = QQ_PLAYLIST_COVER_SIZES.find((candidate) => candidate >= size) ?? QQ_PLAYLIST_COVER_SIZES[QQ_PLAYLIST_COVER_SIZES.length - 1];
      url.pathname = url.pathname.replace(QQ_PLAYLIST_COVER_PATH_PATTERN, `$1${bucket}`);
      return url.toString();
    };
    var squareSize = (match) => match && match[1] === match[2] ? Number(match[1]) : null;
    var isAppleCoverUrl = (url) => APPLE_COVER_HOST_PATTERN.test(url.hostname) && squareSize(APPLE_COVER_PATH_PATTERN.exec(url.pathname)) !== null;
    var withAppleCoverSize = (url, size) => {
      url.pathname = url.pathname.replace(APPLE_COVER_PATH_PATTERN, (_match, _w, _h, box = "", extension) => `/${size}x${size}${box}.${extension}`);
      return url.toString();
    };
    var isGoogleCoverUrl = (url) => GOOGLE_COVER_HOST_PATTERN.test(url.hostname) && squareSize(GOOGLE_COVER_SIZE_PATTERN.exec(url.pathname)) !== null;
    var withGoogleCoverSize = (url, size) => {
      url.pathname = url.pathname.replace(GOOGLE_COVER_SIZE_PATTERN, (_match, _w, _h, rest) => `=w${size}-h${size}${rest}`);
      return url.toString();
    };
    var withQqCoverSize = (url, size) => {
      url.pathname = url.pathname.replace(
        QQ_COVER_PATH_PATTERN,
        size ? `$1R${size}x${size}$3` : "$1$3"
      );
      return url.toString();
    };
    var getOriginalCoverUrl = (url) => {
      const trimmedUrl = url?.trim() ?? "";
      if (!trimmedUrl) return "";
      try {
        const urlObj = new URL(trimmedUrl);
        if (urlObj.hostname.includes("126.net") && urlObj.searchParams.has("param")) {
          urlObj.searchParams.delete("param");
          return urlObj.toString();
        }
        if (isKuwoCoverUrl(urlObj)) {
          const originalSize = Number(KUWO_COVER_PATH_PATTERN.exec(urlObj.pathname)?.[2]);
          return withKuwoCoverSize(urlObj, Math.max(COVER_MAX_SIZE, originalSize));
        }
        if (isAppleCoverUrl(urlObj)) return withAppleCoverSize(urlObj, APPLE_COVER_ORIGINAL_BOX);
        if (isGoogleCoverUrl(urlObj)) {
          urlObj.pathname = urlObj.pathname.replace(GOOGLE_COVER_SIZE_PATTERN, "=s0");
          return urlObj.toString();
        }
        return isQqCoverUrl(urlObj) ? withQqCoverSize(urlObj, null) : trimmedUrl;
      } catch {
        return trimmedUrl;
      }
    };
    var getSizedCoverUrl = (url, size) => {
      const trimmedUrl = url?.trim() ?? "";
      if (!trimmedUrl) return "";
      const normalizedSize = Math.max(1, Math.round(size));
      try {
        const urlObj = new URL(trimmedUrl);
        if (NON_RESIZABLE_COVER_PROTOCOLS.has(urlObj.protocol)) {
          return trimmedUrl;
        }
        if (urlObj.protocol === "folia-cover:") {
          return withLocalCoverThumbnailSize(urlObj, normalizedSize);
        }
        if (isKugouCoverUrl(urlObj)) {
          return withKugouCoverSize(urlObj, normalizedSize);
        }
        if (isKuwoCoverUrl(urlObj)) {
          if (normalizedSize <= 256) return withKuwoCoverSize(urlObj, KUWO_COVER_SMALL_SIZE);
          if (normalizedSize <= KUWO_COVER_LARGE_SIZE) return withKuwoCoverSize(urlObj, KUWO_COVER_LARGE_SIZE);
          return withKuwoCoverSize(urlObj, Math.min(normalizedSize, COVER_MAX_SIZE));
        }
        if (isQqCoverUrl(urlObj)) {
          const qqCoverSize = normalizedSize <= QQ_COVER_SMALL_SIZE ? QQ_COVER_SMALL_SIZE : normalizedSize <= QQ_COVER_LARGE_SIZE ? QQ_COVER_LARGE_SIZE : QQ_COVER_XL_SIZE;
          return withQqCoverSize(urlObj, qqCoverSize);
        }
        if (isQqPlaylistCoverUrl(urlObj)) {
          return withQqPlaylistCoverSize(urlObj, normalizedSize);
        }
        if (isAppleCoverUrl(urlObj)) {
          return withAppleCoverSize(urlObj, normalizedSize);
        }
        if (isGoogleCoverUrl(urlObj)) {
          return withGoogleCoverSize(urlObj, normalizedSize);
        }
        if (urlObj.hostname.includes("126.net")) {
          return `${urlObj.origin}${urlObj.pathname}?param=${normalizedSize}y${normalizedSize}`;
        }
        if (urlObj.pathname.includes("getCoverArt")) {
          urlObj.searchParams.set("size", String(normalizedSize));
          return urlObj.toString();
        }
        return trimmedUrl;
      } catch {
        if (trimmedUrl.startsWith("/__folia_cover/")) {
          const localUrl = new URL(trimmedUrl, "https://folia.local");
          localUrl.searchParams.set("size", String(resolveLocalCoverThumbnailSize(normalizedSize)));
          return `${localUrl.pathname}${localUrl.search}`;
        }
        if (trimmedUrl.includes("126.net")) {
          return `${trimmedUrl.split("?")[0]}?param=${normalizedSize}y${normalizedSize}`;
        }
        return trimmedUrl;
      }
    };
    var COVER_MAX_SIZE = 1200;

    // folia/src/components/visualizer/backgrounds/monet/entry.tsx
    var SOURCE_LABEL_KEYS = {
      "cover-derived": "options.monetBackgroundSourceCover",
      "uploaded-global": "options.monetBackgroundSourceUploaded"
    };
    var fullCover = (coverUrl) => coverUrl ? getOriginalCoverUrl(coverUrl) : coverUrl;
    var entry_default3 = defineVisualizerBackground({
      mode: "monet",
      order: 20,
      labelKey: "options.visualizerBackgroundModeMonet",
      labelFallback: "Monet",
      // 莫奈：整幅画面被一条斜线分成两种处理
      glyph: /* @__PURE__ */ jsxs(Fragment2, { children: [
        /* @__PURE__ */ jsx("rect", { x: "3.5", y: "4.5", width: "17", height: "15", rx: "2" }),
        /* @__PURE__ */ jsx("path", { d: "M20.5 8.5L8 19.5", opacity: "0.55" })
      ] }),
      // The picture is made from the cover, or from the uploaded image where that comes first. The theme
      // colours change in place, with the picture's own crossfade.
      song: ({ config, coverUrl }) => [
        resolveMonetSourceUrl(fullCover(coverUrl), config?.customImage, config?.monet?.tuning ?? DEFAULT_MONET_BACKGROUND_TUNING)
      ],
      render: ({ config, coverUrl, theme, isDaylight, staticMode }) => /* @__PURE__ */ jsx(
        MonetBackgroundLayer_default,
        {
          coverUrl: fullCover(coverUrl),
          monetBackgroundImage: config?.customImage,
          theme,
          isDaylight,
          tuning: config?.monet?.tuning,
          transparentBackground: config?.transparent,
          staticMode
        }
      ),
      renderSettingsPanel: ({
        config,
        actions,
        t,
        onSliderPointerDown,
        onSliderCommit
      }) => /* @__PURE__ */ jsx(
        MonetBackgroundSettingsCard,
        {
          t,
          tuning: config?.monet?.tuning ?? DEFAULT_MONET_BACKGROUND_TUNING,
          onTuningChange: actions?.monet?.onTuningChange,
          monetBackgroundImage: config?.customImage,
          onUploadMonetBackgroundImage: actions?.customImage?.onUpload,
          onClearMonetBackgroundImage: actions?.customImage?.onClear,
          isLoadingMonetBackgroundImage: actions?.customImage?.isLoading,
          onSliderPointerDown,
          onSliderCommit
        }
      ),
      renderQuickControls: ({ config, actions, t }) => {
        const tuning = config?.monet?.tuning ?? DEFAULT_MONET_BACKGROUND_TUNING;
        const isFullOverlay = tuning.backgroundLayout === "full-overlay";
        const layoutLabel = t(isFullOverlay ? "options.monetLayoutFullOverlay" : "options.monetLayoutHalfPane");
        const change = (patch) => actions?.monet?.onTuningChange?.(patch);
        const source = tuning.backgroundSource;
        const sourceLabel = t(SOURCE_LABEL_KEYS[source]);
        const hasImage = Boolean(config?.customImage);
        return /* @__PURE__ */ jsxs(Fragment2, { children: [
          /* @__PURE__ */ jsx(
            QuickControlChip,
            {
              label: layoutLabel,
              title: `${t("options.monetBackgroundLayout")}: ${layoutLabel}`,
              onClick: () => change({
                backgroundLayout: isFullOverlay ? "half-pane-gradient" : "full-overlay"
              })
            }
          ),
          /* @__PURE__ */ jsx(
            QuickControlChip,
            {
              label: sourceLabel,
              title: `${t("options.monetBackgroundSource")}: ${sourceLabel}`,
              disabled: !hasImage && source === "cover-derived",
              onClick: () => change({ backgroundSource: hasImage && source === "cover-derived" ? "uploaded-global" : "cover-derived" })
            }
          ),
          /* @__PURE__ */ jsx(
            QuickControlToggle,
            {
              active: tuning.backgroundStreaksEnabled,
              label: t("options.monetBackgroundStreaksEnabled"),
              onToggle: () => change({ backgroundStreaksEnabled: !tuning.backgroundStreaksEnabled }),
              children: /* @__PURE__ */ jsx(Columns3, { size: 14 })
            }
          ),
          /* @__PURE__ */ jsx(
            QuickControlToggle,
            {
              active: tuning.backgroundDriftEnabled,
              label: t("options.monetBackgroundDriftEnabled"),
              onToggle: () => change({ backgroundDriftEnabled: !tuning.backgroundDriftEnabled }),
              children: /* @__PURE__ */ jsx(Wind, { size: 14 })
            }
          )
        ] });
      },
      resetSettings: (actions) => actions?.monet?.onResetTuning?.()
    });

    // folia/src/components/visualizer/backgrounds/nomand/entry.tsx
    init_types();

    // folia/src/components/visualizer/backgrounds/nomand/NomandBackgroundLayer.tsx
    init_react_shim();
    init_types();

    // folia/src/components/visualizer/backgrounds/nomand/nomandShaderAdjustments.ts
    var MAX_OVERSCAN = 1.8;
    var OVERSCAN_MARGIN = 0.01;
    var REFERENCE_ASPECT = 16 / 9;
    var NOMAND_PAPER_TEXTURE_SHAPE = {
      fiberSize: 0.2,
      crumples: 0.35,
      crumpleSize: 0.35,
      folds: 0.65,
      foldCount: 5,
      drops: 0.2,
      seed: 5.8
    };
    var NOMAND_LENS_SHAPE = {
      perspective: 0.4,
      count: 20,
      focusCenter: 0.55,
      focusEdges: 0.8,
      swirl: 0.08,
      lensCircle: 0.1
    };
    var clamp013 = (value) => Math.min(1, Math.max(0, value));
    var clampOverscan = (scale) => Math.min(MAX_OVERSCAN, Math.max(1, scale));
    var applyOverscanMargin = (scale) => scale <= 1 ? 1 : clampOverscan(scale + OVERSCAN_MARGIN);
    var overscanForMargin = (margin) => applyOverscanMargin(1 / (1 - 2 * Math.min(Math.max(margin, 0), 0.45)));
    var resolveDaylightInversion = (inverted, originalColors, isDaylight) => isDaylight && !originalColors ? !inverted : inverted;
    var resolveHalftoneInversion = (inverted, originalColors, isDaylight) => resolveDaylightInversion(!inverted, originalColors, isDaylight);
    var getPaperTextureOverscan = (roughness, fiber) => {
      const { folds, crumples, drops } = NOMAND_PAPER_TEXTURE_SHAPE;
      const maxNormal = 2 * folds + 1.5 * crumples + 0.2 * drops + 0.75 * clamp013(roughness) + 0.1 * clamp013(fiber);
      return overscanForMargin(0.02 * maxNormal);
    };
    var getLensDistortionOverscan = (bulge, spread) => {
      const outRadius = 0.5 * Math.hypot(REFERENCE_ASPECT, 1);
      const clampedSpread = clamp013(spread);
      const reach = 0.7 * Math.pow(clampedSpread, 1.3 + 2.7 * clampedSpread);
      const edgeReach = reach * (1 - NOMAND_LENS_SHAPE.focusEdges);
      const headroom = Math.max(0.35, 1 - edgeReach / outRadius);
      if (bulge <= 0) return applyOverscanMargin(1 / headroom);
      const bulgeAmount = Math.min(bulge, 1) * 1.4;
      const cornerPush = (scale) => {
        const cornerRn = 2 * outRadius / scale;
        return Math.tan(cornerRn * bulgeAmount) / Math.tan(bulgeAmount) / cornerRn;
      };
      let low = Math.max(1, 2 * outRadius * bulgeAmount / 1.45);
      if (low >= MAX_OVERSCAN || cornerPush(MAX_OVERSCAN) > MAX_OVERSCAN * headroom) return MAX_OVERSCAN;
      if (low === 1 && cornerPush(1) <= headroom) return applyOverscanMargin(1 / headroom);
      let high = MAX_OVERSCAN;
      for (let step = 0; step < 32; step += 1) {
        const mid2 = (low + high) / 2;
        if (cornerPush(mid2) > mid2 * headroom) low = mid2;
        else high = mid2;
      }
      return applyOverscanMargin(high);
    };

    // folia/src/components/visualizer/backgrounds/nomand/NomandBackgroundLayer.tsx
    var useShaderDrawn = (shaderRef, shader) => {
      const drawn = useFirstFrameDrawn();
      useEffect(() => {
        if (shader === null) {
          drawn();
          return void 0;
        }
        let frame = 0;
        const look = () => {
          frame = requestAnimationFrame(shaderRef.current?.paperShaderMount ? drawn : look);
        };
        look();
        return () => cancelAnimationFrame(frame);
      }, [shaderRef, shader, drawn]);
    };
    var resolveNomandSourceUrl = (coverUrl, monetBackgroundImage, tuning) => tuning.imageSource === "uploaded-global" ? monetBackgroundImage?.url ?? coverUrl : coverUrl ?? monetBackgroundImage?.url;
    var NomandBackgroundLayer = ({
      coverUrl,
      monetBackgroundImage,
      tuning: tuningOverride,
      theme,
      isDaylight
    }) => {
      const tuning = { ...DEFAULT_NOMAND_BACKGROUND_TUNING, ...tuningOverride };
      const sourceUrl = resolveNomandSourceUrl(coverUrl, monetBackgroundImage, tuning);
      const shaderRef = useRef(null);
      useShaderDrawn(shaderRef, sourceUrl ? `${sourceUrl}:${tuning.effect}` : null);
      if (!sourceUrl) {
        return /* @__PURE__ */ jsx(
          "div",
          {
            className: "absolute inset-0 z-0",
            style: { backgroundColor: theme.backgroundColor }
          }
        );
      }
      const renderShader = () => {
        const commonProps = {
          width: "100%",
          height: "100%",
          ref: shaderRef,
          image: sourceUrl,
          fit: "cover",
          minPixelRatio: 1,
          maxPixelCount: 1920 * 1080,
          webGlContextAttributes: PAPER_SHADER_CONTEXT_ATTRIBUTES,
          style: { width: "100%", height: "100%" }
        };
        switch (tuning.effect) {
          case "fluted-glass":
            return /* @__PURE__ */ jsx(
              FlutedGlass,
              {
                ...commonProps,
                colorBack: theme.backgroundColor,
                colorShadow: theme.secondaryColor,
                colorHighlight: theme.primaryColor,
                shadows: 0.25,
                size: tuning.flutedGlassSize,
                distortion: tuning.flutedGlassDistortion,
                blur: tuning.flutedGlassBlur,
                shape: "lines",
                distortionShape: "prism",
                highlights: 0.1,
                edges: 0.25
              },
              `${sourceUrl}:fluted-glass`
            );
          case "paper-texture":
            return /* @__PURE__ */ jsx(
              PaperTexture,
              {
                ...commonProps,
                ...NOMAND_PAPER_TEXTURE_SHAPE,
                colorFront: theme.accentColor,
                colorBack: theme.backgroundColor,
                contrast: tuning.paperTextureContrast,
                roughness: tuning.paperTextureRoughness,
                fiber: tuning.paperTextureFiber,
                scale: getPaperTextureOverscan(tuning.paperTextureRoughness, tuning.paperTextureFiber)
              },
              `${sourceUrl}:paper-texture`
            );
          case "halftone-dots":
            return /* @__PURE__ */ jsx(
              HalftoneDots,
              {
                ...commonProps,
                colorBack: theme.backgroundColor,
                colorFront: theme.accentColor,
                size: tuning.halftoneDotsSize,
                radius: tuning.halftoneDotsRadius,
                contrast: tuning.halftoneDotsContrast,
                originalColors: tuning.halftoneDotsOriginalColors,
                inverted: resolveHalftoneInversion(
                  tuning.halftoneDotsInverted,
                  tuning.halftoneDotsOriginalColors,
                  isDaylight
                ),
                grid: "hex",
                type: "gooey",
                grainMixer: 0.12,
                grainOverlay: 0.06,
                grainSize: 0.5
              },
              `${sourceUrl}:halftone-dots`
            );
          case "lens-distortion":
            return /* @__PURE__ */ jsx(
              LensDistortion,
              {
                ...commonProps,
                ...NOMAND_LENS_SHAPE,
                spread: tuning.lensDistortionSpread,
                dispersion: tuning.lensDistortionDispersion,
                lensBulge: tuning.lensDistortionBulge,
                scale: getLensDistortionOverscan(tuning.lensDistortionBulge, tuning.lensDistortionSpread)
              },
              `${sourceUrl}:lens-distortion`
            );
          default:
            return /* @__PURE__ */ jsx(
              ImageDithering,
              {
                ...commonProps,
                colorBack: theme.backgroundColor,
                colorFront: theme.accentColor,
                colorHighlight: theme.primaryColor,
                originalColors: tuning.originalColors,
                inverted: resolveDaylightInversion(tuning.inverted, tuning.originalColors, isDaylight),
                type: tuning.ditheringType,
                size: tuning.size,
                colorSteps: tuning.colorSteps
              },
              `${sourceUrl}:dithering`
            );
        }
      };
      return /* @__PURE__ */ jsxs(
        "div",
        {
          className: "absolute inset-0 z-0 overflow-hidden",
          style: { backgroundColor: theme.backgroundColor, pointerEvents: "none" },
          children: [
            renderShader(),
            tuning.overlayEnabled && tuning.overlayOpacity > 0 && /* @__PURE__ */ jsx(
              "div",
              {
                className: "absolute inset-0",
                style: {
                  backgroundColor: theme.backgroundColor,
                  opacity: tuning.overlayOpacity
                }
              }
            )
          ]
        }
      );
    };
    var NomandBackgroundLayer_default = react_shim_default.memo(NomandBackgroundLayer);

    // folia/src/components/visualizer/backgrounds/nomand/NomandBackgroundEffectSettings.tsx
    var EFFECTS = [
      "dithering",
      "fluted-glass",
      "paper-texture",
      "halftone-dots",
      "lens-distortion"
    ];
    var EFFECT_LABEL_KEYS = {
      dithering: "options.nomandBackgroundEffectDithering",
      "fluted-glass": "options.nomandBackgroundEffectFlutedGlass",
      "paper-texture": "options.nomandBackgroundEffectPaperTexture",
      "halftone-dots": "options.nomandBackgroundEffectHalftoneDots",
      "lens-distortion": "options.nomandBackgroundEffectLensDistortion"
    };

    // folia/src/components/visualizer/backgrounds/nomand/entry.tsx
    var SOURCE_LABEL_KEYS2 = {
      "cover-derived": "options.monetBackgroundSourceCover",
      "uploaded-global": "options.monetBackgroundSourceUploaded"
    };
    var fullCover2 = (coverUrl) => coverUrl ? getOriginalCoverUrl(coverUrl) : coverUrl;
    var entry_default4 = defineVisualizerBackground({
      mode: "nomand",
      order: 30,
      labelKey: "options.visualizerBackgroundModeNomand",
      labelFallback: "Nomand",
      // 漫游：像素块
      glyph: /* @__PURE__ */ jsxs(Fragment2, { children: [
        /* @__PURE__ */ jsx("rect", { x: "4", y: "4", width: "6.5", height: "6.5", rx: "0.8" }),
        /* @__PURE__ */ jsx("rect", { x: "13.5", y: "4", width: "6.5", height: "6.5", rx: "0.8", opacity: "0.45" }),
        /* @__PURE__ */ jsx("rect", { x: "4", y: "13.5", width: "6.5", height: "6.5", rx: "0.8", opacity: "0.45" }),
        /* @__PURE__ */ jsx("rect", { x: "13.5", y: "13.5", width: "6.5", height: "6.5", rx: "0.8" })
      ] }),
      command: {
        title: "Background: Nomand",
        description: "Switch background to theme-colored image dithering",
        keywords: ["nomand", "dithering", "dither", "shader background", "\u6F2B\u6E38", "\u50CF\u7D20\u753B", "\u50CF\u7D20\u753B\u80CC\u666F", "\u6296\u52A8\u80CC\u666F", "\u7F51\u70B9\u80CC\u666F", "\u4E3B\u9898\u8272\u80CC\u666F"]
      },
      // The shader draws one image and cannot blend to another, so a new song's image comes as a new copy;
      // the copy on screen was already rebuilt for every new image (its elements are keyed by it).
      song: ({ config, coverUrl }) => [
        resolveNomandSourceUrl(fullCover2(coverUrl), config?.customImage, { ...DEFAULT_NOMAND_BACKGROUND_TUNING, ...config?.nomand?.tuning }) ?? null
      ],
      render: ({ config, coverUrl, theme, isDaylight }) => /* @__PURE__ */ jsx(
        NomandBackgroundLayer_default,
        {
          coverUrl: fullCover2(coverUrl),
          monetBackgroundImage: config?.customImage,
          tuning: config?.nomand?.tuning,
          theme,
          isDaylight
        }
      ),
      renderSettingsPanel: ({ config, actions, ...props }) => /* @__PURE__ */ jsx(
        settings_card_default,
        {
          ...props,
          tuning: config?.nomand?.tuning ?? DEFAULT_NOMAND_BACKGROUND_TUNING,
          onTuningChange: actions?.nomand?.onTuningChange,
          monetBackgroundImage: config?.customImage,
          onUploadMonetBackgroundImage: actions?.customImage?.onUpload,
          onClearMonetBackgroundImage: actions?.customImage?.onClear,
          isLoadingMonetBackgroundImage: actions?.customImage?.isLoading
        }
      ),
      renderQuickControls: ({ config, actions, t }) => {
        const tuning = config?.nomand?.tuning ?? DEFAULT_NOMAND_BACKGROUND_TUNING;
        const change = (patch) => actions?.nomand?.onTuningChange?.(patch);
        const source = tuning.imageSource;
        const sourceLabel = t(SOURCE_LABEL_KEYS2[source]);
        const hasImage = Boolean(config?.customImage);
        const effectLabel = t(EFFECT_LABEL_KEYS[tuning.effect]);
        return /* @__PURE__ */ jsxs(Fragment2, { children: [
          /* @__PURE__ */ jsx(
            QuickControlChip,
            {
              label: sourceLabel,
              title: `${t("options.nomandBackgroundSource")}: ${sourceLabel}`,
              disabled: !hasImage && source === "cover-derived",
              onClick: () => change({ imageSource: hasImage && source === "cover-derived" ? "uploaded-global" : "cover-derived" })
            }
          ),
          /* @__PURE__ */ jsx(
            QuickControlChip,
            {
              label: effectLabel,
              title: `${t("options.nomandBackgroundEffect")}: ${effectLabel}`,
              onClick: () => change({ effect: cycleValue(EFFECTS, tuning.effect) })
            }
          ),
          /* @__PURE__ */ jsx(
            QuickControlToggle,
            {
              active: tuning.overlayEnabled,
              label: t("options.nomandBackgroundOverlay"),
              onToggle: () => change({ overlayEnabled: !tuning.overlayEnabled }),
              children: /* @__PURE__ */ jsx(Layers, { size: 14 })
            }
          )
        ] });
      },
      resetSettings: (actions) => actions?.nomand?.onResetTuning?.()
    });

    // folia/src/components/visualizer/backgrounds/sora/entry.tsx
    init_types();

    // folia/src/components/visualizer/backgrounds/sora/SoraBackground.tsx
    init_react_shim();

    // src/folia-adapters/vendor/twgl/dist/7.x/twgl-full.module.js
    var VecType = Float32Array;
    function create$1(x, y, z) {
      const dst = new VecType(3);
      if (x) {
        dst[0] = x;
      }
      if (y) {
        dst[1] = y;
      }
      if (z) {
        dst[2] = z;
      }
      return dst;
    }
    function add(a, b, dst) {
      dst = dst || new VecType(3);
      dst[0] = a[0] + b[0];
      dst[1] = a[1] + b[1];
      dst[2] = a[2] + b[2];
      return dst;
    }
    function multiply$1(a, b, dst) {
      dst = dst || new VecType(3);
      dst[0] = a[0] * b[0];
      dst[1] = a[1] * b[1];
      dst[2] = a[2] * b[2];
      return dst;
    }
    var MatType = Float32Array;
    function identity(dst) {
      dst = dst || new MatType(16);
      dst[0] = 1;
      dst[1] = 0;
      dst[2] = 0;
      dst[3] = 0;
      dst[4] = 0;
      dst[5] = 1;
      dst[6] = 0;
      dst[7] = 0;
      dst[8] = 0;
      dst[9] = 0;
      dst[10] = 1;
      dst[11] = 0;
      dst[12] = 0;
      dst[13] = 0;
      dst[14] = 0;
      dst[15] = 1;
      return dst;
    }
    function inverse(m, dst) {
      dst = dst || new MatType(16);
      const m00 = m[0 * 4 + 0];
      const m01 = m[0 * 4 + 1];
      const m02 = m[0 * 4 + 2];
      const m03 = m[0 * 4 + 3];
      const m10 = m[1 * 4 + 0];
      const m11 = m[1 * 4 + 1];
      const m12 = m[1 * 4 + 2];
      const m13 = m[1 * 4 + 3];
      const m20 = m[2 * 4 + 0];
      const m21 = m[2 * 4 + 1];
      const m22 = m[2 * 4 + 2];
      const m23 = m[2 * 4 + 3];
      const m30 = m[3 * 4 + 0];
      const m31 = m[3 * 4 + 1];
      const m32 = m[3 * 4 + 2];
      const m33 = m[3 * 4 + 3];
      const tmp_0 = m22 * m33;
      const tmp_1 = m32 * m23;
      const tmp_2 = m12 * m33;
      const tmp_3 = m32 * m13;
      const tmp_4 = m12 * m23;
      const tmp_5 = m22 * m13;
      const tmp_6 = m02 * m33;
      const tmp_7 = m32 * m03;
      const tmp_8 = m02 * m23;
      const tmp_9 = m22 * m03;
      const tmp_10 = m02 * m13;
      const tmp_11 = m12 * m03;
      const tmp_12 = m20 * m31;
      const tmp_13 = m30 * m21;
      const tmp_14 = m10 * m31;
      const tmp_15 = m30 * m11;
      const tmp_16 = m10 * m21;
      const tmp_17 = m20 * m11;
      const tmp_18 = m00 * m31;
      const tmp_19 = m30 * m01;
      const tmp_20 = m00 * m21;
      const tmp_21 = m20 * m01;
      const tmp_22 = m00 * m11;
      const tmp_23 = m10 * m01;
      const t0 = tmp_0 * m11 + tmp_3 * m21 + tmp_4 * m31 - (tmp_1 * m11 + tmp_2 * m21 + tmp_5 * m31);
      const t1 = tmp_1 * m01 + tmp_6 * m21 + tmp_9 * m31 - (tmp_0 * m01 + tmp_7 * m21 + tmp_8 * m31);
      const t2 = tmp_2 * m01 + tmp_7 * m11 + tmp_10 * m31 - (tmp_3 * m01 + tmp_6 * m11 + tmp_11 * m31);
      const t3 = tmp_5 * m01 + tmp_8 * m11 + tmp_11 * m21 - (tmp_4 * m01 + tmp_9 * m11 + tmp_10 * m21);
      const d = 1 / (m00 * t0 + m10 * t1 + m20 * t2 + m30 * t3);
      dst[0] = d * t0;
      dst[1] = d * t1;
      dst[2] = d * t2;
      dst[3] = d * t3;
      dst[4] = d * (tmp_1 * m10 + tmp_2 * m20 + tmp_5 * m30 - (tmp_0 * m10 + tmp_3 * m20 + tmp_4 * m30));
      dst[5] = d * (tmp_0 * m00 + tmp_7 * m20 + tmp_8 * m30 - (tmp_1 * m00 + tmp_6 * m20 + tmp_9 * m30));
      dst[6] = d * (tmp_3 * m00 + tmp_6 * m10 + tmp_11 * m30 - (tmp_2 * m00 + tmp_7 * m10 + tmp_10 * m30));
      dst[7] = d * (tmp_4 * m00 + tmp_9 * m10 + tmp_10 * m20 - (tmp_5 * m00 + tmp_8 * m10 + tmp_11 * m20));
      dst[8] = d * (tmp_12 * m13 + tmp_15 * m23 + tmp_16 * m33 - (tmp_13 * m13 + tmp_14 * m23 + tmp_17 * m33));
      dst[9] = d * (tmp_13 * m03 + tmp_18 * m23 + tmp_21 * m33 - (tmp_12 * m03 + tmp_19 * m23 + tmp_20 * m33));
      dst[10] = d * (tmp_14 * m03 + tmp_19 * m13 + tmp_22 * m33 - (tmp_15 * m03 + tmp_18 * m13 + tmp_23 * m33));
      dst[11] = d * (tmp_17 * m03 + tmp_20 * m13 + tmp_23 * m23 - (tmp_16 * m03 + tmp_21 * m13 + tmp_22 * m23));
      dst[12] = d * (tmp_14 * m22 + tmp_17 * m32 + tmp_13 * m12 - (tmp_16 * m32 + tmp_12 * m12 + tmp_15 * m22));
      dst[13] = d * (tmp_20 * m32 + tmp_12 * m02 + tmp_19 * m22 - (tmp_18 * m22 + tmp_21 * m32 + tmp_13 * m02));
      dst[14] = d * (tmp_18 * m12 + tmp_23 * m32 + tmp_15 * m02 - (tmp_22 * m32 + tmp_14 * m02 + tmp_19 * m12));
      dst[15] = d * (tmp_22 * m22 + tmp_16 * m02 + tmp_21 * m12 - (tmp_20 * m12 + tmp_23 * m22 + tmp_17 * m02));
      return dst;
    }
    function transformPoint(m, v, dst) {
      dst = dst || create$1();
      const v0 = v[0];
      const v1 = v[1];
      const v2 = v[2];
      const d = v0 * m[0 * 4 + 3] + v1 * m[1 * 4 + 3] + v2 * m[2 * 4 + 3] + m[3 * 4 + 3];
      dst[0] = (v0 * m[0 * 4 + 0] + v1 * m[1 * 4 + 0] + v2 * m[2 * 4 + 0] + m[3 * 4 + 0]) / d;
      dst[1] = (v0 * m[0 * 4 + 1] + v1 * m[1 * 4 + 1] + v2 * m[2 * 4 + 1] + m[3 * 4 + 1]) / d;
      dst[2] = (v0 * m[0 * 4 + 2] + v1 * m[1 * 4 + 2] + v2 * m[2 * 4 + 2] + m[3 * 4 + 2]) / d;
      return dst;
    }
    function transformDirection(m, v, dst) {
      dst = dst || create$1();
      const v0 = v[0];
      const v1 = v[1];
      const v2 = v[2];
      dst[0] = v0 * m[0 * 4 + 0] + v1 * m[1 * 4 + 0] + v2 * m[2 * 4 + 0];
      dst[1] = v0 * m[0 * 4 + 1] + v1 * m[1 * 4 + 1] + v2 * m[2 * 4 + 1];
      dst[2] = v0 * m[0 * 4 + 2] + v1 * m[1 * 4 + 2] + v2 * m[2 * 4 + 2];
      return dst;
    }
    var BYTE$2 = 5120;
    var UNSIGNED_BYTE$3 = 5121;
    var SHORT$2 = 5122;
    var UNSIGNED_SHORT$3 = 5123;
    var INT$3 = 5124;
    var UNSIGNED_INT$3 = 5125;
    var FLOAT$3 = 5126;
    var UNSIGNED_SHORT_4_4_4_4$1 = 32819;
    var UNSIGNED_SHORT_5_5_5_1$1 = 32820;
    var UNSIGNED_SHORT_5_6_5$1 = 33635;
    var HALF_FLOAT$1 = 5131;
    var UNSIGNED_INT_2_10_10_10_REV$1 = 33640;
    var UNSIGNED_INT_10F_11F_11F_REV$1 = 35899;
    var UNSIGNED_INT_5_9_9_9_REV$1 = 35902;
    var FLOAT_32_UNSIGNED_INT_24_8_REV$1 = 36269;
    var UNSIGNED_INT_24_8$1 = 34042;
    var glTypeToTypedArray = {};
    {
      const tt = glTypeToTypedArray;
      tt[BYTE$2] = Int8Array;
      tt[UNSIGNED_BYTE$3] = Uint8Array;
      tt[SHORT$2] = Int16Array;
      tt[UNSIGNED_SHORT$3] = Uint16Array;
      tt[INT$3] = Int32Array;
      tt[UNSIGNED_INT$3] = Uint32Array;
      tt[FLOAT$3] = Float32Array;
      tt[UNSIGNED_SHORT_4_4_4_4$1] = Uint16Array;
      tt[UNSIGNED_SHORT_5_5_5_1$1] = Uint16Array;
      tt[UNSIGNED_SHORT_5_6_5$1] = Uint16Array;
      tt[HALF_FLOAT$1] = Uint16Array;
      tt[UNSIGNED_INT_2_10_10_10_REV$1] = Uint32Array;
      tt[UNSIGNED_INT_10F_11F_11F_REV$1] = Uint32Array;
      tt[UNSIGNED_INT_5_9_9_9_REV$1] = Uint32Array;
      tt[FLOAT_32_UNSIGNED_INT_24_8_REV$1] = Uint32Array;
      tt[UNSIGNED_INT_24_8$1] = Uint32Array;
    }
    function getGLTypeForTypedArray(typedArray) {
      if (typedArray instanceof Int8Array) {
        return BYTE$2;
      }
      if (typedArray instanceof Uint8Array) {
        return UNSIGNED_BYTE$3;
      }
      if (typedArray instanceof Uint8ClampedArray) {
        return UNSIGNED_BYTE$3;
      }
      if (typedArray instanceof Int16Array) {
        return SHORT$2;
      }
      if (typedArray instanceof Uint16Array) {
        return UNSIGNED_SHORT$3;
      }
      if (typedArray instanceof Int32Array) {
        return INT$3;
      }
      if (typedArray instanceof Uint32Array) {
        return UNSIGNED_INT$3;
      }
      if (typedArray instanceof Float32Array) {
        return FLOAT$3;
      }
      throw new Error("unsupported typed array type");
    }
    function getGLTypeForTypedArrayType(typedArrayType) {
      if (typedArrayType === Int8Array) {
        return BYTE$2;
      }
      if (typedArrayType === Uint8Array) {
        return UNSIGNED_BYTE$3;
      }
      if (typedArrayType === Uint8ClampedArray) {
        return UNSIGNED_BYTE$3;
      }
      if (typedArrayType === Int16Array) {
        return SHORT$2;
      }
      if (typedArrayType === Uint16Array) {
        return UNSIGNED_SHORT$3;
      }
      if (typedArrayType === Int32Array) {
        return INT$3;
      }
      if (typedArrayType === Uint32Array) {
        return UNSIGNED_INT$3;
      }
      if (typedArrayType === Float32Array) {
        return FLOAT$3;
      }
      throw new Error("unsupported typed array type");
    }
    function getTypedArrayTypeForGLType(type) {
      const CTOR = glTypeToTypedArray[type];
      if (!CTOR) {
        throw new Error("unknown gl type");
      }
      return CTOR;
    }
    var isArrayBuffer$1 = typeof SharedArrayBuffer !== "undefined" ? function isArrayBufferOrSharedArrayBuffer(a) {
      return a && a.buffer && (a.buffer instanceof ArrayBuffer || a.buffer instanceof SharedArrayBuffer);
    } : function isArrayBuffer(a) {
      return a && a.buffer && a.buffer instanceof ArrayBuffer;
    };
    function error$1(...args) {
      console.error(...args);
    }
    function warn$1(...args) {
      console.warn(...args);
    }
    var isTypeWeakMaps = /* @__PURE__ */ new Map();
    function isType(object, type) {
      if (!object || typeof object !== "object") {
        return false;
      }
      let weakMap = isTypeWeakMaps.get(type);
      if (!weakMap) {
        weakMap = /* @__PURE__ */ new WeakMap();
        isTypeWeakMaps.set(type, weakMap);
      }
      let isOfType = weakMap.get(object);
      if (isOfType === void 0) {
        const s = Object.prototype.toString.call(object);
        isOfType = s.substring(8, s.length - 1) === type;
        weakMap.set(object, isOfType);
      }
      return isOfType;
    }
    function isBuffer(gl, t) {
      return typeof WebGLBuffer !== "undefined" && isType(t, "WebGLBuffer");
    }
    function isTexture(gl, t) {
      return typeof WebGLTexture !== "undefined" && isType(t, "WebGLTexture");
    }
    var STATIC_DRAW = 35044;
    var ARRAY_BUFFER$1 = 34962;
    var ELEMENT_ARRAY_BUFFER$2 = 34963;
    var BUFFER_SIZE = 34660;
    var BYTE$1 = 5120;
    var UNSIGNED_BYTE$2 = 5121;
    var SHORT$1 = 5122;
    var UNSIGNED_SHORT$2 = 5123;
    var INT$2 = 5124;
    var UNSIGNED_INT$2 = 5125;
    var FLOAT$2 = 5126;
    var defaults$2 = {
      attribPrefix: ""
    };
    function setBufferFromTypedArray(gl, type, buffer, array, drawType) {
      gl.bindBuffer(type, buffer);
      gl.bufferData(type, array, drawType || STATIC_DRAW);
    }
    function createBufferFromTypedArray(gl, typedArray, type, drawType) {
      if (isBuffer(gl, typedArray)) {
        return typedArray;
      }
      type = type || ARRAY_BUFFER$1;
      const buffer = gl.createBuffer();
      setBufferFromTypedArray(gl, type, buffer, typedArray, drawType);
      return buffer;
    }
    function isIndices(name) {
      return name === "indices";
    }
    function getNormalizationForTypedArrayType(typedArrayType) {
      if (typedArrayType === Int8Array) {
        return true;
      }
      if (typedArrayType === Uint8Array) {
        return true;
      }
      return false;
    }
    function getArray$1(array) {
      return array.length ? array : array.data;
    }
    var texcoordRE = /coord|texture/i;
    var colorRE = /color|colour/i;
    function guessNumComponentsFromName(name, length2) {
      let numComponents;
      if (texcoordRE.test(name)) {
        numComponents = 2;
      } else if (colorRE.test(name)) {
        numComponents = 4;
      } else {
        numComponents = 3;
      }
      if (length2 % numComponents > 0) {
        throw new Error(`Can not guess numComponents for attribute '${name}'. Tried ${numComponents} but ${length2} values is not evenly divisible by ${numComponents}. You should specify it.`);
      }
      return numComponents;
    }
    function getNumComponents$1(array, arrayName, numValues) {
      return array.numComponents || array.size || guessNumComponentsFromName(arrayName, numValues || getArray$1(array).length);
    }
    function makeTypedArray(array, name) {
      if (isArrayBuffer$1(array)) {
        return array;
      }
      if (isArrayBuffer$1(array.data)) {
        return array.data;
      }
      if (Array.isArray(array)) {
        array = {
          data: array
        };
      }
      let Type = array.type ? typedArrayTypeFromGLTypeOrTypedArrayCtor(array.type) : void 0;
      if (!Type) {
        if (isIndices(name)) {
          Type = Uint16Array;
        } else {
          Type = Float32Array;
        }
      }
      return new Type(array.data);
    }
    function glTypeFromGLTypeOrTypedArrayType(glTypeOrTypedArrayCtor) {
      return typeof glTypeOrTypedArrayCtor === "number" ? glTypeOrTypedArrayCtor : glTypeOrTypedArrayCtor ? getGLTypeForTypedArrayType(glTypeOrTypedArrayCtor) : FLOAT$2;
    }
    function typedArrayTypeFromGLTypeOrTypedArrayCtor(glTypeOrTypedArrayCtor) {
      return typeof glTypeOrTypedArrayCtor === "number" ? getTypedArrayTypeForGLType(glTypeOrTypedArrayCtor) : glTypeOrTypedArrayCtor || Float32Array;
    }
    function attribBufferFromBuffer(gl, array) {
      return {
        buffer: array.buffer,
        numValues: 2 * 3 * 4,
        // safely divided by 2, 3, 4
        type: glTypeFromGLTypeOrTypedArrayType(array.type),
        arrayType: typedArrayTypeFromGLTypeOrTypedArrayCtor(array.type)
      };
    }
    function attribBufferFromSize(gl, array) {
      const numValues = array.data || array;
      const arrayType = typedArrayTypeFromGLTypeOrTypedArrayCtor(array.type);
      const numBytes = numValues * arrayType.BYTES_PER_ELEMENT;
      const buffer = gl.createBuffer();
      gl.bindBuffer(ARRAY_BUFFER$1, buffer);
      gl.bufferData(ARRAY_BUFFER$1, numBytes, array.drawType || STATIC_DRAW);
      return {
        buffer,
        numValues,
        type: getGLTypeForTypedArrayType(arrayType),
        arrayType
      };
    }
    function attribBufferFromArrayLike(gl, array, arrayName) {
      const typedArray = makeTypedArray(array, arrayName);
      return {
        arrayType: typedArray.constructor,
        buffer: createBufferFromTypedArray(gl, typedArray, void 0, array.drawType),
        type: getGLTypeForTypedArray(typedArray),
        numValues: 0
      };
    }
    function createAttribsFromArrays(gl, arrays) {
      const attribs = {};
      Object.keys(arrays).forEach(function(arrayName) {
        if (!isIndices(arrayName)) {
          const array = arrays[arrayName];
          const attribName = array.attrib || array.name || array.attribName || defaults$2.attribPrefix + arrayName;
          if (array.value) {
            if (!Array.isArray(array.value) && !isArrayBuffer$1(array.value)) {
              throw new Error("array.value is not array or typedarray");
            }
            attribs[attribName] = {
              value: array.value
            };
          } else {
            let fn;
            if (array.buffer && array.buffer instanceof WebGLBuffer) {
              fn = attribBufferFromBuffer;
            } else if (typeof array === "number" || typeof array.data === "number") {
              fn = attribBufferFromSize;
            } else {
              fn = attribBufferFromArrayLike;
            }
            const { buffer, type, numValues, arrayType } = fn(gl, array, arrayName);
            const normalization = array.normalize !== void 0 ? array.normalize : getNormalizationForTypedArrayType(arrayType);
            const numComponents = getNumComponents$1(array, arrayName, numValues);
            attribs[attribName] = {
              buffer,
              numComponents,
              type,
              normalize: normalization,
              stride: array.stride || 0,
              offset: array.offset || 0,
              divisor: array.divisor === void 0 ? void 0 : array.divisor,
              drawType: array.drawType
            };
          }
        }
      });
      gl.bindBuffer(ARRAY_BUFFER$1, null);
      return attribs;
    }
    function getBytesPerValueForGLType(gl, type) {
      if (type === BYTE$1) return 1;
      if (type === UNSIGNED_BYTE$2) return 1;
      if (type === SHORT$1) return 2;
      if (type === UNSIGNED_SHORT$2) return 2;
      if (type === INT$2) return 4;
      if (type === UNSIGNED_INT$2) return 4;
      if (type === FLOAT$2) return 4;
      return 0;
    }
    var positionKeys = ["position", "positions", "a_position"];
    function getNumElementsFromNonIndexedArrays(arrays) {
      let key;
      let ii;
      for (ii = 0; ii < positionKeys.length; ++ii) {
        key = positionKeys[ii];
        if (key in arrays) {
          break;
        }
      }
      if (ii === positionKeys.length) {
        key = Object.keys(arrays)[0];
      }
      const array = arrays[key];
      const length2 = getArray$1(array).length;
      if (length2 === void 0) {
        return 1;
      }
      const numComponents = getNumComponents$1(array, key);
      const numElements = length2 / numComponents;
      if (length2 % numComponents > 0) {
        throw new Error(`numComponents ${numComponents} not correct for length ${length2}`);
      }
      return numElements;
    }
    function getNumElementsFromAttributes(gl, attribs) {
      let key;
      let ii;
      for (ii = 0; ii < positionKeys.length; ++ii) {
        key = positionKeys[ii];
        if (key in attribs) {
          break;
        }
        key = defaults$2.attribPrefix + key;
        if (key in attribs) {
          break;
        }
      }
      if (ii === positionKeys.length) {
        key = Object.keys(attribs)[0];
      }
      const attrib = attribs[key];
      if (!attrib.buffer) {
        return 1;
      }
      gl.bindBuffer(ARRAY_BUFFER$1, attrib.buffer);
      const numBytes = gl.getBufferParameter(ARRAY_BUFFER$1, BUFFER_SIZE);
      gl.bindBuffer(ARRAY_BUFFER$1, null);
      const bytesPerValue = getBytesPerValueForGLType(gl, attrib.type);
      const totalElements = numBytes / bytesPerValue;
      const numComponents = attrib.numComponents || attrib.size;
      const numElements = totalElements / numComponents;
      if (numElements % 1 !== 0) {
        throw new Error(`numComponents ${numComponents} not correct for length ${length}`);
      }
      return numElements;
    }
    function createBufferInfoFromArrays(gl, arrays, srcBufferInfo) {
      const newAttribs = createAttribsFromArrays(gl, arrays);
      const bufferInfo = Object.assign({}, srcBufferInfo ? srcBufferInfo : {});
      bufferInfo.attribs = Object.assign({}, srcBufferInfo ? srcBufferInfo.attribs : {}, newAttribs);
      const indices = arrays.indices;
      if (indices) {
        const newIndices = makeTypedArray(indices, "indices");
        bufferInfo.indices = createBufferFromTypedArray(gl, newIndices, ELEMENT_ARRAY_BUFFER$2);
        bufferInfo.numElements = newIndices.length;
        bufferInfo.elementType = getGLTypeForTypedArray(newIndices);
      } else if (!bufferInfo.numElements) {
        bufferInfo.numElements = getNumElementsFromAttributes(gl, bufferInfo.attribs);
      }
      return bufferInfo;
    }
    function createBufferFromArray(gl, array, arrayName) {
      const type = arrayName === "indices" ? ELEMENT_ARRAY_BUFFER$2 : ARRAY_BUFFER$1;
      const typedArray = makeTypedArray(array, arrayName);
      return createBufferFromTypedArray(gl, typedArray, type);
    }
    function createBuffersFromArrays(gl, arrays) {
      const buffers = {};
      Object.keys(arrays).forEach(function(key) {
        buffers[key] = createBufferFromArray(gl, arrays[key], key);
      });
      if (arrays.indices) {
        buffers.numElements = arrays.indices.length;
        buffers.elementType = getGLTypeForTypedArray(makeTypedArray(arrays.indices));
      } else {
        buffers.numElements = getNumElementsFromNonIndexedArrays(arrays);
      }
      return buffers;
    }
    function augmentTypedArray(typedArray, numComponents) {
      let cursor = 0;
      typedArray.push = function() {
        for (let ii = 0; ii < arguments.length; ++ii) {
          const value = arguments[ii];
          if (value instanceof Array || isArrayBuffer$1(value)) {
            for (let jj = 0; jj < value.length; ++jj) {
              typedArray[cursor++] = value[jj];
            }
          } else {
            typedArray[cursor++] = value;
          }
        }
      };
      typedArray.reset = function(opt_index) {
        cursor = opt_index || 0;
      };
      typedArray.numComponents = numComponents;
      Object.defineProperty(typedArray, "numElements", {
        get: function() {
          return this.length / this.numComponents | 0;
        }
      });
      return typedArray;
    }
    function createAugmentedTypedArray(numComponents, numElements, opt_type) {
      const Type = opt_type || Float32Array;
      return augmentTypedArray(new Type(numComponents * numElements), numComponents);
    }
    function applyFuncToV3Array(array, matrix, fn) {
      const len = array.length;
      const tmp = new Float32Array(3);
      for (let ii = 0; ii < len; ii += 3) {
        fn(matrix, [array[ii], array[ii + 1], array[ii + 2]], tmp);
        array[ii] = tmp[0];
        array[ii + 1] = tmp[1];
        array[ii + 2] = tmp[2];
      }
    }
    function transformNormal(mi, v, dst) {
      dst = dst || create$1();
      const v0 = v[0];
      const v1 = v[1];
      const v2 = v[2];
      dst[0] = v0 * mi[0 * 4 + 0] + v1 * mi[0 * 4 + 1] + v2 * mi[0 * 4 + 2];
      dst[1] = v0 * mi[1 * 4 + 0] + v1 * mi[1 * 4 + 1] + v2 * mi[1 * 4 + 2];
      dst[2] = v0 * mi[2 * 4 + 0] + v1 * mi[2 * 4 + 1] + v2 * mi[2 * 4 + 2];
      return dst;
    }
    function reorientDirections(array, matrix) {
      applyFuncToV3Array(array, matrix, transformDirection);
      return array;
    }
    function reorientNormals(array, matrix) {
      applyFuncToV3Array(array, inverse(matrix), transformNormal);
      return array;
    }
    function reorientPositions(array, matrix) {
      applyFuncToV3Array(array, matrix, transformPoint);
      return array;
    }
    function reorientVertices(arrays, matrix) {
      Object.keys(arrays).forEach(function(name) {
        const array = arrays[name];
        if (name.indexOf("pos") >= 0) {
          reorientPositions(array, matrix);
        } else if (name.indexOf("tan") >= 0 || name.indexOf("binorm") >= 0) {
          reorientDirections(array, matrix);
        } else if (name.indexOf("norm") >= 0) {
          reorientNormals(array, matrix);
        }
      });
      return arrays;
    }
    function createXYQuadVertices(size, xOffset, yOffset) {
      size = size || 2;
      xOffset = xOffset || 0;
      yOffset = yOffset || 0;
      size *= 0.5;
      return {
        position: {
          numComponents: 2,
          data: [
            xOffset + -1 * size,
            yOffset + -1 * size,
            xOffset + 1 * size,
            yOffset + -1 * size,
            xOffset + -1 * size,
            yOffset + 1 * size,
            xOffset + 1 * size,
            yOffset + 1 * size
          ]
        },
        normal: [
          0,
          0,
          1,
          0,
          0,
          1,
          0,
          0,
          1,
          0,
          0,
          1
        ],
        texcoord: [
          0,
          0,
          1,
          0,
          0,
          1,
          1,
          1
        ],
        indices: [0, 1, 2, 2, 1, 3]
      };
    }
    function createPlaneVertices(width, depth, subdivisionsWidth, subdivisionsDepth, matrix) {
      width = width || 1;
      depth = depth || 1;
      subdivisionsWidth = subdivisionsWidth || 1;
      subdivisionsDepth = subdivisionsDepth || 1;
      matrix = matrix || identity();
      const numVertices = (subdivisionsWidth + 1) * (subdivisionsDepth + 1);
      const positions = createAugmentedTypedArray(3, numVertices);
      const normals = createAugmentedTypedArray(3, numVertices);
      const texcoords = createAugmentedTypedArray(2, numVertices);
      for (let z = 0; z <= subdivisionsDepth; z++) {
        for (let x = 0; x <= subdivisionsWidth; x++) {
          const u = x / subdivisionsWidth;
          const v = z / subdivisionsDepth;
          positions.push(
            width * u - width * 0.5,
            0,
            depth * v - depth * 0.5
          );
          normals.push(0, 1, 0);
          texcoords.push(u, v);
        }
      }
      const numVertsAcross = subdivisionsWidth + 1;
      const indices = createAugmentedTypedArray(
        3,
        subdivisionsWidth * subdivisionsDepth * 2,
        Uint16Array
      );
      for (let z = 0; z < subdivisionsDepth; z++) {
        for (let x = 0; x < subdivisionsWidth; x++) {
          indices.push(
            (z + 0) * numVertsAcross + x,
            (z + 1) * numVertsAcross + x,
            (z + 0) * numVertsAcross + x + 1
          );
          indices.push(
            (z + 1) * numVertsAcross + x,
            (z + 1) * numVertsAcross + x + 1,
            (z + 0) * numVertsAcross + x + 1
          );
        }
      }
      const arrays = reorientVertices({
        position: positions,
        normal: normals,
        texcoord: texcoords,
        indices
      }, matrix);
      return arrays;
    }
    function createSphereVertices(radius, subdivisionsAxis, subdivisionsHeight, opt_startLatitudeInRadians, opt_endLatitudeInRadians, opt_startLongitudeInRadians, opt_endLongitudeInRadians) {
      if (subdivisionsAxis <= 0 || subdivisionsHeight <= 0) {
        throw new Error("subdivisionAxis and subdivisionHeight must be > 0");
      }
      opt_startLatitudeInRadians = opt_startLatitudeInRadians || 0;
      opt_endLatitudeInRadians = opt_endLatitudeInRadians || Math.PI;
      opt_startLongitudeInRadians = opt_startLongitudeInRadians || 0;
      opt_endLongitudeInRadians = opt_endLongitudeInRadians || Math.PI * 2;
      const latRange = opt_endLatitudeInRadians - opt_startLatitudeInRadians;
      const longRange = opt_endLongitudeInRadians - opt_startLongitudeInRadians;
      const numVertices = (subdivisionsAxis + 1) * (subdivisionsHeight + 1);
      const positions = createAugmentedTypedArray(3, numVertices);
      const normals = createAugmentedTypedArray(3, numVertices);
      const texcoords = createAugmentedTypedArray(2, numVertices);
      for (let y = 0; y <= subdivisionsHeight; y++) {
        for (let x = 0; x <= subdivisionsAxis; x++) {
          const u = x / subdivisionsAxis;
          const v = y / subdivisionsHeight;
          const theta = longRange * u + opt_startLongitudeInRadians;
          const phi = latRange * v + opt_startLatitudeInRadians;
          const sinTheta = Math.sin(theta);
          const cosTheta = Math.cos(theta);
          const sinPhi = Math.sin(phi);
          const cosPhi = Math.cos(phi);
          const ux = cosTheta * sinPhi;
          const uy = cosPhi;
          const uz = sinTheta * sinPhi;
          positions.push(radius * ux, radius * uy, radius * uz);
          normals.push(ux, uy, uz);
          texcoords.push(1 - u, v);
        }
      }
      const numVertsAround = subdivisionsAxis + 1;
      const indices = createAugmentedTypedArray(3, subdivisionsAxis * subdivisionsHeight * 2, Uint16Array);
      for (let x = 0; x < subdivisionsAxis; x++) {
        for (let y = 0; y < subdivisionsHeight; y++) {
          indices.push(
            (y + 0) * numVertsAround + x,
            (y + 0) * numVertsAround + x + 1,
            (y + 1) * numVertsAround + x
          );
          indices.push(
            (y + 1) * numVertsAround + x,
            (y + 0) * numVertsAround + x + 1,
            (y + 1) * numVertsAround + x + 1
          );
        }
      }
      return {
        position: positions,
        normal: normals,
        texcoord: texcoords,
        indices
      };
    }
    var CUBE_FACE_INDICES = [
      [3, 7, 5, 1],
      // right
      [6, 2, 0, 4],
      // left
      [6, 7, 3, 2],
      // ??
      [0, 1, 5, 4],
      // ??
      [7, 6, 4, 5],
      // front
      [2, 3, 1, 0]
      // back
    ];
    function createCubeVertices(size) {
      size = size || 1;
      const k = size / 2;
      const cornerVertices = [
        [-k, -k, -k],
        [+k, -k, -k],
        [-k, +k, -k],
        [+k, +k, -k],
        [-k, -k, +k],
        [+k, -k, +k],
        [-k, +k, +k],
        [+k, +k, +k]
      ];
      const faceNormals = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];
      const uvCoords = [
        [1, 0],
        [0, 0],
        [0, 1],
        [1, 1]
      ];
      const numVertices = 6 * 4;
      const positions = createAugmentedTypedArray(3, numVertices);
      const normals = createAugmentedTypedArray(3, numVertices);
      const texcoords = createAugmentedTypedArray(2, numVertices);
      const indices = createAugmentedTypedArray(3, 6 * 2, Uint16Array);
      for (let f = 0; f < 6; ++f) {
        const faceIndices = CUBE_FACE_INDICES[f];
        for (let v = 0; v < 4; ++v) {
          const position2 = cornerVertices[faceIndices[v]];
          const normal = faceNormals[f];
          const uv = uvCoords[v];
          positions.push(position2);
          normals.push(normal);
          texcoords.push(uv);
        }
        const offset = 4 * f;
        indices.push(offset + 0, offset + 1, offset + 2);
        indices.push(offset + 0, offset + 2, offset + 3);
      }
      return {
        position: positions,
        normal: normals,
        texcoord: texcoords,
        indices
      };
    }
    function createTruncatedConeVertices(bottomRadius, topRadius, height, radialSubdivisions, verticalSubdivisions, opt_topCap, opt_bottomCap) {
      if (radialSubdivisions < 3) {
        throw new Error("radialSubdivisions must be 3 or greater");
      }
      if (verticalSubdivisions < 1) {
        throw new Error("verticalSubdivisions must be 1 or greater");
      }
      const topCap = opt_topCap === void 0 ? true : opt_topCap;
      const bottomCap = opt_bottomCap === void 0 ? true : opt_bottomCap;
      const extra = (topCap ? 2 : 0) + (bottomCap ? 2 : 0);
      const numVertices = (radialSubdivisions + 1) * (verticalSubdivisions + 1 + extra);
      const positions = createAugmentedTypedArray(3, numVertices);
      const normals = createAugmentedTypedArray(3, numVertices);
      const texcoords = createAugmentedTypedArray(2, numVertices);
      const indices = createAugmentedTypedArray(3, radialSubdivisions * (verticalSubdivisions + extra / 2) * 2, Uint16Array);
      const vertsAroundEdge = radialSubdivisions + 1;
      const slant = Math.atan2(bottomRadius - topRadius, height);
      const cosSlant = Math.cos(slant);
      const sinSlant = Math.sin(slant);
      const start = topCap ? -2 : 0;
      const end = verticalSubdivisions + (bottomCap ? 2 : 0);
      for (let yy = start; yy <= end; ++yy) {
        let v = yy / verticalSubdivisions;
        let y = height * v;
        let ringRadius;
        if (yy < 0) {
          y = 0;
          v = 1;
          ringRadius = bottomRadius;
        } else if (yy > verticalSubdivisions) {
          y = height;
          v = 1;
          ringRadius = topRadius;
        } else {
          ringRadius = bottomRadius + (topRadius - bottomRadius) * (yy / verticalSubdivisions);
        }
        if (yy === -2 || yy === verticalSubdivisions + 2) {
          ringRadius = 0;
          v = 0;
        }
        y -= height / 2;
        for (let ii = 0; ii < vertsAroundEdge; ++ii) {
          const sin = Math.sin(ii * Math.PI * 2 / radialSubdivisions);
          const cos = Math.cos(ii * Math.PI * 2 / radialSubdivisions);
          positions.push(sin * ringRadius, y, cos * ringRadius);
          if (yy < 0) {
            normals.push(0, -1, 0);
          } else if (yy > verticalSubdivisions) {
            normals.push(0, 1, 0);
          } else if (ringRadius === 0) {
            normals.push(0, 0, 0);
          } else {
            normals.push(sin * cosSlant, sinSlant, cos * cosSlant);
          }
          texcoords.push(ii / radialSubdivisions, 1 - v);
        }
      }
      for (let yy = 0; yy < verticalSubdivisions + extra; ++yy) {
        if (yy === 1 && topCap || yy === verticalSubdivisions + extra - 2 && bottomCap) {
          continue;
        }
        for (let ii = 0; ii < radialSubdivisions; ++ii) {
          indices.push(
            vertsAroundEdge * (yy + 0) + 0 + ii,
            vertsAroundEdge * (yy + 0) + 1 + ii,
            vertsAroundEdge * (yy + 1) + 1 + ii
          );
          indices.push(
            vertsAroundEdge * (yy + 0) + 0 + ii,
            vertsAroundEdge * (yy + 1) + 1 + ii,
            vertsAroundEdge * (yy + 1) + 0 + ii
          );
        }
      }
      return {
        position: positions,
        normal: normals,
        texcoord: texcoords,
        indices
      };
    }
    function expandRLEData(rleData, padding) {
      padding = padding || [];
      const data = [];
      for (let ii = 0; ii < rleData.length; ii += 4) {
        const runLength = rleData[ii];
        const element = rleData.slice(ii + 1, ii + 4);
        element.push.apply(element, padding);
        for (let jj = 0; jj < runLength; ++jj) {
          data.push.apply(data, element);
        }
      }
      return data;
    }
    function create3DFVertices() {
      const positions = [
        // left column front
        0,
        0,
        0,
        0,
        150,
        0,
        30,
        0,
        0,
        0,
        150,
        0,
        30,
        150,
        0,
        30,
        0,
        0,
        // top rung front
        30,
        0,
        0,
        30,
        30,
        0,
        100,
        0,
        0,
        30,
        30,
        0,
        100,
        30,
        0,
        100,
        0,
        0,
        // middle rung front
        30,
        60,
        0,
        30,
        90,
        0,
        67,
        60,
        0,
        30,
        90,
        0,
        67,
        90,
        0,
        67,
        60,
        0,
        // left column back
        0,
        0,
        30,
        30,
        0,
        30,
        0,
        150,
        30,
        0,
        150,
        30,
        30,
        0,
        30,
        30,
        150,
        30,
        // top rung back
        30,
        0,
        30,
        100,
        0,
        30,
        30,
        30,
        30,
        30,
        30,
        30,
        100,
        0,
        30,
        100,
        30,
        30,
        // middle rung back
        30,
        60,
        30,
        67,
        60,
        30,
        30,
        90,
        30,
        30,
        90,
        30,
        67,
        60,
        30,
        67,
        90,
        30,
        // top
        0,
        0,
        0,
        100,
        0,
        0,
        100,
        0,
        30,
        0,
        0,
        0,
        100,
        0,
        30,
        0,
        0,
        30,
        // top rung front
        100,
        0,
        0,
        100,
        30,
        0,
        100,
        30,
        30,
        100,
        0,
        0,
        100,
        30,
        30,
        100,
        0,
        30,
        // under top rung
        30,
        30,
        0,
        30,
        30,
        30,
        100,
        30,
        30,
        30,
        30,
        0,
        100,
        30,
        30,
        100,
        30,
        0,
        // between top rung and middle
        30,
        30,
        0,
        30,
        60,
        30,
        30,
        30,
        30,
        30,
        30,
        0,
        30,
        60,
        0,
        30,
        60,
        30,
        // top of middle rung
        30,
        60,
        0,
        67,
        60,
        30,
        30,
        60,
        30,
        30,
        60,
        0,
        67,
        60,
        0,
        67,
        60,
        30,
        // front of middle rung
        67,
        60,
        0,
        67,
        90,
        30,
        67,
        60,
        30,
        67,
        60,
        0,
        67,
        90,
        0,
        67,
        90,
        30,
        // bottom of middle rung.
        30,
        90,
        0,
        30,
        90,
        30,
        67,
        90,
        30,
        30,
        90,
        0,
        67,
        90,
        30,
        67,
        90,
        0,
        // front of bottom
        30,
        90,
        0,
        30,
        150,
        30,
        30,
        90,
        30,
        30,
        90,
        0,
        30,
        150,
        0,
        30,
        150,
        30,
        // bottom
        0,
        150,
        0,
        0,
        150,
        30,
        30,
        150,
        30,
        0,
        150,
        0,
        30,
        150,
        30,
        30,
        150,
        0,
        // left side
        0,
        0,
        0,
        0,
        0,
        30,
        0,
        150,
        30,
        0,
        0,
        0,
        0,
        150,
        30,
        0,
        150,
        0
      ];
      const texcoords = [
        // left column front
        0.22,
        0.19,
        0.22,
        0.79,
        0.34,
        0.19,
        0.22,
        0.79,
        0.34,
        0.79,
        0.34,
        0.19,
        // top rung front
        0.34,
        0.19,
        0.34,
        0.31,
        0.62,
        0.19,
        0.34,
        0.31,
        0.62,
        0.31,
        0.62,
        0.19,
        // middle rung front
        0.34,
        0.43,
        0.34,
        0.55,
        0.49,
        0.43,
        0.34,
        0.55,
        0.49,
        0.55,
        0.49,
        0.43,
        // left column back
        0,
        0,
        1,
        0,
        0,
        1,
        0,
        1,
        1,
        0,
        1,
        1,
        // top rung back
        0,
        0,
        1,
        0,
        0,
        1,
        0,
        1,
        1,
        0,
        1,
        1,
        // middle rung back
        0,
        0,
        1,
        0,
        0,
        1,
        0,
        1,
        1,
        0,
        1,
        1,
        // top
        0,
        0,
        1,
        0,
        1,
        1,
        0,
        0,
        1,
        1,
        0,
        1,
        // top rung front
        0,
        0,
        1,
        0,
        1,
        1,
        0,
        0,
        1,
        1,
        0,
        1,
        // under top rung
        0,
        0,
        0,
        1,
        1,
        1,
        0,
        0,
        1,
        1,
        1,
        0,
        // between top rung and middle
        0,
        0,
        1,
        1,
        0,
        1,
        0,
        0,
        1,
        0,
        1,
        1,
        // top of middle rung
        0,
        0,
        1,
        1,
        0,
        1,
        0,
        0,
        1,
        0,
        1,
        1,
        // front of middle rung
        0,
        0,
        1,
        1,
        0,
        1,
        0,
        0,
        1,
        0,
        1,
        1,
        // bottom of middle rung.
        0,
        0,
        0,
        1,
        1,
        1,
        0,
        0,
        1,
        1,
        1,
        0,
        // front of bottom
        0,
        0,
        1,
        1,
        0,
        1,
        0,
        0,
        1,
        0,
        1,
        1,
        // bottom
        0,
        0,
        0,
        1,
        1,
        1,
        0,
        0,
        1,
        1,
        1,
        0,
        // left side
        0,
        0,
        0,
        1,
        1,
        1,
        0,
        0,
        1,
        1,
        1,
        0
      ];
      const normals = expandRLEData([
        // left column front
        // top rung front
        // middle rung front
        18,
        0,
        0,
        1,
        // left column back
        // top rung back
        // middle rung back
        18,
        0,
        0,
        -1,
        // top
        6,
        0,
        1,
        0,
        // top rung front
        6,
        1,
        0,
        0,
        // under top rung
        6,
        0,
        -1,
        0,
        // between top rung and middle
        6,
        1,
        0,
        0,
        // top of middle rung
        6,
        0,
        1,
        0,
        // front of middle rung
        6,
        1,
        0,
        0,
        // bottom of middle rung.
        6,
        0,
        -1,
        0,
        // front of bottom
        6,
        1,
        0,
        0,
        // bottom
        6,
        0,
        -1,
        0,
        // left side
        6,
        -1,
        0,
        0
      ]);
      const colors = expandRLEData([
        // left column front
        // top rung front
        // middle rung front
        18,
        200,
        70,
        120,
        // left column back
        // top rung back
        // middle rung back
        18,
        80,
        70,
        200,
        // top
        6,
        70,
        200,
        210,
        // top rung front
        6,
        200,
        200,
        70,
        // under top rung
        6,
        210,
        100,
        70,
        // between top rung and middle
        6,
        210,
        160,
        70,
        // top of middle rung
        6,
        70,
        180,
        210,
        // front of middle rung
        6,
        100,
        70,
        210,
        // bottom of middle rung.
        6,
        76,
        210,
        100,
        // front of bottom
        6,
        140,
        210,
        80,
        // bottom
        6,
        90,
        130,
        110,
        // left side
        6,
        160,
        160,
        220
      ], [255]);
      const numVerts = positions.length / 3;
      const arrays = {
        position: createAugmentedTypedArray(3, numVerts),
        texcoord: createAugmentedTypedArray(2, numVerts),
        normal: createAugmentedTypedArray(3, numVerts),
        color: createAugmentedTypedArray(4, numVerts, Uint8Array),
        indices: createAugmentedTypedArray(3, numVerts / 3, Uint16Array)
      };
      arrays.position.push(positions);
      arrays.texcoord.push(texcoords);
      arrays.normal.push(normals);
      arrays.color.push(colors);
      for (let ii = 0; ii < numVerts; ++ii) {
        arrays.indices.push(ii);
      }
      return arrays;
    }
    function createCrescentVertices(verticalRadius, outerRadius, innerRadius, thickness, subdivisionsDown, startOffset, endOffset) {
      if (subdivisionsDown <= 0) {
        throw new Error("subdivisionDown must be > 0");
      }
      startOffset = startOffset || 0;
      endOffset = endOffset || 1;
      const subdivisionsThick = 2;
      const offsetRange = endOffset - startOffset;
      const numVertices = (subdivisionsDown + 1) * 2 * (2 + subdivisionsThick);
      const positions = createAugmentedTypedArray(3, numVertices);
      const normals = createAugmentedTypedArray(3, numVertices);
      const texcoords = createAugmentedTypedArray(2, numVertices);
      function lerp(a, b, s) {
        return a + (b - a) * s;
      }
      function createArc(arcRadius, x, normalMult, normalAdd, uMult, uAdd) {
        for (let z = 0; z <= subdivisionsDown; z++) {
          const uBack = x / (subdivisionsThick - 1);
          const v = z / subdivisionsDown;
          const xBack = (uBack - 0.5) * 2;
          const angle = (startOffset + v * offsetRange) * Math.PI;
          const s = Math.sin(angle);
          const c = Math.cos(angle);
          const radius = lerp(verticalRadius, arcRadius, s);
          const px = xBack * thickness;
          const py = c * verticalRadius;
          const pz = s * radius;
          positions.push(px, py, pz);
          const n = add(multiply$1([0, s, c], normalMult), normalAdd);
          normals.push(n);
          texcoords.push(uBack * uMult + uAdd, v);
        }
      }
      for (let x = 0; x < subdivisionsThick; x++) {
        const uBack = (x / (subdivisionsThick - 1) - 0.5) * 2;
        createArc(outerRadius, x, [1, 1, 1], [0, 0, 0], 1, 0);
        createArc(outerRadius, x, [0, 0, 0], [uBack, 0, 0], 0, 0);
        createArc(innerRadius, x, [1, 1, 1], [0, 0, 0], 1, 0);
        createArc(innerRadius, x, [0, 0, 0], [uBack, 0, 0], 0, 1);
      }
      const indices = createAugmentedTypedArray(3, subdivisionsDown * 2 * (2 + subdivisionsThick), Uint16Array);
      function createSurface(leftArcOffset, rightArcOffset) {
        for (let z = 0; z < subdivisionsDown; ++z) {
          indices.push(
            leftArcOffset + z + 0,
            leftArcOffset + z + 1,
            rightArcOffset + z + 0
          );
          indices.push(
            leftArcOffset + z + 1,
            rightArcOffset + z + 1,
            rightArcOffset + z + 0
          );
        }
      }
      const numVerticesDown = subdivisionsDown + 1;
      createSurface(numVerticesDown * 0, numVerticesDown * 4);
      createSurface(numVerticesDown * 5, numVerticesDown * 7);
      createSurface(numVerticesDown * 6, numVerticesDown * 2);
      createSurface(numVerticesDown * 3, numVerticesDown * 1);
      return {
        position: positions,
        normal: normals,
        texcoord: texcoords,
        indices
      };
    }
    function createCylinderVertices(radius, height, radialSubdivisions, verticalSubdivisions, topCap, bottomCap) {
      return createTruncatedConeVertices(
        radius,
        radius,
        height,
        radialSubdivisions,
        verticalSubdivisions,
        topCap,
        bottomCap
      );
    }
    function createTorusVertices(radius, thickness, radialSubdivisions, bodySubdivisions, startAngle, endAngle) {
      if (radialSubdivisions < 3) {
        throw new Error("radialSubdivisions must be 3 or greater");
      }
      if (bodySubdivisions < 3) {
        throw new Error("verticalSubdivisions must be 3 or greater");
      }
      startAngle = startAngle || 0;
      endAngle = endAngle || Math.PI * 2;
      const range = endAngle - startAngle;
      const radialParts = radialSubdivisions + 1;
      const bodyParts = bodySubdivisions + 1;
      const numVertices = radialParts * bodyParts;
      const positions = createAugmentedTypedArray(3, numVertices);
      const normals = createAugmentedTypedArray(3, numVertices);
      const texcoords = createAugmentedTypedArray(2, numVertices);
      const indices = createAugmentedTypedArray(3, radialSubdivisions * bodySubdivisions * 2, Uint16Array);
      for (let slice = 0; slice < bodyParts; ++slice) {
        const v = slice / bodySubdivisions;
        const sliceAngle = v * Math.PI * 2;
        const sliceSin = Math.sin(sliceAngle);
        const ringRadius = radius + sliceSin * thickness;
        const ny = Math.cos(sliceAngle);
        const y = ny * thickness;
        for (let ring = 0; ring < radialParts; ++ring) {
          const u = ring / radialSubdivisions;
          const ringAngle = startAngle + u * range;
          const xSin = Math.sin(ringAngle);
          const zCos = Math.cos(ringAngle);
          const x = xSin * ringRadius;
          const z = zCos * ringRadius;
          const nx = xSin * sliceSin;
          const nz = zCos * sliceSin;
          positions.push(x, y, z);
          normals.push(nx, ny, nz);
          texcoords.push(u, 1 - v);
        }
      }
      for (let slice = 0; slice < bodySubdivisions; ++slice) {
        for (let ring = 0; ring < radialSubdivisions; ++ring) {
          const nextRingIndex = 1 + ring;
          const nextSliceIndex = 1 + slice;
          indices.push(
            radialParts * slice + ring,
            radialParts * nextSliceIndex + ring,
            radialParts * slice + nextRingIndex
          );
          indices.push(
            radialParts * nextSliceIndex + ring,
            radialParts * nextSliceIndex + nextRingIndex,
            radialParts * slice + nextRingIndex
          );
        }
      }
      return {
        position: positions,
        normal: normals,
        texcoord: texcoords,
        indices
      };
    }
    function createDiscVertices(radius, divisions, stacks, innerRadius, stackPower) {
      if (divisions < 3) {
        throw new Error("divisions must be at least 3");
      }
      stacks = stacks ? stacks : 1;
      stackPower = stackPower ? stackPower : 1;
      innerRadius = innerRadius ? innerRadius : 0;
      const numVertices = (divisions + 1) * (stacks + 1);
      const positions = createAugmentedTypedArray(3, numVertices);
      const normals = createAugmentedTypedArray(3, numVertices);
      const texcoords = createAugmentedTypedArray(2, numVertices);
      const indices = createAugmentedTypedArray(3, stacks * divisions * 2, Uint16Array);
      let firstIndex = 0;
      const radiusSpan = radius - innerRadius;
      const pointsPerStack = divisions + 1;
      for (let stack = 0; stack <= stacks; ++stack) {
        const stackRadius = innerRadius + radiusSpan * Math.pow(stack / stacks, stackPower);
        for (let i = 0; i <= divisions; ++i) {
          const theta = 2 * Math.PI * i / divisions;
          const x = stackRadius * Math.cos(theta);
          const z = stackRadius * Math.sin(theta);
          positions.push(x, 0, z);
          normals.push(0, 1, 0);
          texcoords.push(1 - i / divisions, stack / stacks);
          if (stack > 0 && i !== divisions) {
            const a = firstIndex + (i + 1);
            const b = firstIndex + i;
            const c = firstIndex + i - pointsPerStack;
            const d = firstIndex + (i + 1) - pointsPerStack;
            indices.push(a, b, c);
            indices.push(a, c, d);
          }
        }
        firstIndex += divisions + 1;
      }
      return {
        position: positions,
        normal: normals,
        texcoord: texcoords,
        indices
      };
    }
    function createBufferFunc(fn) {
      return function(gl) {
        const arrays = fn.apply(this, Array.prototype.slice.call(arguments, 1));
        return createBuffersFromArrays(gl, arrays);
      };
    }
    function createBufferInfoFunc(fn) {
      return function(gl) {
        const arrays = fn.apply(null, Array.prototype.slice.call(arguments, 1));
        return createBufferInfoFromArrays(gl, arrays);
      };
    }
    var create3DFBufferInfo = createBufferInfoFunc(create3DFVertices);
    var create3DFBuffers = createBufferFunc(create3DFVertices);
    var createCubeBufferInfo = createBufferInfoFunc(createCubeVertices);
    var createCubeBuffers = createBufferFunc(createCubeVertices);
    var createPlaneBufferInfo = createBufferInfoFunc(createPlaneVertices);
    var createPlaneBuffers = createBufferFunc(createPlaneVertices);
    var createSphereBufferInfo = createBufferInfoFunc(createSphereVertices);
    var createSphereBuffers = createBufferFunc(createSphereVertices);
    var createTruncatedConeBufferInfo = createBufferInfoFunc(createTruncatedConeVertices);
    var createTruncatedConeBuffers = createBufferFunc(createTruncatedConeVertices);
    var createXYQuadBufferInfo = createBufferInfoFunc(createXYQuadVertices);
    var createXYQuadBuffers = createBufferFunc(createXYQuadVertices);
    var createCrescentBufferInfo = createBufferInfoFunc(createCrescentVertices);
    var createCrescentBuffers = createBufferFunc(createCrescentVertices);
    var createCylinderBufferInfo = createBufferInfoFunc(createCylinderVertices);
    var createCylinderBuffers = createBufferFunc(createCylinderVertices);
    var createTorusBufferInfo = createBufferInfoFunc(createTorusVertices);
    var createTorusBuffers = createBufferFunc(createTorusVertices);
    var createDiscBufferInfo = createBufferInfoFunc(createDiscVertices);
    var createDiscBuffers = createBufferFunc(createDiscVertices);
    function isWebGL2(gl) {
      return !!gl.texStorage2D;
    }
    var glEnumToString = /* @__PURE__ */ (function() {
      const haveEnumsForType = {};
      const enums = {};
      function addEnums(gl) {
        const type = gl.constructor.name;
        if (!haveEnumsForType[type]) {
          for (const key in gl) {
            if (typeof gl[key] === "number") {
              const existing = enums[gl[key]];
              enums[gl[key]] = existing ? `${existing} | ${key}` : key;
            }
          }
          haveEnumsForType[type] = true;
        }
      }
      return function glEnumToString2(gl, value) {
        addEnums(gl);
        return enums[value] || (typeof value === "number" ? `0x${value.toString(16)}` : value);
      };
    })();
    var defaults$1 = {
      textureColor: new Uint8Array([128, 192, 255, 255]),
      textureOptions: {},
      crossOrigin: void 0
    };
    var ALPHA = 6406;
    var RGB = 6407;
    var RGBA$1 = 6408;
    var LUMINANCE = 6409;
    var LUMINANCE_ALPHA = 6410;
    var DEPTH_COMPONENT$1 = 6402;
    var DEPTH_STENCIL$1 = 34041;
    var RG = 33319;
    var RG_INTEGER = 33320;
    var RED = 6403;
    var RED_INTEGER = 36244;
    var RGB_INTEGER = 36248;
    var RGBA_INTEGER = 36249;
    var formatInfo = {};
    {
      const f = formatInfo;
      f[ALPHA] = { numColorComponents: 1 };
      f[LUMINANCE] = { numColorComponents: 1 };
      f[LUMINANCE_ALPHA] = { numColorComponents: 2 };
      f[RGB] = { numColorComponents: 3 };
      f[RGBA$1] = { numColorComponents: 4 };
      f[RED] = { numColorComponents: 1 };
      f[RED_INTEGER] = { numColorComponents: 1 };
      f[RG] = { numColorComponents: 2 };
      f[RG_INTEGER] = { numColorComponents: 2 };
      f[RGB] = { numColorComponents: 3 };
      f[RGB_INTEGER] = { numColorComponents: 3 };
      f[RGBA$1] = { numColorComponents: 4 };
      f[RGBA_INTEGER] = { numColorComponents: 4 };
      f[DEPTH_COMPONENT$1] = { numColorComponents: 1 };
      f[DEPTH_STENCIL$1] = { numColorComponents: 2 };
    }
    var error = error$1;
    function getElementById(id) {
      return typeof document !== "undefined" && document.getElementById ? document.getElementById(id) : null;
    }
    var TEXTURE0 = 33984;
    var ARRAY_BUFFER = 34962;
    var ELEMENT_ARRAY_BUFFER$1 = 34963;
    var COMPILE_STATUS = 35713;
    var LINK_STATUS = 35714;
    var FRAGMENT_SHADER = 35632;
    var VERTEX_SHADER = 35633;
    var SEPARATE_ATTRIBS = 35981;
    var ACTIVE_UNIFORMS = 35718;
    var ACTIVE_ATTRIBUTES = 35721;
    var TRANSFORM_FEEDBACK_VARYINGS = 35971;
    var ACTIVE_UNIFORM_BLOCKS = 35382;
    var UNIFORM_BLOCK_REFERENCED_BY_VERTEX_SHADER = 35396;
    var UNIFORM_BLOCK_REFERENCED_BY_FRAGMENT_SHADER = 35398;
    var UNIFORM_BLOCK_DATA_SIZE = 35392;
    var UNIFORM_BLOCK_ACTIVE_UNIFORM_INDICES = 35395;
    var FLOAT = 5126;
    var FLOAT_VEC2 = 35664;
    var FLOAT_VEC3 = 35665;
    var FLOAT_VEC4 = 35666;
    var INT = 5124;
    var INT_VEC2 = 35667;
    var INT_VEC3 = 35668;
    var INT_VEC4 = 35669;
    var BOOL = 35670;
    var BOOL_VEC2 = 35671;
    var BOOL_VEC3 = 35672;
    var BOOL_VEC4 = 35673;
    var FLOAT_MAT2 = 35674;
    var FLOAT_MAT3 = 35675;
    var FLOAT_MAT4 = 35676;
    var SAMPLER_2D = 35678;
    var SAMPLER_CUBE = 35680;
    var SAMPLER_3D = 35679;
    var SAMPLER_2D_SHADOW = 35682;
    var FLOAT_MAT2x3 = 35685;
    var FLOAT_MAT2x4 = 35686;
    var FLOAT_MAT3x2 = 35687;
    var FLOAT_MAT3x4 = 35688;
    var FLOAT_MAT4x2 = 35689;
    var FLOAT_MAT4x3 = 35690;
    var SAMPLER_2D_ARRAY = 36289;
    var SAMPLER_2D_ARRAY_SHADOW = 36292;
    var SAMPLER_CUBE_SHADOW = 36293;
    var UNSIGNED_INT = 5125;
    var UNSIGNED_INT_VEC2 = 36294;
    var UNSIGNED_INT_VEC3 = 36295;
    var UNSIGNED_INT_VEC4 = 36296;
    var INT_SAMPLER_2D = 36298;
    var INT_SAMPLER_3D = 36299;
    var INT_SAMPLER_CUBE = 36300;
    var INT_SAMPLER_2D_ARRAY = 36303;
    var UNSIGNED_INT_SAMPLER_2D = 36306;
    var UNSIGNED_INT_SAMPLER_3D = 36307;
    var UNSIGNED_INT_SAMPLER_CUBE = 36308;
    var UNSIGNED_INT_SAMPLER_2D_ARRAY = 36311;
    var TEXTURE_2D$1 = 3553;
    var TEXTURE_CUBE_MAP = 34067;
    var TEXTURE_3D = 32879;
    var TEXTURE_2D_ARRAY = 35866;
    var typeMap = {};
    function getBindPointForSamplerType(gl, type) {
      return typeMap[type].bindPoint;
    }
    function floatSetter(gl, location2) {
      return function(v) {
        gl.uniform1f(location2, v);
      };
    }
    function floatArraySetter(gl, location2) {
      return function(v) {
        gl.uniform1fv(location2, v);
      };
    }
    function floatVec2Setter(gl, location2) {
      return function(v) {
        gl.uniform2fv(location2, v);
      };
    }
    function floatVec3Setter(gl, location2) {
      return function(v) {
        gl.uniform3fv(location2, v);
      };
    }
    function floatVec4Setter(gl, location2) {
      return function(v) {
        gl.uniform4fv(location2, v);
      };
    }
    function intSetter(gl, location2) {
      return function(v) {
        gl.uniform1i(location2, v);
      };
    }
    function intArraySetter(gl, location2) {
      return function(v) {
        gl.uniform1iv(location2, v);
      };
    }
    function intVec2Setter(gl, location2) {
      return function(v) {
        gl.uniform2iv(location2, v);
      };
    }
    function intVec3Setter(gl, location2) {
      return function(v) {
        gl.uniform3iv(location2, v);
      };
    }
    function intVec4Setter(gl, location2) {
      return function(v) {
        gl.uniform4iv(location2, v);
      };
    }
    function uintSetter(gl, location2) {
      return function(v) {
        gl.uniform1ui(location2, v);
      };
    }
    function uintArraySetter(gl, location2) {
      return function(v) {
        gl.uniform1uiv(location2, v);
      };
    }
    function uintVec2Setter(gl, location2) {
      return function(v) {
        gl.uniform2uiv(location2, v);
      };
    }
    function uintVec3Setter(gl, location2) {
      return function(v) {
        gl.uniform3uiv(location2, v);
      };
    }
    function uintVec4Setter(gl, location2) {
      return function(v) {
        gl.uniform4uiv(location2, v);
      };
    }
    function floatMat2Setter(gl, location2) {
      return function(v) {
        gl.uniformMatrix2fv(location2, false, v);
      };
    }
    function floatMat3Setter(gl, location2) {
      return function(v) {
        gl.uniformMatrix3fv(location2, false, v);
      };
    }
    function floatMat4Setter(gl, location2) {
      return function(v) {
        gl.uniformMatrix4fv(location2, false, v);
      };
    }
    function floatMat23Setter(gl, location2) {
      return function(v) {
        gl.uniformMatrix2x3fv(location2, false, v);
      };
    }
    function floatMat32Setter(gl, location2) {
      return function(v) {
        gl.uniformMatrix3x2fv(location2, false, v);
      };
    }
    function floatMat24Setter(gl, location2) {
      return function(v) {
        gl.uniformMatrix2x4fv(location2, false, v);
      };
    }
    function floatMat42Setter(gl, location2) {
      return function(v) {
        gl.uniformMatrix4x2fv(location2, false, v);
      };
    }
    function floatMat34Setter(gl, location2) {
      return function(v) {
        gl.uniformMatrix3x4fv(location2, false, v);
      };
    }
    function floatMat43Setter(gl, location2) {
      return function(v) {
        gl.uniformMatrix4x3fv(location2, false, v);
      };
    }
    function samplerSetter(gl, type, unit, location2) {
      const bindPoint = getBindPointForSamplerType(gl, type);
      return isWebGL2(gl) ? function(textureOrPair) {
        let texture;
        let sampler;
        if (!textureOrPair || isTexture(gl, textureOrPair)) {
          texture = textureOrPair;
          sampler = null;
        } else {
          texture = textureOrPair.texture;
          sampler = textureOrPair.sampler;
        }
        gl.uniform1i(location2, unit);
        gl.activeTexture(TEXTURE0 + unit);
        gl.bindTexture(bindPoint, texture);
        gl.bindSampler(unit, sampler);
      } : function(texture) {
        gl.uniform1i(location2, unit);
        gl.activeTexture(TEXTURE0 + unit);
        gl.bindTexture(bindPoint, texture);
      };
    }
    function samplerArraySetter(gl, type, unit, location2, size) {
      const bindPoint = getBindPointForSamplerType(gl, type);
      const units = new Int32Array(size);
      for (let ii = 0; ii < size; ++ii) {
        units[ii] = unit + ii;
      }
      return isWebGL2(gl) ? function(textures) {
        gl.uniform1iv(location2, units);
        textures.forEach(function(textureOrPair, index) {
          gl.activeTexture(TEXTURE0 + units[index]);
          let texture;
          let sampler;
          if (!textureOrPair || isTexture(gl, textureOrPair)) {
            texture = textureOrPair;
            sampler = null;
          } else {
            texture = textureOrPair.texture;
            sampler = textureOrPair.sampler;
          }
          gl.bindSampler(unit, sampler);
          gl.bindTexture(bindPoint, texture);
        });
      } : function(textures) {
        gl.uniform1iv(location2, units);
        textures.forEach(function(texture, index) {
          gl.activeTexture(TEXTURE0 + units[index]);
          gl.bindTexture(bindPoint, texture);
        });
      };
    }
    typeMap[FLOAT] = { Type: Float32Array, size: 4, setter: floatSetter, arraySetter: floatArraySetter };
    typeMap[FLOAT_VEC2] = { Type: Float32Array, size: 8, setter: floatVec2Setter, cols: 2 };
    typeMap[FLOAT_VEC3] = { Type: Float32Array, size: 12, setter: floatVec3Setter, cols: 3 };
    typeMap[FLOAT_VEC4] = { Type: Float32Array, size: 16, setter: floatVec4Setter, cols: 4 };
    typeMap[INT] = { Type: Int32Array, size: 4, setter: intSetter, arraySetter: intArraySetter };
    typeMap[INT_VEC2] = { Type: Int32Array, size: 8, setter: intVec2Setter, cols: 2 };
    typeMap[INT_VEC3] = { Type: Int32Array, size: 12, setter: intVec3Setter, cols: 3 };
    typeMap[INT_VEC4] = { Type: Int32Array, size: 16, setter: intVec4Setter, cols: 4 };
    typeMap[UNSIGNED_INT] = { Type: Uint32Array, size: 4, setter: uintSetter, arraySetter: uintArraySetter };
    typeMap[UNSIGNED_INT_VEC2] = { Type: Uint32Array, size: 8, setter: uintVec2Setter, cols: 2 };
    typeMap[UNSIGNED_INT_VEC3] = { Type: Uint32Array, size: 12, setter: uintVec3Setter, cols: 3 };
    typeMap[UNSIGNED_INT_VEC4] = { Type: Uint32Array, size: 16, setter: uintVec4Setter, cols: 4 };
    typeMap[BOOL] = { Type: Uint32Array, size: 4, setter: intSetter, arraySetter: intArraySetter };
    typeMap[BOOL_VEC2] = { Type: Uint32Array, size: 8, setter: intVec2Setter, cols: 2 };
    typeMap[BOOL_VEC3] = { Type: Uint32Array, size: 12, setter: intVec3Setter, cols: 3 };
    typeMap[BOOL_VEC4] = { Type: Uint32Array, size: 16, setter: intVec4Setter, cols: 4 };
    typeMap[FLOAT_MAT2] = { Type: Float32Array, size: 32, setter: floatMat2Setter, rows: 2, cols: 2 };
    typeMap[FLOAT_MAT3] = { Type: Float32Array, size: 48, setter: floatMat3Setter, rows: 3, cols: 3 };
    typeMap[FLOAT_MAT4] = { Type: Float32Array, size: 64, setter: floatMat4Setter, rows: 4, cols: 4 };
    typeMap[FLOAT_MAT2x3] = { Type: Float32Array, size: 32, setter: floatMat23Setter, rows: 2, cols: 3 };
    typeMap[FLOAT_MAT2x4] = { Type: Float32Array, size: 32, setter: floatMat24Setter, rows: 2, cols: 4 };
    typeMap[FLOAT_MAT3x2] = { Type: Float32Array, size: 48, setter: floatMat32Setter, rows: 3, cols: 2 };
    typeMap[FLOAT_MAT3x4] = { Type: Float32Array, size: 48, setter: floatMat34Setter, rows: 3, cols: 4 };
    typeMap[FLOAT_MAT4x2] = { Type: Float32Array, size: 64, setter: floatMat42Setter, rows: 4, cols: 2 };
    typeMap[FLOAT_MAT4x3] = { Type: Float32Array, size: 64, setter: floatMat43Setter, rows: 4, cols: 3 };
    typeMap[SAMPLER_2D] = { Type: null, size: 0, setter: samplerSetter, arraySetter: samplerArraySetter, bindPoint: TEXTURE_2D$1 };
    typeMap[SAMPLER_CUBE] = { Type: null, size: 0, setter: samplerSetter, arraySetter: samplerArraySetter, bindPoint: TEXTURE_CUBE_MAP };
    typeMap[SAMPLER_3D] = { Type: null, size: 0, setter: samplerSetter, arraySetter: samplerArraySetter, bindPoint: TEXTURE_3D };
    typeMap[SAMPLER_2D_SHADOW] = { Type: null, size: 0, setter: samplerSetter, arraySetter: samplerArraySetter, bindPoint: TEXTURE_2D$1 };
    typeMap[SAMPLER_2D_ARRAY] = { Type: null, size: 0, setter: samplerSetter, arraySetter: samplerArraySetter, bindPoint: TEXTURE_2D_ARRAY };
    typeMap[SAMPLER_2D_ARRAY_SHADOW] = { Type: null, size: 0, setter: samplerSetter, arraySetter: samplerArraySetter, bindPoint: TEXTURE_2D_ARRAY };
    typeMap[SAMPLER_CUBE_SHADOW] = { Type: null, size: 0, setter: samplerSetter, arraySetter: samplerArraySetter, bindPoint: TEXTURE_CUBE_MAP };
    typeMap[INT_SAMPLER_2D] = { Type: null, size: 0, setter: samplerSetter, arraySetter: samplerArraySetter, bindPoint: TEXTURE_2D$1 };
    typeMap[INT_SAMPLER_3D] = { Type: null, size: 0, setter: samplerSetter, arraySetter: samplerArraySetter, bindPoint: TEXTURE_3D };
    typeMap[INT_SAMPLER_CUBE] = { Type: null, size: 0, setter: samplerSetter, arraySetter: samplerArraySetter, bindPoint: TEXTURE_CUBE_MAP };
    typeMap[INT_SAMPLER_2D_ARRAY] = { Type: null, size: 0, setter: samplerSetter, arraySetter: samplerArraySetter, bindPoint: TEXTURE_2D_ARRAY };
    typeMap[UNSIGNED_INT_SAMPLER_2D] = { Type: null, size: 0, setter: samplerSetter, arraySetter: samplerArraySetter, bindPoint: TEXTURE_2D$1 };
    typeMap[UNSIGNED_INT_SAMPLER_3D] = { Type: null, size: 0, setter: samplerSetter, arraySetter: samplerArraySetter, bindPoint: TEXTURE_3D };
    typeMap[UNSIGNED_INT_SAMPLER_CUBE] = { Type: null, size: 0, setter: samplerSetter, arraySetter: samplerArraySetter, bindPoint: TEXTURE_CUBE_MAP };
    typeMap[UNSIGNED_INT_SAMPLER_2D_ARRAY] = { Type: null, size: 0, setter: samplerSetter, arraySetter: samplerArraySetter, bindPoint: TEXTURE_2D_ARRAY };
    function floatAttribSetter(gl, index) {
      return function(b) {
        if (b.value) {
          gl.disableVertexAttribArray(index);
          switch (b.value.length) {
            case 4:
              gl.vertexAttrib4fv(index, b.value);
              break;
            case 3:
              gl.vertexAttrib3fv(index, b.value);
              break;
            case 2:
              gl.vertexAttrib2fv(index, b.value);
              break;
            case 1:
              gl.vertexAttrib1fv(index, b.value);
              break;
            default:
              throw new Error("the length of a float constant value must be between 1 and 4!");
          }
        } else {
          gl.bindBuffer(ARRAY_BUFFER, b.buffer);
          gl.enableVertexAttribArray(index);
          gl.vertexAttribPointer(
            index,
            b.numComponents || b.size,
            b.type || FLOAT,
            b.normalize || false,
            b.stride || 0,
            b.offset || 0
          );
          if (gl.vertexAttribDivisor) {
            gl.vertexAttribDivisor(index, b.divisor || 0);
          }
        }
      };
    }
    function intAttribSetter(gl, index) {
      return function(b) {
        if (b.value) {
          gl.disableVertexAttribArray(index);
          if (b.value.length === 4) {
            gl.vertexAttrib4iv(index, b.value);
          } else {
            throw new Error("The length of an integer constant value must be 4!");
          }
        } else {
          gl.bindBuffer(ARRAY_BUFFER, b.buffer);
          gl.enableVertexAttribArray(index);
          gl.vertexAttribIPointer(
            index,
            b.numComponents || b.size,
            b.type || INT,
            b.stride || 0,
            b.offset || 0
          );
          if (gl.vertexAttribDivisor) {
            gl.vertexAttribDivisor(index, b.divisor || 0);
          }
        }
      };
    }
    function uintAttribSetter(gl, index) {
      return function(b) {
        if (b.value) {
          gl.disableVertexAttribArray(index);
          if (b.value.length === 4) {
            gl.vertexAttrib4uiv(index, b.value);
          } else {
            throw new Error("The length of an unsigned integer constant value must be 4!");
          }
        } else {
          gl.bindBuffer(ARRAY_BUFFER, b.buffer);
          gl.enableVertexAttribArray(index);
          gl.vertexAttribIPointer(
            index,
            b.numComponents || b.size,
            b.type || UNSIGNED_INT,
            b.stride || 0,
            b.offset || 0
          );
          if (gl.vertexAttribDivisor) {
            gl.vertexAttribDivisor(index, b.divisor || 0);
          }
        }
      };
    }
    function matAttribSetter(gl, index, typeInfo) {
      const defaultSize = typeInfo.size;
      const count = typeInfo.count;
      return function(b) {
        gl.bindBuffer(ARRAY_BUFFER, b.buffer);
        const numComponents = b.size || b.numComponents || defaultSize;
        const size = numComponents / count;
        const type = b.type || FLOAT;
        const typeInfo2 = typeMap[type];
        const stride = typeInfo2.size * numComponents;
        const normalize4 = b.normalize || false;
        const offset = b.offset || 0;
        const rowOffset = stride / count;
        for (let i = 0; i < count; ++i) {
          gl.enableVertexAttribArray(index + i);
          gl.vertexAttribPointer(
            index + i,
            size,
            type,
            normalize4,
            stride,
            offset + rowOffset * i
          );
          if (gl.vertexAttribDivisor) {
            gl.vertexAttribDivisor(index + i, b.divisor || 0);
          }
        }
      };
    }
    var attrTypeMap = {};
    attrTypeMap[FLOAT] = { size: 4, setter: floatAttribSetter };
    attrTypeMap[FLOAT_VEC2] = { size: 8, setter: floatAttribSetter };
    attrTypeMap[FLOAT_VEC3] = { size: 12, setter: floatAttribSetter };
    attrTypeMap[FLOAT_VEC4] = { size: 16, setter: floatAttribSetter };
    attrTypeMap[INT] = { size: 4, setter: intAttribSetter };
    attrTypeMap[INT_VEC2] = { size: 8, setter: intAttribSetter };
    attrTypeMap[INT_VEC3] = { size: 12, setter: intAttribSetter };
    attrTypeMap[INT_VEC4] = { size: 16, setter: intAttribSetter };
    attrTypeMap[UNSIGNED_INT] = { size: 4, setter: uintAttribSetter };
    attrTypeMap[UNSIGNED_INT_VEC2] = { size: 8, setter: uintAttribSetter };
    attrTypeMap[UNSIGNED_INT_VEC3] = { size: 12, setter: uintAttribSetter };
    attrTypeMap[UNSIGNED_INT_VEC4] = { size: 16, setter: uintAttribSetter };
    attrTypeMap[BOOL] = { size: 4, setter: intAttribSetter };
    attrTypeMap[BOOL_VEC2] = { size: 8, setter: intAttribSetter };
    attrTypeMap[BOOL_VEC3] = { size: 12, setter: intAttribSetter };
    attrTypeMap[BOOL_VEC4] = { size: 16, setter: intAttribSetter };
    attrTypeMap[FLOAT_MAT2] = { size: 4, setter: matAttribSetter, count: 2 };
    attrTypeMap[FLOAT_MAT3] = { size: 9, setter: matAttribSetter, count: 3 };
    attrTypeMap[FLOAT_MAT4] = { size: 16, setter: matAttribSetter, count: 4 };
    var errorRE = /ERROR:\s*\d+:(\d+)/gi;
    function addLineNumbersWithError(src, log = "", lineOffset = 0) {
      const matches = [...log.matchAll(errorRE)];
      const lineNoToErrorMap = new Map(matches.map((m, ndx) => {
        const lineNo = parseInt(m[1]);
        const next = matches[ndx + 1];
        const end = next ? next.index : log.length;
        const msg = log.substring(m.index, end);
        return [lineNo - 1, msg];
      }));
      return src.split("\n").map((line, lineNo) => {
        const err = lineNoToErrorMap.get(lineNo);
        return `${lineNo + 1 + lineOffset}: ${line}${err ? `
  
  ^^^ ${err}` : ""}`;
      }).join("\n");
    }
    var spaceRE = /^[ \t]*\n/;
    function prepShaderSource(shaderSource) {
      let lineOffset = 0;
      if (spaceRE.test(shaderSource)) {
        lineOffset = 1;
        shaderSource = shaderSource.replace(spaceRE, "");
      }
      return { lineOffset, shaderSource };
    }
    function reportError(progOptions, msg) {
      progOptions.errorCallback(msg);
      if (progOptions.callback) {
        setTimeout(() => {
          progOptions.callback(`${msg}
  ${progOptions.errors.join("\n")}`);
        });
      }
      return null;
    }
    function checkShaderStatus(gl, shaderType, shader, errFn) {
      errFn = errFn || error;
      const compiled = gl.getShaderParameter(shader, COMPILE_STATUS);
      if (!compiled) {
        const lastError = gl.getShaderInfoLog(shader);
        const { lineOffset, shaderSource } = prepShaderSource(gl.getShaderSource(shader));
        const error2 = `${addLineNumbersWithError(shaderSource, lastError, lineOffset)}
  Error compiling ${glEnumToString(gl, shaderType)}: ${lastError}`;
        errFn(error2);
        return error2;
      }
      return "";
    }
    function getProgramOptions(opt_attribs, opt_locations, opt_errorCallback) {
      let transformFeedbackVaryings;
      let transformFeedbackMode;
      let callback;
      if (typeof opt_locations === "function") {
        opt_errorCallback = opt_locations;
        opt_locations = void 0;
      }
      if (typeof opt_attribs === "function") {
        opt_errorCallback = opt_attribs;
        opt_attribs = void 0;
      } else if (opt_attribs && !Array.isArray(opt_attribs)) {
        const opt = opt_attribs;
        opt_errorCallback = opt.errorCallback;
        opt_attribs = opt.attribLocations;
        transformFeedbackVaryings = opt.transformFeedbackVaryings;
        transformFeedbackMode = opt.transformFeedbackMode;
        callback = opt.callback;
      }
      const errorCallback = opt_errorCallback || error;
      const errors = [];
      const options = {
        errorCallback(msg, ...args) {
          errors.push(msg);
          errorCallback(msg, ...args);
        },
        transformFeedbackVaryings,
        transformFeedbackMode,
        callback,
        errors
      };
      {
        let attribLocations = {};
        if (Array.isArray(opt_attribs)) {
          opt_attribs.forEach(function(attrib, ndx) {
            attribLocations[attrib] = opt_locations ? opt_locations[ndx] : ndx;
          });
        } else {
          attribLocations = opt_attribs || {};
        }
        options.attribLocations = attribLocations;
      }
      return options;
    }
    var defaultShaderType = [
      "VERTEX_SHADER",
      "FRAGMENT_SHADER"
    ];
    function getShaderTypeFromScriptType(gl, scriptType) {
      if (scriptType.indexOf("frag") >= 0) {
        return FRAGMENT_SHADER;
      } else if (scriptType.indexOf("vert") >= 0) {
        return VERTEX_SHADER;
      }
      return void 0;
    }
    function deleteProgramAndShaders(gl, program, notThese) {
      const shaders = gl.getAttachedShaders(program);
      for (const shader of shaders) {
        if (!notThese.has(shader)) {
          gl.deleteShader(shader);
        }
      }
      gl.deleteProgram(program);
    }
    var wait = (ms = 0) => new Promise((resolve7) => setTimeout(resolve7, ms));
    function createProgramNoCheck(gl, shaders, programOptions) {
      const program = gl.createProgram();
      const {
        attribLocations,
        transformFeedbackVaryings,
        transformFeedbackMode
      } = getProgramOptions(programOptions);
      for (let ndx = 0; ndx < shaders.length; ++ndx) {
        let shader = shaders[ndx];
        if (typeof shader === "string") {
          const elem = getElementById(shader);
          const src = elem ? elem.text : shader;
          let type = gl[defaultShaderType[ndx]];
          if (elem && elem.type) {
            type = getShaderTypeFromScriptType(gl, elem.type) || type;
          }
          shader = gl.createShader(type);
          gl.shaderSource(shader, prepShaderSource(src).shaderSource);
          gl.compileShader(shader);
        }
        gl.attachShader(program, shader);
      }
      Object.entries(attribLocations).forEach(([attrib, loc]) => gl.bindAttribLocation(program, loc, attrib));
      {
        let varyings = transformFeedbackVaryings;
        if (varyings) {
          if (varyings.attribs) {
            varyings = varyings.attribs;
          }
          if (!Array.isArray(varyings)) {
            varyings = Object.keys(varyings);
          }
          gl.transformFeedbackVaryings(program, varyings, transformFeedbackMode || SEPARATE_ATTRIBS);
        }
      }
      gl.linkProgram(program);
      return program;
    }
    function createProgram2(gl, shaders, opt_attribs, opt_locations, opt_errorCallback) {
      const progOptions = getProgramOptions(opt_attribs, opt_locations, opt_errorCallback);
      const shaderSet = new Set(shaders);
      const program = createProgramNoCheck(gl, shaders, progOptions);
      function hasErrors(gl2, program2) {
        const errors = getProgramErrors(gl2, program2, progOptions.errorCallback);
        if (errors) {
          deleteProgramAndShaders(gl2, program2, shaderSet);
        }
        return errors;
      }
      if (progOptions.callback) {
        waitForProgramLinkCompletionAsync(gl, program).then(() => {
          const errors = hasErrors(gl, program);
          progOptions.callback(errors, errors ? void 0 : program);
        });
        return void 0;
      }
      return hasErrors(gl, program) ? void 0 : program;
    }
    function wrapCallbackFnToAsyncFn(fn) {
      return function(gl, arg1, ...args) {
        return new Promise((resolve7, reject) => {
          const programOptions = getProgramOptions(...args);
          programOptions.callback = (err, program) => {
            if (err) {
              reject(err);
            } else {
              resolve7(program);
            }
          };
          fn(gl, arg1, programOptions);
        });
      };
    }
    var createProgramAsync = wrapCallbackFnToAsyncFn(createProgram2);
    var createProgramInfoAsync = wrapCallbackFnToAsyncFn(createProgramInfo);
    async function waitForProgramLinkCompletionAsync(gl, program) {
      const ext = gl.getExtension("KHR_parallel_shader_compile");
      const checkFn = ext ? (gl2, program2) => gl2.getProgramParameter(program2, ext.COMPLETION_STATUS_KHR) : () => true;
      let waitTime = 0;
      do {
        await wait(waitTime);
        waitTime = 1e3 / 60;
      } while (!checkFn(gl, program));
    }
    async function waitForAllProgramsLinkCompletionAsync(gl, programs) {
      for (const program of Object.values(programs)) {
        await waitForProgramLinkCompletionAsync(gl, program);
      }
    }
    function getProgramErrors(gl, program, errFn) {
      errFn = errFn || error;
      const linked = gl.getProgramParameter(program, LINK_STATUS);
      if (!linked) {
        const lastError = gl.getProgramInfoLog(program);
        errFn(`Error in program linking: ${lastError}`);
        const shaders = gl.getAttachedShaders(program);
        const errors = shaders.map((shader) => checkShaderStatus(gl, gl.getShaderParameter(shader, gl.SHADER_TYPE), shader, errFn));
        return `${lastError}
  ${errors.filter((_) => _).join("\n")}`;
      }
      return void 0;
    }
    function createProgramFromSources(gl, shaderSources, opt_attribs, opt_locations, opt_errorCallback) {
      return createProgram2(gl, shaderSources, opt_attribs, opt_locations, opt_errorCallback);
    }
    function isBuiltIn(info) {
      const name = info.name;
      return name.startsWith("gl_") || name.startsWith("webgl_");
    }
    var tokenRE = /(\.|\[|]|\w+)/g;
    var isDigit = (s) => s >= "0" && s <= "9";
    function addSetterToUniformTree(fullPath, setter, node, uniformSetters) {
      const tokens = fullPath.split(tokenRE).filter((s) => s !== "");
      let tokenNdx = 0;
      let path = "";
      for (; ; ) {
        const token = tokens[tokenNdx++];
        path += token;
        const isArrayIndex = isDigit(token[0]);
        const accessor = isArrayIndex ? parseInt(token) : token;
        if (isArrayIndex) {
          path += tokens[tokenNdx++];
        }
        const isLastToken = tokenNdx === tokens.length;
        if (isLastToken) {
          node[accessor] = setter;
          break;
        } else {
          const token2 = tokens[tokenNdx++];
          const isArray = token2 === "[";
          const child = node[accessor] || (isArray ? [] : {});
          node[accessor] = child;
          node = child;
          uniformSetters[path] = uniformSetters[path] || /* @__PURE__ */ (function(node2) {
            return function(value) {
              setUniformTree(node2, value);
            };
          })(child);
          path += token2;
        }
      }
    }
    function createUniformSetters(gl, program) {
      let textureUnit = 0;
      function createUniformSetter(program2, uniformInfo, location2) {
        const isArray = uniformInfo.name.endsWith("[0]");
        const type = uniformInfo.type;
        const typeInfo = typeMap[type];
        if (!typeInfo) {
          throw new Error(`unknown type: 0x${type.toString(16)}`);
        }
        let setter;
        if (typeInfo.bindPoint) {
          const unit = textureUnit;
          textureUnit += uniformInfo.size;
          if (isArray) {
            setter = typeInfo.arraySetter(gl, type, unit, location2, uniformInfo.size);
          } else {
            setter = typeInfo.setter(gl, type, unit, location2, uniformInfo.size);
          }
        } else {
          if (typeInfo.arraySetter && isArray) {
            setter = typeInfo.arraySetter(gl, location2);
          } else {
            setter = typeInfo.setter(gl, location2);
          }
        }
        setter.location = location2;
        return setter;
      }
      const uniformSetters = {};
      const uniformTree = {};
      const numUniforms = gl.getProgramParameter(program, ACTIVE_UNIFORMS);
      for (let ii = 0; ii < numUniforms; ++ii) {
        const uniformInfo = gl.getActiveUniform(program, ii);
        if (isBuiltIn(uniformInfo)) {
          continue;
        }
        let name = uniformInfo.name;
        if (name.endsWith("[0]")) {
          name = name.substr(0, name.length - 3);
        }
        const location2 = gl.getUniformLocation(program, uniformInfo.name);
        if (location2) {
          const setter = createUniformSetter(program, uniformInfo, location2);
          uniformSetters[name] = setter;
          addSetterToUniformTree(name, setter, uniformTree, uniformSetters);
        }
      }
      return uniformSetters;
    }
    function createTransformFeedbackInfo(gl, program) {
      const info = {};
      const numVaryings = gl.getProgramParameter(program, TRANSFORM_FEEDBACK_VARYINGS);
      for (let ii = 0; ii < numVaryings; ++ii) {
        const varying = gl.getTransformFeedbackVarying(program, ii);
        info[varying.name] = {
          index: ii,
          type: varying.type,
          size: varying.size
        };
      }
      return info;
    }
    function createUniformBlockSpecFromProgram(gl, program) {
      const numUniforms = gl.getProgramParameter(program, ACTIVE_UNIFORMS);
      const uniformData = [];
      const uniformIndices = [];
      for (let ii = 0; ii < numUniforms; ++ii) {
        uniformIndices.push(ii);
        uniformData.push({});
        const uniformInfo = gl.getActiveUniform(program, ii);
        uniformData[ii].name = uniformInfo.name;
      }
      [
        ["UNIFORM_TYPE", "type"],
        ["UNIFORM_SIZE", "size"],
        // num elements
        ["UNIFORM_BLOCK_INDEX", "blockNdx"],
        ["UNIFORM_OFFSET", "offset"]
      ].forEach(function(pair) {
        const pname = pair[0];
        const key = pair[1];
        gl.getActiveUniforms(program, uniformIndices, gl[pname]).forEach(function(value, ndx) {
          uniformData[ndx][key] = value;
        });
      });
      const blockSpecs = {};
      const numUniformBlocks = gl.getProgramParameter(program, ACTIVE_UNIFORM_BLOCKS);
      for (let ii = 0; ii < numUniformBlocks; ++ii) {
        const name = gl.getActiveUniformBlockName(program, ii);
        const blockSpec = {
          index: gl.getUniformBlockIndex(program, name),
          usedByVertexShader: gl.getActiveUniformBlockParameter(program, ii, UNIFORM_BLOCK_REFERENCED_BY_VERTEX_SHADER),
          usedByFragmentShader: gl.getActiveUniformBlockParameter(program, ii, UNIFORM_BLOCK_REFERENCED_BY_FRAGMENT_SHADER),
          size: gl.getActiveUniformBlockParameter(program, ii, UNIFORM_BLOCK_DATA_SIZE),
          uniformIndices: gl.getActiveUniformBlockParameter(program, ii, UNIFORM_BLOCK_ACTIVE_UNIFORM_INDICES)
        };
        blockSpec.used = blockSpec.usedByVertexShader || blockSpec.usedByFragmentShader;
        blockSpecs[name] = blockSpec;
      }
      return {
        blockSpecs,
        uniformData
      };
    }
    function setUniformTree(tree, values) {
      for (const name in values) {
        const prop = tree[name];
        if (typeof prop === "function") {
          prop(values[name]);
        } else {
          setUniformTree(tree[name], values[name]);
        }
      }
    }
    function setUniforms(setters, ...args) {
      const actualSetters = setters.uniformSetters || setters;
      const numArgs = args.length;
      for (let aNdx = 0; aNdx < numArgs; ++aNdx) {
        const values = args[aNdx];
        if (Array.isArray(values)) {
          const numValues = values.length;
          for (let ii = 0; ii < numValues; ++ii) {
            setUniforms(actualSetters, values[ii]);
          }
        } else {
          for (const name in values) {
            const setter = actualSetters[name];
            if (setter) {
              setter(values[name]);
            }
          }
        }
      }
    }
    function createAttributeSetters(gl, program) {
      const attribSetters = {};
      const numAttribs = gl.getProgramParameter(program, ACTIVE_ATTRIBUTES);
      for (let ii = 0; ii < numAttribs; ++ii) {
        const attribInfo = gl.getActiveAttrib(program, ii);
        if (isBuiltIn(attribInfo)) {
          continue;
        }
        const index = gl.getAttribLocation(program, attribInfo.name);
        const typeInfo = attrTypeMap[attribInfo.type];
        const setter = typeInfo.setter(gl, index, typeInfo);
        setter.location = index;
        attribSetters[attribInfo.name] = setter;
      }
      return attribSetters;
    }
    function setAttributes(setters, buffers) {
      for (const name in buffers) {
        const setter = setters[name];
        if (setter) {
          setter(buffers[name]);
        }
      }
    }
    function setBuffersAndAttributes(gl, programInfo, buffers) {
      if (buffers.vertexArrayObject) {
        gl.bindVertexArray(buffers.vertexArrayObject);
      } else {
        setAttributes(programInfo.attribSetters || programInfo, buffers.attribs);
        if (buffers.indices) {
          gl.bindBuffer(ELEMENT_ARRAY_BUFFER$1, buffers.indices);
        }
      }
    }
    function createProgramInfoFromProgram(gl, program) {
      const uniformSetters = createUniformSetters(gl, program);
      const attribSetters = createAttributeSetters(gl, program);
      const programInfo = {
        program,
        uniformSetters,
        attribSetters,
        uniformLocations: Object.fromEntries(Object.entries(uniformSetters).map(([k, v]) => [k, v.location])),
        attribLocations: Object.fromEntries(Object.entries(attribSetters).map(([k, v]) => [k, v.location]))
      };
      if (isWebGL2(gl)) {
        programInfo.uniformBlockSpec = createUniformBlockSpecFromProgram(gl, program);
        programInfo.transformFeedbackInfo = createTransformFeedbackInfo(gl, program);
      }
      return programInfo;
    }
    var notIdRE = /\s|{|}|;/;
    function createProgramInfo(gl, shaderSources, opt_attribs, opt_locations, opt_errorCallback) {
      const progOptions = getProgramOptions(opt_attribs, opt_locations, opt_errorCallback);
      const errors = [];
      shaderSources = shaderSources.map(function(source) {
        if (!notIdRE.test(source)) {
          const script = getElementById(source);
          if (!script) {
            const err = `no element with id: ${source}`;
            progOptions.errorCallback(err);
            errors.push(err);
          } else {
            source = script.text;
          }
        }
        return source;
      });
      if (errors.length) {
        return reportError(progOptions, "");
      }
      const origCallback = progOptions.callback;
      if (origCallback) {
        progOptions.callback = (err, program2) => {
          origCallback(err, err ? void 0 : createProgramInfoFromProgram(gl, program2));
        };
      }
      const program = createProgramFromSources(gl, shaderSources, progOptions);
      if (!program) {
        return null;
      }
      return createProgramInfoFromProgram(gl, program);
    }
    function checkAllPrograms(gl, programs, programSpecs, noDeleteShadersSet, programOptions) {
      for (const [name, program] of Object.entries(programs)) {
        const options = { ...programOptions };
        const spec = programSpecs[name];
        if (!Array.isArray(spec)) {
          Object.assign(options, spec);
        }
        const errors = getProgramErrors(gl, program, options.errorCallback);
        if (errors) {
          for (const program2 of Object.values(programs)) {
            const shaders = gl.getAttachedShaders(program2);
            gl.deleteProgram(program2);
            for (const shader of shaders) {
              if (!noDeleteShadersSet.has(shader)) {
                gl.deleteShader(shader);
              }
            }
          }
          return errors;
        }
      }
      return void 0;
    }
    function createPrograms(gl, programSpecs, programOptions = {}) {
      const noDeleteShadersSet = /* @__PURE__ */ new Set();
      const programs = Object.fromEntries(Object.entries(programSpecs).map(([name, spec]) => {
        const options = { ...programOptions };
        const shaders = Array.isArray(spec) ? spec : spec.shaders;
        if (!Array.isArray(spec)) {
          Object.assign(options, spec);
        }
        shaders.forEach(noDeleteShadersSet.add, noDeleteShadersSet);
        return [name, createProgramNoCheck(gl, shaders, options)];
      }));
      if (programOptions.callback) {
        waitForAllProgramsLinkCompletionAsync(gl, programs).then(() => {
          const errors2 = checkAllPrograms(gl, programs, programSpecs, noDeleteShadersSet, programOptions);
          programOptions.callback(errors2, errors2 ? void 0 : programs);
        });
        return void 0;
      }
      const errors = checkAllPrograms(gl, programs, programSpecs, noDeleteShadersSet, programOptions);
      return errors ? void 0 : programs;
    }
    function createProgramInfos(gl, programSpecs, programOptions) {
      programOptions = getProgramOptions(programOptions);
      function createProgramInfosForPrograms(gl2, programs2) {
        return Object.fromEntries(Object.entries(programs2).map(
          ([name, program]) => [name, createProgramInfoFromProgram(gl2, program)]
        ));
      }
      const origCallback = programOptions.callback;
      if (origCallback) {
        programOptions.callback = (err, programs2) => {
          origCallback(err, err ? void 0 : createProgramInfosForPrograms(gl, programs2));
        };
      }
      const programs = createPrograms(gl, programSpecs, programOptions);
      if (origCallback || !programs) {
        return void 0;
      }
      return createProgramInfosForPrograms(gl, programs);
    }
    var createProgramsAsync = wrapCallbackFnToAsyncFn(createPrograms);
    var createProgramInfosAsync = wrapCallbackFnToAsyncFn(createProgramInfos);
    var TRIANGLES = 4;
    var UNSIGNED_SHORT = 5123;
    function drawBufferInfo(gl, bufferInfo, type, count, offset, instanceCount) {
      type = type === void 0 ? TRIANGLES : type;
      const indices = bufferInfo.indices;
      const elementType = bufferInfo.elementType;
      const numElements = count === void 0 ? bufferInfo.numElements : count;
      offset = offset === void 0 ? 0 : offset;
      if (elementType || indices) {
        if (instanceCount !== void 0) {
          gl.drawElementsInstanced(type, numElements, elementType === void 0 ? UNSIGNED_SHORT : bufferInfo.elementType, offset, instanceCount);
        } else {
          gl.drawElements(type, numElements, elementType === void 0 ? UNSIGNED_SHORT : bufferInfo.elementType, offset);
        }
      } else {
        if (instanceCount !== void 0) {
          gl.drawArraysInstanced(type, offset, numElements, instanceCount);
        } else {
          gl.drawArrays(type, offset, numElements);
        }
      }
    }
    var DEPTH_COMPONENT = 6402;
    var DEPTH_COMPONENT24 = 33190;
    var DEPTH_COMPONENT32F = 36012;
    var DEPTH24_STENCIL8 = 35056;
    var DEPTH32F_STENCIL8 = 36013;
    var RGBA4 = 32854;
    var RGB5_A1 = 32855;
    var RGB565 = 36194;
    var DEPTH_COMPONENT16 = 33189;
    var STENCIL_INDEX = 6401;
    var STENCIL_INDEX8 = 36168;
    var DEPTH_STENCIL = 34041;
    var DEPTH_ATTACHMENT = 36096;
    var STENCIL_ATTACHMENT = 36128;
    var DEPTH_STENCIL_ATTACHMENT = 33306;
    var attachmentsByFormat = {};
    attachmentsByFormat[DEPTH_STENCIL] = DEPTH_STENCIL_ATTACHMENT;
    attachmentsByFormat[STENCIL_INDEX] = STENCIL_ATTACHMENT;
    attachmentsByFormat[STENCIL_INDEX8] = STENCIL_ATTACHMENT;
    attachmentsByFormat[DEPTH_COMPONENT] = DEPTH_ATTACHMENT;
    attachmentsByFormat[DEPTH_COMPONENT16] = DEPTH_ATTACHMENT;
    attachmentsByFormat[DEPTH_COMPONENT24] = DEPTH_ATTACHMENT;
    attachmentsByFormat[DEPTH_COMPONENT32F] = DEPTH_ATTACHMENT;
    attachmentsByFormat[DEPTH24_STENCIL8] = DEPTH_STENCIL_ATTACHMENT;
    attachmentsByFormat[DEPTH32F_STENCIL8] = DEPTH_STENCIL_ATTACHMENT;
    var renderbufferFormats = {};
    renderbufferFormats[RGBA4] = true;
    renderbufferFormats[RGB5_A1] = true;
    renderbufferFormats[RGB565] = true;
    renderbufferFormats[DEPTH_STENCIL] = true;
    renderbufferFormats[DEPTH_COMPONENT16] = true;
    renderbufferFormats[STENCIL_INDEX] = true;
    renderbufferFormats[STENCIL_INDEX8] = true;
    var defaults3 = {
      addExtensionsToContext: true
    };
    var prefixRE = /^(.*?)_/;
    function addExtensionToContext(gl, extensionName) {
      glEnumToString(gl, 0);
      const ext = gl.getExtension(extensionName);
      if (ext) {
        const enums = {};
        const fnSuffix = prefixRE.exec(extensionName)[1];
        const enumSuffix = "_" + fnSuffix;
        for (const key in ext) {
          const value = ext[key];
          const isFunc = typeof value === "function";
          const suffix = isFunc ? fnSuffix : enumSuffix;
          let name = key;
          if (key.endsWith(suffix)) {
            name = key.substring(0, key.length - suffix.length);
          }
          if (gl[name] !== void 0) {
            if (!isFunc && gl[name] !== value) {
              warn$1(name, gl[name], value, key);
            }
          } else {
            if (isFunc) {
              gl[name] = /* @__PURE__ */ (function(origFn) {
                return function() {
                  return origFn.apply(ext, arguments);
                };
              })(value);
            } else {
              gl[name] = value;
              enums[name] = value;
            }
          }
        }
        enums.constructor = {
          name: ext.constructor.name
        };
        glEnumToString(enums, 0);
      }
      return ext;
    }
    var supportedExtensions = [
      "ANGLE_instanced_arrays",
      "EXT_blend_minmax",
      "EXT_color_buffer_float",
      "EXT_color_buffer_half_float",
      "EXT_disjoint_timer_query",
      "EXT_disjoint_timer_query_webgl2",
      "EXT_frag_depth",
      "EXT_sRGB",
      "EXT_shader_texture_lod",
      "EXT_texture_compression_bptc",
      "EXT_texture_compression_rgtc",
      "EXT_texture_filter_anisotropic",
      "OES_element_index_uint",
      "OES_standard_derivatives",
      "OES_texture_float",
      "OES_texture_float_linear",
      "OES_texture_half_float",
      "OES_texture_half_float_linear",
      "OES_vertex_array_object",
      "WEBGL_color_buffer_float",
      "WEBGL_compressed_texture_atc",
      "WEBGL_compressed_texture_etc1",
      "WEBGL_compressed_texture_etc",
      "WEBGL_compressed_texture_pvrtc",
      "WEBGL_compressed_texture_s3tc",
      "WEBGL_compressed_texture_s3tc_srgb",
      "WEBGL_depth_texture",
      "WEBGL_draw_buffers"
    ];
    function addExtensionsToContext(gl) {
      for (let ii = 0; ii < supportedExtensions.length; ++ii) {
        addExtensionToContext(gl, supportedExtensions[ii]);
      }
    }
    function createContext2(canvas, opt_attribs) {
      const names = ["webgl2", "webgl", "experimental-webgl"];
      let context = null;
      for (let ii = 0; ii < names.length; ++ii) {
        context = canvas.getContext(names[ii], opt_attribs);
        if (context) {
          if (defaults3.addExtensionsToContext) {
            addExtensionsToContext(context);
          }
          break;
        }
      }
      return context;
    }
    function getContext(canvas, opt_attribs) {
      const gl = createContext2(canvas, opt_attribs);
      return gl;
    }
    function resizeCanvasToDisplaySize(canvas, multiplier) {
      multiplier = multiplier || 1;
      multiplier = Math.max(0, multiplier);
      const width = canvas.clientWidth * multiplier | 0;
      const height = canvas.clientHeight * multiplier | 0;
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        return true;
      }
      return false;
    }

    // folia/src/components/visualizer/backgrounds/sora/SoraBackground.tsx
    var PARTICLE_COUNT = 150;
    var VERTEX_SHADER2 = `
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
  `;
    var FRAGMENT_SHADER2 = `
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
  `;
    var SoraBackground = ({ theme, isDaylight, paused = false, blendMs = 0, blendProgress }) => {
      const canvasRef = useRef(null);
      const animationRef = useRef(null);
      const timeRef = useRef(0);
      const invalidateRef = useRef(null);
      const [primaryColor, accentColor] = useBlendedColors([theme.primaryColor, theme.accentColor], blendMs, blendProgress);
      const primaryColorChannels = parseColorChannels(primaryColor) || (isDaylight ? { r: 0, g: 0, b: 0 } : { r: 255, g: 255, b: 255 });
      const particleColor = [
        primaryColorChannels.r / 255,
        primaryColorChannels.g / 255,
        primaryColorChannels.b / 255
      ];
      const accentColorChannels = parseColorChannels(accentColor) || primaryColorChannels;
      const particleAccentColor = [
        accentColorChannels.r / 255,
        accentColorChannels.g / 255,
        accentColorChannels.b / 255
      ];
      const bgColor = isDaylight ? [1, 1, 1] : [0, 0, 0];
      const pausedRef = useRef(paused);
      const particleColorRef = useRef(particleColor);
      const particleAccentColorRef = useRef(particleAccentColor);
      const bgColorRef = useRef(bgColor);
      pausedRef.current = paused;
      particleColorRef.current = particleColor;
      particleAccentColorRef.current = particleAccentColor;
      bgColorRef.current = bgColor;
      useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const gl = getContext(canvas, { alpha: false, depth: false, antialias: false });
        if (!gl) return;
        const programInfo = createProgramInfo(gl, [VERTEX_SHADER2, FRAGMENT_SHADER2], (err) => {
          console.error("SoraBackground twgl program error:", err);
        });
        if (!programInfo) return;
        const indices = new Float32Array(PARTICLE_COUNT);
        for (let i = 0; i < PARTICLE_COUNT; i++) {
          indices[i] = i;
        }
        const arrays = {
          a_index: { numComponents: 1, data: indices }
        };
        const bufferInfo = createBufferInfoFromArrays(gl, arrays);
        let lastTimestamp = null;
        const invalidate = () => {
          if (animationRef.current === null) {
            animationRef.current = requestAnimationFrame(render);
          }
        };
        const render = (now) => {
          animationRef.current = null;
          if (!pausedRef.current && lastTimestamp !== null) {
            const delta = (now - lastTimestamp) / 1e3;
            timeRef.current += delta;
          }
          lastTimestamp = pausedRef.current ? null : now;
          resizeCanvasToDisplaySize(canvas);
          gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
          const currentBgColor = bgColorRef.current;
          gl.clearColor(currentBgColor[0], currentBgColor[1], currentBgColor[2], 1);
          gl.clear(gl.COLOR_BUFFER_BIT);
          gl.enable(gl.BLEND);
          gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
          const uniforms = {
            u_resolution: [gl.canvas.width, gl.canvas.height],
            u_time: timeRef.current,
            u_particle_color: particleColorRef.current,
            u_particle_accent_color: particleAccentColorRef.current
          };
          gl.useProgram(programInfo.program);
          setBuffersAndAttributes(gl, programInfo, bufferInfo);
          setUniforms(programInfo, uniforms);
          drawBufferInfo(gl, bufferInfo, gl.POINTS);
          if (!pausedRef.current) invalidate();
        };
        const resizeObserver = new ResizeObserver(invalidate);
        resizeObserver.observe(canvas);
        invalidateRef.current = invalidate;
        invalidate();
        return () => {
          invalidateRef.current = null;
          resizeObserver.disconnect();
          if (animationRef.current !== null) {
            cancelAnimationFrame(animationRef.current);
            animationRef.current = null;
          }
          gl.deleteProgram(programInfo.program);
          if (bufferInfo.attribs && bufferInfo.attribs.a_index && bufferInfo.attribs.a_index.buffer) {
            gl.deleteBuffer(bufferInfo.attribs.a_index.buffer);
          }
        };
      }, []);
      useEffect(() => {
        invalidateRef.current?.();
      }, [paused, isDaylight, primaryColor, accentColor]);
      return /* @__PURE__ */ jsx(
        "canvas",
        {
          ref: canvasRef,
          className: "absolute inset-0 w-full h-full block pointer-events-none",
          style: {
            width: "100%",
            height: "100%",
            willChange: "transform",
            transform: "translateZ(0)"
          }
        }
      );
    };
    var SoraBackground_default = SoraBackground;

    // folia/src/components/visualizer/backgrounds/sora/entry.tsx
    var entry_default5 = defineVisualizerBackground({
      mode: "sora",
      order: 50,
      labelKey: "options.visualizerBackgroundModeSora",
      labelFallback: "Sora",
      // 空：稀疏星点
      glyph: /* @__PURE__ */ jsxs(Fragment2, { children: [
        /* @__PURE__ */ jsx("path", { d: "M12 5.5l1.2 2.9 2.9 1.2-2.9 1.2L12 13.7l-1.2-2.9-2.9-1.2 2.9-1.2z" }),
        /* @__PURE__ */ jsx("path", { d: "M5.5 16.5h.01M18 15.5h.01M7 7h.01", strokeWidth: "2.2", opacity: "0.5" })
      ] }),
      command: {
        title: "Background: Sora",
        description: "Switch background to Sora (starry sky) layout",
        keywords: ["sora", "starry sky", "star", "\u661F\u7A7A", "\u7A7A", "\u80CC\u666F\u5207\u6362\u5230 \u7A7A", "\u80CC\u666F\u5207\u6362\u5230\u7A7A", "\u80CC\u666F\u5207\u6362\u5230Sora", "\u80CC\u666F\u5207\u6362\u5230\u661F\u7A7A"]
      },
      // No `song`: the stars draw the theme colours only, and blend to new ones in place (blendMs).
      // Blank mode never mounts the WebGL canvas: just a static black (night) / white (daylight) frame.
      // Static mode intentionally freezes the starfield, matching the shared background contract.
      render: ({ config, theme, isDaylight, paused, staticMode, blendMs, blendProgress }) => /* @__PURE__ */ jsx("div", { className: "absolute inset-0 z-0", style: { backgroundColor: isDaylight ? "#ffffff" : "#000000" }, children: !config?.sora?.tuning?.blank && /* @__PURE__ */ jsx(SoraBackground_default, { theme, isDaylight, paused: paused || staticMode, blendMs, blendProgress }) }),
      renderSettingsPanel: ({ config, actions, t }) => /* @__PURE__ */ jsx(
        settings_card_default,
        {
          t,
          tuning: config?.sora?.tuning ?? DEFAULT_SORA_BACKGROUND_TUNING,
          onTuningChange: actions?.sora?.onTuningChange
        }
      ),
      renderQuickControls: ({ config, actions, t }) => {
        const tuning = config?.sora?.tuning ?? DEFAULT_SORA_BACKGROUND_TUNING;
        return /* @__PURE__ */ jsx(
          QuickControlToggle,
          {
            active: tuning.blank,
            label: t("options.soraBlank"),
            onToggle: () => actions?.sora?.onTuningChange?.({ blank: !tuning.blank }),
            children: /* @__PURE__ */ jsx(Square, { size: 14 })
          }
        );
      },
      resetSettings: (actions) => actions?.sora?.onResetTuning?.()
    });

    // folia/src/components/visualizer/backgrounds/url/UrlBackgroundLayer.tsx
    init_react_shim();
    var UrlBackgroundLayer = ({
      urlBackgroundList = [],
      urlBackgroundSelectedId = null
    }) => {
      const selectedItem = useMemo(
        () => sanitizeUrlBackgroundItem(urlBackgroundList.find((item) => item.id === urlBackgroundSelectedId)),
        [urlBackgroundList, urlBackgroundSelectedId]
      );
      const containerRef = useRef(null);
      const [ready, setReady] = useState(false);
      useEffect(() => {
        setReady(false);
        const el = containerRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          setReady(true);
          return;
        }
        const observer = new ResizeObserver((entries2) => {
          for (const entry of entries2) {
            const { width, height } = entry.contentRect;
            if (width > 0 && height > 0) {
              setReady(true);
              observer.disconnect();
            }
          }
        });
        observer.observe(el);
        return () => {
          observer.disconnect();
        };
      }, [selectedItem]);
      if (!selectedItem?.url) return null;
      return /* @__PURE__ */ jsxs("div", { ref: containerRef, className: "absolute inset-0 z-0 overflow-hidden", children: [
        ready && /* @__PURE__ */ jsx(
          "iframe",
          {
            src: selectedItem.url,
            title: selectedItem.note || selectedItem.url,
            className: "w-full h-full border-0",
            style: {
              pointerEvents: "none"
            },
            sandbox: "allow-scripts",
            allowFullScreen: true
          },
          selectedItem.url
        ),
        /* @__PURE__ */ jsx(
          "div",
          {
            className: "absolute inset-0",
            style: {
              background: "linear-gradient(to bottom, rgba(0,0,0,0.15), rgba(0,0,0,0.35))",
              pointerEvents: "none"
            }
          }
        )
      ] });
    };
    var UrlBackgroundLayer_default = UrlBackgroundLayer;

    // folia/src/components/visualizer/backgrounds/url/entry.tsx
    var entry_default6 = defineVisualizerBackground({
      mode: "url",
      order: 40,
      labelKey: "options.visualizerBackgroundModeUrl",
      labelFallback: "Embed",
      // 嵌入：网页框
      glyph: /* @__PURE__ */ jsxs(Fragment2, { children: [
        /* @__PURE__ */ jsx("rect", { x: "3.5", y: "5", width: "17", height: "14", rx: "2" }),
        /* @__PURE__ */ jsx("path", { d: "M3.5 9.5h17", opacity: "0.55" })
      ] }),
      command: {
        title: "Background: Embedded Background",
        description: "Switch background to embedded webpage mode",
        keywords: ["embedded background", "embed background", "background embed", "background url", "url background", "url", "webpage", "\u5D4C\u5165\u80CC\u666F", "\u7F51\u9875\u80CC\u666F", "\u80CC\u666F\u5207\u6362\u5230 \u5D4C\u5165\u80CC\u666F", "\u80CC\u666F\u5207\u6362\u5230\u5D4C\u5165\u80CC\u666F"]
      },
      render: ({ config }) => /* @__PURE__ */ jsx(
        UrlBackgroundLayer_default,
        {
          urlBackgroundList: config?.url?.items,
          urlBackgroundSelectedId: config?.url?.selectedId
        }
      ),
      renderSettingsPanel: ({ config, actions, ...props }) => /* @__PURE__ */ jsx(
        UrlBackgroundSettingsCard,
        {
          ...props,
          urlBackgroundList: config?.url?.items,
          urlBackgroundSelectedId: config?.url?.selectedId,
          onAddUrlBackgroundItem: actions?.url?.onAdd,
          onUpdateUrlBackgroundItem: actions?.url?.onUpdate,
          onDeleteUrlBackgroundItem: actions?.url?.onDelete,
          onSetUrlBackgroundSelectedId: actions?.url?.onSelect
        }
      )
    });

    // folia/src/components/visualizer/backgrounds/registry.tsx
    var ENTRIES = [
      entry_default,
      entry_default3,
      entry_default4,
      entry_default2,
      entry_default5,
      entry_default6
    ].sort((left, right) => left.order - right.order);
    var BY_MODE = {};
    for (const entry of ENTRIES) {
      BY_MODE[entry.mode] = entry;
    }
    var VISUALIZER_BACKGROUND_REGISTRY = ENTRIES;
    var hasVisualizerBackgroundMode = (mode) => typeof mode === "string" && Boolean(BY_MODE[mode]);
    var getVisualizerBackgroundRegistryEntry = (mode) => BY_MODE[mode] ?? BY_MODE[DEFAULT_VISUALIZER_BACKGROUND_MODE] ?? ENTRIES[0];
    var VISUALIZER_BACKGROUND_MODE_IDS = ENTRIES.map((entry) => entry.mode);

    // folia/src/components/visualizer/VisualizerHarmonyOverlay.tsx
    init_react_shim();

    // folia/src/utils/fontStacks.ts
    var MIN_FONT_WEIGHT = 100;
    var MAX_FONT_WEIGHT = 900;
    var FONT_WEIGHT_STEP = 10;
    var normalizeFontWeight = (fontWeight) => {
      if (typeof fontWeight !== "number" || !Number.isFinite(fontWeight)) return null;
      const clamped = Math.min(MAX_FONT_WEIGHT, Math.max(MIN_FONT_WEIGHT, fontWeight));
      return Math.round(clamped / FONT_WEIGHT_STEP) * FONT_WEIGHT_STEP;
    };
    var resolveThemeFontWeight = (theme, fallback) => normalizeFontWeight(theme?.fontWeight) ?? fallback;
    var SUGAR_SERIF_FAMILY = '"\u7345\u5C3E\u56DB\u5B63\u6625\u52A0\u7CD6SC"';
    var BUILTIN_FONT_STACKS = {
      sans: '"Inter", "Noto Sans CJK SC", "Noto Sans JP", "Source Han Sans SC", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Helvetica Neue", Arial, sans-serif',
      serif: `${SUGAR_SERIF_FAMILY}, "Iowan Old Style", "Noto Serif CJK SC", "Noto Serif JP", "Source Han Serif SC", "Songti SC", "STSong", "Georgia", serif`,
      mono: '"IBM Plex Mono", "Sarasa Mono SC", "Noto Sans Mono CJK SC", "Noto Sans Mono", "SFMono-Regular", Consolas, monospace'
    };
    var TRANSLATION_FONT_STACKS = {
      sans: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", "Inter", "Helvetica Neue", Arial, "Noto Sans CJK SC", "Source Han Sans SC", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans JP", "Source Han Sans JP", "Hiragino Sans", "Yu Gothic", Meiryo, sans-serif',
      serif: `${SUGAR_SERIF_FAMILY}, "Folia Noto Serif SC", "Iowan Old Style", Georgia, "Times New Roman", "Noto Serif CJK SC", "Source Han Serif SC", "Songti SC", "STSong", "SimSun", "Noto Serif JP", "Source Han Serif JP", "Yu Mincho", "MS PMincho", serif`,
      mono: 'Consolas, "IBM Plex Mono", "SFMono-Regular", Menlo, Monaco, "Sarasa Mono SC", "Noto Sans Mono CJK SC", "SimHei", "DengXian", "Microsoft YaHei UI", "Microsoft YaHei", "Noto Sans Mono CJK JP", "MS Gothic", monospace'
    };
    var CSS_GENERIC_FONT_FAMILIES = /* @__PURE__ */ new Set([
      "serif",
      "sans-serif",
      "monospace",
      "cursive",
      "fantasy",
      "system-ui",
      "ui-serif",
      "ui-sans-serif",
      "ui-monospace",
      "ui-rounded",
      "emoji",
      "math",
      "fangsong"
    ]);
    var quoteFontFamily = (fontFamily) => `"${fontFamily.replace(/["\\]/g, "\\$&")}"`;
    var normalizeFontFamilyName = (fontFamily) => fontFamily.trim().replace(/^['"]|['"]$/g, "").trim();
    var formatFontFamily = (fontFamily) => {
      const normalized = normalizeFontFamilyName(fontFamily);
      if (!normalized) return null;
      return CSS_GENERIC_FONT_FAMILIES.has(normalized.toLowerCase()) ? normalized : quoteFontFamily(normalized);
    };
    var normalizeFontFamilyStack = (fontFamilies) => {
      const seen = /* @__PURE__ */ new Set();
      const stack = [];
      fontFamilies?.forEach((fontFamily) => {
        const normalized = normalizeFontFamilyName(fontFamily ?? "");
        if (!normalized) return;
        const key = normalized.toLocaleLowerCase();
        if (seen.has(key)) return;
        seen.add(key);
        stack.push(normalized);
      });
      return stack;
    };
    var buildCustomFontFamilyStack = (theme) => {
      const familiesToNormalize = [
        ...theme.fontFamily ? [theme.fontFamily] : [],
        ...theme.fontFamilyStack ?? []
      ];
      if (familiesToNormalize.length === 0) {
        return [];
      }
      return normalizeFontFamilyStack(familiesToNormalize).map(formatFontFamily).filter((fontFamily) => Boolean(fontFamily));
    };
    var getBuiltinThemeFontStack = (fontStyle) => {
      return BUILTIN_FONT_STACKS[fontStyle] ?? BUILTIN_FONT_STACKS.sans;
    };
    var resolveThemeFontStack = (theme) => {
      const fallbackStack = getBuiltinThemeFontStack(theme.fontStyle);
      const customFontStack = buildCustomFontFamilyStack(theme);
      if (customFontStack.length === 0) {
        return fallbackStack;
      }
      return `${customFontStack.join(", ")}, ${fallbackStack}`;
    };
    var resolveThemeTranslationFontStack = (theme) => {
      const fallbackStack = TRANSLATION_FONT_STACKS[theme.fontStyle] ?? TRANSLATION_FONT_STACKS.sans;
      const customFontStack = buildCustomFontFamilyStack(theme);
      if (customFontStack.length === 0) {
        return fallbackStack;
      }
      return `${customFontStack.join(", ")}, ${fallbackStack}`;
    };

    // folia/src/utils/lyrics/graphemeTiming.ts
    var graphemeSegmenter = typeof Intl !== "undefined" && Intl.Segmenter ? new Intl.Segmenter(void 0, { granularity: "grapheme" }) : null;
    var splitLyricGraphemes = (text) => {
      if (!text) {
        return [];
      }
      if (graphemeSegmenter) {
        return Array.from(graphemeSegmenter.segment(text), ({ segment }) => segment);
      }
      return Array.from(text);
    };
    var buildEvenGraphemeTimings = (text, startTime, endTime, wordIndex) => {
      const graphemes = splitLyricGraphemes(text);
      if (graphemes.length === 0) {
        return [];
      }
      const duration = Math.max(endTime - startTime, 0);
      const unitDuration = duration / graphemes.length;
      return graphemes.map((char, index) => ({
        char,
        startTime: startTime + unitDuration * index,
        endTime: index === graphemes.length - 1 ? endTime : startTime + unitDuration * (index + 1),
        ...typeof wordIndex === "number" ? { wordIndex } : {}
      }));
    };
    var buildWordGraphemeTimings = (word, wordIndex) => {
      if (!word.syllables?.length) {
        return buildEvenGraphemeTimings(word.text, word.startTime, word.endTime, wordIndex);
      }
      return word.syllables.flatMap(
        (syllable) => buildEvenGraphemeTimings(syllable.text, syllable.startTime, syllable.endTime, wordIndex)
      );
    };
    var findGraphemeSequence = (source, target, fromIndex) => {
      if (target.length === 0) {
        return fromIndex;
      }
      for (let index = fromIndex; index <= source.length - target.length; index += 1) {
        let matched = true;
        for (let targetIndex = 0; targetIndex < target.length; targetIndex += 1) {
          if (source[index + targetIndex] !== target[targetIndex]) {
            matched = false;
            break;
          }
        }
        if (matched) {
          return index;
        }
      }
      return -1;
    };
    var buildLineGraphemeTimeline = (line) => {
      const lineGraphemes = splitLyricGraphemes(line.fullText);
      if (lineGraphemes.length === 0) {
        return [];
      }
      if (line.words.length === 0) {
        return buildEvenGraphemeTimings(line.fullText, line.startTime, line.endTime);
      }
      const timeline = [];
      let cursor = 0;
      let lastResolvedTime = line.startTime;
      line.words.forEach((word, wordIndex) => {
        const wordGraphemes = splitLyricGraphemes(word.text);
        if (wordGraphemes.length === 0) {
          return;
        }
        const matchedStart = findGraphemeSequence(lineGraphemes, wordGraphemes, cursor);
        const start = matchedStart >= 0 ? matchedStart : cursor;
        const end = Math.min(start + wordGraphemes.length, lineGraphemes.length);
        for (let gapIndex = cursor; gapIndex < start; gapIndex += 1) {
          timeline[gapIndex] = {
            char: lineGraphemes[gapIndex],
            startTime: word.startTime,
            endTime: word.startTime
          };
        }
        const wordTimings = buildWordGraphemeTimings(word, wordIndex);
        for (let localIndex = 0; localIndex < end - start; localIndex += 1) {
          const timing = wordTimings[localIndex] ?? buildEvenGraphemeTimings(
            wordGraphemes[localIndex] ?? "",
            word.startTime,
            word.endTime,
            wordIndex
          )[0];
          if (!timing) {
            continue;
          }
          timeline[start + localIndex] = {
            ...timing,
            char: lineGraphemes[start + localIndex]
          };
          lastResolvedTime = Math.max(lastResolvedTime, timing.endTime);
        }
        cursor = Math.max(cursor, end);
      });
      for (let index = 0; index < lineGraphemes.length; index += 1) {
        if (timeline[index]) {
          continue;
        }
        timeline[index] = {
          char: lineGraphemes[index],
          startTime: lastResolvedTime,
          endTime: lastResolvedTime
        };
      }
      return timeline;
    };

    // src/folia-adapters/vendor/pretext/dist/generated/bidi-data.js
    var latin1BidiTypes = [
      "BN",
      "BN",
      "BN",
      "BN",
      "BN",
      "BN",
      "BN",
      "BN",
      "BN",
      "S",
      "B",
      "S",
      "WS",
      "B",
      "BN",
      "BN",
      "BN",
      "BN",
      "BN",
      "BN",
      "BN",
      "BN",
      "BN",
      "BN",
      "BN",
      "BN",
      "BN",
      "BN",
      "B",
      "B",
      "B",
      "S",
      "WS",
      "ON",
      "ON",
      "ET",
      "ET",
      "ET",
      "ON",
      "ON",
      "ON",
      "ON",
      "ON",
      "ES",
      "CS",
      "ES",
      "CS",
      "CS",
      "EN",
      "EN",
      "EN",
      "EN",
      "EN",
      "EN",
      "EN",
      "EN",
      "EN",
      "EN",
      "CS",
      "ON",
      "ON",
      "ON",
      "ON",
      "ON",
      "ON",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "ON",
      "ON",
      "ON",
      "ON",
      "ON",
      "ON",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "ON",
      "ON",
      "ON",
      "ON",
      "BN",
      "BN",
      "BN",
      "BN",
      "BN",
      "BN",
      "B",
      "BN",
      "BN",
      "BN",
      "BN",
      "BN",
      "BN",
      "BN",
      "BN",
      "BN",
      "BN",
      "BN",
      "BN",
      "BN",
      "BN",
      "BN",
      "BN",
      "BN",
      "BN",
      "BN",
      "BN",
      "BN",
      "BN",
      "BN",
      "BN",
      "BN",
      "BN",
      "CS",
      "ON",
      "ET",
      "ET",
      "ET",
      "ET",
      "ON",
      "ON",
      "ON",
      "ON",
      "L",
      "ON",
      "ON",
      "BN",
      "ON",
      "ON",
      "ET",
      "ET",
      "EN",
      "EN",
      "ON",
      "L",
      "ON",
      "ON",
      "ON",
      "EN",
      "L",
      "ON",
      "ON",
      "ON",
      "ON",
      "ON",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "ON",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "ON",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L",
      "L"
    ];
    var nonLatin1BidiRanges = [
      [697, 698, "ON"],
      [706, 719, "ON"],
      [722, 735, "ON"],
      [741, 749, "ON"],
      [751, 767, "ON"],
      [768, 879, "NSM"],
      [884, 885, "ON"],
      [894, 894, "ON"],
      [900, 901, "ON"],
      [903, 903, "ON"],
      [1014, 1014, "ON"],
      [1155, 1161, "NSM"],
      [1418, 1418, "ON"],
      [1421, 1422, "ON"],
      [1423, 1423, "ET"],
      [1424, 1424, "R"],
      [1425, 1469, "NSM"],
      [1470, 1470, "R"],
      [1471, 1471, "NSM"],
      [1472, 1472, "R"],
      [1473, 1474, "NSM"],
      [1475, 1475, "R"],
      [1476, 1477, "NSM"],
      [1478, 1478, "R"],
      [1479, 1479, "NSM"],
      [1480, 1535, "R"],
      [1536, 1541, "AN"],
      [1542, 1543, "ON"],
      [1544, 1544, "AL"],
      [1545, 1546, "ET"],
      [1547, 1547, "AL"],
      [1548, 1548, "CS"],
      [1549, 1549, "AL"],
      [1550, 1551, "ON"],
      [1552, 1562, "NSM"],
      [1563, 1610, "AL"],
      [1611, 1631, "NSM"],
      [1632, 1641, "AN"],
      [1642, 1642, "ET"],
      [1643, 1644, "AN"],
      [1645, 1647, "AL"],
      [1648, 1648, "NSM"],
      [1649, 1749, "AL"],
      [1750, 1756, "NSM"],
      [1757, 1757, "AN"],
      [1758, 1758, "ON"],
      [1759, 1764, "NSM"],
      [1765, 1766, "AL"],
      [1767, 1768, "NSM"],
      [1769, 1769, "ON"],
      [1770, 1773, "NSM"],
      [1774, 1775, "AL"],
      [1776, 1785, "EN"],
      [1786, 1808, "AL"],
      [1809, 1809, "NSM"],
      [1810, 1839, "AL"],
      [1840, 1866, "NSM"],
      [1867, 1957, "AL"],
      [1958, 1968, "NSM"],
      [1969, 1983, "AL"],
      [1984, 2026, "R"],
      [2027, 2035, "NSM"],
      [2036, 2037, "R"],
      [2038, 2041, "ON"],
      [2042, 2044, "R"],
      [2045, 2045, "NSM"],
      [2046, 2069, "R"],
      [2070, 2073, "NSM"],
      [2074, 2074, "R"],
      [2075, 2083, "NSM"],
      [2084, 2084, "R"],
      [2085, 2087, "NSM"],
      [2088, 2088, "R"],
      [2089, 2093, "NSM"],
      [2094, 2136, "R"],
      [2137, 2139, "NSM"],
      [2140, 2143, "R"],
      [2144, 2191, "AL"],
      [2192, 2193, "AN"],
      [2194, 2198, "AL"],
      [2199, 2207, "NSM"],
      [2208, 2249, "AL"],
      [2250, 2273, "NSM"],
      [2274, 2274, "AN"],
      [2275, 2306, "NSM"],
      [2362, 2362, "NSM"],
      [2364, 2364, "NSM"],
      [2369, 2376, "NSM"],
      [2381, 2381, "NSM"],
      [2385, 2391, "NSM"],
      [2402, 2403, "NSM"],
      [2433, 2433, "NSM"],
      [2492, 2492, "NSM"],
      [2497, 2500, "NSM"],
      [2509, 2509, "NSM"],
      [2530, 2531, "NSM"],
      [2546, 2547, "ET"],
      [2555, 2555, "ET"],
      [2558, 2558, "NSM"],
      [2561, 2562, "NSM"],
      [2620, 2620, "NSM"],
      [2625, 2626, "NSM"],
      [2631, 2632, "NSM"],
      [2635, 2637, "NSM"],
      [2641, 2641, "NSM"],
      [2672, 2673, "NSM"],
      [2677, 2677, "NSM"],
      [2689, 2690, "NSM"],
      [2748, 2748, "NSM"],
      [2753, 2757, "NSM"],
      [2759, 2760, "NSM"],
      [2765, 2765, "NSM"],
      [2786, 2787, "NSM"],
      [2801, 2801, "ET"],
      [2810, 2815, "NSM"],
      [2817, 2817, "NSM"],
      [2876, 2876, "NSM"],
      [2879, 2879, "NSM"],
      [2881, 2884, "NSM"],
      [2893, 2893, "NSM"],
      [2901, 2902, "NSM"],
      [2914, 2915, "NSM"],
      [2946, 2946, "NSM"],
      [3008, 3008, "NSM"],
      [3021, 3021, "NSM"],
      [3059, 3064, "ON"],
      [3065, 3065, "ET"],
      [3066, 3066, "ON"],
      [3072, 3072, "NSM"],
      [3076, 3076, "NSM"],
      [3132, 3132, "NSM"],
      [3134, 3136, "NSM"],
      [3142, 3144, "NSM"],
      [3146, 3149, "NSM"],
      [3157, 3158, "NSM"],
      [3170, 3171, "NSM"],
      [3192, 3198, "ON"],
      [3201, 3201, "NSM"],
      [3260, 3260, "NSM"],
      [3276, 3277, "NSM"],
      [3298, 3299, "NSM"],
      [3328, 3329, "NSM"],
      [3387, 3388, "NSM"],
      [3393, 3396, "NSM"],
      [3405, 3405, "NSM"],
      [3426, 3427, "NSM"],
      [3457, 3457, "NSM"],
      [3530, 3530, "NSM"],
      [3538, 3540, "NSM"],
      [3542, 3542, "NSM"],
      [3633, 3633, "NSM"],
      [3636, 3642, "NSM"],
      [3647, 3647, "ET"],
      [3655, 3662, "NSM"],
      [3761, 3761, "NSM"],
      [3764, 3772, "NSM"],
      [3784, 3790, "NSM"],
      [3864, 3865, "NSM"],
      [3893, 3893, "NSM"],
      [3895, 3895, "NSM"],
      [3897, 3897, "NSM"],
      [3898, 3901, "ON"],
      [3953, 3966, "NSM"],
      [3968, 3972, "NSM"],
      [3974, 3975, "NSM"],
      [3981, 3991, "NSM"],
      [3993, 4028, "NSM"],
      [4038, 4038, "NSM"],
      [4141, 4144, "NSM"],
      [4146, 4151, "NSM"],
      [4153, 4154, "NSM"],
      [4157, 4158, "NSM"],
      [4184, 4185, "NSM"],
      [4190, 4192, "NSM"],
      [4209, 4212, "NSM"],
      [4226, 4226, "NSM"],
      [4229, 4230, "NSM"],
      [4237, 4237, "NSM"],
      [4253, 4253, "NSM"],
      [4957, 4959, "NSM"],
      [5008, 5017, "ON"],
      [5120, 5120, "ON"],
      [5760, 5760, "WS"],
      [5787, 5788, "ON"],
      [5906, 5908, "NSM"],
      [5938, 5939, "NSM"],
      [5970, 5971, "NSM"],
      [6002, 6003, "NSM"],
      [6068, 6069, "NSM"],
      [6071, 6077, "NSM"],
      [6086, 6086, "NSM"],
      [6089, 6099, "NSM"],
      [6107, 6107, "ET"],
      [6109, 6109, "NSM"],
      [6128, 6137, "ON"],
      [6144, 6154, "ON"],
      [6155, 6157, "NSM"],
      [6158, 6158, "BN"],
      [6159, 6159, "NSM"],
      [6277, 6278, "NSM"],
      [6313, 6313, "NSM"],
      [6432, 6434, "NSM"],
      [6439, 6440, "NSM"],
      [6450, 6450, "NSM"],
      [6457, 6459, "NSM"],
      [6464, 6464, "ON"],
      [6468, 6469, "ON"],
      [6622, 6655, "ON"],
      [6679, 6680, "NSM"],
      [6683, 6683, "NSM"],
      [6742, 6742, "NSM"],
      [6744, 6750, "NSM"],
      [6752, 6752, "NSM"],
      [6754, 6754, "NSM"],
      [6757, 6764, "NSM"],
      [6771, 6780, "NSM"],
      [6783, 6783, "NSM"],
      [6832, 6877, "NSM"],
      [6880, 6891, "NSM"],
      [6912, 6915, "NSM"],
      [6964, 6964, "NSM"],
      [6966, 6970, "NSM"],
      [6972, 6972, "NSM"],
      [6978, 6978, "NSM"],
      [7019, 7027, "NSM"],
      [7040, 7041, "NSM"],
      [7074, 7077, "NSM"],
      [7080, 7081, "NSM"],
      [7083, 7085, "NSM"],
      [7142, 7142, "NSM"],
      [7144, 7145, "NSM"],
      [7149, 7149, "NSM"],
      [7151, 7153, "NSM"],
      [7212, 7219, "NSM"],
      [7222, 7223, "NSM"],
      [7376, 7378, "NSM"],
      [7380, 7392, "NSM"],
      [7394, 7400, "NSM"],
      [7405, 7405, "NSM"],
      [7412, 7412, "NSM"],
      [7416, 7417, "NSM"],
      [7616, 7679, "NSM"],
      [8125, 8125, "ON"],
      [8127, 8129, "ON"],
      [8141, 8143, "ON"],
      [8157, 8159, "ON"],
      [8173, 8175, "ON"],
      [8189, 8190, "ON"],
      [8192, 8202, "WS"],
      [8203, 8205, "BN"],
      [8207, 8207, "R"],
      [8208, 8231, "ON"],
      [8232, 8232, "WS"],
      [8233, 8233, "B"],
      [8234, 8238, "BN"],
      [8239, 8239, "CS"],
      [8240, 8244, "ET"],
      [8245, 8259, "ON"],
      [8260, 8260, "CS"],
      [8261, 8286, "ON"],
      [8287, 8287, "WS"],
      [8288, 8303, "BN"],
      [8304, 8304, "EN"],
      [8308, 8313, "EN"],
      [8314, 8315, "ES"],
      [8316, 8318, "ON"],
      [8320, 8329, "EN"],
      [8330, 8331, "ES"],
      [8332, 8334, "ON"],
      [8352, 8399, "ET"],
      [8400, 8432, "NSM"],
      [8448, 8449, "ON"],
      [8451, 8454, "ON"],
      [8456, 8457, "ON"],
      [8468, 8468, "ON"],
      [8470, 8472, "ON"],
      [8478, 8483, "ON"],
      [8485, 8485, "ON"],
      [8487, 8487, "ON"],
      [8489, 8489, "ON"],
      [8494, 8494, "ET"],
      [8506, 8507, "ON"],
      [8512, 8516, "ON"],
      [8522, 8525, "ON"],
      [8528, 8543, "ON"],
      [8585, 8587, "ON"],
      [8592, 8721, "ON"],
      [8722, 8722, "ES"],
      [8723, 8723, "ET"],
      [8724, 9013, "ON"],
      [9083, 9108, "ON"],
      [9110, 9257, "ON"],
      [9280, 9290, "ON"],
      [9312, 9351, "ON"],
      [9352, 9371, "EN"],
      [9450, 9899, "ON"],
      [9901, 10239, "ON"],
      [10496, 11123, "ON"],
      [11126, 11263, "ON"],
      [11493, 11498, "ON"],
      [11503, 11505, "NSM"],
      [11513, 11519, "ON"],
      [11647, 11647, "NSM"],
      [11744, 11775, "NSM"],
      [11776, 11869, "ON"],
      [11904, 11929, "ON"],
      [11931, 12019, "ON"],
      [12032, 12245, "ON"],
      [12272, 12287, "ON"],
      [12288, 12288, "WS"],
      [12289, 12292, "ON"],
      [12296, 12320, "ON"],
      [12330, 12333, "NSM"],
      [12336, 12336, "ON"],
      [12342, 12343, "ON"],
      [12349, 12351, "ON"],
      [12441, 12442, "NSM"],
      [12443, 12444, "ON"],
      [12448, 12448, "ON"],
      [12539, 12539, "ON"],
      [12736, 12773, "ON"],
      [12783, 12783, "ON"],
      [12829, 12830, "ON"],
      [12880, 12895, "ON"],
      [12924, 12926, "ON"],
      [12977, 12991, "ON"],
      [13004, 13007, "ON"],
      [13175, 13178, "ON"],
      [13278, 13279, "ON"],
      [13311, 13311, "ON"],
      [19904, 19967, "ON"],
      [42128, 42182, "ON"],
      [42509, 42511, "ON"],
      [42607, 42610, "NSM"],
      [42611, 42611, "ON"],
      [42612, 42621, "NSM"],
      [42622, 42623, "ON"],
      [42654, 42655, "NSM"],
      [42736, 42737, "NSM"],
      [42752, 42785, "ON"],
      [42888, 42888, "ON"],
      [43010, 43010, "NSM"],
      [43014, 43014, "NSM"],
      [43019, 43019, "NSM"],
      [43045, 43046, "NSM"],
      [43048, 43051, "ON"],
      [43052, 43052, "NSM"],
      [43064, 43065, "ET"],
      [43124, 43127, "ON"],
      [43204, 43205, "NSM"],
      [43232, 43249, "NSM"],
      [43263, 43263, "NSM"],
      [43302, 43309, "NSM"],
      [43335, 43345, "NSM"],
      [43392, 43394, "NSM"],
      [43443, 43443, "NSM"],
      [43446, 43449, "NSM"],
      [43452, 43453, "NSM"],
      [43493, 43493, "NSM"],
      [43561, 43566, "NSM"],
      [43569, 43570, "NSM"],
      [43573, 43574, "NSM"],
      [43587, 43587, "NSM"],
      [43596, 43596, "NSM"],
      [43644, 43644, "NSM"],
      [43696, 43696, "NSM"],
      [43698, 43700, "NSM"],
      [43703, 43704, "NSM"],
      [43710, 43711, "NSM"],
      [43713, 43713, "NSM"],
      [43756, 43757, "NSM"],
      [43766, 43766, "NSM"],
      [43882, 43883, "ON"],
      [44005, 44005, "NSM"],
      [44008, 44008, "NSM"],
      [44013, 44013, "NSM"],
      [64285, 64285, "R"],
      [64286, 64286, "NSM"],
      [64287, 64296, "R"],
      [64297, 64297, "ES"],
      [64298, 64335, "R"],
      [64336, 64450, "AL"],
      [64451, 64466, "ON"],
      [64467, 64829, "AL"],
      [64830, 64847, "ON"],
      [64848, 64911, "AL"],
      [64912, 64913, "ON"],
      [64914, 64967, "AL"],
      [64968, 64975, "ON"],
      [64976, 65007, "BN"],
      [65008, 65020, "AL"],
      [65021, 65023, "ON"],
      [65024, 65039, "NSM"],
      [65040, 65049, "ON"],
      [65056, 65071, "NSM"],
      [65072, 65103, "ON"],
      [65104, 65104, "CS"],
      [65105, 65105, "ON"],
      [65106, 65106, "CS"],
      [65108, 65108, "ON"],
      [65109, 65109, "CS"],
      [65110, 65118, "ON"],
      [65119, 65119, "ET"],
      [65120, 65121, "ON"],
      [65122, 65123, "ES"],
      [65124, 65126, "ON"],
      [65128, 65128, "ON"],
      [65129, 65130, "ET"],
      [65131, 65131, "ON"],
      [65136, 65278, "AL"],
      [65279, 65279, "BN"],
      [65281, 65282, "ON"],
      [65283, 65285, "ET"],
      [65286, 65290, "ON"],
      [65291, 65291, "ES"],
      [65292, 65292, "CS"],
      [65293, 65293, "ES"],
      [65294, 65295, "CS"],
      [65296, 65305, "EN"],
      [65306, 65306, "CS"],
      [65307, 65312, "ON"],
      [65339, 65344, "ON"],
      [65371, 65381, "ON"],
      [65504, 65505, "ET"],
      [65506, 65508, "ON"],
      [65509, 65510, "ET"],
      [65512, 65518, "ON"],
      [65520, 65528, "BN"],
      [65529, 65533, "ON"],
      [65534, 65535, "BN"],
      [65793, 65793, "ON"],
      [65856, 65932, "ON"],
      [65936, 65948, "ON"],
      [65952, 65952, "ON"],
      [66045, 66045, "NSM"],
      [66272, 66272, "NSM"],
      [66273, 66299, "EN"],
      [66422, 66426, "NSM"],
      [67584, 67870, "R"],
      [67871, 67871, "ON"],
      [67872, 68096, "R"],
      [68097, 68099, "NSM"],
      [68100, 68100, "R"],
      [68101, 68102, "NSM"],
      [68103, 68107, "R"],
      [68108, 68111, "NSM"],
      [68112, 68151, "R"],
      [68152, 68154, "NSM"],
      [68155, 68158, "R"],
      [68159, 68159, "NSM"],
      [68160, 68324, "R"],
      [68325, 68326, "NSM"],
      [68327, 68408, "R"],
      [68409, 68415, "ON"],
      [68416, 68863, "R"],
      [68864, 68899, "AL"],
      [68900, 68903, "NSM"],
      [68904, 68911, "AL"],
      [68912, 68921, "AN"],
      [68922, 68927, "AL"],
      [68928, 68937, "AN"],
      [68938, 68968, "R"],
      [68969, 68973, "NSM"],
      [68974, 68974, "ON"],
      [68975, 69215, "R"],
      [69216, 69246, "AN"],
      [69247, 69290, "R"],
      [69291, 69292, "NSM"],
      [69293, 69311, "R"],
      [69312, 69327, "AL"],
      [69328, 69336, "ON"],
      [69337, 69369, "AL"],
      [69370, 69375, "NSM"],
      [69376, 69423, "R"],
      [69424, 69445, "AL"],
      [69446, 69456, "NSM"],
      [69457, 69487, "AL"],
      [69488, 69505, "R"],
      [69506, 69509, "NSM"],
      [69510, 69631, "R"],
      [69633, 69633, "NSM"],
      [69688, 69702, "NSM"],
      [69714, 69733, "ON"],
      [69744, 69744, "NSM"],
      [69747, 69748, "NSM"],
      [69759, 69761, "NSM"],
      [69811, 69814, "NSM"],
      [69817, 69818, "NSM"],
      [69826, 69826, "NSM"],
      [69888, 69890, "NSM"],
      [69927, 69931, "NSM"],
      [69933, 69940, "NSM"],
      [70003, 70003, "NSM"],
      [70016, 70017, "NSM"],
      [70070, 70078, "NSM"],
      [70089, 70092, "NSM"],
      [70095, 70095, "NSM"],
      [70191, 70193, "NSM"],
      [70196, 70196, "NSM"],
      [70198, 70199, "NSM"],
      [70206, 70206, "NSM"],
      [70209, 70209, "NSM"],
      [70367, 70367, "NSM"],
      [70371, 70378, "NSM"],
      [70400, 70401, "NSM"],
      [70459, 70460, "NSM"],
      [70464, 70464, "NSM"],
      [70502, 70508, "NSM"],
      [70512, 70516, "NSM"],
      [70587, 70592, "NSM"],
      [70606, 70606, "NSM"],
      [70608, 70608, "NSM"],
      [70610, 70610, "NSM"],
      [70625, 70626, "NSM"],
      [70712, 70719, "NSM"],
      [70722, 70724, "NSM"],
      [70726, 70726, "NSM"],
      [70750, 70750, "NSM"],
      [70835, 70840, "NSM"],
      [70842, 70842, "NSM"],
      [70847, 70848, "NSM"],
      [70850, 70851, "NSM"],
      [71090, 71093, "NSM"],
      [71100, 71101, "NSM"],
      [71103, 71104, "NSM"],
      [71132, 71133, "NSM"],
      [71219, 71226, "NSM"],
      [71229, 71229, "NSM"],
      [71231, 71232, "NSM"],
      [71264, 71276, "ON"],
      [71339, 71339, "NSM"],
      [71341, 71341, "NSM"],
      [71344, 71349, "NSM"],
      [71351, 71351, "NSM"],
      [71453, 71453, "NSM"],
      [71455, 71455, "NSM"],
      [71458, 71461, "NSM"],
      [71463, 71467, "NSM"],
      [71727, 71735, "NSM"],
      [71737, 71738, "NSM"],
      [71995, 71996, "NSM"],
      [71998, 71998, "NSM"],
      [72003, 72003, "NSM"],
      [72148, 72151, "NSM"],
      [72154, 72155, "NSM"],
      [72160, 72160, "NSM"],
      [72193, 72198, "NSM"],
      [72201, 72202, "NSM"],
      [72243, 72248, "NSM"],
      [72251, 72254, "NSM"],
      [72263, 72263, "NSM"],
      [72273, 72278, "NSM"],
      [72281, 72283, "NSM"],
      [72330, 72342, "NSM"],
      [72344, 72345, "NSM"],
      [72544, 72544, "NSM"],
      [72546, 72548, "NSM"],
      [72550, 72550, "NSM"],
      [72752, 72758, "NSM"],
      [72760, 72765, "NSM"],
      [72850, 72871, "NSM"],
      [72874, 72880, "NSM"],
      [72882, 72883, "NSM"],
      [72885, 72886, "NSM"],
      [73009, 73014, "NSM"],
      [73018, 73018, "NSM"],
      [73020, 73021, "NSM"],
      [73023, 73029, "NSM"],
      [73031, 73031, "NSM"],
      [73104, 73105, "NSM"],
      [73109, 73109, "NSM"],
      [73111, 73111, "NSM"],
      [73459, 73460, "NSM"],
      [73472, 73473, "NSM"],
      [73526, 73530, "NSM"],
      [73536, 73536, "NSM"],
      [73538, 73538, "NSM"],
      [73562, 73562, "NSM"],
      [73685, 73692, "ON"],
      [73693, 73696, "ET"],
      [73697, 73713, "ON"],
      [78912, 78912, "NSM"],
      [78919, 78933, "NSM"],
      [90398, 90409, "NSM"],
      [90413, 90415, "NSM"],
      [92912, 92916, "NSM"],
      [92976, 92982, "NSM"],
      [94031, 94031, "NSM"],
      [94095, 94098, "NSM"],
      [94178, 94178, "ON"],
      [94180, 94180, "NSM"],
      [113821, 113822, "NSM"],
      [113824, 113827, "BN"],
      [117760, 117973, "ON"],
      [118e3, 118009, "EN"],
      [118010, 118012, "ON"],
      [118016, 118451, "ON"],
      [118458, 118480, "ON"],
      [118496, 118512, "ON"],
      [118528, 118573, "NSM"],
      [118576, 118598, "NSM"],
      [119143, 119145, "NSM"],
      [119155, 119162, "BN"],
      [119163, 119170, "NSM"],
      [119173, 119179, "NSM"],
      [119210, 119213, "NSM"],
      [119273, 119274, "ON"],
      [119296, 119361, "ON"],
      [119362, 119364, "NSM"],
      [119365, 119365, "ON"],
      [119552, 119638, "ON"],
      [120513, 120513, "ON"],
      [120539, 120539, "ON"],
      [120571, 120571, "ON"],
      [120597, 120597, "ON"],
      [120629, 120629, "ON"],
      [120655, 120655, "ON"],
      [120687, 120687, "ON"],
      [120713, 120713, "ON"],
      [120745, 120745, "ON"],
      [120771, 120771, "ON"],
      [120782, 120831, "EN"],
      [121344, 121398, "NSM"],
      [121403, 121452, "NSM"],
      [121461, 121461, "NSM"],
      [121476, 121476, "NSM"],
      [121499, 121503, "NSM"],
      [121505, 121519, "NSM"],
      [122880, 122886, "NSM"],
      [122888, 122904, "NSM"],
      [122907, 122913, "NSM"],
      [122915, 122916, "NSM"],
      [122918, 122922, "NSM"],
      [123023, 123023, "NSM"],
      [123184, 123190, "NSM"],
      [123566, 123566, "NSM"],
      [123628, 123631, "NSM"],
      [123647, 123647, "ET"],
      [124140, 124143, "NSM"],
      [124398, 124399, "NSM"],
      [124643, 124643, "NSM"],
      [124646, 124646, "NSM"],
      [124654, 124655, "NSM"],
      [124661, 124661, "NSM"],
      [124928, 125135, "R"],
      [125136, 125142, "NSM"],
      [125143, 125251, "R"],
      [125252, 125258, "NSM"],
      [125259, 126063, "R"],
      [126064, 126143, "AL"],
      [126144, 126207, "R"],
      [126208, 126287, "AL"],
      [126288, 126463, "R"],
      [126464, 126703, "AL"],
      [126704, 126705, "ON"],
      [126706, 126719, "AL"],
      [126720, 126975, "R"],
      [126976, 127019, "ON"],
      [127024, 127123, "ON"],
      [127136, 127150, "ON"],
      [127153, 127167, "ON"],
      [127169, 127183, "ON"],
      [127185, 127221, "ON"],
      [127232, 127242, "EN"],
      [127243, 127247, "ON"],
      [127279, 127279, "ON"],
      [127338, 127343, "ON"],
      [127405, 127405, "ON"],
      [127584, 127589, "ON"],
      [127744, 128728, "ON"],
      [128732, 128748, "ON"],
      [128752, 128764, "ON"],
      [128768, 128985, "ON"],
      [128992, 129003, "ON"],
      [129008, 129008, "ON"],
      [129024, 129035, "ON"],
      [129040, 129095, "ON"],
      [129104, 129113, "ON"],
      [129120, 129159, "ON"],
      [129168, 129197, "ON"],
      [129200, 129211, "ON"],
      [129216, 129217, "ON"],
      [129232, 129240, "ON"],
      [129280, 129623, "ON"],
      [129632, 129645, "ON"],
      [129648, 129660, "ON"],
      [129664, 129674, "ON"],
      [129678, 129734, "ON"],
      [129736, 129736, "ON"],
      [129741, 129756, "ON"],
      [129759, 129770, "ON"],
      [129775, 129784, "ON"],
      [129792, 129938, "ON"],
      [129940, 130031, "ON"],
      [130032, 130041, "EN"],
      [130042, 130042, "ON"],
      [131070, 131071, "BN"],
      [196606, 196607, "BN"],
      [262142, 262143, "BN"],
      [327678, 327679, "BN"],
      [393214, 393215, "BN"],
      [458750, 458751, "BN"],
      [524286, 524287, "BN"],
      [589822, 589823, "BN"],
      [655358, 655359, "BN"],
      [720894, 720895, "BN"],
      [786430, 786431, "BN"],
      [851966, 851967, "BN"],
      [917502, 917759, "BN"],
      [917760, 917999, "NSM"],
      [918e3, 921599, "BN"],
      [983038, 983039, "BN"],
      [1048574, 1048575, "BN"],
      [1114110, 1114111, "BN"]
    ];

    // src/folia-adapters/vendor/pretext/dist/bidi.js
    function classifyCodePoint(codePoint) {
      if (codePoint <= 255)
        return latin1BidiTypes[codePoint];
      let lo = 0;
      let hi = nonLatin1BidiRanges.length - 1;
      while (lo <= hi) {
        const mid2 = lo + hi >> 1;
        const range = nonLatin1BidiRanges[mid2];
        if (codePoint < range[0]) {
          hi = mid2 - 1;
          continue;
        }
        if (codePoint > range[1]) {
          lo = mid2 + 1;
          continue;
        }
        return range[2];
      }
      return "L";
    }
    function computeBidiLevels(str) {
      const len = str.length;
      if (len === 0)
        return null;
      const types = new Array(len);
      let paragraphHasBidi = false;
      let paragraphStart = 0;
      let levels = null;
      for (let i = 0; i < len; ) {
        const first = str.charCodeAt(i);
        let codePoint = first;
        let codeUnitLength = 1;
        if (first >= 55296 && first <= 56319 && i + 1 < len) {
          const second = str.charCodeAt(i + 1);
          if (second >= 56320 && second <= 57343) {
            codePoint = (first - 55296 << 10) + (second - 56320) + 65536;
            codeUnitLength = 2;
          }
        }
        const t = classifyCodePoint(codePoint);
        if (t === "R" || t === "AL" || t === "AN")
          paragraphHasBidi = true;
        for (let j = 0; j < codeUnitLength; j++) {
          types[i + j] = t;
        }
        if (t === "B") {
          if (paragraphHasBidi) {
            levels ??= new Int8Array(len);
            levels[i] = resolveParagraphLevels(types, levels, paragraphStart, i);
          }
          paragraphStart = i + codeUnitLength;
          paragraphHasBidi = false;
        }
        i += codeUnitLength;
      }
      if (paragraphHasBidi) {
        levels ??= new Int8Array(len);
        resolveParagraphLevels(types, levels, paragraphStart, len);
      }
      return levels;
    }
    function resolveParagraphLevels(types, levels, start, end) {
      let startLevel = 0;
      for (let i = start; i < end; i++) {
        const t = types[i];
        if (t === "L") {
          startLevel = 0;
          break;
        }
        if (t === "R" || t === "AL") {
          startLevel = 1;
          break;
        }
      }
      const e = startLevel & 1 ? "R" : "L";
      const sor = e;
      let lastType = sor;
      for (let i = start; i < end; i++) {
        if (types[i] === "NSM")
          types[i] = lastType;
        else
          lastType = types[i];
      }
      lastType = sor;
      for (let i = start; i < end; i++) {
        const t = types[i];
        if (t === "EN")
          types[i] = lastType === "AL" ? "AN" : "EN";
        else if (t === "R" || t === "L" || t === "AL")
          lastType = t;
      }
      for (let i = start; i < end; i++) {
        if (types[i] === "AL")
          types[i] = "R";
      }
      for (let i = start + 1; i < end - 1; i++) {
        if (types[i] === "ES" && types[i - 1] === "EN" && types[i + 1] === "EN") {
          types[i] = "EN";
        }
        if (types[i] === "CS" && (types[i - 1] === "EN" || types[i - 1] === "AN") && types[i + 1] === types[i - 1]) {
          types[i] = types[i - 1];
        }
      }
      for (let i = start; i < end; i++) {
        if (types[i] !== "EN")
          continue;
        let j;
        for (j = i - 1; j >= start && types[j] === "ET"; j--)
          types[j] = "EN";
        for (j = i + 1; j < end && types[j] === "ET"; j++)
          types[j] = "EN";
      }
      for (let i = start; i < end; i++) {
        const t = types[i];
        if (t === "WS" || t === "ES" || t === "ET" || t === "CS")
          types[i] = "ON";
      }
      lastType = sor;
      for (let i = start; i < end; i++) {
        const t = types[i];
        if (t === "EN")
          types[i] = lastType === "L" ? "L" : "EN";
        else if (t === "R" || t === "L")
          lastType = t;
      }
      for (let i = start; i < end; i++) {
        if (types[i] !== "ON")
          continue;
        let runEnd = i + 1;
        while (runEnd < end && types[runEnd] === "ON")
          runEnd++;
        const before = i > start ? types[i - 1] : sor;
        const after = runEnd < end ? types[runEnd] : sor;
        const bDir = before !== "L" ? "R" : "L";
        const aDir = after !== "L" ? "R" : "L";
        if (bDir === aDir) {
          for (let j = i; j < runEnd; j++)
            types[j] = bDir;
        }
        i = runEnd - 1;
      }
      for (let i = start; i < end; i++) {
        if (types[i] === "ON")
          types[i] = e;
      }
      for (let i = start; i < end; i++) {
        const t = types[i];
        let level = startLevel;
        if ((startLevel & 1) === 0) {
          if (t === "R")
            level++;
          else if (t === "AN" || t === "EN")
            level += 2;
        } else if (t === "L" || t === "AN" || t === "EN") {
          level++;
        }
        levels[i] = level;
      }
      return startLevel;
    }
    function computeSegmentLevels(normalized, segStarts) {
      const bidiLevels = computeBidiLevels(normalized);
      if (bidiLevels === null)
        return null;
      const segLevels = new Int8Array(segStarts.length);
      for (let i = 0; i < segStarts.length; i++) {
        segLevels[i] = bidiLevels[segStarts[i]];
      }
      return segLevels;
    }

    // src/folia-adapters/vendor/pretext/dist/analysis.js
    var collapsibleWhitespaceRunRe = /[ \t\n\r\f]+/g;
    var needsWhitespaceNormalizationRe = /[\t\n\r\f]| {2,}|^ | $/;
    function normalizeWhitespaceNormal(text) {
      if (!needsWhitespaceNormalizationRe.test(text))
        return text;
      let normalized = text.replace(collapsibleWhitespaceRunRe, " ");
      if (normalized.charCodeAt(0) === 32) {
        normalized = normalized.slice(1);
      }
      if (normalized.length > 0 && normalized.charCodeAt(normalized.length - 1) === 32) {
        normalized = normalized.slice(0, -1);
      }
      return normalized;
    }
    function normalizeWhitespacePreWrap(text) {
      if (!/[\r\f]/.test(text))
        return text;
      return text.replace(/\r\n/g, "\n").replace(/[\r\f]/g, "\n");
    }
    var sharedGraphemeSegmenter = null;
    function getSharedGraphemeSegmenter() {
      if (sharedGraphemeSegmenter === null) {
        sharedGraphemeSegmenter = new Intl.Segmenter(void 0, { granularity: "grapheme" });
      }
      return sharedGraphemeSegmenter;
    }
    var sharedWordSegmenter = null;
    var segmenterLocale;
    function getSharedWordSegmenter() {
      if (sharedWordSegmenter === null) {
        sharedWordSegmenter = new Intl.Segmenter(segmenterLocale, { granularity: "word" });
      }
      return sharedWordSegmenter;
    }
    var arabicScriptRe = new RegExp("\\p{Script=Arabic}", "u");
    var combiningMarkRe = new RegExp("\\p{M}", "u");
    var decimalDigitRe = new RegExp("\\p{Nd}", "u");
    function containsArabicScript(text) {
      return arabicScriptRe.test(text);
    }
    var cjkRe = /[\u3000-\u30FF\u3130-\u318F\u3400-\u4DBF\u4E00-\u9FFF\uAC00-\uD7AF\uF900-\uFAFF\uFF00-\uFFEF\u{20000}-\u{2A6DF}\u{2A700}-\u{2EE5D}\u{2F800}-\u{2FA1F}\u{30000}-\u{33479}]/u;
    function isCJK(s) {
      return cjkRe.test(s);
    }
    function endsWithLineStartProhibitedText(text) {
      const last = getLastCodePoint(text);
      return last !== null && (kinsokuStart.has(last) || leftStickyPunctuation.has(last));
    }
    var keepAllGlueChars = /* @__PURE__ */ new Set([
      "\xA0",
      "\u202F",
      "\u2060",
      "\uFEFF"
    ]);
    var keepAllDashBreakChars = /* @__PURE__ */ new Set([
      "-",
      "\u2010",
      "\u2013",
      "\u2014"
    ]);
    function endsWithKeepAllGlueText(text) {
      const last = getLastCodePoint(text);
      return last !== null && keepAllGlueChars.has(last);
    }
    function endsWithKeepAllDashBreakText(text) {
      const last = getLastCodePoint(text);
      return last !== null && keepAllDashBreakChars.has(last);
    }
    function canContinueKeepAllTextRun(previousText, breakAfterPunctuation) {
      if (endsWithKeepAllGlueText(previousText))
        return false;
      if (!breakAfterPunctuation)
        return true;
      if (endsWithLineStartProhibitedText(previousText))
        return false;
      if (endsWithKeepAllDashBreakText(previousText))
        return false;
      return true;
    }
    var kinsokuStart = /* @__PURE__ */ new Set([
      "\uFF0C",
      "\uFF0E",
      "\uFF01",
      "\uFF1A",
      "\uFF1B",
      "\uFF1F",
      "\u3001",
      "\u3002",
      "\u30FB",
      "\uFF09",
      "\u3015",
      "\u3009",
      "\u300B",
      "\u300D",
      "\u300F",
      "\u3011",
      "\u3017",
      "\u3019",
      "\u301B",
      "\u30FC",
      "\u3005",
      "\u303B",
      "\u309D",
      "\u309E",
      "\u30FD",
      "\u30FE"
    ]);
    var kinsokuEnd = /* @__PURE__ */ new Set([
      '"',
      "(",
      "[",
      "{",
      "\xA1",
      "\xBF",
      "\u201C",
      "\u2018",
      "\u201A",
      "\u201E",
      "\xAB",
      "\u2039",
      "\u2E18",
      "\uFF08",
      "\u3014",
      "\u3008",
      "\u300A",
      "\u300C",
      "\u300E",
      "\u3010",
      "\u3016",
      "\u3018",
      "\u301A"
    ]);
    var forwardStickyGlue = /* @__PURE__ */ new Set([
      "'",
      "\u2019"
    ]);
    var leftStickyPunctuation = /* @__PURE__ */ new Set([
      ".",
      ",",
      "!",
      "?",
      ":",
      ";",
      "\u060C",
      "\u061B",
      "\u061F",
      "\u0964",
      "\u0965",
      "\u104A",
      "\u104B",
      "\u104C",
      "\u104D",
      "\u104F",
      ")",
      "]",
      "}",
      "%",
      '"',
      "\u201D",
      "\u2019",
      "\xBB",
      "\u203A",
      "\u2026"
    ]);
    var arabicNoSpaceTrailingPunctuation = /* @__PURE__ */ new Set([
      ":",
      ".",
      "\u060C",
      "\u061B"
    ]);
    var myanmarMedialGlue = /* @__PURE__ */ new Set([
      "\u104F"
    ]);
    var closingQuoteChars = /* @__PURE__ */ new Set([
      "\u201D",
      "\u2019",
      "\xBB",
      "\u203A",
      "\u300D",
      "\u300F",
      "\u3011",
      "\u300B",
      "\u3009",
      "\u3015",
      "\uFF09"
    ]);
    function isLeftStickyPunctuationSegment(segment) {
      if (isPunctuationGlueCluster(segment))
        return true;
      let sawPunctuation = false;
      for (const ch of segment) {
        if (leftStickyPunctuation.has(ch) || isLineBreakNumericAffix(ch)) {
          sawPunctuation = true;
          continue;
        }
        if (sawPunctuation && combiningMarkRe.test(ch))
          continue;
        return false;
      }
      return sawPunctuation;
    }
    function isCJKLineStartProhibitedSegment(segment) {
      for (const ch of segment) {
        if (!kinsokuStart.has(ch) && !leftStickyPunctuation.has(ch))
          return false;
      }
      return segment.length > 0;
    }
    function isForwardStickyClusterSegment(segment) {
      if (isPunctuationGlueCluster(segment))
        return true;
      for (const ch of segment) {
        if (!kinsokuEnd.has(ch) && !forwardStickyGlue.has(ch) && !combiningMarkRe.test(ch) && !isLineBreakNumericAffix(ch)) {
          return false;
        }
      }
      return segment.length > 0;
    }
    function isPunctuationGlueCluster(segment) {
      let sawPunctuation = false;
      for (const ch of segment) {
        if (ch === "\\" || combiningMarkRe.test(ch))
          continue;
        if (kinsokuEnd.has(ch) || leftStickyPunctuation.has(ch) || forwardStickyGlue.has(ch)) {
          sawPunctuation = true;
          continue;
        }
        return false;
      }
      return sawPunctuation;
    }
    function previousCodePointStart(text, end) {
      const last = end - 1;
      if (last <= 0)
        return Math.max(last, 0);
      const lastCodeUnit = text.charCodeAt(last);
      if (lastCodeUnit < 56320 || lastCodeUnit > 57343)
        return last;
      const maybeHigh = last - 1;
      if (maybeHigh < 0)
        return last;
      const highCodeUnit = text.charCodeAt(maybeHigh);
      return highCodeUnit >= 55296 && highCodeUnit <= 56319 ? maybeHigh : last;
    }
    function getLastCodePoint(text) {
      if (text.length === 0)
        return null;
      const start = previousCodePointStart(text, text.length);
      return text.slice(start);
    }
    function getFirstSignificantCodePoint(text) {
      for (const ch of text) {
        if (!combiningMarkRe.test(ch))
          return ch;
      }
      return null;
    }
    function getLastSignificantCodePoint(text, end = text.length) {
      for (; end > 0; ) {
        const start = previousCodePointStart(text, end);
        const ch = text.slice(start, end);
        if (!combiningMarkRe.test(ch))
          return ch;
        end = start;
      }
      return null;
    }
    var lineBreakNumericAffixRanges = [
      36,
      37,
      43,
      43,
      92,
      92,
      162,
      165,
      176,
      177,
      1423,
      1423,
      1545,
      1547,
      1642,
      1642,
      2046,
      2047,
      2546,
      2547,
      2553,
      2555,
      2801,
      2801,
      3065,
      3065,
      3449,
      3449,
      3647,
      3647,
      6107,
      6107,
      8240,
      8247,
      8279,
      8279,
      8352,
      8399,
      8451,
      8451,
      8457,
      8457,
      8470,
      8470,
      8722,
      8723,
      43064,
      43064,
      65020,
      65020,
      65129,
      65130,
      65284,
      65285,
      65504,
      65505,
      65509,
      65510,
      73693,
      73696,
      123647,
      123647,
      126124,
      126124,
      126128,
      126128
    ];
    function isCodePointInRanges(codePoint, ranges) {
      for (let i = 0; i < ranges.length; i += 2) {
        if (codePoint >= ranges[i] && codePoint <= ranges[i + 1])
          return true;
      }
      return false;
    }
    function isLineBreakNumericAffix(ch) {
      const codePoint = ch.codePointAt(0);
      return codePoint !== void 0 && isCodePointInRanges(codePoint, lineBreakNumericAffixRanges);
    }
    function endsWithLineBreakNumericAffix(text) {
      const last = getLastSignificantCodePoint(text);
      return last !== null && isLineBreakNumericAffix(last);
    }
    function startsWithDecimalDigit(text) {
      const first = getFirstSignificantCodePoint(text);
      return first !== null && decimalDigitRe.test(first);
    }
    function splitTrailingForwardStickyCluster(text) {
      let splitIndex = text.length;
      while (splitIndex > 0) {
        const start = previousCodePointStart(text, splitIndex);
        const ch = text.slice(start, splitIndex);
        if (combiningMarkRe.test(ch) || kinsokuEnd.has(ch) || forwardStickyGlue.has(ch)) {
          splitIndex = start;
          continue;
        }
        break;
      }
      if (splitIndex <= 0 || splitIndex === text.length)
        return null;
      return {
        head: text.slice(0, splitIndex),
        tail: text.slice(splitIndex)
      };
    }
    function getRepeatableSingleCharRunChar(text, isWordLike, kind) {
      return kind === "text" && !isWordLike && text.length === 1 && text !== "-" && text !== "\u2014" ? text : null;
    }
    function hasArabicNoSpacePunctuation(containsArabic, lastCodePoint) {
      return containsArabic && lastCodePoint !== null && arabicNoSpaceTrailingPunctuation.has(lastCodePoint);
    }
    function endsWithMyanmarMedialGlue(segment) {
      const lastCodePoint = getLastCodePoint(segment);
      return lastCodePoint !== null && myanmarMedialGlue.has(lastCodePoint);
    }
    function splitLeadingSpaceAndMarks(segment) {
      if (segment.length < 2 || segment[0] !== " ")
        return null;
      const marks = segment.slice(1);
      if (new RegExp("^\\p{M}+$", "u").test(marks)) {
        return { space: " ", marks };
      }
      return null;
    }
    function endsWithClosingQuote(text) {
      let end = text.length;
      while (end > 0) {
        const start = previousCodePointStart(text, end);
        const ch = text.slice(start, end);
        if (closingQuoteChars.has(ch))
          return true;
        if (!leftStickyPunctuation.has(ch))
          return false;
        end = start;
      }
      return false;
    }
    function classifySegmentBreakChar(ch, whiteSpace) {
      if (whiteSpace === "pre-wrap") {
        if (ch === " ")
          return "preserved-space";
        if (ch === "	")
          return "tab";
        if (ch === "\n")
          return "hard-break";
      }
      if (ch === " ")
        return "space";
      if (ch === "\xA0" || ch === "\u202F" || ch === "\u2060" || ch === "\uFEFF") {
        return "glue";
      }
      if (ch === "\u200B")
        return "zero-width-break";
      if (ch === "\xAD")
        return "soft-hyphen";
      return "text";
    }
    var breakCharRe = /[\x20\t\n\xA0\xAD\u200B\u202F\u2060\uFEFF]/;
    function joinTextParts(parts) {
      return parts.length === 1 ? parts[0] : parts.join("");
    }
    function joinReversedPrefixParts(prefixParts, tail) {
      const parts = [];
      for (let i = prefixParts.length - 1; i >= 0; i--) {
        parts.push(prefixParts[i]);
      }
      parts.push(tail);
      return joinTextParts(parts);
    }
    function splitSegmentByBreakKind(segment, isWordLike, start, whiteSpace) {
      if (!breakCharRe.test(segment)) {
        return [{ text: segment, isWordLike, kind: "text", start }];
      }
      const pieces = [];
      let currentKind = null;
      let currentStart = 0;
      let currentWordLike = false;
      let offset = 0;
      for (const ch of segment) {
        const kind = classifySegmentBreakChar(ch, whiteSpace);
        const wordLike = kind === "text" && isWordLike;
        if (currentKind !== null && kind === currentKind && wordLike === currentWordLike) {
          offset += ch.length;
          continue;
        }
        if (currentKind !== null) {
          pieces.push({
            text: segment.slice(currentStart, offset),
            isWordLike: currentWordLike,
            kind: currentKind,
            start: start + currentStart
          });
        }
        currentKind = kind;
        currentStart = offset;
        currentWordLike = wordLike;
        offset += ch.length;
      }
      if (currentKind !== null) {
        pieces.push({
          text: segment.slice(currentStart),
          isWordLike: currentWordLike,
          kind: currentKind,
          start: start + currentStart
        });
      }
      return pieces;
    }
    function isTextRunBoundary(kind) {
      return kind === "space" || kind === "preserved-space" || kind === "zero-width-break" || kind === "hard-break";
    }
    var urlSchemeSegmentRe = /^[A-Za-z][A-Za-z0-9+.-]*:$/;
    function isUrlLikeRunStart(segmentation, index) {
      const text = segmentation.texts[index];
      if (text.startsWith("www."))
        return true;
      return urlSchemeSegmentRe.test(text) && index + 1 < segmentation.len && segmentation.kinds[index + 1] === "text" && segmentation.texts[index + 1] === "//";
    }
    function isUrlQueryBoundarySegment(text) {
      return text.includes("?") && (text.includes("://") || text.startsWith("www."));
    }
    function mergeUrlRuns(segmentation, normalized, profile) {
      const texts = [];
      const isWordLike = [];
      const kinds = [];
      const starts = [];
      for (let i = 0; i < segmentation.len; i++) {
        const start = segmentation.starts[i];
        let text = segmentation.texts[i];
        let wordLike = segmentation.isWordLike[i];
        const kind = segmentation.kinds[i];
        let queryStartOverride = -1;
        if (kind === "text" && isUrlLikeRunStart(segmentation, i)) {
          const urlParts = [text];
          let j2 = i + 1;
          while (j2 < segmentation.len && !isTextRunBoundary(segmentation.kinds[j2]) && numericAffixBoundary(normalized, segmentation.starts[j2], profile) !== false) {
            if (queryStartOverride < 0 && isUrlLikeRunStart(segmentation, j2)) {
              queryStartOverride = segmentation.starts[j2];
            }
            const nextText = segmentation.texts[j2];
            urlParts.push(nextText);
            wordLike = true;
            j2++;
            if (nextText.includes("?"))
              break;
          }
          text = joinTextParts(urlParts);
          i = j2 - 1;
        }
        texts.push(text);
        isWordLike.push(wordLike);
        kinds.push(kind);
        starts.push(start);
        if (!isUrlQueryBoundarySegment(text))
          continue;
        const nextIndex = i + 1;
        if (nextIndex >= segmentation.len || isTextRunBoundary(segmentation.kinds[nextIndex])) {
          continue;
        }
        const queryParts = [];
        const queryStart = queryStartOverride < 0 ? segmentation.starts[nextIndex] : queryStartOverride;
        let j = nextIndex;
        while (j < segmentation.len && !isTextRunBoundary(segmentation.kinds[j]) && numericAffixBoundary(normalized, segmentation.starts[j], profile) !== false) {
          queryParts.push(segmentation.texts[j]);
          j++;
        }
        if (queryParts.length > 0) {
          texts.push(joinTextParts(queryParts));
          isWordLike.push(true);
          kinds.push("text");
          starts.push(queryStart);
          i = j - 1;
        }
      }
      return {
        len: texts.length,
        texts,
        isWordLike,
        kinds,
        starts
      };
    }
    var numericJoinerChars = /* @__PURE__ */ new Set([
      ":",
      "-",
      "/",
      "\xD7",
      ",",
      ".",
      "+",
      "\u2013",
      "\u2014"
    ]);
    var wordInternalSymbolRe = /[\p{P}\p{S}\p{Co}]/u;
    var emojiPresentationRe = new RegExp("\\p{Emoji_Presentation}", "u");
    var noSpaceWordBreakAfterChars = /* @__PURE__ */ new Set([
      "?",
      "\u058A",
      "-",
      "\u2010",
      "\u2012",
      "\u2013",
      "\u2014",
      "\u2026",
      "\u203C",
      "\u203D",
      "\u2049"
    ]);
    function isAsciiWordInternalSymbolCode(code) {
      return code >= 33 && code <= 47 && code !== 45 || code >= 58 && code <= 64 && code !== 63 || code >= 91 && code <= 96 || code >= 123 && code <= 126;
    }
    function isNoSpaceWordInternalSymbol(ch) {
      const code = ch.charCodeAt(0);
      if (code < 128)
        return isAsciiWordInternalSymbolCode(code);
      return !noSpaceWordBreakAfterChars.has(ch) && !emojiPresentationRe.test(ch) && wordInternalSymbolRe.test(ch);
    }
    function isNoSpaceWordInternalSymbolSegment(text) {
      let sawSymbol = false;
      for (const ch of text) {
        if (combiningMarkRe.test(ch))
          continue;
        if (!isNoSpaceWordInternalSymbol(ch))
          return false;
        sawSymbol = true;
      }
      return sawSymbol;
    }
    function endsWithNoSpaceWordJoiner(text) {
      for (let end = text.length; end > 0; ) {
        const start = previousCodePointStart(text, end);
        const ch = text.slice(start, end);
        if (combiningMarkRe.test(ch)) {
          end = start;
          continue;
        }
        return isNoSpaceWordInternalSymbol(ch) || isLineBreakNumericAffix(ch);
      }
      return false;
    }
    var asciiAlphabeticBoundaryRe = /[A-Za-z#&*<=>@^_`~]/;
    function isAsciiBoundary(left, right) {
      return left.charCodeAt(0) < 128 && right.charCodeAt(0) < 128;
    }
    function numericAffixBoundary(source, boundary, profile) {
      if (!profile.geckoAsciiLineBreaks || boundary <= 0 || boundary >= source.length)
        return null;
      const left = getLastSignificantCodePoint(source, boundary);
      const right = String.fromCodePoint(source.codePointAt(boundary));
      if (left === null || !isAsciiBoundary(left, right))
        return null;
      const leftAffix = isLineBreakNumericAffix(left);
      const rightAffix = isLineBreakNumericAffix(right);
      if (!leftAffix && !rightAffix)
        return null;
      if (right === ")" || right === "]" || right === "}" || "!,.:;?/".includes(right))
        return true;
      if ("([{".includes(left) || left === '"' || left === "'" || right === '"' || right === "'")
        return true;
      if (right === "|" || right === "-")
        return true;
      if (leftAffix && asciiAlphabeticBoundaryRe.test(right) || asciiAlphabeticBoundaryRe.test(left) && rightAffix)
        return true;
      if (rightAffix && (")]}".includes(left) || /[0-9]/.test(left)))
        return true;
      if (leftAffix && ("([{".includes(right) || /[0-9]/.test(right)))
        return true;
      return false;
    }
    function openingPunctuationJoinsPrevious(left, right, profile, leftEnd = left.length) {
      const first = right[0];
      if (first === void 0 || !"([{".includes(first))
        return null;
      const last = getLastSignificantCodePoint(left, leftEnd);
      if (last === null)
        return null;
      if (profile.geckoAsciiLineBreaks && isAsciiBoundary(last, first)) {
        return asciiAlphabeticBoundaryRe.test(last) || decimalDigitRe.test(last) || `"'([{`.includes(last) || isLineBreakNumericAffix(last);
      }
      if (last.charCodeAt(0) >= 128) {
        return !isCJK(last) && /[\p{L}\p{N}]/u.test(last) ? true : null;
      }
      return /[A-Za-z0-9]/.test(last) || "$'(/<@[^_`{".includes(last);
    }
    function canJoinNoSpaceWordBoundary(leftText, leftWordLike, rightText, rightWordLike, profile) {
      if (rightText[0] === "-" && isCJK(leftText))
        return true;
      if (isCJK(leftText) || isCJK(rightText))
        return false;
      const openingJoin = openingPunctuationJoinsPrevious(leftText, rightText, profile);
      if (openingJoin !== null)
        return openingJoin;
      const leftSymbol = !leftWordLike && isNoSpaceWordInternalSymbolSegment(leftText);
      const rightSymbol = !rightWordLike && isNoSpaceWordInternalSymbolSegment(rightText);
      const leftAffix = endsWithLineBreakNumericAffix(leftText);
      const leftEndsJoiner = (leftWordLike || leftAffix) && endsWithNoSpaceWordJoiner(leftText);
      if (!leftSymbol && !rightSymbol && !leftEndsJoiner)
        return false;
      return (leftWordLike || leftSymbol || leftAffix) && (rightWordLike || rightSymbol);
    }
    function segmentContainsDecimalDigit(text) {
      for (const ch of text) {
        if (decimalDigitRe.test(ch))
          return true;
      }
      return false;
    }
    function isNumericRunSegment(text) {
      if (text.length === 0)
        return false;
      for (const ch of text) {
        if (decimalDigitRe.test(ch) || numericJoinerChars.has(ch))
          continue;
        return false;
      }
      return true;
    }
    function mergeNumericRuns(segmentation, normalized, profile) {
      const texts = [];
      const isWordLike = [];
      const kinds = [];
      const starts = [];
      function pushNumericRun(text, start) {
        if (text.includes("-")) {
          const parts = text.split("-");
          let shouldSplit = parts.length > 1;
          for (let i = 0; i < parts.length; i++) {
            const part = parts[i];
            if (!shouldSplit)
              break;
            if (part.length === 0 || !segmentContainsDecimalDigit(part) || !isNumericRunSegment(part)) {
              shouldSplit = false;
            }
          }
          if (shouldSplit) {
            let offset = 0;
            for (let i = 0; i < parts.length; i++) {
              const part = parts[i];
              const splitText = i < parts.length - 1 ? `${part}-` : part;
              texts.push(splitText);
              isWordLike.push(true);
              kinds.push("text");
              starts.push(start + offset);
              offset += splitText.length;
            }
            return;
          }
        }
        texts.push(text);
        isWordLike.push(true);
        kinds.push("text");
        starts.push(start);
      }
      for (let i = 0; i < segmentation.len; i++) {
        const text = segmentation.texts[i];
        const kind = segmentation.kinds[i];
        if (kind === "text" && isNumericRunSegment(text) && segmentContainsDecimalDigit(text)) {
          const mergedParts = [text];
          let j = i + 1;
          while (j < segmentation.len && segmentation.kinds[j] === "text" && isNumericRunSegment(segmentation.texts[j]) && numericAffixBoundary(normalized, segmentation.starts[j], profile) !== false) {
            mergedParts.push(segmentation.texts[j]);
            j++;
          }
          pushNumericRun(joinTextParts(mergedParts), segmentation.starts[i]);
          i = j - 1;
          continue;
        }
        texts.push(text);
        isWordLike.push(segmentation.isWordLike[i]);
        kinds.push(kind);
        starts.push(segmentation.starts[i]);
      }
      return {
        len: texts.length,
        texts,
        isWordLike,
        kinds,
        starts
      };
    }
    function mergeNoSpaceWordChains(segmentation, normalized, profile) {
      const texts = [];
      const isWordLike = [];
      const kinds = [];
      const starts = [];
      let i = 0;
      while (i < segmentation.len) {
        const text = segmentation.texts[i];
        const kind = segmentation.kinds[i];
        const wordLike = segmentation.isWordLike[i];
        if (kind === "text") {
          const mergedParts = [text];
          let j = i + 1;
          let mergedWordLike = wordLike;
          while (j < segmentation.len && segmentation.kinds[j] === "text" && (numericAffixBoundary(normalized, segmentation.starts[j], profile) ?? canJoinNoSpaceWordBoundary(segmentation.texts[j - 1], segmentation.isWordLike[j - 1], segmentation.texts[j], segmentation.isWordLike[j], profile))) {
            const nextText = segmentation.texts[j];
            mergedParts.push(nextText);
            mergedWordLike = mergedWordLike || segmentation.isWordLike[j];
            j++;
          }
          if (j > i + 1) {
            texts.push(joinTextParts(mergedParts));
            isWordLike.push(mergedWordLike);
            kinds.push("text");
            starts.push(segmentation.starts[i]);
            i = j;
            continue;
          }
        }
        texts.push(text);
        isWordLike.push(wordLike);
        kinds.push(kind);
        starts.push(segmentation.starts[i]);
        i++;
      }
      return {
        len: texts.length,
        texts,
        isWordLike,
        kinds,
        starts
      };
    }
    function mergeGlueConnectedTextRuns(segmentation) {
      const texts = [];
      const isWordLike = [];
      const kinds = [];
      const starts = [];
      let read = 0;
      while (read < segmentation.len) {
        const textParts = [segmentation.texts[read]];
        let wordLike = segmentation.isWordLike[read];
        let kind = segmentation.kinds[read];
        let start = segmentation.starts[read];
        if (kind === "glue") {
          const glueParts = [textParts[0]];
          const glueStart = start;
          read++;
          while (read < segmentation.len && segmentation.kinds[read] === "glue") {
            glueParts.push(segmentation.texts[read]);
            read++;
          }
          const glueText = joinTextParts(glueParts);
          if (read < segmentation.len && segmentation.kinds[read] === "text") {
            textParts[0] = glueText;
            textParts.push(segmentation.texts[read]);
            wordLike = segmentation.isWordLike[read];
            kind = "text";
            start = glueStart;
            read++;
          } else {
            texts.push(glueText);
            isWordLike.push(false);
            kinds.push("glue");
            starts.push(glueStart);
            continue;
          }
        } else {
          read++;
        }
        if (kind === "text") {
          while (read < segmentation.len && segmentation.kinds[read] === "glue") {
            const glueParts = [];
            while (read < segmentation.len && segmentation.kinds[read] === "glue") {
              glueParts.push(segmentation.texts[read]);
              read++;
            }
            const glueText = joinTextParts(glueParts);
            if (read < segmentation.len && segmentation.kinds[read] === "text") {
              textParts.push(glueText, segmentation.texts[read]);
              wordLike = wordLike || segmentation.isWordLike[read];
              read++;
              continue;
            }
            textParts.push(glueText);
          }
        }
        texts.push(joinTextParts(textParts));
        isWordLike.push(wordLike);
        kinds.push(kind);
        starts.push(start);
      }
      return {
        len: texts.length,
        texts,
        isWordLike,
        kinds,
        starts
      };
    }
    function carryTrailingForwardStickyAcrossCJKBoundary(segmentation) {
      const { texts, kinds, starts } = segmentation;
      for (let i = 0; i < texts.length - 1; i++) {
        if (kinds[i] !== "text" || kinds[i + 1] !== "text")
          continue;
        if (!isCJK(texts[i]) || !isCJK(texts[i + 1]))
          continue;
        const split = splitTrailingForwardStickyCluster(texts[i]);
        if (split === null)
          continue;
        texts[i] = split.head;
        texts[i + 1] = split.tail + texts[i + 1];
        starts[i + 1] = starts[i] + split.head.length;
      }
    }
    function buildMergedSegmentation(normalized, profile, whiteSpace) {
      const wordSegmenter = getSharedWordSegmenter();
      let mergedLen = 0;
      const mergedTexts = [];
      const mergedWordLike = [];
      const mergedKinds = [];
      const mergedStarts = [];
      let hasTail = false;
      let tailStart = 0;
      let tailEnd = 0;
      let tailWordLike = false;
      let tailKind = "text";
      let tailSingleCharRunChar = null;
      let tailContainsCJK = false;
      let tailContainsArabicScript = false;
      let tailEndsWithClosingQuote = false;
      let tailEndsWithMyanmarMedialGlue = false;
      let tailHasArabicNoSpacePunctuation = false;
      for (const s of wordSegmenter.segment(normalized)) {
        for (const piece of splitSegmentByBreakKind(s.segment, s.isWordLike ?? false, s.index, whiteSpace)) {
          const isText = piece.kind === "text";
          const repeatableSingleCharRunChar = getRepeatableSingleCharRunChar(piece.text, piece.isWordLike, piece.kind);
          const pieceContainsCJK = isCJK(piece.text);
          const pieceContainsArabicScript = containsArabicScript(piece.text);
          const pieceLastCodePoint = getLastCodePoint(piece.text);
          const pieceEndsWithClosingQuote = endsWithClosingQuote(piece.text);
          const pieceEndsWithMyanmarMedialGlue = endsWithMyanmarMedialGlue(piece.text);
          const pieceEnd = piece.start + piece.text.length;
          const boundaryJoin = numericAffixBoundary(normalized, piece.start, profile) ?? (tailContainsCJK || pieceContainsCJK ? null : openingPunctuationJoinsPrevious(normalized, piece.text, profile, piece.start));
          let appendToTail = false;
          if (profile.carryCJKAfterClosingQuote && isText && hasTail && tailKind === "text" && pieceContainsCJK && tailContainsCJK && tailEndsWithClosingQuote) {
            appendToTail = true;
          } else if (isText && hasTail && tailKind === "text" && isCJKLineStartProhibitedSegment(piece.text) && tailContainsCJK) {
            appendToTail = true;
          } else if (isText && hasTail && tailKind === "text" && tailEndsWithMyanmarMedialGlue) {
            appendToTail = true;
          } else if (isText && hasTail && tailKind === "text" && piece.isWordLike && pieceContainsArabicScript && tailHasArabicNoSpacePunctuation) {
            appendToTail = true;
          } else if (repeatableSingleCharRunChar !== null && hasTail && tailKind === "text" && tailSingleCharRunChar === repeatableSingleCharRunChar && boundaryJoin !== false) {
            tailEnd = pieceEnd;
            continue;
          } else if (isText && !piece.isWordLike && hasTail && tailKind === "text" && !tailContainsCJK && (isLeftStickyPunctuationSegment(piece.text) || piece.text === "-" && tailWordLike)) {
            appendToTail = true;
          }
          if (isText && hasTail && tailKind === "text" && boundaryJoin !== null)
            appendToTail = boundaryJoin;
          if (appendToTail) {
            tailEnd = pieceEnd;
            tailWordLike = tailWordLike || piece.isWordLike;
            tailSingleCharRunChar = null;
            tailContainsCJK = tailContainsCJK || pieceContainsCJK;
            tailContainsArabicScript = tailContainsArabicScript || pieceContainsArabicScript;
            tailEndsWithClosingQuote = pieceEndsWithClosingQuote;
            tailEndsWithMyanmarMedialGlue = pieceEndsWithMyanmarMedialGlue;
            tailHasArabicNoSpacePunctuation = hasArabicNoSpacePunctuation(tailContainsArabicScript, pieceLastCodePoint);
          } else {
            if (hasTail) {
              mergedTexts[mergedLen] = normalized.slice(tailStart, tailEnd);
              mergedWordLike[mergedLen] = tailWordLike;
              mergedKinds[mergedLen] = tailKind;
              mergedStarts[mergedLen] = tailStart;
              mergedLen++;
            }
            hasTail = true;
            tailStart = piece.start;
            tailEnd = pieceEnd;
            tailWordLike = piece.isWordLike;
            tailKind = piece.kind;
            tailSingleCharRunChar = repeatableSingleCharRunChar;
            tailContainsCJK = pieceContainsCJK;
            tailContainsArabicScript = pieceContainsArabicScript;
            tailEndsWithClosingQuote = pieceEndsWithClosingQuote;
            tailEndsWithMyanmarMedialGlue = pieceEndsWithMyanmarMedialGlue;
            tailHasArabicNoSpacePunctuation = hasArabicNoSpacePunctuation(pieceContainsArabicScript, pieceLastCodePoint);
          }
        }
      }
      if (hasTail) {
        mergedTexts[mergedLen] = normalized.slice(tailStart, tailEnd);
        mergedWordLike[mergedLen] = tailWordLike;
        mergedKinds[mergedLen] = tailKind;
        mergedStarts[mergedLen] = tailStart;
        mergedLen++;
      }
      for (let i = 1; i < mergedLen; i++) {
        if (mergedKinds[i] === "text" && !mergedWordLike[i] && isPunctuationGlueCluster(mergedTexts[i]) && mergedKinds[i - 1] === "text" && !isCJK(mergedTexts[i - 1]) && (numericAffixBoundary(normalized, mergedStarts[i], profile) ?? openingPunctuationJoinsPrevious(normalized, mergedTexts[i], profile, mergedStarts[i])) !== false) {
          mergedTexts[i - 1] += mergedTexts[i];
          mergedWordLike[i - 1] = mergedWordLike[i - 1] || mergedWordLike[i];
          mergedTexts[i] = "";
        }
      }
      let nextLiveIndex = -1;
      let forwardStickyPrefixParts = null;
      for (let i = mergedLen - 1; i >= 0; i--) {
        const text = mergedTexts[i];
        if (text.length === 0)
          continue;
        const nextText = forwardStickyPrefixParts?.at(-1) ?? (nextLiveIndex >= 0 ? mergedTexts[nextLiveIndex] : null);
        if (mergedKinds[i] === "text" && !mergedWordLike[i] && nextText !== null && mergedKinds[nextLiveIndex] === "text" && ((numericAffixBoundary(normalized, mergedStarts[i] + text.length, profile) ?? (isForwardStickyClusterSegment(text) && openingPunctuationJoinsPrevious(text, nextText, profile) !== false)) || text === "-" && startsWithDecimalDigit(nextText))) {
          if (forwardStickyPrefixParts === null)
            forwardStickyPrefixParts = [];
          forwardStickyPrefixParts.push(text);
          mergedStarts[nextLiveIndex] = mergedStarts[i];
          mergedTexts[i] = "";
          continue;
        }
        if (forwardStickyPrefixParts !== null) {
          mergedTexts[nextLiveIndex] = joinReversedPrefixParts(forwardStickyPrefixParts, mergedTexts[nextLiveIndex]);
          forwardStickyPrefixParts = null;
        }
        nextLiveIndex = i;
      }
      if (forwardStickyPrefixParts !== null) {
        mergedTexts[nextLiveIndex] = joinReversedPrefixParts(forwardStickyPrefixParts, mergedTexts[nextLiveIndex]);
      }
      let compactLen = 0;
      for (let read = 0; read < mergedLen; read++) {
        const text = mergedTexts[read];
        if (text.length === 0)
          continue;
        if (compactLen !== read) {
          mergedTexts[compactLen] = text;
          mergedWordLike[compactLen] = mergedWordLike[read];
          mergedKinds[compactLen] = mergedKinds[read];
          mergedStarts[compactLen] = mergedStarts[read];
        }
        compactLen++;
      }
      mergedTexts.length = compactLen;
      mergedWordLike.length = compactLen;
      mergedKinds.length = compactLen;
      mergedStarts.length = compactLen;
      const compacted = mergeGlueConnectedTextRuns({
        len: compactLen,
        texts: mergedTexts,
        isWordLike: mergedWordLike,
        kinds: mergedKinds,
        starts: mergedStarts
      });
      const mergedRuns = mergeNoSpaceWordChains(mergeNumericRuns(mergeUrlRuns(compacted, normalized, profile), normalized, profile), normalized, profile);
      carryTrailingForwardStickyAcrossCJKBoundary(mergedRuns);
      for (let i = 0; i < mergedRuns.len - 1; i++) {
        const split = splitLeadingSpaceAndMarks(mergedRuns.texts[i]);
        if (split === null)
          continue;
        if (mergedRuns.kinds[i] !== "space" && mergedRuns.kinds[i] !== "preserved-space" || mergedRuns.kinds[i + 1] !== "text" || !containsArabicScript(mergedRuns.texts[i + 1])) {
          continue;
        }
        mergedRuns.texts[i] = split.space;
        mergedRuns.isWordLike[i] = false;
        mergedRuns.kinds[i] = mergedRuns.kinds[i] === "preserved-space" ? "preserved-space" : "space";
        mergedRuns.texts[i + 1] = split.marks + mergedRuns.texts[i + 1];
        mergedRuns.starts[i + 1] = mergedRuns.starts[i] + split.space.length;
      }
      return mergedRuns;
    }
    function mergeKeepAllTextSegments(normalized, segmentation, profile) {
      if (segmentation.len <= 1)
        return segmentation;
      const texts = [];
      const isWordLike = [];
      const kinds = [];
      const starts = [];
      let groupStart = -1;
      let groupContainsCJK = false;
      function pushOriginalText(index) {
        texts.push(segmentation.texts[index]);
        isWordLike.push(segmentation.isWordLike[index]);
        kinds.push("text");
        starts.push(segmentation.starts[index]);
      }
      function pushMergedText(start, end) {
        let wordLike = false;
        for (let i = start; i < end; i++) {
          wordLike = wordLike || segmentation.isWordLike[i];
        }
        const sourceStart = segmentation.starts[start];
        const sourceEnd = end < segmentation.len ? segmentation.starts[end] : normalized.length;
        texts.push(normalized.slice(sourceStart, sourceEnd));
        isWordLike.push(wordLike);
        kinds.push("text");
        starts.push(sourceStart);
      }
      function flushGroup(end) {
        if (groupStart < 0)
          return;
        if (groupContainsCJK) {
          if (groupStart + 1 === end) {
            pushOriginalText(groupStart);
          } else {
            pushMergedText(groupStart, end);
          }
        } else {
          for (let i = groupStart; i < end; i++)
            pushOriginalText(i);
        }
        groupStart = -1;
        groupContainsCJK = false;
      }
      for (let i = 0; i < segmentation.len; i++) {
        const text = segmentation.texts[i];
        const kind = segmentation.kinds[i];
        if (kind === "text") {
          if (groupStart >= 0 && (!canContinueKeepAllTextRun(segmentation.texts[i - 1], profile.breakKeepAllAfterPunctuation) || numericAffixBoundary(normalized, segmentation.starts[i], profile) === false)) {
            flushGroup(i);
          }
          if (groupStart < 0)
            groupStart = i;
          groupContainsCJK = groupContainsCJK || isCJK(text);
          continue;
        }
        flushGroup(i);
        texts.push(text);
        isWordLike.push(segmentation.isWordLike[i]);
        kinds.push(kind);
        starts.push(segmentation.starts[i]);
      }
      flushGroup(segmentation.len);
      return {
        len: texts.length,
        texts,
        isWordLike,
        kinds,
        starts
      };
    }
    function isNumericHyphen(text, index) {
      const next = text.charCodeAt(index + 1);
      if (next < 128) {
        if (next < 48 || next > 57)
          return false;
      } else {
        const codePoint = text.codePointAt(index + 1);
        if (codePoint === void 0 || !decimalDigitRe.test(String.fromCodePoint(codePoint)))
          return false;
      }
      for (let end = index; end > 0; ) {
        const start = previousCodePointStart(text, end);
        const previous = text.slice(start, end);
        if (!combiningMarkRe.test(previous))
          return isCJK(previous) || !/[\p{L}\p{N}]/u.test(previous);
        end = start;
      }
      return true;
    }
    function buildBaseCjkUnits(segText, profile) {
      const units = [];
      let unitStart = 0;
      let unitEnd = 0;
      let unitContainsCJK = false;
      let unitEndsWithClosingQuote = false;
      let unitIsSingleKinsokuEnd = false;
      let unitHasHyphen = false;
      let unitHasNumericHyphen = false;
      function pushUnit() {
        if (unitEnd === unitStart)
          return;
        units.push({
          text: segText.slice(unitStart, unitEnd),
          start: unitStart,
          overflow: unitContainsCJK ? unitHasHyphen ? "grapheme" : "none" : "word-like"
        });
        unitStart = unitEnd;
        unitContainsCJK = false;
        unitEndsWithClosingQuote = false;
        unitIsSingleKinsokuEnd = false;
        unitHasHyphen = false;
        unitHasNumericHyphen = false;
      }
      function startUnit(grapheme, start, graphemeContainsCJK) {
        unitStart = start;
        unitEnd = start + grapheme.length;
        unitContainsCJK = graphemeContainsCJK;
        unitHasHyphen = grapheme === "-";
        unitEndsWithClosingQuote = endsWithClosingQuote(grapheme);
        unitIsSingleKinsokuEnd = kinsokuEnd.has(grapheme);
      }
      function appendToUnit(grapheme, graphemeContainsCJK) {
        unitEnd += grapheme.length;
        unitContainsCJK = unitContainsCJK || graphemeContainsCJK;
        unitHasHyphen = unitHasHyphen || grapheme === "-";
        const graphemeEndsWithClosingQuote = endsWithClosingQuote(grapheme);
        if (grapheme.length === 1 && leftStickyPunctuation.has(grapheme)) {
          unitEndsWithClosingQuote = unitEndsWithClosingQuote || graphemeEndsWithClosingQuote;
        } else {
          unitEndsWithClosingQuote = graphemeEndsWithClosingQuote;
        }
        unitIsSingleKinsokuEnd = false;
      }
      for (const gs of getSharedGraphemeSegmenter().segment(segText)) {
        const grapheme = gs.segment;
        const graphemeContainsCJK = isCJK(grapheme);
        if (unitEnd === unitStart) {
          startUnit(grapheme, gs.index, graphemeContainsCJK);
          continue;
        }
        const attachHyphen = grapheme === "-" && unitContainsCJK;
        if (attachHyphen && isNumericHyphen(segText, gs.index))
          unitHasNumericHyphen = true;
        if (unitIsSingleKinsokuEnd || kinsokuStart.has(grapheme) || leftStickyPunctuation.has(grapheme) || attachHyphen || unitHasNumericHyphen && !graphemeContainsCJK || profile.carryCJKAfterClosingQuote && graphemeContainsCJK && unitEndsWithClosingQuote) {
          appendToUnit(grapheme, graphemeContainsCJK);
          continue;
        }
        if (!unitContainsCJK && !graphemeContainsCJK) {
          appendToUnit(grapheme, graphemeContainsCJK);
          continue;
        }
        pushUnit();
        startUnit(grapheme, gs.index, graphemeContainsCJK);
      }
      pushUnit();
      return units;
    }
    function mergeKeepAllTextUnits(segText, units, profile) {
      if (units.length <= 1)
        return units;
      const merged = [];
      let groupStart = -1;
      let groupContainsCJK = false;
      function pushMergedUnit(start, end) {
        const sourceStart = units[start].start;
        const sourceEnd = end < units.length ? units[end].start : segText.length;
        merged.push({
          text: segText.slice(sourceStart, sourceEnd),
          start: sourceStart,
          overflow: "word-like"
        });
      }
      function flushGroup(end) {
        if (groupStart < 0)
          return;
        if (groupContainsCJK) {
          if (groupStart + 1 === end) {
            merged.push(units[groupStart]);
          } else {
            pushMergedUnit(groupStart, end);
          }
        } else {
          for (let i = groupStart; i < end; i++)
            merged.push(units[i]);
        }
        groupStart = -1;
        groupContainsCJK = false;
      }
      for (let i = 0; i < units.length; i++) {
        const unit = units[i];
        if (groupStart >= 0 && (!canContinueKeepAllTextRun(units[i - 1].text, profile.breakKeepAllAfterPunctuation) || numericAffixBoundary(segText, unit.start, profile) === false)) {
          flushGroup(i);
        }
        if (groupStart < 0)
          groupStart = i;
        groupContainsCJK = groupContainsCJK || isCJK(unit.text);
      }
      flushGroup(units.length);
      return merged;
    }
    function getCjkTextUnits(text, profile, wordBreak) {
      const units = buildBaseCjkUnits(text, profile);
      return wordBreak === "keep-all" ? mergeKeepAllTextUnits(text, units, profile) : units;
    }
    function isPreferredBreakGrapheme(grapheme) {
      return grapheme === "-" || grapheme === "\u058A" || grapheme === "\u2010" || grapheme === "\u2012" || grapheme === "\u2013" || grapheme === "\u2014";
    }
    function isIndependentSymbolRun(text) {
      if (text.length === 0 || new RegExp("\\p{Cf}", "u").test(text))
        return false;
      for (const { segment } of getSharedGraphemeSegmenter().segment(text)) {
        const base = String.fromCodePoint(segment.codePointAt(0));
        if (!/[\p{P}\p{S}]/u.test(base) || emojiPresentationRe.test(base) || segment.includes("\uFE0F") || new RegExp("\\p{Emoji_Modifier}", "u").test(base))
          return false;
      }
      return true;
    }
    function getBreakablePreferredBreaks(text) {
      if (!/[-\u058A\u2010\u2012\u2013\u2014]/u.test(text))
        return null;
      const breaks = [];
      let graphemeIndex = 0;
      for (const gs of getSharedGraphemeSegmenter().segment(text)) {
        graphemeIndex++;
        const numericSign = gs.segment === "-" && isNumericHyphen(text, gs.index);
        if (isPreferredBreakGrapheme(gs.segment) && !numericSign)
          breaks.push(graphemeIndex);
      }
      return breaks.length === 0 ? null : breaks;
    }
    function analyzeText(text, profile, whiteSpace = "normal", wordBreak = "normal") {
      const normalized = whiteSpace === "pre-wrap" ? normalizeWhitespacePreWrap(text) : normalizeWhitespaceNormal(text);
      if (normalized.length === 0) {
        return {
          normalized,
          len: 0,
          texts: [],
          isWordLike: [],
          kinds: [],
          starts: []
        };
      }
      const mergedSegmentation = buildMergedSegmentation(normalized, profile, whiteSpace);
      const segmentation = wordBreak === "keep-all" ? mergeKeepAllTextSegments(normalized, mergedSegmentation, profile) : mergedSegmentation;
      return {
        normalized,
        ...segmentation
      };
    }

    // src/folia-adapters/vendor/pretext/dist/measurement.js
    var measureContext = null;
    var segmentMetricCaches = /* @__PURE__ */ new Map();
    var cachedEngineProfile = null;
    var MAX_PREFIX_FIT_GRAPHEMES = 96;
    var emojiPresentationRe2 = new RegExp("\\p{Emoji_Presentation}", "u");
    var maybeEmojiRe = /[\p{Emoji_Presentation}\p{Extended_Pictographic}\p{Regional_Indicator}\uFE0F\u20E3]/u;
    var emojiCorrectionCache = /* @__PURE__ */ new Map();
    function getMeasureContext() {
      if (measureContext !== null)
        return measureContext;
      if (typeof OffscreenCanvas !== "undefined") {
        measureContext = new OffscreenCanvas(1, 1).getContext("2d");
        return measureContext;
      }
      if (typeof document !== "undefined") {
        measureContext = document.createElement("canvas").getContext("2d");
        return measureContext;
      }
      throw new Error("Text measurement requires OffscreenCanvas or a DOM canvas context.");
    }
    function getSegmentMetricCache(font) {
      let cache = segmentMetricCaches.get(font);
      if (!cache) {
        cache = /* @__PURE__ */ new Map();
        segmentMetricCaches.set(font, cache);
      }
      return cache;
    }
    function getSegmentMetrics(seg, cache) {
      let metrics = cache.get(seg);
      if (metrics === void 0) {
        const ctx = getMeasureContext();
        metrics = {
          width: ctx.measureText(seg).width
        };
        cache.set(seg, metrics);
      }
      return metrics;
    }
    function getEngineProfile() {
      if (cachedEngineProfile !== null)
        return cachedEngineProfile;
      if (typeof navigator === "undefined") {
        cachedEngineProfile = {
          geckoAsciiLineBreaks: false,
          lineFitEpsilon: 5e-3,
          carryCJKAfterClosingQuote: false,
          breakKeepAllAfterPunctuation: true,
          preferPrefixWidthsForBreakableRuns: false
        };
        return cachedEngineProfile;
      }
      const ua = navigator.userAgent;
      const vendor = navigator.vendor;
      const isSafari2 = vendor === "Apple Computer, Inc." && ua.includes("Safari/") && !ua.includes("Chrome/") && !ua.includes("Chromium/") && !ua.includes("CriOS/") && !ua.includes("FxiOS/") && !ua.includes("EdgiOS/");
      const isChromium = ua.includes("Chrome/") || ua.includes("Chromium/") || ua.includes("CriOS/") || ua.includes("Edg/");
      const isGecko = ua.includes("Firefox/") && !ua.includes("FxiOS/");
      cachedEngineProfile = {
        geckoAsciiLineBreaks: isGecko,
        lineFitEpsilon: isSafari2 ? 1 / 64 : 5e-3,
        carryCJKAfterClosingQuote: isChromium,
        breakKeepAllAfterPunctuation: !isSafari2,
        preferPrefixWidthsForBreakableRuns: isSafari2
      };
      return cachedEngineProfile;
    }
    function parseFontSize(font) {
      const m = font.match(/(?:^|\D)(\d+(?:\.\d+)?)\s*px/);
      return m ? parseFloat(m[1]) : 16;
    }
    function isEmojiGrapheme(g) {
      return emojiPresentationRe2.test(g) || g.includes("\uFE0F");
    }
    function textMayContainEmoji(text) {
      return maybeEmojiRe.test(text);
    }
    function getEmojiCorrection(font) {
      let correction = emojiCorrectionCache.get(font);
      if (correction !== void 0)
        return correction;
      const fontSize = parseFontSize(font);
      const ctx = getMeasureContext();
      ctx.font = font;
      const canvasW = ctx.measureText("\u{1F600}").width;
      correction = 0;
      if (canvasW > fontSize + 0.5 && typeof document !== "undefined" && document.body !== null) {
        const span = document.createElement("span");
        span.style.font = font;
        span.style.display = "inline-block";
        span.style.visibility = "hidden";
        span.style.position = "absolute";
        span.textContent = "\u{1F600}";
        document.body.appendChild(span);
        const domW = span.getBoundingClientRect().width;
        document.body.removeChild(span);
        if (canvasW - domW > 0.5) {
          correction = canvasW - domW;
        }
      }
      emojiCorrectionCache.set(font, correction);
      return correction;
    }
    function countEmojiGraphemes(text) {
      let count = 0;
      const graphemeSegmenter3 = getSharedGraphemeSegmenter();
      for (const g of graphemeSegmenter3.segment(text)) {
        if (isEmojiGrapheme(g.segment))
          count++;
      }
      return count;
    }
    function getEmojiCount(seg, metrics) {
      if (metrics.emojiCount === void 0) {
        metrics.emojiCount = countEmojiGraphemes(seg);
      }
      return metrics.emojiCount;
    }
    function getCorrectedSegmentWidth(seg, metrics, emojiCorrection) {
      if (emojiCorrection === 0)
        return metrics.width;
      return metrics.width - getEmojiCount(seg, metrics) * emojiCorrection;
    }
    function getSegmentBreakableFitAdvances(seg, metrics, cache, emojiCorrection, mode) {
      if (metrics.breakableFitAdvances !== void 0 && metrics.breakableFitMode === mode) {
        return metrics.breakableFitAdvances;
      }
      metrics.breakableFitMode = mode;
      const graphemeSegmenter3 = getSharedGraphemeSegmenter();
      const graphemes = [];
      for (const gs of graphemeSegmenter3.segment(seg)) {
        graphemes.push(gs.segment);
      }
      if (graphemes.length <= 1) {
        metrics.breakableFitAdvances = null;
        return metrics.breakableFitAdvances;
      }
      if (mode === "sum-graphemes") {
        const advances2 = [];
        for (const grapheme of graphemes) {
          const graphemeMetrics = getSegmentMetrics(grapheme, cache);
          advances2.push(getCorrectedSegmentWidth(grapheme, graphemeMetrics, emojiCorrection));
        }
        metrics.breakableFitAdvances = advances2;
        return metrics.breakableFitAdvances;
      }
      if (mode === "pair-context" || graphemes.length > MAX_PREFIX_FIT_GRAPHEMES) {
        const advances2 = [];
        let previousGrapheme = null;
        let previousWidth = 0;
        for (const grapheme of graphemes) {
          const graphemeMetrics = getSegmentMetrics(grapheme, cache);
          const currentWidth = getCorrectedSegmentWidth(grapheme, graphemeMetrics, emojiCorrection);
          if (previousGrapheme === null) {
            advances2.push(currentWidth);
          } else {
            const pair = previousGrapheme + grapheme;
            const pairMetrics = getSegmentMetrics(pair, cache);
            advances2.push(getCorrectedSegmentWidth(pair, pairMetrics, emojiCorrection) - previousWidth);
          }
          previousGrapheme = grapheme;
          previousWidth = currentWidth;
        }
        metrics.breakableFitAdvances = advances2;
        return metrics.breakableFitAdvances;
      }
      const advances = [];
      let prefix = "";
      let prefixWidth = 0;
      for (const grapheme of graphemes) {
        prefix += grapheme;
        const prefixMetrics = getSegmentMetrics(prefix, cache);
        const nextPrefixWidth = getCorrectedSegmentWidth(prefix, prefixMetrics, emojiCorrection);
        advances.push(nextPrefixWidth - prefixWidth);
        prefixWidth = nextPrefixWidth;
      }
      metrics.breakableFitAdvances = advances;
      return metrics.breakableFitAdvances;
    }
    function getFontMeasurementState(font, needsEmojiCorrection) {
      const ctx = getMeasureContext();
      ctx.font = font;
      const cache = getSegmentMetricCache(font);
      const emojiCorrection = needsEmojiCorrection ? getEmojiCorrection(font) : 0;
      return { cache, emojiCorrection };
    }

    // src/folia-adapters/vendor/pretext/dist/line-break.js
    function isDiscretionaryLineEnd(kinds, endSegmentIndex, endGraphemeIndex) {
      return endGraphemeIndex === 0 && endSegmentIndex > 0 && endSegmentIndex < kinds.length && kinds[endSegmentIndex - 1] === "soft-hyphen";
    }
    function consumesAtLineStart(kind) {
      return kind === "space" || kind === "zero-width-break" || kind === "soft-hyphen";
    }
    function breaksAfter(kind) {
      return kind === "space" || kind === "preserved-space" || kind === "tab" || kind === "zero-width-break" || kind === "soft-hyphen";
    }
    function normalizeLineStartSegmentIndex(prepared, segmentIndex, endSegmentIndex = prepared.widths.length) {
      while (segmentIndex < endSegmentIndex) {
        const kind = prepared.kinds[segmentIndex];
        if (!consumesAtLineStart(kind))
          break;
        segmentIndex++;
      }
      return segmentIndex;
    }
    function getTabAdvance(lineWidth, tabStopAdvance) {
      if (tabStopAdvance <= 0)
        return 0;
      const remainder = lineWidth % tabStopAdvance;
      if (Math.abs(remainder) <= 1e-6)
        return tabStopAdvance;
      return tabStopAdvance - remainder;
    }
    function getLeadingLetterSpacing(prepared, hasContent, segmentIndex) {
      return prepared.letterSpacing !== 0 && hasContent && prepared.spacingGraphemeCounts[segmentIndex] > 0 ? prepared.letterSpacing : 0;
    }
    function getLineEndContribution(leadingSpacing, segmentContribution) {
      return segmentContribution === 0 ? 0 : leadingSpacing + segmentContribution;
    }
    function getTabTrailingLetterSpacing(prepared, segmentIndex) {
      return prepared.letterSpacing !== 0 && prepared.spacingGraphemeCounts[segmentIndex] > 0 ? prepared.letterSpacing : 0;
    }
    function getWholeSegmentFitContribution(prepared, kind, segmentIndex, leadingSpacing, segmentWidth) {
      const segmentContribution = kind === "tab" ? segmentWidth + getTabTrailingLetterSpacing(prepared, segmentIndex) : prepared.lineEndFitAdvances[segmentIndex];
      return getLineEndContribution(leadingSpacing, segmentContribution);
    }
    function getBreakOpportunityFitContribution(prepared, kind, segmentIndex, leadingSpacing) {
      const segmentContribution = kind === "tab" ? 0 : prepared.lineEndFitAdvances[segmentIndex];
      return getLineEndContribution(leadingSpacing, segmentContribution);
    }
    function getLineEndPaintContribution(prepared, kind, segmentIndex, leadingSpacing, segmentWidth) {
      const segmentContribution = kind === "tab" ? segmentWidth : prepared.lineEndPaintAdvances[segmentIndex];
      return getLineEndContribution(leadingSpacing, segmentContribution);
    }
    function getBreakableGraphemeAdvance(prepared, hasContent, baseAdvance) {
      return prepared.letterSpacing !== 0 && hasContent ? baseAdvance + prepared.letterSpacing : baseAdvance;
    }
    function getBreakableCandidateFitWidth(prepared, candidatePaintWidth) {
      return prepared.letterSpacing === 0 ? candidatePaintWidth : candidatePaintWidth + prepared.letterSpacing;
    }
    function getNextPreferredBreakIndex(preferredBreaks, preferredBreakIndex, graphemeEnd) {
      let lo = preferredBreakIndex;
      if (lo >= preferredBreaks.length || preferredBreaks[lo] >= graphemeEnd)
        return lo;
      let hi = preferredBreaks.length;
      lo++;
      while (lo < hi) {
        const mid2 = Math.floor((lo + hi) / 2);
        if (preferredBreaks[mid2] < graphemeEnd)
          lo = mid2 + 1;
        else
          hi = mid2;
      }
      return lo;
    }
    function getTerminalLetterSpacing(prepared, startSegmentIndex, startGraphemeIndex, endSegmentIndex, endGraphemeIndex) {
      if (prepared.letterSpacing === 0)
        return 0;
      if (endGraphemeIndex > 0) {
        return prepared.spacingGraphemeCounts[endSegmentIndex] > 0 ? prepared.letterSpacing : 0;
      }
      if (isDiscretionaryLineEnd(prepared.kinds, endSegmentIndex, endGraphemeIndex))
        return 0;
      for (let i = endSegmentIndex - 1; i >= startSegmentIndex; i--) {
        const kind = prepared.kinds[i];
        if (kind === "space" || kind === "zero-width-break" || kind === "hard-break" || kind === "soft-hyphen")
          continue;
        if (i === startSegmentIndex && startGraphemeIndex > 0) {
          return prepared.letterSpacing;
        }
        return prepared.spacingGraphemeCounts[i] > 0 ? prepared.letterSpacing : 0;
      }
      return 0;
    }
    function finalizeLinePaintWidth(prepared, width, startSegmentIndex, startGraphemeIndex, endSegmentIndex, endGraphemeIndex) {
      return width + getTerminalLetterSpacing(prepared, startSegmentIndex, startGraphemeIndex, endSegmentIndex, endGraphemeIndex);
    }
    function findChunkIndexForStart(prepared, segmentIndex) {
      let lo = 0;
      let hi = prepared.chunks.length;
      while (lo < hi) {
        const mid2 = Math.floor((lo + hi) / 2);
        if (segmentIndex < prepared.chunks[mid2].consumedEndSegmentIndex) {
          hi = mid2;
        } else {
          lo = mid2 + 1;
        }
      }
      return lo < prepared.chunks.length ? lo : -1;
    }
    function normalizeLineStartInChunk(prepared, chunkIndex, cursor) {
      let segmentIndex = cursor.segmentIndex;
      if (cursor.graphemeIndex > 0)
        return chunkIndex;
      for (let currentChunkIndex = chunkIndex; currentChunkIndex < prepared.chunks.length; currentChunkIndex++) {
        const chunk = prepared.chunks[currentChunkIndex];
        if (chunk.startSegmentIndex === chunk.endSegmentIndex && segmentIndex === chunk.startSegmentIndex) {
          cursor.segmentIndex = segmentIndex;
          cursor.graphemeIndex = 0;
          return currentChunkIndex;
        }
        if (segmentIndex < chunk.startSegmentIndex)
          segmentIndex = chunk.startSegmentIndex;
        segmentIndex = normalizeLineStartSegmentIndex(prepared, segmentIndex, chunk.endSegmentIndex);
        if (segmentIndex < chunk.endSegmentIndex) {
          cursor.segmentIndex = segmentIndex;
          cursor.graphemeIndex = 0;
          return currentChunkIndex;
        }
        if (chunk.consumedEndSegmentIndex >= prepared.widths.length)
          return -1;
        segmentIndex = chunk.consumedEndSegmentIndex;
        cursor.segmentIndex = segmentIndex;
        cursor.graphemeIndex = 0;
      }
      return -1;
    }
    function normalizePreparedLineStart(prepared, cursor) {
      if (cursor.segmentIndex >= prepared.widths.length)
        return -1;
      const chunkIndex = findChunkIndexForStart(prepared, cursor.segmentIndex);
      if (chunkIndex < 0)
        return -1;
      return normalizeLineStartInChunk(prepared, chunkIndex, cursor);
    }
    function normalizeLineStartChunkIndexFromHint(prepared, chunkIndex, cursor) {
      if (cursor.segmentIndex >= prepared.widths.length)
        return -1;
      let nextChunkIndex = chunkIndex;
      while (nextChunkIndex < prepared.chunks.length && cursor.segmentIndex >= prepared.chunks[nextChunkIndex].consumedEndSegmentIndex) {
        nextChunkIndex++;
      }
      if (nextChunkIndex >= prepared.chunks.length)
        return -1;
      return normalizeLineStartInChunk(prepared, nextChunkIndex, cursor);
    }
    function walkPreparedLinesSimple(prepared, maxWidth, onLine) {
      const { widths, kinds, breakableFitAdvances, breakablePreferredBreaks } = prepared;
      if (widths.length === 0)
        return 0;
      const engineProfile = getEngineProfile();
      const lineFitEpsilon = engineProfile.lineFitEpsilon;
      const fitLimit = maxWidth + lineFitEpsilon;
      let lineCount = 0;
      let lineW = 0;
      let hasContent = false;
      let lineStartSegmentIndex = 0;
      let lineStartGraphemeIndex = 0;
      let lineEndSegmentIndex = 0;
      let lineEndGraphemeIndex = 0;
      let pendingBreakSegmentIndex = -1;
      let pendingBreakPaintWidth = 0;
      function clearPendingBreak() {
        pendingBreakSegmentIndex = -1;
        pendingBreakPaintWidth = 0;
      }
      function emitCurrentLine(endSegmentIndex = lineEndSegmentIndex, endGraphemeIndex = lineEndGraphemeIndex, width = lineW) {
        lineCount++;
        onLine?.(width, lineStartSegmentIndex, lineStartGraphemeIndex, endSegmentIndex, endGraphemeIndex);
        lineW = 0;
        hasContent = false;
        clearPendingBreak();
      }
      function startLineAtSegment(segmentIndex, width) {
        hasContent = true;
        lineStartSegmentIndex = segmentIndex;
        lineStartGraphemeIndex = 0;
        lineEndSegmentIndex = segmentIndex + 1;
        lineEndGraphemeIndex = 0;
        lineW = width;
      }
      function startLineAtGrapheme(segmentIndex, graphemeIndex, width) {
        hasContent = true;
        lineStartSegmentIndex = segmentIndex;
        lineStartGraphemeIndex = graphemeIndex;
        lineEndSegmentIndex = segmentIndex;
        lineEndGraphemeIndex = graphemeIndex + 1;
        lineW = width;
      }
      function appendWholeSegment(segmentIndex, width) {
        if (!hasContent) {
          startLineAtSegment(segmentIndex, width);
          return;
        }
        lineW += width;
        lineEndSegmentIndex = segmentIndex + 1;
        lineEndGraphemeIndex = 0;
      }
      function appendBreakableSegmentFrom(segmentIndex, startGraphemeIndex) {
        const fitAdvances = breakableFitAdvances[segmentIndex];
        const preferredBreaks = breakablePreferredBreaks[segmentIndex] ?? null;
        let preferredBreakIndex = preferredBreaks === null ? -1 : getNextPreferredBreakIndex(preferredBreaks, 0, startGraphemeIndex + 1);
        let lastPreferredBreakEnd = -1;
        let lastPreferredBreakWidth = 0;
        let g = startGraphemeIndex;
        while (g < fitAdvances.length) {
          const gw = fitAdvances[g];
          if (!hasContent) {
            startLineAtGrapheme(segmentIndex, g, gw);
          } else if (lineW + gw > fitLimit) {
            if (preferredBreaks !== null && lastPreferredBreakEnd > startGraphemeIndex) {
              emitCurrentLine(segmentIndex, lastPreferredBreakEnd, lastPreferredBreakWidth);
              g = lastPreferredBreakEnd;
              preferredBreakIndex = getNextPreferredBreakIndex(preferredBreaks, preferredBreakIndex, g + 1);
              lastPreferredBreakEnd = -1;
              lastPreferredBreakWidth = 0;
              continue;
            }
            emitCurrentLine();
            startLineAtGrapheme(segmentIndex, g, gw);
          } else {
            lineW += gw;
            lineEndSegmentIndex = segmentIndex;
            lineEndGraphemeIndex = g + 1;
          }
          const graphemeEnd = g + 1;
          if (preferredBreaks !== null && preferredBreaks[preferredBreakIndex] === graphemeEnd) {
            lastPreferredBreakEnd = graphemeEnd;
            lastPreferredBreakWidth = lineW;
            preferredBreakIndex++;
          }
          g++;
        }
        if (hasContent && lineEndSegmentIndex === segmentIndex && lineEndGraphemeIndex === fitAdvances.length) {
          lineEndSegmentIndex = segmentIndex + 1;
          lineEndGraphemeIndex = 0;
        }
      }
      let i = 0;
      while (i < widths.length) {
        if (!hasContent) {
          i = normalizeLineStartSegmentIndex(prepared, i);
          if (i >= widths.length)
            break;
        }
        const w = widths[i];
        const kind = kinds[i];
        const breakAfter = breaksAfter(kind);
        if (!hasContent) {
          if (w > fitLimit && breakableFitAdvances[i] !== null) {
            appendBreakableSegmentFrom(i, 0);
          } else {
            startLineAtSegment(i, w);
          }
          if (breakAfter) {
            pendingBreakSegmentIndex = i + 1;
            pendingBreakPaintWidth = lineW - w;
          }
          i++;
          continue;
        }
        const newW = lineW + w;
        if (newW > fitLimit) {
          if (breakAfter) {
            appendWholeSegment(i, w);
            emitCurrentLine(i + 1, 0, lineW - w);
            i++;
            continue;
          }
          if (pendingBreakSegmentIndex >= 0) {
            if (lineEndSegmentIndex > pendingBreakSegmentIndex || lineEndSegmentIndex === pendingBreakSegmentIndex && lineEndGraphemeIndex > 0) {
              emitCurrentLine();
              continue;
            }
            emitCurrentLine(pendingBreakSegmentIndex, 0, pendingBreakPaintWidth);
            continue;
          }
          if (w > fitLimit && breakableFitAdvances[i] !== null) {
            emitCurrentLine();
            appendBreakableSegmentFrom(i, 0);
            i++;
            continue;
          }
          emitCurrentLine();
          continue;
        }
        appendWholeSegment(i, w);
        if (breakAfter) {
          pendingBreakSegmentIndex = i + 1;
          pendingBreakPaintWidth = lineW - w;
        }
        i++;
      }
      if (hasContent)
        emitCurrentLine();
      return lineCount;
    }
    function walkPreparedLinesRaw(prepared, maxWidth, onLine) {
      if (prepared.simpleLineWalkFastPath)
        return walkPreparedLinesSimple(prepared, maxWidth, onLine);
      const cursor = { segmentIndex: 0, graphemeIndex: 0 };
      const chunkIndex = normalizePreparedLineStart(prepared, cursor);
      return walkPreparedComplexLines(prepared, cursor, chunkIndex, maxWidth, onLine).lineCount;
    }
    function walkPreparedComplexLines(prepared, cursor, chunkIndex, maxWidth, onLine, lineLimit = Number.POSITIVE_INFINITY) {
      const { widths, kinds, breakableFitAdvances, breakablePreferredBreaks, discretionaryHyphenWidth } = prepared;
      const engineProfile = getEngineProfile();
      const lineFitEpsilon = engineProfile.lineFitEpsilon;
      const fitLimit = maxWidth + lineFitEpsilon;
      let lineStartSegmentIndex;
      let lineStartGraphemeIndex;
      let lineW;
      let hasContent;
      let lineEndSegmentIndex;
      let lineEndGraphemeIndex;
      let pendingBreakSegmentIndex;
      let pendingBreakFitWidth;
      let pendingBreakPaintWidth;
      let pendingBreakKind;
      function getCurrentLinePaintWidth() {
        return pendingBreakKind === "soft-hyphen" && pendingBreakSegmentIndex === lineEndSegmentIndex && lineEndGraphemeIndex === 0 ? pendingBreakPaintWidth : lineW;
      }
      function finishLine(endSegmentIndex = lineEndSegmentIndex, endGraphemeIndex = lineEndGraphemeIndex, width = getCurrentLinePaintWidth()) {
        if (!hasContent)
          return null;
        cursor.segmentIndex = endSegmentIndex;
        cursor.graphemeIndex = endGraphemeIndex;
        return finalizeLinePaintWidth(prepared, width, lineStartSegmentIndex, lineStartGraphemeIndex, endSegmentIndex, endGraphemeIndex);
      }
      function startLineAtSegment(segmentIndex, width) {
        hasContent = true;
        lineEndSegmentIndex = segmentIndex + 1;
        lineEndGraphemeIndex = 0;
        lineW = width;
      }
      function startLineAtGrapheme(segmentIndex, graphemeIndex, width) {
        hasContent = true;
        lineEndSegmentIndex = segmentIndex;
        lineEndGraphemeIndex = graphemeIndex + 1;
        lineW = width;
      }
      function appendWholeSegment(segmentIndex, advance) {
        if (!hasContent) {
          startLineAtSegment(segmentIndex, advance);
          return;
        }
        lineW += advance;
        lineEndSegmentIndex = segmentIndex + 1;
        lineEndGraphemeIndex = 0;
      }
      function updatePendingBreakForWholeSegment(kind, breakAfter, segmentIndex, segmentWidth, leadingSpacing, advance) {
        if (!breakAfter)
          return;
        const fitAdvance = getBreakOpportunityFitContribution(prepared, kind, segmentIndex, leadingSpacing);
        const paintAdvance = getLineEndPaintContribution(prepared, kind, segmentIndex, leadingSpacing, segmentWidth);
        pendingBreakSegmentIndex = segmentIndex + 1;
        pendingBreakFitWidth = lineW - advance + fitAdvance;
        pendingBreakPaintWidth = lineW - advance + paintAdvance;
        pendingBreakKind = kind;
      }
      function appendBreakableSegmentFrom(segmentIndex, startGraphemeIndex) {
        const fitAdvances = breakableFitAdvances[segmentIndex];
        const preferredBreaks = breakablePreferredBreaks[segmentIndex] ?? null;
        let preferredBreakIndex = preferredBreaks === null ? -1 : getNextPreferredBreakIndex(preferredBreaks, 0, startGraphemeIndex + 1);
        let lastPreferredBreakEnd = -1;
        let lastPreferredBreakWidth = 0;
        for (let g = startGraphemeIndex; g < fitAdvances.length; g++) {
          const baseGw = fitAdvances[g];
          if (!hasContent) {
            startLineAtGrapheme(segmentIndex, g, baseGw);
          } else {
            const gw = getBreakableGraphemeAdvance(prepared, true, baseGw);
            const candidatePaintWidth = lineW + gw;
            if (getBreakableCandidateFitWidth(prepared, candidatePaintWidth) > fitLimit) {
              if (preferredBreaks !== null && lastPreferredBreakEnd > startGraphemeIndex) {
                return finishLine(segmentIndex, lastPreferredBreakEnd, lastPreferredBreakWidth);
              }
              return finishLine();
            }
            lineW = candidatePaintWidth;
            lineEndSegmentIndex = segmentIndex;
            lineEndGraphemeIndex = g + 1;
          }
          const graphemeEnd = g + 1;
          if (preferredBreaks !== null && preferredBreaks[preferredBreakIndex] === graphemeEnd) {
            lastPreferredBreakEnd = graphemeEnd;
            lastPreferredBreakWidth = lineW;
            preferredBreakIndex++;
          }
        }
        if (hasContent && lineEndSegmentIndex === segmentIndex && lineEndGraphemeIndex === fitAdvances.length) {
          lineEndSegmentIndex = segmentIndex + 1;
          lineEndGraphemeIndex = 0;
        }
        return null;
      }
      let lineCount = 0;
      let lastLineWidth = null;
      while (chunkIndex >= 0 && lineCount < lineLimit) {
        lineStartSegmentIndex = cursor.segmentIndex;
        lineStartGraphemeIndex = cursor.graphemeIndex;
        lineW = 0;
        hasContent = false;
        lineEndSegmentIndex = cursor.segmentIndex;
        lineEndGraphemeIndex = cursor.graphemeIndex;
        pendingBreakSegmentIndex = -1;
        pendingBreakFitWidth = 0;
        pendingBreakPaintWidth = 0;
        pendingBreakKind = null;
        const chunk = prepared.chunks[chunkIndex];
        let lineWidth = null;
        if (chunk.startSegmentIndex === chunk.endSegmentIndex) {
          cursor.segmentIndex = chunk.consumedEndSegmentIndex;
          cursor.graphemeIndex = 0;
          lineWidth = 0;
        } else {
          lineLoop: for (let i = cursor.segmentIndex; i < chunk.endSegmentIndex; i++) {
            const kind = kinds[i];
            const breakAfter = breaksAfter(kind);
            const startGraphemeIndex = i === cursor.segmentIndex ? cursor.graphemeIndex : 0;
            const leadingSpacing = getLeadingLetterSpacing(prepared, hasContent, i);
            const w = kind === "tab" ? getTabAdvance(lineW + leadingSpacing, prepared.tabStopAdvance) : widths[i];
            const advance = leadingSpacing + w;
            const fitAdvance = getWholeSegmentFitContribution(prepared, kind, i, leadingSpacing, w);
            if (kind === "soft-hyphen" && startGraphemeIndex === 0) {
              if (hasContent) {
                lineEndSegmentIndex = i + 1;
                lineEndGraphemeIndex = 0;
                if (i + 1 < chunk.endSegmentIndex) {
                  pendingBreakSegmentIndex = i + 1;
                  pendingBreakFitWidth = lineW + discretionaryHyphenWidth;
                  pendingBreakPaintWidth = lineW + discretionaryHyphenWidth;
                  pendingBreakKind = kind;
                }
              }
              continue;
            }
            if (!hasContent) {
              if (startGraphemeIndex > 0) {
                const line = appendBreakableSegmentFrom(i, startGraphemeIndex);
                if (line !== null) {
                  lineWidth = line;
                  break lineLoop;
                }
              } else if (fitAdvance > fitLimit && breakableFitAdvances[i] !== null) {
                const line = appendBreakableSegmentFrom(i, 0);
                if (line !== null) {
                  lineWidth = line;
                  break lineLoop;
                }
              } else {
                startLineAtSegment(i, w);
              }
              updatePendingBreakForWholeSegment(kind, breakAfter, i, w, leadingSpacing, advance);
              continue;
            }
            const newFitW = lineW + fitAdvance;
            if (newFitW > fitLimit) {
              const currentBreakFitWidth = lineW + getBreakOpportunityFitContribution(prepared, kind, i, leadingSpacing);
              const currentBreakPaintWidth = lineW + getLineEndPaintContribution(prepared, kind, i, leadingSpacing, w);
              if (breakAfter && currentBreakFitWidth <= fitLimit) {
                appendWholeSegment(i, advance);
                lineWidth = finishLine(i + 1, 0, currentBreakPaintWidth);
                break lineLoop;
              }
              if (pendingBreakSegmentIndex >= 0 && pendingBreakFitWidth <= fitLimit) {
                if (lineEndSegmentIndex > pendingBreakSegmentIndex || lineEndSegmentIndex === pendingBreakSegmentIndex && lineEndGraphemeIndex > 0) {
                  lineWidth = finishLine();
                  break lineLoop;
                }
                lineWidth = finishLine(pendingBreakSegmentIndex, 0, pendingBreakPaintWidth);
                break lineLoop;
              }
              lineWidth = finishLine();
              break lineLoop;
            }
            appendWholeSegment(i, advance);
            updatePendingBreakForWholeSegment(kind, breakAfter, i, w, leadingSpacing, advance);
          }
          if (lineWidth === null) {
            lineWidth = pendingBreakSegmentIndex === chunk.consumedEndSegmentIndex && lineEndGraphemeIndex === 0 ? finishLine(chunk.consumedEndSegmentIndex, 0, pendingBreakPaintWidth) : finishLine(chunk.consumedEndSegmentIndex, 0, lineW);
          }
        }
        if (lineWidth === null)
          break;
        lastLineWidth = lineWidth;
        lineCount++;
        onLine?.(lineWidth, lineStartSegmentIndex, lineStartGraphemeIndex, cursor.segmentIndex, cursor.graphemeIndex);
        if (lineCount < lineLimit)
          chunkIndex = normalizeLineStartChunkIndexFromHint(prepared, chunkIndex, cursor);
      }
      return { lineCount, lastLineWidth };
    }

    // src/folia-adapters/vendor/pretext/dist/line-text.js
    var sharedLineTextCaches = /* @__PURE__ */ new WeakMap();
    function getSegmentGraphemeOffsets(segmentIndex, segments, cache) {
      let offsets = cache.get(segmentIndex);
      if (offsets !== void 0)
        return offsets;
      offsets = [0];
      const graphemeSegmenter3 = getSharedGraphemeSegmenter();
      for (const gs of graphemeSegmenter3.segment(segments[segmentIndex])) {
        offsets.push(gs.index + gs.segment.length);
      }
      cache.set(segmentIndex, offsets);
      return offsets;
    }
    function getLineTextCache(prepared) {
      let cache = sharedLineTextCaches.get(prepared);
      if (cache !== void 0)
        return cache;
      cache = /* @__PURE__ */ new Map();
      sharedLineTextCaches.set(prepared, cache);
      return cache;
    }
    function buildLineTextFromRange(prepared, cache, startSegmentIndex, startGraphemeIndex, endSegmentIndex, endGraphemeIndex) {
      let text = "";
      for (let i = startSegmentIndex; i < endSegmentIndex; i++) {
        if (prepared.kinds[i] === "soft-hyphen" || prepared.kinds[i] === "hard-break")
          continue;
        if (i === startSegmentIndex && startGraphemeIndex > 0) {
          const offsets = getSegmentGraphemeOffsets(i, prepared.segments, cache);
          text += prepared.segments[i].slice(offsets[startGraphemeIndex]);
        } else {
          text += prepared.segments[i];
        }
      }
      if (endGraphemeIndex > 0) {
        const offsets = getSegmentGraphemeOffsets(endSegmentIndex, prepared.segments, cache);
        text += prepared.segments[endSegmentIndex].slice(offsets[startSegmentIndex === endSegmentIndex ? startGraphemeIndex : 0], offsets[endGraphemeIndex]);
      }
      return isDiscretionaryLineEnd(prepared.kinds, endSegmentIndex, endGraphemeIndex) ? text + "-" : text;
    }

    // src/folia-adapters/vendor/pretext/dist/layout.js
    function createEmptyPrepared(includeSegments) {
      if (includeSegments) {
        return {
          widths: [],
          lineEndFitAdvances: [],
          lineEndPaintAdvances: [],
          kinds: [],
          simpleLineWalkFastPath: true,
          segLevels: null,
          breakableFitAdvances: [],
          breakablePreferredBreaks: [],
          letterSpacing: 0,
          spacingGraphemeCounts: [],
          discretionaryHyphenWidth: 0,
          tabStopAdvance: 0,
          chunks: [],
          segments: []
        };
      }
      return {
        widths: [],
        lineEndFitAdvances: [],
        lineEndPaintAdvances: [],
        kinds: [],
        simpleLineWalkFastPath: true,
        segLevels: null,
        breakableFitAdvances: [],
        breakablePreferredBreaks: [],
        letterSpacing: 0,
        spacingGraphemeCounts: [],
        discretionaryHyphenWidth: 0,
        tabStopAdvance: 0,
        chunks: []
      };
    }
    function countRenderedSpacingGraphemes(text, kind) {
      if (kind === "zero-width-break" || kind === "soft-hyphen" || kind === "hard-break") {
        return 0;
      }
      if (kind === "tab")
        return 1;
      let count = 0;
      const graphemeSegmenter3 = getSharedGraphemeSegmenter();
      for (const _ of graphemeSegmenter3.segment(text))
        count++;
      return count;
    }
    function addInternalLetterSpacing(width, graphemeCount, letterSpacing) {
      return graphemeCount > 1 ? width + (graphemeCount - 1) * letterSpacing : width;
    }
    function measureAnalysis(analysis, font, includeSegments, wordBreak, letterSpacing) {
      const engineProfile = getEngineProfile();
      const { cache, emojiCorrection } = getFontMeasurementState(font, textMayContainEmoji(analysis.normalized));
      const discretionaryHyphenWidth = getCorrectedSegmentWidth("-", getSegmentMetrics("-", cache), emojiCorrection) + (letterSpacing === 0 ? 0 : letterSpacing * 2);
      const spaceWidth = getCorrectedSegmentWidth(" ", getSegmentMetrics(" ", cache), emojiCorrection);
      const tabStopAdvance = spaceWidth * 8;
      const hasLetterSpacing = letterSpacing !== 0;
      if (analysis.len === 0)
        return createEmptyPrepared(includeSegments);
      const widths = [];
      const lineEndFitAdvances = [];
      const lineEndPaintAdvances = [];
      const kinds = [];
      let simpleLineWalkFastPath = !hasLetterSpacing;
      const segStarts = includeSegments ? [] : null;
      const breakableFitAdvances = [];
      const breakablePreferredBreaks = [];
      const spacingGraphemeCounts = [];
      const segments = includeSegments ? [] : null;
      const chunks = [];
      let chunkStartSegmentIndex = 0;
      function pushMeasuredSegment(text, width, lineEndFitAdvance, lineEndPaintAdvance, kind, start, breakableFitAdvance, breakablePreferredBreak, spacingGraphemeCount) {
        if (kind !== "text" && kind !== "space" && kind !== "zero-width-break") {
          simpleLineWalkFastPath = false;
        }
        widths.push(width);
        lineEndFitAdvances.push(lineEndFitAdvance);
        lineEndPaintAdvances.push(lineEndPaintAdvance);
        kinds.push(kind);
        segStarts?.push(start);
        breakableFitAdvances.push(breakableFitAdvance);
        breakablePreferredBreaks.push(breakablePreferredBreak);
        if (hasLetterSpacing)
          spacingGraphemeCounts.push(spacingGraphemeCount);
        if (segments !== null)
          segments.push(text);
      }
      function pushMeasuredTextSegment(text, textMetrics, kind, start, allowOverflowBreaks) {
        const spacingGraphemeCount = hasLetterSpacing ? countRenderedSpacingGraphemes(text, kind) : 0;
        const width = addInternalLetterSpacing(getCorrectedSegmentWidth(text, textMetrics, emojiCorrection), spacingGraphemeCount, letterSpacing);
        const baseLineEndFitAdvance = kind === "space" || kind === "preserved-space" || kind === "zero-width-break" ? 0 : width;
        const lineEndFitAdvance = baseLineEndFitAdvance === 0 ? 0 : baseLineEndFitAdvance + (spacingGraphemeCount > 0 ? letterSpacing : 0);
        const lineEndPaintAdvance = kind === "space" || kind === "zero-width-break" ? 0 : width;
        if (allowOverflowBreaks && text.length > 1) {
          let fitMode = "sum-graphemes";
          if (letterSpacing !== 0) {
            fitMode = "segment-prefixes";
          } else if (isNumericRunSegment(text)) {
            fitMode = "pair-context";
          } else if (engineProfile.preferPrefixWidthsForBreakableRuns) {
            fitMode = "segment-prefixes";
          }
          const fitAdvances = getSegmentBreakableFitAdvances(text, textMetrics, cache, emojiCorrection, fitMode);
          const preferredBreaks = fitAdvances === null || wordBreak === "keep-all" ? null : getBreakablePreferredBreaks(text);
          pushMeasuredSegment(text, width, lineEndFitAdvance, lineEndPaintAdvance, kind, start, fitAdvances, preferredBreaks, spacingGraphemeCount);
          return;
        }
        pushMeasuredSegment(text, width, lineEndFitAdvance, lineEndPaintAdvance, kind, start, null, null, spacingGraphemeCount);
      }
      for (let mi = 0; mi < analysis.len; mi++) {
        const segText = analysis.texts[mi];
        const segKind = analysis.kinds[mi];
        const segStart = analysis.starts[mi];
        if (segKind === "soft-hyphen") {
          pushMeasuredSegment(segText, 0, discretionaryHyphenWidth, discretionaryHyphenWidth, segKind, segStart, null, null, 0);
          continue;
        }
        if (segKind === "hard-break") {
          const endSegmentIndex = widths.length;
          pushMeasuredSegment(segText, 0, 0, 0, segKind, segStart, null, null, 0);
          chunks.push({
            startSegmentIndex: chunkStartSegmentIndex,
            endSegmentIndex,
            consumedEndSegmentIndex: widths.length
          });
          chunkStartSegmentIndex = widths.length;
          continue;
        }
        if (segKind === "tab") {
          pushMeasuredSegment(segText, 0, 0, 0, segKind, segStart, null, null, hasLetterSpacing ? countRenderedSpacingGraphemes(segText, segKind) : 0);
          continue;
        }
        if (segKind === "text" && isCJK(segText)) {
          const measuredUnits = getCjkTextUnits(segText, engineProfile, wordBreak);
          for (let i = 0; i < measuredUnits.length; i++) {
            const unit = measuredUnits[i];
            const unitMetrics = getSegmentMetrics(unit.text, cache);
            pushMeasuredTextSegment(unit.text, unitMetrics, "text", segStart + unit.start, unit.overflow === "grapheme" || analysis.isWordLike[mi] && (wordBreak === "keep-all" || unit.overflow === "word-like"));
          }
          continue;
        }
        pushMeasuredTextSegment(segText, getSegmentMetrics(segText, cache), segKind, segStart, segKind === "text" && (analysis.isWordLike[mi] || isIndependentSymbolRun(segText)));
      }
      if (chunkStartSegmentIndex < widths.length) {
        chunks.push({
          startSegmentIndex: chunkStartSegmentIndex,
          endSegmentIndex: widths.length,
          consumedEndSegmentIndex: widths.length
        });
      }
      const segLevels = segStarts === null ? null : computeSegmentLevels(analysis.normalized, segStarts);
      if (segments !== null) {
        return {
          widths,
          lineEndFitAdvances,
          lineEndPaintAdvances,
          kinds,
          simpleLineWalkFastPath,
          segLevels,
          breakableFitAdvances,
          breakablePreferredBreaks,
          letterSpacing,
          spacingGraphemeCounts,
          discretionaryHyphenWidth,
          tabStopAdvance,
          chunks,
          segments
        };
      }
      return {
        widths,
        lineEndFitAdvances,
        lineEndPaintAdvances,
        kinds,
        simpleLineWalkFastPath,
        segLevels,
        breakableFitAdvances,
        breakablePreferredBreaks,
        letterSpacing,
        spacingGraphemeCounts,
        discretionaryHyphenWidth,
        tabStopAdvance,
        chunks
      };
    }
    function prepareInternal(text, font, includeSegments, options) {
      const wordBreak = options?.wordBreak ?? "normal";
      const letterSpacing = options?.letterSpacing ?? 0;
      const analysis = analyzeText(text, getEngineProfile(), options?.whiteSpace, wordBreak);
      return measureAnalysis(analysis, font, includeSegments, wordBreak, letterSpacing);
    }
    function prepareWithSegments(text, font, options) {
      return prepareInternal(text, font, true, options);
    }
    function getInternalPrepared(prepared) {
      return prepared;
    }
    function createLayoutLine(prepared, cache, width, startSegmentIndex, startGraphemeIndex, endSegmentIndex, endGraphemeIndex) {
      return {
        text: buildLineTextFromRange(prepared, cache, startSegmentIndex, startGraphemeIndex, endSegmentIndex, endGraphemeIndex),
        width,
        start: {
          segmentIndex: startSegmentIndex,
          graphemeIndex: startGraphemeIndex
        },
        end: {
          segmentIndex: endSegmentIndex,
          graphemeIndex: endGraphemeIndex
        }
      };
    }
    function layoutWithLines(prepared, maxWidth, lineHeight) {
      const lines = [];
      if (prepared.widths.length === 0)
        return { lineCount: 0, height: 0, lines };
      const graphemeCache = getLineTextCache(prepared);
      const lineCount = walkPreparedLinesRaw(getInternalPrepared(prepared), maxWidth, (width, startSegmentIndex, startGraphemeIndex, endSegmentIndex, endGraphemeIndex) => {
        lines.push(createLayoutLine(prepared, graphemeCache, width, startSegmentIndex, startGraphemeIndex, endSegmentIndex, endGraphemeIndex));
      });
      return { lineCount, height: lineCount * lineHeight, lines };
    }

    // folia/src/utils/lyrics/alternateText.ts
    var resolveSingleTrackSubtitleMode = (mode) => mode === "both" ? "translation" : mode;
    var findAlternateText = (alternateTexts, role) => alternateTexts?.find((entry) => entry.role === role && entry.text.trim())?.text.trim() ?? null;
    var resolveTrackText = (source, role) => {
      const directText = role === "translation" ? source.translation : source.romanization;
      return directText?.trim() || findAlternateText(source.alternateTexts, role);
    };
    var resolveLyricAlternateText = (source, mode) => {
      const singleTrackMode = resolveSingleTrackSubtitleMode(mode);
      if (!source || singleTrackMode === "none") {
        return null;
      }
      return resolveTrackText(source, singleTrackMode);
    };
    var resolveSubtitleContentMode = (mode, legacyShowTranslation = true) => mode ?? (legacyShowTranslation ? "translation" : "none");

    // folia/src/components/visualizer/wordColoring.ts
    var CJK_REGEX = /[\u4e00-\u9fa5\u3040-\u30ff\uac00-\ud7af]/;
    var isCJK2 = (text) => CJK_REGEX.test(text);
    var normalizeWordColorToken = (text) => text.toLowerCase().replace(/[^\w]/g, "");
    var resolveWordColorEntryText = (entry) => {
      if (!entry || typeof entry !== "object" || !("word" in entry)) {
        return "";
      }
      const word = entry.word;
      return typeof word === "string" ? word.trim() : "";
    };
    var resolveWordColorEntryColor = (entry) => {
      if (!entry || typeof entry !== "object" || !("color" in entry)) {
        return "";
      }
      const color = entry.color;
      return typeof color === "string" ? color : "";
    };
    var resolveWordColor = (wordText, wordColors, fallbackColor2, {
      keywordColoringEnabled = true,
      cjkMatchMode = "target-contains-token"
    } = {}) => {
      if (!keywordColoringEnabled || !wordColors || wordColors.length === 0) {
        return fallbackColor2;
      }
      const cleanCurrent = wordText.trim();
      if (!cleanCurrent) {
        return fallbackColor2;
      }
      const matched = wordColors.find((entry) => {
        const target = resolveWordColorEntryText(entry);
        if (!target) {
          return false;
        }
        if (isCJK2(cleanCurrent)) {
          if (cjkMatchMode === "exact") {
            return target === cleanCurrent;
          }
          if (cjkMatchMode === "bidirectional-contains") {
            return target.includes(cleanCurrent) || cleanCurrent.includes(target);
          }
          return target.includes(cleanCurrent);
        }
        const targetWords = target.split(/\s+/).map(normalizeWordColorToken).filter(Boolean);
        const normalizedCurrent = normalizeWordColorToken(cleanCurrent);
        return Boolean(normalizedCurrent) && targetWords.includes(normalizedCurrent);
      });
      return resolveWordColorEntryColor(matched) || fallbackColor2;
    };

    // folia/src/components/visualizer/monet/monetLyricsModel.ts
    var ROOT_FONT_PX = 16;
    var VIEWPORT_WIDTH_FALLBACK_PX = 1280;
    var MONET_GRAPHEME_OFFSETS_CACHE_LIMIT = 420;
    var monetGraphemeOffsetsCache = /* @__PURE__ */ new Map();
    var graphemeSegmenter2 = typeof Intl !== "undefined" ? new Intl.Segmenter(void 0, { granularity: "grapheme" }) : null;
    var resolveClampFontPx = (minRem, preferredVw, maxRem) => {
      const viewportWidth = typeof window !== "undefined" ? window.innerWidth : VIEWPORT_WIDTH_FALLBACK_PX;
      return Math.min(maxRem * ROOT_FONT_PX, Math.max(minRem * ROOT_FONT_PX, viewportWidth * (preferredVw / 100)));
    };
    var splitMonetGraphemes = (text) => {
      if (!text) {
        return [];
      }
      if (graphemeSegmenter2) {
        return Array.from(graphemeSegmenter2.segment(text), ({ segment }) => segment);
      }
      return Array.from(text);
    };
    var measureTextWidthAtPx = (text, fontPx, fontSpec) => {
      const prepared = prepareWithSegments(text || " ", fontSpec);
      const layout = layoutWithLines(prepared, 99999, fontPx * 1.2);
      return layout.lines[0]?.width ?? Math.max(text.length, 1) * fontPx * 0.6;
    };
    var buildGraphemeOffsetsCacheKey = (text, fontPx, fontSpec) => `${fontPx}|${fontSpec}|${text}`;
    var measureMonetGraphemeOffsets = (text, fontPx, fontSpec) => {
      const cacheKey = buildGraphemeOffsetsCacheKey(text, fontPx, fontSpec);
      const cached = monetGraphemeOffsetsCache.get(cacheKey);
      if (cached) {
        return cached;
      }
      const offsets = measurePrefixOffsets(
        splitMonetGraphemes(text),
        (prefix) => measureTextWidthAtPx(prefix, fontPx, fontSpec)
      );
      return rememberBounded(monetGraphemeOffsetsCache, cacheKey, offsets, MONET_GRAPHEME_OFFSETS_CACHE_LIMIT);
    };

    // folia/src/components/visualizer/harmonyRuntime.ts
    var getLineBackgroundVocals = (line) => {
      if (!line) {
        return [];
      }
      if (line.backgroundVocals?.length) {
        return line.backgroundVocals;
      }
      return line.backgroundVocal ? [line.backgroundVocal] : [];
    };
    var getLyricsBackgroundVocals = (lines) => lines.flatMap((line) => getLineBackgroundVocals(line)).sort((left, right) => left.startTime - right.startTime || left.endTime - right.endTime);
    var resolveHarmonyAlternateText = (vocal2, subtitleContentMode, legacyShowTranslation = true) => resolveLyricAlternateText(
      vocal2,
      resolveSubtitleContentMode(subtitleContentMode, legacyShowTranslation)
    );
    var resolveWordStatus = (word, currentTime2) => {
      if (currentTime2 < word.startTime) return "waiting";
      if (currentTime2 <= word.endTime) return "active";
      return "passed";
    };
    var buildHarmonyTokens = (vocal2, currentTime2) => {
      if (vocal2.words.length === 0) {
        return [{ key: "full", text: vocal2.text, status: "active" }];
      }
      const tokens = [];
      let cursor = 0;
      vocal2.words.forEach((word, index) => {
        const matchIndex = vocal2.text.indexOf(word.text, cursor);
        if (matchIndex < 0) {
          return;
        }
        if (matchIndex > cursor) {
          tokens.push({
            key: `static-${cursor}`,
            text: vocal2.text.slice(cursor, matchIndex),
            status: "static"
          });
        }
        tokens.push({
          key: `word-${index}-${word.startTime}`,
          text: word.text,
          status: resolveWordStatus(word, currentTime2)
        });
        cursor = matchIndex + word.text.length;
      });
      if (cursor < vocal2.text.length) {
        tokens.push({
          key: `static-${cursor}`,
          text: vocal2.text.slice(cursor),
          status: "static"
        });
      }
      return tokens.length > 0 ? tokens : [{ key: "full", text: vocal2.text, status: "active" }];
    };
    var resolveHarmonySnapshotFromVocals = (vocals, currentTime2) => {
      const lines = vocals.filter((vocal2) => vocal2.text.trim() && currentTime2 >= vocal2.startTime && currentTime2 <= vocal2.endTime).sort((left, right) => left.startTime - right.startTime || left.endTime - right.endTime).map((vocal2, index) => ({
        key: `${vocal2.startTime}-${vocal2.endTime}-${vocal2.text}-${index}`,
        vocal: vocal2,
        tokens: buildHarmonyTokens(vocal2, currentTime2)
      }));
      const signature = lines.map((entry) => `${entry.key}:${entry.tokens.map((token) => token.status).join(",")}`).join("|");
      return { signature, lines };
    };

    // folia/src/components/visualizer/VisualizerHarmonyOverlay.tsx
    var EMPTY_HARMONY_SNAPSHOT = { signature: "", lines: [] };
    var HARMONY_TOP_PX = 76;
    var HarmonyTopContext = createContext(HARMONY_TOP_PX);
    var buildHarmonyTextParts = (vocal2) => {
      const parts = [];
      let cursor = 0;
      vocal2.words.forEach((word, index) => {
        const matchIndex = vocal2.text.indexOf(word.text, cursor);
        if (matchIndex < 0) {
          return;
        }
        if (matchIndex > cursor) {
          parts.push({ key: `static-${cursor}`, text: vocal2.text.slice(cursor, matchIndex) });
        }
        parts.push({ key: `word-${index}-${word.startTime}`, text: word.text, word });
        cursor = matchIndex + word.text.length;
      });
      if (cursor < vocal2.text.length) {
        parts.push({ key: `static-${cursor}`, text: vocal2.text.slice(cursor) });
      }
      return parts.length > 0 ? parts : [{ key: "full", text: vocal2.text }];
    };
    var createHarmonyLine = (vocal2) => ({
      fullText: vocal2.text,
      startTime: vocal2.startTime,
      endTime: vocal2.endTime,
      words: vocal2.words
    });
    var HarmonyGlowText = ({ vocal: vocal2, currentTime: currentTime2, theme, subtitleFontScale }) => {
      const fontPx = resolveClampFontPx(0.95, 1.8, 1.3) * subtitleFontScale;
      const fontWeight = resolveThemeFontWeight(theme, 500);
      const fontFamily = resolveThemeFontStack(theme);
      const fontSpec = `${fontWeight} ${fontPx}px ${fontFamily}`;
      const parts = useMemo(() => buildHarmonyTextParts(vocal2), [vocal2]);
      const graphemeTimings = useMemo(() => buildLineGraphemeTimeline(createHarmonyLine(vocal2)), [vocal2]);
      const graphemeOffsets = useMemo(
        () => measureMonetGraphemeOffsets(vocal2.text, fontPx, fontSpec),
        [fontPx, fontSpec, vocal2.text]
      );
      const fillWidth = useTransform(currentTime2, (latest) => {
        const fullWidth = graphemeOffsets[graphemeOffsets.length - 1] ?? 0;
        if (latest <= vocal2.startTime) return 0;
        if (latest >= vocal2.endTime) return fullWidth;
        const timingCount = Math.min(graphemeTimings.length, graphemeOffsets.length - 1);
        for (let index = 0; index < timingCount; index += 1) {
          const timing = graphemeTimings[index];
          const start = Math.max(vocal2.startTime, timing.startTime);
          const end = Math.max(start, timing.endTime);
          const startWidth = graphemeOffsets[index] ?? 0;
          const endWidth = graphemeOffsets[index + 1] ?? startWidth;
          if (latest < start) return startWidth;
          if (latest <= end) {
            return startWidth + (endWidth - startWidth) * ((latest - start) / Math.max(1e-3, end - start));
          }
        }
        return fullWidth;
      });
      const glowPaddingPx = Math.round(Math.max(fontPx * 0.85, 16));
      const paddedMaskImage = useTransform(fillWidth, (latest) => {
        const softness = Math.max(Math.min(fontPx * 1.35, 36), 18);
        const edge = latest + glowPaddingPx;
        const solidEnd = Math.max(edge - softness, 0);
        return `linear-gradient(90deg, #000 0px, #000 ${solidEnd}px, rgba(0,0,0,0.86) ${Math.max(solidEnd, edge - softness * 0.5)}px, transparent ${edge}px, transparent 100%)`;
      });
      const renderParts = (active) => parts.map((part) => {
        const color = part.word ? resolveWordColor(part.word.text, theme.wordColors, theme.accentColor, { cjkMatchMode: "exact" }) : theme.secondaryColor;
        return /* @__PURE__ */ jsx(
          "span",
          {
            style: active ? {
              color,
              WebkitTextFillColor: color
            } : { color: colorWithAlpha(color, 0.56) },
            children: part.text
          },
          part.key
        );
      });
      return /* @__PURE__ */ jsxs(
        "span",
        {
          className: "relative inline-block overflow-visible whitespace-pre-wrap break-words",
          style: { fontFamily, fontSize: `clamp(${(0.95 * subtitleFontScale).toFixed(3)}rem, ${(1.8 * subtitleFontScale).toFixed(3)}vw, ${(1.3 * subtitleFontScale).toFixed(3)}rem)`, fontWeight, lineHeight: 1.3 },
          children: [
            renderParts(false),
            /* @__PURE__ */ jsx(
              motion.span,
              {
                "aria-hidden": true,
                className: "pointer-events-none absolute block whitespace-pre-wrap",
                style: {
                  left: -glowPaddingPx,
                  right: -glowPaddingPx,
                  top: -glowPaddingPx,
                  padding: glowPaddingPx,
                  WebkitMaskImage: paddedMaskImage,
                  maskImage: paddedMaskImage,
                  WebkitMaskSize: "100% 100%",
                  maskSize: "100% 100%",
                  WebkitMaskRepeat: "no-repeat",
                  maskRepeat: "no-repeat"
                },
                children: /* @__PURE__ */ jsx("span", { className: "block whitespace-pre-wrap break-words", children: renderParts(true) })
              }
            )
          ]
        }
      );
    };
    var VisualizerHarmonyOverlay = ({
      currentTime: currentTime2,
      lines,
      showText,
      theme,
      subtitleTheme,
      isPlayerChromeHidden = false,
      hideTranslationSubtitle = false,
      showSubtitleTranslation = true,
      subtitleContentMode,
      showHarmonySubtitle = true,
      harmonySubtitleBackground = true,
      subtitleFontScale = 1
    }) => {
      const backgroundVocals = useMemo(() => getLyricsBackgroundVocals(lines), [lines]);
      const buildSnapshot = useCallback(
        (time) => showText && showHarmonySubtitle ? resolveHarmonySnapshotFromVocals(backgroundVocals, time) : EMPTY_HARMONY_SNAPSHOT,
        [backgroundVocals, showHarmonySubtitle, showText]
      );
      const initialSnapshot = buildSnapshot(currentTime2.get());
      const [snapshot, setSnapshot] = useState(initialSnapshot);
      const signatureRef = useRef(initialSnapshot.signature);
      const updateSnapshot = useCallback((time) => {
        const next = buildSnapshot(time);
        if (signatureRef.current === next.signature) {
          return;
        }
        signatureRef.current = next.signature;
        setSnapshot(next);
      }, [buildSnapshot]);
      useEffect(() => {
        updateSnapshot(currentTime2.get());
      }, [currentTime2, updateSnapshot]);
      useMotionValueEvent(currentTime2, "change", updateSnapshot);
      const harmonyTopPx = useContext(HarmonyTopContext);
      return /* @__PURE__ */ jsx(AnimatePresence, { children: snapshot.lines.length > 0 && /* @__PURE__ */ jsx(
        motion.div,
        {
          initial: { opacity: 0, y: -12 },
          animate: { opacity: 1, y: 0 },
          exit: { opacity: 0, y: -12 },
          transition: {
            opacity: { duration: 0.2, ease: "easeOut" },
            y: { duration: 0.2, ease: "easeOut" }
          },
          className: "pointer-events-none absolute left-0 right-0 z-30 flex flex-col items-center gap-1.5 px-5 text-center",
          style: { top: harmonyTopPx },
          children: /* @__PURE__ */ jsxs(
            "div",
            {
              className: `relative isolate flex max-w-full flex-col items-center gap-1.5 ${harmonySubtitleBackground ? "px-4 py-2" : ""}`,
              children: [
                harmonySubtitleBackground && // Keep the glow out of the masked text's negative/filter compositing path on iOS Safari.
                /* @__PURE__ */ jsx(
                  "div",
                  {
                    "aria-hidden": "true",
                    className: "pointer-events-none absolute -inset-x-10 -inset-y-6 z-0 blur-2xl",
                    style: {
                      background: `radial-gradient(ellipse at center, ${colorWithAlpha(theme.backgroundColor, 0.7)} 0%, ${colorWithAlpha(theme.backgroundColor, 0.42)} 48%, transparent 78%)`,
                      transform: "translateZ(0)",
                      WebkitTransform: "translateZ(0)",
                      WebkitBackfaceVisibility: "hidden"
                    }
                  }
                ),
                snapshot.lines.map((entry) => {
                  const alternateText = hideTranslationSubtitle ? null : resolveHarmonyAlternateText(
                    entry.vocal,
                    subtitleContentMode,
                    showSubtitleTranslation
                  );
                  return /* @__PURE__ */ jsxs(
                    motion.div,
                    {
                      initial: { opacity: 0, scale: 0.97 },
                      animate: { opacity: 1, scale: 1 },
                      exit: { opacity: 0, scale: 0.97 },
                      className: "relative z-10 max-w-4xl overflow-visible whitespace-pre-wrap break-words",
                      children: [
                        /* @__PURE__ */ jsx(HarmonyGlowText, { vocal: entry.vocal, currentTime: currentTime2, theme: subtitleTheme ?? theme, subtitleFontScale }),
                        alternateText && /* @__PURE__ */ jsx(
                          motion.div,
                          {
                            initial: { opacity: 0, y: -4 },
                            animate: { opacity: 0.82, y: 0 },
                            className: "mt-0.5",
                            style: {
                              color: (subtitleTheme ?? theme).secondaryColor,
                              fontFamily: resolveThemeTranslationFontStack(subtitleTheme ?? theme),
                              fontSize: `clamp(${(0.72 * subtitleFontScale).toFixed(3)}rem, ${(1.2 * subtitleFontScale).toFixed(3)}vw, ${(0.9 * subtitleFontScale).toFixed(3)}rem)`,
                              fontWeight: resolveThemeFontWeight(subtitleTheme ?? theme, 400),
                              lineHeight: 1.3
                            },
                            children: alternateText
                          }
                        )
                      ]
                    },
                    entry.key
                  );
                })
              ]
            }
          )
        },
        "visualizer-harmony-overlay"
      ) });
    };
    var VisualizerHarmonyOverlay_default = VisualizerHarmonyOverlay;

    // folia/src/components/visualizer/VisualizerBackdrop.tsx
    init_react_shim();

    // src/folia-adapters/components/visualizer/backgrounds/VisualizerBackgroundRenderer.tsx
    init_react_shim();

    // folia/src/components/visualizer/backgrounds/VisualizerBackgroundRenderer.tsx
    var VisualizerBackgroundRenderer = (props) => {
      if (props.config?.transparent) {
        return null;
      }
      const mode = props.config?.mode ?? DEFAULT_VISUALIZER_BACKGROUND_MODE;
      return getVisualizerBackgroundRegistryEntry(mode).render(props);
    };
    var VisualizerBackgroundRenderer_default = VisualizerBackgroundRenderer;

    // src/folia-adapters/components/visualizer/backgrounds/VisualizerBackgroundRenderer.tsx
    function OpeningBackground(props) {
      const notify2 = useContext(OpeningContext);
      const [ready, setReady] = useState(!notify2);
      const drawn = useCallback(() => {
        setReady(true);
        notify2?.(true);
      }, [notify2]);
      const report = useOpeningReport(drawn);
      react_shim_default.useEffect(() => {
        if (ready) return;
        const timer = setTimeout(drawn, 1e3);
        return () => clearTimeout(timer);
      }, [ready, drawn]);
      return /* @__PURE__ */ jsx(FirstFrameContext.Provider, { value: report, children: /* @__PURE__ */ jsx("div", { className: "absolute inset-0", style: { visibility: ready ? void 0 : "hidden" }, children: /* @__PURE__ */ jsx(VisualizerBackgroundRenderer_default, { ...props }) }) });
    }

    // src/folia-adapters/shims/mods.ts
    var FoliumStageLayerSlot = () => null;
    var mods_default = {};

    // folia/src/components/visualizer/styleTransition/VisualizerBackgroundTransition.tsx
    init_react_shim();

    // folia/src/components/visualizer/styleTransition/layerTransition.ts
    init_react_shim();
    var alongProgress = (transition, progress) => {
      const length2 = (transition.enter.delay ?? 0) + transition.enter.duration;
      return {
        leave: { ...transition.leave, delay: 0, duration: length2, easing: "linear" },
        enter: { ...transition.enter, delay: 0, duration: length2, easing: "linear" },
        progress
      };
    };
    var followProgress = (animation, progress, length2) => {
      const start = Math.min(1, Math.max(0, progress.get()));
      if (start >= 1) {
        if (animation.playState === "paused") animation.play();
        return null;
      }
      let following = true;
      const stop = () => {
        following = false;
        unsubscribe();
      };
      const seek = (value) => {
        if (!following) return;
        const along = progressSince(value, start);
        if (along >= 1) {
          stop();
          animation.finish();
          return;
        }
        animation.currentTime = along * length2;
      };
      animation.pause();
      const unsubscribe = progress.on("change", seek);
      seek(progress.get());
      return () => {
        if (!following) return;
        stop();
        animation.play();
      };
    };
    var followed = () => {
    };
    var started = (layers) => layers.map((layer) => ({ ...layer, waits: false }));
    var nextShownLayers = (layers, value, animate2, waits) => {
      const top = layers[layers.length - 1];
      const below = top.leaving && layers.length > 1 ? layers.slice(0, -1) : layers;
      const current = below[below.length - 1];
      if (current.value === value) {
        if (!animate2) return layers.length === 1 && !current.waits ? layers : [{ ...current, waits: false }];
        return current.waits && !waits ? started(layers) : layers;
      }
      const next = { key: top.key + 1, value, leaving: false, comesIn: animate2, waits: animate2 && waits };
      if (!animate2) return [next];
      const onScreen = below.length > 1 ? below[below.length - 2] : null;
      if (!current.waits) {
        if (onScreen?.value === value) return [{ ...onScreen, leaving: false, waits: false }, { ...current, leaving: true, waits: false }];
        return [{ ...current, leaving: true, waits: next.waits }, next];
      }
      if (!onScreen) return [next];
      if (onScreen.value === value) return [{ ...onScreen, leaving: false, waits: false }];
      return [{ ...onScreen, waits: next.waits }, next];
    };
    var startedLayers = (layers, key) => {
      const current = layers[layers.length - 1];
      return current.key === key && current.waits ? started(layers) : layers;
    };
    var LEAVE_FALLBACK_MARGIN_MS = 1e3;
    var useShownLayers = (value, animate2, waits) => {
      const [layers, setLayers] = useState(() => [{ key: 0, value, leaving: false, comesIn: false, waits: false }]);
      const shown = nextShownLayers(layers, value, animate2, waits);
      if (shown !== layers) setLayers(shown);
      const onLeft = useCallback((key) => {
        setLayers((list) => list.filter((layer) => layer.key !== key));
      }, []);
      const onStart = useCallback((key) => {
        setLayers((list) => startedLayers(list, key));
      }, []);
      return [shown, onLeft, onStart];
    };
    var useLayerAnimation = (ref, layer, transition, onLeft, hold) => {
      const comingRef = useRef(null);
      const releaseComingRef = useRef(null);
      const [enter] = useState(() => layer.comesIn && transition ? { ...transition.enter, progress: transition.progress } : null);
      const { key, leaving, waits } = layer;
      useLayoutEffect(() => {
        const element = ref.current;
        if (!enter || !element || typeof element.animate !== "function") return void 0;
        const { from, delay, duration, easing } = enter;
        const animation = element.animate([{ ...from, offset: 0 }], { delay, duration, easing, fill: "backwards" });
        comingRef.current = animation;
        const release = hold?.();
        if (release) animation.finished.then(release, release);
        return () => {
          releaseComingRef.current?.();
          animation.cancel();
          release?.();
        };
      }, [ref, enter, hold]);
      const enterWaits = waits && !leaving;
      const followsProgress = Boolean(enter?.progress) && transition?.progress === enter?.progress;
      useLayoutEffect(() => {
        const coming = comingRef.current;
        if (!coming) return;
        if (enterWaits) coming.pause();
        else if (followsProgress && enter?.progress) {
          releaseComingRef.current ??= followProgress(coming, enter.progress, (enter.delay ?? 0) + enter.duration) ?? followed;
        } else {
          releaseComingRef.current?.();
          releaseComingRef.current = followed;
          if (coming.playState === "paused") coming.play();
        }
      }, [enter, enterWaits, followsProgress]);
      useLayoutEffect(() => {
        if (!leaving) return void 0;
        const element = ref.current;
        if (!transition || !element || typeof element.animate !== "function") {
          onLeft(key);
          return void 0;
        }
        if (waits) return void 0;
        const coming = comingRef.current;
        if (coming?.playState === "running" || coming?.playState === "paused") {
          try {
            coming.commitStyles();
          } catch {
          }
          releaseComingRef.current?.();
          coming.cancel();
        }
        const { to, ...timing } = transition.leave;
        const animation = element.animate([{ ...to, offset: 1 }], { ...timing, fill: "forwards" });
        animation.onfinish = () => onLeft(key);
        const length2 = (timing.delay ?? 0) + timing.duration;
        const stopFollowing = transition.progress ? followProgress(animation, transition.progress, length2) : null;
        const fallback = stopFollowing ? void 0 : window.setTimeout(() => onLeft(key), length2 + LEAVE_FALLBACK_MARGIN_MS);
        const release = hold?.();
        return () => {
          window.clearTimeout(fallback);
          stopFollowing?.();
          animation.cancel();
          release?.();
        };
      }, [ref, leaving, waits, transition, onLeft, key, hold]);
    };

    // folia/src/components/visualizer/styleTransition/VisualizerBackgroundTransition.tsx
    var BACKGROUND_READY_LIMIT_MS = 1e3;
    var shownBackgroundMode = (config, drawn) => drawn && !config?.transparent ? config?.mode ?? DEFAULT_VISUALIZER_BACKGROUND_MODE : null;
    var drawnAs = (config, mode) => shownBackgroundMode(config, true) === mode ? config : { ...config, mode, transparent: false };
    var shownBackground = (inputs, drawn, animate2) => {
      const mode = shownBackgroundMode(inputs.config, drawn);
      if (mode === null) return null;
      const song = animate2 ? getVisualizerBackgroundRegistryEntry(mode).song?.({ ...inputs, config: drawnAs(inputs.config, mode) }) ?? [] : [];
      return JSON.stringify([mode, ...song]);
    };
    var modeOf = (background) => JSON.parse(background)[0];
    var underNext = (transition) => ({
      ...transition,
      leave: {
        to: { opacity: 1, filter: "none", transform: "none" },
        duration: (transition.enter.delay ?? 0) + transition.enter.duration,
        easing: "linear"
      }
    });
    var BackgroundLayer = ({ background, inputs, now, transition, styleWaits, onLeft, onStart, render }) => {
      const ref = useRef(null);
      useLayerAnimation(ref, background, transition, onLeft);
      const { key, value, leaving } = background;
      const keeps = leaving || styleWaits || value !== now;
      const drawnRef = useRef(inputs);
      const kept = drawnRef.current;
      const drawn = keeps ? { ...inputs, config: kept.config, coverUrl: kept.coverUrl, seed: kept.seed, theme: kept.theme } : inputs;
      useLayoutEffect(() => {
        drawnRef.current = drawn;
      });
      const startsChange = background.waits && !leaving;
      const startsRef = useRef(false);
      const styleWaitsRef = useRef(styleWaits);
      const readyRef = useRef(false);
      const claimed = useRef(false);
      const start = useCallback(() => {
        if (startsRef.current && readyRef.current && !styleWaitsRef.current) onStart(key);
      }, [onStart, key]);
      const report = useMemo(() => ({
        claim: () => {
          claimed.current = true;
        },
        drawn: () => {
          readyRef.current = true;
          start();
        }
      }), [start]);
      useLayoutEffect(() => {
        if (!claimed.current) readyRef.current = true;
      }, []);
      useLayoutEffect(() => {
        startsRef.current = startsChange;
        styleWaitsRef.current = styleWaits;
        start();
        return () => {
          startsRef.current = false;
        };
      }, [startsChange, styleWaits, start]);
      useEffect(() => {
        if (!startsChange) return void 0;
        const limit = window.setTimeout(() => report.drawn(), BACKGROUND_READY_LIMIT_MS);
        return () => window.clearTimeout(limit);
      }, [startsChange, report]);
      if (value === null) return null;
      const mode = modeOf(value);
      return /* @__PURE__ */ jsx("div", { ref, className: "absolute inset-0", inert: leaving, "data-visualizer-background": mode, children: /* @__PURE__ */ jsx(FirstFrameContext.Provider, { value: report, children: /* @__PURE__ */ jsx(LayerUnseenContext.Provider, { value: background.waits && !leaving, children: render({ ...drawn, config: drawnAs(drawn.config, mode) }) }) }) });
    };
    var VisualizerBackgroundTransition = ({ inputs, drawn, transition, waits, render }) => {
      const animate2 = transition !== null;
      const now = shownBackground(inputs, drawn, animate2);
      const shown = useDeferredValue(now);
      const [backgrounds, onLeft, onStart] = useShownLayers(shown, animate2, animate2);
      const under = useMemo(() => transition ? underNext(transition) : null, [transition]);
      const onScreen = backgrounds.findIndex((background) => !background.leaving);
      const nextDrawn = onScreen >= 0 && backgrounds[onScreen].value !== null;
      return /* @__PURE__ */ jsx(Fragment2, { children: backgrounds.map((background, index) => /* @__PURE__ */ jsx(
        BackgroundLayer,
        {
          background,
          inputs,
          now,
          transition: background.leaving && nextDrawn && index < onScreen ? under : transition,
          styleWaits: waits,
          onLeft,
          onStart,
          render
        },
        background.key
      )) });
    };
    var VisualizerBackgroundTransition_default = VisualizerBackgroundTransition;

    // src/folia-adapters/utils/appSurface.ts
    var isMainAppSurface = false;

    // folia/src/components/visualizer/VisualizerBackdrop.tsx
    var VisualizerBackdropContext = createContext(null);
    var VisualizerBackdropLayers = ({
      theme,
      audioPower: audioPower2,
      audioBands,
      sharedProps,
      renderBackground,
      transition = null,
      waits = false
    }) => {
      const staticMode = sharedProps?.staticMode ?? false;
      const paused = sharedProps?.paused ?? false;
      return /* @__PURE__ */ jsxs(Fragment2, { children: [
        /* @__PURE__ */ jsx(
          VisualizerBackgroundTransition_default,
          {
            inputs: {
              config: sharedProps?.background,
              theme,
              isDaylight: sharedProps?.isDaylight ?? false,
              coverUrl: getSizedCoverUrl(sharedProps?.coverUrl, 1024) || void 0,
              audioPower: audioPower2,
              audioBands,
              seed: sharedProps?.seed,
              staticMode: staticMode || (sharedProps?.backgroundStaticMode ?? false),
              paused,
              blendMs: transition ? (transition.enter.delay ?? 0) + transition.enter.duration : 0,
              blendProgress: transition?.progress
            },
            drawn: renderBackground,
            transition,
            waits,
            render: (inputs) => /* @__PURE__ */ jsx(OpeningBackground, { ...inputs })
          }
        ),
        !sharedProps?.isPreviewMode && !staticMode && isMainAppSurface && /* @__PURE__ */ jsx(mods_default, { paused })
      ] });
    };
    var VisualizerBackdrop = ({ entry, props, transition, waits, children }) => {
      const [pointerArea, setPointerArea] = useState(null);
      const frame = useMemo(() => ({ pointerArea }), [pointerArea]);
      const showStageLayers = !props.isPreviewMode && !props.staticMode;
      const stageProps = { theme: props.theme, isDaylight: props.isDaylight ?? false, paused: props.paused ?? false };
      return /* @__PURE__ */ jsxs("div", { ref: setPointerArea, className: "relative w-full h-full overflow-hidden", style: { opacity: props.visualizerOpacity ?? 1 }, children: [
        /* @__PURE__ */ jsx(
          VisualizerBackdropLayers,
          {
            theme: props.theme,
            audioPower: props.audioPower,
            audioBands: props.audioBands,
            sharedProps: entry.background ? { ...props, background: entry.background(props) } : props,
            renderBackground: entry.background !== false,
            transition,
            waits
          }
        ),
        showStageLayers && /* @__PURE__ */ jsx(FoliumStageLayerSlot, { slot: "player.stage.back", ...stageProps }),
        /* @__PURE__ */ jsx(VisualizerBackdropContext.Provider, { value: frame, children }),
        showStageLayers && /* @__PURE__ */ jsx(FoliumStageLayerSlot, { slot: "player.stage.front", ...stageProps, className: "absolute inset-0 pointer-events-none z-20" })
      ] });
    };
    var VisualizerBackdrop_default = VisualizerBackdrop;

    // folia/src/components/visualizer/styleTransition/VisualizerStyleTransition.tsx
    init_react_shim();

    // folia/src/components/visualizer/preview/pictureTurns.ts
    init_react_shim();
    var held = 0;
    var waitingForFree = /* @__PURE__ */ new Set();
    var holdTurns = () => {
      held += 1;
      let letGo = false;
      return () => {
        if (letGo) {
          return;
        }
        letGo = true;
        held -= 1;
        if (held > 0) {
          return;
        }
        const runs = [...waitingForFree];
        waitingForFree.clear();
        runs.forEach((run) => run());
      };
    };

    // folia/src/components/visualizer/styleTransition/VisualizerStyleTransition.tsx
    var FIRST_FRAME_LIMIT_MS = 1500;
    var StyleFrameContext = createContext(null);
    var useStyleSwitch = (mode, transition) => {
      const animate2 = transition !== null;
      const [styles, onLeft, onStart] = useShownLayers(mode, animate2, animate2);
      const newest = styles[styles.length - 1];
      const waitingKey = newest.waits ? newest.key : null;
      useEffect(() => {
        if (waitingKey === null) return void 0;
        const limit = window.setTimeout(() => onStart(waitingKey), FIRST_FRAME_LIMIT_MS);
        return () => window.clearTimeout(limit);
      }, [waitingKey, onStart]);
      return { styles, onLeft, onStart, waits: newest.waits };
    };
    var StyleLayer = ({ style, transition, onLeft, onStart, children }) => {
      const ref = useRef(null);
      useLayerAnimation(ref, style, transition, onLeft, holdTurns);
      const { key, leaving } = style;
      const backdrop = useContext(VisualizerBackdropContext);
      const frame = useMemo(() => backdrop && leaving ? { ...backdrop, pointerArea: null } : backdrop, [backdrop, leaving]);
      const startsSwitch = style.waits && !leaving;
      const startsRef = useRef(startsSwitch);
      useLayoutEffect(() => {
        startsRef.current = startsSwitch;
        return () => {
          startsRef.current = false;
        };
      }, [startsSwitch]);
      const claimed = useRef(false);
      const firstFrame = useMemo(() => ({
        claim: () => {
          claimed.current = true;
        },
        drawn: () => {
          if (startsRef.current) onStart(key);
        }
      }), [onStart, key]);
      useLayoutEffect(() => {
        if (!claimed.current && startsRef.current) onStart(key);
      }, [onStart, key]);
      return /* @__PURE__ */ jsx("div", { ref, className: "absolute inset-0", style: { pointerEvents: "none" }, inert: leaving, "data-visualizer-style": style.value, children: /* @__PURE__ */ jsx(VisualizerBackdropContext.Provider, { value: frame, children: /* @__PURE__ */ jsx(FirstFrameContext.Provider, { value: firstFrame, children }) }) });
    };
    var VisualizerStyleTransition = ({ styleSwitch, transition, renderStyle }) => {
      const { styles, onLeft, onStart } = styleSwitch;
      const frameStyle = useContext(StyleFrameContext);
      return /* @__PURE__ */ jsx(Fragment2, { children: styles.map((style) => /* @__PURE__ */ jsx(StyleLayer, { style, transition, onLeft, onStart, children: frameStyle ? frameStyle(style.value, renderStyle(style.value)) : renderStyle(style.value) }, style.key)) });
    };
    var VisualizerStyleTransition_default = VisualizerStyleTransition;

    // folia/src/components/visualizer/styleTransition/softFocus.ts
    var softFocus = {
      leave: {
        to: { opacity: 0, filter: "blur(8px)", transform: "scale(1.02)" },
        duration: 360,
        easing: "cubic-bezier(0.4, 0, 1, 1)"
      },
      enter: {
        from: { opacity: 0, filter: "blur(8px)", transform: "scale(1.02)" },
        delay: 80,
        duration: 520,
        easing: "cubic-bezier(0.16, 1, 0.3, 1)"
      }
    };
    var softFocus_default = softFocus;

    // folia/src/components/visualizer/VisualizerRenderer.tsx
    var VisualizerRenderer = ({ mode, animateStyleSwitch = false, ...props }) => {
      const shownMode = useDeferredValue(mode);
      const entry = getVisualizerRegistryEntry(shownMode);
      const sharedProps = {
        ...props,
        background: {
          ...props.background,
          mode: props.background?.mode ?? DEFAULT_VISUALIZER_BACKGROUND_MODE
        }
      };
      const resolvedProps = applyVisualizerTuning(shownMode, sharedProps, props.visualizerTunings);
      const reducedMotion = useReducedMotionFor("uiMicroMotion");
      const transition = animateStyleSwitch && !resolvedProps.staticMode && !reducedMotion ? softFocus_default : null;
      const songHandoff = transition ? resolvedProps.songHandoff ?? null : null;
      const handoffProgress2 = songHandoff?.progress ?? null;
      const backgroundTransition = useMemo(
        () => transition && handoffProgress2 ? alongProgress(transition, handoffProgress2) : transition,
        [transition, handoffProgress2]
      );
      const styleProps = songHandoff || !resolvedProps.songHandoff ? resolvedProps : { ...resolvedProps, songHandoff: null };
      const backdropCover = useHandoffCover(songHandoff, resolvedProps.seed, resolvedProps.coverUrl);
      const backdropProps = songHandoff ? { ...styleProps, coverUrl: backdropCover, seed: songHandoff.seed, theme: songHandoff.theme } : backdropCover === styleProps.coverUrl ? styleProps : { ...styleProps, coverUrl: backdropCover };
      const styleSwitch = useStyleSwitch(shownMode, transition);
      const switchAsked = transition !== null && mode !== shownMode;
      useLayoutEffect(() => switchAsked ? holdTurns() : void 0, [switchAsked]);
      const renderStyle = (styleMode) => getVisualizerRegistryEntry(styleMode).render(
        styleMode === shownMode ? styleProps : applyVisualizerTuning(styleMode, sharedProps, props.visualizerTunings)
      );
      return /* @__PURE__ */ jsxs(Fragment2, { children: [
        /* @__PURE__ */ jsx(react_shim_default.Suspense, { fallback: null, children: /* @__PURE__ */ jsx(VisualizerBackdrop_default, { entry, props: backdropProps, transition: backgroundTransition, waits: styleSwitch.waits, children: /* @__PURE__ */ jsx(VisualizerStyleTransition_default, { styleSwitch, transition, renderStyle }) }) }),
        /* @__PURE__ */ jsx(
          VisualizerHarmonyOverlay_default,
          {
            currentTime: resolvedProps.currentTime,
            lines: resolvedProps.lines,
            showText: resolvedProps.showText ?? true,
            theme: resolvedProps.theme,
            subtitleTheme: resolvedProps.subtitleTheme,
            isPlayerChromeHidden: resolvedProps.isPlayerChromeHidden,
            hideTranslationSubtitle: resolvedProps.hideTranslationSubtitle,
            showSubtitleTranslation: resolvedProps.showSubtitleTranslation,
            subtitleContentMode: resolvedProps.subtitleContentMode,
            showHarmonySubtitle: resolvedProps.showHarmonySubtitle,
            harmonySubtitleBackground: resolvedProps.harmonySubtitleBackground,
            subtitleFontScale: resolvedProps.subtitleFontScale
          }
        )
      ] });
    };
    var VisualizerRenderer_default = VisualizerRenderer;

    // src/folia-build/backgrounds-entry.tsx
    init_types();

    // folia/src/components/visualizer/beatClockTargets.ts
    var backgroundOnScreen = (settings) => {
      const entry = getVisualizerRegistryEntry(settings.visualizerMode);
      if (entry.background === false || settings.pageTransparent) return false;
      return entry.showsBackground?.(collectVisualizerTunings(settings)) ?? true;
    };
    var effectsOnScreen = (settings) => {
      const entry = getVisualizerRegistryEntry(settings.visualizerMode);
      const shown = entry.beatEffectOnScreen;
      const tunings = shown ? collectVisualizerTunings(settings) : null;
      const own = shown ? (entry.beatEffects ?? []).filter((effect) => shown(effect.id, tunings, Boolean(settings.pageTransparent))) : entry.beatEffects ?? [];
      if (!backgroundOnScreen(settings)) return own;
      const background = settings.visualizerBackgroundMode ?? DEFAULT_VISUALIZER_BACKGROUND_MODE;
      const behind = getVisualizerBackgroundRegistryEntry(background).beatEffects ?? [];
      return behind.length ? [...own, ...behind] : own;
    };
    var liveBeatEffects = (settings) => effectsOnScreen(settings).filter((effect) => isBeatEffectLive(settings.smartBeat, effect));

    // folia/src/utils/aiThemeDecorations.ts
    var applyAiThemeDecorationPreference = (theme, wordColors, lyricsIcons) => {
      const keepWordColors = wordColors || !theme.wordColors?.length;
      const keepLyricsIcons = lyricsIcons || !theme.lyricsIcons?.length;
      if (keepWordColors && keepLyricsIcons) return theme;
      return {
        ...theme,
        ...keepWordColors ? {} : { wordColors: [] },
        ...keepLyricsIcons ? {} : { lyricsIcons: [] }
      };
    };
    return __toCommonJS(backgrounds_entry_exports);
  })();
  /* @license twgl.js 7.0.0 Copyright (c) 2015, Gregg Tavares All Rights Reserved.
  Available via the MIT license.
  see: http://github.com/greggman/twgl.js for details */
  /*! Bundled license information:
  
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
  */
  
  return typeof MPFoliaBackgrounds === "undefined" ? null : MPFoliaBackgrounds
}
