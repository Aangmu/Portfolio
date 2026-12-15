import { useEffect, useId, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import { projects } from '../../data/projects.js'
import SectionHeading from '../../ui/SectionHeading.jsx'
import SocialIcon from '../../ui/SocialIcons.jsx'
import './Projects.css'

// Section 05 – the projects sit around a turning glass cylinder.
// The one at the front faces you; the next ones curve away to the sides.
//
// Computers: with the cursor on the cylinder, the scroll wheel turns it
// from one project to the next; at the last (or first) project, or with
// the cursor anywhere else, the page simply scrolls on to the next section.
// Phones and tablets: swipe the cylinder sideways.
// Everywhere: arrow keys, or click a card at the side to bring it forward.
// "Open the case study" slides up the details of the front project.
//
// The cylinder always has room for at least 6 cards, so with only a few
// projects they sit next to each other on one side; add more in
// data/projects.js and they fill in around it.

const SLOTS = Math.max(projects.length, 6)
const STEP = 360 / SLOTS // degrees between two cards
// big screens: the wheel turns the cylinder while the cursor is on it
// (the same screens as the one-screen layout in styles/screens.css)
const SCROLL_SWAP = '(min-width: 1025px) and (min-height: 560px)'

// the turn from one card to the next: soft, no overshoot
const GLIDE = { stiffness: 90, damping: 22, mass: 1, restDelta: 0.001 }

// after a wheel turn, the wheel rests this long (ms), so one trackpad
// flick moves just one card and doesn't spill into the page
const WHEEL_REST = 750

// card width: about 40% of the stage, between 270 and 500 px
const cardWidthFor = (stageWidth) => Math.max(270, Math.min(500, stageWidth * 0.42))

// one card on the cylinder
function Card({ project, index, active, open, turn, onOpen, onPick }) {
  const front = index === active
  // fades smoothly as it turns away from the front (1 at the front, 0.5 a full step away)
  const opacity = useTransform(
    turn,
    (a) => 1 - Math.min(Math.abs(a + index * STEP) / STEP, 1) * 0.5,
  )
  return (
    <motion.article
      className={`ed-cyl-card${front ? ' is-front' : ''}`}
      style={{ transform: `rotateY(${index * STEP}deg) translateZ(var(--cyl-r))`, opacity }}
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

      {/* the case-study button, with the GitHub icon next to it */}
      <div className="ed-cyl-actions">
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
        {project.github && (
          <a
            className="ed-project-gh"
            href={project.github}
            target="_blank"
            rel="noreferrer"
            tabIndex={front ? 0 : -1}
            title="View the code on GitHub"
            aria-label={`${project.title} on GitHub (opens in a new tab)`}
            onClick={(event) => event.stopPropagation()}
          >
            <SocialIcon name="github" size={20} />
          </a>
        )}
      </div>
    </motion.article>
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
      {project.demo && (
        <div className="ed-project-links">
          <dt className="ed-label">Links</dt>
          <dd>
            <a href={project.demo} target="_blank" rel="noreferrer">
              Live demo ↗<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </dd>
        </div>
      )}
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

  const sectionRef = useRef(null)
  const [scrollSwap, setScrollSwap] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(SCROLL_SWAP).matches,
  )

  // the cylinder's angle (degrees): follows the scroll on big screens,
  // a spring (or the finger, while dragging) on phones
  const angle = useMotionValue(0)
  const shownAngle = useSpring(angle, GLIDE)
  const dragStart = useRef(0)

  const pick = (index) => Math.max(0, Math.min(projects.length - 1, index))
  const activeRef = useRef(0) // the front card, for the scroll handler

  const setActive = (index) => {
    activeRef.current = pick(index)
    setActiveRaw(pick(index))
    setOpen(false)
  }

  const goTo = (index) => setActive(index)

  // switch between scroll swap and swiping when the window changes size
  useEffect(() => {
    const query = window.matchMedia(SCROLL_SWAP)
    const onChange = () => setScrollSwap(query.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  // turn to the front card
  useEffect(() => {
    angle.set(-active * STEP)
  }, [active, angle])

  // big screens: the wheel turns the cylinder while the cursor is on it
  useEffect(() => {
    const stage = stageRef.current
    if (!scrollSwap || !stage) return
    let restUntil = 0
    const onWheel = (event) => {
      if (Math.abs(event.deltaY) < Math.abs(event.deltaX) || event.ctrlKey) return
      const now = performance.now()
      // still turning: keep the rest of this flick on the cylinder
      if (now < restUntil) {
        event.preventDefault()
        return
      }
      const next = activeRef.current + (event.deltaY > 0 ? 1 : -1)
      // past the last (or first) project: let the page scroll on
      if (next < 0 || next > projects.length - 1 || Math.abs(event.deltaY) < 4) return
      event.preventDefault()
      restUntil = now + WHEEL_REST
      setActive(next)
    }
    stage.addEventListener('wheel', onWheel, { passive: false })
    return () => stage.removeEventListener('wheel', onWheel)
  }, [scrollSwap])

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
      goTo(active + 1)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      goTo(active - 1)
    }
  }

  return (
    <section
      id="projects"
      ref={sectionRef}
      className={`ed-section ed-projects${scrollSwap ? ' is-scroll-swap' : ''}`}
      aria-labelledby={headingId}
    >
      {/* the section's content, centred on one screen (big screens) */}
      <div className="ed-projects-pin">
        <div className="ed-wrap">
          <div className="ed-projects-head">
            <SectionHeading id={headingId}>
              Things I’ve <em>Built</em>
              <br />& Explored
            </SectionHeading>
          </div>
          <p className="sr-only" aria-live="polite">
            Project {active + 1} of {projects.length}: {projects[active].title}
          </p>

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
              // phones: swipe sideways to turn
              onPanStart={
                scrollSwap
                  ? undefined
                  : () => {
                      dragStart.current = angle.get()
                    }
              }
              onPan={
                scrollSwap
                  ? undefined
                  : (_, info) => {
                      // one card width of dragging turns the cylinder by one step
                      angle.set(dragStart.current + (info.offset.x / cardWidth) * STEP)
                    }
              }
              onPanEnd={scrollSwap ? undefined : () => setActive(Math.round(-angle.get() / STEP))}
            >
              <motion.div
                className="ed-cyl"
                style={{ rotateY: reduceMotion ? angle : shownAngle, z: -radius }}
              >
                {projects.map((project, index) => (
                  <Card
                    key={project.id}
                    project={project}
                    index={index}
                    active={active}
                    open={open}
                    turn={reduceMotion ? angle : shownAngle}
                    onOpen={() => setOpen((value) => !value)}
                    onPick={goTo}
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
      </div>
    </section>
  )
}
