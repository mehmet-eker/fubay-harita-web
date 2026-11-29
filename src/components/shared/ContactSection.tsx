import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, Globe, Mail, MapPin, MessageCircle, Navigation, Phone, Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { company, type Sector } from '../../data/content'

const services = [
  { id: 'harita', label: 'Harita Mühendisliği' },
  { id: 'insaat', label: 'İnşaat' },
  { id: 'ikisi', label: 'Her ikisi' },
] as const

function Field({ label, name, type = 'text', required, autoComplete }: { label: string; name: string; type?: string; required?: boolean; autoComplete?: string }) {
  return (
    <label className="group relative block">
      <span className="eyebrow block text-[10px]">
        {label} {required && <span className="text-accent">*</span>}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className="peer mt-2 w-full border-b border-line-strong bg-transparent pb-3 pt-1 text-lg text-bone outline-none transition-colors placeholder:text-mute/50 focus:border-accent"
      />
    </label>
  )
}

/** Teklif / iletişim bölümü. Şimdilik gönderim sadece arayüz başarı durumunu gösterir. */
export default function ContactSection({ defaultSector }: { defaultSector?: Sector }) {
  const [service, setService] = useState<string>(defaultSector ?? 'ikisi')
  const [sent, setSent] = useState(false)

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // TODO: Form verisini backend / e-posta servisine (örn. Formspree, Resend, kendi API'niz) gönderin.
    setSent(true)
  }

  return (
    <section id="iletisim" className="relative border-t border-line bg-ink-2">
      <div className="absolute inset-0 bg-grid opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="relative mx-auto grid max-w-[1600px] gap-16 px-4 py-24 md:grid-cols-12 md:px-8 md:py-36">
        <div className="md:col-span-5">
          <p className="eyebrow flex items-center gap-3">
            <span className="text-accent">→</span>
            <span className="h-px w-8 bg-line-strong" />
            Teklif Al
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
          <p className="mt-8 max-w-md leading-relaxed text-mute">
            Ölçüm, haritalama veya yol–altyapı işiniz için kısa bir not bırakın; teknik ekibimiz 1 iş günü içinde dönüş yapsın.
          </p>

          <p className="mt-10 font-display text-lg font-bold tracking-[-0.01em]">{company.legalName}</p>

          <ul className="mt-6 space-y-5">
            {[
              { Icon: Phone, label: 'Telefon', value: company.phone, href: company.phoneHref },
              { Icon: Mail, label: 'E-posta', value: company.email, href: `mailto:${company.email}` },
              { Icon: Globe, label: 'Web', value: company.web, href: company.webHref },
            ].map(({ Icon, label, value, href }) => (
              <li key={label} className="flex items-center gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center border border-line-strong">
                  <Icon className="h-4 w-4 text-accent" />
                </span>
                <span>
                  <span className="eyebrow block text-[10px]">{label}</span>
                  <a href={href} className="text-bone transition-colors hover:text-accent" {...(label === 'Web' ? { target: '_blank', rel: 'noreferrer' } : {})}>
                    {value}
                  </a>
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={company.phoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2.5 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
            >
              <Phone className="h-4 w-4" /> Hemen Ara
            </a>
            <a
              href={company.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-[#06260f] transition-opacity hover:opacity-85"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
          </div>

          {/* Ofis konumu */}
          <div className="relative mt-10 overflow-hidden border border-line bg-ink">
            <div className="absolute inset-0 bg-grid opacity-60" />
            {/* Basit konum işareti — istenirse Google Maps embed iframe ile değiştirilebilir */}
            <div className="relative flex items-start gap-4 p-5">
              <span className="relative mt-1 grid h-11 w-11 shrink-0 place-items-center bg-accent text-ink">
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
                <p className="mt-3 font-mono text-[11px] tracking-[0.1em] text-accent">{company.coords.label}</p>
              </div>
            </div>
            <a
              href={company.directionsHref}
              target="_blank"
              rel="noreferrer"
              className="relative flex items-center justify-between border-t border-line px-5 py-4 text-sm font-semibold transition-colors hover:bg-accent hover:text-ink"
            >
              <span className="flex items-center gap-2">
                <Navigation className="h-4 w-4" /> Google Haritalar'da yol tarifi al
              </span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-mute">{company.hours}</p>
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div
                key="ok"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex h-full min-h-[420px] flex-col items-start justify-center border border-line bg-ink p-10"
              >
                <span className="grid h-14 w-14 place-items-center bg-accent text-ink">
                  <Check className="h-6 w-6" />
                </span>
                <h3 className="mt-8 font-display text-3xl font-extrabold tracking-[-0.03em]">Talebiniz alındı.</h3>
                <p className="mt-3 text-mute">En kısa sürede sizinle iletişime geçeceğiz.</p>
                <button type="button" onClick={() => setSent(false)} className="mt-8 border-b border-line-strong pb-1 text-sm hover:border-accent hover:text-accent">
                  Yeni talep oluştur
                </button>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={onSubmit} exit={{ opacity: 0, y: -20 }} className="space-y-10 border border-line bg-ink p-6 md:p-10">
                <fieldset>
                  <legend className="eyebrow mb-4 text-[10px]">İlgilendiğiniz hizmet</legend>
                  <div className="flex flex-wrap gap-2">
                    {services.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setService(s.id)}
                        aria-pressed={service === s.id}
                        className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                          service === s.id ? 'border-accent bg-accent text-ink' : 'border-line-strong text-bone/80 hover:border-bone'
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                  <input type="hidden" name="service" value={service} />
                </fieldset>

                <div className="grid gap-10 sm:grid-cols-2">
                  <Field label="Ad Soyad" name="name" required autoComplete="name" />
                  <Field label="Firma / Kurum" name="company" autoComplete="organization" />
                  <Field label="Telefon" name="phone" type="tel" required autoComplete="tel" />
                  <Field label="E-posta" name="email" type="email" required autoComplete="email" />
                </div>

                <label className="block">
                  <span className="eyebrow block text-[10px]">Proje detayı</span>
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Konum, alan büyüklüğü / güzergah uzunluğu, istenen çıktı…"
                    className="mt-2 w-full resize-none border-b border-line-strong bg-transparent pb-3 pt-1 text-lg text-bone outline-none transition-colors placeholder:text-base placeholder:text-mute/50 focus:border-accent"
                  />
                </label>

                <label className="flex items-start gap-3 text-sm text-mute">
                  <input type="checkbox" required className="mt-1 h-4 w-4 accent-[var(--color-accent)]" />
                  <span>
                    {/* TODO: KVKK aydınlatma metni sayfasına link verin */}
                    KVKK aydınlatma metnini okudum, iletişim amacıyla verilerimin işlenmesini kabul ediyorum.
                  </span>
                </label>

                <button
                  type="submit"
                  className="group flex w-full items-center justify-between bg-accent px-6 py-5 font-semibold text-ink transition-colors hover:bg-bone"
                >
                  Teklif talebini gönder
                  <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
