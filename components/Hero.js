import { useEffect, useState } from 'react'
import Shape from './Shapes'
import { profile, experience } from '../data/profile'

function CyclingWord({ words, interval = 2600 }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % words.length), interval)
    return () => clearInterval(id)
  }, [words.length, interval])

  const word = words[i]
  return (
    <span className="cycle" aria-live="polite">
      <span className="sr-only">{word}</span>
      <span key={word} aria-hidden="true" className="cycle-word">
        {[...word].map((ch, n) => (
          <span key={n} className="cycle-letter" style={{ animationDelay: `${n * 35}ms` }}>
            {ch === ' ' ? ' ' : ch}
          </span>
        ))}
      </span>
    </span>
  )
}

// Each letter rises into place once on load, staggered.
function Letters({ text, start = 0 }) {
  return [...text].map((ch, i) => (
    <span key={i} className="hero-letter" style={{ animationDelay: `${start + i * 60}ms` }}>
      {ch}
    </span>
  ))
}

export default function Hero() {
  const [first] = profile.name.toUpperCase().split(' ')
  const current = experience[0]
  return (
    <section id="top" className="hero" data-theme="dark">
      <h1 className="hero-name" aria-label={profile.name}>
        <span className="hero-line hero-line--first" aria-hidden="true">
          <span className="hero-first">
            <Letters text={first} />
          </span>
          <span className="hero-stickers">
            <Shape type="burst" color="var(--yellow)" className="hero-sticker hero-sticker--a" />
            <Shape type="flower" color="var(--lavender)" className="hero-sticker hero-sticker--b" />
          </span>
        </span>
      </h1>

      <div className="hero-caption">
        <p className="hero-lede">
          Engineer for <CyclingWord words={profile.heroWords} />
        </p>
        <p className="hero-meta">
          {current.role} at {current.company}. {profile.tagline}
        </p>
      </div>
    </section>
  )
}
