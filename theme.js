import { Platform } from 'react-native';

// Renkler: Karadeniz'in gece denizi, sis ve demli çay rengi
export const colors = {
  ink: '#0F2C33', // gece denizi: başlıklar ve üst alanlar
  sea: '#1D5C63', // deniz yeşili: ilçe çubukları
  amber: '#B8602A', // demli çay: vurgu rengi
  amberSoft: '#F7E7D9', // açık çay: vurgulu kutu zemini
  paper: '#F4F1EA', // sis: ekran zemini
  card: '#FFFFFF', // kartlar
  line: '#E4DED2', // ince çizgiler
  text: '#16262A', // ana yazı
  muted: '#6E7D7B', // ikincil yazı
  fog: '#B9CCC8', // koyu zemin üstündeki soluk yazı
  plateBlue: '#1F4FA3', // plakadaki mavi şerit
};

// Başlıklar için tırnaklı (serif) yazı tipi: Android'de "serif", iPhone'da "Georgia"
export const fonts = {
  serif: Platform.select({ ios: 'Georgia', default: 'serif' }),
};
