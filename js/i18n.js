/* Sade OBS — dil desteği: TR (varsayılan), EN, DE, AZ, RU.
   T(anahtar, {değişken}) arayüz metni, X(metin) örnek verideki Türkçe metnin çevirisi. */

const LANGS = [["tr", "TR", "Türkçe"], ["en", "EN", "English"], ["de", "DE", "Deutsch"], ["az", "AZ", "Azərbaycanca"], ["ru", "RU", "Русский"]];
const LANG_IDX = { en: 0, de: 1, az: 2, ru: 3 };

const LOCALE = {
  tr: {
    months: ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"],
    days: ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"], short: ["Pzt", "Sal", "Çar", "Per", "Cum"],
    long: (d, m, w) => `${d} ${m} ${w}`, dot: ".", dec: ",", units: ["sa", "dk"], sheetLocale: "tr"
  },
  en: {
    months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], short: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    long: (d, m, w) => `${w}, ${m} ${d}`, dot: "/", dec: ".", units: ["h", "min"], sheetLocale: "en"
  },
  de: {
    months: ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"],
    days: ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"], short: ["Mo", "Di", "Mi", "Do", "Fr"],
    long: (d, m, w) => `${w}, ${d}. ${m}`, dot: ".", dec: ",", units: ["Std", "Min"], sheetLocale: "de"
  },
  az: {
    months: ["Yanvar", "Fevral", "Mart", "Aprel", "May", "İyun", "İyul", "Avqust", "Sentyabr", "Oktyabr", "Noyabr", "Dekabr"],
    days: ["Bazar ertəsi", "Çərşənbə axşamı", "Çərşənbə", "Cümə axşamı", "Cümə", "Şənbə", "Bazar"], short: ["B.e.", "Ç.a.", "Çər", "C.a.", "Cümə"],
    long: (d, m, w) => `${d} ${m}, ${w}`, dot: ".", dec: ",", units: ["saat", "dəq"], sheetLocale: "az"
  },
  ru: {
    months: ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"],
    days: ["Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота", "Воскресенье"], short: ["Пн", "Вт", "Ср", "Чт", "Пт"],
    long: (d, m, w) => `${w}, ${d} ${m}`, dot: ".", dec: ",", units: ["ч", "мин"], sheetLocale: "ru"
  }
};

