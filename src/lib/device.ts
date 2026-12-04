/**
 * Dokunmatik cihaz (telefon/tablet) mı?
 * Telefonda kaydırma tarayıcının kendi iş parçacığında akar; kaydırmaya bağlı JS animasyonları
 * (paralaks vb.) bir kare geriden gelip titrer. Bu yüzden telefonda onları kapatıyoruz.
 */
export const isTouch = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches

/**
 * Safari (Mac / iPhone / iPad) mı? Chrome, Edge, Firefox UA'larında da "Safari" geçtiği için onları eler.
 * Safari'de canvas piksel aktarımı (putImageData), backdrop-filter ve hareketli SVG filtreleri
 * Chrome'a göre çok daha pahalı; bu yüzden Safari'de bunları hafifletiyoruz.
 */
export const isSafari =
  typeof navigator !== 'undefined' && /safari/i.test(navigator.userAgent) && !/chrome|chromium|crios|fxios|edg|android/i.test(navigator.userAgent)

/** Canvas çözünürlük çarpanı: Safari'de 1 (Retina'da 1,5 kat piksel aktarmak kasıyor), diğerlerinde en fazla 1,5 */
export const canvasDpr = () => (isSafari ? 1 : Math.min(window.devicePixelRatio || 1, 1.5))
