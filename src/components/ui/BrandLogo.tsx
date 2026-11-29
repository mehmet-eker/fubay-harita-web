/**
 * FUBAY logosu — LinkedIn'deki orijinal logonun (public/brand/fubay-logo.jpg)
 * koyu zeminde net görünmesi için SVG yeniden çizimi: altın renkli konum pini içinde drone.
 * Kurumsal vektör logo (SVG/AI) elinize geçerse BrandMark'ı onunla değiştirin.
 */
export const BRAND_GOLD = '#B58D5B'

export function BrandMark({ className = 'h-8 w-auto', color = BRAND_GOLD }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 32 40" className={className} aria-hidden fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round">
      {/* konum pini */}
      <path d="M16 1.6C8.3 1.6 2.6 7.4 2.6 14.8 2.6 24.6 16 38.2 16 38.2S29.4 24.6 29.4 14.8C29.4 7.4 23.7 1.6 16 1.6Z" strokeWidth="2.6" />
      {/* drone (önden görünüm) */}
      <path d="M8.6 15.2h14.8" strokeWidth="1.8" />
      <path d="M8.6 15.2v-2.6M23.4 15.2v-2.6" strokeWidth="1.6" />
      <path d="M5.8 12.4h5.6M20.6 12.4h5.6" strokeWidth="1.7" />
      <rect x="12.6" y="13.4" width="6.8" height="4.4" rx="1.6" fill={color} stroke="none" />
      <path d="M13.6 17.8l-1.2 2.6M18.4 17.8l1.2 2.6" strokeWidth="1.5" />
    </svg>
  )
}

export default function BrandLogo({ subtitle = false, compact = false, className = '' }: { subtitle?: boolean; compact?: boolean; className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <BrandMark className="h-9 w-auto" />
      {/* compact: dar ekranlarda (navbar) sadece pin logosu */}
      <span className={`flex-col leading-none ${compact ? 'hidden sm:flex' : 'flex'}`}>
        <span className="font-display text-[1.35rem] font-extrabold tracking-[0.02em]" style={{ color: BRAND_GOLD }}>
          FUBAY
        </span>
        {subtitle && (
          <span className="mt-1 text-[9px] font-medium tracking-[0.02em]" style={{ color: BRAND_GOLD }}>
            Harita Mühendislik ve Drone Hizmetleri
          </span>
        )}
      </span>
    </span>
  )
}
