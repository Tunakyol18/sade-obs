/* Sade OBS — ekranlar ve yönlendirme. */

const DAY_NAMES = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"];
const DAY_SHORT = ["Pzt", "Sal", "Çar", "Per", "Cum"];
const MONTHS = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];

const params = new URLSearchParams(location.search);
const NOW = validDate(params.get("tarih"), new Date());

let programDay = weekdayIndex(NOW) > 4 ? 0 : weekdayIndex(NOW);

/* ---------- Biçimlendirme ---------- */
function fmtDate(d) { return `${d.getDate()} ${MONTHS[d.getMonth()]}`; }
function fmtDateLong(d) { return `${d.getDate()} ${MONTHS[d.getMonth()]} ${DAY_NAMES[weekdayIndex(d)]}`; }
function fmtTime(d) { return d.toTimeString().slice(0, 5); }
function fmtNum(d) { return d.toLocaleDateString("tr-TR"); }
function relDays(n) { return n === 0 ? "Bugün" : n === 1 ? "Yarın" : `${n} gün sonra`; }
function courseByCode(code) { return COURSES_DATA.find(c => c.code === code); }

function riskBar(r, unit = "saat") {
  return `<div class="small muted">${r.used} / ${r.limit} ${unit}</div>
    <div class="bar ${r.level === "ok" ? "" : r.level}" role="meter" aria-valuemin="0" aria-valuemax="${r.limit}" aria-valuenow="${r.used}" aria-label="${r.used} / ${r.limit} ${unit} devamsızlık"><span style="width:${Math.min(100, r.ratio * 100)}%"></span></div>`;
}

function attendanceRisks() {
  const out = [];
  COURSES_DATA.forEach(c => {
    if (!c.attendance.entered) return;
    const t = attendanceRisk(c.attendance.theoreticalUsed, c.attendance.theoreticalLimit);
    const l = attendanceRisk(c.attendance.labUsed, c.attendance.labLimit);
    [[t, "Teorik"], [l, "Uygulama"]].forEach(([r, kind]) => { if (r) out.push({ course: c, kind, r }); });
  });
  return out;
}

