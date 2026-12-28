/* 主面板与播放页、输入框共用队列。弹层外框按可用空间收缩，只有列表滚动。 */
P3_CSS += `
/* DSH 已为弹窗预留标题栏和四周边距。窗口较矮或底部操作换行时，正文让出空间。 */
.mp-kit-modal.mp-queue-manager { max-height: 100%; }
.mp-queue-manager .mp-kit-content {
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
}
.mpv3-queue {
  container: music-queue / inline-size;
  position: absolute;
  right: 10px;
  bottom: 10px;
  width: min(408px, 100% - 20px);
  max-height: min(656px, 100% - 20px, 75vh);
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  z-index: 50;
  border-radius: var(--dsw-radius-lg);
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-layer-1);
  box-shadow: var(--dsw-elevation-panel);
}
.mpv3-queue.is-floating { position: fixed; z-index: 90; }
.mpv3-queue-head {
  flex: none;
  display: flex;
  align-items: center;
  min-width: 0;
  height: 68px;
  gap: 4px;
  padding: 0 12px 0 20px;
  box-sizing: border-box;
  border-bottom: .5px solid var(--dsw-alias-border-l1);
}
.mpv3-queue-heading { min-width: 0; margin-right: auto; }
.mpv3-queue-heading strong, .mpv3-queue-heading span, .mpv3-queue-name, .mpv3-queue-artist {
  display: block;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.mpv3-queue-heading strong { font-size: 16px; font-weight: 600; line-height: 22px; }
.mpv3-queue-heading span, .mpv3-queue-artist {
  margin-top: 2px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 18px;
}
.mpv3-queue-head .mp-iconbtn, .mpv3-queue-actions .mp-iconbtn { padding: 0; flex: none; }
.mpv3-queue .mpv3-queue-head .mp-iconbtn { width: 30px; height: 30px; }
.mpv3-queue-head .mp-iconbtn:last-child { margin-left: 4px; }
.mpv3-queue-confirm {
  flex: none;
  margin: 8px 8px 0;
  padding: 10px 12px;
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-2);
}
.mpv3-queue-confirm-text { margin: 0; font-size: 13px; line-height: 20px; }
.mpv3-queue-confirm-actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 8px; }
.mpv3-queue-list {
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  overflow-x: hidden; overflow-y: auto;
  overscroll-behavior: contain;
  overflow-anchor: none;
  scrollbar-width: thin;
  padding: 6px 8px;
  box-sizing: border-box;
}
/* 与 QueueVirtualList 的 P3_QUEUE_ROW_H、P3_QUEUE_PAD_TOP 保持一致。 */
.mpv3-queue-row {
  position: relative;
  box-sizing: border-box;
  height: 64px;
  border-radius: var(--dsw-radius-md);
  user-select: none;
}
.mpv3-queue-row[data-drop]::after {
  content: '';
  position: absolute;
  inset-inline: 8px;
  height: 2px;
  background: var(--dsw-alias-state-business-primary);
  pointer-events: none;
}
.mpv3-queue-row[data-drop="before"]::after { top: 0; }
.mpv3-queue-row[data-drop="after"]::after { bottom: 0; }
.mpv3-queue-track {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 100%;
  padding: 0 12px 0 4px;
  border-radius: inherit;
  cursor: pointer;
  text-align: left;
}
.mpv3-queue-track:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: -2px; }
.mpv3-queue-idx, .mpv3-queue-time {
  flex: none;
  color: var(--dsw-alias-label-tertiary);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  font-size: 12px;
  line-height: 18px;
}
.mpv3-queue-idx { width: 32px; text-align: center; }
.mpv3-queue-row[draggable] .mpv3-queue-idx { cursor: grab; }
.mpv3-queue-wave { display: inline-flex; align-items: flex-end; gap: 2px; height: 12px; }
.mpv3-queue-wave i { width: 2px; border-radius: 1px; background: currentColor; }
.mpv3-queue-cover {
  width: 42px;
  height: 42px;
  flex: none;
  overflow: hidden;
  border-radius: var(--dsw-radius-sm);
  color: var(--dsw-alias-label-secondary);
  background: var(--dsw-alias-interactive-bg-hover);
}
.mpv3-queue-cover > div, .mpv3-queue-cover img {
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.mpv3-queue-main { min-width: 0; flex: 1; }
.mpv3-queue-name { font-size: 14px; line-height: 20px; font-weight: 500; }
.mpv3-queue-row.is-cur { background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 12%, transparent); }
.mpv3-queue-row.is-cur :is(.mpv3-queue-name,.mpv3-queue-idx) { color: var(--dsw-alias-state-business-primary); font-weight: 600; }
.mpv3-queue-row.is-cur .mpv3-queue-artist { color: var(--dsw-alias-label-secondary); }
/* 时间和快捷操作共用尾部空间，悬停、键盘聚焦都不会挤动歌名。 */
.mpv3-queue-track .mpv3-queue-time { width: 56px; text-align: right; }
.mp-queue-pane .mpv3-queue-track .mpv3-queue-time { width: 90px; }
.mpv3-queue-actions { position: absolute; inset: 0 8px 0 auto; display: flex; align-items: center; }
.mpv3-queue-row:not(:focus-within) .mpv3-queue-actions { opacity: 0; pointer-events: none; }
.mpv3-queue-row:focus-within .mpv3-queue-time { visibility: hidden; }
@media (hover: hover) {
  .mpv3-queue-row:hover:not(.is-cur) { background: var(--dsw-alias-interactive-bg-hover); }
  .mpv3-queue-row:hover .mpv3-queue-time { visibility: hidden; }
  .mpv3-queue-row:hover .mpv3-queue-actions { opacity: 1; pointer-events: auto; }
  .mpv3-queue-row .mpv3-queue-remove:hover, .mpv3-queue-head .mpv3-queue-clear:hover { color: var(--dsw-alias-state-error-primary); }
}
.mpv3-queue-empty { display: grid; justify-items: center; gap: 8px; padding: 40px 16px; color: var(--dsw-alias-label-tertiary); }
.mpv3-queue-foot {
  flex: none;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border-top: .5px solid var(--dsw-alias-border-l1);
}
.mpv3-queue-transport { display: flex; align-items: center; gap: 2px; flex: none; }
.mpv3-queue-transport svg { fill: currentColor; }
.mpv3-queue-foot .mpv3-queue-play { width: 30px; height: 30px; padding: 0; border-radius: 50%; corner-shape: round; }
.mpv3-queue-seek { flex: 1; min-width: 0; display: flex; align-items: center; gap: 6px; }
.mpv3-queue-seek .mp-seek { flex: 1; width: auto; min-width: 36px; }
.mpv3-queue-foot .mp-volume { flex: none; }
.mpv3-queue-foot .mpv3-queue-lyric { flex: none; padding: 0; width: 28px; }
.mpv3-queue-foot .mpv3-queue-lyric.is-on { color: var(--dsw-alias-state-business-primary); }
@container music-queue (max-width: 360px) {
  .mpv3-queue-head { padding-inline: 12px 6px; gap: 0; }
  .mpv3-queue-heading span { font-size: 11px; }
  .mpv3-queue-track { padding-left: 0; gap: 6px; }
  .mpv3-queue-cover { width: 38px; height: 38px; }
  .mpv3-queue-foot { padding-inline: 8px; gap: 4px; }
  .mpv3-queue-seek .mpv3-queue-time:last-child { display: none; }
}
`
