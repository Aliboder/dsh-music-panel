/**
 * 偏好 store：订阅与 setPrefs。
 */
var prefsStore = createStore(readPrefs())
if (typeof mpBootImages === 'function') mpBootImages()

function setPrefs(patch) {
  return savePrefs(patch)
}






