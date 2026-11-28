import { useEffect, useRef, useState } from 'react'
import { experience } from '../data/profile'

// Cream section: a sticky index of roles on the left that lights up as each
// (always fully expanded) job card scrolls past on the right.
export default function Experience() {
  const [active, setActive] = useState(0)
  const cards = useRef([])

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number(e.target.dataset.index))
        })
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )
    cards.current.forEach((c) => c && io.observe(c))
    return () => io.disconnect()
  }, [])

  return (
    <section className="exp" id="experience" aria-labelledby="exp-title">
      <div className="exp__inner">
        <div className="exp__aside">
          <span className="pill pill--outline">Experience</span>
          <h2 id="exp-title" className="h-lg">
            Where I&rsquo;ve worked
          </h2>
          <ol className="exp__index">
            {experience.map((job, i) => (
              <li key={`${job.company}-${job.period}`}>
                <a href={`#job-${i}`} className={i === active ? 'is-active' : ''} aria-current={i === active ? 'true' : undefined}>
                  {job.company}
                  <small>{job.period}</small>
                </a>
              </li>
            ))}
          </ol>
        </div>

        <ol className="exp__list">
          {experience.map((job, i) => (
            <li
              key={`${job.company}-${job.period}`}
              id={`job-${i}`}
              data-index={i}
              ref={(el) => (cards.current[i] = el)}
              className={`job ${i === 0 ? 'job--current' : ''}`}
            >
              <div className="job__head">
                <p className="job__period">
                  {i === 0 && <span className="dot" aria-hidden="true" />}
                  {job.period}
                </p>
                <h3 className="job__role">{job.role}</h3>
                <p className="job__company">{job.company}</p>
              </div>
              {job.points.length > 0 && (
                <ul className="job__points">
                  {job.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
