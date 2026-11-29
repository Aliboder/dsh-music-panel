/** 替身上游：folia/src/utils/errorText.ts（登录失败分类只用到 codeText/errorMessage）。 */
export const codeText = (code: unknown): string => (typeof code === 'string' ? code : String(code ?? ''))
export const errorMessage = (error: unknown): string => (error instanceof Error ? error.message : String(error ?? ''))
