// Pruebas con los ejemplos oficiales del SII:
// https://www.sii.cl/destacados/boletas_honorarios/ejemplos_bh.html
const assert = require("node:assert/strict");
const C = require("./calc.js");

const casos = [
  // [bruto, año, retención, líquido]
  [555555, 2025, 80555, 475000],
  [555555, 2026, 84722, 470833],
  [1666666, 2025, 241667, 1424999],
  [1666666, 2026, 254167, 1412499],
  [250000, 2025, 36250, 213750],
  [250000, 2026, 38125, 211875],
  [150000, 2026, 22875, 127125], // ejemplo de PPM sin retención: 22.875
];
for (const [b, a, ret, liq] of casos) {
  const r = C.desdeBruto(b, a);
  assert.equal(r.retencion, ret, `retención ${b} ${a}`);
  assert.equal(r.liquido, liq, `líquido ${b} ${a}`);
  // ida y vuelta: desde el líquido se vuelve a un bruto que da el mismo líquido
  const v = C.desdeLiquido(liq, a);
  assert.equal(v.liquido, liq, `inverso ${liq} ${a}`);
}
assert.equal(C.desdeLiquido(475000, 2025).bruto, 555555);
assert.equal(C.tasa(2027), 0.16);
assert.equal(C.tasa(2028), 0.17);
assert.equal(C.tasa(2031), 0.17);

// inverso exhaustivo: para cualquier líquido, el bruto encontrado nunca da menos
for (const a of [2026, 2027, 2028]) {
  for (let L = 1000; L < 3000000; L += 7919) {
    const r = C.desdeLiquido(L, a);
    assert.ok(r.liquido >= L && r.liquido - L <= 1, `inverso ${L} ${a} -> ${r.liquido}`);
  }
}

const s = C.resumen([
  { fecha: "2026-03-05", bruto: 555555, retieneCliente: true },
  { fecha: "2026-03-20", bruto: 150000, retieneCliente: false },
  { fecha: "2026-12-10", bruto: 250000, retieneCliente: true },
]);
assert.equal(s.meses[0].retenidoCliente, 84722);
assert.equal(s.meses[0].ppmPropio, 22875);
assert.equal(s.meses[0].venceF29, "2026-04-20");
assert.equal(s.meses[1].venceF29, "2027-01-20");
assert.equal(s.total.bruto, 955555);

// ---------- calendario ----------
const DT = "20261217T120000Z";
const cal = C.calendarioF29(C.resumen([
  { fecha: "2026-11-03", bruto: 150000, retieneCliente: false },   // ya vencido (20-12-2026 >= hoy? sí: vence 2026-12-20)
  { fecha: "2026-10-03", bruto: 150000, retieneCliente: false },   // vence 2026-11-20: pasado
  { fecha: "2026-12-10", bruto: 1000000, retieneCliente: false },  // 2026: 152.500, vence 2027-01-20
  { fecha: "2027-01-10", bruto: 1000000, retieneCliente: true },   // con retención: sin evento
]).meses, "2026-12-17", DT);
const ics = cal.ics;
// noviembre: el 12-12 ya pasó, solo queda el del 20-12; diciembre: 12-01 y 20-01
assert.equal(cal.cantidad, 3);
assert.ok(!ics.includes("2026-10") && !ics.includes("f29-2026-10"));
assert.ok(ics.includes("DTSTART;VALUE=DATE:20261220") && ics.includes("DTEND;VALUE=DATE:20261221"));
assert.ok(!ics.includes("UID:f29-2026-11-12@"));
assert.ok(ics.includes("DTSTART;VALUE=DATE:20270112") && ics.includes("DTSTART;VALUE=DATE:20270120"));
assert.ok(ics.includes("$152.500") && ics.includes("$22.875"));
assert.ok(ics.startsWith("BEGIN:VCALENDAR\r\nVERSION:2.0\r\n") && ics.endsWith("END:VCALENDAR\r\n"));
assert.equal((ics.match(/BEGIN:VEVENT/g) || []).length, 3);
// cambio de año en DTEND: 31-12 -> 01-01
assert.ok(C.calendarioMensual("2026-12-25", DT).includes("DTSTART;VALUE=DATE:20270120"));
assert.ok(C.calendarioMensual("2026-12-17", DT).includes("DTSTART;VALUE=DATE:20261220"));
assert.ok(C.calendarioMensual("2026-12-20", DT).includes("DTSTART;VALUE=DATE:20261220"));
assert.ok(C.calendarioMensual("2026-12-17", DT).includes("RRULE:FREQ=MONTHLY;BYMONTHDAY=20"));
// RFC 5545: ninguna línea física supera 75 octetos, todas terminan en CRLF y se pueden desplegar
for (const t of [ics, C.calendarioMensual("2026-12-17", DT)]) {
  assert.ok(!/[^\r]\n/.test(t), "solo CRLF");
  for (const linea of t.split("\r\n")) assert.ok(Buffer.byteLength(linea, "utf8") <= 75, "línea larga: " + linea);
  const desplegado = t.replace(/\r\n /g, "");
  assert.ok(desplegado.includes("Plazo según el SII: día 20 del mes siguiente"));
}
// plegar no parte secuencias de escape
for (let n = 60; n < 80; n++) {
  const l = "DESCRIPTION:" + "a".repeat(n) + "\\;b\\,c\\nd\\\\e";
  assert.equal((l.match(/\\/g) || []).length, 5, "la cadena de prueba debe tener 5 barras");
  const pl = C.plegar(l);
  assert.equal(pl.replace(/\r\n /g, ""), l);
  for (const fis of pl.split("\r\n")) assert.ok(!/(^|[^\\])(\\\\)*\\$/.test(fis), "escape partido: " + fis);
}
assert.ok(ics.includes("diciembre de 2026"));
// plegar no parte caracteres multibyte
const largo = "DESCRIPTION:" + "ñá€".repeat(60);
assert.equal(C.plegar(largo).replace(/\r\n /g, ""), largo);
console.log("Todas las pruebas pasaron ✔");
