/**
 * 取流失败的用户文案：分类在 Host、句子在客户端。
 *
 * 起因：汽水的部分曲目平台不返回（上游 mget 没有 track_entity、公开 SEO 页也说「歌曲未知」），
 * 插件弹的是英文原文 `Qishui did not return the track`。Folia 对同一件事说的是
 * 「{provider}未返回音频」（failure.noAudio），照搬这句话，并把分类从 Host 带到客户端。
 */
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { playerSrc } from './helpers/player-src.mjs'

const root = process.cwd()
const read = (p) => readFileSync(join(root, p), 'utf8')
const player = playerSrc()

// Host 把分类放进错误体（message 保留上游原文）。
const streaming = read('src/host/http/routes/online/streaming.js')
assert.match(streaming, /const failure = onlineFailureOf\(provider, error\)/, 'the stream fallback classifies the failure')
assert.match(streaming, /'STREAM_FAILED',[\s\S]{0,120}\{ case: failure\.case \}/, 'the case travels in the error payload')

// 客户端优先用分类取本地化文案，分类不出才退回上游原文。
assert.match(player, /body\.error\.case/, 'the client reads the failure case from the stream error')
assert.match(player, /onlineFailureText\(caseId, \{ source: sourceLabelOf\(/, 'the case becomes a localized sentence')
assert.match(player, /function onlineFailureText\(caseId, params\)[\s\S]{0,80}t\(PlayerOnlineFailure\.keyOf\(caseId\), params\)/, 'the text helper forwards interpolation variables')

// 文案照搬 Folia（failure.noAudio）；占位符按本仓库 i18n 约定写成 {source}。
const zh = read('src/client/i18n/dicts/zh/online.js')
const en = read('src/client/i18n/dicts/en/online.js')
assert.match(zh, /'online\.failNoAudio': '\{source\}未返回音频'/, 'zh says the provider returned no audio')
assert.match(en, /'online\.failNoAudio': '\{source\} returned no audio'/, 'en matches')

console.log('stream-failure-text.test.mjs ok')
