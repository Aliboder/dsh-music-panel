import { readFileSync } from 'node:fs'
for (const name of ["card-height","volume-control","sheet-pages","player-chrome","playback-settings","panel.render","look-reset"]) {
  const text = readFileSync('test/client/' + name + '.test.mjs', 'utf8')
  const lines = text.split('\n')
  console.log('== ' + name)
  for (let i = 0; i < Math.min(lines.length, 30); i += 1) {
    if (/^import /.test(lines[i]) || /player-sheet\.js/.test(lines[i])) console.log((i + 1) + ': ' + lines[i])
  }
}