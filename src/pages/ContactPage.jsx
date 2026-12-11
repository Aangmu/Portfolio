// ContactPage.jsx – email and social links.
//
// Links still set to 'TODO' are:
//   • shown faded with a hint while you develop (npm run dev)
//   • hidden on the live website (npm run build)
// so visitors never see a broken link.

import { FaFacebook, FaGithub, FaInstagram, FaLinkedin, FaPinterest } from 'react-icons/fa6'
import { FiMail } from 'react-icons/fi'
import SectionTitle from '../components/common/SectionTitle.jsx'
import { personalInfo, isFilled } from '../data/personalInfo.js'

// Which icon goes with which network
const icons = {
  LinkedIn: FaLinkedin,
  GitHub: FaGithub,
  Instagram: FaInstagram,
  Pinterest: FaPinterest,
  Facebook: FaFacebook,
}

// import.meta.env.DEV is true only while running "npm run dev"
const showPlaceholders = import.meta.env.DEV

function SocialLink({ link, className, showLabel }) {
  const Icon = icons[link.name]
  const content = (
    <>
      {Icon && <Icon aria-hidden="true" />}
      {showLabel && <span>{link.name}</span>}
    </>
  )

  if (isFilled(link.url)) {
    return (
      <a className={className} href={link.url} target="_blank" rel="noreferrer" aria-label={link.name}>
        {content}
      </a>
    )
  }

  if (!showPlaceholders) return null

  return (
    <span className={`${className} is-placeholder`} title={`Add your ${link.name} link in personalInfo.js`}>
      {content}
    </span>
  )
}

// Links that should appear: filled in, or (while developing) placeholders
const visibleLinks = personalInfo.socialLinks.filter((link) => isFilled(link.url) || showPlaceholders)

function ContactPage() {
  const professional = visibleLinks.filter((link) => link.group === 'professional')
  const personal = visibleLinks.filter((link) => link.group === 'personal')
  const hasEmail = isFilled(personalInfo.email)

  return (
    <div className="contact">
      <SectionTitle label="Chapter seven" title="Let's connect" />
      <p className="lead">
        I'm always happy to talk about technology, learning, or new opportunities.
      </p>

      {(hasEmail || showPlaceholders) && (
        <a
          className={`contact__email ${hasEmail ? '' : 'is-placeholder'}`}
          href={hasEmail ? `mailto:${personalInfo.email}` : undefined}
        >
          <FiMail aria-hidden="true" />
          {hasEmail ? personalInfo.email : 'Add your email in personalInfo.js'}
        </a>
      )}

      {/* Each group only appears if it has at least one link */}
      {professional.length > 0 && (
        <>
          <h3 className="mini-heading">Professional</h3>
          <div className="contact__professional">
            {professional.map((link) => (
              <SocialLink key={link.name} link={link} className="social-button" showLabel />
            ))}
          </div>
        </>
      )}

      {personal.length > 0 && (
        <>
          <h3 className="mini-heading">Elsewhere</h3>
          <div className="contact__personal">
            {personal.map((link) => (
              <SocialLink key={link.name} link={link} className="social-icon" />
            ))}
          </div>
        </>
      )}

      <p className="closing">{personalInfo.closingMessage}</p>
      <p className="signature">— {personalInfo.name.split(' ')[0]}</p>
    </div>
  )
}

export default ContactPage
