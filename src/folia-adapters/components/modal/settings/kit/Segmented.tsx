// 替身上游：src/components/modal/settings/kit/Segmented.tsx
import { controls, useControlName } from '../../../../shims/studioControls'
import type { Segmented as Upstream } from '../../../../../../folia/src/components/modal/settings/kit/Segmented'

export const Segmented: typeof Upstream = ({ value, options, onChange, fill, disabled }) => {
  const label = useControlName()
  const items = options.map(option => option.icon ? {
    ...option, label: <span className="mp-studio-option">{option.icon}{option.label}</span>,
  } : option)
  return <span className={'mp-studio-ui mp-studio-segments' + (fill ? ' is-fill' : '')}>
    <controls.KitSegmented label={label || options.map(option => option.label).join(' / ')}
      options={items} value={value} onChange={onChange} disabled={disabled} />
  </span>
}
export default Segmented
