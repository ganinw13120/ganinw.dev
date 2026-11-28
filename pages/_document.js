import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#f5f4ef" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
