import Reveal from './Reveal'
import { awards, education } from '../data/profile'

// Two columns of hairline lists: competitions on the left, education on the right.
export default function Awards() {
  return (
    <section className="recog" id="awards" aria-labelledby="awards-title">
      <div className="recog__grid">
        <Reveal>
          <span className="pill pill--dark">Recognition</span>
          <h2 id="awards-title" className="h-xl recog__title">
            Awards <span className="accent">&amp; competitions.</span>
          </h2>
          <ul className="recog__list">
            {awards.map((a) => (
              <li key={a.title}>
                <h3>
                  {a.title}
                  {a.note && <span className="recog__note">{a.note}</span>}
                </h3>
                <p>
                  <span className="recog__role">{a.role}</span>
                  {a.detail}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={120}>
          <span className="pill pill--dark">Background</span>
          <h2 className="h-xl recog__title">Education</h2>
          <ul className="recog__list">
            {education.map((e) => (
              <li key={e.title}>
                <h3>{e.title}</h3>
                <p>{e.detail}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
