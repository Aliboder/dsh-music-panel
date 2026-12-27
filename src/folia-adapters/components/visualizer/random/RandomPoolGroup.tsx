// 替身上游：src/components/visualizer/random/RandomPoolGroup.tsx
// Folia 每首歌抽一次，插件按时间段轮换。复用上游勾选网格和支持方向键的 OrderList。
import RandomPoolGroup from '../../../../../folia/src/components/visualizer/random/RandomPoolGroup'
import { useRandomPool } from '../../../../../folia/src/components/visualizer/random/useRandomPool'
import { Group, Row, Button, OrderList } from '../../../../../folia/src/components/modal/settings/kit'

declare const studioHost: {
  playback: { duration: number }
  resetPool: () => void
  clock: (value: number) => string
  translate: (key: string, params?: Record<string, string>) => string
}

const group = { id: 'random-order', titleKey: 'sheet.randomStyleOrder' }

export default function StudioRandomPool() {
  const pool = useRandomPool()
  const items = pool.modes.map(id => ({ id, label: pool.options.find(option => option.value === id)?.label ?? id }))
  const { duration } = studioHost.playback
  const t = studioHost.translate
  const time = duration > 0
    ? t('sheet.randomStyleEvery', { time: studioHost.clock(duration / items.length) })
    : t('sheet.randomStyleNoDuration')
  return <>
    <RandomPoolGroup />
    <Group def={group} action={<Button variant="quiet" onClick={studioHost.resetPool}>{t('sheet.randomStyleReset')}</Button>}>
      <Row label={time} below={<OrderList items={items} onChange={pool.setModes} />} />
    </Group>
  </>
}
