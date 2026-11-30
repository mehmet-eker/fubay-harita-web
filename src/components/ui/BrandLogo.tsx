/**
 * FUBAY logosu — kurumsal logonun (public/brand/fubay-logo-full.jpg) SVG yeniden çizimi:
 * dolu bronz konum pini, içinde beyaz daire ve drone silüeti.
 * Kurumsal vektör dosyası (SVG/AI) gelirse BrandMark'ı onunla değiştirin.
 */
export const BRAND_BRONZE = '#A16B24'

/** Pin + drone işareti. `hole` dairenin içini doldurur (varsayılan şeffaf = arka plan görünür). */
export function BrandMark({ className = 'h-9 w-auto', color = BRAND_BRONZE, hole }: { className?: string; color?: string; hole?: string }) {
  return (
    <svg viewBox="0 0 368 622" className={className} aria-hidden>
      {/* pin: dış gövde − iç daire (evenodd ile delik) */}
      <path
        fillRule="evenodd"
        fill={color}
        d="M184 621 L35 292 A183 183 0 1 1 333 292 Z M184 38 A148 148 0 1 0 184.01 38 Z"
      />
      {hole && <circle cx="184" cy="186" r="148" fill={hole} />}
      {/* drone */}
      <g fill={color}>
        <rect x="55" y="141" width="66" height="11" rx="5.5" />
        <rect x="247" y="141" width="66" height="11" rx="5.5" />
        <rect x="80" y="160" width="18" height="38" rx="7" />
        <rect x="270" y="160" width="18" height="38" rx="7" />
        <path d="M88 168 C120 173 140 172 160 164 C175 156 193 156 208 164 C228 172 248 173 280 168 L286 186 C255 189 238 187 222 197 C205 209 200 229 184 229 C168 229 163 209 146 197 C130 187 113 189 82 186 Z" />
        <path d="M128 204 L141 207 C135 220 134 232 134 238 L121 239 C120 228 122 215 128 204 Z" />
        <path d="M240 204 L227 207 C233 220 234 232 234 238 L247 239 C248 228 246 215 240 204 Z" />
      </g>
    </svg>
  )
}

/**
 * Tam logo: işaret + "FUBAY" + (isteğe bağlı) alt yazı.
 * compact: dar ekranlarda (navbar) yalnızca pin işareti.
 */
export default function BrandLogo({ subtitle = false, compact = false, large = false, className = '' }: { subtitle?: boolean; compact?: boolean; large?: boolean | 'xl'; className?: string }) {
  return (
    <span className={`flex items-center gap-3 text-brand ${className}`}>
      <BrandMark className={large === 'xl' ? 'h-16 w-auto md:h-20' : large ? 'h-10 w-auto min-[380px]:h-11 md:h-12' : 'h-9 w-auto'} color="currentColor" />
      <span className={`flex-col leading-none ${compact ? 'hidden sm:flex' : 'flex'}`}>
        <span className={`font-logo font-extrabold tracking-[0.01em] ${large === 'xl' ? 'text-[2.4rem] md:text-[2.9rem]' : large ? 'text-[1.85rem]' : 'text-[1.45rem]'}`}>FUBAY</span>
        {subtitle && (
          <span className={`font-logo font-light tracking-[0.01em] ${large === 'xl' ? 'mt-2.5 text-[13px] md:text-[15px]' : large ? 'mt-2 text-[12px]' : 'mt-1.5 text-[10px]'}`}>Mühendislik ve İnşaat Tic. Ltd. Şti.</span>
        )}
      </span>
    </span>
  )
}
