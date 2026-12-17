import {
  View,
  Text,
  Image,
  FlatList,
  Pressable,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { fiyatFormatla } from '../data/urunler';
import AdetSecici from '../components/AdetSecici';
import SepetOzeti from '../components/SepetOzeti';
import { useSepet } from '../context/SepetContext';

export default function SepetSayfasi() {
  const { sepet, adetArtir, adetAzalt, urunKaldir, sepetiBosalt } = useSepet();

  const toplamAdet = sepet.reduce((toplam, s) => toplam + s.adet, 0);
  const toplamTutar = sepet.reduce((toplam, s) => toplam + s.fiyat * s.adet, 0);

  if (sepet.length === 0) {
    return (
      <SafeAreaView style={styles.safe} edges={['bottom', 'left', 'right']}>
        <View style={styles.bosAlan}>
          <Text style={styles.bosBaslik}>Sepetiniz boş</Text>
          <Text style={styles.bosAciklama}>
            Ürünleri inceleyip sepetinize ekleyebilirsiniz.
          </Text>
          <Pressable
            onPress={() => router.navigate('/')}
            accessibilityRole="button"
            style={styles.urunlereDonButon}
          >
            <Text style={styles.butonYazi}>Ürünlere Dön</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['bottom', 'left', 'right']}>
      <View style={styles.container}>
        <FlatList
          data={sepet}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 16 }}
          renderItem={({ item }) => (
            <View style={styles.satirKart}>
              <Image
                source={item.gorsel}
                style={styles.gorsel}
                resizeMode="cover"
              />
              <View style={styles.bilgi}>
                <Text style={styles.ad}>{item.ad}</Text>
                <Text style={styles.birimFiyat}>
                  Birim: {fiyatFormatla(item.fiyat)}
                </Text>
                <Text style={styles.satirToplam}>
                  Satır toplamı: {fiyatFormatla(item.fiyat * item.adet)}
                </Text>

                <View style={styles.islemSatir}>
                  <AdetSecici
                    adet={item.adet}
                    onArtir={() => adetArtir(item.id)}
                    onAzalt={() => adetAzalt(item.id)}
                    maksimum={item.stok}
                  />
                  <Pressable
                    onPress={() => urunKaldir(item.id)}
                    accessibilityRole="button"
                    accessibilityLabel={`${item.ad} ürününü sepetten kaldır`}
                    style={({ pressed }) => [
                      styles.kaldirButon,
                      { opacity: pressed ? 0.7 : 1 },
                    ]}
                  >
                    <Text style={styles.kaldirYazi}>Kaldır</Text>
                  </Pressable>
                </View>
              </View>
            </View>
          )}
        />

        <View style={styles.altAlan}>
          <SepetOzeti toplamAdet={toplamAdet} toplamTutar={toplamTutar} />
          <Pressable
            onPress={sepetiBosalt}
            accessibilityRole="button"
            accessibilityLabel="Sepeti boşalt"
            style={({ pressed }) => [
              styles.bosaltButon,
              { opacity: pressed ? 0.75 : 1 },
            ]}
          >
            <Text style={styles.butonYazi}>Sepeti Boşalt</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#FFF1F2',
  },
  container: {
    flex: 1,
    padding: 16,
    gap: 12,
  },
  bosAlan: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    gap: 10,
  },
  bosBaslik: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#831843',
  },
  bosAciklama: {
    fontSize: 15,
    color: '#9D174D',
    textAlign: 'center',
  },
  urunlereDonButon: {
    marginTop: 8,
    backgroundColor: '#DB2777',
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 12,
  },
  satirKart: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#FBCFE8',
    flexDirection: 'row',
    gap: 12,
  },
  gorsel: {
    width: 78,
    height: 78,
    borderRadius: 10,
    backgroundColor: '#FCE7F3',
  },
  bilgi: {
    flex: 1,
    gap: 4,
  },
  ad: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#831843',
  },
  birimFiyat: {
    fontSize: 13,
    color: '#9D174D',
  },
  satirToplam: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#DB2777',
  },
  islemSatir: {
    marginTop: 6,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  kaldirButon: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#FEE2E2',
    borderRadius: 8,
  },
  kaldirYazi: {
    color: '#DC2626',
    fontWeight: 'bold',
    fontSize: 13,
  },
  altAlan: {
    gap: 10,
  },
  bosaltButon: {
    backgroundColor: '#DC2626',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  butonYazi: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
});