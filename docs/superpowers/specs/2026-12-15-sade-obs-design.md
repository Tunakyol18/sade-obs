# Sade OBS — Tasarım

## Amaç
SENG 213 (HCI) projesi. THKÜ OBS'nin yeniden tasarımı. Son kullanıcı bir öğrenci: sade, az yazılı, bir bakışta anlaşılan, hızlı tepki veren; telefonda ve bilgisayarda rahat. Hoca ayrıca kitaptan (Rogers, Sharp & Preece, 6. baskı) anlaşılan kısımların sunulmasını istiyor.

Dayanak: `docs/mevcut-obs-analizi.md` (gerçek OBS'nin 15.12.2026 incelemesi).

## Hedefler
- Ana sayfa = "Bugün": bugünkü dersler, sıradaki sınav, devamsızlık uyarısı, son not.
- 46 menü → 5 sekme: Bugün · Program · Notlar · Sınavlar · Daha.
- Mobil önce; masaüstünde alt sekme çubuğu → sol menü.
- Durumlar kelimeyle ve nötr renkle; kırmızı yalnız gerçek risk (ör. devamsızlık limite yakın).
- Hata/boş durumlar insan diliyle ve ne yapılacağını söyler.
- Kitap bağlantıları ayrı "Tasarım Notları" sayfasında: ekran başına eski hali → yeni hali → ilke (bölüm no).

## Hedef dışı
- Gerçek OBS'ye bağlanma; veriler örnek (`data.js`).
- Gerçek kimlik doğrulama (giriş ekranı basit).

## Anti-hedefler
- Öğrenci ekranlarında kitap/İBE metni, süslü kartlar, her şeyi tek sayfaya yığmak.
- Yatay kaydırma, taşan başlık (mevcut OBS'nin mobil sorunu).

## Yaklaşımlar
- A. Mevcut Antigravity kodunu sadeleştir — hızlı ama karmaşık yapı kalır.
- **B. Sıfırdan sade vanilla HTML/CSS/JS, `data.js` verisi korunur — seçildi.** Kod küçük, her karar açıklanabilir.
- C. Framework (React vb.) — ders projesi için gereksiz kurulum.

## Ekranlar
- **Bugün:** selam + bildirim; bugünkü dersler (saat, kod, salon); sıradaki sınav (kalan gün); devamsızlık uyarısı (kullanılan/limit çubuğu, yalnız riskliyse); son açıklanan not.
- **Program:** mobilde gün sekmeleri, bugün seçili; masaüstünde haftalık tablo. Ders tıklanınca detay (hoca, salon).
- **Notlar:** ders başına tek satır, "Vize 70 · Final henüz yok"; tıklayınca ağırlıklar ve sınıf ortalaması.
- **Sınavlar:** tarihi belli olanlar yakından uzağa; açıklanmayanlar katlanmış "Henüz açıklanmadı (n)".
- **Daha:** Devamsızlık, Ders Kaydı, Akademik Takvim (yalnız öğrenci satırları), Harç, Belgeler, Profil, Görünüm (karanlık mod, yazı boyutu), Tasarım Notları.
- **Tasarım Notları:** ayrı sayfa; analizdeki her sorun için eski/yeni/ilke.

## Kısıtlar
- Tek klasör, statik dosyalar, internetsiz çalışabilmeli (font dahil sistem fontu tercih).
- Erişilebilirlik: klavye ile gezinme, yeterli kontrast, en az 44px dokunma hedefi.

## Yapanın kararına bırakılanlar
- Renk paleti, ikonlar, dosya bölünmesi, animasyonlar (kısa ve ölçülü olmak şartıyla).
- Eski dosyalar `eski/` klasörüne taşınır (silinmez).
