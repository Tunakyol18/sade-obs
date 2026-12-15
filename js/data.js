/* Sade OBS — örnek veri. Öğrenci ve öğretim elemanları KURGUSALDIR. */

const STUDENT_DATA = {
  id: "240400123",
  name: "Deniz Yılmaz",
  firstName: "Deniz",
  faculty: "Mühendislik Fakültesi",
  department: "Yazılım Mühendisliği (İngilizce)",
  grade: "2. Sınıf",
  term: "2026-2027 Güz",
  enrollmentDate: "19.08.2024",
  agno: 2.64,
  advisor: {
    name: "Dr. Öğr. Üyesi Elif Kaya",
    email: "ekaya@ornek.edu.tr",
    office: "Mühendislik Binası, Kat 2",
    hours: "Salı 13:30 – 15:00"
  },
  creditsTaken: 19,
  maxCredits: 24,
  scholarship: "Tam burslu"
};

const COURSES_DATA = [
  { code: "SENG 213", name: "İnsan Bilgisayar Etkileşimi", instructor: "Dr. Öğr. Üyesi Can Arslan", credits: 3,
    grades: [{ label: "Vize", score: 62, weight: 30, avg: 64.5 }, { label: "Proje", score: 85, weight: 20, avg: 78.2 }, { label: "Final", score: 74, weight: 50, avg: 66.8 }],
    dist: { AA: 4, BA: 7, BB: 9, CB: 11, CC: 14, DC: 6, DD: 5, FF: 4 },
    attendance: { theoreticalUsed: 3, theoreticalLimit: 12, labUsed: 0, labLimit: 0, entered: true } },
  { code: "SENG 211", name: "Nesne Tabanlı Programlama", instructor: "Öğr. Gör. Murat Demir", credits: 4,
    grades: [{ label: "Vize", score: 58, weight: 30, avg: 61.2 }, { label: "Proje", score: null, weight: 20, avg: null }, { label: "Final", score: null, weight: 50, avg: null }],
    attendance: { theoreticalUsed: 0, theoreticalLimit: 12, labUsed: 1, labLimit: 6, entered: true } },
  { code: "CENG 201", name: "Veri Yapıları ve Algoritmalar", instructor: "Dr. Öğr. Üyesi Selin Aydın", credits: 3,
    grades: [{ label: "Vize", score: 49, weight: 30, avg: 52.8 }, { label: "Ödev", score: 70, weight: 10, avg: 71.0 }, { label: "Final", score: 58, weight: 60, avg: 55.4 }],
    dist: { AA: 2, BA: 3, BB: 5, CB: 7, CC: 12, DC: 10, DD: 9, FF: 14 },
    attendance: { theoreticalUsed: 7, theoreticalLimit: 12, labUsed: 3, labLimit: 6, entered: true } },
  { code: "MAT 201", name: "Ayrık Matematik", instructor: "Prof. Dr. Ayşe Çelik", credits: 3,
    grades: [{ label: "Vize", score: 71, weight: 40, avg: 58.0 }, { label: "Final", score: 78, weight: 60, avg: 61.5 }],
    dist: { AA: 3, BA: 5, BB: 8, CB: 10, CC: 13, DC: 7, DD: 6, FF: 8 },
    attendance: { theoreticalUsed: 2, theoreticalLimit: 12, labUsed: 0, labLimit: 0, entered: true } },
  { code: "MAT 221", name: "Doğrusal Cebir", instructor: "Dr. Öğr. Üyesi Okan Şahin", credits: 3,
    grades: [{ label: "Vize", score: 55, weight: 40, avg: 57.3 }, { label: "Final", score: null, weight: 60, avg: null }],
    attendance: { theoreticalUsed: 9, theoreticalLimit: 12, labUsed: 0, labLimit: 0, entered: true } },
  { code: "STAT 301", name: "İstatistik ve Olasılık Teorisi", instructor: "Dr. Öğr. Üyesi Burak Koç", credits: 3,
    grades: [{ label: "Vize", score: 64, weight: 30, avg: 60.1 }, { label: "Quiz", score: 72, weight: 10, avg: 66.0 }, { label: "Ödev", score: null, weight: 10, avg: null }, { label: "Final", score: null, weight: 50, avg: null }],
    attendance: { theoreticalUsed: 0, theoreticalLimit: 12, labUsed: 0, labLimit: 0, entered: false } }
];

