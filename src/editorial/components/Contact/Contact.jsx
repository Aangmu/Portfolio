import { useState } from 'react'
import { profile } from '../../data/profile.js'
import SectionHeading from '../../ui/SectionHeading.jsx'
import Reveal from '../../ui/Reveal.jsx'
import { Star } from '../../ui/Paper.jsx'
import './Contact.css'

// The closing section, designed like a postcard: a message on the left,
// my address (email and profiles) on the right, a stamp in the corner.

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false)
  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // copying isn't allowed here; the address is still on screen
    }
  }
  return (
    <button type="button" className="ed-copy ed-label" onClick={copy}>
      {copied ? 'Copied ✓' : 'Copy'}
      <span className="sr-only" aria-live="polite">
        {copied ? 'Email address copied' : ''}
      </span>
    </button>
  )
}

export default function Contact({ number }) {
  return (
    <section id="contact" className="ed-section ed-contact" aria-labelledby="contact-title">
      <div className="ed-wrap">
        <SectionHeading id="contact-title" number={number} label="Contact">
          Let’s Create Something <em>Meaningful.</em>
        </SectionHeading>

        <Reveal className="ed-postcard" delay={0.1}>
          {/* message side */}
          <div className="ed-postcard-message">
            <p className="ed-postcard-text">
              Have an idea, an opportunity or something interesting to work on? I’d love to hear from you.
            </p>
            <p className="ed-hand ed-postcard-sign">Until the next chapter.</p>
            <p className="ed-postcard-name" aria-hidden="true">
              Padma
            </p>
          </div>

          {/* address side */}
          <address className="ed-postcard-address">
            <span className="ed-stamp" aria-hidden="true">
              <span className="ed-stamp-art">
                <Star size={22} />
              </span>
            </span>
            <span className="ed-postmark ed-label" aria-hidden="true">
              Vol. II
            </span>

            <ul className="ed-address-lines">
              <li>
                <span className="ed-label">Email</span>
                <span className="ed-address-value">
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                  <CopyButton text={profile.email} />
                </span>
              </li>
              {profile.links.map((link) => (
                <li key={link.label}>
                  <span className="ed-label">{link.label}</span>
                  <span className="ed-address-value">
                    <a href={link.url} target="_blank" rel="noreferrer">
                      {link.handle} <span aria-hidden="true">↗</span>
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </span>
                </li>
              ))}
            </ul>
          </address>
        </Reveal>
      </div>
    </section>
  )
}
