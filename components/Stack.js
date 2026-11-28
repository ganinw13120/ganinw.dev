import { languages, tools } from '../data/profile'
import Reveal from './Reveal'

const palette = ['#003CE0', '#1A1A1A', '#C9BFAa', '#E2552B', '#2F6B4F', '#6B5BD6']

function Tile({ label, idx }) {
  const mono = label.replace(/[^A-Za-z+#]/g, '').slice(0, 2)
  const bg = palette[idx % palette.length]
  const dark = bg === '#C9BFAa'
  return (
    <svg className="chip__tile" viewBox="0 0 36 26" aria-hidden="true">
      <rect width="36" height="26" rx="5" fill={bg} />
      <text x="18" y="17.5" textAnchor="middle" fontSize="11" fontWeight="700" fill={dark ? '#1A1A1A' : '#fff'} fontFamily="system-ui, sans-serif">
        {mono}
      </text>
    </svg>
  )
}

function Row({ items, reverse, label }) {
  const doubled = [...items, ...items]
  return (
    <div className={`marquee ${reverse ? 'marquee--rev' : ''}`}>
      <ul className="marquee__track" aria-label={label}>
        {doubled.map((item, i) => (
          <li key={`${item}-${i}`} className="chip" aria-hidden={i >= items.length ? 'true' : undefined}>
            <Tile label={item} idx={i % items.length} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Stack() {
  return (
    <section className="stack section" aria-labelledby="stack-title">
      <Reveal className="wrap">
        <h2 id="stack-title" className="display-2 center">
          Fluent in {languages.length} languages, <span className="muted">and the tools around them.</span>
        </h2>
      </Reveal>
      <Row items={languages} label="Programming languages" />
      <Row items={tools} reverse label="Frameworks, platforms and tools" />
    </section>
  )
}
