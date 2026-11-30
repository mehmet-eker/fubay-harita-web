import { animate, motion, useMotionValue, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { aboutStats, company } from '../../data/content'
import { useScrollTo } from '../../lib/lenis'
import { isTouch } from '../../lib/device'
import TopoLines from '../survey/TopoLines'
import Counter from '../ui/Counter'

const ease = [0.16, 1, 0.3, 1] as const

/**
 * Ana sayfa girişi: kurumsal kimlik, kısa özet, Rakamlarla FUBAY
 * ve aşağıdaki sektör seçim alanına yönlendiren buton.
 */
export default function HomeHero() {
  const ref = useRef<HTMLElement>(null)
  const scrollTo = useScrollTo()
  const draw = useMotionValue(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])
  // "Aşağı kaydırın" ipucu: sayfa en üstteyken görünür, kaydırınca kaybolur
  const { scrollY } = useScroll()
  const [atTop, setAtTop] = useState(true)
  useMotionValueEvent(scrollY, 'change', (y) => setAtTop(y < 40))

  useEffect(() => {
    const c = animate(draw, 1, { duration: 3.5, delay: 0.6, ease: [0.65, 0, 0.35, 1] })
    return () => c.stop()
  }, [draw])

  return (
    <section ref={ref} className="relative flex min-h-[100svh] flex-col overflow-hidden pt-[88px] md:pt-[92px]">
      {/* Arka plan: solda harita (turuncu topo), sağda inşaat (şerit dokusu) — iki sektöre ince bir gönderme */}
      <motion.div style={isTouch ? undefined : { y: bgY }} className="absolute inset-0">
        <div className="absolute inset-y-0 left-0 w-1/2 opacity-60 [mask-image:linear-gradient(to_right,black,transparent)]">
          <TopoLines progress={draw} className="h-full w-full [&_path]:!stroke-[rgb(249_115_22/0.3)]" dense={false} labels={false} />
        </div>
        <div className="theme-insaat absolute inset-y-0 right-0 w-1/2 bg-lanes !bg-transparent opacity-80 [mask-image:linear-gradient(to_left,black,transparent)]" />
      </motion.div>
      <div className="absolute inset-0 bg-grid opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      <motion.div style={isTouch ? undefined : { y: contentY }} className="relative mx-auto flex w-full max-w-[1600px] flex-1 flex-col justify-center px-4 py-5 md:px-8 md:py-8">
        <motion.p className="eyebrow flex items-baseline gap-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
          <span className="text-accent">●</span>
          {company.legalFull}
        </motion.p>

        {/* Yazı boyu ekran yüksekliğine göre de sınırlanır: açılışta "Rakamlarla FUBAY" bandı da ekrana sığsın */}
        <h1 className="display-xl mt-5 !text-[clamp(2.2rem,min(8.5vw,9.2vh),9rem)] md:mt-6">
          {[
            { w: 'Ölçüyoruz.', c: 'text-harita' },
            { w: 'Planlıyoruz.', c: 'text-bone' },
            { w: 'İnşa ediyoruz.', c: 'text-insaat' },
          ].map(({ w, c }, i) => (
            <span key={w} className="-mb-[0.28em] -mt-[0.2em] block overflow-hidden pb-[0.28em] pt-[0.2em]">
              <motion.span className={`block ${c}`} initial={{ y: '150%' }} animate={{ y: 0 }} transition={{ duration: 1.1, delay: 0.5 + i * 0.12, ease }}>
                {w}
              </motion.span>
            </span>
          ))}
        </h1>

        <div className="mt-4 grid gap-4 md:mt-8 md:grid-cols-12 md:gap-10">
          <motion.p
            className="max-w-2xl text-[15px] leading-[1.6] sm:text-base sm:leading-relaxed text-bone/75 md:col-span-7 md:text-lg xl:text-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95, duration: 0.8 }}
          >
            FUBAY Mühendislik ve İnşaat olarak harita mühendisliği, LiDAR teknolojileri, İHA ve fotogrametri uygulamalarından yol,
            altyapı, üstyapı ve çevre düzenleme projelerine kadar geniş bir alanda hizmet sunuyoruz.
          </motion.p>

          <motion.div
            className="flex flex-wrap items-start gap-3 md:col-span-5 md:justify-end md:self-end"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8 }}
          >
            <button
              type="button"
              onClick={() => scrollTo('#sektorler')}
              className="group inline-flex items-center gap-3 bg-bone px-6 py-3.5 font-bold text-ink transition-colors hover:bg-accent md:py-4"
            >
              Faaliyet Alanlarımızı Keşfet
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </button>
            <button
              type="button"
              onClick={() => scrollTo('#iletisim')}
              className="group hidden items-center gap-2 border border-line-strong px-6 py-4 font-semibold transition-colors hover:border-accent hover:text-accent sm:inline-flex"
            >
              Bize Ulaşın
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </motion.div>
        </div>
      </motion.div>

      {/* Aşağı kaydırın ipucu — rakam bandının hemen üstünde, sağ köşede */}
      <div className="pointer-events-none relative mx-auto w-full max-w-[1600px]">
        <motion.div
          className="absolute bottom-4 right-3 flex items-center gap-2 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.2em] text-mute [writing-mode:vertical-rl] md:right-8 md:text-[11px] md:[writing-mode:horizontal-tb]"
          initial={{ opacity: 0 }}
          animate={{ opacity: atTop ? 1 : 0 }}
          transition={{ duration: 0.5, delay: atTop ? 1.6 : 0 }}
          aria-hidden
        >
          Aşağı kaydırın
          <motion.span animate={{ y: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}>
            <ArrowDown className="h-3.5 w-3.5 text-accent" />
          </motion.span>
        </motion.div>
      </div>

      {/* Rakamlarla FUBAY */}
      <motion.div
        className="relative border-t border-line bg-ink/80 backdrop-blur"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.8 }}
      >
        <div className="mx-auto grid max-w-[1600px] grid-cols-2 md:grid-cols-[auto_repeat(4,minmax(0,1fr))]">
          <div className="col-span-2 hidden items-center border-b border-line px-4 py-4 md:col-span-1 md:flex md:border-b-0 md:border-r md:px-8">
            <p className="eyebrow">
              <span className="text-accent">Rakamlarla</span> FUBAY
            </p>
          </div>
          {aboutStats.map((s, i) => (
            <div key={s.label} className={`px-4 py-3 md:px-8 md:py-5 xl:py-7 ${i % 2 ? 'border-l border-line' : ''} ${i > 1 ? 'border-t border-line md:border-t-0' : ''} ${i === 2 ? 'md:border-l' : ''}`}>
              <Counter {...s} className="font-display text-2xl font-extrabold tracking-[-0.04em] md:text-3xl lg:text-4xl xl:text-5xl" />
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-mute md:mt-2 md:text-[11px]">{s.label}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
