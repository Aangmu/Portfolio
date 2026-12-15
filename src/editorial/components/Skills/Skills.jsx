import { useId, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { skillGroups } from '../../data/skills.js'
import SectionHeading from '../../ui/SectionHeading.jsx'
import { Clip, Tape } from '../../ui/Paper.jsx'
import './Skills.css'

// Section 04 – each skill category is a note pinned to the board.
// On a computer, hovering a note lifts it and unfolds the skills inside;
// clicking keeps it open. On phones (no hover), tap to open and close.
// Keyboard: Enter or Space on a note.

// how each note is stuck on, and its little tilt
const looks = [
  { attach: 'tape', tilt: -2 },
  { attach: 'clip', tilt: 1.5 },
  { attach: 'tape-sage', tilt: -1 },
  { attach: 'clip', tilt: 2 },
  { attach: 'tape', tilt: -1.5 },
]

// only devices with a mouse open notes on hover
const canHover = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches

const SPRING = { type: 'spring', stiffness: 320, damping: 26 }

function SkillNote({ group, index }) {
  const [pinned, setPinned] = useState(false) // opened by a click / tap
  const [hovered, setHovered] = useState(false)
  const [hoverable] = useState(canHover)
  const panelId = useId()
  const look = looks[index % looks.length]
  const isEmpty = group.skills.length === 0
  const open = pinned || hovered

  return (
    <motion.li
      layout // the notes below glide down smoothly when one opens
      className={`ed-note ed-note--${index + 1}${open ? ' is-open' : ''}${hovered ? ' is-hovered' : ''}`}
      initial={false}
      // hovered: lifts, straightens and grows a little; open: straight
      animate={{
        rotate: open ? 0 : look.tilt,
        y: hovered ? -8 : 0,
        scale: hovered ? 1.03 : 1,
      }}
      transition={{ ...SPRING, layout: { duration: 0.4, ease: [0.2, 0.8, 0.2, 1] } }}
      onMouseEnter={hoverable ? () => setHovered(true) : undefined}
      onMouseLeave={hoverable ? () => setHovered(false) : undefined}
    >
      {look.attach === 'tape' && <Tape className="ed-note-tape" />}
      {look.attach === 'tape-sage' && <Tape className="ed-note-tape" tone="sage" />}
      {look.attach === 'clip' && <Clip className="ed-note-clip" />}

      <motion.div layout className="ed-note-paper">
        <button
          type="button"
          className="ed-note-toggle"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setPinned((value) => !value)}
        >
          <span className="ed-label ed-note-number">{String(index + 1).padStart(2, '0')}</span>
          <span className="ed-note-title">{group.title}</span>
          <span className="ed-note-meta ed-label">
            {isEmpty
              ? 'to add'
              : `${group.skills.length} ${group.skills.length === 1 ? 'thing' : 'things'}`}
            <span className="ed-note-sign" aria-hidden="true">
              {open ? '−' : '+'}
            </span>
          </span>
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id={panelId}
              className="ed-note-panel"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
            >
              {isEmpty ? (
                <p className="ed-to-add ed-note-empty">Skills to add soon.</p>
              ) : (
                <ul className="ed-note-skills">
                  {group.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              )}
              {group.note && <p className="ed-hand ed-note-hand">{group.note}</p>}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.li>
  )
}

export default function Skills({ number }) {
  return (
    <section id="skills" className="ed-section ed-skills" aria-labelledby="skills-title">
      <div className="ed-wrap ed-skills-layout">
        <SectionHeading
          id="skills-title"
          number={number}
          label="Skills"
          className="ed-skills-heading"
        >
          Things I
          <br />
          <em>Work With</em>
        </SectionHeading>

        <ul className="ed-notes">
          {skillGroups.map((group, index) => (
            <SkillNote key={group.id} group={group} index={index} />
          ))}
        </ul>
      </div>
    </section>
  )
}
