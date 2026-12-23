/** Manual: does the adapter expose chorus end to end? */
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { builtinSources, omni, registry } from '../../src/host/providers/sources/index.js'
import { activateSourceModules } from '../../src/host/providers/sources/modules.js'

const dir = await mkdtemp(join(tmpdir(), 'dsh-chorus-'))
const { netease, bodian } = builtinSources
const app = activateSourceModules({ dir, registry, modules: { netease, bodian }, log: console })
try {
  console.log('netease =', await omni.chorus('netease', '1901371647', { cookie: '' }))
  console.log('bodian  =', await omni.chorus('bodian', '228908', { cookie: '' }))
} finally {
  await app.dispose()
  await rm(dir, { recursive: true, force: true })
}
