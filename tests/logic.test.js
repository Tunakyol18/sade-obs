const test = require("node:test");
const assert = require("node:assert");
const { SCHEDULE_DATA } = require("../js/data.js");
const { todayClasses, nextExam, splitExams, attendanceRisk, gradeSummary, studentCalendar, daysUntil } = require("../js/logic.js");

test("todayClasses salı", () => { const r = todayClasses(SCHEDULE_DATA, new Date("2026-12-15T09:00")); assert.ok(r.length > 0); assert.ok(r.every(e => e.dayIndex === 1)); assert.deepEqual(r.map(e=>e.start), [...r.map(e=>e.start)].sort()); });
test("todayClasses pazar", () => assert.deepEqual(todayClasses(SCHEDULE_DATA, new Date("2026-12-20T09:00")), []));
test("nextExam yok", () => assert.equal(nextExam([{date:null}], new Date()), null));
test("nextExam en yakın", () => assert.equal(nextExam([{date:"2027-01-20T10:00"},{date:"2027-01-12T10:00"},{date:"2026-11-01T10:00"}], new Date("2026-12-15")).date, "2027-01-12T10:00"));
test("splitExams", () => { const s = splitExams([{date:null},{date:"2026-11-01T10:00"},{date:"2027-01-12T10:00"}], new Date("2026-12-15")); assert.equal(s.pending.length,1); assert.equal(s.past.length,1); assert.equal(s.upcoming.length,1); });
test("attendanceRisk limit 0", () => assert.equal(attendanceRisk(0,0), null));
test("attendanceRisk seviyeler", () => { assert.equal(attendanceRisk(3,12).level,"ok"); assert.equal(attendanceRisk(6,12).level,"warn"); assert.equal(attendanceRisk(9,12).level,"risk"); });
test("gradeSummary", () => { assert.equal(gradeSummary([{label:"Vize",score:70}]), "Vize 70 · Final henüz yok"); assert.equal(gradeSummary([{label:"Vize",score:null}]), "Henüz not yok · Final henüz yok"); assert.equal(gradeSummary([{label:"Vize",score:70},{label:"Final",score:80}]), "Vize 70 · Final 80"); });
test("studentCalendar", () => { const r = studentCalendar([{name:"Ders Kayıt"},{name:"Öğretim Elemanı Yoklama Girişi"},{name:"Yeni Ã–ÄŸrenci Ders Ekle/BÄ±rak"}]); assert.deepEqual(r.map(x=>x.name), ["Ders Kayıt","Yeni Öğrenci Ders Ekle/Bırak"]); });
test("daysUntil", () => assert.equal(daysUntil(new Date("2026-12-18T08:00"), new Date("2026-12-15T23:00")), 3));
test("parseDay yerel gece yarısı", () => { const { parseDay } = require("../js/logic.js"); const d = parseDay("2026-10-02"); assert.equal(d.getFullYear(), 2026); assert.equal(d.getMonth(), 9); assert.equal(d.getDate(), 2); assert.equal(d.getHours(), 0); });
test("bugün başlamış sınav hâlâ yaklaşan", () => { const s = splitExams([{date:"2026-12-15T09:00"}], new Date("2026-12-15T10:30")); assert.equal(s.upcoming.length, 1); assert.equal(s.past.length, 0); });
test("validDate geçersizde bugüne düşer", () => { const { validDate } = require("../js/logic.js"); const now = new Date(); assert.ok(!isNaN(validDate("abc", now))); assert.equal(validDate("2026-13-40", now), now); assert.equal(validDate("2026-12-15", now).getDate(), 15); assert.equal(validDate(null, now), now); });
