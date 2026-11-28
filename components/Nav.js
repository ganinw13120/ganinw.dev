import { useEffect, useState } from 'react'
import { SwooshLink } from './Scribble'
import { GithubIcon, MailIcon, BookIcon } from './Icons'
import { profile, experience } from '../data/profile'

const LINKS = [
  ['#experience', 'Experience'],
  ['#focus', 'Expertise'],
  ['#projects', 'Projects'],
  ['#recognition', 'Awards'],
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const current = experience[0]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="announce">
        Now {current.role} at {current.company}.{' '}
        <a href={profile.resumeUrl} target="_blank" rel="noreferrer">
          Download my resume
        </a>{' '}
        for the full story.
      </div>
      <div className="nav">
        <a href="#top" className="logo" aria-label={`${profile.name}, back to top`}>
          Gan
        </a>
        <nav className={`nav-links ${open ? 'is-open' : ''}`} aria-label="Sections">
          {LINKS.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a href={profile.blogUrl} target="_blank" rel="noreferrer">
            Blog
          </a>
        </nav>
        <div className="nav-end">
          <SwooshLink href="#contact" className="nav-cta">
            Get in touch
          </SwooshLink>
          <span className="nav-divider" aria-hidden="true" />
          <a href={profile.github.url} target="_blank" rel="noreferrer" aria-label="GitHub" className="nav-icon">
            <GithubIcon />
          </a>
          <a href={profile.blogUrl} target="_blank" rel="noreferrer" aria-label="Blog" className="nav-icon">
            <BookIcon />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className="nav-icon">
            <MailIcon />
          </a>
          <button
            className="nav-toggle"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}
