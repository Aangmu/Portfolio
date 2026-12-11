// BookCover.jsx – the outside of the front hardcover.

import { FiBookOpen } from 'react-icons/fi'
import { personalInfo } from '../../data/personalInfo.js'

function BookCover({ onOpen }) {
  return (
    // Clicking anywhere on the cover opens the book.
    // The real <button> inside makes it work with a keyboard too.
    <div className="book-cover" onClick={onOpen}>
      <div className="book-cover__frame">
        {/* A dark-green label plate, like the ones glued onto cloth covers */}
        <p className="book-cover__plate">{personalInfo.bookTitle}</p>

        <h1 className="book-cover__name">{personalInfo.name}</h1>
        <div className="book-cover__rule" aria-hidden="true" />
        <p className="book-cover__subtitle">{personalInfo.coverSubtitle}</p>

        <button
          type="button"
          className="book-cover__open"
          onClick={(event) => {
            // Stop the click "bubbling up" to the cover div,
            // otherwise onOpen would run twice.
            event.stopPropagation()
            onOpen()
          }}
        >
          <FiBookOpen aria-hidden="true" /> Open book
        </button>
      </div>
    </div>
  )
}

export default BookCover
