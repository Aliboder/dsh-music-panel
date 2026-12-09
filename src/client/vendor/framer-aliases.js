/**
 * The framer-motion surface, as factory-scope names.
 *
 * Loading is guarded: the bundled library needs the real React (contexts, refs,
 * layout effects), and a host or a test harness that provides a thinner surface
 * would throw during evaluation. When that happens `motion` stays null and the
 * player card falls back to its CSS layout instead of breaking the plugin.
 *
 * The ported Folia visual bundles no longer live in this factory: they load from
 * `client.visual.js`, a separate module scope. The framer instance is therefore
 * published on globalThis (like React via `__MP_REACT__`), because a chunk reading
 * this factory's locals silently gets the shim's no-animation fallback.
 */

var MPFramer = {}
try {
  // A thin React (tests / older harness) has no `version`; framer needs a real host
  // instance, so keep the CSS fallback instead of half-loading the motion tree.
  if (typeof React === 'undefined' || typeof React.version !== 'string') {
    MPFramer = {}
  } else {
    MPFramer = __mpFramerBundle()
  }
} catch (error) {
  MPFramer = {}
  // Visible in devtools: tells us the host React could not host framer, and that
  // the card is running its CSS fallback.
  console.warn('[dsh-music] framer-motion unavailable, using the CSS card:', error && error.message)
}

// Chunk bundles (@see src/client/chunks.json) have their own factory scope and cannot
// see the locals above. Publish the same instance the Folia shim reads so the visual
// bundles bind to the real framer instead of its no-animation stand-in.
globalThis.MPFramer = MPFramer

var motion = MPFramer.motion || null
var AnimatePresence = MPFramer.AnimatePresence || null
var MotionConfig = MPFramer.MotionConfig || null
var LayoutGroup = MPFramer.LayoutGroup || null
var useFramerReducedMotion = MPFramer.useReducedMotion || null
var useMotionValue = MPFramer.useMotionValue || function useMotionValue(initial) {
  var value = initial
  return {
    get: function () { return value },
    set: function (next) { value = next },
    on: function () { return function () {} },
    subscribe: function () { return function () {} },
    destroy: function () {},
  }
}
var useTransformValue = MPFramer.useTransform || null
var useSpringValue = MPFramer.useSpring || null
var animateValue = MPFramer.animate || null
