import { MotionConfig } from 'framer-motion'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { ScrollProgress } from './components/layout/ScrollProgress'
import { About } from './components/sections/About'
import { Contact } from './components/sections/Contact'
import { Content } from './components/sections/Content'
import { Experience } from './components/sections/Experience'
import { Hero } from './components/sections/Hero'
import { Philosophy } from './components/sections/Philosophy'
import { Projects } from './components/sections/Projects'
import { Skills } from './components/sections/Skills'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-neon focus:px-5 focus:py-2.5 focus:font-display focus:text-sm focus:font-bold focus:text-charcoal"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Content />
        <Philosophy />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
