import { useCallback, useEffect, useRef, useState } from 'react'
import { focusAreas } from '../data/profile'
import Reveal from './Reveal'

// Self-drawn line illustrations, one per focus area.
const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' }
const art = [
  // Software architecture: layered boxes wired together
  <g key="a" {...S}>
    <rect x="70" y="20" width="60" height="34" rx="6" />
    <rect x="20" y="96" width="56" height="34" rx="6" />
    <rect x="124" y="96" width="56" height="34" rx="6" />
    <rect x="44" y="170" width="112" height="30" rx="6" />
    <path d="M100 54v20M48 96V74h104v22M48 130v20M152 130v20M100 150v20M48 150h104" />
    <circle cx="100" cy="74" r="3" fill="currentColor" />
  </g>,
  // Engineering process: a loop of steps
  <g key="b" {...S}>
    <circle cx="100" cy="110" r="66" strokeDasharray="4 7" />
    <path d="M100 44a66 66 0 0 1 62 44" />
    <path d="m154 80 8 8 6-11" />
    <circle cx="100" cy="44" r="12" />
    <circle cx="166" cy="110" r="12" />
    <circle cx="100" cy="176" r="12" />
    <circle cx="34" cy="110" r="12" />
    <path d="m94 110 5 5 9-10" />
  </g>,
  // Back-end engineering: server stack
  <g key="c" {...S}>
    <rect x="40" y="36" width="120" height="40" rx="8" />
    <rect x="40" y="88" width="120" height="40" rx="8" />
    <rect x="40" y="140" width="120" height="40" rx="8" />
    <path d="M58 56h40M58 108h40M58 160h40" />
    <circle cx="140" cy="56" r="4" />
    <circle cx="140" cy="108" r="4" />
    <circle cx="140" cy="160" r="4" />
  </g>,
  // Data pipelines: streams merging
  <g key="d" {...S}>
    <path d="M14 50c60 0 60 60 96 60M14 110h96M14 170c60 0 60-60 96-60" />
    <rect x="110" y="88" width="40" height="44" rx="8" />
    <path d="M150 110h36m-8-8 8 8-8 8" />
    <circle cx="14" cy="50" r="5" fill="currentColor" />
    <circle cx="14" cy="110" r="5" fill="currentColor" />
    <circle cx="14" cy="170" r="5" fill="currentColor" />
  </g>,
  // Real-time & messaging: broadcast
  <g key="e" {...S}>
    <circle cx="100" cy="110" r="10" fill="currentColor" />
    <path d="M72 82a40 40 0 0 0 0 56M128 82a40 40 0 0 1 0 56" />
    <path d="M52 62a68 68 0 0 0 0 96M148 62a68 68 0 0 1 0 96" />
    <path d="M32 42a96 96 0 0 0 0 136M168 42a96 96 0 0 1 0 136" strokeDasharray="3 6" />
  </g>,
  // DevOps & cloud: cloud with a deploy loop
  <g key="f" {...S}>
    <path d="M58 104a26 26 0 0 1 8-51 36 36 0 0 1 68 6 24 24 0 0 1 8 45z" />
    <path d="M60 156c0-22 30-22 40 0s40 22 40 0-30-22-40 0-40 22-40 0z" />
    <path d="M100 104v26" strokeDasharray="3 5" />
  </g>,
  // Consulting & delivery: two parties meeting, arrow out
  <g key="g" {...S}>
    <circle cx="76" cy="100" r="44" />
    <circle cx="124" cy="100" r="44" />
    <path d="M60 170h80m-10-10 10 10-10 10" />
  </g>,
]

const tones = ['ink', 'blue', 'stone', 'sand', 'ink', 'blue', 'stone']

export default function Focus() {
  const track = useRef(null)
  const [active, setActive] = useState(0)

  const onScroll = useCallback(() => {
    const el = track.current
    if (!el) return
    const card = el.querySelector('.fcard')
    const step = card ? card.getBoundingClientRect().width + 16 : 1
    setActive(Math.min(focusAreas.length - 1, Math.round(el.scrollLeft / step)))
  }, [])

  useEffect(() => {
    const el = track.current
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [onScroll])

  const go = (idx) => {
    const el = track.current
    const cards = el.querySelectorAll('.fcard')
    const target = cards[Math.max(0, Math.min(cards.length - 1, idx))]
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollTo({ left: target.offsetLeft - el.firstElementChild.offsetLeft, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <section className="focus section" id="focus" aria-labelledby="focus-title">
      <Reveal className="wrap">
        <h2 id="focus-title" className="display">
          Software architecture <span className="muted">and the engineering process behind it.</span>
        </h2>
      </Reveal>

      <ul className="carousel" ref={track} aria-label="Areas of focus" tabIndex={0}>
        {focusAreas.map((area, idx) => (
          <li key={area} className={`fcard fcard--${tones[idx % tones.length]}`}>
            <span className="fcard__num" aria-hidden="true">
              {String(idx + 1).padStart(2, '0')}
            </span>
            {idx < 2 && <span className="fcard__chip">Main focus</span>}
            <svg className="fcard__art" viewBox="0 0 200 220" aria-hidden="true">
              {art[idx % art.length]}
            </svg>
            <h3 className="fcard__title">{area}</h3>
          </li>
        ))}
      </ul>

      <div className="pager" role="group" aria-label="Carousel controls">
        <button type="button" className="pager__btn" onClick={() => go(active - 1)} aria-label="Previous focus area" disabled={active === 0}>
          <Arrow dir="left" />
        </button>
        <div className="pager__dots" aria-hidden="true">
          {focusAreas.map((a, idx) => (
            <span key={a} className={idx === active ? 'on' : ''} />
          ))}
        </div>
        <button
          type="button"
          className="pager__btn"
          onClick={() => go(active + 1)}
          aria-label="Next focus area"
          disabled={active === focusAreas.length - 1}
        >
          <Arrow />
        </button>
      </div>
    </section>
  )
}

export function Arrow({ dir = 'right' }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" style={dir === 'left' ? { transform: 'scaleX(-1)' } : undefined}>
      <path d="M4 12h15m-6-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
