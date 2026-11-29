import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { sectors, type Sector } from '../../data/content'

type Props = {
  sector: Sector
  title: ReactNode
  grow: number
  dimmed: boolean
  focused: boolean
  align: 'left' | 'right'
  visual: ReactNode
  readout: ReactNode
  onEnter: () => void
  onLeave: () => void
  onChoose: () => void
}

const spring = { type: 'spring', stiffness: 120, damping: 22, mass: 0.9 } as const
const ease = [0.16, 1, 0.3, 1] as const

export default function HeroPanel({ sector, title, grow, dimmed, focused, align, visual, readout, onEnter, onLeave, onChoose }: Props) {
  const s = sectors[sector]
  const right = align === 'right'

  return (
    <motion.a
      href={s.path}
      onClick={(e) => {
        e.preventDefault()
        onChoose()
      }}
      onHoverStart={onEnter}
      onHoverEnd={onLeave}
      onFocus={onEnter}
      onBlur={onLeave}
      aria-label={`${s.cta}: FUBAY ${s.name}`}
      // theme-* sınıfı bu panelin zemin/vurgu renklerini sektöre göre değiştirir
      className={`theme-${sector} group relative block min-h-[88svh] min-w-0 basis-0 cursor-pointer overflow-hidden bg-ink outline-none md:min-h-0`}
      animate={{ flexGrow: grow }}
      initial={false}
      transition={spring}
    >
      {/* Arka plan görsel katmanı */}
      <motion.div className="absolute inset-0" animate={{ scale: focused ? 1.045 : 1 }} transition={{ duration: 1.2, ease }}>
        {visual}
      </motion.div>

      {/* Pasif taraf karartması */}
      <motion.div className="pointer-events-none absolute inset-0 bg-black" animate={{ opacity: dimmed ? 0.6 : 0 }} transition={{ duration: 0.6 }} />

      {/* Aktif tarafın kenar vurgusu */}
      <motion.div
        className={`pointer-events-none absolute inset-y-0 hidden w-1 bg-accent glow-accent md:block ${right ? 'right-0' : 'left-0'}`}
        animate={{ opacity: focused ? 1 : 0 }}
      />

      {/* İçerik */}
      <div className={`relative flex h-full flex-col justify-between px-5 pb-10 pt-24 md:px-[4vw] md:pb-[8vh] md:pt-32 ${right ? 'md:items-end md:text-right' : ''}`}>
        <div className={`flex w-full items-start justify-between gap-6 ${right ? 'md:flex-row-reverse' : ''}`}>
          <span className="border border-accent bg-accent/10 px-2.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
            {s.code}
          </span>
          <div className="hidden font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-mute lg:block">{readout}</div>
        </div>

        <div className={`flex flex-col ${right ? 'md:items-end' : ''}`}>
          <motion.p
            className="eyebrow mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            FUBAY
          </motion.p>
          <motion.h2
            className="whitespace-nowrap font-display text-[clamp(2.6rem,4.2vw,6rem)] font-extrabold leading-[0.88] tracking-[-0.045em]"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.1, delay: right ? 0.15 : 0, ease }}
          >
            {title}
          </motion.h2>

          <ul className={`mt-7 space-y-2.5 ${right ? 'md:items-end' : ''}`}>
            {s.bullets.map((b, i) => (
              <motion.li
                key={b}
                className={`flex items-center gap-3 text-[15px] text-bone/85 ${right ? 'md:flex-row-reverse' : ''}`}
                initial={{ opacity: 0, x: right ? 20 : -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.35 + i * 0.07 }}
              >
                <span className="h-1.5 w-1.5 shrink-0 bg-accent" />
                {b}
              </motion.li>
            ))}
          </ul>

          <span
            className={`mt-9 inline-flex items-center gap-3 self-start bg-accent px-5 py-3.5 text-sm font-bold text-black transition-[gap,box-shadow] duration-300 ${
              right ? 'md:self-end' : ''
            } ${focused ? 'gap-5 glow-accent' : ''}`}
          >
            {s.cta}
            <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </motion.a>
  )
}
