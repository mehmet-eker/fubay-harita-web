import { motion } from 'framer-motion'
import { Boxes, Route, ScanLine, Zap } from 'lucide-react'
import { surveyServices, type IconName } from '../../data/content'

const icons: Record<IconName, typeof ScanLine> = { ScanLine, Boxes, Route, Zap }

/** Sade hizmet listesi: ikon + başlık + tek satır. */
export default function ServicesGrid() {
  return (
    <section className="relative border-t border-line py-24 md:py-32">
      <div className="mx-auto max-w-[1600px] px-4 md:px-8">
        <p className="eyebrow flex items-center gap-3">
          <span className="text-accent">05</span>
          <span className="h-px w-8 bg-line-strong" />
          Hizmetler
        </p>
        <h2 className="display-lg mt-6">Ne yapıyoruz?</h2>

        <div className="mt-14 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {surveyServices.map((s, i) => {
            const Icon = icons[s.icon]
            return (
              <motion.article
                key={s.title}
                className="group relative bg-ink p-7 md:p-8"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-700 ease-out group-hover:scale-x-100" />
                <Icon className="h-7 w-7 text-accent" strokeWidth={1.5} />
                <h3 className="mt-10 text-xl font-bold tracking-[-0.02em]">{s.title}</h3>
                <p className="mt-2 text-sm text-mute">{s.text}</p>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
