# Boleta Clara

Herramienta web gratuita para quienes emiten boletas de honorarios en Chile. Es el primer producto de la "fábrica de herramientas".

## Qué hace (versión gratis, v1)
- Calculadora **bruto → líquido** y **líquido → bruto**, con la tasa de cada año (2020–2028).
- **Registro de boletas** guardado en el navegador (no hay servidor ni base de datos), con resumen mensual.
- Separa lo que **retiene el cliente** de lo que **pagas tú en el F29** (boletas sin retención), con la fecha de vencimiento (día 20 del mes siguiente).
- Exporta a CSV, que se abre en Excel.

## Verificación
- Tasas: [SII – aumento gradual](https://www.sii.cl/destacados/boletas_honorarios/aumento_gradual.html) (consultado 2026-12-17).
- `node test.cjs` compara los cálculos con los [ejemplos oficiales del SII](https://www.sii.cl/destacados/boletas_honorarios/ejemplos_bh.html). Todos pasan.

## Probar en local
```
node servidor.cjs
```
Luego abre http://localhost:5180

## Archivos
- `index.html`: página, estilos y textos (SEO incluido)
- `calc.js`: cálculos (sirve en el navegador y en Node)
- `app.js`: interfaz y registro
- `test.cjs`: pruebas con los ejemplos oficiales

## En línea
- Sitio: https://riftiel.github.io/boleta-clara/ (GitHub Pages, se actualiza con cada push a main)
- SEO: URL canónica, Open Graph (og.png), datos estructurados WebApplication + FAQPage, sitemap.xml
- Bing/Yandex: aviso por IndexNow (la clave es el .txt de 32 caracteres en la raíz del repo). Para volver a avisar después de un cambio, envía un POST a https://api.indexnow.org/indexnow con host, key, keyLocation y urlList.
- Nota: robots.txt dentro de /boleta-clara/ no lo leen los buscadores (solo cuenta el de la raíz del dominio); con dominio propio sí servirá.
- Google Search Console: se verifica con la etiqueta meta en el lugar de `<!-- VERIFICACION_GOOGLE -->` en index.html.

## Próximos pasos
1. ~~Publicar gratis~~ ✅ Hecho en GitHub Pages.
2. **Dominio** (pagado, para más adelante): `boletaclara.cl` estaba libre el 2026-12-17 en NIC Chile (cuesta alrededor de un año de pago; ver tarifas en nic.cl).
3. **Que la encuentren en Google**: Search Console, sitemap y páginas de ayuda útiles (por ejemplo "¿qué pasa si mi cliente no retiene?"), siempre con fuente oficial.
4. **Versión de pago** (cuando haya visitas): estimación de la Operación Renta (devolución o pago), recordatorios del F29 por correo y planilla Excel premium. Cobro por Mercado Pago (suscripción) o Gumroad (pago único). Cada parámetro (UTA, tramos, cotizaciones) se verifica en el SII antes.
5. **Medir**: analítica sin cookies (por ejemplo Cloudflare Web Analytics) para ver si hay tráfico antes de construir la parte de pago.

## Guías

Las páginas de `guias/` se generan con `node herramientas/guias.cjs` (también rehace `sitemap.xml`). Cada guía debe apoyarse solo en fuentes oficiales del SII, que se listan al final de la página.
