import { profile } from '../data/profile'

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="footer-top">
        <a href="#top" className="wordmark wordmark--light" aria-label="Back to top">
          GANINW
        </a>
        <ul className="footer-links footer-links--muted">
          <li><a href="#about">About</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#projects">Projects</a></li>
        </ul>
        <ul className="footer-links">
          <li><a href="#awards">Awards</a></li>
          <li><a href={profile.blogUrl} target="_blank" rel="noreferrer">Blog</a></li>
          <li><a href={profile.github.url} target="_blank" rel="noreferrer">GitHub</a></li>
        </ul>
        <ul className="footer-links">
          <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
          <li><a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a></li>
        </ul>
        <div className="footer-cta">
          <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="btn btn--light btn--block">
            Download resume →
          </a>
          <div className="footer-box">
            <p>Let&apos;s talk architecture</p>
            <a href={`mailto:${profile.email}`} className="btn btn--accent btn--block">
              Send an email →
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
        <span>{profile.role}</span>
      </div>
    </footer>
  )
}
