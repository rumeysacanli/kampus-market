export const urunler = [
  {
    id: 'P101',
    ad: 'Kablosuz kulaklık',
    fiyat: 1200,
    stok: 10,
    aciklama:
      'Bluetooth bağlantılı, uzun pil ömürlü ve gürültü azaltma özellikli kablosuz kulaklık.',
    gorsel: require('../assets/kulaklik.jpg'),
  },
  {
    id: 'P102',
    ad: 'Günlük sırt çantası',
    fiyat: 800,
    stok: 6,
    aciklama:
      'Laptop bölmeli, su itici kumaşlı ve kampüs kullanımına uygun rahat sırt çantası.',
    gorsel: require('../assets/canta.jpg'),
  },
  {
    id: 'P103',
    ad: 'Masa lambası',
    fiyat: 600,
    stok: 0,
    aciklama:
      'Çalışma masası için üç kademeli ışık ayarına sahip LED masa lambası.',
    gorsel: require('../assets/lamba.jpg'),
  },
];

export function fiyatFormatla(tutar) {
  return tutar.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' TL';
}