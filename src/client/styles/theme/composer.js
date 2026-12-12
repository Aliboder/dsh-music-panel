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
  '.mp-composer-lyrics{display:flex;align-items:center;gap:6px;box-sizing:border-box;width:calc(100% - var(--dsh-composer-side-clearance,0px) - var(--dsh-composer-side-clearance,0px));max-width:var(--dsh-composer-card-max-width,100%);flex:0 0 auto;min-height:calc(24px + var(--dsh-content-font-delta,0px));margin:0 auto 6px;padding:0 2px;color:var(--dsw-alias-label-secondary,#cfd3d6);font-family:var(--dsw-font-family,inherit);font-size:calc(12px + var(--dsh-content-font-delta,0px));line-height:calc(20px + var(--dsh-content-font-delta,0px));overflow:visible;white-space:nowrap;position:relative;z-index:2}',
  '.mp-composer-lyric-icon{display:inline-flex;align-items:center;justify-content:center;flex:none;color:var(--mp-composer-accent,var(--dsw-alias-label-tertiary,#8a8a93));opacity:.9}',
  '.mp-composer-lyric-icon svg{width:calc(12px + var(--dsh-content-font-delta,0px));height:calc(12px + var(--dsh-content-font-delta,0px))}',
  '.mp-composer-lyric-viewport{position:relative;display:inline-flex;align-items:center;flex:0 1 auto;min-width:0;max-width:100%;height:calc(22px + var(--dsh-content-font-delta,0px));padding-inline:5px;overflow:hidden;-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 4%,#000 96%,transparent 100%);mask-image:linear-gradient(to bottom,transparent 0,#000 4%,#000 96%,transparent 100%)}',
  '.mp-composer-lyric-layer{display:inline-flex;align-items:center;gap:6px;max-width:100%;white-space:nowrap}',
  '.mp-composer-lyric-layer.is-entering{animation:mp-composer-lyric-enter .32s cubic-bezier(.22,.8,.24,1) both}',
  '.mp-composer-lyric-layer.is-leaving{position:absolute;left:0;top:0;animation:mp-composer-lyric-leave .32s cubic-bezier(.22,.8,.24,1) both;pointer-events:none;color:var(--dsw-alias-label-tertiary,#8a8a93)}',
  // 不要在这里 overflow:hidden：放大后的词会超出内容盒，由视口的左右内边距负责留白，
  // 否则行尾最后一个词的右侧会被裁掉一小截（用户截图里的问题）。
  // 原文不参与收缩：被压窄的盒子留着 nowrap 的文字，文字会画到译文身上（重叠）。
  // overflow 仍然不开（放大后的词要能溢出内容盒）；原文自己超长时由视口 overflow:hidden
  // 兜底，和没有译文时是同一种表现。译文先让位：放不下就省略，挤没了就整段不显示。
  '.mp-composer-lyric-main{flex:0 0 auto;min-width:0}',
  '.mp-composer-lyric-trans{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;font-size:calc(11px + var(--dsh-content-font-delta-secondary,0px));color:var(--dsw-alias-label-tertiary,#8a8a93)}',
  '.mp-composer-lyric-trans::before{content:"·";margin-right:5px;opacity:.6}',
  '@keyframes mp-composer-lyric-enter{from{opacity:.25;transform:translate3d(0,100%,0)}to{opacity:1;transform:translate3d(0,0,0)}}',
  '@keyframes mp-composer-lyric-leave{from{opacity:1;transform:translate3d(0,0,0)}to{opacity:.18;transform:translate3d(0,-100%,0)}}',
  '@media (prefers-reduced-motion:reduce){.mp-composer-lyric-layer.is-entering{animation:none}.mp-composer-lyric-layer.is-leaving{display:none;animation:none}}',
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
