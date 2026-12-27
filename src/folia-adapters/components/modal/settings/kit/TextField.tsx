// 替身上游：src/components/modal/settings/kit/TextField.tsx
import { controls, useControlName } from '../../../../shims/studioControls'
import { useFieldCommit, type TextField as Upstream } from '../../../../../../folia/src/components/modal/settings/kit/TextField'
export { useFieldCommit, FIELD_CLASS, FIELD_SURFACE_CLASS } from '../../../../../../folia/src/components/modal/settings/kit/TextField'

export const TextField: typeof Upstream = ({ value, onChange, onCommit, ...props }) => {
  const label = useControlName()
  const commit = useFieldCommit(value, onCommit)
  return <span className="mp-studio-ui mp-studio-field">
    <controls.KitInput {...props} value={value} label={label}
      inputProps={{ spellCheck: false, onFocus: commit.enter }} onBlur={commit.finish}
      onChange={next => { commit.typed(); onChange(next) }}
      onKeyDown={e => { if (e.key === 'Enter' && !e.nativeEvent.isComposing && e.keyCode !== 229) commit.finish() }} />
  </span>
}
export default TextField
