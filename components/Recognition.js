import { awards, education, profile } from '../data/profile'
import Reveal from './Reveal'
import { Arrow } from './Focus'

export default function Recognition() {
  return (
    <>
      <section className="recog section" aria-labelledby="awards-title">
        <div className="wrap recog__grid">
          <Reveal>
            <h2 id="awards-title" className="display-2">
              Awards <span className="muted">&amp; competitions.</span>
            </h2>
            <ul className="awards">
              {awards.map((a) => (
                <li key={a.title}>
                  <h3>
                    {a.title}
                    {a.note && <span className="pill-note">{a.note}</span>}
                  </h3>
                  <p>
                    <span className="role">{a.role}</span> {a.detail}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120}>
            <h2 className="display-2">Education</h2>
            <ul className="awards">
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

      <section className="ctarow" aria-label="Blog">
        <div className="wrap ctarow__inner">
          <p className="display-3">
            Notes and write-ups live on my blog. <span className="muted">Read along.</span>
          </p>
          <a className="btn btn--outline" href={profile.blogUrl} target="_blank" rel="noreferrer">
            Read the blog <Arrow />
          </a>
        </div>
      </section>
    </>
  )
}
