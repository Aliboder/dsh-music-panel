// 替身上游：src/components/modal/settings/kit/Tooltip.tsx
import { isValidElement } from 'react'
import { controls } from '../../../../shims/studioControls'
import type { Tooltip as Upstream } from '../../../../../../folia/src/components/modal/settings/kit/Tooltip'

export const Tooltip: typeof Upstream = ({ text, children, className = '' }) => {
  // StudioWindow 返回、Sheet 关闭、VisPlayground 暂停均把图标按钮直接放在 Tooltip 内。
  const button = isValidElement<React.ButtonHTMLAttributes<HTMLButtonElement>>(children) && children.type === 'button' ? children.props : null
  const anchor = <span className={className + ' mp-studio-ui'} title={controls.Tooltip ? undefined : text}>
    {button ? <controls.Button variant="ghost" onClick={button.onClick} aria-label={button['aria-label']}
      aria-disabled={button['aria-disabled']} disabled={button.disabled}>{button.children}</controls.Button> : children}
  </span>
  return text && controls.Tooltip
    ? <controls.Tooltip label={text} side="top" delayMs={350} portal>{anchor}</controls.Tooltip>
    : anchor
}
export default Tooltip
