import Image from 'next/image'
import Shape from './Shapes'
import Reveal from './Reveal'
import { profile } from '../data/profile'

const ROW = [
  ['rays', 'var(--lavender-deep)'],
  ['octagon', 'var(--yellow-deep)'],
  ['star', 'var(--lavender-deep)'],
  ['petals', 'var(--yellow-deep)'],
  ['flower', 'var(--lavender-deep)'],
  ['burst', 'var(--yellow-deep)'],
]

export default function Intro() {
  return (
    <section className="intro" data-theme="dark">
      <div className="intro-portrait">
        <Image
          src="/gan.jpg"
          alt={profile.name}
          width={1108}
          height={1477}
          sizes="(max-width: 800px) 70vw, 320px"
          priority
        />
        <Reveal as="p" className="intro-statement">
          From idea to production. Requirements become systems. Systems become products people use.
        </Reveal>
      </div>

      <Reveal as="h2" className="display intro-title">
        Architecture
      </Reveal>
      <Reveal as="p" className="intro-sub" delay={120}>
        and the process that ships it.
      </Reveal>

      <div className="shape-row" aria-hidden="true">
        {ROW.map(([type, color], i) => (
          <Shape key={i} type={type} color={color} className={`spin ${i % 2 ? 'spin--rev' : ''}`} />
        ))}
      </div>

      <Reveal as="p" className="intro-summary">
        {profile.summary}
      </Reveal>
    </section>
  )
}
