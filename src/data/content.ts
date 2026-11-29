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
    code: '02 / İNŞAAT & YOL YAPIMI',
    tagline: 'Yol · Altyapı · Asfalt',
    cta: 'İnşaat Bölümüne Gir',
    bullets: ['Yol yapımı', 'Altyapı işleri', 'Asfaltlama', 'Kazı & dolgu'],
  },
} as const

const address = 'Çamlık, Efes Sk. Gürsoy İş Merkezi 33-35 Kat:2 D:5, 34885 Çekmeköy / İstanbul'

export const company = {
  name: 'FUBAY',
  legalName: 'Fubay Harita Mühendislik ve Drone Hizmetleri',
  legalFull: 'Fubay Harita Mühendislik ve Drone Hizmetleri Tic. Ltd. Şti.',
  logo: '/brand/fubay-logo.jpg', // LinkedIn'den alınan orijinal logo (200px, beyaz zemin). Sitede SVG yeniden çizimi kullanılıyor.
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
  hours: 'Pzt – Cmt · 08:30 – 18:30',
}

export type IconName = 'ScanLine' | 'Boxes' | 'Route' | 'Zap'

/** Harita bölümü LiDAR & nokta bulutu odaklıdır. */
export const surveyServices: {
  icon: IconName
  title: string
  text: string
}[] = [
  { icon: 'ScanLine', title: 'LiDAR tarama', text: 'İHA ile hızlı ve yoğun lazer ölçümü.' },
  { icon: 'Boxes', title: 'Nokta bulutu', text: 'Temizleme, sınıflandırma, kesit ve hacim.' },
  { icon: 'Route', title: 'Halihazır harita', text: 'Yol koridoru ve orman arazilerinde LiDAR ile.' },
  { icon: 'Zap', title: 'Enerji hattı analizi', text: 'İletken ve direk mesafe kontrolü.' },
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

/** LinkedIn D-400 paylaşımından saha fotoğrafları */
export const fieldPhotos = [
  { src: '/images/harita/d400-gnss.jpg', caption: 'GNSS sabit nokta' },
  { src: '/images/harita/d400-ucus-rotasi.jpg', caption: 'Otonom uçuş rotası' },
  { src: '/images/harita/d400-manavgat.jpg', caption: 'Manavgat geçişi' },
  { src: '/images/harita/d400-manavgat-nehri.jpg', caption: 'Manavgat Nehri' },
]

export const phases = [
  {
    no: '01',
    title: 'Kazı',
    text: 'Güzergah boyunca yarma ve kazı işleri; harita verisiyle senkron makine kontrolü ile doğru kotlarda.',
    specs: ['Ekskavatör & dozer filosu', 'GNSS makine kontrolü', 'm³ bazlı hakediş'],
    media: 'Kazı sahası — ekskavatör çalışma fotoğrafı',
  },
  {
    no: '02',
    title: 'Dolgu',
    text: 'Seçme malzeme ile katmanlı dolgu, her katmanda sıkıştırma ve plaka yükleme kontrolleri.',
    specs: ['%98 Proctor sıkılık', '30 cm katman', 'Saha laboratuvarı'],
    media: 'Silindir ile sıkıştırma — dolgu katmanı',
  },
  {
    no: '03',
    title: 'Serim',
    text: 'Alt temel ve plent-miks temel serimi; greyder ve finişer ile milimetrik eğim ve düzlük.',
    specs: ['PMT & alt temel', 'Lazer kontrollü greyder', 'Eğim ±%0,1'],
    media: 'Greyder ile temel serimi',
  },
  {
    no: '04',
    title: 'Asfaltlama',
    text: 'Bitümlü sıcak karışım serimi, silindirleme ve yatay işaretleme ile trafiğe hazır yüzey.',
    specs: ['Binder & aşınma', '160 °C serim', 'Yatay işaretleme'],
    media: 'Finişer ile asfalt serimi',
  },
]

export const projects = [
  { title: 'Bölünmüş Yol Yapımı', place: 'Ankara', km: '14,2 km', type: 'Yol', year: '2025' },
  { title: 'Köy Yolları Asfaltlama', place: 'Konya', km: '38 km', type: 'Asfalt', year: '2025' },
  { title: 'Kanalizasyon & Yağmur Suyu', place: 'Kırıkkale', km: '9,6 km', type: 'Altyapı', year: '2024' },
  { title: 'OSB İç Yolları', place: 'Eskişehir', km: '6,8 km', type: 'Yol', year: '2024' },
  { title: 'Sathi Kaplama Yenileme', place: 'Çankırı', km: '22 km', type: 'Asfalt', year: '2023' },
]

export const constructionStats: Stat[] = [
  { value: 410, suffix: ' km', label: 'Tamamlanan yol' },
  { value: 860, suffix: 'K ton', label: 'Serilen asfalt' },
  { value: 2.1, decimals: 1, suffix: 'M m³', label: 'Kazı & dolgu' },
]

export const aboutStats: Stat[] = [
  { value: 15, suffix: '+', label: 'Yıllık saha tecrübesi' },
  { value: 450, suffix: '+', label: 'Tamamlanan proje' },
  { value: 1200, suffix: ' km', label: 'Ölçülen & inşa edilen hat' },
  { value: 85, suffix: '+', label: 'Mühendis & teknik kadro' },
]
