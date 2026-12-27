// 替身上游：src/components/modal/settings/kit/Button.tsx
import { controls } from '../../../../shims/studioControls'
import { Tooltip } from './Tooltip'
import type { Button as Upstream } from '../../../../../../folia/src/components/modal/settings/kit/Button'

export const Button: typeof Upstream = ({ onClick, variant, icon: Icon, tip, disabled, children }) => (
  <Tooltip text={tip} className="inline-flex shrink-0">
    <controls.Button onClick={onClick} variant={variant === 'quiet' ? 'ghost' : variant || 'outline'}
      aria-label={children ? undefined : tip} disabled={disabled}>
      {Icon && <Icon size={16} />}{children}
    </controls.Button>
  </Tooltip>
)
export default Button
