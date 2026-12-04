import { AnimatePresence, MotionConfig } from 'framer-motion'
import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import { useScrollTo } from './lib/lenis'
import Home from './pages/Home'
import Survey from './pages/Survey'
import Construction from './pages/Construction'

// Sayfa başlıkları — scripts/seo.mjs içindeki başlıklarla aynı tutun
const titles: Record<string, string> = {
  '/': 'FUBAY Mühendislik ve İnşaat | Harita Mühendisliği, LiDAR, Yol ve Altyapı',
  '/harita': 'Harita Mühendisliği — İHA LiDAR, Ortofoto, Halihazır Harita | FUBAY',
  '/insaat': 'İnşaat & Altyapı — Yol Yapımı, Parke & Tretuvar, Çevre Düzenleme | FUBAY',
}

export default function App() {
  const location = useLocation()
  const scrollTo = useScrollTo()

  useEffect(() => {
    document.title = titles[location.pathname] ?? titles['/']
  }, [location.pathname])

  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <AnimatePresence
        mode="wait"
        onExitComplete={() => {
          // Eski sayfa tamamen kapandıktan sonra yeni sayfa en üstten başlasın
          scrollTo(0, true)
          if (location.hash) requestAnimationFrame(() => scrollTo(location.hash))
        }}
      >
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/harita" element={<Survey />} />
          <Route path="/insaat" element={<Construction />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </AnimatePresence>
    </MotionConfig>
  )
}
