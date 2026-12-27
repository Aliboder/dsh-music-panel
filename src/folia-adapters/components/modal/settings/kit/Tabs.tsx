// 替身上游：src/components/modal/settings/kit/Tabs.tsx
import { useId, useLayoutEffect, useRef } from 'react'
import { controls } from '../../../../shims/studioControls'
import type { Tabs as Upstream } from '../../../../../../folia/src/components/modal/settings/kit/Tabs'

export const Tabs: typeof Upstream = ({ tabs, label, activeId, onSelect, action }) => {
  const id = useId()
  const root = useRef<HTMLDivElement>(null)
  const items = tabs.map(tab => ({
    value: tab.id, label: <span className="mp-studio-tab">{tab.label}</span>, id: id + tab.id, panelId: id + 'panel',
  }))
  useLayoutEffect(() => {
    const strip = root.current
    const body = strip?.nextElementSibling
    if (body?.classList.contains('st-scroll')) {
      body.id = id + 'panel'
      body.setAttribute('role', 'tabpanel')
      body.setAttribute('aria-labelledby', id + activeId)
    }
    const rail = strip?.firstElementChild
    const current = rail?.querySelector<HTMLElement>('[aria-selected="true"]')
    if (rail && current) rail.scrollLeft = current.offsetLeft - (rail.clientWidth - current.offsetWidth) / 2
  }, [id, activeId])
  return <div ref={root} className="mp-studio-ui mp-studio-tabs">
    <div><controls.KitSegmentedTabs items={items} value={activeId} label={label} size="sm" onChange={onSelect} /></div>
    {action}
  </div>
}
export default Tabs