const SCHEDULE_DATA = [
  { dayIndex: 0, start: "08:40", end: "11:30", code: "SENG 211", name: "Nesne Tabanlı Programlama", room: "EF 118", instructor: "Öğr. Gör. Murat Demir", type: "Teorik" },
  { dayIndex: 0, start: "13:40", end: "15:30", code: "CENG 201", name: "Veri Yapıları ve Algoritmalar", room: "EF 112 Lab", instructor: "Dr. Öğr. Üyesi Selin Aydın", type: "Uygulama" },
  { dayIndex: 0, start: "15:40", end: "17:30", code: "CENG 201", name: "Veri Yapıları ve Algoritmalar", room: "EF 112 Lab", instructor: "Dr. Öğr. Üyesi Selin Aydın", type: "Uygulama" },
  { dayIndex: 1, start: "08:40", end: "10:30", code: "SENG 211", name: "Nesne Tabanlı Programlama", room: "EF 112 Lab", instructor: "Öğr. Gör. Murat Demir", type: "Uygulama" },
  { dayIndex: 1, start: "13:40", end: "16:30", code: "CENG 201", name: "Veri Yapıları ve Algoritmalar", room: "Mavi Amfi", instructor: "Dr. Öğr. Üyesi Selin Aydın", type: "Teorik" },
  { dayIndex: 2, start: "08:40", end: "11:30", code: "SENG 213", name: "İnsan Bilgisayar Etkileşimi", room: "EF Z-21", instructor: "Dr. Öğr. Üyesi Can Arslan", type: "Teorik" },
  { dayIndex: 2, start: "11:40", end: "13:30", code: "MAT 221", name: "Doğrusal Cebir", room: "EF Z-19", instructor: "Dr. Öğr. Üyesi Okan Şahin", type: "Teorik" },
  { dayIndex: 2, start: "15:40", end: "17:30", code: "SENG 211", name: "Nesne Tabanlı Programlama", room: "EF 112 Lab", instructor: "Öğr. Gör. Murat Demir", type: "Uygulama" },
  { dayIndex: 3, start: "08:40", end: "09:30", code: "MAT 221", name: "Doğrusal Cebir", room: "AB-03", instructor: "Dr. Öğr. Üyesi Okan Şahin", type: "Teorik" },
  { dayIndex: 3, start: "09:40", end: "12:30", code: "MAT 201", name: "Ayrık Matematik", room: "EF Z-21", instructor: "Prof. Dr. Ayşe Çelik", type: "Teorik" },
  { dayIndex: 4, start: "09:40", end: "12:30", code: "STAT 301", name: "İstatistik ve Olasılık Teorisi", room: "EF 118", instructor: "Dr. Öğr. Üyesi Burak Koç", type: "Teorik" }
];

const EXAMS_DATA = [
  { code: "SENG 213", name: "İnsan Bilgisayar Etkileşimi", type: "Ara Sınav", date: "2026-11-10T08:40", room: "EF Z-21" },
  { code: "STAT 301", name: "İstatistik ve Olasılık Teorisi", type: "Quiz", date: "2026-11-29T14:30", room: "EF 118" },
  { code: "MAT 201", name: "Ayrık Matematik", type: "Final", date: "2026-12-07T09:40", room: "EF Z-21" },
  { code: "CENG 201", name: "Veri Yapıları ve Algoritmalar", type: "Final", date: "2026-12-09T13:40", room: "Mavi Amfi" },
  { code: "SENG 213", name: "İnsan Bilgisayar Etkileşimi", type: "Final", date: "2026-12-11T08:40", room: "EF Z-21" },
  { code: "MAT 221", name: "Doğrusal Cebir", type: "Final", date: "2027-01-08T09:30", room: "EF Z-19" },
  { code: "SENG 211", name: "Nesne Tabanlı Programlama", type: "Final", date: "2027-01-12T10:00", room: null },
  { code: "STAT 301", name: "İstatistik ve Olasılık Teorisi", type: "Final", date: "2027-01-14T13:30", room: "EF 118" },
  { code: "SENG 211", name: "Nesne Tabanlı Programlama", type: "Uygulama", date: null, room: null },
  { code: "STAT 301", name: "İstatistik ve Olasılık Teorisi", type: "Ödev", date: null, room: null }
];

