// useBookNavigation.js – all the "which page are we on?" logic for the book.
//
// KEY IDEA: the book is a list of FACES (sides of paper):
//   face 0 = the cover, face 1 = first inside page, face 2 = second, ...
//
// We only store ONE number in state: the face the reader is looking at.
// From it we work out how many LEAVES (sheets) are turned:
//   • Desktop: one leaf = 2 faces (front + back), so turned = ceil(face / 2)
//   • Mobile:  one leaf = 1 face (single pages),   so turned = face
// Storing the face (not the leaf) means the reader keeps their place
// when the screen changes between desktop and mobile.

import { useCallback, useEffect, useState } from 'react'

function faceToTurned(face, isMobile) {
  return isMobile ? face : Math.ceil(face / 2)
}

function turnedToFace(turned, isMobile) {
  return isMobile ? turned : turned * 2
}

export function useBookNavigation({ faceCount, isMobile }) {
  // currentFace: where we are now. previousFace: where we came from.
  // The Book needs both to know WHICH leaves should animate.
  const [position, setPosition] = useState({ currentFace: 0, previousFace: 0 })

  const leafCount = isMobile ? faceCount : Math.ceil(faceCount / 2)
  const maxTurned = leafCount - 1 // the last leaf always stays on the right

  const turned = faceToTurned(position.currentFace, isMobile)
  const previousTurned = faceToTurned(position.previousFace, isMobile)

  // useCallback keeps the same function between renders unless its
  // inputs change. That stops the keyboard effect below re-running needlessly.
  const goToFace = useCallback(
    (face) => {
      const safeFace = Math.max(0, Math.min(face, faceCount - 1))
      setPosition((old) => ({ currentFace: safeFace, previousFace: old.currentFace }))
    },
    [faceCount],
  )

  const goToTurned = useCallback(
    (newTurned) => {
      const safeTurned = Math.max(0, Math.min(newTurned, maxTurned))
      goToFace(turnedToFace(safeTurned, isMobile))
    },
    [goToFace, isMobile, maxTurned],
  )

  const nextPage = useCallback(() => goToTurned(turned + 1), [goToTurned, turned])
  const previousPage = useCallback(() => goToTurned(turned - 1), [goToTurned, turned])
  const closeBook = useCallback(() => goToTurned(0), [goToTurned])

  // Keyboard support: ← and → turn pages, Home closes, End jumps to the end.
  useEffect(() => {
    function handleKeyDown(event) {
      // Don't steal arrow keys while someone is typing in a form field.
      const tag = event.target.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return

      if (event.key === 'ArrowRight') nextPage()
      if (event.key === 'ArrowLeft') previousPage()
      if (event.key === 'Home') closeBook()
      if (event.key === 'End') goToTurned(maxTurned)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [nextPage, previousPage, closeBook, goToTurned, maxTurned])

  return {
    turned,
    previousTurned,
    maxTurned,
    leafCount,
    isClosed: turned === 0,
    isAtEnd: turned === maxTurned,
    goToFace,
    nextPage,
    previousPage,
    closeBook,
  }
}
