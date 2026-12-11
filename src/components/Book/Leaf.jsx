// Leaf.jsx – ONE sheet of paper with a front side and a back side.
//
// How the flip works:
//   • The leaf is hinged on its LEFT edge (the spine), like a door.
//   • Not turned:  rotateY(0deg)    → we see the front, on the right.
//   • Turned:      rotateY(-180deg) → we see the back, on the left.
//   • Each side has "backface-visibility: hidden", so a side disappears
//     when it faces away from us. That's what makes two sides possible.
//
// Props:
//   front, back      – what to show on each side (JSX)
//   frontClass, backClass – extra CSS classes for each side
//   isTurned         – has this leaf been turned to the left?
//   depth            – how far it sits towards us (px), so leaves stack correctly
//   zIndex           – stacking order (backup for browsers that need it)
//   flip             – details of the animation, or null if not moving
//   showFront/showBack – is that side visible right now? (hidden sides are "inert")

import { motion, useMotionValue, useTransform } from 'motion/react'

const BOOK_EASE = [0.65, 0.05, 0.36, 1] // slow start, quick middle, soft landing

function Leaf({
  front,
  back,
  frontClass = '',
  backClass = '',
  isTurned,
  depth,
  zIndex,
  flip,
  showFront,
  showBack,
}) {
  // A "motion value" holds the current rotation while it animates,
  // without re-rendering React 60 times a second.
  const rotateY = useMotionValue(isTurned ? -180 : 0)

  // useTransform maps one value onto another:
  // as the page turns towards upright (-90°), its shadow gets darker.
  const frontShadow = useTransform(rotateY, [0, -90, -180], [0, 0.55, 0.55])
  const backShadow = useTransform(rotateY, [0, -90, -180], [0.55, 0.55, 0])

  // What to animate to. While flipping, the page also lifts towards us
  // (z goes up, then back down) so it never cuts through other pages.
  const target = flip
    ? { rotateY: isTurned ? -180 : 0, z: [flip.fromDepth, flip.lift, depth] }
    : { rotateY: isTurned ? -180 : 0, z: depth }

  const transition = flip
    ? {
        duration: flip.duration,
        delay: flip.delay,
        ease: BOOK_EASE,
        z: { duration: flip.duration, delay: flip.delay, times: [0, 0.5, 1] },
      }
    : { duration: 0.4 }

  return (
    <motion.div
      className="leaf"
      style={{ rotateY, originX: 0, zIndex }}
      initial={false} // don't animate when first shown
      animate={target}
      transition={transition}
    >
      {/* inert = can't be clicked or tabbed to. We use it on hidden sides
          so keyboard users only reach buttons they can actually see. */}
      <div className={`leaf__face leaf__face--front ${frontClass}`} inert={!showFront}>
        {front}
        <motion.div className="leaf__shadow leaf__shadow--front" style={{ opacity: frontShadow }} />
      </div>

      <div className={`leaf__face leaf__face--back ${backClass}`} inert={!showBack}>
        {back}
        <motion.div className="leaf__shadow leaf__shadow--back" style={{ opacity: backShadow }} />
      </div>
    </motion.div>
  )
}

export default Leaf
