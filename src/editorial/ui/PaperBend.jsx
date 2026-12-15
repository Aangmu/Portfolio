// PaperBend – a "paper bend" page transition.
//
// As each page (section) comes up from the bottom of the screen, it starts
// tilted back a little in 3D, like a sheet of paper bending away from you,
// and lies flat by the time it fills the screen. It only follows the
// scroll: nothing moves on its own, and a page that is fully on screen is
// left completely untouched. The hero is never bent. Off for people who ask
// for less motion.

import { useEffect } from 'react'

const MAX_TILT = 14 // degrees, when a page is just entering
const MIN_SCALE = 0.94 // and slightly smaller, so its sides stay on screen
const RANGE = 0.85 // a page is flat once it has come this far up the screen (× screen height)

// a soft finish: most of the straightening happens early, then it settles
const easeOut = (t) => 1 - Math.pow(1 - t, 3)

// a page's top edge on the whole document, ignoring any transform
const pageTop = (page) => {
  let y = 0
  for (let el = page; el; el = el.offsetParent) y += el.offsetTop
  return y
}

// back to a plain, flat page
const reset = (page) => {
  page.style.transform = ''
  page.style.transformOrigin = ''
  page.style.outline = ''
  page.style.borderRadius = ''
  page.style.willChange = ''
}

export default function PaperBend() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const pages = [...document.querySelectorAll('#main > section:not(#home)')]
    if (!pages.length) return

    let frame = 0
    const update = () => {
      frame = 0
      const screen = window.innerHeight
      for (const page of pages) {
        // where the page sits without its tilt (the tilt would change its measured size)
        const top = pageTop(page) - window.scrollY
        // 0 = its top edge is at the bottom of the screen, 1 = it has come up far enough
        const progress = Math.min(1, Math.max(0, (screen - top) / (screen * RANGE)))
        if (progress >= 1 || progress <= 0) {
          // flat (or not yet on screen): leave the page as it is
          if (page.style.transform) reset(page)
          continue
        }
        const bend = 1 - easeOut(progress) // 1 = fully bent, 0 = flat
        page.style.transformOrigin = '50% 100%'
        // smooth edges while tilted, and softly rounded top corners like a sheet of paper
        page.style.outline = '1px solid transparent'
        page.style.borderRadius = `${Math.round(bend * 28)}px ${Math.round(bend * 28)}px 0 0`
        page.style.willChange = 'transform'
        page.style.transform = `perspective(1600px) rotateX(${(bend * MAX_TILT).toFixed(2)}deg) scale(${(1 - bend * (1 - MIN_SCALE)).toFixed(4)})`
      }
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
      pages.forEach(reset)
    }
  }, [])

  return null
}
