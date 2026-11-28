import { awards } from '../data/profile'

const tones = ['#b0b0fe', '#d3fd74', '#ff8a3d']

const Trophy = ({ bg }) => (
  <svg viewBox="0 0 48 48" aria-hidden="true" className="award__badge">
    <rect width="48" height="48" rx="8" fill={bg} />
    <path
      d="M17 13h14v6a7 7 0 0 1-14 0v-6Zm0 3h-4a4 4 0 0 0 4 5m14-5h4a4 4 0 0 1-4 5M24 26v5m-5 4h10l-1-4h-8l-1 4Z"
      fill="none"
      stroke="#16021c"
      strokeWidth="2"
      strokeLinejoin="round"
      strokeLinecap="round"
    />
  </svg>
)

// A bordered strip of awards, modelled on a news ticker, but static so every item stays readable.
export default function Awards() {
  return (
    <section className="awards" id="awards" aria-labelledby="awards-title">
      <h2 id="awards-title" className="awards__label">
        Hackathons &amp; awards
      </h2>
      <ul className="awards__list">
        {awards.map((a, i) => (
          <li key={a.title} className="award">
            <Trophy bg={tones[i % tones.length]} />
            <div>
              <p className="award__title">
                {a.title}
                {a.note && <span className="award__note">{a.note}</span>}
              </p>
              <p className="award__detail">
                {a.detail} · <span>{a.role}</span>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
