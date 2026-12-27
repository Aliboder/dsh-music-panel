// 替身上游：src/components/modal/settings/kit/kitTheme.ts
// 设置控件随 DSH 主题，歌词画布仍由 VisPlayground 的 previewTheme 驱动。
import type { CSSProperties } from 'react'
export { SettingsKitThemeContext, useSettingsKitTheme, SAMPLE_COVERS, onAccentColor } from '../../../../../../folia/src/components/modal/settings/kit/kitTheme'

export const settingsTokens = (): CSSProperties => ({
  '--st-win': 'var(--dsw-alias-bg-layer-1)',
  '--st-side': 'var(--dsw-alias-bg-base)',
  '--st-card': 'var(--dsw-alias-settings-card-fill)',
  '--st-menu': 'var(--dsw-menu-surface-fill, var(--dsw-alias-bg-layer-2))',
  '--st-raise': 'var(--dsw-alias-bg-layer-3)',
  '--st-knob': 'var(--dsw-alias-switch-thumb)',
  '--st-pv': 'var(--dsw-alias-bg-base)',
  '--st-ok': 'var(--dsw-alias-state-success-primary)',
  '--st-warn': 'var(--dsw-alias-state-warn-primary)',
  '--st-err': 'var(--dsw-alias-state-error-primary)',
  '--st-t1': 'var(--dsw-alias-label-primary)',
  '--st-t2': 'var(--dsw-alias-label-secondary)',
  '--st-t3': 'var(--dsw-alias-label-tertiary)',
  '--st-line': 'var(--dsw-alias-settings-card-stroke)',
  '--st-line2': 'var(--dsw-alias-border-l3)',
  '--st-fill': 'var(--dsw-alias-interactive-bg-hover)',
  '--st-fill2': 'var(--dsw-alias-interactive-bg-active)',
  '--st-track': 'var(--dsw-alias-border-l2)',
  '--st-accent': 'var(--dsw-alias-state-business-primary)',
  '--st-on-accent': 'var(--dsw-alias-label-on-color)',
} as CSSProperties)
