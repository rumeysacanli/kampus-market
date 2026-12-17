import { View, Text, StyleSheet } from 'react-native';
import { fiyatFormatla } from '../data/urunler';

export default function SepetOzeti({ toplamAdet, toplamTutar }) {
  return (
    <View style={styles.kart}>
      <View style={styles.satir}>
        <Text style={styles.etiket}>Toplam adet</Text>
        <Text style={styles.deger}>{toplamAdet}</Text>
      </View>
      <View style={styles.satir}>
        <Text style={styles.etiket}>Toplam tutar</Text>
        <Text style={styles.tutar}>{fiyatFormatla(toplamTutar)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  kart: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#FBCFE8',
    gap: 8,
  },
  satir: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  etiket: {
    fontSize: 15,
    color: '#831843',
  },
  deger: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#831843',
  },
  tutar: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#DB2777',
  },
});