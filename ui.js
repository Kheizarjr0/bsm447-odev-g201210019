import { StyleSheet, Text, View } from 'react-native';
import { colors } from './theme';

// Sayıyı Türkçe biçimde yazar: 346947 → "346.947"
export function formatNumber(value, digits = 0) {
  if (!Number.isFinite(value)) return '—';
  return value.toLocaleString('tr-TR', { maximumFractionDigits: digits });
}

// Plaka rozeti: API'deki il id'si aynı zamanda plaka kodu (Rize = 53)
export function PlateBadge({ number, large }) {
  return (
    <View style={[styles.plate, large && styles.plateLarge]}>
      <View style={[styles.strip, large && styles.stripLarge]}>
        <Text style={[styles.tr, large && styles.trLarge]}>TR</Text>
      </View>
      <Text style={[styles.number, large && styles.numberLarge]}>
        {String(number).padStart(2, '0')}
      </Text>
    </View>
  );
}

// Oran çubuğu: değer, en büyük değere göre ne kadar doluysa o kadar boyanır
export function Bar({ value, max, color = colors.amber }) {
  const percent = max > 0 ? (value / max) * 100 : 0;
  return (
    <View style={styles.track}>
      <View style={[styles.fill, { width: `${percent}%`, backgroundColor: color }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  plate: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 34,
    borderWidth: 1.5,
    borderColor: colors.text,
    borderRadius: 6,
    backgroundColor: '#fff',
    overflow: 'hidden',
  },
  plateLarge: {
    height: 54,
    borderWidth: 2,
    borderRadius: 9,
  },
  strip: {
    alignSelf: 'stretch',
    width: 13,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 3,
    backgroundColor: colors.plateBlue,
  },
  stripLarge: {
    width: 20,
    paddingBottom: 5,
  },
  tr: {
    color: '#fff',
    fontSize: 6,
    fontWeight: '700',
  },
  trLarge: {
    fontSize: 9,
  },
  number: {
    minWidth: 38,
    paddingHorizontal: 6,
    textAlign: 'center',
    fontSize: 17,
    fontWeight: '800',
    color: colors.text,
  },
  numberLarge: {
    minWidth: 64,
    paddingHorizontal: 10,
    fontSize: 28,
  },
  track: {
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.line,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 2,
  },
});