/* Arayüz metinleri. Sıra: tr, en, de, az, ru */
const UI = {
  skip: ["İçeriğe geç", "Skip to content", "Zum Inhalt springen", "Məzmuna keç", "К содержимому"],
  uni: ["Türk Hava Kurumu Üniversitesi", "Turkish Aeronautical Association University", "Türkische Luftfahrtvereinigung-Universität", "Türk Hava Qurumu Universiteti", "Университет Турецкой авиационной ассоциации"],
  portal: ["Öğrenci Bilgi Sistemi", "Student Information System", "Studierendeninformationssystem", "Tələbə Məlumat Sistemi", "Информационная система студентов"],
  menuToggle: ["Menüyü daralt/genişlet", "Collapse/expand menu", "Menü ein-/ausklappen", "Menyunu daralt/genişlət", "Свернуть/развернуть меню"],
  lang: ["Dil", "Language", "Sprache", "Dil", "Язык"],
  close: ["Kapat", "Close", "Schließen", "Bağla", "Закрыть"],
  logout: ["Çıkış", "Sign out", "Abmelden", "Çıxış", "Выйти"],
  logoutDemo: ["Bu bir demo: çıkış yapılmadı.", "This is a demo: you were not signed out.", "Dies ist eine Demo: Sie wurden nicht abgemeldet.", "Bu demodur: çıxış edilmədi.", "Это демо: выход не выполнен."],
  nav_bugun: ["Ana Sayfa", "Home", "Start", "Ana səhifə", "Главная"],
  nav_program: ["Ders Programı", "Class Schedule", "Stundenplan", "Dərs cədvəli", "Расписание"],
  nav_notlar: ["Notlar", "Grades", "Noten", "Qiymətlər", "Оценки"],
  nav_sinavlar: ["Sınavlar", "Exams", "Prüfungen", "İmtahanlar", "Экзамены"],
  nav_devamsizlik: ["Devamsızlık", "Attendance", "Anwesenheit", "Davamiyyət", "Посещаемость"],
  nav_daha: ["Daha", "More", "Mehr", "Daha çox", "Ещё"],
  notifications: ["Duyurular", "Announcements", "Ankündigungen", "Elanlar", "Объявления"],
  all: ["Tümü", "All", "Alle", "Hamısı", "Все"],
  detail: ["Detay", "Details", "Details", "Ətraflı", "Подробнее"],

  hello: ["Merhaba {name}", "Hello {name}", "Hallo {name}", "Salam {name}", "Привет, {name}"],
  enrolled: ["Kayıtlı ders", "Enrolled courses", "Belegte Kurse", "Qeydiyyatlı fənn", "Курсов"],
  gpa: ["AGNO", "GPA", "GPA", "ÜOB", "Ср. балл"],
  year: ["Sınıf", "Year", "Studienjahr", "Kurs", "Курс"],
  yearN: ["{n}. Sınıf", "Year {n}", "{n}. Studienjahr", "{n}-ci kurs", "{n}-й курс"],
  term: ["Dönem", "Term", "Semester", "Semestr", "Семестр"],
  todayClasses: ["Bugünkü dersler", "Today's classes", "Heutige Kurse", "Bugünkü dərslər", "Занятия сегодня"],
  allSchedule: ["Tüm ders programı", "Full schedule", "Gesamter Stundenplan", "Bütün dərs cədvəli", "Всё расписание"],
  quick: ["Hızlı işlemler", "Quick actions", "Schnellzugriff", "Sürətli əməliyyatlar", "Быстрые действия"],
  qaReg: ["Ders Kayıt", "Registration", "Anmeldung", "Qeydiyyat", "Запись"],
  qaGrades: ["Not Listesi", "Grade List", "Notenliste", "Qiymət siyahısı", "Список оценок"],
  qaExams: ["Sınavlar", "Exams", "Prüfungen", "İmtahanlar", "Экзамены"],
  qaAbs: ["Devamsızlık", "Attendance", "Anwesenheit", "Davamiyyət", "Посещаемость"],
  qaCal: ["Takvim", "Calendar", "Kalender", "Təqvim", "Календарь"],
  qaFees: ["Harç", "Fees", "Gebühren", "Haqq", "Оплата"],
  nextExam: ["Sıradaki sınav", "Next exam", "Nächste Prüfung", "Növbəti imtahan", "Ближайший экзамен"],
  noExam: ["Yakında sınav yok.", "No exams coming up.", "Keine anstehenden Prüfungen.", "Yaxın vaxtda imtahan yoxdur.", "Ближайших экзаменов нет."],
  roomTba: ["Salon açıklanmadı", "Room not announced", "Raum nicht bekannt", "Otaq elan olunmayıb", "Аудитория не объявлена"],
  today: ["Bugün", "Today", "Heute", "Bu gün", "Сегодня"],
  tomorrow: ["Yarın", "Tomorrow", "Morgen", "Sabah", "Завтра"],
  inDays: ["{n} gün sonra", "in {n} days", "in {n} Tagen", "{n} gün sonra", "через {n} дн."],
  noClassToday: ["Bugün dersin yok. Sıradaki ders günün: {day}.", "No classes today. Next class day: {day}.", "Heute keine Kurse. Nächster Kurstag: {day}.", "Bu gün dərsin yoxdur. Növbəti dərs günü: {day}.", "Сегодня занятий нет. Следующий день с занятиями: {day}."],
  now: ["Şimdi · {t} kaldı", "Now · {t} left", "Jetzt · noch {t}", "İndi · {t} qalıb", "Сейчас · осталось {t}"],
  next: ["Sıradaki · {t} sonra", "Next · in {t}", "Als Nächstes · in {t}", "Növbəti · {t} sonra", "Далее · через {t}"],
  hoursLeftLong: ["{n} saat kaldı", "{n} hours left", "noch {n} Std.", "{n} saat qalıb", "осталось {n} ч"],
  hoursLeft: ["{n} saat", "{n} hours", "{n} Std.", "{n} saat", "{n} ч"],
  announcements: ["Duyurular", "Announcements", "Ankündigungen", "Elanlar", "Объявления"],
  advisor: ["Danışmanım", "My advisor", "Mein Berater", "Məsləhətçim", "Мой куратор"],

  schedule: ["Ders Programı", "Class Schedule", "Stundenplan", "Dərs cədvəli", "Расписание"],
  back: ["‹ Daha", "‹ More", "‹ Mehr", "‹ Daha çox", "‹ Ещё"],
  modeDay: ["Gün", "Day", "Tag", "Gün", "День"],
  modeWeek: ["Hafta", "Week", "Woche", "Həftə", "Неделя"],
  viewLabel: ["Görünüm", "View", "Ansicht", "Görünüş", "Вид"],
  pickDay: ["Gün seç", "Pick a day", "Tag wählen", "Gün seç", "Выберите день"],
  todaySuffix: [" · bugün", " · today", " · heute", " · bu gün", " · сегодня"],
  noClassDay: ["Bu gün dersin yok.", "No classes this day.", "An diesem Tag keine Kurse.", "Bu gün dərsin yoxdur.", "В этот день занятий нет."],
  weekHint: ["Derse dokun: hoca ve salon bilgisi. Yeşil: uygulama/lab.", "Tap a class for instructor and room. Green: practice/lab.", "Kurs antippen: Dozent und Raum. Grün: Praxis/Labor.", "Dərsə toxun: müəllim və otaq. Yaşıl: tətbiqi/laboratoriya.", "Нажмите на занятие: преподаватель и аудитория. Зелёный: практика/лаб."],

  course: ["Ders", "Course", "Kurs", "Fənn", "Курс"],
  midterm: ["Vize", "Midterm", "Zwischenprüf.", "Aralıq", "Промежут."],
  other: ["Diğer", "Other", "Sonstige", "Digər", "Другое"],
  final: ["Final", "Final", "Abschluss", "Final", "Финал"],
  avg: ["Ort.", "Avg.", "Ø", "Orta", "Ср."],
  letter: ["Harf", "Letter", "Note", "Hərf", "Буква"],
  status: ["Durum", "Status", "Status", "Status", "Статус"],
  completed: ["Tamamlandı", "Completed", "Abgeschlossen", "Tamamlandı", "Завершён"],
  ongoing: ["Devam ediyor", "In progress", "Laufend", "Davam edir", "В процессе"],
  termLabel: ["Dönem", "Term", "Semester", "Semestr", "Семестр"],
  credit: ["Kredi", "Credits", "Credits", "Kredit", "Кредиты"],
  passed: ["Geçti", "Passed", "Bestanden", "Keçdi", "Сдан"],
  failed: ["Kaldı", "Failed", "Nicht bestanden", "Kəsildi", "Не сдан"],
  termGpa: ["Dönem ortalaması (GNO)", "Term average (GPA)", "Semesterdurchschnitt (GPA)", "Semestr ortalaması (GNO)", "Средний балл за семестр"],
  nCredits: ["{n} kredi", "{n} credits", "{n} Credits", "{n} kredit", "{n} кредитов"],
  gradesHint: ["Satıra dokun: tüm notlar, ağırlıklar ve sınıf ortalaması. Ort. = şu ana kadarki ağırlıklı ortalama; harf notu final açıklanınca çıkar.", "Tap a row: all grades, weights and class average. Avg. = weighted average so far; the letter grade appears once the final is announced.", "Zeile antippen: alle Noten, Gewichte und Klassendurchschnitt. Ø = gewichteter Durchschnitt bisher; die Buchstabennote erscheint nach der Abschlussprüfung.", "Sətrə toxun: bütün qiymətlər, çəkilər və sinif ortalaması. Orta = indiyə qədər çəkili orta; hərf qiyməti final elan olunanda çıxır.", "Нажмите на строку: все оценки, веса и средний балл группы. Ср. = взвешенное среднее на данный момент; буквенная оценка появится после финала."],
  detailAria: ["{code} ayrıntı", "{code} details", "{code} Details", "{code} ətraflı", "{code} подробно"],
  myAvg: ["Senin ort.", "Your avg.", "Dein Ø", "Sənin orta", "Ваш балл"],
  classAvg: ["Sınıf ort.", "Class avg.", "Klassen-Ø", "Sinif orta", "Ср. группы"],
  weight: ["Ağırlık", "Weight", "Gewicht", "Çəki", "Вес"],
  yourGrade: ["Notun", "Your grade", "Deine Note", "Qiymətin", "Ваша оценка"],
  examCol: ["Sınav", "Exam", "Prüfung", "İmtahan", "Экзамен"],
  distHidden: ["Harf notu dağılımı final notları açıklanınca görünür.", "The letter grade distribution appears once final grades are announced.", "Die Verteilung der Buchstabennoten erscheint, sobald die Abschlussnoten veröffentlicht sind.", "Hərf qiymətləri paylanması final nəticələri elan olunanda görünəcək.", "Распределение буквенных оценок появится после объявления финальных оценок."],
  dist: ["Harf notu dağılımı", "Letter grade distribution", "Verteilung der Buchstabennoten", "Hərf qiymətləri paylanması", "Распределение буквенных оценок"],
  nStudents: ["{n} öğrenci", "{n} students", "{n} Studierende", "{n} tələbə", "{n} студентов"],
  distTitle: ["{L}: {k} öğrenci (%{p})", "{L}: {k} students ({p}%)", "{L}: {k} Studierende ({p} %)", "{L}: {k} tələbə (%{p})", "{L}: {k} студентов ({p}%)"],
  you: ["Sen", "You", "Du", "Sən", "Вы"],

  upcoming: ["Yaklaşan", "Upcoming", "Anstehend", "Yaxınlaşan", "Предстоящие"],
  noUpcoming: ["Yaklaşan sınav yok.", "No upcoming exams.", "Keine anstehenden Prüfungen.", "Yaxınlaşan imtahan yoxdur.", "Предстоящих экзаменов нет."],
  pendingN: ["Tarihi henüz açıklanmadı ({n})", "Date not announced yet ({n})", "Termin noch nicht bekannt ({n})", "Tarixi hələ elan olunmayıb ({n})", "Дата ещё не объявлена ({n})"],
  waiting: ["Bekleniyor", "Pending", "Ausstehend", "Gözlənilir", "Ожидается"],
  pastN: ["Geçmiş sınavlar ({n})", "Past exams ({n})", "Vergangene Prüfungen ({n})", "Keçmiş imtahanlar ({n})", "Прошедшие экзамены ({n})"],

  theory: ["Teorik", "Theory", "Theorie", "Nəzəri", "Теория"],
  labShort: ["Uyg.", "Lab", "Praxis", "Tətb.", "Практ."],
  remaining: ["Kalan hak", "Remaining", "Verbleibend", "Qalan hüquq", "Осталось"],
  notEntered: ["Yoklama girilmedi", "Attendance not entered", "Anwesenheit nicht erfasst", "Yoxlama daxil edilməyib", "Посещаемость не внесена"],
  absHint: ["Sıralama: en riskli ders üstte. Limiti aşarsan dersten devamsızlıktan kalırsın.", "Sorted by risk: the riskiest course is on top. If you exceed the limit you fail the course for absence.", "Sortiert nach Risiko: der riskanteste Kurs steht oben. Bei Überschreitung des Limits fällst du wegen Fehlzeiten durch.", "Sıralama: ən riskli fənn yuxarıdadır. Limiti aşsan davamiyyətsizliyə görə kəsilirsən.", "Сортировка по риску: самый рискованный курс сверху. При превышении лимита вы не допускаетесь за пропуски."],

  designNotes: ["Tasarım Notları", "Design Notes", "Designnotizen", "Dizayn qeydləri", "Заметки о дизайне"],
  hci: ["(HCI dersi)", "(HCI course)", "(HCI-Kurs)", "(HCI dərsi)", "(курс HCI)"],
  t_kayit: ["Ders Kaydı", "Course Registration", "Kursanmeldung", "Fənn qeydiyyatı", "Запись на курсы"],
  t_takvim: ["Akademik Takvim", "Academic Calendar", "Akademischer Kalender", "Akademik təqvim", "Академический календарь"],
  t_harc: ["Harç ve Ödemeler", "Fees and Payments", "Gebühren und Zahlungen", "Haqq və ödənişlər", "Оплата и платежи"],
  t_belgeler: ["Belgeler", "Documents", "Dokumente", "Sənədlər", "Документы"],
  t_profil: ["Profil", "Profile", "Profil", "Profil", "Профиль"],
  t_gorunum: ["Görünüm", "Appearance", "Darstellung", "Görünüş", "Оформление"],

  thisTerm: ["Bu dönem", "This term", "Dieses Semester", "Bu semestr", "Этот семестр"],
  creditsOf: ["{a} / {b} kredi", "{a} / {b} credits", "{a} / {b} Credits", "{a} / {b} kredit", "{a} / {b} кредитов"],
  addDrop: ["Ekle / Bırak", "Add / Drop", "Hinzufügen / Streichen", "Əlavə et / At", "Добавить / Отказаться"],
  addDropClosed: ["Ders ekle/bırak dönemi {date} tarihinde kapandı.", "The add/drop period closed on {date}.", "Die Add/Drop-Frist endete am {date}.", "Fənn əlavə et/at dövrü {date} tarixində bağlandı.", "Период добавления/отказа закрылся {date}."],
  nextReg: ["Sonraki kayıt dönemi akademik takvimde duyurulacak.", "The next registration period will be announced in the academic calendar.", "Der nächste Anmeldezeitraum wird im akademischen Kalender bekanntgegeben.", "Növbəti qeydiyyat dövrü akademik təqvimdə elan olunacaq.", "Следующий период регистрации будет объявлен в академическом календаре."],
  demoOpen: ["Sunum için: kayıt dönemini açık göster (demo)", "For the presentation: show registration as open (demo)", "Für die Präsentation: Anmeldung als geöffnet anzeigen (Demo)", "Təqdimat üçün: qeydiyyatı açıq göstər (demo)", "Для презентации: показать регистрацию открытой (демо)"],
  creditH: ["Kredi", "Credits", "Credits", "Kredit", "Кредиты"],
  myCourses: ["Derslerim", "My courses", "Meine Kurse", "Fənlərim", "Мои курсы"],
  drop: ["Bırak", "Drop", "Streichen", "At", "Отказаться"],
  newTag: ["Yeni", "New", "Neu", "Yeni", "Новый"],
  cr: ["kr", "cr", "Cr", "kr", "кр."],
  prereqLabel: ["Ön koşul: {c}", "Prerequisite: {c}", "Voraussetzung: {c}", "Ön şərt: {c}", "Пререквизит: {c}"],
  add: ["Ekle", "Add", "Hinzufügen", "Əlavə et", "Добавить"],
  sentOk: ["✓ Danışman onayına gönderildi. Onaylanınca bildirim alacaksın.", "✓ Sent for advisor approval. You will be notified once it is approved.", "✓ Zur Genehmigung an den Berater gesendet. Du wirst benachrichtigt, sobald es genehmigt ist.", "✓ Məsləhətçi təsdiqinə göndərildi. Təsdiqlənəndə bildiriş alacaqsan.", "✓ Отправлено куратору на одобрение. Вы получите уведомление после одобрения."],
  send: ["Danışman onayına gönder", "Send for advisor approval", "Zur Beraterfreigabe senden", "Məsləhətçi təsdiqinə göndər", "Отправить куратору на одобрение"],
  enableHint: ["Değişiklik yapınca etkinleşir.", "Enabled once you make a change.", "Wird aktiv, sobald du etwas änderst.", "Dəyişiklik edəndə aktiv olur.", "Станет доступно после изменений."],
  openCourses: ["Açılan dersler", "Open courses", "Angebotene Kurse", "Açılan fənlər", "Доступные курсы"],
  searchCourse: ["Ders ara", "Search courses", "Kurs suchen", "Fənn axtar", "Поиск курса"],
  searchPh: ["Kod veya ad (ör. SENG)", "Code or name (e.g. SENG)", "Code oder Name (z. B. SENG)", "Kod və ya ad (məs. SENG)", "Код или название (напр. SENG)"],
  noMatch: ["Aramana uyan ders yok.", "No course matches your search.", "Kein Kurs entspricht deiner Suche.", "Axtarışa uyğun fənn yoxdur.", "Нет курсов по вашему запросу."],
  addedToast: ["{c} eklendi.", "{c} added.", "{c} hinzugefügt.", "{c} əlavə olundu.", "{c} добавлен."],
  droppedToast: ["{c} bırakıldı.", "{c} dropped.", "{c} gestrichen.", "{c} atıldı.", "{c}: отказ оформлен."],
  undo: ["Geri al", "Undo", "Rückgängig", "Geri qaytar", "Отменить"],
  sentToast: ["Danışman onayına gönderildi.", "Sent for advisor approval.", "Zur Beraterfreigabe gesendet.", "Məsləhətçi təsdiqinə göndərildi.", "Отправлено куратору на одобрение."],
  dropQ: ["{c} bırakılsın mı?", "Drop {c}?", "{c} streichen?", "{c} atılsın?", "Отказаться от {c}?"],
  dropNote: ["Bıraktığın ders, danışman onayına gönderene kadar geri alınabilir.", "A dropped course can be restored until you send it for advisor approval.", "Ein gestrichener Kurs kann wiederhergestellt werden, bis du ihn zur Genehmigung sendest.", "Atdığın fənni məsləhətçi təsdiqinə göndərənə qədər geri qaytara bilərsən.", "От курса можно вернуться, пока вы не отправили запрос куратору."],
  yesDrop: ["Evet, bırak", "Yes, drop", "Ja, streichen", "Bəli, at", "Да, отказаться"],
  cancel: ["Vazgeç", "Cancel", "Abbrechen", "Vaz keç", "Отмена"],
  errExists: ["{c} zaten programında.", "{c} is already in your schedule.", "{c} ist bereits in deinem Plan.", "{c} artıq cədvəlindədir.", "{c} уже в вашем расписании."],
  errPrereq: ["Önce {c} dersini geçmelisin.", "You must pass {c} first.", "Du musst zuerst {c} bestehen.", "Əvvəlcə {c} fənnini keçməlisən.", "Сначала нужно сдать {c}."],
  errCredit: ["Bu dersle {a} / {b} kredi olur. Önce bir ders bırakmalısın.", "With this course you would have {a} / {b} credits. Drop a course first.", "Mit diesem Kurs wären es {a} / {b} Credits. Streiche zuerst einen Kurs.", "Bu fənlə {a} / {b} kredit olar. Əvvəlcə bir fənni atmalısan.", "С этим курсом получится {a} / {b} кредитов. Сначала откажитесь от одного курса."],
  errClash: ["{c} ile {day} {time}'da çakışıyor.", "Clashes with {c} on {day} at {time}.", "Überschneidet sich mit {c} am {day} um {time}.", "{c} ilə {day} {time}-da üst-üstə düşür.", "Пересекается с {c} в {day} в {time}."],

  noDates: ["Yaklaşan tarih yok.", "No upcoming dates.", "Keine anstehenden Termine.", "Yaxınlaşan tarix yoxdur.", "Предстоящих дат нет."],
  pastCal: ["Geçmiş ({n})", "Past ({n})", "Vergangen ({n})", "Keçmiş ({n})", "Прошедшие ({n})"],
  feesFull: ["{s} — ödenecek tutar yok.", "{s} — nothing to pay.", "{s} — nichts zu zahlen.", "{s} — ödəniləcək məbləğ yoxdur.", "{s} — к оплате ничего нет."],
  scholarship: ["Tam burslusun", "You have a full scholarship", "Du hast ein Vollstipendium", "Tam təqaüdlüsən", "У вас полная стипендия"],
  recent: ["Son hareketler", "Recent transactions", "Letzte Buchungen", "Son əməliyyatlar", "Последние операции"],
  docsClosed: ["Belge talebi şu an <strong>kapalı</strong>.", "Document requests are currently <strong>closed</strong>.", "Dokumentenanfragen sind derzeit <strong>geschlossen</strong>.", "Sənəd sorğusu hazırda <strong>bağlıdır</strong>.", "Запрос документов сейчас <strong>закрыт</strong>."],
  docsHelp: ["Acil bir belge için Öğrenci İşleri'ne başvurabilirsin.", "For an urgent document, contact the Student Affairs office.", "Bei dringendem Bedarf wende dich an das Studierendensekretariat.", "Təcili sənəd üçün Tələbə İşləri şöbəsinə müraciət edə bilərsən.", "Для срочного документа обратитесь в отдел по делам студентов."],
  docsBtn: ["Öğrenci belgesi iste", "Request student certificate", "Studienbescheinigung anfordern", "Tələbə arayışı istə", "Запросить справку студента"],
  number: ["Numara", "Student no.", "Matrikelnr.", "Nömrə", "Номер"],
  department: ["Bölüm", "Department", "Fachbereich", "Bölmə", "Кафедра"],
  enrollDate: ["Kayıt", "Enrolled", "Immatrikuliert", "Qeydiyyat", "Зачисление"],
  advisorH: ["Danışman", "Advisor", "Berater", "Məsləhətçi", "Куратор"],
  email: ["E-posta", "Email", "E-Mail", "E-poçt", "Эл. почта"],
  office: ["Oda", "Office", "Büro", "Otaq", "Кабинет"],
  hours: ["Görüşme", "Office hours", "Sprechzeit", "Görüş vaxtı", "Приём"],
  photoAria: ["Profil fotoğrafı", "Profile photo", "Profilfoto", "Profil şəkli", "Фото профиля"],
  dark: ["Karanlık mod", "Dark mode", "Dunkelmodus", "Qaranlıq rejim", "Тёмная тема"],
  on: ["Açık", "On", "An", "Açıq", "Вкл"],
  off: ["Kapalı", "Off", "Aus", "Bağlı", "Выкл"],
  fontSize: ["Yazı boyutu", "Text size", "Schriftgröße", "Yazı ölçüsü", "Размер текста"],
  languageRow: ["Dil", "Language", "Sprache", "Dil", "Язык"],

  day: ["Gün", "Day", "Tag", "Gün", "День"],
  room: ["Salon", "Room", "Raum", "Otaq", "Аудитория"],
  instructor: ["Hoca", "Instructor", "Dozent", "Müəllim", "Преподаватель"],
  type: ["Tür", "Type", "Art", "Növ", "Тип"],
  t_anket: ["Anket", "Questionnaire", "Fragebogen", "Sorğu", "Анкета"],
  surveyTitle: ["CampusFlow Kullanılabilirlik ve Memnuniyet Anketi", "CampusFlow Usability and User Satisfaction Questionnaire", "CampusFlow-Fragebogen zu Benutzbarkeit und Zufriedenheit", "CampusFlow istifadə rahatlığı və məmnunluq sorğusu", "Анкета удобства и удовлетворённости CampusFlow"],
  surveyIntro: ["Siteyi denedikten sonra yanıtlayın. Katılım gönüllü ve anonimdir. Denemediğiniz ya da sitede olmayan bir özellik için \"Uygulanamaz\"ı seçin.", "Answer after exploring the demo. Participation is voluntary and anonymous. Select \"Not applicable\" if a feature was not available or tested.", "Beantworten Sie die Fragen nach dem Ausprobieren der Demo. Die Teilnahme ist freiwillig und anonym. Wählen Sie \"Nicht zutreffend\", wenn eine Funktion nicht verfügbar war oder nicht getestet wurde.", "Demonu sınadıqdan sonra cavablandırın. İştirak könüllü və anonimdir. Sınamadığınız və ya mövcud olmayan funksiya üçün \"Aid deyil\" seçin.", "Отвечайте после знакомства с демо. Участие добровольное и анонимное. Если функция недоступна или не проверялась, выберите «Не применимо»."],
  surveyLocal: ["Yanıtlar yalnızca bu cihazda saklanır. Paylaşmak için \"Yanıtlarımı kopyala\"yı kullanın.", "Answers are stored only on this device. Use \"Copy my answers\" to share them.", "Antworten werden nur auf diesem Gerät gespeichert. Mit \"Antworten kopieren\" können Sie sie teilen.", "Cavablar yalnız bu cihazda saxlanılır. Paylaşmaq üçün \"Cavablarımı kopyala\" istifadə edin.", "Ответы хранятся только на этом устройстве. Чтобы поделиться, нажмите «Скопировать ответы»."],
  surveyUsed: ["Sitenin hangi bölümlerini kullandınız?", "Which parts of the site did you use?", "Welche Bereiche der Seite haben Sie genutzt?", "Saytın hansı bölmələrindən istifadə etdiniz?", "Какие разделы сайта вы использовали?"],
  use_dark: ["Karanlık mod", "Dark mode", "Dunkelmodus", "Qaranlıq rejim", "Тёмная тема"],
  use_lang: ["Dil değiştirme", "Language switch", "Sprachwechsel", "Dil dəyişmə", "Смена языка"],
  na: ["Uygulanamaz", "Not applicable", "Nicht zutreffend", "Aid deyil", "Не применимо"],
  progress: ["{n} / {m} yanıtlandı", "{n} / {m} answered", "{n} / {m} beantwortet", "{n} / {m} cavablandı", "Отвечено: {n} / {m}"],
  copyAns: ["Yanıtlarımı kopyala", "Copy my answers", "Antworten kopieren", "Cavablarımı kopyala", "Скопировать ответы"],
  copied: ["Yanıtlar kopyalandı.", "Answers copied.", "Antworten kopiert.", "Cavablar kopyalandı.", "Ответы скопированы."],
  clearAns: ["Temizle", "Clear", "Zurücksetzen", "Təmizlə", "Очистить"],
  textPh: ["Yanıtınız (isteğe bağlı)", "Your answer (optional)", "Ihre Antwort (optional)", "Cavabınız (könüllü)", "Ваш ответ (необязательно)"],
  o_daily: ["Her gün", "Daily", "Täglich", "Hər gün", "Ежедневно"],
  o_several: ["Haftada birkaç kez", "Several times a week", "Mehrmals pro Woche", "Həftədə bir neçə dəfə", "Несколько раз в неделю"],
  o_weekly: ["Haftada bir", "Weekly", "Wöchentlich", "Həftədə bir", "Раз в неделю"],
  o_less: ["Daha seyrek", "Less often", "Seltener", "Daha az", "Реже"],
  o_never: ["Hiç", "Never", "Nie", "Heç vaxt", "Никогда"],
  lo_vdiff: ["Çok zor", "Very difficult", "Sehr schwierig", "Çox çətin", "Очень сложно"],
  hi_veasy: ["Çok kolay", "Very easy", "Sehr einfach", "Çox asan", "Очень легко"],
  lo_vdis: ["Hiç memnun değilim", "Very dissatisfied", "Sehr unzufrieden", "Heç razı deyiləm", "Совсем не доволен"],
  hi_vsat: ["Çok memnunum", "Very satisfied", "Sehr zufrieden", "Çox razıyam", "Очень доволен"],
  lo_nodiff: ["Hiç zorlanmadım", "No difficulty", "Keine Schwierigkeit", "Heç çətinlik çəkmədim", "Трудностей нет"],
  hi_vdiff: ["Çok zorlandım", "Very difficult", "Sehr schwierig", "Çox çətinlik çəkdim", "Очень трудно"],
  lo_vpoor: ["Çok kötü", "Very poor", "Sehr schlecht", "Çox pis", "Очень плохо"],
  hi_exc: ["Mükemmel", "Excellent", "Ausgezeichnet", "Əla", "Отлично"],
  q1: ["Akademik işler için CampusFlow'u ne sıklıkla kullanmayı beklersiniz?", "How often would you expect to use CampusFlow for academic tasks?", "Wie oft würden Sie CampusFlow für akademische Aufgaben nutzen?", "Akademik işlər üçün CampusFlow-dan nə qədər tez-tez istifadə etməyi gözləyirsiniz?", "Как часто вы ожидаете использовать CampusFlow для учебных задач?"],
  q2: ["CampusFlow'u kullanmak ne kadar kolay?", "How easy is CampusFlow to use?", "Wie einfach ist CampusFlow zu bedienen?", "CampusFlow-dan istifadə nə qədər asandır?", "Насколько легко пользоваться CampusFlow?"],
  q3: ["İhtiyacınız olan bilgiyi bulmak ne kadar kolay?", "How easy is it to find the information you need?", "Wie einfach ist es, die gesuchten Informationen zu finden?", "Lazım olan məlumatı tapmaq nə qədər asandır?", "Насколько легко найти нужную информацию?"],
  q4: ["CampusFlow arayüzünden ne kadar memnunsunuz?", "How satisfied are you with the CampusFlow interface?", "Wie zufrieden sind Sie mit der CampusFlow-Oberfläche?", "CampusFlow interfeysindən nə qədər razısınız?", "Насколько вы довольны интерфейсом CampusFlow?"],
  q5: ["Sayfa yükleme hızından ne kadar memnunsunuz?", "How satisfied are you with page loading speed?", "Wie zufrieden sind Sie mit der Ladegeschwindigkeit der Seiten?", "Səhifənin yüklənmə sürətindən nə qədər razısınız?", "Насколько вы довольны скоростью загрузки страниц?"],
  q6: ["CampusFlow'u mobil cihazda kullanırken ne kadar zorlanıyorsunuz?", "How much difficulty do you experience using CampusFlow on a mobile device?", "Wie schwierig ist die Nutzung von CampusFlow auf einem Mobilgerät?", "CampusFlow-dan mobil cihazda istifadə edərkən nə qədər çətinlik çəkirsiniz?", "Насколько трудно вам пользоваться CampusFlow на мобильном устройстве?"],
  q7: ["Ders programınıza ve akademik sonuçlarınıza ulaşmak ne kadar kolay?", "How easy is it to access your course schedule and academic results?", "Wie einfach ist der Zugriff auf Stundenplan und Ergebnisse?", "Dərs cədvəlinə və akademik nəticələrə çatmaq nə qədər asandır?", "Насколько легко получить доступ к расписанию и результатам?"],
  q8: ["CampusFlow'un genel kullanılabilirliğini nasıl değerlendirirsiniz?", "How would you rate the overall usability of CampusFlow?", "Wie bewerten Sie die Gesamtbenutzbarkeit von CampusFlow?", "CampusFlow-un ümumi istifadə rahatlığını necə qiymətləndirirsiniz?", "Как вы оцениваете общее удобство CampusFlow?"],
  q9: ["CampusFlow'un sizin için en iyi çalışan yönü nedir (varsa)?", "What aspect of CampusFlow works best for you, if any?", "Welcher Aspekt von CampusFlow funktioniert für Sie am besten, falls einer?", "CampusFlow-un hansı cəhəti sizin üçün ən yaxşı işləyir (əgər varsa)?", "Что в CampusFlow работает для вас лучше всего (если есть)?"],
  q10: ["Hangi özellikleri eklerdiniz ya da geliştirirdiniz?", "Which features, if any, would you add or improve?", "Welche Funktionen würden Sie hinzufügen oder verbessern?", "Hansı funksiyaları əlavə edər və ya yaxşılaşdırardınız?", "Какие функции вы бы добавили или улучшили?"],
  q11: ["Arayüzde hangi değişiklikleri yapardınız?", "What changes, if any, would you make to the interface?", "Welche Änderungen würden Sie an der Oberfläche vornehmen?", "İnterfeysdə hansı dəyişiklikləri edərdiniz?", "Какие изменения вы бы внесли в интерфейс?"],
  q12: ["Başka önerileriniz var mı?", "What additional suggestions do you have for CampusFlow?", "Welche weiteren Vorschläge haben Sie für CampusFlow?", "CampusFlow üçün başqa təklifləriniz varmı?", "Есть ли у вас другие предложения по CampusFlow?"],
};

