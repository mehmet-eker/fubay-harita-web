import { motion } from 'framer-motion'

const ease = [0.16, 1, 0.3, 1] as const

/** Katman: aşağıdan yukarı sırayla "inşa edilir" */
function Layer({ i, children }: { i: number; children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.8 + i * 0.18, ease }}>
      {children}
    </motion.g>
  )
}

/** Sağdaki açıklama: katmandan çıkan kılavuz çizgi + etiket */
function Label({ x, y, ty, text, i }: { x: number; y: number; ty?: number; text: string; i: number }) {
  const yy = ty ?? y
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 2.2 + i * 0.08 }}>
      <path d={`M${x} ${y} L304 ${yy} L310 ${yy}`} fill="none" stroke="currentColor" strokeOpacity="0.45" strokeWidth="0.8" />
      <circle cx={x} cy={y} r="1.8" fill="var(--color-accent)" />
      <text x="314" y={yy + 4} fontSize="12" fill="currentColor" fontFamily="Archivo, sans-serif">
        {text}
      </text>
    </motion.g>
  )
}

/** Boru kesiti: kum yatağında boru + içinde akışı gösteren nabız halkası */
function Pipe({ cx, cy, r, color, i }: { cx: number; cy: number; r: number; color: string; i: number }) {
  return (
    <motion.g initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 1.0 + i * 0.15, ease }} style={{ transformOrigin: `${cx}px ${cy}px` }}>
      {/* hendek dolgusu */}
      <rect x={cx - r - 9} y={cy - r - 10} width={(r + 9) * 2} height={r * 2 + 18} fill="#7a6247" opacity="0.55" />
      <circle cx={cx} cy={cy} r={r} fill="#14181d" stroke={color} strokeWidth="3" />
      <motion.circle
        cx={cx}
        cy={cy}
        r={r * 0.45}
        fill={color}
        animate={{ opacity: [0.85, 0.25, 0.85], scale: [0.8, 1.15, 0.8] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }}
        style={{ transformOrigin: `${cx}px ${cy}px` }}
      />
    </motion.g>
  )
}

/**
 * İnşaat hero görseli: animasyonlu tipik yol en kesiti.
 * Zemin → alt temel → temel → binder → aşınma sırasıyla kurulur; altında altyapı boruları,
 * yanlarda bordür, parke tretuvar ve peyzaj. Fotoğraf yerine firmanın 4 hizmetini tek çizimde anlatır.
 */
