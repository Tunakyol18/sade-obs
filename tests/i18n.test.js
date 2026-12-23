const test = require("node:test");
const assert = require("node:assert/strict");
const { UI, DATA_TR, LOCALE, LANGS, T, setLang } = require("../js/i18n.js");

const vars = s => (s.match(/\{\w+\}/g) || []).sort().join(",");

test("her arayüz anahtarı 5 dilde dolu", () => {
  for (const [k, row] of Object.entries(UI)) {
    assert.equal(row.length, 5, k);
    row.forEach((s, i) => assert.ok(s && s.trim(), `${k}[${i}] boş`));
  }
});
test("çevirilerde aynı {değişkenler} var", () => {
  for (const [k, row] of Object.entries(UI)) row.forEach((s, i) => assert.equal(vars(s), vars(row[0]), `${k}[${i}]`));
});
test("örnek veri çevirileri 4 dilde dolu", () => {
  for (const [k, row] of Object.entries(DATA_TR)) { assert.equal(row.length, 4, k); row.forEach(s => assert.ok(s && s.trim(), k)); }
});
test("her dilin takvim bilgisi tam", () => {
  for (const [code] of LANGS) {
    const L = LOCALE[code];
    assert.equal(L.months.length, 12); assert.equal(L.days.length, 7); assert.equal(L.short.length, 5);
    assert.match(L.long(1, "m", "w"), /m/);
  }
});
test("ders sayısı metni", () => {
  Object.defineProperty(globalThis, "localStorage", { value: { setItem() {} }, configurable: true });
  globalThis.document = { documentElement: {} };
  assert.equal(T("nCourses", { n: 6 }), "6 ders");
  setLang("en");
  assert.equal(T("nCourses", { n: 6 }), "6 courses");
  setLang("tr");
});
