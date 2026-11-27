import { GithubIcon, BookIcon, MailIcon } from './Icons'
import { profile } from '../data/profile'

export default function Footer() {
  return (
    <footer className="footer" data-theme="dark">
      <div className="footer-cols">
        <div>
          <p className="chip">Sections</p>
          <ul>
            <li><a href="#experience">Experience</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
        <div>
          <p className="chip">Elsewhere</p>
          <ul>
            <li><a href={profile.resumeUrl} target="_blank" rel="noreferrer">Resume (PDF)</a></li>
            <li><a href={profile.blogUrl} target="_blank" rel="noreferrer">Blog</a></li>
            <li><a href={profile.github.url} target="_blank" rel="noreferrer">GitHub</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="footer-icons">
          <a href={profile.github.url} target="_blank" rel="noreferrer" aria-label="GitHub"><GithubIcon /></a>
          <a href={profile.blogUrl} target="_blank" rel="noreferrer" aria-label="Blog"><BookIcon /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email"><MailIcon /></a>
        </div>
        <p>© {new Date().getFullYear()} {profile.name}</p>
      </div>
    </footer>
  )
}
