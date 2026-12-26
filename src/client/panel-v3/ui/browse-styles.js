// DSH 可以在宽窗口里只分给插件几百像素。只以面板实际宽度决定分栏。
P3_CSS += `
.mpv3-root { container: music / inline-size; }
.mpv3-topbar, .mpv3-viewbar { box-sizing: border-box; }
.mpv3-topbar { padding-inline: 16px; }
.mpv3-topbar > :is(button, a) { flex: none; white-space: nowrap; }
.mpv3-search { flex: 0 1 clamp(220px, 26cqi, 340px); min-width: 0; }
.mpv3-search input { text-overflow: ellipsis; }
.mpv3-search input:focus-visible { outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color); outline-offset: 2px; }
.mpv3-search-history { left: auto; right: 0; width: max(100%, min(280px, 72cqi)); }
.mpv3-viewbar { padding-block: 8px; height: auto; min-height: 48px; }
.mpv3-viewbar > :is(button,.mpv3-menu-anchor) { flex: none; white-space: nowrap; }
.mpv3-tab-strip { display: flex; align-items: center; min-width: 0; max-width: 100%; }
.mpv3-tab-track { min-width: 0; overflow-x: auto; scrollbar-width: none; overscroll-behavior-x: contain; }
.mpv3-tab-strip .mp-iconbtn:disabled { opacity: .38; }
.mpv3-tab-track > [role=tablist] { width: max-content; white-space: nowrap; }
.mpv3-tab-track [role=tab]:focus-visible { outline-offset: -2px; }
.mpv3-selection-bar > * { flex: none; white-space: nowrap; }
.mpv3-viewbar:has(.mpv3-selection-bar) { flex-wrap: wrap; }
.mpv3-selection-bar { flex: 1 1 max-content; max-width: 100%; flex-wrap: wrap; justify-content: flex-end; overflow: visible; }
@container music (max-width: 1240px) {
  .mpv3-selection-hint { display: none; }
}
@container music (max-width: 860px) {
  .mpv3-update-pill span { display: none; }
  .mpv3-topbar .mpv3-tool-label { display: none; }
  .mpv3-topbar :is(.mpv3-back-btn,.mpv3-contact-btn) { padding-inline: 8px; }
  .mpv3-viewbar { gap: 4px; }
  .mpv3-viewbar .mpv3-grow { display: none; }
  .mpv3-viewbar .mpv3-tabs { margin-right: auto; }
}
@container music (max-width: 680px) {
  .mpv3-topbar { gap: 6px; padding-inline: 10px; }
  .mpv3-viewbar { padding-inline: 10px; }
  .mpv3-trash-btn .mpv3-tool-label { display: none; }
  .mpv3-source-name { display: none; }
  .mpv3-topbar .mpv3-source-btn { padding-inline: 4px; gap: 4px; }
  .mpv3-topbar .mpv3-grow { display: none; }
  .mpv3-search { flex: 1 1 120px; }
  .mpv3-update-pill strong { display: none; }
}
@container music (max-width: 520px) {
  .mpv3-topbar { gap: 4px; padding-inline: 6px; }
  .mpv3-viewbar { gap: 0; padding-inline: 6px; }
  .mpv3-trash-btn { padding-inline: 6px; }
  .mpv3-selection-bar { gap: 4px; justify-content: flex-start; }
  .mpv3-selection-bar .mpv3-sel-btn { padding-inline: 6px; }
  .mpv3-scroll { padding-inline: 10px; }
}
@container music (max-width: 380px) {
  .mpv3-topbar:not(.has-lx-platforms):has(.mpv3-back-btn):has(.mpv3-update-pill) { height: auto; flex-wrap: wrap; padding-block: 6px; }
  .mpv3-topbar:not(.has-lx-platforms):has(.mpv3-back-btn):has(.mpv3-update-pill) .mpv3-search { order: 1; flex-basis: 100%; }
}
@media (prefers-reduced-motion: no-preference) {
  .mpv3-tab-track { scroll-behavior: smooth; }
}
`

