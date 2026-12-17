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

  // ---------- calendario (.ics, RFC 5545) ----------
  // Plazo F29 según SII (FAQ 001.130.1060): día 12 del mes siguiente; día 20 si
  // declaras y pagas por internet siendo emisor de boletas de honorarios electrónicas.
  // Si vence en sábado, domingo o feriado, se corre al día hábil siguiente, así que
  // poner los recordatorios los días 12 y 20 nunca queda después del plazo real.
  const URL_PLAZOS = "https://www.sii.cl/preguntas_frecuentes/impuestos_mensuales/001_130_1060.htm";

  function textoIcs(s) {
    return String(s).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
  }
  // Corta líneas a 75 octetos (UTF-8) sin partir caracteres ni secuencias de escape (\, ; \n...).
  function plegar(linea) {
    const partes = [];
    let actual = "", bytes = 0;
    for (const ch of linea.match(/\\.|[\s\S]/gu) || []) {
      const n = new TextEncoder().encode(ch).length;
      const limite = partes.length ? 74 : 75; // las continuaciones llevan un espacio al inicio
      if (bytes + n > limite) { partes.push(actual); actual = ""; bytes = 0; }
      actual += ch; bytes += n;
    }
    partes.push(actual);
    return partes.join("\r\n ");
  }
  const fechaIcs = (f) => f.replace(/-/g, "");
  function diaSiguiente(f) {
    const [a, m, d] = f.split("-").map(Number);
    const x = new Date(Date.UTC(a, m - 1, d + 1));
    return x.toISOString().slice(0, 10);
  }
  function evento({ uid, fecha, titulo, descripcion, dtstamp, rrule }) {
    const l = [
      "BEGIN:VEVENT",
      `UID:${uid}`,
      `DTSTAMP:${dtstamp}`,
      `DTSTART;VALUE=DATE:${fechaIcs(fecha)}`,
      `DTEND;VALUE=DATE:${fechaIcs(diaSiguiente(fecha))}`,
    ];
    if (rrule) l.push(`RRULE:${rrule}`);
    l.push(
      `SUMMARY:${textoIcs(titulo)}`,
      `DESCRIPTION:${textoIcs(descripcion)}`,
      "TRANSP:TRANSPARENT",
      "BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${textoIcs(titulo)}`, "TRIGGER:-PT15H", "END:VALARM",
      "END:VEVENT",
    );
    return l;
  }
  function envolver(eventos) {
    const l = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Boleta Clara//Recordatorios F29//ES", "CALSCALE:GREGORIAN", "METHOD:PUBLISH", ...eventos.flat(), "END:VCALENDAR"];
    return l.map(plegar).join("\r\n") + "\r\n";
  }
  const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  const mesTxt = (m) => `${MESES[Number(m.slice(5, 7)) - 1]} de ${m.slice(0, 4)}`;
  const pesosTxt = (n) => "$" + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const NOTA_PLAZO = "Plazo según el SII: día 20 del mes siguiente si declaras y pagas el F29 por internet en sii.cl como emisor de boletas de honorarios electrónicas; si no, día 12. Si vence en sábado, domingo o feriado, se corre al día hábil siguiente. Fuente: " + URL_PLAZOS;

  // dtstamp: "AAAAMMDDTHHMMSSZ". hoy: "AAAA-MM-DD"; solo incluye meses que aún no vencen.
  function calendarioF29(meses, hoy, dtstamp) {
    const eventos = [];
    for (const m of meses) {
      if (!m.ppmPropio || m.venceF29 < hoy) continue;
      const doce = m.venceF29.slice(0, 8) + "12";
      const monto = pesosTxt(m.ppmPropio);
      const desc = `Boletas sin retención de ${mesTxt(m.mes)}: debes pagar ${monto} de PPM en el Formulario 29 (sii.cl > Servicios online > Impuestos mensuales).\n\n${NOTA_PLAZO}`;
      if (doce >= hoy) eventos.push(evento({ uid: `f29-${m.mes}-12@boleta-clara`, fecha: doce, titulo: `F29: pagar PPM ${monto} (plazo si no pagas por internet)`, descripcion: desc, dtstamp }));
      eventos.push(evento({ uid: `f29-${m.mes}-20@boleta-clara`, fecha: m.venceF29, titulo: `F29: último día para pagar PPM ${monto} por internet`, descripcion: desc, dtstamp }));
    }
    return { cantidad: eventos.length, ics: envolver(eventos) };
  }

  // Recordatorio mensual fijo (día 20), útil si emites boletas sin retención seguido.
  function calendarioMensual(desde, dtstamp) {
    const inicio = desde.slice(0, 8) + "20" < desde ? diaSiguienteMes20(desde) : desde.slice(0, 8) + "20";
    const desc = `Si el mes pasado emitiste boletas de honorarios sin retención, hoy vence el pago del PPM en el Formulario 29 por internet. Revisa el monto en https://riftiel.github.io/boleta-clara/\n\n${NOTA_PLAZO}`;
    return envolver([evento({ uid: "f29-mensual@boleta-clara", fecha: inicio, titulo: "F29: revisa si debes pagar PPM de honorarios", descripcion: desc, dtstamp, rrule: "FREQ=MONTHLY;BYMONTHDAY=20" })]);
  }
  function diaSiguienteMes20(f) {
    const [a, m] = f.split("-").map(Number);
    const [a2, m2] = m === 12 ? [a + 1, 1] : [a, m + 1];
    return `${a2}-${String(m2).padStart(2, "0")}-20`;
  }

  const api = { TASAS, ANIO_MIN, ANIO_MAX, URL_PLAZOS, tasa, desdeBruto, desdeLiquido, resumen, calendarioF29, calendarioMensual, plegar };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else raiz.Calc = api;
})(typeof window !== "undefined" ? window : globalThis);
