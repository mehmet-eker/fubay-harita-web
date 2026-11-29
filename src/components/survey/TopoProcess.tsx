import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { useRef, useState } from 'react'
import TopoLines from './TopoLines'

const steps = [
  { t: 'Uçuş planı & GNSS / PPK', d: 'Alan veya koridor uçuşu, nokta yoğunluğu ve şerit bindirmesi projeye göre planlanır; yer kontrol noktaları kurulur.' },
  { t: 'İHA LiDAR tarama', d: 'Lazer sensör saniyede yüz binlerce ölçüm alır; çoklu yansıma ile bitki örtüsünün altındaki zemine ulaşılır.' },
  { t: 'Nokta bulutu işleme', d: 'Şerit eşleme, gürültü temizliği ve zemin / bitki / yapı / iletken sınıflandırması yapılır.' },
  { t: 'DTM, kontur & teslim', d: 'Zemin noktalarından DTM ve konturlar üretilir; halihazır harita, kesit ve LAS çıktıları CAD/GIS formatında teslim edilir.' },
]

/** Scroll ile topografik çizgilerin çizildiği, adım adım iş akışı bölümü. */
export default function TopoProcess() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const [active, setActive] = useState(0)
  useMotionValueEvent(scrollYProgress, 'change', (v) => setActive(Math.min(steps.length - 1, Math.floor(v * steps.length * 0.999))))
  const bar = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <section ref={ref} className="relative h-[300vh] border-t border-line">
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <div className="absolute inset-0 md:left-[38%]">
          <TopoLines progress={scrollYProgress} className="h-full w-full" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/30 to-transparent md:via-transparent" />
        </div>

        <div className="relative mx-auto w-full max-w-[1600px] px-4 md:px-8">
          <div className="max-w-md">
            <p className="eyebrow flex items-center gap-3">
              <span className="text-accent">06</span>
              <span className="h-px w-8 bg-line-strong" />
              İş akışı
            </p>
            <h2 className="display-lg mt-6">
              Nokta bulutundan
              <br />
              konturlara.
            </h2>

            <div className="relative mt-12 pl-6">
              <div className="absolute left-0 top-0 h-full w-px bg-line-strong" />
              <motion.div className="absolute left-0 top-0 w-px bg-accent" style={{ height: bar }} />
              <ol className="space-y-6">
                {steps.map((s, i) => (
                  <li key={s.t} className="transition-opacity duration-500" style={{ opacity: i === active ? 1 : 0.3 }}>
                    <p className="font-mono text-[11px] tracking-[0.16em] text-accent">0{i + 1}</p>
                    <p className="mt-1 text-xl font-bold tracking-[-0.02em]">{s.t}</p>
                    <motion.p
                      className="overflow-hidden text-sm leading-relaxed text-mute"
                      animate={{ height: i === active ? 'auto' : 0, opacity: i === active ? 1 : 0 }}
                      transition={{ duration: 0.45 }}
                    >
                      <span className="block pt-2">{s.d}</span>
                    </motion.p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
