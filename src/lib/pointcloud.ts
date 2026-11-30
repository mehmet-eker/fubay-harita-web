/**
 * Gerçekçi görünümlü sentetik LiDAR sahnesi:
 * yüksekliğe göre renklenen zemin, yol + şerit çizgisi, binalar, ağaçlar ve enerji hattı.
 * Noktalar renk paletindeki bir indeksle saklanır → çizimde renk başına tek fillStyle.
 */

export type ScenePoint = { x: number; y: number; z: number; c: number }

function rng(seed: number) {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}

// ---- Palet ----------------------------------------------------------------
// 0..15: zemin yükseklik rampası (mavi → camgöbeği → yeşil → sarı → turuncu)
const RAMP: [number, number, number][] = [
  [38, 72, 168],
  [30, 132, 205],
  [34, 184, 190],
  [62, 190, 120],
  [168, 206, 72],
  [236, 196, 64],
  [238, 128, 46],
]
export const GROUND_STEPS = 16
const C_TREE = [16, 17, 18, 19] // yeşil tonları
const C_TRUNK = 20
const C_ROOF = [21, 22]
const C_WALL = 23
const C_ROAD = [24, 25]
const C_MARK = 26
const C_POWER = 27

function rampColor(t: number): [number, number, number] {
  const p = Math.max(0, Math.min(1, t)) * (RAMP.length - 1)
  const i = Math.min(RAMP.length - 2, Math.floor(p))
  const f = p - i
  const a = RAMP[i]
  const b = RAMP[i + 1]
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f]
}

/** Koyu / açık zemin için renk dizileri (indeks → css rengi). */
export function scenePalette(light: boolean): string[] {
  const out: string[] = []
  const k = light ? 0.72 : 1 // açık zeminde renkleri koyulaştır
  const a = light ? 0.9 : 0.88
  const rgba = (r: number, g: number, b: number, al = a) => `rgba(${Math.round(r * k)},${Math.round(g * k)},${Math.round(b * k)},${al})`
  for (let i = 0; i < GROUND_STEPS; i++) {
    const [r, g, b] = rampColor(i / (GROUND_STEPS - 1))
    out.push(rgba(r, g, b))
  }
  out.push(rgba(34, 139, 74), rgba(52, 168, 83), rgba(88, 180, 90), rgba(28, 110, 64)) // ağaç
  out.push(rgba(120, 88, 60)) // gövde
  out.push(rgba(214, 92, 60), rgba(190, 70, 52)) // çatı
  out.push(rgba(170, 170, 178)) // duvar
  out.push(light ? 'rgba(70,72,78,0.9)' : 'rgba(110,112,120,0.9)', light ? 'rgba(90,92,98,0.9)' : 'rgba(132,134,142,0.9)') // asfalt
  out.push(light ? 'rgba(30,30,30,0.95)' : 'rgba(245,245,240,0.95)') // şerit
  out.push(light ? 'rgba(150,110,0,0.95)' : 'rgba(255,236,150,0.95)') // enerji hattı
  return out
}

// ---- Sahne ----------------------------------------------------------------
const X = 1.5 // x ∈ [-X, X]
const Z = 1.0 // z ∈ [-Z, Z]

function terrain(x: number, z: number) {
  return (
    0.16 * Math.sin(1.3 * x + 0.5) * Math.cos(1.1 * z) +
    0.09 * Math.sin(2.7 * x + 1.3 * z + 2) +
    0.035 * Math.sin(5.1 * x - 4.3 * z) +
    0.26 * Math.exp(-((x + 0.75) ** 2 + (z - 0.35) ** 2) * 2.4) +
    0.12 * Math.exp(-((x - 0.9) ** 2 + (z + 0.2) ** 2) * 3.5)
  )
}
const roadZ = (x: number) => 0.32 * Math.sin(1.15 * x) - 0.12
const ROAD_W = 0.07

