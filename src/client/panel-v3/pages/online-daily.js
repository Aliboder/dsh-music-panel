/**
 * 每日推荐页。
 */

function P3DailyPage(props) {
  var source = props.route.source
  var caps = p3SourceCaps(source)
  var collection = p3Collection.get().daily
  var songs = collection && Array.isArray(collection.songs) ? collection.songs : []
  var supportsStyle = caps.dailyStyleRecommendations === true
  var stylePair = useState({ open: false, groups: [], selection: null, busy: false })
  var style = stylePair[0]
  var setStyle = stylePair[1]

  function closeStyle() {
    setStyle({ open: false, groups: [], selection: null, busy: false })
  }

  function openStyle() {
    setStyle({ open: true, groups: [], selection: null, busy: true })
    getJson(API + 'online/daily-style?provider=' + encodeURIComponent(source))
      .then(function (body) {
        setStyle({
          open: true,
          groups: Array.isArray(body && body.groups) ? body.groups : [],
          selection: body && body.selection && typeof body.selection === 'object' ? body.selection : null,
          busy: false,
        })
      })
      .catch(function (error) {
        closeStyle()
        showToast(errorText(error))
      })
  }

  function toggleTag(group, tag) {
    var groupId = String(group && group.id || '')
    var tagId = String(tag && tag.id || '')
    if (groupId === '' || tagId === '') return
    var current = style.selection && typeof style.selection === 'object' ? style.selection : null
    var tagIds = current && String(current.groupId) === groupId && Array.isArray(current.tagIds) ? current.tagIds.slice() : []
    var at = tagIds.indexOf(tagId)
    if (at >= 0) tagIds.splice(at, 1)
    else tagIds.push(tagId)
    setStyle(Object.assign({}, style, {
      selection: tagIds.length > 0 ? { groupId: groupId, tagIds: tagIds } : null,
    }))
  }

  function saveStyle() {
    if (!style.selection || style.busy) return
    setStyle(Object.assign({}, style, { busy: true }))
    postJson(API + 'online/daily-style', { provider: source, selection: style.selection })
      .then(function () { return getJson(API + 'online/daily-style?provider=' + encodeURIComponent(source)) })
      .then(function (body) {
        var nextSongs = p3OnlineTrackList(Array.isArray(body && body.songs) ? body.songs : [])
        var current = p3Collection.get().daily
        if (current && nextSongs.length > 0) {
          p3Collection.set({ daily: Object.assign({}, current, { songs: nextSongs }) })
        }
        closeStyle()
        showToast(t('p3.dailyStyleSaved'))
      })
      .catch(function (error) {
        setStyle(Object.assign({}, style, { busy: false }))
        showToast(errorText(error))
      })
  }

  var toolbar = supportsStyle
    ? h('div', null,
        h('div', { className: 'mp-daily-bar' },
          h(Button, { variant: 'ghost', onClick: style.open ? closeStyle : openStyle }, style.open ? t('p3.dailyStyleClose') : t('p3.dailyStyle')),
        ),
        style.open
          ? h('div', { className: 'mp-style-panel' },
              style.busy && style.groups.length === 0 ? h('div', { className: 'mp-style-group-name' }, t('p3.loadingMore')) : null,
              !style.busy && style.groups.length === 0 ? h('div', { className: 'mp-style-group-name' }, t('p3.dailyStyleEmpty')) : null,
              style.groups.map(function (group, groupIndex) {
                var tags = Array.isArray(group && group.tags) ? group.tags : []
                var groupId = String(group && group.id || '')
                var name = String(group && (group.name || group.label) || '')
                return h('div', { key: groupId || String(groupIndex), className: 'mp-style-group' },
                  name !== '' ? h('div', { className: 'mp-style-group-name' }, name) : null,
                  h('div', { className: 'mp-style-tags' }, tags.map(function (tag) {
                    var tagId = String(tag && tag.id || '')
                    var on = style.selection !== null && String(style.selection.groupId) === groupId && Array.isArray(style.selection.tagIds) && style.selection.tagIds.indexOf(tagId) >= 0
                    return h('button', {
                      key: tagId,
                      type: 'button',
                      className: cx('mp-style-tag', on && 'is-on'),
                      onClick: function () { toggleTag(group, tag) },
                    }, String(tag && tag.name || tagId))
                  })),
                )
              }),
              h('div', { className: 'mp-style-actions' },
                h(Button, { variant: 'primary', disabled: !style.selection || style.busy === true, onClick: saveStyle }, t('p3.dailyStyleSave')),
              ),
            )
          : null,
      )
    : null

  return h(P3List, {
    items: songs,
    header: h('div', null,
      h(P3PageHead, { title: t('p3.dailyRecommendations'), count: songs.length + ' ' + t('p3.unitSong') }),
      toolbar,
    ),
    currentPath: props.currentPath,
    playing: props.playing,
    favoriteSet: props.favoriteSet,
    selectedSet: props.selectedSet,
    resetKey: 'daily:' + props.route.source + ':' + songs.length,
    empty: h(P3Empty, { icon: 'music', title: t('p3.dailyEmpty'), hint: t('p3.dailyEmptyHint') }),
  })
}

