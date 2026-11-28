import Image from 'next/image'
import { useEffect, useState } from 'react'
import { profile, experience } from '../data/profile'

export default function Hero() {
  const words = profile.heroWords
  const [i, setI] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setI((n) => (n + 1) % words.length), 2800)
    return () => clearInterval(t)
  }, [words.length])

  const current = experience[0]

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <Image
        src="/gan.jpg"
        alt={`${profile.name} smiling on a tree-lined city street`}
        fill
        priority
        sizes="100vw"
        className="hero__img"
      />
      <div className="hero__shade" aria-hidden="true" />
      <div className="wrap hero__content">
        <p className="hero__eyebrow">
          {profile.name} &middot; {profile.role}
        </p>
        <h1 id="hero-title" className="hero__title">
          <span className="sr-only">
            {profile.name}, engineer for {words.join(', ')}.
          </span>
          <span aria-hidden="true">
            Engineer for
            <br />
            <span className="rotword" key={i}>
              {words[i]}
            </span>
          </span>
        </h1>
        <p className="hero__lead">{profile.tagline}</p>
      </div>
      <div className="toast">
        <span className="toast__avatar">
          <Image src="/person.png" alt="" width={44} height={46} />
        </span>
        <span className="toast__text">
          <strong>Gan, now at {current.company}</strong>
          <span>
            {current.role} &middot; {current.period}
          </span>
        </span>
      </div>
    </section>
  )
}
