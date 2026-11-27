import { Poppins, Unbounded } from 'next/font/google'
import '../styles/globals.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '900'],
  variable: '--font-sans',
  display: 'swap',
})

const unbounded = Unbounded({
  subsets: ['latin'],
  weight: ['900'],
  variable: '--font-display',
  display: 'swap',
})

export default function App({ Component, pageProps }) {
  return (
    <div className={`${poppins.variable} ${unbounded.variable} app`}>
      <Component {...pageProps} />
    </div>
  )
}
