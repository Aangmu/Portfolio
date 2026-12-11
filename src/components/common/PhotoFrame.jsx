// PhotoFrame.jsx – a photo "tucked into the journal": cream mat,
// soft-sage backdrop, a slight tilt and four sage photo corners.
//
// Props (the inputs a component receives, like function arguments):
//   src     – the image file
//   alt     – a description for screen readers
//   caption – the handwritten-style note under the photo

function PhotoFrame({ src, alt, caption }) {
  return (
    <figure className="photo-frame">
      {/* The four corner holders – purely decorative, so hidden from screen readers */}
      <span className="photo-frame__corner photo-frame__corner--tl" aria-hidden="true" />
      <span className="photo-frame__corner photo-frame__corner--tr" aria-hidden="true" />
      <span className="photo-frame__corner photo-frame__corner--bl" aria-hidden="true" />
      <span className="photo-frame__corner photo-frame__corner--br" aria-hidden="true" />

      <div className="photo-frame__image">
        <img src={src} alt={alt} />
      </div>

      {/* Only show a caption if one was given */}
      {caption && <figcaption className="photo-frame__caption">{caption}</figcaption>}
    </figure>
  )
}

export default PhotoFrame
