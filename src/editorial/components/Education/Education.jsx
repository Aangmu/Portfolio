import { education } from '../../data/education.js'
import SectionHeading from '../../ui/SectionHeading.jsx'
import Reveal from '../../ui/Reveal.jsx'
import { Tape } from '../../ui/Paper.jsx'
import Walker from '../../ui/Walker.jsx'
import './Education.css'

// a Google Maps search link for a place (opens the live map)
function mapsLink(stop) {
  const query = (stop.mapQuery ?? `${stop.institution}, ${stop.location}`).replace(/\u2060/g, '')
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
}

// The Learning Chapters – a road through my schooling, oldest first:
// SEE → +2 → B.Sc. Each stop is a paper card above a dot on the road.
// The road keeps going after the degree I'm studying now, and a little
// comic-strip dog keeps trotting along that part: the chapter is still being written.

export default function Education() {
  // data/education.js lists the newest first; the road reads left to right
  const stops = [...education].reverse()

  return (
    <section id="education" className="ed-section ed-education" aria-labelledby="education-title">
      <div className="ed-wrap">
        <SectionHeading id="education-title">
          The Learning
          <br />
          <em>Chapters</em>
        </SectionHeading>

        <ol className="ed-road">
          {stops.map((stop, index) => {
            const current = Boolean(stop.stamp)
            return (
              <Reveal
                as="li"
                key={stop.qualification}
                className={`ed-stop${current ? ' is-current' : ''}`}
                delay={index * 0.12}
              >
                <article className="ed-stop-card">
                  {current && <Tape className="ed-stop-tape" tone="ivory" />}
                  <p className="ed-label ed-stop-level">{stop.level}</p>
                  <h3 className="ed-stop-title">{stop.qualification}</h3>
                  {stop.fullName && <p className="ed-stop-fullname">{stop.fullName}</p>}
                  <p className="ed-stop-school">{stop.institution}</p>
                  {stop.note && <p className="ed-stop-note">{stop.note}</p>}
                  <a
                    className="ed-stop-place"
                    href={mapsLink(stop)}
                    target="_blank"
                    rel="noreferrer"
                    title="Open in Google Maps"
                  >
                    <span className="ed-stop-pin" aria-hidden="true">
                      📍
                    </span>
                    <span className="ed-stop-place-text">{stop.location}</span>
                    <span className="sr-only"> (open in Google Maps, new tab)</span>
                  </a>
                  {current && (
                    <span className="ed-stop-stamp ed-label" aria-label={stop.stamp}>
                      {stop.stamp}
                    </span>
                  )}
                </article>

                {/* the dot on the road, and the dates under it */}
                <span className="ed-stop-mark" aria-hidden="true">
                  <span className="ed-stop-dot" />
                </span>
                <p className="ed-label ed-stop-date">
                  {stop.dates ?? <span className="ed-to-add">year to add</span>}
                </p>
              </Reveal>
            )
          })}

          {/* the road ahead: still walking */}
          <li className="ed-road-ahead" aria-label="Still studying">
            <div className="ed-road-track">
              <Walker className="ed-road-walker" />
            </div>
            <p className="ed-hand ed-road-note" aria-hidden="true">
              still walking →
            </p>
          </li>
        </ol>
      </div>
    </section>
  )
}
