import { profile } from '../data/profile'
import { BookIcon, GithubIcon, MailIcon } from './Icons'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__top">
          <div className="footer__brand">
            <a href="#top" className="wordmark">
              gan<span aria-hidden="true">.</span>
            </a>
            <p>{profile.tagline}</p>
          </div>
          <nav aria-label="Footer sections" className="footer__col">
            <h2>Sections</h2>
            <a href="#focus">Focus</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="footer__col">
            <h2>Elsewhere</h2>
            <a href={profile.resumeUrl} target="_blank" rel="noreferrer">
              Résumé (PDF)
            </a>
            <a href={profile.blogUrl} target="_blank" rel="noreferrer">
              Blog
            </a>
            <a href={profile.github.url} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        </div>
        <div className="footer__bottom">
          <p>
            &copy; {new Date().getFullYear()} {profile.name}.
          </p>
          <div className="footer__icons">
            <a href={profile.github.url} target="_blank" rel="noreferrer" aria-label="GitHub">
              <GithubIcon />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email">
              <MailIcon />
            </a>
            <a href={profile.blogUrl} target="_blank" rel="noreferrer" aria-label="Blog">
              <BookIcon />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
