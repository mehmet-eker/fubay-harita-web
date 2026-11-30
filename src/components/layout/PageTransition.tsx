import { motion } from 'framer-motion'
import { useLayoutEffect, type ReactNode } from 'react'
import { useLenis } from '../../lib/lenis'

const ease = [0.76, 0, 0.24, 1] as const

/**
 * Her sayfayı saran geçiş katmanı.
 * Çıkışta: koyu panel alttan yükselir (önünde vurgu renginde çizgi).
 * Girişte: aynı panel yukarı doğru çekilip yeni sayfayı açar.
 */
export default function PageTransition({ children, theme }: { children: ReactNode; theme?: 'harita' | 'insaat' }) {
  const lenis = useLenis()

  // Yeni sayfa her zaman en üstten başlasın.
  // Mobilde (dokunmatik momentum, scroll anchoring, "hareketi azalt" ayarı) tek seferlik sıfırlama
  // bazen geri itilebildiği için: mount anında + sonraki iki karede + kısa bir gecikmeyle tekrar sıfırla.
  useLayoutEffect(() => {
    if (window.location.hash) return // #iletisim gibi hedefe gidiliyorsa dokunma
    const reset = () => {
      lenis?.scrollTo(0, { immediate: true, force: true })
      window.scrollTo(0, 0)
      document.documentElement.scrollTop = 0
      document.body.scrollTop = 0
    }
    reset()
    lenis?.resize()
    let r2 = 0
    const r1 = requestAnimationFrame(() => {
      reset()
      r2 = requestAnimationFrame(reset)
    })
    const t = window.setTimeout(reset, 150)
    return () => {
      cancelAnimationFrame(r1)
      cancelAnimationFrame(r2)
      window.clearTimeout(t)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <motion.div
      className={`bg-ink ${theme ? `theme-${theme}` : ''}`}
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 1 }}
    >
      {children}

      {/* Çıkış perdesi */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[80] origin-bottom bg-ink"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 1 }}
        transition={{ duration: 0.55, ease }}
      >
        <div className="absolute inset-x-0 top-0 h-[3px] bg-accent glow-accent" />
      </motion.div>

      {/* Giriş perdesi */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[80] origin-top bg-ink"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 0 }}
        transition={{ duration: 0.65, ease, delay: 0.05 }}
      >
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-accent glow-accent" />
      </motion.div>
    </motion.div>
  )
}
