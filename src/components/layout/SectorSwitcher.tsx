import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { sectors, type Sector } from '../../data/content'

/** Navbar'daki iki sektör arası tek tık geçiş. */
export default function SectorSwitcher({ active }: { active: Sector | null }) {
  return (
    <div
      role="tablist"
      aria-label="Sektör seçimi"
      className="relative flex items-center rounded-full border border-line-strong bg-ink/60 p-1 backdrop-blur"
    >
      {(Object.keys(sectors) as Sector[]).map((key) => {
        const s = sectors[key]
        const isActive = active === key
        return (
          <Link
            key={key}
            to={s.path}
            role="tab"
            aria-selected={isActive}
            className={`relative z-10 rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors duration-300 sm:px-5 ${
              isActive ? 'text-ink' : 'text-mute hover:text-bone'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="sector-pill"
                className="absolute inset-0 -z-10 rounded-full bg-accent"
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
              />
            )}
            <span className="sm:hidden">{s.short}</span>
            <span className="hidden sm:inline">{s.name}</span>
          </Link>
        )
      })}
    </div>
  )
}
