import { useEffect, useRef, useState } from 'react'
import { experience, awards, languages } from '../data/profile'

const companies = new Set(experience.map((e) => e.company)).size

const stats = [
  { label: 'Years building software', value: 5, suffix: '+' },
  { label: 'Companies & teams', value: companies, suffix: '' },
  { label: 'Hackathons & competitions', value: awards.length, suffix: '' },
  { label: 'Programming languages', value: languages.length, suffix: '' },
]

function CountUp({ to, suffix }) {
  const ref = useRef(null)
  const [n, setN] = useState(to)

  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setN(0)
    let raf = 0
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const tick = (t) => {
        const p = Math.min(1, (t - start) / 1100)
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))))
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    })
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [to])

  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  )
}

export default function Stats() {
  return (
    <section className="stats" aria-labelledby="stats-title">
      <div className="stats__inner">
        <h2 id="stats-title" className="h-xl">
          The short version, in numbers
        </h2>
        <dl className="stats__grid">
          {stats.map((s) => (
            <div key={s.label} className="stats__item">
              <dt>{s.label}</dt>
              <dd>
                <CountUp to={s.value} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
