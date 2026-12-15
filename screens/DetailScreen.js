import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';
import { useSaved } from '../SavedContext';
import { colors, fonts } from '../theme';
import { Bar, PlateBadge, formatNumber } from '../ui';

// Tek bir bilgi kutusu: simge, etiket, değer, birim
function Stat({ icon, label, value, unit, highlight }) {
  return (
    <View style={[styles.stat, highlight && styles.statHighlight]}>
      <FontAwesome5 name={icon} size={13} color={highlight ? colors.amber : colors.muted} />
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={[styles.statValue, highlight && styles.statValueHighlight]}>{value}</Text>
      <Text style={styles.statUnit}>{unit}</Text>
    </View>
  );
}

export default function DetailScreen({ route }) {
  // Listeden (ya da Kaydedilenler'den) gönderilen il
  const { province } = route.params;
  const { isSaved, toggleSaved } = useSaved();
  const saved = isSaved(province.id);

  // Konuya özel beklenti: nüfus yoğunluğu ve nüfusa göre sıralı ilçeler
  const density = province.population / province.area;
  const districts = [...province.districts].sort((a, b) => b.population - a.population);
  const maxDistrict = districts.length > 0 ? districts[0].population : 0;

  return (
    <FlatList
      style={styles.screen}
      contentContainerStyle={styles.content}
      data={districts}
      keyExtractor={(district) => String(district.id)}
      ListHeaderComponent={
        <View>
          <View style={styles.hero}>
            <PlateBadge number={province.id} large />
            <Text style={styles.name}>{province.name}</Text>
            <Text style={styles.region}>{province.region.tr} Bölgesi</Text>
            <View style={styles.tags}>
              <View style={styles.tag}>
                <FontAwesome5 name={province.isCoastal ? 'water' : 'mountain'} size={11} color={colors.fog} />
                <Text style={styles.tagText}>{province.isCoastal ? 'Kıyı ili' : 'İç kesim'}</Text>
              </View>
              {province.isMetropolitan && (
                <View style={styles.tag}>
                  <FontAwesome5 name="city" size={11} color={colors.fog} />
                  <Text style={styles.tagText}>Büyükşehir</Text>
                </View>
              )}
            </View>
          </View>

          <View style={styles.grid}>
            <Stat icon="users" label="Nüfus" value={formatNumber(province.population)} unit="kişi" />
            <Stat icon="vector-square" label="Yüzölçümü" value={formatNumber(province.area)} unit="km²" />
            <Stat icon="layer-group" label="Yoğunluk" value={formatNumber(density, 1)} unit="kişi / km²" highlight />
            <Stat icon="mountain" label="Rakım" value={formatNumber(province.altitude)} unit="metre" />
          </View>

          <Pressable
            onPress={() => toggleSaved(province)}
            style={({ pressed }) => [styles.save, saved && styles.saveDone, pressed && styles.pressed]}
          >
            <FontAwesome5 name="bookmark" solid={saved} size={15} color={saved ? colors.ink : '#fff'} />
            <Text style={[styles.saveText, saved && styles.saveTextDone]}>
              {saved ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
            </Text>
          </Pressable>

          <Text style={styles.section}>İlçeler</Text>
          <Text style={styles.sectionSub}>{districts.length} ilçe · kalabalıktan aza</Text>
        </View>
      }
      renderItem={({ item, index }) => (
        <View style={styles.district}>
          <Text style={styles.rank}>{index + 1}</Text>
          <View style={styles.districtBody}>
            <View style={styles.districtRow}>
              <Text style={styles.districtName}>{item.name}</Text>
              <Text style={styles.districtPop}>{formatNumber(item.population)}</Text>
            </View>
            <Bar value={item.population} max={maxDistrict} color={colors.sea} />
          </View>
        </View>
      )}
    />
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
    alignItems: 'flex-start',
    paddingHorizontal: 22,
    paddingTop: 12,
    paddingBottom: 56,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    backgroundColor: colors.ink,
  },
  name: {
    marginTop: 16,
    fontFamily: fonts.serif,
    fontSize: 40,
    fontWeight: '700',
    color: '#fff',
  },
  region: {
    marginTop: 2,
    fontSize: 15,
    color: colors.fog,
  },
  tags: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 14,
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(185, 204, 200, 0.4)',
  },
  tagText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.fog,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 10,
    marginHorizontal: 16,
    marginTop: -32,
  },
  stat: {
    width: '48.5%',
    gap: 3,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.card,
  },
  statHighlight: {
    borderColor: '#EBC9AD',
    backgroundColor: colors.amberSoft,
  },
  statLabel: {
    marginTop: 4,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    color: colors.muted,
    textTransform: 'uppercase',
  },
  statValue: {
    fontFamily: fonts.serif,
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
  },
  statValueHighlight: {
    color: colors.amber,
  },
  statUnit: {
    fontSize: 12,
    color: colors.muted,
  },
  save: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    height: 54,
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 999,
    borderWidth: 1.5,
    borderColor: colors.amber,
    backgroundColor: colors.amber,
  },
  saveDone: {
    borderColor: colors.ink,
    backgroundColor: 'transparent',
  },
  pressed: {
    opacity: 0.85,
  },
  saveText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
  },
  saveTextDone: {
    color: colors.ink,
  },
  section: {
    marginTop: 28,
    marginHorizontal: 22,
    fontFamily: fonts.serif,
    fontSize: 24,
    fontWeight: '700',
    color: colors.text,
  },
  sectionSub: {
    marginHorizontal: 22,
    marginBottom: 8,
    fontSize: 13,
    color: colors.muted,
  },
  district: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginHorizontal: 22,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  rank: {
    width: 22,
    fontFamily: fonts.serif,
    fontSize: 15,
    color: colors.muted,
  },
  districtBody: {
    flex: 1,
    gap: 6,
  },
  districtRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  districtName: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
  },
  districtPop: {
    fontSize: 14,
    color: colors.muted,
  },
});
