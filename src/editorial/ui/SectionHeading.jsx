import Reveal from './Reveal.jsx'

// The heading at the top of each section: a big serif title and an
// optional handwritten aside.
export default function SectionHeading({ id, children, aside, className = '' }) {
  return (
    <Reveal className={`ed-section-heading ${className}`}>
      <h2 className="ed-heading" id={id}>
        {children}
      </h2>
      {aside && <p className="ed-hand ed-section-aside">{aside}</p>}
    </Reveal>
  )
}
