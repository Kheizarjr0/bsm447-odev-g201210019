# Karadeniz Rehberi

BSM447 Mobil Uygulama Geliştirme · Dönem Ödevi · 2026–2027 Güz

| | |
|---|---|
| **Öğrenci** | Mahir Kezer |
| **Öğrenci no** | G201210019 |
| **Konu ve varyant** | K14 · Türkiye İlleri — b · Karadeniz Bölgesi |
| **Ek kural** | 1 · Aşağı çekince yenileme |
| **Kalıcı veri yöntemi** | AsyncStorage (`@react-native-async-storage/async-storage`) |
| **Veri kaynağı** | https://api.turkiyeapi.dev/v1/provinces (uygulama çalışırken çekilir, `region.tr` ile Karadeniz süzülür) |
| **APK** | [APK’yı indir (Expo)](https://expo.dev/accounts/kheizar/projects/karadeniz-il-rehberi/builds/1c973707-ec6e-47de-9807-6d1a8e772890) |
| **Ekran kaydı (≤ 1 dk)** | [Videoyu izle (YouTube)](https://youtube.com/shorts/TVhhC88_0dw) |

## 📦 APK ve 🎬 ekran kaydı

- **APK indirme bağlantısı:** [https://expo.dev/accounts/kheizar/projects/karadeniz-il-rehberi/builds/1c973707-ec6e-47de-9807-6d1a8e772890](https://expo.dev/accounts/kheizar/projects/karadeniz-il-rehberi/builds/1c973707-ec6e-47de-9807-6d1a8e772890)
- **Ekran kaydı (üç ekran, 1 dakikadan kısa):** [https://youtube.com/shorts/TVhhC88_0dw](https://youtube.com/shorts/TVhhC88_0dw)

## Ekran görüntüleri

| Liste | Detay | Kaydedilenler |
|---|---|---|
| <img src="screenshots/liste.jpg" width="240"> | <img src="screenshots/detay.jpg" width="240"> | <img src="screenshots/kaydedilenler.jpg" width="240"> |

Hamburger menü (Drawer): <br>
<img src="screenshots/menu.jpg" width="240">

## Ne yapıyor?

- **Liste:** Karadeniz'in 18 ilini `fetch` + `useEffect` ile çeker, `FlatList` ile listeler. Arama kutusu büyük/küçük harfe duyarsız süzer (`toLocaleLowerCase('tr-TR')`). Liste aşağı çekilince veri yeniden çekilir (ek kural 1). Her ilin yanında plaka kodu ve bölgedeki en kalabalık ile göre nüfus çubuğu var.
- **Detay:** İl, `route.params` ile gelir. Nüfus, yüzölçümü, rakım, kıyı / büyükşehir bilgisi; **nüfus yoğunluğu** (nüfus ÷ alan, kişi/km²) hesaplanır; ilçeler nüfusa göre sıralı listelenir. "Kaydet / Kaydedilenlerden çıkar" düğmesi buradadır.
- **Kaydedilenler:** Kaydedilen iller AsyncStorage'a yazılır; uygulama kapatılıp açılınca yerinde durur.
- **Navigasyon:** Liste ve Kaydedilenler alt sekmelerde (Bottom Tab); Detay, Stack ile bunların üstünde açılır. Sol üstteki ☰ menü (Drawer) ile Keşfet ve Hakkında ekranları.

## Proje yapısı

```
App.js              Navigasyon: Stack + Drawer + Bottom Tab
theme.js            Renkler ve yazı tipi
ui.js               Plaka rozeti, oran çubuğu, sayı biçimleme
provinces.js        API'den veri çekme ve Karadeniz süzgeci
SavedContext.js     Kaydet / çıkar + AsyncStorage
screens/            ListScreen, DetailScreen, SavedScreen, AboutScreen
```

## Çalıştırma

```
npm install
npx expo start
```

Expo SDK 57 · React Native · React Navigation 7
