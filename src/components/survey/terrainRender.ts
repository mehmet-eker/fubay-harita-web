/**
 * 3D arazi modeli çizimi (canvas 2D, ek kütüphane yok).
 *  - DTM: yüksekliğe göre renkli (hipsometrik), yamaç gölgelendirmeli dolu yüzey
 *  - DSM: zemin + ağaçlar (koyu yeşil) + binalar (kırmızı çatı / gri cephe) yükselir
 *  - Kontur: kuşbakışına yakın açı, kademeli renk bantları ve gerçek eş yükselti eğrileri
 * Modlar arası geçiş için `mix` (DSM) ve `contour` değerleri 0→1 yumuşakça değişir.
 */

export const N = 56 // ızgara çözünürlüğü (N×N köşe)

function rand(seed: number) {
  let s = seed
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646
}

// Hipsometrik renk rampası (alçak → yüksek)
const RAMP: [number, number, number][] = [
  [46, 110, 78],
  [92, 150, 84],
  [168, 178, 98],
  [196, 168, 112],
  [160, 112, 76],
  [214, 208, 200],
]
function ramp(t: number): [number, number, number] {
  const p = Math.max(0, Math.min(1, t)) * (RAMP.length - 1)
  const i = Math.min(RAMP.length - 2, Math.floor(p))
  const f = p - i
  const a = RAMP[i]
  const b = RAMP[i + 1]
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f]
}

export type Grids = {
  dtm: Float32Array
  extra: Float32Array
  kind: Uint8Array // 0 zemin, 1 ağaç, 2 bina
  minH: number
  maxH: number
  contours: Float32Array // [x1,z1,x2,z2,level, ...] DTM üzerindeki eş yükselti segmentleri
  levels: number
  houses: { x: number; z: number; w: number; d: number; h: number; g: number }[]
  trees: { x: number; z: number; h: number; rad: number; g: number; conifer: boolean; tone: number }[]
}

