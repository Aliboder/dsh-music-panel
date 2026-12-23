/**
 * 替身上游：sources/qq/core/qqTransport.ts（仅洛雪 bundle）。
 * 只接匿名搜歌的 musicu 通道。沿用 sources/qq/main/index.ts 的无凭据请求，
 * 不初始化 QQ 音源，不访问账号、会话或本地服务。
 */
export async function sendQqMusicuPayload(payload: unknown, limitMs: number) {
  const response = await fetch('https://u.y.qq.com/cgi-bin/musicu.fcg', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    credentials: 'omit',
    signal: AbortSignal.timeout(limitMs),
  })
  return { status: response.status, text: response.ok ? await response.text() : '' }
}
