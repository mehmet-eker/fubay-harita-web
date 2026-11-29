/**
 * Dokunmatik cihaz (telefon/tablet) mı?
 * Telefonda kaydırma tarayıcının kendi iş parçacığında akar; kaydırmaya bağlı JS animasyonları
 * (paralaks vb.) bir kare geriden gelip titrer. Bu yüzden telefonda onları kapatıyoruz.
 */
export const isTouch = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches
