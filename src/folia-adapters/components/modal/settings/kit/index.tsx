// 替身上游：src/components/modal/settings/kit/index.ts。町景原版取景条复用 DSH 界面原语和现有参数滑杆。
import React from 'react'
type Components = Record<'Button' | 'Segmented' | 'Switch' | 'Range', React.ElementType>
let host: Components
export function connectCameraControls(components: Components) { host = components }

export function Button({ children, tip, onClick }) {
  return <host.Button variant="ghost" onClick={onClick} title={tip}>{children || tip}</host.Button>
}
export function Segmented(props) { return <host.Segmented {...props} /> }
export function Toggle({ checked, onChange }) {
  return <host.Switch value={checked} label={globalThis.MP_FOLIA_T('options.machiCameraMotion')} onChange={onChange} />
}
export function Tabs({ tabs, activeId, onSelect, action, label, className }) {
  return <div className={className} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, paddingBlock: 10 }}>
    <host.Segmented options={tabs.map(({ id, label }) => ({ value: id, label }))} label={label} value={activeId} onChange={onSelect} />
    {action}
  </div>
}
export function Slider({ value, min, max, step, disabled, format, onChange }) {
  return <div style={{ width: '100%' }}>
    <host.Range format={format} control={{ props: {
      value, min, max, step, disabled, onChange: event => onChange(Number(event.target.value)),
    } }} />
  </div>
}
