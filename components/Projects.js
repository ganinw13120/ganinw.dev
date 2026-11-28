import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import Topo from './Topo'
import { projects, profile } from '../data/profile'

// Horizontal card carousel with a progress bar and prev/next controls.
export default function Projects() {
  const track = useRef(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const el = track.current
    if (!el) return
    const onScroll = () => {
      const max = el.scrollWidth - el.clientWidth
      setProgress(max > 0 ? el.scrollLeft / max : 0)
    }
    onScroll()
    el.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      el.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const step = (dir) => {
    const el = track.current
    const card = el?.querySelector('.card')
    if (!el || !card) return
    el.scrollBy({ left: dir * (card.offsetWidth + 40), behavior: 'smooth' })
  }

  return (
    <section id="projects" className="projects">
      <Topo />
      <div className="projects-head">
        <div className="eyebrow">
          <span className="eyebrow-mark" aria-hidden="true" />
          Side projects
        </div>
        <div className="carousel-controls">
          <button className="round-btn" onClick={() => step(-1)} aria-label="Previous project">
            ←
          </button>
          <button className="round-btn" onClick={() => step(1)} aria-label="Next project">
            →
          </button>
        </div>
      </div>

      <div className="track" ref={track} tabIndex={0} aria-label="Projects">
        {projects.map((p) => (
          <article className="card" key={p.title}>
            <div className="card-media">
              <Image
                src={p.image.src}
                alt={`${p.title}, ${p.subtitle}`}
                width={p.image.width}
                height={p.image.height}
                sizes="(max-width: 800px) 85vw, 36vw"
              />
            </div>
            <div className="card-head">
              <h3>{p.title}</h3>
              <span>{p.tags.join(' · ')}</span>
            </div>
            <p className="card-desc">{p.description}</p>
            {p.url && (
              <a href={p.url} target="_blank" rel="noreferrer" className="arrow-link">
                Visit {p.url.replace('https://', '')} <span aria-hidden="true">→</span>
              </a>
            )}
          </article>
        ))}
      </div>

      <div className="progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${0.25 + progress * 0.75})` }} />
      </div>

      <div className="center">
        <a href={profile.github.url} target="_blank" rel="noreferrer" className="btn btn--dark">
          See more on GitHub
        </a>
      </div>
    </section>
  )
}
