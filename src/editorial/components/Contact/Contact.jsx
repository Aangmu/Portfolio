import { profile } from '../../data/profile.js'
import SectionHeading from '../../ui/SectionHeading.jsx'
import Reveal from '../../ui/Reveal.jsx'
import SocialIcon from '../../ui/SocialIcons.jsx'
import './Contact.css'

// The closing section, designed like a postcard: a message on the left,
// my email and profiles as round icons on the right, three above three.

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
              Have an idea, an opportunity or something interesting to work on? I’d love to hear
              from you.
            </p>
            <p className="ed-hand ed-postcard-sign">Until the next chapter.</p>
            <p className="ed-postcard-name" aria-hidden="true">
              Padma
            </p>
          </div>

          {/* address side */}
          <address className="ed-postcard-address">
            <ul className="ed-address-icons">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  title="Email"
                  aria-label={`Email ${profile.email}`}
                >
                  <SocialIcon name="email" size={24} />
                </a>
              </li>
              {profile.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    title={link.label}
                    aria-label={`${link.label} (opens in a new tab)`}
                  >
                    <SocialIcon name={link.icon} size={24} />
                  </a>
                </li>
              ))}
            </ul>
          </address>
        </Reveal>
      </div>
    </section>
  )
}
