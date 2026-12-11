// Book.jsx – puts the whole book together:
//   cover + spine + back board + page-block edges + every leaf,
//   and the navigation bar underneath.
//
// It is the only component that knows which page is open.
// Everything below it just receives props.

import { motion, useReducedMotion } from 'motion/react'
import BookCover from './BookCover.jsx'
import BookSpine from './BookSpine.jsx'
import Leaf from './Leaf.jsx'
import Page from './Page.jsx'
import BookNavigation from '../Navigation/BookNavigation.jsx'
import { bookFaces, contentsEntries, projectEntries } from '../../pages/bookLayout.js'
import { useBookNavigation } from '../../hooks/useBookNavigation.js'
import { useIsMobile } from '../../hooks/useIsMobile.js'

const DEPTH_STEP = 0.6 // px between stacked leaves
const LIFT = 36 // px a page rises while turning
const MAX_EDGE = 8 // px – thickest the page-block edge can get

// Group the faces into leaves (sheets of paper).
// Desktop: faces 0+1 are one leaf, 2+3 the next … (front + back)
// Mobile:  every face is its own leaf, with blank paper on the back.
function buildLeaves(isMobile) {
  const leaves = []
  if (isMobile) {
    bookFaces.forEach((_, index) => leaves.push({ front: index, back: null }))
  } else {
    for (let index = 0; index < bookFaces.length; index += 2) {
      leaves.push({ front: index, back: index + 1 < bookFaces.length ? index + 1 : null })
    }
  }
  return leaves
}

