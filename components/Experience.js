import Image from 'next/image'
import Heading from './Heading'
import Reveal from './Reveal'
import { OvalLink, SwooshLink } from './Scribble'
import { experience, profile } from '../data/profile'

export default function Experience() {
  return (
    <section id="experience" className="section section--light">
      <Heading
        kicker="Since 2020"
        lines={[
          { text: 'Five years', indent: 46 },
          { text: 'of shipping', indent: 54 },
        ]}
        number={{ value: '01', line: 0, align: 'left' }}
        tone="tone-bronze"
      />

      <div className="split">
        <Reveal className="split-media">
          <Image
            src="/gan.jpg"
            alt={profile.name}
            width={1108}
            height={1477}
            sizes="(max-width: 900px) 100vw, 40vw"
          />
        </Reveal>

        <div className="split-body">
          <Reveal as="p" className="body-lg tone-bronze-text">
            From enterprise modernization at Thoughtworks to data pipelines serving millions of records, I&apos;ve
            spent my career shaping how systems are built, and how the teams around them work.
          </Reveal>

          <ol className="timeline">
            {experience.map((job) => (
              <Reveal as="li" key={`${job.company}-${job.period}`} className="timeline-item">
                <div className="timeline-head">
                  <h3>{job.company}</h3>
                  <span className="timeline-period">{job.period}</span>
                </div>
                <p className="timeline-role">{job.role}</p>
                {job.points.length > 0 && (
                  <ul className="checks">
                    {job.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                )}
              </Reveal>
            ))}
          </ol>

          <div className="actions">
            <OvalLink href={profile.resumeUrl} external>
              Download resume
            </OvalLink>
            <SwooshLink href="#contact">Get in touch</SwooshLink>
          </div>
        </div>
      </div>
    </section>
  )
}
