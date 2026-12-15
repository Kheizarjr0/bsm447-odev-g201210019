import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';
import { useSaved } from '../SavedContext';
import { colors, fonts } from '../theme';
import { PlateBadge, formatNumber } from '../ui';

export default function SavedScreen({ navigation }) {
  // Kaydedilen iller ortak panodan (SavedContext) gelir
  const { saved } = useSaved();

  return (
    <FlatList
      style={styles.screen}
      contentContainerStyle={styles.content}
      data={saved}
      keyExtractor={(il) => String(il.id)}
      ListHeaderComponent={
        <View style={styles.hero}>
          <View style={styles.dash} />
          <Text style={styles.eyebrow}>LİSTEM</Text>
          <Text style={styles.heroTitle}>Kaydedilenler</Text>
          <Text style={styles.heroSub}>{saved.length} il kayıtlı · uygulama kapansa da burada</Text>
        </View>
      }
      ListEmptyComponent={
        <View style={styles.empty}>
          <FontAwesome5 name="bookmark" size={34} color={colors.fog} />
          <Text style={styles.emptyTitle}>Henüz kayıt yok</Text>
          <Text style={styles.emptyText}>Bir ili açıp “Kaydet”e dokunduğunda burada görünecek.</Text>
        </View>
      }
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
          </View>
          <FontAwesome5 name="bookmark" solid size={14} color={colors.amber} />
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
    marginBottom: 16,
    paddingHorizontal: 22,
    paddingTop: 14,
    paddingBottom: 28,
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
    gap: 2,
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
  },
  empty: {
    alignItems: 'center',
    gap: 10,
    paddingTop: 64,
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontFamily: fonts.serif,
    fontSize: 22,
    color: colors.text,
  },
  emptyText: {
    textAlign: 'center',
    color: colors.muted,
  },
});
