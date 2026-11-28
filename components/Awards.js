import Topo from './Topo'
import { awards } from '../data/profile'

const Leaf = () => (
  <svg viewBox="0 0 24 24" className="leaf" aria-hidden="true">
    <path d="M12 21c0-6 2-11 8-15-6 0-10 3-11 8M12 21C12 15 10 11 4 9c1 6 4 9 8 12" />
  </svg>
)

export default function Awards() {
  return (
    <section id="awards" className="awards">
      <Topo className="topo--warm" />
      <div className="eyebrow">
        <span className="eyebrow-mark" aria-hidden="true" />
        Competitions &amp; projects
      </div>
      <div className="awards-track">
        {awards.map((a) => (
          <article className="award" key={a.title}>
            <Leaf />
            <h3 className="award-title">
              {a.title}
              {a.note && <span className="award-note"> · {a.note}</span>}
            </h3>
            <p className="award-detail">{a.detail}</p>
            <div className="award-foot">
              <span>Responsibility</span>
              <span className="award-role">{a.role}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
