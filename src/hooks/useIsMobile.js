// useIsMobile.js – a custom hook that tells us if the screen is phone-sized.
//
// A "custom hook" is just a function whose name starts with "use" and
// that uses other hooks inside it. It lets us reuse logic in any component.

import { useEffect, useState } from 'react'

// Must match the breakpoint in variables.css
const MOBILE_QUERY = '(max-width: 767px)'

export function useIsMobile() {
  // useState stores a value that, when changed, re-renders the component.
  // We start with the current answer so the first render is already correct.
  const [isMobile, setIsMobile] = useState(
    () => window.matchMedia(MOBILE_QUERY).matches,
  )

  // useEffect runs code AFTER the component appears on screen.
  // Here we listen for the screen being resized past the breakpoint.
  useEffect(() => {
    const mediaQuery = window.matchMedia(MOBILE_QUERY)
    const handleChange = (event) => setIsMobile(event.matches)

    mediaQuery.addEventListener('change', handleChange)

    // The function we return is the "cleanup": React calls it when the
    // component is removed, so we don't leave listeners behind.
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, []) // [] = run this effect only once

  return isMobile
}
