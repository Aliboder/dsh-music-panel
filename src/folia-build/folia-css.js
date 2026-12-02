/**
 * Hand-written CSS for the ported Folia subtree.
 *
 * Everything Tailwind would have produced now comes from the generated sheet
 * (`folia-tailwind.js`, built by scripts/build-folia-tw.mjs) and the preflight
 * equivalent lives in `folia-base.js`. What stays here is the CSS Tailwind never
 * emitted: Folia's own stylesheet rules and the one geometric background sheet the
 * port inlined instead of importing.
 */

var FOLIA_CSS = [
  '.mp-np .st-scroll{overflow-y:auto;scrollbar-width:thin}',
  // Folia's GeometricBackground.css, verbatim: the loop keyframes and the three
  // animation classes its shapes carry. The class names are unique to that layer.
  '@keyframes geometric-drift{0%{transform:translate(calc(-15px * var(--geometric-dir)),calc(30px * var(--geometric-dir))) rotate(var(--geometric-rotate))}50%{transform:translate(calc(15px * var(--geometric-dir)),calc(-30px * var(--geometric-dir))) rotate(calc(var(--geometric-rotate) + 180deg))}100%{transform:translate(calc(-15px * var(--geometric-dir)),calc(30px * var(--geometric-dir))) rotate(calc(var(--geometric-rotate) + 360deg))}}',
  '@keyframes geometric-pulse{0%,100%{opacity:0}50%{opacity:var(--geometric-peak)}}',
  '@keyframes geometric-rise{0%{transform:translateY(0);opacity:0}50%{opacity:var(--geometric-peak)}100%{transform:translateY(-100px);opacity:0}}',
  '.geometric-drift,.geometric-pulse,.geometric-rise{animation-iteration-count:infinite;animation-fill-mode:backwards}',
  '.geometric-drift{animation-name:geometric-drift;animation-timing-function:linear}',
  '.geometric-pulse{animation-name:geometric-pulse;animation-timing-function:ease-in-out}',
  '.geometric-rise{animation-name:geometric-rise;animation-timing-function:linear}',
  '.geometric-paused .geometric-drift,.geometric-paused .geometric-pulse,.geometric-paused .geometric-rise{animation-play-state:paused}',
  // Folia's lyric sweep and clockwork draw their own box; the stage wrapper only has to
  // fill it. `is-visualizer` already removes the two-column padding.
  '.mp-np .mp-folia-pendolo{position:absolute;inset:0;width:100%;height:100%}',
].join('\n')
