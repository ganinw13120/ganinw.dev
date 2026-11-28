import Image from 'next/image'
import { projects } from '../data/profile'
import Reveal from './Reveal'

export default function Projects() {
  return (
    <section className="projects section" id="projects" aria-labelledby="proj-title">
      <div className="wrap">
        <Reveal>
          <h2 id="proj-title" className="display">
            Side projects, <span className="muted">built and shipped.</span>
          </h2>
        </Reveal>
        <ul className="pgrid">
          {projects.map((p, idx) => (
            <Reveal as="li" key={p.title} className="pcard" delay={(idx % 2) * 90}>
              <div className="pcard__media">
                <Image
                  src={p.image.src}
                  width={p.image.width}
                  height={p.image.height}
                  alt={`Screenshot of ${p.title}`}
                  sizes="(max-width: 760px) 100vw, 50vw"
                />
                <div className="pcard__shade" aria-hidden="true" />
                <h3 className="pcard__title">
                  {p.title}
                  <span>{p.subtitle}</span>
                </h3>
                {p.url ? (
                  <a className="plus" href={p.url} target="_blank" rel="noreferrer" aria-label={`Open ${p.title} (opens in a new tab)`}>
                    <PlusArrow />
                  </a>
                ) : (
                  <span className="plus plus--off" title="Not publicly hosted">
                    <PlusArrow />
                  </span>
                )}
              </div>
              <div className="pcard__meta">
                <ul className="tags" aria-label="Tags">
                  {p.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <p>{p.description}</p>
                {!p.url && <p className="pcard__note">Not publicly hosted</p>}
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

function PlusArrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
