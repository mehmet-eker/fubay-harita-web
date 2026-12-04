import { useEffect, useRef } from 'react'
import { buildScene, PALETTE_SIZE, scenePalette } from '../../lib/pointcloud'
import { canvasDpr, isSafari, isTouch } from '../../lib/device'

/** Basit yumuşak arazi (küçük kartlar için) */
function buildTerrain(n: number) {
  const pts: { x: number; y: number; z: number; t: number }[] = []
  const side = Math.floor(Math.sqrt(n))
  for (let i = 0; i < side; i++) {
    for (let j = 0; j < side; j++) {
      const x = (i / side - 0.5) * 2 + (Math.random() - 0.5) * 0.012
      const z = (j / side - 0.5) * 2 + (Math.random() - 0.5) * 0.012
      const h =
        0.32 * Math.exp(-((x + 0.35) ** 2 + (z - 0.2) ** 2) * 5) +
        0.22 * Math.exp(-((x - 0.45) ** 2 + (z + 0.35) ** 2) * 7) +
        0.04 * Math.sin(x * 9) * Math.cos(z * 7) -
        0.05 * Math.exp(-((x - z * 0.4) ** 2) * 60)
      pts.push({ x, y: h, z, t: Math.max(0, Math.min(1, (h + 0.05) / 0.38)) })
    }
  }
  return pts
}

const TERRAIN_BUCKETS = 12
function terrainPalette(light: boolean) {
  return Array.from({ length: TERRAIN_BUCKETS }, (_, i) => {
    const t = (i + 0.5) / TERRAIN_BUCKETS
    const r = light ? Math.round(30 + (8 - 30) * t) : Math.round(37 + (34 - 37) * t)
    const g = light ? Math.round(58 + (120 - 58) * t) : Math.round(99 + (211 - 99) * t)
    const b = light ? Math.round(138 + (150 - 138) * t) : Math.round(235 + (238 - 235) * t)
    return `rgba(${r},${g},${b},${(light ? 0.5 : 0.35) + t * (light ? 0.45 : 0.6)})`
  })
}

type Props = {
  className?: string
  /** nokta sayısı */
  count?: number
  /** kapsayıcıya göre büyüklük */
  zoom?: number
  /** LiDAR tarama süpürmesi: geçtiği noktaları parlatır */
  sweep?: boolean
  /**
   * 'scene': gerçekçi LiDAR sahnesi (yükseklik renkli zemin, yol, bina, ağaç, enerji hattı)
   * 'terrain': sade, tek renkli arazi (küçük kartlar)
   */
  variant?: 'scene' | 'terrain'
  /** dikey konum ayarı (yüksekliğin oranı) */
  offsetY?: number
  /** yatay konum ayarı (genişliğin oranı) — sahneyi sağa/sola kaydırır */
  offsetX?: number
  /** sürükleyerek döndürme (fare veya parmakla yatay kaydırma) */
  draggable?: boolean
}

/**
 * Canvas tabanlı sahte-3D nokta bulutu (yavaşça döner, fareyle eğilir).
 * Performans: noktalar renklerine göre önceden gruplanır, her karede renk başına tek fillStyle atanır.
 * GÖRSEL: Gerçek bir nokta bulutu görüntüleyici (Potree/three.js) veya render videosu ile değiştirilebilir.
 */
