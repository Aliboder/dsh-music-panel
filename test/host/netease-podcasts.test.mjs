// 网易云播客的付费判定：节目列表项没有 icon，付费标记在 radio.radioFeeType 与
// programFeeType 上；买过的单集（buyed）不能当门槛。
import assert from 'node:assert/strict'
import { channelOf, programOf } from '../../src/host/services/online/netease-podcasts.js'

const paidProgram = programOf({
  id: 3080522427,
  mainTrackId: 2724359175,
  duration: 2076600,
  buyed: false,
  buyedNew: false,
  programFeeType: 15,
  radio: { id: 1225587488, name: '有声短剧|女王归来，复仇打脸杀疯了！', radioFeeType: 1, price: 100 },
  mainSong: { id: 2724359175, name: '宫斗赢家竟是冷宫弃妃', duration: 2076600, fee: 0 },
})
assert.equal(paidProgram.paid, true, '付费电台的单集要标成付费')
assert.equal(paidProgram.bought, false)
assert.equal(paidProgram.price, 100)
assert.equal(paidProgram.mainTrackId, '2724359175')
assert.equal(paidProgram.title, '宫斗赢家竟是冷宫弃妃')
assert.equal(paidProgram.durationSec, 2077)

// 买过的同一个节目：不能再被当成付费门槛拦住。
const boughtProgram = programOf({
  id: 3080522427,
  mainTrackId: 2724359175,
  buyed: true,
  programFeeType: 15,
  radio: { radioFeeType: 1, price: 100 },
  mainSong: { id: 2724359175, name: '宫斗赢家竟是冷宫弃妃' },
})
assert.equal(boughtProgram.paid, false)
assert.equal(boughtProgram.bought, true)

// 整台买断也是这样：radio.buyed 为真时，没有单集购买记录也不能拦。
const boughtWholeChannel = programOf({
  id: 3080522427,
  mainTrackId: 2724359175,
  buyed: false,
  programFeeType: 15,
  radio: { radioFeeType: 1, buyed: true, price: 100 },
  mainSong: { id: 2724359175, name: '宫斗赢家竟是冷宫弃妃' },
})
assert.equal(boughtWholeChannel.paid, false)

// 免费电台：两个费类型都是 0。
const freeProgram = programOf({
  id: 3733590632,
  mainTrackId: 3463048462,
  buyed: false,
  programFeeType: 0,
  radio: { radioFeeType: 0 },
  mainSong: { id: 3463048462, name: '老友对谈vol.44' },
})
assert.equal(freeProgram.paid, false)

// 只有节目详情才带的 FEE 角标也算付费。
const detailOnly = programOf({
  id: 1,
  buyed: false,
  programFeeType: 0,
  radio: { radioFeeType: 0 },
  icon: { type: 'FEE', value: '付费' },
  mainSong: { id: 2, name: 'x' },
})
assert.equal(detailOnly.paid, true)

// 频道卡片：整台付费。
assert.equal(channelOf({ id: 1, name: 'paid', radioFeeType: 1 }).paid, true)
assert.equal(channelOf({ id: 2, name: 'free', radioFeeType: 0 }).paid, false)
assert.equal(channelOf({ id: 3, name: 'free' }).paid, false)

console.log('netease-podcasts: ok')
