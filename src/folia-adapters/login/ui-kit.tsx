/** Folia 登录窗用到的 settings kit 的插件适配（DSH 宿主主题下只保结构）。 */
import React from 'react'

const cx = (...parts: Array<string | false | null | undefined>) => parts.filter(Boolean).join(' ')
export const Button = (props: any) => React.createElement('button', {
  type: 'button',
  className: cx('mp-folia-login-btn', props.variant === 'primary' ? 'is-primary' : '', props.className),
  disabled: props.disabled === true,
  onClick: props.onClick,
}, props.children)
export const CopyButton = Button
export const TextField = (props: any) => React.createElement('input', {
  className: cx('mp-folia-login-input', props.className),
  value: props.value,
  placeholder: props.placeholder,
  onChange: props.onChange,
})
export const Tooltip = (props: any) => React.createElement('span', { className: props.className, title: props.label }, props.children)
export const Segmented = (props: any) => React.createElement('div', { className: 'mp-folia-login-segmented' },
  (props.options || []).map((option: any) => React.createElement('button', {
    key: option.value,
    type: 'button',
    className: cx('mp-folia-login-segment', option.value === props.value && 'is-on'),
    onClick: () => props.onChange && props.onChange(option.value),
  }, option.label)),
)
export const Status = (props: any) => React.createElement('span', { className: props.className }, props.children)
export const Unfold = (props: any) => React.createElement('div', { hidden: !props.open }, props.children)
export const settingsTokens = {}
export const useSettingsKitTheme = () => ({})
export const onAccentColor = () => 'currentColor'
export const KIT_EASE = 'ease'
export const KIT_MOTION = {}
export const useKitReducedMotion = () => false
