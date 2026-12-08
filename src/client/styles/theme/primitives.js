/**
 * theme: 宿主原语降级样式。
 *
 * 从 theme.js 拆出；顺序影响 CSS 层叠，manifest 里必须排在 theme.js 之前。
 */

var MP_THEME_CSS_PRIMITIVES = [
  // ── host-primitive fallbacks (主题与组件开发规范 §3.2) ───────────────────
  // Geometry copied from the official primitive stylesheets pinned in
  // A_other/design/official/ (Button/Input/Switch/Pill/Segmented/Tag/Checkbox).
  '.mp-kit-input-wrap{display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 8px;border:.5px solid var(--dsw-alias-border-l4,rgba(255,255,255,.12));border-radius:var(--dsw-radius-md,12px);background:var(--dsw-alias-bg-layer-1,rgba(255,255,255,.03));color:var(--dsw-alias-label-tertiary,#8a8a93);min-width:0}',
  '.mp-kit-input-wrap:focus-within{border-color:var(--dsw-alias-state-business-primary,#4176E6)}',
  '.mp-kit-input-wrap .mp-kit-input{flex:1;min-width:0;height:30px;padding:0;border:0;outline:none;background:transparent;color:var(--dsw-alias-label-primary,#f4f4f5);font:inherit;font-size:14px;line-height:22px}',
  '.mp-kit-input-wrap .mp-kit-input::placeholder{color:var(--dsw-alias-label-dimmed,var(--dsw-alias-label-tertiary,#8a8a93))}',
  '.mp-check{display:inline-flex;align-items:center;gap:6px;font-size:14px;line-height:20px;color:var(--dsw-alias-label-primary,#f4f4f5);cursor:pointer}',
  '.mp-check input{flex:none;width:16px;height:16px;margin:0;accent-color:var(--dsw-alias-brand-primary,var(--dsw-alias-state-business-primary,#4176E6));cursor:inherit}',
  '.mp-check input:focus-visible{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary,#4176E6));outline-offset:2px}',
  '.mp-check.is-disabled{cursor:default;opacity:.5}',
  '.mp-segment{position:relative;display:inline-grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:2px;padding:4px;border-radius:var(--dsw-radius-md,12px);background:var(--dsw-alias-interactive-bg-hover,rgba(255,255,255,.06))}',
  '.mp-segment-tab{box-sizing:border-box;position:relative;height:28px;padding:0 16px;border:0;border-radius:var(--dsw-radius-sm,8px);background:transparent;color:var(--dsw-alias-label-secondary,#a1a1aa);font:inherit;font-size:13px;line-height:20px;font-weight:500;white-space:nowrap;cursor:pointer;transition:color .12s}',
  // The selected segment is drawn by the sliding indicator under it, exactly like the host
  // control; the tab itself only changes ink.
  '.mp-segment-tab.is-on{background:transparent;color:var(--dsw-alias-label-primary,#f4f4f5)}',
  '.mp-segment-indicator{position:absolute;top:4px;left:4px;width:calc((100% - 8px - 2px * (var(--dsh-segment-count, 1) - 1)) / var(--dsh-segment-count, 1));height:calc(100% - 8px);border:0;border-radius:var(--dsw-radius-sm,8px);background:var(--dsw-alias-bg-layer-1,#1b1b1e);box-shadow:var(--dsw-elevation-soft,0 2px 8px rgba(0,0,0,.18));transform:translate(calc(var(--dsh-segment-index, 0) * (100% + 2px)));transition:transform .16s ease;pointer-events:none}',
  '.mp-segment-tabs{--segmented-tabs-inset:4px;position:relative;display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:2px;padding:var(--segmented-tabs-inset);border-radius:var(--dsw-radius-lg,16px);background:var(--dsw-alias-bg-module-platform,rgba(255,255,255,.06))}',
  '.mp-segment-tabs.is-sm{--segmented-tabs-inset:2px;border-radius:calc(var(--dsw-radius-md,12px) + var(--segmented-tabs-inset))}',
  '.mp-segment-tabs-indicator{position:absolute;top:var(--segmented-tabs-inset);bottom:var(--segmented-tabs-inset);left:var(--segmented-tabs-inset);box-sizing:border-box;border:.5px solid var(--dsw-alias-border-l2,rgba(255,255,255,.16));border-radius:var(--dsw-radius-md,12px);background:var(--dsw-alias-bg-layer-3,rgba(255,255,255,.08));transition:transform .18s ease;pointer-events:none}',
  '.mp-segment-tabs .mp-segment-tab{height:34px;padding:0 12px;border-radius:var(--dsw-radius-md,12px);font-size:14px;line-height:20px}',
  '.mp-segment-tabs .mp-segment-tab.is-on{color:var(--dsw-alias-label-primary,#f4f4f5);font-weight:600}',
  '.mp-segment-tabs.is-sm .mp-segment-tab{height:30px}',
  '.mp-segment-tabs.is-sm .mp-segment-tab.is-on{font-weight:500}',
  '.mp-segment-tab:disabled{cursor:default;opacity:.4}',
  // SegmentedTabs sizing (official): md = 34px tabs in a 4px inset (42 total),
  // sm = 30px tabs in a 2px inset (34 total).
  '.mp-segment-tabs .mp-segment-tab{height:34px}',
  '.mp-segment-tabs.is-sm{padding:2px}',
  '.mp-segment-tabs.is-sm .mp-segment-tab{height:30px;font-size:12px;line-height:18px}',
  '.mp-tag{display:inline-flex;align-items:center;padding:1px 8px;border-radius:999px;corner-shape:round;font-size:11px;line-height:17px;font-weight:500;white-space:nowrap}',
  '.mp-tag[data-tone="outline"]{border:.5px solid var(--dsw-alias-border-l4,rgba(255,255,255,.12));color:var(--dsw-alias-label-tertiary,#8a8a93)}',
  '.mp-tag[data-tone="solid"]{background:var(--dsw-alias-label-primary,#f4f4f5);color:var(--dsw-alias-bg-layer-3,#232324)}',
  '.mp-tag[data-tone="neutral"]{background:var(--dsw-alias-bg-layer-3,rgba(255,255,255,.07));color:var(--dsw-alias-label-secondary,#a1a1aa)}',
  '.mp-tag[data-tone="quiet"]{color:var(--dsw-alias-label-tertiary,#8a8a93)}',
  '.mp-tag[data-tone="success"]{background:color-mix(in srgb,var(--dsw-alias-state-success-primary,#2f9e68) 10%,transparent);color:var(--dsw-alias-state-success-primary,#2f9e68)}',
  '.mp-tag[data-tone="info"]{background:color-mix(in srgb,var(--dsw-alias-state-business-primary,#4176E6) 10%,transparent);color:var(--dsw-alias-state-business-primary,#4176E6)}',
  '.mp-tag[data-tone="warning"]{background:color-mix(in srgb,var(--dsw-alias-state-warn-primary,#c98a0a) 12%,transparent);color:var(--dsw-alias-state-warn-primary,#c98a0a)}',
  '.mp-tag[data-tone="danger"]{background:color-mix(in srgb,var(--dsw-alias-state-error-primary,#e5484d) 10%,transparent);color:var(--dsw-alias-state-error-primary,#e5484d)}',
  '.mp-state-dot{display:inline-block;width:10px;height:10px;border-radius:50%;background:var(--dsw-alias-label-tertiary,#8a8a93)}',
  '.mp-state-dot.is-done{background:var(--dsw-alias-state-success-primary,#2f9e68)}',
  '.mp-state-dot.is-warning{background:var(--dsw-alias-state-warn-primary,#c98a0a)}',
  '.mp-state-dot.is-error{background:var(--dsw-alias-state-error-primary,#e5484d)}',
  '.mp-state-dot.is-ongoing{box-sizing:border-box;background:transparent;border:2px solid var(--dsw-alias-label-tertiary,#8a8a93)}',
  '.mp-select-wrap{position:relative;display:inline-flex}',
  '.mp-select{display:inline-flex;align-items:center;justify-content:space-between;gap:8px;height:32px;min-width:160px;padding:0 8px 0 10px;border:.5px solid var(--dsw-alias-border-l4,rgba(255,255,255,.12));border-radius:var(--dsw-radius-md,12px);background:var(--dsw-alias-bg-layer-1,rgba(255,255,255,.03));color:var(--dsw-alias-label-primary,#f4f4f5);font:inherit;font-size:13px;line-height:20px;cursor:pointer}',
  '.mp-select:focus-visible{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary,#4176E6));outline-offset:2px}',
  '.mp-select.is-open{border-color:var(--dsw-alias-state-business-primary,#4176E6)}',
  '.mp-select svg{flex:none;color:var(--dsw-alias-label-tertiary,#8a8a93)}',
  '.mp-select-label{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
  '.mp-select-pop{position:absolute;left:0;top:calc(100% + 4px);z-index:20;min-width:100%;padding:4px;border:0;border-radius:var(--dsw-radius-lg,16px);background:var(--dsw-menu-surface-fill,var(--dsw-alias-bg-overlay,#232326));box-shadow:var(--dsw-elevation-panel,0 12px 32px rgba(0,0,0,.4));-webkit-backdrop-filter:var(--dsw-menu-backdrop-filter,blur(11px));backdrop-filter:var(--dsw-menu-backdrop-filter,blur(11px))}',
  '.mp-select-item{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;height:32px;padding:0 8px;border:0;border-radius:var(--dsw-radius-sm,8px);background:transparent;color:var(--dsw-alias-label-primary,#f4f4f5);font:inherit;font-size:13px;text-align:left;cursor:pointer}',
  '.mp-select-item:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(255,255,255,.07))}',
  '.mp-select-item.is-on{background:var(--dsw-alias-interactive-bg-active,rgba(255,255,255,.1));font-weight:600}',
]
