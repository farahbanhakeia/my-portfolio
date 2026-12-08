import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import { useLang } from './i18n/LanguageContext'
import { LanguageProvider } from './i18n/LanguageProvider'
import { ui } from './i18n/strings'
import About from './sections/About'
import Contact from './sections/Contact'
import Education from './sections/Education'
import Experience from './sections/Experience'
import Footer from './sections/Footer'
import Hero from './sections/Hero'
import Projects from './sections/Projects'
import Skills from './sections/Skills'

function Page() {
  const { t } = useLang()
  return (
    <>
      <a href="#main" className="skip-link">
        {t(ui.skip)}
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      {/* Honors the visitor's "reduce motion" system preference. */}
      <MotionConfig reducedMotion="user">
        <Page />
      </MotionConfig>
    </LanguageProvider>
  )
}
