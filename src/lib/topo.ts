/** Deterministik, organik görünümlü topografik kontur path'leri üretir. */

function rand(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

/** Tek bir kapalı kontur halkası (SVG path d). */
export function contour(cx: number, cy: number, r: number, seed: number, wobble = 0.18, steps = 72) {
  const rnd = rand(seed)
  const harmonics = Array.from({ length: 4 }, (_, i) => ({
    k: i + 2,
    a: (rnd() * wobble) / (i + 1),
    p: rnd() * Math.PI * 2,
  }))
  const pts: [number, number][] = []
  for (let i = 0; i < steps; i++) {
    const t = (i / steps) * Math.PI * 2
    let m = 1
    for (const h of harmonics) m += h.a * Math.sin(h.k * t + h.p)
    pts.push([cx + Math.cos(t) * r * m * 1.35, cy + Math.sin(t) * r * m])
  }
  // Catmull-Rom → cubic bezier ile yumuşat
  let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`
  for (let i = 0; i < pts.length; i++) {
    const p0 = pts[(i - 1 + pts.length) % pts.length]
    const p1 = pts[i]
    const p2 = pts[(i + 1) % pts.length]
    const p3 = pts[(i + 2) % pts.length]
    const c1x = p1[0] + (p2[0] - p0[0]) / 6
    const c1y = p1[1] + (p2[1] - p0[1]) / 6
    const c2x = p2[0] - (p3[0] - p1[0]) / 6
    const c2y = p2[1] - (p3[1] - p1[1]) / 6
    d += ` C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`
  }
  return d + 'Z'
}

/** Bir tepe etrafında iç içe kontur seti. */
export function hill(cx: number, cy: number, maxR: number, count: number, seed: number) {
  return Array.from({ length: count }, (_, i) => contour(cx, cy, maxR * ((count - i) / count), seed + i * 13, 0.22))
}
