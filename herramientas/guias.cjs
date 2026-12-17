// Genera las páginas de guías en /guias/ y actualiza sitemap.xml.
// Uso: node herramientas/guias.cjs
// Cada guía debe apoyarse SOLO en fuentes oficiales, listadas en `fuentes`.
const fs = require("node:fs");
const path = require("node:path");

const RAIZ = path.resolve(__dirname, "..");
const BASE = "https://riftiel.github.io/boleta-clara/";
const HOY = "2026-12-17";

const guias = [
  {
    slug: "cliente-no-retiene",
    titulo: "¿Qué pasa si mi cliente no me retiene la boleta de honorarios?",
    corto: "Si tu cliente no retiene",
    descripcion: "Quién está obligado a retener, qué hacer si tu cliente es una persona natural o no retiene, y cómo pagar tú el PPM en el F29. Con fuentes del SII.",
    cuerpo: `
<p class="resumen"><b>En corto:</b> si tu cliente no retiene, recibes el monto completo de la boleta, pero <b>tú</b> debes pagar ese mismo porcentaje (15,25% en 2026, 16% en 2027) como <b>PPM</b> en el Formulario 29, por internet.</p>

<h2>¿Quién está obligado a retener?</h2>
<p>Según el SII, deben retener cuando pagan honorarios:</p>
<ul>
  <li>Las instituciones fiscales y semifiscales, y los organismos fiscales y semifiscales de administración autónoma.</li>
  <li>Las municipalidades.</li>
  <li>Las personas jurídicas en general (por ejemplo, empresas constituidas como sociedad).</li>
  <li>Las personas con rentas de Primera Categoría que estén obligadas a llevar contabilidad.</li>
</ul>
<p>Si tu cliente no está en esa lista (por ejemplo, una persona natural común), lo normal es que <b>no retenga</b>.</p>

<h2>Lo eliges al emitir la boleta</h2>
<p>Cuando emites una boleta de honorarios electrónica en sii.cl, el sistema te pide marcar una de dos opciones:</p>
<ol>
  <li><b>El receptor retiene</b> el porcentaje. En ese caso tú no tienes que hacer ninguna declaración mensual: la empresa retiene y paga al fisco.</li>
  <li><b>Tú, como emisor, te encargas del PPM</b>. Recibes el total y debes declarar y pagar ese porcentaje en el Formulario 29.</li>
</ol>

<h2>Cuánto pagas: un ejemplo</h2>
<p>El SII da este ejemplo: por una boleta de <b>$150.000</b> sin retención emitida en 2026, el PPM obligatorio es <b>$22.875</b> (15,25%). En 2027, con la tasa de 16%, esa misma boleta implicaría un PPM de <b>$24.000</b>.</p>
<p><a class="boton" href="../#t-reg">Anota tus boletas y calcula tu PPM en Boleta Clara</a></p>

<h2>Cómo se paga</h2>
<ul>
  <li>El F29 se declara <b>solo por internet</b>: en sii.cl, <i>Servicios online → Impuestos mensuales → Declaración mensual (F29)</i>. No se puede pagar en formulario de papel.</li>
  <li>El plazo es <b>hasta el día 20 del mes siguiente</b> si declaras y pagas el F29 por internet como emisor de boletas de honorarios electrónicas; si no, es <b>hasta el día 12</b>. Si el último día cae en sábado, domingo o feriado, se corre al día hábil siguiente.</li>
  <li>En Boleta Clara puedes <a href="../#t-reg">descargar tus vencimientos al calendario</a> para que no se te pase.</li>
  <li>Lo que pagas como PPM no se pierde: se abona a tu impuesto en la <b>Operación Renta</b> de abril del año siguiente.</li>
</ul>
`,
    fuentes: [
      ["SII – ¿Quiénes están obligados a retener cuando pagan honorarios?", "https://www.sii.cl/preguntas_frecuentes/impuestos_mensuales/001_130_5316.htm"],
      ["SII – ¿Al emitir una boleta electrónica es necesario declarar PPM?", "https://www.sii.cl/preguntas_frecuentes/boleta_honorario_electr/001_120_0889.htm"],
      ["SII – Pago del PPM solo por internet (F29)", "https://www.sii.cl/preguntas_frecuentes/boleta_honorario_electr/001_120_1811.htm"],
      ["SII – Ejemplos de retención y PPM", "https://www.sii.cl/destacados/boletas_honorarios/ejemplos_bh.html"],
      ["SII – Plazos para presentar el Formulario 29 (día 12 o día 20)", "https://www.sii.cl/preguntas_frecuentes/impuestos_mensuales/001_130_1060.htm"],
      ["SII – Noticia sobre la Resolución N°128 de 2025 (abono en la Renta)", "https://www.sii.cl/noticias/2025/131025noti01smn.htm"],
    ],
    preguntas: [
      ["¿Qué pasa si mi cliente no me retiene la boleta de honorarios?", "Recibes el monto completo, pero debes pagar tú ese porcentaje como PPM en el Formulario 29, por internet."],
      ["¿Quién está obligado a retener honorarios?", "Instituciones fiscales y semifiscales, municipalidades, personas jurídicas en general y personas con rentas de Primera Categoría obligadas a llevar contabilidad."],
    ],
  },
  {
    slug: "clientes-extranjeros-y-plataformas",
    titulo: "Boleta de honorarios a clientes extranjeros y plataformas digitales (YouTube, TikTok y otras)",
    corto: "Clientes extranjeros y plataformas",
    descripcion: "Qué RUT usar al emitir boleta de honorarios a un cliente extranjero (44.444.446-0) o por ingresos de plataformas digitales (44.444.447-9), qué monto poner y cómo pagar el PPM.",
    cuerpo: `
<p class="resumen"><b>En corto:</b> en los dos casos <b>nadie te retiene</b>, así que tú pagas el PPM en el F29. Lo que cambia es el RUT que pones como receptor.</p>

<h2>Caso 1: le prestas un servicio a un cliente extranjero</h2>
<ul>
  <li>Sí puedes emitir boleta de honorarios electrónica a un cliente extranjero desde sii.cl.</li>
  <li>Como receptor se usa el RUT <b>44.444.446-0</b>, junto con el nombre del cliente extranjero, sin domicilio ni residencia en Chile (sea persona natural o empresa).</li>
  <li>Esa boleta <b>no tiene retención del receptor</b>: el PPM lo pagas tú.</li>
  <li>Ojo: el SII advierte que usar ese RUT para clientes con domicilio o residencia en Chile se sanciona según el Código Tributario.</li>
</ul>

<h2>Caso 2: recibes pagos de una plataforma digital (creadores de contenido)</h2>
<p>Desde la Resolución N°128 de 2025, el SII considera la actividad de creadores de contenido e <i>influencers</i> como servicios profesionales. Si recibes ingresos de suscriptores u otros usuarios a través de una plataforma (nacional o extranjera):</p>
<ul>
  <li>Emite la boleta <b>en la fecha en que la plataforma te paga</b>.</li>
  <li>A nombre de <b>"Usuarios de Plataformas Digitales"</b>, RUT genérico <b>44.444.447-9</b>.</li>
  <li>El monto es el <b>líquido recibido</b>, descontada la comisión que cobra la plataforma.</li>
  <li>Si te pagaron en moneda extranjera, usa el <b>tipo de cambio del día del pago</b>.</li>
  <li>En el detalle, indica además el <b>nombre de la plataforma</b>.</li>
</ul>

<h2>El PPM: lo pagas tú</h2>
<ul>
  <li>Declara y paga el porcentaje del año (15,25% en 2026, 16% en 2027) en el <b>Formulario 29</b>, hasta el <b>día 20 del mes siguiente</b> a la emisión de la boleta si declaras y pagas por internet (si no, hasta el día 12). Para creadores de contenido, el SII te deja una propuesta de declaración.</li>
  <li>Ese PPM se abona a tu Impuesto Global Complementario en la Operación Renta de abril del año siguiente.</li>
</ul>
<p><a class="boton" href="../#t-reg">Registra la boleta como "sin retención" en Boleta Clara y te avisamos cuánto y hasta cuándo pagar</a></p>

<h2>Gastos que puedes rebajar (creadores de contenido)</h2>
<p>Según la misma resolución, puedes elegir una de estas dos opciones:</p>
<ul>
  <li><b>Gasto presunto</b> de 30% de los ingresos brutos anuales actualizados, con un tope de 15 UTA al año, o</li>
  <li><b>Gastos efectivos</b> necesarios para producir la renta, debidamente documentados. En este caso no puedes volver a rebajar las comisiones que ya te descontó la plataforma.</li>
</ul>
<p>Si operas como empresa (contratas personal, compras equipos profesionales), el SII indica que debes iniciar actividades en Primera Categoría y tributar como empresa.</p>
`,
    fuentes: [
      ["SII – Boletas de honorarios a clientes extranjeros (RUT 44.444.446-0)", "https://www.sii.cl/preguntas_frecuentes/boleta_honorario_electr/001_120_3748.htm"],
      ["SII – Noticia sobre la Resolución N°128 de 2025 para creadores de contenido (RUT 44.444.447-9)", "https://www.sii.cl/noticias/2025/131025noti01smn.htm"],
      ["SII – Cómo debe tributar un influencer o creador de contenido", "https://www.sii.cl/destacados/renta/2026/influencers/"],
      ["SII – Tasa de retención por año", "https://www.sii.cl/destacados/boletas_honorarios/aumento_gradual.html"],
      ["SII – Plazos para presentar el Formulario 29", "https://www.sii.cl/preguntas_frecuentes/impuestos_mensuales/001_130_1060.htm"],
    ],
    preguntas: [
      ["¿Qué RUT uso para emitir boleta de honorarios a un cliente extranjero?", "El RUT 44.444.446-0, junto con el nombre del cliente extranjero sin domicilio ni residencia en Chile. El PPM lo paga el emisor."],
      ["¿Qué RUT uso para la boleta de honorarios por ingresos de plataformas digitales?", "El RUT genérico 44.444.447-9, a nombre de \"Usuarios de Plataformas Digitales\", en la fecha en que la plataforma paga y por el monto líquido recibido."],
    ],
  },
  {
    slug: "retencion-honorarios-2027",
    titulo: "Retención de boletas de honorarios 2027: 16%",
    corto: "Retención 2027 (16%)",
    descripcion: "Desde el 1 de enero de 2027 la retención de boletas de honorarios sube a 16% y en 2028 a 17%. Tabla del SII, ejemplos y para qué sirve lo que te retienen.",
    cuerpo: `
<p class="resumen"><b>En corto:</b> las boletas de honorarios emitidas en <b>2027</b> tienen una retención de <b>16%</b> (en 2026 es 15,25%). En <b>2028</b> sube a <b>17%</b>, la tasa final del aumento gradual.</p>

<h2>Tabla oficial del SII</h2>
<table class="tabla-guia">
  <thead><tr><th>Año</th><th>Retención</th></tr></thead>
  <tbody>
    <tr><td>2024</td><td>13,75%</td></tr>
    <tr><td>2025</td><td>14,5%</td></tr>
    <tr><td>2026</td><td>15,25%</td></tr>
    <tr class="marcada"><td>2027</td><td>16%</td></tr>
    <tr><td>2028</td><td>17%</td></tr>
  </tbody>
</table>
<p>El aumento es de 0,75 puntos por año hasta 2027 y de 1 punto en 2028. El cambio aplica a todos los emisores de boletas de honorarios electrónicas, y si las emites en sii.cl el sistema aplica la tasa nueva automáticamente.</p>

<h2>Ejemplos en 2027</h2>
<table class="tabla-guia">
  <thead><tr><th>Bruto</th><th>Retención 16%</th><th>Líquido</th></tr></thead>
  <tbody>
    <tr><td>$250.000</td><td>$40.000</td><td>$210.000</td></tr>
    <tr><td>$500.000</td><td>$80.000</td><td>$420.000</td></tr>
    <tr><td>$1.000.000</td><td>$160.000</td><td>$840.000</td></tr>
  </tbody>
</table>
<p>La retención se calcula sobre el monto bruto y se redondea al peso, igual que en los ejemplos del SII. Como referencia, el SII da este ejemplo para 2026: por $100.000 cobrados se retienen $15.250 (15,25%) y recibes $84.750.</p>
<p><a class="boton" href="../">Calcula cualquier monto, de bruto a líquido o de líquido a bruto</a></p>

<h2>¿Para qué sirve lo que te retienen?</h2>
<ul>
  <li>El aumento de la retención viene de la Ley N°21.133, que incorporó a los trabajadores independientes a la protección social: lo retenido puede destinarse a tus <b>cotizaciones previsionales obligatorias</b>, que se pagan en la Operación Renta de abril del año siguiente.</li>
  <li>Lo retenido (o el PPM que pagas tú si tu cliente no retiene) también se <b>abona a tu impuesto anual</b> en esa misma declaración.</li>
  <li>Según el SII, si los impuestos que te determinan en la declaración anual son <b>menores</b> que lo retenido, tienes derecho a la <b>devolución del excedente</b> (o de todo lo retenido, si no te afectan los impuestos anuales).</li>
</ul>
`,
    fuentes: [
      ["SII – ¿Cómo será el aumento gradual?", "https://www.sii.cl/destacados/boletas_honorarios/aumento_gradual.html"],
      ["SII – ¿Para quiénes aplica el cambio?", "https://www.sii.cl/destacados/boletas_honorarios/quienes.html"],
      ["SII – Ejemplos de retención", "https://www.sii.cl/destacados/boletas_honorarios/ejemplos_bh.html"],
      ["SII – Retención 2026 y Ley N°21.133 (cotizaciones de independientes)", "https://www.sii.cl/noticias/2025/261225noti01smn.htm"],
      ["SII – ¿Tengo derecho a la devolución de lo retenido en boletas de honorarios?", "https://www.sii.cl/preguntas_frecuentes/declaracion_renta/001_140_0974.htm"],
    ],
    preguntas: [
      ["¿Cuál es la retención de boleta de honorarios en 2027?", "16% del monto bruto. En 2026 es 15,25% y en 2028 será 17%."],
      ["¿Cuánto me retienen de una boleta de $1.000.000 en 2027?", "$160.000; recibes $840.000 líquido."],
    ],
  },
];

