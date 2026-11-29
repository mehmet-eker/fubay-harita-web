import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { phases } from '../../data/content'
import MediaPlaceholder from '../ui/MediaPlaceholder'

const ROAD = 'M100 0 C 170 110, 30 230, 100 340 S 170 560, 100 670 S 30 880, 100 1000'

/** Scroll ile senkron ilerleyen dikey güzergah: alt temel üstüne asfalt "serilir", finişer işaretçisi yolu takip eder. */
function RoadRail({ progress }: { progress: MotionValue<number> }) {
  const pathRef = useRef<SVGPathElement>(null)
  const [pos, setPos] = useState({ x: 50, y: 0 })
  const [prog, setProg] = useState(0)

  const update = (v: number) => {
    const p = pathRef.current
    if (!p) return
    const len = p.getTotalLength()
    const pt = p.getPointAtLength(len * Math.max(0, Math.min(1, v)))
    setPos({ x: (pt.x / 200) * 100, y: (pt.y / 1000) * 100 })
    setProg(v)
  }
  useMotionValueEvent(progress, 'change', update)
  useEffect(() => update(progress.get()), []) // eslint-disable-line react-hooks/exhaustive-deps

  const km = useTransform(progress, (v) => {
    const m = Math.round(v * 14200)
    return `KM ${Math.floor(m / 1000)}+${String(m % 1000).padStart(3, '0')}`
  })

  return (
    <div className="relative h-full w-full">
      <svg viewBox="0 0 200 1000" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
        {/* alt temel (serilmemiş) */}
        <path d={ROAD} fill="none" stroke="#3a3027" strokeWidth="34" vectorEffect="non-scaling-stroke" className="[stroke-width:22px] md:[stroke-width:40px]" />
        {/* serilen asfalt */}
        <motion.path
          ref={pathRef}
          d={ROAD}
          fill="none"
          stroke="#1c1d1f"
          strokeWidth="34"
          vectorEffect="non-scaling-stroke"
          className="[stroke-width:22px] md:[stroke-width:40px]"
          style={{ pathLength: progress }}
        />
        {/* orta şerit (amber, ilerleme) */}
        <motion.path d={ROAD} fill="none" stroke="#F97316" strokeWidth="2.5" vectorEffect="non-scaling-stroke" style={{ pathLength: progress }} />
      </svg>

      {/* Aşama işaretçileri */}
      {phases.map((ph, i) => {
        const y = ((i + 0.5) / phases.length) * 100
        const on = prog * phases.length >= i + 0.5
        return (
          <div key={ph.no} className="absolute left-1/2 hidden -translate-y-1/2 md:block" style={{ top: `${y}%` }}>
            <div className={`ml-10 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.16em] transition-colors duration-500 ${on ? 'text-accent' : 'text-mute/60'}`}>
              {ph.no} · {ph.title}
            </div>
          </div>
        )
      })}

      {/* Finişer işaretçisi */}
      <div className="absolute z-10 -translate-x-1/2 -translate-y-1/2" style={{ left: `${pos.x}%`, top: `${pos.y}%` }}>
        <span className="block h-4 w-4 rotate-45 border-2 border-ink bg-accent glow-accent md:h-5 md:w-5" />
        <motion.span className="absolute left-7 top-1/2 hidden -translate-y-1/2 whitespace-nowrap bg-ink px-2 py-1 font-mono text-[10px] text-bone md:block">
          {km}
        </motion.span>
      </div>
    </div>
  )
}

function PhaseCard({ phase, index }: { phase: (typeof phases)[number]; index: number }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const speed = index % 2 ? 1.4 : 1
  const mediaY = useTransform(scrollYProgress, [0, 1], [90 * speed, -90 * speed])
  const numY = useTransform(scrollYProgress, [0, 1], [160, -160])
  const textY = useTransform(scrollYProgress, [0, 1], [40, -40])
  const flip = index % 2 === 1

  return (
    <article ref={ref} className="relative flex min-h-[90svh] items-center py-16">
      <motion.span
        style={{ y: numY }}
        className={`text-outline pointer-events-none absolute top-1/2 -translate-y-1/2 select-none font-display text-[clamp(8rem,22vw,22rem)] font-extrabold leading-none tracking-[-0.06em] ${
          flip ? 'left-0' : 'right-0'
        }`}
        aria-hidden
      >
        {phase.no}
      </motion.span>

      <div className={`relative grid w-full items-center gap-10 lg:grid-cols-2 ${flip ? 'lg:[&>*:first-child]:order-2' : ''}`}>
        <motion.div style={{ y: mediaY }}>
          {/* GÖRSEL: {phase.media} — src="/images/insaat/phase-0X.jpg" */}
          <MediaPlaceholder ratio="4/3" label={phase.media} tone="warm" className="border border-line" />
        </motion.div>

        <motion.div style={{ y: textY }}>
          <p className="font-mono text-xs tracking-[0.16em] text-accent">AŞAMA {phase.no}</p>
          <h3 className="mt-3 font-display text-5xl font-extrabold tracking-[-0.04em] md:text-7xl">{phase.title}</h3>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-mute">{phase.text}</p>
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {phase.specs.map((s) => (
              <li key={s} className="flex items-center justify-between py-3 font-mono text-[11px] uppercase tracking-[0.14em]">
                <span className="text-bone/85">{s}</span>
                <span className="h-1.5 w-1.5 bg-accent" />
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </article>
  )
}

export default function RoadPhases() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start center', 'end center'] })

  return (
    <section ref={ref} className="relative border-t border-line">
      <div className="mx-auto max-w-[1600px] px-4 pt-24 md:px-8 md:pt-36">
        <p className="eyebrow flex items-center gap-3">
          <span className="text-accent">03</span>
          <span className="h-px w-8 bg-line-strong" />
          Proje aşamaları
        </p>
        <h2 className="display-lg mt-6 max-w-4xl">
          Kazıdan asfalta,
          <br />
          <span className="text-outline">tek güzergah.</span>
        </h2>
      </div>

      <div className="mx-auto grid max-w-[1600px] grid-cols-[44px_minmax(0,1fr)] gap-5 px-4 md:grid-cols-[220px_minmax(0,1fr)] md:gap-12 md:px-8">
        <div className="relative">
          <div className="sticky top-0 h-[100svh] py-[14svh]">
            <RoadRail progress={scrollYProgress} />
          </div>
        </div>
        <div>
          {phases.map((p, i) => (
            <PhaseCard key={p.no} phase={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
