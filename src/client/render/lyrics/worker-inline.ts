/**
 * The lyric worker, inline.
 *
 * Folia parses large lyric documents in a Web Worker (`workers/lyricsParser.worker.ts`).
 * The plugin's client ships as one concatenated script with no worker asset, so this
 * module answers the same calls by running the same parser on the calling thread.
 * Folia's document sizes here are tens of KB; the Worker is an optimisation, not a
 * contract.
 */
import { parseLyricsByFormat, type LyricParseFormat } from '../../utils/lyrics/parse/parserCore';
import type { LyricData } from '../../../shared/types';
import type { LyricProcessingOptions } from '../../utils/lyrics/types';

export const normalizeWorkerFormat = (format: string): LyricParseFormat => {
    if (format === 'yrc' || format === 'qrc' || format === 'krc' || format === 'awlrc' || format === 'enhanced-lrc' || format === 'vtt' || format === 'ttml') {
        return format;
    }
    return 'lrc';
};

export const toWorkerLyricProcessingOptions = (
    options?: LyricProcessingOptions,
): Pick<LyricProcessingOptions, 'includeInterludes'> | undefined => {
    if (!options) return undefined;
    return {
        ...(options.includeInterludes !== undefined ? { includeInterludes: options.includeInterludes } : {}),
    };
};

let lyricsWorker: Worker | null = null
let workerRequestId = 0
const workerCallbacks = new Map<string, (data: LyricData | null) => void>()

function ensureLyricsWorker(): Worker | null {
  if (lyricsWorker !== null) return lyricsWorker
  const source = (globalThis as { MP_LYRIC_WORKER_SOURCE?: string }).MP_LYRIC_WORKER_SOURCE
  if (typeof source !== 'string' || source === '') return null
  if (typeof Worker !== 'function' || typeof Blob !== 'function' || typeof URL === 'undefined') return null
  try {
    const url = URL.createObjectURL(new Blob([source], { type: 'text/javascript' }))
    const worker = new Worker(url)
    worker.onmessage = (event: MessageEvent) => {
      const { type, data, requestId, message } = event.data || {}
      const callback = workerCallbacks.get(requestId)
      if (!callback) return
      workerCallbacks.delete(requestId)
      if (type === 'result') callback(data ?? null)
      else {
        console.warn('[LyricsWorker] parsing error:', message)
        callback(null)
      }
    }
    worker.onerror = (event) => {
      console.warn('[LyricsWorker] worker error:', event.message || event)
      workerCallbacks.forEach((callback) => callback(null))
      workerCallbacks.clear()
      lyricsWorker = null
    }
    lyricsWorker = worker
    return worker
  } catch (error) {
    console.warn('[LyricsWorker] could not start worker:', error)
    return null
  }
}

const parseOnMainThread = (
  format: LyricParseFormat,
  content: string,
  translation?: string,
  options?: LyricProcessingOptions,
  romanization?: string,
): Promise<LyricData | null> => Promise.resolve().then(() => (
  parseLyricsByFormat(normalizeWorkerFormat(format), content, translation || '', options, romanization || '')
))

export const parseLyricsAsync = (
  format: LyricParseFormat,
  content: string,
  translation?: string,
  options?: LyricProcessingOptions,
  romanization?: string,
): Promise<LyricData | null> => {
  const worker = ensureLyricsWorker()
  if (worker === null) return parseOnMainThread(format, content, translation, options, romanization)
  const requestId = `req_${++workerRequestId}`
  return new Promise((resolve) => {
    workerCallbacks.set(requestId, resolve)
    try {
      worker.postMessage({
        type: 'parse',
        format: normalizeWorkerFormat(format),
        content,
        translation: translation || '',
        romanization: romanization || '',
        options: toWorkerLyricProcessingOptions(options),
        requestId,
      })
    } catch (error) {
      workerCallbacks.delete(requestId)
      console.warn('[LyricsWorker] postMessage failed:', error)
      parseOnMainThread(format, content, translation, options, romanization).then(resolve)
    }
  })
}
