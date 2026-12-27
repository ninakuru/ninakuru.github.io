// Copia pública de finanzas/ventas/calculo.js, sin costos ni precio fundador. recursos/prueba-precios.js avisa si se separan.
const PLANES = {
  presencia: { nombre: 'Presencia', para: 'Que te encuentren y te escriban', unico: 300, mes: 0, partes: [[50, 0], [50, 5]], incluye: ['Hasta 5 secciones, con el diseño a tu gusto', 'WhatsApp, mapa, horario y precios', 'Dominio .com del primer año', 'Tus colores, textos, fotos y logo', '1 ronda de cambios', 'Un correo con tu dominio', '1 año de soporte si algo falla', '1 mes de cambios pequeños sin costo', 'Lista en 5 días desde que recibo tus datos y fotos'] },
  atiende: { nombre: 'Atiende', para: 'Que te pidan o reserven por WhatsApp', unico: 450, mes: 0, partes: [[50, 0], [50, 10]], incluye: ['Todo lo de Presencia, o una página dibujada desde cero', 'El pedido o la reserva te llega escrito al WhatsApp', 'Código QR para tu local', '2 correos con tu dominio', 'Una lista donde tú mismo cambias tus precios, y te enseño a usarla', '2 rondas de cambios', '3 meses de cambios pequeños sin costo', 'Reporte de visitas a los 30 días', 'Lista en 10 días desde que recibo tus datos y fotos'] },
  gestiona: { nombre: 'Gestiona', para: 'Que tu agenda se ordene sola', unico: 1200, mes: 0, partes: [[40, 0], [30, 10], [30, 21]], incluye: ['Todo lo de Atiende', 'Agenda que no deja cruzar horas', 'Panel privado: reservas, clientes y precios', 'Cuentas para tus socios o alumnos, si las necesitas', 'El resumen del mes en tu panel', '6 meses de cambios pequeños sin costo', 'Lista en 21 días desde que recibo tus datos y fotos'] }
};
const CUOTAS = { presencia: { inicial: 100, mes: 50, meses: 4 }, atiende: { inicial: 150, mes: 50, meses: 6 } }; let RENOVACION = 100, RENOVACION_PE = 150, RENOVACION_GESTIONA = 350;
const EXTRAS = { cuidado: { nombre: 'Cuidado mensual: cambios y reporte', mes: 35 }, seccion: { nombre: 'Sección adicional', unico: 60 }, fotos: { nombre: 'Fotos en tu local, en La Oroya', unico: 80 }, ingles: { nombre: 'Versión en inglés', unico: 80 }, pe: { nombre: 'Dominio .pe en vez de .com', unico: 60 } };
const sumarDias = (iso, n) => { const [a, m, d] = iso.split('-').map(Number); return new Date(Date.UTC(a, m - 1, d + n)).toISOString().slice(0, 10); };
const sumarMeses = (iso, n) => { const [a, m, d] = iso.split('-').map(Number), fin = new Date(Date.UTC(a, m + n, 0)).getUTCDate(); return new Date(Date.UTC(a, m - 1 + n, Math.min(d, fin))).toISOString().slice(0, 10); };
function cotizar(q, fecha) {
  const p = PLANES[q.plan], C = q.forma === 'cuotas' && CUOTAS[q.plan], cuotas = !!C;
  const ex = (q.extras || []).filter(e => EXTRAS[e] && !(e === 'cuidado' && (p.mes || cuotas))).map(e => EXTRAS[e]);
  const unico = (cuotas ? C.inicial : p.unico) + ex.reduce((s, e) => s + (e.unico || 0), 0), mes = (cuotas ? C.mes : p.mes) + ex.reduce((s, e) => s + (e.mes || 0), 0), pagos = [];
  if (cuotas) pagos.push({ concepto: 'Inicio', monto: unico, fecha });
  else { let falta = unico; p.partes.forEach(([pc, dias], i) => { const m = i === p.partes.length - 1 ? falta : Math.round(unico * pc / 100); falta -= m; pagos.push({ concepto: i === 0 ? 'Adelanto' : i === p.partes.length - 1 ? 'Entrega' : 'Avance', monto: m, fecha: sumarDias(fecha, dias) }); }); }
  if (mes) { const desde = pagos[pagos.length - 1].fecha; const nm = cuotas ? C.meses : 12; for (let i = 1; i <= nm; i++) pagos.push({ concepto: `Mes ${i} de ${nm}`, monto: mes, fecha: sumarMeses(desde, i) }); }
  return { plan: p, cuotas, extras: ex, unico, mes, pagos, anio: pagos.reduce((s, x) => s + x.monto, 0) };
}
// El enlace de pago lleva los cobros después del #, así que no viajan a ningún servidor.
const codificar = o => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
function decodificar(t) {
  try {
    const o = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0))));
    const ok = typeof o.n === 'string' && typeof o.p === 'string' && Array.isArray(o.c) && o.c.length && o.c.length <= 40 && o.c.every(x => typeof x[0] === 'string' && Number.isFinite(x[1]) && x[1] > 0 && /^\d{4}-\d\d-\d\d$/.test(x[2]));
    return ok && (o.m === undefined || o.m === 'USD') ? o : null;
  } catch { return null; }
}
if (typeof module !== 'undefined') module.exports = { PLANES, CUOTAS, EXTRAS, cotizar, codificar, decodificar };
