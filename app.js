(function () {
  const $ = (id) => document.getElementById(id);
  const pesos = (n) => "$" + Math.round(n).toLocaleString("es-CL");
  const pct = (r) => (r * 100).toLocaleString("es-CL", { maximumFractionDigits: 2 }) + "%";
  const numero = (s) => Number(String(s).replace(/[^\d]/g, "")) || 0;
  const anioActual = new Date().getFullYear();
  const CLAVE = "boleta-clara:boletas";
  const hoyLocal = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };

  // ---------- calculadora ----------
  let modo = "bruto";
  const sel = $("anio");
  for (let a = 2024; a <= Calc.ANIO_MAX; a++) {
    const o = document.createElement("option");
    o.value = a;
    o.textContent = `${a} (${pct(Calc.tasa(a))})`;
    sel.appendChild(o);
  }
  sel.value = Math.min(Math.max(anioActual, 2024), Calc.ANIO_MAX);

  function calcular() {
    const v = numero($("monto").value);
    const anio = Number(sel.value);
    const r = modo === "bruto" ? Calc.desdeBruto(v, anio) : Calc.desdeLiquido(v, anio);
    $("r-bruto").textContent = pesos(r.bruto);
    $("r-ret").textContent = pesos(r.retencion);
    $("r-liq").textContent = pesos(r.liquido);
    $("r-tasa").textContent = pct(r.tasa);
    $("r-frase").textContent = !v ? "" : modo === "bruto"
      ? `Con una boleta de ${pesos(r.bruto)} bruto en ${anio}, te retienen ${pesos(r.retencion)} y recibes ${pesos(r.liquido)}.`
      : `Para recibir ${pesos(v)} líquido en ${anio}, emite la boleta por ${pesos(r.bruto)} bruto.`;
  }
  function formatearCampo(e) {
    const n = numero(e.target.value);
    e.target.value = n ? n.toLocaleString("es-CL") : "";
  }
  function cambiarModo(m) {
    modo = m;
    $("modo-bruto").setAttribute("aria-selected", m === "bruto");
    $("modo-liquido").setAttribute("aria-selected", m === "liquido");
    $("etiqueta-monto").textContent = m === "bruto" ? "Monto bruto (lo que cobras)" : "Líquido que quieres recibir";
    calcular();
  }
  $("monto").addEventListener("input", (e) => { formatearCampo(e); calcular(); });
  sel.addEventListener("change", calcular);
  $("modo-bruto").addEventListener("click", () => cambiarModo("bruto"));
  $("modo-liquido").addEventListener("click", () => cambiarModo("liquido"));

  // ---------- tabla de tasas ----------
  for (let a = 2020; a <= Calc.ANIO_MAX; a++) {
    const d = document.createElement("div");
    if (a === anioActual) d.className = "actual";
    d.innerHTML = `<small>${a}</small><br><b>${pct(Calc.tasa(a))}</b>`;
    $("tasas").appendChild(d);
  }

  // ---------- registro ----------
  let boletas = [];
  try { boletas = JSON.parse(localStorage.getItem(CLAVE)) || []; } catch { boletas = []; }
  const guardar = () => localStorage.setItem(CLAVE, JSON.stringify(boletas));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const nombreMes = (m) => {
    const [a, mm] = m.split("-").map(Number);
    const t = new Date(a, mm - 1, 1).toLocaleDateString("es-CL", { month: "long", year: "numeric" });
    return t.charAt(0).toUpperCase() + t.slice(1);
  };
  const fechaCorta = (f) => f.split("-").reverse().join("-");

  function dibujar() {
    const s = Calc.resumen(boletas);
    const tb = $("tabla-meses");
    tb.innerHTML = s.meses.length ? s.meses.map((m) => `<tr>
        <td>${nombreMes(m.mes)}</td><td>${m.cantidad}</td><td>${pesos(m.bruto)}</td>
        <td>${pesos(m.retenidoCliente)}</td><td>${m.ppmPropio ? "<b>" + pesos(m.ppmPropio) + "</b>" : "—"}</td>
        <td>${m.ppmPropio ? fechaCorta(m.venceF29) : "—"}</td></tr>`).join("")
      : `<tr><td colspan="6" class="vacio">Todavía no hay boletas.</td></tr>`;
    $("tabla-total").innerHTML = s.meses.length ? `<tr><th>Total</th><th>${s.total.cantidad}</th><th>${pesos(s.total.bruto)}</th>
        <th>${pesos(s.total.retenidoCliente)}</th><th>${pesos(s.total.ppmPropio)}</th><th></th></tr>` : "";

    const orden = boletas.map((b, i) => ({ ...b, i })).sort((a, b) => b.fecha.localeCompare(a.fecha));
    $("tabla-boletas").innerHTML = orden.map((b) => {
      const c = Calc.desdeBruto(b.bruto, Number(b.fecha.slice(0, 4)));
      return `<tr><td>${fechaCorta(b.fecha)}</td><td>${esc(b.cliente || "—")}</td><td>${pesos(c.bruto)}</td>
        <td>${pesos(c.retencion)}</td><td>${b.retieneCliente ? "Cliente" : "Tú (F29)"}</td>
        <td><button class="quitar" data-i="${b.i}" aria-label="Quitar boleta">×</button></td></tr>`;
    }).join("");

    // aviso del próximo F29 pendiente
    const hoy = hoyLocal();
    const pendiente = s.meses.find((m) => m.ppmPropio && m.venceF29 >= hoy);
    const al = $("alerta-ppm");
    if (pendiente) {
      al.hidden = false;
      al.innerHTML = `<b>Ojo:</b> en ${nombreMes(pendiente.mes).toLowerCase()} emitiste boletas sin retención. Debes pagar <b>${pesos(pendiente.ppmPropio)}</b> en el Formulario 29 a más tardar el <b>${fechaCorta(pendiente.venceF29)}</b> si declaras y pagas por internet (si no, el día 12). <a href="#" data-cal="1">Agregar al calendario</a>`;
    } else al.hidden = true;
  }

  $("b-fecha").value = hoyLocal();
  $("b-bruto").addEventListener("input", formatearCampo);
  $("form-boleta").addEventListener("submit", (e) => {
    e.preventDefault();
    const bruto = numero($("b-bruto").value);
    const fecha = $("b-fecha").value;
    if (!bruto || !fecha) return;
    if (Number(fecha.slice(0, 4)) < Calc.ANIO_MIN) { alert("La fecha debe ser de 2020 en adelante."); return; }
    boletas.push({ fecha, cliente: $("b-cliente").value.trim(), bruto, retieneCliente: $("b-retiene").checked });
    guardar();
    $("b-bruto").value = "";
    $("b-cliente").value = "";
    dibujar();
  });
  $("tabla-boletas").addEventListener("click", (e) => {
    const i = e.target.dataset.i;
    if (i === undefined) return;
    boletas.splice(Number(i), 1);
    guardar();
    dibujar();
  });
  $("borrar").addEventListener("click", () => {
    if (!boletas.length || !confirm("¿Borrar todas las boletas de este navegador? Descarga el CSV antes si quieres conservarlas.")) return;
    boletas = [];
    guardar();
    dibujar();
  });
  $("exportar").addEventListener("click", () => {
    const filas = [["Fecha", "Cliente", "Bruto", "Tasa", "Retención", "Líquido recibido", "Quién paga la retención"]];
    for (const b of [...boletas].sort((a, c) => a.fecha.localeCompare(c.fecha))) {
      const c = Calc.desdeBruto(b.bruto, Number(b.fecha.slice(0, 4)));
      filas.push([fechaCorta(b.fecha), b.cliente, c.bruto, pct(c.tasa), c.retencion,
        b.retieneCliente ? c.liquido : c.bruto, b.retieneCliente ? "Cliente" : "Yo (F29)"]);
    }
    const csv = "﻿" + filas.map((f) => f.map((x) => `"${String(x).replace(/"/g, '""')}"`).join(";")).join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    a.download = `boletas-honorarios-${anioActual}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  });

  // ---------- calendario ----------
  const dtstamp = () => new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
  function descargarIcs(texto, nombre) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([texto], { type: "text/calendar;charset=utf-8" }));
    a.download = nombre;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  function calendarioPendientes(e) {
    if (e) e.preventDefault();
    const cal = Calc.calendarioF29(Calc.resumen(boletas).meses, hoyLocal(), dtstamp());
    if (!cal.cantidad) {
      alert("No tienes pagos de PPM pendientes. Solo hay que pagar PPM en los meses en que emites boletas sin retención (marca \"Mi cliente me retiene\" solo si tu cliente retiene).\n\nSi quieres, usa el recordatorio fijo del día 20 de cada mes.");
      return;
    }
    descargarIcs(cal.ics, "vencimientos-f29.ics");
  }
  $("calendario").addEventListener("click", calendarioPendientes);
  $("alerta-ppm").addEventListener("click", (e) => { if (e.target.dataset.cal) calendarioPendientes(e); });
  $("cal-mensual").addEventListener("click", (e) => {
    e.preventDefault();
    descargarIcs(Calc.calendarioMensual(hoyLocal(), dtstamp()), "recordatorio-mensual-f29.ics");
  });

  calcular();
  dibujar();
})();
