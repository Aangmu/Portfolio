// BookNavigation.jsx – the bar under the book: previous / next,
// the current page numbers, a Contents shortcut and "Back to cover".

import { FiChevronLeft, FiChevronRight, FiList, FiRotateCcw } from 'react-icons/fi'

function BookNavigation({ label, isClosed, isAtEnd, onPrevious, onNext, onContents, onClose }) {
  // While the book is closed, just show a gentle hint.
  if (isClosed) {
    return (
      <p className="book-nav__hint">
        Click the cover or press <kbd>→</kbd> to open
      </p>
    )
  }

  return (
    <nav className="book-nav" aria-label="Book navigation">
      <div className="book-nav__pages">
        <button type="button" className="nav-button" onClick={onPrevious} aria-label="Previous page">
          <FiChevronLeft aria-hidden="true" />
        </button>

        {/* aria-live: screen readers announce the new page numbers after each turn */}
        <p className="book-nav__label" aria-live="polite">
          {/* A new "key" each time makes React re-create the span,
              which replays its slide-in animation */}
          <span key={label}>{label}</span>
        </p>

        <button
          type="button"
          className="nav-button"
          onClick={onNext}
          aria-label="Next page"
          disabled={isAtEnd}
        >
          <FiChevronRight aria-hidden="true" />
        </button>
      </div>

      <div className="book-nav__shortcuts">
        <button type="button" className="nav-text-button" onClick={onContents}>
          <FiList aria-hidden="true" /> Contents
        </button>
        <button type="button" className="nav-text-button" onClick={onClose}>
          <FiRotateCcw aria-hidden="true" /> Back to cover
        </button>
      </div>
    </nav>
  )
}

export default BookNavigation
