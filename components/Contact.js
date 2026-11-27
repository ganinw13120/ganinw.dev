import Marquee from './Marquee'
import Shape from './Shapes'
import { profile } from '../data/profile'

export default function Contact() {
  return (
    <>
      <div className="strip strip--lavender" data-theme="light">
        <Marquee speed={30} repeat={4}>
          <span className="strip-item">
            <Shape type="flower" color="#fff" className="strip-shape" />
            Get in touch — let&apos;s build something together.
          </span>
        </Marquee>
      </div>

      <section id="contact" className="contact" data-theme="light">
        <h2 className="contact-title" aria-label="Get in touch">
          <span aria-hidden="true">GET IN</span>
          <span aria-hidden="true">
            T<Shape type="rays" color="currentColor" className="contact-o spin" />UCH
          </span>
        </h2>
        <div className="contact-links">
          <a href={`mailto:${profile.email}`} className="contact-btn">
            {profile.email}
          </a>
          <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="contact-btn">
            {profile.phone}
          </a>
          <a href={profile.github.url} target="_blank" rel="noreferrer" className="contact-btn">
            {profile.github.label}
          </a>
        </div>
      </section>
    </>
  )
}
