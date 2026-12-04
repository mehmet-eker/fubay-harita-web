// Derleme sonrası arama motoru dosyaları (npm run build içinde vite build'den sonra çalışır):
// - Her sayfa için ayrı HTML (dist/index.html, dist/harita.html, dist/insaat.html): kendi başlığı,
//   açıklaması, canonical adresi ve JavaScript çalışmadan da okunabilen kısa sayfa metni.
//   Cloudflare, /harita isteğine harita.html dosyasını verir; React yüklenince bu metnin yerini alır.
// - dist/sitemap.xml
import { readFileSync, writeFileSync } from 'node:fs'

const SITE = 'https://fubaymuhendislik.com'
const dist = new URL('../dist/', import.meta.url)
const template = readFileSync(new URL('index.html', dist), 'utf8')

const nav = `<nav><a href="/">Ana sayfa</a> · <a href="/harita">Harita Mühendisliği</a> · <a href="/insaat">İnşaat & Altyapı</a></nav>`
const contact = `<p>Çamlık, Efes Sk. Gürsoy İş Merkezi 33-35 Kat:2 D:5, 34885 Çekmeköy / İstanbul · <a href="tel:+905396760918">+90 539 676 09 18</a> · <a href="mailto:fubaymuhendislik@gmail.com">fubaymuhendislik@gmail.com</a></p>`

const pages = [
  {
    path: '/',
    file: 'index.html',
    priority: '1.0',
    title: 'FUBAY Mühendislik ve İnşaat | Harita Mühendisliği, LiDAR, Yol ve Altyapı',
    description:
      'Fubay Mühendislik ve İnşaat: harita mühendisliği, İHA LiDAR, ortofoto ve halihazır harita; yol yapımı, altyapı, parke & tretuvar ve çevre düzenleme. Çekmeköy / İstanbul, tüm Türkiye.',
    body: `<h1>Fubay Mühendislik ve İnşaat — Ölçüyoruz. Planlıyoruz. İnşa ediyoruz.</h1>
<p>FUBAY Mühendislik ve İnşaat olarak harita mühendisliği, LiDAR teknolojileri, İHA ve fotogrametri uygulamalarından yol, altyapı, üstyapı ve çevre düzenleme projelerine kadar geniş bir alanda hizmet sunuyoruz.</p>
<h2><a href="/harita">Harita Mühendisliği</a></h2>
<p>İHA LiDAR taraması, 3D nokta bulutu, ortofoto harita, halihazır harita, enerji hattı analizi ve 3D arazi modeli.</p>
<h2><a href="/insaat">İnşaat & Altyapı</a></h2>
<p>Yol yapımı, çevre düzenleme, parke & tretuvar ve altyapı (içme suyu, kanalizasyon, yağmur suyu).</p>`,
  },
  {
    path: '/harita',
    file: 'harita.html',
    priority: '0.9',
    title: 'Harita Mühendisliği — İHA LiDAR, Ortofoto, Halihazır Harita | FUBAY',
    description:
      'İHA LiDAR taraması, 3D nokta bulutu, ortofoto harita, halihazır harita ve 3D arazi modeli. 12.000+ km LiDAR ile ölçülen hat, ±3 cm hassasiyet. Fubay Mühendislik, tüm Türkiye.',
    body: `<h1>Harita Mühendisliği — LiDAR, nokta bulutu ve ortofoto</h1>
<p>RTK'lı İHA ile LiDAR taraması, 3D nokta bulutu, ortofoto harita, halihazır harita, enerji hattı LiDAR analizi ve 3D arazi modeli (DTM, DSM, kontur). TUREF / TM30 koordinat sisteminde, tüm Türkiye'de hizmet.</p>`,
  },
  {
    path: '/insaat',
    file: 'insaat.html',
    priority: '0.9',
    title: 'İnşaat & Altyapı — Yol Yapımı, Parke & Tretuvar, Çevre Düzenleme | FUBAY',
    description:
      'Yol yapımı, altyapı (içme suyu, kanalizasyon, yağmur suyu), parke & tretuvar, bordür ve çevre düzenleme. Fubay Mühendislik ve İnşaat, 10+ yıl saha tecrübesi.',
    body: `<h1>İnşaat & Altyapı — Yapısal çözümler üretiyoruz</h1>
<p>Yol yapımı, altyapı ve üstyapı projeleri ile çevre düzenleme çalışmalarında mühendislik tecrübemizle kalıcı ve nitelikli çözümler üretiyoruz.</p>
<ul><li>Yol yapımı ve asfalt</li><li>Çevre düzenleme</li><li>Parke & tretuvar, bordür</li><li>Altyapı: içme suyu, kanalizasyon, yağmur suyu</li></ul>`,
  },
]

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function replaceOnce(html, re, to, what) {
  if (!re.test(html)) throw new Error(`seo.mjs: index.html içinde bulunamadı: ${what}`)
  return html.replace(re, to)
}

for (const p of pages) {
  const url = SITE + p.path
  let html = template
  html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${esc(p.title)}</title>`, 'title')
  html = replaceOnce(html, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(p.description)}" />`, 'description')
  html = replaceOnce(html, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(p.title)}" />`, 'og:title')
  html = replaceOnce(html, /<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${esc(p.description)}" />`, 'og:description')
  html = replaceOnce(html, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />\n    <link rel="canonical" href="${url}" />`, 'og:url')
  html = replaceOnce(
    html,
    /<div id="root"><\/div>/,
    `<div id="root"><div class="seo-static">${p.body}\n${nav}\n${contact}</div></div>`,
    'root',
  )
  writeFileSync(new URL(p.file, dist), html)
}

const today = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${SITE}${p.path}</loc><lastmod>${today}</lastmod><priority>${p.priority}</priority></url>`).join('\n')}
</urlset>
`
writeFileSync(new URL('sitemap.xml', dist), sitemap)
console.log(`seo: ${pages.length} sayfa + sitemap.xml yazıldı`)
