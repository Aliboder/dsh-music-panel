/** 使用 Folia PlayScope 隔离本机统计。账号部分仅存摘要，客户端不能指定任意账号读取。 */
import { createHash } from 'node:crypto'
import { keyOfScope, navidromePlayAccount } from '../vendor/local-library-folia/scan.bundle.mjs'

export const localScope = keyOfScope({ kind: 'local' })
const digest = value => createHash('sha256').update(value).digest('hex')
const guest = providerId => keyOfScope({ kind: 'online', providerId, accountId: '' })

export async function listeningScope(providerId, row, account, store) {
  const nas = providerId === 'navidrome' || providerId === 'fnmusic'
  if (!row?.loggedIn) return nas ? null : guest(providerId)
  if (nas) {
    const session = await store?.session?.(providerId)
    const identity = navidromePlayAccount({
      serverUrl: session?.server,
      username: providerId === 'navidrome' ? session?.username : session?.accountId,
    })
    if (!identity) return null
    return keyOfScope({ kind: providerId === 'navidrome' ? 'navidrome' : 'online', providerId, accountId: digest(identity) })
  }
  // 账号还在加载时不能借用游客身份，昵称也不是稳定的账号标识。
  let id = account?.user?.id || row.accountId
  if (!id) {
    const credentials = (await store?.getEntry?.(providerId))?.credentials
    id = credentials?.accountId || credentials?.userid
  }
  return id ? keyOfScope({ kind: 'online', providerId, accountId: digest(String(id)) }) : null
}

export async function currentListeningScopes(providerStore, accountStore, only) {
  const rows = await providerStore?.summary?.() ?? {}
  const accounts = await accountStore?.summary?.() ?? {}
  const providers = only ? [only] : Object.keys(rows).filter(id => rows[id]?.loggedIn)
  const scopes = new Map()
  for (const id of providers) {
    scopes.set(id, await listeningScope(id, rows[id], accounts[id], providerStore))
  }
  return scopes
}

// 原始本地路径保持不变。旧 online: 键没有账号信息，按平台保留作独立历史。
export function scopedOnlinePath(scope, path) {
  return '@stats/' + scope + '/' + path
}

export function pathScope(path) {
  if (path.startsWith('@stats/')) return path.slice(7, path.indexOf('/', 7))
  if (path.startsWith('online:')) return 'legacy:' + path.split(':', 2)[1]
  return localScope
}

export function listeningView(source, scopes) {
  const all = source === 'all'
  const legacySources = new Set()
  function includes(scope) {
    if (scope === localScope) return all || source === 'local'
    if (scope.startsWith('legacy:')) return all || source === scope
    const id = scope.split(':', 1)[0]
    const provider = id === '#navidrome' ? 'navidrome' : id
    return (all || provider === source) && scope === (scopes.has(provider) ? scopes.get(provider) : guest(provider))
  }
  function project(path) {
    const scope = pathScope(path)
    if (scope.startsWith('legacy:')) legacySources.add(scope.slice(7))
    if (!includes(scope)) return null
    if (scope === localScope) return path
    if (scope.startsWith('legacy:')) return 'legacy:' + path
    return path.slice(path.indexOf('/', 7) + 1)
  }
  return { all, project, includes, legacySources }
}
