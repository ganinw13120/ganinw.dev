import Image from 'next/image'
import Heading from './Heading'
import Reveal from './Reveal'
import { OvalLink } from './Scribble'
import { profile } from '../data/profile'

export default function Contact() {
  return (
    <section id="contact" className="section section--light contact">
      <div className="contact-card">
        <div className="contact-media">
          <Image src="/condoeye.png" alt="" width={2145} height={1349} sizes="(max-width: 900px) 100vw, 45vw" />
        </div>
        <div className="contact-body">
          <Heading
            kicker="Say hello"
            lines={[
              { text: "Let's build", indent: 0 },
              { text: 'something', indent: 18 },
              { text: 'together', indent: 8 },
            ]}
          />
          <Reveal as="p" className="body-md">
            Talking architecture, engineering process, or a project you have in mind? I&apos;d love to hear about it.
          </Reveal>
          <dl className="contact-list">
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>
                <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a>
              </dd>
            </div>
            <div>
              <dt>GitHub</dt>
              <dd>
                <a href={profile.github.url} target="_blank" rel="noreferrer">
                  {profile.github.label}
                </a>
              </dd>
            </div>
          </dl>
          <OvalLink href={`mailto:${profile.email}`}>Send an email</OvalLink>
        </div>
      </div>
    </section>
  )
}
