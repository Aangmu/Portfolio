// AboutPage.jsx – introduction and interests.

import SectionTitle from '../components/common/SectionTitle.jsx'
import { personalInfo } from '../data/personalInfo.js'

function AboutPage() {
  return (
    <div className="about">
      <SectionTitle label="Chapter one" title="About me" />

      {personalInfo.about.map((paragraph, index) => (
        <p key={index} className={index === 0 ? 'lead' : 'body-text'}>
          {paragraph}
        </p>
      ))}

      <h3 className="mini-heading">Interests</h3>
      <ul className="tag-list">
        {personalInfo.interests.map((interest) => (
          <li key={interest} className="tag">
            {interest}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default AboutPage
