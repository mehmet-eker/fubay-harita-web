import { useEffect, useRef } from 'react'

type P = { x: number; y: number; z: number; h: number }

function buildCloud(n: number): P[] {
  const pts: P[] = []
  const side = Math.floor(Math.sqrt(n))
  for (let i = 0; i < side; i++) {
    for (let j = 0; j < side; j++) {
      const x = (i / side - 0.5) * 2 + (Math.random() - 0.5) * 0.012
      const z = (j / side - 0.5) * 2 + (Math.random() - 0.5) * 0.012
      const h =
        0.32 * Math.exp(-((x + 0.35) ** 2 + (z - 0.2) ** 2) * 5) +
        0.22 * Math.exp(-((x - 0.45) ** 2 + (z + 0.35) ** 2) * 7) +
        0.04 * Math.sin(x * 9) * Math.cos(z * 7) +
        // yol yarması: hafif bir koridor
        -0.05 * Math.exp(-((x - z * 0.4) ** 2) * 60)
      pts.push({ x, y: h, z, h })
    }
  }
  return pts
}

/**
 * Canvas tabanlı hafif sahte-3D nokta bulutu (yavaşça döner, fareyle eğilir).
 * GÖRSEL: Gerçek bir nokta bulutu görüntüleyici (Potree/three.js) veya render videosu ile değiştirilebilir.
 */
type Props = {
  className?: string
  /** nokta sayısı */
  count?: number
  /** kapsayıcıya göre büyüklük */
  zoom?: number
  /** LiDAR tarama süpürmesi: geçtiği noktaları parlatır */
  sweep?: boolean
}

export default function PointCloud({ className = '', count = 9000, zoom = 0.62, sweep = true }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d')!
    const pts = buildCloud(count)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0
    let h = 0
    let raf = 0
    let visible = false
    let angle = 0.6
    let tilt = 0.55
    let targetTilt = 0.55
    let sweepX = -1.2

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      // açık zeminde (açık mod, force-dark dışı) süpürme rengi koyu olmalı
      const light = document.documentElement.dataset.theme === 'light' && !canvas.closest('.force-dark')
      const hitColor = light ? 'rgba(8,51,68,0.9)' : 'rgba(236,254,255,0.95)'
      const s = Math.min(w, h) * zoom
      const cos = Math.cos(angle)
      const sin = Math.sin(angle)
      const ct = Math.cos(tilt)
      const st = Math.sin(tilt)
      for (const p of pts) {
        const rx = p.x * cos - p.z * sin
        const rz = p.x * sin + p.z * cos
        const ry = p.y * ct - rz * st
        const depth = p.y * st + rz * ct + 3
        const k = 3 / depth
        const sx = w / 2 + rx * s * k
        const sy = h / 2 - ry * s * k + h * 0.05
        const t = Math.max(0, Math.min(1, (p.h + 0.05) / 0.38))
        // koyu mod: koyu mavi → elektrik cyan · açık mod: lacivert → koyu cyan (açık zeminde okunur)
        const r = light ? Math.round(30 + (8 - 30) * t) : Math.round(37 + (34 - 37) * t)
        const g = light ? Math.round(58 + (120 - 58) * t) : Math.round(99 + (211 - 99) * t)
        const b = light ? Math.round(138 + (150 - 138) * t) : Math.round(235 + (238 - 235) * t)
        const hit = sweep && Math.abs(p.x - sweepX) < 0.035
        ctx.fillStyle = hit ? hitColor : `rgba(${r},${g},${b},${(light ? 0.5 : 0.35) + t * (light ? 0.45 : 0.6)})`
        const size = (hit ? 1.9 : light ? 1.5 : 1.1) * k
        ctx.fillRect(sx, sy, size, size)
      }
    }

    const loop = () => {
      angle += 0.0016
      sweepX = sweepX > 1.2 ? -1.2 : sweepX + 0.006
      tilt += (targetTilt - tilt) * 0.05
      draw()
      if (visible) raf = requestAnimationFrame(loop)
    }

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      cancelAnimationFrame(raf)
      if (visible && !reduced) raf = requestAnimationFrame(loop)
    })

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      targetTilt = 0.35 + ((e.clientY - r.top) / r.height) * 0.45
    }

    resize()
    draw()
    io.observe(canvas)
    window.addEventListener('resize', resize)
    canvas.addEventListener('pointermove', onMove)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('pointermove', onMove)
    }
  }, [count, zoom, sweep])

  return <canvas ref={canvasRef} className={`h-full w-full ${className}`} aria-label="3D nokta bulutu önizlemesi" role="img" />
}
