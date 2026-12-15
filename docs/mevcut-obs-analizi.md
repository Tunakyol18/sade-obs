# Mevcut THKÜ OBS — Kullanılabilirlik Analizi

İnceleme tarihi: 15.12.2026 · Masaüstü + mobil (375px) · Kaynak: Rogers, Sharp & Preece, *Interaction Design* (6. baskı)

## Genel yapı
- 6 ana menü altında **46 alt sayfa**. Başlıklar ("Genel İşlemler", "Ders ve Dönem İşlemleri") içeriği anlatmıyor.
- "Sınav Takvimi" Genel İşlemler'de, "Not Listesi" Ders ve Dönem İşlemleri'nde — sık kullanılanlar farklı menülere dağılmış.
- Ana sayfa: 3 bilgi kutusu, gerisi boş. Bugünkü ders / yaklaşan sınav / son not yok.

## Ekran ekran bulgular

| Ekran | Sorun | Kitaptaki ilke |
|---|---|---|
| Giriş | 5 dk geri sayım baskı yaratıyor | Kullanıcı kontrolü (Nielsen #3), 6. bölüm duygular |
| Ana sayfa | Uyarı metninin başı menü altında kalıyor, "2.Sınıf" taşıyor | Görünürlük (1.9.3) |
| Ana sayfa | Duyuru ikonunda kırmızı "0" rozeti | Geri bildirim / gereksiz alarm |
| Menü | Belirsiz grup adları, 46 seçenek | Hatırlama yerine tanıma (Nielsen #6), menü tasarımı (7.2) |
| Not Listesi | Her derste kırmızı "Sonuçlandırılmadı" — hata gibi görünüyor | Sistem–gerçek dünya uyumu (Nielsen #2) |
| Not Listesi | Anlamı açıklamak için altta uzun açıklama kutusu gerekiyor | Kendini açıklayan tasarım; yardım ihtiyacı = tasarım sorunu |
| Not Listesi | Vize ağırlıkları yok, "ne kadar almam lazım" hesaplanamıyor | Bilişsel yükü aktarma (4.3 external cognition) |
| Ders Programı | Masaüstünde 5 gün × 8 satır yoğun tablo, küçük yazı | Estetik ve sade tasarım (Nielsen #8) |
| Ders Programı (mobil) | Gün kartlarına dönüşüyor (iyi), ama üst bar taşıyor, isim/düğmeler kesik | Mobil arayüz (7.2) |
| Sınav Takvimi | 15 satırın çoğu "(Açıklanmadı)"; mazeret satırları normal sınavlarla karışık | Sinyal/gürültü, ilgili bilgiyi öne çıkarma |
| Sınav Takvimi | Salon bilgisi boş, yerine anlamsız ⚠ ikonları | Görünürlük, tutarlılık (Nielsen #4) |
| Devamsızlık | "(Teorik:6) (Uygulama:0)" — limit gösterilmiyor; kaç hakkım kaldı belli değil | Görünürlük, hata önleme (Nielsen #5) |
| Devamsızlık | "Yoklama Girişi Yapılmamış" ile 0 devamsızlık ayırt edilemiyor | Sistem durumunun görünürlüğü (Nielsen #1) |
| Ders Ekle/Bırak | Teknik hata kodu: "HATA:MCX-2560819 … :EXC:" | Hatalardan kurtarma (Nielsen #9) |
| Belge Talebi | Menüde var ama "modül kapalı" — ne zaman açılacağı yok | Kısıtlamalar menüde gösterilmeli (1.9.3 constraints) |
| Akademik Takvim | 30+ satırlık düz liste, öğrenciyle ilgisiz satırlar (öğretim elemanı girişleri), bozuk karakterler ("Ã–ÄŸrenci") | Bilgi mimarisi, tutarlılık |
| Harç | Muhasebe ekstresi formatı, "0,01" bakiyeler, saat "00:00:00" | Kullanıcının dili (Nielsen #2) |

## İyi olanlar (korunacak)
- Güvenlik kodu seslendirme seçeneği (erişilebilirlik, 1.8)
- Ders programının mobilde güne göre listelenmesi
- Not Listesi'nde ders bazlı "İstatistik" düğmesi

## Yeni tasarım için çıkarım
1. Ana sayfa = **bugün**: bugünkü dersler, en yakın sınav, son açıklanan not, devamsızlık uyarısı.
2. Menü 46 → ~6 açık adlı sekme: Bugün · Program · Notlar · Sınavlar · Devamsızlık · Diğer.
3. Durumlar kelime + nötr renk ("Henüz açıklanmadı", gri) — kırmızı sadece gerçek risk için.
4. Devamsızlık: "6 / 12 hak kullanıldı" çubuğu.
5. Hata mesajları insan diliyle + ne yapılacağı.
6. Mobil önce: alt sekme çubuğu, taşma yok.
