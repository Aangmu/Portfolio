import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { profile } from '../../data/profile.js'
import { Star, Tape } from '../../ui/Paper.jsx'
import Snowfall from '../../ui/Snowfall.jsx'
import SocialIcon from '../../ui/SocialIcons.jsx'
import GlassLens from '../../ui/GlassLens.jsx'
import './Hero.css'

// Section 01 – the opening spread, like the cover of a magazine:
// my name huge in calligraphy, my cut-out in front of it, and small paper
// notes around the edges.

const ease = [0.2, 0.8, 0.2, 1]

export default function Hero() {
  const ref = useRef(null)
  // as you scroll away, the portrait drifts up a little
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -60])

  return (
    <section id="home" ref={ref} className="ed-hero" aria-labelledby="hero-name">
      <div className="ed-hero-grid ed-wrap">
        {/* ---- the name ----
            Only fades in (no movement): a moving h1 would carry both names
            behind the portrait, and the last name has to stay in front. */}
        <motion.h1
          id="hero-name"
          className="ed-hero-name"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.1, ease }}
        >
          <span className="ed-hero-first">{profile.firstName}</span>
          <span className="ed-hero-last">{profile.lastName}</span>
        </motion.h1>

        {/* ---- the portrait ---- */}
        <motion.figure
          className="ed-hero-portrait"
          style={{ y: portraitY }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.2, ease }}
        >
          <img
            src={profile.portrait}
            alt={profile.portraitAlt}
            width="691"
            height="900"
            fetchPriority="high"
          />
          <figcaption className="ed-hand ed-hero-hi" aria-hidden="true">
            hi, that’s me!
          </figcaption>
        </motion.figure>

        {/* ---- left: who I am ---- */}
        <motion.div
          className="ed-hero-intro"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.45, ease }}
        >
          <ul className="ed-hero-identity" aria-label="What I do">
            {profile.identity.map((item) => (
              <li key={item} className="ed-label">
                {item}
              </li>
            ))}
          </ul>
          <p className="ed-hero-tagline">{profile.tagline}</p>
          <p className="ed-hero-text">{profile.intro}</p>
        </motion.div>

        {/* ---- right: little notes and links ---- */}
        <motion.div
          className="ed-hero-side"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.6, ease }}
        >
          <ul className="ed-hero-facts">
            {profile.facts.map((fact, index) => (
              <li key={fact.label} className={`ed-hero-fact ed-hero-fact--${index + 1}`}>
                {index === 0 && <Tape className="ed-hero-fact-tape" />}
                <span className="ed-label">{fact.label}</span>
                <span className="ed-hero-fact-value">{fact.value}</span>
              </li>
            ))}
          </ul>

          {/* round icon buttons; the name is read out and shown on hover */}
          <ul className="ed-hero-links" aria-label="Find me online">
            {profile.links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  title={link.label}
                  aria-label={`${link.label} (opens in a new tab)`}
                >
                  <SocialIcon name={link.icon} />
                </a>
              </li>
            ))}
            <li>
              <a
                href={`mailto:${profile.email}`}
                title="Email"
                aria-label={`Email ${profile.email}`}
              >
                <SocialIcon name="email" />
              </a>
            </li>
          </ul>
        </motion.div>

        {/* a few small stars, gently floating */}
        <Star className="ed-hero-star ed-hero-star--1" size={26} />
        <Star className="ed-hero-star ed-hero-star--2" size={16} />
        <Star className="ed-hero-star ed-hero-star--3" size={20} />
      </div>

      {/* a frosted liquid-glass lens that follows the mouse anywhere in the hero
          (it keeps away from the social icons) */}
      <GlassLens areaRef={ref} avoid=".ed-hero-links" />

      {/* soft white snow, in front of the photo but behind the text */}
      <Snowfall className="ed-hero-snow" count={130} sizeMax={3.5} speedMax={2} />

      <a href="#journey" className="ed-hero-scroll ed-label">
        scroll <span aria-hidden="true">↓</span>
      </a>
    </section>
  )
}
