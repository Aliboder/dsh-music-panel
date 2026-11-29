/**
 * Folia 登录窗的面板：平台列 + 二维码块 + 消息块，全部使用 Folia 原组件；
 * 外层窗口/DSH 主题由插件适配。
 */
import React from 'react'
import { PlatformColumn } from '../../folia/src/components/login/window/PlatformColumn'
import { LoginTile } from '../../folia/src/components/login/window/LoginTile'
import LoginMessage from '../../folia/src/components/login/window/LoginMessage'
import { rowStatus } from '../../folia/src/components/login/platformRows'
import { loginScene, sceneHeadline, stepMarks } from '../../folia/src/components/login/window/loginView'
import loginCss from '../../folia/src/components/login/login.css'
import loginTailwind from './login-tailwind.css'

export const css = String(loginTailwind || '') + '\n' + String(loginCss || '') + `
.mp-folia-login-panel, .mp-folia-login-panel * { box-sizing: border-box; }
.mp-folia-login-panel button, .mp-folia-login-panel input { font: inherit; color: inherit; }
.mp-folia-login-panel button { border: 0; background: transparent; padding: 0; cursor: pointer; }
.mp-folia-login-panel {
  display: flex; align-items: stretch; width: min(760px, 94vw); height: min(540px, 72vh);
  overflow: hidden; border-radius: 16px; color: var(--dsw-alias-label-primary, #f4f4f5);
  --st-t1: var(--dsw-alias-label-primary, #f4f4f5);
  --st-t2: var(--dsw-alias-label-secondary, #c8c9cc);
  --st-t3: var(--dsw-alias-label-tertiary, #9aa0a6);
  --st-line: var(--dsw-alias-border-l1, rgba(255,255,255,.10));
  --st-line2: var(--dsw-alias-border-l2, rgba(255,255,255,.16));
  --st-fill: var(--dsw-alias-interactive-bg-hover, rgba(255,255,255,.06));
  --st-fill2: var(--dsw-alias-interactive-bg-active, rgba(255,255,255,.10));
  --st-card: var(--dsw-alias-bg-layer-1, #232324);
  --st-fill3: var(--dsw-alias-bg-layer-2, rgba(255,255,255,.04));
  --login-edge: var(--dsw-alias-bg-layer-1, #232324);
  --st-ok: var(--dsw-alias-state-success-primary, #4ade80);
  --st-warn: var(--dsw-alias-state-warning-primary, #fbbf24);
  --st-err: var(--dsw-alias-state-error-primary, #f87171);
  --st-dur-move: 160ms; --st-dur-unfold: 180ms; --st-dur-show: 220ms;
  --st-ease-out: cubic-bezier(.2,.8,.2,1); --st-ease-standard: cubic-bezier(.4,0,.2,1);
  --login-pc: var(--dsw-alias-state-business-primary, #7aaaff);
  --login-on-pc: #fff;
}
.mp-folia-login-panel > :first-child {
  width: 228px; flex: none; box-sizing: border-box; padding: 12px;
  border-right: .5px solid var(--dsw-alias-border-l1, rgba(255,255,255,.08));
  background: var(--dsw-alias-bg-layer-2, rgba(255,255,255,.03));
}
.mp-folia-login-main { flex: 1; min-width: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; padding: 20px 24px; box-sizing: border-box; overflow-y: auto; }
.mp-folia-login-panel .mp-folia-login-btn { height: 30px; padding: 0 12px; border-radius: 8px; border: .5px solid var(--dsw-alias-border-l2, rgba(255,255,255,.16)); background: transparent; color: inherit; font-size: 12px; }
.mp-folia-login-panel .mp-folia-login-btn.is-primary { background: var(--dsw-alias-brand-primary, #f4f4f5); color: var(--dsw-alias-label-primary-foreground, #1a1a1e); border-color: transparent; }
.mp-folia-login-panel .mp-folia-login-segmented { display: flex; gap: 4px; }
.mp-folia-login-panel .mp-folia-login-segment { height: 26px; padding: 0 10px; border-radius: 7px; border: 0; background: transparent; color: var(--st-t2); }
.mp-folia-login-panel .mp-folia-login-segment.is-on { background: var(--st-fill2); color: var(--st-t1); }
`

function LoginPanel(props: any) {
  const rows = Array.isArray(props.rows) ? props.rows : []
  const providerId = props.providerId || null
  const chosenRow = rows.find((row: any) => row.providerId === providerId) || null
  const status = rowStatus(chosenRow)
  const scene = providerId === null
    ? 'none'
    : loginScene({
        lead: props.lead || 'sign-in',
        phase: props.phase || 'code',
        inBrowser: false,
        failed: Boolean(props.failure),
        providerId,
        setup: false,
      })
  const headline = props.headline || (props.failure ? props.failure.message : '') || (providerId ? (chosenRow?.displayName || providerId) : '')
  const actions = Array.isArray(props.actions) ? props.actions : []
  return React.createElement('div', { className: 'mp-folia-login-panel' },
    React.createElement(PlatformColumn, {
      rows,
      chosenId: providerId,
      lie: props.narrow === true ? 'row' : 'column',
      onChoose: (row: any) => props.onChoose && props.onChoose(row.providerId),
    }),
    React.createElement('div', { className: 'mp-folia-login-main' },
      React.createElement(LoginTile, {
        scene,
        providerId,
        label: providerId || '',
        inBrowser: false,
        codeImage: props.codeImage || '',
        user: chosenRow?.user || null,
        failedKind: props.failure?.kind || null,
        onRefreshCode: props.onRefresh,
        refreshLabel: props.refreshLabel || '刷新二维码',
        pendingText: props.pendingText || '',
      }),
      React.createElement(LoginMessage, {
        sceneKey: providerId + ':' + scene + ':' + (props.failure?.message || ''),
        headline,
        note: props.note || '',
        quote: props.quote,
        actions,
        waitFor: null,
        details: props.details,
        steps: stepMarks(scene, false, false),
      }),
    ),
  )
}

export { LoginPanel }
