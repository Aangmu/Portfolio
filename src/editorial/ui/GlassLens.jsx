// GlassLens – a "frost veil" of liquid glass that follows the mouse over an
// area (here: the whole hero). It blurs and ripples whatever is behind
// it, has a glossy rim and highlight, and stretches a little like a droplet
// when it moves fast.
//
// - Only on devices with a mouse (no hover on phones and tablets).
// - The ripple (an SVG filter used as a backdrop filter) works in Chrome and
//   Edge; other browsers get a plain frosted-glass blur.
// - People who ask for less motion get the lens without the droplet stretch.
// - It fades away near anything matching `avoid` (e.g. the social icons),
//   so those always stay sharp.
// - Purely decorative: hidden from screen readers, never catches clicks.

import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion'

const FOLLOW = { stiffness: 260, damping: 26, mass: 0.6 }

const hasMouse = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches

// SVG filters as backdrop filters only work in Chromium browsers
const canRipple = () =>
  typeof navigator !== 'undefined' &&
  Boolean(navigator.userAgentData?.brands?.some((b) => b.brand === 'Chromium'))

export default function GlassLens({ areaRef, avoid, size = 200 }) {
  const [enabled] = useState(hasMouse)
  const [ripple] = useState(canRipple)
  const [visible, setVisible] = useState(false)
  const reduceMotion = useReducedMotion()
  const lensRef = useRef(null)

  // position, softened by a spring so the glass glides after the pointer
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const glideX = useSpring(x, FOLLOW)
  const glideY = useSpring(y, FOLLOW)

  // the faster it moves, the more it stretches (like a drop of water)
  const vx = useVelocity(glideX)
  const vy = useVelocity(glideY)
  const stretch = useTransform(() =>
    reduceMotion ? 0 : Math.min(Math.hypot(vx.get(), vy.get()) / 2600, 0.26),
  )
  const scaleX = useTransform(() => 1 + stretch.get())
  const scaleY = useTransform(() => 1 - stretch.get() * 0.55)

  useEffect(() => {
    if (!enabled) return

    const onMove = (event) => {
      const area = areaRef.current?.getBoundingClientRect()
      const parent = lensRef.current?.offsetParent?.getBoundingClientRect()
      if (!area || !parent) return
      const inside =
        event.clientX >= area.left &&
        event.clientX <= area.right &&
        event.clientY >= area.top &&
        event.clientY <= area.bottom
      // would the glass touch something it should keep away from?
      const near = [...(avoid ? document.querySelectorAll(avoid) : [])].some((el) => {
        const r = el.getBoundingClientRect()
        const reach = size / 2
        return (
          event.clientX > r.left - reach &&
          event.clientX < r.right + reach &&
          event.clientY > r.top - reach &&
          event.clientY < r.bottom + reach
        )
      })
      setVisible(inside && !near)
      if (inside) {
        x.set(event.clientX - parent.left - size / 2)
        y.set(event.clientY - parent.top - size / 2)
      }
    }
    const hide = () => setVisible(false)

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('scroll', hide, { passive: true })
    document.addEventListener('pointerleave', hide)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', hide)
      document.removeEventListener('pointerleave', hide)
    }
  }, [enabled, areaRef, avoid, size, x, y])

  if (!enabled) return null

  return (
    <>
      <motion.div
        ref={lensRef}
        className="ed-glass-lens"
        aria-hidden="true"
        style={{ x: glideX, y: glideY, scaleX, scaleY, width: size, height: size }}
      >
        <motion.div
          className={`ed-glass-pane${ripple ? ' is-rippled' : ''}`}
          initial={false}
          animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 0.55 }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
        >
          <span className="ed-glass-shine" />
        </motion.div>
      </motion.div>

      {/* the ripple: slow-moving noise that bends what's behind the glass */}
      <svg className="ed-glass-defs" width="0" height="0" aria-hidden="true" focusable="false">
        <filter id="ed-frost-veil" x="0" y="0" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.009 0.013"
            numOctaves="2"
            seed="4"
            result="noise"
          >
            {!reduceMotion && (
              <animate
                attributeName="baseFrequency"
                dur="9s"
                values="0.009 0.013;0.012 0.009;0.009 0.013"
                repeatCount="indefinite"
              />
            )}
          </feTurbulence>
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="34"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>
    </>
  )
}