export default function PointCloud({ className = '', count = 9000, zoom = 0.62, sweep = true, variant = 'terrain', offsetY = 0.05, offsetX = 0, draggable = false }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d')!
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const scene = variant === 'scene'

    // Noktaları renk gruplarına ayır (düz Float32Array: x,y,z,x,y,z…)
    let groups: Float32Array[]
    let palettes: { dark: string[]; light: string[] }
    let extentX: number
    if (scene) {
      const { pts } = buildScene(count)
      const lists: number[][] = Array.from({ length: PALETTE_SIZE }, () => [])
      for (const p of pts) lists[p.c].push(p.x, p.y, p.z)
      groups = lists.map((l) => new Float32Array(l))
      palettes = { dark: scenePalette(false), light: scenePalette(true) }
      extentX = 1.6
    } else {
      const pts = buildTerrain(count)
      const lists: number[][] = Array.from({ length: TERRAIN_BUCKETS }, () => [])
      for (const p of pts) lists[Math.min(TERRAIN_BUCKETS - 1, Math.floor(p.t * TERRAIN_BUCKETS))].push(p.x, p.y, p.z)
      groups = lists.map((l) => new Float32Array(l))
      palettes = { dark: terrainPalette(false), light: terrainPalette(true) }
      extentX = 1.2
    }

    let raf = 0
    let visible = false
    let angle = scene ? -0.55 : 0.6
    let tilt = scene ? 0.62 : 0.55
    let targetTilt = tilt
    let sweepX = -extentX

    // Performans: noktalar fillRect yerine doğrudan piksel tamponuna yazılır (ImageData),
    // kare başına tek putImageData → 70K nokta bile birkaç ms.
    let W = 0
    let H = 0
    let dpr = 1
    let img: ImageData | null = null
    let buf = new Uint32Array(0)
    const resize = () => {
      dpr = canvasDpr()
      const nW = Math.max(1, Math.round(canvas.clientWidth * dpr))
      const nH = Math.max(1, Math.round(canvas.clientHeight * dpr))
      if (img && nW === W && Math.abs(nH - H) < 2) return // değişmediyse tamponu yeniden kurma
      W = nW
      H = nH
      canvas.width = W
      canvas.height = H
      img = ctx.createImageData(W, H)
      buf = new Uint32Array(img.data.buffer)
    }

    // 'rgba(r,g,b,a)' → little-endian ABGR uint32
    const pack = (css: string) => {
      const m = css.match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)/)
      if (!m) return 0
      const al = Math.round((m[4] === undefined ? 1 : +m[4]) * 255)
      return ((al << 24) | (Math.round(+m[3]) << 16) | (Math.round(+m[2]) << 8) | Math.round(+m[1])) >>> 0
    }
    const packed = { dark: palettes.dark.map(pack), light: palettes.light.map(pack) }
    const HIT = { dark: pack('rgba(236,254,255,0.97)'), light: pack('rgba(8,51,68,0.97)') }

    const plot = (px: number, py: number, size: number, col: number) => {
      if (px < 0 || py < 0 || px >= W - size || py >= H - size) return
      let idx = py * W + px
      buf[idx] = col
      if (size > 1) {
        buf[idx + 1] = col
        idx += W
        buf[idx] = col
        buf[idx + 1] = col
        if (size > 2) {
          buf[idx + 2] = col
          buf[idx - W + 2] = col
          idx += W
          buf[idx] = col
          buf[idx + 1] = col
          buf[idx + 2] = col
        }
      }
    }

    const draw = () => {
      if (!img) return
      buf.fill(0)
      const light = document.documentElement.dataset.theme === 'light'
      const colors = light ? packed.light : packed.dark
      const hitCol = light ? HIT.light : HIT.dark
      const s = Math.min(W, H) * zoom
      const cos = Math.cos(angle)
      const sin = Math.sin(angle)
      const ct = Math.cos(tilt)
      const st = Math.sin(tilt)
      const base = (scene ? (light ? 1.35 : 1.2) : light ? 1.5 : 1.1) * dpr
      // kamera uzaklığı: sahnede daha uzak → daha az perspektif bozulması (gerçek görüntüleyici gibi)
      const cam = scene ? 6 : 3
      const cx = W / 2 + W * offsetX
      const cy = H / 2 + H * offsetY
      for (let g = 0; g < groups.length; g++) {
        const arr = groups[g]
        if (!arr.length) continue
        const col = colors[g]
        for (let i = 0; i < arr.length; i += 3) {
          const x = arr[i]
          const y = arr[i + 1]
          const z = arr[i + 2]
          const rx = x * cos - z * sin
          const rz = x * sin + z * cos
          const k = cam / (rz * ct - y * st + cam)
          const px = (cx + rx * s * k) | 0
          const py = (cy - (y * ct + rz * st) * s * k) | 0
          const hit = sweep && Math.abs(x - sweepX) < 0.03
          const sz = (hit ? 1.6 : 1) * base * k
          plot(px, py, sz > 2.4 ? 3 : sz > 1.4 ? 2 : 1, hit ? hitCol : col)
        }
      }
      ctx.putImageData(img, 0, 0)
    }

    // Telefonda ve Safari'de 30 fps çiz (kaydırma sırasında da döner) — ana iş parçacığı kaydırmaya yetişsin
    let odd = false
    const halfRate = isTouch || isSafari
    const step = halfRate ? 2 : 1
    const loop = () => {
      if (visible) raf = requestAnimationFrame(loop)
      if (halfRate) {
        odd = !odd
        if (odd) return
      }
      // kullanıcı döndürüyorsa otomatik dönüş bekler
      if (!dragging && performance.now() > idleUntil) angle += (scene ? 0.0011 : 0.0016) * step
      sweepX = sweepX > extentX ? -extentX : sweepX + (scene ? 0.007 : 0.006) * step
      tilt += (targetTilt - tilt) * 0.05
      draw()
    }

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      cancelAnimationFrame(raf)
      if (visible && !reduced) raf = requestAnimationFrame(loop)
    })

    // Sürükleyerek döndürme: yatay → dönüş, dikey (fare) → eğim
    let dragging = false
    let idleUntil = 0
    let lastX = 0
    let lastY = 0
    const onDown = (e: PointerEvent) => {
      if (!draggable) return
      dragging = true
      lastX = e.clientX
      lastY = e.clientY
      canvas.setPointerCapture(e.pointerId)
    }
    const onUp = () => {
      if (!dragging) return
      dragging = false
      idleUntil = performance.now() + 2500
    }
    const onMove = (e: PointerEvent) => {
      if (dragging) {
        angle += (e.clientX - lastX) * 0.009
        if (e.pointerType === 'mouse') targetTilt = Math.max(0.15, Math.min(1.25, targetTilt + (e.clientY - lastY) * 0.005))
        tilt = targetTilt
        lastX = e.clientX
        lastY = e.clientY
        if (reduced || !visible) draw()
        return
      }
      if (draggable || e.pointerType !== 'mouse') return
      const r = canvas.getBoundingClientRect()
      targetTilt = 0.35 + ((e.clientY - r.top) / r.height) * 0.45
    }

    resize()
    draw()
    io.observe(canvas)
    window.addEventListener('resize', resize)
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerdown', onDown)
    canvas.addEventListener('pointerup', onUp)
    canvas.addEventListener('pointercancel', onUp)
    return () => {
      canvas.removeEventListener('pointerdown', onDown)
      canvas.removeEventListener('pointerup', onUp)
      canvas.removeEventListener('pointercancel', onUp)
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('pointermove', onMove)
    }
  }, [count, zoom, sweep, variant, offsetY, offsetX, draggable])

  return (
    <canvas
      ref={canvasRef}
      // pan-y: telefonda dikey kaydırma sayfayı kaydırır, yatay kaydırma modeli döndürür
      style={draggable ? { touchAction: 'pan-y' } : undefined}
      className={`h-full w-full ${draggable ? 'cursor-grab select-none active:cursor-grabbing' : ''} ${className}`}
      aria-label="3D nokta bulutu önizlemesi — sürükleyerek döndürün"
      role="img"
    />
  )
}
