const API = 'https://api.turkiyeapi.dev/v1/provinces';

export async function fetchProvinces(signal) {
  const response = await fetch(API, { signal });
  if (!response.ok) throw new Error('İller alınamadı.');

  const { data } = await response.json();
  if (!Array.isArray(data)) throw new Error('İl listesi okunamadı.');

  return data.filter((il) => {
    const bolge = il.region?.tr?.trim();
    return bolge === 'Karadeniz' || bolge === 'Karadeniz Bölgesi';
  });
}
