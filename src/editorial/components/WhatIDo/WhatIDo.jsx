import { motion } from 'framer-motion'
import { focusAreas } from '../../data/focus.js'
import SectionHeading from '../../ui/SectionHeading.jsx'
import Icon from '../../ui/Icons.jsx'
import { Star } from '../../ui/Paper.jsx'
import './WhatIDo.css'

// Section 03 – the five areas I work in, set in an uneven grid on a dark
// page: each piece a different size and finish, like a magazine layout.

export default function WhatIDo({ number }) {
  return (
    <section id="about" className="ed-section ed-what" aria-labelledby="what-title">
      <div className="ed-wrap">
        <SectionHeading id="what-title" number={number} label="What I do" className="ed-what-heading">
          A Little Bit of
          <br />
          <em>Everything</em> I Love
        </SectionHeading>

        <ul className="ed-what-grid">
          {focusAreas.map((area, index) => (
            <motion.li
              key={area.id}
              className={`ed-what-item ed-what-item--${index + 1}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: index * 0.07, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <Icon name={area.icon} className="ed-what-icon" />
              <p className="ed-label ed-what-label">No. {String(index + 1).padStart(2, '0')}</p>
              <h3 className="ed-what-title">{area.title}</h3>
              <p className="ed-what-text">{area.text}</p>
            </motion.li>
          ))}
        </ul>

        <Star className="ed-what-star" size={30} />
      </div>
    </section>
  )
}
