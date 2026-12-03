/**
 * 探索页：把 Folia 的 explore@1 接成插件源方法，形状与游标语义原样保留。
 *
 * 上游 getFeed(cursor, listened) / getSectionItems(cursor) 是同一套状态；这里锁住两件事：
 * 1) listened 与 cursor 原样传到 provider；2) 栏目的 song/collection 转成客户端卡片形状。
 */

import assert from 'node:assert/strict'
import test from 'node:test'
import { allowedBy } from '../../src/host/services/core/contract.js'
import { createFoliaSource } from '../../src/host/providers/sources/folia-bridge/bridge.js'

const texts = { resolveText: (value) => (typeof value === 'string' ? value : String(value?.key ?? '')) }

function fakeExplore(calls) {
  return {
    async getFeed(cursor, listened) {
      calls.push(['feed', cursor, listened])
      return {
        sections: [
          {
            id: 'daily',
            title: { key: '每日推荐' },
            items: [
              { kind: 'song', song: { id: 's1', title: 'Song', artists: [{ name: 'Artist' }], durationMs: 180000 } },
              { kind: 'collection', collection: { id: 'c1', name: 'List', type: 'playlist', coverUrl: 'https://cover.test/1.jpg' }, isMix: true, subtitle: '36 首' },
            ],
            moreCursor: 'more-1',
            changesWithRead: true,
          },
        ],
        nextCursor: 'next-1',
        refreshReadsAnew: true,
      }
    },
    async getSectionItems(cursor) {
      calls.push(['items', cursor])
      return { items: [{ kind: 'collection', collection: { id: 'c2', name: 'More', type: 'album' } }], moreCursor: 'more-2' }
    },
  }
}

const definition = {
  displayName: 'fake',
  capabilities: {
    'explore@1': null,
  },
}

test('explore 能力与两条方法都接上了', async () => {
  const calls = []
  const def = { displayName: 'fake', capabilities: { 'explore@1': fakeExplore(calls) } }
  const source = createFoliaSource({ definition: def, sourceId: 'netease', texts })
  assert.equal(source.capabilities.explore, true)
  assert.equal(allowedBy(source.capabilities, 'exploreFeed'), true)
  assert.equal(allowedBy(source.capabilities, 'exploreSectionItems'), true)

  const page = await source.exploreFeed({}, '', [{ id: 'played-1' }])
  assert.deepEqual(calls[0], ['feed', undefined, [{ id: 'played-1' }]])
  assert.equal(page.sections[0].title, '每日推荐')
  assert.equal(page.sections[0].items[0].kind, 'song')
  assert.equal(page.sections[0].items[0].song.id, 's1')
  assert.equal(page.sections[0].items[1].kind, 'collection')
  assert.equal(page.sections[0].items[1].collection.id, 'c1')
  assert.equal(page.sections[0].items[1].collection.type, 'playlist')
  assert.equal(page.sections[0].items[1].isMix, true)
  assert.equal(page.sections[0].items[1].subtitle, '36 首')
  assert.equal(page.sections[0].moreCursor, 'more-1')
  assert.equal(page.sections[0].changesWithRead, true)
  assert.equal(page.nextCursor, 'next-1')
  assert.equal(page.refreshReadsAnew, true)

  await source.exploreFeed({}, 'next-1', [])
  assert.deepEqual(calls[1], ['feed', 'next-1', []])

  const items = await source.exploreSectionItems({}, 'more-1')
  assert.deepEqual(calls[2], ['items', 'more-1'])
  assert.equal(items.items[0].collection.type, 'album')
  assert.equal(items.moreCursor, 'more-2')
})

test('没有 explore@1 的源不声明能力，也不挂方法', () => {
  const source = createFoliaSource({ definition: { displayName: 'plain', capabilities: {} }, sourceId: 'kugou', texts })
  assert.equal(source.capabilities.explore, false)
  assert.equal(source.exploreFeed, undefined)
  assert.equal(source.exploreSectionItems, undefined)
})

console.log('explore.test ok')