export function buildGrids(): Grids {
  const r = rand(17)
  const dtm = new Float32Array(N * N)
  const extra = new Float32Array(N * N)
  const kind = new Uint8Array(N * N)
  // Ağaçlar: birbirine çok yakın olmayan, ayrı ayrı okunabilen ağaçlar (orman kümesi + dağınık)
  const trees: { x: number; z: number; h: number; rad: number; conifer: boolean; tone: number }[] = []
  let guard = 0
  while (trees.length < 85 && guard++ < 6000) {
    const forest = trees.length < 65
    const x = forest ? -0.95 + r() * 0.95 : -1 + r() * 2
    const z = forest ? -0.2 + r() * 1.1 : -1 + r() * 2
    if (Math.abs(x) > 0.96 || Math.abs(z) > 0.96) continue
    if (trees.some((t) => (t.x - x) ** 2 + (t.z - z) ** 2 < 0.085 ** 2)) continue
    trees.push({ x, z, h: 0.06 + r() * 0.05, rad: 0.035 + r() * 0.02, conifer: r() < 0.4, tone: r() })
  }
  const houses = Array.from({ length: 6 }, (_, i) => ({
    x: 0.28 + (i % 3) * 0.27,
    z: -0.78 + Math.floor(i / 3) * 0.34,
    w: 0.15 + r() * 0.05,
    d: 0.13 + r() * 0.05,
    h: 0.12 + r() * 0.08,
  }))
  let minH = Infinity
  let maxH = -Infinity
  for (let i = 0; i < N; i++) {
    for (let j = 0; j < N; j++) {
      const x = (i / (N - 1)) * 2 - 1
      const z = (j / (N - 1)) * 2 - 1
      const g =
        0.42 * Math.exp(-((x + 0.35) ** 2 + (z - 0.3) ** 2) * 2.6) +
        0.26 * Math.exp(-((x - 0.55) ** 2 + (z - 0.45) ** 2) * 4.5) +
        0.06 * Math.sin(x * 5.5 + 1) * Math.cos(z * 4.5) -
        0.1 * Math.exp(-((z + x * 0.35 + 0.15) ** 2) * 30) // vadi
      const k = i * N + j
      dtm[k] = g
      minH = Math.min(minH, g)
      maxH = Math.max(maxH, g)
      // ağaçlar artık ayrı 3D nesne; yüzeyde sadece orman zemini işaretlenir
      if (trees.some((t) => (x - t.x) ** 2 + (z - t.z) ** 2 < (t.rad * 1.6) ** 2)) kind[k] = 1
      extra[k] = 0
    }
  }

  // Marching squares: DTM üzerinde eş yükselti eğrileri (bir kez hesaplanır)
  const levels = 14
  const step = (maxH - minH) / levels
  const seg: number[] = []
  const X = (i: number) => (i / (N - 1)) * 2 - 1
  for (let L = 1; L < levels; L++) {
    const lv = minH + L * step
    for (let i = 0; i < N - 1; i++) {
      for (let j = 0; j < N - 1; j++) {
        const a = dtm[i * N + j]
        const b = dtm[(i + 1) * N + j]
        const c = dtm[(i + 1) * N + j + 1]
        const d = dtm[i * N + j + 1]
        const pts: number[] = []
        const edge = (h1: number, h2: number, x1: number, z1: number, x2: number, z2: number) => {
          if ((h1 < lv) !== (h2 < lv)) {
            const f = (lv - h1) / (h2 - h1)
            pts.push(x1 + (x2 - x1) * f, z1 + (z2 - z1) * f)
          }
        }
        edge(a, b, X(i), X(j), X(i + 1), X(j))
        edge(b, c, X(i + 1), X(j), X(i + 1), X(j + 1))
        edge(c, d, X(i + 1), X(j + 1), X(i), X(j + 1))
        edge(d, a, X(i), X(j + 1), X(i), X(j))
        if (pts.length >= 4) seg.push(pts[0], pts[1], pts[2], pts[3], L)
        if (pts.length >= 8) seg.push(pts[4], pts[5], pts[6], pts[7], L)
      }
    }
  }
  // Bina tabanı: ayak izi altındaki en yüksek zemin
  const withGround = houses.map((hs) => {
    let g = -Infinity
    for (let a = -1; a <= 1; a += 0.5)
      for (let b = -1; b <= 1; b += 0.5) {
        const x = hs.x + (a * hs.w) / 2
        const z = hs.z + (b * hs.d) / 2
        const i = Math.round(((x + 1) / 2) * (N - 1))
        const j = Math.round(((z + 1) / 2) * (N - 1))
        g = Math.max(g, dtm[Math.max(0, Math.min(N - 1, i)) * N + Math.max(0, Math.min(N - 1, j))])
      }
    return { ...hs, g }
  })
  const groundAt = (x: number, z: number) => {
    const i = Math.round(((x + 1) / 2) * (N - 1))
    const j = Math.round(((z + 1) / 2) * (N - 1))
    return dtm[Math.max(0, Math.min(N - 1, i)) * N + Math.max(0, Math.min(N - 1, j))]
  }
  const treesG = trees
    .filter((t) => !houses.some((hs) => Math.abs(t.x - hs.x) < hs.w / 2 + 0.06 && Math.abs(t.z - hs.z) < hs.d / 2 + 0.06))
    .map((t) => ({ ...t, g: groundAt(t.x, t.z) }))
  return { dtm, extra, kind, minH, maxH, contours: new Float32Array(seg), levels, houses: withGround, trees: treesG }
}

export type View = { w: number; h: number; angle: number; tilt: number; mix: number; contour: number; light: boolean }

const LX = -0.55
const LY = 0.75
const LZ = -0.36 // ışık yönü (dünya koordinatı)

