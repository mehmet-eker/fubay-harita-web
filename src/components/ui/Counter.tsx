import { animate, useInView } from 'framer-motion'
import { useEffect, useRef } from 'react'
import type { Stat } from '../../data/content'

const format = (n: number, decimals = 0) =>
  n.toLocaleString('tr-TR', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })

/** Görünür olduğunda 0'dan hedef değere sayan sayaç. */
export default function Counter({ value, prefix = '', suffix = '', decimals = 0, className = '' }: Omit<Stat, 'label'> & { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!inView) {
      el.textContent = prefix + format(0, decimals) + suffix
      return
    }
    const controls = animate(0, value, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => (el.textContent = prefix + format(v, decimals) + suffix),
    })
    return () => controls.stop()
  }, [inView, value, prefix, suffix, decimals])

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix + format(value, decimals) + suffix}
    </span>
  )
}
