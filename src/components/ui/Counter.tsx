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
      el.textContent = format(0, decimals)
      return
    }
    const controls = animate(0, value, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => (el.textContent = format(v, decimals)),
    })
    return () => controls.stop()
  }, [inView, value, prefix, suffix, decimals])

  return (
    <span className={`whitespace-nowrap tabular-nums ${className}`}>
      {prefix}
      <span ref={ref}>{format(value, decimals)}</span>
      {/* birim küçük yazılır: dar ekranda büyük rakam sığsın */}
      {suffix && <span className="text-[0.55em] tracking-[-0.02em]">{suffix}</span>}
    </span>
  )
}
