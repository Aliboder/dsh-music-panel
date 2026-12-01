// Host shim for zustand's selector helper; Folia settings panels only compare shallow objects.
export const useShallow = <T,>(selector: (state: T) => unknown) => selector
