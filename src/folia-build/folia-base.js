/**
 * Tailwind preflight, scoped to the ported Folia subtree.
 *
 * Folia's app runs `@import "tailwindcss"`, which resets every element it renders:
 * border-box sizing, zero margins/padding, zero-width solid borders, block-level media,
 * form controls that inherit the theme font, and so on. The DSH page has no such
 * reset, so ported components silently laid themselves out against the UA defaults
 * (a bubble's explicit height absorbed its padding twice, and `.border` drew nothing
 * because the UA border style is `none`).
 *
 * The rules are scoped to `.mp-folia-visualizer` — the class every Folia lyric style
 * mounts through — so the panel's own UI keeps the host defaults it was built for.
 * Keep this list in step with Tailwind's preflight; the guard script
 * (scripts/check-folia-base.mjs) fails when a style depends on a reset that is gone.
 */

var FOLIA_BASE_CSS = [
  // Folia's app declares these two weights of its serif lyric font in src/index.css and
  // loads them from the same CDN. The @font-face rules cannot be scoped and the family
  // name is Folia's own, so they are reproduced verbatim: a serif theme must pick the
  // same glyphs here as it does upstream (and, when the CDN is unreachable, fall back
  // the same way Folia does).
  '@font-face{font-family:"Folia Noto Serif SC";font-style:normal;font-weight:400;font-display:swap;src:url(https://cdn.jsdmirror.cn/npm/@fontsource/noto-serif-sc@5.2.9/files/noto-serif-sc-chinese-simplified-400-normal.woff2) format("woff2")}',
  '@font-face{font-family:"Folia Noto Serif SC";font-style:normal;font-weight:500;font-display:swap;src:url(https://cdn.jsdmirror.cn/npm/@fontsource/noto-serif-sc@5.2.9/files/noto-serif-sc-chinese-simplified-500-normal.woff2) format("woff2")}',
  '.mp-folia-visualizer,'
    // Studio 的宿主原语自带盒模型和控件样式，不能被舞台的预设清空。
    + '.mp-folia-visualizer *:where(:not(.mp-studio-ui *)),'
    + '.mp-folia-visualizer *::before,'
    + '.mp-folia-visualizer *::after,'
    + '.mp-folia-visualizer *::backdrop{box-sizing:border-box;margin:0;padding:0;border:0 solid}',
  // Folia renders as a standalone app: nothing above its visualizer sets typography that
  // pretext (the width measurer) does not know about. The host page can carry inherited
  // text metrics (letter-spacing, word-spacing, font-size-adjust, font-feature-settings,
  // text-transform) from surrounding UI; those widen or reshape the glyphs without changing
  // font-family/size, so the measured bubble box ends up narrower than the rendered text and
  // the last glyph wraps into a second line that the fixed height then clips
  // (A_other/docs/踩坑记录.md #142). Reset them exactly as the standalone app has them.
  '.mp-folia-visualizer{line-height:1.5;-webkit-text-size-adjust:100%;-webkit-tap-highlight-color:transparent'
    + ';letter-spacing:normal;word-spacing:normal;font-size-adjust:none;font-variant:normal;font-feature-settings:normal;text-transform:none}',
  '.mp-folia-visualizer :where(a){color:inherit;text-decoration:inherit}',
  '.mp-folia-visualizer :where(b,strong){font-weight:bolder}',
  '.mp-folia-visualizer :where(code,kbd,samp,pre){font-family:var(--font-mono,ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace);font-size:1em}',
  '.mp-folia-visualizer :where(small){font-size:80%}',
  '.mp-folia-visualizer :where(sub,sup){font-size:75%;line-height:0;position:relative;vertical-align:baseline}',
  '.mp-folia-visualizer :where(sub){bottom:-.25em}.mp-folia-visualizer :where(sup){top:-.5em}',
  '.mp-folia-visualizer :where(h1,h2,h3,h4,h5,h6){font-size:inherit;font-weight:inherit}',
  '.mp-folia-visualizer :where(ol,ul,menu){list-style:none}',
  '.mp-folia-visualizer :where(table){text-indent:0;border-color:inherit;border-collapse:collapse}',
  '.mp-folia-visualizer :where(summary){display:list-item}',
  '.mp-folia-visualizer :where(progress){vertical-align:baseline}',
  // Form controls: the UA chrome and font would show through on Folia's button rows.
  '.mp-folia-visualizer :where(button,input,optgroup,select,textarea):where(:not(.mp-studio-ui *)){font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;background-color:transparent;border-radius:0;opacity:1}',
  '.mp-folia-visualizer :where(button,input:where([type=button]),input:where([type=reset]),input:where([type=submit])){-webkit-appearance:button;appearance:button}',
  '.mp-folia-visualizer :where(textarea){resize:vertical}',
  '.mp-folia-visualizer :where(input::placeholder,textarea::placeholder){opacity:1;color:color-mix(in oklab,currentColor 50%,transparent)}',
  // Media: Folia lays images and canvases out as blocks (no inline baseline gap) and
  // caps them at the parent width.
  '.mp-folia-visualizer :where(img,svg,video,canvas,audio,iframe,embed,object){display:block;vertical-align:middle}',
  '.mp-folia-visualizer :where(img,video){max-width:100%;height:auto}',
  '.mp-folia-visualizer :where([hidden]:not([hidden=until-found])){display:none !important}',
].join('\n')
