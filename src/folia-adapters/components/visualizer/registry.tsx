// 替身上游：src/components/visualizer/registry.tsx。DSH 按需分包，Vite 发现的条目由分包注入。
// 每次渲染用自己的 entry 参数。分包之间只转发首帧通知，避免共用两个舞台的播放状态。
import React, { useContext, useLayoutEffect, useMemo, useRef } from 'react'
import { FirstFrameContext, type FirstFrameReport } from '../../../../folia/src/components/visualizer/styleTransition/firstFrame'
import type { VisualizerRegistryEntry } from '../../../../folia/src/components/visualizer/definition'

type Entry = VisualizerRegistryEntry
const entries: Record<string, Entry> = {}
export const getVisualizerRegistryEntry = (mode: string) => entries[mode]
export const OpeningContext = React.createContext<((ready: boolean) => void) | undefined>(undefined)

export function useOpeningReport(onReady?: (ready: boolean) => void) {
  const parent = useContext(FirstFrameContext)
  const claimed = useRef(false)
  const report = useMemo<FirstFrameReport>(() => ({
    claim() { claimed.current = true; parent?.claim() },
    drawn() { parent?.drawn(); onReady?.(true) },
  }), [parent, onReady])
  useLayoutEffect(() => {
    if (!claimed.current) onReady?.(true)
  }, [onReady])
  return report
}

export function registerStyles(styles: Record<string, Entry>, context: typeof FirstFrameContext | undefined) {
  function StyleFrame({ children, onReady }: React.PropsWithChildren<{ onReady?: (ready: boolean) => void }>) {
    const report = useOpeningReport(onReady)
    return context ? <context.Provider value={report}>{children}</context.Provider> : <>{children}</>
  }
  for (const [id, entry] of Object.entries(styles)) {
    if (entries[id]) continue
    entries[id] = {
      ...entry,
      render: props => <StyleFrame onReady={props.setFrameReady}>{entry.render(props)}</StyleFrame>,
    }
  }
}
