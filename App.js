import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Alert, Button, FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { fetchProvinces } from './provinces';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { FontAwesome5 } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
const SavedContext = createContext(null);
const STORAGE_KEY = 'karadeniz-kaydedilen-iller';

function ProvincesScreen({ navigation }) {
  const [provinces, setProvinces] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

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

  async function refresh() {
    setRefreshing(true);
    try {
      const items = await fetchProvinces();
      setProvinces(items);
    } catch {
      Alert.alert('Yenilenemedi', 'İnternet bağlantını kontrol et.');
    } finally {
      setRefreshing(false);
    }
  }

  if (loading) return <ActivityIndicator style={styles.center} accessibilityLabel="İller yükleniyor" />;
  if (error) return <View style={styles.center}><Text>İller alınamadı. İnternet bağlantını kontrol et.</Text></View>;

  const search = query.trim().toLocaleLowerCase('tr-TR');
  const results = provinces.filter((il) => il.name.toLocaleLowerCase('tr-TR').includes(search));

  return (
    <FlatList
      data={results}
      keyboardShouldPersistTaps="handled"
      refreshing={refreshing}
      onRefresh={refresh}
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

function formatMeasure(value, unit) {
  if (!Number.isFinite(value)) return 'Bilinmiyor';
  return value.toLocaleString('tr-TR', { maximumFractionDigits: 1 }) + ' ' + unit;
}

function yesNo(value) {
  if (value == null) return 'Bilinmiyor';
  return value ? 'Evet' : 'Hayır';
}

function DetailScreen({ route }) {
  const { province } = route.params;
  const { savedProvinces, ready, saving, toggleSaved } = useContext(SavedContext);
  const saved = savedProvinces.some((il) => il.id === province.id);
  const area = province.area?.value ?? province.area;
  const altitude = province.altitude?.value ?? province.altitude;
  const density = area > 0 && Number.isFinite(province.population) ? province.population / area : null;
  const districts = [...(province.districts ?? [])].sort(
    (a, b) => (b.population ?? -1) - (a.population ?? -1)
  );

  return (
    <FlatList
      contentContainerStyle={styles.list}
      data={districts}
      keyExtractor={(district) => String(district.id)}
      ListHeaderComponent={
        <View style={styles.row}>
          <Text style={styles.title}>{province.name}</Text>
          <Text>{province.region.tr}</Text>
          <Text>Nüfus: {formatMeasure(province.population, 'kişi')}</Text>
          <Text>Yüzölçümü: {formatMeasure(area, 'km²')}</Text>
          <Text>Nüfus yoğunluğu: {formatMeasure(density, 'kişi/km²')}</Text>
          <Text>Rakım: {formatMeasure(altitude, 'm')}</Text>
          <Text>Denize kıyısı var mı? {yesNo(province.isCoastal)}</Text>
          <Text>Büyükşehir mi? {yesNo(province.isMetropolitan)}</Text>
          <Button
            title={saved ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
            disabled={!ready || saving}
            onPress={() => toggleSaved(province)}
            color="#0A5B49"
          />
          <Text style={styles.sectionTitle}>Nüfusa göre ilçeler</Text>
        </View>
      }
      ListEmptyComponent={<Text>İlçe bilgisi bulunamadı.</Text>}
      renderItem={({ item }) => (
        <View style={styles.row}>
          <Text>{item.name}</Text>
          <Text>{formatMeasure(item.population, 'kişi')}</Text>
        </View>
      )}
    />
  );
}

function SavedScreen({ navigation }) {
  const { savedProvinces, ready, storageError, loadSaved } = useContext(SavedContext);
  if (storageError) {
    return (
      <View style={styles.center}>
        <Text>Kaydedilen iller okunamadı.</Text>
        <Button title="Tekrar dene" onPress={loadSaved} />
      </View>
    );
  }
  if (!ready) return <ActivityIndicator style={styles.center} accessibilityLabel="Kayıtlar yükleniyor" />;
  return (
    <FlatList
      data={savedProvinces}
      contentContainerStyle={styles.list}
      keyExtractor={(il) => String(il.id)}
      ListEmptyComponent={<Text>Henüz kaydedilen il yok.</Text>}
      renderItem={({ item }) => (
        <Pressable
          style={styles.row}
          accessibilityRole="button"
          onPress={() => navigation.navigate('Detay', { province: item })}
        >
          <Text style={styles.title}>{item.name}</Text>
          <Text>{item.region.tr}</Text>
        </Pressable>
      )}
    />
  );
}

function Tabs() {
  return (
    <Tab.Navigator screenOptions={{ tabBarActiveTintColor: '#0A5B49' }}>
      <Tab.Screen
        name="Liste"
        component={ProvincesScreen}
        options={{
          tabBarIcon: ({ color, size }) => <FontAwesome5 name="list" color={color} size={size} />,
        }}
      />
      <Tab.Screen
        name="Kaydedilenler"
        component={SavedScreen}
        options={{
          tabBarIcon: ({ color, size }) => <FontAwesome5 name="bookmark" color={color} size={size} />,
        }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  const [savedProvinces, setSavedProvinces] = useState([]);
  const [ready, setReady] = useState(false);
  const [saving, setSaving] = useState(false);
  const [storageError, setStorageError] = useState(false);
  const writing = useRef(false);

  async function loadSaved() {
    setStorageError(false);
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      const items = stored ? JSON.parse(stored) : [];
      if (!Array.isArray(items) || items.some((il) => il?.id == null || typeof il.name !== 'string' || typeof il.region?.tr !== 'string')) {
        throw new Error('Geçersiz il kaydı');
      }
      setSavedProvinces(items);
      setReady(true);
    } catch {
      setStorageError(true);
    }
  }

  useEffect(() => {
    loadSaved();
  }, []);

  async function toggleSaved(province) {
    if (!ready || writing.current) return;
    writing.current = true;
    setSaving(true);
    const next = savedProvinces.some((il) => il.id === province.id)
      ? savedProvinces.filter((il) => il.id !== province.id)
      : [...savedProvinces, province];
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setSavedProvinces(next);
    } catch {
      Alert.alert('Kayıt güncellenemedi', 'Lütfen tekrar dene.');
    } finally {
      writing.current = false;
      setSaving(false);
    }
  }

  return (
    <SafeAreaProvider>
      <SavedContext.Provider value={{ savedProvinces, ready, saving, storageError, loadSaved, toggleSaved }}>
        <NavigationContainer>
          <Stack.Navigator>
            <Stack.Screen name="Ana" component={Tabs} options={{ headerShown: false }} />
            <Stack.Screen name="Detay" component={DetailScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </SavedContext.Provider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  list: { padding: 16, gap: 10 },
  search: { padding: 12, borderWidth: 1, borderColor: '#8BADA2', borderRadius: 10 },
  row: { backgroundColor: 'white', borderRadius: 12, padding: 16, gap: 4 },
  title: { color: '#153B31', fontSize: 20, fontWeight: '700' },
  sectionTitle: { marginTop: 12, fontSize: 17, fontWeight: '600' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16 },
});
