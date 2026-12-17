import { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { urunler } from '../data/urunler';
import UrunKarti from '../components/UrunKarti';
import { useSepet } from '../context/SepetContext';

export default function UrunlerSayfasi() {
  const { sepet, sepeteEkle } = useSepet();
  const [arama, setArama] = useState('');
  const [bildirim, setBildirim] = useState('');
  const zamanlayiciRef = useRef(null);

  useEffect(() => {
    return () => {
      if (zamanlayiciRef.current) clearTimeout(zamanlayiciRef.current);
    };
  }, []);

  const toplamAdet = sepet.reduce((toplam, s) => toplam + s.adet, 0);

  const filtreliUrunler = urunler.filter((item) =>
    item.ad
      .toLocaleLowerCase('tr-TR')
      .includes(arama.trim().toLocaleLowerCase('tr-TR'))
  );

  function ekle(urun) {
    const eklendi = sepeteEkle(urun, 1);
    if (eklendi) {
      setBildirim(`${urun.ad} sepete eklendi.`);
      if (zamanlayiciRef.current) clearTimeout(zamanlayiciRef.current);
      zamanlayiciRef.current = setTimeout(() => setBildirim(''), 1800);
    }
  }

  return (
    <SafeAreaView style={styles.safe} edges={['bottom', 'left', 'right']}>
      <View style={styles.container}>
        <View style={styles.ustSatir}>
          <TextInput
            style={styles.arama}
            value={arama}
            onChangeText={setArama}
            placeholder="Ürün ara..."
            placeholderTextColor="#9D174D"
          />
          <Pressable
            onPress={() => router.push('/sepet')}
            accessibilityRole="button"
            accessibilityLabel={`Sepetim, ${toplamAdet} ürün`}
            style={({ pressed }) => [
              styles.sepetButon,
              { opacity: pressed ? 0.75 : 1 },
            ]}
          >
            <Text style={styles.sepetYazi}>Sepetim ({toplamAdet})</Text>
          </Pressable>
        </View>

        {bildirim ? (
          <View style={styles.bildirim}>
            <Text style={styles.bildirimYazi}>✓ {bildirim}</Text>
          </View>
        ) : null}

        <FlatList
          data={filtreliUrunler}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 24 }}
          renderItem={({ item }) => (
            <UrunKarti
              urun={item}
              onDetay={() =>
                router.push({
                  pathname: '/urun/[id]',
                  params: { id: item.id },
                })
              }
              onSepeteEkle={() => ekle(item)}
            />
          )}
          ListEmptyComponent={
            <View style={styles.bos}>
              <Text style={styles.bosYazi}>
                Aramanıza uygun ürün bulunamadı
              </Text>
            </View>
          }
        />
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
  ustSatir: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },
  arama: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#FBCFE8',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#831843',
  },
  sepetButon: {
    backgroundColor: '#9D174D',
    paddingHorizontal: 14,
    paddingVertical: 13,
    borderRadius: 12,
  },
  sepetYazi: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  bildirim: {
    backgroundColor: '#FCE7F3',
    borderWidth: 1,
    borderColor: '#FBCFE8',
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  bildirimYazi: {
    color: '#9D174D',
    fontWeight: '600',
  },
  bos: {
    paddingTop: 60,
    alignItems: 'center',
  },
  bosYazi: {
    fontSize: 16,
    color: '#831843',
  },
});