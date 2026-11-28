import Reveal from './Reveal'
import { profile } from '../data/profile'

export default function Intro() {
  return (
    <section id="about" className="intro">
      <Reveal as="p" className="intro-text">
        {profile.summary} Across enterprise consulting, data platforms and product teams, I&apos;ve
        learned that the decisions that matter most are the ones that are expensive to change later, and that good
        process is what lets a team keep making them well.
      </Reveal>
    </section>
  )
}
