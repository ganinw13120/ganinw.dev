import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { OvalLink } from './Scribble'
import { profile } from '../data/profile'

// Small photos scattered around the headline; each drifts at its own speed on scroll.
const FLOATERS = [
  { src: '/gan.jpg', w: 1108, h: 1477, cls: 'f1', speed: -0.18, alt: 'Gan' },
  { src: '/condoeye.png', w: 2145, h: 1349, cls: 'f2', speed: -0.32, alt: 'Condoeye' },
  { src: '/chat.png', w: 1089, h: 634, cls: 'f3', speed: -0.1, alt: 'Scalable chat' },
  { src: '/random.png', w: 2998, h: 1502, cls: 'f4', speed: -0.26, alt: 'Random name picker' },
]

export default function Hero() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => el.style.setProperty('--scroll', String(window.scrollY)))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <section id="top" className="hero" ref={ref}>
      {FLOATERS.map((f) => (
        <div key={f.src} className={`floater ${f.cls}`} style={{ '--speed': f.speed }}>
          <Image src={f.src} alt={f.alt} width={f.w} height={f.h} sizes="200px" priority />
        </div>
      ))}

      <div className="hero-inner">
        <p className="script hero-script">Architecture &amp; process</p>
        <h1 className="hero-title">
          Designing systems
          <br />
          that last
        </h1>
        <p className="hero-lede">{profile.summary}</p>
        <OvalLink href="#experience">See my work</OvalLink>
      </div>
    </section>
  )
}
