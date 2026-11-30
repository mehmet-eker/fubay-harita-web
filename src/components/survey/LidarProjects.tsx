import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { company, fieldPhotos, lidarProjects } from '../../data/content'
import PointCloud from './PointCloud'

const ease = [0.16, 1, 0.3, 1] as const

function ProjectCard({ p, i }: { p: (typeof lidarProjects)[number]; i: number }) {
  return (
    <motion.article
      className="group overflow-hidden border border-line bg-ink-2"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10%' }}
      transition={{ duration: 0.8, delay: i * 0.1, ease }}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-ink">
        {p.image ? (
          <img
            src={p.image}
            alt={p.media}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        ) : (
          // Fotoğraf yoksa projenin çıktısını (nokta bulutu) canlı göster
          <PointCloud variant="scene" count={18000} zoom={0.5} offsetY={0.06} className="cursor-crosshair" />
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 bg-accent px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink">{p.place}</span>
      </div>
      <div className="grid gap-6 p-6 md:grid-cols-[1fr_auto] md:p-8">
        <div>
          <h3 className="text-2xl font-bold tracking-[-0.02em] md:text-3xl">{p.title}</h3>
          <p className="mt-2 text-mute">{p.text}</p>
        </div>
        <div className="md:text-right">
          <p className="font-display text-5xl font-extrabold tracking-[-0.04em] text-accent">{p.metric}</p>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-mute">{p.metricLabel}</p>
        </div>
      </div>
    </motion.article>
  )
}

/** Gerçek saha işleri ve fotoğrafları (kaynak: şirketin LinkedIn paylaşımları). */
export default function LidarProjects() {
  return (
    <section className="relative border-t border-line py-24 md:py-32">
      <div className="mx-auto max-w-[1600px] px-4 md:px-8">
        <p className="eyebrow flex items-center gap-3">
          <span className="text-accent">06</span>
          <span className="h-px w-8 bg-line-strong" />
          Projeler
        </p>
        <h2 className="display-lg mt-6">Sahadan.</h2>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {lidarProjects.map((p, i) => (
            <ProjectCard key={p.title} p={p} i={i} />
          ))}
        </div>

        {/* Saha fotoğrafları — LinkedIn ve Instagram paylaşımlarından */}
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-6">
          {fieldPhotos.map((f, i) => (
            <motion.figure
              key={f.src}
              className="group relative aspect-[3/4] overflow-hidden border border-line bg-ink-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-5%' }}
              transition={{ duration: 0.7, delay: i * 0.07, ease }}
            >
              <img
                src={f.src}
                alt={f.caption}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 pt-10 font-mono text-[10px] uppercase tracking-[0.14em] text-white md:p-4 md:pt-12">
                {f.caption}
              </figcaption>
            </motion.figure>
          ))}
        </div>

        {/* Sosyal medya — sade, marka renginde küçük ikonlu bağlantılar */}
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <span className="eyebrow mr-2">Sahadan güncel paylaşımlar</span>
          <a
            href={company.linkedin}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-3 rounded-full border border-line-strong py-1.5 pl-1.5 pr-4 text-sm font-semibold transition-colors hover:border-[#0a66c2]"
          >
            <span className="grid h-8 w-8 place-items-center rounded-full bg-[#0a66c2] font-display text-[13px] font-extrabold text-white">in</span>
            LinkedIn
            <ArrowUpRight className="h-4 w-4 text-mute transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-bone" />
          </a>
          <a
            href={company.instagram}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-3 rounded-full border border-line-strong py-1.5 pl-1.5 pr-4 text-sm font-semibold transition-colors hover:border-[#dd2a7b]"
          >
            <span className="grid h-8 w-8 place-items-center rounded-full bg-[linear-gradient(45deg,#f58529,#dd2a7b_55%,#8134af)] text-white">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </span>
            @fubayharita
            <ArrowUpRight className="h-4 w-4 text-mute transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-bone" />
          </a>
        </div>
      </div>
    </section>
  )
}
