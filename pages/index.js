import Head from 'next/head'
import Nav from '../components/Nav'
import Hero from '../components/Hero'
import ToolBand from '../components/ToolBand'
import Focus from '../components/Focus'
import Experience from '../components/Experience'
import Projects from '../components/Projects'
import Awards from '../components/Awards'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import { profile } from '../data/profile'

export default function Home() {
  return (
    <>
      <Head>
        <title>{`${profile.name} | ${profile.role}`}</title>
        <meta name="description" content={profile.summary} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <ToolBand />
        <Focus />
        <Experience />
        <Awards />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
