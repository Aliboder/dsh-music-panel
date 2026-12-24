P3_CSS += `
.mpv3-listening{container:stats / inline-size;font-variant-numeric:tabular-nums}
.mpv3-listening .mpv3-page-head{justify-content:space-between;flex-wrap:wrap;padding-inline:0}
.mpv3-stats-overview{background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);border:.5px solid var(--dsw-alias-border-l1);border-radius:var(--dsw-radius-lg);padding:16px 20px}
.mpv3-stats-metrics{display:grid;grid-template-columns:1.2fr 1fr 1.1fr;gap:16px}
.mpv3-stats-metric{min-width:0;display:flex;flex-direction:column;gap:4px;color:var(--dsw-alias-label-secondary);font-size:13px;line-height:20px}
.mpv3-stats-metric strong{font-size:21px;line-height:28px;font-weight:500;color:var(--dsw-alias-label-primary)}
.mpv3-stats-metric:first-child strong{color:var(--dsw-alias-brand-text)}
.mpv3-stats-metric>*{white-space:nowrap;text-overflow:ellipsis;overflow:hidden}
.mpv3-stats-overview>.mpv3-stats-hours,.mpv3-stats-overview>.mpv3-stats-note{margin-top:16px;border-top:.5px solid var(--dsw-alias-border-l1)}
.mpv3-stats-hours{width:100%;min-width:0;padding-top:12px;font-variant-numeric:tabular-nums}
.mpv3-stats-line{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;color:var(--dsw-alias-label-secondary);font-size:13px;line-height:20px}
.mpv3-stats-line strong{font-size:14px;line-height:22px;color:var(--dsw-alias-label-primary);font-weight:500}
.mpv3-stats-plot{display:grid;grid-template-columns:repeat(24,minmax(0,1fr));padding-top:12px}
.mpv3-stats-hour{min-width:0;display:flex;flex-direction:column;align-items:center;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px;gap:4px}
.mpv3-stats-column{display:flex;align-items:end;justify-content:center;width:100%;height:68px;border-bottom:.5px solid var(--dsw-alias-border-l1)}
.mpv3-stats-column i{width:64%;max-width:28px;border-radius:var(--dsw-radius-xs) var(--dsw-radius-xs) 0 0;background:var(--dsw-alias-brand-primary);opacity:.4}
.mpv3-stats-hour.is-current i{opacity:1}
.mpv3-stats-tools{margin:20px 0 8px}
.mpv3-stats-note{padding-top:12px;color:var(--dsw-alias-label-secondary);font-size:13px;line-height:20px}
.mpv3-stats-list{list-style:none;padding:0;margin:0}
.mpv3-stats-row{display:flex;gap:12px;align-items:center;padding:10px 2px;border-bottom:.5px solid var(--dsw-alias-border-l1);font-size:13px;line-height:20px;color:var(--dsw-alias-label-secondary)}
.mpv3-stats-row strong{font-size:14px;line-height:22px;color:var(--dsw-alias-label-primary);font-weight:500}
.mpv3-stats-place{flex:0 0 24px;text-align:center}
.mpv3-stats-row:nth-child(-n+3) .mpv3-stats-place{color:var(--dsw-alias-brand-text);font-weight:500}
.mpv3-stats-cover>div{display:grid;place-items:center;width:38px;height:38px;border-radius:var(--dsw-radius-sm);overflow:hidden;background:var(--dsw-alias-bg-layer-2)}
.mpv3-stats-cover img{display:block;width:100%;height:100%;object-fit:cover}
.mpv3-stats-name{flex:1;min-width:0}
.mpv3-stats-name>*,.mpv3-stats-values>*,.mpv3-stats-date>*{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mpv3-stats-meter{flex:0 1 20%;height:4px;border-radius:var(--dsw-radius-xs);background:var(--dsw-alias-bg-layer-3)}
.mpv3-stats-meter i{display:block;border-radius:inherit;height:100%;background:var(--dsw-alias-brand-primary)}
.mpv3-stats-values{text-align:end;min-width:112px}
.mpv3-stats-play{display:flex;justify-content:center;flex:0 0 28px}
.mpv3-stats-date{flex:0 0 104px}
.mpv3-stats-pages{display:flex;justify-content:center;align-items:center;gap:12px;margin-top:16px;font-size:13px;line-height:20px;color:var(--dsw-alias-label-secondary)}
@container stats (max-width:590px){
  .mpv3-stats-overview{padding:14px}
  .mpv3-stats-metrics{grid-template-columns:1.3fr .8fr 1fr;gap:8px}
  .mpv3-stats-metric strong{font-size:17px;line-height:24px}
  .mpv3-stats-meter{display:none}
  .mpv3-stats-row{gap:8px}
  .mpv3-stats-values{min-width:0}
  .mpv3-stats-date{flex-basis:86px}
}
@container stats (max-width:410px){
  .mpv3-stats-metrics{grid-template-columns:1fr 1fr}
  .mpv3-stats-metric:first-child{grid-column:1/-1}
  .mpv3-stats-metric:first-child span:last-child,.mpv3-stats-cover{display:none}
  .mpv3-stats-date{flex-basis:auto}
  .mpv3-stats-row{gap:6px}
  .mpv3-stats-row,.mpv3-stats-row strong{font-size:12px;line-height:18px}
  .mpv3-stats-place{flex-basis:18px}
}
`