/* Örnek veride geçen Türkçe metinlerin çevirisi. Sıra: en, de, az, ru */
const DATA_TR = {
  "İnsan Bilgisayar Etkileşimi": ["Human-Computer Interaction", "Mensch-Computer-Interaktion", "İnsan-Kompüter Qarşılıqlı Əlaqəsi", "Взаимодействие человека и компьютера"],
  "Nesne Tabanlı Programlama": ["Object-Oriented Programming", "Objektorientierte Programmierung", "Obyektyönümlü Proqramlaşdırma", "Объектно-ориентированное программирование"],
  "Veri Yapıları ve Algoritmalar": ["Data Structures and Algorithms", "Datenstrukturen und Algorithmen", "Verilənlər Strukturu və Alqoritmlər", "Структуры данных и алгоритмы"],
  "Ayrık Matematik": ["Discrete Mathematics", "Diskrete Mathematik", "Diskret Riyaziyyat", "Дискретная математика"],
  "Doğrusal Cebir": ["Linear Algebra", "Lineare Algebra", "Xətti Cəbr", "Линейная алгебра"],
  "İstatistik ve Olasılık Teorisi": ["Statistics and Probability Theory", "Statistik und Wahrscheinlichkeitstheorie", "Statistika və Ehtimal Nəzəriyyəsi", "Статистика и теория вероятностей"],
  "Web Programlama": ["Web Programming", "Webprogrammierung", "Veb Proqramlaşdırma", "Веб-программирование"],
  "Yazılım Gereksinimleri": ["Software Requirements", "Softwareanforderungen", "Proqram Təminatı Tələbləri", "Требования к ПО"],
  "Bilgisayar Organizasyonu": ["Computer Organization", "Rechnerorganisation", "Kompüter Təşkili", "Организация ЭВМ"],
  "Atatürk İlkeleri ve İnkılap Tarihi I": ["Atatürk's Principles and History of Reforms I", "Atatürks Prinzipien und Reformgeschichte I", "Atatürk Prinsipləri və İnqilab Tarixi I", "Принципы Ататюрка и история реформ I"],
  "Akademik İngilizce": ["Academic English", "Akademisches Englisch", "Akademik İngilis dili", "Академический английский"],
  "Fizik II": ["Physics II", "Physik II", "Fizika II", "Физика II"],
  "Fizik I": ["Physics I", "Physik I", "Fizika I", "Физика I"],
  "Matematik I": ["Mathematics I", "Mathematik I", "Riyaziyyat I", "Математика I"],
  "Matematik II": ["Mathematics II", "Mathematik II", "Riyaziyyat II", "Математика II"],
  "İngilizce I": ["English I", "Englisch I", "İngilis dili I", "Английский I"],
  "İngilizce II": ["English II", "Englisch II", "İngilis dili II", "Английский II"],
  "Programlamaya Giriş I": ["Introduction to Programming I", "Einführung in die Programmierung I", "Proqramlaşdırmaya Giriş I", "Введение в программирование I"],
  "Programlamaya Giriş II": ["Introduction to Programming II", "Einführung in die Programmierung II", "Proqramlaşdırmaya Giriş II", "Введение в программирование II"],
  "Yazılım Mühendisliğine Giriş": ["Introduction to Software Engineering", "Einführung in die Softwaretechnik", "Proqram Mühəndisliyinə Giriş", "Введение в программную инженерию"],
  "Yazılım Mühendisliği Oryantasyon": ["Software Engineering Orientation", "Orientierung Softwaretechnik", "Proqram Mühəndisliyi Orientasiyası", "Ориентация по программной инженерии"],
  "Yazılım Mühendisliği (İngilizce)": ["Software Engineering (English)", "Softwaretechnik (Englisch)", "Proqram Mühəndisliyi (İngilis dilində)", "Программная инженерия (английский)"],
  "Güz": ["Fall", "Herbst", "Payız", "Осень"],
  "Bahar": ["Spring", "Frühling", "Yaz", "Весна"],
  "Teorik": ["Theory", "Theorie", "Nəzəri", "Теория"],
  "Uygulama": ["Practice", "Praxis", "Tətbiqi", "Практика"],
  "Ara Sınav": ["Midterm", "Zwischenprüfung", "Aralıq imtahan", "Промежуточный экзамен"],
  "Quiz": ["Quiz", "Quiz", "Quiz", "Квиз"],
  "Final": ["Final", "Abschlussprüfung", "Final", "Финальный экзамен"],
  "Ödev": ["Assignment", "Hausaufgabe", "Tapşırıq", "Задание"],
  "Vize": ["Midterm", "Zwischenprüf.", "Aralıq", "Промежут."],
  "Proje": ["Project", "Projekt", "Layihə", "Проект"],
  "Mavi Amfi": ["Blue Amphitheater", "Blauer Hörsaal", "Mavi Amfi", "Синяя аудитория"],
  "Final sınav takvimi yayınlandı": ["Final exam schedule published", "Prüfungsplan für die Abschlussprüfungen veröffentlicht", "Final imtahan cədvəli yayımlandı", "Опубликовано расписание финальных экзаменов"],
  "Kütüphane final haftası 24 saat açık": ["Library open 24 hours during finals week", "Bibliothek in der Prüfungswoche rund um die Uhr geöffnet", "Kitabxana final həftəsində 24 saat açıqdır", "Библиотека открыта круглосуточно в неделю экзаменов"],
  "Öğrenci Harç": ["Tuition payment", "Studiengebühren", "Tələbə haqqı", "Оплата обучения"],
  "Ders Kayıt": ["Course registration", "Kursanmeldung", "Fənn qeydiyyatı", "Регистрация на курсы"],
  "Danışman Onay": ["Advisor approval", "Genehmigung durch Berater", "Məsləhətçi təsdiqi", "Одобрение куратора"],
  "Yeni Öğrenci Ders Ekle/Bırak": ["New student add/drop", "Add/Drop für neue Studierende", "Yeni tələbə fənn əlavə et/at", "Добавление/отказ для новых студентов"],
  "Ders Ekle/Bırak": ["Add/Drop", "Kurs hinzufügen/streichen", "Fənn əlavə et/at", "Добавить/отказаться от курса"],
  "Ara Sınav Notlarının Öğrenciye Yayınlanması": ["Midterm grades released", "Zwischenprüfungsnoten veröffentlicht", "Aralıq imtahan nəticələrinin yayımı", "Публикация оценок за промежуточные экзамены"],
  "Yarıyıl Sınavı Notlarının Öğrenciye Yayınlanması": ["Final exam grades released", "Abschlussnoten veröffentlicht", "Yarımil imtahan nəticələrinin yayımı", "Публикация оценок за семестровые экзамены"],
  "Harf Notlarının Öğrenciye Yayınlanması": ["Letter grades released", "Buchstabennoten veröffentlicht", "Hərf qiymətlərinin yayımı", "Публикация буквенных оценок"],
  "Eğitim ücreti (tam burs)": ["Tuition (full scholarship)", "Studiengebühren (Vollstipendium)", "Təhsil haqqı (tam təqaüd)", "Плата за обучение (полная стипендия)"],
  "Burs tahakkuku": ["Scholarship accrual", "Stipendienzuweisung", "Təqaüdün hesablanması", "Начисление стипендии"],
  "Mühendislik Binası, Kat 2": ["Engineering Building, Floor 2", "Ingenieurgebäude, 2. Etage", "Mühəndislik Binası, 2-ci mərtəbə", "Инженерный корпус, 2 этаж"],
  "Salı 13:30 – 15:00": ["Tuesday 13:30 – 15:00", "Dienstag 13:30 – 15:00", "Çərşənbə axşamı 13:30 – 15:00", "Вторник 13:30 – 15:00"]
};
const TITLES_TR = [
  ["Dr. Öğr. Üyesi", ["Asst. Prof. Dr.", "Ass.-Prof. Dr.", "Dos. Dr.", "Доц. д-р"]],
  ["Öğr. Gör.", ["Lecturer", "Dozent", "Müəllim", "Преп."]],
  ["Prof. Dr.", ["Prof. Dr.", "Prof. Dr.", "Prof. Dr.", "Проф. д-р"]]
];

