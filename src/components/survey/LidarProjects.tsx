import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { company, lidarProjects } from '../../data/content'
import MediaPlaceholder from '../ui/MediaPlaceholder'

function ProjectCard({ p, i }: { p: (typeof lidarProjects)[number]; i: number }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [60, -60])

  return (
    <motion.article
      ref={ref}
      className="group border border-line bg-ink-2"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10%' }}
      transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <motion.div style={{ y }} className="absolute -inset-y-16 inset-x-0">
          {/* GÖRSEL: {p.media} — src="/images/harita/lidar-0X.jpg" veya video="/videos/lidar-0X.mp4" */}
          <MediaPlaceholder label={p.media} tone="cool" className="h-full w-full">
            <div className="absolute inset-0 bg-[radial-gradient(rgb(var(--color-accent-rgb)/.4)_1px,transparent_1.5px)] [background-size:8px_8px] [mask-image:linear-gradient(to_top,black,transparent)]" />
          </MediaPlaceholder>
        </motion.div>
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

/** Gerçek saha işleri (kaynak: şirketin LinkedIn paylaşımları). */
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
        <a
          href={company.linkedin}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex items-center gap-2 border-b border-line-strong pb-1 text-sm transition-colors hover:border-accent hover:text-accent"
        >
          LinkedIn'de daha fazlası →
        </a>
      </div>
    </section>
  )
}
