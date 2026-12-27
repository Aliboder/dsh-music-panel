// 替身上游：src/components/modal/settings/kit/Toggle.tsx
import { controls, useControlName } from '../../../../shims/studioControls'
import type { Toggle as Upstream } from '../../../../../../folia/src/components/modal/settings/kit/Toggle'

export const Toggle: typeof Upstream = ({ checked, onChange, disabled, labelledBy }) => {
  const label = useControlName(labelledBy)
  return <span className="mp-studio-ui"><controls.Switch value={checked} onChange={onChange} disabled={disabled} label={label} /></span>
}
export default Toggle
