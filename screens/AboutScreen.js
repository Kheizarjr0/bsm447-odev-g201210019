import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, fonts } from '../theme';
import appJson from '../app.json';

// Hakkında satırları: dizi + map ile tek şablon (Hafta 5, trafik lambası)
const ROWS = [
  { label: 'Öğrenci', value: 'Mahir Kezer' },
  { label: 'Numara', value: 'G201210019' },
  { label: 'Ders', value: 'BSM447 Mobil Uygulama Geliştirme' },
  { label: 'Konu', value: 'K14 · Türkiye İlleri' },
  { label: 'Varyant', value: 'b · Karadeniz Bölgesi' },
  { label: 'Ek kural', value: '1 · Aşağı çekince yenileme' },
  { label: 'Kalıcı veri', value: 'AsyncStorage' },
  { label: 'Veri kaynağı', value: 'api.turkiyeapi.dev' },
  { label: 'Sürüm', value: appJson.expo.version },
];

export default function AboutScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        <View style={styles.dash} />
        <Text style={styles.eyebrow}>HAKKINDA</Text>
        <Text style={styles.heroTitle}>{appJson.expo.name}</Text>
        <Text style={styles.heroSub}>BSM447 dönem ödevi · 2026–2027 Güz</Text>
      </View>

      <View style={styles.card}>
        {ROWS.map((row, index) => (
          <View key={row.label} style={[styles.row, index === ROWS.length - 1 && styles.rowLast]}>
            <Text style={styles.label}>{row.label}</Text>
            <Text style={styles.value}>{row.value}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.note}>İl verileri uygulama açıldığında TürkiyeAPI'den canlı çekilir.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.paper,
  },
  content: {
    paddingBottom: 32,
  },
  hero: {
    paddingHorizontal: 22,
    paddingTop: 14,
    paddingBottom: 48,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    backgroundColor: colors.ink,
  },
  dash: {
    width: 28,
    height: 3,
    borderRadius: 2,
    backgroundColor: colors.amber,
    marginBottom: 10,
  },
  eyebrow: {
    color: colors.fog,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 2,
  },
  heroTitle: {
    marginTop: 8,
    fontFamily: fonts.serif,
    fontSize: 30,
    color: '#fff',
  },
  heroSub: {
    marginTop: 8,
    fontSize: 14,
    color: colors.fog,
  },
  card: {
    marginHorizontal: 16,
    marginTop: -26,
    paddingHorizontal: 16,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.card,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  rowLast: {
    borderBottomWidth: 0,
  },
  label: {
    color: colors.muted,
  },
  value: {
    flex: 1,
    textAlign: 'right',
    fontWeight: '600',
    color: colors.text,
  },
  note: {
    marginTop: 16,
    marginHorizontal: 22,
    fontSize: 12,
    color: colors.muted,
  },
});
