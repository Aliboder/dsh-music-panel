/**
 * 每首歌的 ReplayGain 记录：按 path 存、有上限、后到的数据只补不覆盖。
 *
 * 从 player/core.js 提出（批次 2）。原来的 `gainRecords` 是个裸对象，读写散在
 * 三个函数里；集中成一个 store 之后，「补字段不覆盖已知值」和「淘汰最老的」
 * 这两条规则只有一处实现。
 *
 * @param {{limit: number, onChange?: (path: string, record: object) => void}} options
 */
function createGainRecords(options) {
  var limit = Number(options && options.limit) > 0 ? Number(options.limit) : 200
  var onChange = options && typeof options.onChange === 'function' ? options.onChange : null
  var records = {}

  function get(item) {
    if (item === null || item === undefined || typeof item.path !== 'string' || item.path === '') return null
    var record = records[item.path]
    return record === undefined ? null : record
  }

  /**
   * Keep a song's figures where Folia keeps them — on the song. A source that states only some
   * fields adds those; nothing ever overwrites a known figure with "no figure".
   *
   * @returns {object|null} 合并后的记录（没有可用的增益时为 null）
   */
  function remember(item, info) {
    if (item === null || item === undefined || typeof item.path !== 'string' || item.path === '') return null
    if (!info || typeof info !== 'object') return null
    var next = Object.assign({}, records[item.path] || {}, info)
    if (typeof next.trackGain !== 'number' && typeof next.albumGain !== 'number') return null
    records[item.path] = next
    var keys = Object.keys(records)
    if (keys.length > limit) delete records[keys[0]]
    if (onChange !== null) onChange(item.path, next)
    return next
  }

  function clear() {
    records = {}
  }

  return { get: get, remember: remember, clear: clear }
}
