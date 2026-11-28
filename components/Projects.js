import Image from 'next/image'
import Heading from './Heading'
import Reveal from './Reveal'
import { OvalLink, SwooshLink } from './Scribble'
import { projects, profile } from '../data/profile'

export default function Projects() {
  return (
    <section id="projects" className="section section--light">
      <Heading
        kicker="Built for fun"
        lines={[
          { text: 'Side', indent: 30 },
          { text: 'projects &', indent: 30 },
          { text: 'experiments', indent: 58 },
        ]}
        number={{ value: '03', line: 0, align: 'right' }}
        label="Things I made outside of work"
      />

      <div className="projects">
        {projects.map((p, i) => (
          <Reveal as="article" key={p.title} className="project" delay={(i % 2) * 120}>
            <div className="project-media">
              <Image
                src={p.image.src}
                alt={`${p.title}, ${p.subtitle}`}
                width={p.image.width}
                height={p.image.height}
                sizes="(max-width: 900px) 100vw, 45vw"
              />
            </div>
            <div className="project-meta">
              <span className="project-index">{String(i + 1).padStart(2, '0')}</span>
              <span>{p.tags.join(' · ')}</span>
            </div>
            <h3 className="project-title">{p.title}</h3>
            <p className="project-sub">{p.subtitle}</p>
            <p className="project-desc">{p.description}</p>
            {p.url && (
              <SwooshLink href={p.url} external>
                Visit site
              </SwooshLink>
            )}
          </Reveal>
        ))}
      </div>

      <div className="actions actions--center">
        <OvalLink href={profile.github.url} external>
          More on GitHub
        </OvalLink>
      </div>
    </section>
  )
}
