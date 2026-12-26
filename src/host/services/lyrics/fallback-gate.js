// Folia 0.8.4 备用来源的队列、超时、限流、空响应 TTL 和熔断共用一个 Host 实例。
// 每个登录周期换一份队列，已在途的响应不能填入新账号的缓存。
import { createLyricFallbackGate } from '../../vendor/local-library-folia/scan.bundle.mjs'

export function createMatchGate(limits) {
  let active
  function clear() {
    active = createLyricFallbackGate({ limits, clock: {
      now: Date.now,
      schedule(callback, ms) {
        const timer = setTimeout(callback, ms)
        return () => clearTimeout(timer)
      },
    } })
  }
  clear()
  function wrap(io, priority, scope) {
    const gate = active
    function run(platform, kind, args, work) {
      if (gate !== active || gate.sourcePaused(platform)) return Promise.reject(new Error('source paused'))
      return gate.run(platform, {
        kind, key: JSON.stringify([scope, ...args]), priority,
        empty: value => !value || (Array.isArray(value) && !value.length),
        work: async () => {
          if (gate !== active || gate.sourcePaused(platform)) throw new Error('lyric search cancelled')
          try {
            const value = await work()
            if (gate !== active) throw new Error('lyric search cancelled')
            gate.noteSourceOutcome(platform, { ok: true })
            return value
          } catch (error) {
            gate.noteSourceOutcome(platform, { ok: false, error })
            throw error
          }
        },
      })
    }
    return {
      ...io,
      search: (source, query, limit) => run(source, 'search', [query, limit], () => io.search(source, query, limit)),
      fetchLyric: (source, id, candidate) => run(source, 'lyrics', [id], () => io.fetchLyric(source, id, candidate)),
      ...(io.fetchAmll ? {
        fetchAmll: (source, id) => run('amll', 'lyrics', [source, id], () => io.fetchAmll(source, id)),
      } : {}),
    }
  }
  return { clear, wrap }
}
