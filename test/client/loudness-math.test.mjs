/**
 * 响度数学（effects/loudness/math.js）的同步纯函数单测。
 *
 * 只覆盖不依赖 OfflineAudioContext 的部分：峰值、入声点、门限积分。
 * 需要解码/上下文的那条链（lufsFromAudioBuffer）由 replay-gain-modes 与
 * 播放器沙箱用例端到端覆盖。
 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { loadFragment } from './helpers/fragment.mjs'

const ctx = loadFragment('src/client/services/player/effects/loudness/math.js', { window: {} })
const { integratedLoudnessOf, peakOfAudioBuffer, leadInOfAudioBuffer } = ctx

/** 造一个 Web Audio 形状的 buffer：getChannelData 返回 Float32Array。 */
function bufferOf(channels) {
  return {
    numberOfChannels: channels.length,
    sampleRate: 48000,
    length: channels[0].length,
    getChannelData: (index) => channels[index],
  }
}

function sine(gain, seconds = 2, hz = 440) {
  const samples = new Float32Array(48000 * seconds)
  for (let at = 0; at < samples.length; at += 1) samples[at] = gain * Math.sin((2 * Math.PI * hz * at) / 48000)
  return samples
}

test('静音：峰值 0、没有入声点、积分响度为空', () => {
  const buffer = bufferOf([new Float32Array(48000), new Float32Array(48000)])
  assert.equal(peakOfAudioBuffer(buffer), 0)
  assert.equal(leadInOfAudioBuffer(buffer), 0)
  assert.equal(integratedLoudnessOf(buffer), null) // 没有超过 -70 LUFS 的块
})

test('满幅正弦的峰值接近 1', () => {
  const peak = peakOfAudioBuffer(bufferOf([sine(1)]))
  assert.ok(peak > 0.95 && peak <= 1, 'got ' + peak)
})

test('积分响度随电平上升，并且是有限值', () => {
  const quiet = integratedLoudnessOf(bufferOf([sine(0.05)]))
  const loud = integratedLoudnessOf(bufferOf([sine(0.5)]))
  assert.ok(Number.isFinite(quiet) && Number.isFinite(loud), 'both must measure')
  assert.ok(loud > quiet, quiet + ' → ' + loud)
})

test('入声点找到开头的瞬态', () => {
  const samples = new Float32Array(48000 * 2)
  samples[4800] = 0.25 // 100 ms 处的一个瞬态
  assert.ok(Math.abs(leadInOfAudioBuffer(bufferOf([samples])) - 0.1) < 0.06, 'lands near 100 ms')
})