import { motion } from 'framer-motion'
import { Boxes, Route, ScanLine, Zap } from 'lucide-react'
import { surveyExtras, surveyServices, type IconName } from '../../data/content'
import SectionHeading from '../ui/SectionHeading'

const icons: Record<IconName, typeof ScanLine> = { ScanLine, Boxes, Route, Zap }

export default function ServicesGrid() {
  return (
    <section className="relative border-t border-line py-24 md:py-36">
      <div className="mx-auto max-w-[1600px] px-4 md:px-8">
        <SectionHeading
          index="07"
          eyebrow="Hizmetler"
          title={
            <>
              LiDAR merkezli
              <br />
              <span className="text-outline">harita çözümleri.</span>
            </>
          }
          intro="Fotogrametrinin göremediği yerde LiDAR görür: ormanlık alanda gerçek zemin, enerji hatlarında ince iletkenler, uzun yol koridorlarında hızlı ve ölçülebilir mevcut durum."
        />

        <div className="mt-20 grid gap-px overflow-hidden border border-line bg-line md:grid-cols-2">
          {surveyServices.map((s, i) => {
            const Icon = icons[s.icon]
            return (
              <motion.article
                key={s.title}
                className="group relative bg-ink p-8 md:p-12"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ duration: 0.8, delay: (i % 2) * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-700 ease-out group-hover:scale-x-100" />
                <div className="flex items-start justify-between">
                  <Icon className="h-8 w-8 text-accent" strokeWidth={1.4} />
                  <span className="font-mono text-xs text-mute">0{i + 1}</span>
                </div>
                <h3 className="mt-16 text-2xl font-bold tracking-[-0.02em] md:text-3xl">{s.title}</h3>
                <p className="mt-4 max-w-md leading-relaxed text-mute">{s.text}</p>
                <ul className="mt-8 flex flex-wrap gap-2">
                  {s.specs.map((sp) => (
                    <li key={sp} className="border border-line-strong px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-bone/80">
                      {sp}
                    </li>
                  ))}
                </ul>
              </motion.article>
            )
          })}
        </div>

        <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center">
          <p className="eyebrow shrink-0">Tamamlayıcı hizmetler</p>
          <ul className="flex flex-wrap gap-2">
            {surveyExtras.map((x) => (
              <li key={x} className="rounded-full border border-line-strong px-4 py-2 text-sm text-bone/80">
                {x}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
