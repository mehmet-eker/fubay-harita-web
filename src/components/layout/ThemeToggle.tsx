import { AnimatePresence, motion } from 'framer-motion'
import { Moon, Sun } from 'lucide-react'
import { useState } from 'react'

type Theme = 'dark' | 'light'
const KEY = 'fubay-theme'

const current = (): Theme => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')

export function applyTheme(t: Theme) {
  const root = document.documentElement
  if (t === 'light') root.dataset.theme = 'light'
  else delete root.dataset.theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', t === 'light' ? '#f5f3ef' : '#0b0d10')
  try {
    localStorage.setItem(KEY, t)
  } catch {
    /* gizli sekme vb. — tercih kaydedilmez ama tema yine değişir */
  }
}

/** Koyu / açık mod anahtarı. Tercih tarayıcıda saklanır; ilk açılış index.html'deki betikle uygulanır. */
export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(current)
  const next: Theme = theme === 'dark' ? 'light' : 'dark'

  return (
    <button
      type="button"
      onClick={() => {
        applyTheme(next)
        setTheme(next)
      }}
      aria-label={next === 'light' ? 'Açık moda geç' : 'Koyu moda geç'}
      title={next === 'light' ? 'Açık mod' : 'Koyu mod'}
      className="relative grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-full border border-line-strong bg-ink/60 text-bone backdrop-blur transition-colors hover:border-accent hover:text-accent"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ y: 14, opacity: 0, rotate: -45 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: -14, opacity: 0, rotate: 45 }}
          transition={{ duration: 0.25 }}
        >
          {theme === 'dark' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
        </motion.span>
      </AnimatePresence>
    </button>
  )
}
