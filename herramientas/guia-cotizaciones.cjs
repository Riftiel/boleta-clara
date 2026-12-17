// Guía: cotizaciones de independientes en la Operación Renta 2027.
// Verificada el 2026-12-17 contra ChileAtiende (ficha 12016, act. 05-01-2026) y la
// Subsecretaría de Previsión Social. No se usan las páginas antiguas del SII
// (2032-cp-2035 y cotizacion_previsional.html), que tienen tasas y montos de 2012-2016.
module.exports = {
  slug: "cotizaciones-honorarios-operacion-renta-2027",
  titulo: "Cotizaciones de boletas de honorarios en la Operación Renta 2027: cobertura total o parcial",
  corto: "Cotizaciones en la Operación Renta 2027",
  descripcion: "Quién debe cotizar por boletas de honorarios, cómo se calcula la renta imponible (80%), la diferencia entre cobertura total y parcial (90% en 2027) y qué cubre. Con fuentes oficiales.",
  cuerpo: `
<p class="resumen"><b>En corto:</b> lo que te retienen en tus boletas se usa en la Operación Renta de abril para pagar tus cotizaciones (pensión, salud y seguros). La base es el <b>80%</b> de lo que facturaste el año anterior. En la Operación Renta 2027 aún puedes elegir <b>cobertura parcial</b>, que cotiza pensión y salud sobre el <b>90%</b> de esa base; desde 2028 solo existirá la cobertura total.</p>

<h2>¿Quién tiene que cotizar?</h2>
<p>Si durante el año emitiste boletas de honorarios por un monto bruto igual o superior a <b>cinco ingresos mínimos mensuales</b>, cotizas obligatoriamente en la Operación Renta del año siguiente. Como referencia, para la Operación Renta 2026 (boletas de 2025) ese límite fue de <b>$2.767.765</b>.</p>
<p>Están exentos, según ChileAtiende:</p>
<ul>
  <li>Hombres que al 1 de enero de 2018 tenían 55 años o más, y mujeres que a esa fecha tenían 50 años o más.</li>
  <li>Personas pensionadas (excepto por invalidez parcial).</li>
  <li>Personas afiliadas a un régimen distinto de las AFP.</li>
  <li>Quienes emitieron boletas por menos de cinco ingresos mínimos mensuales en el año.</li>
</ul>

<h2>Cómo se calcula la base</h2>
<p>Tu <b>renta imponible anual</b> es el <b>80%</b> del total bruto de las boletas que emitiste el año anterior. El SII calcula las cotizaciones en tu declaración de Renta y la Tesorería las paga a cada institución, con cargo a lo que te retuvieron (o pagaste como PPM).</p>
<p>La retención se usa en este orden: Seguro de Invalidez y Sobrevivencia (SIS), seguro de accidentes del trabajo (ATEP), Seguro SANNA, salud y, por último, pensiones.</p>

<h2>Cobertura total o parcial</h2>
<table class="tabla-guia">
  <thead><tr><th></th><th>Cobertura total</th><th>Cobertura parcial (2027)</th></tr></thead>
  <tbody>
    <tr><td>SIS, ATEP y SANNA</td><td>100% de la renta imponible</td><td>100% de la renta imponible</td></tr>
    <tr><td>Salud y pensiones</td><td>100% de la renta imponible</td><td>90% de la renta imponible</td></tr>
    <tr><td>Tu retención</td><td>Se destina al pago de cotizaciones</td><td>Una parte vuelve a ti como devolución</td></tr>
    <tr><td>Licencias médicas y subsidios maternales</td><td>Se calculan sobre el 100%</td><td>Se calculan sobre una base menor</td></tr>
  </tbody>
</table>
<p>La cobertura parcial es transitoria y sube cada año: 70% en la Operación Renta 2025, 80% en 2026, <b>90% en 2027</b> y 100% en 2028, cuando deja de existir.</p>

<h2>Un ejemplo con números</h2>
<p>Si en 2026 emitiste boletas por <b>$10.000.000</b> brutos:</p>
<ul>
  <li>Renta imponible: 80% de $10.000.000 = <b>$8.000.000</b>.</li>
  <li>Con cobertura total, todo se cotiza sobre $8.000.000.</li>
  <li>Con cobertura parcial en la Operación Renta 2027, SIS, ATEP y SANNA se cotizan sobre $8.000.000, y salud y pensiones sobre el 90%, es decir, <b>$7.200.000</b>.</li>
</ul>
<p>El monto exacto en pesos depende de tu AFP, de tu sistema de salud y de tu actividad (el seguro de accidentes tiene una tasa adicional que va de 0% a 3,4%), así que usa el <a href="https://previsionsocial.gob.cl/simulador/" target="_blank" rel="noopener">simulador oficial de la Subsecretaría de Previsión Social</a>.</p>
<p><a class="boton" href="../#t-reg">Lleva el total de tus boletas del año en Boleta Clara</a></p>

<h2>¿Qué te da cotizar?</h2>
<p>La cobertura va desde el <b>1 de julio</b> del año en que pagas las cotizaciones hasta el <b>30 de junio</b> del año siguiente. Por ejemplo, lo que pagues en la Operación Renta 2027 te cubre de julio de 2027 a junio de 2028. Incluye:</p>
<ul>
  <li>Salud en Fonasa o Isapre, con licencias médicas y subsidios maternales.</li>
  <li>Seguro de accidentes del trabajo y enfermedades profesionales.</li>
  <li>Seguro SANNA, para acompañar a un hijo o hija menor de edad en riesgo vital o con una condición grave de salud.</li>
  <li>Pensión de vejez, invalidez y sobrevivencia, y asignación familiar si corresponde.</li>
</ul>

<h2>Dónde ver tu cálculo</h2>
<p>En sii.cl: <i>Servicios online → Boleta de honorarios electrónica → Cotizaciones previsionales</i>, con tu Clave Tributaria o ClaveÚnica. Ahí aparecen el detalle del cálculo y el certificado.</p>
<p>Según el SII, si los impuestos que te determinan en la declaración anual son menores que lo retenido, tienes derecho a la devolución del excedente, y las retenciones pueden destinarse a tus cotizaciones obligatorias.</p>
`,
  fuentes: [
    ["ChileAtiende – Cotización de trabajadores que emiten boletas de honorarios (act. 5 de enero de 2026)", "https://www.chileatiende.gob.cl/fichas/12016-cotizacion-de-trabajadores-que-emiten-boletas-de-honorarios"],
    ["Subsecretaría de Previsión Social – ¿Qué dice la ley? (tabla de cobertura parcial 2019–2028)", "https://previsionsocial.gob.cl/ley-honorarios/que-dice-la-ley/"],
    ["Subsecretaría de Previsión Social – Opciones para cotizar", "https://previsionsocial.gob.cl/ley-honorarios/opciones-para-cotizar/"],
    ["Subsecretaría de Previsión Social – Simulador de cotización", "https://previsionsocial.gob.cl/simulador/"],
    ["SII – Dónde ver el cálculo de las cotizaciones por honorarios", "https://www.sii.cl/preguntas_frecuentes/declaracion_renta/001_140_7371.htm"],
    ["SII – Devolución de lo retenido en boletas de honorarios", "https://www.sii.cl/preguntas_frecuentes/declaracion_renta/001_140_0974.htm"],
    ["Ley N° 21.133 (Biblioteca del Congreso Nacional)", "https://www.bcn.cl/leychile/navegar?idNorma=1128420"],
  ],
  preguntas: [
    ["¿Qué es la cobertura parcial en la Operación Renta 2027?", "Una opción transitoria en la que cotizas para salud y pensiones sobre el 90% de tu renta imponible (SIS, ATEP y SANNA siguen sobre el 100%). Recibes más devolución, pero tus licencias médicas se calculan sobre una base menor. Desde 2028 solo existe la cobertura total."],
    ["¿Cómo se calcula la renta imponible de las boletas de honorarios?", "Es el 80% del total bruto de las boletas de honorarios emitidas el año anterior."],
    ["¿Quién está obligado a cotizar por boletas de honorarios?", "Quien emitió boletas por cinco ingresos mínimos mensuales o más en el año, salvo exenciones como pensionados, afiliados a regímenes distintos de las AFP, y hombres de 55 o más y mujeres de 50 o más al 1 de enero de 2018."],
  ],
};
