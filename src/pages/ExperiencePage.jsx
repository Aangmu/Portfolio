// ExperiencePage.jsx – work experience, newest first.

import SectionTitle from '../components/common/SectionTitle.jsx'
import { experience } from '../data/experience.js'

function ExperiencePage() {
  return (
    <div>
      <SectionTitle label="Chapter five" title="Experience" />

      <ol className="timeline">
        {experience.map((job) => (
          <li key={`${job.role}-${job.company}`} className="timeline__item">
            <p className="timeline__period">
              {job.period}
              {job.isCurrent && <span className="badge">Current</span>}
            </p>
            <h3 className="timeline__title">{job.role}</h3>
            <p className="timeline__place">{job.company}</p>

            {job.responsibilities.length > 0 && (
              <ul className="feature-list">
                {job.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </div>
  )
}

export default ExperiencePage
