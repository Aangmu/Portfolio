// LiquidButtons – makes the light on the liquid-glass buttons follow the
// mouse. It writes the pointer position inside the button into two CSS
// variables (--mx, --my), which the highlight in styles/liquid-glass.css
// uses. Renders nothing; one listener for the whole page.

import { useEffect } from 'react'

// the buttons that get the liquid-glass treatment (same list as in the CSS)
const LIQUID_BUTTONS = [
  '.ed-hero-links a',
  '.ed-project-pager button',
  '.ed-project-toggle',
  '.ed-copy',
  '.ed-nav-toggle',
  '.ed-menu-close',
  '.ed-hero-scroll',
  '.ed-footer-links a[href="#home"]',
].join(', ')

export default function LiquidButtons() {
  useEffect(() => {
    const onMove = (event) => {
      const button = event.target.closest?.(LIQUID_BUTTONS)
      if (!button) return
      const r = button.getBoundingClientRect()
      button.style.setProperty('--mx', `${event.clientX - r.left}px`)
      button.style.setProperty('--my', `${event.clientY - r.top}px`)
    }
    document.addEventListener('pointermove', onMove, { passive: true })
    return () => document.removeEventListener('pointermove', onMove)
  }, [])

  return null
}
