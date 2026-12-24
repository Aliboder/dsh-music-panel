// 替身上游：src/services/automix/automixSession.ts
// DSH 的两个 deck 由自己的 transport 管理。复用 Folia 的规划和曲线，
// 在备用 deck 真正开播时以当前媒体时间重算对拍等待与剩余窗口。
import { resolveOverlap, type TransitionPlan } from '../../../../A_other/upstream/folia-major-main/src/services/automix/transitionPlanner'
import { settledBpm } from '../../../../A_other/upstream/folia-major-main/src/services/automix/musicalTime'
import { planBlendShape } from '../../../../A_other/upstream/folia-major-main/src/services/automix/signalAnalysis'
import { shapeBlend } from '../../../../A_other/upstream/folia-major-main/src/services/automix/transitionChooser'
import type { TrackProfile } from '../../../../A_other/upstream/folia-major-main/src/services/automix/trackProfile'

const MAX_ALIGN_HOLD_SEC = 1

export function automixTiming(plan: TransitionPlan, plannedFrom: TrackProfile | null,
    plannedTo: TrackProfile | null, position: number, duration: number, outgoingDb: number | null) {
    const soundingLeft = Math.min(duration, plan.outStart + plan.overlap)
    const startMedia = Math.min(
        Math.max(position, Math.min(plan.outStart, soundingLeft)),
        position + MAX_ALIGN_HOLD_SEC,
    )
    const remaining = soundingLeft - startMedia
    const overlap = resolveOverlap(plan, remaining)
    if (overlap <= 0) return null
    const applied = plan.style === 'beatCut' || overlap < 0.8 ? 1 : plan.stretch
    const alignHold = Math.max(0, (startMedia - position) / applied)
    const outgoingBpm = settledBpm(plannedFrom?.bpm, plannedFrom?.outroBpm)
    const periodSec = outgoingBpm ? 60 / outgoingBpm : null
    const steady = plannedFrom?.bpm && (plannedFrom.outroBpm == null ||
        Math.abs(plannedFrom.outroBpm - plannedFrom.bpm) < 0.5)
    let nextBeatIn: number | null = null
    if (steady && plannedFrom && periodSec) {
        const offset = plannedFrom.beatOffset % periodSec
        const next = offset + Math.ceil((startMedia - offset) / periodSec) * periodSec
        nextBeatIn = (next - startMedia) / applied
    }
    const fade = planBlendShape({
        overlap, outgoingDb, nextBeatIn, periodSec,
        minOverlap: plan.minOverlap, maxOverlap: remaining,
    })
    const shape = shapeBlend({
        style: plan.style, room: overlap, overlap: fade.overlap, crossover: fade.crossover,
        nextBeatIn, periodSec, incomingLeadIn: plannedTo?.leadIn ?? null,
    })
    const hold = alignHold + shape.hold
    const seconds = Math.min(shape.overlap / applied, (soundingLeft - position) / applied - hold)
    if (!(seconds >= 0.02)) return null
    return { ...shape, hold, seconds, applied, periodSec, tiltDb: plan.tiltDb, echoThrow: plan.echoThrow }
}
