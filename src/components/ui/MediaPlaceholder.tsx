import type { CSSProperties, ReactNode } from 'react'

type Props = {
  /** CSS aspect-ratio, örn. "16/9", "4/5". Verilmezse ebeveyni doldurur. */
  ratio?: string
  /** Placeholder üzerinde görünecek açıklama — hangi görselin geleceğini anlatır */
  label: string
  /** Gerçek görsel geldiğinde buraya yol verin: src="/images/drone-01.jpg" */
  src?: string
  /** Video için (mp4/webm). Verilirse src yerine video oynatılır. */
  video?: string
  tone?: 'cool' | 'warm' | 'neutral'
  className?: string
  style?: CSSProperties
  /** Görselin üstüne binecek overlay içerik (etiketler, veriler) */
  children?: ReactNode
  hideLabel?: boolean
}

// Tema renklerini (ink) kullanır: koyu modda koyu, açık modda açık yer tutucu
const tones = {
  cool: 'from-ink-3 via-ink-2 to-ink',
  warm: 'from-ink-3 via-ink-2 to-ink',
  neutral: 'from-ink-3 via-ink-2 to-ink',
}

/**
 * Yüksek kaliteli görsel/video yer tutucu.
 * Oran, karartma overlay'i ve köşe işaretleri hazırdır; sadece src/video vermeniz yeterli.
 */
export default function MediaPlaceholder({
  ratio,
  label,
  src,
  video,
  tone = 'neutral',
  className = '',
  style,
  children,
  hideLabel,
}: Props) {
  return (
    <div
      className={`relative isolate overflow-hidden bg-ink-2 ${className}`}
      style={{ aspectRatio: ratio, ...style }}
    >
      {/* === GERÇEK GÖRSEL / VİDEO BURAYA ===
          src veya video prop'u verildiğinde otomatik olarak gösterilir. */}
      {video ? (
        <video className="absolute inset-0 h-full w-full object-cover" src={video} autoPlay muted loop playsInline />
      ) : src ? (
        <img className="absolute inset-0 h-full w-full object-cover" src={src} alt={label} loading="lazy" />
      ) : (
        <div className={`absolute inset-0 bg-gradient-to-br ${tones[tone]}`}>
          <div className="absolute inset-0 bg-hatch" />
          <div className="absolute inset-0 bg-grid opacity-60" />
        </div>
      )}

      {/* Okunabilirlik için karartma overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />

      {/* Köşe işaretleri */}
      {(['left-3 top-3 border-l border-t', 'right-3 top-3 border-r border-t', 'left-3 bottom-3 border-l border-b', 'right-3 bottom-3 border-r border-b'] as const).map(
        (c) => (
          <span key={c} className={`absolute h-3 w-3 border-bone/40 ${c}`} />
        ),
      )}

      {!src && !video && !hideLabel && (
        <span className="absolute bottom-5 left-5 max-w-[80%] font-mono text-[10px] uppercase tracking-[0.18em] text-mute">
          [ görsel ] {label}
        </span>
      )}

      {children && <div className="absolute inset-0">{children}</div>}
    </div>
  )
}
