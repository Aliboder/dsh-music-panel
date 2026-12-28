// 替身上游：src/services/audioEffects/effectChain.ts
// Chromium 的压缩器在 ratio=1 时仍有前瞻延迟并会改变纯音。中性时让 EQ
// 的输出直达播放淡入淡出节点，只有实际使用音效时才接入 Folia 原链。
import {
    createAudioEffectChain as createFoliaChain,
    type AudioEffectChain,
} from '../../../../A_other/upstream/folia-major-main/src/services/audioEffects/effectChain'
import { createReleaseTimer } from '../../../../A_other/upstream/folia-major-main/src/services/audioEffects/effectBranchRelease'
import { EFFECT_RAMP_SECONDS } from '../../../../A_other/upstream/folia-major-main/src/services/audioEffects/effectParams'
import { rampGain } from '../../../../A_other/upstream/folia-major-main/src/services/automix/crossfadeGraph'
import { isNeutralAudioEffects, normalizeAudioEffects } from '../../../../A_other/upstream/folia-major-main/src/utils/audioEffects'

export const createAudioEffectChain: typeof createFoliaChain = ({ context, input, output, effects, enabled }) => {
    const direct = context.createGain()
    const processed = context.createGain()
    processed.gain.value = 0
    input.connect(direct).connect(output)
    processed.connect(output)

    const release = createReleaseTimer()
    let chain: AudioEffectChain | null = null
    let active = false
    const teardown = () => {
        chain?.dispose()
        chain = null
    }

    const apply = (nextEffects: typeof effects, nextEnabled: boolean, seconds = EFFECT_RAMP_SECONDS) => {
        const next = nextEnabled && !isNeutralAudioEffects(normalizeAudioEffects(nextEffects))
        if (next) {
            release.cancel()
            if (chain) chain.apply(nextEffects, true)
            else chain = createFoliaChain({ context, input, output: processed, effects: nextEffects, enabled: true })
        }
        if (active === next) return
        active = next
        // 交叉淡化后再释放旧链。快速反向切换时复用它，不重复接线。
        rampGain(context, direct, active ? 0 : 1, seconds)
        rampGain(context, processed, active ? 1 : 0, seconds)
        if (!active) release.schedule(teardown)
    }

    apply(effects, enabled, 0)
    return {
        apply,
        dispose() {
            release.cancel()
            teardown()
            input.disconnect(direct)
            direct.disconnect()
            processed.disconnect()
        },
    }
}
