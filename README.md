# FUBAY Web

Harita Mühendisliği & İnşaat kurumsal sitesi — React + TypeScript + Vite, Tailwind CSS v4, Framer Motion, Lenis, Lucide.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/
```

## Sayfalar
| Yol | İçerik |
| --- | --- |
| `/` | Kurumsal giriş + Rakamlarla FUBAY → "Faaliyet Alanlarımızı Keşfet" → tam ekran sektör seçimi (hover'da genişleyen paneller) → İletişim |
| `/harita` | Hero → 3D nokta bulutu (sürükleyerek döndürülür) → Ortofoto (drone'un serpantin uçuşuyla açılan D-100 ortofotosu) → 3D arazi modeli (DTM/DSM/Kontur otomatik geçiş, döndürülebilir) → Hizmetler → Projeler + sosyal medya |
| `/insaat` | Hero → Hizmetler (yol, çevre düzenleme, parke & tretuvar, altyapı) → "Projeden imalata" güzergahı + hizmet kartları → Sahadan (6 uygulama alanı) |

Navbar'daki switcher iki sektör arasında geçiş yapar; "İletişim" butonu bulunduğunuz sayfadaki `#iletisim` bölümüne kaydırır. Ana sayfadayken logoya basmak sayfanın başına döner.

## Sektör temaları
`.theme-harita` (antrasit zemin + turuncu #F97316) ve `.theme-insaat` (lacivert zemin + mavi #38BDF8) sınıfları `src/styles/index.css` içinde; `ink`, `line`, `mute` ve `accent` renklerini ezer. Bileşenlerde sabit renk yerine `text-accent`, `bg-ink` vb. kullanın — sayfa hangi temadaysa otomatik uyum sağlar.

## Açık / koyu mod
Navbar'daki ay/güneş düğmesi. Varsayılan koyu; seçim `localStorage` (`fubay-theme`) içinde saklanır ve `index.html`'deki küçük betikle sayfa çizilmeden uygulanır.
Açık mod renkleri `src/styles/index.css` içinde `:root[data-theme='light']` ve sektör temalarının açık karşılıklarında. Sektör seçim ekranı, görsel yer tutucular ve 3D görüntüleyiciler (nokta bulutu, arazi modeli) de açık moda uyar. Bir alanı her iki modda koyu tutmak gerekirse `force-dark` sınıfı hâlâ kullanılabilir.

## Yayınlama
Site, Cloudflare **Worker** (statik varlıklar) olarak `fubay-harita-web` adıyla yayında:
https://fubaymuhendislik.com (www.fubaymuhendislik.com da bağlı; http istekleri https adresine yönlenir. `workers.dev` adresi ve önizleme adresleri kapalı.)

```powershell
npm run build
npx.cmd wrangler deploy
```

- Ayarlar `wrangler.jsonc` içinde. `not_found_handling: "single-page-application"` sayesinde `/harita`, `/insaat` doğrudan açıldığında `index.html` döner.
- `public/_redirects` **bilerek yok**: Workers'ta `/* /index.html 200` kuralı "sonsuz döngü" hatasıyla yayını engeller.
- Önceki sürüme dönmek için: `npx.cmd wrangler rollback`
- Özel alan adı: `fubaymuhendislik.com` ve `www.fubaymuhendislik.com`, Cloudflare Dashboard → Workers & Pages → fubay-harita-web → Domains altında bağlı.

## Arama motorları (SEO)
- `npm run build` sonunda `scripts/seo.mjs` çalışır: `dist/harita.html` ve `dist/insaat.html` (her sayfanın kendi başlığı, açıklaması, canonical adresi ve JavaScript'siz okunabilen kısa metni) ile `dist/sitemap.xml` üretilir. Sayfa başlığı/açıklaması değişirse bu dosyayı ve `src/App.tsx` içindeki `titles` listesini güncelleyin.
- `public/robots.txt` site haritasını gösterir; firma bilgileri `index.html` içinde schema.org (JSON-LD) olarak durur.
- Google Search Console'da `fubaymuhendislik.com` alan adı mülkü doğrulanmış olmalı ve `sitemap.xml` gönderilmiş olmalı.

## İçerik ve görseller
- **Fotoğraf kaynakları:** `IMAGE-CREDITS.md` — firmanın kendi fotoğrafları (LinkedIn, Instagram, ortofoto) ve Unsplash'ten alınan temsili fotoğraflar. Kendi saha fotoğraflarınız olunca aynı dosya adıyla değiştirin.
- **Logo:** `src/components/ui/BrandLogo.tsx` (SVG); orijinal dosya `public/brand/fubay-logo-full.jpg`.
- **Tüm metinler ve rakamlar:** `src/data/content.ts` (rakamlar örnek değerdir — güncelleyin).
- **Görseller:** Kodda `GÖRSEL:` yorumu olan her yer bir `MediaPlaceholder`'dır. Gerçek dosyayı `public/images/...` altına koyup bileşene `src="/images/..."` (veya video için `video="/videos/..."`) vermeniz yeterli; oran ve karartma overlay'i hazır.
  ```bash
  grep -rn "GÖRSEL" src
  ```
- **İletişim:** Teklif formu yok; `ContactSection.tsx` telefon, WhatsApp, e-posta ve ofis kartlarını gösterir.
- **Şirket bilgileri:** `company` nesnesi (`content.ts`). Ofis koordinatı Çekmeköy için yaklaşıktır; tam konumla güncelleyin (yol tarifi butonu adresi kullanır).

## Animasyon notları
- Scroll animasyonları Framer Motion `useScroll` / `useTransform` ile; Lenis native scroll'u yumuşattığı için ikisi doğrudan uyumlu.
- `prefers-reduced-motion` açık olan kullanıcılarda Lenis devre dışı, CSS döngü animasyonları durur.
- Sabitlenmiş (sticky) bölümler için `body` üzerinde `overflow-x: clip` kullanılır — `hidden` yapmayın, sticky'yi bozar.
