// ProjectPage.jsx – ONE project. The same component is reused for every
// project; bookLayout.js tells it which one with the projectIndex prop.

import { FaGithub } from 'react-icons/fa6'
import { FiExternalLink } from 'react-icons/fi'
import Button from '../components/common/Button.jsx'
import { projects } from '../data/projects.js'
import { isFilled } from '../data/personalInfo.js'

function ProjectPage({ projectIndex }) {
  const project = projects[projectIndex]
  const hasGithub = isFilled(project.github)
  const hasDemo = isFilled(project.demo)

  return (
    <article className="project">
      <p className="page-label">
        Project {String(projectIndex + 1).padStart(2, '0')} · {project.category}
      </p>
      <h2 className="page-title">{project.title}</h2>
      <div className="ornament-rule" aria-hidden="true" />

      <p className="lead">{project.description}</p>

      <h3 className="mini-heading">Built with</h3>
      <ul className="tag-list">
        {project.technologies.map((tech) => (
          <li key={tech} className="tag">
            {tech}
          </li>
        ))}
      </ul>

      {/* Only show the features section when there are features */}
      {project.features.length > 0 && (
        <>
          <h3 className="mini-heading">Main features</h3>
          <ul className="feature-list">
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </>
      )}

      {(hasGithub || hasDemo) && (
        <div className="project__links">
          {hasGithub && (
            <Button href={project.github} icon={FaGithub}>
              View code
            </Button>
          )}
          {hasDemo && (
            <Button href={project.demo} variant="outline" icon={FiExternalLink}>
              Live demo
            </Button>
          )}
        </div>
      )}
    </article>
  )
}

export default ProjectPage
