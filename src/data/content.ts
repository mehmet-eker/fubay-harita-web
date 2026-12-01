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
    code: '02 / İNŞAAT & ALTYAPI',
    tagline: 'Yol · Çevre düzenleme · Parke · Altyapı',
    cta: 'İnşaat Bölümüne Gir',
    bullets: ['Yol yapımı', 'Çevre düzenleme', 'Parke & tretuvar', 'Altyapı (içme suyu, kanalizasyon, yağmur suyu)'],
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
  email: 'fubaymuhendislik@gmail.com',
  web: 'fubaymuhendislik.com',
  webHref: 'https://fubaymuhendislik.com',
  // Çekmeköy ilçe merkezi civarı yaklaşık koordinat — ofisin tam konumu için güncelleyin
  coords: { lat: 41.0336, lng: 29.1858, label: '41°02′01″ K · 29°11′09″ D' },
  directionsHref: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`,
  instagram: 'https://www.instagram.com/fubayharita/',
  hours: 'Pzt – Cmt · 08:30 – 18:30',
  founded: 2022,
}

export type IconName = 'ScanLine' | 'Boxes' | 'Route' | 'Zap' | 'Map' | 'Mountain'

/** Harita bölümü LiDAR & nokta bulutu odaklıdır. */
export const surveyServices: {
  icon: IconName
  title: string
  text: string
}[] = [
  { icon: 'ScanLine', title: 'LiDAR tarama', text: 'RTK’lı İHA ile yoğun lazer ölçümü.' },
  { icon: 'Boxes', title: 'Nokta bulutu', text: 'Temizleme, sınıflandırma, kesit ve hacim.' },
  { icon: 'Route', title: 'Halihazır harita', text: 'Arazinin mevcut durumunu gösteren, projeye altlık ölçekli harita.' },
  { icon: 'Zap', title: 'Enerji hattı analizi', text: 'İletken ve direk mesafe kontrolü.' },
  { icon: 'Map', title: '2D klasik plankote', text: 'Kotlu, ölçekli plankote paftaları.' },
  { icon: 'Mountain', title: 'Hafriyat & kübaj', text: 'Hafriyat ölçümü ve hacim hesabı.' },
]

export type Stat = { value: number; label: string; prefix?: string; suffix?: string; decimals?: number }

export const surveyStats: Stat[] = [
  { value: 12000, suffix: '+ km', label: 'LiDAR koridor taraması' },
  { value: 2, suffix: ' milyon', label: 'Lazer noktası / saniye' },
  { value: 1000, label: 'Nokta / m² yoğunluk' },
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
    // Instagram @fubayharita paylaşımı (DTci2YIAIji) — 3D LiDAR nokta bulutu
    place: 'LiDAR · Enerji hattı',
    title: 'Enerji Hattı LiDAR Analizi',
    metric: '3D',
    metricLabel: 'nokta bulutu + kontur',
    text: 'İletken ve direkleri nokta bulutunda ölçüp zemin, bitki ve yapılarla olan mesafeleri kontrol ediyoruz.',
    media: 'Enerji hattı çevresinin LiDAR nokta bulutu; iletkenler, direk ve kontur çizgileri',
    image: '/images/harita/enerji-hatti-lidar-3d.jpg' as string | undefined,
  },
]

/** Sahadan fotoğraflar — firmanın LinkedIn ve Instagram (@fubayharita) paylaşımlarından */
export const fieldPhotos = [
  { src: '/images/harita/ig-gerze-iha.jpg', caption: 'Sinop · Gerze · halihazır uçuşu' },
  { src: '/images/harita/ig-polonezkoy-orman-lidar.jpg', caption: 'Polonezköy · ormanda ağaç tespiti' },
  { src: '/images/harita/ig-canakkale-lidar.jpg', caption: 'Çanakkale · LiDAR verisi' },
  { src: '/images/harita/ig-barinak-lidar.jpg', caption: 'Hayvan barınağı alanı · LiDAR' },
  { src: '/images/harita/ig-360ha-ucus.jpg', caption: '360 ha · fotogrametri & LiDAR' },
  { src: '/images/harita/ig-polonezkoy-saha.jpg', caption: 'Polonezköy · saha kurulumu' },
  { src: '/images/harita/d400-gnss.jpg', caption: 'D-400 · GNSS sabit nokta' },
  { src: '/images/harita/d400-ucus-rotasi.jpg', caption: 'D-400 · otonom uçuş rotası' },
]

/** Çalışma bölgesi */
export const workRegions = 'Tüm Türkiye'

/** İnşaat hizmetleri — "Ne yapıyoruz?" kartları */
export type BuildIcon = 'Route' | 'Trees' | 'BrickWall' | 'Droplets'
// Görseller: Unsplash (ücretsiz lisans) — kendi saha fotoğraflarınızla değiştirebilirsiniz. Kaynaklar: IMAGE-CREDITS.md
export const buildServices: { icon: BuildIcon; title: string; text: string; pattern: 'road' | 'green' | 'paver' | 'curb'; src?: string; pos?: string }[] = [
  { icon: 'Route', title: 'Yol yapımı', text: 'Kazı, dolgu, alt temel ve asfalt kaplama.', pattern: 'road', src: '/images/insaat/hizmet-yol.jpg' },
  { icon: 'Trees', title: 'Çevre düzenleme', text: 'Peyzaj, yeşil alan, yürüyüş yolu ve saha düzenlemesi.', pattern: 'green', src: '/images/insaat/hizmet-cevre.jpg' },
  { icon: 'BrickWall', title: 'Parke & tretuvar', text: 'Kilitli parke taşı, tretuvar ve bordür uygulamaları.', pattern: 'paver', src: '/images/insaat/hizmet-parke.jpg' },
  { icon: 'Droplets', title: 'Altyapı', text: 'İçme suyu, kanalizasyon ve yağmur suyu hatları.', pattern: 'curb', src: '/images/insaat/hizmet-altyapi.jpg' },
]

/** "Projeden imalata" bölümü — aynı 4 hizmetin ayrıntısı */
export const phases = [
  {
    no: '01',
    title: 'Yol yapımı',
    text: 'Harita verisiyle doğru kotlarda kazı ve dolgu, ardından alt temel ve asfalt kaplama.',
    specs: ['Kazı & dolgu', 'Alt temel', 'Asfalt kaplama'],
    media: 'Asfalt silindiri',
    src: '/images/insaat/asama-kaplama.jpg',
  },
  {
    no: '02',
    title: 'Çevre düzenleme',
    text: 'Peyzaj ve yeşil alanlardan yürüyüş yollarına, sahanın tamamını projeye uygun düzenliyoruz.',
    specs: ['Peyzaj & yeşil alan', 'Yürüyüş yolları', 'Saha tesviyesi'],
    media: 'Teraslı peyzaj düzenlemesi',
    src: '/images/insaat/asama-cevre.jpg',
  },
  {
    no: '03',
    title: 'Parke & tretuvar',
    text: 'Kilitli parke taşı ve tretuvar uygulamaları; bordür dizimiyle birlikte düzgün ve kalıcı yüzeyler.',
    specs: ['Kilitli parke taşı', 'Tretuvar', 'Bordür dizimi'],
    media: 'Parke taşı kaplama',
    src: '/images/insaat/asama-parke.jpg',
  },
  {
    no: '04',
    title: 'Altyapı',
    text: 'İçme suyu, kanalizasyon ve yağmur suyu hatlarında kazı, boru döşeme ve geri dolgu.',
    specs: ['İçme suyu hattı', 'Kanalizasyon', 'Yağmur suyu'],
    media: 'Altyapı kazısı — ekskavatör',
    src: '/images/insaat/asama-altyapi.jpg',
  },
]

/** Sahadan — uygulama alanları */
export const workAreas = [
  { title: 'Yol & asfalt', type: 'Yol', src: '/images/insaat/alan-yol.jpg' as string | undefined, pos: undefined as string | undefined },
  { title: 'Parke & tretuvar', type: 'Parke', src: '/images/insaat/alan-parke.jpg' as string | undefined, pos: '55% 100%' },
  { title: 'Bordür & kaldırım', type: 'Kaldırım', src: '/images/insaat/alan-kaldirim.jpg' as string | undefined, pos: '68% 50%' },
  { title: 'Çevre düzenleme', type: 'Peyzaj', src: '/images/insaat/alan-peyzaj.jpg' as string | undefined, pos: undefined as string | undefined },
  { title: 'İçme suyu hattı', type: 'Altyapı', src: '/images/insaat/alan-icmesuyu.jpg' as string | undefined, pos: undefined as string | undefined },
  { title: 'Kanalizasyon & yağmur suyu', type: 'Altyapı', src: '/images/insaat/alan-altyapi.jpg' as string | undefined, pos: undefined as string | undefined },
]

export const constructionStats: Stat[] = [
  { value: 10, suffix: '+ yıl', label: 'Sektör tecrübesi' },
  { value: 4, label: 'Ana hizmet alanı' },
  { value: 81, label: 'İlde hizmet' },
]

export const aboutStats: Stat[] = [
  { value: 10, suffix: '+ yıl', label: 'Saha tecrübesi' },
  { value: 450, suffix: '+', label: 'Tamamlanan proje' },
  { value: 12000, suffix: '+ km', label: 'LiDAR ile ölçülen hat' },
  { value: 81, label: 'İlde hizmet' },
]
