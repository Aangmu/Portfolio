// Snowfall – based on "Snow Fall" by Originkit, turned into plain JavaScript
// for this project. It draws falling flakes on a <canvas> that fills its parent.
//
// Small additions for a portfolio:
//  - people who ask their device for less motion see still snow (no animation)
//  - it pauses while it's off screen or the tab is hidden, to save battery
//  - it never catches clicks (pointer-events: none)

import { useEffect, useRef } from 'react'

const DEFAULTS = {
  count: 160, // how many flakes
  speedMin: 0.6, // falling speed range (pixels per frame)
  speedMax: 2.4,
  wind: 0, // steady sideways push (negative = left)
  windVariation: 0.8, // how much each flake drifts on its own
  sizeMin: 1, // flake radius range (pixels)
  sizeMax: 4,
  opacityMin: 30, // flake opacity range (0–100)
  opacityMax: 90,
  direction: 'down', // 'down' or 'up'
  color: '#ffffff',
}

export default function Snowfall(props) {
  const {
    count,
    speedMin,
    speedMax,
    wind,
    windVariation,
    sizeMin,
    sizeMax,
    opacityMin,
    opacityMax,
    direction,
    color,
    className,
    style,
  } = { ...DEFAULTS, ...props }

  const containerRef = useRef(null)
  const canvasRef = useRef(null)

  // read live by the loop, so changing these doesn't re-scatter the snow
  const cfg = useRef({ color, wind, windVariation })
  useEffect(() => {
    cfg.current = { color, wind, windVariation }
  }, [color, wind, windVariation])

  useEffect(() => {
    const canvas = canvasRef.current
    const box = containerRef.current
    const g = canvas?.getContext('2d')
    if (!canvas || !box || !g) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const rand = (a, b) => a + Math.random() * (b - a)
    const dirSign = direction === 'up' ? -1 : 1
    const [sLo, sHi] = [Math.min(speedMin, speedMax), Math.max(speedMin, speedMax)]
    const [rLo, rHi] = [Math.min(sizeMin, sizeMax), Math.max(sizeMin, sizeMax)]
    const [oLo, oHi] = [Math.min(opacityMin, opacityMax) / 100, Math.max(opacityMin, opacityMax) / 100]

    let raf = 0
    let W = 0
    let H = 0
    let flakes = []
    let onScreen = true

    function build(entry) {
      const rect = entry?.contentRect
      W = Math.max(1, Math.floor(rect?.width || box.clientWidth) || 1)
      H = Math.max(1, Math.floor(rect?.height || box.clientHeight) || 1)
      canvas.width = Math.floor(W * dpr)
      canvas.height = Math.floor(H * dpr)
      canvas.style.width = `${W}px`
      canvas.style.height = `${H}px`
      g.setTransform(dpr, 0, 0, dpr, 0, 0)
      flakes = Array.from({ length: Math.max(0, Math.round(count)) }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: rand(rLo, rHi),
        vy: rand(sLo, sHi),
        vx: rand(-1, 1),
        phase: Math.random() * Math.PI * 2,
        sway: rand(0.2, 0.9),
        alpha: rand(oLo, oHi),
      }))
    }

    function draw() {
      g.clearRect(0, 0, W, H)
      g.fillStyle = cfg.current.color
      for (const f of flakes) {
        g.globalAlpha = f.alpha
        g.beginPath()
        g.arc(f.x, f.y, f.r, 0, Math.PI * 2)
        g.fill()
      }
      g.globalAlpha = 1
    }

    function loop(t) {
      const { wind: wBase, windVariation: wVar } = cfg.current
      for (const f of flakes) {
        f.y += f.vy * dirSign
        f.x += wBase + f.vx * wVar + Math.sin(t * 0.0012 + f.phase) * f.sway
        if (dirSign > 0 && f.y - f.r > H) {
          f.y = -f.r
          f.x = Math.random() * W
        } else if (dirSign < 0 && f.y + f.r < 0) {
          f.y = H + f.r
          f.x = Math.random() * W
        }
        if (f.x < -f.r) f.x = W + f.r
        else if (f.x > W + f.r) f.x = -f.r
      }
      draw()
      raf = requestAnimationFrame(loop)
    }

    function start() {
      if (reduceMotion || raf || !onScreen || document.hidden) return
      raf = requestAnimationFrame(loop)
    }

    function stop() {
      cancelAnimationFrame(raf)
      raf = 0
    }

    build()
    draw() // first frame: still snow, which is all that reduced motion shows
    start()

    const resize = new ResizeObserver((entries) => {
      build(entries[0])
      draw()
    })
    resize.observe(box)

    const visible = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      if (onScreen) start()
      else stop()
    })
    visible.observe(box)

    const onTabChange = () => (document.hidden ? stop() : start())
    document.addEventListener('visibilitychange', onTabChange)

    return () => {
      stop()
      resize.disconnect()
      visible.disconnect()
      document.removeEventListener('visibilitychange', onTabChange)
    }
  }, [count, speedMin, speedMax, sizeMin, sizeMax, opacityMin, opacityMax, direction])

  return (
    <div
      ref={containerRef}
      className={className}
      aria-hidden="true"
      style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', ...style }}
    >
      <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, display: 'block' }} />
    </div>
  )
}
