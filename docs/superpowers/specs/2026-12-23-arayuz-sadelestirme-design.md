# Arayüz Sadeleştirme — Tasarım

## Amaç
Site "yapay zekâ şablonu" gibi görünüyor. Sebep: anlamsız pastel renkler, kutu içinde kutu, tekrar eden bilgi, dağınık boşluk ve hizalama. Hedef: rengi ve kutuyu azaltıp öğrencinin baktığı bilgiyi öne çıkarmak.

## Kararlar (onaylanan)
- **Renk:** lacivert, tek mavi, gri. Turuncu/kırmızı yalnız uyarıda, yeşil yalnız durum ve lab bilgisinde.
- **Üst alan:** 4 renkli kart kalkar; selamın altında tek satır: `AGNO 2,64 · 6 ders`. Fotoğraf kalır, uçak görünür.
- **Ana Sayfa sırası:** bugünkü dersler; sıradaki sınav ve devamsızlık (masaüstünde yan yana); hızlı işlemler; duyurular ve danışman.
- **Hızlı işlemler:** yalnız Ders Kayıt, Takvim, Harç; düz satır.
- **Diğer sayfalar:** boşluk ve köşeler eşit, tabloda zebra yerine ince çizgi.
- **Hatalar:** ☰ ikonu hizası, şimdiki dersin girintisi, sınav satır aralıkları, kapalı kutuların yüksekliği, Notlar üst satırının dağınıklığı.

## Yapanın kararları (düzeltilebilir)
- Bugünkü derslerde anlamsız mavi nokta yerine solda başlangıç saati; geçen dersin adı gri.
- Avatar geçişsiz düz mavi. Anket sayısı mavi. Zildeki kırmızı sayı kalır (alışılmış bildirim işareti).
- Köşeler: kart 10px, düğme ve alan 8px.
- Fotoğraf 494×186; masaüstünde büyütülmez, sağda doğal oranıyla durur.

## Hedef dışı
Yeni özellik, menü yapısı, veri, yazı tipi, yeni görsel, sunum dosyaları.

## Anti-hedefler
Bilgi kaybı, 44px altı dokunma hedefi, yatay kaydırma, karanlık modda okunmaz yazı.

## Yaklaşımlar
- A. Yalnız renkleri kısmak: kolay, ama kutu kalabalığı kalır.
- **B. Rengi ve kutuyu azaltmak, Ana Sayfa'yı yeniden sıralamak — seçildi.**
- C. Baştan tasarım: gereksiz, iç sayfaların temeli sağlam.
