import { motion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { terrainModes } from '../../data/content'

type Mode = (typeof terrainModes)[number]['id']
const N = 56

function rand(seed: number) {
  let s = seed
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646
}

/** Çıplak zemin (DTM) ve yüzey (DSM = zemin + ağaç + yapı) yükseklik ızgaraları */
function buildGrids() {
  const r = rand(17)
  const dtm: number[] = []
  const extra: number[] = []
  const trees = Array.from({ length: 140 }, () => ({ x: r() * 2 - 1, z: r() * 2 - 1, h: 0.04 + r() * 0.06 }))
  for (let i = 0; i < N; i++) {
    for (let j = 0; j < N; j++) {
      const x = (i / (N - 1)) * 2 - 1
      const z = (j / (N - 1)) * 2 - 1
      const g =
        0.38 * Math.exp(-((x + 0.3) ** 2 + (z - 0.25) ** 2) * 3.2) +
        0.22 * Math.exp(-((x - 0.5) ** 2 + (z + 0.4) ** 2) * 5) +
        0.05 * Math.sin(x * 6) * Math.cos(z * 5) -
        0.08 * Math.exp(-((z + x * 0.3 - 0.1) ** 2) * 40) // vadi
      dtm.push(g)
      let e = 0
      // orman (sol-ön)
      if (x < 0.1 && z > -0.2) for (const t of trees) e = Math.max(e, t.h * Math.exp(-((x - t.x) ** 2 + (z - t.z) ** 2) * 900))
      // yapılar (sağ-arka)
      if (x > 0.35 && x < 0.85 && z > 0.25 && z < 0.8) {
        const bx = Math.floor((x - 0.35) / 0.1)
        const bz = Math.floor((z - 0.25) / 0.11)
        if ((bx + bz) % 2 === 0 && (x - 0.35) % 0.1 > 0.02 && (z - 0.25) % 0.11 > 0.02) e = 0.06 + ((bx * 7 + bz * 3) % 4) * 0.025
      }
      extra.push(e)
    }
  }
  return { dtm, extra }
}

function TerrainCanvas({ mode, tilt }: { mode: Mode; tilt: number }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const state = useRef({ mix: 0, contour: 0, mode, tilt })
  state.current.mode = mode
  state.current.tilt = tilt

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    const { dtm, extra } = buildGrids()
    const px = new Float32Array(N * N)
    const py = new Float32Array(N * N)
    const GB = 8
    const groundPaths: Path2D[] = new Array(GB + 1)
    let objPath = new Path2D()
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0
    let h = 0
    let angle = -0.7
    let raf = 0
    let visible = false

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const project = (x: number, y: number, z: number, cos: number, sin: number, ct: number, st: number, s: number) => {
      const rx = x * cos - z * sin
      const rz = x * sin + z * cos
      const ry = y * ct - rz * st
      const depth = y * st + rz * ct + 3.2
      const k = 3.2 / depth
      return [w / 2 + rx * s * k, h * 0.6 - ry * s * k] as const
    }

    const draw = () => {
      const st0 = state.current
      const light = document.documentElement.dataset.theme === 'light'
      const targetMix = st0.mode === 'dsm' ? 1 : 0
      const targetContour = st0.mode === 'kontur' ? 1 : 0
      st0.mix += (targetMix - st0.mix) * 0.08
      st0.contour += (targetContour - st0.contour) * 0.08

      ctx.clearRect(0, 0, w, h)
      const s = Math.min(w, h * 1.3) * 0.34
      const cos = Math.cos(angle)
      const sin = Math.sin(angle)
      const ct = Math.cos(st0.tilt)
      const st = Math.sin(st0.tilt)
      const H = (i: number, j: number) => (dtm[i * N + j] + extra[i * N + j] * st0.mix) * 1.4
      // Projeksiyonları düz dizide tut (her karede yeni dizi/tuple oluşturma)
      for (let i = 0; i < N; i++)
        for (let j = 0; j < N; j++) {
          const [x, y] = project((i / (N - 1)) * 2 - 1, H(i, j), (j / (N - 1)) * 2 - 1, cos, sin, ct, st, s)
          px[i * N + j] = x
          py[i * N + j] = y
        }
      const pts = { length: N * N, get: (k: number) => [px[k], py[k]] as const }

      ctx.lineWidth = 1
      const wire = 1 - st0.contour * 0.75
      // Performans: kenarları yüksekliğe göre RENK KOVALARINA topla, kova başına tek stroke()
      // (≈6000 ayrı stroke yerine ≈9)
      for (let b = 0; b <= GB; b++) groundPaths[b] = new Path2D()
      objPath = new Path2D()
      for (let i = 0; i < N; i++) {
        for (let j = 0; j < N; j++) {
          const k = i * N + j
          const isObj = extra[k] * st0.mix > 0.01
          const v = Math.min(1, H(i, j) / 0.75)
          const path = isObj ? objPath : groundPaths[Math.round(Math.max(0, v) * GB)]
          if (i < N - 1) {
            path.moveTo(px[k], py[k])
            path.lineTo(px[k + N], py[k + N])
          }
          if (j < N - 1) {
            path.moveTo(px[k], py[k])
            path.lineTo(px[k + 1], py[k + 1])
          }
        }
      }
      for (let b = 0; b <= GB; b++) {
        const v = b / GB
        const alpha = (0.18 + v * 0.5) * wire
        ctx.strokeStyle = light
          ? `rgba(${Math.round(30 - v * 22)},${Math.round(64 + v * 60)},${Math.round(140 + v * 20)},${alpha + 0.2})`
          : `rgba(56,${Math.round(150 + v * 60)},${Math.round(230 + v * 8)},${alpha})`
        ctx.stroke(groundPaths[b])
      }
      ctx.strokeStyle = light ? `rgba(5,150,105,${0.55 * wire + 0.2})` : `rgba(52,211,153,${0.5 * wire + 0.15})`
      ctx.stroke(objPath)

      // kontur çizgileri: eş yükselti seviyelerini geçen kenarlar
      if (st0.contour > 0.02) {
        const step = 0.07
        ctx.lineWidth = 1.4
        for (let i = 0; i < N - 1; i++) {
          for (let j = 0; j < N - 1; j++) {
            const a = dtm[i * N + j] * 1.4
            const b = dtm[(i + 1) * N + j] * 1.4
            const c = dtm[i * N + j + 1] * 1.4
            const lvA = Math.floor(a / step)
            const major = (n: number) => n % 5 === 0
            if (lvA !== Math.floor(b / step) || lvA !== Math.floor(c / step)) {
              const lv = Math.max(lvA, Math.floor(b / step), Math.floor(c / step))
              ctx.fillStyle = major(lv)
                ? light
                  ? `rgba(8,145,178,${st0.contour})`
                  : `rgba(34,211,238,${st0.contour})`
                : light
                  ? `rgba(17,20,24,${0.7 * st0.contour})`
                  : `rgba(235,232,226,${0.75 * st0.contour})`
              const p = pts.get(i * N + j)
              ctx.fillRect(p[0] - 0.9, p[1] - 0.9, major(lv) ? 2.4 : 1.8, major(lv) ? 2.4 : 1.8)
            }
          }
        }
      }
    }

    const loop = () => {
      angle += 0.0018
      draw()
      if (visible) raf = requestAnimationFrame(loop)
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      cancelAnimationFrame(raf)
      if (visible) raf = requestAnimationFrame(reduced ? draw : loop)
    })
    resize()
    draw()
    io.observe(canvas)
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={ref} className="h-full w-full" role="img" aria-label="3D arazi modeli önizlemesi" />
}

