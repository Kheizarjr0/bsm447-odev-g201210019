// Konu kartı K14 · varyant b: bütün iller bu adresten gelir, Karadeniz'i kodda süzeriz
const API_URL = 'https://api.turkiyeapi.dev/v1/provinces';
export const REGION = 'Karadeniz';

export async function fetchProvinces() {
  const response = await fetch(API_URL); // 1) İsteği at
  if (!response.ok) throw new Error('İller alınamadı'); // 2) Sunucu hata verdiyse dur
  const json = await response.json(); // 3) Cevabı JSON'a çevir
  return json.data.filter((il) => il.region.tr === REGION); // 4) Sadece bölgemizdeki iller
}
