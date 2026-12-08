/** ReplayGain 纯策略（PlayerGainPolicy）与记录表（createGainRecords）的单测。 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { loadFragment, loadFragments } from './helpers/fragment.mjs'

const policy = loadFragments([
  'src/client/services/player/rules/replay-gain.js',
  'src/client/services/player/engine/gain-policy.js',
], { isFinite, encodeURIComponent }).PlayerGainPolicy

const store = loadFragment('src/client/services/player/engine/gain-records.js').createGainRecords({ limit: 3 })

test('模式只认四个值，其余一律 auto', () => {
  assert.equal(policy.normalizeMode('off'), 'off')
  assert.equal(policy.normalizeMode('track'), 'track')
  assert.equal(policy.normalizeMode('album'), 'album')
  assert.equal(policy.normalizeMode('auto'), 'auto')
  assert.equal(policy.normalizeMode('whatever'), 'auto')
  assert.equal(policy.normalizeMode(undefined), 'auto')
})

test('来源分类：本地 / Navidrome / 其它平台', () => {
  assert.equal(policy.sourceKind(null), 'local')
  assert.equal(policy.sourceKind({ path: '/a.mp3' }), 'local')
  assert.equal(policy.sourceKind({ onlineProvider: 'navidrome' }), 'navidrome')
  assert.equal(policy.sourceKind({ onlineProvider: 'qq' }), 'online')
})

test('端点：在线走平台缓存，本地走标签，缺 id/path 时没有端点', () => {
  assert.equal(policy.endpointOf(null, 'music/'), null)
  assert.equal(policy.endpointOf({ path: '/a b.mp3' }, 'music/'), 'music/replaygain?path=%2Fa%20b.mp3')
  assert.equal(
    policy.endpointOf({ onlineProvider: 'qq', onlineId: 'x1' }, 'music/'),
    'music/online/replaygain?provider=qq&id=x1',
  )
  assert.equal(policy.endpointOf({ onlineProvider: 'qq' }, 'music/'), null)
  assert.equal(policy.endpointOf({}, 'music/'), null)
})

test('infoOf 只收有限数字，空对象给 null', () => {
  assert.equal(policy.infoOf(null), null)
  assert.equal(policy.infoOf({}), null)
  assert.equal(policy.infoOf({ trackGain: NaN }), null)
  const info = policy.infoOf({ trackGain: -7.5, albumGain: 'x', trackPeak: 1.2 })
  assert.equal(info.trackGain, -7.5)
  assert.equal(info.trackPeak, 1.2)
  assert.equal('albumGain' in info, false)
})

test('hasFigures 只看单曲/专辑增益', () => {
  assert.equal(policy.hasFigures(null), false)
  assert.equal(policy.hasFigures({ trackPeak: 1 }), false)
  assert.equal(policy.hasFigures({ trackGain: -6 }), true)
  assert.equal(policy.hasFigures({ albumGain: -9 }), true)
})

test('记录表：后到的字段只补不覆盖，超过上限淘汰最老的', () => {
  const a = { path: 'a' }
  const b = { path: 'b' }
  const c = { path: 'c' }
  assert.equal(store.get(a), null)
  assert.equal(store.remember(a, { trackPeak: 0.9 }), null, '只有峰值的数据还不够算增益，拒收')
  store.remember(a, { trackGain: -3 })
  store.remember(a, { trackPeak: 0.9 })
  assert.deepEqual({ ...store.get(a) }, { trackGain: -3, trackPeak: 0.9 })
  store.remember(a, { trackGain: -9 })
  assert.equal(store.get(a).trackGain, -9, 'a stated figure wins')
  store.remember(b, { trackGain: -1 })
  store.remember(c, { trackGain: -1 })
  store.remember({ path: 'd' }, { trackGain: -1 })
  assert.equal(store.get(a), null, 'the oldest entry is evicted at the limit')
})