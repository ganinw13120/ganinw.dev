import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { profile, experience, focusAreas } from '../data/profile'
import { ArrowCircle, BookIcon } from './Icons'

function useCycle(length, ms) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setI((n) => (n + 1) % length), ms)
    return () => clearInterval(t)
  }, [length, ms])
  return i
}

// Scales the photo panel up to full size as it scrolls into view.
function useGrowOnScroll(ref) {
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.9)))
      el.style.setProperty('--grow', p.toFixed(3))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [ref])
}

export default function Hero() {
  const words = profile.heroWords
  const idx = useCycle(words.length, 2600)
  const panel = useRef(null)
  useGrowOnScroll(panel)
  const current = experience[0]

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__copy">
        <ul className="pills" aria-label="At a glance">
          <li className="pill pill--dark">
            <span className="dot" aria-hidden="true" /> {current.role} at {current.company}
          </li>
          <li className="pill pill--dark">5+ years in software</li>
        </ul>
        <h1 id="hero-title" className="hero__title">
          <span className="hero__name">{profile.name},</span>{' '}
          <span className="sr-only">engineer for {words.join(', ')}.</span>
          <span className="hero__line" aria-hidden="true">
            engineer for{' '}
            <span className="cycle">
              {words.map((w, i) => (
                <span key={w} className={`cycle__word ${i === idx ? 'is-on' : ''}`}>
                  {w}.
                </span>
              ))}
            </span>
          </span>
        </h1>
        <p className="hero__lede">{profile.summary}</p>
        <div className="hero__ctas">
          <a className="btn btn--lilac" href="#contact">
            Get in touch <ArrowCircle />
          </a>
          <a className="btn btn--ghost" href={profile.blogUrl} target="_blank" rel="noreferrer">
            Read my notes <BookIcon />
          </a>
        </div>
      </div>

      <div className="hero__panel" ref={panel}>
        <div className="hero__photo">
          <Image
            src="/gan.jpg"
            alt={`Portrait of ${profile.name}`}
            width={1108}
            height={1477}
            priority
            sizes="(max-width: 800px) 100vw, 40vw"
          />
        </div>
        <div className="hero__now">
          <span className="pill pill--outline">Right now</span>
          <p className="hero__nowrole">
            {current.role}
            <span> at {current.company}</span>
          </p>
          <p className="hero__tagline">{profile.tagline}</p>
          <ul className="chips" aria-label="Focus areas">
            {focusAreas.slice(0, 4).map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
