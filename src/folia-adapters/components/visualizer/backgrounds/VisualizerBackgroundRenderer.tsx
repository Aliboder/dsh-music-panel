// 替身上游：src/components/visualizer/backgrounds/VisualizerBackgroundRenderer.tsx。
// 进场等待和 Folia 切换过渡观察同一次首帧。只对第一次挂载隐藏尚未画好的底色。
import React, { useContext, useState, useCallback } from 'react'
import { FirstFrameContext } from '../../../../../folia/src/components/visualizer/styleTransition/firstFrame'
import Background from '../../../../../folia/src/components/visualizer/backgrounds/VisualizerBackgroundRenderer'
import { OpeningContext, useOpeningReport } from '../registry'

export default function OpeningBackground(props: React.ComponentProps<typeof Background>) {
  const notify = useContext(OpeningContext)
  const [ready, setReady] = useState(!notify)
  const drawn = useCallback(() => { setReady(true); notify?.(true) }, [notify])
  const report = useOpeningReport(drawn)
  React.useEffect(() => {
    if (ready) return
    const timer = setTimeout(drawn, 1000)
    return () => clearTimeout(timer)
  }, [ready, drawn])
  return <FirstFrameContext.Provider value={report}>
    <div className="absolute inset-0" style={{ visibility: ready ? undefined : 'hidden' }}>
      <Background {...props} />
    </div>
  </FirstFrameContext.Provider>
}
