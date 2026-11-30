import { motion } from 'framer-motion'
import { ArrowUpRight, Mail, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react'
import { company } from '../../data/content'

/**
 * İletişim bölümü. Teklif formu kaldırıldı: dönüşler telefon ve e-posta üzerinden yapılıyor.
 */
export default function ContactSection() {
  return (
    <section id="iletisim" className="relative border-t border-line bg-ink-2">
      <div className="absolute inset-0 bg-grid opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="relative mx-auto grid max-w-[1600px] gap-14 px-4 py-24 md:grid-cols-12 md:px-8 md:py-36">
        <div className="md:col-span-5">
          <p className="eyebrow flex items-center gap-3">
            <span className="text-accent">→</span>
            <span className="h-px w-8 bg-line-strong" />
            İletişim
          </p>
          <motion.h2
            className="display-lg mt-8"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-15%' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            Projenizi
            <br />
            <span className="text-accent">konuşalım.</span>
          </motion.h2>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-mute">
            Bizi arayın ya da e-posta gönderin; projeniz için size en kısa sürede dönüş yapalım.
          </p>
          <p className="mt-10 font-display text-lg font-bold tracking-[-0.01em]">{company.legalFull}</p>
          <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-mute">{company.hours}</p>
        </div>

        <div className="grid content-start gap-4 md:col-span-7">
          {/* Telefon */}
          <div className="border border-line bg-ink p-6 md:p-8">
            <div className="flex items-center gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center bg-accent text-ink">
                <Phone className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="eyebrow text-[10px]">Telefon</p>
                <a href={company.phoneHref} className="mt-1 block font-display text-2xl font-extrabold tracking-[-0.02em] transition-colors hover:text-accent md:text-3xl">
                  {company.phone}
                </a>
              </div>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <a href={company.phoneHref} className="flex items-center justify-center gap-2 bg-bone px-5 py-4 font-semibold text-ink transition-colors hover:bg-accent">
                <Phone className="h-4 w-4" /> Hemen Ara
              </a>
              <a
                href={company.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 bg-[#25D366] px-5 py-4 font-semibold text-[#06260f] transition-opacity hover:opacity-85"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </div>

          {/* E-posta */}
          <div className="border border-line bg-ink p-6 md:p-8">
            <div className="flex items-center gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center bg-accent text-ink">
                <Mail className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="eyebrow text-[10px]">E-posta</p>
                <a href={`mailto:${company.email}`} className="mt-1 block break-words font-display text-lg font-bold tracking-[-0.01em] transition-colors hover:text-accent sm:text-2xl">
                  {/* dar ekranda "@" işaretinden sonra alt satıra geçsin */}
                  {company.email.split('@')[0]}@<wbr />
                  {company.email.split('@')[1]}
                </a>
              </div>
            </div>
            <a
              href={`mailto:${company.email}`}
              className="mt-6 flex items-center justify-center gap-2 border border-line-strong px-5 py-4 font-semibold transition-colors hover:border-accent hover:text-accent"
            >
              <Mail className="h-4 w-4" /> E-posta Gönder
            </a>
          </div>

          {/* Ofis konumu */}
          <div className="relative overflow-hidden border border-line bg-ink">
            <div className="absolute inset-0 bg-grid opacity-60" />
            <div className="relative flex items-start gap-4 p-6 md:p-8">
              <span className="relative mt-1 grid h-12 w-12 shrink-0 place-items-center bg-accent text-ink">
                <MapPin className="h-5 w-5" />
                <span className="absolute inset-0 animate-ping bg-accent/40" />
              </span>
              <div className="min-w-0">
                <p className="eyebrow text-[10px]">Ofis · Çekmeköy / İstanbul</p>
                <address className="mt-2 not-italic leading-relaxed text-bone">
                  {company.addressLines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
              </div>
            </div>
            <a
              href={company.directionsHref}
              target="_blank"
              rel="noreferrer"
              className="relative flex items-center justify-between border-t border-line px-6 py-4 text-sm font-semibold transition-colors hover:bg-accent hover:text-ink md:px-8"
            >
              <span className="flex items-center gap-2">
                <Navigation className="h-4 w-4" /> Google Haritalar'da yol tarifi al
              </span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
