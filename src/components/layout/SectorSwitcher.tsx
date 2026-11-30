import { motion } from 'framer-motion'
import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import { sectors, type Sector } from '../../data/content'

/** Navbar'daki iki sektör arası tek tık geçiş: "Harita | İnşaat" */
export default function SectorSwitcher({ active }: { active: Sector | null }) {
  return (
    <div
      role="tablist"
      aria-label="Sektör seçimi"
      className="relative flex items-center rounded-full border border-line-strong bg-ink/60 p-1 backdrop-blur"
    >
      {(Object.keys(sectors) as Sector[]).map((key, i) => {
        const s = sectors[key]
        const isActive = active === key
        return (
          <Fragment key={key}>
            {/* İki sekme arasında ince ayırıcı çizgi */}
            {i > 0 && <span aria-hidden className="mx-0.5 h-5 w-px bg-line-strong md:h-6" />}
            <Link
              to={s.path}
              role="tab"
              aria-selected={isActive}
              className={`relative z-10 rounded-full px-3 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors duration-300 min-[380px]:px-4 min-[380px]:text-[12px] sm:px-6 md:px-8 md:py-2.5 md:text-[13px] md:tracking-[0.14em] ${
                isActive ? 'text-ink' : key === 'harita' ? 'text-mute hover:text-harita' : 'text-mute hover:text-insaat'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="sector-pill"
                  className="absolute inset-0 -z-10 rounded-full bg-accent"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
              {s.short}
            </Link>
          </Fragment>
        )
      })}
    </div>
  )
}
