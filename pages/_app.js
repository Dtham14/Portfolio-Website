import { Atkinson_Hyperlegible_Next, Gabarito } from 'next/font/google'
import '../styles/globals.css'

const display = Gabarito({ subsets: ['latin'] })
const body = Atkinson_Hyperlegible_Next({ subsets: ['latin'] })

function MyApp({ Component, pageProps }) {
  return (
    <>
      <style jsx global>{`
        :root {
          --font-display: ${display.style.fontFamily};
          --font-body: ${body.style.fontFamily};
        }
      `}</style>
      <Component {...pageProps} />
    </>
  )
}

export default MyApp
