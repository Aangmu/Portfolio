import { education } from '../../data/education.js'
import SectionHeading from '../../ui/SectionHeading.jsx'
import Reveal from '../../ui/Reveal.jsx'
import { Tape } from '../../ui/Paper.jsx'
import './Education.css'

// The Learning Chapters – academic records laid on a mauve desk:
// the degree I'm studying as a large document, earlier schooling as
// smaller records beside it, joined by a slim timeline.

export default function Education({ number }) {
  const [degree, ...earlier] = education

  return (
    <section id="education" className="ed-section ed-education" aria-labelledby="education-title">
      <div className="ed-wrap">
        <SectionHeading id="education-title" number={number} label="Education">
          The Learning
          <br />
          <em>Chapters</em>
        </SectionHeading>

        <div className="ed-edu-layout">
          {/* the main record */}
          <Reveal as="article" className="ed-record ed-record--main">
            <Tape className="ed-record-tape" tone="ivory" />
            <p className="ed-label ed-record-level">{degree.level}</p>
            <h3 className="ed-record-title">{degree.qualification}</h3>
            <dl className="ed-record-fields">
              <div>
                <dt className="ed-label">Institution</dt>
                <dd>{degree.institution}</dd>
              </div>
              {degree.note && (
                <div>
                  <dt className="ed-label">Affiliation</dt>
                  <dd>{degree.note.replace('Affiliated with ', '')}</dd>
                </div>
              )}
              <div>
                <dt className="ed-label">Location</dt>
                <dd>{degree.location}</dd>
              </div>
              <div>
                <dt className="ed-label">Duration</dt>
                <dd>{degree.dates ?? <span className="ed-to-add">to add</span>}</dd>
              </div>
            </dl>
            {degree.coursework && (
              <div className="ed-record-course">
                <p className="ed-label">Relevant coursework</p>
                <ul>
                  {degree.coursework.map((course) => (
                    <li key={course}>{course}</li>
                  ))}
                </ul>
              </div>
            )}
            {degree.stamp && (
              <span className="ed-record-stamp ed-label" aria-label={degree.stamp}>
                {degree.stamp}
              </span>
            )}
          </Reveal>

          {/* earlier schooling, on a slim timeline */}
          <ol className="ed-edu-timeline">
            {earlier.map((school, index) => (
              <Reveal as="li" key={school.qualification} className="ed-record ed-record--small" delay={0.1 + index * 0.1}>
                <p className="ed-label ed-record-level">
                  {school.level}
                  <span className="ed-record-date">
                    {school.dates ?? <span className="ed-to-add">year to add</span>}
                  </span>
                </p>
                <h3 className="ed-record-title ed-record-title--small">{school.qualification}</h3>
                <p className="ed-record-school">{school.institution}</p>
                <p className="ed-record-place">{school.location}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
