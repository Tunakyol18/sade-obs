/* Sade OBS — saf hesaplama fonksiyonları (tarayıcı + Node). */

function weekdayIndex(date) {
  return (date.getDay() + 6) % 7; // Pazartesi = 0
}

function todayClasses(schedule, date) {
  const idx = weekdayIndex(date);
  if (idx > 4) return [];
  return schedule.filter(e => e.dayIndex === idx).sort((a, b) => a.start.localeCompare(b.start));
}

function examTime(exam) {
  return new Date(exam.date).getTime();
}

function splitExams(exams, now) {
  const t = now.getTime();
  const dated = exams.filter(e => e.date);
  const isUpcoming = e => examTime(e) >= t || daysUntil(new Date(e.date), now) === 0;
  return {
    upcoming: dated.filter(isUpcoming).sort((a, b) => examTime(a) - examTime(b)),
    past: dated.filter(e => !isUpcoming(e)).sort((a, b) => examTime(b) - examTime(a)),
    pending: exams.filter(e => !e.date)
  };
}

function nextExam(exams, now) {
  return splitExams(exams, now).upcoming[0] || null;
}

function attendanceRisk(used, limit) {
  if (!limit) return null;
  const ratio = used / limit;
  const level = ratio >= 0.75 ? "risk" : ratio >= 0.5 ? "warn" : "ok";
  return { used, limit, ratio, level };
}

function gradeSummary(grades) {
  const parts = grades.filter(g => g.score !== null && g.score !== undefined).map(g => `${g.label} ${g.score}`);
  if (parts.length === 0) parts.push("Henüz not yok");
  const final = grades.find(g => g.label === "Final");
  if (!final || final.score === null || final.score === undefined) parts.push("Final henüz yok");
  return parts.join(" · ");
}

const MOJIBAKE = [["Ã–", "Ö"], ["ÄŸ", "ğ"], ["Ä±", "ı"], ["Ã¼", "ü"], ["Ã§", "ç"], ["ÅŸ", "ş"], ["Ã¶", "ö"]];
const STAFF_ROWS = /Öğretim Elemanı|Not Giriş|Maddi Hata|Danışman/;

function fixText(s) {
  return MOJIBAKE.reduce((acc, [bad, good]) => acc.split(bad).join(good), s);
}

function studentCalendar(rows) {
  return rows.map(r => ({ ...r, name: fixText(r.name) })).filter(r => !STAFF_ROWS.test(r.name));
}

function parseDay(s) {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function validDate(s, now) {
  if (!s || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return now;
  const d = parseDay(s);
  const [y, m, day] = s.split("-").map(Number);
  if (d.getFullYear() !== y || d.getMonth() !== m - 1 || d.getDate() !== day) return now;
  d.setHours(9, 0, 0, 0);
  return d;
}

function daysUntil(date, now) {
  const a = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const b = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((a - b) / 86400000);
}

const DAY_NAMES_TR = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"];

function overlaps(a, b) {
  return a[0] === b[0] && a[1] < b[2] && b[1] < a[2];
}

/* Ders eklemeden önce kontrol: hepsini döndürür, boş dizi = eklenebilir. */
function checkAdd(course, enrolled, passed, maxCredits) {
  const errors = [];
  if (enrolled.some(c => c.code === course.code)) {
    errors.push({ type: "zaten", msg: `${course.code} zaten programında.`, data: { c: course.code } });
    return errors;
  }
  if (course.prereq && !passed.includes(course.prereq)) {
    errors.push({ type: "onkosul", msg: `Önce ${course.prereq} dersini geçmelisin.`, data: { c: course.prereq } });
  }
  const total = enrolled.reduce((s, c) => s + c.credits, 0) + course.credits;
  if (total > maxCredits) {
    errors.push({ type: "kredi", msg: `Bu dersle ${total} / ${maxCredits} kredi olur. Önce bir ders bırakmalısın.`, data: { a: total, b: maxCredits } });
  }
  for (const slot of course.slots) {
    const hit = enrolled.find(c => (c.slots || []).some(o => overlaps(slot, o)));
    if (hit) {
      errors.push({ type: "cakisma", msg: `${hit.code} ile ${DAY_NAMES_TR[slot[0]]} ${slot[1]}'da çakışıyor.`, data: { c: hit.code, dayIndex: slot[0], time: slot[1] } });
      break;
    }
  }
  return errors;
}

/* Açıklanan notların ağırlıklı ortalaması (şu ana kadarki). */
function currentAverage(grades) {
  const done = grades.filter(g => g.score !== null && g.score !== undefined);
  const w = done.reduce((s, g) => s + g.weight, 0);
  if (!w) return null;
  return Math.round(done.reduce((s, g) => s + g.score * g.weight, 0) / w);
}

/* Örnek harf notu ölçeği. */
const LETTERS = [[90, "AA"], [80, "BA"], [75, "BB"], [70, "CB"], [60, "CC"], [55, "DC"], [50, "DD"], [0, "FF"]];
function letterGrade(avg) {
  if (avg === null || avg === undefined) return "—";
  return LETTERS.find(([min]) => avg >= min)[1];
}

function toMin(hhmm) { const [h, m] = hhmm.split(":").map(Number); return h * 60 + m; }

/* Bugünkü derslerden şu an süren ya da sıradaki. minutes: bitişe / başlangıca kalan dakika. */
function classNow(classes, now) {
  const t = now.getHours() * 60 + now.getMinutes();
  const cur = classes.findIndex(c => toMin(c.start) <= t && t < toMin(c.end));
  if (cur >= 0) return { index: cur, kind: "now", minutes: toMin(classes[cur].end) - t };
  const nxt = classes.findIndex(c => toMin(c.start) > t);
  if (nxt >= 0) return { index: nxt, kind: "next", minutes: toMin(classes[nxt].start) - t };
  return null;
}

/* Devamsızlıkta en az kalan hak ve en kötü seviye. */
function hoursLeft(att) {
  if (!att.entered) return null;
  const parts = [attendanceRisk(att.theoreticalUsed, att.theoreticalLimit), attendanceRisk(att.labUsed, att.labLimit)].filter(Boolean);
  if (!parts.length) return null;
  const order = { ok: 0, warn: 1, risk: 2 };
  return {
    left: Math.min(...parts.map(p => p.limit - p.used)),
    level: parts.reduce((w, p) => order[p.level] > order[w] ? p.level : w, "ok")
  };
}

/* Riskli dersler önce, sonra kalan hakkı az olan; yoklaması girilmemiş (null) en sonda. */
function compareRisk(a, b) {
  const order = { risk: 0, warn: 1, ok: 2 };
  return (a ? order[a.level] : 3) - (b ? order[b.level] : 3) || (a?.left ?? 99) - (b?.left ?? 99);
}

function isSoon(date, now, days = 7) {
  const d = daysUntil(date, now);
  return d >= 0 && d <= days;
}

if (typeof module !== "undefined") module.exports = { weekdayIndex, todayClasses, nextExam, splitExams, attendanceRisk, gradeSummary, studentCalendar, daysUntil, fixText, parseDay, validDate, checkAdd, currentAverage, letterGrade, overlaps, classNow, hoursLeft, compareRisk, isSoon, toMin };
