import './App.css'
import ServiceSection from './sections/ServicesSection'
import SiteHeader from './components/SiteHeader'
import SiteFooter from './components/SiteFooter'
import HeroSection from './sections/HeroSection'
import AboutSection from './sections/AboutSection'
import ProjectsSection from './sections/ProjectsSection'
import SkillsSection from './sections/SkillsSection'

function App() {
  return (
    <>
      <SiteHeader />

      <main>
        <HeroSection />

        <ProjectsSection />

        <AboutSection />

        <SkillsSection />

        <ServiceSection />

        <section id="contact">
          <h2>Contact</h2>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}
export default App
