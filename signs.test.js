// Run with: node --test
const test = require("node:test"), assert = require("node:assert/strict");
const {check, about, SIGNS, NOTE} = require("./signs.js"), {first, second, count} = require("./messages.js");

test("scam messages are caught and ordinary ones are left alone", () => {
  const a = count(first), b = count(second);
  assert.equal(a.found, a.scams); assert.equal(a.falseAlarms, 0);
  assert.ok(b.found >= 11); assert.equal(b.falseAlarms, 0);
});
test("a warning not to share a code is not a request for it", () => {
  const r = check("Your OTP is 123456. Do not share it with anyone.");
  assert.equal(r.level, 0); assert.ok(r.code);
  assert.equal(check("Never share your OTP. Our officer will call, tell him the OTP 123456.").level, 2);
});
test("real addresses pass, copied and unknown ones do not", () => {
  assert.equal(check("See https://www.bkash.com/en/help").level, 0);
  assert.deepEqual(check("Login at bkash.com.secure-login.xyz").signs, ["fakelink"]);
  assert.deepEqual(check("Look at http://abc-xyz.top/a").signs, ["link"]);
  assert.equal(check("Write to someone@gmail.com").level, 0);
});
test("marks stay in order, inside the text, and do not overlap", () => {
  for (const m of [...first.scam, ...second.scam]) {
    let at = 0;
    for (const h of check(m).hits) { assert.ok(h.start >= at && h.end > h.start && h.end <= m.normalize("NFC").length); at = h.end; }
  }
});
test("every sign is explained in both languages", () => {
  for (const id of [...SIGNS.map(s => s.id), ...Object.keys(NOTE)]) for (const lang of ["bn", "en"]) assert.equal(about(id, lang).filter(Boolean).length, 2);
});
test("a very long message does not freeze the page", () => {
  const start = Date.now(); check("account pin send taka ".repeat(140)); check("a".repeat(3000)); check("ভুল ".repeat(700));
  assert.ok(Date.now() - start < 1000);
});
test("letters stored in two ways give the same result", () => {
  const joined = "ঘরে বসে আ\u09DF করুন", split = "ঘরে বসে আ\u09AF\u09BC করুন";
  assert.deepEqual(check(joined).signs, ["job"]); assert.deepEqual(check(split).signs, ["job"]);
});
