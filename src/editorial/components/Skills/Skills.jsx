import { useId, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { skillGroups } from '../../data/skills.js'
import SectionHeading from '../../ui/SectionHeading.jsx'
import { Clip, Tape } from '../../ui/Paper.jsx'
import './Skills.css'

// Section 04 – each skill category is a torn paper note pinned to the board.
// Click a note (or press Enter on it) to open it and see the skills inside.

// how each note is stuck on, and its little tilt
const looks = [
  { attach: 'tape', tilt: -2 },
  { attach: 'clip', tilt: 1.5 },
  { attach: 'tape-sage', tilt: -1 },
  { attach: 'clip', tilt: 2 },
  { attach: 'tape', tilt: -1.5 },
]

function SkillNote({ group, index }) {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const look = looks[index % looks.length]
  const isEmpty = group.skills.length === 0

  return (
    <motion.li
      layout
      className={`ed-note ed-note--${index + 1}${open ? ' is-open' : ''}`}
      style={{ rotate: open ? 0 : look.tilt }}
      transition={{ layout: { duration: 0.35, ease: [0.2, 0.8, 0.2, 1] } }}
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
          onClick={() => setOpen((value) => !value)}
        >
          <span className="ed-label ed-note-number">{String(index + 1).padStart(2, '0')}</span>
          <span className="ed-note-title">{group.title}</span>
          <span className="ed-note-meta ed-label">
            {isEmpty ? 'to add' : `${group.skills.length} things`}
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
              transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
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
          aside="tap a note to open it"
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
