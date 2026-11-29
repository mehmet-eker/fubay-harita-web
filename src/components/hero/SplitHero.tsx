import { motion } from 'framer-motion'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { sectors, type Sector } from '../../data/content'
import { hill } from '../../lib/topo'
import { BrandMark } from '../ui/BrandLogo'
import MediaPlaceholder from '../ui/MediaPlaceholder'
import HeroPanel from './HeroPanel'

/* ---------- Harita paneli: lacivert zemin, cyan topografya + LiDAR tarama ---------- */
function SurveyVisual() {
  const lines = useMemo(() => [...hill(330, 300, 260, 9, 3), ...hill(760, 560, 200, 7, 41), ...hill(120, 720, 150, 5, 77)], [])
  return (
    <div className="absolute inset-0">
      {/* GÖRSEL: Drone ile çekilmiş havadan arazi videosu/fotoğrafı (öneri: 1920x1080+, yavaş kayan drone çekimi) */}
      <MediaPlaceholder label="Drone havadan arazi çekimi — video önerilir" tone="cool" className="absolute inset-0 opacity-70" hideLabel />
      <div className="absolute inset-0 bg-grid" />
      {/* nokta bulutu dokusu */}
      <div className="absolute inset-0 bg-[radial-gradient(rgb(var(--color-accent-rgb)/.5)_1px,transparent_1.5px)] [background-size:9px_9px] [mask-image:radial-gradient(ellipse_at_40%_40%,black_10%,transparent_65%)]" />
      <svg viewBox="0 0 900 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
        {lines.map((d, i) => (
          <motion.path
            key={i}
            d={d}
            fill="none"
            stroke="currentColor"
            className={i === 4 ? 'text-accent' : 'text-accent/30'}
            strokeWidth={i === 4 ? 1.6 : 0.9}
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 2.4, delay: i * 0.05, ease: [0.65, 0, 0.35, 1] }}
          />
        ))}
      </svg>
      {/* Lazer tarama çizgisi */}
      {/* transform ile hareket eder (top değil) → her karede yeniden yerleşim hesabı yok */}
      <div className="anim-scan-y pointer-events-none absolute inset-0 will-change-transform">
        <div className="absolute inset-x-0 top-0 h-px bg-accent glow-accent">
          <span className="absolute -top-5 right-4 font-mono text-[10px] tracking-[0.2em] text-accent">LIDAR · SCAN</span>
        </div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/30" />
    </div>
  )
}

/* ---------- İnşaat paneli: asfalt zemin, şerit dokusu, amber yol ---------- */
function BuildVisual() {
  return (
    <div className="absolute inset-0">
      {/* GÖRSEL: Asfalt serimi / yol yapımı videosu-fotoğrafı (öneri: finişer, silindir, gün batımı ışığı) */}
      <MediaPlaceholder label="Asfalt serimi — video önerilir" tone="warm" className="absolute inset-0 opacity-70" hideLabel />
      <div className="absolute inset-0 bg-lanes" />
      <svg viewBox="0 0 900 900" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <linearGradient id="road" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1c1c1c" stopOpacity="0" />
            <stop offset="1" stopColor="#1c1c1c" stopOpacity="1" />
          </linearGradient>
        </defs>
        <path d="M420 300 L480 300 L860 900 L40 900 Z" fill="url(#road)" />
        <motion.path
          d="M420 300 L40 900 M480 300 L860 900"
          stroke="currentColor"
          className="text-bone/40"
          strokeWidth="3"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.6 }}
        />
        <path d="M450 300 L450 900" stroke="#F97316" strokeWidth="7" strokeDasharray="40 40" className="anim-road-dash" />
        <line x1="0" y1="300" x2="900" y2="300" stroke="rgb(255 255 255 / .08)" />
      </svg>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/40" />
      <div className="absolute inset-x-0 bottom-0 h-2 bg-hazard" />
    </div>
  )
}

/** Tam ekran iki sektör seçim alanı. Ana sayfada kurumsal girişten sonra gelir. */
export default function SplitHero() {
  const navigate = useNavigate()
  const [hover, setHover] = useState<Sector | null>(null)
  const [chosen, setChosen] = useState<Sector | null>(null)
  const timer = useRef<number>(0)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const choose = (s: Sector) => {
    if (chosen) return
    setChosen(s)
    // Seçilen panel ekranı kaplasın, ardından sayfaya geç
    timer.current = window.setTimeout(() => navigate(sectors[s].path), 650)
  }

  const grow = (s: Sector) => (chosen ? (chosen === s ? 1 : 0) : hover ? (hover === s ? 1.75 : 1) : 1)
  const dimmed = (s: Sector) => (chosen ? chosen !== s : hover !== null && hover !== s)
  const focused = (s: Sector) => chosen === s || hover === s

  return (
    <section id="sektorler" className="relative flex flex-col overflow-hidden bg-ink md:h-[100svh] md:min-h-[640px] md:flex-row" aria-label="Faaliyet alanları">
      <HeroPanel
        sector="harita"
        align="left"
        title={
          <>
            Harita
            <br />
            Mühendisliği
          </>
        }
        grow={grow('harita')}
        dimmed={dimmed('harita')}
        focused={focused('harita')}
        onEnter={() => setHover('harita')}
        onLeave={() => setHover(null)}
        onChoose={() => choose('harita')}
        visual={<SurveyVisual />}
        readout={
          <>
            N 41°02′01″
            <br />
            E 29°11′09″
            <br />
            GSD 1,5 cm/px
          </>
        }
      />

      {/* Keskin ayırıcı + orta rozet */}
      <motion.div
        className="relative z-10 h-[2px] w-full flex-none bg-bone md:h-full md:w-[2px]"
        animate={{ opacity: chosen ? 0 : 1 }}
      >
        <span className="absolute bottom-10 left-1/2 hidden -translate-x-1/2 whitespace-nowrap border-2 border-bone bg-ink px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-bone md:block">
          Faaliyet Alanlarımız
        </span>
        <motion.span
          className="absolute left-1/2 top-1/2 grid h-[76px] w-[76px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[6px] border-ink bg-bone shadow-[0_0_0_2px_var(--color-bone)]"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 200, damping: 18 }}
        >
          {/* Sol yarı cyan (Harita), sağ yarı amber (İnşaat), üstünde FUBAY pin logosu */}
          <span className="grid h-12 w-12 place-items-center rounded-full" style={{ background: 'linear-gradient(90deg,#22D3EE 50%,#F97316 50%)' }}>
            <BrandMark className="h-8 w-auto" color="#0b0d10" />
          </span>
        </motion.span>
      </motion.div>

      <HeroPanel
        sector="insaat"
        align="right"
        title="İnşaat"
        grow={grow('insaat')}
        dimmed={dimmed('insaat')}
        focused={focused('insaat')}
        onEnter={() => setHover('insaat')}
        onLeave={() => setHover(null)}
        onChoose={() => choose('insaat')}
        visual={<BuildVisual />}
        readout={
          <>
            KM 12+450
            <br />
            ŞERİT 2×2
            <br />
            AŞINMA 5 cm
          </>
        }
      />
    </section>
  )
}
