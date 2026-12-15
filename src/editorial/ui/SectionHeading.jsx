import Reveal from './Reveal.jsx'

// The heading at the top of each section: a small numbered label,
// a big serif title, and an optional handwritten aside.
export default function SectionHeading({ id, number, label, children, aside, className = '' }) {
  return (
    <Reveal className={`ed-section-heading ${className}`}>
      <p className="ed-label ed-section-label">
        <span>No. {number}</span>
        <span aria-hidden="true">—</span>
        <span>{label}</span>
      </p>
      <h2 className="ed-heading" id={id}>
        {children}
      </h2>
      {aside && <p className="ed-hand ed-section-aside">{aside}</p>}
    </Reveal>
  )
}
