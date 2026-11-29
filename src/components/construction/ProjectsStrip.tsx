import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useLayoutEffect, useRef, useState } from 'react'
import { projects } from '../../data/content'
import MediaPlaceholder from '../ui/MediaPlaceholder'

/** Dikey scroll'u yatay harekete çeviren, sabitlenmiş proje şeridi. */
export default function ProjectsStrip() {
  const ref = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [distance, setDistance] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance])
  const bar = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  useLayoutEffect(() => {
    const measure = () => {
      if (track.current) setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth))
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  return (
    <section ref={ref} className="relative border-t border-line" style={{ height: `calc(100svh + ${distance}px)` }}>
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
        <div className="mx-auto mb-10 flex w-full max-w-[1600px] items-end justify-between gap-6 px-4 md:px-8">
          <div>
            <p className="eyebrow flex items-center gap-3">
              <span className="text-accent">04</span>
              <span className="h-px w-8 bg-line-strong" />
              Seçili projeler
            </p>
            <h2 className="display-lg mt-5">Sahadan kareler.</h2>
          </div>
          <div className="hidden w-48 md:block">
            <div className="h-px w-full bg-line-strong">
              <motion.div className="h-px bg-accent" style={{ width: bar }} />
            </div>
            <p className="mt-2 text-right font-mono text-[10px] uppercase tracking-[0.16em] text-mute">{projects.length} proje</p>
          </div>
        </div>

        <motion.div ref={track} style={{ x }} className="flex w-max gap-5 px-4 md:gap-8 md:px-8">
          {projects.map((p, i) => (
            <article key={p.title} className="group w-[78vw] shrink-0 sm:w-[46vw] lg:w-[30vw]">
              {/* GÖRSEL: {p.title} proje fotoğrafı — src="/images/projeler/0X.jpg" */}
              <MediaPlaceholder ratio="4/5" label={`${p.title} — ${p.place}`} tone={i % 2 ? 'neutral' : 'warm'} className="max-h-[54svh] w-full border border-line">
                <span className="absolute left-4 top-4 border border-line-strong bg-ink/80 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-bone">
                  {p.type}
                </span>
              </MediaPlaceholder>
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold tracking-[-0.02em] md:text-2xl">{p.title}</h3>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-mute">
                    {p.place} · {p.km} · {p.year}
                  </p>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-mute transition-colors group-hover:text-accent" />
              </div>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
