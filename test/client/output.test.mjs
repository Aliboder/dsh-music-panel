/** 输出音量与 duck（createOutput）的单测：用假图与假元素，不碰真音频。 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { loadFragment } from './helpers/fragment.mjs'

const { createOutput } = loadFragment('src/client/services/player/engine/output.js')

function harness(overrides = {}) {
  const applied = []
  const calls = []
  const deckA = { volume: 1 }
  const deckB = { volume: 1 }
  const graph = {
    setVolume(value, fade) { calls.push(['volume', value, fade]) },
    setMuted(value, fade) { calls.push(['muted', value, fade]) },
  }
  const state = { volume: 0.5, muted: false }
  let emitted = 0
  const output = createOutput({
    getState: () => state,
    getAudio: () => deckA,
    getAudioB: () => deckB,
    getGraph: () => overrides.graph === undefined ? graph : overrides.graph,
    getMasterGain: () => overrides.master === undefined ? null : overrides.master,
    getAppliedGainDb: () => overrides.gainDb === undefined ? 0 : overrides.gainDb,
    emit: () => { emitted += 1 },
  })
  return { output, state, deckA, deckB, graph, calls, applied, emitted: () => emitted }
}

test('没有 Web Audio 图时，音量写到媒体元素上（含增益与 duck）', () => {
  const h = harness({ gainDb: -6 })
  const linear = h.output.effectiveVolume()
  const trim = Math.pow(10, -6 / 20)
  assert.ok(Math.abs(linear - 0.5 * trim) < 1e-9, 'got ' + linear)
  h.output.apply()
  assert.ok(Math.abs(h.deckA.volume - linear) < 1e-9)
  assert.ok(Math.abs(h.deckB.volume - linear) < 1e-9)
})

test('从原生播放切回 Web Audio 时静音交给主增益，解除静音不会被元素再次拦截', () => {
  const options = { master: null }
  const h = harness(options)
  h.state.muted = true
  h.output.apply()
  assert.equal(h.deckA.muted, true)
  assert.equal(h.deckB.muted, true)
  options.master = {}
  h.output.apply(0)
  assert.equal(h.deckA.muted, false)
  assert.equal(h.deckB.muted, false)
  assert.deepEqual(h.calls.at(-1), ['muted', true, 0])
  h.state.muted = false
  h.output.apply()
  assert.deepEqual(h.calls.at(-1), ['muted', false, 0.015])
})

test('有图时由图接管音量，元素固定 1', () => {
  const h = harness({ master: {} })
  assert.equal(h.output.effectiveVolume(), 1)
  h.output.apply(0.2)
  assert.deepEqual(h.calls, [['volume', 0.5, 0.2], ['muted', false, 0.2]])
  assert.equal(h.deckA.volume, 1)
  assert.equal(h.deckB.volume, 1)
})

test('setDuck 归一化并只通知一次；同样的值不重复通知', () => {
  const h = harness()
  assert.equal(h.output.setDuck('0.3', 500), 0.3)
  assert.equal(h.emitted(), 1)
  assert.equal(h.output.getDuck(), 0.3)
  assert.equal(h.output.setDuck(0.3, 500), 0.3)
  assert.equal(h.emitted(), 1, 'no-op 不再 emit')
  assert.equal(h.output.setDuck(2, -5), 1, 'clamped to 1')
  assert.equal(h.output.setDuck(Number.NaN), 1, 'NaN keeps the current factor')
  assert.equal(h.output.setDuck(0, 99999), 0)
})
