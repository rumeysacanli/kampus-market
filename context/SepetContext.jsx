import { createContext, useContext, useState } from 'react';
import { Alert } from 'react-native';

const SepetContext = createContext(null);

export function SepetProvider({ children }) {
  const [sepet, setSepet] = useState([]);

  function sepeteEkle(urun, adet = 1) {
    if (!Number.isInteger(adet) || adet <= 0) {
      Alert.alert('Geçersiz adet', 'Lütfen pozitif bir tam sayı giriniz.');
      return false;
    }

    if (!urun || urun.stok <= 0) {
      Alert.alert('Stokta yok', 'Bu ürün şu anda stokta bulunmamaktadır.');
      return false;
    }

    const mevcut = sepet.find((item) => item.id === urun.id);
    const mevcutAdet = mevcut ? mevcut.adet : 0;

    if (mevcutAdet + adet > urun.stok) {
      const kalan = urun.stok - mevcutAdet;
      Alert.alert(
        'Stok sınırı',
        kalan > 0
          ? `En fazla ${urun.stok} adet ekleyebilirsiniz. Sepette ${mevcutAdet} adet var, ${kalan} adet daha ekleyebilirsiniz.`
          : `Stok sınırı olan ${urun.stok} adede zaten ulaştınız.`
      );
      return false;
    }

    setSepet((onceki) => {
      const varMi = onceki.find((item) => item.id === urun.id);
      if (varMi) {
        const yeniAdet = varMi.adet + adet;
        if (yeniAdet > urun.stok) return onceki;
        return onceki.map((item) =>
          item.id === urun.id ? { ...item, adet: yeniAdet } : item
        );
      }

      return [
        ...onceki,
        {
          id: urun.id,
          ad: urun.ad,
          fiyat: urun.fiyat,
          stok: urun.stok,
          gorsel: urun.gorsel,
          adet,
        },
      ];
    });

    return true;
  }

  function adetArtir(id) {
    const mevcut = sepet.find((item) => item.id === id);
    if (!mevcut) return;

    if (mevcut.adet >= mevcut.stok) {
      Alert.alert(
        'Stok sınırı',
        `Bu üründen en fazla ${mevcut.stok} adet ekleyebilirsiniz.`
      );
      return;
    }

    setSepet((onceki) =>
      onceki.map((item) =>
        item.id === id && item.adet < item.stok
          ? { ...item, adet: item.adet + 1 }
          : item
      )
    );
  }

  function adetAzalt(id) {
    setSepet((onceki) =>
      onceki.map((item) =>
        item.id === id && item.adet > 1
          ? { ...item, adet: item.adet - 1 }
          : item
      )
    );
  }

  function urunKaldir(id) {
    setSepet((onceki) => onceki.filter((item) => item.id !== id));
  }

  function sepetiBosalt() {
    setSepet([]);
  }

  return (
    <SepetContext.Provider
      value={{
        sepet,
        sepeteEkle,
        adetArtir,
        adetAzalt,
        urunKaldir,
        sepetiBosalt,
      }}
    >
      {children}
    </SepetContext.Provider>
  );
}

export function useSepet() {
  const context = useContext(SepetContext);
  if (!context) {
    throw new Error('useSepet yalnızca SepetProvider içinde kullanılabilir.');
  }
  return context;
}