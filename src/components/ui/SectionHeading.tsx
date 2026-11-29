import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

type Props = {
  index: string
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  className?: string
}

export default function SectionHeading({ index, eyebrow, title, intro, className = '' }: Props) {
  return (
    <div className={`grid gap-8 md:grid-cols-12 ${className}`}>
      <motion.div
        className="md:col-span-3"
        initial={{ opacity: 0, x: -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-15%' }}
        transition={{ duration: 0.7 }}
      >
        <p className="eyebrow flex items-center gap-3">
          <span className="text-accent">{index}</span>
          <span className="h-px w-8 bg-line-strong" />
          {eyebrow}
        </p>
      </motion.div>
      <div className="md:col-span-9">
        <motion.h2
          className="display-lg text-balance"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          {title}
        </motion.h2>
        {intro && (
          <motion.p
            className="mt-8 max-w-xl text-lg leading-relaxed text-mute"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-15%' }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            {intro}
          </motion.p>
        )}
      </div>
    </div>
  )
}
