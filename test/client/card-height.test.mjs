/**
 * The player card is bottom-anchored; its expanded height must never exceed the viewport.
 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { runInNewContext } from 'node:vm'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { playerSheetSrc } from './helpers/player-sheet-src.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const sheet = playerSheetSrc()

const layout = readFileSync(join(root,'src/client/components/ui/player-sheet/layout.js'),'utf8')
const {playerCardLayout, playerQueueHeight} = runInNewContext(layout + '\n;({playerCardLayout,playerQueueHeight})', {
  P3_QUEUE_ROW_H:64, P3_QUEUE_PAD_TOP:6,
})

test('header, content, dock and bar share the actual viewport and bottom anchor', () => {
  for (const height of [540,720,976,1400]) {
    for (const bottom of [24,32,96]) {
      const {tabRoom, bodyTop, headerRoom} = playerCardLayout(height,bottom,69,52)
      assert.equal(headerRoom+24+69+52, Math.round((height-70-bottom)*0.9))
      assert.equal(tabRoom+48+bodyTop,headerRoom)
      assert.ok(playerQueueHeight(1200,tabRoom)+48 <= Math.max(tabRoom, 48+2*64+18))
    }
  }
  assert.match(sheet, /var cardBottom = props\.bar \? 32 : props\.anchor/)
  assert.match(sheet, /coverRoom = layout.headerRoom - MP_COVER_GAP - underHForLayout/)
  assert.match(sheet, /Math\.min\(panelContentWidth, Math\.round\(viewportForLayout \* 0\.52\)/)
})

test('the queue fits its rows up to seven and a half, with two rows in a short window', () => {
  assert.equal(playerQueueHeight(1,600),64+18)
  assert.equal(playerQueueHeight(1200,600),64*7.5+18)
  assert.equal(playerQueueHeight(1200,380),380-48)
  assert.equal(playerQueueHeight(1200,80),64*2+18)
})

test('the top edge clears the player page fullscreen button', () => {
  // The card root is `position:fixed;inset:0` inside the player page, and `.mp-np-fs` is a
  // sibling in that same box (top 22 + 36 tall). The max height is expressed as a percentage
  // of that box, so the card's top cannot reach the button whatever the window does.
  assert.match(sheet, /var MP_TOP_MARGIN = 70/)
  assert.match(sheet, /calc\(90% - '/)
  assert.match(sheet, /\(MP_TOP_MARGIN \+ cardBottom\) \* 0\.9/) 
})

test('resizing the DSH container re-clamps the body independently of window size', () => {
  assert.match(sheet, /MPPanelKit.useMeasuredSize\(rootRef\)/)
  assert.match(sheet, /Math.min\(content.height, layout.tabRoom\)/)
})
console.log('card-height.test.mjs ok')
