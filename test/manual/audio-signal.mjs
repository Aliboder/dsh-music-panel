// Run with node test/manual/audio-signal.mjs. Chromium renders offline, without a sound device.
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'
import { wavBuffer } from '../helpers.mjs'

const executablePath = [process.env.DSH_CHROME_PATH, chromium.executablePath(),
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/chromium', '/usr/bin/google-chrome',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(file => file && existsSync(file))
assert.ok(executablePath, '请用 DSH_CHROME_PATH 指定浏览器')

// #51: a loud tone, digital silence, then a quieter tone. Compare with the decoded
// PCM so neither the WAV quantization nor the decoder counts as graph distortion.
const rate = 48000
const wav = wavBuffer(3, rate)
for (let i = 0; i < rate; i++) {
  const phase = 2 * Math.PI * i / rate
  wav.writeInt16LE(Math.round(31000 * Math.sin(997 * phase)), 44 + i * 2)
  wav.writeInt16LE(Math.round(6500 * Math.sin(440 * phase)), 44 + (2 * rate + i) * 2)
}

const browser = await chromium.launch({ executablePath, headless: true })
try {
  const page = await browser.newPage()
  await page.addScriptTag({ path: fileURLToPath(new URL('../../src/client/audio/engine.bundle.js', import.meta.url)) })
  const rows = await page.evaluate(async ({ rate, data }) => {
    const api = __mpAudioBundle()
    const rows = []
    for (const mode of ['off', 'flat', 'punch then off']) {
      const context = new OfflineAudioContext(2, rate * 3, rate)
      const buffer = await context.decodeAudioData(Uint8Array.from(atob(data), c => c.charCodeAt(0)).buffer)
      const settings = api.resolveAudioEqualizerSettings({
        enabled: mode !== 'off',
        effects: { punch: mode === 'flat' ? 0 : 0.7 },
      })
      const graph = api.buildPlaybackGraph({
        context, analyser: context.createAnalyser(), equalizerNodesRef: { current: [] }, settings,
        connectDecks(ctx, mix) {
          const source = ctx.createBufferSource()
          source.buffer = buffer
          source.connect(mix)
          source.start()
          return true
        },
      })
      const volume = mode === 'flat' ? 0.25 : 1
      graph.gainNode.gain.value = volume
      const switchOff = mode === 'punch then off' && context.suspend(1.25).then(() => {
        graph.effectChain.apply(settings.effects, false)
        return context.resume()
      })
      const [output] = await Promise.all([context.startRendering(), switchOff])
      const input = buffer.getChannelData(0)
      // Measure the first tone after compensating for fixed lookahead. A delay
      // by itself should not be counted as a change in the tone's waveform.
      const onset = samples => samples.findIndex(x => Math.abs(x) > 0.001)
      const lag = onset(output.getChannelData(0)) - onset(input)
      const errors = [0, 0, 0]
      for (let channel = 0; channel < output.numberOfChannels; channel++) {
        const samples = output.getChannelData(channel)
        for (let i = 0; i < rate; i++) {
          errors[0] = Math.max(errors[0], Math.abs(samples[i + lag] - input[i] * volume))
          // Allow the outgoing effect to drain before checking silence.
          if (i >= lag) errors[1] = Math.max(errors[1], Math.abs(samples[rate + i]))
          errors[2] = Math.max(errors[2], Math.abs(samples[2 * rate + i] - input[2 * rate + i] * volume))
        }
      }
      graph.effectChain.dispose()
      rows.push({ mode, volume, lag, first: errors[0], silence: errors[1], last: errors[2] })
    }
    return rows
  }, { rate, data: wav.toString('base64') })
  console.table(rows)
  for (const { mode, lag, first, silence, last } of rows) {
    if (mode === 'punch then off') assert.ok(first > 0.01, 'punch should change the first tone')
    else {
      assert.ok(first < 1e-6, mode + ' changed the first tone')
      assert.equal(lag, 0, mode + ' introduced latency')
    }
    assert.ok(silence < 1e-12, mode + ' changed digital silence')
    assert.ok(last < 1e-6, mode + ' changed the last tone')
  }
} finally {
  await browser.close()
}
