import Image from 'next/image'
import { education, profile } from '../data/profile'

export default function ResumeBlock() {
  return (
    <section className="resume-block">
      <div className="resume-card">
        <div className="resume-media">
          <Image src="/person.png" alt="" width={863} height={912} sizes="(max-width: 800px) 70vw, 30vw" />
        </div>
        <div className="resume-body">
          <h2>Education &amp; resume</h2>
          <ul className="edu">
            {education.map((e) => (
              <li key={e.title}>
                <span>{e.title}</span>
                <span>{e.detail}</span>
              </li>
            ))}
          </ul>
          <p>
            Want everything on one page? The PDF has my full experience, projects and skills, ready to share with
            your team.
          </p>
          <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="arrow-link">
            Download resume <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
