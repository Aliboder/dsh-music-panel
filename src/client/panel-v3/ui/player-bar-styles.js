/* 底栏只跟随实际面板宽度。DSH 侧栏展开时，窗口宽度可能不变。 */
P3_CSS += `
.mpv3-player {
  container: music-player / inline-size;
  flex: none;
  border-top: .5px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
}
.mpv3-player-layout {
  display: grid;
  grid-template: "track controls tools" 36px "track timeline tools" 20px / minmax(0, 1fr) min(44%, 600px) minmax(0, 1fr);
  align-items: center;
  gap: 5px 20px;
  padding: 13px 22px 10px;
}
.mpv3-player.is-empty .mpv3-player-center { grid-row: 1 / -1; }
.mpv3-player .mp-iconbtn { width: 32px; height: 32px; padding: 0; }
.mpv3-player .mp-iconbtn:disabled { opacity: .4; cursor: default; }
.mpv3-player-track, .mpv3-player-center, .mpv3-player-right, .mpv3-player-seek {
  display: flex;
  align-items: center;
  min-width: 0;
}
.mpv3-player-track { grid-area: track; gap: 12px; justify-self: start; max-width: 100%; }
.mpv3-player:not(.is-empty) .mpv3-player-track { cursor: pointer; }
.mpv3-player .mpv3-player-cover {
  flex: none;
  width: 54px;
  height: 54px;
  padding: 0;
  display: grid;
  place-items: center;
  overflow: hidden;
  color: var(--dsw-alias-label-tertiary);
  background: var(--dsw-alias-interactive-bg-hover);
  border-radius: var(--dsw-radius-sm);
}
.mpv3-player-cover > div, .mpv3-player-cover img {
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  object-fit: cover;
}
.mpv3-player-meta { min-width: 0; }
.mpv3-player-title, .mpv3-player-artist {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.mpv3-player-title { font-size: 14px; line-height: 21px; font-weight: 600; }
.mpv3-player-artist { margin-top: 2px; font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-tertiary); }
.mpv3-player-eq {
  display: inline-flex;
  gap: 2px;
  height: 11px;
  margin-right: 6px;
  vertical-align: -1px;
  color: var(--dsw-alias-state-business-primary);
}
.mpv3-player-eq i { width: 2px; background: currentColor; transform-origin: bottom; animation: mpv3-level .85s ease-in-out infinite alternate; }
.mpv3-player-eq i:nth-child(2) { animation-delay: -.6s; }
.mpv3-player-eq i:nth-child(3) { animation-delay: -.25s; }
@keyframes mpv3-level { from { transform: scaleY(.28); } to { transform: scaleY(1); } }
.mpv3-player-center { grid-area: controls; justify-content: center; gap: 10px; }
.mpv3-player .mpv3-player-play {
  width: 36px;
  flex: none;
  padding: 0;
  margin: 0 3px;
  border-radius: 50%;
  corner-shape: round;
  transition: transform .14s ease;
}
.mpv3-player .mpv3-player-skip { color: var(--dsw-alias-label-primary); }
.mpv3-player-skip svg { fill: currentColor; }
.mpv3-player-seek { grid-area: timeline; gap: 10px; }
.mpv3-player-time {
  width: 4.75em;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.mpv3-player-time:first-child { text-align: right; }
.mpv3-player-time.is-preview { color: var(--dsw-alias-state-business-primary); }
.mpv3-player-seek .mp-seek::after { background: var(--dsw-alias-state-business-primary); }
.mpv3-player-seek .mp-seek::before { background: color-mix(in srgb, var(--dsw-alias-label-primary) 12%, transparent); }
.mpv3-player-seek .mp-seek-buffer { background: color-mix(in srgb, var(--dsw-alias-label-primary) 16%, transparent); }
.mpv3-player-seek .mp-seek input::-webkit-slider-thumb {
  opacity: 0;
  background: var(--dsw-alias-state-business-primary);
  box-shadow: 0 0 0 2px var(--dsw-alias-bg-layer-1);
}
.mpv3-player-seek .mp-seek input:is(:focus-visible,:active)::-webkit-slider-thumb { opacity: 1; }
.mpv3-player-right { grid-area: tools; justify-content: flex-end; gap: 8px; }
.mpv3-player-right .mpv3-player-vol { position: relative; flex: none; gap: 0; }
.mpv3-player-vol .mp-volume-value, .mpv3-player-total, .mpv3-player-sleep {
  font-variant-numeric: tabular-nums;
  font-size: 12px;
  line-height: 18px;
}
/* 百分比也在原音量按钮的点击范围内。 */
.mpv3-player-vol .mp-volume-trigger::after { content: ''; position: absolute; inset: 0; }
.mpv3-player-vol .mp-volume-value { pointer-events: none; text-align: left; }
.mpv3-player .mpv3-queue-btn, .mpv3-player .mpv3-player-sleep {
  flex: none;
  padding: 0 6px;
  color: var(--dsw-alias-label-secondary);
}
.mpv3-player .mpv3-player-sleep { background: var(--dsw-alias-interactive-bg-hover); }
.mpv3-player .mpv3-queue-btn.is-on { color: var(--dsw-alias-state-business-primary); }
.mpv3-player-expand { position: relative; margin-left: 8px; }
.mpv3-player-expand::before {
  content: '';
  position: absolute;
  left: -9px;
  height: 16px;
  border-left: .5px solid var(--dsw-alias-border-l2);
}
@media (hover: hover) {
  .mpv3-player .mpv3-player-play:hover:not(:disabled) { transform: scale(1.06); }
  .mpv3-player-cover:hover img { transform: scale(1.05); }
  .mpv3-player-seek .mp-seek:hover input::-webkit-slider-thumb { opacity: 1; }
}
.mpv3-player-cover img { transition: transform .2s ease; }
.mpv3-player .mpv3-player-play:active:not(:disabled) { transform: scale(.95); }
@media (prefers-reduced-motion: reduce) {
  .mpv3-player .mpv3-player-play, .mpv3-player-cover img { transition: none; }
  .mpv3-player-eq i { animation: none; transform: scaleY(.6); }
  .mpv3-player-eq i:nth-child(2) { transform: none; }
}
@container music-player (max-width: 1000px) {
  .mpv3-player-layout { grid-template-columns: minmax(0, 1fr) 40% minmax(0, 1fr); padding-inline: 16px; column-gap: 10px; }
  .mpv3-player-track { gap: 8px; }
  .mpv3-player .mpv3-player-cover { width: 48px; height: 48px; }
  .mpv3-player-right { gap: 4px; }
  .mpv3-player-vol .mp-volume-value, .mpv3-player-total { display: none; }
  .mpv3-player-center { gap: 6px; }
  .mpv3-player .mpv3-queue-btn { padding: 0 5px; }
  .mpv3-player-seek { gap: 6px; }
}
@container music-player (max-width: 760px) {
  .mpv3-player-layout {
    grid-template: "track controls tools" 42px "timeline timeline timeline" 18px / minmax(0, 1fr) auto minmax(0, 1fr);
    padding: 10px 12px 6px;
    gap: 5px 8px;
  }
  .mpv3-player.is-empty .mpv3-player-center { grid-row: controls; }
  .mpv3-player.is-empty .mpv3-player-layout { grid-template-rows: 46px; }
  .mpv3-player-time { width: auto; min-width: 4ch; }
  .mpv3-player-time:last-child { text-align: right; }
  .mpv3-player-seek.is-long .mpv3-player-time { min-width: 8ch; }
  .mpv3-player-center, .mpv3-player-right { gap: 2px; }
  .mpv3-player .mpv3-player-cover { width: 42px; height: 42px; }
  .mpv3-player .mpv3-player-play { margin: 0; }
  .mpv3-player .mp-iconbtn { width: 28px; height: 28px; }
  .mpv3-player-expand { margin: 0; }
  .mpv3-player-expand::before { display: none; }
}
@container music-player (max-width: 560px) {
  .mpv3-player-layout {
    grid-template: "track tools" 40px "controls controls" 36px "timeline timeline" 18px / minmax(0, 1fr) auto;
    padding-inline: 10px;
    row-gap: 4px;
  }
  .mpv3-player.is-empty .mpv3-player-layout { grid-template-rows: 40px 36px; }
  .mpv3-player-center { gap: 12px; }
  .mpv3-player .mpv3-player-cover { width: 40px; height: 40px; }
  .mpv3-player-title { font-size: 13px; line-height: 18px; }
}
@container music-player (max-width: 400px) {
  .mpv3-player .mpv3-player-expand { display: none; }
  .mpv3-player-track { gap: 5px; }
}
`
