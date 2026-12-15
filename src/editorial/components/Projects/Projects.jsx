import { useEffect, useId, useRef, useState } from 'react'
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion } from 'framer-motion'
import { projects } from '../../data/projects.js'
import SectionHeading from '../../ui/SectionHeading.jsx'
import './Projects.css'

// Section 05 – the projects sit around a slowly turning glass cylinder.
// The one at the front faces you; the next ones curve away to the sides.
// Turn it by dragging / swiping, with the ← → buttons, the arrow keys,
// or by clicking a card on the side. "Open the case study" unfolds the
// details of the front project underneath.
//
// The cylinder always has room for at least 6 cards, so with only a few
// projects they sit next to each other on one side; add more in
// data/projects.js and they fill in around it.

const SLOTS = Math.max(projects.length, 6)
const STEP = 360 / SLOTS // degrees between two cards
const TURN = { type: 'spring', stiffness: 120, damping: 20, mass: 0.9 }

// card width: about 40% of the stage, between 270 and 500 px
const cardWidthFor = (stageWidth) => Math.max(270, Math.min(500, stageWidth * 0.42))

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

// one card on the cylinder
function Card({ project, index, active, open, onOpen, onPick }) {
  const front = index === active
  return (
    <article
      className={`ed-cyl-card${front ? ' is-front' : ''}`}
      style={{ transform: `rotateY(${index * STEP}deg) translateZ(var(--cyl-r))` }}
      aria-hidden={!front}
      onClick={front ? undefined : () => onPick(index)}
    >
      <span className="ed-label ed-project-case-no">Case No. {project.number}</span>
      <p className="ed-label ed-project-category">{project.category}</p>
      <h3 className="ed-project-title">{project.title}</h3>
      <p className="ed-project-overview">{project.overview}</p>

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
        tabIndex={front ? 0 : -1}
        aria-expanded={front && open}
        aria-controls="ed-case-study"
        onClick={(event) => {
          event.stopPropagation()
          onOpen()
        }}
      >
        {front && open ? 'Close the case study' : 'Open the case study'}
        <span aria-hidden="true">{front && open ? '−' : '+'}</span>
      </button>
    </article>
  )
}

// the full case study of the front project
function CaseStudy({ project }) {
  return (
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
  )
}

export default function Projects() {
  const [active, setActiveRaw] = useState(0)
  const [open, setOpen] = useState(false)
  const [cardWidth, setCardWidth] = useState(420)
  const stageRef = useRef(null)
  const reduceMotion = useReducedMotion()
  const headingId = useId()

  // the cylinder's angle (degrees); turned by a spring, or straight by dragging
  const angle = useMotionValue(0)
  const dragStart = useRef(0)

  const setActive = (index) => {
    const next = Math.max(0, Math.min(projects.length - 1, index))
    setActiveRaw(next)
    setOpen(false)
  }

  // turn to the active card
  useEffect(() => {
    const target = -active * STEP
    if (reduceMotion) {
      angle.set(target)
      return
    }
    const controls = animate(angle, target, TURN)
    return () => controls.stop()
  }, [active, angle, reduceMotion])

  // card size follows the stage width
  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    const measure = () => setCardWidth(cardWidthFor(stage.clientWidth))
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(stage)
    return () => observer.disconnect()
  }, [])

  // distance from the centre to each card, so neighbouring cards just touch
  const radius = cardWidth / 2 / Math.tan(Math.PI / SLOTS) + 28

  const onKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      setActive(active + 1)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      setActive(active - 1)
    }
  }

  return (
    <section id="projects" className="ed-section ed-projects" aria-labelledby={headingId}>
      <div className="ed-wrap">
        <div className="ed-projects-head">
          <SectionHeading id={headingId} aside="two of my favourites">
            Things I’ve <em>Built</em>
            <br />& Explored
          </SectionHeading>
          {projects.length > 1 && <Pager active={active} setActive={setActive} />}
        </div>

        {/* the cylinder, with the case study sliding up over it */}
        <div className="ed-cyl-wrap">
          <motion.div
            ref={stageRef}
            className="ed-cyl-stage"
            role="group"
            aria-roledescription="carousel"
            aria-label="Projects – use the arrow keys to turn"
            tabIndex={0}
            onKeyDown={onKeyDown}
            style={{ '--card-w': `${cardWidth}px`, '--cyl-r': `${radius}px` }}
            onPanStart={() => {
              dragStart.current = angle.get()
            }}
            onPan={(_, info) => {
              // one card width of dragging turns the cylinder by one step
              angle.set(dragStart.current + (info.offset.x / cardWidth) * STEP)
            }}
            onPanEnd={() => setActive(Math.round(-angle.get() / STEP))}
          >
            <motion.div className="ed-cyl" style={{ rotateY: angle, z: -radius }}>
              {projects.map((project, index) => (
                <Card
                  key={project.id}
                  project={project}
                  index={index}
                  active={active}
                  open={open}
                  onOpen={() => setOpen((value) => !value)}
                  onPick={setActive}
                />
              ))}
            </motion.div>
          </motion.div>

          {/* the case study of the front project */}
          <AnimatePresence initial={false} mode="wait">
            {open && (
              <motion.div
                key={projects[active].id}
                id="ed-case-study"
                className="ed-project-details"
                role="region"
                aria-label={`Case study: ${projects[active].title}`}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 40 }}
                transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <button
                  type="button"
                  className="ed-label ed-copy ed-project-close"
                  onClick={() => setOpen(false)}
                >
                  Close ✕
                </button>
                <CaseStudy project={projects[active]} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
