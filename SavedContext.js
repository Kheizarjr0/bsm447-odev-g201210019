import { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'karadeniz-kaydedilen-iller';

// Ortak pano: kaydedilen iller hem Detay hem Kaydedilenler ekranında lazım
const SavedContext = createContext(null);

export function SavedProvider({ children }) {
  const [saved, setSaved] = useState([]);

  // Uygulama açılınca telefon hafızasındaki kayıtları oku
  useEffect(() => {
    async function load() {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored) setSaved(JSON.parse(stored));
      } catch {
        setSaved([]);
      }
    }
    load();
  }, []);

  // Kaydet ya da kaydedilenlerden çıkar, sonra hafızaya yaz
  async function toggleSaved(province) {
    const next = isSaved(province.id)
      ? saved.filter((il) => il.id !== province.id)
      : [...saved, province];
    setSaved(next);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }

  function isSaved(id) {
    return saved.some((il) => il.id === id);
  }

  return (
    <SavedContext.Provider value={{ saved, toggleSaved, isSaved }}>
      {children}
    </SavedContext.Provider>
  );
}

// Ekranlar panoya bu fonksiyonla ulaşır: const { saved } = useSaved();
export function useSaved() {
  return useContext(SavedContext);
}
