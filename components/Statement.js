import Reveal from './Reveal'
import { languages, tools, focusAreas } from '../data/profile'

// Dark band: a row of faded "logos" (the tech I work with) and a large statement.
export default function Statement() {
  const stack = [...languages.slice(0, 5), ...tools.slice(0, 4)]
  return (
    <section className="statement" aria-labelledby="statement-title">
      <ul className="logos" aria-label="Languages and tools">
        {stack.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <Reveal as="blockquote" className="quote">
        <p id="statement-title">
          “Good architecture is the handful of decisions that are expensive to change. My job is to make those few
          decisions well, and to keep everything else easy to change.”
        </p>
      </Reveal>
      <ul className="focus-tags" aria-label="Focus areas">
        {focusAreas.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
    </section>
  )
}
