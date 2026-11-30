import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { useRef, useState } from 'react'
import { isTouch } from '../../lib/device'
import PointCloud from './PointCloud'

export default function SurveyHero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  // Gerçekçi LiDAR sahnesi: masaüstünde yoğun, telefonda daha hafif
  const [isWide] = useState(() => typeof window !== 'undefined' && window.innerWidth >= 768)
  const heroCount = isWide ? 70000 : 22000

  return (
    <section ref={ref} className="relative flex min-h-[100svh] items-end overflow-hidden pb-14 pt-28 md:pb-20">
      <div className="absolute inset-0 bg-grid opacity-70" />

      {/* Canlı nokta bulutu — LiDAR süpürmesiyle
          GÖRSEL: Gerçek bir LiDAR nokta bulutu videosu (ör. Nevşehir uçuşu) buraya konabilir */}
      <motion.div
        style={isTouch ? undefined : { y }}
        className="absolute inset-0 top-[72px] md:top-20 md:[mask-image:linear-gradient(to_right,transparent_8%,black_42%)]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.6, delay: 0.4 }}
      >
        <PointCloud variant="scene" count={heroCount} zoom={0.4} offsetY={0.1} offsetX={isWide ? 0.2 : 0} className="cursor-crosshair" />
      </motion.div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent md:bg-gradient-to-r md:from-ink/70 md:via-transparent md:to-transparent" />

      <motion.div style={isTouch ? undefined : { opacity: fade }} className="pointer-events-none relative mx-auto grid w-full max-w-[1600px] gap-12 px-4 md:grid-cols-12 md:px-8">
        <div className="pointer-events-auto md:col-span-8">
          <motion.p className="eyebrow flex flex-wrap items-center gap-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
            <span className="border border-accent bg-accent/10 px-2.5 py-1 font-semibold text-accent">01 / LİDAR & NOKTA BULUTU</span>
          </motion.p>
          <h1 className="display-xl mt-8">
            {['Araziyi', 'lazerle', 'okuyoruz.'].map((w, i) => (
              <span key={w} className="-mb-[0.28em] -mt-[0.2em] block overflow-hidden pb-[0.28em] pt-[0.2em]">
                <motion.span
                  className={`block ${i === 1 ? 'text-accent' : ''}`}
                  initial={{ y: '150%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, delay: 0.5 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            className="mt-10 max-w-lg text-lg leading-relaxed text-mute"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            LiDAR ve İHA ile nokta bulutu, ortofoto ve 3D arazi modeli.
          </motion.p>
        </div>

      </motion.div>

      <motion.div
        className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-mute md:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 6, 0] }}
        transition={{ opacity: { delay: 1.6 }, y: { repeat: Infinity, duration: 2 } }}
      >
        KAYDIR <ArrowDown className="h-3.5 w-3.5" />
      </motion.div>
    </section>
  )
}
