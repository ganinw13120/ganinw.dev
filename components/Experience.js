import { experience } from '../data/profile'
import Reveal from './Reveal'

export default function Experience() {
  return (
    <section className="experience section" id="experience" aria-labelledby="exp-title">
      <div className="wrap">
        <Reveal>
          <h2 id="exp-title" className="display">
            Experience, <span className="muted">end to end.</span>
          </h2>
        </Reveal>
        <ol className="jobs">
          {experience.map((job, idx) => (
            <Reveal as="li" key={`${job.company}-${job.period}`} className="job">
              <p className="job__period">
                {idx === 0 && <span className="now">Now</span>}
                {job.period}
              </p>
              <div className="job__body">
                <h3 className="job__role">{job.role}</h3>
                <p className="job__company">{job.company}</p>
                {job.points.length > 0 && (
                  <ul className="job__points">
                    {job.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                )}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
