/**
 * theme: 组件测试页（设置 → 关于 → 测试页面）。
 *
 * 从 theme.js 拆出；顺序影响 CSS 层叠，manifest 里必须排在 theme.js 之前。
 */

var MP_THEME_CSS_GALLERY = [
  // ── component test page (settings → about → 测试页面) ──────────────────
  '.mp-gallery{grid-column:1 / -1;display:flex;flex:1;min-height:0;flex-direction:column;min-width:0}',
  '.mp-gallery-head{display:flex;align-items:center;gap:10px;padding:12px 18px;border-bottom:.5px solid var(--dsw-alias-border-l1,rgba(255,255,255,.07))}',
  '.mp-gallery-title{font-size:14px;line-height:20px;font-weight:650;flex:1;min-width:0}',
  '.mp-gallery-hint{font-size:12px;line-height:18px;color:var(--dsw-alias-label-tertiary,#8a8a93)}',
  '.mp-gallery-body{display:flex;flex:1;min-height:0}',
  '.mp-gallery-nav{width:176px;flex:none;display:flex;flex-direction:column;gap:2px;padding:10px;border-right:.5px solid var(--dsw-alias-border-l1,rgba(255,255,255,.07));overflow:auto}',
  '.mp-gallery-navbtn{height:32px;padding:0 10px;border:0;border-radius:var(--dsw-radius-sm,8px);background:transparent;color:var(--dsw-alias-label-secondary,#a1a1aa);font:inherit;font-size:13px;text-align:left;cursor:pointer}',
  '.mp-gallery-navbtn.is-on{background:color-mix(in srgb,var(--dsw-alias-state-business-primary,#4176E6) 13%,transparent);color:var(--dsw-alias-label-primary,#f4f4f5);font-weight:600}',
  '.mp-gallery-main{flex:1;min-width:0;overflow:auto;padding:16px 18px 24px;display:flex;flex-direction:column;gap:16px}',
  '.mp-gallery-section{display:flex;flex-direction:column;gap:8px}',
  '.mp-gallery-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px}',
  '.mp-gallery-case.is-wide{grid-column:1 / -1}',
  '.mp-gallery-case{display:flex;flex-direction:column;gap:8px;padding:12px;border-radius:var(--dsw-radius-xl,20px);border:.5px solid var(--dsw-alias-border-l1,rgba(255,255,255,.07));background:var(--dsw-alias-bg-layer-1,rgba(255,255,255,.03))}',
  '.mp-gallery-case-title{font-size:11px;line-height:16px;letter-spacing:.04em;color:var(--dsw-alias-label-tertiary,#8a8a93)}',
  '.mp-gallery-adapter{display:inline-block;margin-left:6px;padding:0 6px;border-radius:999px;corner-shape:round;background:var(--dsw-alias-bg-layer-2,rgba(255,255,255,.06));color:var(--dsw-alias-label-secondary,#a1a1aa);font-family:var(--dsw-font-family-mono,ui-monospace,SFMono-Regular,Menlo,monospace);font-size:11px;line-height:17px;letter-spacing:0}',
  '.mp-gallery-code{margin:0;padding:8px 10px;border-radius:var(--dsw-radius-sm,8px);background:var(--dsw-alias-bg-layer-2,rgba(255,255,255,.06));color:var(--dsw-alias-label-secondary,#a1a1aa);font-family:var(--dsw-font-family-mono,ui-monospace,SFMono-Regular,Menlo,monospace);font-size:11px;line-height:17px;overflow-x:auto;white-space:pre}',
  '.mp-gallery-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}',
  '.mp-gallery-note{font-size:12px;line-height:18px;color:var(--dsw-alias-label-tertiary,#8a8a93)}',
  '.mp-gallery-swatches{display:flex;gap:6px;flex-wrap:wrap}',
  '.mp-gallery-swatch{display:inline-flex;align-items:center;gap:6px;height:24px;padding:0 8px;border-radius:999px;corner-shape:round;font-size:11px;line-height:17px;border:.5px solid var(--dsw-alias-border-l1,rgba(255,255,255,.07))}',
  '@media (max-width:720px){.mp-gallery-body{flex-direction:column}.mp-gallery-nav{width:auto;flex-direction:row;overflow-x:auto;border-right:0;border-bottom:.5px solid var(--dsw-alias-border-l1,rgba(255,255,255,.07))}}',
]
