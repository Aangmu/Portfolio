// SkillsPage.jsx – skills grouped by area, shown as small tags.

import SectionTitle from '../components/common/SectionTitle.jsx'
import { skillGroups } from '../data/skills.js'

function SkillsPage() {
  return (
    <div>
      <SectionTitle label="Chapter three" title="Technical skills" />

      <div className="skill-groups">
        {skillGroups.map((group) => (
          <section key={group.title} className="skill-group">
            <h3 className="mini-heading">{group.title}</h3>
            <ul className="tag-list">
              {group.skills.map((skill) => (
                <li key={skill} className="tag">
                  {skill}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}

export default SkillsPage
