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
  specs: string[]
}[] = [
  {
    icon: 'ScanLine',
    title: 'İHA LiDAR Tarama',
    text: 'İHA üzerine entegre LiDAR sensörü ile geniş alanlarda hızlı, yoğun ve georeferanslı lazer ölçümü. Çoklu yansıma ile bitki örtüsünün altındaki zemine ulaşır.',
    specs: ['Çoklu yansıma', 'GNSS / PPK', 'Alan & koridor uçuşu'],
  },
  {
    icon: 'Boxes',
    title: 'Nokta Bulutu İşleme & Sınıflandırma',
    text: 'Ham lazer verisinin temizlenmesi, şerit eşleme ve zemin / bitki / yapı / iletken olarak sınıflandırılması; kesit, profil ve hacim analizleri.',
    specs: ['LAS / LAZ', 'Zemin · bitki · yapı', 'Kesit & hacim'],
  },
  {
    icon: 'Route',
    title: 'DTM / DSM & LiDAR Halihazır Harita',
    text: 'Sınıflandırılmış nokta bulutundan sayısal arazi ve yüzey modelleri, kontur, yol koridoru ve orman arazileri için LiDAR tabanlı halihazır harita üretimi.',
    specs: ['DTM · DSM', 'Kontur & kot', 'Koridor halihazır'],
  },
  {
    icon: 'Zap',
    title: 'Enerji Hattı & Koridor Analizi',
    text: 'İletken, direk gibi ince detayların nokta bulutunda yakalanması; kablonun zemin, bitki ve yapılara olan mesafelerinin ölçülmesi ve riskli noktaların tespiti.',
    specs: ['İletken tespiti', 'Mesafe kontrolü', 'Risk raporu'],
  },
]

/** LiDAR'ı tamamlayan diğer hizmetler */
export const surveyExtras = ["RTK'lı İHA fotogrametri", 'Maden & taşocağı haritası', 'Halihazır harita', 'Hacim hesabı', 'Kesit & profil']

/** Ortofoto bölümü (LinkedIn: "Yüksek çözünürlüklü RTK'lı İHA'lar · Ortofoto haritalar") */
export const orthoSpecs = [
  { k: 'Platform', v: "RTK'lı İHA" },
  { k: 'Çözünürlük', v: 'cm düzeyinde GSD' },
  { k: 'Konum', v: 'RTK / PPK · YKN' },
  { k: 'Çıktı', v: 'GeoTIFF · ECW · KMZ' },
]
export const orthoUses = ['Halihazır harita altlığı', 'Maden & taşocağı takibi', 'İmar & proje sahası', 'İlerleme raporu']

/** 3D arazi modelleme modları */
export const terrainModes = [
  { id: 'dtm', label: 'DTM', name: 'Sayısal Arazi Modeli', text: 'Bitki ve yapılardan arındırılmış çıplak zemin. LiDAR çoklu yansıma sayesinde ormanlık alanda bile gerçek zemin.' },
  { id: 'dsm', label: 'DSM', name: 'Sayısal Yüzey Modeli', text: 'Ağaçlar, yapılar ve tüm yüzey nesneleriyle birlikte üst yüzey. Engel, gölge ve yükseklik analizleri için.' },
  { id: 'kontur', label: 'Kontur', name: 'Kontur & Kesit', text: 'DTM’den üretilen eş yükselti eğrileri, boy/en kesitler ve kazı-dolgu hacim hesapları.' },
] as const

/** LinkedIn paylaşımı: "LiDAR nerede fark yaratır?" */
export const lidarInsights = [
  {
    title: 'Enerji hatları',
    text: 'İletken, kablo ve direk gibi ince detaylar nokta bulutunda net yakalanır; kablonun zemin, bitki ve yapılara mesafesi ölçülür, riskli noktalar hızla ortaya çıkar.',
  },
  {
    title: 'Ormanlık alanlar',
    text: 'Fotogrametrinin zemini göremediği yerde LiDAR, çoklu yansımayla yaprakların arasından zemine iner; kot, kontur ve kesitlerde daha tutarlı DTM üretir.',
  },
]

export type Stat = { value: number; label: string; prefix?: string; suffix?: string; decimals?: number }

export const surveyStats: Stat[] = [
  { value: 116, suffix: '+ km', label: 'LiDAR koridor taraması' }, // D-400 (~100 km) + Nevşehir (16 km)
  { value: 240, suffix: 'K', label: 'Lazer noktası / saniye' }, // örnek sensör değeri — güncelleyin
  { value: 400, suffix: '+', label: 'Nokta / m² yoğunluk' }, // örnek — güncelleyin
  { value: 3, prefix: '±', suffix: ' cm', label: 'Dikey doğruluk' }, // örnek — güncelleyin
]

/** LinkedIn sayfasındaki gerçek LiDAR işleri */
export const lidarProjects = [
  {
    place: 'Antalya · Serik – Alanya',
    title: 'D-400 Karayolu LiDAR Halihazır Harita',
    metric: '~100 km',
    metricLabel: 'güzergâh',
    text: 'Yüksek yoğunluklu nokta bulutu ve detaylı sınıflandırma ile yol koridoru boyunca mevcut durum hızlı ve ölçülebilir şekilde sayısallaştırıldı.',
    tags: ['LiDAR', 'Halihazır', 'Yol koridoru'],
    media: 'D-400 LiDAR nokta bulutu görüntüsü (LinkedIn paylaşımındaki görseller)',
  },
  {
    place: 'Nevşehir',
    title: 'İHA LiDAR Uçuşu',
    metric: '16 km',
    metricLabel: 'uçuş mesafesi',
    text: 'Geniş alanın yüksek hassasiyetli lazer verisi toplandı; nokta bulutu, DTM ve DSM çıktılarına dönüştürüldü.',
    tags: ['İHA', 'Nokta bulutu', 'DTM / DSM'],
    media: 'Nevşehir LiDAR uçuş videosu',
  },
]

export const scanTags = [
  { at: 0.22, x: '10%', y: '18%', label: 'ZEMİN', value: 'Sınıf 2 · DTM' },
  { at: 0.4, x: '56%', y: '34%', label: 'BİTKİ', value: 'Çoklu yansıma · 3 dönüş' },
  { at: 0.58, x: '18%', y: '56%', label: 'İLETKEN', value: 'Zemine mesafe 8,4 m' },
  { at: 0.76, x: '60%', y: '76%', label: 'YOĞUNLUK', value: '412 nokta/m²' },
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
