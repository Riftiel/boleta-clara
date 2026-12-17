// Cálculos de boletas de honorarios (Chile).
// Fuente de tasas: SII, "¿Cómo será el aumento gradual?"
// https://www.sii.cl/destacados/boletas_honorarios/aumento_gradual.html (consultada 2026-12-17)
(function (raiz) {
  const TASAS = {
    2020: 0.1075, 2021: 0.115, 2022: 0.1225, 2023: 0.13, 2024: 0.1375,
    2025: 0.145, 2026: 0.1525, 2027: 0.16, 2028: 0.17,
  };
  const ANIO_MIN = 2020, ANIO_MAX = 2028;

  function tasa(anio) {
    const a = Number(anio);
    if (TASAS[a] !== undefined) return TASAS[a];
    // Desde 2028 la ley fija 17% como tasa final.
    if (a > ANIO_MAX) return TASAS[ANIO_MAX];
    throw new Error("Año fuera de rango: " + anio);
  }

  // El SII redondea la retención al peso (ver ejemplos oficiales).
  function desdeBruto(bruto, anio) {
    const b = Math.round(Number(bruto));
    const r = tasa(anio);
    const retencion = Math.round(b * r);
    return { bruto: b, tasa: r, retencion, liquido: b - retencion };
  }

  // Busca el bruto más bajo que deja exactamente (o al menos) el líquido pedido.
  function desdeLiquido(liquido, anio) {
    const L = Math.round(Number(liquido));
    const r = tasa(anio);
    const base = Math.round(L / (1 - r));
    let mayorIgual = null;
    for (let b = base - 3; b <= base + 3; b++) {
      if (b < 0) continue;
      const res = desdeBruto(b, anio);
      if (res.liquido === L) return res;
      if (res.liquido > L && !mayorIgual) mayorIgual = res;
    }
    return mayorIgual || desdeBruto(base, anio);
  }

  // Resumen del registro: por mes, separando lo que retuvo el cliente
  // de lo que el emisor debe pagar él mismo en el F29 (boleta sin retención).
  function resumen(boletas) {
    const meses = {};
    const total = { bruto: 0, retenidoCliente: 0, ppmPropio: 0, liquido: 0, cantidad: 0 };
    for (const bo of boletas) {
      const anio = Number(bo.fecha.slice(0, 4));
      const c = desdeBruto(bo.bruto, anio);
      const clave = bo.fecha.slice(0, 7);
      const m = (meses[clave] ||= { mes: clave, bruto: 0, retenidoCliente: 0, ppmPropio: 0, liquido: 0, cantidad: 0 });
      for (const t of [m, total]) {
        t.bruto += c.bruto;
        t.cantidad++;
        if (bo.retieneCliente) {
          t.retenidoCliente += c.retencion;
          t.liquido += c.liquido;
        } else {
          t.ppmPropio += c.retencion;
          t.liquido += c.bruto; // recibes el bruto completo, pero debes pagar el PPM
        }
      }
    }
    const lista = Object.values(meses).sort((a, b) => a.mes.localeCompare(b.mes));
    for (const m of lista) {
      const [a, mm] = m.mes.split("-").map(Number);
      const sig = mm === 12 ? [a + 1, 1] : [a, mm + 1];
      m.venceF29 = `${sig[0]}-${String(sig[1]).padStart(2, "0")}-20`;
    }
    return { meses: lista, total };
  }

  const api = { TASAS, ANIO_MIN, ANIO_MAX, tasa, desdeBruto, desdeLiquido, resumen };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else raiz.Calc = api;
})(typeof window !== "undefined" ? window : globalThis);
