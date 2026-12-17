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

## Próximos pasos
1. **Publicar gratis**: Cloudflare Pages o GitHub Pages. El usuario crea la cuenta; yo preparo el despliegue.
2. **Dominio**: `boletaclara.cl` estaba libre el 2026-12-17 en NIC Chile (cuesta alrededor de un año de pago; ver tarifas en nic.cl).
3. **Que la encuentren en Google**: Search Console, sitemap y páginas de ayuda útiles (por ejemplo "¿qué pasa si mi cliente no retiene?"), siempre con fuente oficial.
4. **Versión de pago** (cuando haya visitas): estimación de la Operación Renta (devolución o pago), recordatorios del F29 por correo y planilla Excel premium. Cobro por Mercado Pago (suscripción) o Gumroad (pago único). Cada parámetro (UTA, tramos, cotizaciones) se verifica en el SII antes.
5. **Medir**: analítica sin cookies (por ejemplo Cloudflare Web Analytics) para ver si hay tráfico antes de construir la parte de pago.
