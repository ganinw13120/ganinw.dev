import Image from 'next/image'
import { profile } from '../data/profile'
import Reveal from './Reveal'

export default function Quote() {
  return (
    <section className="quote" aria-label="In my words">
      <Reveal className="wrap quote__inner">
        <blockquote>
          <p>&ldquo;{profile.summary}&rdquo;</p>
        </blockquote>
        <div className="quote__by">
          <Image src="/gan.jpg" alt="" width={48} height={48} className="quote__avatar" />
          <span>
            <strong>{profile.name}</strong>
            <span>{profile.role}</span>
          </span>
        </div>
      </Reveal>
    </section>
  )
}
