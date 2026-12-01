// Host shim for Folia's IndexedDB image archive; the plugin uses data URLs in prefs instead.
export class TemperaArchiveTooLargeError extends Error {}
export const createTemperaImageArchive = async () => null
export const readTemperaImageArchiveFile = async () => []
