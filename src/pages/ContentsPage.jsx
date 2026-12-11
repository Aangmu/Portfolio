// ContentsPage.jsx – the table of contents. Each line is a button that
// jumps straight to that section.
//
// Props:
//   contents   – the list of sections (from bookLayout.js)
//   onNavigate – a function from the Book; we call it with a face number

function ContentsPage({ contents, onNavigate }) {
  return (
    <nav className="contents" aria-label="Table of contents">
      <p className="page-label">Contents</p>
      <h2 className="page-title">In this book</h2>

      <ol className="contents__list">
        {/* .map() turns each data item into a piece of JSX.
            The "key" helps React keep track of each item in a list. */}
        {contents.map((entry) => (
          <li key={entry.id}>
            <button
              type="button"
              className="contents__link"
              onClick={() => onNavigate(entry.faceIndex)}
            >
              <span className="contents__title">
                {/* ?? means: use contentsTitle if it exists, otherwise title */}
                {entry.contentsTitle ?? entry.title}
              </span>
              <span className="contents__dots" aria-hidden="true" />
              <span className="contents__number">{entry.number}</span>
            </button>
          </li>
        ))}
      </ol>
    </nav>
  )
}

export default ContentsPage
