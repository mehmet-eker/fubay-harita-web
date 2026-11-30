import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { aboutStats, workRegions, type Sector } from '../../data/content'
import { isTouch } from '../../lib/device'
import Counter from '../ui/Counter'

// Kayan bant, bulunulan bölüme göre değişir
const bandWords: Record<Sector, string[]> = {
  harita: ['LiDAR', 'Nokta Bulutu', 'Ortofoto', '3D Arazi Modeli', 'Halihazır Harita', 'Fotogrametri'],
  insaat: ['Yol Yapımı', 'Çevre Düzenleme', 'Parke & Tretuvar', 'Altyapı', 'İçme Suyu', 'Kanalizasyon'],
}

/** "Rakamlarla FUBAY" — her iki deneyimin altında ortak kurumsal güven bandı. */
export default function AboutStats({ sector }: { sector: Sector }) {
  const words = bandWords[sector]
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-30%'])

  return (
    <section ref={ref} id="hakkimizda" className="relative overflow-hidden border-t border-line py-24 md:py-36">
      {/* Scroll ile kayan sektör bandı */}
      <motion.div style={isTouch ? undefined : { x }} className={`mb-20 flex w-max ${isTouch ? 'anim-marquee' : ''} whitespace-nowrap font-display text-[clamp(3rem,8vw,8rem)] font-extrabold leading-none tracking-[-0.04em] md:mb-28`}>
        {[...words, ...words].map((w, i) => (
          <span key={i} className="flex items-center">
            <span className={i % 2 ? 'text-outline' : 'text-bone'}>{w}</span>
            <span className="mx-8 inline-block h-3 w-3 bg-accent md:mx-12 md:h-4 md:w-4" />
          </span>
        ))}
      </motion.div>

      <div className="mx-auto grid max-w-[1600px] gap-16 px-4 md:grid-cols-12 md:px-8">
        <div className="md:col-span-5">
          <p className="eyebrow flex items-center gap-3">
            <span className="text-accent">FUBAY</span>
            <span className="h-px w-8 bg-line-strong" />
            Rakamlarla
          </p>
          <motion.p
            className="mt-8 text-balance text-2xl font-medium leading-snug md:text-3xl"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-15%' }}
            transition={{ duration: 0.8 }}
          >
            Ölçen ve inşa eden mühendislik. Araziyi milimetrik veriyle okuyor, projeyi aynı veriyle sahada hayata geçiriyoruz.
          </motion.p>
          <p className="mt-6 max-w-md leading-relaxed text-mute">
            {/* METİN: Kuruluş hikayesi, belgeler (ISO 9001, vb.) ve referans kurumlar buraya. */}
            Kamu ve özel sektör için harita, altyapı ve üstyapı projelerinde; planlamadan teslimata kadar tek sorumluluk, tek veri zinciri.
          </p>
          <p className="eyebrow mt-10">Sahada olduğumuz iller</p>
          <p className="mt-3 max-w-md text-2xl font-bold tracking-[-0.02em] text-bone">{workRegions}</p>
        </div>

        <div className="grid grid-cols-2 gap-px self-end overflow-hidden border border-line bg-line md:col-span-7">
          {aboutStats.map((s, i) => (
            <motion.div
              key={s.label}
              className="bg-ink p-6 md:p-10"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <Counter {...s} className="font-display text-[2rem] font-extrabold tracking-[-0.04em] sm:text-4xl lg:text-5xl xl:text-6xl" />
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-mute">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