function Book() {
  const isMobile = useIsMobile()
  const reduceMotion = useReducedMotion() // true if the visitor prefers less motion
  const book = useBookNavigation({ faceCount: bookFaces.length, isMobile })

  const leaves = buildLeaves(isMobile)
  const leafCount = leaves.length

  // ---------- Which leaves are animating right now? ----------
  // Going from previousTurned to turned, every leaf in between flips.
  const goingForward = book.turned > book.previousTurned
  const firstMoving = Math.min(book.turned, book.previousTurned)
  const lastMoving = Math.max(book.turned, book.previousTurned) - 1
  const movingCount = lastMoving - firstMoving + 1
  // Jumping many pages (from the Contents) riffles them quickly, one after another.
  const duration = reduceMotion ? 0 : movingCount > 1 ? 0.8 : 1.1
  const stagger = reduceMotion ? 0 : Math.min(0.12, 0.6 / movingCount)

  // Turned leaves stack up on the left (newest on top);
  // unturned leaves stack on the right (lowest index on top).
  function stackOrder(leafIndex, isTurned) {
    return isTurned ? leafIndex + 1 : leafCount - leafIndex
  }

  // ---------- What goes on each face ----------
  const lastFace = bookFaces.length - 1

  // isVisible: is this side facing the reader right now? (used for entrance animations)
  function renderFace(faceIndex, isVisible) {
    if (faceIndex === null) {
      return <div className="page page--blank" /> // back of a mobile page
    }
    if (faceIndex === 0) {
      return <BookCover onOpen={book.nextPage} />
    }

    const face = bookFaces[faceIndex]
    const PageContent = face.Component // a capitalised variable can be used as a component
    // On desktop, odd faces sit on the left, even faces on the right.
    const side = !isMobile && faceIndex % 2 === 1 ? 'left' : 'right'
    const canGoBack = side === 'left' || isMobile
    const canGoForward = side === 'right' && faceIndex < lastFace

    return (
      <Page
        side={side}
        number={face.number}
        isVisible={isVisible}
        onPrevPage={canGoBack ? book.previousPage : undefined}
        onNextPage={canGoForward ? book.nextPage : undefined}
      >
        <PageContent
          {...face.props} // e.g. projectIndex for project pages
          title={face.title}
          contents={contentsEntries}
          projectEntries={projectEntries}
          onNavigate={book.goToFace}
        />
      </Page>
    )
  }

  // ---------- Label for the navigation bar ----------
  function pageLabel() {
    if (book.isClosed) return 'Cover'
    const rightFace = bookFaces[leaves[book.turned].front]
    if (isMobile) return `Page ${rightFace.number}`
    const leftFace = bookFaces[leaves[book.turned - 1].back]
    return `Pages ${leftFace.number} – ${rightFace.number}`
  }

  // How thick the page-block edges look on each side (more turned = thicker left).
  const progress = book.turned / book.maxTurned
  const edgeStyle = {
    '--edge-left': `${progress * MAX_EDGE}px`,
    '--edge-right': `${(1 - progress) * MAX_EDGE}px`,
  }

  // Closed desktop book: slide left so the single cover is centred,
  // and tilt it so the spine shows.
  const bookPose = book.isClosed
    ? { x: isMobile ? '0%' : '-25%', rotateY: isMobile ? 12 : 20, rotateX: 4 }
    : { x: '0%', rotateY: 0, rotateX: 0 }

  // Swipe left/right on phones
  function handleSwipe(_, info) {
    if (info.offset.x < -50) book.nextPage()
    if (info.offset.x > 50) book.previousPage()
  }

  const bookClasses = [
    'book',
    isMobile ? 'book--mobile' : 'book--desktop',
    book.isClosed ? 'book--closed' : 'book--open',
  ].join(' ')

  return (
    <section className="book-stage" style={edgeStyle} aria-label="Portfolio book">
      <motion.div
        className={bookClasses}
        initial={false}
        animate={bookPose}
        whileHover={book.isClosed && !reduceMotion ? { rotateY: isMobile ? 16 : 26, y: -6 } : undefined}
        transition={{ duration: reduceMotion ? 0 : 1.1, ease: [0.65, 0.05, 0.36, 1] }}
        onPanEnd={isMobile ? handleSwipe : undefined}
      >
        <div className="book__shadow" aria-hidden="true" />
        <BookSpine />

        {/* The back board and the bottom of the page block */}
        <div className="book__base" aria-hidden="true">
          <div className="book__board" />
          <div className="page page--right page--base" />
        </div>

        {/* Layered paper edges beside the open pages */}
        <div className="book__edge book__edge--left" aria-hidden="true" />
        <div className="book__edge book__edge--right" aria-hidden="true" />

        {leaves.map((leaf, leafIndex) => {
          const isTurned = leafIndex < book.turned
          const isMoving = leafIndex >= firstMoving && leafIndex <= lastMoving
          // order in the riffle: 0 = moves first
          const step = goingForward ? leafIndex - firstMoving : lastMoving - leafIndex
          const restingOrder = stackOrder(leafIndex, isTurned)

          const flip = isMoving
            ? {
                duration,
                delay: step * stagger,
                lift: LIFT + step,
                fromDepth: stackOrder(leafIndex, !isTurned) * DEPTH_STEP,
              }
            : null

          // Only the pages you can actually see are interactive.
          const showFront = leafIndex === book.turned
          const showBack = !isMobile && leafIndex === book.turned - 1

          return (
            <Leaf
              // A new key when the layout changes makes React rebuild the leaves
              key={`${isMobile ? 'm' : 'd'}-${leafIndex}`}
              front={renderFace(leaf.front, showFront)}
              back={renderFace(leaf.back, showBack)}
              frontClass={leaf.front === 0 ? 'leaf__face--cover' : ''}
              backClass={leafIndex === 0 && !isMobile ? 'leaf__face--board' : ''}
              isTurned={isTurned}
              depth={restingOrder * DEPTH_STEP}
              zIndex={isMoving ? 100 + step : restingOrder}
              flip={flip}
              showFront={showFront}
              showBack={showBack}
            />
          )
        })}
      </motion.div>

      <BookNavigation
        label={pageLabel()}
        isClosed={book.isClosed}
        isAtEnd={book.isAtEnd}
        onPrevious={book.previousPage}
        onNext={book.nextPage}
        onContents={() => book.goToFace(bookFaces.findIndex((face) => face.id === 'contents'))}
        onClose={book.closeBook}
      />
    </section>
  )
}

export default Book
