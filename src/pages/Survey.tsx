import Footer from '../components/layout/Footer'
import PageTransition from '../components/layout/PageTransition'
import AboutStats from '../components/shared/AboutStats'
import ContactSection from '../components/shared/ContactSection'
import OrthoSection from '../components/survey/OrthoSection'
import TerrainModel from '../components/survey/TerrainModel'
import LidarProjects from '../components/survey/LidarProjects'
import PointCloudSection from '../components/survey/PointCloudSection'
import ScanReveal from '../components/survey/ScanReveal'
import ServicesGrid from '../components/survey/ServicesGrid'
import SurveyHero from '../components/survey/SurveyHero'
import TopoProcess from '../components/survey/TopoProcess'

export default function Survey() {
  return (
    <PageTransition theme="harita">
      <main>
        <SurveyHero />
        {/* Öne çıkan çıktılar: nokta bulutu → ortofoto → 3D arazi modeli */}
        <PointCloudSection />
        <OrthoSection />
        <TerrainModel />
        <ScanReveal />
        <TopoProcess />
        <ServicesGrid />
        <LidarProjects />
        <AboutStats />
        <ContactSection defaultSector="harita" />
      </main>
      <Footer />
    </PageTransition>
  )
}
