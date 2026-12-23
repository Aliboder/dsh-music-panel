// 替身上游：src/components/visualizer/tune/TuneSettingsPanel.tsx
// 仅保留 Folia 的角色画布。外层布局和交互由 DSH 的播放器设置面板提供。
import { useLayoutEffect, useRef } from 'react';
import { paintActor } from '../../../../../folia/src/components/visualizer/tune/actor';
import { REST } from '../../../../../folia/src/components/visualizer/tune/mood';
import type { Character } from '../../../../../folia/src/components/visualizer/tune/tuning';

// Each tile shows the resting pose cut from the 48 × 48 actor sheet, without a Pixi instance per tile. The crops
// share the tile's 16 : 10 shape: one for the small original, one fitting every persona with its ears and halo.
const CROPS = { original: [12, 24, 24, 15], persona: [4, 14, 40, 25] } as const;

export function TunePortrait({ character }: { character: Character }) {
    const canvas = useRef<HTMLCanvasElement>(null);
    const [x, y, w, h] = CROPS[character === 'original' ? 'original' : 'persona'];
    useLayoutEffect(() => {
        const ctx = canvas.current?.getContext('2d');
        if (!ctx) return;
        const sheet = document.createElement('canvas');
        sheet.width = 48;
        sheet.height = 48;
        const art = sheet.getContext('2d');
        if (!art) return;
        paintActor(art, { act: 'look', t: 1, time: 0, dir: 0, gait: 0, scene: 1, world: 0, x: 0, y: 0, cam: 0, left: 0, spot: 0, pose: REST, trick: null }, 0.5, character);
        ctx.imageSmoothingEnabled = false;
        ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
        ctx.drawImage(sheet, x, y, w, h, 0, 0, ctx.canvas.width, ctx.canvas.height);
    }, [character, x, y, w, h]);
    return <canvas ref={canvas} width={160} height={100} aria-hidden="true" />;
}
