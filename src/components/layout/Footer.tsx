import { ArrowUp } from 'lucide-react'
import { Link } from 'react-router-dom'
import { company, sectors } from '../../data/content'
import { useScrollTo } from '../../lib/lenis'
import { Logo } from './Navbar'

export default function Footer() {
  const scrollTo = useScrollTo()
  return (
    <footer className="relative border-t border-line">
      <div className="mx-auto max-w-[1600px] px-4 py-16 md:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo subtitle large="xl" />
            <p className="mt-6 font-semibold">{company.legalName}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-mute">
              Ölçümden inşaata: araziyi milimetrik hassasiyetle okuyan, güzergahı sahada hayata geçiren mühendislik.
            </p>
          </div>
          <div className="md:col-span-3">
            <p className="eyebrow mb-4">Sektörler</p>
            <ul className="space-y-2 text-sm">
              {Object.values(sectors).map((s) => (
                <li key={s.path}>
                  <Link to={s.path} className="text-bone/80 transition-colors hover:text-accent">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-3">
            <p className="eyebrow mb-4">İletişim</p>
            <ul className="space-y-2 text-sm text-bone/80">
              <li>
                <a href={company.phoneHref} className="transition-colors hover:text-accent">{company.phone}</a>
                <a href={company.whatsapp} target="_blank" rel="noreferrer" className="ml-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#25D366] hover:underline">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${company.email}`} className="break-words transition-colors hover:text-accent">
                  {company.email.split('@')[0]}@<wbr />
                  {company.email.split('@')[1]}
                </a>
              </li>
              <li>
                <a href={company.webHref} target="_blank" rel="noreferrer" className="transition-colors hover:text-accent">{company.web}</a>
              </li>
              <li>
                <a href={company.linkedin} target="_blank" rel="noreferrer" className="transition-colors hover:text-accent">LinkedIn</a>
                <a href={company.instagram} target="_blank" rel="noreferrer" className="ml-4 transition-colors hover:text-accent">Instagram</a>
              </li>
              <li className="pt-2 leading-relaxed text-mute">
                <a href={company.directionsHref} target="_blank" rel="noreferrer" className="transition-colors hover:text-accent">
                  {company.address}
                </a>
              </li>
            </ul>
          </div>
          <div className="flex md:col-span-1 md:justify-end">
            <button
              type="button"
              onClick={() => scrollTo(0)}
              aria-label="Yukarı çık"
              className="grid h-12 w-12 place-items-center rounded-full border border-line-strong transition-colors hover:border-accent hover:text-accent"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div className="mt-16 flex flex-col justify-between gap-3 border-t border-line pt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-mute md:flex-row">
          <span>© {company.founded} {company.legalFull}</span>
          <span>TUREF / TM30 (EPSG: 5254)</span>
        </div>
      </div>
    </footer>
  )
}
