// DSH 可以在宽窗口里只分给插件几百像素。只以面板实际宽度决定分栏。
P3_CSS += `
.mpv3-root { container: music / inline-size; }
.mpv3-topbar, .mpv3-viewbar { box-sizing: border-box; }
.mpv3-topbar { padding-inline: 16px; }
.mpv3-topbar > :is(button, a) { flex: none; white-space: nowrap; }
/* 来源菜单由 DSH portal 放在面板外。只排布行内内容，菜单表面、选中和焦点交给宿主。 */
.mpv3-source-menu { width: min(284px, calc(100vw - 24px)); }
.mpv3-source-wrap .mpv3-menu { box-sizing: border-box; max-height: calc(100dvh - 16px); overflow-y: auto; }
.mpv3-source-row { display: flex; min-width: 0; min-height: 26px; align-items: center; gap: 10px; }
.mpv3-source-mark, .mpv3-source-face, .mpv3-source-check { display: inline-grid; place-items: center; flex: none; }
.mpv3-source-mark { width: 20px; height: 20px; }
.mpv3-source-mark .mp-provider-logo { border-radius: var(--dsw-radius-sm); }
.mpv3-source-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 500; }
.mpv3-source-row.is-current .mpv3-source-title, .mpv3-source-check { color: var(--dsw-alias-state-business-primary); font-weight: 600; }
.mpv3-source-check { margin-inline-start: -4px; }
.mpv3-source-status { display: inline-flex; align-items: center; gap: 6px; flex: none; margin-inline-start: auto; font-size: 12px; color: var(--dsw-alias-label-secondary); }
.mpv3-source-account { min-height: 32px; }
.mpv3-source-face { width: 24px; height: 24px; border-radius: 50%; overflow: hidden; color: var(--dsw-alias-state-business-primary); background: var(--dsw-alias-state-business-tertiary); font-size: 12px; font-weight: 600; }
.mpv3-source-account .mpv3-source-mark { height: 24px; grid-template-columns: 20px; }
.mpv3-source-face img { width: 100%; height: 100%; object-fit: cover; }
.mpv3-search { flex: 0 1 clamp(220px, 26cqi, 340px); min-width: 0; }
.mpv3-search .mpv3-search-box { display: flex; width: 100%; min-width: 0; box-sizing: border-box; background: var(--dsw-alias-bg-layer-2); border-color: var(--dsw-alias-border-l1); }
.mpv3-search .mpv3-search-box:focus-within { border-color: var(--dsw-alias-state-business-primary); }
.mpv3-search .mpv3-search-box:has(:focus-visible) { outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color); outline-offset: 2px; }
.mpv3-search-box input { text-overflow: ellipsis; padding-inline-end: 22px; }
.mpv3-search .mpv3-search-box input:focus-visible { outline: none; }
.mpv3-search .mpv3-search-clear { width: 24px; height: 24px; }
.mpv3-search-history { left: auto; right: 0; width: max(100%, min(316px, 76cqi)); overflow: hidden; }
.mpv3-search-history-head { display: flex; align-items: center; justify-content: space-between; padding: 2px 2px 4px 10px; color: var(--dsw-alias-label-secondary); font-weight: 500; font-size: 12px; min-height: 30px; gap: 6px; }
.mpv3-search-history-head .mpv3-search-history-clear { font-size: 12px; color: var(--dsw-alias-label-secondary); }
.mpv3-history-list { overflow-y: auto; overscroll-behavior: contain; max-height: min(304px, 44dvh); scrollbar-width: thin; }
.mpv3-history-row { display: grid; grid-template-columns: minmax(0,1fr) auto; align-items: center; border-radius: var(--dsw-radius-sm); padding-right: 4px; }
.mpv3-history-row:hover, .mpv3-history-row:focus-within { background: var(--dsw-alias-interactive-bg-hover); }
.mpv3-history-row[aria-selected=true] { background: color-mix(in srgb,var(--dsw-alias-state-business-primary) 14%,transparent); color: var(--dsw-alias-state-business-primary); }
.mpv3-history-row .mpv3-history-pick { width: 100%; height: 38px; display: flex; justify-content: flex-start; gap: 10px; padding-inline: 10px; font-size: 14px; color: inherit; font-weight: 400; text-align: left; }
.mpv3-history-row .mpv3-history-pick:hover { background: transparent; }
.mpv3-history-pick > span:last-child { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.mpv3-history-pick svg { flex: none; color: var(--dsw-alias-label-secondary); }
.mpv3-history-row .mpv3-history-remove { color: var(--dsw-alias-label-secondary); width: 26px; height: 26px; }
.mpv3-history-row .mpv3-history-remove:hover { background: var(--dsw-alias-interactive-bg-active); color: var(--dsw-alias-label-primary); }
.mpv3-viewbar { padding-block: 8px; height: auto; min-height: 48px; }
.mpv3-viewbar > :is(button,.mpv3-menu-anchor) { flex: none; white-space: nowrap; }
.mpv3-tab-strip { display: flex; align-items: center; min-width: 0; max-width: 100%; }
.mpv3-tab-track { min-width: 0; overflow-x: auto; scrollbar-width: none; overscroll-behavior-x: contain; }
.mpv3-tab-strip[data-scroll] .mpv3-tab-track { mask-image: linear-gradient(to right, transparent, var(--dsw-alias-label-primary) var(--mp-fade-left, 16px), var(--dsw-alias-label-primary) calc(100% - var(--mp-fade-right, 16px)), transparent); }
.mpv3-tab-strip[data-scroll=left] { --mp-fade-left: 0px; }
.mpv3-tab-strip[data-scroll=right] { --mp-fade-right: 0px; }
:is(.mpv3-tab-strip,.mpv3-album-controls) .mp-iconbtn:disabled { opacity: .38; cursor: default; background: transparent; }
.mpv3-tab-track > [role=tablist] { width: max-content; white-space: nowrap; }
.mpv3-tab-track [role=tab]:focus-visible { outline-offset: -2px; }
.mpv3-selection-bar {
  display: flex; align-items: center; flex: 0 0 auto; margin-left: auto; gap: 4px;
  box-sizing: border-box; max-width: 100%; overflow: visible; white-space: nowrap;
}
.mpv3-selection-count { color: var(--dsw-alias-state-business-primary); font-variant-numeric: tabular-nums; }
.mpv3-selection-hint { margin-right: 8px; color: var(--dsw-alias-label-tertiary); }
.mpv3-selection-bar > * { flex: none; }
.mpv3-selection-bar .mpv3-menu-anchor { margin-inline-end: 6px; }
@container music (max-width: 1240px) {
  .mpv3-selection-hint { display: none; }
}
@container music (max-width: 970px) {
  .mpv3-selection-label { display: none; }
}
@container music (max-width: 580px) {
  .mpv3-viewbar:has(.mpv3-selection-bar) { flex-wrap: wrap; row-gap: 6px; }
  .mpv3-viewbar:has(.mpv3-selection-bar) .mpv3-tab-strip { flex: 1 1 100%; }
  .mpv3-selection-bar { flex: 1 1 100%; gap: 2px; }
  .mpv3-selection-count { margin-right: auto; padding-left: 6px; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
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
.mpv3-row:is(:focus-within,.is-cur) .mpv3-row-cover svg { visibility: hidden; }
@media (hover: hover) {
  .mpv3-row:hover .mpv3-row-cover svg { visibility: hidden; }
}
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

/* 共用页面状态、封面与集合详情。 */
P3_CSS += `
.mpv3-empty-wrap { box-sizing: border-box; min-height: 180px; padding: 24px 16px; }
.mpv3-scroll-inner.is-static:has(> .mpv3-empty-wrap) { min-height: 100%; display: flex; flex-direction: column; }
.mpv3-scroll-inner.is-static > .mpv3-empty-wrap { height: auto; flex: 1; }
.mpv3-empty { min-width: 0; overflow-wrap: anywhere; gap: 8px; }
.mpv3-empty .mpv3-empty-icon { display: grid; place-items: center; width: 56px; height: 56px; border-radius: var(--dsw-radius-lg); background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-secondary); margin-bottom: 4px; }
.mpv3-empty strong { font-size: 16px; line-height: 24px; color: var(--dsw-alias-label-primary); }
.mpv3-empty > span { font-size: 13px; line-height: 20px; max-width: 32em; }
.mpv3-empty-actions { margin-top: 8px; }
.mpv3-empty-actions > div { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; }
.mpv3-library-status { display: flex; align-items: center; gap: 8px; margin: 4px 16px; padding: 6px 12px; background: var(--dsw-alias-bg-layer-2); border-radius: var(--dsw-radius-md); color: var(--dsw-alias-label-secondary); font-size: 13px; line-height: 20px; }
.mpv3-library-status > :is(svg,button) { flex: none; }
.mpv3-library-status > span { flex: 1; min-width: 0; }
.mpv3-loading-grid .mpv3-skeleton-line { width: 66%; margin-top: 12px; }
.mpv3-content > .mpv3-skeleton-list { min-height: 0; overflow: hidden; padding-inline: 16px; }
.mpv3-card-cover, .mpv3-hero-cover, .mpv3-entity-cover, .mpv3-row-cover { color: var(--dsw-alias-label-secondary); }
.mpv3-card-cover, .mpv3-hero-cover { box-shadow: var(--dsw-elevation-soft); }
.mpv3-card-cover { width: 100%; }
.mpv3-card-cover img, .mpv3-hero-cover img, .mpv3-entity-cover img { min-width: 0; min-height: 0; display: block; }
.mpv3-artwork-fallback { display: grid; place-items: center; width: 100%; height: 100%; color: var(--dsw-alias-label-secondary); }
.mpv3-grid .mpv3-card-cover > .mpv3-artwork-fallback {
  background: radial-gradient(circle, transparent 40%, var(--dsw-alias-border-l1) 40.5%, transparent 41%, transparent 45%, var(--dsw-alias-border-l1) 45.5%, transparent 46%);
}
.mpv3-grid-item { min-width: 0; position: relative; }
.mpv3-grid .mpv3-card { width: 100%; border-radius: var(--dsw-radius-md); }
.mpv3-grid .mpv3-card:hover .mpv3-card-cover { transform: none; }
.mpv3-card-overlay {
  position: absolute; inset: 0 0 auto; aspect-ratio: 1; padding: 10px;
  box-sizing: border-box; pointer-events: none; display: flex; align-items: flex-end; justify-content: flex-end;
}
.mpv3-grid-item .mpv3-card-play {
  height: 36px; width: 36px; padding: 0; border-radius: 50%; corner-shape: round;
  box-shadow: var(--dsw-elevation-soft); pointer-events: auto;
}
.mpv3-grid-item .mpv3-card-more { position: absolute; bottom: 0; right: 0; width: 28px; padding: 0; }
.mpv3-grid-item.has-action .mpv3-card-sub { padding-inline-end: 32px; }
.mpv3-grid-item .mpv3-card-title, .mpv3-grid-item .mpv3-card-sub { box-sizing: border-box; max-width: 100%; }
@media (hover: hover) and (pointer: fine) {
  .mpv3-grid-item:not(:hover,:focus-within) :is(.mpv3-card-play,.mpv3-card-more) {
    visibility: hidden; opacity: 0; pointer-events: none;
  }
}
@media (prefers-reduced-motion: no-preference) {
  .mpv3-grid-item .mpv3-card-cover img { transition: transform .24s ease-out; }
  .mpv3-grid-item:is(:hover,:focus-within) .mpv3-card-cover img { transform: scale(1.035); }
  .mpv3-grid-item :is(.mpv3-card-play,.mpv3-card-more) { transition: opacity .14s, transform .18s ease-out; }
  .mpv3-grid-item .mpv3-card-play:hover { transform: scale(1.06); }
  .mpv3-grid-item .mpv3-card-play:active { transform: scale(.96); }
  @media (hover: hover) and (pointer: fine) {
    .mpv3-grid-item:not(:hover,:focus-within) .mpv3-card-play { transform: translateY(5px); }
  }
}
.mpv3-grid .mpv3-card-title { font-weight: 600; }
.mpv3-card:focus-visible .mpv3-card-title { color: var(--dsw-alias-state-business-primary); }
.mpv3-hero { padding-block: 22px; align-items: center; }
.mpv3-hero-info { padding-bottom: 0; overflow-wrap: anywhere; }
.mpv3-hero-title { font-weight: 600; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; white-space: normal; }
.mpv3-hero-meta-line, .mpv3-hero-meta > *, .mpv3-hero-actions > *, .mpv3-hero-meta-line > * { min-width: 0; max-width: 100%; }
.mpv3-album-artists { display: flex; flex-wrap: wrap; gap: 2px 4px; align-items: center; }
.mpv3-album-artists .mpv3-album-artist {
  min-width: 0; max-width: 100%; height: auto; min-height: 22px; padding: 0 3px;
  font: inherit; color: var(--dsw-alias-label-secondary); white-space: normal; overflow-wrap: anywhere;
}
.mpv3-album-artists > span { display: inline-flex; align-items: center; max-width: 100%; gap: 4px; }
.mpv3-album-artists .mpv3-album-artist:is(:focus-visible,:hover) { color: var(--dsw-alias-state-business-primary); text-decoration: underline; }
.mpv3-artist-preview .mpv3-section-head { flex-wrap: wrap; gap: 4px 8px; padding-inline-end: 0; }
.mpv3-hero-actions { margin-top: 12px; }
.mpv3-hero-actions .mpv3-hero-actions, .mpv3-page-actions .mpv3-hero-actions { margin-top: 0; flex: 1; }
.mpv3-section-head { align-items: center; justify-content: space-between; }
.mpv3-section-head > strong { font-size: 16px; line-height: 24px; }
.mpv3-section-head > .mpv3-text-link { color: var(--dsw-alias-state-business-primary); }
.mpv3-podcast-toolbar > :first-child { min-width: 0; flex: 1 1 180px; }
.mpv3-podcast-toolbar input { width: 100%; min-width: 0; box-sizing: border-box; }
.mpv3-podcast-toolbar > button { flex: none; white-space: nowrap; }
.mpv3-plain-list > .mpv3-entity-row { min-width: 0; }
.mpv3-entity-cover.is-round, .mpv3-hero-cover.is-round { corner-shape: round; }
.mpv3-folder-row { padding-inline-start: min(var(--mp-folder-indent), 20cqi); gap: 8px; min-height: 54px; height: auto; padding-block: 6px; }
.mpv3-folder-row > :not(.mpv3-entity-main) { flex: none; }
.mpv3-folder-row .mpv3-entity-main { justify-content: flex-start; flex: 1 1 0; overflow: hidden; }
.mpv3-folder-name { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.mpv3-folder-count { flex: none; font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-tertiary); }
.mpv3-folder-image { width: 32px; height: 32px; overflow: hidden; border-radius: var(--dsw-radius-sm); }
.mpv3-folder-image img { width: 100%; height: 100%; object-fit: cover; }
.mpv3-filterbar .mpv3-chip { max-width: 100%; }
.mpv3-filterbar .mpv3-chip span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; text-align: left; }
.mpv3-filterbar .mpv3-chip svg { flex: none; }
@container music (max-width: 1079px) {
  .mpv3-entity-title { font-size: 16px; line-height: 24px; }
  .mpv3-entity-sub { font-size: 14px; line-height: 20px; }
}
@container music (max-width: 720px) {
  .mp-explore-lead { flex-direction: column; gap: 12px; }
  .mp-explore-lead .mp-explore-lead-main { flex: auto; max-width: 100%; min-height: 0; }
  .mpv3-hero { padding-block: 16px; }
  .mpv3-hero-actions { gap: 6px; }
  .mpv3-hero-actions .mpv3-hero-search { max-width: none; flex-basis: 100%; }
  .mpv3-entity-row { gap: 10px; padding-inline-end: 8px; }
  .mpv3-entity-row:not(.mpv3-folder-row) { padding-inline-start: 8px; height: 64px; }
  .mpv3-entity-cover { width: 48px; height: 48px; }
  .mpv3-folder-row { gap: 4px; }
}
@container music (max-width: 540px) {
  .mpv3-hero { display: grid; grid-template-columns: 80px minmax(0,1fr); gap: 12px; }
  .mpv3-hero-info { display: contents; }
  .mpv3-hero-cover, .mpv3-hero-cover.is-round { grid-row: 1 / 4; width: 80px; height: 80px; font-size: 28px; }
  .mpv3-hero-eyebrow,.mpv3-hero-meta,.mpv3-hero-title { grid-column: 2; margin: 0; }
  .mpv3-hero-eyebrow { align-self: end; }
  .mpv3-hero-meta { align-self: start; }
  .mpv3-hero-info > .mpv3-hero-actions { margin-top: 4px; grid-column: 1 / -1; }
  .mpv3-hero-info > .mpv3-hero-actions > .mpv3-hero-actions { min-width: 0; }
  .mpv3-entity-title { font-size: 14px; line-height: 22px; }
  .mpv3-entity-sub { font-size: 13px; line-height: 20px; }
  .mpv3-folder-row { padding-inline-start: min(var(--mp-folder-indent), 10cqi); padding-inline-end: 0; }
  .mpv3-folder-action { display: none; }
  .mpv3-folder-row > button { padding-inline: 6px; }
}
@container music (max-width: 390px) {
  .mpv3-folder-count { display: none; }
}
`

// SearchWorkspace 的音源和类别共用一行。窄面板为两条独立、可横向滚动的轨道。
P3_CSS += `
.mpv3-search-filters { gap: 12px; }
.mpv3-search-filters .mpv3-kinds { flex: none; }
.mpv3-search-filters .mpv3-sources + .mpv3-kinds { margin-inline-start: auto; }
.mpv3-search-summary .mpv3-page-head { padding-block: 10px 12px; }
.mpv3-matches { display: flex; gap: 20px; padding: 0 6px 14px; }
.mpv3-matches > * { min-width: 0; }
.mpv3-search-artist { flex: 0 1 clamp(210px, 29cqi, 330px); }
.mpv3-search-albums { flex: 1; container: album-list / inline-size; }
.mpv3-search-summary .mpv3-section-head { padding: 0 0 6px; min-height: 28px; align-items: center; }
.mpv3-search-summary .mpv3-section-head > span { margin-inline-start: 0; }
.mpv3-search-summary .mpv3-section-head > button { margin-inline-start: auto; }
.mpv3-search-summary .mpv3-song-head { padding: 0 6px 2px; }
.mpv3-search-summary .mpv3-section-head strong { font-size: 15px; }
.mpv3-hrow { display: flex; gap: 10px; overflow-x: auto; overscroll-behavior-inline: contain; scroll-snap-type: x mandatory; scrollbar-width: none; }
.mpv3-matches .mpv3-match {
  min-width: 0; height: auto; padding: 0; width: 100%; text-align: start; scroll-snap-align: start;
  background: color-mix(in srgb,var(--dsw-alias-label-primary) 3%,var(--dsw-alias-bg-layer-2)); border-radius: var(--dsw-radius-lg); outline-offset: -2px;
}
.mpv3-matches .mpv3-hcard { flex: 0 0 100%; }
.mpv3-matches .mpv3-hcard:only-child { flex-basis: min(100%, 380px); }
.mpv3-album-controls { display: flex; flex: none; gap: 2px; }
.mpv3-album-controls .mp-iconbtn { width: 26px; height: 26px; }
.mpv3-album-failed { display: flex; align-items: center; justify-content: space-between; font-size: 13px; color: var(--dsw-alias-label-secondary); padding: 0 6px 8px; }
@media (prefers-reduced-motion: no-preference) { .mpv3-hrow { scroll-behavior: smooth; } }
@container album-list (min-width: 425px) {
  .mpv3-hrow .mpv3-hcard:not(:only-child) { flex-basis: calc((100% - 10px) / 2); }
}
@container album-list (min-width: 675px) {
  .mpv3-hrow:has(> :nth-child(3)) .mpv3-hcard:not(:only-child) { flex-basis: calc((100% - 20px) / 3); }
}
@container album-list (min-width: 960px) {
  .mpv3-hrow:has(> :nth-child(4)) .mpv3-hcard:not(:only-child) { flex-basis: calc((100% - 30px) / 4); }
}
@container album-list (max-width: 260px) {
  .mpv3-search-albums .mpv3-section-head { gap: 3px; }
  .mpv3-search-albums .mpv3-album-all { padding-inline: 3px; white-space: nowrap; }
  .mpv3-search-albums .mpv3-album-count { display: none; }
}
.mpv3-matches .mpv3-match > span { min-width: 0; width: 100%; }
.mpv3-match-line { box-sizing: border-box; display: flex; align-items: center; width: 100%; min-width: 0; gap: 12px; padding: 10px 12px; }
.mpv3-match-art { flex: none; width: 54px; height: 54px; border-radius: var(--dsw-radius-sm); overflow: hidden; }
.mpv3-match-art.is-round { border-radius: 50%; corner-shape: round; }
.mpv3-match-art img { width: 100%; height: 100%; display: block; object-fit: cover; }
.mpv3-match-text { flex: 1; min-width: 0; text-align: start; }
.mpv3-match-name, .mpv3-match-desc { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.mpv3-match-name { color: var(--dsw-alias-label-primary); font-size: 15px; font-weight: 500; line-height: 22px; }
.mpv3-match-desc { margin-top: 2px; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; }
.mpv3-match-line > svg { flex: none; color: var(--dsw-alias-label-tertiary); }
@media (hover: hover) {
  .mpv3-matches .mpv3-match:hover { background: var(--dsw-alias-interactive-bg-hover); }
  .mpv3-match:hover .mpv3-match-line > svg { color: var(--dsw-alias-state-business-primary); }
}
@container music (max-width: 620px) {
  .mpv3-search-filters { flex-direction: column; align-items: start; gap: 6px; padding-block: 6px; }
  .mpv3-search-filters .mpv3-sources + .mpv3-kinds { margin-inline-start: 0; }
  .mpv3-matches { gap: 10px; }
  .mpv3-search-artist { flex-basis: 40%; }
  .mpv3-match-line { gap: 8px; padding: 8px; }
  .mpv3-match-art { width: 40px; height: 40px; }
  .mpv3-match-line > svg { display: none; }
  .mpv3-match-name { font-size: 14px; }
}
@container music (max-width: 434px) {
  .mpv3-matches { flex-direction: column; gap: 6px; }
  .mpv3-search-artist { flex-basis: auto; }
  .mpv3-search-summary .mpv3-section-head { min-height: 22px; padding-bottom: 4px; }
}
`
