import { languages, tools } from '../data/profile'

const items = [...languages, ...tools]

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
            {items.map((t, i) => (
              <li key={t} className={`marquee__item v${i % 4}`}>
                {t}
              </li>
            ))}
          </ul>
          <ul className="marquee__list" aria-hidden="true">
            {items.map((t, i) => (
              <li key={t} className={`marquee__item v${i % 4}`}>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