/* ---------- Ekranlar ---------- */
const VIEWS = {
  bugun() {
    const classes = todayClasses(SCHEDULE_DATA, NOW);
    let classesHtml;
    if (classes.length) {
      classesHtml = `<ul class="list">${classes.map(e => `<li><button type="button" class="row" data-class="${SCHEDULE_DATA.indexOf(e)}">
        <span class="time">${e.start}</span><span class="grow"><span class="code">${e.code}</span> <span class="muted">${e.name}</span></span>
        <span class="small muted">${e.room}</span></button></li>`).join("")}</ul>`;
    } else {
      let i = weekdayIndex(NOW) + 1; if (i > 4) i = 0;
      classesHtml = `<p class="empty">Bugün dersin yok. Sıradaki ders günün: <strong>${DAY_NAMES[i]}</strong>.</p>`;
    }

    const ex = nextExam(EXAMS_DATA, NOW);
    const examHtml = ex
      ? `<p class="big">${ex.code} · ${ex.type}</p><p class="muted">${fmtDateLong(new Date(ex.date))}, ${fmtTime(new Date(ex.date))} · ${ex.room || "Salon açıklanmadı"}</p>
         <span class="pill">${relDays(daysUntil(new Date(ex.date), NOW))}</span>`
      : `<p class="empty">Yakında sınav yok.</p>`;

    const risky = attendanceRisks().filter(x => x.r.level !== "ok");
    const riskHtml = risky.length ? `<section class="card"><h2>Devamsızlık</h2>${risky.map(x => `
      <div class="row"><div class="grow"><span class="code">${x.course.code}</span> <span class="muted small">${x.kind}</span>
      ${x.r.level === "risk" ? `<span class="pill risk">Limite yakın</span>` : ""}${riskBar(x.r)}</div></div>`).join("")}</section>` : "";

    const ann = ANNOUNCEMENTS_DATA[0];
    return `<p class="muted">Merhaba ${STUDENT_DATA.firstName} · ${fmtDateLong(NOW)}</p>
      <section class="card"><h2>Bugünkü dersler</h2>${classesHtml}</section>
      <section class="card"><h2>Sıradaki sınav</h2>${examHtml}</section>
      ${riskHtml}
      ${ann ? `<section class="card"><h2>Son duyuru</h2><p>${ann.title}</p><p class="small muted">${fmtNum(parseDay(ann.date))}</p></section>` : ""}`;
  },

  program() {
    const today = weekdayIndex(NOW);
    const list = SCHEDULE_DATA.filter(e => e.dayIndex === programDay).sort((a, b) => a.start.localeCompare(b.start));
    const days = DAY_SHORT.map((d, i) => `<button type="button" data-day="${i}" aria-pressed="${i === programDay}">${d}</button>`).join("");
    const dayList = list.length
      ? `<ul class="list">${list.map(e => `<li><button type="button" class="row" data-class="${SCHEDULE_DATA.indexOf(e)}">
          <span class="time">${e.start}</span><span class="grow"><span class="code">${e.code}</span><br><span class="small muted">${e.name}</span></span>
          <span class="small muted">${e.room}</span></button></li>`).join("")}</ul>`
      : `<p class="empty">Bu gün dersin yok.</p>`;
    const week = DAY_SHORT.map((_, i) => `<div class="col ${i === today ? "today" : ""}"><h3>${DAY_NAMES[i]}${i === today ? " · bugün" : ""}</h3>
      ${SCHEDULE_DATA.filter(e => e.dayIndex === i).sort((a, b) => a.start.localeCompare(b.start)).map(e => `
        <button type="button" class="slot ${e.type === "Uygulama" ? "lab" : ""}" data-class="${SCHEDULE_DATA.indexOf(e)}">
        <span class="small muted">${e.start}–${e.end}</span><br><span class="code">${e.code}</span><br><span class="small">${e.room}</span></button>`).join("")}</div>`).join("");
    return `<div class="days" role="group" aria-label="Gün seç">${days}</div>
      <section class="card day-list"><h2>${DAY_NAMES[programDay]}</h2>${dayList}</section>
      <div class="week">${week}</div>
      <p class="small muted">Yeşil kenarlı dersler uygulama/laboratuvar saatidir.</p>`;
  },

  notlar() {
    return `<p class="muted">Genel ortalaman: <strong>${STUDENT_DATA.agno.toFixed(2)}</strong></p>
      <section class="card"><ul class="list">${COURSES_DATA.map(c => `<li><button type="button" class="row" data-grade="${c.code}">
        <span class="grow"><span class="code">${c.code}</span> <span class="muted">${c.name}</span><br>
        <span class="small">${gradeSummary(c.grades)}</span></span><span class="chev" aria-hidden="true">›</span></button></li>`).join("")}</ul></section>`;
  },

  sinavlar() {
    const s = splitExams(EXAMS_DATA, NOW);
    const item = e => { const d = new Date(e.date); return `<li class="row"><span class="grow"><span class="code">${e.code}</span> · ${e.type}<br>
      <span class="small muted">${fmtDateLong(d)}, ${fmtTime(d)} · ${e.room || "Salon açıklanmadı"}</span></span>
      ${daysUntil(d, NOW) >= 0 ? `<span class="pill">${relDays(daysUntil(d, NOW))}</span>` : ""}</li>`; };
    return `<section class="card"><h2>Yaklaşan</h2>${s.upcoming.length ? `<ul class="list">${s.upcoming.map(item).join("")}</ul>` : `<p class="empty">Yaklaşan sınav yok.</p>`}</section>
      ${s.pending.length ? `<section class="card"><details><summary>Tarihi henüz açıklanmadı (${s.pending.length})</summary>
        <ul class="list">${s.pending.map(e => `<li class="row"><span class="grow"><span class="code">${e.code}</span> · ${e.type}</span><span class="pill grey">Bekleniyor</span></li>`).join("")}</ul></details></section>` : ""}
      ${s.past.length ? `<section class="card"><details><summary>Geçmiş sınavlar (${s.past.length})</summary><ul class="list">${s.past.map(item).join("")}</ul></details></section>` : ""}`;
  },

  daha(sub) {
    if (sub && SUBPAGES[sub]) return `<a class="back" href="#daha">‹ Daha</a>` + SUBPAGES[sub].render();
    return `<section class="card"><ul class="list">${Object.entries(SUBPAGES).map(([k, p]) => `<li><a class="row" href="#daha/${k}">
      <span class="grow">${p.title}</span><span class="chev" aria-hidden="true">›</span></a></li>`).join("")}
      <li><a class="row" href="notlar.html"><span class="grow">Tasarım Notları <span class="small muted">(HCI dersi)</span></span><span class="chev" aria-hidden="true">›</span></a></li></ul></section>`;
  }
};

