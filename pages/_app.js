import { Inter_Tight, Mrs_Saint_Delafield } from 'next/font/google'
import '../styles/globals.css'

const sans = Inter_Tight({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-sans',
  display: 'swap',
})

const script = Mrs_Saint_Delafield({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-script',
  display: 'swap',
})

export default function App({ Component, pageProps }) {
  return (
    <div className={`${sans.variable} ${script.variable} app`}>
      <Component {...pageProps} />
    </div>
  )
}
