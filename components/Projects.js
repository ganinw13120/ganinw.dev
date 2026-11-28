import Image from 'next/image'
import Reveal from './Reveal'
import { projects } from '../data/profile'
import { ArrowCircle } from './Icons'

export default function Projects() {
  return (
    <section className="projects" id="projects" aria-labelledby="projects-title">
      <div className="projects__head">
        <span className="pill pill--outline">Side projects</span>
        <h2 id="projects-title" className="h-lg">
          Things I&rsquo;ve built
        </h2>
      </div>
      <div className="projects__list">
        {projects.map((p, i) => (
          <Reveal as="article" key={p.title} className={`story ${i % 2 ? 'story--flip' : ''}`} aria-labelledby={`proj-${i}`}>
            <div className="story__card">
              <div className="story__top">
                <span className="pill pill--soft">
                  <span className="dot" aria-hidden="true" /> {p.subtitle}
                </span>
                <span className="story__num" aria-hidden="true">
                  0{i + 1}
                </span>
              </div>
              <h3 id={`proj-${i}`} className="story__title">
                {p.title}
              </h3>
              <p className="story__desc">{p.description}</p>
              <ul className="story__tags" aria-label="Tags">
                {p.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              {p.url ? (
                <a className="textlink" href={p.url} target="_blank" rel="noreferrer">
                  Visit {p.title} <ArrowCircle />
                </a>
              ) : (
                <span className="textlink textlink--muted">Private build, no public demo</span>
              )}
            </div>
            <div className="story__media">
              <Image
                src={p.image.src}
                alt={`Screenshot of ${p.title}`}
                width={p.image.width}
                height={p.image.height}
                sizes="(max-width: 860px) 100vw, 50vw"
              />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
