import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useMemo, useRef } from 'react'
import { orthoSpecs, orthoUses } from '../../data/content'

const COLS = 8
const ROWS = 5
const START = 0.08
const END = 0.85

/** Uçuş sırası: "çim biçme" (serpantin) rotası — gerçek fotogrametri uçuşu gibi */
const order = Array.from({ length: ROWS }, (_, r) =>
  Array.from({ length: COLS }, (_, c) => r * COLS + (r % 2 ? COLS - 1 - c : c)),
).flat()

function rand(seed: number) {
  let s = seed
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646
}

/**
 * Sentetik ortofoto (tarla parselleri, yol, dere, yapılar).
 * GÖRSEL: Gerçek bir ortofoto mozaiği ile değiştirin → <img src="/images/harita/ortofoto.jpg" className="absolute inset-0 h-full w-full object-cover" />
 */
function FakeOrtho() {
  const parcels = useMemo(() => {
    const r = rand(7)
    const tones = ['#4b5a3a', '#5d6b44', '#6f6a45', '#7a7050', '#3f4f33', '#837a5c', '#56633f']
    const out: { x: number; y: number; w: number; h: number; c: string; rot: number }[] = []
    for (let y = 0; y < 500; y += 50 + r() * 30) {
      for (let x = 0; x < 800; x += 60 + r() * 70) {
        out.push({ x, y, w: 60 + r() * 80, h: 50 + r() * 40, c: tones[Math.floor(r() * tones.length)], rot: (r() - 0.5) * 6 })
      }
    }
    return out
  }, [])
  const houses = useMemo(() => {
    const r = rand(99)
    return Array.from({ length: 26 }, () => ({ x: 470 + r() * 160, y: 60 + r() * 150, s: 8 + r() * 10 }))
  }, [])
  return (
    <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
      <rect width="800" height="500" fill="#4a5638" />
      {parcels.map((p, i) => (
        <rect key={i} x={p.x} y={p.y} width={p.w} height={p.h} fill={p.c} stroke="#2f3a24" strokeWidth="1.5" transform={`rotate(${p.rot} ${p.x} ${p.y})`} />
      ))}
      {/* dere */}
      <path d="M-10 420 C 120 380, 200 470, 330 420 S 520 330, 640 380 S 780 470, 820 440" stroke="#2b4a55" strokeWidth="14" fill="none" />
      {/* yol */}
      <path d="M-10 120 C 200 140, 360 60, 520 150 S 720 260, 820 230" stroke="#b9b4a6" strokeWidth="11" fill="none" />
      <path d="M-10 120 C 200 140, 360 60, 520 150 S 720 260, 820 230" stroke="#8f8a7c" strokeWidth="1" strokeDasharray="10 10" fill="none" />
      {/* yapılar */}
      {houses.map((h, i) => (
        <rect key={i} x={h.x} y={h.y} width={h.s} height={h.s * 0.8} fill="#c9c2b4" stroke="#6b665c" />
      ))}
    </svg>
  )
}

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
              Gökyüzünden
              <br />
              <span className="text-accent">ölçekli</span> görüntü.
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-mute">
              RTK'lı İHA'larımızla bindirmeli uçuşlar yapıyor, yüzlerce fotoğrafı tek bir georeferanslı, ölçülebilir ortofoto mozaiğe dönüştürüyoruz.
            </p>
            <dl className="mt-8 grid grid-cols-2 gap-px border border-line bg-line">
              {orthoSpecs.map((s) => (
                <div key={s.k} className="bg-ink px-4 py-3">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-mute">{s.k}</dt>
                  <dd className="mt-1 text-sm font-semibold">{s.v}</dd>
                </div>
              ))}
            </dl>
            <ul className="mt-6 flex flex-wrap gap-2">
              {orthoUses.map((u) => (
                <li key={u} className="rounded-full border border-line-strong px-3 py-1.5 text-xs text-bone/80">
                  {u}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-8">
            <div className="relative aspect-[16/10] max-h-[64svh] w-full overflow-hidden border border-line">
              <FakeOrtho />
              {/* Uçuş karoları — drone geçtikçe açılır */}
              <div className="absolute inset-0 grid" style={{ gridTemplateColumns: `repeat(${COLS},1fr)`, gridTemplateRows: `repeat(${ROWS},1fr)` }}>
                {Array.from({ length: COLS * ROWS }, (_, i) => (
                  <Tile key={i} index={i} progress={scrollYProgress} />
                ))}
              </div>
              {/* Drone */}
              <motion.div className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2" style={{ left, top }}>
                <span className="absolute left-1/2 top-1/2 h-20 w-24 -translate-x-1/2 -translate-y-1/2 border border-accent/70 bg-accent/10" />
                <span className="relative block h-3 w-3 rotate-45 bg-accent glow-accent" />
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
