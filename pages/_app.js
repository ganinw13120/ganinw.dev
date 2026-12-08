import { Bricolage_Grotesque, Hanken_Grotesk } from 'next/font/google'
import '../styles/globals.css'

// Heavy display grotesk for headings; a calm, neutral grotesk for body copy.
const display = Bricolage_Grotesque({ subsets: ['latin'], weight: ['500', '700', '800'], variable: '--font-display' })
const body = Hanken_Grotesk({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-body' })

export default function App({ Component, pageProps }) {
  return (
    <div className={`${display.variable} ${body.variable} app`}>
      <Component {...pageProps} />
    </div>
  )
}
