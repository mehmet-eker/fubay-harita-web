/**
 * Tüm site metinleri ve rakamlar tek yerde.
 * NOT: Rakamlar örnek/placeholder değerdir — gerçek FUBAY verileriyle güncelleyin.
 */

export type Sector = 'harita' | 'insaat'

export const sectors = {
  harita: {
    path: '/harita',
    short: 'Harita',
    name: 'Harita Mühendisliği',
    code: '01 / LİDAR & NOKTA BULUTU',
    tagline: 'LiDAR · Nokta Bulutu · DTM / DSM',
    cta: 'Harita Bölümüne Gir',
    bullets: ['3D nokta bulutu', 'Ortofoto harita', '3D arazi modelleme (DTM / DSM)', 'İHA LiDAR & halihazır harita'],
  },
  insaat: {
    path: '/insaat',
    short: 'İnşaat',
    name: 'İnşaat',
    code: '02 / İNŞAAT & ÇEVRE DÜZENLEME',
    tagline: 'Yol · Peyzaj · Parke · Kaldırım',
    cta: 'İnşaat Bölümüne Gir',
    bullets: ['Yol yapımı', 'Çevre düzenleme', 'Parke taşı döşeme', 'Kaldırım & bordür'],
  },
} as const

const address = 'Çamlık, Efes Sk. Gürsoy İş Merkezi 33-35 Kat:2 D:5, 34885 Çekmeköy / İstanbul'

