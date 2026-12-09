function __mpConsoleLogBundle() {
  var MPConsoleLog = (() => {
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
  
    // folia/src/utils/consoleLogBuffer.ts
    var consoleLogBuffer_exports = {};
    __export(consoleLogBuffer_exports, {
      clearConsoleLog: () => clearConsoleLog,
      formatConsoleLog: () => formatConsoleLog,
      getConsoleLogEntries: () => getConsoleLogEntries,
      installConsoleLogCapture: () => installConsoleLogCapture,
      isConsoleCaptureEnabled: () => isConsoleCaptureEnabled,
      recordMainProcessLines: () => recordMainProcessLines,
      setConsoleCaptureEnabled: () => setConsoleCaptureEnabled,
      setConsoleLogSink: () => setConsoleLogSink,
      subscribeToConsoleLog: () => subscribeToConsoleLog
    });
    var readScope = (text) => /^\[([^\]\s]{1,40})\]/.exec(text)?.[1] ?? null;
    var LIMIT = 1e3;
    var entries = [];
    var nextId = 0;
    var listeners = /* @__PURE__ */ new Set();
    var format = (value) => {
      if (typeof value === "string") return value;
      if (value instanceof Error) return value.stack ?? `${value.name}: ${value.message}`;
      try {
        const seen = /* @__PURE__ */ new WeakSet();
        return JSON.stringify(value, (_key, item) => {
          if (typeof item !== "object" || item === null) return item;
          if (item instanceof Error) return `${item.name}: ${item.message}`;
          if (seen.has(item)) return "[circular]";
          seen.add(item);
          return item;
        }) ?? String(value);
      } catch {
        return String(value);
      }
    };
    var CAPTURE_KEY = "console_log_capture";
    var capturing = (() => {
      if (typeof window === "undefined") return true;
      try {
        return localStorage.getItem(CAPTURE_KEY) !== "off";
      } catch {
        return true;
      }
    })();
    var isConsoleCaptureEnabled = () => capturing;
    var setConsoleCaptureEnabled = (enabled) => {
      capturing = enabled;
      try {
        localStorage.setItem(CAPTURE_KEY, enabled ? "on" : "off");
      } catch {
      }
      if (!enabled) clearConsoleLog();
      listeners.forEach((listener) => listener());
    };
    var sink = null;
    var setConsoleLogSink = (next) => {
      sink = next;
    };
    var push = (level, args) => {
      if (!capturing) return;
      const text = args.map(format).join(" ");
      entries = entries.concat({
        id: nextId += 1,
        at: Date.now(),
        level,
        text,
        scope: readScope(text)
      });
      if (entries.length > LIMIT) entries = entries.slice(entries.length - LIMIT);
      if (sink) {
        try {
          sink(entries[entries.length - 1]);
        } catch {
        }
      }
      listeners.forEach((listener) => listener());
    };
    var recordMainProcessLines = (lines) => {
      if (!capturing || !lines.length) return;
      entries = entries.concat(lines.map(({ at, level, text }) => ({ id: nextId += 1, at, level, text, scope: readScope(text) }))).sort((a, b) => a.at - b.at);
      if (entries.length > LIMIT) entries = entries.slice(entries.length - LIMIT);
      listeners.forEach((listener) => listener());
    };
    var getConsoleLogEntries = () => entries;
    var subscribeToConsoleLog = (listener) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    };
    var clearConsoleLog = () => {
      entries = [];
      listeners.forEach((listener) => listener());
    };
    var formatConsoleLog = (list = entries) => list.map((entry) => `${new Date(entry.at).toLocaleTimeString()} [${entry.level}] ${entry.text}`).join("\n");
    var installed = false;
    var installConsoleLogCapture = () => {
      if (installed) return;
      installed = true;
      ["log", "info", "warn", "error", "debug"].forEach((level) => {
        const original = console[level].bind(console);
        console[level] = (...args) => {
          push(level, args);
          original(...args);
        };
      });
      window.addEventListener("error", (event) => push("error", [event.error ?? event.message]));
      window.addEventListener("unhandledrejection", (event) => push("error", ["Unhandled rejection:", event.reason]));
    };
    return __toCommonJS(consoleLogBuffer_exports);
  })();
  
  return typeof MPConsoleLog === "undefined" ? null : MPConsoleLog
}
