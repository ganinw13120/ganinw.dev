import Head from 'next/head'
import Header from '../components/Header'
import Hero from '../components/Hero'
import Intro from '../components/Intro'
import Experience from '../components/Experience'
import Projects from '../components/Projects'
import Statement from '../components/Statement'
import Awards from '../components/Awards'
import ResumeBlock from '../components/ResumeBlock'
import Footer from '../components/Footer'
import { profile } from '../data/profile'

export default function Home() {
  const description = `${profile.name}: ${profile.summary}`
  return (
    <>
      <Head>
        <title>{`${profile.name} · ${profile.role}`}</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={profile.name} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content="/gan.jpg" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <Header />
      <main>
        <Hero />
        <Intro />
        <Experience />
        <Projects />
        <Statement />
        <Awards />
        <ResumeBlock />
      </main>
      <Footer />
    </>
  )
}
