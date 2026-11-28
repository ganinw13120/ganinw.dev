import Heading from './Heading'
import Reveal from './Reveal'
import { SwooshLink } from './Scribble'
import { focusAreas, languages, tools, profile } from '../data/profile'

export default function Focus() {
  return (
    <section id="focus" className="section section--dark">
      <Heading
        kicker="What I do"
        lines={[
          { text: 'Architecture', indent: 22 },
          { text: '& process', indent: 0 },
        ]}
        number={{ value: '02', line: 1, align: 'right' }}
        label="Expertise"
      />

      <div className="focus-grid">
        <Reveal as="p" className="body-lg">
          {profile.tagline} I care about the decisions that are expensive to change later: boundaries, data flow,
          and the delivery practices (TDD, CI, pairing) that keep a codebase healthy as it grows.
        </Reveal>

        <Reveal className="focus-col">
          <p className="caps-label">Focus</p>
          <ul className="checks checks--light">
            {focusAreas.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="focus-col" delay={100}>
          <p className="caps-label">Languages</p>
          <ul className="plain-list">
            {languages.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
          <p className="caps-label caps-label--spaced">Tools &amp; platforms</p>
          <ul className="plain-list">
            {tools.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </Reveal>
      </div>

      <div className="actions actions--center">
        <SwooshLink href={profile.blogUrl} external>
          Read my notes
        </SwooshLink>
      </div>
    </section>
  )
}
