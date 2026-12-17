import { View, Text, Pressable, StyleSheet } from 'react-native';

export default function AdetSecici({ adet, onArtir, onAzalt, maksimum }) {
  const azaltPasif = adet <= 1;
  const sinirda = maksimum !== undefined && adet >= maksimum;

  return (
    <View style={styles.container}>
      <Pressable
        onPress={onAzalt}
        disabled={azaltPasif}
        accessibilityRole="button"
        accessibilityLabel="Adedi azalt"
        style={({ pressed }) => [
          styles.buton,
          { opacity: azaltPasif ? 0.4 : pressed ? 0.7 : 1 },
        ]}
      >
        <Text style={styles.sembol}>−</Text>
      </Pressable>

      <Text style={styles.adet} accessibilityLabel={`Seçili adet ${adet}`}>
        {adet}
      </Text>

      <Pressable
        onPress={onArtir}
        accessibilityRole="button"
        accessibilityLabel="Adedi artır"
        style={({ pressed }) => [
          styles.buton,
          { opacity: sinirda ? 0.45 : pressed ? 0.7 : 1 },
        ]}
      >
        <Text style={styles.sembol}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  buton: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#DB2777',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sembol: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  adet: {
    minWidth: 26,
    textAlign: 'center',
    fontSize: 17,
    fontWeight: 'bold',
    color: '#831843',
  },
});