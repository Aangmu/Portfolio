import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import './Navbar.css'

// Minimal editorial menu bar. Marks the section on screen, scrolls smoothly
// (via CSS scroll-behavior), and opens a full-screen menu on phones.

export default function Navbar({ items }) {
  const [active, setActive] = useState(items[0].id)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const menuButton = useRef(null)
  const firstLink = useRef(null)

  // which section is on screen: the one crossing a line 35% down the viewport
  useEffect(() => {
    const sections = items.map((item) => document.getElementById(item.id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-35% 0px -64% 0px' },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [items])

  // the bar stays see-through over the hero, and gets its paper background
  // only once the hero has scrolled away under it
  useEffect(() => {
    const hero = document.getElementById('home')
    const onScroll = () => {
      const barHeight = document.querySelector('.ed-nav')?.offsetHeight ?? 64
      setScrolled(hero ? hero.getBoundingClientRect().bottom <= barHeight : window.scrollY > 24)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  // phone menu: Esc closes it; focus goes in when it opens and back when it closes
  useEffect(() => {
    if (!open) return
    firstLink.current?.focus()
    const onKey = (event) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      // wait one frame so the dialog is gone before focus moves back
      requestAnimationFrame(() => menuButton.current?.focus())
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  function closeMenu() {
    setOpen(false)
    menuButton.current?.focus()
  }

  return (
    <header className={`ed-nav${scrolled ? ' is-scrolled' : ''}`}>
      <nav className="ed-nav-inner" aria-label="Main">
        <ul className="ed-nav-links">
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={active === item.id ? 'is-active' : ''}
                aria-current={active === item.id ? 'true' : undefined}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          ref={menuButton}
          type="button"
          className="ed-nav-toggle"
          aria-expanded={open}
          aria-controls="ed-menu"
          onClick={() => setOpen(true)}
        >
          Menu
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="ed-menu"
            className="ed-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
          >
            <button type="button" className="ed-menu-close" onClick={closeMenu}>
              Close
            </button>
            <ol className="ed-menu-list">
              {items.map((item, index) => (
                <li key={item.id}>
                  <a
                    ref={index === 0 ? firstLink : undefined}
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className={active === item.id ? 'is-active' : ''}
                  >
                    <span className="ed-label">{String(index + 1).padStart(2, '0')}</span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ol>
            <p className="ed-hand ed-menu-note">where to next?</p>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
