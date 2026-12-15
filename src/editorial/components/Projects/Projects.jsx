import { useId, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { projects } from '../../data/projects.js'
import SectionHeading from '../../ui/SectionHeading.jsx'
import Reveal from '../../ui/Reveal.jsx'
import './Projects.css'

// Section 05 – each project is a small editorial case study: what it is on
// the left, and a "case file" card on the right with the tools I used and
// the full case study, which unfolds inside the card when you open it.

function Project({ project, active }) {
  const [open, setOpen] = useState(false)
  const detailsId = useId()

  return (
    <Reveal
      as="article"
      className={`ed-project${active ? ' is-active' : ''}`}
      aria-labelledby={`${detailsId}-t`}
    >
      {/* left: what it is */}
      <div className="ed-project-summary">
        <p className="ed-label ed-project-category">
          {project.number} — {project.category}
        </p>
        <h3 className="ed-project-title" id={`${detailsId}-t`}>
          {project.title}
        </h3>
        <p className="ed-project-overview">{project.overview}</p>
      </div>

      {/* right: the case file */}
      <div className="ed-project-case">
        <span className="ed-label ed-project-case-no">Case No. {project.number}</span>

        <p className="ed-label ed-project-case-heading">Tools</p>
        <ul className="ed-project-tech" aria-label="Tools">
          {project.tech.map((t) => (
            <li key={t} className="ed-label">
              {t}
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="ed-project-toggle"
          aria-expanded={open}
          aria-controls={detailsId}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Close the case study' : 'Open the case study'}
          <span aria-hidden="true">{open ? '−' : '+'}</span>
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id={detailsId}
              className="ed-project-details"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <dl className="ed-project-sheet">
                <div>
                  <dt className="ed-label">Objective</dt>
                  <dd>{project.objective}</dd>
                </div>
                <div>
                  <dt className="ed-label">My contribution</dt>
                  <dd>{project.contribution}</dd>
                </div>
                <div>
                  <dt className="ed-label">What I built</dt>
                  <dd>
                    <ul className="ed-project-built">
                      {project.built.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
                <div>
                  <dt className="ed-label">Outcome</dt>
                  <dd>{project.outcome}</dd>
                </div>
                <div className="ed-project-links">
                  <dt className="ed-label">Links</dt>
                  <dd>
                    {project.github ? (
                      <a href={project.github} target="_blank" rel="noreferrer">
                        GitHub ↗<span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ) : (
                      <span className="ed-to-add">GitHub · to add</span>
                    )}
                    {project.demo && (
                      <a href={project.demo} target="_blank" rel="noreferrer">
                        Live demo ↗<span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    )}
                  </dd>
                </div>
              </dl>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Reveal>
  )
}

// On computer screens the section fits one screen, so the projects show one
// at a time with ← → buttons. On phones and tablets they're simply listed
// (the buttons are hidden there, see styles/screens.css).
function Pager({ active, setActive }) {
  const last = projects.length - 1
  return (
    <div className="ed-project-pager" aria-label="Choose a project">
      <button
        type="button"
        aria-label="Previous project"
        disabled={active === 0}
        onClick={() => setActive(active - 1)}
      >
        ←
      </button>
      <span className="ed-label" aria-live="polite">
        {String(active + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
      </span>
      <button
        type="button"
        aria-label="Next project"
        disabled={active === last}
        onClick={() => setActive(active + 1)}
      >
        →
      </button>
    </div>
  )
}

export default function Projects({ number }) {
  const [active, setActive] = useState(0)

  return (
    <section id="projects" className="ed-section ed-projects" aria-labelledby="projects-title">
      <div className="ed-wrap">
        <div className="ed-projects-head">
          <SectionHeading
            id="projects-title"
            number={number}
            label="Projects"
            aside="two of my favourites"
          >
            Things I’ve <em>Built</em>
            <br />& Explored
          </SectionHeading>
          {projects.length > 1 && <Pager active={active} setActive={setActive} />}
        </div>

        <div className="ed-project-list">
          {projects.map((project, index) => (
            <Project key={project.id} project={project} active={index === active} />
          ))}
        </div>
      </div>
    </section>
  )
}
