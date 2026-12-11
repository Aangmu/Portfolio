// BookSpine.jsx – the spine of the book. It is turned 90° in 3D,
// so you only see it when the closed book is tilted.

import { personalInfo } from '../../data/personalInfo.js'

function BookSpine() {
  return (
    <div className="book-spine" aria-hidden="true">
      <span className="book-spine__band" />
      <span className="book-spine__title">{personalInfo.name}</span>
      <span className="book-spine__band" />
    </div>
  )
}

export default BookSpine
