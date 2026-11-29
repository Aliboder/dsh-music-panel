var MPFoliaLogin = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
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

  // src/folia-build/login-panel-entry.tsx
  var login_panel_entry_exports = {};
  __export(login_panel_entry_exports, {
    LoginPanel: () => LoginPanel,
    css: () => css
  });

  // src/client/vendor/react-shim.js
  var BaseReact = globalThis.__MP_REACT__ || {};
  var React = typeof BaseReact.memo === "function" && typeof BaseReact.forwardRef === "function" ? BaseReact : Object.assign({}, BaseReact, {
    memo: typeof BaseReact.memo === "function" ? BaseReact.memo : (component) => component,
    forwardRef: typeof BaseReact.forwardRef === "function" ? BaseReact.forwardRef : (render) => render,
    createContext: typeof BaseReact.createContext === "function" ? BaseReact.createContext : (value) => ({ Provider: (props) => props.children, Consumer: () => null, _currentValue: value }),
    useContext: typeof BaseReact.useContext === "function" ? BaseReact.useContext : () => null,
    lazy: typeof BaseReact.lazy === "function" ? BaseReact.lazy : () => () => null,
    Suspense: BaseReact.Suspense || ((props) => props && props.children || null)
  });
  var react_shim_default = React;
  var Children = React.Children;
  var createElement = React.createElement;
  var cloneElement = React.cloneElement;
  var isValidElement = React.isValidElement;
  var createContext = React.createContext;
  var forwardRef = React.forwardRef;
  var memo = React.memo;
  var Component = React.Component;
  var Fragment = React.Fragment;
  var StrictMode = React.StrictMode;
  var useState = React.useState;
  var useReducer = React.useReducer;
  var useEffect = React.useEffect;
  var useLayoutEffect = React.useLayoutEffect || React.useEffect;
  var useInsertionEffect = React.useInsertionEffect || React.useLayoutEffect || React.useEffect;
  var useRef = React.useRef;
  var useMemo = React.useMemo;
  var useCallback = React.useCallback;
  var useContext = React.useContext;
  var useId = React.useId || (() => "");
  var useImperativeHandle = React.useImperativeHandle;
  var useDebugValue = React.useDebugValue || (() => void 0);
  var useSyncExternalStore = React.useSyncExternalStore || (() => void 0);
  var useTransition = React.useTransition || (() => [false, (run) => run()]);
  var useDeferredValue = React.useDeferredValue || ((value) => value);
  var startTransition = React.startTransition || ((run) => run());
  var useOptimistic = React.useOptimistic || ((value) => value);
  var use = React.use;
  var createRef = React.createRef;
  var Suspense = React.Suspense;
  var lazy = React.lazy;
  var PureComponent = React.PureComponent;
  var version = React.version;

  // src/folia-adapters/shims/i18n.ts
  var LOGIN_FALLBACK = {
    "login.title": "\u767B\u5F55\u5728\u7EBF\u8D26\u53F7",
    "login.rowSignedIn": "\u5DF2\u767B\u5F55",
    "login.rowSignedOut": "\u672A\u767B\u5F55",
    "login.rowChecking": "\u6B63\u5728\u68C0\u67E5\u2026",
    "login.rowRanOut": "\u767B\u5F55\u5DF2\u5931\u6548",
    "login.searchPlatforms": "\u641C\u7D22\u5E73\u53F0",
    "login.noPlatformMatch": "\u6CA1\u6709\u5339\u914D\u7684\u5E73\u53F0",
    "login.noSourceEnabled": "\u6CA1\u6709\u53EF\u7528\u7684\u5E73\u53F0",
    "login.noSourceInstall": "\u6CA1\u6709\u53EF\u7528\u7684\u5E73\u53F0",
    "login.installSourceMod": "\u5B89\u88C5\u97F3\u6E90\u6A21\u7EC4",
    "login.openBrowser": "\u6253\u5F00\u6D4F\u89C8\u5668",
    "login.methodPending": "\u6B63\u5728\u83B7\u53D6\u4E8C\u7EF4\u7801\u2026",
    "login.case.code-expired": "\u4E8C\u7EF4\u7801\u5DF2\u8FC7\u671F",
    "home.loginToProvider": "\u767B\u5F55 {provider}",
    "home.closeLogin": "\u5173\u95ED",
    "home.loginSuccess": "\u767B\u5F55\u6210\u529F",
    "home.loginMethodPending": "\u6B63\u5728\u83B7\u53D6\u4E8C\u7EF4\u7801\u2026",
    "home.providerNoAccount": "\u8BE5\u5E73\u53F0\u4E0D\u9700\u8981\u8D26\u53F7",
    "home.providerNotConfigured": "\u8BE5\u5E73\u53F0\u4E0D\u53EF\u7528"
  };
  var fallbackOf = (key, vars) => {
    const template = LOGIN_FALLBACK[key];
    if (typeof template !== "string") return "";
    return template.replace(/\{(\w+)\}/g, (_, name) => String(vars?.[name] ?? ""));
  };
  var pluginTranslate = (key, vars) => {
    const translate = globalThis.MP_FOLIA_T;
    if (typeof translate === "function") {
      try {
        const text = translate(key, vars);
        if (typeof text === "string" && text !== key && text !== "") return text;
      } catch {
      }
    }
    return fallbackOf(key, vars);
  };
  var useTranslation = () => ({
    t: pluginTranslate,
    i18n: { language: "zh", changeLanguage: async () => void 0 }
  });

  // src/folia-adapters/login/lucide.tsx
  var make = () => (props = {}) => react_shim_default.createElement("svg", {
    viewBox: "0 0 24 24",
    width: props.size || 16,
    height: props.size || 16,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    className: props.className,
    "aria-hidden": "true"
  }, react_shim_default.createElement("circle", { cx: 12, cy: 12, r: 8.5 }), react_shim_default.createElement("path", { d: "M8 12h8" }));
  var AppWindow = make();
  var ChevronDown = make();
  var ExternalLink = make();
  var ListChecks = make();
  var Loader2 = make();
  var QrCode = make();
  var Smartphone = make();
  var User = make();
  var Ban = make();
  var CircleHelp = make();
  var Clock = make();
  var RefreshCw = make();
  var ServerOff = make();
  var UserX = make();
  var WifiOff = make();
  var PackagePlus = make();
  var Search = make();
  var ChevronRight = make();
  var Check = make();
  var FolderOpen = make();
  var TriangleAlert = make();
  var X = make();

  // src/folia-adapters/login/utils.ts
  var providerDisplayName = (t, row, fallback) => String(row?.displayName || row?.providerId || fallback || "");

  // src/folia-adapters/login/ui-kit.tsx
  var cx = (...parts) => parts.filter(Boolean).join(" ");
  var Button = (props) => react_shim_default.createElement("button", {
    type: "button",
    className: cx("mp-folia-login-btn", props.variant === "primary" ? "is-primary" : "", props.className),
    disabled: props.disabled === true,
    onClick: props.onClick
  }, props.children);
  var Tooltip = (props) => react_shim_default.createElement("span", { className: props.className, title: props.label }, props.children);
  var Segmented = (props) => react_shim_default.createElement(
    "div",
    { className: "mp-folia-login-segmented" },
    (props.options || []).map((option) => react_shim_default.createElement("button", {
      key: option.value,
      type: "button",
      className: cx("mp-folia-login-segment", option.value === props.value && "is-on"),
      onClick: () => props.onChange && props.onChange(option.value)
    }, option.label))
  );
  var onAccentColor = () => "currentColor";
  var useKitReducedMotion = () => false;

  // src/folia-adapters/login/omni.ts
  var omni = {
    getLoginForm: () => null,
    getProviderMark: () => null,
    getProviderLabel: () => ""
  };

  // folia/src/components/login/resolvePlatformMark.ts
  var NEUTRAL_MARK_COLOR = "#5d5d66";
  var resolvePlatformMark = (declared, label) => declared ?? { letter: [...label.trim()][0]?.toUpperCase() ?? "?", color: NEUTRAL_MARK_COLOR };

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

  // folia/src/components/login/PlatformMark.tsx
  var EDGE = "0 0 0 2px var(--login-edge, var(--st-card))";
  var platformMarkOf = (providerId, label) => {
    const mark = resolvePlatformMark(omni.getProviderMark(providerId), label ?? omni.getProviderLabel(providerId));
    return { ...mark, onColor: onAccentColor(mark.color) };
  };
  var PlatformMark = ({ providerId, label, size, ranOut, className }) => {
    const mark = platformMarkOf(providerId, label);
    return /* @__PURE__ */ jsxs(
      "span",
      {
        "aria-hidden": true,
        className: `relative inline-grid shrink-0 place-items-center rounded-full font-bold leading-none ${className ?? ""}`,
        style: { width: size, height: size, background: mark.color, color: mark.onColor, fontSize: Math.round(size * 0.42) },
        children: [
          mark.letter,
          ranOut && /* @__PURE__ */ jsx("i", { className: "absolute -right-px -top-px h-2.5 w-2.5 rounded-full bg-[var(--st-warn)]", style: { boxShadow: EDGE } })
        ]
      }
    );
  };
  var accountPictureSrc = (avatarUrl, inDesktopApp) => inDesktopApp ? avatarUrl : avatarUrl.replace(/^http:/, "https:");
  var AccountPicture = ({ user, size, providerId, ranOut, cornerRef }) => {
    const corner = Math.max(14, Math.round(size * 0.44));
    return /* @__PURE__ */ jsxs("span", { className: "relative inline-flex shrink-0", style: { width: size, height: size }, children: [
      user.avatarUrl ? /* @__PURE__ */ jsx(
        "img",
        {
          src: accountPictureSrc(user.avatarUrl, typeof window !== "undefined" && Boolean(window.electron)),
          alt: "",
          draggable: false,
          className: "h-full w-full rounded-full bg-[var(--st-fill)] object-cover"
        }
      ) : /* @__PURE__ */ jsx(
        "span",
        {
          "aria-hidden": true,
          className: "grid h-full w-full place-items-center rounded-full bg-[var(--st-fill2)] font-semibold leading-none text-[color:var(--st-t1)]",
          style: { fontSize: Math.round(size * 0.42) },
          children: [...user.nickname.trim()][0] ?? ""
        }
      ),
      providerId && /* @__PURE__ */ jsx("span", { ref: cornerRef, className: "absolute -bottom-[3px] -right-[3px] inline-flex rounded-full", style: { boxShadow: EDGE }, children: /* @__PURE__ */ jsx(PlatformMark, { providerId, size: corner, ranOut }) })
    ] });
  };

  // folia/src/components/login/platformRows.ts
  var rowStatus = (provider) => {
    if (!provider.availability.configured) return "off";
    if (provider.requiresAccount === false) return "accountless";
    if (provider.status === "authenticated") return "signed-in";
    if (provider.status === "unknown" || provider.hydration === "loading") return "checking";
    return provider.error === "auth-required" ? "ran-out" : "signed-out";
  };

  // folia/src/components/login/window/loginView.ts
  var filterRows = (rows, query, shownName) => {
    const wanted = query.trim().toLowerCase();
    return wanted ? rows.filter((row) => `${row.shortName}
${row.displayName}
${shownName?.(row) ?? ""}`.toLowerCase().includes(wanted)) : [...rows];
  };
  var loginScene = ({ lead, phase, inBrowser, failed, providerId, setup = false }) => {
    if (lead === null) return "none";
    if (setup) return "setup";
    if (lead === "account" || lead === "accountless") return lead;
    if (failed) return "failed";
    if (lead === "sign-in" && providerId && omni.getLoginForm(providerId)) return "form";
    switch (phase) {
      case "choosing-method":
        return "methods";
      case "ready":
        return "browser-ready";
      case "waiting":
        return inBrowser ? "browser" : "code";
      case "scanned":
        return "scanned";
      case "confirmed":
        return "reading";
      case "checking":
        return "checking";
      default:
        return "preparing";
    }
  };
  var stepMarks = (scene, inBrowser, checks = false) => {
    const marks = inBrowser ? ["browser", "account"] : ["code", "phone", "account"];
    if (checks) marks.push("check");
    if (scene === "preparing" || scene === "code" || scene === "browser") return { marks, current: 0 };
    if (scene === "scanned") return { marks, current: 1 };
    if (scene === "reading") return { marks, current: marks.indexOf("account") };
    if (scene === "checking") return { marks, current: marks.length - 1 };
    return null;
  };

  // folia/src/components/login/window/PlatformColumn.tsx
  var SEARCH_FROM = 12;
  var ROW_SIZE = "min-h-[46px] max-h-[68px] flex-[1_1_0]";
  var measureRow = (list, row) => {
    const listRect = list.getBoundingClientRect();
    const rowRect = row.getBoundingClientRect();
    const height = parseFloat(getComputedStyle(row).height);
    const scale = height > 0 && rowRect.height > 0 ? rowRect.height / height : 1;
    return {
      x: (rowRect.left - listRect.left) / scale - list.clientLeft + list.scrollLeft,
      y: (rowRect.top - listRect.top) / scale - list.clientTop + list.scrollTop,
      w: rowRect.width / scale,
      h: rowRect.height / scale
    };
  };
  var sameBox = (a, b) => a === b || a !== null && b !== null && [a.x - b.x, a.y - b.y, a.w - b.w, a.h - b.h].every((d) => Math.abs(d) < 0.01);
  var RowNote = ({ row, status }) => {
    const { t } = useTranslation();
    if (status === "signed-in") {
      return /* @__PURE__ */ jsxs("span", { className: "flex min-w-0 items-center gap-1.5 text-[11.5px] leading-4 text-[color:var(--st-t3)]", children: [
        /* @__PURE__ */ jsx("i", { "aria-hidden": true, className: "h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--st-ok)]" }),
        /* @__PURE__ */ jsx("span", { className: "truncate", children: row.user?.nickname || t("login.rowSignedIn") })
      ] });
    }
    const text = status === "checking" ? t("login.rowChecking") : status === "ran-out" ? t("login.rowRanOut") : status === "accountless" ? t("home.providerNoAccount") : status === "off" ? t(row.availability.messageKey ?? "home.providerNotConfigured") : t("login.rowSignedOut");
    return /* @__PURE__ */ jsx("span", { className: `truncate text-[11.5px] leading-4 ${status === "ran-out" ? "text-[color:var(--st-warn)]" : "text-[color:var(--st-t3)]"}`, children: text });
  };
  var PlatformColumn = ({ rows, chosenId, onChoose, lie, onInstallSourceMod }) => {
    const { t } = useTranslation();
    const [query, setQuery] = useState("");
    const shown = rows.length >= SEARCH_FROM ? filterRows(rows, query, (row) => providerDisplayName(t, row)) : rows;
    const [pointed, setPointed] = useState(null);
    const lit = shown.find((row) => row.providerId === pointed) ?? shown.find((row) => row.providerId === chosenId) ?? null;
    const listRef = useRef(null);
    const [box, setBox] = useState(null);
    const [more, setMore] = useState({ before: false, after: false });
    const rowOf = (providerId) => providerId ? listRef.current?.querySelector(`[data-row="${CSS.escape(providerId)}"]`) ?? null : null;
    useLayoutEffect(() => {
      const list = listRef.current;
      const row = rowOf(lit?.providerId);
      const next = list && row ? measureRow(list, row) : null;
      setBox((current) => sameBox(current, next) ? current : next);
    });
    useLayoutEffect(() => {
      rowOf(chosenId)?.scrollIntoView({ block: "nearest", inline: "nearest" });
    }, [chosenId, lie]);
    const readMore = () => {
      const list = listRef.current;
      if (!list) return;
      const [at, room, all] = lie === "column" ? [list.scrollTop, list.clientHeight, list.scrollHeight] : [list.scrollLeft, list.clientWidth, list.scrollWidth];
      const next = { before: at > 1, after: at + room < all - 1 };
      setMore((current) => current.before === next.before && current.after === next.after ? current : next);
    };
    useEffect(() => {
      readMore();
      const list = listRef.current;
      if (!list || typeof ResizeObserver === "undefined") return void 0;
      const observer = new ResizeObserver(readMore);
      observer.observe(list);
      return () => observer.disconnect();
    }, [shown.length, lie]);
    useEffect(() => {
      const list = listRef.current;
      if (!list || lie !== "row") return void 0;
      const onWheel = (event) => {
        const room = list.scrollWidth - list.clientWidth;
        if (event.deltaX !== 0 || event.deltaY === 0 || room <= 0) return;
        if (event.deltaY < 0 ? list.scrollLeft <= 0 : list.scrollLeft >= room - 1) return;
        list.scrollLeft += event.deltaY;
        event.preventDefault();
      };
      list.addEventListener("wheel", onWheel, { passive: false });
      return () => list.removeEventListener("wheel", onWheel);
    }, [lie]);
    const canChoose = (row) => rowStatus(row) !== "off";
    const handleKeyDown = (event) => {
      const inField = event.target instanceof HTMLInputElement;
      const choosable = shown.filter(canChoose);
      const at = lit ? choosable.findIndex((row) => row.providerId === lit.providerId) : -1;
      const to = event.key === "ArrowDown" || !inField && event.key === "ArrowRight" ? at + 1 : event.key === "ArrowUp" || !inField && event.key === "ArrowLeft" ? at - 1 : inField ? null : event.key === "Home" ? 0 : event.key === "End" ? choosable.length - 1 : null;
      if (to !== null) {
        const next = choosable[Math.max(0, Math.min(choosable.length - 1, to))];
        if (next) {
          setPointed(next.providerId);
          rowOf(next.providerId)?.scrollIntoView({ block: "nearest", inline: "nearest" });
        }
        event.preventDefault();
      } else if (event.key === "Enter" || !inField && event.key === " ") {
        const target = lit ?? shown.find(canChoose);
        if (target && canChoose(target)) onChoose(target);
        event.preventDefault();
      }
    };
    const fade = more.before || more.after ? `linear-gradient(${lie === "column" ? "to bottom" : "to right"}, ${more.before ? "transparent, #000 30px" : "#000"}, ${more.after ? "#000 calc(100% - 30px), transparent" : "#000"})` : void 0;
    const stateText = (status, messageKey) => status === "checking" ? t("login.rowChecking") : status === "signed-in" ? t("login.rowSignedIn") : status === "ran-out" ? t("login.rowRanOut") : status === "off" ? t(messageKey ?? "home.providerNotConfigured") : null;
    return /* @__PURE__ */ jsxs("div", { className: `flex min-h-0 min-w-0 ${lie === "column" ? "h-full w-full flex-col" : "flex-col"}`, children: [
      rows.length >= SEARCH_FROM && /* @__PURE__ */ jsxs("label", { className: "st-t-fast mb-1.5 flex h-8 shrink-0 items-center gap-2 rounded-lg bg-[var(--st-fill)] px-2.5 text-[color:var(--st-t3)] transition-shadow focus-within:shadow-[inset_0_0_0_1.5px_var(--st-line2)]", children: [
        /* @__PURE__ */ jsx(Search, { size: 14, className: "shrink-0" }),
        /* @__PURE__ */ jsx(
          "input",
          {
            value: query,
            onChange: (event) => {
              setQuery(event.target.value);
              setPointed(null);
            },
            onKeyDown: handleKeyDown,
            placeholder: t("login.searchPlatforms"),
            "aria-label": t("login.searchPlatforms"),
            className: "h-full min-w-0 flex-1 border-0 bg-transparent p-0 text-[13px] text-[color:var(--st-t1)] outline-none placeholder:text-[color:var(--st-t3)]"
          }
        )
      ] }),
      /* @__PURE__ */ jsxs(
        "div",
        {
          ref: listRef,
          role: "listbox",
          tabIndex: 0,
          "aria-label": t("home.onlineProvider"),
          "aria-activedescendant": lit ? `login-row-${lit.providerId}` : void 0,
          onKeyDown: handleKeyDown,
          onScroll: readMore,
          onMouseLeave: () => setPointed(null),
          className: `relative min-h-0 rounded-lg outline-none ${lie === "column" ? "st-scroll flex flex-1 flex-col overflow-y-auto overscroll-contain" : "login-row-scroll flex gap-1 overflow-x-auto overscroll-x-contain"}`,
          style: fade ? { WebkitMaskImage: fade, maskImage: fade } : void 0,
          children: [
            /* @__PURE__ */ jsx(
              "div",
              {
                "aria-hidden": true,
                className: "st-t-move pointer-events-none absolute left-0 top-0 rounded-lg bg-[var(--st-fill2)] transition-[transform,width,opacity]",
                style: box ? { width: box.w, height: box.h, transform: `translate(${box.x}px, ${box.y}px)`, opacity: 1 } : { opacity: 0 }
              }
            ),
            shown.map((row) => {
              const status = rowStatus(row);
              const state = stateText(status, row.availability.messageKey);
              const name = providerDisplayName(t, row);
              const chosen = row.providerId === chosenId;
              const bright = chosen || row.providerId === lit?.providerId;
              const tall = lie === "column";
              const item = /* @__PURE__ */ jsxs(
                "div",
                {
                  id: `login-row-${row.providerId}`,
                  "data-row": row.providerId,
                  role: "option",
                  "aria-label": state ? `${name} \xB7 ${state}` : void 0,
                  "aria-selected": chosen,
                  "aria-disabled": status === "off" || void 0,
                  "aria-busy": status === "checking" || void 0,
                  onMouseEnter: () => {
                    if (status !== "off") setPointed(row.providerId);
                  },
                  onClick: () => {
                    if (canChoose(row)) onChoose(row);
                  },
                  className: `st-t-fast relative flex items-center rounded-lg transition-colors ${tall ? `${ROW_SIZE} w-full gap-3 px-2.5` : "h-9 max-w-[168px] shrink-0 gap-2.5 px-2"} ${status === "off" ? "cursor-default opacity-[0.42]" : "cursor-pointer"} ${bright ? "text-[color:var(--st-t1)]" : "text-[color:var(--st-t2)]"}`,
                  children: [
                    tall && /* @__PURE__ */ jsx(
                      "i",
                      {
                        "aria-hidden": true,
                        className: `st-t-fast absolute left-0 top-1/2 h-[38%] w-[3px] -translate-y-1/2 rounded-full transition-opacity ${chosen ? "opacity-100" : "opacity-0"}`,
                        style: { background: platformMarkOf(row.providerId, name).color }
                      }
                    ),
                    /* @__PURE__ */ jsx(PlatformMark, { providerId: row.providerId, label: name, size: tall ? 30 : 22, ranOut: status === "ran-out" }),
                    tall ? /* @__PURE__ */ jsxs("span", { className: "flex min-w-0 flex-1 flex-col gap-0.5", children: [
                      /* @__PURE__ */ jsx("span", { className: "truncate text-[13px] font-medium leading-[18px]", children: name }),
                      /* @__PURE__ */ jsx(RowNote, { row, status })
                    ] }) : /* @__PURE__ */ jsx("span", { className: "min-w-0 flex-1 truncate text-[13px]", children: name }),
                    status === "signed-in" && row.user && /* @__PURE__ */ jsx(AccountPicture, { user: row.user, size: tall ? 24 : 18 })
                  ]
                }
              );
              return status === "off" ? /* @__PURE__ */ jsx(Tooltip, { text: t("home.providerNotConfigured"), className: tall ? `flex ${ROW_SIZE}` : "shrink-0", children: item }, row.providerId) : /* @__PURE__ */ jsx(react_shim_default.Fragment, { children: item }, row.providerId);
            }),
            shown.length === 0 && // 一个平台都没有（没带音源、全停用了）时说装一个或者去哪儿启用；有平台只是搜不到时说没有匹配的。
            /* @__PURE__ */ jsx("p", { className: "px-3 py-6 text-center text-[13px] text-[color:var(--st-t3)]", children: t(rows.length > 0 ? "login.noPlatformMatch" : onInstallSourceMod ? "login.noSourceInstall" : "login.noSourceEnabled") })
          ]
        }
      ),
      onInstallSourceMod && /* @__PURE__ */ jsxs(
        "button",
        {
          type: "button",
          "data-login-install-source": "",
          onClick: onInstallSourceMod,
          className: `st-t-fast flex shrink-0 items-center gap-2 rounded-lg text-[12.5px] transition-colors hover:bg-[var(--st-fill)] hover:text-[color:var(--st-t1)] ${rows.length === 0 ? "text-[color:var(--st-t1)]" : "text-[color:var(--st-t2)]"} ${lie === "column" ? "mt-1.5 h-9 w-full px-2.5" : "mt-1 h-8 self-start px-2"}`,
          children: [
            /* @__PURE__ */ jsx(PackagePlus, { size: 15, className: "shrink-0" }),
            /* @__PURE__ */ jsx("span", { className: "truncate", children: t("login.installSourceMod") })
          ]
        }
      )
    ] });
  };

  // folia/src/components/login/window/LoginTile.tsx
  var KIND_GLYPH = {
    A: { icon: Clock, tone: "calm" },
    B: { icon: WifiOff, tone: "warn" },
    C: { icon: Ban, tone: "err" },
    D: { icon: ServerOff, tone: "warn" },
    E: { icon: AppWindow, tone: "warn" },
    F: { icon: UserX, tone: "err" },
    G: { icon: CircleHelp, tone: "err" }
  };
  var TONE_CLASS = {
    calm: "bg-[var(--st-fill)] text-[color:var(--st-t2)]",
    warn: "bg-[color-mix(in_srgb,var(--st-warn)_14%,transparent)] text-[color:var(--st-warn)]",
    err: "bg-[color-mix(in_srgb,var(--st-err)_13%,transparent)] text-[color:var(--st-err)]"
  };
  var Disc = ({ tone, arc, children }) => /* @__PURE__ */ jsx("span", { className: `relative grid h-[88px] w-[88px] place-items-center rounded-full ${TONE_CLASS[tone]} ${arc ? "login-arc" : ""}`, children });
  var BrowserDrawing = ({ providerId, label, waiting }) => /* @__PURE__ */ jsxs("span", { className: "login-browser relative grid h-[98px] w-[132px] place-items-center rounded-[10px] pt-5 shadow-[inset_0_0_0_1.5px_var(--st-line2)]", children: [
    waiting && /* @__PURE__ */ jsx("span", { className: "login-browser-bar absolute left-[1.5px] right-[1.5px] top-[21.5px] h-0.5 overflow-hidden" }),
    /* @__PURE__ */ jsx(PlatformMark, { providerId, label, size: 30 })
  ] });
  var LoginTile = ({
    scene,
    providerId,
    label,
    inBrowser,
    codeImage,
    user,
    failedKind,
    onRefreshCode,
    refreshLabel,
    pendingText,
    tileRef,
    doneLayer
  }) => {
    const live = Boolean(doneLayer) && providerId !== null;
    const expiredCode = scene === "failed" && Boolean(onRefreshCode) && Boolean(codeImage);
    const onWhite = !live && (scene === "code" && Boolean(codeImage) || expiredCode);
    const framed = scene === "none" || scene === "methods";
    let picture = null;
    if (live && doneLayer && providerId) {
      const source = codeImage ? /* @__PURE__ */ jsx("img", { src: codeImage, alt: "", draggable: false, className: "h-[176px] w-[176px]" }) : inBrowser ? /* @__PURE__ */ jsx(BrowserDrawing, { providerId, label, waiting: true }) : null;
      picture = doneLayer(source, Boolean(codeImage));
    } else if (scene === "none") {
      picture = /* @__PURE__ */ jsx(Disc, { tone: "calm", children: /* @__PURE__ */ jsx(User, { size: 38, className: "opacity-[0.62]" }) });
    } else if (!providerId) {
      picture = null;
    } else if (scene === "methods") {
      picture = /* @__PURE__ */ jsx("span", { className: "px-6 text-center text-xs leading-[18px] text-[color:var(--st-t3)]", children: pendingText });
    } else if (scene === "account" && user) {
      picture = /* @__PURE__ */ jsx(AccountPicture, { user, size: 88, providerId });
    } else if (scene === "accountless" || scene === "account") {
      picture = /* @__PURE__ */ jsx(PlatformMark, { providerId, label, size: 56 });
    } else if (expiredCode) {
      picture = /* @__PURE__ */ jsxs("button", { type: "button", onClick: onRefreshCode, "aria-label": refreshLabel, className: "relative grid h-full w-full place-items-center", children: [
        /* @__PURE__ */ jsx("img", { src: codeImage, alt: "", draggable: false, className: "h-[176px] w-[176px] opacity-10" }),
        /* @__PURE__ */ jsx("span", { className: "st-t-fast absolute grid h-14 w-14 place-items-center rounded-full bg-[#17171a] text-white transition-transform active:scale-95", children: /* @__PURE__ */ jsx(RefreshCw, { size: 22 }) })
      ] });
    } else if (scene === "failed" && failedKind) {
      const { icon: Glyph, tone } = KIND_GLYPH[failedKind];
      picture = /* @__PURE__ */ jsx(Disc, { tone, children: /* @__PURE__ */ jsx(Glyph, { size: 34 }) });
    } else if (scene === "code" && codeImage) {
      picture = /* @__PURE__ */ jsx("img", { src: codeImage, alt: "", draggable: false, className: "login-code h-[176px] w-[176px]" });
    } else if (scene === "browser-ready" || scene === "browser" || scene === "preparing" && inBrowser) {
      picture = /* @__PURE__ */ jsx(BrowserDrawing, { providerId, label, waiting: scene !== "browser-ready" });
    } else if (scene === "scanned") {
      picture = /* @__PURE__ */ jsx(Disc, { tone: "calm", children: /* @__PURE__ */ jsx(Smartphone, { size: 34, className: "text-[color:var(--st-t1)]" }) });
    } else if (scene === "reading") {
      picture = /* @__PURE__ */ jsx(Disc, { tone: "calm", arc: true, children: /* @__PURE__ */ jsx(User, { size: 34, className: "text-[color:var(--st-t1)]" }) });
    } else if (scene === "checking") {
      picture = /* @__PURE__ */ jsx(Disc, { tone: "calm", arc: true, children: /* @__PURE__ */ jsx(ListChecks, { size: 34, className: "text-[color:var(--st-t1)]" }) });
    } else if (scene === "setup") {
      picture = user ? /* @__PURE__ */ jsx(AccountPicture, { user, size: 88, providerId }) : /* @__PURE__ */ jsx(PlatformMark, { providerId, label, size: 56 });
    } else if (scene === "form") {
      picture = /* @__PURE__ */ jsx(PlatformMark, { providerId, label, size: 56 });
    } else {
      picture = /* @__PURE__ */ jsx("span", { className: "login-arc relative grid h-[54px] w-[54px] place-items-center", children: /* @__PURE__ */ jsx(PlatformMark, { providerId, label, size: 30 }) });
    }
    return /* @__PURE__ */ jsx(
      "div",
      {
        ref: tileRef,
        className: `st-t-move relative h-[200px] w-[200px] shrink-0 overflow-hidden rounded-xl transition-colors ${onWhite ? "bg-white" : framed ? "shadow-[inset_0_0_0_1px_var(--st-line2)]" : "bg-[var(--st-card)] shadow-[0_0_0_1px_var(--st-line)]"}`,
        style: { "--login-edge": "var(--st-card)" },
        children: /* @__PURE__ */ jsx("div", { className: `absolute inset-0 grid place-items-center ${scene === "code" || live ? "" : "login-pop"}`, children: picture }, live ? "done" : `${scene}:${expiredCode}:${codeImage}`)
      }
    );
  };

  // src/folia-adapters/login/account-rules.ts
  var retryWaitEndsAt = (failure) => Number(failure?.at || 0) + Number(failure?.facts?.retryAfterMs || 0);
  var secondsLeft = (at) => Math.max(0, Math.ceil((Number(at) - Date.now()) / 1e3));

  // folia/src/components/login/window/LoginMessage.tsx
  var STEP_ICON = { code: QrCode, browser: AppWindow, phone: Smartphone, account: User, check: ListChecks };
  var StepMarks = ({ marks, current }) => /* @__PURE__ */ jsx("div", { "aria-hidden": true, className: "login-fade ml-auto flex shrink-0 items-center self-end", children: marks.map((mark, index) => {
    const Icon = STEP_ICON[mark];
    const done = index < current;
    return /* @__PURE__ */ jsxs(react_shim_default.Fragment, { children: [
      index > 0 && /* @__PURE__ */ jsx("span", { className: "relative h-[1.5px] w-[26px] bg-[var(--st-line2)]", children: /* @__PURE__ */ jsx(
        "span",
        {
          className: "st-t-unfold absolute inset-0 origin-left bg-[var(--login-pc)] transition-transform",
          style: { transform: index <= current ? "none" : "scaleX(0)" }
        }
      ) }),
      /* @__PURE__ */ jsx(
        "span",
        {
          className: `st-t-move relative grid h-[26px] w-[26px] place-items-center rounded-full transition-colors ${index === current ? "login-step-current text-[color:var(--st-t1)]" : done ? "" : "text-[color:var(--st-t3)]"}`,
          style: done ? { background: "var(--login-pc)", color: "var(--login-on-pc)" } : { boxShadow: `inset 0 0 0 1.5px ${index === current ? "var(--login-pc)" : "var(--st-line2)"}` },
          children: /* @__PURE__ */ jsx(Icon, { size: 13 })
        }
      )
    ] }, mark);
  }) });
  var WaitButton = ({ failure, action }) => {
    const { t } = useTranslation();
    const reduced = useKitReducedMotion();
    const endsAt = retryWaitEndsAt(failure);
    const [now, setNow] = useState(() => Date.now());
    const left = secondsLeft(endsAt, now);
    useEffect(() => {
      if (left === 0) return void 0;
      const timer = window.setInterval(() => setNow(Date.now()), 1e3);
      return () => window.clearInterval(timer);
    }, [left === 0, endsAt]);
    if (left === 0) return /* @__PURE__ */ jsx(Button, { variant: "primary", onClick: action.onClick, children: action.label });
    const total = Math.max(1, Math.ceil((endsAt - failure.at) / 1e3));
    return /* @__PURE__ */ jsxs("span", { className: "relative inline-flex h-8 shrink-0 cursor-not-allowed items-center overflow-hidden rounded-lg bg-[var(--st-fill)] px-3 text-[13px] text-[color:var(--st-t2)]", "aria-disabled": true, children: [
      /* @__PURE__ */ jsx(
        "span",
        {
          "aria-hidden": true,
          className: `absolute inset-y-0 left-0 bg-[var(--st-fill2)] ${reduced ? "" : "transition-[width] duration-1000 ease-linear"}`,
          style: { width: `${Math.min(100, (total - left + 1) / total * 100)}%` }
        }
      ),
      /* @__PURE__ */ jsx("span", { className: "relative tabular-nums", children: t("login.retryIn", { seconds: left }) })
    ] });
  };
  var LoginMessage = ({ sceneKey, headline, note, quote, methods, actions, waitFor, details, steps }) => {
    const { t } = useTranslation();
    const reduced = useKitReducedMotion();
    const [first, ...rest] = actions;
    return /* @__PURE__ */ jsxs("div", { className: "flex min-h-[200px] min-w-0 flex-1 flex-col", children: [
      methods && /* @__PURE__ */ jsx("div", { className: "mb-4 self-start", children: /* @__PURE__ */ jsx(
        Segmented,
        {
          value: methods.value ?? "",
          options: methods.options.map((option) => ({
            value: option.value,
            label: option.label,
            icon: option.icon ? /* @__PURE__ */ jsx("img", { src: option.icon, alt: "", draggable: false, className: "h-4 w-4" }) : void 0
          })),
          onChange: methods.onChange
        }
      ) }),
      /* @__PURE__ */ jsxs("div", { className: "login-in min-w-0 flex-1", children: [
        /* @__PURE__ */ jsx("h3", { className: "text-xl font-semibold leading-7 [overflow-wrap:anywhere] [text-wrap:balance]", children: headline }),
        note && /* @__PURE__ */ jsx("p", { className: "mt-1.5 whitespace-pre-line text-[13px] leading-5 text-[color:var(--st-t2)]", children: note }),
        quote && /* @__PURE__ */ jsxs("div", { className: "mt-3 flex select-text items-baseline gap-2 rounded-lg bg-[var(--st-fill)] px-2.5 py-2 text-xs leading-[18px] text-[color:var(--st-t2)]", children: [
          /* @__PURE__ */ jsx("b", { className: "shrink-0 font-semibold text-[color:var(--st-t1)]", children: quote.who }),
          /* @__PURE__ */ jsx("span", { className: "min-w-0 flex-1 [overflow-wrap:anywhere]", children: quote.text }),
          quote.code && /* @__PURE__ */ jsx("code", { className: "shrink-0 font-mono text-[color:var(--st-t3)]", children: quote.code })
        ] })
      ] }, sceneKey),
      /* @__PURE__ */ jsxs("div", { className: "mt-4 flex min-h-8 flex-wrap items-center gap-2", children: [
        first && (waitFor ? /* @__PURE__ */ jsx(WaitButton, { failure: waitFor, action: first }, waitFor.at) : /* @__PURE__ */ jsxs(Button, { variant: first.primary ? "primary" : void 0, onClick: first.onClick, disabled: first.busy || first.disabled, children: [
          first.busy && /* @__PURE__ */ jsx(Loader2, { size: 14, className: reduced ? void 0 : "animate-spin" }),
          first.label
        ] })),
        rest.map((action) => /* @__PURE__ */ jsxs(Button, { variant: action.primary ? "primary" : void 0, onClick: action.onClick, disabled: action.busy || action.disabled, children: [
          action.busy && /* @__PURE__ */ jsx(Loader2, { size: 14, className: reduced ? void 0 : "animate-spin" }),
          action.label
        ] }, action.label)),
        details && /* @__PURE__ */ jsxs(
          "button",
          {
            type: "button",
            "aria-expanded": details.open,
            onClick: details.onToggle,
            className: "st-t-fast inline-flex h-8 items-center gap-1 rounded-lg px-2 text-[13px] text-[color:var(--st-t2)] transition-colors hover:bg-[var(--st-fill)] hover:text-[color:var(--st-t1)]",
            children: [
              t("login.details"),
              /* @__PURE__ */ jsx(ChevronDown, { size: 14, className: `st-t-move transition-transform ${details.open ? "rotate-180" : ""}` })
            ]
          }
        ),
        steps && /* @__PURE__ */ jsx(StepMarks, { marks: steps.marks, current: steps.current })
      ] })
    ] });
  };
  var LoginMessage_default = LoginMessage;

  // folia/src/components/login/login.css
  var login_default = "/* src/components/login/login.css\n   The sign-in window's own motion. What changes once takes its time from the kit's variables\n   (--st-dur-*, --st-ease-*), which are zero when the app's reduce-motion setting is on. The loops\n   keep their own periods and stand still under [data-login-still]. --login-pc is the colour of\n   the platform in focus. */\n\n@keyframes login-pop { from { opacity: 0; transform: scale(0.94); } }\n@keyframes login-in { from { opacity: 0; transform: translateY(4px); } }\n@keyframes login-fade { from { opacity: 0; } }\n@keyframes login-spin { to { transform: rotate(360deg); } }\n@keyframes login-slide { from { transform: translateX(-110%); } to { transform: translateX(290%); } }\n@keyframes login-ping { from { transform: scale(1); opacity: 0.7; } to { transform: scale(1.75); opacity: 0; } }\n@keyframes login-rip {\n    0% { transform: scale(1); opacity: 0; }\n    10% { opacity: var(--login-rip, 0.5); }\n    100% { transform: scale(4.5); opacity: 0; }\n}\n@keyframes login-reveal { from { -webkit-mask-position: 100% 100%; mask-position: 100% 100%; } }\n\n/* The home screen with nobody signed in arrives: headline, prompt and button, one after another. */\n@keyframes login-rise { from { opacity: 0; transform: translateY(8px); } }\n.login-rise { animation: login-rise var(--st-dur-unfold) var(--st-ease-out) backwards; }\n\n/* The tile's picture and the headline, each time the state changes. */\n.login-pop { animation: login-pop var(--st-dur-move) var(--st-ease-out); }\n.login-in { animation: login-in var(--st-dur-move) var(--st-ease-out); }\n.login-fade { animation: login-fade var(--st-dur-unfold) var(--st-ease-standard); }\n\n/* The code arrives: uncovered from its top left corner. */\n.login-code {\n    -webkit-mask: linear-gradient(135deg, #000 45%, transparent 55%) 0 0 / 300% 300%;\n    mask: linear-gradient(135deg, #000 45%, transparent 55%) 0 0 / 300% 300%;\n    animation: login-pop var(--st-dur-move) var(--st-ease-out), login-reveal var(--st-dur-show) var(--st-ease-out);\n}\n\n/* Preparing: one arc turning round the platform's mark. */\n.login-arc::after {\n    content: '';\n    position: absolute;\n    inset: 0;\n    border-radius: 50%;\n    border: 2px solid var(--st-line);\n    border-top-color: var(--login-pc);\n    animation: login-spin 1s linear infinite;\n}\n\n/* The drawing of a browser window: three dots, a line under the title strip, and the bar that slides while waiting. */\n.login-browser::before {\n    content: '';\n    position: absolute;\n    left: 0;\n    right: 0;\n    top: 20px;\n    height: 1.5px;\n    background: var(--st-line2);\n}\n.login-browser::after {\n    content: '';\n    position: absolute;\n    left: 11px;\n    top: 8px;\n    width: 4px;\n    height: 4px;\n    border-radius: 50%;\n    background: var(--st-t3);\n    box-shadow: 8px 0 0 var(--st-t3), 16px 0 0 var(--st-t3);\n}\n.login-browser-bar::after {\n    content: '';\n    position: absolute;\n    inset: 0 auto 0 0;\n    width: 34%;\n    border-radius: 1px;\n    background: var(--st-t1);\n    animation: login-slide 1.6s var(--st-ease-standard) infinite;\n}\n\n/* Waiting: thin rings in the platform's colour leave the tile. */\n.login-rings circle {\n    fill: none;\n    stroke: var(--login-pc);\n    stroke-width: 1.25;\n    vector-effect: non-scaling-stroke;\n    transform-box: fill-box;\n    transform-origin: center;\n    opacity: 0;\n    animation: login-rip 4.2s cubic-bezier(0.25, 0.5, 0.5, 1) infinite;\n}\n.login-rings circle:nth-child(2) { animation-delay: -1.4s; }\n.login-rings circle:nth-child(3) { animation-delay: -2.8s; }\n\n/* The current step mark pings. */\n.login-step-current::after {\n    content: '';\n    position: absolute;\n    inset: 0;\n    border-radius: 50%;\n    box-shadow: 0 0 0 1.5px var(--login-pc);\n    opacity: 0;\n    animation: login-ping 1.8s var(--st-ease-out) infinite;\n}\n\n/* After a sign-in the platform's colour fills the window (done/LoginDone.tsx draws it frame by frame):\n   the platform's letter stands on it as a large quiet watermark, in a ring with a second ring round it. */\n.login-done-watermark {\n    box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--login-on-pc) 13%, transparent);\n    color: color-mix(in srgb, var(--login-on-pc) 10%, transparent);\n}\n.login-done-watermark::before {\n    content: '';\n    position: absolute;\n    inset: -54px;\n    border-radius: 50%;\n    box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--login-on-pc) 7%, transparent);\n}\n\n/* Motion off: the loops stand still. */\n[data-login-still] .login-arc::after,\n[data-login-still] .login-browser-bar::after,\n[data-login-still] .login-step-current::after { animation: none; }\n[data-login-still] .login-rings circle { animation: none; transform: scale(1.9); opacity: 0.2; }\n[data-login-still] .login-rings circle:nth-child(2) { transform: scale(2.8); opacity: 0.12; }\n[data-login-still] .login-rings circle:nth-child(3) { transform: scale(3.7); opacity: 0.06; }\n\n/* The platform column scrolls sideways without a bar where it lies across the top. */\n.login-row-scroll { scrollbar-width: none; }\n.login-row-scroll::-webkit-scrollbar { display: none; }\n";

  // src/folia-build/login-tailwind.css
  var login_tailwind_default = `/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */
@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-space-y-reverse:0;--tw-space-x-reverse:0;--tw-border-style:solid;--tw-leading:initial;--tw-font-weight:initial;--tw-tracking:initial;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-outline-style:solid;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-backdrop-blur:initial;--tw-backdrop-brightness:initial;--tw-backdrop-contrast:initial;--tw-backdrop-grayscale:initial;--tw-backdrop-hue-rotate:initial;--tw-backdrop-invert:initial;--tw-backdrop-opacity:initial;--tw-backdrop-saturate:initial;--tw-backdrop-sepia:initial;--tw-duration:initial;--tw-ease:initial;--tw-scale-x:1;--tw-scale-y:1;--tw-scale-z:1;--tw-content:""}}}@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--color-zinc-700:oklch(37% .013 285.805);--color-zinc-900:oklch(21% .006 285.885);--color-black:#000;--color-white:#fff;--spacing:.25rem;--container-2xl:42rem;--container-4xl:56rem;--container-5xl:64rem;--container-6xl:72rem;--text-xs:.75rem;--text-xs--line-height:calc(1 / .75);--text-sm:.875rem;--text-sm--line-height:calc(1.25 / .875);--text-lg:1.125rem;--text-lg--line-height:calc(1.75 / 1.125);--text-xl:1.25rem;--text-xl--line-height:calc(1.75 / 1.25);--text-2xl:1.5rem;--text-2xl--line-height:calc(2 / 1.5);--text-3xl:1.875rem;--text-3xl--line-height:calc(2.25 / 1.875);--font-weight-normal:400;--font-weight-medium:500;--font-weight-semibold:600;--font-weight-bold:700;--font-weight-extrabold:800;--tracking-wide:.025em;--leading-tight:1.25;--leading-snug:1.375;--leading-relaxed:1.625;--radius-sm:.25rem;--radius-md:.375rem;--radius-lg:.5rem;--radius-xl:.75rem;--radius-2xl:1rem;--radius-3xl:1.5rem;--drop-shadow-sm:0 1px 2px #00000026;--drop-shadow-md:0 3px 3px #0000001f;--ease-in:cubic-bezier(.4, 0, 1, 1);--ease-out:cubic-bezier(0, 0, .2, 1);--ease-in-out:cubic-bezier(.4, 0, .2, 1);--animate-spin:spin 1s linear infinite;--animate-pulse:pulse 2s cubic-bezier(.4, 0, .6, 1) infinite;--blur-sm:8px;--blur-md:12px;--blur-xl:24px;--blur-2xl:40px;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.\\[container-type\\:size\\]{container-type:size}.pointer-events-auto{pointer-events:auto}.pointer-events-none{pointer-events:none}.collapse{visibility:collapse}.invisible{visibility:hidden}.visible{visibility:visible}.visible\\!{visibility:visible!important}.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.static{position:static}.sticky{position:sticky}.-inset-\\[3px\\]{inset:-3px}.inset-0{inset:0}.-inset-x-10{inset-inline:calc(var(--spacing) * -10)}.inset-x-0{inset-inline:0}.-inset-y-6{inset-block:calc(var(--spacing) * -6)}.-inset-y-14{inset-block:calc(var(--spacing) * -14)}.inset-y-0{inset-block:0}.-top-6{top:calc(var(--spacing) * -6)}.-top-10{top:calc(var(--spacing) * -10)}.-top-px{top:-1px}.top-0{top:0}.top-1{top:var(--spacing)}.top-1\\/2{top:50%}.top-1\\/3{top:33.3333%}.top-2{top:calc(var(--spacing) * 2)}.top-2\\/3{top:66.6667%}.top-3{top:calc(var(--spacing) * 3)}.top-4{top:calc(var(--spacing) * 4)}.top-5{top:calc(var(--spacing) * 5)}.top-6{top:calc(var(--spacing) * 6)}.top-12{top:calc(var(--spacing) * 12)}.top-\\[21\\.5px\\]{top:21.5px}.top-\\[22\\%\\]{top:22%}.top-\\[28\\%\\]{top:28%}.top-\\[56px\\]{top:56px}.-right-\\[3px\\]{right:-3px}.-right-\\[92px\\]{right:-92px}.-right-px{right:-1px}.right-0{right:0}.right-2{right:calc(var(--spacing) * 2)}.right-3{right:calc(var(--spacing) * 3)}.right-4{right:calc(var(--spacing) * 4)}.right-5{right:calc(var(--spacing) * 5)}.right-6{right:calc(var(--spacing) * 6)}.right-\\[1\\.5px\\]{right:1.5px}.right-\\[10\\%\\]{right:10%}.right-\\[60px\\]{right:60px}.-bottom-\\[3px\\]{bottom:-3px}.bottom-0{bottom:0}.bottom-4{bottom:calc(var(--spacing) * 4)}.bottom-6{bottom:calc(var(--spacing) * 6)}.bottom-full{bottom:100%}.left-0{left:0}.left-1{left:var(--spacing)}.left-1\\/2{left:50%}.left-1\\/3{left:33.3333%}.left-2{left:calc(var(--spacing) * 2)}.left-2\\/3{left:66.6667%}.left-4{left:calc(var(--spacing) * 4)}.left-5{left:calc(var(--spacing) * 5)}.left-6{left:calc(var(--spacing) * 6)}.left-\\[1\\.5px\\]{left:1.5px}.left-\\[10\\%\\]{left:10%}.left-\\[14\\%\\]{left:14%}.left-\\[56px\\]{left:56px}.isolate{isolation:isolate}.-z-10{z-index:calc(10 * -1)}.z-0{z-index:0}.z-10{z-index:10}.z-20{z-index:20}.z-30{z-index:30}.z-40{z-index:40}.z-50{z-index:50}.z-\\[1\\]{z-index:1}.z-\\[5\\]{z-index:5}.z-\\[100\\]{z-index:100}.z-\\[300\\]{z-index:300}.container{width:100%}@media (min-width:40rem){.container{max-width:40rem}}@media (min-width:48rem){.container{max-width:48rem}}@media (min-width:64rem){.container{max-width:64rem}}@media (min-width:80rem){.container{max-width:80rem}}@media (min-width:96rem){.container{max-width:96rem}}.m-0{margin:0}.-mx-2{margin-inline:calc(var(--spacing) * -2)}.-mx-4{margin-inline:calc(var(--spacing) * -4)}.mx-1\\.5{margin-inline:calc(var(--spacing) * 1.5)}.mx-auto{margin-inline:auto}.-mt-\\[170px\\]{margin-top:-170px}.mt-0{margin-top:0}.mt-0\\.5{margin-top:calc(var(--spacing) * .5)}.mt-1{margin-top:var(--spacing)}.mt-1\\.5{margin-top:calc(var(--spacing) * 1.5)}.mt-2{margin-top:calc(var(--spacing) * 2)}.mt-2\\.5{margin-top:calc(var(--spacing) * 2.5)}.mt-3{margin-top:calc(var(--spacing) * 3)}.mt-3\\.5{margin-top:calc(var(--spacing) * 3.5)}.mt-4{margin-top:calc(var(--spacing) * 4)}.mt-5{margin-top:calc(var(--spacing) * 5)}.mt-7{margin-top:calc(var(--spacing) * 7)}.mt-auto{margin-top:auto}.mb-1{margin-bottom:var(--spacing)}.mb-1\\.5{margin-bottom:calc(var(--spacing) * 1.5)}.mb-2{margin-bottom:calc(var(--spacing) * 2)}.mb-3{margin-bottom:calc(var(--spacing) * 3)}.mb-4{margin-bottom:calc(var(--spacing) * 4)}.mb-6{margin-bottom:calc(var(--spacing) * 6)}.-ml-1{margin-left:calc(var(--spacing) * -1)}.-ml-2{margin-left:calc(var(--spacing) * -2)}.ml-1{margin-left:var(--spacing)}.ml-1\\.5{margin-left:calc(var(--spacing) * 1.5)}.ml-2{margin-left:calc(var(--spacing) * 2)}.ml-auto{margin-left:auto}.line-clamp-2{-webkit-line-clamp:2;-webkit-box-orient:vertical;display:-webkit-box;overflow:hidden}.block{display:block}.contents{display:contents}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline{display:inline}.inline-block{display:inline-block}.inline-flex{display:inline-flex}.inline-grid{display:inline-grid}.list-item{display:list-item}.table{display:table}.aspect-\\[0\\.74\\]{aspect-ratio:.74}.aspect-\\[3\\/4\\]{aspect-ratio:3/4}.aspect-square{aspect-ratio:1}.h-0\\.5{height:calc(var(--spacing) * .5)}.h-1{height:var(--spacing)}.h-1\\.5{height:calc(var(--spacing) * 1.5)}.h-2{height:calc(var(--spacing) * 2)}.h-2\\.5{height:calc(var(--spacing) * 2.5)}.h-3{height:calc(var(--spacing) * 3)}.h-4{height:calc(var(--spacing) * 4)}.h-5{height:calc(var(--spacing) * 5)}.h-6{height:calc(var(--spacing) * 6)}.h-7{height:calc(var(--spacing) * 7)}.h-8{height:calc(var(--spacing) * 8)}.h-9{height:calc(var(--spacing) * 9)}.h-10{height:calc(var(--spacing) * 10)}.h-12{height:calc(var(--spacing) * 12)}.h-14{height:calc(var(--spacing) * 14)}.h-20{height:calc(var(--spacing) * 20)}.h-\\[1\\.5px\\]{height:1.5px}.h-\\[18\\%\\]{height:18%}.h-\\[20\\%\\]{height:20%}.h-\\[22px\\]{height:22px}.h-\\[26px\\]{height:26px}.h-\\[38\\%\\]{height:38%}.h-\\[42\\%\\]{height:42%}.h-\\[48\\%\\]{height:48%}.h-\\[54px\\]{height:54px}.h-\\[56\\%\\]{height:56%}.h-\\[70\\%\\]{height:70%}.h-\\[70vh\\]{height:70vh}.h-\\[76\\%\\]{height:76%}.h-\\[88px\\]{height:88px}.h-\\[98px\\]{height:98px}.h-\\[150\\%\\]{height:150%}.h-\\[176px\\]{height:176px}.h-\\[200px\\]{height:200px}.h-\\[340px\\]{height:340px}.h-full{height:100%}.h-px{height:1px}.max-h-\\[62vh\\]{max-height:62vh}.max-h-\\[68px\\]{max-height:68px}.max-h-\\[640px\\]{max-height:640px}.min-h-0{min-height:0}.min-h-6{min-height:calc(var(--spacing) * 6)}.min-h-7{min-height:calc(var(--spacing) * 7)}.min-h-8{min-height:calc(var(--spacing) * 8)}.min-h-\\[24rem\\]{min-height:24rem}.min-h-\\[46px\\]{min-height:46px}.min-h-\\[160px\\]{min-height:160px}.min-h-\\[200px\\]{min-height:200px}.w-1\\.5{width:calc(var(--spacing) * 1.5)}.w-2{width:calc(var(--spacing) * 2)}.w-2\\.5{width:calc(var(--spacing) * 2.5)}.w-3{width:calc(var(--spacing) * 3)}.w-4{width:calc(var(--spacing) * 4)}.w-5{width:calc(var(--spacing) * 5)}.w-6{width:calc(var(--spacing) * 6)}.w-7{width:calc(var(--spacing) * 7)}.w-8{width:calc(var(--spacing) * 8)}.w-9{width:calc(var(--spacing) * 9)}.w-10{width:calc(var(--spacing) * 10)}.w-12{width:calc(var(--spacing) * 12)}.w-14{width:calc(var(--spacing) * 14)}.w-28{width:calc(var(--spacing) * 28)}.w-52{width:calc(var(--spacing) * 52)}.w-\\[3px\\]{width:3px}.w-\\[22px\\]{width:22px}.w-\\[26\\%\\]{width:26%}.w-\\[26px\\]{width:26px}.w-\\[44\\%\\]{width:44%}.w-\\[54px\\]{width:54px}.w-\\[72\\%\\]{width:72%}.w-\\[88px\\]{width:88px}.w-\\[132px\\]{width:132px}.w-\\[176px\\]{width:176px}.w-\\[200px\\]{width:200px}.w-\\[212px\\]{width:212px}.w-\\[340px\\]{width:340px}.w-auto{width:auto}.w-fit{width:fit-content}.w-full{width:100%}.w-px{width:1px}.max-w-0{max-width:0}.max-w-2xl{max-width:var(--container-2xl)}.max-w-4xl{max-width:var(--container-4xl)}.max-w-5xl{max-width:var(--container-5xl)}.max-w-6xl{max-width:var(--container-6xl)}.max-w-\\[168px\\]{max-width:168px}.max-w-\\[180px\\]{max-width:180px}.max-w-\\[270px\\]{max-width:270px}.max-w-\\[360px\\]{max-width:360px}.max-w-\\[516px\\]{max-width:516px}.max-w-\\[560px\\]{max-width:560px}.max-w-\\[920px\\]{max-width:920px}.max-w-full{max-width:100%}.max-w-none{max-width:none}.min-w-0{min-width:0}.min-w-10{min-width:calc(var(--spacing) * 10)}.min-w-40{min-width:calc(var(--spacing) * 40)}.min-w-\\[3\\.8rem\\]{min-width:3.8rem}.flex-1{flex:1}.flex-\\[1_1_0\\]{flex:1 1 0}.flex-\\[1_1_100\\%\\]{flex:100%}.flex-shrink,.shrink{flex-shrink:1}.shrink-0{flex-shrink:0}.grow{flex-grow:1}.border-collapse{border-collapse:collapse}.origin-center{transform-origin:50%}.origin-left{transform-origin:0}.origin-top-left{transform-origin:0 0}.-translate-x-1{--tw-translate-x:calc(var(--spacing) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-x-1\\/2{--tw-translate-x:calc(calc(1 / 2 * 100%) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-1{--tw-translate-y:calc(var(--spacing) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-1\\/2{--tw-translate-y:calc(calc(1 / 2 * 100%) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}.rotate-90{rotate:90deg}.rotate-180{rotate:180deg}.-skew-x-\\[24deg\\]{--tw-skew-x:skewX(calc(24deg * -1));transform:var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, )}.transform{transform:var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, )}.animate-pulse{animation:var(--animate-pulse)}.animate-spin{animation:var(--animate-spin)}.cursor-default{cursor:default}.cursor-not-allowed{cursor:not-allowed}.cursor-pointer{cursor:pointer}.resize{resize:both}.list-none{list-style-type:none}.appearance-none{appearance:none}.grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.grid-cols-5{grid-template-columns:repeat(5,minmax(0,1fr))}.grid-cols-\\[auto_minmax\\(0\\,1fr\\)\\]{grid-template-columns:auto minmax(0,1fr)}.grid-cols-\\[repeat\\(auto-fill\\,minmax\\(200px\\,1fr\\)\\)\\]{grid-template-columns:repeat(auto-fill,minmax(200px,1fr))}.grid-rows-3{grid-template-rows:repeat(3,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-row{flex-direction:row}.flex-row-reverse{flex-direction:row-reverse}.flex-wrap{flex-wrap:wrap}.place-items-center{place-items:center}.content-center{align-content:center}.items-baseline{align-items:baseline}.items-center{align-items:center}.items-end{align-items:flex-end}.items-start{align-items:flex-start}.items-stretch{align-items:stretch}.justify-around{justify-content:space-around}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.justify-end{justify-content:flex-end}.justify-start{justify-content:flex-start}.gap-0\\.5{gap:calc(var(--spacing) * .5)}.gap-1{gap:var(--spacing)}.gap-1\\.5{gap:calc(var(--spacing) * 1.5)}.gap-2{gap:calc(var(--spacing) * 2)}.gap-2\\.5{gap:calc(var(--spacing) * 2.5)}.gap-3{gap:calc(var(--spacing) * 3)}.gap-4{gap:calc(var(--spacing) * 4)}.gap-6{gap:calc(var(--spacing) * 6)}.gap-8{gap:calc(var(--spacing) * 8)}.gap-\\[22px\\]{gap:22px}:where(.space-y-1>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(var(--spacing) * var(--tw-space-y-reverse));margin-block-end:calc(var(--spacing) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-1\\.5>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 1.5) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 1.5) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-2>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 2) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 2) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-3>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 3) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 3) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-4>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 4) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 4) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-5>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 5) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 5) * calc(1 - var(--tw-space-y-reverse)))}.gap-x-2{column-gap:calc(var(--spacing) * 2)}.gap-x-3{column-gap:calc(var(--spacing) * 3)}.gap-x-4{column-gap:calc(var(--spacing) * 4)}.gap-x-6{column-gap:calc(var(--spacing) * 6)}:where(.-space-x-2>:not(:last-child)){--tw-space-x-reverse:0;margin-inline-start:calc(calc(var(--spacing) * -2) * var(--tw-space-x-reverse));margin-inline-end:calc(calc(var(--spacing) * -2) * calc(1 - var(--tw-space-x-reverse)))}.gap-y-0\\.5{row-gap:calc(var(--spacing) * .5)}.gap-y-2{row-gap:calc(var(--spacing) * 2)}.gap-y-3{row-gap:calc(var(--spacing) * 3)}.self-end{align-self:flex-end}.self-start{align-self:flex-start}.truncate{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.overscroll-contain{overscroll-behavior:contain}.overscroll-x-contain{overscroll-behavior-x:contain}.rounded{border-radius:.25rem}.rounded-2xl{border-radius:var(--radius-2xl)}.rounded-3xl{border-radius:var(--radius-3xl)}.rounded-\\[1\\.85rem\\]{border-radius:1.85rem}.rounded-\\[2\\.5rem\\]{border-radius:2.5rem}.rounded-\\[2\\.15rem\\]{border-radius:2.15rem}.rounded-\\[2rem\\]{border-radius:2rem}.rounded-\\[10px\\]{border-radius:10px}.rounded-\\[14px\\]{border-radius:14px}.rounded-\\[24px\\]{border-radius:24px}.rounded-\\[26px\\]{border-radius:26px}.rounded-full{border-radius:2147483647px}.rounded-lg{border-radius:var(--radius-lg)}.rounded-sm{border-radius:var(--radius-sm)}.rounded-xl{border-radius:var(--radius-xl)}.rounded-br-md{border-bottom-right-radius:var(--radius-md)}.rounded-bl-md{border-bottom-left-radius:var(--radius-md)}.border{border-style:var(--tw-border-style);border-width:1px}.border-0{border-style:var(--tw-border-style);border-width:0}.border-1{border-style:var(--tw-border-style);border-width:1px}.border-2{border-style:var(--tw-border-style);border-width:2px}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-t-2{border-top-style:var(--tw-border-style);border-top-width:2px}.border-r-2{border-right-style:var(--tw-border-style);border-right-width:2px}.border-b-2{border-bottom-style:var(--tw-border-style);border-bottom-width:2px}.border-l-2{border-left-style:var(--tw-border-style);border-left-width:2px}.border-dashed{--tw-border-style:dashed;border-style:dashed}.border-\\[color\\:var\\(--st-err\\)\\]\\/50{border-color:var(--st-err)}@supports (color:color-mix(in lab, red, red)){.border-\\[color\\:var\\(--st-err\\)\\]\\/50{border-color:color-mix(in oklab, var(--st-err) 50%, transparent)}}.border-\\[var\\(--st-line\\)\\]{border-color:var(--st-line)}.border-white{border-color:var(--color-white)}.border-white\\/10{border-color:#ffffff1a}@supports (color:color-mix(in lab, red, red)){.border-white\\/10{border-color:color-mix(in oklab, var(--color-white) 10%, transparent)}}.border-white\\/60{border-color:#fff9}@supports (color:color-mix(in lab, red, red)){.border-white\\/60{border-color:color-mix(in oklab, var(--color-white) 60%, transparent)}}.border-white\\/70{border-color:#ffffffb3}@supports (color:color-mix(in lab, red, red)){.border-white\\/70{border-color:color-mix(in oklab, var(--color-white) 70%, transparent)}}.bg-\\[\\#17171a\\]{background-color:#17171a}.bg-\\[color-mix\\(in_srgb\\,var\\(--login-on-pc\\)_13\\%\\,transparent\\)\\]{background-color:var(--login-on-pc)}@supports (color:color-mix(in lab, red, red)){.bg-\\[color-mix\\(in_srgb\\,var\\(--login-on-pc\\)_13\\%\\,transparent\\)\\]{background-color:color-mix(in srgb,var(--login-on-pc) 13%,transparent)}}.bg-\\[color-mix\\(in_srgb\\,var\\(--st-err\\)_13\\%\\,transparent\\)\\]{background-color:var(--st-err)}@supports (color:color-mix(in lab, red, red)){.bg-\\[color-mix\\(in_srgb\\,var\\(--st-err\\)_13\\%\\,transparent\\)\\]{background-color:color-mix(in srgb,var(--st-err) 13%,transparent)}}.bg-\\[color-mix\\(in_srgb\\,var\\(--st-err\\)_14\\%\\,transparent\\)\\]{background-color:var(--st-err)}@supports (color:color-mix(in lab, red, red)){.bg-\\[color-mix\\(in_srgb\\,var\\(--st-err\\)_14\\%\\,transparent\\)\\]{background-color:color-mix(in srgb,var(--st-err) 14%,transparent)}}.bg-\\[color-mix\\(in_srgb\\,var\\(--st-warn\\)_14\\%\\,transparent\\)\\]{background-color:var(--st-warn)}@supports (color:color-mix(in lab, red, red)){.bg-\\[color-mix\\(in_srgb\\,var\\(--st-warn\\)_14\\%\\,transparent\\)\\]{background-color:color-mix(in srgb,var(--st-warn) 14%,transparent)}}.bg-\\[color-mix\\(in_srgb\\,var\\(--st-warn\\)_16\\%\\,transparent\\)\\]{background-color:var(--st-warn)}@supports (color:color-mix(in lab, red, red)){.bg-\\[color-mix\\(in_srgb\\,var\\(--st-warn\\)_16\\%\\,transparent\\)\\]{background-color:color-mix(in srgb,var(--st-warn) 16%,transparent)}}.bg-\\[color-mix\\(in_srgb\\,var\\(--st-win\\)_72\\%\\,transparent\\)\\]{background-color:var(--st-win)}@supports (color:color-mix(in lab, red, red)){.bg-\\[color-mix\\(in_srgb\\,var\\(--st-win\\)_72\\%\\,transparent\\)\\]{background-color:color-mix(in srgb,var(--st-win) 72%,transparent)}}.bg-\\[rgba\\(18\\,18\\,20\\,0\\.74\\)\\]{background-color:#121214bd}.bg-\\[var\\(--login-pc\\)\\]{background-color:var(--login-pc)}.bg-\\[var\\(--st-accent\\)\\]{background-color:var(--st-accent)}.bg-\\[var\\(--st-card\\)\\]{background-color:var(--st-card)}.bg-\\[var\\(--st-fill\\)\\]{background-color:var(--st-fill)}.bg-\\[var\\(--st-fill2\\)\\]{background-color:var(--st-fill2)}.bg-\\[var\\(--st-line2\\)\\]{background-color:var(--st-line2)}.bg-\\[var\\(--st-menu\\)\\]{background-color:var(--st-menu)}.bg-\\[var\\(--st-ok\\)\\]{background-color:var(--st-ok)}.bg-\\[var\\(--st-pv\\)\\]{background-color:var(--st-pv)}.bg-\\[var\\(--st-side\\)\\]{background-color:var(--st-side)}.bg-\\[var\\(--st-t2\\)\\]{background-color:var(--st-t2)}.bg-\\[var\\(--st-warn\\)\\]{background-color:var(--st-warn)}.bg-\\[var\\(--st-win\\)\\]{background-color:var(--st-win)}.bg-black{background-color:var(--color-black)}.bg-black\\/15{background-color:#00000026}@supports (color:color-mix(in lab, red, red)){.bg-black\\/15{background-color:color-mix(in oklab, var(--color-black) 15%, transparent)}}.bg-black\\/20{background-color:#0003}@supports (color:color-mix(in lab, red, red)){.bg-black\\/20{background-color:color-mix(in oklab, var(--color-black) 20%, transparent)}}.bg-black\\/45{background-color:#00000073}@supports (color:color-mix(in lab, red, red)){.bg-black\\/45{background-color:color-mix(in oklab, var(--color-black) 45%, transparent)}}.bg-black\\/50{background-color:#00000080}@supports (color:color-mix(in lab, red, red)){.bg-black\\/50{background-color:color-mix(in oklab, var(--color-black) 50%, transparent)}}.bg-transparent{background-color:#0000}.bg-white{background-color:var(--color-white)}.bg-white\\/10{background-color:#ffffff1a}@supports (color:color-mix(in lab, red, red)){.bg-white\\/10{background-color:color-mix(in oklab, var(--color-white) 10%, transparent)}}.bg-white\\/15{background-color:#ffffff26}@supports (color:color-mix(in lab, red, red)){.bg-white\\/15{background-color:color-mix(in oklab, var(--color-white) 15%, transparent)}}.bg-white\\/75{background-color:#ffffffbf}@supports (color:color-mix(in lab, red, red)){.bg-white\\/75{background-color:color-mix(in oklab, var(--color-white) 75%, transparent)}}.bg-white\\/80{background-color:#fffc}@supports (color:color-mix(in lab, red, red)){.bg-white\\/80{background-color:color-mix(in oklab, var(--color-white) 80%, transparent)}}.bg-zinc-900{background-color:var(--color-zinc-900)}.bg-zinc-900\\/95{background-color:#18181bf2}@supports (color:color-mix(in lab, red, red)){.bg-zinc-900\\/95{background-color:color-mix(in oklab, var(--color-zinc-900) 95%, transparent)}}.bg-\\[radial-gradient\\(ellipse_at_center\\,transparent_0\\%\\,\\#000_100\\%\\)\\]{background-image:radial-gradient(#0000 0%,#000 100%)}.bg-center{background-position:50%}.object-contain{object-fit:contain}.object-cover{object-fit:cover}.p-0{padding:0}.p-0\\.5{padding:calc(var(--spacing) * .5)}.p-1{padding:var(--spacing)}.p-1\\.5{padding:calc(var(--spacing) * 1.5)}.p-2{padding:calc(var(--spacing) * 2)}.p-3{padding:calc(var(--spacing) * 3)}.p-4{padding:calc(var(--spacing) * 4)}.p-8{padding:calc(var(--spacing) * 8)}.px-0\\.5{padding-inline:calc(var(--spacing) * .5)}.px-1{padding-inline:var(--spacing)}.px-1\\.5{padding-inline:calc(var(--spacing) * 1.5)}.px-2{padding-inline:calc(var(--spacing) * 2)}.px-2\\.5{padding-inline:calc(var(--spacing) * 2.5)}.px-3{padding-inline:calc(var(--spacing) * 3)}.px-4{padding-inline:calc(var(--spacing) * 4)}.px-5{padding-inline:calc(var(--spacing) * 5)}.px-6{padding-inline:calc(var(--spacing) * 6)}.px-10{padding-inline:calc(var(--spacing) * 10)}.px-12{padding-inline:calc(var(--spacing) * 12)}.py-0{padding-block:0}.py-0\\.5{padding-block:calc(var(--spacing) * .5)}.py-1{padding-block:var(--spacing)}.py-1\\.5{padding-block:calc(var(--spacing) * 1.5)}.py-2{padding-block:calc(var(--spacing) * 2)}.py-2\\.5{padding-block:calc(var(--spacing) * 2.5)}.py-3{padding-block:calc(var(--spacing) * 3)}.py-3\\.5{padding-block:calc(var(--spacing) * 3.5)}.py-5{padding-block:calc(var(--spacing) * 5)}.py-6{padding-block:calc(var(--spacing) * 6)}.py-14{padding-block:calc(var(--spacing) * 14)}.pt-1{padding-top:var(--spacing)}.pt-2{padding-top:calc(var(--spacing) * 2)}.pt-3{padding-top:calc(var(--spacing) * 3)}.pt-4{padding-top:calc(var(--spacing) * 4)}.pt-5{padding-top:calc(var(--spacing) * 5)}.pt-12{padding-top:calc(var(--spacing) * 12)}.pt-\\[70px\\]{padding-top:70px}.pr-1{padding-right:var(--spacing)}.pr-2{padding-right:calc(var(--spacing) * 2)}.pr-3{padding-right:calc(var(--spacing) * 3)}.pr-5{padding-right:calc(var(--spacing) * 5)}.pr-\\[22px\\]{padding-right:22px}.pb-1{padding-bottom:var(--spacing)}.pb-2\\.5{padding-bottom:calc(var(--spacing) * 2.5)}.pb-3{padding-bottom:calc(var(--spacing) * 3)}.pb-4{padding-bottom:calc(var(--spacing) * 4)}.pb-5{padding-bottom:calc(var(--spacing) * 5)}.pb-16{padding-bottom:calc(var(--spacing) * 16)}.pb-36{padding-bottom:calc(var(--spacing) * 36)}.pl-1{padding-left:var(--spacing)}.pl-2\\.5{padding-left:calc(var(--spacing) * 2.5)}.pl-4{padding-left:calc(var(--spacing) * 4)}.pl-5{padding-left:calc(var(--spacing) * 5)}.text-center{text-align:center}.text-left{text-align:left}.text-right{text-align:right}.font-mono{font-family:var(--font-mono)}.font-sans{font-family:var(--font-sans)}.text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}.text-3xl{font-size:var(--text-3xl);line-height:var(--tw-leading,var(--text-3xl--line-height))}.text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}.text-xs{font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}.text-\\[2\\.5rem\\]{font-size:2.5rem}.text-\\[11\\.5px\\]{font-size:11.5px}.text-\\[11px\\]{font-size:11px}.text-\\[12\\.5px\\]{font-size:12.5px}.text-\\[12px\\]{font-size:12px}.text-\\[13px\\]{font-size:13px}.text-\\[15px\\]{font-size:15px}.text-\\[17px\\]{font-size:17px}.text-\\[28px\\]{font-size:28px}.text-\\[196px\\]{font-size:196px}.leading-4{--tw-leading:calc(var(--spacing) * 4);line-height:calc(var(--spacing) * 4)}.leading-5{--tw-leading:calc(var(--spacing) * 5);line-height:calc(var(--spacing) * 5)}.leading-6{--tw-leading:calc(var(--spacing) * 6);line-height:calc(var(--spacing) * 6)}.leading-7{--tw-leading:calc(var(--spacing) * 7);line-height:calc(var(--spacing) * 7)}.leading-9{--tw-leading:calc(var(--spacing) * 9);line-height:calc(var(--spacing) * 9)}.leading-\\[1\\.06\\]{--tw-leading:1.06;line-height:1.06}.leading-\\[18px\\]{--tw-leading:18px;line-height:18px}.leading-\\[22px\\]{--tw-leading:22px;line-height:22px}.leading-none{--tw-leading:1;line-height:1}.leading-relaxed{--tw-leading:var(--leading-relaxed);line-height:var(--leading-relaxed)}.leading-snug{--tw-leading:var(--leading-snug);line-height:var(--leading-snug)}.leading-tight{--tw-leading:var(--leading-tight);line-height:var(--leading-tight)}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.font-extrabold{--tw-font-weight:var(--font-weight-extrabold);font-weight:var(--font-weight-extrabold)}.font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.font-normal{--tw-font-weight:var(--font-weight-normal);font-weight:var(--font-weight-normal)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.tracking-\\[-0\\.01em\\]{--tw-tracking:-.01em;letter-spacing:-.01em}.tracking-\\[0\\.02em\\]{--tw-tracking:.02em;letter-spacing:.02em}.tracking-wide{--tw-tracking:var(--tracking-wide);letter-spacing:var(--tracking-wide)}.\\[text-wrap\\:balance\\]{text-wrap:balance}.\\[overflow-wrap\\:anywhere\\]{overflow-wrap:anywhere}.break-words{overflow-wrap:break-word}.break-all{word-break:break-all}.whitespace-nowrap{white-space:nowrap}.whitespace-pre{white-space:pre}.whitespace-pre-line{white-space:pre-line}.whitespace-pre-wrap{white-space:pre-wrap}.text-\\[color\\:var\\(--login-on-pc\\)\\]{color:var(--login-on-pc)}.text-\\[color\\:var\\(--st-accent\\)\\]{color:var(--st-accent)}.text-\\[color\\:var\\(--st-err\\)\\]{color:var(--st-err)}.text-\\[color\\:var\\(--st-on-accent\\)\\]{color:var(--st-on-accent)}.text-\\[color\\:var\\(--st-t1\\)\\]{color:var(--st-t1)}.text-\\[color\\:var\\(--st-t2\\)\\]{color:var(--st-t2)}.text-\\[color\\:var\\(--st-t3\\)\\]{color:var(--st-t3)}.text-\\[color\\:var\\(--st-warn\\)\\]{color:var(--st-warn)}.text-white{color:var(--color-white)}.text-white\\/60{color:#fff9}@supports (color:color-mix(in lab, red, red)){.text-white\\/60{color:color-mix(in oklab, var(--color-white) 60%, transparent)}}.capitalize{text-transform:capitalize}.lowercase{text-transform:lowercase}.uppercase{text-transform:uppercase}.italic{font-style:italic}.not-italic{font-style:normal}.ordinal{--tw-ordinal:ordinal;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}.underline{text-decoration-line:underline}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.opacity-0{opacity:0}.opacity-10{opacity:.1}.opacity-30{opacity:.3}.opacity-40{opacity:.4}.opacity-50{opacity:.5}.opacity-60{opacity:.6}.opacity-70{opacity:.7}.opacity-80{opacity:.8}.opacity-100{opacity:1}.opacity-\\[0\\.42\\]{opacity:.42}.opacity-\\[0\\.62\\]{opacity:.62}.opacity-\\[0\\.65\\]{opacity:.65}.mix-blend-multiply{mix-blend-mode:multiply}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow\\!{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a)!important;box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)!important}.shadow-2xl{--tw-shadow:0 25px 50px -12px var(--tw-shadow-color,#00000040);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0_0_0_1\\.5px_\\#fff\\]{--tw-shadow:0 0 0 1.5px var(--tw-shadow-color,#fff);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0_0_0_1px_var\\(--st-line\\)\\]{--tw-shadow:0 0 0 1px var(--tw-shadow-color,var(--st-line));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0_0_0_2px_var\\(--st-accent\\)\\]{--tw-shadow:0 0 0 2px var(--tw-shadow-color,var(--st-accent));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0_0_0_3px_var\\(--login-pc\\)\\]{--tw-shadow:0 0 0 3px var(--tw-shadow-color,var(--login-pc));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0_12px_40px_rgba\\(0\\,0\\,0\\,0\\.45\\)\\]{--tw-shadow:0 12px 40px var(--tw-shadow-color,#00000073);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0_24px_60px_rgba\\(0\\,0\\,0\\,0\\.35\\)\\,0_0_0_1px_var\\(--st-line2\\)\\]{--tw-shadow:0 24px 60px var(--tw-shadow-color,#00000059), 0 0 0 1px var(--tw-shadow-color,var(--st-line2));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[inset_-1px_0_0_var\\(--st-line\\)\\]{--tw-shadow:inset -1px 0 0 var(--tw-shadow-color,var(--st-line));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[inset_0_0_0_1\\.5px_var\\(--st-accent\\)\\]{--tw-shadow:inset 0 0 0 1.5px var(--tw-shadow-color,var(--st-accent));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[inset_0_0_0_1\\.5px_var\\(--st-line2\\)\\]{--tw-shadow:inset 0 0 0 1.5px var(--tw-shadow-color,var(--st-line2));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[inset_0_0_0_1\\.5px_var\\(--st-t3\\)\\]{--tw-shadow:inset 0 0 0 1.5px var(--tw-shadow-color,var(--st-t3));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[inset_0_0_0_1px_rgba\\(255\\,255\\,255\\,0\\.12\\)\\,inset_0_1px_0_rgba\\(255\\,255\\,255\\,0\\.2\\)\\]{--tw-shadow:inset 0 0 0 1px var(--tw-shadow-color,#ffffff1f), inset 0 1px 0 var(--tw-shadow-color,#fff3);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[inset_0_0_0_1px_var\\(--st-line2\\)\\]{--tw-shadow:inset 0 0 0 1px var(--tw-shadow-color,var(--st-line2));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[inset_0_0_0_5px_var\\(--st-accent\\)\\]{--tw-shadow:inset 0 0 0 5px var(--tw-shadow-color,var(--st-accent));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-lg{--tw-shadow:0 10px 15px -3px var(--tw-shadow-color,#0000001a), 0 4px 6px -4px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-md{--tw-shadow:0 4px 6px -1px var(--tw-shadow-color,#0000001a), 0 2px 4px -2px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.ring{--tw-ring-shadow:var(--tw-ring-inset, ) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.outline{outline-style:var(--tw-outline-style);outline-width:1px}.blur{--tw-blur:blur(8px);filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.blur-2xl{--tw-blur:blur(var(--blur-2xl));filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.blur-\\[1px\\]{--tw-blur:blur(1px);filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.drop-shadow{--tw-drop-shadow-size:drop-shadow(0 1px 2px var(--tw-drop-shadow-color,#0000001a)) drop-shadow(0 1px 1px var(--tw-drop-shadow-color,#0000000f));--tw-drop-shadow:drop-shadow(0 1px 2px #0000001a) drop-shadow(0 1px 1px #0000000f);filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.drop-shadow-md{--tw-drop-shadow-size:drop-shadow(0 3px 3px var(--tw-drop-shadow-color,#0000001f));--tw-drop-shadow:drop-shadow(var(--drop-shadow-md));filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.drop-shadow-sm{--tw-drop-shadow-size:drop-shadow(0 1px 2px var(--tw-drop-shadow-color,#00000026));--tw-drop-shadow:drop-shadow(var(--drop-shadow-sm));filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.grayscale{--tw-grayscale:grayscale(100%);filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.invert{--tw-invert:invert(100%);filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.filter{filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )}.filter\\!{filter:var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, )!important}.backdrop-blur-md{--tw-backdrop-blur:blur(var(--blur-md));-webkit-backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, )}.backdrop-blur-sm{--tw-backdrop-blur:blur(var(--blur-sm));-webkit-backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, )}.backdrop-blur-xl{--tw-backdrop-blur:blur(var(--blur-xl));-webkit-backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, )}.backdrop-filter{-webkit-backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, );backdrop-filter:var(--tw-backdrop-blur, ) var(--tw-backdrop-brightness, ) var(--tw-backdrop-contrast, ) var(--tw-backdrop-grayscale, ) var(--tw-backdrop-hue-rotate, ) var(--tw-backdrop-invert, ) var(--tw-backdrop-opacity, ) var(--tw-backdrop-saturate, ) var(--tw-backdrop-sepia, )}.\\!transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events!important;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function))!important;transition-duration:var(--tw-duration,var(--default-transition-duration))!important}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition\\!{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events!important;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function))!important;transition-duration:var(--tw-duration,var(--default-transition-duration))!important}.transition-\\[box-shadow\\,background-color\\,border-color\\]{transition-property:box-shadow,background-color,border-color;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[box-shadow\\,background-color\\]{transition-property:box-shadow,background-color;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[color\\,background-color\\,border-color\\,opacity\\]{transition-property:color,background-color,border-color,opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[max-width\\,opacity\\,padding\\]{transition-property:max-width,opacity,padding;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[opacity\\,transform\\]{transition-property:opacity,transform;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[transform\\,width\\,opacity\\]{transition-property:transform,width,opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[width\\]{transition-property:width;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-all{transition-property:all;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-opacity{transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-shadow{transition-property:box-shadow;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-transform{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.duration-200{--tw-duration:.2s;transition-duration:.2s}.duration-300{--tw-duration:.3s;transition-duration:.3s}.duration-700{--tw-duration:.7s;transition-duration:.7s}.duration-1000{--tw-duration:1s;transition-duration:1s}.ease-in{--tw-ease:var(--ease-in);transition-timing-function:var(--ease-in)}.ease-in-out{--tw-ease:var(--ease-in-out);transition-timing-function:var(--ease-in-out)}.ease-linear{--tw-ease:linear;transition-timing-function:linear}.ease-out{--tw-ease:var(--ease-out);transition-timing-function:var(--ease-out)}.will-change-transform{will-change:transform}.outline-none{--tw-outline-style:none;outline-style:none}.select-all{-webkit-user-select:all;user-select:all}.select-none{-webkit-user-select:none;user-select:none}.select-text{-webkit-user-select:text;user-select:text}.\\[awlrc\\:\\.\\.\\.\\]{awlrc:...}.\\[language\\:\\.\\.\\.\\]{language:...}.\\[mm\\:ss\\.ms\\]{mm:ss.ms}.\\[mm\\:ss\\.xx\\]{mm:ss.xx}.\\[mm\\:ss\\.xxx\\]{mm:ss.xxx}.\\[re\\:Folia\\]{re:Folia}.\\[ti\\:Demo\\]{ti:Demo}@media (hover:hover){:is(:where(.group):hover .group-hover\\:scale-125){--tw-scale-x:125%;--tw-scale-y:125%;--tw-scale-z:125%;scale:var(--tw-scale-x) var(--tw-scale-y)}:is(:where(.group\\/monet-cover):hover .group-hover\\/monet-cover\\:opacity-100),:is(:where(.group\\/monet-description):hover .group-hover\\/monet-description\\:opacity-100){opacity:1}}.placeholder\\:text-\\[color\\:var\\(--st-t3\\)\\]::placeholder{color:var(--st-t3)}.before\\:absolute:before{content:var(--tw-content);position:absolute}.before\\:-inset-x-6:before{content:var(--tw-content);inset-inline:calc(var(--spacing) * -6)}.before\\:top-0:before{content:var(--tw-content);top:0}.before\\:-bottom-6:before{content:var(--tw-content);bottom:calc(var(--spacing) * -6)}.before\\:content-\\[\\'\\'\\]:before{--tw-content:"";content:var(--tw-content)}.first\\:border-t-0:first-child{border-top-style:var(--tw-border-style);border-top-width:0}.empty\\:hidden:empty{display:none}.focus-within\\:shadow-\\[inset_0_0_0_1\\.5px_var\\(--st-line2\\)\\]:focus-within{--tw-shadow:inset 0 0 0 1.5px var(--tw-shadow-color,var(--st-line2));box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}@media (hover:hover){.hover\\:scale-y-105:hover{--tw-scale-y:105%;scale:var(--tw-scale-x) var(--tw-scale-y)}.hover\\:bg-\\[var\\(--st-fill\\)\\]:hover{background-color:var(--st-fill)}.hover\\:bg-black\\/65:hover{background-color:#000000a6}@supports (color:color-mix(in lab, red, red)){.hover\\:bg-black\\/65:hover{background-color:color-mix(in oklab, var(--color-black) 65%, transparent)}}.hover\\:bg-black\\/70:hover{background-color:#000000b3}@supports (color:color-mix(in lab, red, red)){.hover\\:bg-black\\/70:hover{background-color:color-mix(in oklab, var(--color-black) 70%, transparent)}}.hover\\:bg-black\\/\\[0\\.06\\]:hover{background-color:#0000000f}@supports (color:color-mix(in lab, red, red)){.hover\\:bg-black\\/\\[0\\.06\\]:hover{background-color:color-mix(in oklab, var(--color-black) 6%, transparent)}}.hover\\:bg-white:hover{background-color:var(--color-white)}.hover\\:bg-white\\/10:hover{background-color:#ffffff1a}@supports (color:color-mix(in lab, red, red)){.hover\\:bg-white\\/10:hover{background-color:color-mix(in oklab, var(--color-white) 10%, transparent)}}.hover\\:text-\\[color\\:var\\(--st-t1\\)\\]:hover{color:var(--st-t1)}.hover\\:opacity-90:hover{opacity:.9}}.focus-visible\\:opacity-100:focus-visible{opacity:1}.active\\:scale-95:active{--tw-scale-x:95%;--tw-scale-y:95%;--tw-scale-z:95%;scale:var(--tw-scale-x) var(--tw-scale-y)}.active\\:scale-y-95:active{--tw-scale-y:95%;scale:var(--tw-scale-x) var(--tw-scale-y)}.active\\:scale-\\[0\\.98\\]:active{scale:.98}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-35:disabled{opacity:.35}@media (hover:hover){.disabled\\:hover\\:bg-transparent:disabled:hover{background-color:#0000}}@media (prefers-reduced-motion:reduce){.motion-reduce\\:transition-none{transition-property:none}}@media (min-width:40rem){.sm\\:w-\\[68\\%\\]{width:68%}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:gap-y-4{row-gap:calc(var(--spacing) * 4)}.sm\\:p-6{padding:calc(var(--spacing) * 6)}.sm\\:px-6{padding-inline:calc(var(--spacing) * 6)}.sm\\:px-8{padding-inline:calc(var(--spacing) * 8)}.sm\\:py-6{padding-block:calc(var(--spacing) * 6)}.sm\\:pr-4{padding-right:calc(var(--spacing) * 4)}.sm\\:pr-8{padding-right:calc(var(--spacing) * 8)}.sm\\:pl-8{padding-left:calc(var(--spacing) * 8)}}@media (min-width:48rem){.md\\:right-6{right:calc(var(--spacing) * 6)}.md\\:bottom-6{bottom:calc(var(--spacing) * 6)}.md\\:block{display:block}.md\\:flex{display:flex}.md\\:inline-flex{display:inline-flex}.md\\:p-1\\.5{padding:calc(var(--spacing) * 1.5)}}@media (min-width:64rem){.lg\\:w-\\[60\\%\\]{width:60%}.lg\\:justify-end{justify-content:flex-end}.lg\\:justify-start{justify-content:flex-start}.lg\\:px-14{padding-inline:calc(var(--spacing) * 14)}.lg\\:py-8{padding-block:calc(var(--spacing) * 8)}.lg\\:pr-10{padding-right:calc(var(--spacing) * 10)}.lg\\:pl-10{padding-left:calc(var(--spacing) * 10)}}@media (min-width:80rem){.xl\\:pr-12{padding-right:calc(var(--spacing) * 12)}.xl\\:pl-12{padding-left:calc(var(--spacing) * 12)}}@media (min-width:96rem){.\\32 xl\\:px-20{padding-inline:calc(var(--spacing) * 20)}}.\\[\\&\\:\\:-moz-range-thumb\\]\\:h-3\\.5::-moz-range-thumb{height:calc(var(--spacing) * 3.5)}.\\[\\&\\:\\:-moz-range-thumb\\]\\:w-3\\.5::-moz-range-thumb{width:calc(var(--spacing) * 3.5)}.\\[\\&\\:\\:-moz-range-thumb\\]\\:rounded-full::-moz-range-thumb{border-radius:2147483647px}.\\[\\&\\:\\:-moz-range-thumb\\]\\:border-0::-moz-range-thumb{border-style:var(--tw-border-style);border-width:0}.\\[\\&\\:\\:-moz-range-thumb\\]\\:bg-white::-moz-range-thumb{background-color:var(--color-white)}.\\[\\&\\:\\:-moz-range-thumb\\]\\:bg-zinc-700::-moz-range-thumb{background-color:var(--color-zinc-700)}.\\[\\&\\:\\:-moz-range-thumb\\]\\:transition-transform::-moz-range-thumb{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.\\[\\&\\:\\:-webkit-slider-thumb\\]\\:h-3\\.5::-webkit-slider-thumb{height:calc(var(--spacing) * 3.5)}.\\[\\&\\:\\:-webkit-slider-thumb\\]\\:w-3\\.5::-webkit-slider-thumb{width:calc(var(--spacing) * 3.5)}.\\[\\&\\:\\:-webkit-slider-thumb\\]\\:appearance-none::-webkit-slider-thumb{appearance:none}.\\[\\&\\:\\:-webkit-slider-thumb\\]\\:rounded-full::-webkit-slider-thumb{border-radius:2147483647px}.\\[\\&\\:\\:-webkit-slider-thumb\\]\\:bg-white::-webkit-slider-thumb{background-color:var(--color-white)}.\\[\\&\\:\\:-webkit-slider-thumb\\]\\:bg-zinc-700::-webkit-slider-thumb{background-color:var(--color-zinc-700)}.\\[\\&\\:\\:-webkit-slider-thumb\\]\\:transition-transform::-webkit-slider-thumb{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}@media (hover:hover){.\\[\\&\\:\\:-webkit-slider-thumb\\]\\:hover\\:scale-125::-webkit-slider-thumb:hover{--tw-scale-x:125%;--tw-scale-y:125%;--tw-scale-z:125%;scale:var(--tw-scale-x) var(--tw-scale-y)}}.\\[\\&\\>input\\]\\:w-full>input{width:100%}@media (hover:none){.\\[\\@media\\(hover\\:none\\)\\]\\:opacity-100{opacity:1}}}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}@property --tw-rotate-x{syntax:"*";inherits:false}@property --tw-rotate-y{syntax:"*";inherits:false}@property --tw-rotate-z{syntax:"*";inherits:false}@property --tw-skew-x{syntax:"*";inherits:false}@property --tw-skew-y{syntax:"*";inherits:false}@property --tw-space-y-reverse{syntax:"*";inherits:false;initial-value:0}@property --tw-space-x-reverse{syntax:"*";inherits:false;initial-value:0}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-leading{syntax:"*";inherits:false}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-tracking{syntax:"*";inherits:false}@property --tw-ordinal{syntax:"*";inherits:false}@property --tw-slashed-zero{syntax:"*";inherits:false}@property --tw-numeric-figure{syntax:"*";inherits:false}@property --tw-numeric-spacing{syntax:"*";inherits:false}@property --tw-numeric-fraction{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-blur{syntax:"*";inherits:false}@property --tw-brightness{syntax:"*";inherits:false}@property --tw-contrast{syntax:"*";inherits:false}@property --tw-grayscale{syntax:"*";inherits:false}@property --tw-hue-rotate{syntax:"*";inherits:false}@property --tw-invert{syntax:"*";inherits:false}@property --tw-opacity{syntax:"*";inherits:false}@property --tw-saturate{syntax:"*";inherits:false}@property --tw-sepia{syntax:"*";inherits:false}@property --tw-drop-shadow{syntax:"*";inherits:false}@property --tw-drop-shadow-color{syntax:"*";inherits:false}@property --tw-drop-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:"*";inherits:false}@property --tw-backdrop-blur{syntax:"*";inherits:false}@property --tw-backdrop-brightness{syntax:"*";inherits:false}@property --tw-backdrop-contrast{syntax:"*";inherits:false}@property --tw-backdrop-grayscale{syntax:"*";inherits:false}@property --tw-backdrop-hue-rotate{syntax:"*";inherits:false}@property --tw-backdrop-invert{syntax:"*";inherits:false}@property --tw-backdrop-opacity{syntax:"*";inherits:false}@property --tw-backdrop-saturate{syntax:"*";inherits:false}@property --tw-backdrop-sepia{syntax:"*";inherits:false}@property --tw-duration{syntax:"*";inherits:false}@property --tw-ease{syntax:"*";inherits:false}@property --tw-scale-x{syntax:"*";inherits:false;initial-value:1}@property --tw-scale-y{syntax:"*";inherits:false;initial-value:1}@property --tw-scale-z{syntax:"*";inherits:false;initial-value:1}@property --tw-content{syntax:"*";inherits:false;initial-value:""}@keyframes spin{to{transform:rotate(360deg)}}@keyframes pulse{50%{opacity:.5}}`;

  // src/folia-build/login-panel-entry.tsx
  var css = String(login_tailwind_default || "") + "\n" + String(login_default || "") + `
.mp-folia-login-panel {
  display: flex; align-items: stretch; width: min(760px, 94vw); height: min(540px, 72vh);
  overflow: hidden; border-radius: 16px; color: var(--dsw-alias-label-primary, #f4f4f5);
  --st-t1: var(--dsw-alias-label-primary, #f4f4f5);
  --st-t2: var(--dsw-alias-label-secondary, #c8c9cc);
  --st-t3: var(--dsw-alias-label-tertiary, #9aa0a6);
  --st-line: var(--dsw-alias-border-l1, rgba(255,255,255,.10));
  --st-line2: var(--dsw-alias-border-l2, rgba(255,255,255,.16));
  --st-fill: var(--dsw-alias-interactive-bg-hover, rgba(255,255,255,.06));
  --st-fill2: var(--dsw-alias-interactive-bg-active, rgba(255,255,255,.10));
  --st-ok: var(--dsw-alias-state-success-primary, #4ade80);
  --st-warn: var(--dsw-alias-state-warning-primary, #fbbf24);
  --st-err: var(--dsw-alias-state-error-primary, #f87171);
  --st-dur-move: 160ms; --st-dur-unfold: 180ms; --st-dur-show: 220ms;
  --st-ease-out: cubic-bezier(.2,.8,.2,1); --st-ease-standard: cubic-bezier(.4,0,.2,1);
  --login-pc: var(--dsw-alias-state-business-primary, #7aaaff);
  --login-on-pc: #fff;
}
.mp-folia-login-panel > :first-child {
  width: 228px; flex: none; box-sizing: border-box; padding: 12px;
  border-right: .5px solid var(--dsw-alias-border-l1, rgba(255,255,255,.08));
  background: var(--dsw-alias-bg-layer-2, rgba(255,255,255,.03));
}
.mp-folia-login-main { flex: 1; min-width: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; padding: 20px 24px; box-sizing: border-box; overflow-y: auto; }
.mp-folia-login-panel .mp-folia-login-btn { height: 30px; padding: 0 12px; border-radius: 8px; border: .5px solid var(--dsw-alias-border-l2, rgba(255,255,255,.16)); background: transparent; color: inherit; font-size: 12px; }
.mp-folia-login-panel .mp-folia-login-btn.is-primary { background: var(--dsw-alias-brand-primary, #f4f4f5); color: var(--dsw-alias-label-primary-foreground, #1a1a1e); border-color: transparent; }
.mp-folia-login-panel .mp-folia-login-segmented { display: flex; gap: 4px; }
.mp-folia-login-panel .mp-folia-login-segment { height: 26px; padding: 0 10px; border-radius: 7px; border: 0; background: transparent; color: var(--st-t2); }
.mp-folia-login-panel .mp-folia-login-segment.is-on { background: var(--st-fill2); color: var(--st-t1); }
`;
  function LoginPanel(props) {
    const rows = Array.isArray(props.rows) ? props.rows : [];
    const providerId = props.providerId || null;
    const chosenRow = rows.find((row) => row.providerId === providerId) || null;
    const status = rowStatus(chosenRow);
    const scene = providerId === null ? "none" : loginScene({
      lead: props.lead || "sign-in",
      phase: props.phase || "code",
      inBrowser: false,
      failed: Boolean(props.failure),
      providerId,
      setup: false
    });
    const headline = props.headline || (props.failure ? props.failure.message : "") || (providerId ? chosenRow?.displayName || providerId : "");
    const actions = Array.isArray(props.actions) ? props.actions : [];
    return react_shim_default.createElement(
      "div",
      { className: "mp-folia-login-panel" },
      react_shim_default.createElement(PlatformColumn, {
        rows,
        chosenId: providerId,
        lie: props.narrow === true ? "row" : "column",
        onChoose: (row) => props.onChoose && props.onChoose(row.providerId)
      }),
      react_shim_default.createElement(
        "div",
        { className: "mp-folia-login-main" },
        react_shim_default.createElement(LoginTile, {
          scene,
          providerId,
          label: providerId || "",
          inBrowser: false,
          codeImage: props.codeImage || "",
          user: chosenRow?.user || null,
          failedKind: props.failure?.kind || null,
          onRefreshCode: props.onRefresh,
          refreshLabel: props.refreshLabel || "\u5237\u65B0\u4E8C\u7EF4\u7801",
          pendingText: props.pendingText || ""
        }),
        react_shim_default.createElement(LoginMessage_default, {
          sceneKey: providerId + ":" + scene + ":" + (props.failure?.message || ""),
          headline,
          note: props.note || "",
          quote: props.quote,
          actions,
          waitFor: null,
          details: props.details,
          steps: stepMarks(scene, false, false)
        })
      )
    );
  }
  return __toCommonJS(login_panel_entry_exports);
})();
