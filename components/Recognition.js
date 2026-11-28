import Reveal from './Reveal'
import { awards, education } from '../data/profile'

export default function Recognition() {
  return (
    <section id="recognition" className="section section--light recognition">
      <h2 className="mega" aria-label="Awards and education">
        <Reveal as="span" className="mega-line">
          Awards
        </Reveal>
        <Reveal as="span" className="mega-line mega-line--right" delay={100}>
          & education
        </Reveal>
      </h2>

      <div className="recognition-grid">
        <div>
          <p className="caps-label">#Competitions &amp; projects</p>
          <ul className="rows">
            {awards.map((a) => (
              <Reveal as="li" key={a.title} className="row">
                <span className="row-title">
                  {a.title}
                  {a.note && <em className="script row-note">{a.note}</em>}
                </span>
                <span className="row-detail">{a.detail}</span>
                <span className="row-role">{a.role}</span>
              </Reveal>
            ))}
          </ul>
        </div>
        <div>
          <p className="caps-label">#Education</p>
          <ul className="rows">
            {education.map((e) => (
              <Reveal as="li" key={e.title} className="row row--stack">
                <span className="row-title">{e.title}</span>
                <span className="row-detail">{e.detail}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
