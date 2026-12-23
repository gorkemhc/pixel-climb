# Pixel Climb v2.0 — Vibe Coding Edition

Harici hiçbir görsel (`.png`, `.jpg`) veya ses (`.mp3`, `.wav`) dosyası kullanılmadan, %100 **HTML5 2D Canvas**, **Web Audio API** ve modüler **Vanilla JavaScript** ile geliştirilmiş dikey arcade parkur oyunu.
> 🎮 **Canlı Oyna:** [Pixel Climb](https://gorkemhc.github.io/pixel-climb/)>
## v2.0 İle Eklenen Grafiksel ve Mekaniksel Geliştirmeler

### 1. Grafiksel Geliştirmeler ("Game Feel" & Görsel Cilalama)
- **3 Katmanlı Prosedürel Parallax (`js/world.js`):** Kamera yüksekliğine (`camY`) bağlı olarak `0.15x`, `0.35x` ve `0.60x` hızlarında akan uzak dağlar, biyom silüetleri (çam ağaçları, antik sütunlar, halkalı gezegen) ve ön plan atmosfer parçacıkları (ateşböcekleri, rüzgar çizgileri, kar taneleri).
- **Prosedürel İkincil Animasyonlar (`js/player.js`):** Yatay hıza (`vx`) duyarlı gövde eğilmesi (`ctx.rotate`), 5 boğumlu dalgalanan prosedürel atkı/pelerin (Verlet zinciri) ve bakış yönüne duyarlı gözler.
- **Hayalet İzi / Afterimage (`js/particles.js`):** Çift zıplama, yay sıçraması, Air Dash, Ground Pound ve Fever Mode sırasında karakterin son pozisyonlarını azalan opaklıkla bırakan iz sistemi.
- **Hit-Stop & Mikro Kamera Sarsıntısı (`js/game.js`):** Sandık kırıldığında, düşman ezildiğinde veya Ground Pound ile yere çarpıldığında 3 karelik anlık vuruş donması (`hitStopTimer`) ve sönümlü ekran sarsıntısı (`shakeIntensity`).
- **Retro CRT & Scanline Katmanı (`css/style.css`):** Ayarlardan açılıp kapatılabilen tarama çizgisi, köşe karartması (vignette) ve hasar anında kırmızı kenar parlaması.

### 2. Mekaniksel Geliştirmeler (Parkur Derinliği)
- **Coyote Time (6 Frame) & Jump Buffering (6 Frame) (`js/player.js`):** Platform kenarından düştükten hemen sonra veya yere değmeden saliseler önce basılan zıplamaları affeden akıcı kontrol sistemi.
- **Air Dash (`Shift / K / X`) & Ground Pound (`S / Aşağı Ok`) (`js/player.js`):** Havada yerçekimini sıfırlayarak yatay atılma ve hızla aşağı dalış yaparak sandıkları/dikenli düşmanları kırma mekaniği.
- **7 Platform Türü (`js/platforms.js`):** Normal, Hareketli, Kırılan, Buz ve Yaylı platformlara ek olarak oyuncuyu yatay iten **Konveyör Bant (`PLAT_CONVEYOR`)** ve periyodik olarak görünmez olan **Faz / Hayalet Platform (`PLAT_PHASE`)**.
- **5 Canlı Biyom & Çevresel Doğa Olayları (`js/config.js`, `js/world.js`):**
  - **Orman (0 - 500m):** Standart yerçekimi ve ateşböcekleri.
  - **Dağlar (500 - 1000m):** Oyuncuyu yatay savuran periyodik rüzgar akımları.
  - **Kar Zirvesi (1000 - 1500m):** Kaygan buz platformlar ve yukarıdan düşen buz sarkıtları.
  - **Antik Harabeler (1500 - 2000m):** Faz platformları, neon parlama ve oyuncuyu yukarı ışınlayan **Antik Portallar**.
  - **Gökyüzü & Uzay (2000m+):** Düşük yerçekimi (`0.68x`) ve konveyör asteroitler.
- **Yeni Düşmanlar ve 500m Biyom Muhafızı Mini-Boss (`js/enemies.js`):** Mor Kuş ve Yeşil Slime'a ek olarak oyuncuya kilitlenen **Atılgan Yarasa**, sadece Ground Pound/Dash ile kırılabilen **Dikenli Kabuklu** ve her 500 metrede bir beliren 3 can barlı **Biyom Muhafızı Mini-Boss**.
- **Kombo Zamanlayıcı Barı & 3x Fever Mode (`js/game.js`):** Kesintisiz 10 platform çıkıldığında aktif olan Alev Modu.
- **RPG-Lite Pasif Yetenekli Mağaza (`js/cosmetics.js`, `js/shop.js`):** Her şapka, kıyafet ve ayakkabıya özel pasif oynanış avantajları.
- **Dinamik Web Audio Sentezleyici (`js/audio.js`):** Kombo yükseldikçe incelen ses perdesi (rising pitch) ve biyoma göre değişen arka plan müziği.
