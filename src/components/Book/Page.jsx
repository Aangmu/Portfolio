// Page.jsx – one sheet of cream paper: texture, spine shading, page number
// and the invisible "turn" strips along the outer edge.
//
// Props:
//   side       – 'left' or 'right' (decides where the spine shadow goes)
//   number     – the page number to print at the bottom
//   onNextPage – if given, a strip on the right edge turns to the next page
//   onPrevPage – if given, a strip on the left edge turns back
//   isVisible  – true when the reader can see this page (starts the fade-in)
//   children   – whatever is placed between <Page> and </Page>

function Page({ side, number, isVisible, onNextPage, onPrevPage, children }) {
  return (
    <article className={`page page--${side}`}>
      {/* "is-visible" switches on the gentle fade-in in animations.css */}
      <div className={`page__content ${isVisible ? 'is-visible' : ''}`}>{children}</div>

      {number !== undefined && <span className="page__number">{number}</span>}

      {/* Clickable edges, like grabbing the corner of a real page */}
      {onPrevPage && (
        <button
          type="button"
          className="page__turn page__turn--prev"
          onClick={onPrevPage}
          aria-label="Previous page"
        />
      )}
      {onNextPage && (
        <button
          type="button"
          className="page__turn page__turn--next"
          onClick={onNextPage}
          aria-label="Next page"
        />
      )}
    </article>
  )
}

export default Page
