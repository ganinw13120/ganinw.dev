import Head from 'next/head'
import Nav from '../components/Nav'
import Hero from '../components/Hero'
import Focus from '../components/Focus'
import Stack from '../components/Stack'
import Experience from '../components/Experience'
import Quote from '../components/Quote'
import Projects from '../components/Projects'
import Recognition from '../components/Recognition'
import Closing from '../components/Closing'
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
        <Focus />
        <Stack />
        <Experience />
        <Quote />
        <Projects />
        <Recognition />
        <Closing />
      </main>
      <Footer />
    </>
  )
}