export function drawTerrain(ctx: CanvasRenderingContext2D, g: Grids, v: View, px: Float32Array, py: Float32Array, hh: Float32Array) {
  const { w, h, angle, mix, contour, light } = v
  const tilt = v.tilt + contour * 0.55 // kontur modunda kuşbakışına yaklaş
  ctx.clearRect(0, 0, w, h)
  const s = Math.min(w, h * 1.3) * 0.3
  const cos = Math.cos(angle)
  const sin = Math.sin(angle)
  const ct = Math.cos(tilt)
  const st = Math.sin(tilt)
  const cam = 5
  const cx = w / 2
  const cy = h * (0.56 - contour * 0.04)
  const X = (i: number) => (i / (N - 1)) * 2 - 1
  const range = g.maxH - g.minH

  // Köşeleri projekte et
  let dFirst = 0
  let dLastI = 0
  let dLastJ = 0
  for (let i = 0; i < N; i++) {
    for (let j = 0; j < N; j++) {
      const k = i * N + j
      const y = (g.dtm[k] + g.extra[k] * mix) * 1.35
      hh[k] = y
      const x = X(i)
      const z = X(j)
      const rx = x * cos - z * sin
      const rz = x * sin + z * cos
      const depth = rz * ct - y * st
      const kk = cam / (depth + cam)
      px[k] = cx + rx * s * kk
      py[k] = cy - (y * ct + rz * st) * s * kk
      if (k === 0) dFirst = rz
      if (i === N - 1 && j === 0) dLastI = rz
      if (i === 0 && j === N - 1) dLastJ = rz
    }
  }
  // Ressam algoritması: uzaktan yakına çiz (yükseklik alanı için satır/sütun sırası yeterli)
  const iAsc = dLastI < dFirst // i arttıkça yaklaşıyor mu
  const jAsc = dLastJ < dFirst

  const bands = 10
  for (let ii = 0; ii < N - 1; ii++) {
    const i = iAsc ? ii : N - 2 - ii
    for (let jj = 0; jj < N - 1; jj++) {
      const j = jAsc ? jj : N - 2 - jj
      const a = i * N + j
      const b = (i + 1) * N + j
      const c = (i + 1) * N + j + 1
      const d = i * N + j + 1
      // yüzey normali → yamaç gölgesi
      const dx = (hh[b] + hh[c] - hh[a] - hh[d]) * 0.5 * ((N - 1) / 2)
      const dz = (hh[d] + hh[c] - hh[a] - hh[b]) * 0.5 * ((N - 1) / 2)
      const inv = 1 / Math.sqrt(dx * dx + 1 + dz * dz)
      const lam = Math.max(0, (-dx * LX + LY - dz * LZ) * inv)
      const avgGround = (g.dtm[a] + g.dtm[b] + g.dtm[c] + g.dtm[d]) / 4
      const t = (avgGround - g.minH) / range
      // renk: hipsometrik ↔ kademeli bant (kontur)
      const tb = Math.floor(t * bands) / (bands - 1)
      let [r, gg, bb] = ramp(t * (1 - contour) + tb * contour)
      const kind = mix > 0.05 ? Math.max(g.kind[a], g.kind[b], g.kind[c], g.kind[d]) : 0
      if (kind === 1) {
        const m = mix * 0.55 // orman zemini: hafif koyu yeşil
        r = r * (1 - m) + 58 * m
        gg = gg * (1 - m) + 96 * m
        bb = bb * (1 - m) + 56 * m
      }
      const shade = (0.38 + 0.72 * lam) * (1 - contour) + (0.82 + 0.18 * lam) * contour
      const col = `rgb(${Math.min(255, r * shade) | 0},${Math.min(255, gg * shade) | 0},${Math.min(255, bb * shade) | 0})`
      ctx.fillStyle = col
      ctx.strokeStyle = col
      ctx.beginPath()
      ctx.moveTo(px[a], py[a])
      ctx.lineTo(px[b], py[b])
      ctx.lineTo(px[c], py[c])
      ctx.lineTo(px[d], py[d])
      ctx.closePath()
      ctx.fill()
      ctx.stroke() // dikiş boşluklarını kapatır
    }
  }

  // DTM / DSM: ince teknik tel kafes (her 3. çizgi)
  const wire = (1 - contour) * 0.5
  if (wire > 0.02) {
    const p = new Path2D()
    for (let i = 0; i < N; i += 3) {
      p.moveTo(px[i * N], py[i * N])
      for (let j = 1; j < N; j++) p.lineTo(px[i * N + j], py[i * N + j])
    }
    for (let j = 0; j < N; j += 3) {
      p.moveTo(px[j], py[j])
      for (let i = 1; i < N; i++) p.lineTo(px[i * N + j], py[i * N + j])
    }
    ctx.lineWidth = 0.6
    ctx.strokeStyle = light ? `rgba(20,30,40,${wire * 0.35})` : `rgba(255,255,255,${wire * 0.22})`
    ctx.stroke(p)
  }

  // DSM nesneleri: ağaçlar ve binalar ayrı 3D nesne olarak, uzaktan yakına sıralı çizilir
  if (mix > 0.02) {
    const P = (x: number, y: number, z: number) => {
      const rx = x * cos - z * sin
      const rz = x * sin + z * cos
      const kk = cam / (rz * ct - y * st + cam)
      return { x: cx + rx * s * kk, y: cy - (y * ct + rz * st) * s * kk, d: rz, k: kk }
    }
    const Y = 1.35 // dikey abartı (yüzeyle aynı)
    ctx.globalAlpha = Math.min(1, mix * 1.6) // nesneler boyla birlikte belirir / kaybolur
    const objs: { d: number; draw: () => void }[] = []

    // --- Ağaçlar
    for (const t of g.trees) {
      objs.push({
        d: t.x * sin + t.z * cos,
        draw: () => {
          const y0 = t.g * Y
          const hT = t.h * Y * mix
          const base = P(t.x, y0, t.z)
          const rPx = t.rad * s * base.k
          // gölge (ışığın tersine kaymış elips)
          const sh = P(t.x + 0.025 * mix, y0, t.z + 0.02 * mix)
          ctx.fillStyle = 'rgba(0,0,0,0.28)'
          ctx.beginPath()
          ctx.ellipse(sh.x, sh.y, rPx * 1.05, rPx * 0.55, 0, 0, Math.PI * 2)
          ctx.fill()
          // gövde
          const trunkTop = P(t.x, y0 + hT * (t.conifer ? 0.35 : 0.5), t.z)
          ctx.strokeStyle = 'rgb(98,70,46)'
          ctx.lineWidth = Math.max(1, rPx * 0.22)
          ctx.beginPath()
          ctx.moveTo(base.x, base.y)
          ctx.lineTo(trunkTop.x, trunkTop.y)
          ctx.stroke()
          // renk tonları
          const g1 = t.conifer ? [32, 92, 58] : [58, 128, 62]
          const v = 0.85 + t.tone * 0.3
          const dark = `rgb(${(g1[0] * v * 0.62) | 0},${(g1[1] * v * 0.62) | 0},${(g1[2] * v * 0.62) | 0})`
          const mid = `rgb(${(g1[0] * v) | 0},${(g1[1] * v) | 0},${(g1[2] * v) | 0})`
          const lite = `rgb(${Math.min(255, g1[0] * v * 1.45) | 0},${Math.min(255, g1[1] * v * 1.35) | 0},${Math.min(255, g1[2] * v * 1.3) | 0})`
          if (t.conifer) {
            // çam: iki katlı koni, sol yüz aydınlık / sağ yüz gölgede
            const tiers = [
              { y1: 0.3, y2: 0.78, w: 1.0 },
              { y1: 0.58, y2: 1.0, w: 0.72 },
            ]
            for (const tr of tiers) {
              const bL = P(t.x, y0 + hT * tr.y1, t.z)
              const tip = P(t.x, y0 + hT * tr.y2, t.z)
              const half = rPx * tr.w
              ctx.fillStyle = lite
              ctx.beginPath()
              ctx.moveTo(tip.x, tip.y)
              ctx.lineTo(bL.x - half, bL.y)
              ctx.lineTo(bL.x, bL.y + half * 0.25)
              ctx.closePath()
              ctx.fill()
              ctx.fillStyle = dark
              ctx.beginPath()
              ctx.moveTo(tip.x, tip.y)
              ctx.lineTo(bL.x, bL.y + half * 0.25)
              ctx.lineTo(bL.x + half, bL.y)
              ctx.closePath()
              ctx.fill()
            }
          } else {
            // yaprak döken: yuvarlak taç — gölgeli taban, orta ton, aydınlık üst-sol
            const c = P(t.x, y0 + hT * 0.78, t.z)
            ctx.fillStyle = dark
            ctx.beginPath()
            ctx.arc(c.x, c.y, rPx, 0, Math.PI * 2)
            ctx.fill()
            ctx.fillStyle = mid
            ctx.beginPath()
            ctx.arc(c.x - rPx * 0.15, c.y - rPx * 0.15, rPx * 0.78, 0, Math.PI * 2)
            ctx.fill()
            ctx.fillStyle = lite
            ctx.beginPath()
            ctx.arc(c.x - rPx * 0.35, c.y - rPx * 0.38, rPx * 0.36, 0, Math.PI * 2)
            ctx.fill()
          }
        },
      })
    }

    // --- Binalar: gölge + duvarlar + pencereler + beşik çatı
    for (const b of g.houses) {
      objs.push({
        d: b.x * sin + b.z * cos,
        draw: () => {
          const y0 = b.g * Y
          const wallH = b.h * 0.68 * Y * mix
          const ridgeH = b.h * Y * mix
          const hw = b.w / 2
          const hd = b.d / 2
          const xs = [b.x - hw, b.x + hw, b.x + hw, b.x - hw]
          const zs = [b.z - hd, b.z - hd, b.z + hd, b.z + hd]
          // gölge
          ctx.fillStyle = 'rgba(0,0,0,0.3)'
          ctx.beginPath()
          xs.forEach((x, q) => {
            const sp = P(x + 0.05 * mix, y0, zs[q] + 0.04 * mix)
            if (q) ctx.lineTo(sp.x, sp.y)
            else ctx.moveTo(sp.x, sp.y)
          })
          ctx.closePath()
          ctx.fill()
          const bot = xs.map((x, q) => P(x, y0 - 0.015, zs[q]))
          const top = xs.map((x, q) => P(x, y0 + wallH, zs[q]))
          // sırt x ekseni boyunca; uçları kısa kenarların ortasında
          const r0 = P(b.x - hw, y0 + ridgeH, b.z)
          const r1 = P(b.x + hw, y0 + ridgeH, b.z)
          const faces = [
            { q: [0, 1], nx: 0, nz: -1, ridge: null as null | typeof r0 },
            { q: [1, 2], nx: 1, nz: 0, ridge: r1 },
            { q: [2, 3], nx: 0, nz: 1, ridge: null as null | typeof r0 },
            { q: [3, 0], nx: -1, nz: 0, ridge: r0 },
          ]
            .map((f) => ({ ...f, d: (bot[f.q[0]].d + bot[f.q[1]].d) / 2 }))
            .sort((f1, f2) => f2.d - f1.d)
          const lerp = (a: { x: number; y: number }, c: { x: number; y: number }, u: number) => ({ x: a.x + (c.x - a.x) * u, y: a.y + (c.y - a.y) * u })
          for (const f of faces) {
            const lam = Math.max(0, f.nx * LX + f.nz * LZ) * 0.85 + 0.42
            const cw = Math.min(255, 226 * lam) | 0
            ctx.fillStyle = `rgb(${cw},${(cw * 0.96) | 0},${(cw * 0.9) | 0})` // açık bej cephe
            const [i0, i1] = f.q
            ctx.beginPath()
            ctx.moveTo(bot[i0].x, bot[i0].y)
            ctx.lineTo(bot[i1].x, bot[i1].y)
            ctx.lineTo(top[i1].x, top[i1].y)
            if (f.ridge) ctx.lineTo(f.ridge.x, f.ridge.y) // üçgen alınlık
            ctx.lineTo(top[i0].x, top[i0].y)
            ctx.closePath()
            ctx.fill()
            // pencereler: 2 satır × (uzun cephede 3, kısa cephede 1) sütun
            if (mix > 0.6) {
              const cols = f.ridge ? 1 : 3
              ctx.fillStyle = lam > 0.8 ? 'rgba(70,96,120,0.92)' : 'rgba(40,56,72,0.92)'
              for (let row = 0; row < 2; row++) {
                for (let col = 0; col < cols; col++) {
                  const u0 = (col + 0.28) / cols
                  const u1 = (col + 0.72) / cols
                  const v0 = 0.18 + row * 0.42
                  const v1 = v0 + 0.24
                  const b0 = lerp(bot[i0], bot[i1], u0)
                  const b1 = lerp(bot[i0], bot[i1], u1)
                  const t0 = lerp(top[i0], top[i1], u0)
                  const t1 = lerp(top[i0], top[i1], u1)
                  const pA = lerp(b0, t0, v0)
                  const pB = lerp(b1, t1, v0)
                  const pC = lerp(b1, t1, v1)
                  const pD = lerp(b0, t0, v1)
                  ctx.beginPath()
                  ctx.moveTo(pA.x, pA.y)
                  ctx.lineTo(pB.x, pB.y)
                  ctx.lineTo(pC.x, pC.y)
                  ctx.lineTo(pD.x, pD.y)
                  ctx.closePath()
                  ctx.fill()
                }
              }
            }
          }
          // çatı: iki eğimli yüz, ışığa göre tonlu
          const roofs = [
            { pts: [top[0], top[1], r1, r0], nz: -1 },
            { pts: [top[3], top[2], r1, r0], nz: 1 },
          ]
            .map((rf) => ({ ...rf, d: (rf.pts[0].d + rf.pts[1].d) / 2 }))
            .sort((a1, a2) => a2.d - a1.d)
          for (const rf of roofs) {
            const lam = Math.max(0, LY * 0.7 + rf.nz * LZ * 0.7) + 0.35
            ctx.fillStyle = `rgb(${Math.min(255, 196 * lam) | 0},${Math.min(255, 72 * lam) | 0},${Math.min(255, 52 * lam) | 0})`
            ctx.beginPath()
            ctx.moveTo(rf.pts[0].x, rf.pts[0].y)
            for (let q = 1; q < 4; q++) ctx.lineTo(rf.pts[q].x, rf.pts[q].y)
            ctx.closePath()
            ctx.fill()
          }
          ctx.strokeStyle = 'rgba(60,24,16,0.5)'
          ctx.lineWidth = 1
          ctx.beginPath()
          ctx.moveTo(r0.x, r0.y)
          ctx.lineTo(r1.x, r1.y)
          ctx.stroke()
        },
      })
    }

    objs.sort((o1, o2) => o2.d - o1.d) // uzaktan yakına
    for (const o of objs) o.draw()
    ctx.globalAlpha = 1
  }

  // Kontur çizgileri (DTM yüzeyine oturur), her 5. çizgi kalın
  if (contour > 0.02) {
    const minor = new Path2D()
    const major = new Path2D()
    const step = range / g.levels
    const cs = g.contours
    for (let q = 0; q < cs.length; q += 5) {
      const L = cs[q + 4]
      const y = (g.minH + L * step) * 1.35 + 0.004
      const proj = (x: number, z: number) => {
        const rx = x * cos - z * sin
        const rz = x * sin + z * cos
        const kk = cam / (rz * ct - y * st + cam)
        return [cx + rx * s * kk, cy - (y * ct + rz * st) * s * kk] as const
      }
      const [x1, y1] = proj(cs[q], cs[q + 1])
      const [x2, y2] = proj(cs[q + 2], cs[q + 3])
      const path = L % 5 === 0 ? major : minor
      path.moveTo(x1, y1)
      path.lineTo(x2, y2)
    }
    ctx.lineWidth = 0.9
    ctx.strokeStyle = `rgba(40,30,20,${0.55 * contour})`
    ctx.stroke(minor)
    ctx.lineWidth = 1.8
    ctx.strokeStyle = `rgba(30,20,12,${0.85 * contour})`
    ctx.stroke(major)
  }
  ctx.lineWidth = 1
}
