import { useEffect, useRef, useState } from 'react'
import Topo from './Topo'
import { experience, profile } from '../data/profile'

// Big company names on the left; every job's details are listed (always expanded)
// on the right. The name of the job currently in view is highlighted.
export default function Experience() {
  const [active, setActive] = useState(0)
  const refs = useRef([])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number(e.target.dataset.index))
        })
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )
    refs.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section id="experience" className="experience">
      <Topo />
      <div className="eyebrow">
        <span className="eyebrow-mark" aria-hidden="true" />
        Experience
      </div>
      <div className="exp-grid">
        <ol className="exp-names" aria-hidden="true">
          {experience.map((job, i) => (
            <li key={`${job.company}-${job.period}`} className={i === active ? 'is-active' : ''}>
              <a href={`#job-${i}`} tabIndex={-1}>
                {job.company}
              </a>
            </li>
          ))}
        </ol>
        <div className="exp-details">
          {experience.map((job, i) => (
            <article
              key={`${job.company}-${job.period}`}
              id={`job-${i}`}
              data-index={i}
              ref={(el) => (refs.current[i] = el)}
              className={`exp-item ${i === active ? 'is-active' : ''}`}
            >
              <p className="exp-period">{job.period}</p>
              <h3 className="exp-role">
                {job.role} <span>at {job.company}</span>
              </h3>
              {job.points.length > 0 && (
                <ul className="exp-points">
                  {job.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
          <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="arrow-link">
            Download the full resume <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
