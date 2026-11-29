import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

const ease = [0.76, 0, 0.24, 1] as const

/**
 * Her sayfayı saran geçiş katmanı.
 * Çıkışta: koyu panel alttan yükselir (önünde amber çizgi).
 * Girişte: aynı panel yukarı doğru çekilip yeni sayfayı açar.
 */
export default function PageTransition({ children, theme }: { children: ReactNode; theme?: 'harita' | 'insaat' }) {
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
