import Marquee from './Marquee'
import Shape from './Shapes'
import Reveal from './Reveal'
import { focusAreas, languages, tools } from '../data/profile'

export default function Skills() {
  return (
    <>
      <section className="skills" data-theme="light">
        <p className="eyebrow">What I do</p>
        <ul className="skills-list">
          {focusAreas.map((area, i) => (
            <Reveal as="li" key={area} delay={i * 60}>
              {area}
            </Reveal>
          ))}
        </ul>
        <p className="eyebrow">Languages &amp; tools</p>
      </section>

      <div data-theme="dark" className="strip strip--black">
        <Marquee speed={45}>
          {[...languages, ...tools].map((t) => (
            <span className="strip-item strip-item--tech" key={t}>
              {t}
              <Shape type="star" color="var(--yellow)" className="strip-shape" />
            </span>
          ))}
        </Marquee>
      </div>
    </>
  )
}