export default function RoadSection({ className = '' }: { className?: string }) {
  // parke derzleri
  const joints = (x0: number, x1: number) => Array.from({ length: Math.floor((x1 - x0) / 7) }, (_, k) => x0 + 7 * (k + 1))

  return (
    <div className={`relative overflow-hidden border border-line bg-ink-2 ${className}`}>
      <div className="absolute inset-0 bg-grid opacity-60" />
      <div className="absolute bottom-4 left-4 z-10 flex items-center gap-2">
        <span className="bg-accent px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink">Tipik yol en kesiti</span>
      </div>
      <svg viewBox="0 70 400 400" className="relative h-full w-full text-bone" role="img" aria-label="Yol en kesiti: asfalt katmanları, bordür, parke tretuvar, peyzaj ve altyapı boruları">
        <defs>
          <pattern id="rs-gravel" width="8" height="8" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.1" fill="#000" opacity="0.25" />
            <circle cx="6" cy="5.5" r="0.9" fill="#fff" opacity="0.18" />
          </pattern>
          <pattern id="rs-earth" width="14" height="14" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="4" r="0.9" fill="#000" opacity="0.22" />
            <circle cx="10" cy="10" r="0.7" fill="#fff" opacity="0.08" />
          </pattern>
        </defs>

        {/* Zemin / dolgu */}
        <Layer i={0}>
          <rect x="20" y="200" width="280" height="250" fill="#4a3a2c" />
          <rect x="20" y="200" width="280" height="250" fill="url(#rs-earth)" />
        </Layer>

        {/* Altyapı boruları */}
        <Pipe cx={92} cy={300} r={12} color="#38bdf8" i={0} />
        <Pipe cx={234} cy={322} r={9} color="#60a5fa" i={1} />
        <Pipe cx={160} cy={400} r={21} color="#a8794a" i={2} />

        {/* Alt temel */}
        <Layer i={1}>
          <rect x="70" y="236" width="180" height="28" fill="#8a7a62" />
          <rect x="70" y="236" width="180" height="28" fill="url(#rs-gravel)" />
        </Layer>
        {/* Temel (plent-miks) */}
        <Layer i={2}>
          <rect x="70" y="214" width="180" height="22" fill="#636871" />
          <rect x="70" y="214" width="180" height="22" fill="url(#rs-gravel)" />
        </Layer>
        {/* Binder */}
        <Layer i={3}>
          <rect x="70" y="205" width="180" height="9" fill="#2c323b" />
        </Layer>
        {/* Aşınma (asfalt, bombeli) + şerit çizgisi */}
        <Layer i={4}>
          <path d="M70 205 L70 200 Q160 193 250 200 L250 205 Z" fill="#1b1f25" />
          <rect x="156" y="195.4" width="8" height="1.6" fill="#f5f5f4" />
        </Layer>

        {/* Bordürler + tretuvarlar (kum yatağı + parke) */}
        <Layer i={5}>
          {[
            { x0: 20, x1: 62, cx: 62 },
            { x0: 258, x1: 300, cx: 250 },
          ].map(({ x0, x1, cx }) => (
            <g key={x0}>
              <rect x={x0} y="198" width={x1 - x0} height="8" fill="#b49a6c" />
              <rect x={x0} y="190" width={x1 - x0} height="8" fill="#9aa0a8" />
              {joints(x0, x1).map((jx) => (
                <line key={jx} x1={jx} y1="190" x2={jx} y2="198" stroke="#5b6068" strokeWidth="0.8" />
              ))}
              {/* bordür taşı */}
              <rect x={cx} y="186" width="8" height="26" fill="#c9ccd1" stroke="#7d828a" strokeWidth="0.6" />
            </g>
          ))}
        </Layer>

        {/* Peyzaj: sağda ağaç, solda çalı */}
        <Layer i={6}>
          <rect x="278" y="150" width="4" height="40" fill="#6b4a2f" />
          <circle cx="280" cy="140" r="19" fill="#2f7a45" />
          <circle cx="273" cy="134" r="9" fill="#46a05e" />
          <circle cx="36" cy="183" r="8" fill="#3c8a50" />
          <circle cx="46" cy="185" r="6" fill="#2f7a45" />
        </Layer>

        {/* Üst etiketler */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 2.1 }} fontSize="12" fontFamily="Archivo, sans-serif" fill="currentColor">
          <path d="M40 190 L40 122" stroke="currentColor" strokeOpacity="0.45" strokeWidth="0.8" />
          <circle cx="40" cy="190" r="1.8" fill="var(--color-accent)" />
          <text x="22" y="116">Parke tretuvar</text>
          <path d="M66 186 L66 156 L74 156" fill="none" stroke="currentColor" strokeOpacity="0.45" strokeWidth="0.8" />
          <circle cx="66" cy="186" r="1.8" fill="var(--color-accent)" />
          <text x="77" y="159.5">Bordür</text>
          <path d="M280 121 L280 98" stroke="currentColor" strokeOpacity="0.45" strokeWidth="0.8" />
          <text x="280" y="92" textAnchor="middle">Peyzaj</text>
        </motion.g>

        {/* Sağ etiketler */}
        <Label i={0} x={240} y={201} ty={186} text="Aşınma" />
        <Label i={1} x={244} y={209.5} ty={202} text="Binder" />
        <Label i={2} x={244} y={225} ty={220} text="Temel" />
        <Label i={3} x={244} y={250} ty={244} text="Alt temel" />
        <Label i={4} x={104} y={300} ty={290} text="Yağmur suyu" />
        <Label i={5} x={243} y={322} text="İçme suyu" />
        <Label i={6} x={181} y={400} text="Kanalizasyon" />
        <Label i={7} x={290} y={430} ty={430} text="Dolgu / zemin" />
      </svg>
    </div>
  )
}
