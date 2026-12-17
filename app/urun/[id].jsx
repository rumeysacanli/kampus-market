import { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  Pressable,
  Alert,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { urunler, fiyatFormatla } from '../../data/urunler';
import AdetSecici from '../../components/AdetSecici';
import { useSepet } from '../../context/SepetContext';

export default function UrunDetaySayfasi() {
  const { id } = useLocalSearchParams();
  const { sepet, sepeteEkle } = useSepet();
  const [adet, setAdet] = useState(1);

  const urun = urunler.find((item) => item.id === id);
  const toplamAdet = sepet.reduce((toplam, s) => toplam + s.adet, 0);

  if (!urun) {
    return (
      <SafeAreaView style={styles.safe} edges={['bottom', 'left', 'right']}>
        <View style={styles.merkez}>
          <Text style={styles.hataYazi}>Ürün bulunamadı.</Text>
          <Pressable
            onPress={() => router.back()}
            style={styles.ikincilButon}
            accessibilityRole="button"
          >
            <Text style={styles.butonYazi}>Geri Dön</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const sepetteki = sepet.find((item) => item.id === urun.id);
  const sepettekiAdet = sepetteki ? sepetteki.adet : 0;
  const stoktaVar = urun.stok > 0;

  function artir() {
    if (adet >= urun.stok) {
      Alert.alert(
        'Stok sınırı',
        `Bu üründen en fazla ${urun.stok} adet seçebilirsiniz.`
      );
      return;
    }
    setAdet((onceki) => onceki + 1);
  }

  function azalt() {
    setAdet((onceki) => (onceki > 1 ? onceki - 1 : 1));
  }

  function ekle() {
    const eklendi = sepeteEkle(urun, adet);
    if (eklendi) {
      Alert.alert(
        'Sepete eklendi',
        `${urun.ad} (${adet} adet) sepetinize eklendi.`,
        [
          { text: 'Alışverişe Devam', style: 'cancel' },
          { text: 'Sepete Git', onPress: () => router.push('/sepet') },
        ]
      );
    }
  }

  return (
    <SafeAreaView style={styles.safe} edges={['bottom', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.container}>
        <Image source={urun.gorsel} style={styles.gorsel} resizeMode="cover" />

        <View style={styles.kart}>
          <Text style={styles.kod}>Ürün kodu: {urun.id}</Text>
          <Text style={styles.ad}>{urun.ad}</Text>
          <Text style={styles.fiyat}>{fiyatFormatla(urun.fiyat)}</Text>
          <Text style={styles.aciklama}>{urun.aciklama}</Text>
          <Text style={[styles.stok, !stoktaVar && styles.stokYok]}>
            {stoktaVar ? `Stok: ${urun.stok} adet` : 'Bu ürün stokta yok.'}
          </Text>
          {sepettekiAdet > 0 && (
            <Text style={styles.sepetteNot}>
              Sepetinizde şu an {sepettekiAdet} adet var.
            </Text>
          )}
        </View>

        {stoktaVar && (
          <View style={styles.adetKart}>
            <Text style={styles.adetEtiket}>Adet seçin</Text>
            <AdetSecici
              adet={adet}
              onArtir={artir}
              onAzalt={azalt}
              maksimum={urun.stok}
            />
          </View>
        )}

        <Pressable
          onPress={ekle}
          disabled={!stoktaVar}
          accessibilityRole="button"
          accessibilityLabel={
            stoktaVar ? 'Seçili adedi sepete ekle' : 'Ürün stokta yok'
          }
          style={({ pressed }) => [
            styles.anaButon,
            !stoktaVar && styles.pasifButon,
            { opacity: pressed && stoktaVar ? 0.75 : 1 },
          ]}
        >
          <Text style={styles.butonYazi}>
            {stoktaVar ? 'Sepete Ekle' : 'Stokta Yok'}
          </Text>
        </Pressable>

        <Pressable
          onPress={() => router.push('/sepet')}
          accessibilityRole="button"
          accessibilityLabel={`Sepetim, ${toplamAdet} ürün`}
          style={({ pressed }) => [
            styles.ikincilButon,
            { opacity: pressed ? 0.75 : 1 },
          ]}
        >
          <Text style={styles.butonYazi}>Sepetim ({toplamAdet})</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#FFF1F2',
  },
  container: {
    padding: 16,
    gap: 14,
    paddingBottom: 32,
  },
  merkez: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
    padding: 20,
  },
  hataYazi: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#831843',
  },
  gorsel: {
    width: '100%',
    height: 240,
    borderRadius: 16,
    backgroundColor: '#FCE7F3',
  },
  kart: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#FBCFE8',
    gap: 8,
  },
  kod: {
    fontSize: 13,
    color: '#9D174D',
    fontWeight: '600',
  },
  ad: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#831843',
  },
  fiyat: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#DB2777',
  },
  aciklama: {
    fontSize: 15,
    lineHeight: 22,
    color: '#4C0519',
  },
  stok: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#9D174D',
  },
  stokYok: {
    color: '#DC2626',
  },
  sepetteNot: {
    fontSize: 13,
    color: '#DB2777',
    fontWeight: '600',
  },
  adetKart: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#FBCFE8',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  adetEtiket: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#831843',
  },
  anaButon: {
    backgroundColor: '#DB2777',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  ikincilButon: {
    backgroundColor: '#9D174D',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
  },
  pasifButon: {
    backgroundColor: '#CBD5E1',
  },
  butonYazi: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});