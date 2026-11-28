import Reveal from './Reveal'
import { education, profile } from '../data/profile'
import { DownloadIcon } from './Icons'

export default function Background() {
  return (
    <section className="dark-cta" aria-labelledby="edu-title">
      <Reveal className="dark-cta__inner">
        <span className="pill pill--dark">Education</span>
        <h2 id="edu-title" className="h-lg">
          Where it started.
        </h2>
        <ul className="edu">
          {education.map((e) => (
            <li key={e.title}>
              <span>{e.title}</span>
              {e.detail}
            </li>
          ))}
        </ul>
        <a className="btn btn--purple" href={profile.resumeUrl} target="_blank" rel="noreferrer">
          Download my resume <DownloadIcon />
        </a>
      </Reveal>
    </section>
  )
}
