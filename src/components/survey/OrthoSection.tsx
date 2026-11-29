import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useRef } from 'react'

const COLS = 8
const ROWS = 5
const START = 0.08
const END = 0.85

/** Uçuş sırası: "çim biçme" (serpantin) rotası — gerçek fotogrametri uçuşu gibi */
const order = Array.from({ length: ROWS }, (_, r) =>
  Array.from({ length: COLS }, (_, c) => r * COLS + (r % 2 ? COLS - 1 - c : c)),
).flat()

function Tile({ index, progress }: { index: number; progress: MotionValue<number> }) {
  const step = (END - START) / (COLS * ROWS)
  const at = START + order.indexOf(index) * step
  const opacity = useTransform(progress, [at, at + step * 1.5], [1, 0])
  return <motion.div className="border border-[rgb(56_189_248/0.16)] bg-ink" style={{ opacity }} />
}

export default function OrthoSection() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  // Drone'un serpantin rota üzerindeki konumu
  const flightIndex = useTransform(scrollYProgress, [START, END], [0, COLS * ROWS - 1], { clamp: true })
  const left = useTransform(flightIndex, (v) => {
    const r = Math.floor(v / COLS)
    const c = v % COLS
    return `${(((r % 2 ? COLS - 1 - c : c) + 0.5) / COLS) * 100}%`
  })
  const top = useTransform(flightIndex, (v) => `${((Math.min(ROWS - 1, Math.floor(v / COLS)) + 0.5) / ROWS) * 100}%`)
  const coverage = useTransform(scrollYProgress, [START, END], [0, 100], { clamp: true })
  const coverageLabel = useTransform(coverage, (v) => `%${Math.round(v)}`)
  const photos = useTransform(coverage, (v) => Math.round(v * 6.4).toLocaleString('tr-TR'))

  return (
    <section ref={ref} className="relative h-[260vh] border-t border-line">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden py-20">
        <div className="mx-auto grid w-full max-w-[1600px] items-center gap-10 px-4 md:px-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow flex items-center gap-3">
              <span className="text-accent">03</span>
              <span className="h-px w-8 bg-line-strong" />
              Ortofoto harita
            </p>
            <h2 className="display-lg mt-5 !text-[clamp(2.2rem,3.5vw,4rem)]">
              Ortofoto
              <br />
              <span className="text-accent">harita.</span>
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-mute">
              RTK'lı İHA ile ölçekli, ölçülebilir hava görüntüsü.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="relative aspect-[16/10] max-h-[64svh] w-full overflow-hidden border border-line">
              {/* Fotoğraf: Unsplash (ücretsiz lisans) — gerçek bir ortofoto mozaiğinizle değiştirin */}
              <img src="/images/harita/ortofoto-tarla.jpg" alt="Tarım arazisinin dikey hava görüntüsü" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
              {/* Uçuş karoları — drone geçtikçe açılır */}
              <div className="absolute inset-0 grid" style={{ gridTemplateColumns: `repeat(${COLS},1fr)`, gridTemplateRows: `repeat(${ROWS},1fr)` }}>
                {Array.from({ length: COLS * ROWS }, (_, i) => (
                  <Tile key={i} index={i} progress={scrollYProgress} />
                ))}
              </div>
              {/* Drone */}
              {/* Drone — görüş alanı karesi bir karonun boyutunda; her ekranda karolarla birlikte ölçeklenir */}
              <motion.div
                className="pointer-events-none absolute z-10 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center"
                style={{ left, top, width: `${100 / COLS}%`, height: `${100 / ROWS}%` }}
              >
                <span className="absolute -inset-[12%] border border-accent/70 bg-accent/10" />
                <span className="relative block h-2 w-2 rotate-45 bg-accent glow-accent md:h-3 md:w-3" />
              </motion.div>
              <div className="absolute bottom-3 left-3 flex gap-4 bg-ink/85 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] backdrop-blur">
                <span>
                  Kapsama <motion.span className="text-accent">{coverageLabel}</motion.span>
                </span>
                <span>
                  Fotoğraf <motion.span className="text-bone">{photos}</motion.span>
                </span>
              </div>
              <span className="absolute right-3 top-3 bg-ink/85 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-mute">Örnek görünüm</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
