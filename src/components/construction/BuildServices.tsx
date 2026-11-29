import { motion } from 'framer-motion'
import { BrickWall, Footprints, Route, Trees } from 'lucide-react'
import { buildServices, type BuildIcon } from '../../data/content'

const icons: Record<BuildIcon, typeof Route> = { Route, Trees, BrickWall, Footprints }

// Her hizmetin kendi küçük çizimi (index.css → pattern-*)
const patterns = {
  road: 'pattern-road',
  green: 'pattern-green',
  paver: 'pattern-paver',
  curb: 'pattern-curb',
} as const

/** İnşaat hizmetleri: yol, çevre düzenleme, parke taşı, kaldırım & bordür. */
export default function BuildServices() {
  return (
    <section className="relative border-t border-line py-24 md:py-32">
      <div className="mx-auto max-w-[1600px] px-4 md:px-8">
        <p className="eyebrow flex items-center gap-3">
          <span className="text-accent">02</span>
          <span className="h-px w-8 bg-line-strong" />
          Hizmetler
        </p>
        <h2 className="display-lg mt-6">Ne yapıyoruz?</h2>

        <div className="mt-14 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {buildServices.map((s, i) => {
            const Icon = icons[s.icon]
            return (
              <motion.article
                key={s.title}
                className="group relative bg-ink"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* GÖRSEL: Bu hizmete ait saha fotoğrafı gelince desen yerine <img> konabilir */}
                <div className="aspect-[16/9] overflow-hidden">
                  {s.src ? (
                    <img src={s.src} alt={s.title} loading="lazy" decoding="async" style={{ objectPosition: s.pos }} className="h-full w-full object-cover" />
                  ) : (
                    <div className={`h-full w-full ${patterns[s.pattern]}`} />
                  )}
                </div>
                <div className="p-7 md:p-8">
                  <Icon className="h-7 w-7 text-accent" strokeWidth={1.5} />
                  <h3 className="mt-6 text-xl font-bold tracking-[-0.02em]">{s.title}</h3>
                  <p className="mt-2 text-sm text-mute">{s.text}</p>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
