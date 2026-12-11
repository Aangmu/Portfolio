// SectionTitle.jsx – the small label + big title + decorative rule
// that starts every chapter. Used on almost every page.
//
// Props:
//   label – the small uppercase word above (e.g. "Chapter two")
//   title – the main heading
//   as    – which heading tag to use (default h2)

function SectionTitle({ label, title, as: Heading = 'h2' }) {
  return (
    <header className="section-title">
      {label && <p className="page-label">{label}</p>}
      <Heading className="page-title">{title}</Heading>
      <div className="ornament-rule" aria-hidden="true" />
    </header>
  )
}

export default SectionTitle
