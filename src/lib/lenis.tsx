import Lenis from 'lenis'
import { isSafari } from './device'
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

const LenisContext = createContext<Lenis | null>(null)

export function LenisProvider({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null)

  useEffect(() => {
    // Hareket azaltma tercihi olan kullanıcılarda native scroll kullan
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // Dokunmatik cihazlarda (telefon/tablet) tarayıcının kendi kaydırması zaten akıcı;
    // Lenis orada programatik/native kaydırmayla çakışabildiği için sadece masaüstünde aç.
    if (window.matchMedia('(pointer: coarse)').matches) return
    // Safari'de Mac trackpad'in kendi kaydırması zaten yumuşak; Lenis üstüne bindiğinde
    // her kareyi JS'e bağlayıp ağır sayfalarda takılmaya yol açıyor → Safari'de native kaydırma.
    if (isSafari) return

    // lerp: her karede hedefe %10 yaklaş — sabit süreli easing'e göre daha akıcı ve tepkili
    const instance = new Lenis({ lerp: 0.1, wheelMultiplier: 1, smoothWheel: true })
    setLenis(instance)

    let raf = 0
    const loop = (time: number) => {
      instance.raf(time)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      instance.destroy()
      setLenis(null)
    }
  }, [])

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>
}

export const useLenis = () => useContext(LenisContext)

/** Lenis varsa onunla, yoksa native olarak hedefe kaydırır. */
export function useScrollTo() {
  const lenis = useLenis()
  return (target: string | number, immediate = false) => {
    if (lenis) {
      lenis.scrollTo(target, { immediate, offset: typeof target === 'string' ? -72 : 0, force: true })
      return
    }
    if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: immediate ? 'auto' : 'smooth' })
    } else {
      document.querySelector(target)?.scrollIntoView({ behavior: immediate ? 'auto' : 'smooth' })
    }
  }
}
