/* Sade OBS — ekranlar ve yönlendirme. */


const params = new URLSearchParams(location.search);
const NOW = validDate(params.get("tarih"), new Date());

let programDay = weekdayIndex(NOW) > 4 ? 0 : weekdayIndex(NOW);
let programMode = localStorage.getItem("obs-program") || (matchMedia("(min-width: 900px)").matches ? "hafta" : "gun");
let gradesTerm = STUDENT_DATA.term;
const INITIALS = STUDENT_DATA.name.split(" ").map(w => w[0]).join("").slice(0, 2);

/* Çizgi simgeler (emoji yerine; her cihazda aynı görünür). */
const svg = d => `<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICON = {
  calendar: svg('<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>'),
  register: svg('<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M12 10v6M9 13h6"/>'),
  clock: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  card: svg('<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h4"/>'),
  mail: svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'),
  pin: svg('<path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/>'),
  alert: svg('<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17.2v.1"/>'),
  ok: svg('<path d="M5 12.5l4.5 4.5L19 7"/>'),
};

/* Ders kaydı taslağı (danışman onayına kadar sadece bu oturumda). */
const slotsOf = code => SCHEDULE_DATA.filter(e => e.code === code).map(e => [e.dayIndex, e.start, e.end]);
const reg = {
  demoOpen: false,
  list: COURSES_DATA.map(c => ({ code: c.code, name: c.name, credits: c.credits, slots: slotsOf(c.code) })),
  added: new Set(),
  msg: {},
  query: "",
  sent: false
};

/* ---------- Biçimlendirme ---------- */
function fmtDate(d) { return `${d.getDate()} ${loc().months[d.getMonth()]}`; }
function fmtDateLong(d) { return loc().long(d.getDate(), loc().months[d.getMonth()], loc().days[weekdayIndex(d)]); }
function fmtTime(d) { return d.toTimeString().slice(0, 5); }
function fmtNum(d) {
  const p = n => String(n).padStart(2, "0"), L = loc();
  return `${p(d.getDate())}${L.dot}${p(d.getMonth() + 1)}${L.dot}${d.getFullYear()}`;
}
function relDays(n) { return n === 0 ? T("today") : n === 1 ? T("tomorrow") : T("inDays", { n }); }
function dec(x, digits = 2) { return Number(x).toFixed(digits).replace(".", loc().dec); }
function unitDur(m) { const u = loc().units; return m >= 60 ? `${Math.floor(m / 60)} ${u[0]}${m % 60 ? " " + (m % 60) + " " + u[1] : ""}` : `${m} ${u[1]}`; }
function errMsg(e) {
  const x = e.data || {};
  if (e.type === "zaten") return T("errExists", x);
  if (e.type === "onkosul") return T("errPrereq", x);
  if (e.type === "kredi") return T("errCredit", x);
  if (e.type === "cakisma") return T("errClash", { c: x.c, day: loc().days[x.dayIndex], time: x.time });
  return e.msg;
}
function courseByCode(code) { return COURSES_DATA.find(c => c.code === code); }

function riskBar(r, unit = "") {
  return `<div class="small muted">${r.used} / ${r.limit} ${unit}</div>
    <div class="bar ${r.level === "ok" ? "" : r.level}" role="meter" aria-valuemin="0" aria-valuemax="${r.limit}" aria-valuenow="${r.used}" aria-label="${r.used} / ${r.limit} ${unit} ${T("nav_devamsizlik")}"><span style="width:${Math.min(100, r.ratio * 100)}%"></span></div>`;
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
      const st = classNow(classes, NOW);
      const dur = unitDur;
      classesHtml = `<ul class="list compact">${classes.map((e, i) => {
        const hit = st && st.index === i;
        const past = st ? i < st.index : true;
        const tag = hit ? (st.kind === "now" ? `<span class="pill">${T("now", { t: dur(st.minutes) })}</span>` : `<span class="pill">${T("next", { t: dur(st.minutes) })}</span>`) : "";
        return `<li><button type="button" class="row class-row${hit ? " hl" : ""}${past ? " past" : ""}" data-class="${SCHEDULE_DATA.indexOf(e)}">
          <span class="time"><span aria-hidden="true">${e.start}<span class="end">${e.end}</span></span><span class="sr-only">${e.start}–${e.end}</span></span>
          <span class="grow"><strong class="cname">${X(e.name)}</strong><br><span class="small muted">${e.code} · ${X(e.room)}</span>${tag ? `<br>${tag}` : ""}</span>
          <span class="chev" aria-hidden="true">›</span></button></li>`;
      }).join("")}</ul>`;
    } else {
      let i = weekdayIndex(NOW) + 1; if (i > 4) i = 0;
      classesHtml = `<p class="empty">${T("noClassToday", { day: `<strong>${loc().days[i]}</strong>` })}</p>`;
    }

    const ex = nextExam(EXAMS_DATA, NOW);
    const examHtml = ex
      ? `<p class="big">${ex.code} · ${X(ex.type)}</p><p class="muted">${fmtDateLong(new Date(ex.date))}, ${fmtTime(new Date(ex.date))} · ${X(ex.room) || T("roomTba")}</p>
         <span class="pill${isSoon(new Date(ex.date), NOW) ? " warn" : ""}">${relDays(daysUntil(new Date(ex.date), NOW))}</span>`
      : `<p class="empty">${T("noExam")}</p>`;

    const risky = COURSES_DATA.map(c => ({ c, h: hoursLeft(c.attendance) })).filter(x => x.h && x.h.level !== "ok").sort((x, y) => compareRisk(x.h, y.h));
    const riskHtml = risky.length ? `<section class="card"><h2>${T("nav_devamsizlik")} <a class="more" href="#devamsizlik">${T("all")} ›</a></h2>
      <ul class="list">${risky.map(x => `<li class="row"><span class="grow"><span class="code">${x.c.code}</span> <span class="small muted">${X(x.c.name)}</span></span>
        <span class="left ${x.h.level}">${x.h.level === "risk" ? ICON.alert : ""}${T("hoursLeftLong", { n: x.h.left })}</span></li>`).join("")}</ul></section>` : "";

    const S = STUDENT_DATA;
    const quick = (href, ico, label) => `<li><a class="row quick-row" href="${href}">${ico}<span class="grow">${label}</span><span class="chev" aria-hidden="true">›</span></a></li>`;
    const anns = ANNOUNCEMENTS_DATA.slice(0, 3).map((a, i) => `<li class="ann"><span class="dot ${i === 0 ? "new" : ""}" aria-hidden="true"></span>
      <span class="grow">${X(a.title)}<br><span class="small muted">${fmtNum(parseDay(a.date))}</span></span></li>`).join("");
    return `<section class="hero">
        <h2 class="hero-hi">${T("hello", { name: S.firstName })}</h2>
        <p>${X(S.department)}&nbsp;· ${XYear(S.grade).replace(/ /g, "&nbsp;")}</p>
        <p class="hero-meta"><a href="#notlar">${T("gpa")} ${dec(S.agno)}</a><span aria-hidden="true">·</span><a href="#program">${T("nCourses", { n: COURSES_DATA.length })}</a></p>
      </section>
      <section class="card"><h2>${T("todayClasses")} <a class="more" href="#program">${T("allSchedule")} ›</a></h2>${classesHtml}</section>
      <div class="two-col">
        <section class="card"><h2>${T("nextExam")}</h2>${examHtml}</section>
        ${riskHtml}
      </div>
      <section class="card"><h2>${T("quick")}</h2><ul class="list quick">
        ${quick("#daha/kayit", ICON.register, T("qaReg"))}
        ${quick("#daha/takvim", ICON.calendar, T("qaCal"))}
        ${quick("#daha/harc", ICON.card, T("qaFees"))}
      </ul></section>
      <div class="two-col">
        <section class="card"><h2>${T("announcements")}</h2><ul class="list compact">${anns}</ul></section>
        <section class="card"><h2>${T("advisor")} <a class="more" href="#daha/profil">${T("detail")} ›</a></h2>
          <div class="adv"><span class="avatar sm" aria-hidden="true">${S.advisor.name.split(" ").filter(w => w[0] === w[0].toUpperCase()).slice(-2).map(w => w[0]).join("")}</span>
          <span class="grow"><strong>${X(S.advisor.name)}</strong><br><a class="small" href="mailto:${S.advisor.email}">${ICON.mail} ${S.advisor.email}</a><br><span class="small muted">${ICON.pin} ${X(S.advisor.office)}</span></span></div></section>
      </div>`;
  },

  program() {
    const today = weekdayIndex(NOW);
    const sorted = i => SCHEDULE_DATA.filter(e => e.dayIndex === i).sort((a, b) => a.start.localeCompare(b.start));
    const rowsOf = list => list.length ? `<ul class="list">${list.map(e => `<li><button type="button" class="row" data-class="${SCHEDULE_DATA.indexOf(e)}">
        <span class="time">${e.start}</span><span class="grow"><span class="code">${e.code}</span><br><span class="small muted">${X(e.name)}</span></span>
        <span class="small muted">${X(e.room)}</span></button></li>`).join("")}</ul>` : `<p class="empty">${T("noClassDay")}</p>`;
    const toggle = `<div class="toolbar"><div class="seg" role="group" aria-label="${T("viewLabel")}">
      <button type="button" data-mode="gun" aria-pressed="${programMode === "gun"}">${T("modeDay")}</button>
      <button type="button" data-mode="hafta" aria-pressed="${programMode === "hafta"}">${T("modeWeek")}</button></div>
      </div>`;
    if (programMode === "gun") {
      const days = loc().short.map((d, i) => `<button type="button" data-day="${i}" aria-pressed="${i === programDay}">${d}</button>`).join("");
      return `<a class="back" href="#daha">${T("back")}</a>${toggle}<div class="days" role="group" aria-label="${T("pickDay")}">${days}</div>
        <section class="card"><h2>${loc().days[programDay]}${programDay === today ? T("todaySuffix") : ""}</h2>${rowsOf(sorted(programDay))}</section>`;
    }
    const cols = loc().short.map((d, i) => `<div class="wk-col${i === today ? " today" : ""}" role="listitem">
      <h3><span class="wide-only">${loc().days[i]}</span><span class="narrow-only">${d}</span></h3>
      ${sorted(i).map(e => `<button type="button" class="wk-card ${e.type === "Uygulama" ? "lab" : ""}" data-class="${SCHEDULE_DATA.indexOf(e)}" aria-label="${loc().days[i]} ${e.start}–${e.end} ${e.code} ${X(e.room)}">
        <span class="time">${e.start}<span class="end">${e.end}</span></span>
        <span class="code">${e.code.split(" ").map(x => `<span>${x}</span>`).join(" ")}</span>
        <span class="room">${X(e.room)}</span></button>`).join("") || `<span class="wk-empty">—</span>`}</div>`).join("");
    return `<a class="back" href="#daha">${T("back")}</a>${toggle}<div class="week-cols" role="list">${cols}</div>
      <p class="small muted">${T("weekHint")}</p>`;
  },

  notlar() {
    const sc = g => g ? (g.score ?? `<span class="muted">–</span>`) : `<span class="muted">·</span>`;
    /* Masaüstünde her değerlendirme türü kendi sütununda; puanın altında ağırlığı. */
    const KINDS = ["Quiz", "Ödev", "Proje"].filter(k => COURSES_DATA.some(c => c.grades.some(g => g.label === k)));
    const scw = g => g ? `${g.score ?? `<span class="muted">–</span>`}<span class="w">%${g.weight}</span>` : `<span class="muted">·</span>`;
    const rows = COURSES_DATA.map(c => {
      const vize = c.grades.find(g => g.label === "Vize");
      const fin = c.grades.find(g => g.label === "Final");
      const others = c.grades.filter(g => g !== vize && g !== fin);
      const avg = currentAverage(c.grades);
      const done = fin && fin.score !== null && fin.score !== undefined;
      return `<tr data-grade="${c.code}" tabindex="0" role="button" aria-label="${T("detailAria", { code: c.code })}">
        <td class="course"><span class="code">${c.code}</span><span class="name">${X(c.name)}</span>${others.length ? `<span class="extra">${others.map(g => `${X(g.label)} ${g.score ?? "–"}`).join(" · ")}</span>` : ""}</td>
        <td class="n"><span class="narrow">${sc(vize)}</span><span class="wide-in">${scw(vize)}</span></td>
        ${KINDS.map(k => `<td class="n wide">${scw(c.grades.find(g => g.label === k))}</td>`).join("")}
        <td class="n"><span class="narrow">${sc(fin)}</span><span class="wide-in">${scw(fin)}</span></td>
        <td class="n"><strong>${avg ?? `<span class="muted">–</span>`}</strong></td>
        <td class="n">${done ? `<strong>${letterGrade(avg)}</strong>` : `<span class="muted">–</span>`}</td>
        <td class="wide">${done ? `<span class="pill">${T("completed")}</span>` : `<span class="pill grey">${T("ongoing")}</span>`}</td>
        <td class="chev" aria-hidden="true">›</td></tr>`;
    }).join("");
    const picker = `<div class="toolbar"><label class="small muted" for="term-select">${T("termLabel")}</label>
      <select id="term-select" class="field" data-action="term">
      ${[STUDENT_DATA.term, ...PAST_TERMS.map(p => p.term)].map(o => `<option value="${o}" ${o === gradesTerm ? "selected" : ""}>${XTerm(o)}</option>`).join("")}</select>
      <span class="small">${T("gpa")} <strong>${dec(STUDENT_DATA.agno)}</strong></span></div>`;
    const past = PAST_TERMS.find(t => t.term === gradesTerm);
    if (past) {
      const credits = past.courses.reduce((s, c) => s + c.credits, 0);
      return `${picker}<div class="card tt-wrap"><table class="grades" role="table"><thead role="rowgroup"><tr role="row"><th role="columnheader">${T("course")}</th><th class="n" role="columnheader">${T("credit")}</th><th class="n" role="columnheader">${T("letter")}</th><th class="n" role="columnheader">${T("status")}</th></tr></thead><tbody role="rowgroup">
        ${past.courses.map(c => `<tr class="static" role="row"><td class="course" role="cell"><span class="code">${c.code}</span><span class="name">${X(c.name)}</span></td>
          <td class="n" role="cell">${c.credits}</td><td class="n" role="cell"><strong>${c.letter}</strong></td>
          <td class="n" role="cell">${c.letter === "FF" ? `<span class="pill risk">${T("failed")}</span>` : `<span class="pill">${T("passed")}</span>`}</td></tr>`).join("")}
        </tbody></table></div>
        <p class="small muted">${T("termGpa")}: <strong>${dec(past.gpa)}</strong> · ${T("nCredits", { n: credits })}</p>`;
    }
    return `${picker}
      <div class="card tt-wrap"><table class="grades"><thead><tr><th>${T("course")}</th><th class="n">${T("midterm")}</th>${KINDS.map(k => `<th class="n wide">${X(k)}</th>`).join("")}<th class="n">${T("final")}</th>
      <th class="n">${T("avg")}</th><th class="n">${T("letter")}</th><th class="wide">${T("status")}</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>
      <p class="small muted">${T("gradesHint")}</p>`;
  },

  sinavlar() {
    const s = splitExams(EXAMS_DATA, NOW);
    const item = e => { const d = new Date(e.date); return `<li class="row${isSoon(d, NOW) ? " hl-soon" : ""}"><span class="grow"><span class="code">${e.code}</span> · ${X(e.type)}<br>
      <span class="small muted">${fmtDateLong(d)}, ${fmtTime(d)} · ${X(e.room) || T("roomTba")}</span></span>
      ${daysUntil(d, NOW) >= 0 ? `<span class="pill${isSoon(d, NOW) ? " warn" : ""}">${isSoon(d, NOW) ? ICON.clock : ""}${relDays(daysUntil(d, NOW))}</span>` : ""}</li>`; };
    return `<section class="card"><h2>${T("upcoming")}</h2>${s.upcoming.length ? `<ul class="list">${s.upcoming.map(item).join("")}</ul>` : `<p class="empty">${T("noUpcoming")}</p>`}</section>
      ${s.pending.length ? `<section class="card"><details><summary>${T("pendingN", { n: s.pending.length })}</summary>
        <ul class="list">${s.pending.map(e => `<li class="row"><span class="grow"><span class="code">${e.code}</span> · ${X(e.type)}</span><span class="pill grey">${T("waiting")}</span></li>`).join("")}</ul></details></section>` : ""}
      ${s.past.length ? `<section class="card"><details><summary>${T("pastN", { n: s.past.length })}</summary><ul class="list">${s.past.map(item).join("")}</ul></details></section>` : ""}`;
  },

  devamsizlik() {
    const frac = (u, l) => l ? `${u}/${l}` : `<span class="muted">–</span>`;
    const rows = [...COURSES_DATA].sort((x, y) => compareRisk(hoursLeft(x.attendance), hoursLeft(y.attendance))).map(c => {
      const at = c.attendance, h = hoursLeft(at);
      const worst = [attendanceRisk(at.theoreticalUsed, at.theoreticalLimit), attendanceRisk(at.labUsed, at.labLimit)].filter(Boolean).sort((p, q) => q.ratio - p.ratio)[0];
      const left = !at.entered ? `<span class="small muted">${T("notEntered")}</span>`
        : `<span class="left ${h.level}">${h.level === "risk" ? ICON.alert : ""}${T("hoursLeft", { n: h.left })}</span>`;
      return `<tr class="${h && h.level === "risk" ? "hl-risk" : ""}" role="row">
        <td class="course" role="cell"><span class="code">${c.code}</span><span class="name">${X(c.name)}</span>
          ${at.entered && worst ? `<div class="bar thin ${worst.level === "ok" ? "" : worst.level}"><span style="width:${Math.min(100, worst.ratio * 100)}%"></span></div>` : ""}</td>
        <td class="n" role="cell">${at.entered ? frac(at.theoreticalUsed, at.theoreticalLimit) : "–"}</td>
        <td class="n" role="cell">${at.entered ? frac(at.labUsed, at.labLimit) : "–"}</td>
        <td class="n" role="cell">${left}</td></tr>`;
    }).join("");
    return `<div class="card tt-wrap"><table class="grades att" role="table"><thead role="rowgroup"><tr role="row"><th role="columnheader">${T("course")}</th><th class="n" role="columnheader">${T("theory")}</th><th class="n" role="columnheader">${T("labShort")}</th><th class="n" role="columnheader">${T("remaining")}</th></tr></thead>
      <tbody role="rowgroup">${rows}</tbody></table></div>
      <p class="small muted">${T("absHint")}</p>`;
  },

  daha(sub) {
    if (sub && SUBPAGES[sub]) return `<a class="back" href="#daha">${T("back")}</a>` + SUBPAGES[sub].render();
    return `<section class="card"><ul class="list"><li><a class="row" href="#daha/anket"><span class="grow"><strong>${T("t_anket")}</strong></span><span class="pill">12</span><span class="chev" aria-hidden="true">›</span></a></li><li><a class="row" href="#program"><span class="grow">${T("schedule")}</span><span class="chev" aria-hidden="true">›</span></a></li>${Object.entries(SUBPAGES).filter(([k]) => k !== "anket").map(([k, p]) => `<li><a class="row" href="#daha/${k}">
      <span class="grow">${T("t_" + k)}</span><span class="chev" aria-hidden="true">›</span></a></li>`).join("")}
      <li><a class="row" href="notlar.html"><span class="grow">${T("designNotes")} <span class="small muted">${T("hci")}</span></span><span class="chev" aria-hidden="true">›</span></a></li></ul></section>`;
  }
};

/* ---------- Anket (Sade OBS Kullanılabilirlik ve Memnuniyet Anketi, 12 soru) ---------- */
const SURVEY = [
  { id: "q1", kind: "opts", opts: ["daily", "several", "weekly", "less", "never"] },
  { id: "q2", kind: "scale", lo: "lo_vdiff", hi: "hi_veasy" },
  { id: "q3", kind: "scale", lo: "lo_vdiff", hi: "hi_veasy" },
  { id: "q4", kind: "scale", lo: "lo_vdis", hi: "hi_vsat" },
  { id: "q5", kind: "scale", lo: "lo_vdis", hi: "hi_vsat", na: true },
  { id: "q6", kind: "scale", lo: "lo_nodiff", hi: "hi_vdiff", na: true },
  { id: "q7", kind: "scale", lo: "lo_vdiff", hi: "hi_veasy", na: true },
  { id: "q8", kind: "scale", lo: "lo_vpoor", hi: "hi_exc" },
  { id: "q9", kind: "text" }, { id: "q10", kind: "text" }, { id: "q11", kind: "text" }, { id: "q12", kind: "text" }
];
const SURVEY_USES = [["bugun", "nav_bugun"], ["program", "nav_program"], ["notlar", "nav_notlar"], ["sinavlar", "nav_sinavlar"], ["devamsizlik", "nav_devamsizlik"], ["kayit", "t_kayit"], ["takvim", "t_takvim"], ["dark", "use_dark"], ["lang", "use_lang"]];
let survey = { used: [], a: {} };
try { survey = Object.assign(survey, JSON.parse(localStorage.getItem("obs-anket") || "{}")); } catch (e) { /* boş anket */ }
const saveSurvey = () => localStorage.setItem("obs-anket", JSON.stringify(survey));
const esc = x => String(x).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const surveyDone = () => SURVEY.filter(q => { const v = survey.a[q.id]; return v !== undefined && String(v).trim() !== ""; }).length;
function surveyText() {
  const ans = q => { const v = survey.a[q.id]; if (v === undefined || String(v).trim() === "") return "—"; return q.kind === "opts" ? T("o_" + v) : q.kind === "scale" ? (v === "na" ? T("na") : v + " / 5") : v; };
  return [`Sade OBS · ${T("t_anket")} (${lang.toUpperCase()})`, `${T("surveyUsed")} ${survey.used.map(u => T(SURVEY_USES.find(x => x[0] === u)[1])).join(", ") || "—"}`,
    ...SURVEY.map((q, i) => `Q${i + 1}. ${T(q.id)}\n${ans(q)}`)].join("\n\n");
}

const SUBPAGES = {
  anket: { get title() { return T("t_anket"); }, render() {
    const used = SURVEY_USES.map(([k, key]) => `<button type="button" data-use="${k}" aria-pressed="${survey.used.includes(k)}">${T(key)}</button>`).join("");
    const qs = SURVEY.map((q, i) => {
      const v = survey.a[q.id];
      let body;
      if (q.kind === "opts") body = `<div class="sv-opts">${q.opts.map(o => `<button type="button" data-qv="${q.id}:${o}" aria-pressed="${v === o}">${T("o_" + o)}</button>`).join("")}</div>`;
      else if (q.kind === "scale") body = `<div class="sv-opts">${[1, 2, 3, 4, 5].map(n => `<button type="button" data-qv="${q.id}:${n}" aria-pressed="${v === n}">${n}</button>`).join("")}${q.na ? `<button type="button" class="na" data-qv="${q.id}:na" aria-pressed="${v === "na"}">${T("na")}</button>` : ""}</div>
        <div class="sv-ends"><span>1 · ${T(q.lo)}</span><span>5 · ${T(q.hi)}</span></div>`;
      else body = `<textarea class="sv-text" data-qtext="${q.id}" placeholder="${T("textPh")}">${esc(v ?? "")}</textarea>`;
      return `<div class="sv-q"><h3>Q${i + 1}. ${T(q.id)}</h3>${body}</div>`;
    }).join("");
    return `<div class="sv-bar" id="sv-bar">${T("progress", { n: surveyDone(), m: SURVEY.length })}</div>
      <section class="card"><h2>${T("surveyTitle")}</h2><p class="small">${T("surveyIntro")}</p><p class="small muted">${T("surveyLocal")}</p></section>
      <section class="card"><div class="sv-q"><h3>${T("surveyUsed")}</h3><div class="sv-opts">${used}</div></div>${qs}
        <div class="actions"><button type="button" class="btn" data-action="survey-copy">${T("copyAns")}</button>
        <button type="button" class="btn secondary" data-action="survey-clear">${T("clearAns")}</button></div></section>`;
  } },
  kayit: { get title() { return T("t_kayit"); }, render() {
    const addDrop = studentCalendar(CALENDAR_DATA).find(r => r.name === "Ders Ekle/Bırak");
    const calendarOpen = !(addDrop && new Date(addDrop.end + "T23:59") < NOW);
    const open = calendarOpen || reg.demoOpen;
    const total = reg.list.reduce((s, c) => s + c.credits, 0);
    const msg = code => (reg.msg[code] || []).map(m => `<p class="${m.ok ? "ok-msg" : "err"}">${m.ok ? "" : ICON.alert}${m.text}</p>`).join("");
    const mine = reg.list.map(c => `<li class="row ${reg.added.has(c.code) ? "added" : ""}"><span class="grow"><span class="code">${c.code}</span> <span class="muted">${X(c.name)}</span>
        <span class="small muted"> · ${c.credits} ${T("cr")}</span>${reg.added.has(c.code) ? ` <span class="pill">${T("newTag")}</span>` : ""}</span>
        ${open ? `<button type="button" class="btn small secondary" data-drop="${c.code}">${T("drop")}</button>` : ""}</li>`).join("");
    const q = reg.query.toLocaleLowerCase(lang);
    const catalog = OPEN_COURSES.filter(c => !reg.list.some(m => m.code === c.code))
      .filter(c => !q || (c.code + " " + c.name + " " + X(c.name)).toLocaleLowerCase(lang).includes(q))
      .map(c => `<li class="row" style="flex-wrap:wrap"><span class="grow"><span class="code">${c.code}</span> <span class="muted">${X(c.name)}</span><br>
        <span class="small muted">${c.credits} ${T("cr")} · ${c.slots.map(sl => `${loc().short[sl[0]]} ${sl[1]}–${sl[2]}`).join(", ")}${c.prereq ? ` · ${T("prereqLabel", { c: c.prereq })}` : ""}</span>
        <span aria-live="polite">${msg(c.code)}</span></span>
        <button type="button" class="btn small" data-add="${c.code}">${T("add")}</button></li>`).join("");
    const demo = calendarOpen ? "" : `<label class="demo"><input type="checkbox" data-action="demo-reg" ${reg.demoOpen ? "checked" : ""}> ${T("demoOpen")}</label>`;
    if (!open) {
      return `${demo}<section class="card"><h2>${T("thisTerm")}</h2><p class="big">${T("creditsOf", { a: total, b: STUDENT_DATA.maxCredits })}</p><ul class="list">${mine}</ul></section>
        <section class="card"><h2>${T("addDrop")}</h2><p>${T("addDropClosed", { date: `<strong>${fmtNum(parseDay(addDrop.end))}</strong>` })}</p>
        <p class="small muted">${T("nextReg")}</p></section>`;
    }
    const pct = Math.min(100, total / STUDENT_DATA.maxCredits * 100);
    return `${demo}
      <section class="card"><h2>${T("creditH")}</h2><p class="big">${total} / ${STUDENT_DATA.maxCredits}</p>
        <div class="bar ${total > STUDENT_DATA.maxCredits - 3 ? "warn" : ""}" role="meter" aria-valuemin="0" aria-valuemax="${STUDENT_DATA.maxCredits}" aria-valuenow="${total}" aria-label="${T("creditH")}"><span style="width:${pct}%"></span></div></section>
      <section class="card"><h2>${T("myCourses")}</h2><ul class="list">${mine}</ul>
        <div class="actions">${reg.sent ? `<p class="ok-msg">${ICON.ok}${T("sentOk")}</p>`
          : `<button type="button" class="btn" data-action="send-reg" ${reg.added.size ? "" : "disabled"}>${T("send")}</button>
             ${reg.added.size ? "" : `<span class="small muted" style="align-self:center">${T("enableHint")}</span>`}`}</div></section>
      <section class="card"><h2>${T("openCourses")}</h2>
        <label class="small muted" for="reg-search">${T("searchCourse")}</label>
        <input id="reg-search" class="field" type="search" placeholder="${T("searchPh")}" value="${reg.query}" data-action="reg-search">
        <ul class="list" style="margin-top:8px">${catalog || `<li class="empty">${T("noMatch")}</li>`}</ul></section>`;
  } },
  takvim: { get title() { return T("t_takvim"); }, render() {
    const rows = studentCalendar(CALENDAR_DATA).sort((a, b) => a.start.localeCompare(b.start));
    const isPast = r => new Date((r.end || r.start) + "T23:59") < NOW;
    const line = r => `<li class="row"><span class="grow">${X(r.name)}<br><span class="small muted">${fmtNum(parseDay(r.start))}${r.end ? " – " + fmtNum(parseDay(r.end)) : ""}</span></span></li>`;
    const up = rows.filter(r => !isPast(r)), past = rows.filter(isPast);
    return `<section class="card"><h2>${T("upcoming")}</h2>${up.length ? `<ul class="list">${up.map(line).join("")}</ul>` : `<p class="empty">${T("noDates")}</p>`}</section>
      <section class="card"><details><summary>${T("pastCal", { n: past.length })}</summary><ul class="list">${past.map(line).join("")}</ul></details></section>`;
  } },
  harc: { get title() { return T("t_harc"); }, render() {
    return `<section class="card"><p class="big">${T("feesFull", { s: T("scholarship") })}</p></section>
      <section class="card"><h2>${T("recent")}</h2><ul class="list">${PAYMENTS_DATA.map(p => `<li class="row"><span class="grow">${X(p.text)}<br><span class="small muted">${fmtNum(parseDay(p.date))}</span></span><span>${dec(p.amount)} ₺</span></li>`).join("")}</ul></section>`;
  } },
  belgeler: { get title() { return T("t_belgeler"); }, render() {
    return `<section class="card"><p>${T("docsClosed")}</p>
      <p class="small muted">${T("docsHelp")}</p>
      <button type="button" class="btn" disabled>${T("docsBtn")}</button></section>`;
  } },
  profil: { get title() { return T("t_profil"); }, render() {
    const s = STUDENT_DATA;
    return `<section class="card"><div class="row" style="border:0;gap:16px"><span class="avatar" role="img" aria-label="${T("photoAria")}">${INITIALS}</span><span class="grow"><span class="big">${s.name}</span><br><span class="muted small">${X(s.department)}</span></span></div><dl class="kv">
      <dt>${T("number")}</dt><dd>${s.id}</dd><dt>${T("department")}</dt><dd>${X(s.department)}</dd><dt>${T("year")}</dt><dd>${XYear(s.grade)}</dd><dt>${T("enrollDate")}</dt><dd>${s.enrollmentDate}</dd></dl></section>
      <section class="card"><h2>${T("advisorH")}</h2><p>${X(s.advisor.name)}</p><dl class="kv">
      <dt>${T("email")}</dt><dd><a href="mailto:${s.advisor.email}">${s.advisor.email}</a></dd><dt>${T("office")}</dt><dd>${X(s.advisor.office)}</dd><dt>${T("hours")}</dt><dd>${X(s.advisor.hours)}</dd></dl></section>`;
  } },
  gorunum: { get title() { return T("t_gorunum"); }, render() {
    const dark = document.documentElement.dataset.theme === "dark";
    const scale = localStorage.getItem("obs-yazi") || "1";
    return `<section class="card"><div class="row" style="border:0"><span class="grow">${T("dark")}</span>
      <button type="button" class="switch" role="switch" aria-checked="${dark}" data-action="theme">${dark ? T("on") : T("off")}</button></div>
      <div class="row"><span class="grow">${T("fontSize")}</span><div class="seg" role="group" aria-label="${T("fontSize")}">
      ${[["0.9", "A−"], ["1", "A"], ["1.15", "A+"]].map(([v, l]) => `<button type="button" data-scale="${v}" aria-pressed="${v === scale}">${l}</button>`).join("")}</div></div>
      <div class="row"><label class="grow" for="lang-row">${T("languageRow")}</label>
      <select id="lang-row" class="field" style="max-width:200px" data-action="lang">${LANGS.map(([c, , n]) => `<option value="${c}" ${c === lang ? "selected" : ""}>${n}</option>`).join("")}</select></div></section>`;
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
  return `<h3 id="sheet-title">${e.code}</h3><p class="muted">${X(e.name)}</p><dl class="kv">
    <dt>${T("day")}</dt><dd>${loc().days[e.dayIndex]}, ${e.start}–${e.end}</dd><dt>${T("room")}</dt><dd>${X(e.room)}</dd>
    <dt>${T("instructor")}</dt><dd>${X(e.instructor)}</dd><dt>${T("type")}</dt><dd>${X(e.type)}</dd></dl>`;
}
function gradeSheet(c) {
  const mine = currentAverage(c.grades);
  const classAvg = currentAverage(c.grades.map(g => ({ score: g.avg, weight: g.weight })));
  const fin = c.grades.find(g => g.label === "Final");
  const done = fin && fin.score !== null && fin.score !== undefined;
  const myLetter = done ? letterGrade(mine) : null;
  let distHtml = `<p class="small muted" style="margin-top:12px">${T("distHidden")}</p>`;
  if (c.dist) {
    const entries = Object.entries(c.dist), n = entries.reduce((s, [, k]) => s + k, 0), max = Math.max(...entries.map(([, k]) => k));
    distHtml = `<h4 class="sheet-sub">${T("dist")} <span class="muted small">· ${T("nStudents", { n })}</span></h4>
      <ul class="dist" aria-label="${T("dist")}">${entries.map(([L, k]) => `
        <li class="${L === myLetter ? "me" : ""}" title="${T("distTitle", { L, k, p: Math.round(k / n * 100) })}">
          <span class="L">${L}</span><span class="track"><span style="width:${k / max * 100}%"></span></span>
          <span class="k">${k}${L === myLetter ? ` <span class="pill">${T("you")}</span>` : ""}</span></li>`).join("")}</ul>`;
  }
  return `<h3 id="sheet-title">${c.code}</h3><p class="muted">${X(c.name)}</p>
    <div class="stats">
      <div><span class="small muted">${T("myAvg")}</span><span class="big">${mine ?? "–"}</span></div>
      <div><span class="small muted">${T("classAvg")}</span><span class="big">${classAvg ?? "–"}</span></div>
      <div><span class="small muted">${T("letter")}</span><span class="big">${myLetter ?? "–"}</span></div>
    </div>
    <table class="simple"><thead><tr><th>${T("examCol")}</th><th>${T("weight")}</th><th>${T("yourGrade")}</th><th>${T("classAvg")}</th></tr></thead><tbody>
    ${c.grades.map(g => `<tr><td>${X(g.label)}</td><td>%${g.weight}</td><td>${g.score ?? "<span class='muted'>—</span>"}</td><td>${g.avg ?? "<span class='muted'>—</span>"}</td></tr>`).join("")}
    </tbody></table>${distHtml}`;
}

/* ---------- Bildirim ---------- */
let toastTimer = null;
function toast(text, undo) {
  const t = document.getElementById("toast");
  t.innerHTML = `<span>${text}</span>${undo ? `<button type="button" id="toast-undo">${T("undo")}</button>` : ""}`;
  t.hidden = false;
  if (undo) document.getElementById("toast-undo").onclick = () => { undo(); t.hidden = true; };
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, 6000);
}

function dropSheet(code) {
  const c = reg.list.find(x => x.code === code);
  return `<h3 id="sheet-title">${T("dropQ", { c: c.code })}</h3><p class="muted">${X(c.name)} · ${T("nCredits", { n: c.credits })}</p>
    <p class="small">${T("dropNote")}</p>
    <div class="actions"><button type="button" class="btn danger" data-confirm-drop="${c.code}">${T("yesDrop")}</button>
    <button type="button" class="btn secondary sheet-close-btn">${T("cancel")}</button></div>`;
}

/* ---------- Üst bar ---------- */
function applyStatic() {
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = T(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-title]").forEach(el => { el.title = T(el.dataset.i18nTitle); });
  document.querySelectorAll("[data-i18n-aria]").forEach(el => { el.setAttribute("aria-label", T(el.dataset.i18nAria)); });
  document.querySelectorAll("[data-i18n-alt]").forEach(el => { el.alt = T(el.dataset.i18nAlt); });
  const sel = document.getElementById("lang-select");
  sel.innerHTML = LANGS.map(([c, code, name]) => `<option value="${c}" ${c === lang ? "selected" : ""} title="${name}">${code}</option>`).join("");
  sel.setAttribute("aria-label", T("lang"));
}
function changeLang(l) {
  setLang(l); applyStatic(); initHeader(); render();
}

function initHeader() {
  document.getElementById("term").textContent = XTerm(STUDENT_DATA.term);
  document.getElementById("user-avatar").textContent = INITIALS;
  document.getElementById("user-name").textContent = STUDENT_DATA.name;
  const seen = localStorage.getItem("obs-duyuru") || "";
  const unread = ANNOUNCEMENTS_DATA.filter(a => a.date > seen).length;
  const badge = document.getElementById("bell-badge");
  badge.textContent = unread; badge.hidden = unread === 0;
  document.getElementById("bell-menu").innerHTML = `<div class="dd-head">${T("notifications")}</div>` +
    ANNOUNCEMENTS_DATA.map(a => `<a href="#bugun">${X(a.title)}<br><span class="small muted">${fmtNum(parseDay(a.date))}</span></a>`).join("");
  if (localStorage.getItem("obs-menu") === "dar") setCollapsed(true);
}
function setCollapsed(on) {
  document.body.classList.toggle("collapsed", on);
  document.getElementById("collapse-btn").setAttribute("aria-expanded", String(!on));
  localStorage.setItem("obs-menu", on ? "dar" : "genis");
}
function toggleMenu(btnId, menuId, force) {
  const btn = document.getElementById(btnId), menu = document.getElementById(menuId);
  const open = force ?? menu.hidden;
  menu.hidden = !open; btn.setAttribute("aria-expanded", String(open));
  if (open && menuId === "bell-menu") {
    localStorage.setItem("obs-duyuru", ANNOUNCEMENTS_DATA[0]?.date || "");
    document.getElementById("bell-badge").hidden = true;
  }
}
function closeMenus() { toggleMenu("bell-btn", "bell-menu", false); toggleMenu("user-btn", "user-menu", false); }

/* Tablo kartına sığmıyorsa (dar telefon, uzun dil, büyük yazı) satırları iki kata böl. */
const cardWidth = new WeakMap();
function fitTable(card) {
  const t = card.querySelector("table"), box = getComputedStyle(card);
  t.classList.remove("stack");
  const room = card.clientWidth - parseFloat(box.paddingLeft) - parseFloat(box.paddingRight);
  t.classList.toggle("stack", t.offsetWidth > room + 1);
  cardWidth.set(card, card.clientWidth);
}
/* Yalnız genişlik değişince; satır bölünmesi yüksekliği değiştirdiği için iş bir sonraki kareye kalır. */
const cardObserver = new ResizeObserver(entries => requestAnimationFrame(() => entries.forEach(({ target }) => {
  if (target.isConnected && target.clientWidth !== cardWidth.get(target)) fitTable(target);
})));
function fitTables() {
  cardObserver.disconnect();
  document.querySelectorAll(".tt-wrap").forEach(card => { fitTable(card); cardObserver.observe(card); });
}

/* ---------- Yönlendirme ---------- */
const TITLES = { bugun: "nav_bugun", program: "nav_program", notlar: "nav_notlar", sinavlar: "nav_sinavlar", devamsizlik: "nav_devamsizlik", daha: "nav_daha" };

function render() {
  const [tab, sub] = location.hash.slice(1).split("/");
  const key = VIEWS[tab] ? tab : "bugun";
  const page = document.querySelector(".page").classList;
  page.toggle("home", key === "bugun");
  page.toggle("narrow", !(key === "bugun" || key === "notlar" || (key === "program" && programMode === "hafta")));
  document.getElementById("view").innerHTML = VIEWS[key](sub);
  fitTables(); // sayfa genişliği belli olduktan sonra
  const title = key === "daha" && SUBPAGES[sub] ? SUBPAGES[sub].title : T(TITLES[key]);
  const h1 = document.getElementById("title");
  h1.textContent = title; h1.classList.toggle("sr-only", key === "bugun");
  document.title = `${title} · OBS`;
  document.querySelectorAll("[data-tab]").forEach(a => {
    if (a.dataset.tab === (key === "program" ? "daha" : key)) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  });
}

function applyPrefs() {
  document.documentElement.dataset.theme = localStorage.getItem("obs-tema") || "light";
  document.documentElement.style.setProperty("--font-scale", localStorage.getItem("obs-yazi") || "1");
}

document.addEventListener("click", ev => {
  if (ev.target === document.getElementById("sheet")) return closeSheet();
  if (ev.target.closest("#collapse-btn")) return setCollapsed(!document.body.classList.contains("collapsed"));
  if (ev.target.closest("#bell-btn")) { toggleMenu("user-btn", "user-menu", false); return toggleMenu("bell-btn", "bell-menu"); }
  if (ev.target.closest("#user-btn")) { toggleMenu("bell-btn", "bell-menu", false); return toggleMenu("user-btn", "user-menu"); }
  if (!ev.target.closest(".dd-menu")) closeMenus(); else if (ev.target.closest("a")) closeMenus();
  const t = ev.target.closest("[data-class],[data-grade],[data-day],[data-mode],[data-action],[data-scale],[data-add],[data-drop],[data-confirm-drop],[data-qv],[data-use],.sheet-close,.sheet-close-btn");
  if (!t) return;
  if (t.matches(".sheet-close, .sheet-close-btn")) return closeSheet();
  if (t.dataset.mode) { programMode = t.dataset.mode; localStorage.setItem("obs-program", programMode); return render(); }
  if (t.dataset.add) {
    const c = OPEN_COURSES.find(x => x.code === t.dataset.add);
    const errors = checkAdd(c, reg.list, PASSED_COURSES, STUDENT_DATA.maxCredits);
    if (errors.length) { reg.msg[c.code] = errors.map(e => ({ text: errMsg(e) })); return render(); }
    reg.list.push({ code: c.code, name: c.name, credits: c.credits, slots: c.slots });
    reg.added.add(c.code); reg.sent = false; delete reg.msg[c.code];
    render(); return toast(T("addedToast", { c: c.code }), () => { reg.list = reg.list.filter(x => x.code !== c.code); reg.added.delete(c.code); render(); });
  }
  if (t.dataset.qv) {
    const [id, raw] = t.dataset.qv.split(":"), val = /^\d+$/.test(raw) ? +raw : raw;
    if (survey.a[id] === val) delete survey.a[id]; else survey.a[id] = val;
    saveSurvey(); const y = window.scrollY; render(); window.scrollTo(0, y); return;
  }
  if (t.dataset.use) {
    const u = t.dataset.use, i = survey.used.indexOf(u);
    if (i >= 0) survey.used.splice(i, 1); else survey.used.push(u);
    saveSurvey(); const y = window.scrollY; render(); window.scrollTo(0, y); return;
  }
  if (t.dataset.action === "survey-copy") {
    const txt = surveyText();
    const done = () => toast(T("copied"));
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, () => { prompt("", txt); });
    else { prompt("", txt); }
    return;
  }
  if (t.dataset.action === "survey-clear") { survey = { used: [], a: {} }; saveSurvey(); render(); return; }
  if (t.dataset.drop) return openSheet(dropSheet(t.dataset.drop));
  if (t.dataset.confirmDrop) {
    const code = t.dataset.confirmDrop, idx = reg.list.findIndex(x => x.code === code), c = reg.list[idx];
    reg.list.splice(idx, 1); reg.added.add("-" + code); reg.sent = false; reg.msg = {};
    closeSheet(); render();
    return toast(T("droppedToast", { c: code }), () => { reg.list.splice(idx, 0, c); reg.added.delete("-" + code); render(); });
  }
  if (t.dataset.action === "send-reg") { reg.sent = true; reg.added.clear(); render(); return toast(T("sentToast")); }
  if (t.dataset.action === "logout") return toast(T("logoutDemo"));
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
document.addEventListener("change", ev => {
  if (ev.target.dataset.action === "lang") { changeLang(ev.target.value); const row = document.getElementById("lang-row"); if (row) row.focus(); return; }
  if (ev.target.dataset.action === "term") { gradesTerm = ev.target.value; render(); document.getElementById("term-select").focus(); return; }
  if (ev.target.dataset.action === "demo-reg") { reg.demoOpen = ev.target.checked; render(); }
});
document.addEventListener("input", ev => {
  if (ev.target.dataset.qtext) {
    survey.a[ev.target.dataset.qtext] = ev.target.value; saveSurvey();
    const bar = document.getElementById("sv-bar"); if (bar) bar.textContent = T("progress", { n: surveyDone(), m: SURVEY.length });
    return;
  }
  if (ev.target.dataset.action === "reg-search") {
    reg.query = ev.target.value; const pos = ev.target.selectionStart; render();
    const f = document.getElementById("reg-search"); f.focus(); f.setSelectionRange(pos, pos);
  }
});
document.addEventListener("keydown", ev => {
  if (ev.key === "Escape") closeMenus();
  if ((ev.key === "Enter" || ev.key === " ") && ev.target.matches("tr[data-grade]")) { ev.preventDefault(); ev.target.click(); }
});
window.addEventListener("hashchange", () => { closeSheet(); render(); window.scrollTo(0, 0); });

initLang();
applyPrefs();
applyStatic();
initHeader();
render();