const SUBPAGES = {
  devamsizlik: { title: "Devamsızlık", render() {
    return `<section class="card"><ul class="list">${COURSES_DATA.map(c => {
      if (!c.attendance.entered) return `<li class="row"><span class="grow"><span class="code">${c.code}</span><br><span class="small muted">Yoklama henüz girilmedi</span></span></li>`;
      const t = attendanceRisk(c.attendance.theoreticalUsed, c.attendance.theoreticalLimit);
      const l = attendanceRisk(c.attendance.labUsed, c.attendance.labLimit);
      return `<li class="row"><span class="grow"><span class="code">${c.code}</span> <span class="small muted">${c.name}</span>
        ${t ? `<div class="small" style="margin-top:6px">Teorik</div>${riskBar(t)}` : ""}
        ${l ? `<div class="small" style="margin-top:6px">Uygulama</div>${riskBar(l)}` : ""}</span></li>`;
    }).join("")}</ul></section><p class="small muted">Limiti aşarsan dersten devamsızlıktan kalırsın.</p>`;
  } },
  kayit: { title: "Ders Kaydı", render() {
    const addDrop = studentCalendar(CALENDAR_DATA).find(r => r.name === "Ders Ekle/Bırak");
    const closed = addDrop && new Date(addDrop.end + "T23:59") < NOW;
    const total = COURSES_DATA.reduce((s, c) => s + c.credits, 0);
    return `<section class="card"><h2>Bu dönem</h2><p class="big">${total} / ${STUDENT_DATA.maxCredits} kredi</p>
      <ul class="list">${COURSES_DATA.map(c => `<li class="row"><span class="grow"><span class="code">${c.code}</span> <span class="muted">${c.name}</span></span><span class="small muted">${c.credits} kr</span></li>`).join("")}</ul></section>
      <section class="card"><h2>Ekle / Bırak</h2>${closed
        ? `<p>Ders ekle/bırak dönemi <strong>${fmtNum(parseDay(addDrop.end))}</strong> tarihinde kapandı.</p><p class="small muted">Sonraki kayıt dönemi akademik takvimde duyurulacak.</p>`
        : `<p>Ders ekle/bırak dönemi açık.</p>`}</section>`;
  } },
  takvim: { title: "Akademik Takvim", render() {
    const rows = studentCalendar(CALENDAR_DATA).sort((a, b) => a.start.localeCompare(b.start));
    const isPast = r => new Date((r.end || r.start) + "T23:59") < NOW;
    const line = r => `<li class="row"><span class="grow">${r.name}<br><span class="small muted">${fmtNum(parseDay(r.start))}${r.end ? " – " + fmtNum(parseDay(r.end)) : ""}</span></span></li>`;
    const up = rows.filter(r => !isPast(r)), past = rows.filter(isPast);
    return `<section class="card"><h2>Yaklaşan</h2>${up.length ? `<ul class="list">${up.map(line).join("")}</ul>` : `<p class="empty">Yaklaşan tarih yok.</p>`}</section>
      <section class="card"><details><summary>Geçmiş (${past.length})</summary><ul class="list">${past.map(line).join("")}</ul></details></section>`;
  } },
  harc: { title: "Harç ve Ödemeler", render() {
    return `<section class="card"><p class="big">${STUDENT_DATA.scholarship}sun — ödenecek tutar yok.</p></section>
      <section class="card"><h2>Son hareketler</h2><ul class="list">${PAYMENTS_DATA.map(p => `<li class="row"><span class="grow">${p.text}<br><span class="small muted">${fmtNum(parseDay(p.date))}</span></span><span>${p.amount.toFixed(2)} ₺</span></li>`).join("")}</ul></section>`;
  } },
  belgeler: { title: "Belgeler", render() {
    return `<section class="card"><p>Belge talebi şu an <strong>kapalı</strong>.</p>
      <p class="small muted">Acil bir belge için Öğrenci İşleri'ne başvurabilirsin.</p>
      <button type="button" class="btn" disabled>Öğrenci belgesi iste</button></section>`;
  } },
  profil: { title: "Profil", render() {
    const s = STUDENT_DATA;
    return `<section class="card"><p class="big">${s.name}</p><dl class="kv">
      <dt>Numara</dt><dd>${s.id}</dd><dt>Bölüm</dt><dd>${s.department}</dd><dt>Sınıf</dt><dd>${s.grade}</dd><dt>Kayıt</dt><dd>${s.enrollmentDate}</dd></dl></section>
      <section class="card"><h2>Danışman</h2><p>${s.advisor.name}</p><dl class="kv">
      <dt>E-posta</dt><dd><a href="mailto:${s.advisor.email}">${s.advisor.email}</a></dd><dt>Oda</dt><dd>${s.advisor.office}</dd><dt>Görüşme</dt><dd>${s.advisor.hours}</dd></dl></section>`;
  } },
  gorunum: { title: "Görünüm", render() {
    const dark = document.documentElement.dataset.theme === "dark";
    const scale = localStorage.getItem("obs-yazi") || "1";
    return `<section class="card"><div class="row" style="border:0"><span class="grow">Karanlık mod</span>
      <button type="button" class="switch" role="switch" aria-checked="${dark}" data-action="theme">${dark ? "Açık" : "Kapalı"}</button></div>
      <div class="row"><span class="grow">Yazı boyutu</span><div class="seg" role="group" aria-label="Yazı boyutu">
      ${[["0.9", "A−"], ["1", "A"], ["1.15", "A+"]].map(([v, l]) => `<button type="button" data-scale="${v}" aria-pressed="${v === scale}">${l}</button>`).join("")}</div></div></section>`;
  } }
};