guias.unshift(require("./guia-cotizaciones.cjs"));

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function pagina(g) {
  const url = `${BASE}guias/${g.slug}.html`;
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Article", headline: g.titulo, description: g.descripcion, inLanguage: "es-CL", datePublished: HOY, dateModified: HOY, mainEntityOfPage: url, author: { "@type": "Organization", name: "Boleta Clara", url: BASE }, publisher: { "@type": "Organization", name: "Boleta Clara", url: BASE }, image: BASE + "og.png" },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Boleta Clara", item: BASE },
        { "@type": "ListItem", position: 2, name: "Guías", item: BASE + "guias/" },
        { "@type": "ListItem", position: 3, name: g.corto, item: url } ] },
      { "@type": "FAQPage", mainEntity: g.preguntas.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    ],
  };
  const otras = guias.filter((o) => o.slug !== g.slug).map((o) => `<li><a href="${o.slug}.html">${o.titulo}</a></li>`).join("\n      ");
  return `<!DOCTYPE html>
<html lang="es-CL">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(g.titulo)} | Boleta Clara</title>
<meta name="description" content="${esc(g.descripcion)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article">
<meta property="og:locale" content="es_CL">
<meta property="og:site_name" content="Boleta Clara">
<meta property="og:title" content="${esc(g.titulo)}">
<meta property="og:description" content="${esc(g.descripcion)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${BASE}og.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='8' fill='%231f6feb'/><path d='M9 17l5 5 9-11' stroke='white' stroke-width='3.5' fill='none' stroke-linecap='round' stroke-linejoin='round'/></svg>">
<link rel="stylesheet" href="guias.css">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body>
<header><div class="contenedor barra"><a class="marca" href="../"><span class="logo" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-11"/></svg></span>Boleta Clara</a><a href="../">Calculadora</a></div></header>
<main class="contenedor">
  <nav class="migas"><a href="../">Inicio</a> › <a href="./">Guías</a> › ${esc(g.corto)}</nav>
  <article>
    <h1>${esc(g.titulo)}</h1>
    <p class="fecha">Actualizado el 17 de diciembre de 2026 · Información verificada en sii.cl</p>
    ${g.cuerpo.trim()}
    <section class="fuentes">
      <h2>Fuentes oficiales</h2>
      <ul>
      ${g.fuentes.map(([n, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${esc(n)}</a></li>`).join("\n      ")}
      </ul>
    </section>
  </article>
  <section class="otras">
    <h2>Otras guías</h2>
    <ul>
      ${otras}
    </ul>
  </section>
  <footer>Boleta Clara es una herramienta informativa y no reemplaza la asesoría de un contador ni la información oficial del <a href="https://www.sii.cl" target="_blank" rel="noopener">SII</a>. Las respuestas del SII son referenciales y deben complementarse con tu situación particular.</footer>
