// 替身上游：src/components/modal/settings/kit/Select.tsx
import { controls, useControlName } from '../../../../shims/studioControls'
import type { Select as Upstream } from '../../../../../../folia/src/components/modal/settings/kit/Select'

export const Select: typeof Upstream = ({ name, ...props }) => {
  const label = useControlName()
  return <span className="mp-studio-ui"><controls.KitSelect {...props} label={[label, name].filter(Boolean).join(' ')} /></span>
}
export default Select
