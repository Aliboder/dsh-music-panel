/**
 * theme: 输入框歌词与侧栏。
 *
 * 主题分片：顺序影响 CSS 层叠，manifest 里必须排在 theme.js 之前。
 */

var MP_THEME_CSS_COMPOSER = [
  // ── composer / sidebar ──────────────────────────────────────────────────
  // The strip must keep its box even when the host composer stack is tight (the hero/empty
  // session): without flex:none its overflow:hidden made min-height 0, so it shrank and the
  // glyphs were clipped. The decorative mask moved into the viewport only.
  '.mp-composer-lyrics{display:flex;align-items:center;gap:6px;box-sizing:border-box;width:calc(100% - var(--dsh-composer-side-clearance,0px) - var(--dsh-composer-side-clearance,0px));max-width:var(--dsh-composer-card-max-width,100%);flex:0 0 auto;min-height:calc(24px + var(--dsh-content-font-delta,0px));margin:0 auto 6px;padding:0 2px;color:var(--dsw-alias-label-secondary);font-family:var(--dsw-font-family,inherit);font-size:calc(12px + var(--dsh-content-font-delta,0px));line-height:calc(20px + var(--dsh-content-font-delta,0px));overflow:visible;white-space:nowrap;position:relative;z-index:2}',
  '.mp-composer-lyric-icon{display:inline-flex;align-items:center;justify-content:center;flex:none;color:var(--mp-composer-accent,var(--dsw-alias-label-tertiary));opacity:.9}',
  '.mp-composer-lyric-icon svg{width:calc(12px + var(--dsh-content-font-delta,0px));height:calc(12px + var(--dsh-content-font-delta,0px))}',
  '.mp-composer-eq{display:inline-flex;align-items:flex-end;gap:2px;height:12px;flex:none;margin-right:1px}',
  '.mp-composer-eq i{width:2px;height:9px;border-radius:var(--dsw-radius-xs);background:var(--mp-composer-accent,var(--dsw-alias-state-business-primary));transform-origin:bottom;transform:scaleY(.333)}',
  '.mp-composer-lyric-viewport{position:relative;display:inline-flex;align-items:center;flex:1;min-width:0;max-width:100%;height:calc(22px + var(--dsh-content-font-delta,0px));padding-inline:5px;overflow:hidden}',
  '.mp-composer-lyric-layer{display:inline-flex;align-items:center;gap:6px;max-width:100%;min-width:0;white-space:nowrap}',
  '.mp-composer-lyric-viewport[data-scroll]{mask-image:linear-gradient(90deg,transparent,currentColor var(--mp-left,10px),currentColor calc(100% - var(--mp-right,10px)),transparent)}',
  '.mp-composer-lyric-viewport[data-scroll="start"]{--mp-left:0px}',
  '.mp-composer-lyric-viewport[data-scroll="end"]{--mp-right:0px}',
  // 只让译文收缩，原文等宽留在视口内，避免窄窗时原文和译文重叠。
  '.mp-composer-lyric-main{position:relative;flex:0 0 auto;min-width:0;white-space:pre;color:var(--mp-composer-accent,var(--dsw-alias-state-business-primary))}',
  // Folia remote.css 的填色区间。起止点也按渐变绘制，避免字形抗锯齿变化。
  '.mp-composer-lyric-word{display:inline-block;color:transparent;background-image:linear-gradient(90deg,var(--mp-composer-accent,var(--dsw-alias-state-business-primary)) calc(var(--remote-fill,0%) * 1.16 - 16%),var(--dsw-alias-label-tertiary) calc(var(--remote-fill,0%) * 1.16));-webkit-background-clip:text;background-clip:text}',
  '.mp-composer-lyric-trans{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;font-size:calc(11px + var(--dsh-content-font-delta-secondary,0px));color:var(--dsw-alias-label-tertiary)}',
  '.mp-composer-lyric-trans::before{content:"·";margin-right:5px;opacity:.6}',
  '.mp-composer-lyrics.is-empty{display:none}',
  '.mp-composer-cluster{display:flex;align-items:center;gap:2px}',
  // The composer's queue opens in the top layer (popover); the wrapper carries no chrome of
  // its own, the queue surface inside it stays the panel's one queue.
  '.mp-composer-queue-pop{margin:0;padding:0;border:0;background:transparent;overflow:visible}',
  '.mp-cbtn{height:28px;min-width:28px;padding:0 6px;display:inline-flex;align-items:center;justify-content:center;gap:5px;border:0;border-radius:8px;background:transparent;color:var(--dsw-alias-label-secondary,#a1a1aa);font-size:12px;cursor:pointer;max-width:150px;overflow:hidden}',
  '.mp-cbtn:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(255,255,255,.08));color:var(--dsw-alias-label-primary,#f4f4f5)}',
  '.mp-cbtn span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
  '.mp-cbtn .mp-cbtn-glyph{position:relative;display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;flex:none;overflow:visible}',
  '.mp-cbtn-ring{position:absolute;inset:0;width:20px;height:20px;transform:rotate(-90deg);pointer-events:none;overflow:visible}',
  '.mp-cbtn-ring circle{fill:none;stroke-width:2}',
  '.mp-cbtn-ring-track{stroke:var(--dsw-alias-border-l2,rgba(255,255,255,.16))}',
  '.mp-cbtn-ring-fill{stroke:var(--mp-composer-accent,var(--dsw-alias-state-business-primary,#7aaaff));stroke-linecap:round;transition:stroke-dashoffset .25s linear}',
  '.mp-cbtn-glyph>svg:last-child{position:relative;z-index:1}',
  '.mp-side-icon{position:static;display:grid;place-items:center;width:16px;height:16px}',
  '.mp-audio-host{position:fixed;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);opacity:0;pointer-events:none}',
]
