// CertificationsPage.jsx – certificates shown as small "award" cards.

import { FiAward, FiExternalLink } from 'react-icons/fi'
import SectionTitle from '../components/common/SectionTitle.jsx'
import { certifications } from '../data/certifications.js'
import { isFilled } from '../data/personalInfo.js'

function CertificationsPage() {
  return (
    <div>
      <SectionTitle label="Chapter six" title="Certifications" />

      <ul className="cert-list">
        {certifications.map((cert) => (
          <li key={cert.title} className="cert">
            <FiAward className="cert__icon" aria-hidden="true" />
            <div>
              <h3 className="cert__title">{cert.title}</h3>
              <p className="cert__issuer">
                {cert.issuer}
                {isFilled(cert.year) && ` · ${cert.year}`}
              </p>
              {isFilled(cert.credentialUrl) && (
                <a className="text-link" href={cert.credentialUrl} target="_blank" rel="noreferrer">
                  View credential <FiExternalLink aria-hidden="true" />
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default CertificationsPage
