import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { fiyatFormatla } from '../data/urunler';

export default function UrunKarti({ urun, onDetay, onSepeteEkle }) {
  const stoktaVar = urun.stok > 0;

  return (
    <View style={styles.kart}>
      <Pressable
        onPress={onDetay}
        accessibilityRole="button"
        accessibilityLabel={`${urun.ad} detaylarını aç`}
        style={({ pressed }) => [
          styles.ustAlan,
          { opacity: pressed ? 0.75 : 1 },
        ]}
      >
        <Image source={urun.gorsel} style={styles.gorsel} resizeMode="cover" />
        <View style={styles.bilgi}>
          <Text style={styles.ad}>{urun.ad}</Text>
          <Text style={styles.fiyat}>{fiyatFormatla(urun.fiyat)}</Text>
          <Text style={[styles.stok, !stoktaVar && styles.stokYok]}>
            {stoktaVar ? `Stok: ${urun.stok} adet` : 'Stokta yok'}
          </Text>
        </View>
      </Pressable>

      <Pressable
        onPress={onSepeteEkle}
        disabled={!stoktaVar}
        accessibilityRole="button"
        accessibilityLabel={
          stoktaVar
            ? `${urun.ad} ürününü sepete ekle`
            : `${urun.ad} stokta yok`
        }
        style={({ pressed }) => [
          styles.buton,
          !stoktaVar && styles.pasifButon,
          { opacity: pressed && stoktaVar ? 0.75 : 1 },
        ]}
      >
        <Text style={styles.butonYazi}>
          {stoktaVar ? 'Sepete Ekle' : 'Stokta Yok'}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  kart: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 12,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#FBCFE8',
    gap: 10,
  },
  ustAlan: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
  },
  gorsel: {
    width: 92,
    height: 92,
    borderRadius: 12,
    backgroundColor: '#FCE7F3',
  },
  bilgi: {
    flex: 1,
    gap: 4,
  },
  ad: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#831843',
  },
  fiyat: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#DB2777',
  },
  stok: {
    fontSize: 13,
    color: '#9D174D',
    fontWeight: '600',
  },
  stokYok: {
    color: '#DC2626',
  },
  buton: {
    backgroundColor: '#DB2777',
    paddingVertical: 11,
    borderRadius: 10,
    alignItems: 'center',
  },
  pasifButon: {
    backgroundColor: '#CBD5E1',
  },
  butonYazi: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
});