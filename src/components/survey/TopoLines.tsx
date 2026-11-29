import { motion, useTransform, type MotionValue } from 'framer-motion'
import { useMemo } from 'react'
import { hill } from '../../lib/topo'

function TopoPath({ d, progress, start, highlight }: { d: string; progress: MotionValue<number>; start: number; highlight: boolean }) {
  const pathLength = useTransform(progress, [start, Math.min(start + 0.45, 1)], [0, 1])
  const opacity = useTransform(progress, [start, start + 0.05], [0, 1])
  return (
    <motion.path
      d={d}
      fill="none"
      stroke="currentColor"
      className={highlight ? 'text-accent' : 'text-steel/40'}
      strokeWidth={highlight ? 1.6 : 0.9}
      style={{ pathLength, opacity }}
      vectorEffect="non-scaling-stroke"
    />
  )
}

function Label({ x, y, text, progress, at }: { x: number; y: number; text: string; progress: MotionValue<number>; at: number }) {
  const opacity = useTransform(progress, [at, at + 0.08], [0, 1])
  return (
    <motion.g style={{ opacity }}>
      <circle cx={x} cy={y} r={3} fill="currentColor" className="text-accent" />
      <text x={x + 10} y={y + 4} fill="currentColor" className="text-bone/70" fontSize="13" fontFamily="JetBrains Mono, monospace">
        {text}
      </text>
    </motion.g>
  )
}

/**
 * Scroll ilerlemesine (0→1) bağlı olarak kendini çizen topografik harita.
 * progress: useScroll().scrollYProgress veya herhangi bir 0–1 MotionValue.
 */
export default function TopoLines({
  progress,
  className = '',
  dense = true,
  labels = true,
}: {
  progress: MotionValue<number>
  className?: string
  dense?: boolean
  labels?: boolean
}) {
  const paths = useMemo(
    () => [
      ...hill(380, 380, 330, dense ? 12 : 8, 7),
      ...hill(860, 640, 250, dense ? 9 : 6, 51),
      ...hill(140, 860, 170, 5, 93),
      ...hill(980, 140, 150, 4, 121),
    ],
    [dense],
  )
  return (
    <svg viewBox="0 0 1100 1000" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      {paths.map((d, i) => (
        <TopoPath key={i} d={d} progress={progress} start={(i / paths.length) * 0.5} highlight={i === 5 || i === 17} />
      ))}
      {labels && (
        <>
      <Label x={380} y={380} text="▲ 1.142,6 m" progress={progress} at={0.45} />
      <Label x={860} y={640} text="▲ 1.087,2 m" progress={progress} at={0.6} />
      <Label x={560} y={520} text="ΔH 55,4 m" progress={progress} at={0.75} />
        </>
      )}
    </svg>
  )
}