/** 3D arazi modelleme: DTM / DSM / Kontur arasında geçiş yapılabilen döner tel kafes model. */
export default function TerrainModel() {
  const ref = useRef<HTMLElement>(null)
  const [mode, setMode] = useState<Mode>('dtm')
  const [tilt, setTilt] = useState(0.5)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const tiltMV = useTransform(scrollYProgress, [0, 1], [0.25, 0.85])
  useEffect(() => tiltMV.on('change', setTilt), [tiltMV])
  const active = terrainModes.find((m) => m.id === mode)!

  return (
    <section ref={ref} className="relative overflow-hidden border-t border-line bg-ink-2 py-24 md:py-32">
      <div className="mx-auto grid max-w-[1600px] items-center gap-12 px-4 md:px-8 lg:grid-cols-12">
        <div className="order-2 lg:order-1 lg:col-span-7">
          <div className="relative aspect-[4/3] w-full border border-line bg-ink">
            <div className="absolute inset-0 bg-grid opacity-40" />
            <TerrainCanvas mode={mode} tilt={tilt} />
            <span className="absolute left-4 top-4 font-mono text-[10px] uppercase tracking-[0.16em] text-mute">
              {active.label} · {active.name}
            </span>
            {mode === 'dsm' && (
              <span className="absolute bottom-4 left-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-mute">
                <span className="h-2 w-2 rounded-full bg-[#34d399]" /> Ağaç & yapı
              </span>
            )}
          </div>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-5">
          <p className="eyebrow flex items-center gap-3">
            <span className="text-accent">04</span>
            <span className="h-px w-8 bg-line-strong" />
            3D arazi modelleme
          </p>
          <motion.h2
            className="display-lg mt-6"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-15%' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            3D arazi
            <br />
            <span className="text-accent">modeli.</span>
          </motion.h2>
          <p className="mt-6 max-w-md leading-relaxed text-mute">
            Zemin, yüzey ve kontur — kesit ve hacim hesabıyla.
          </p>

          <div role="tablist" aria-label="Model türü" className="mt-8 inline-flex border border-line-strong p-1">
            {terrainModes.map((m) => (
              <button
                key={m.id}
                role="tab"
                aria-selected={mode === m.id}
                onClick={() => setMode(m.id)}
                className={`px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] transition-colors ${mode === m.id ? 'bg-accent text-ink' : 'text-mute hover:text-bone'}`}
              >
                {m.label}
              </button>
            ))}
          </div>
          <motion.div key={mode} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-5 max-w-md">
            <p className="text-sm text-mute">
              <span className="font-semibold text-bone">{active.name}</span> · {active.text}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
