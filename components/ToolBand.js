import {
  siGo,
  siTypescript,
  siJavascript,
  siPython,
  siOpenjdk,
  siPhp,
  siC,
  siCplusplus,
  siNodedotjs,
  siReact,
  siNextdotjs,
  siLaravel,
  siSpring,
  siRabbitmq,
  siDocker,
  siGooglecloud,
} from 'simple-icons'
import { languages, tools } from '../data/profile'

// Brand marks come from Simple Icons (CC0). SQL and AWS have no mark in that
// set, so they get a generic database / cloud glyph instead.
const DATABASE = 'M12 2C7 2 3 3.6 3 5.5v13C3 20.4 7 22 12 22s9-1.6 9-3.5v-13C21 3.6 17 2 12 2Zm0 2c4.4 0 7 1.2 7 1.5S16.400 7 12 7 5 5.800 5 5.500 7.600 4 12 4ZM5 8.100C6.700 8.700 9.200 9 12 9s5.300-.3 7-.9v3.400c0 .3-2.600 1.500-7 1.500s-7-1.200-7-1.500Zm0 6c1.700.6 4.200.9 7 .9s5.300-.3 7-.9v4.400c0 .3-2.600 1.500-7 1.500s-7-1.200-7-1.500Z'
const CLOUD = 'M18.500 19H7a5 5 0 0 1-.9-9.900A6.500 6.500 0 0 1 18.600 10 4.500 4.500 0 0 1 18.500 19Zm0-2a2.500 2.500 0 0 0 0-5h-1.600l-.2-1.300A4.500 4.500 0 0 0 8 10.300l-.1 1.600L6.300 12A3 3 0 0 0 7 17Z'

const ICONS = {
  Go: siGo.path,
  TypeScript: siTypescript.path,
  JavaScript: siJavascript.path,
  Python: siPython.path,
  Java: siOpenjdk.path,
  PHP: siPhp.path,
  SQL: DATABASE,
  C: siC.path,
  'C++': siCplusplus.path,
  'Node.js': siNodedotjs.path,
  React: siReact.path,
  'Next.js': siNextdotjs.path,
  Laravel: siLaravel.path,
  Spring: siSpring.path,
  RabbitMQ: siRabbitmq.path,
  Docker: siDocker.path,
  GCP: siGooglecloud.path,
  AWS: CLOUD,
}

const items = [...languages, ...tools]

function Item({ name }) {
  const path = ICONS[name]
  return (
    <li className="marquee__item">
      {path && (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="marquee__icon">
          <path d={path} />
        </svg>
      )}
      {name}
    </li>
  )
}

// Purple band with an endlessly scrolling row of the languages and tools Gan works with.
export default function ToolBand() {
  return (
    <section className="band" aria-labelledby="band-title">
      <h2 id="band-title" className="pill pill--light band__label">
        Languages &amp; tools I build with
      </h2>
      <div className="marquee">
        <div className="marquee__track">
          <ul className="marquee__list">
            {items.map((t) => (
              <Item key={t} name={t} />
            ))}
          </ul>
          <ul className="marquee__list" aria-hidden="true">
            {items.map((t) => (
              <Item key={t} name={t} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
