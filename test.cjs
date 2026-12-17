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
console.log("Todas las pruebas pasaron ✔");
