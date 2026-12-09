import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { fetchProvinces } from './provinces';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function ProvincesScreen({ navigation }) {
  const [provinces, setProvinces] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const request = new AbortController();
    async function load() {
      try {
        const items = await fetchProvinces(request.signal);
        if (!request.signal.aborted) setProvinces(items);
      } catch {
        if (!request.signal.aborted) setError(true);
      } finally {
        if (!request.signal.aborted) setLoading(false);
      }
    }
    load();
    return () => request.abort();
  }, []);

  if (loading) return <ActivityIndicator style={styles.center} accessibilityLabel="İller yükleniyor" />;
  if (error) return <View style={styles.center}><Text>İller alınamadı. İnternet bağlantını kontrol et.</Text></View>;

  const search = query.trim().toLocaleLowerCase('tr-TR');
  const results = provinces.filter((il) => il.name.toLocaleLowerCase('tr-TR').includes(search));

  return (
    <FlatList
      data={results}
      keyboardShouldPersistTaps="handled"
      ListHeaderComponent={
        <TextInput
          accessibilityLabel="İl ara"
          placeholder="İl ara"
          value={query}
          onChangeText={setQuery}
          autoCorrect={false}
          style={styles.search}
        />
      }
      keyExtractor={(il) => String(il.id)}
      contentContainerStyle={styles.list}
      ListEmptyComponent={<Text>{search ? 'Sonuç bulunamadı.' : 'Karadeniz il kaydı bulunamadı.'}</Text>}
      renderItem={({ item }) => (
        <Pressable
          accessibilityRole="button"
          style={styles.row}
          onPress={() => navigation.navigate('Detay', { province: item })}
        >
          <Text style={styles.title}>{item.name}</Text>
          <Text>{item.region.tr} · {item.population?.toLocaleString('tr-TR')} kişi</Text>
        </Pressable>
      )}
    />
  );
}

function DetailScreen({ route }) {
  const { province } = route.params;
  return (
    <View style={styles.list}>
      <Text style={styles.title}>{province.name}</Text>
      <Text>{province.region.tr}</Text>
    </View>
  );
}

function SavedScreen() {
  return <View style={styles.center}><Text>Henüz kaydedilen il yok.</Text></View>;
}

function Tabs() {
  return (
    <Tab.Navigator screenOptions={{ tabBarActiveTintColor: '#0A5B49' }}>
      <Tab.Screen name="Liste" component={ProvincesScreen} />
      <Tab.Screen name="Kaydedilenler" component={SavedScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="Ana" component={Tabs} options={{ headerShown: false }} />
          <Stack.Screen name="Detay" component={DetailScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  list: { padding: 16, gap: 10 },
  search: { padding: 12, borderWidth: 1, borderColor: '#8BADA2', borderRadius: 10 },
  row: { backgroundColor: 'white', borderRadius: 12, padding: 16, gap: 4 },
  title: { color: '#153B31', fontSize: 20, fontWeight: '700' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16 },
});
