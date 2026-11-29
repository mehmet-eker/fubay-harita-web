import { AnimatePresence, MotionConfig } from 'framer-motion'
import { Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import { useScrollTo } from './lib/lenis'
import Home from './pages/Home'
import Survey from './pages/Survey'
import Construction from './pages/Construction'

export default function App() {
  const location = useLocation()
  const scrollTo = useScrollTo()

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
