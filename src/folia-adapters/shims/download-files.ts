export const createSafeObjectUrl = (url: string) => url
export const formatLocalDateStamp = () => new Date().toISOString().slice(0, 10)
export const sanitizeDownloadFileName = (name: string) => String(name || 'download').replace(/[\\/:*?"<>|]/g, '_')
