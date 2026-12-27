/**
 * 电台续播死线与边界：播放器钩子、退出时机、界面入口的源码接线断言。
 * 行为逻辑在 p3-radio-session.test.mjs 里用 vm 跑；这里锁定"接在哪里"。
 */

import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const read = (path) => readFileSync(join(...path.split('/')), 'utf8')
const core = read('src/client/services/player/core.js')
const radio = read('src/client/panel-v3/model/radio-session.js')
const queuePanel = read('src/client/components/ui/shared/queue-panel.js')
const api = read('src/client/services/player/engine/api.js')
const manifest = JSON.parse(read('src/client/manifest.json'))
const zh = read('src/client/i18n/dicts/zh/panel.js')
const en = read('src/client/i18n/dicts/en/panel.js')
const styles = read('src/client/panel-v3/p3-styles.js')

// 1) core 的电台钩子
assert.match(core, /startRadio: function \(list, at, onContinue, onExit\)/)
assert.match(core, /appendTracks: function \(list\)/)
assert.match(core, /exitRadio: function \(\) \{\s*return leaveRadio\('api'\)/)
assert.match(core, /if \(!radioStarting && radioSession !== null\) leaveRadio\('replaced'\)/)
assert.match(core, /if \(!radioStarting\) emit\(\)/)
assert.match(core, /playMode: session\.playMode, loop: LOOP_OF_MODE\[session\.playMode\] \|\| session\.loop/)
assert.match(core, /if \(session\.playMode === 'random'\)/)
assert.match(core, /state = playbackState\.merge\(\{ playMode: 'sequence', loop: 'none' \}\)/)
assert.match(core, /if \(state\.loop === 'none' && state\.index >= state\.queue\.length - 1\) \{\s*stopElement\(\)\s*radioTryContinue\(\)/)
assert.match(core, /if \(next < 0\) \{\s*radioTryContinue\(\)/)
assert.match(core, /onlineDecision\.action === 'skip' && radioTryContinue\(\)/)
assert.match(core, /if \(radioSession !== null\) leaveRadio\('mode'\)/)
// 退出电台会还原播放模式并通知订阅者，先结算当前曲目。清空数据时直接丢弃待上报会话。
const clearQueue = core.match(/clearQueue: function \(\) \{([\s\S]*?)\n    \},/)[1]
const clearData = core.match(/clear: function \(\) \{([\s\S]*?)\n    \},/)[1]
assert.match(clearQueue, /sessionApi\.reportProviderPlayback\(\)\s*sessionApi\.flushListening\(true\)\s*if \(radioSession !== null\) leaveRadio\('cleared'\)/)
assert.match(clearData, /sessionApi\.resetSession\(null\)\s*if \(radioSession !== null\) leaveRadio\('cleared'\)/)
assert.doesNotMatch(clearData, /reportProviderPlayback\(/)
assert.match(core, /if \(!sameQueue\(list, state\.queue\)\) \{\s*api\.playList\(list, at\)/)
assert.match(core, /cancelFailureSkip\(\)\s*\n\s*cancelRadioWait\(\)/)
assert.match(core, /function radioTryContinue\(\)/)
assert.match(core, /if \(radioPending\) return true/)
assert.match(core, /if \(token !== radioWaitToken \|\| radioSession === null\) return/)

// 2) 电台会话层：只走 Host 的 personal-fm、只追加不重写队列、内存态不写 prefs/存储
assert.match(radio, /API \+ 'online\/personal-fm\?provider=' \+ encodeURIComponent\(session\.source\)/)
assert.match(radio, /player\.startRadio\(/)
assert.match(radio, /player\.appendTracks\(fresh\)/)
assert.match(radio, /p3FreshFmSongs\(session\.seen, tracks\)/)
assert.match(radio, /session\.emptyStreak < P3_RADIO_EMPTY_LIMIT/)
assert.match(radio, /if \(session\.exhausted === true && manual !== true\) return Promise\.resolve\(false\)/)
assert.match(radio, /if \(manual === true\) \{\s*\n\s*session\.exhausted = false/)
assert.match(radio, /session\.request = request/)
assert.match(radio, /if \(session\.request !== null\) return session\.request/)
assert.doesNotMatch(radio, /savePrefs|localStorage|sessionStorage|indexedDB|sessionStorage/)

// 3) 默认播放器 API 清单纳入新钩子（旧引擎会被要求重载而不是静默缺方法）
assert.match(api, /'startRadio',\s*\n\s*'appendTracks',/)

// 4) 队列面板的电台条与「推荐更多歌曲」入口
assert.match(queuePanel, /var radioState = useStore\(p3RadioStore\)/)
assert.match(queuePanel, /radioState\.active \? h\(P3RadioStrip, \{ radioState: radioState, compact: true \}/)

// 5) manifest 已登记新片段、中英文案齐备、样式已加
assert.ok(manifest.fragments.includes('src/client/panel-v3/model/radio-session.js'))
for (const key of ['p3.radioTitle', 'p3.radioQueued', 'p3.radioMore', 'p3.radioLoading', 'p3.radioNoMore', 'p3.radioNowPlaying']) {
  assert.ok(zh.includes(`'${key}'`), `zh missing ${key}`)
  assert.ok(en.includes(`'${key}'`), `en missing ${key}`)
}
assert.match(styles, /\.mp-radio-now\{/)
assert.match(styles, /\.mpv3-queue-radio\{/)
assert.match(styles, /\.mp-radio-badge\.is-playing\{/)

console.log('p3-radio-wiring.test.mjs ok')
