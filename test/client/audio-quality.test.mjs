/**
 * Folia's audio-quality normalisation, copied into the plugin's client utility.
 * Plugin difference: the stored default is standard, not Folia's high.
 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const source = readFileSync(join(root, 'src/client/utils/audioQuality.js'), 'utf8')
const context = {}
vm.createContext(context)
vm.runInContext(source, context)

test('audio quality: the plugin default is standard', () => {
  assert.equal(context.normalizeAudioQuality(undefined), 'standard')
  assert.equal(context.normalizeAudioQuality('nonsense'), 'standard')
  assert.equal(context.normalizeAudioQuality('lossless'), 'lossless')
})

test('audio quality: provider levels are filtered and unlisted falls back', () => {
  assert.deepEqual(Array.from(context.audioQualityLevelsOf({}, 'unknown')), ['standard', 'high', 'lossless', 'hires'])
  assert.deepEqual(
    Array.from(context.audioQualityLevelsOf({ qishui: { qualityLevels: ['standard', 'high', 'lossless'] } }, 'qishui')),
    ['standard', 'high', 'lossless'],
  )
  assert.deepEqual(
    Array.from(context.audioQualityLevelsOf({ bodian: { qualityLevels: ['original'] } }, 'bodian')),
    ['standard', 'high', 'lossless', 'hires'],
  )
})

test('audio quality: unsupported levels resolve to the nearest lower level', () => {
  const providers = { qishui: { qualityLevels: ['standard', 'high', 'lossless'] } }
  assert.equal(context.resolveAudioQuality(providers, 'qishui', 'hires'), 'lossless')
  assert.equal(context.resolveAudioQuality(providers, 'qishui', 'high'), 'high')
  assert.equal(context.resolveAudioQuality(providers, 'qishui', 'standard'), 'standard')
})