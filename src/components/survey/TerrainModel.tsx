import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { terrainModes } from '../../data/content'
import { buildGrids, drawTerrain, N } from './terrainRender'
import { canvasDpr } from '../../lib/device'

type Mode = (typeof terrainModes)[number]['id']

function TerrainCanvas({ mode, tilt }: { mode: Mode; tilt: number }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const state = useRef({ mix: 0, contour: 0, mode, tilt })
  state.current.mode = mode
  state.current.tilt = tilt

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    const grids = buildGrids()
    const px = new Float32Array(N * N)
    const py = new Float32Array(N * N)
    const hh = new Float32Array(N * N)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0
    let h = 0
    let angle = -0.75
    let raf = 0
    let visible = false
    // Sürükleyerek döndürme
    let tiltOff = 0
    let dragging = false
    let idleUntil = 0
    let lastX = 0
    let lastY = 0
    const onDown = (e: PointerEvent) => {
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
      if (!dragging) return
      angle += (e.clientX - lastX) * 0.009
      if (e.pointerType === 'mouse') tiltOff = Math.max(-0.5, Math.min(0.5, tiltOff + (e.clientY - lastY) * 0.005))
      lastX = e.clientX
      lastY = e.clientY
      if (reduced) frame()
    }

    const resize = () => {
      const dpr = canvasDpr()
      if (w && canvas.clientWidth === w && Math.abs(canvas.clientHeight - h) < 2) return
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const frame = () => {
      const st0 = state.current
      st0.mix += ((st0.mode === 'dsm' ? 1 : 0) - st0.mix) * 0.08
      st0.contour += ((st0.mode === 'kontur' ? 1 : 0) - st0.contour) * 0.08
      const tilt = Math.max(0.12, Math.min(1.2, st0.tilt + tiltOff))
      drawTerrain(ctx, grids, { w, h, angle, tilt, mix: st0.mix, contour: st0.contour, light: document.documentElement.dataset.theme === 'light' }, px, py, hh)
    }

    const loop = () => {
      // kontur modunda dönüş yavaşlar (harita gibi okunsun)
      if (!dragging && performance.now() > idleUntil) angle += 0.0016 * (1 - state.current.contour * 0.8)
      frame()
      if (visible) raf = requestAnimationFrame(loop)
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      cancelAnimationFrame(raf)
      if (visible) raf = requestAnimationFrame(reduced ? frame : loop)
    })
    resize()
    frame()
    io.observe(canvas)
    window.addEventListener('resize', resize)
    canvas.addEventListener('pointerdown', onDown)
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerup', onUp)
    canvas.addEventListener('pointercancel', onUp)
    return () => {
      canvas.removeEventListener('pointerdown', onDown)
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerup', onUp)
      canvas.removeEventListener('pointercancel', onUp)
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('resize', resize)
    }
  }, [])

  // hareket azaltılmışsa mod değişince tek kare yeniden çiz
  return (
    <canvas
      ref={ref}
      style={{ touchAction: 'pan-y' }}
      className="relative h-full w-full cursor-grab select-none active:cursor-grabbing"
      role="img"
      aria-label="3D arazi modeli — sürükleyerek döndürün"
    />
  )
}

/** 3D arazi modelleme: DTM / DSM / Kontur arasında geçiş yapılabilen, gölgelendirilmiş döner arazi modeli. */
export default function TerrainModel() {
  const ref = useRef<HTMLElement>(null)
  const [mode, setMode] = useState<Mode>('dtm')
  const [tilt, setTilt] = useState(0.5)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const tiltMV = useTransform(scrollYProgress, [0, 1], [0.25, 0.85])
  useEffect(() => tiltMV.on('change', setTilt), [tiltMV])
  const active = terrainModes.find((m) => m.id === mode)!

  // DTM → DSM → Kontur otomatik geçiş; görünürken çalışır, sekmeye tıklayınca sayaç baştan başlar
  const CYCLE = 5000
  const inView = useInView(ref, { amount: 0.35 })
  const [cycleKey, setCycleKey] = useState(0)
  useEffect(() => {
    if (!inView) return
    const t = window.setTimeout(() => {
      const i = terrainModes.findIndex((m) => m.id === mode)
      setMode(terrainModes[(i + 1) % terrainModes.length].id)
    }, CYCLE)
    return () => window.clearTimeout(t)
  }, [inView, mode, cycleKey])
  const next = terrainModes[(terrainModes.findIndex((m) => m.id === mode) + 1) % terrainModes.length]
  const pick = (id: Mode) => {
    setMode(id)
    setCycleKey((k) => k + 1)
  }

  return (
    <section ref={ref} className="relative overflow-hidden border-t border-line bg-ink-2 py-24 md:py-32">
      <div className="mx-auto grid max-w-[1600px] items-center gap-12 px-4 md:px-8 lg:grid-cols-12">
        <div className="order-2 lg:order-1 lg:col-span-7">
          <div className="relative aspect-[4/3] w-full border border-line bg-ink">
            <div className="absolute inset-0 bg-grid opacity-40" />
            <TerrainCanvas mode={mode} tilt={tilt} />
            {/* Sonraki görünüme geçiş zamanlayıcısı: model çerçevesinin altında dolan çubuk */}
            <span className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-line" />
            {inView && (
              <motion.span
                key={`${mode}-${cycleKey}`}
                className="pointer-events-none absolute inset-x-0 bottom-0 h-1 origin-left bg-accent"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: CYCLE / 1000, ease: 'linear' }}
              />
            )}
            <span className="pointer-events-none absolute right-4 top-4 bg-accent px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink">↔ Sürükle · döndür</span>
            <span className="pointer-events-none absolute left-4 top-4 font-mono text-[10px] uppercase tracking-[0.16em] text-mute">
              {active.label} · {active.name}
            </span>
            {/* Lejant — moda göre */}
            <div className="pointer-events-none absolute bottom-4 left-4 flex flex-wrap items-center gap-4 font-mono text-[10px] uppercase tracking-[0.16em] text-mute">
              <span className="flex items-center gap-2">
                <span className="h-2 w-10" style={{ background: 'linear-gradient(90deg,#2e6e4e,#5c9654,#a8b262,#c4a870,#a0704c,#d6d0c8)' }} />
                Yükseklik
              </span>
              {mode === 'dsm' && (
                <>
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#226834]" /> Ağaç
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 bg-[#c44a34]" /> Bina
                  </span>
                </>
              )}
              {mode === 'kontur' && (
                <span className="flex items-center gap-2">
                  <span className="h-0.5 w-6 bg-current" /> Ana eğri / 5
                </span>
              )}
            </div>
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
                onClick={() => pick(m.id)}
                className={`relative overflow-hidden px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] transition-colors ${mode === m.id ? 'bg-accent text-ink' : 'text-mute hover:text-bone'}`}
              >
                {m.label}
                {/* Sonraki görünüme geçişe kalan süre */}
                {mode === m.id && inView && (
                  <motion.span
                    key={`${m.id}-${cycleKey}`}
                    className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-ink/50"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: CYCLE / 1000, ease: 'linear' }}
                  />
                )}
              </button>
            ))}
          </div>
          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-mute">
            Sonraki: <span className="text-accent">{next.label}</span> · modeli sürükleyerek döndürün
          </p>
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
