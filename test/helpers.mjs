/**
 * Test helpers: loopback HTTP, audio fixtures and request/response doubles.
 */

import { once } from 'node:events'
import { mkdtemp, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

// Folia sources/lxmusic/main/egress.ts 的私有常量。Windows 的动态端口范围可能覆盖这些端口。
const BLOCKED_PORTS = new Set([
    1, 7, 9, 11, 13, 15, 17, 19, 20, 21, 22, 23, 25, 37, 42, 43, 53, 69, 77, 79, 87, 95, 101, 102, 103, 104, 109, 110, 111, 113,
    115, 117, 119, 123, 135, 137, 139, 143, 161, 179, 389, 427, 465, 512, 513, 514, 515, 526, 530, 531, 532, 540, 548, 554,
    556, 563, 587, 601, 636, 989, 990, 993, 995, 1719, 1720, 1723, 2049, 3659, 4045, 5060, 5061, 6000, 6566, 6665, 6666,
    6667, 6668, 6669, 6697, 10080,
])

/** Keep the listener open so another process cannot claim the port before the test. */
export async function listenForFetch(server) {
  for (let attempt = 0; attempt < 16; attempt++) {
    if (!server.listening) {
      server.listen(0, '127.0.0.1')
      await once(server, 'listening')
    }
    const { port } = server.address()
    if (!BLOCKED_PORTS.has(port)) return port
    await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()))
  }
  throw new Error('No loopback port usable by fetch after 16 attempts')
}

/** Build a mono 16-bit PCM WAV of `seconds` of silence. */
export function wavBuffer(seconds = 1, sampleRate = 44100) {
  const channels = 1
  const bits = 16
  const frames = Math.max(1, Math.round(seconds * sampleRate))
  const dataSize = frames * channels * (bits / 8)
  const buffer = Buffer.alloc(44 + dataSize)
  buffer.write('RIFF', 0, 'latin1')
  buffer.writeUInt32LE(36 + dataSize, 4)
  buffer.write('WAVE', 8, 'latin1')
  buffer.write('fmt ', 12, 'latin1')
  buffer.writeUInt32LE(16, 16)
  buffer.writeUInt16LE(1, 20)
  buffer.writeUInt16LE(channels, 22)
  buffer.writeUInt32LE(sampleRate, 24)
  buffer.writeUInt32LE((sampleRate * channels * bits) / 8, 28)
  buffer.writeUInt16LE((channels * bits) / 8, 32)
  buffer.writeUInt16LE(bits, 34)
  buffer.write('data', 36, 'latin1')
  buffer.writeUInt32LE(dataSize, 40)
  return buffer
}

/**
 * A real MP3 without tags: silent MPEG-1 Layer III frames (128 kbit/s, 44.1 kHz),
 * about 26 ms each. The tag writer refuses a file which holds no audio.
 */
export function mp3Buffer(frames = 10) {
  const frame = Buffer.alloc(417)
  frame.set([0xff, 0xfb, 0x90, 0x00])
  return Buffer.concat(Array.from({ length: frames }, () => frame))
}

/** A real FLAC without tags or audio frames: the stream marker and a STREAMINFO block (44.1 kHz, mono, 16 bit). */
export function flacBuffer() {
  const streamInfo = Buffer.alloc(34)
  streamInfo.writeUInt16BE(4096, 0)
  streamInfo.writeUInt16BE(4096, 2)
  streamInfo.writeBigUInt64BE((44100n << 44n) | (15n << 36n), 10)
  return Buffer.concat([Buffer.from('fLaC'), Buffer.from([0x80, 0, 0, 34]), streamInfo])
}

/** Write one WAV into a fresh temp directory and return its path. */
export async function tempWav(name = 'sample.wav', seconds = 1) {
  const dir = await mkdtemp(join(tmpdir(), 'dsh-music-'))
  const file = join(dir, name)
  await writeFile(file, wavBuffer(seconds))
  return file
}

/** A fake HTTP response that records status, headers and body. */
export function fakeRes() {
  return {
    status: 0,
    headers: null,
    body: '',
    writableEnded: false,
    destroyed: false,
    writeHead(status, headers) {
      this.status = status
      this.headers = headers
    },
    write(chunk) {
      this.body += String(chunk)
      return true
    },
    end(chunk) {
      if (chunk !== undefined && chunk !== null) this.body += String(chunk)
      this.writableEnded = true
    },
    destroy() {
      this.destroyed = true
    },
    json() {
      return JSON.parse(this.body)
    },
  }
}

/** A fake node request good enough for the routes under test. */
export function fakeReq(url, method = 'GET', headers = {}, body = '') {
  const listeners = {}
  let delivered = false
  const req = {
    url,
    method,
    headers,
    socket: { remoteAddress: '127.0.0.1' },
    on(event, handler) {
      if (listeners[event] === undefined) listeners[event] = []
      listeners[event].push(handler)
      // `readJson` registers data → end → error; deliver once end is known.
      if (event === 'end' && body !== '' && !delivered) {
        delivered = true
        queueMicrotask(() => {
          for (const fn of listeners.data ?? []) fn(Buffer.from(body))
          for (const fn of listeners.end ?? []) fn()
        })
      }
      return req
    },
    destroy() {},
  }
  return req
}

