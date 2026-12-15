// GenieScroll – a clean, linear "genie" as you scroll.
//
// One effect at a time: the section leaving at the top narrows into a
// straight-sided funnel (a trapezoid) towards the menu bar, evenly with the
// scroll. Scrolling back up unwinds it the same way. The section coming in
// below stays full width, and at rest every section is untouched.
//
// How: on each scroll frame the leaving section gets a 6-point clip-path
// polygon with straight sides. Renders nothing. Off for people who ask
// for less motion.

import { useEffect } from 'react'

const PINCH = 0.3 // how far each side comes in at the top when fully gone (share of the width)

const clamp01 = (v) => Math.min(1, Math.max(0, v))

export default function GenieScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0

    const update = () => {
      frame = 0
      const vh = window.innerHeight
      const top = document.querySelector('.ed-nav')?.offsetHeight ?? 64

      document.querySelectorAll('#main > section').forEach((section) => {
        const r = section.getBoundingClientRect()
        // only the section going out at the top
        const leaving = r.top < top && r.bottom > top && r.bottom < vh

        if (!leaving) {
          if (section.style.clipPath) section.style.clipPath = ''
          return
        }

        // 0 when its bottom is at the screen bottom, 1 when it reaches the menu bar: linear
        const amount = clamp01(1 - (r.bottom - top) / (vh - top))
        if (amount < 0.002) {
          section.style.clipPath = ''
          return
        }

        const w = r.width
        const h = r.height
        const inset = amount * PINCH * w // at the menu bar line
        const barY = top - r.top // the menu bar line, in the section's own coordinates

        // straight sides from the bottom corners up to the menu bar line,
        // then straight up (hidden under the bar)
        section.style.clipPath = `polygon(${[
          `${inset}px 0px`,
          `${w - inset}px 0px`,
          `${w - inset}px ${barY}px`,
          `${w}px ${h}px`,
          `0px ${h}px`,
          `${inset}px ${barY}px`,
        ].join(', ')})`
      })
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      document.querySelectorAll('#main > section').forEach((s) => (s.style.clipPath = ''))
    }
  }, [])

  return null
}
