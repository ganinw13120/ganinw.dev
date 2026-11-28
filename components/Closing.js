import { profile } from '../data/profile'
import Reveal from './Reveal'
import { Arrow } from './Focus'
import { DownloadIcon, GithubIcon, MailIcon } from './Icons'

export default function Closing() {
  const tel = profile.phone.replace(/[^+\d]/g, '')
  return (
    <section className="closing section" id="contact" aria-labelledby="contact-title">
      <Reveal className="wrap center">
        <h2 id="contact-title" className="display-2 closing__title">
          Let&rsquo;s build something <span className="muted">that holds up.</span>
        </h2>
        <div className="closing__actions">
          <a className="btn btn--dark" href={`mailto:${profile.email}`}>
            Email me <Arrow />
          </a>
          <a className="btn btn--outline" href={profile.resumeUrl} target="_blank" rel="noreferrer">
            <DownloadIcon /> Download résumé
          </a>
        </div>
        <ul className="contacts">
          <li>
            <MailIcon />
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </li>
          <li>
            <PhoneIcon />
            <a href={`tel:${tel}`}>{profile.phone}</a>
          </li>
          <li>
            <GithubIcon />
            <a href={profile.github.url} target="_blank" rel="noreferrer">
              {profile.github.label}
            </a>
          </li>
        </ul>
      </Reveal>
    </section>
  )
}

export function PhoneIcon() {
  return (
    <svg width="1em" height="1em" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
      <path d="M10.5 18.5h3" />
    </svg>
  )
}
