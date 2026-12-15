import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';
import { fetchProvinces, REGION } from '../provinces';
import { colors, fonts } from '../theme';
import { Bar, PlateBadge, formatNumber } from '../ui';

export default function ListScreen({ navigation }) {
  // 1. DURUM (STATE)
  const [provinces, setProvinces] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  // 2. VERİYİ ÇEK
  async function load() {
    try {
      setError(false);
      const items = await fetchProvinces();
      setProvinces(items);
    } catch {
      setError(true);
    }
  }

  async function firstLoad() {
    setLoading(true);
    await load();
    setLoading(false);
  }

  // Ek kural 1: liste aşağı çekilince veriyi yeniden çek
  async function refresh() {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  }

  useEffect(() => {
    firstLoad();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.amber} />
        <Text style={styles.centerText}>Yükleniyor…</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <FontAwesome5 name="wifi" size={30} color={colors.muted} />
        <Text style={styles.centerTitle}>Bağlantı yok</Text>
        <Text style={styles.centerText}>İller alınamadı. İnternetini kontrol edip tekrar dene.</Text>
        <Pressable style={styles.retry} onPress={firstLoad}>
          <Text style={styles.retryText}>Tekrar dene</Text>
        </Pressable>
      </View>
    );
  }

  // 3. ARAMA: büyük/küçük harfe duyarsız (Türkçe İ/ı için 'tr-TR')
  const search = query.trim().toLocaleLowerCase('tr-TR');
  const results = provinces.filter((il) => il.name.toLocaleLowerCase('tr-TR').includes(search));

  // Çubuklar için en kalabalık il ve bölgenin toplam nüfusu
  const maxPopulation = Math.max(...provinces.map((il) => il.population));
  const totalPopulation = provinces.reduce((sum, il) => sum + il.population, 0);

  // 4. EKRAN
  return (
    <FlatList
      style={styles.screen}
      contentContainerStyle={styles.content}
      data={results}
      keyExtractor={(il) => String(il.id)}
      keyboardShouldPersistTaps="handled"
      refreshing={refreshing}
      onRefresh={refresh}
      ListHeaderComponent={
        <View>
          <View style={styles.hero}>
            <View style={styles.dash} />
            <Text style={styles.eyebrow}>{REGION.toLocaleUpperCase('tr-TR')} BÖLGESİ</Text>
            <Text style={styles.heroTitle}>Kıyıdan yaylaya,{'\n'}il il {REGION}.</Text>
            <Text style={styles.heroSub}>
              {provinces.length} il · {formatNumber(totalPopulation / 1000000, 1)} milyon kişi
            </Text>
          </View>
          <View style={styles.searchBox}>
            <FontAwesome5 name="search" size={14} color={colors.muted} />
            <TextInput
              style={styles.searchInput}
              placeholder="İl ara…"
              placeholderTextColor={colors.muted}
              value={query}
              onChangeText={setQuery}
              autoCorrect={false}
            />
          </View>
        </View>
      }
      ListEmptyComponent={<Text style={styles.empty}>Sonuç bulunamadı.</Text>}
      renderItem={({ item }) => (
        <Pressable
          onPress={() => navigation.navigate('Detay', { province: item })}
          style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
        >
          <PlateBadge number={item.id} />
          <View style={styles.cardBody}>
            <Text style={styles.cardTitle}>{item.name}</Text>
            <Text style={styles.cardMeta}>
              {item.region.tr} · {formatNumber(item.population)} kişi
            </Text>
            <Bar value={item.population} max={maxPopulation} />
          </View>
          <FontAwesome5 name="chevron-right" size={13} color={colors.muted} />
        </Pressable>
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
    paddingBottom: 28,
  },
  hero: {
    backgroundColor: colors.ink,
    paddingHorizontal: 22,
    paddingTop: 14,
    paddingBottom: 50,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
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
    color: '#fff',
    fontFamily: fonts.serif,
    fontSize: 30,
    lineHeight: 38,
    marginTop: 8,
  },
  heroSub: {
    color: colors.fog,
    fontSize: 14,
    marginTop: 10,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    height: 52,
    marginHorizontal: 16,
    marginTop: -26,
    marginBottom: 16,
    paddingHorizontal: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.card,
    elevation: 4,
    shadowColor: colors.ink,
    shadowOpacity: 0.12,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: colors.text,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginHorizontal: 16,
    marginBottom: 10,
    padding: 14,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.card,
  },
  cardPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.99 }],
  },
  cardBody: {
    flex: 1,
    gap: 4,
  },
  cardTitle: {
    fontFamily: fonts.serif,
    fontSize: 19,
    fontWeight: '700',
    color: colors.text,
  },
  cardMeta: {
    fontSize: 13,
    color: colors.muted,
    marginBottom: 4,
  },
  empty: {
    padding: 32,
    textAlign: 'center',
    color: colors.muted,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    padding: 32,
    backgroundColor: colors.paper,
  },
  centerTitle: {
    fontFamily: fonts.serif,
    fontSize: 22,
    color: colors.text,
  },
  centerText: {
    textAlign: 'center',
    color: colors.muted,
  },
  retry: {
    marginTop: 8,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 999,
    backgroundColor: colors.amber,
  },
  retryText: {
    color: '#fff',
    fontWeight: '700',
  },
});
