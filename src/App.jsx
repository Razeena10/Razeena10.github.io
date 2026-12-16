import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'

// Layout
import Navbar       from './components/layout/Navbar'
import Footer       from './components/layout/Footer'

// Common
import LoadingScreen   from './components/common/LoadingScreen'
import CustomCursor    from './components/common/CustomCursor'
import ScrollProgress  from './components/common/ScrollProgress'
import BackToTop       from './components/common/BackToTop'

// Sections
import Hero            from './components/sections/Hero'
import About           from './components/sections/About'
import Skills          from './components/sections/Skills'
import Experience      from './components/sections/Experience'
import Projects        from './components/sections/Projects'
import Achievements    from './components/sections/Achievements'
import Education       from './components/sections/Education'
import Certifications  from './components/sections/Certifications'
import Contact         from './components/sections/Contact'

// Hooks
import { useTheme } from './hooks/useTheme'

export default function App() {
  const [loading, setLoading] = useState(true)
  const { theme, toggleTheme } = useTheme()

  return (
    <>
      {/* Custom cursor (desktop only) */}
      <div className="hidden md:block">
        <CustomCursor />
      </div>

      {/* Loading screen */}
      <AnimatePresence mode="wait">
        {loading && (
          <LoadingScreen onComplete={() => setLoading(false)} />
        )}
      </AnimatePresence>

      {/* Main app */}
      {!loading && (
        <>
          <ScrollProgress />
          <Navbar theme={theme} toggleTheme={toggleTheme} />

          <main>
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Achievements />
            <Education />
            <Certifications />
            <Contact />
          </main>

          <Footer />
          <BackToTop />
        </>
      )}
    </>
  )
}
