import { motion } from 'framer-motion'
import { surveyStats } from '../../data/content'
import Counter from '../ui/Counter'
import PointCloud from './PointCloud'

export default function PointCloudSection() {
  return (
    <section className="relative overflow-hidden border-t border-line bg-ink-2">
      <div className="mx-auto grid max-w-[1600px] items-center gap-12 px-4 py-24 md:grid-cols-12 md:px-8 md:py-32">
        <div className="md:col-span-5">
          <p className="eyebrow flex items-center gap-3">
            <span className="text-accent">02</span>
            <span className="h-px w-8 bg-line-strong" />
            3D Nokta Bulutu
          </p>
          <motion.h2
            className="display-lg mt-6"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-15%' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            3D nokta
            <br />
            <span className="text-accent">bulutu.</span>
          </motion.h2>
          <p className="mt-8 max-w-md leading-relaxed text-mute">
            Her nokta bir lazer ölçümü. Sürükleyerek döndürün.
          </p>
        </div>

        <div className="relative md:col-span-7">
          <div className="relative aspect-square w-full border border-line bg-ink sm:aspect-[4/3]">
            <div className="absolute inset-0 bg-grid opacity-50" />
            <PointCloud variant="scene" className="relative" count={40000} zoom={0.44} offsetY={0.06} draggable />
            <span className="pointer-events-none absolute left-4 top-4 hidden font-mono sm:block text-[10px] uppercase tracking-[0.16em] text-mute">LAS 1.4 · ~40K nokta · yükseklik renkli</span>
            <span className="pointer-events-none absolute right-4 top-4 flex items-center gap-1.5 bg-accent px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink">
              ↔ Sürükle · döndür
            </span>
            <span className="absolute bottom-4 right-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-mute">
              <span className="h-2 w-10" style={{ background: 'linear-gradient(90deg,#2648a8,#1e84cd,#22b8be,#3ebe78,#a8ce48,#ecc440,#ee802e)' }} /> Yükseklik
            </span>
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto grid max-w-[1600px] grid-cols-2 md:grid-cols-4">
          {surveyStats.map((s, i) => (
            <div key={s.label} className={`px-4 py-10 md:px-8 md:py-14 ${i > 0 ? 'md:border-l md:border-line' : ''} ${i % 2 ? 'border-l border-line' : ''} ${i > 1 ? 'border-t border-line md:border-t-0' : ''}`}>
              <Counter {...s} className="font-display text-[2rem] font-extrabold tracking-[-0.04em] sm:text-4xl lg:text-5xl xl:text-6xl" />
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-mute">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
