import Image from 'next/image'
import { profile } from '../data/profile'

export default function Hero() {
  return (
    <section id="top" className="hero">
      <Image src="/gan.jpg" alt="" fill priority sizes="100vw" className="hero-img" />
      <div className="hero-shade" />
      <div className="hero-content">
        <h1 className="hero-title">
          Software architecture
          <br />
          &amp; the process behind it
        </h1>
        <div className="hero-bottom">
          <p className="hero-lede">
            I&apos;m {profile.name}, a {profile.role.toLowerCase()} who designs systems that hold up as they grow, and
            the engineering practices that let teams build them well.
          </p>
          <a href="#contact" className="hero-cta">
            Get in touch
          </a>
        </div>
      </div>
    </section>
  )
}
