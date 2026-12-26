P3_CSS += `
.mpv3-listening{container:stats / inline-size;font-variant-numeric:tabular-nums}
.mpv3-listening .mpv3-page-head{justify-content:space-between;flex-wrap:wrap;padding-inline:0}
.mpv3-stats-overview{background:linear-gradient(125deg,color-mix(in srgb,var(--dsw-alias-link) 8%,var(--dsw-alias-bg-layer-1)),var(--dsw-alias-bg-layer-1) 74%);color:var(--dsw-alias-label-primary);border:.5px solid var(--dsw-alias-border-l1);border-radius:var(--dsw-radius-lg);padding:18px 22px 14px}
.mpv3-stats-metrics{display:grid;grid-template-columns:1.23fr .96fr 1.16fr}
.mpv3-stats-metric{min-width:0;display:flex;flex-direction:column;gap:4px;padding-inline:clamp(12px,3cqi,32px);color:var(--dsw-alias-label-secondary);font-size:13px;line-height:20px}
.mpv3-stats-metric+.mpv3-stats-metric{border-inline-start:.5px solid var(--dsw-alias-border-l1)}
.mpv3-stats-metric:first-child{padding-inline-start:0}
.mpv3-stats-metric:last-child{padding-inline-end:0}
.mpv3-stats-metric>*{white-space:nowrap;text-overflow:ellipsis;overflow:hidden}
.mpv3-stats-caption{display:flex;gap:6px;align-items:center}
.mpv3-stats-caption svg{flex-shrink:0;color:var(--dsw-alias-link)}
.mpv3-stats-metric strong{font-size:27px;line-height:36px;font-weight:500;color:var(--dsw-alias-label-primary)}
.mpv3-stats-metric:first-child strong{font-size:14px;line-height:20px;word-spacing:2px}
.mpv3-stats-metric:first-child strong span{font-size:30px;line-height:36px;font-weight:600;color:var(--dsw-alias-link)}
.mpv3-stats-metric:last-child strong{font-size:23px;line-height:36px}
.mpv3-stats-metric>span:last-child{margin-top:auto;color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px}
.mpv3-stats-overview>.mpv3-stats-hours,.mpv3-stats-overview>.mpv3-stats-note{margin-top:16px;border-top:.5px solid var(--dsw-alias-border-l1)}
.mpv3-stats-hours{width:100%;min-width:0;padding-top:14px;font-variant-numeric:tabular-nums}
.mpv3-stats-line{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;color:var(--dsw-alias-label-secondary);font-size:13px;line-height:20px}
.mpv3-stats-line strong{font-size:14px;line-height:22px;color:var(--dsw-alias-label-primary);font-weight:500}
.mpv3-stats-peak b{color:var(--dsw-alias-link);font-weight:500}
.mpv3-stats-plot{display:grid;grid-template-columns:repeat(24,minmax(0,1fr));padding-top:12px}
.mpv3-stats-hour{min-width:0;display:flex;flex-direction:column;align-items:center;color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px;gap:5px}
.mpv3-stats-column{display:flex;align-items:end;justify-content:center;width:100%;height:62px;border-bottom:.5px solid var(--dsw-alias-border-l1)}
.mpv3-stats-column i{width:66%;max-width:32px;border-radius:var(--dsw-radius-xs) var(--dsw-radius-xs) 0 0;background:linear-gradient(var(--dsw-alias-link),color-mix(in srgb,var(--dsw-alias-link) 64%,var(--dsw-alias-bg-layer-1)));opacity:.54;transition:opacity .15s}
.mpv3-stats-hour.is-current i{background:var(--dsw-alias-link);opacity:1}
.mpv3-stats-hour.is-current{color:var(--dsw-alias-link)}
.mpv3-stats-tools{margin:20px 0 12px}
.mpv3-stats-controls{display:flex;align-items:center;gap:8px;max-width:100%;flex-wrap:wrap}
.mpv3-stats-note{padding:10px 0;color:var(--dsw-alias-label-secondary);font-size:13px;line-height:20px}
.mpv3-stats-list{list-style:none;padding:0;margin:0;display:grid;gap:2px;grid-template-columns:minmax(0,1fr)}
.mpv3-stats-row{position:relative;display:flex;align-items:center;gap:14px;min-width:0;padding:9px 8px;border-radius:var(--dsw-radius-md);font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary);transition:background-color .15s}
.mpv3-stats-row strong{font-size:14px;line-height:22px;color:var(--dsw-alias-label-primary);font-weight:500}
.mpv3-stats-place{flex:0 0 26px;text-align:center;color:var(--dsw-alias-label-tertiary);font-size:13px;line-height:20px}
.mpv3-stats-row:nth-child(-n+3) .mpv3-stats-place{color:var(--dsw-alias-link);font-weight:500}
.mpv3-stats-cover{display:grid;place-items:center;flex:0 0 40px;height:40px;border-radius:var(--dsw-radius-sm);overflow:hidden;background:color-mix(in srgb,var(--dsw-alias-link) 10%,var(--dsw-alias-bg-layer-1));color:var(--dsw-alias-link)}
.mpv3-stats-cover.is-artist{border-radius:50%;corner-shape:round}
.mpv3-stats-cover img{display:block;width:100%;height:100%;object-fit:cover}
.mpv3-stats-name{flex:1;min-width:0}
.mpv3-stats-name>*,.mpv3-stats-values>*,.mpv3-stats-date>*{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mpv3-stats-meter{flex:0 1 22%;height:5px;border-radius:var(--dsw-radius-xs);background:var(--dsw-alias-bg-layer-3);overflow:hidden}
.mpv3-stats-meter i{display:block;border-radius:inherit;height:100%;background:var(--dsw-alias-link);opacity:.72}
.mpv3-stats-values{text-align:end;flex:0 0 140px;min-width:0}
.mpv3-stats-date{flex:0 0 92px;padding-inline-start:6px}
.mpv3-stats-row.is-log .mpv3-stats-values{flex-basis:auto}
.mpv3-stats-action-label{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden;white-space:nowrap}
.mpv3-stats-row.is-playable .mpv3-stats-action::after{content:"";position:absolute;inset:0;border-radius:var(--dsw-radius-md);z-index:1}
.mpv3-stats-action:focus-visible::after{outline:var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color);outline-offset:-2px}
@media (hover:hover){
  .mpv3-stats-row.is-playable:hover{background:var(--dsw-alias-interactive-bg-hover)}
  .mpv3-stats-row.is-playable:hover .mpv3-stats-meter i{opacity:1}
}
.mpv3-stats-list .mpv3-stats-row.is-current{background:color-mix(in srgb,var(--dsw-alias-link) 10%,var(--dsw-alias-bg-layer-1))}
.mpv3-stats-row.is-current .mpv3-stats-name strong,.mpv3-stats-status{color:var(--dsw-alias-link)}
.mpv3-stats-row.is-current .mpv3-stats-meter i{opacity:1}
.mpv3-stats-row.is-unavailable .mpv3-stats-name strong,.mpv3-stats-row.is-unavailable .mpv3-stats-cover{color:var(--dsw-alias-label-secondary)}
.mpv3-stats-row.is-unavailable .mpv3-stats-meter i{background:var(--dsw-alias-label-tertiary)}
.mpv3-stats-pages{display:flex;justify-content:center;align-items:center;gap:12px;margin-top:16px;font-size:13px;line-height:20px;color:var(--dsw-alias-label-secondary)}
@container stats (max-width:680px){
  .mpv3-stats-overview{padding:14px 16px 10px}
  .mpv3-stats-metric{padding-inline:12px}
  .mpv3-stats-metric strong,.mpv3-stats-metric:first-child strong span,.mpv3-stats-metric:last-child strong{font-size:20px;line-height:30px}
  .mpv3-stats-metric:first-child strong{font-size:12px;line-height:18px;word-spacing:normal}
  .mpv3-stats-meter{flex-basis:17%}
  .mpv3-stats-values{flex-basis:128px}
  .mpv3-stats-row{gap:8px}
}
@container stats (max-width:590px){
  .mpv3-stats-meter{display:none}
  .mpv3-stats-values{flex:0 1 auto;max-width:40%}
  .mpv3-stats-row{padding-inline:2px}
  .mpv3-stats-row.is-log .mpv3-stats-cover{flex-basis:32px;height:32px}
  .mpv3-stats-controls{margin-inline-start:auto}
  .mpv3-stats-date{flex-basis:86px}
}
@container stats (max-width:490px){
  .mpv3-stats-metrics{grid-template-columns:1fr 1fr;row-gap:12px}
  .mpv3-stats-metric{gap:1px}
  .mpv3-stats-metric:first-child{grid-column:1/-1;padding:0}
  .mpv3-stats-metric:first-child strong span{font-size:26px;line-height:32px}
  .mpv3-stats-metric:first-child>span:last-child{display:none}
  .mpv3-stats-metric:nth-child(2){border:0;padding-inline-start:0}
  .mpv3-stats-hours .mpv3-stats-line{gap:4px;font-size:12px;line-height:18px}
  .mpv3-stats-column{height:50px}
  .mpv3-stats-tools{margin:14px 0 8px}
  .mpv3-stats-controls{width:100%;justify-content:space-between}
}
@container stats (max-width:410px){
  .mpv3-stats-cover{flex-basis:32px;height:32px}
  .mpv3-stats-date{flex-basis:76px;padding:0}
  .mpv3-stats-row{gap:6px}
  .mpv3-stats-row,.mpv3-stats-row strong{font-size:12px;line-height:18px}
  .mpv3-stats-place{flex-basis:18px}
}
`
