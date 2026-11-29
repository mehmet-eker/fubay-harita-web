import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { useRef } from 'react'
import PointCloud from './PointCloud'

const readouts = [
  ['SENSÖR', 'İHA LiDAR'],
  ['YANSIMA', 'Çoklu dönüş'],
  ['YOĞUNLUK', '400+ nk/m²'],
  ['KONUM', 'GNSS · PPK'],
  ['ÇIKTI', 'LAS · DTM · DSM'],
]

export default function SurveyHero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section ref={ref} className="relative flex min-h-[100svh] items-end overflow-hidden pb-14 pt-28 md:pb-20">
      <div className="absolute inset-0 bg-grid opacity-70" />

      {/* Canlı nokta bulutu — LiDAR süpürmesiyle
          GÖRSEL: Gerçek bir LiDAR nokta bulutu videosu (ör. Nevşehir uçuşu) buraya konabilir */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 md:left-[30%]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.6, delay: 0.4 }}
      >
        <PointCloud count={16000} zoom={0.95} className="cursor-crosshair" />
      </motion.div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent md:bg-gradient-to-r md:via-ink/40" />

      <motion.div style={{ opacity: fade }} className="pointer-events-none relative mx-auto grid w-full max-w-[1600px] gap-12 px-4 md:grid-cols-12 md:px-8">
        <div className="pointer-events-auto md:col-span-8">
          <motion.p className="eyebrow flex flex-wrap items-center gap-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
            <span className="border border-accent bg-accent/10 px-2.5 py-1 font-semibold text-accent">01 / LİDAR & NOKTA BULUTU</span>
            <span className="h-px w-8 bg-line-strong" />
            Fubay Harita Mühendisliği
          </motion.p>
          <h1 className="display-xl mt-8">
            {['Araziyi', 'lazerle', 'okuyoruz.'].map((w, i) => (
              <span key={w} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className={`block ${i === 1 ? 'text-accent' : ''}`}
                  initial={{ y: '105%' }}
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
            İHA LiDAR ile saniyede yüz binlerce lazer ölçümü topluyor; bunları sınıflandırılmış nokta bulutuna, DTM/DSM'e ve halihazır haritaya
            dönüştürüyoruz. Ormanlık alanda bile gerçek zemine ulaşırız.
          </motion.p>
        </div>

        <motion.div
          className="pointer-events-auto self-end border border-line bg-ink/70 p-5 font-mono text-[11px] uppercase tracking-[0.14em] backdrop-blur md:col-span-3 md:col-start-10"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <p className="mb-4 flex items-center gap-2 text-accent">
            <span className="anim-blink h-1.5 w-1.5 rounded-full bg-accent" /> LiDAR · tarama
          </p>
          <dl className="space-y-2.5">
            {readouts.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-6 border-b border-line pb-2.5 last:border-0 last:pb-0">
                <dt className="text-mute">{k}</dt>
                <dd className="text-right text-bone">{v}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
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
