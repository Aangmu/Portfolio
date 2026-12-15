import { journey } from '../../data/journey.js'
import SectionHeading from '../../ui/SectionHeading.jsx'
import Reveal from '../../ui/Reveal.jsx'
import { Tape } from '../../ui/Paper.jsx'
import './Journey.css'

// Section 02 – a horizontal timeline, like a spread in a magazine.
// Milestones sit above and below one line, as little paper cut-outs.

export default function Journey({ number }) {
  return (
    <section id="journey" className="ed-section ed-journey" aria-labelledby="journey-title">
      <div className="ed-wrap">
        <div className="ed-journey-head">
          <SectionHeading id="journey-title" number={number} label="Journey" aside="so far…">
            My <em>Creative</em>
            <br />
            Journey
          </SectionHeading>
          <Reveal as="p" className="ed-journey-intro" delay={0.1}>
            From my first day of IT to the projects and interests that shape what I want to do next.
          </Reveal>
        </div>

        <ol className="ed-journey-line">
          {journey.map((step, index) => (
            <Reveal
              as="li"
              key={step.title}
              className={`ed-journey-step ${index % 2 ? 'is-below' : 'is-above'}`}
              delay={index * 0.08}
            >
              <span className="ed-journey-dot" aria-hidden="true" />
              <article className="ed-journey-card">
                {index === 0 && <Tape className="ed-journey-tape" tone="sage" />}
                <p className="ed-label ed-journey-meta">
                  <span className="ed-journey-number">{String(index + 1).padStart(2, '0')}</span>
                  {step.date && <span>{step.date}</span>}
                </p>
                <h3 className="ed-journey-title">{step.title}</h3>
                <p className="ed-journey-text">{step.text}</p>
                {step.note && (
                  <p className="ed-hand ed-journey-note" aria-hidden="true">
                    {step.note}
                  </p>
                )}
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