let lang = "tr";
function setLang(l) {
  lang = LOCALE[l] ? l : "tr";
  localStorage.setItem("obs-dil", lang);
  document.documentElement.lang = lang;
}
function initLang() {
  const saved = localStorage.getItem("obs-dil");
  const guess = (navigator.language || "tr").slice(0, 2).toLowerCase();
  const l = saved || (LOCALE[guess] ? guess : "tr");
  lang = LOCALE[l] ? l : "tr";
  document.documentElement.lang = lang;
}
function langIndex() { return ["tr", "en", "de", "az", "ru"].indexOf(lang); }

/* Arayüz metni */
function T(key, vars) {
  const row = UI[key];
  let s = row ? (row[langIndex()] ?? row[0]) : key;
  if (vars) for (const k in vars) s = s.split("{" + k + "}").join(vars[k]);
  return s;
}
/* Örnek veri metni (Türkçe ise aynen). Bilinmeyen metin olduğu gibi kalır. */
function X(str) {
  if (lang === "tr" || str == null) return str;
  const hit = DATA_TR[str];
  if (hit) return hit[LANG_IDX[lang]];
  for (const [tr, out] of TITLES_TR) if (str.startsWith(tr)) return out[LANG_IDX[lang]] + str.slice(tr.length);
  return str;
}
function XTerm(s) { return s.replace(/Güz|Bahar/, m => X(m)); }
function XYear(s) { const n = (s.match(/\d+/) || [""])[0]; return n ? T("yearN", { n }) : s; }
function loc() { return LOCALE[lang]; }

if (typeof module !== "undefined") module.exports = { UI, DATA_TR, LOCALE, LANGS };