</main>
</body>
</html>
`;
}

function indice() {
  return `<!DOCTYPE html>
<html lang="es-CL">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Guías de boletas de honorarios | Boleta Clara</title>
<meta name="description" content="Guías cortas sobre boletas de honorarios en Chile: retención 2027, clientes que no retienen, clientes extranjeros y plataformas digitales. Con fuentes del SII.">
<link rel="canonical" href="${BASE}guias/">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='8' fill='%231f6feb'/><path d='M9 17l5 5 9-11' stroke='white' stroke-width='3.5' fill='none' stroke-linecap='round' stroke-linejoin='round'/></svg>">
<link rel="stylesheet" href="guias.css">
</head>
<body>
<header><div class="contenedor barra"><a class="marca" href="../"><span class="logo" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-11"/></svg></span>Boleta Clara</a><a href="../">Calculadora</a></div></header>
<main class="contenedor">
  <nav class="migas"><a href="../">Inicio</a> › Guías</nav>
  <h1>Guías de boletas de honorarios</h1>
  <p class="fecha">Explicaciones cortas, con la fuente oficial del SII en cada una.</p>
  <ul class="tarjetas">
    ${guias.map((g) => `<li><a href="${g.slug}.html"><b>${esc(g.titulo)}</b><span>${esc(g.descripcion)}</span></a></li>`).join("\n    ")}
  </ul>
  <footer>Boleta Clara es una herramienta informativa y no reemplaza la asesoría de un contador ni la información oficial del SII.</footer>
</main>
</body>
</html>
`;
}

const dir = path.join(RAIZ, "guias");
fs.mkdirSync(dir, { recursive: true });
for (const g of guias) fs.writeFileSync(path.join(dir, g.slug + ".html"), pagina(g));
fs.writeFileSync(path.join(dir, "index.html"), indice());

const urls = [BASE, BASE + "guias/", ...guias.map((g) => `${BASE}guias/${g.slug}.html`)];
fs.writeFileSync(path.join(RAIZ, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url>\n    <loc>${u}</loc>\n    <lastmod>${HOY}</lastmod>\n  </url>`).join("\n")}
</urlset>
`);
fs.writeFileSync(path.join(RAIZ, "herramientas", "urls.json"), JSON.stringify(urls, null, 2));
console.log(`${guias.length} guías + índice generados; sitemap con ${urls.length} URLs.`);
