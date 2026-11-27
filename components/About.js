import Image from 'next/image'
import Marquee from './Marquee'
import Reveal from './Reveal'
import { GithubIcon, BookIcon, DownloadIcon } from './Icons'
import { profile } from '../data/profile'

export default function About() {
  return (
    <>
      <div className="strip strip--yellow" data-theme="light">
        <Marquee speed={35} repeat={3}>
          <a className="strip-item" href={profile.github.url} target="_blank" rel="noreferrer">
            <GithubIcon /> More code on GitHub
          </a>
          <a className="strip-item" href={profile.blogUrl} target="_blank" rel="noreferrer">
            <BookIcon /> Notes on GitBook
          </a>
          <a className="strip-item" href={profile.resumeUrl} target="_blank" rel="noreferrer">
            <DownloadIcon /> Resume as PDF
          </a>
        </Marquee>
      </div>

      <section className="about" data-theme="dark">
        <Reveal as="p" className="about-text">
          I&apos;m Gan, a software engineer focused on architecture and engineering process: how systems
          are shaped, how they evolve, and how teams build them well. I&apos;ve designed and shipped for
          enterprises, startups, and hackathon stages alike. Want the full story?{' '}
          <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="u-link">
            Download my resume
          </a>
          .
        </Reveal>
        <div className="about-figure" aria-hidden="true">
          <Image src="/person.png" alt="" width={863} height={912} sizes="(max-width: 800px) 60vw, 28vw" />
        </div>
      </section>
    </>
  )
}