/* ---------- Alt panel ---------- */
let sheetOpener = null;
function openSheet(html) {
  sheetOpener = document.activeElement;
  document.getElementById("sheet-body").innerHTML = html;
  const s = document.getElementById("sheet");
  s.hidden = false;
  s.querySelector(".sheet-close").focus();
}
function closeSheet() {
  const s = document.getElementById("sheet");
  if (s.hidden) return;
  s.hidden = true;
  if (sheetOpener && document.contains(sheetOpener)) sheetOpener.focus();
  sheetOpener = null;
}

function classSheet(e) {
  return `<h3 id="sheet-title">${e.code}</h3><p class="muted">${e.name}</p><dl class="kv">
    <dt>Gün</dt><dd>${DAY_NAMES[e.dayIndex]}, ${e.start}–${e.end}</dd><dt>Salon</dt><dd>${e.room}</dd>
    <dt>Hoca</dt><dd>${e.instructor}</dd><dt>Tür</dt><dd>${e.type}</dd></dl>`;
}
function gradeSheet(c) {
  return `<h3 id="sheet-title">${c.code}</h3><p class="muted">${c.name}</p>
    <table class="simple"><thead><tr><th>Sınav</th><th>Ağırlık</th><th>Notun</th><th>Sınıf ort.</th></tr></thead><tbody>
    ${c.grades.map(g => `<tr><td>${g.label}</td><td>%${g.weight}</td><td>${g.score ?? "<span class='muted'>—</span>"}</td><td>${g.avg ?? "<span class='muted'>—</span>"}</td></tr>`).join("")}
    </tbody></table>`;
}

/* ---------- Yönlendirme ---------- */
const TITLES = { bugun: "Bugün", program: "Ders Programı", notlar: "Notlar", sinavlar: "Sınavlar", daha: "Daha" };

function render() {
  const [tab, sub] = location.hash.slice(1).split("/");
  const key = VIEWS[tab] ? tab : "bugun";
  document.getElementById("view").innerHTML = VIEWS[key](sub);
  const title = key === "daha" && SUBPAGES[sub] ? SUBPAGES[sub].title : TITLES[key];
  document.getElementById("title").textContent = title;
  document.title = `${title} · OBS`;
  document.querySelectorAll("[data-tab]").forEach(a => {
    if (a.dataset.tab === key) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  });
}

function applyPrefs() {
  document.documentElement.dataset.theme = localStorage.getItem("obs-tema") || "light";
  document.documentElement.style.setProperty("--font-scale", localStorage.getItem("obs-yazi") || "1");
}

document.addEventListener("click", ev => {
  if (ev.target === document.getElementById("sheet")) return closeSheet();
  const t = ev.target.closest("[data-class],[data-grade],[data-day],[data-action],[data-scale],.sheet-close");
  if (!t) return;
  if (t.matches(".sheet-close")) return closeSheet();
  if (t.dataset.class) return openSheet(classSheet(SCHEDULE_DATA[+t.dataset.class]));
  if (t.dataset.grade) return openSheet(gradeSheet(courseByCode(t.dataset.grade)));
  if (t.dataset.day) { programDay = +t.dataset.day; return render(); }
  if (t.dataset.action === "theme") {
    localStorage.setItem("obs-tema", document.documentElement.dataset.theme === "dark" ? "light" : "dark");
    applyPrefs(); return render();
  }
  if (t.dataset.scale) { localStorage.setItem("obs-yazi", t.dataset.scale); applyPrefs(); return render(); }
});
document.addEventListener("keydown", ev => {
  const s = document.getElementById("sheet");
  if (s.hidden) return;
  if (ev.key === "Escape") return closeSheet();
  if (ev.key === "Tab") {
    const f = [...s.querySelectorAll("button, a[href], [tabindex]:not([tabindex='-1'])")];
    const first = f[0], last = f[f.length - 1];
    if (ev.shiftKey && document.activeElement === first) { ev.preventDefault(); last.focus(); }
    else if (!ev.shiftKey && document.activeElement === last) { ev.preventDefault(); first.focus(); }
    else if (!s.contains(document.activeElement)) { ev.preventDefault(); first.focus(); }
  }
});
window.addEventListener("hashchange", () => { closeSheet(); render(); window.scrollTo(0, 0); });

applyPrefs();
render();
