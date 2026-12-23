// 替身上游：src/mods/folium/registries/sourceText.ts
// Host 只需上游的文本校验，翻译由 source-host/texts.ts 提供。
import type { FoliumLabel, FoliumText, FoliumTextKey } from '../../../source-host/texts'

const isTextKey = (value: unknown): value is FoliumTextKey => (
    typeof value === 'object' && value !== null && typeof (value as FoliumTextKey).i18nKey === 'string'
);

const isLabel = (value: unknown): value is FoliumLabel => (
    typeof value === 'object' && value !== null && !Array.isArray(value) && !isTextKey(value)
    && Object.values(value).some((entry) => typeof entry === 'string')
);

/** Whether `value` is a FoliumText. */
export const isFoliumText = (value: unknown): value is FoliumText => (
    typeof value === 'string' || isTextKey(value) || isLabel(value)
);
