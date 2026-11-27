import Head from 'next/head'
import Nav from '../components/Nav'
import Hero from '../components/Hero'
import Intro from '../components/Intro'
import Skills from '../components/Skills'
import Experience from '../components/Experience'
import Projects from '../components/Projects'
import Recognition from '../components/Recognition'
import About from '../components/About'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import { profile } from '../data/profile'

export default function Home() {
  const description = `${profile.name} — ${profile.summary}`
  return (
    <>
      <Head>
        <title>{`${profile.name} — ${profile.role}`}</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={profile.name} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content="/gan.jpg" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <Nav />
      <main>
        <Hero />
        <Intro />
        <Skills />
        <Experience />
        <Projects />
        <Recognition />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
