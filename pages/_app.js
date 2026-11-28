import { DM_Sans, Special_Gothic, Special_Gothic_Expanded_One } from 'next/font/google'
import '../styles/globals.css'

const expanded = Special_Gothic_Expanded_One({ weight: '400', subsets: ['latin'], variable: '--font-expanded', display: 'swap', adjustFontFallback: false })
const gothic = Special_Gothic({ subsets: ['latin'], variable: '--font-gothic', display: 'swap', adjustFontFallback: false })
const sans = DM_Sans({ subsets: ['latin'], variable: '--font-sans', display: 'swap' })

export default function App({ Component, pageProps }) {
  return (
    <div className={`${expanded.variable} ${gothic.variable} ${sans.variable} app`}>
      <Component {...pageProps} />
    </div>
  )
}
