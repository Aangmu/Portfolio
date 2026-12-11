// TitlePage.jsx – the formal title page, like the first printed page of a book.

import { personalInfo } from '../data/personalInfo.js'

function TitlePage() {
  return (
    <div className="title-page">
      <p className="page-label">A portfolio by</p>
      <h1 className="title-page__name">{personalInfo.name}</h1>
      <div className="ornament-rule" aria-hidden="true" />
      <p className="title-page__tagline">{personalInfo.tagline}</p>
      <p className="title-page__location">{personalInfo.location}</p>
      <span className="leaf-ornament" aria-hidden="true" />
    </div>
  )
}

export default TitlePage
