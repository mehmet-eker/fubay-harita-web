import { motion } from 'framer-motion'
import { workAreas } from '../../data/content'

// Fotoğraf yokken her alanın kendi deseni (index.css → pattern-*)
const patternFor: Record<string, string> = {
  Yol: 'pattern-road',
  Parke: 'pattern-paver',
  Kaldırım: 'pattern-curb',
  Peyzaj: 'pattern-green',
  Altyapı: 'bg-grid bg-ink-3',
}

/**
 * Uygulama alanları — sade bir ızgara.
 * (Eskiden dikey kaydırmayı yatay harekete çeviren sabit bir şeritti; kullanıcılar sağa-sola
 * kaydırmaya çalışıp karıştırdığı için normal akışa alındı.)
 */
export default function ProjectsStrip() {
  return (
    <section className="relative border-t border-line py-24 md:py-32">
      <div className="mx-auto max-w-[1600px] px-4 md:px-8">
        <p className="eyebrow flex items-center gap-3">
          <span className="text-accent">04</span>
          <span className="h-px w-8 bg-line-strong" />
          Uygulama alanları
        </p>
        <h2 className="display-lg mt-5">Sahadan.</h2>

        <div className="mt-12 grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-5">
          {workAreas.map((a, i) => (
            <motion.article
              key={a.title}
              className={i === workAreas.length - 1 ? 'col-span-2 lg:col-span-1' : ''}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-8%' }}
              transition={{ duration: 0.7, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
            >
              <div
                className={`relative w-full overflow-hidden border border-line bg-ink-2 ${
                  i === workAreas.length - 1 ? 'aspect-[2/1] lg:aspect-[4/5]' : 'aspect-[4/5]'
                }`}
              >
                {/* GÖRSEL: content.ts → workAreas içinde bu alana src verin (ör. /images/insaat/parke-01.jpg) */}
                {a.src ? (
                  <img src={a.src} alt={a.title} loading="lazy" decoding="async" style={{ objectPosition: a.pos }} className="h-full w-full object-cover" />
                ) : (
                  <div className={`h-full w-full ${patternFor[a.type] ?? 'bg-grid'}`} />
                )}
                <span className="absolute left-3 top-3 bg-accent px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink md:left-4 md:top-4">
                  {a.type}
                </span>
              </div>
              <h3 className="mt-4 text-lg font-bold tracking-[-0.02em] md:text-xl">{a.title}</h3>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
