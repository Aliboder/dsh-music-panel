/**
 * theme: 聊天背景与待机全屏的歌词舞台。
 *
 * 主题分片：聊天层是 `position:absolute` 的空锚点（不占布局），靠宿主 `[data-conversation-content]`
 * 的 `position:relative` 铺满会话列；正文在它之后绘制，所以可读性由层序保证，不靠遮挡。
 */

var MP_THEME_CSS_AMBIENT_LYRICS = [
  '.mp-ambient-delay{width:6em}',
  // 待机全屏：顶层 popover 盖满窗口；输入由运行时在窗口捕获阶段吞掉，这里只负责画。
  '.mp-ambient-fullscreen{position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:0;border:0;box-sizing:border-box;overflow:hidden;pointer-events:none;color:var(--dsw-alias-label-primary,#f4f4f5);background:var(--dsw-alias-bg-base,#151517)}',
  '.mp-ambient-fullscreen:popover-open{animation:mp-ambient-enter .36s ease-out}',
  '.mp-ambient-fullscreen::backdrop{pointer-events:none;background:transparent}',
  '@keyframes mp-ambient-enter{from{opacity:0}to{opacity:1}}',
  '@media (prefers-reduced-motion:reduce){.mp-ambient-fullscreen:popover-open{animation:none}}',
  // 聊天背景：锚点铺满会话列，0.18 的透明度让正文仍然清晰；层级由文件头的宿主契约决定。
  '.mp-ambient-chat{position:absolute;inset:0;z-index:0;overflow:hidden;pointer-events:none;opacity:.18}',
  '[data-conversation-content]:has(.mp-ambient-chat:not(:empty)) [data-conversation-scroll]{position:relative}',
  '.mp-ambient-stage,.mp-ambient-lyric-picture{position:absolute;inset:0;overflow:hidden;pointer-events:none}',
  '.mp-ambient-stage{contain:layout paint}',
].join('\n')
