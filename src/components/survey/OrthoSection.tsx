import { motion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion'
import { useRef } from 'react'

const COLS = 6
const ROWS = 4
const START = 0.05
const END = 0.8

/** Uçuş sırası: "çim biçme" (serpantin) rotası — gerçek fotogrametri uçuşu gibi */
const order = Array.from({ length: ROWS }, (_, r) =>
  Array.from({ length: COLS }, (_, c) => r * COLS + (r % 2 ? COLS - 1 - c : c)),
).flat()

// Karo, drone'un kendisiyle aynı değerden (yumuşatılmış rota konumu) açılır: drone üstüne geldiğinde açılır, önden değil
function Tile({ index, flight }: { index: number; flight: MotionValue<number> }) {
  const k = order.indexOf(index)
  const opacity = useTransform(flight, [k - 0.35, k + 0.25], [1, 0])
  return <motion.div className="border border-[rgb(var(--color-accent-rgb)/0.16)] bg-ink" style={{ opacity }} />
}

/**
 * Minimal, üstten görünüş endüstriyel quadcopter (Matrice tarzı): ortada uzun gövde,
 * çapraz kollar, sade pervane izleri. Burnu yukarı bakar; yön, dışarıdan döndürülür.
 */
function Drone() {
  const motors = [
    [24, 26],
    [76, 26],
    [24, 74],
    [76, 74],
  ]
  return (
    <svg viewBox="0 0 100 100" className="h-full max-h-32 w-auto overflow-visible drop-shadow-[0_6px_6px_rgba(0,0,0,0.55)]" aria-hidden>
      {/* kollar */}
      <path d="M24 26 L50 44 L76 26 M24 74 L50 56 L76 74" fill="none" stroke="#2a2e34" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      {motors.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          {/* sabit, sade pervane izi (dönen kanat yok — dikkat dağıtmasın) */}
          <circle cx={x} cy={y} r="16" fill="rgb(255 255 255 / 0.08)" stroke="rgb(255 255 255 / 0.25)" strokeWidth="0.8" />
          <circle cx={x} cy={y} r="3.6" fill="#2a2e34" stroke="#59606a" strokeWidth="1" />
        </g>
      ))}
      {/* gövde */}
      <rect x="40" y="30" width="20" height="40" rx="6" fill="#2a2e34" stroke="#59606a" strokeWidth="1" />
      <rect x="44" y="36" width="12" height="14" rx="2.5" fill="#3a4048" />
      {/* burun: yön ışıkları + gimbal */}
      <circle cx="45" cy="27" r="1.8" fill="var(--color-accent)" />
      <circle cx="55" cy="27" r="1.8" fill="var(--color-accent)" />
      <rect x="46" y="22" width="8" height="6" rx="2" fill="#15181c" />
    </svg>
  )
}

/**
 * Rota: her satırda yatay ilerler; satır sonunda bir birimlik dönüşle aşağı iner,
 * bu sırada burnu gittiği yöne döner (0° = yukarı, 90° = sağ, 180° = aşağı, 270° = sol).
 */
function flightPose(p: number) {
  const r = Math.min(ROWS - 1, Math.floor(p / COLS))
  const f = p - r * COLS
  const rightward = r % 2 === 0
  if (f <= COLS - 1 || r === ROWS - 1) {
    const c = Math.min(f, COLS - 1)
    return { x: rightward ? c : COLS - 1 - c, y: r, heading: rightward ? 90 : 270 }
  }
  const t = f - (COLS - 1) // 0..1: köşeyi dönme
  const e = t * t * (3 - 2 * t)
  return {
    x: rightward ? COLS - 1 : 0,
    y: r + e,
    // sağa giderken saat yönünde (90→180→270), sola giderken tersine (270→180→90)
    heading: rightward ? 90 + 180 * e : 270 - 180 * e,
  }
}

export default function OrthoSection() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  // Drone'un serpantin rota üzerindeki konumu — yayla yumuşatılır ki dönüşler akıcı olsun
  const flightRaw = useTransform(scrollYProgress, [START, END], [0, COLS * ROWS - 1], { clamp: true })
  const flightIndex = useSpring(flightRaw, { stiffness: 140, damping: 26, mass: 0.6 })
  const left = useTransform(flightIndex, (v) => `${((flightPose(v).x + 0.5) / COLS) * 100}%`)
  const top = useTransform(flightIndex, (v) => `${((flightPose(v).y + 0.5) / ROWS) * 100}%`)
  const heading = useTransform(flightIndex, (v) => flightPose(v).heading)
  const coverage = useTransform(scrollYProgress, [START, END], [0, 100], { clamp: true })
  const coverageLabel = useTransform(coverage, (v) => `%${Math.round(v)}`)
  const photos = useTransform(coverage, (v) => Math.round(v * 6.4).toLocaleString('tr-TR'))

  return (
    <section ref={ref} className="relative h-[170vh] border-t border-line">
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
            <div className="relative aspect-[2000/1090] max-h-[64svh] w-full overflow-hidden border border-line">
              {/* Fubay'ın kendi çalışması: D-100 karayolu kavşağı ortofotosu + halihazır harita çizimi (2000×1090, sıkıştırılmadan) */}
              <img
                src="/images/harita/ortofoto-d100.webp"
                width={2000}
                height={1090}
                alt="D-100 karayolu ve Atatürk Caddesi kavşağının ortofoto haritası, üzerinde halihazır harita çizimi"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
              {/* Uçuş karoları — drone geçtikçe açılır */}
              <div className="absolute inset-0 grid" style={{ gridTemplateColumns: `repeat(${COLS},1fr)`, gridTemplateRows: `repeat(${ROWS},1fr)` }}>
                {Array.from({ length: COLS * ROWS }, (_, i) => (
                  <Tile key={i} index={i} flight={flightIndex} />
                ))}
              </div>
              {/* Drone — bir karonun boyutunda; gittiği yöne döner, köşelerde dönerek alt satıra iner */}
              <motion.div
                className="pointer-events-none absolute z-10 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center"
                style={{ left, top, width: `${100 / COLS}%`, height: `${100 / ROWS}%` }}
              >
                <motion.div className="flex h-full w-full items-center justify-center" style={{ rotate: heading }}>
                  <Drone />
                </motion.div>
              </motion.div>
              <div className="absolute bottom-3 left-3 flex gap-4 bg-ink/85 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] backdrop-blur">
                <span>
                  Kapsama <motion.span className="text-accent">{coverageLabel}</motion.span>
                </span>
                <span>
                  Fotoğraf <motion.span className="text-bone">{photos}</motion.span>
                </span>
              </div>
              <a
                href="/images/harita/ortofoto-d100.webp"
                target="_blank"
                rel="noreferrer"
                className="absolute right-3 top-3 z-20 bg-ink/85 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-bone backdrop-blur transition-colors hover:bg-accent hover:text-ink"
              >
                Tam boyut ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
