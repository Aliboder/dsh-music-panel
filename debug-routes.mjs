import { createRoutes } from './src/host/http/routes.js'
import { fakeReq, fakeRes } from './test/helpers.mjs'
const settings = { read: async () => ({ roots: [], depth: 2, extensions: [] }), write: async (p) => ({ roots: [], ...p }), home: 'C:/h', file: 'C:/h/s.json' }
const library = { scan: async () => ({ tracks: [] }) }
const handle = createRoutes({ settings, library })
for (const path of ['/nope', '/lyrics/search', '/lyrics', '/favorites', '/state']) {
  const res = fakeRes()
  await handle(fakeReq('/music' + path), res)
  console.log(path + ' -> ' + res.status + ' ' + JSON.stringify(res.json ? res.json() : res.body))
}