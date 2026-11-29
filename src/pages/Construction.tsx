import BuildServices from '../components/construction/BuildServices'
import ConstructionHero from '../components/construction/ConstructionHero'
import ProjectsStrip from '../components/construction/ProjectsStrip'
import RoadPhases from '../components/construction/RoadPhases'
import Footer from '../components/layout/Footer'
import PageTransition from '../components/layout/PageTransition'
import AboutStats from '../components/shared/AboutStats'
import ContactSection from '../components/shared/ContactSection'

export default function Construction() {
  return (
    <PageTransition theme="insaat">
      <main>
        <ConstructionHero />
        <BuildServices />
        <RoadPhases />
        <ProjectsStrip />
        <AboutStats />
        <ContactSection defaultSector="insaat" />
      </main>
      <Footer />
    </PageTransition>
  )
}
