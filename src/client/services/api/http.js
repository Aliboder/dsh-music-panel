/**
 * 与 Host 通信的 HTTP 原语：URL 前缀、GET / POST / PATCH 的 JSON 信封。
 *
 * 这一层几乎不随业务变化，而 URL 构造与
 * 在线行形状会随平台变，所以三者分开演进。播放引擎按名字要 `API` / `getJson` /
 * `postJson`，名字保持不变（片段共享一个作用域，调用方无需改动）。
 */

var API = 'music/'

/**
 * GET one Host route.
 *
 * `options.signal` lets a caller that no longer needs the answer cancel the request
 * (the search behind a lyric upgrade can walk four sources). The Host finishes the
 * request it already started; this only stops the browser waiting for it.
 */
async function getJson(url, options) {
  var signal = options && options.signal ? options.signal : undefined
  var response = await fetch(url, {
    credentials: 'same-origin',
    headers: { accept: 'application/json' },
    ...(signal === undefined ? {} : { signal: signal }),
  })
  var body = null
  try {
    body = await response.json()
  } catch (error) {
    body = null
  }
  if (response.ok && options && options.acceptFailure && body && body.ok === false) return body
  if (!response.ok || body === null || body.ok !== true) {
    var message =
      body !== null && body.error && body.error.message ? body.error.message : 'HTTP ' + response.status
    throw new Error(message)
  }
  return body
}

function postJson(url, payload, options) {
  // 在发起写入时固定账号。Host 取凭据前后都要核对。
  if (payload?.provider && /^online\/(like|subscription|playlist-(add|create|remove))$/.test(url.slice(API.length))) {
    var account = onlineStore.get().providers[payload.provider]
    payload = Object.assign({ writeScope: account?.statsScope || null }, payload)
  }
  return fetch(url, {
    method: 'POST',
    credentials: 'same-origin',
    headers: { 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify(payload === undefined ? {} : payload),
    ...(options && options.signal ? { signal: options.signal } : {}),
  }).then(function (response) {
    return response
      .json()
      .catch(function () {
        return null
      })
      .then(function (body) {
        if (!response.ok || body === null || body.ok !== true) {
          var error = new Error(
            body !== null && body.error && body.error.message
              ? body.error.message
              : 'HTTP ' + response.status,
          )
          error.body = body
          throw error
        }
        return body
      })
  })
}

/** PATCH / DELETE with the same envelope as postJson. */
function sendJson(method, url, payload) {
  return fetch(url, {
    method: method,
    credentials: 'same-origin',
    headers: { 'content-type': 'application/json', accept: 'application/json' },
    body: payload === undefined ? undefined : JSON.stringify(payload),
  }).then(function (response) {
    return response
      .json()
      .catch(function () {
        return null
      })
      .then(function (body) {
        if (!response.ok || body === null || body.ok !== true) {
          var error = new Error(
            body !== null && body.error && body.error.message
              ? body.error.message
              : 'HTTP ' + response.status,
          )
          error.body = body
          throw error
        }
        return body
      })
  })
}
