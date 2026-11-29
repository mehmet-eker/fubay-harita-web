import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useMemo, useRef } from 'react'
import { scanTags } from '../../data/content'
import { hill } from '../../lib/topo'
import MediaPlaceholder from '../ui/MediaPlaceholder'

const START = 0.1
const END = 0.9

function Tag({ tag, progress }: { tag: (typeof scanTags)[number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [tag.at, tag.at + 0.04], [0, 1])
  const scale = useTransform(progress, [tag.at, tag.at + 0.04], [0.85, 1])
  return (
    <motion.div className="absolute" style={{ left: tag.x, top: tag.y, opacity, scale, transformOrigin: 'left top' }}>
      <div className="flex items-start gap-2">
        <span className="mt-1 grid h-4 w-4 place-items-center border border-accent">
          <span className="h-1 w-1 bg-accent" />
        </span>
        <div className="border border-line-strong bg-ink/85 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] backdrop-blur">
          <span className="text-accent">{tag.label}</span>
          <span className="ml-2 hidden text-bone sm:inline">{tag.value}</span>
        </div>
      </div>
    </motion.div>
  )
}

/**
 * Lazer tarama çizgisi aşağı indikçe "ham" görüntünün altından
 * işlenmiş veri katmanı (yükseklik modeli + konturlar) ve teknik etiketler ortaya çıkar.
 */
export default function ScanReveal() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const pct = useTransform(scrollYProgress, [START, END], [0, 100], { clamp: true })
  const top = useTransform(pct, (v) => `${v}%`)
  const clip = useTransform(pct, (v) => `inset(0 0 ${100 - v}% 0)`)
  const area = useTransform(pct, (v) => (v * 1.284).toLocaleString('tr-TR', { minimumFractionDigits: 1, maximumFractionDigits: 1 }))
  const points = useTransform(pct, (v) => Math.round(v * 41_280).toLocaleString('tr-TR'))
  const pctLabel = useTransform(pct, (v) => `${Math.round(v)}%`)
  const contours = useMemo(() => [...hill(420, 300, 280, 10, 211), ...hill(1150, 520, 260, 8, 301)], [])

  return (
    <section ref={ref} className="relative h-[260vh] border-t border-line">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden py-20">
        <div className="mx-auto w-full max-w-[1600px] px-4 md:px-8">
          <div className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow flex items-center gap-3">
                <span className="text-accent">05</span>
                <span className="h-px w-8 bg-line-strong" />
                Nokta bulutu sınıflandırma
              </p>
              <h2 className="display-lg mt-5">Ham lazerden anlamlı veriye.</h2>
            </div>
            <dl className="grid grid-cols-3 gap-6 font-mono text-[11px] uppercase tracking-[0.14em] md:gap-10">
              <div>
                <dt className="text-mute">Tarama</dt>
                <motion.dd className="mt-1 text-xl text-bone md:text-2xl">{pctLabel}</motion.dd>
              </div>
              <div>
                <dt className="text-mute">Alan (ha)</dt>
                <motion.dd className="mt-1 text-xl text-bone md:text-2xl">{area}</motion.dd>
              </div>
              <div>
                <dt className="text-mute">Nokta</dt>
                <motion.dd className="mt-1 text-xl text-accent md:text-2xl">{points}</motion.dd>
              </div>
            </dl>
          </div>

          <div className="force-dark theme-harita relative aspect-[4/5] max-h-[62svh] w-full overflow-hidden border border-line sm:aspect-[16/9]">
            {/* Alt katman: ham (sınıflandırılmamış) nokta bulutu */}
            {/* GÖRSEL: Ham LiDAR nokta bulutu ekran görüntüsü (yoğunluk/intensity renkli). src="/images/survey/raw-cloud.jpg" */}
            <MediaPlaceholder label="Ham LiDAR nokta bulutu (sınıflandırılmamış)" tone="neutral" className="absolute inset-0" hideLabel>
              <div className="absolute inset-0 bg-[radial-gradient(rgb(200_215_230/.55)_1.2px,transparent_1.7px)] [background-size:7px_7px]" />
              <span className="absolute bottom-4 left-4 border border-line-strong bg-ink/80 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-mute">Ham nokta bulutu</span>
            </MediaPlaceholder>

            {/* Üst katman: işlenmiş veri — tarama çizgisi geçtikçe açılır */}
            <motion.div className="absolute inset-0" style={{ clipPath: clip }}>
              {/* GÖRSEL: Sınıflandırılmış nokta bulutu render'ı (zemin / bitki / yapı / iletken). src="/images/survey/classified-cloud.jpg" */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse at 28% 32%, rgba(34,211,238,.45), transparent 42%), radial-gradient(ellipse at 74% 62%, rgba(59,130,246,.4), transparent 38%), radial-gradient(ellipse at 50% 100%, rgba(16,185,129,.22), transparent 60%), linear-gradient(135deg,#0b1830,#070d17)',
                }}
              />
              {/* sınıf renkleriyle nokta dokusu */}
              <div className="absolute inset-0 bg-[radial-gradient(rgb(34_211_238/.75)_1px,transparent_1.5px)] [background-size:7px_7px] [mask-image:radial-gradient(ellipse_at_30%_35%,black,transparent_55%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(rgb(52_211_153/.7)_1px,transparent_1.5px)] [background-size:7px_7px] [background-position:3px_3px] [mask-image:radial-gradient(ellipse_at_72%_60%,black,transparent_45%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(rgb(147_197_253/.45)_1px,transparent_1.5px)] [background-size:7px_7px] [mask-image:linear-gradient(to_top,black,transparent_60%)]" />
              <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
                {contours.map((d, i) => (
                  <path key={i} d={d} fill="none" stroke={i % 4 === 0 ? 'rgb(235 232 226 / .5)' : 'rgb(235 232 226 / .2)'} strokeWidth={0.9} />
                ))}
              </svg>
              <span className="absolute right-4 top-4 bg-accent px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink">Sınıflandırılmış</span>
              <div className="absolute bottom-4 left-4 flex flex-wrap gap-3 font-mono text-[10px] uppercase tracking-[0.14em] text-bone/80">
                <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#93c5fd]" />Zemin</span>
                <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#34d399]" />Bitki</span>
                <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-accent" />Yapı / iletken</span>
              </div>
            </motion.div>

            {/* Teknik etiketler */}
            {scanTags.map((t) => (
              <Tag key={t.label} tag={t} progress={scrollYProgress} />
            ))}

            {/* Lazer tarama çizgisi */}
            <motion.div className="pointer-events-none absolute inset-x-0" style={{ top }}>
              <div className="h-px w-full bg-accent glow-accent" />
              <div className="h-16 w-full -translate-y-full bg-gradient-to-t from-accent/25 to-transparent" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
