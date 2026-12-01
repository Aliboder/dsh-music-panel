// Host shim: the plugin does not expose Folia's player chrome settings store.
const STATE = { settings: {}, update() {} }
export const usePlayerChromeSettingsStore = (selector?: (state: typeof STATE) => unknown) => selector ? selector(STATE) : STATE
usePlayerChromeSettingsStore.getState = () => STATE
export default usePlayerChromeSettingsStore
