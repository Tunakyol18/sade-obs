# Arayüz Sadeleştirme Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ana Sayfa'yı ve ortak stilleri tek mavi + gri, az kutulu, hizalı hale getirmek.

**Architecture:** Ana Sayfa işaretlemesi `js/app.js` içindeki `VIEWS.bugun()`'dan gelir; stiller tek dosyada, `css/style.css`. Eski kurallar üzerine yazılmaz, silinir.

**Tech Stack:** Vanilla HTML/CSS/JS, `node --test`.

**Spec:** `docs/superpowers/specs/2026-12-23-arayuz-sadelestirme-design.md`

## Global Constraints
- Yeni bağımlılık ve yeni görsel yok; sistem yazı tipi kalır.
- Turuncu/kırmızı yalnız uyarıda (zil sayısı hariç), yeşil yalnız durum ve labda.
- Dokunma hedefi en az 44px; 390px ve 1366px genişlikte yatay kaydırma yok.
- Yeni metin 5 dilde: TR, EN, DE, AZ, RU.
- `docs/*.pptx` commit edilmez.

## Review Focus
- Riskli devamsızlık yoksa sınav kartı tam genişlikte, yanında boşluk yok (Task 1).
- Hafta sonu ders yoksa boş durum metni düzgün görünür (Task 1).
- Uzun Almanca/Rusça metin 390px'te taşmaz (Task 3).
- Karanlık modda fotoğraf üstü yazı ve tablo çizgileri okunur (Task 3).
- A+ yazı boyutunda ders satırı ve tablolar bozulmaz (Task 3).

---

### Task 1: Ana Sayfa

**Files:** Modify `js/app.js` (`VIEWS.bugun`), `js/i18n.js`, `css/style.css`; Test `tests/i18n.test.js`

**Interfaces:** Produces: i18n anahtarı `nCourses` (`{n}` alır); CSS sınıfları `.hero-meta`, `.class-row.past`, `.quick-row`.

- [ ] **Step 1:** `tests/i18n.test.js` içine test: `T("nCourses", { n: 6 })` TR'de `"6 ders"`, EN'de `"6 courses"` döner. Çalıştır: `node --test tests/`, beklenen FAIL.
- [ ] **Step 2:** `nCourses` ekle: `["{n} ders", "{n} courses", "{n} Kurse", "{n} fənn", "Курсов: {n}"]`. Beklenen PASS.
- [ ] **Step 3:** `.stats-grid` yerine hero içinde `.hero-meta`: `#notlar` bağlantısı `AGNO 2,64` ve `#program` bağlantısı `6 ders`; ikisi de en az 44px yüksek. Hero'nun kartlara yer açan alt boşluğu kalkar.
- [ ] **Step 4:** Ders satırı: `.cdot` yerine `.time` içinde başlangıç saati; alt satır kod · salon · saat aralığı; biten ders `.past` (ad `--muted`). `.hl` satırı kart kenarına doğru genişler, yazı diğer satırlarla aynı x konumunda başlar.
- [ ] **Step 5:** Sıra: dersler; `.two-col` içinde sınav + devamsızlık; hızlı işlemler; `.two-col` içinde duyurular + danışman. `.two-col` içinde tek kart varsa iki sütunu kaplar. Sınav paragraflarının varsayılan kenar boşluğu sıfırlanır.
- [ ] **Step 6:** Hızlı işlemler: `ul.list` içinde 3 `a.row.quick-row` (`#daha/kayit`, `#daha/takvim`, `#daha/harc`), kutusuz gri ikon + metin + ›.
- [ ] **Step 7:** Hero fotoğrafı: 768px ve üstünde `background-size: auto 100%`, sağa dayalı; solu zemin rengine geçişli. İki genişlikte de uçak görünür.
- [ ] **Step 8:** Kullanılmayanları sil: `.t-*`, `.stat*`, `.s-*`, `.qa*`, `.q-ico`, `.cdot`, JS `stat`/`quick`, artık kullanılmayan i18n anahtarları (önce grep).
- [ ] **Step 9:** Tarayıcıda doğrula: `?tarih=` ile ders saati, gün bitimi ve hafta sonu; 390 ve 1366px. `nCourses` dışındaki veriler aynı. Riskli ders yokken düzeni devamsızlık kartını DOM'dan geçici kaldırarak kontrol et.
- [ ] **Step 10:** Commit: `style: Ana Sayfa sadeleşti`

### Task 2: Ortak stiller ve hizalama

**Files:** Modify `css/style.css`, `js/app.js` (`VIEWS.notlar` seçici, `VIEWS.daha` anket etiketi)

- [ ] **Step 1:** `--radius: 10px`; düğme, alan, seçenek ve menü köşeleri 8px. Avatar düz `#2f5fb3`. Duyuru noktası: yeni = mavi, diğerleri `--line`. Anket etiketi mavi.
- [ ] **Step 2:** Zebra ve renkli tablo başlığı bloğunu sil; satır arası 1px `--line`, başlık `--muted`. `.hl-risk` zemini kalır. `.card h2` rengi `--muted`.
- [ ] **Step 3:** `#collapse-btn` ikonu ortalanır: ikonun ve üst barın dikey merkez farkı en fazla 1px.
- [ ] **Step 4:** İçinde yalnız `details` olan kartın dikey iç boşluğu 4px; kapalı yükseklik en fazla 56px.
- [ ] **Step 5:** Notlar üst satırı sola toplanır: Dönem, seçim, AGNO aralığı 12px.
- [ ] **Step 6:** Commit: `style: ortak stiller ve hizalama düzeltildi`

### Task 3: Son kontrol ve yayın

**Files:** Modify `index.html`, `notlar.html` (sürüm numarası)

- [ ] **Step 1:** Tüm `?v=` değerlerini 27 yap (`notlar.html` 11'de kalmış).
- [ ] **Step 2:** `node --test tests/`, beklenen: hepsi geçer.
- [ ] **Step 3:** Tüm sekmeler, alt sayfalar ve `notlar.html`: 390 ve 1366px, açık ve karanlık, A+, DE ve RU. Her birinde `scrollWidth <= clientWidth`, konsolda hata yok.
- [ ] **Step 4:** Commit: `chore: önbellek sürümü 27`, ardından `git push origin main`; `origin/main` ile yerel commit aynı.
