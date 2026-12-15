// ScrollSettle – a gentle "settle" instead of hard scroll snapping.
//
// When you stop scrolling, and you're already close (within SETTLE px) to
// the start of a section, or to a project in the Projects scroll swap, the
// page eases the last bit so it lines up neatly under the menu bar. It
// never pulls you back from further away, so slow, small scrolls always
// move the page. Big screens only (same as the one-screen layout); off for
// people who ask for less motion.

import { useEffect } from 'react'

const SETTLE = 90 // px
const IDLE = 140 // ms without scrolling = "stopped"
const SCREENS = '(min-width: 1025px) and (min-height: 560px)'

export default function ScrollSettle() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const screens = window.matchMedia(SCREENS)

    let timer = 0
    let settling = false

    const targets = () => {
      const bar = document.querySelector('.ed-nav')?.offsetHeight ?? 64
      const tops = [0] // the hero
      document
        .querySelectorAll('#main > section:not(#home), .ed-projects-snap, .ed-footer')
        .forEach((el) => tops.push(el.getBoundingClientRect().top + window.scrollY - bar))
      return tops
    }

    const settle = () => {
      if (!screens.matches || settling) return
      const y = window.scrollY
      let best = null
      for (const top of targets()) {
        const distance = Math.abs(top - y)
        if (
          distance > 1 &&
          distance <= SETTLE &&
          (best === null || distance < Math.abs(best - y))
        ) {
          best = top
        }
      }
      if (best === null) return
      settling = true
      window.scrollTo({ top: best, behavior: 'smooth' })
      setTimeout(() => (settling = false), 600)
    }

    const onScroll = () => {
      clearTimeout(timer)
      timer = setTimeout(settle, IDLE)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      clearTimeout(timer)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return null
}
