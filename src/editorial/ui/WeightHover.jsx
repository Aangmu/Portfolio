// WeightHover – based on "Weight Hover" by Originkit, turned into plain
// JavaScript for this project. When you hover the text, its letters get
// heavier one by one (in a random order by default) with a soft spring,
// and go back when you move away.
//
// Two ways to make a letter "heavier":
//  - mode="variable": for variable fonts, the real weight changes
//    (font-variation-settings 'wght'). Used for "Aangmu Lama" in
//    Cormorant Garamond Variable.
//  - mode="stroke": for fonts with only one weight (like the script
//    "Padma"), an outline in the text's own colour thickens each letter.
//
// Screen readers get the whole text once; the single letters are hidden.
// People who ask for less motion get no animation.

import { useEffect, useMemo, useRef } from 'react'
import { stagger, useAnimate, useReducedMotion } from 'framer-motion'

const SPRING = { type: 'spring', duration: 0.7, bounce: 0.2 }

// shuffle 0..n-1 with a small seeded random generator (mulberry32)
function shuffledIndices(n, seedText) {
  let seed = [...seedText].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) | 0, 7)
  const random = () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  const indices = Array.from({ length: n }, (_, i) => i)
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[indices[i], indices[j]] = [indices[j], indices[i]]
  }
  return indices
}

export default function WeightHover({
  text,
  mode = 'variable',
  from = 400, // resting weight (variable) or outline width in px (stroke)
  to = 700, // weight / outline width on hover
  staggerMs = 30, // delay between letters
  staggerFrom = 'random', // 'first' | 'last' | 'center' | 'random'
  transition = SPRING,
  className = '',
}) {
  const [scope, animate] = useAnimate()
  const reduceMotion = useReducedMotion()
  const letters = useMemo(() => [...text], [text])
  const staggerSec = Math.max(0, staggerMs) / 1000

  // a random-looking but fixed order for the letters, shuffled with a
  // generator seeded by the text itself (so it's the same on every visit)
  const order = useMemo(
    () => (staggerFrom === 'random' ? shuffledIndices(letters.length, text) : null),
    [letters, text, staggerFrom],
  )

  const styleFor = (value) =>
    mode === 'stroke'
      ? { '--wh-stroke': `${value}px` }
      : { fontVariationSettings: `'wght' ${value}` }

  // hover handlers that run at once, then at most once more per 100 ms,
  // so the last hover state always wins (as in the original)
  const handlers = useRef({ start: () => {}, end: () => {} })

  useEffect(() => {
    const delay = order
      ? (i) => staggerSec * (order[i] ?? 0)
      : stagger(staggerSec, { from: staggerFrom })

    const run = (value) => {
      if (reduceMotion) return
      animate('.wh-letter', styleFor(value), { ...transition, delay })
    }

    const timers = { start: null, end: null, startAgain: false, endAgain: false }
    const throttled = (key, value) => () => {
      if (!timers[key]) {
        run(value)
        timers[key] = setTimeout(() => {
          if (timers[`${key}Again`]) run(value)
          timers[`${key}Again`] = false
          timers[key] = null
        }, 100)
      } else {
        timers[`${key}Again`] = true
      }
    }

    handlers.current = { start: throttled('start', to), end: throttled('end', from) }

    return () => {
      clearTimeout(timers.start)
      clearTimeout(timers.end)
    }
    // styleFor only depends on mode, which is in the list
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [animate, from, to, mode, order, staggerSec, staggerFrom, transition, reduceMotion])

  return (
    <span
      ref={scope}
      className={`wh wh--${mode} ${className}`}
      onMouseEnter={() => handlers.current.start()}
      onMouseLeave={() => handlers.current.end()}
    >
      <span className="sr-only">{text}</span>
      {letters.map((letter, i) => (
        <span key={i} className="wh-letter" aria-hidden="true" style={styleFor(from)}>
          {letter}
        </span>
      ))}
    </span>
  )
}
