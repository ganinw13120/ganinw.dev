import Reveal from './Reveal'
import { focusAreas } from '../data/profile'

// Hand-drawn isometric illustrations (inline SVG, palette colours only).
const Blocks = () => (
  <svg viewBox="0 0 200 160" aria-hidden="true">
    <ellipse cx="100" cy="140" rx="78" ry="14" fill="#16021c" opacity=".08" />
    {[
      [100, 112, '#ff8a3d', '#e2661a'],
      [100, 82, '#b0b0fe', '#8a8af0'],
      [100, 52, '#d3fd74', '#a9d14a'],
    ].map(([x, y, top, side], i) => (
      <g key={i} stroke="#16021c" strokeWidth="2.5" strokeLinejoin="round">
        <path d={`M${x - 60} ${y} L${x} ${y + 26} L${x} ${y + 48} L${x - 60} ${y + 22} Z`} fill={side} />
        <path d={`M${x + 60} ${y} L${x} ${y + 26} L${x} ${y + 48} L${x + 60} ${y + 22} Z`} fill={top} />
        <path d={`M${x} ${y - 26} L${x + 60} ${y} L${x} ${y + 26} L${x - 60} ${y} Z`} fill="#fff" />
        <path d={`M${x - 24} ${y - 2} h48`} stroke="#5326d9" strokeLinecap="round" />
      </g>
    ))}
  </svg>
)

const Loop = () => (
  <svg viewBox="0 0 200 160" aria-hidden="true">
    <ellipse cx="100" cy="140" rx="78" ry="14" fill="#16021c" opacity=".08" />
    <g stroke="#16021c" strokeWidth="2.5" strokeLinejoin="round">
      <path d="M100 30 A52 52 0 0 1 152 82 L100 82 Z" fill="#d3fd74" />
      <path d="M152 82 A52 52 0 0 1 100 134 L100 82 Z" fill="#ff8a3d" />
      <path d="M100 134 A52 52 0 0 1 48 82 L100 82 Z" fill="#b0b0fe" />
      <path d="M48 82 A52 52 0 0 1 100 30 L100 82 Z" fill="#5326d9" />
      <circle cx="100" cy="82" r="20" fill="#fff" />
    </g>
    <path d="M160 40 a70 70 0 0 1 8 60" fill="none" stroke="#16021c" strokeWidth="3" strokeLinecap="round" />
    <path d="M160 96 l8 6 l5 -9" fill="none" stroke="#16021c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M40 124 a70 70 0 0 1 -8 -60" fill="none" stroke="#16021c" strokeWidth="3" strokeLinecap="round" />
    <path d="M40 68 l-8 -6 l-5 9" fill="none" stroke="#16021c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const Stack = () => (
  <svg viewBox="0 0 200 160" aria-hidden="true">
    <ellipse cx="100" cy="140" rx="78" ry="14" fill="#16021c" opacity=".08" />
    <g stroke="#16021c" strokeWidth="2.5" strokeLinejoin="round">
      <path d="M30 70 L100 40 L170 70 L170 112 L100 142 L30 112 Z" fill="#5326d9" />
      <path d="M30 70 L100 100 L170 70 L100 40 Z" fill="#b0b0fe" />
      <path d="M100 100 L100 142" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={58 + i * 18} y={56 + (i % 2) * 8} width="12" height="34" rx="3" fill={i % 2 ? '#d3fd74' : '#ff8a3d'} transform={`skewY(${i % 2 ? 12 : -12})`} />
      ))}
    </g>
  </svg>
)

const columns = [
  {
    art: <Blocks />,
    title: 'Software architecture',
    body: 'Designing systems that hold up as they grow: clear boundaries, sound infrastructure and data choices, and architecture that meets both functional and non-functional requirements.',
  },
  {
    art: <Loop />,
    title: 'Engineering process',
    body: 'The practices that let teams build well: Test-Driven Development, continuous integration, pair programming, and a steady focus on long-term quality and maintainability.',
  },
  {
    art: <Stack />,
    title: 'Back-end & delivery',
    body: 'Back-end services, data pipelines and real-time messaging, delivered alongside product managers, designers and clients so technical decisions serve business goals.',
  },
]

export default function Focus() {
  return (
    <section className="focus" id="focus" aria-labelledby="focus-title">
      <Reveal as="h2" id="focus-title" className="h-lg center">
        Architecture first, process always
      </Reveal>
      <div className="focus__grid">
        {columns.map((c, i) => (
          <Reveal key={c.title} className="focus__col" delay={i * 120}>
            <div className="focus__art">{c.art}</div>
            <h3 className="h-sm">{c.title}</h3>
            <p>{c.body}</p>
          </Reveal>
        ))}
      </div>
      <ul className="chips chips--center" aria-label="All focus areas">
        {focusAreas.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
    </section>
  )
}
