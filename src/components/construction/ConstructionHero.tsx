import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { constructionStats, sectors } from '../../data/content'
import { isTouch } from '../../lib/device'
import Counter from '../ui/Counter'
import MediaPlaceholder from '../ui/MediaPlaceholder'

export default function ConstructionHero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  // Kaydırdıkça yol şeridi "akar"
  const dash = useTransform(scrollYProgress, [0, 1], [0, -640])
  const mediaY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])

  return (
    <section ref={ref} className="relative min-h-[100svh] overflow-hidden pt-28">
      {/* Perspektif yol arka planı */}
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <linearGradient id="c-road" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1c1d1f" stopOpacity="0" />
            <stop offset="1" stopColor="#1c1d1f" stopOpacity="1" />
          </linearGradient>
        </defs>
        <path d="M770 380 L830 380 L1500 900 L100 900 Z" fill="url(#c-road)" />
        <path d="M770 380 L100 900 M830 380 L1500 900" stroke="currentColor" strokeWidth="2" className="text-bone/30" />
        <motion.path d="M800 380 L800 900" stroke="#F97316" strokeWidth="8" strokeDasharray="44 36" style={isTouch ? undefined : { strokeDashoffset: dash }} />
        <line x1="0" y1="380" x2="1600" y2="380" stroke="currentColor" className="text-bone/10" />
      </svg>
      <div className="absolute inset-0 bg-lanes opacity-70" />
      <div className="absolute inset-x-0 top-16 h-1.5 bg-hazard opacity-80 md:top-[72px]" />

      <div className="relative mx-auto grid max-w-[1600px] gap-12 px-4 pb-16 md:grid-cols-12 md:px-8">
        <div className="md:col-span-7">
          <motion.p className="eyebrow flex items-center gap-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
            <span className="border border-accent bg-accent/10 px-2.5 py-1 font-semibold text-accent">{sectors.insaat.code}</span>
            <span className="hidden h-px w-8 bg-line-strong sm:inline-block" />
            <span className="hidden sm:inline">Fubay İnşaat</span>
          </motion.p>
          <h1 className="display-xl mt-8">
            {['Yoldan', 'kaldırıma,', 'sahadayız.'].map((w, i) => (
              <span key={w} className="-mb-[0.28em] -mt-[0.2em] block overflow-hidden pb-[0.28em] pt-[0.2em]">
                <motion.span
                  className={`block ${i === 2 ? 'text-accent' : ''}`}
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
            Yol yapımı, çevre düzenleme, parke taşı döşeme ve kaldırım–bordür işleri — kendi harita verimiz ve makine parkımızla.
          </motion.p>
        </div>

        <motion.div
          style={isTouch ? undefined : { y: mediaY }}
          className="md:col-span-4 md:col-start-9 md:mt-24"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.9, duration: 1 }}
        >
          {/* GÖRSEL: Sahadan dikey çekim — yol, parke taşı veya peyzaj işi (öneri: 1080x1350, video da olabilir) */}
          <MediaPlaceholder ratio="4/5" label="Asfalt serimi — finişer"
            src="/images/insaat/hero-asfalt-finiser.jpg" tone="warm" className="border border-line">
            <span className="absolute left-4 top-4 bg-accent px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink">Sahada · Canlı</span>
          </MediaPlaceholder>
        </motion.div>
      </div>

      <div className="relative border-t border-line bg-ink/90 md:bg-ink/70 md:backdrop-blur">
        <div className="mx-auto grid max-w-[1600px] grid-cols-3">
          {constructionStats.map((s, i) => (
            <div key={s.label} className={`px-4 py-7 md:px-8 md:py-10 ${i ? 'border-l border-line' : ''}`}>
              <Counter {...s} className="font-display text-2xl font-extrabold tracking-[-0.04em] sm:text-4xl md:text-5xl" />
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-mute md:text-[11px]">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
