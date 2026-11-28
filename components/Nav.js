import { profile } from '../data/profile'
import { DownloadIcon } from './Icons'

export default function Nav() {
  return (
    <header className="nav">
      <div className="wrap nav__inner">
        <a href="#top" className="wordmark" aria-label={`${profile.name}, back to top`}>
          gan<span aria-hidden="true">.</span>
        </a>
        <nav aria-label="Primary" className="nav__links">
          <a href="#focus">Focus</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="badge" href={profile.resumeUrl} target="_blank" rel="noreferrer">
          <DownloadIcon className="badge__icon" />
          <span className="badge__text">
            <small>Download my</small>
            Résumé
          </span>
        </a>
      </div>
    </header>
  )
}
