/**
 * ESM stand-in for `use-sync-external-store/shim/with-selector`.
 *
 * The published shim is CommonJS and calls `require('react')`, which an ESM bundle
 * cannot resolve (esbuild turns it into a throwing dynamic require). React 19 ships
 * `useSyncExternalStore`, so the selector wrapper is reimplemented here. zustand's
 * `traditional` store is the only consumer, reached through @react-three/fiber.
 */
import * as React from 'react'

export function useSyncExternalStoreWithSelector(subscribe, getSnapshot, getServerSnapshot, selector, isEqual) {
    const snapshot = React.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
    const cache = React.useRef({ hasValue: false, value: undefined })
    const state = cache.current
    const selected = selector(snapshot)
    if (state.hasValue) {
        const equal = isEqual ? isEqual(state.value, selected) : Object.is(state.value, selected)
        if (equal) return state.value
    }
    state.hasValue = true
    state.value = selected
    return selected
}

export default { useSyncExternalStoreWithSelector }
