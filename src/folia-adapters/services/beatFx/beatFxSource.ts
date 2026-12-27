// 替身上游：src/services/beatFx/beatFxSource.ts
// DSH 复用 Automix 的本地测量值和播放器已经读取的频谱。只提供节拍表，
// 不调用 beat_this、分轨服务，也不为画面再下载或解码一份音频。
import { setStageBeatReady } from '../../stores/useVisualizerSettingsStore'
import * as fx from '../../../../folia/src/services/beatFx/beatFxLive'
import { BEAT_FX_SEEK_THRESHOLD_SEC, mergeBeatFxEvents } from '../../../../folia/src/services/beatFx/clock'

type Profile = {
  partial?: boolean
  bpm: number | null
  beatOffset: number
  downbeatOffset: number | null
  beatsPerBar: number
}
type Bands = { bass: number, power: number, spectrum: Uint8Array }
type Grid = { period: number, anchor: number, bar?: number, down?: number }

function measuredGrid(profile: Profile | null): Grid | null {
  if (!profile || profile.partial || !profile.bpm || profile.bpm < 40 || profile.bpm > 240 ||
      !Number.isFinite(profile.beatOffset)) return null
  const period = 60 / profile.bpm
  const bar = profile.beatsPerBar
  const anchor = profile.beatOffset
  if (profile.downbeatOffset === null || !Number.isFinite(profile.downbeatOffset) ||
      !Number.isInteger(bar) || bar < 2 || bar > 12) return { period, anchor }
  return { period, anchor, bar, down: Math.round((profile.downbeatOffset - anchor) / period) }
}

// 沿用 Tune 的 mood.ts 低频起音门限和中位数估拍。只在近期连续三次间隔
// 一致时短暂向前推演。在线流没有可靠小节信息，不猜重拍。
function liveDetector() {
  let last = 0, slow = 0, beatAt = -Infinity
  const gaps: number[] = []
  return (bands: Bands, now: number, dt: number): Grid | null => {
    const rise = bands.bass - last
    last = bands.bass
    slow += (last - slow) * (1 - Math.exp(-dt / 0.45))
    const gap = now - beatAt
    if (dt <= 0 || rise <= Math.max(24, slow * 0.25) || gap <= 0.28 || bands.power <= 8) return null
    beatAt = now
    if (gap > 1.2) gaps.length = 0
    else gaps.push(gap)
    if (gaps.length > 7) gaps.shift()
    if (gaps.length < 3) return null
    const sorted = [...gaps].sort((a, b) => a - b)
    const period = Math.max(0.3, sorted[sorted.length >> 1])
    if (gaps.slice(-3).some(gap => Math.abs(gap - period) > period * 0.16)) return null
    return { period, anchor: now }
  }
}

// 播放页与环境歌词偶尔会同时挂载。共用上游的单个时钟，播放页优先。
let owner: { ambient: boolean } | undefined

let source: 'profile' | 'live' | null = null
export const getStageBeatSource = () => source

export function createStageBeatClock(key: string, ambient: boolean, ids: string[], strength: number,
                                     readProfile: () => Profile | null,
                                     effects: Record<string, { strength?: number }> = {}, cachedOnly = false) {
  const stage = { ambient }
  const strengths = Object.fromEntries(ids.map(id => {
    const factor = effects?.[id]?.strength
    return [id, typeof factor === 'number' && Number.isFinite(factor) ? Math.min(2, Math.max(0, factor * strength)) : strength]
  }))
  let measured: Grid | null = null
  let detect = liveDetector()
  let live: Grid | null = null, extendAt = 0
  let previous: number | undefined, pollAt = 0, start = 0, end = 0

  function reset() {
    fx.setBeatFxLiveEffects({})
    fx.stopBeatFx()
    setStageBeatReady(false)
    source = null
    live = null
    detect = liveDetector()
    previous = undefined
    start = end = 0
  }

  function install(grid: Grid, now: number) {
    // 长播客也只保留附近的节拍。给烟花等需要提前安排画面的样式留足提前量。
    const { period, anchor, down, bar } = grid
    start = Math.max(0, now - 4)
    end = now + (measured ? 60 : period * 2)
    extendAt = end + 2
    const beats: number[] = [], downbeats: number[] = []
    const first = Math.ceil((start - anchor) / period)
    for (let i = first; i < first + 300; i++) {
      const t = anchor + i * period
      if (t > end + 4) break
      beats.push(t)
      if (bar && down !== undefined && (i - down) % bar === 0) downbeats.push(t)
    }
    if (!fx.isBeatFxReady()) fx.beginBeatFxTrack(key)
    fx.setBeatFxLiveEffects(strengths)
    fx.setBeatFxIntensities(strength, strength)
    fx.setBeatFxEvents(key, mergeBeatFxEvents(beats, downbeats), 'none', measured ? 'Automix' : 'FFT')
    source = measured ? 'profile' : 'live'
    setStageBeatReady(true)
  }

  return {
    tick(audio: HTMLMediaElement | null, context: AudioContext | null, bands: Bands | null) {
      if (owner !== stage) {
        if (owner && !owner.ambient && ambient) return
        owner = stage
        reset()
      }
      if (!audio || audio.seeking || audio.ended || !Number.isFinite(audio.currentTime)) {
        if (previous !== undefined) reset()
        return
      }
      if (audio.paused) {
        fx.tickBeatFx(null, context)
        return
      }
      const now = audio.currentTime
      const dt = previous === undefined ? 0 : now - previous
      if (dt < 0 || dt > BEAT_FX_SEEK_THRESHOLD_SEC) reset()
      if (!measured && performance.now() >= pollAt) {
        measured = measuredGrid(readProfile())
        pollAt = performance.now() + 1000
        if (measured) end = 0
      }
      if (measured) {
        if (now < start || now >= end) install(measured, now)
      } else {
        const grid = !cachedOnly && bands?.spectrum.length ? detect(bands, now, previous === undefined ? 0 : dt) : null
        if (grid) {
          // 同一节奏尽量复用节拍表。上游安装新表时会重置游标，
          // 若恰好在起音帧重装就可能漏掉这一拍。
          const phase = live ? (now - live.anchor) / live.period : 0
          if (!live || now >= extendAt || Math.abs(phase - Math.round(phase)) > 0.12 ||
              Math.abs(grid.period - live.period) > 0.06 * live.period) {
            live = grid
            install(grid, now)
          }
          end = now + grid.period * 2
        } else if (end && (now > end || !bands?.spectrum.length)) reset()
      }
      previous = now
      fx.tickBeatFx(audio, context)
    },
    stop() {
      if (owner !== stage) return
      reset()
      owner = undefined
    },
  }
}
