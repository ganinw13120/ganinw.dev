import { useEffect, useState } from 'react'
import Shape from './Shapes'
import { profile } from '../data/profile'

// The nav floats over every section and flips its colors to contrast with
// whichever section (data-theme="dark" | "light") is currently underneath it.
export default function Nav() {
  const [theme, setTheme] = useState('dark')

  useEffect(() => {
    const update = () => {
      const sections = document.querySelectorAll('[data-theme]')
      const probe = 48
      for (const s of sections) {
        const r = s.getBoundingClientRect()
        if (r.top <= probe && r.bottom > probe) {
          setTheme(s.dataset.theme)
          return
        }
      }
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <header className={`nav nav--on-${theme}`}>
      <a href="#top" className="nav-logo" aria-label={`${profile.name} — back to top`}>
        <Shape type="burst" className="nav-logo-mark" />
        <span className="nav-logo-text">
          Gan<span className="nav-logo-sub"> · My personal portfolio</span>
        </span>
      </a>
      <nav className="nav-links" aria-label="Sections">
        <a href="#experience" className="nav-btn nav-btn--pill">Resume</a>
        <a href="#projects" className="nav-btn nav-btn--hex">Projects</a>
        <a href="#contact" className="nav-btn nav-btn--square">Contact</a>
        <a href={profile.blogUrl} className="nav-btn nav-btn--pill nav-btn--hide-sm" target="_blank" rel="noreferrer">
          Blog
        </a>
      </nav>
    </header>
  )
}
