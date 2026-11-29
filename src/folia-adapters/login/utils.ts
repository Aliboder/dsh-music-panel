/** Folia 登录窗用到的宿主小工具。 */
export const copyText = async (text: string): Promise<void> => {
  try { await navigator.clipboard.writeText(String(text || '')) } catch { /* best effort */ }
}
export const openOutsideLink = (url: string): void => {
  try { window.open(String(url || ''), '_blank', 'noopener') } catch { /* best effort */ }
}
export const providerDisplayName = (t: any, row: any, fallback: string): string =>
  String(row?.displayName || row?.providerId || fallback || '')
export const shortAccountId = (id: string): string => String(id || '')
