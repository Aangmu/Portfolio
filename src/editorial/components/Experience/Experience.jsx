import { experience } from '../../data/experience.js'
import SectionHeading from '../../ui/SectionHeading.jsx'
import Reveal from '../../ui/Reveal.jsx'
import { Clip } from '../../ui/Paper.jsx'
import './Experience.css'

// Section 06 – work experience, as clipped documents.
// Only shown when data/experience.js has at least one entry.

export default function Experience({ number }) {
  if (experience.length === 0) return null

  return (
    <section id="experience" className="ed-section ed-experience" aria-labelledby="experience-title">
      <div className="ed-wrap">
        <SectionHeading id="experience-title" number={number} label="Experience">
          Where I’ve Been <em>Learning</em>
        </SectionHeading>

        <div className="ed-experience-list">
          {experience.map((job, index) => (
            <Reveal as="article" key={job.organisation + job.role} className="ed-job" delay={index * 0.08}>
              <Clip className="ed-job-clip" />
              <header className="ed-job-head">
                <p className="ed-label ed-job-dates">{job.dates}</p>
                <h3 className="ed-job-org">{job.organisation}</h3>
                <p className="ed-job-role">
                  {job.role}
                  {job.secondRole && <span> · {job.secondRole}</span>}
                </p>
                {job.current && <span className="ed-label ed-job-current">Current</span>}
              </header>
              <div className="ed-job-body">
                <div>
                  <h4 className="ed-label">Responsibilities</h4>
                  <ul>
                    {job.responsibilities.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                {job.tools?.length > 0 && (
                  <div>
                    <h4 className="ed-label">Tools</h4>
                    <p>{job.tools.join(' · ')}</p>
                  </div>
                )}
                <div>
                  <h4 className="ed-label">Contributions & learning</h4>
                  {job.learning?.length > 0 ? (
                    <ul>
                      {job.learning.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="ed-to-add">to add</p>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
