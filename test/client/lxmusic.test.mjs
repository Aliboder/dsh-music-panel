import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createContext, runInContext } from 'node:vm'

const actions = []
const cache = new Map([['lxmusic|hello', {}], ['qq|hello', {}]])
const state = { enabled: true, activeId: 'first', scripts: [
  { id: 'first', name: 'One', fileName: 'one.js' }, { id: 'second', name: 'Two', fileName: 'two.js' },
], platform: 'kg', platforms: ['kg', 'wy'] }
const hooks = []
let index = 0
let input, reads = 0
const ctx = createContext({
  API: '/music/', searchCache: cache, onlineSearchToken: 3,
  t: key => key, icon: name => name, Switch: 'switch', Button: 'button', KitSelect: 'select', Spinner: 'spinner',
  P3TabStrip: 'tabs', SetRow: 'row', React: { Fragment: 'fragment' },
  h: (type, props, ...children) => ({ type, props, children: children.filter(Boolean) }),
  useState(initial) {
    const slot = index++
    if (!(slot in hooks)) hooks[slot] = initial
    return [hooks[slot], value => { hooks[slot] = value }]
  },
  useEffect() {},
  useSyncExternalStore: (_subscribe, get) => get(),
  document: { createElement() { return (input = { click() {} }) } },
  providerInfoOf: () => state,
  loadProviders: async () => {},
  p3PageRefreshAll: id => actions.push(id),
  p3PageCacheDelete: () => {},
  postJson: async (url, body) => {
    assert.equal(url, '/music/online/lxmusic')
    actions.push(body)
    return { ...state, platform: 'wy' }
  },
})
for (const file of ['stores/store', 'components/ui/settings/lxmusic', 'panel-v3/model/sources', 'panel-v3/pages/search']) {
  runInContext(readFileSync(new URL('../../src/client/' + file + '.js', import.meta.url), 'utf8'), ctx)
}
ctx.onlineStore = ctx.createStore({
  provider: 'lxmusic', results: [{ id: 'kg:1' }], phase: 'ready', providersPhase: 'ready',
  providers: { lxmusic: { platform: 'kg', searchKinds: ['song', 'playlist'], capabilities: { explore: true } } },
})
ctx.p3BrowseStore = ctx.createStore({ source: 'lxmusic' })
ctx.p3SearchKindStore = ctx.createStore('playlist')
ctx.p3SetSearchKind = () => {}
assert.equal(ctx.p3SourceStatus('lxmusic'), 'online.providerKugouLite')
assert.equal(ctx.p3DefaultPage('lxmusic'), 'explore')
const props = { route: { source: 'lxmusic', query: 'hello' } }
const tabs = ctx.P3LxSearchPage(props)
assert.deepEqual(Array.from(ctx.p3SearchOptions('lxmusic')), ['song', 'playlist'])
assert.equal(tabs.type, ctx.P3SearchAlbumsPage)
assert.equal(tabs.props.playlists, true)
ctx.onlineStore.set({ providers: { lxmusic: { platform: 'kw', searchKinds: ['song'] } } })
assert.equal(ctx.P3LxSearchPage(props).type, ctx.P3SearchPage)
assert.equal(ctx.lxMusicError({ body: { error: { code: 'LX_browser' } } }), 'lx.browser')

function render() {
  index = 0
  return ctx.LxMusicSettings().props
}
// The file must not be read or sent until the user explicitly confirms.
hooks.push(state, null, false, '')
render().choose()
input.files = [{ name: 'script.js', size: 150, text: async () => { reads++; return 'test' } }]
input.onchange()
assert.equal(reads, 0)
assert.equal(actions.length, 0)
const pending = render()
assert.equal(pending.pending.file.name, 'script.js')
assert.equal(ctx.LxMusicCard(pending).children[0].children[1].props.disabled, true)
await pending.confirm()
assert.equal(reads, 1)
assert.equal(actions[0].action, 'importScript')
assert.equal(actions[0].content, 'test')
assert.equal(actions[1], 'lxmusic')
assert.equal(render().pending, null)
assert.equal(ctx.onlineSearchToken, 4)
assert.equal(ctx.onlineStore.get().results.length, 0)
assert.deepEqual([...cache.keys()], ['qq|hello'])
render().onPending({ remove: 'first' })
await render().confirm()
assert.equal(actions[2].action, 'removeScript')
assert.equal(actions[2].value, 'first')
assert.equal(reads, 1)
console.log('lxmusic.test.mjs ok')