export function buildScene(count: number, seed = 7): { pts: ScenePoint[]; minY: number; maxY: number } {
  const r = rng(seed)
  const pts: ScenePoint[] = []
  let minY = Infinity
  let maxY = -Infinity
  for (let i = 0; i < 4000; i++) {
    const h = terrain((r() * 2 - 1) * X, (r() * 2 - 1) * Z)
    minY = Math.min(minY, h)
    maxY = Math.max(maxY, h)
  }
  const groundIdx = (h: number) => Math.min(GROUND_STEPS - 1, Math.max(0, Math.floor(((h - minY) / (maxY - minY)) * GROUND_STEPS)))

  // Binalar (yol kenarında)
  const buildings = Array.from({ length: 7 }, (_, i) => {
    const x = -1.1 + i * 0.36 + (r() - 0.5) * 0.08
    const side = i % 2 ? 1 : -1
    const w = 0.1 + r() * 0.1
    const d = 0.08 + r() * 0.08
    const z = roadZ(x) + side * (ROAD_W + 0.08 + d / 2 + r() * 0.05)
    return { x, z, w, d, h: 0.07 + r() * 0.12, roof: C_ROOF[i % 2] }
  })
  const inBuilding = (x: number, z: number, pad = 0.02) =>
    buildings.some((b) => Math.abs(x - b.x) < b.w / 2 + pad && Math.abs(z - b.z) < b.d / 2 + pad)

  // Enerji hattı direkleri
  const lineZ = -0.82
  const towers = [-1.4, -0.7, 0, 0.7, 1.4].map((x) => ({ x, base: terrain(x, lineZ), top: terrain(x, lineZ) + 0.34 }))

  const nGround = Math.floor(count * 0.6)
  const nTree = Math.floor(count * 0.24)
  const nBuild = Math.floor(count * 0.1)
  const nPower = count - nGround - nTree - nBuild

  // Zemin + yol
  for (let i = 0; i < nGround; i++) {
    const x = (r() * 2 - 1) * X
    const z = (r() * 2 - 1) * Z
    if (inBuilding(x, z)) continue
    const dz = z - roadZ(x)
    let y = terrain(x, z)
    let c: number
    if (Math.abs(dz) < ROAD_W) {
      y = terrain(x, roadZ(x)) + 0.004 // yol yüzeyi düz
      const mark = Math.abs(dz) < 0.006 && Math.floor((x + 2) * 18) % 2 === 0
      c = mark ? C_MARK : C_ROAD[r() < 0.5 ? 0 : 1]
    } else {
      c = groundIdx(y)
    }
    pts.push({ x, y, z, c })
  }

  // Ağaçlar: bir orman kümesi + dağınık ağaçlar
  const trees: { x: number; z: number; r: number; t: number }[] = []
  let guard = 0
  while (trees.length < 150 && guard++ < 5000) {
    const forest = trees.length < 100
    const x = forest ? -1.45 + r() * 0.9 : (r() * 2 - 1) * X
    const z = forest ? 0.1 + r() * 0.85 : (r() * 2 - 1) * Z
    if (Math.abs(z - roadZ(x)) < ROAD_W + 0.05 || inBuilding(x, z, 0.06) || Math.abs(z - lineZ) < 0.06) continue
    trees.push({ x, z, r: 0.03 + r() * 0.035, t: 0.03 + r() * 0.04 })
  }
  for (let i = 0; i < nTree; i++) {
    const t = trees[i % trees.length]
    const g = terrain(t.x, t.z)
    if (r() < 0.06) {
      // gövde
      pts.push({ x: t.x + (r() - 0.5) * 0.006, y: g + r() * t.t, z: t.z + (r() - 0.5) * 0.006, c: C_TRUNK })
      continue
    }
    // taç: elipsoid yüzeyine yakın noktalar
    const u = r() * Math.PI * 2
    const v = Math.acos(2 * r() - 1)
    const rr = t.r * (0.75 + r() * 0.25)
    pts.push({
      x: t.x + Math.sin(v) * Math.cos(u) * rr,
      y: g + t.t + t.r + Math.cos(v) * rr * 1.25,
      z: t.z + Math.sin(v) * Math.sin(u) * rr,
      c: C_TREE[Math.floor(r() * C_TREE.length)],
    })
  }

  // Binalar: çatı yoğun, duvar seyrek
  for (let i = 0; i < nBuild; i++) {
    const b = buildings[i % buildings.length]
    const g = terrain(b.x, b.z)
    if (r() < 0.65) {
      pts.push({ x: b.x + (r() - 0.5) * b.w, y: g + b.h, z: b.z + (r() - 0.5) * b.d, c: b.roof })
    } else {
      const onX = r() < 0.5
      const s = r() < 0.5 ? -0.5 : 0.5
      pts.push({
        x: b.x + (onX ? s * b.w : (r() - 0.5) * b.w),
        y: g + r() * b.h,
        z: b.z + (onX ? (r() - 0.5) * b.d : s * b.d),
        c: C_WALL,
      })
    }
  }

  // Enerji hattı: direkler + 3 sarkık iletken
  for (let i = 0; i < nPower; i++) {
    if (r() < 0.3) {
      const t = towers[Math.floor(r() * towers.length)]
      const k = r()
      const spread = 0.012 * (1 - k)
      pts.push({ x: t.x + (r() - 0.5) * spread, y: t.base + k * (t.top - t.base), z: lineZ + (r() - 0.5) * spread, c: C_POWER })
    } else {
      const seg = Math.floor(r() * (towers.length - 1))
      const a = towers[seg]
      const b = towers[seg + 1]
      const f = r()
      const wire = Math.floor(r() * 3) - 1
      const top = a.top + (b.top - a.top) * f - 0.04 * Math.abs(wire)
      const sag = 0.06 * 4 * f * (1 - f)
      pts.push({ x: a.x + (b.x - a.x) * f, y: top - sag, z: lineZ + wire * 0.025, c: C_POWER })
    }
  }

  return { pts, minY, maxY }
}

export const PALETTE_SIZE = 28
