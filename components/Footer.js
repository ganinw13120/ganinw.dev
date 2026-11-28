import { GithubIcon, BookIcon, MailIcon } from './Icons'
import { profile, experience } from '../data/profile'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <a href="#top" className="logo logo--lg" aria-label="Back to top">
          Gan
        </a>

        <div className="footer-col">
          <p className="caps-label">Contact</p>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a>
        </div>

        <div className="footer-col">
          <p className="caps-label">Elsewhere</p>
          <a href={profile.github.url} target="_blank" rel="noreferrer">GitHub</a>
          <a href={profile.blogUrl} target="_blank" rel="noreferrer">Blog</a>
          <a href={profile.resumeUrl} target="_blank" rel="noreferrer">Resume (PDF)</a>
        </div>

        <dl className="footer-hours">
          {experience.map((job) => (
            <div key={`${job.company}-${job.period}`}>
              <dt>{job.company}</dt>
              <dd>{job.period}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="footer-legal">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span>{profile.role}</span>
        <a href="#top">Back to top</a>
        <span className="footer-icons">
          <a href={profile.github.url} target="_blank" rel="noreferrer" aria-label="GitHub"><GithubIcon /></a>
          <a href={profile.blogUrl} target="_blank" rel="noreferrer" aria-label="Blog"><BookIcon /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email"><MailIcon /></a>
        </span>
      </div>
    </footer>
  )
}
