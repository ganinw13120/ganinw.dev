import Image from 'next/image'
import Reveal from './Reveal'
import Shape from './Shapes'
import { projects, profile } from '../data/profile'

function Card({ project, index }) {
  const { title, subtitle, tags, url, image, description } = project
  const media = (
    <div className="card-media">
      <Image
        src={image.src}
        alt={`${title} — ${subtitle}`}
        width={image.width}
        height={image.height}
        sizes="(max-width: 800px) 100vw, 50vw"
      />
    </div>
  )
  return (
    <Reveal as="article" className={`card card--${index % 4}`}>
      {url ? (
        <a href={url} target="_blank" rel="noreferrer" aria-label={`Open ${title}`}>
          {media}
        </a>
      ) : (
        media
      )}
      <h3 className="card-title">
        {url ? (
          <a href={url} target="_blank" rel="noreferrer">
            {title} <span aria-hidden="true">↗</span>
          </a>
        ) : (
          title
        )}
      </h3>
      <p className="card-tags">
        {subtitle} · {tags.join(' · ')}
      </p>
      <p className="card-desc">{description}</p>
    </Reveal>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="projects" data-theme="light">
      <Reveal as="h2" className="display">
        Side Projects
      </Reveal>
      <div className="cards">
        {projects.map((p, i) => (
          <Card key={p.title} project={p} index={i} />
        ))}
      </div>
      <div className="more">
        <a href={profile.github.url} target="_blank" rel="noreferrer" className="more-badge">
          <Shape type="star" color="var(--yellow)" className="more-shape spin" />
          <span>More on GitHub</span>
        </a>
      </div>
    </section>
  )
}
