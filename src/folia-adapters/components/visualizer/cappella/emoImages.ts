import type { CappellaEmojiImage } from '../../../../../folia/src/types';
import happy1 from '../../../../../folia/src/components/visualizer/cappella/emo/happy1.png'
import love1 from '../../../../../folia/src/components/visualizer/cappella/emo/love1.png'
import normal1 from '../../../../../folia/src/components/visualizer/cappella/emo/normal1.png'
import sleepy1 from '../../../../../folia/src/components/visualizer/cappella/emo/sleepy1.png'
import sleepy2 from '../../../../../folia/src/components/visualizer/cappella/emo/sleepy2.png'
import sleepy3 from '../../../../../folia/src/components/visualizer/cappella/emo/sleepy3.png'
import vibe1 from '../../../../../folia/src/components/visualizer/cappella/emo/vibe1.png'
import vibe2 from '../../../../../folia/src/components/visualizer/cappella/emo/vibe2.png'
import vibe3 from '../../../../../folia/src/components/visualizer/cappella/emo/vibe3.png'

// Plugin adapter: Vite's import.meta.glob is unavailable in the concatenated client.
const emoModules: Record<string, { default: string }> = {
    './emo/happy1.png': { default: happy1 },
    './emo/love1.png': { default: love1 },
    './emo/normal1.png': { default: normal1 },
    './emo/sleepy1.png': { default: sleepy1 },
    './emo/sleepy2.png': { default: sleepy2 },
    './emo/sleepy3.png': { default: sleepy3 },
    './emo/vibe1.png': { default: vibe1 },
    './emo/vibe2.png': { default: vibe2 },
    './emo/vibe3.png': { default: vibe3 },
};

const builtinEmoImages: CappellaEmojiImage[] = Object.entries(emoModules).map(
    ([path, mod]) => {
        const filename = path.split('/').pop() ?? '';
        const name = filename.replace(/\.[^.]+$/, '');
        return {
            id: `builtin-${name}`,
            url: mod.default,
            name,
        };
    },
);

export const pickRandomEmoImage = (
    _emotionHint?: string,
): CappellaEmojiImage | null => {
    if (builtinEmoImages.length === 0) {
        return null;
    }

    const index = Math.floor(Math.random() * builtinEmoImages.length);
    return builtinEmoImages[index];
};

export { builtinEmoImages };
