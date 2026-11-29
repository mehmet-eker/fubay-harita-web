import { motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import type { Sector } from '../../data/content'
import { useScrollTo } from '../../lib/lenis'
import BrandLogo from '../ui/BrandLogo'
import SectorSwitcher from './SectorSwitcher'
import ThemeToggle from './ThemeToggle'

export function Logo({ subtitle = false, compact = false }: { subtitle?: boolean; compact?: boolean }) {
  return <BrandLogo subtitle={subtitle} compact={compact} />
}

export default function Navbar() {
  const { pathname } = useLocation()
  const active: Sector | null = pathname.startsWith('/harita') ? 'harita' : pathname.startsWith('/insaat') ? 'insaat' : null
  const scrollTo = useScrollTo()
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 40))

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed inset-x-0 top-0 z-50 ${active ? `theme-${active}` : ''} transition-[background-color,border-color] duration-500 ${
        scrolled ? 'border-b border-line bg-ink/75 backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-3 px-4 md:h-[72px] md:px-8">
        <Link to="/" aria-label="FUBAY ana sayfa" className="shrink-0">
          <Logo compact />
        </Link>

        <SectorSwitcher active={active} />

        <div className="flex shrink-0 items-center gap-2">
        <ThemeToggle />
        <button
          type="button"
          onClick={() => scrollTo('#iletisim')}
          className="group flex shrink-0 items-center gap-2 rounded-full bg-bone px-3 py-2 text-sm font-semibold text-ink transition-colors hover:bg-accent md:px-5"
        >
          <span className="hidden md:inline">Teklif Al</span>
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </button>
        </div>
      </nav>
    </motion.header>
  )
}
