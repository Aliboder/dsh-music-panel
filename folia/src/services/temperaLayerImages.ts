// Host adaptation: Folia's IndexedDB image pool is replaced by a session-local Blob map.
export interface StoredTemperaLayerImage {
    id: string;
    name: string;
    mimeType: string;
    blob: Blob;
    thumbnail?: Blob;
}

interface TemperaImageGlobal {
    __mpTemperaImages?: Map<string, StoredTemperaLayerImage>;
}
const scope = globalThis as unknown as TemperaImageGlobal;
const store = (scope.__mpTemperaImages ||= new Map());

const keyFor = (id: string) => id;

export const isSupportedTemperaLayerImageFile = (file: File): boolean =>
    typeof file === 'object' && typeof file.type === 'string' && file.type.indexOf('image/') === 0;

export const buildStoredTemperaLayerImage = (file: File): StoredTemperaLayerImage => ({
    id: 'tempera-' + String(Date.now()) + '-' + String(Math.random()).slice(2),
    name: String(file.name || 'image'),
    mimeType: String(file.type || 'image/png'),
    blob: file,
});

export const prepareTemperaLayerImage = async (file: File): Promise<StoredTemperaLayerImage> => buildStoredTemperaLayerImage(file);

export const saveTemperaLayerImage = async (image: StoredTemperaLayerImage): Promise<void> => {
    store.set(keyFor(image.id), image);
};

export const getTemperaLayerImage = async (id: string): Promise<StoredTemperaLayerImage | null> => store.get(keyFor(id)) || null;

export const clearTemperaLayerImage = async (id: string): Promise<void> => {
    store.delete(keyFor(id));
};

export const loadTemperaLayerImageThumbnails = async (placements: Pick<{ id: string }, 'id'>[]): Promise<Map<string, Blob>> => {
    const result = new Map<string, Blob>();
    for (const image of placements) {
        const stored = store.get(keyFor(image.id));
        if (stored) result.set(image.id, stored.thumbnail || stored.blob);
    }
    return result;
};

export const loadTemperaLayerImageBlobs = async (placements: Pick<{ id: string }, 'id'>[]): Promise<Map<string, Blob>> => {
    const result = new Map<string, Blob>();
    for (const image of placements) {
        const stored = store.get(keyFor(image.id));
        if (stored) result.set(image.id, stored.blob);
    }
    return result;
};

export const loadTemperaLayerImages = async (): Promise<StoredTemperaLayerImage[]> => Array.from(store.values());
export const clearTemperaLayerImages = async (): Promise<void> => { store.clear(); };
export const importTemperaImageArchive = async (): Promise<void> => undefined;
export const exportTemperaImageArchive = async (): Promise<Blob | null> => null;
