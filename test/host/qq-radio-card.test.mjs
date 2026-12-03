/**
 * QQ「猜你喜欢」是电台卡（type radio + personalFm），不是歌单。
 *
 * 上游 recommendedCollections 把这张卡当 radio 交给界面：点开是直接播这个电台，
 * 而不是打开歌单页读 playlist_tracks。DTO 一旦把 type/personalFm 压掉，客户端就会
 * 拿 station-… 当歌单 id，最后显示「加载失败」。
 */

import assert from 'node:assert/strict'
import test from 'node:test'
import { playlistCardOf } from '../../src/host/providers/sources/folia-bridge/dto.js'
import { createFoliaSource } from '../../src/host/providers/sources/folia-bridge/bridge.js'

const texts = { resolveText: (value) => (typeof value === 'string' ? value : '') }

test('电台卡保留 type 与 personalFm', () => {
  const card = playlistCardOf({
    id: 'station-guess-you-like',
    type: 'radio',
    name: '猜你喜欢',
    description: 'QQ 音乐的猜你喜欢',
    personalFm: { mode: 'DEFAULT', scene: null, station: 'guess-you-like' },
  }, 'qq', texts)
  assert.equal(card.type, 'radio')
  assert.deepEqual(card.personalFm, { mode: 'DEFAULT', scene: null, station: 'guess-you-like' })
  assert.equal(card.description, 'QQ 音乐的猜你喜欢')
})

test('普通歌单与专辑保持原类型，也不带 personalFm', () => {
  const playlist = playlistCardOf({ id: 'a', type: 'playlist', name: 'p' }, 'qq', texts)
  assert.equal(playlist.type, 'playlist')
  assert.equal(playlist.personalFm, undefined)
  const album = playlistCardOf({ id: 'b', type: 'album', name: 'a' }, 'qq', texts)
  assert.equal(album.type, 'album')
})

test('personalFm 的 launch 原样交给上游 provider', async () => {
  const calls = []
  const definition = {
    displayName: 'fake',
    capabilities: {
      'recommendations@1': {
        getPersonalFm: async (options) => { calls.push(options); return [] },
        getRecommendedCollections: async () => [],
      },
    },
  }
  const source = createFoliaSource({ definition, sourceId: 'qq', texts })
  await source.personalFm({}, { station: 'guess-you-like' })
  await source.personalFm({})
  assert.deepEqual(calls, [{ station: 'guess-you-like' }, {}])
})

console.log('qq-radio-card.test ok')
