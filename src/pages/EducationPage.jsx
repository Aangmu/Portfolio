// EducationPage.jsx – a simple vertical timeline.

import SectionTitle from '../components/common/SectionTitle.jsx'
import { education, coursework } from '../data/education.js'
import { isFilled } from '../data/personalInfo.js'

function EducationPage() {
  return (
    <div>
      <SectionTitle label="Chapter two" title="Education" />

      <ol className="timeline">
        {education.map((item) => (
          <li key={item.qualification} className="timeline__item">
            {isFilled(item.period) && <p className="timeline__period">{item.period}</p>}
            <h3 className="timeline__title">{item.qualification}</h3>
            <p className="timeline__place">{item.institution}</p>
            {item.note && <p className="timeline__note">{item.note}</p>}
          </li>
        ))}
      </ol>

      <h3 className="mini-heading">Relevant coursework</h3>
      {/* .join() turns the list into one line of text with dots between */}
      <p className="coursework">{coursework.join(' · ')}</p>
    </div>
  )
}

export default EducationPage
