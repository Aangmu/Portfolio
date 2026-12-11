// ProjectsIndexPage.jsx – the chapter opener: a numbered list of projects.
// Each line jumps to that project's page.
//
// Props (from Book.jsx):
//   projectEntries – [{ title, faceIndex, number }] built in bookLayout.js
//   onNavigate     – call with a face number to jump there

import SectionTitle from '../components/common/SectionTitle.jsx'
import { projects } from '../data/projects.js'

function ProjectsIndexPage({ projectEntries, onNavigate }) {
  return (
    <div>
      <SectionTitle label="Chapter four" title="Projects" />
      <p className="lead">
        A selection of work from my studies, from desktop applications to web development and
        data analysis.
      </p>

      <ol className="project-index">
        {projectEntries.map((entry, index) => (
          <li key={entry.id}>
            <button
              type="button"
              className="project-index__link"
              onClick={() => onNavigate(entry.faceIndex)}
            >
              <span className="project-index__number">{String(index + 1).padStart(2, '0')}</span>
              <span className="project-index__text">
                <span className="project-index__title">{entry.title}</span>
                <span className="project-index__tech">{projects[index].technologies[0]}</span>
              </span>
              <span className="project-index__page">{entry.number}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  )
}

export default ProjectsIndexPage
