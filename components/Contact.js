import Reveal from './Reveal'
import { profile } from '../data/profile'
import { ArrowCircle, DownloadIcon, GithubIcon, MailIcon, PhoneIcon } from './Icons'

// Large centred closing call to action with the direct contact details underneath.
export default function Contact() {
  const tel = profile.phone.replace(/\s+/g, '')
  return (
    <section className="closing" id="contact" aria-labelledby="contact-title">
      <Reveal className="closing__inner">
        <span className="pill pill--outline">Contact</span>
        <h2 id="contact-title" className="closing__title">
          Let&rsquo;s talk <span className="accent">architecture.</span>
        </h2>
        <p className="closing__lede">
          Questions about a system, a team&rsquo;s process, or a role? Reach me directly.
        </p>
        <div className="closing__actions">
          <a className="btn btn--purple" href={`mailto:${profile.email}`}>
            Email me <ArrowCircle />
          </a>
          <a className="btn btn--outline" href={profile.resumeUrl} target="_blank" rel="noreferrer">
            Download resume <DownloadIcon />
          </a>
        </div>
        <ul className="closing__contacts">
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
