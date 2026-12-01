import type { CappellaAvatarSource } from '../../../../../folia/src/types';
import avatar10 from '../../../../../folia/src/components/visualizer/cappella/avatar/avatar10.png'
import avatar11 from '../../../../../folia/src/components/visualizer/cappella/avatar/avatar11.png'
import avatar12 from '../../../../../folia/src/components/visualizer/cappella/avatar/avatar12.png'
import avatar13 from '../../../../../folia/src/components/visualizer/cappella/avatar/avatar13.png'
import avatar14 from '../../../../../folia/src/components/visualizer/cappella/avatar/avatar14.png'
import avatar15 from '../../../../../folia/src/components/visualizer/cappella/avatar/avatar15.png'
import avatar16 from '../../../../../folia/src/components/visualizer/cappella/avatar/avatar16.png'
import avatar17 from '../../../../../folia/src/components/visualizer/cappella/avatar/avatar17.png'
import avatar2 from '../../../../../folia/src/components/visualizer/cappella/avatar/avatar2.png'
import avatar3 from '../../../../../folia/src/components/visualizer/cappella/avatar/avatar3.png'
import avatar4 from '../../../../../folia/src/components/visualizer/cappella/avatar/avatar4.png'
import avatar5 from '../../../../../folia/src/components/visualizer/cappella/avatar/avatar5.png'
import avatar6 from '../../../../../folia/src/components/visualizer/cappella/avatar/avatar6.png'
import avatar8 from '../../../../../folia/src/components/visualizer/cappella/avatar/avatar8.png'
import avatar9 from '../../../../../folia/src/components/visualizer/cappella/avatar/avatar9.png'

// Plugin adapter: Vite's import.meta.glob is unavailable in the concatenated client.
// The static map keeps Folia's avatar order and resolution logic unchanged.
export type CappellaAvatarSide = 'left' | 'right';

export interface CappellaAvatarImage {
    id: string;
    name: string;
    url: string;
}

interface ResolveCappellaAvatarUrlInput {
    avatarSource: CappellaAvatarSource;
    coverUrl?: string | null;
    avatarIndex: number;
    side: CappellaAvatarSide;
    seed?: string | number;
    avatars?: CappellaAvatarImage[];
    customAvatarImages?: CappellaAvatarImage[];
}

const avatarModules: Record<string, { default: string }> = {
    './avatar/avatar10.png': { default: avatar10 },
    './avatar/avatar11.png': { default: avatar11 },
    './avatar/avatar12.png': { default: avatar12 },
    './avatar/avatar13.png': { default: avatar13 },
    './avatar/avatar14.png': { default: avatar14 },
    './avatar/avatar15.png': { default: avatar15 },
    './avatar/avatar16.png': { default: avatar16 },
    './avatar/avatar17.png': { default: avatar17 },
    './avatar/avatar2.png': { default: avatar2 },
    './avatar/avatar3.png': { default: avatar3 },
    './avatar/avatar4.png': { default: avatar4 },
    './avatar/avatar5.png': { default: avatar5 },
    './avatar/avatar6.png': { default: avatar6 },
    './avatar/avatar8.png': { default: avatar8 },
    './avatar/avatar9.png': { default: avatar9 },
};

const toStableAvatarImages = (): CappellaAvatarImage[] =>
    Object.entries(avatarModules)
        .sort(([leftPath], [rightPath]) => leftPath.localeCompare(rightPath))
        .map(([path, mod]) => {
            const filename = path.split('/').pop() ?? '';
            const name = filename.replace(/\.[^.]+$/, '');
            return {
                id: `builtin-avatar-${name}`,
                name,
                url: mod.default,
            };
        });

export const builtinAvatarImages = toStableAvatarImages();

const hashString = (input: string) => {
    let hash = 2166136261;
    for (let index = 0; index < input.length; index += 1) {
        hash ^= input.charCodeAt(index);
        hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
};

const getSeededIndex = (seed: string | number, side: CappellaAvatarSide, length: number) =>
    hashString(`${seed}|${side}|${length}`) % length;

export const pickStableBuiltinAvatarImage = (
    avatars: CappellaAvatarImage[],
    avatarIndex: number,
    side: CappellaAvatarSide,
    seed: string | number = 'cappella',
): CappellaAvatarImage | null => {
    if (avatars.length === 0) {
        return null;
    }

    const rightAvatarIndex = getSeededIndex(seed, 'right', avatars.length);
    if (side === 'right') {
        return avatars[rightAvatarIndex] ?? null;
    }

    const leftAvatarPool = avatars.filter((_, index) => index !== rightAvatarIndex);
    if (leftAvatarPool.length === 0) {
        return avatars[rightAvatarIndex] ?? null;
    }

    const leftSeedOffset = getSeededIndex(seed, 'left', leftAvatarPool.length);
    const resolvedLeftIndex = Math.abs(Math.trunc(avatarIndex + leftSeedOffset)) % leftAvatarPool.length;
    return leftAvatarPool[resolvedLeftIndex] ?? null;
};

export const resolveCappellaAvatarUrl = ({
    avatarSource,
    coverUrl,
    avatarIndex,
    side,
    seed,
    avatars = builtinAvatarImages,
    customAvatarImages,
}: ResolveCappellaAvatarUrlInput): string | null => {
    if (avatarSource === 'color') {
        return null;
    }

    if (avatarSource === 'cover' && coverUrl) {
        return coverUrl;
    }

    if (avatarSource === 'custom' && customAvatarImages && customAvatarImages.length > 0) {
        return pickStableBuiltinAvatarImage(customAvatarImages, avatarIndex, side, seed)?.url ?? null;
    }

    return pickStableBuiltinAvatarImage(avatars, avatarIndex, side, seed)?.url ?? null;
};
