import { MotionConfig } from 'framer-motion'
import '@fontsource/pinyon-script/latin-400.css'
import '@fontsource/cormorant-garamond/latin-500-italic.css'
import './styles/variables.css'
import './styles/global.css'
import './ui/ui.css'

import Navbar from './components/Navbar/Navbar.jsx'
import Hero from './components/Hero/Hero.jsx'
import Journey from './components/Journey/Journey.jsx'
import WhatIDo from './components/WhatIDo/WhatIDo.jsx'
import Skills from './components/Skills/Skills.jsx'
import Projects from './components/Projects/Projects.jsx'
import Experience from './components/Experience/Experience.jsx'
import Education from './components/Education/Education.jsx'
import Contact from './components/Contact/Contact.jsx'
import Footer from './components/Footer/Footer.jsx'
import LiquidButtons from './ui/LiquidButtons.jsx'
import ScrollSettle from './ui/ScrollSettle.jsx'
// last, so its one-screen-per-section rules win over the components' own
import './styles/screens.css'
// Apple-style liquid glass over the whole site (delete this line to switch it off)
import './styles/liquid-glass.css'
import { experience } from './data/experience.js'

// ------------------------------------------------------------------
// Version 02 – the editorial scrapbook portfolio.
// The sections, in order. Each gets its number (No. 02, No. 03 …) from its
// place in this list, so hiding one never leaves a gap.
// ------------------------------------------------------------------
const sections = [
  { id: 'journey', nav: 'Journey', Component: Journey },
  { id: 'about', nav: 'About', Component: WhatIDo },
  { id: 'skills', nav: 'Skills', Component: Skills },
  { id: 'projects', nav: 'Projects', Component: Projects },
  // Experience only appears once data/experience.js has an entry
  { id: 'experience', nav: 'Experience', Component: Experience, hidden: experience.length === 0 },
  { id: 'education', nav: 'Education', Component: Education },
  { id: 'contact', nav: 'Contact', Component: Contact },
].filter((section) => !section.hidden)

const navItems = [
  { id: 'home', label: 'Home' },
  ...sections.map((s) => ({ id: s.id, label: s.nav })),
]

export default function EditorialApp() {
  return (
    // reducedMotion="user": people who ask their device for less motion get none
    <MotionConfig reducedMotion="user">
      <a href="#main" className="ed-skip">
        Skip to content
      </a>
      <Navbar items={navItems} />
      <main id="main">
        <Hero />
        {sections.map(({ id, Component }, index) => (
          <Component key={id} number={String(index + 2).padStart(2, '0')} />
        ))}
      </main>
      <Footer />
      {/* moves the light on the liquid-glass buttons with the mouse */}
      <LiquidButtons />
      {/* eases the page into place when you stop close to a section */}
      <ScrollSettle />
    </MotionConfig>
  )
}
