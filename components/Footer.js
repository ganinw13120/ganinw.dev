import { profile } from '../data/profile'

export default function Footer() {
  const tel = profile.phone.replace(/\s+/g, '')
  return (
    <footer className="footer">
      <h2 className="sr-only">Footer</h2>
      <div className="footer__top">
        <div className="footer__cols">
          <div>
            <h3>On this page</h3>
            <ul>
              <li><a href="#focus">Focus</a></li>
              <li><a href="#experience">Experience</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#awards">Awards</a></li>
            </ul>
          </div>
          <div>
            <h3>Elsewhere</h3>
            <ul>
              <li><a href={profile.github.url} target="_blank" rel="noreferrer">GitHub</a></li>
              <li><a href={profile.blogUrl} target="_blank" rel="noreferrer">Blog</a></li>
              <li><a href={profile.resumeUrl} target="_blank" rel="noreferrer">Resume (PDF)</a></li>
            </ul>
          </div>
          <div>
            <h3>Get in touch</h3>
            <ul>
              <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
              <li><a href={`tel:${tel}`}>{profile.phone}</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer__legal">
        <p suppressHydrationWarning>
          &copy; {new Date().getFullYear()} {profile.name}
        </p>
        <p>{profile.role}</p>
      </div>
    </footer>
  )
}
