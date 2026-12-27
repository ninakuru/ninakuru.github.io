// Precio según el país de quien mira. Se sabe por la zona horaria del equipo: no se pide ubicación ni se envía nada a nadie.
// Orden: ?pais=EC en el enlace, lo que la persona eligió, la zona horaria. Si no se reconoce, dólares.
// a: cuánto vale 1 dólar en su moneda (27 dic 2026, open.er-api.com). Solo sirve para el "unos..."; se cobra en dólares.
const PAISES = {
  AR: { n: 'Argentina' }, BO: { n: 'Bolivia' }, CL: { n: 'Chile', a: 1014, s: 'pesos chilenos', r: 1000 }, CO: { n: 'Colombia', a: 3427, s: 'pesos colombianos', r: 5000 }, CR: { n: 'Costa Rica', a: 443, s: 'colones', r: 500 }, CU: { n: 'Cuba' }, EC: { n: 'Ecuador' }, SV: { n: 'El Salvador' }, ES: { n: 'España', a: .934, s: 'euros', r: 1 }, US: { n: 'Estados Unidos' }, GT: { n: 'Guatemala', a: 7.65, s: 'quetzales', r: 10 }, HN: { n: 'Honduras', a: 26.8, s: 'lempiras', r: 50 }, MX: { n: 'México', a: 19.86, s: 'pesos mexicanos', r: 10 }, NI: { n: 'Nicaragua', a: 36.8, s: 'córdobas', r: 50 }, PA: { n: 'Panamá' }, PY: { n: 'Paraguay', a: 6188, s: 'guaraníes', r: 10000 }, PE: { n: 'Perú' }, PR: { n: 'Puerto Rico' }, DO: { n: 'República Dominicana', a: 60.7, s: 'pesos dominicanos', r: 50 }, UY: { n: 'Uruguay', a: 41.4, s: 'pesos uruguayos', r: 50 }, VE: { n: 'Venezuela' }, OT: { n: 'Otro país' }
};
const ZONAS = { Lima: 'PE', Guayaquil: 'EC', Galapagos: 'EC', Bogota: 'CO', La_Paz: 'BO', Santiago: 'CL', Punta_Arenas: 'CL', Coyhaique: 'CL', Easter: 'CL', Buenos_Aires: 'AR', Asuncion: 'PY', Montevideo: 'UY', Caracas: 'VE', Panama: 'PA', Costa_Rica: 'CR', Managua: 'NI', Tegucigalpa: 'HN', El_Salvador: 'SV', Guatemala: 'GT', Santo_Domingo: 'DO', Havana: 'CU', Puerto_Rico: 'PR', Mexico_City: 'MX', Cancun: 'MX', Merida: 'MX', Monterrey: 'MX', Matamoros: 'MX', Chihuahua: 'MX', Ciudad_Juarez: 'MX', Ojinaga: 'MX', Hermosillo: 'MX', Mazatlan: 'MX', Bahia_Banderas: 'MX', Tijuana: 'MX', Madrid: 'ES', Canary: 'ES', Ceuta: 'ES', New_York: 'US', Chicago: 'US', Denver: 'US', Phoenix: 'US', Los_Angeles: 'US', Detroit: 'US', Anchorage: 'US', Honolulu: 'US' };
const paisDeZona = z => /^America\/Argentina\//.test(z) ? 'AR' : ZONAS[String(z).split('/').pop()] || 'OT';
const PAIS = (() => {
  if (typeof window === 'undefined') return 'PE';
  const q = (new URLSearchParams(location.search).get('pais') || '').toUpperCase(); if (PAISES[q]) return q;
  try { const g = localStorage.getItem('pais'); if (PAISES[g]) return g; } catch {}
  try { return paisDeZona(Intl.DateTimeFormat().resolvedOptions().timeZone); } catch { return 'OT'; }
})();
// Fuera del Perú: lista en dólares que ya cubre la comisión por cobrar del extranjero. Mitad y mitad, sin cuotas largas ni fotos en el local.
const PRECIOS_USD = { presencia: 99, atiende: 149, gestiona: 399, renovacion: 35, renovacionGestiona: 115, cuidado: 12, seccion: 20, ingles: 25 };
function ponerPais(k) {
  if (k === 'PE') return; const u = PRECIOS_USD;
  for (const p in PLANES) PLANES[p].unico = u[p]; for (const c in CUOTAS) delete CUOTAS[c];
  EXTRAS.cuidado.mes = u.cuidado; EXTRAS.seccion.unico = u.seccion; EXTRAS.ingles.unico = u.ingles; delete EXTRAS.fotos; delete EXTRAS.pe;
  RENOVACION = u.renovacion; RENOVACION_GESTIONA = u.renovacionGestiona;
}
const aprox = usd => { const p = PAISES[PAIS]; return p.a ? `unos ${(Math.round(usd * p.a / p.r) * p.r).toLocaleString('es-PE').replace(/,/g, '.')} ${p.s}` : ''; };
if (typeof module !== 'undefined') module.exports = { PAISES, ZONAS, paisDeZona, PRECIOS_USD }; else ponerPais(PAIS);
