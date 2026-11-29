import HomeHero from '../components/hero/HomeHero'
import SplitHero from '../components/hero/SplitHero'
import Footer from '../components/layout/Footer'
import PageTransition from '../components/layout/PageTransition'
import ContactSection from '../components/shared/ContactSection'

/**
 * Ana sayfa akışı:
 * 1) Kurumsal giriş + Rakamlarla FUBAY  2) Tam ekran sektör seçimi  3) İletişim
 */
export default function Home() {
  return (
    <PageTransition>
      <main>
        <HomeHero />
        <SplitHero />
        <ContactSection />
      </main>
      <Footer />
    </PageTransition>
  )
}
