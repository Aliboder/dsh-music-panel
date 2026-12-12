var THEME_AMBIENT_LYRICS = [
  '.mp-ambient-lyrics-delay{width:6em}',
  '.mp-ambient-fullscreen{position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:0;border:0;box-sizing:border-box;overflow:hidden;pointer-events:none;color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-base)}',
  '.mp-ambient-fullscreen:popover-open{animation:mp-ambient-lyrics-enter .36s ease-out}',
  '.mp-ambient-fullscreen::backdrop{pointer-events:none;background:transparent}',
  '@keyframes mp-ambient-lyrics-enter{from{opacity:0}to{opacity:1}}',
  '.mp-ambient-chat{position:absolute;inset:0;z-index:0;overflow:hidden;pointer-events:none;opacity:.18}',
  // The scrollport paints after the background. Keep z-index auto so chat menus can
  // still rise over shell chrome, as they do without the plugin.
  '[data-conversation-content]:has(.mp-ambient-chat:not(:empty)) [data-conversation-scroll]{position:relative}',
  '.mp-ambient-stage,.mp-ambient-lyric-picture{position:absolute;inset:0;overflow:hidden;pointer-events:none}',
  '.mp-ambient-stage{contain:layout paint}',
].join('\n')
