/**
 * 偏好 store：订阅与 setPrefs。
 */
var prefsStore = createStore(readPrefs())

function setPrefs(patch) {
  return savePrefs(patch)
}






