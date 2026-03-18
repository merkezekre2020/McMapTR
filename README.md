# McMapTR

McMapTR, Turkiye'deki McDonald's subelerini interaktif bir harita uzerinde gosteren React + Leaflet tabanli bir web uygulamasidir. Subeler kumelendirilir, ayrintilar pop-up icinde gosterilir ve uygulama mobilde de uyumlu calisir.

## Ozellikler

- Turkiye geneli restoran haritasi
- Yakin konumlarin otomatik kumeleme ile gosterimi
- Sube detaylari icin pop-up gorunumu
- Il, konum ve calisma saati ozeti
- Mobil uyumlu arayuz
- Yerel JSON veri kaynagi veya istege bagli uzak API destegi

## Teknoloji Yigini

- React 19
- TypeScript
- Vite
- Leaflet
- react-leaflet
- leaflet.markercluster

## Kurulum

Proje kok dizininde:

```bash
npm install
```

## Calistirma

Gelistirme sunucusunu baslatmak icin:

```bash
npm run dev
```

Uygulama varsayilan olarak Vite gelistirme adresinde acilir.

Uretim derlemesi almak icin:

```bash
npm run build
```

Derlenmis surumu yerel olarak onizlemek icin:

```bash
npm run preview
```

Tip denetimi calistirmak icin:

```bash
npm run typecheck
```

## Veri Kaynagi

Uygulama varsayilan olarak yerel veri dosyasini kullanir:

- `src/data/restaurants.json`

Bu dosya, `scripts/sync-restaurants.mjs` ile McDonald's Turkiye magaza endpoint'inden uretilir.

Veriyi yeniden olusturmak icin:

```bash
npm run sync:data
```

## Uzak Veri Kullanimi

Isterseniz uygulamayi uzak bir veri kaynagina yonlendirebilirsiniz:

- `VITE_RESTAURANT_SOURCE=remote`
- `VITE_RESTAURANT_API_URL=https://...`

Bu durumda uygulama JSON verisini yerel dosya yerine belirtilen API'den ceker.

## Dagitim

Proje GitHub Pages icin yapilandirilmistir. `main` dalina yapilan push'lar `.github/workflows/deploy-pages.yml` uzerinden otomatik olarak yayinlanir.

Vite yapilandirmasinda `base: './'` kullanildigi icin proje goreli yollarla derlenir ve GitHub Pages uzerinde sorunsuz acilir.

## Proje Yapisi

```text
src/
  components/   # Harita, kumeleme ve durum bilesenleri
  data/         # Yerel restoran verisi
  hooks/        # Veri yukleme mantigi
  services/     # Veri kaynagi soyutlamasi
  styles/       # Global stiller
  types/        # TypeScript tipleri
scripts/        # Veri senkronizasyon scripti
```

## Lisans

Bu proje `LICENSE` dosyasinda belirtilen lisans ile dagitilir.
