import Reveal from './Reveal'
import Shape from './Shapes'
import { experience, profile } from '../data/profile'

function Job({ job, index }) {
  return (
    <Reveal as="li" className="job">
      <div className="job-head">
        <span className="job-index">{String(index + 1).padStart(2, '0')}</span>
        <h3 className="job-company">{job.company}</h3>
        <span className="job-role">{job.role}</span>
        <span className="job-period">{job.period}</span>
      </div>
      {job.points.length > 0 && (
        <ul className="job-body">
          {job.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      )}
    </Reveal>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="experience" data-theme="dark">
      <div className="section-head">
        <Reveal as="h2" className="display">
          Experience <Shape type="burst" color="var(--yellow)" className="inline-shape spin" />
        </Reveal>
        <a className="pill-link" href={profile.resumeUrl} target="_blank" rel="noreferrer">
          Download resume ↓
        </a>
      </div>
      <ol className="jobs">
        {experience.map((job, i) => (
          <Job key={`${job.company}-${job.period}`} job={job} index={i} />
        ))}
      </ol>
    </section>
  )
}
