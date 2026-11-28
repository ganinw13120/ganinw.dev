import Image from 'next/image'
import Reveal from './Reveal'
import { profile } from '../data/profile'
import { ArrowCircle, GithubIcon, MailIcon, PhoneIcon } from './Icons'

export default function Contact() {
  const tel = profile.phone.replace(/\s+/g, '')
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="bento">
        <Reveal className="bento__main">
          <div className="bento__copy">
            <h2 id="contact-title" className="h-xl">
              Let&rsquo;s talk architecture.
            </h2>
            <p>Questions about a system, a team&rsquo;s process, or a role? Reach me directly.</p>
            <ul className="contact__rows">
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
          </div>
          <a className="bento__button" href={`mailto:${profile.email}`}>
            Send me an email <ArrowCircle />
          </a>
        </Reveal>
        <Reveal className="bento__side" delay={120}>
          <span className="pill pill--dark">Say hi</span>
          <Image src="/person.png" alt={`3D cartoon avatar of ${profile.name}`} width={863} height={912} sizes="(max-width: 860px) 80vw, 40vw" />
        </Reveal>
      </div>
    </section>
  )
}
