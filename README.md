# Pixel Climb v3.1 — Saf Arcade Parkur

Harici hiçbir görsel (`.png`, `.jpg`) veya ses (`.mp3`, `.wav`) dosyası kullanılmadan, %100 **HTML5 2D Canvas**, **Web Audio API** ve modüler **Vanilla JavaScript** ile geliştirilmiş dikey arcade parkur oyunu.

> 🎮 **Canlı Oyna:** [https://gorkemhc.github.io/pixel-climb/](https://www.google.com/search?q=https://gorkemhc.github.io/pixel-climb/)
> 📦 **Kaynak Kod:** [https://github.com/gorkemhc/pixel-climb](https://github.com/gorkemhc/pixel-climb)

---

## Kontroller

| Eylem | Bilgisayar (PC) | Mobil (Dokunmatik) |
| :--- | :--- | :--- |
| Sola / Sağa Hareket | `A / D` veya `◀ / ▶` | Ekran altı `◀ / ▶` tuşları |
| Zıpla / Çift Zıplama | `Space`, `W` veya `▲` | Ekran altı `▲` tuşu |
| Duraklat | `P` veya `ESC` | Üst bar **Duraklat** |
| Sesi Aç / Kapat | `M` | Üst bar **Ses** |
| Hızlı Yeniden Başlat | `R` *(Oyun Bitti ekranında)* | **Tekrar Oyna** butonu |

> Dokunmatik yön ve zıplama tuşları yalnızca gerçek mobil/dokunmatik cihazlarda otomatik olarak görünür; Ayarlar menüsünden istenirse her zaman açılıp kapatılabilir.

---

## Öne Çıkan Özellikler (v3.1)

### Görsel Atmosfer ve Game Feel
- **Çok Katmanlı Prosedürel Parallax (`js/world.js`):** Alt ufka sabitlenmiş iki derinlik katmanlı dağ silüetleri, zirve ışıkları, sis tabakası, yuvarlatılmış bulutlar, **aurora ışıkları** (Orman & Kar Zirvesi), **nebula** ve **kayan yıldızlar** (Harabeler & Uzay), parlama halkalı ateşböcekleri ve dengeli hilal ay / halkalı gezegen yerleşimi.
- **Prosedürel İkincil Animasyonlar (`js/player.js`):** Yatay hıza duyarlı gövde eğilmesi, squash & stretch esnemesi, 5 boğumlu dalgalanan atkı/pelerin ve bakış yönüne göre hareket eden gözler.
- **Hayalet İzi & Şok Dalgaları (`js/particles.js`):** Çift zıplama, yay sıçraması, jetpack ve Fever Mode sırasında karakter izleri; sandık ve düşman kırılmalarında halka şok dalgaları.
- **Hit-Stop & Ekran Sarsıntısı (`js/game.js`):** Vuruş ve kırılma anlarında kısa donma karesi ve Ayarlardan kapatılabilen sönümlü ekran sarsıntısı.
- **Büyük 16:9 Arayüz & CRT Filtresi (`css/style.css`):** Ekran boyutuna duyarlı geniş tuval, **Tam Ekran** modu, açılıp kapatılabilen retro CRT tarama çizgisi ve hasar/Fever çerçeve parlamaları.

### Oynanış ve Mekanikler
- **Sade ve Akıcı Parkur (`js/player.js`):** 7 kare **Coyote Time**, 7 kare **Jump Buffering** ve çift zıplama.
- **7 Platform Türü (`js/platforms.js`):** Normal, Hareketli, Kırılan, Buz, Yaylı, yatay itmeli **Konveyör Bant** ve periyodik görünür/kaybolur **Faz Platformu**.
- **5 Biyom & İlerleme Takibi (`js/config.js`, `js/game.js`):**
  - **Orman (0 – 500m):** Standart yerçekimi ve ateşböcekleri.
  - **Dağlar (500 – 1000m):** Oyuncuyu yatay savuran periyodik rüzgar akımları.
  - **Kar Zirvesi (1000 – 1500m):** Kaygan buz platformlar ve düşen buz sarkıtları.
  - **Antik Harabeler (1500 – 2000m):** Faz platformları ve yukarı ışınlayan antik portallar.
  - **Gökyüzü & Uzay (2000m+):** Düşük yerçekimi (`0.68x`) ve konveyör platformlar.
- **Düşmanlar & 500m Biyom Muhafızı Boss (`js/enemies.js`):** Mor Kuş, Yeşil Slime, oyuncuya kilitlenen Atılgan Yarasa, zıplayarak kaçınılan Dikenli Kabuklu ve her 500m'de güçlenerek gelen, atış öncesi sarı uyarıyla haber veren **Biyom Muhafızı Boss** (yenildiğinde ekstra altın + ücretsiz kalkan verir).
- **Kombo Barı & 3x Fever Mode:** Kesintisiz 10 platform çıkıldığında aktif olur; puanlar üçe katlanır, çerçeve parlar ve müzik hızlanır.
- **Rekor Çizgisi & Güçlendirici Barları:** Oyun içinde önceki rekorunu gösteren altın **REKOR** çizgisi, biyom ilerleme çubuğu ve aktif **Jetpack / Mıknatıs** süre göstergeleri.
- **Kahraman Mağazası & Canlı Önizleme (`js/cosmetics.js`, `js/shop.js`):** Kuşanılan ekipmanları anlık gösteren önizleme penceresi ve oynanışı etkileyen pasif yetenekler (ekstra zıplama, yay gücü, rüzgar direnci, buz tutuşu, altın mıknatıs menzili vb.).
- **Dinamik Web Audio Motoru (`js/audio.js`):** Komboyla yükselen ses perdeleri, biyoma göre değişen melodi ve bas katmanı.

---

## Proje Yapısı

```text
pixel-climb/
├── index.html
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   ├── config.js        # Oyun sabitleri ve biyom tanımları
│   ├── cosmetics.js     # Mağaza eşyaları ve pasif yetenekler
│   ├── storage.js       # Güvenli localStorage kayıt yönetimi
│   ├── audio.js         # Prosedürel Web Audio sentezleyici
│   ├── icons.js         # Piksel ikon çizici
│   ├── particles.js     # Parçacık, iz, şok dalgası ve uçan metin
│   ├── shop.js          # Mağaza arayüzü ve canlı önizleme
│   ├── collectibles.js  # Altın, mücevher, güçlendirici, sandık ve portal
│   ├── platforms.js     # 7 platform türü
│   ├── enemies.js       # Düşmanlar ve Biyom Muhafızı Boss
│   ├── player.js        # Oyuncu fiziği ve çizimi
│   ├── world.js         # Parallax arka plan ve rekor çizgisi
│   ├── game.js          # Ana oyun döngüsü, çarpışma ve HUD
│   └── main.js          # Başlatma noktası
├── tests/
│   └── smoke-test.js    # Fizik, biyom, boss ve simülasyon testi
└── README.md
```

---

## Yerel Çalıştırma ve Test

Oyunu çalıştırmak için `index.html` dosyasını herhangi bir modern tarayıcıda açabilir veya yerel bir sunucu başlatabilirsin.

Temel doğrulama testini çalıştırmak için:

```bash
node tests/smoke-test.js
```

## GitHub Pages İle Yayınlama

1. GitHub reposunda **Settings → Pages** bölümüne gir.
2. **Source** olarak `Deploy from a branch`, dal olarak `main` ve klasör olarak `/ (root)` seç.
3. **Save** dedikten birkaç dakika sonra oyun [https://gorkemhc.github.io/pixel-climb/](https://www.google.com/search?q=https://gorkemhc.github.io/pixel-climb/) adresinde yayında olur.