export const company = {
  name: 'FUBAY',
  legalName: 'Fubay Mühendislik ve İnşaat',
  legalFull: 'Fubay Mühendislik ve İnşaat Tic. Ltd. Şti.',
  logo: '/brand/fubay-logo-full.jpg', // Kurumsal logo (beyaz zemin). Sitede SVG yeniden çizimi kullanılıyor.
  linkedin: 'https://tr.linkedin.com/company/fubay-harita-m%C3%BChendislik-ve-drone-hizmetleri-tic-ltd-%C5%9Fti',
  address,
  addressLines: ['Çamlık, Efes Sk. Gürsoy İş Merkezi', '33-35 Kat:2 D:5', '34885 Çekmeköy / İstanbul'],
  phone: '+90 539 676 09 18',
  phoneHref: 'tel:+905396760918',
  whatsapp: 'https://wa.me/905396760918',
  email: 'info@fubayharita.com',
  web: 'fubayharita.com',
  webHref: 'https://fubayharita.com',
  // Çekmeköy ilçe merkezi civarı yaklaşık koordinat — ofisin tam konumu için güncelleyin
  coords: { lat: 41.0336, lng: 29.1858, label: '41°02′01″ K · 29°11′09″ D' },
  directionsHref: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`,
  instagram: 'https://www.instagram.com/fubayharita/',
  hours: 'Pzt – Cmt · 08:30 – 18:30',
}

export type IconName = 'ScanLine' | 'Boxes' | 'Route' | 'Zap' | 'Map' | 'Mountain'

/** Harita bölümü LiDAR & nokta bulutu odaklıdır. */
export const surveyServices: {
  icon: IconName
  title: string
  text: string
}[] = [
  { icon: 'ScanLine', title: 'LiDAR tarama', text: 'RTK’lı İHA ile yoğun lazer ölçümü (DJI M350 + L1).' },
  { icon: 'Boxes', title: 'Nokta bulutu', text: 'Temizleme, sınıflandırma, kesit ve hacim.' },
  { icon: 'Route', title: 'Halihazır harita', text: 'Yol koridoru ve orman arazilerinde LiDAR ile.' },
  { icon: 'Zap', title: 'Enerji hattı analizi', text: 'İletken ve direk mesafe kontrolü.' },
  { icon: 'Map', title: '2D klasik plankote', text: 'Kotlu, ölçekli plankote paftaları.' },
  { icon: 'Mountain', title: 'Hafriyat & kübaj', text: 'Hafriyat ölçümü ve hacim hesabı.' },
]

export type Stat = { value: number; label: string; prefix?: string; suffix?: string; decimals?: number }

export const surveyStats: Stat[] = [
  { value: 116, suffix: '+ km', label: 'LiDAR koridor taraması' }, // D-400 (~100 km) + Nevşehir (16 km)
  { value: 240, suffix: 'K', label: 'Lazer noktası / saniye' }, // örnek sensör değeri — güncelleyin
  { value: 400, suffix: '+', label: 'Nokta / m² yoğunluk' }, // örnek — güncelleyin
  { value: 3, prefix: '±', suffix: ' cm', label: 'Dikey doğruluk' }, // örnek — güncelleyin
]

/** 3D arazi modeli görünümleri */
export const terrainModes = [
  { id: 'dtm', label: 'DTM', name: 'Arazi modeli', text: 'çıplak zemin' },
  { id: 'dsm', label: 'DSM', name: 'Yüzey modeli', text: 'ağaç ve yapılarla' },
  { id: 'kontur', label: 'Kontur', name: 'Kontur', text: 'eş yükselti eğrileri' },
] as const

/** LinkedIn sayfasındaki gerçek LiDAR işleri */
export const lidarProjects = [
  {
    place: 'Antalya · Serik – Alanya',
    title: 'D-400 Karayolu LiDAR Halihazır Harita',
    metric: '~100 km',
    metricLabel: 'güzergâh',
    text: 'Yol koridoru boyunca LiDAR ile mevcut durum haritası.',
    media: 'İHA, D-400 karayolu kenarında — Serik–Alanya',
    image: '/images/harita/d400-drone.jpg' as string | undefined,
  },
  {
    place: 'Nevşehir',
    title: 'İHA LiDAR Uçuşu',
    metric: '16 km',
    metricLabel: 'uçuş mesafesi',
    text: 'Nokta bulutu, DTM ve DSM üretimi.',
    media: 'Nevşehir LiDAR uçuşu — nokta bulutu',
    image: undefined as string | undefined, // LinkedIn paylaşımı video; fotoğraf eklenirse buraya
  },
]

/** Sahadan fotoğraflar — firmanın LinkedIn ve Instagram (@fubayharita) paylaşımlarından */
export const fieldPhotos = [
  { src: '/images/harita/ig-enerji-hatti-lidar.jpg', caption: 'Enerji hattı · LiDAR nokta bulutu' },
  { src: '/images/harita/ig-polonezkoy-orman-lidar.jpg', caption: 'Polonezköy · ormanda ağaç tespiti' },
  { src: '/images/harita/ig-canakkale-lidar.jpg', caption: 'Çanakkale · LiDAR verisi' },
  { src: '/images/harita/ig-barinak-lidar.jpg', caption: 'Hayvan barınağı alanı · M350 + L1' },
  { src: '/images/harita/ig-360ha-ucus.jpg', caption: '360 ha · fotogrametri & LiDAR' },
  { src: '/images/harita/ig-polonezkoy-saha.jpg', caption: 'Polonezköy · saha kurulumu' },
  { src: '/images/harita/d400-gnss.jpg', caption: 'D-400 · GNSS sabit nokta' },
  { src: '/images/harita/d400-ucus-rotasi.jpg', caption: 'D-400 · otonom uçuş rotası' },
]

/** Instagram öne çıkanlarındaki çalışma bölgeleri */
export const workRegions = ['Nevşehir', 'Antalya', 'Aydın', 'Erzurum', 'Diyarbakır', 'Tekirdağ', 'İstanbul', 'Sinop', 'Balıkesir', 'Çanakkale']

/** İnşaat hizmetleri */
export type BuildIcon = 'Route' | 'Trees' | 'BrickWall' | 'Footprints'
// Görseller: Unsplash (ücretsiz lisans) — kendi saha fotoğraflarınızla değiştirebilirsiniz. Kaynaklar: IMAGE-CREDITS.md
export const buildServices: { icon: BuildIcon; title: string; text: string; pattern: 'road' | 'green' | 'paver' | 'curb'; src?: string; pos?: string }[] = [
  { icon: 'Route', title: 'Yol yapımı', text: 'Kazı, dolgu, temel ve asfalt.', pattern: 'road', src: '/images/insaat/hizmet-yol.jpg' },
  { icon: 'Trees', title: 'Çevre düzenleme', text: 'Peyzaj, yeşil alan ve saha düzenlemesi.', pattern: 'green', src: '/images/insaat/hizmet-cevre.jpg' },
  { icon: 'BrickWall', title: 'Parke taşı döşeme', text: 'Kum yatağı, döşeme ve sıkıştırma.', pattern: 'paver', src: '/images/insaat/hizmet-parke.jpg' },
  { icon: 'Footprints', title: 'Kaldırım & bordür', text: 'Bordür dizimi ve yaya kaldırımı.', pattern: 'curb', src: '/images/insaat/hizmet-kaldirim.jpg', pos: '50% 88%' },
]

/** Sahadaki iş akışı — yol, parke ve kaldırım işlerinde ortak */
export const phases = [
  {
    no: '01',
    title: 'Kazı',
    text: 'Harita verisiyle doğru kotlarda kazı ve altyapı hazırlığı.',
    specs: ['GNSS makine kontrolü', 'Altyapı & drenaj'],
    media: 'Kazı sahası — ekskavatör',
    src: '/images/insaat/asama-kazi.jpg',
  },
  {
    no: '02',
    title: 'Dolgu',
    text: 'Katmanlı dolgu ve her katmanda sıkıştırma.',
    specs: ['Seçme malzeme', 'Sıkılık kontrolü'],
    media: 'Silindir ile sıkıştırma',
    src: '/images/insaat/asama-dolgu.jpg',
  },
  {
    no: '03',
    title: 'Bordür & temel',
    text: 'Bordür dizimi, alt temel ve kum yatağı.',
    specs: ['Bordür dizimi', 'Alt temel / kum yatağı'],
    media: 'Yeni bordür taşları — sahaya sevk öncesi',
    src: '/images/insaat/asama-bordur.jpg',
  },
  {
    no: '04',
    title: 'Kaplama',
    text: 'Asfalt serimi veya parke taşı döşeme, ardından çevre düzenleme.',
    specs: ['Asfalt / parke taşı', 'Peyzaj & son düzenleme'],
    media: 'Asfalt silindiri',
    src: '/images/insaat/asama-kaplama.jpg',
  },
]

/** Uygulama alanları — gerçek proje fotoğrafları geldikçe src ekleyin */
export const workAreas = [
  { title: 'Yol & asfalt', type: 'Yol', src: '/images/insaat/alan-yol.jpg' as string | undefined, pos: undefined as string | undefined },
  { title: 'Parke taşı döşeme', type: 'Parke', src: '/images/insaat/alan-parke.jpg' as string | undefined, pos: '55% 100%' },
  { title: 'Kaldırım & bordür', type: 'Kaldırım', src: '/images/insaat/alan-kaldirim.jpg' as string | undefined, pos: '68% 50%' },
  { title: 'Çevre düzenleme', type: 'Peyzaj', src: '/images/insaat/alan-peyzaj.jpg' as string | undefined, pos: undefined as string | undefined },
  { title: 'Altyapı', type: 'Altyapı', src: '/images/insaat/alan-altyapi.jpg' as string | undefined, pos: undefined as string | undefined },
]

// Örnek değerler — gerçek rakamlarla güncelleyin
export const constructionStats: Stat[] = [
  { value: 410, suffix: ' km', label: 'Yol' },
  { value: 120, suffix: 'K m²', label: 'Parke & kaldırım' },
  { value: 60, suffix: '+', label: 'Çevre düzenleme' },
]

export const aboutStats: Stat[] = [
  { value: 15, suffix: '+', label: 'Yıllık saha tecrübesi' },
  { value: 450, suffix: '+', label: 'Tamamlanan proje' },
  { value: 1200, suffix: ' km', label: 'Ölçülen & inşa edilen hat' },
  { value: 85, suffix: '+', label: 'Mühendis & teknik kadro' },
]