/* Gerçek OBS akademik takviminden, olduğu gibi (bozuk karakterler dahil). */
const CALENDAR_DATA = [
  { name: "Öğrenci Harç", start: "2026-09-07", end: "2026-09-18" },
  { name: "Ders Kayıt", start: "2026-09-15", end: "2026-09-18" },
  { name: "Danışman Onay", start: "2026-10-08", end: "2026-10-09" },
  { name: "Yeni Ã–ÄŸrenci Ders Ekle/BÄ±rak", start: "2026-09-28", end: "2026-10-02" },
  { name: "Ders Ekle/Bırak", start: "2026-09-28", end: "2026-10-02" },
  { name: "Ara Sınav Not Giriş", start: "2026-11-07", end: "2027-01-06" },
  { name: "Ara Sınav Notlarının Öğrenciye Yayınlanması", start: "2026-11-07", end: null },
  { name: "Ara Sınav Maddi Hata Düzeltme", start: "2026-11-07", end: "2027-01-06" },
  { name: "Yarıyıl Sınavı Not Giriş", start: "2027-01-07", end: "2027-01-26" },
  { name: "Yarıyıl Sınavı Notlarının Öğrenciye Yayınlanması", start: "2027-01-07", end: null },
  { name: "Harf Notlarının Öğrenciye Yayınlanması", start: "2027-01-27", end: null },
  { name: "Öğretim Elemanı Yoklama Girişi", start: "2026-09-14", end: "2026-12-31" },
  { name: "Danışman Not Giriş / Staj Not Giriş", start: "2026-09-14", end: "2026-12-31" }
];

const ANNOUNCEMENTS_DATA = [
  { date: "2026-12-12", title: "Final sınav takvimi yayınlandı" },
  { date: "2026-12-05", title: "Kütüphane final haftası 24 saat açık" }
];

const PAYMENTS_DATA = [
  { date: "2025-08-21", text: "Eğitim ücreti (tam burs)", amount: 0 },
  { date: "2024-08-20", text: "Eğitim ücreti (tam burs)", amount: 0 },
  { date: "2024-08-16", text: "Burs tahakkuku", amount: 0 }
];

/* Ders kaydı demosu: açılan seçmeli/alttan dersler. slots: [dayIndex, "HH:MM", "HH:MM"] */
const OPEN_COURSES = [
  { code: "SENG 271", name: "Web Programlama", credits: 3, prereq: null, slots: [[1, "10:40", "12:30"]] },
  { code: "SENG 291", name: "Yazılım Gereksinimleri", credits: 3, prereq: null, slots: [[2, "11:40", "13:30"]] },
  { code: "CENG 203", name: "Bilgisayar Organizasyonu", credits: 4, prereq: "CENG 202", slots: [[3, "13:40", "16:30"]] },
  { code: "HIST 201", name: "Atatürk İlkeleri ve İnkılap Tarihi I", credits: 2, prereq: null, slots: [[4, "13:40", "15:30"]] },
  { code: "ENG 201", name: "Akademik İngilizce", credits: 3, prereq: "ENG 102", slots: [[1, "16:40", "18:30"]] },
  { code: "PHYS 102", name: "Fizik II", credits: 4, prereq: "PHYS 101", slots: [[0, "08:40", "10:30"]] }
];

/* Daha önce geçilen dersler (ön koşul kontrolü için). */
const PASSED_COURSES = ["CENG 101", "CENG 102", "MAT 101", "MAT 102", "PHYS 101", "ENG 101", "SENG 101"];

/* Geçmiş dönemler (transkript). */
const PAST_TERMS = [
  { term: "2025-2026 Bahar", gpa: 2.58, courses: [
    { code: "CENG 102", name: "Programlamaya Giriş II", credits: 4, letter: "CB" },
    { code: "MAT 102", name: "Matematik II", credits: 4, letter: "DC" },
    { code: "PHYS 102", name: "Fizik II", credits: 4, letter: "FF" },
    { code: "ENG 102", name: "İngilizce II", credits: 3, letter: "BB" },
    { code: "SENG 102", name: "Yazılım Mühendisliğine Giriş", credits: 3, letter: "BA" } ] },
  { term: "2025-2026 Güz", gpa: 2.71, courses: [
    { code: "CENG 101", name: "Programlamaya Giriş I", credits: 4, letter: "BB" },
    { code: "MAT 101", name: "Matematik I", credits: 4, letter: "CC" },
    { code: "PHYS 101", name: "Fizik I", credits: 4, letter: "DD" },
    { code: "ENG 101", name: "İngilizce I", credits: 3, letter: "BA" },
    { code: "SENG 101", name: "Yazılım Mühendisliği Oryantasyon", credits: 1, letter: "AA" } ] }
];

if (typeof module !== "undefined") module.exports = { STUDENT_DATA, COURSES_DATA, SCHEDULE_DATA, EXAMS_DATA, CALENDAR_DATA, ANNOUNCEMENTS_DATA, PAYMENTS_DATA, OPEN_COURSES, PASSED_COURSES, PAST_TERMS };
