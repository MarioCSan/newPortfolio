import { Helmet, HelmetProvider } from 'react-helmet-async'
import { AppProvider, useAppContext } from './context/AppContext'
import { useTranslation } from './hooks/useTranslation'
import { SynthProvider } from './context/SynthContext'
import { BarbieProvider } from './context/BarbieContext'
import { ObiProvider } from './context/ObiContext'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { AboutSection } from './components/AboutSection'
import { ProjectsSection } from './components/ProjectsSection'
import { CorporateProjectsSection } from './components/CorporateProjectsSection'
import { SkillsSection } from './components/SkillsSection'
import { CertificatesSection } from './components/CertificatesSection'
import { ExperienceSection } from './components/ExperienceSection'
import { Footer } from './components/Footer'
import { Terminal } from './components/Terminal'
import './styles/globals.css'
import './styles/themes.css'

function AppContent() {
  const { language } = useAppContext()
  const t = useTranslation()

  return (
    <div className="app">
      <Helmet htmlAttributes={{ lang: language }}>
        <title>{t.meta.title}</title>
      </Helmet>
      <Header />
      <main>
        <Hero />
        <AboutSection />
        <CorporateProjectsSection />
        <ProjectsSection />
        <SkillsSection />
        <CertificatesSection />
        <ExperienceSection />
      </main>
      <Footer />
      <Terminal />
    </div>
  )
}

function App() {
  return (
    <HelmetProvider>
      <SynthProvider>
        <BarbieProvider>
          <ObiProvider>
            <AppProvider>
              <AppContent />
            </AppProvider>
          </ObiProvider>
        </BarbieProvider>
      </SynthProvider>
    </HelmetProvider>
  )
}

export default App
