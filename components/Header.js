import { useEffect, useState } from 'react'
import { profile, experience } from '../data/profile'

const LINKS = [
  ['#about', 'About'],
  ['#experience', 'Experience'],
  ['#projects', 'Projects'],
  ['#awards', 'Awards'],
  ['#contact', 'Contact'],
]

export default function Header() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const current = experience[0]

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.75)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <div className="announce">
        Now {current.role} at {current.company}. <a href="#experience">See my experience.</a>
      </div>
      <header className={`header ${solid ? 'is-solid' : ''}`}>
        <span className="pill">
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M8 1v14M1 8h14M3 3l10 10M13 3 3 13" />
          </svg>
          Architecture
        </span>
        <a href="#top" className="wordmark" aria-label={`${profile.name}, back to top`}>
          GANINW
        </a>
        <div className="header-actions">
          <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="btn btn--dark btn--hide-sm">
            Resume
          </a>
          <button className="btn btn--dark" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(true)}>
            <span className="burger" aria-hidden="true" />
            Menu
          </button>
        </div>
      </header>

      <div id="menu" className={`menu ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <button className="btn btn--light menu-close" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
          Close
        </button>
        <nav aria-label="Sections">
          {LINKS.map(([href, label], i) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              tabIndex={open ? 0 : -1}
              style={{ transitionDelay: open ? `${120 + i * 50}ms` : '0ms' }}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="menu-foot">
          <a href={`mailto:${profile.email}`} tabIndex={open ? 0 : -1}>{profile.email}</a>
          <a href={profile.github.url} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>GitHub</a>
          <a href={profile.blogUrl} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>Blog</a>
        </div>
      </div>
    </>
  )
}
