import Reveal from './Reveal'
import { awards, education } from '../data/profile'

export default function Recognition() {
  return (
    <section className="recognition" data-theme="light">
      <div className="recognition-col">
        <p className="eyebrow eyebrow--left">Competitions &amp; projects</p>
        <ul className="rows">
          {awards.map((a, i) => (
            <Reveal as="li" className="row" key={a.title} delay={i * 50}>
              <span className="row-title">
                {a.title}
                {a.note && <span className="tag tag--yellow">{a.note}</span>}
              </span>
              <span className="row-meta">
                {a.role} — {a.detail}
              </span>
            </Reveal>
          ))}
        </ul>
      </div>
      <div className="recognition-col">
        <p className="eyebrow eyebrow--left">Education</p>
        <ul className="rows">
          {education.map((e) => (
            <Reveal as="li" className="row" key={e.title}>
              <span className="row-title">{e.title}</span>
              <span className="row-meta">{e.detail}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