/* 列表行与虚拟窗口始终共用 76px，缩窄时优先保留歌名和操作。 */
P3_CSS += `
.mpv3-scroll { overscroll-behavior: contain; }
.mpv3-scroll:focus-visible { outline-offset: -2px; }
.mpv3-page-head { padding: 16px 6px; flex-wrap: wrap; gap: 8px 12px; }
.mpv3-page-title { font-weight: 600; }
.mpv3-page-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-left: auto; max-width: 100%; }
.mpv3-page-actions > * { max-width: 100%; }
.mpv3-row { transition: background-color .12s ease; }
.mpv3-row-cover { background-color: var(--dsw-alias-bg-layer-2); }
.mpv3-row-title-text, .mpv3-row-main, .mpv3-row-sub > *, .mpv3-row-acts { min-width: 0; }
.mpv3-row-sub > .mpv3-artist-link, .mpv3-card :is(.mpv3-card-sub,.mpv3-card-title) { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.mpv3-row-sub .mpv3-artist-sep { flex: none; }
.mpv3-row-acts { gap: 2px; }
.mpv3-row-acts .mp-iconbtn.is-on { color: var(--dsw-alias-state-business-primary); }
.mpv3-row-acts:has(.is-on) { opacity: 1; }
@media (hover: hover) {
  .mpv3-row:not(:hover,:focus-within,.is-cur,.is-selected) .mpv3-row-acts:has(.is-on) .mp-iconbtn:not(.is-on) { opacity: 0; }
}
@media (hover: none) {
  .mpv3-row-acts { opacity: 1; }
}
@container music (max-width: 1079px) {
  .mpv3-row { grid-template-columns: 54px minmax(0, 1.6fr) minmax(0, 1fr) 64px 112px; gap: 12px; }
  .mpv3-row-acts { width: 112px; }
  .mpv3-row-acts .mp-iconbtn { width: 36px; height: 36px; }
  .mpv3-row-title, .mpv3-card-title { font-size: 16px; line-height: 24px; }
  .mpv3-row-sub, .mpv3-row-album, .mpv3-row-time, .mpv3-card-sub { font-size: 14px; line-height: 20px; }
}
@container music (max-width: 760px) {
  .mpv3-parent, .mpv3-row-album { display: none; }
  .mpv3-row { grid-template-columns: 48px minmax(0,1fr) 60px 100px; gap: 10px; padding-inline: 8px; }
  .mpv3-row-cover-wrap, .mpv3-row-cover { width: 48px; height: 48px; }
  .mpv3-row-acts { width: 100px; }
  .mpv3-row-acts .mp-iconbtn { width: 32px; height: 32px; }
  .mpv3-grid { grid-template-columns: repeat(auto-fill,minmax(min(124px,100%),1fr)); gap: 16px 12px; }
  .mpv3-page-title, .mpv3-hero-title { font-size: 20px; line-height: 28px; }
  .mpv3-hero { align-items: center; gap: 16px; }
  .mpv3-hero-cover { width: 112px; height: 112px; font-size: 36px; }
}
@container music (max-width: 540px) {
  .mpv3-page-head { padding-block: 12px; }
  .mpv3-row { grid-template-columns: 48px minmax(0,1fr) auto; gap: 8px; }
  .mpv3-row-acts,.mpv3-row-time { grid-area: 1 / 3; justify-self: end; }
  .mpv3-row-acts { width: auto; }
  .mpv3-row-time { margin-right: 4px; font-size: 13px; line-height: 20px; }
  .mpv3-row-title, .mpv3-card-title { font-size: 14px; line-height: 22px; }
  .mpv3-row-sub, .mpv3-card-sub { font-size: 13px; line-height: 20px; gap: 4px; }
  .mpv3-row:not(:hover,:focus-within,.is-cur,.is-selected) .mpv3-row-acts:has(.is-on) { opacity: 0; }
  .mpv3-row:is(:hover,:focus-within,.is-cur,.is-selected) .mpv3-row-time { visibility: hidden; }
  .mpv3-hero { flex-direction: column; align-items: flex-start; gap: 12px; }
  .mpv3-hero-info { width: 100%; }
}
@media (hover: none) {
  @container music (max-width: 540px) {
    .mpv3-row-time { display: none; }
    .mpv3-row:not(:hover,:focus-within,.is-cur,.is-selected) .mpv3-row-acts:has(.is-on) { opacity: 1; }
  }
}
`
