const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], E = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const DOLAR = ['EC', 'SV', 'PA', 'PR', 'US'].includes(PAIS) ? '$ ' : 'US$ ', enMoneda = (n, usd) => (usd ? DOLAR : 'S/ ') + n.toLocaleString('es-PE').replace(',', '.'), S = n => enMoneda(n, PAIS !== 'PE'), AQUI = PAIS === 'PE', QUIETO = matchMedia('(prefers-reduced-motion: reduce)').matches, lim = v => Math.min(1, Math.max(0, v)), NIVEL = ['presencia', 'atiende', 'gestiona'];
const COLORES = { d9ae4f: 'dorado', e2473f: 'rojo', e07b2f: 'naranja', '2f9e8f': 'verde', '3f86e0': 'azul', '9a6be0': 'morado', d9668f: 'rosa' };
const TENGO = ['Logo', 'Fotos buenas', 'Lista de precios', 'Videos', 'Dominio', 'Facebook o Instagram', 'Nada todavía'];
const hoy = () => { const d = new Date(); return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); }, fecha = f => f === hoy() ? 'hoy' : new Date(f + 'T12:00').toLocaleDateString('es-PE', { day: 'numeric', month: 'long', year: 'numeric' });
const P = new URLSearchParams(location.search); let G = {}; try { G = JSON.parse(sessionStorage.getItem('pedido')) || {}; } catch {}
const D = { n: '', ciudad: '', rubro: 'hotel', m: 'hotel', cero: false, color: '', plan: 'atiende', forma: 'unico', extras: [], gana: [], sec: [], tengo: [], cambios: '', distinto: '', funcion: '', ref: '', persona: '', cel: '', cuando: 'Cualquier hora', sugiere: '', paso: 0 };
Object.keys(D).forEach(k => { if (typeof G[k] === typeof D[k] && Array.isArray(G[k]) === Array.isArray(D[k])) D[k] = G[k]; });
if (P.get('negocio')) D.n = P.get('negocio').slice(0, 26); if (PLANTILLAS[P.get('modelo')]) D.m = P.get('modelo');
if (!PLANTILLAS[D.m]) D.m = 'hotel'; if (!RUBROS[D.rubro]) D.rubro = 'hotel'; if (!PLANES[D.plan]) D.plan = 'atiende'; if (!/^([0-9a-f]{6})?$/.test(D.color)) D.color = ''; D.paso = Math.min(4, Math.max(0, D.paso | 0)); let vista = 'inicio', seccion = 'inicio';
const guardar = () => { try { sessionStorage.setItem('pedido', JSON.stringify(D)); } catch {} };
const ruta = () => { const q = new URLSearchParams(); if (D.n.trim()) q.set('negocio', D.n.trim()); if (D.ciudad.trim()) q.set('ciudad', D.ciudad.trim()); if (D.color) q.set('color', D.color); const t = q.toString(); return `modelos/${D.m}/index.html${t ? '?' + t : ''}`; };

// --- Marcos con la plantilla en uso
const marcos = { probar: { f: $('#visor'), c: $('#aparato'), u: '' }, pedir: { f: $('#miniv'), c: $('#mini'), u: '' } }; let espera;
function cargar() {
  const m = marcos[vista]; if (!m || (vista === 'pedir' && innerWidth <= 900)) return; const u = ruta(); if (m.u === u) return; m.u = u; m.c.classList.add('cambia'); m.f.contentWindow.location.replace(new URL(u + (vista === 'probar' && seccion !== 'inicio' ? '#' + seccion : ''), location.href)); escala();
}
setInterval(() => Object.values(marcos).forEach(m => { if (m.c.classList.contains('cambia')) try { const w = m.f.contentWindow; if (w.location.href.startsWith(new URL(m.u, location.href).href) && w.document.readyState !== 'loading' && w.document.body.innerText.trim()) m.c.classList.remove('cambia'); } catch {} }), 150);
function escala() {
  const a = $('#aparato'), f = $('#visor'), pc = a.classList.contains('pc'), w = a.clientWidth, h = a.clientHeight; if (w) { const an = pc ? Math.max(1240, w) : 390, k = w / an; f.style.width = an + 'px'; f.style.height = h / k + 'px'; f.style.transform = `scale(${k})`; }
  if ($('#mini').clientWidth) $('#miniv').style.transform = `scale(${$('#mini').clientWidth / 390})`;
}
const modo = v => { $('#aparato').className = 'aparato ' + v + ($('#aparato').classList.contains('cambia') ? ' cambia' : ''); $$('.modo button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v)); escala(); }; $('.modo').addEventListener('click', e => { if (e.target.dataset.v) modo(e.target.dataset.v); });
const cambio = ya => { clearTimeout(espera); espera = setTimeout(cargar, ya ? 0 : 500); pintar(); };

// --- La calle
let C3 = null; const claves = Object.keys(PLANTILLAS), FIN = claves.length + 1;
$('#paradas').innerHTML = claves.map((k, i) => { const p = PLANTILLAS[k]; return `<div class="parada" data-i="${i + 1}"><img src="img/v-${k}-0.webp" width="1024" height="640" alt="Plantilla: ${p.n}" loading="lazy"><h2>${p.n}</h2><p>${p.d}</p><p class="prueba">Pruébala: ${p.prueba[0].toLowerCase() + p.prueba.slice(1)}</p><p class="bots"><a class="boton" href="#probar" data-m="${k}">Entrar</a></p></div>`; }).join('');
$('#puntos').innerHTML = ['Inicio', ...claves.map(k => PLANTILLAS[k].n), 'El tuyo'].map((n, i) => `<button data-i="${i}" aria-label="${n}"><i></i></button>`).join('');
const paradas = $$('.parada').sort((a, b) => a.dataset.i - b.dataset.i), largo = () => $('#calle').offsetHeight - innerHeight;
$('#puntos').addEventListener('click', e => { const b = e.target.closest('button'); if (b) scrollTo({ top: +b.dataset.i / FIN * largo(), behavior: 'smooth' }); });
$('#paradas').addEventListener('click', e => { const m = e.target.dataset.m; if (m) { D.m = m; seccion = 'inicio'; } });
function mover() {
  $('#barra').classList.toggle('lisa', vista !== 'inicio' || scrollY > largo() + innerHeight - 70); if (vista !== 'inicio') return;
  if (C3) { const p = lim(scrollY / largo()) * FIN; C3.pos(p); C3.activa(scrollY < largo() + innerHeight); paradas.forEach((e, i) => { const o = lim(1.75 - Math.abs(p - i) * 5); e.style.opacity = o; e.style.visibility = o ? 'visible' : 'hidden'; }); $$('#puntos button').forEach((b, i) => Math.round(p) === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')); }
  // proceso: cada capa sube como la cortina de un local
  const caps = $$('.capa'), it = $$('#pasos li'), linea = innerHeight * (innerWidth > 900 ? .62 : .86); let act = 0; it.forEach((l, i) => { const r = l.getBoundingClientRect(), k = lim((linea - r.top) / (innerHeight * .34)); if (i) caps[i].style.clipPath = `inset(${(1 - k) * 100}% 0 0 0)`; if (k > .5) act = i; }); it.forEach((l, i) => l.classList.toggle('on', i === act)); $('#url').textContent = ['conversación', 'enlace privado', 'enlace privado', 'enlace privado', 'www.hotelmirador.com'][act];
}
addEventListener('scroll', mover, { passive: true });
async function abrirCalle() {
  if (QUIETO || C3 !== null) return; C3 = false;
  try { for (let i = 0; i < 25 && !(await document.fonts.load('800 60px "Bricolage Grotesque"').catch(() => [])).length; i++) await new Promise(o => setTimeout(o, 100)); const { calle } = await import('./calle.js?v=2'); C3 = calle($('#lienzo')); C3.nombre(D.n); document.documentElement.classList.remove('quieta'); document.documentElement.classList.add('viva'); mover(); }
  catch (e) { console.warn('Sin 3D:', e.message); document.documentElement.classList.add('quieta'); paradas.forEach(p => { p.style.cssText = ''; }); }
}
if (QUIETO) document.documentElement.classList.add('quieta'); else paradas.slice(1).forEach(p => { p.style.visibility = 'hidden'; });
$('#negocio').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); scrollTo({ top: largo() / FIN, behavior: 'smooth' }); e.target.blur(); } });

// --- Lo que gana cada rubro
const opciones = Object.entries(RUBROS).map(([k, r]) => `<option value="${k}">${r.n}</option>`).join(''), nPlan = i => PLANES[NIVEL[i - 1]].nombre;
$('#gRubro').innerHTML = Object.entries(RUBROS).map(([k, r]) => `<option value="${k}">${k === 'otro' ? 'tu negocio' : 'tu ' + r.n[0].toLowerCase() + r.n.slice(1)}</option>`).join('');
const ojo = new IntersectionObserver(l => l.forEach(x => { if (x.isIntersecting) { x.target.classList.add(x.target.id === 'neon' ? 'on' : 'ya'); ojo.unobserve(x.target); } }), { threshold: .25 }); ojo.observe($('#neon'));
function ganancias() { const t = $('#gTabla'); t.innerHTML = RUBROS[D.rubro].g.map(([a, b, n], i) => `<div class="fila" style="--i:${i}"><p><s>${a}</s></p><p class="si">${b}</p><span>${nPlan(n)}</span></div>`).join(''); t.classList.remove('ya'); ojo.unobserve(t); requestAnimationFrame(() => ojo.observe(t)); $('#gPie').textContent = 'A la derecha, el plan desde el que lo tienes. Todos incluyen lo del anterior.'; }
$('#gRubro').addEventListener('change', e => { rubro(e.target.value); ganancias(); });

// --- El enjambre: un dibujo por negocio
let EJ = null, tK = 'gimnasio', tToque = false, tVe = false; const tClaves = ['gimnasio', 'clinica', 'academia', 'restaurante', 'barberia', 'veterinaria', 'hotel', 'ferreteria', 'dental', 'polleria', 'turismo', 'bar', 'tienda', 'estudio', 'colegio', 'servicios', 'otro'];
$('#tLista').innerHTML = tClaves.map(k => `<button type="button" data-k="${k}">${k === 'otro' ? 'El tuyo' : RUBROS[k].n.split(' o ')[0]}</button>`).join('');
function dibuja(k) { tK = k; const r = RUBROS[k]; $('#tDice').textContent = k === 'otro' ? 'Lo que hagas. Si no se parece a nada, mejor: la dibujo desde cero.' : r.g.find(x => x[2] === 2)?.[1] || r.g[0][1]; $$('#tLista button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k)); const li = $('#tLista'), bt = li.querySelector('[aria-pressed=true]'); li.scrollTo({ left: bt.offsetLeft - li.offsetLeft - li.clientWidth / 2 + bt.offsetWidth / 2, behavior: 'smooth' }); if (EJ) k === 'otro' && D.n.trim() ? EJ.forma(D.n.trim(), true) : EJ.forma(r.e); else if (!EJ) $('#todos').dataset.e = r.e; }
$('#tLista').addEventListener('click', e => { const k = e.target.dataset.k; if (k) { tToque = true; dibuja(k); } }); dibuja(tK);
if (!QUIETO) new IntersectionObserver(async l => { tVe = l.at(-1).isIntersecting; if (tVe && EJ === null) { EJ = false; try { const { enjambre } = await import('./enjambre.js?v=1'); EJ = enjambre($('#enjambre')); $('#todos').classList.add('luz'); EJ.forma('ninakuru', true); setTimeout(() => { if (!tToque) dibuja(tK); }, 3200); setInterval(() => { if (tVe && !tToque && !document.hidden) dibuja(tClaves[(tClaves.indexOf(tK) + 1) % tClaves.length]); }, 4200); } catch (e) { console.warn('Sin enjambre:', e.message); } } if (EJ) EJ.activa(tVe); }, { threshold: .12 }).observe($('#todos'));

// --- Planes
const tres = () => cotizar({ plan: 'gestiona' }, hoy()).pagos.map(x => S(x.monto)).join(', ').replace(/, ([^,]*)$/, ' y $1');
$('#lista').innerHTML = Object.entries(PLANES).map(([k, p]) => `<article class="pl ${k === 'atiende' ? 'si' : ''}"><h2>${p.nombre}</h2><p>${p.para}</p><p class="pr">${S(p.unico)}</p>${aprox(p.unico) ? `<p class="aprox">${aprox(p.unico)}</p>` : ''}<p>${k === 'gestiona' ? `en 3 ${AQUI ? 'cuotas' : 'pagos'}: ${tres()}. Sin mensualidad.${hoy() < CONFIG.gestionaDesde ? ` Empiezo estos en ${fecha(CONFIG.gestionaDesde).split(' de ')[1]}.` : ''}` : CUOTAS[k] ? `o empieza con ${S(CUOTAS[k].inicial)} y sigue con ${CUOTAS[k].meses} cuotas de ${S(CUOTAS[k].mes)} al mes` : 'mitad al empezar y mitad cuando la apruebas'}</p><ul>${p.incluye.map(i => `<li>${i}</li>`).join('')}</ul><a class="boton" href="#pedir" data-plan="${k}">Elegir ${p.nombre}</a></article>`).join('');
$('#fino').textContent = `Desde el segundo año, tu .com y tenerla en línea cuestan ${S(RENOVACION)} al año${AQUI ? `; con .pe, ${S(RENOVACION_PE)}` : ''}. En Gestiona son ${S(RENOVACION_GESTIONA)}, con la agenda y el panel. ${AQUI ? 'En cuotas pagas lo mismo que al contado.' : `Precios en dólares.${PAISES[PAIS].a ? ' El monto en tu moneda es aproximado y cambia con el día.' : ''}`}`; $('#desde').textContent = S(PLANES.presencia.unico);
$('#lista').addEventListener('click', e => { const p = e.target.dataset.plan; if (p) { D.plan = p; pintar(); } });
$('#compara').innerHTML = `<thead><tr><th><span class="et" style="margin:0">Tu página</span></th>${NIVEL.map(k => `<th>${PLANES[k].nombre}</th>`).join('')}</tr></thead><tbody>${[['Tus colores, logo, fotos y textos', 1, 1, 1], ['Secciones', 'hasta 5', 'las que necesites', 'las que necesites'], ['WhatsApp, mapa, horario y precios', 1, 1, 1], ['Dominio .com del primer año', 1, 1, 1], ['Portada animada hecha para ti', 0, 1, 1], ['El pedido o la reserva te llega escrito', 0, 1, 1], ['Código QR para tu local', 0, 1, 1], ['Horas que no se cruzan', 0, 0, 1], ['Panel privado: clientes, precios y reservas', 0, 0, 1], ['Correos con tu dominio', '1', '2', '5'], ['Soporte si algo falla', '1 año', '1 año', '1 año'], ['Lista para cambiar tus precios', 0, 1, 1], ['Rondas de cambios antes de abrir', '1', '2', '2'], ['Cambios pequeños sin costo', '1 mes', '3 meses', '6 meses'], ['Lista en', '5 días', '10 días', '21 días']].map(([t, ...v]) => `<tr><th scope="row">${t}</th>${v.map(x => `<td>${x === 1 ? 'Sí' : x === 0 ? '<span aria-label="No">–</span>' : x}</td>`).join('')}</tr>`).join('')}</tbody>`;
$('#cuotasfaq').textContent = Object.entries(CUOTAS).map(([k, c]) => `${PLANES[k].nombre}: ${S(c.inicial)} al empezar y ${c.meses} cuotas de ${S(c.mes)} al mes.`).join(' ') + `${AQUI ? ' Gestiona: 3 cuotas, de' : 'Gestiona se paga en 3 partes:'} ${tres()}.`;
$$('[data-pais]').forEach(e => { e.hidden = (e.dataset.pais === 'PE') !== AQUI; }); $$('[data-x]').forEach(e => { const x = EXTRAS[e.dataset.x]; if (x) e.textContent = S(x.unico || x.mes); }); $$('[data-p1]').forEach(e => { e.textContent = S(PLANES.presencia.unico); });
$('#pais').innerHTML = Object.entries(PAISES).map(([k, p]) => `<option value="${k}" ${k === PAIS ? 'selected' : ''}>${p.n}</option>`).join('');
$('#pais').addEventListener('change', e => { try { localStorage.setItem('pais', e.target.value); } catch {} const u = new URL(location.href); u.searchParams.set('pais', e.target.value); history.replaceState(null, '', u); location.reload(); });
$('[data-r]').textContent = S(RENOVACION); $('[data-rpe]').textContent = S(RENOVACION_PE); $('[data-rg]').textContent = S(RENOVACION_GESTIONA);

// --- Probador
const botones = (o, a) => Object.entries(o).map(([k, n]) => `<button type="button" data-k="${k}" aria-pressed="${k === a}">${n}</button>`).join('');
const paleta = el => { el.innerHTML = `<button type="button" class="orig" data-c="">El original</button>${Object.entries(COLORES).map(([c, n]) => `<button type="button" data-c="${c}" style="--x:#${c}" aria-label="${n}"></button>`).join('')}<label><span hidden>Otro color</span><input type="color" aria-label="Otro color" value="#33aa77"></label>`; el.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { D.color = b.dataset.c; cambio(1); } }); el.addEventListener('input', e => { D.color = e.target.value.slice(1).toLowerCase(); cambio(); }); };
paleta($('#pCol')); paleta($('#fCol'));
$('#pRubros').addEventListener('click', e => { const k = e.target.dataset.k; if (k && k !== D.m) { D.m = k; D.cero = false; seccion = 'inicio'; cambio(1); } });
$('#pVis').addEventListener('click', e => { const k = e.target.dataset.k; if (k) { seccion = k; try { $('#visor').contentWindow.location.hash = k; } catch {} pintar(); } });

// --- Pedido a medida
const PASOS = ['Tu negocio', 'Plantilla', 'A tu manera', 'Plan', 'Contacto'];
$('#camino').innerHTML = PASOS.map((p, i) => `<button type="button" data-p="${i}">${p}</button>`).join(''); $('#camino').addEventListener('click', e => { const b = e.target.closest('button'); if (b && +b.dataset.p < D.paso) irA(+b.dataset.p); });
$('#rubro').innerHTML = opciones; $('#rubro').addEventListener('change', e => rubro(e.target.value));
function rubro(k) { D.rubro = k; D.m = RUBROS[k].m; D.gana = []; D.sec = []; recomendar(); cambio(1); listas(); }
const recomendado = () => { const n = Math.max(0, ...D.gana.map(i => RUBROS[D.rubro].g[i]?.[2] || 0)); return n ? NIVEL[n - 1] : ''; }, recomendar = () => { const r = recomendado(); if (r) D.plan = r; };
const fichas = (el, l, clave) => { el.innerHTML = l.map(x => `<label><input type="checkbox" value="${x}" ${D[clave].includes(x) ? 'checked' : ''}><span>${x}</span></label>`).join(''); el.onchange = () => { D[clave] = [...el.querySelectorAll(':checked')].map(x => x.value); pintar(); }; };
function listas() {
  const r = RUBROS[D.rubro]; $('#fGana').innerHTML = r.g.map(([a, b, n], i) => `<label class="gn"><input type="checkbox" value="${i}" ${D.gana.includes(i) ? 'checked' : ''}><span><b>${b}</b><small>Hoy: ${a[0].toLowerCase() + a.slice(1)}</small></span><em>${nPlan(n)}</em></label>`).join('');
  fichas($('#fSec'), r.s, 'sec'); fichas($('#fTengo'), TENGO, 'tengo');
}
$('#fGana').addEventListener('change', () => { D.gana = $$('#fGana :checked').map(x => +x.value); recomendar(); pintar(); });
$('#fBase').innerHTML = claves.map(k => `<label class="base"><input type="radio" name="base" value="${k}"><img src="img/v-${k}-0.webp" width="1024" height="640" alt="" loading="lazy"><span>${PLANTILLAS[k].n}</span></label>`).join('') + '<label class="base cero"><input type="radio" name="base" value="cero"><span>Desde cero<small>Ninguna se parece a lo que imagino. Va con Atiende o Gestiona.</small></span></label>';
$('#fBase').addEventListener('change', e => { const v = e.target.value; D.cero = v === 'cero'; if (!D.cero) D.m = v; else if (D.plan === 'presencia') D.plan = 'atiende'; cambio(1); });
$('#fp').innerHTML = Object.entries(PLANES).map(([k, p]) => `<label class="op"><input type="radio" name="plan" value="${k}"><span><b>${p.nombre}</b><br>${p.para}</span><b>${S(p.unico)}${p.mes ? ' + ' + p.mes + '/mes' : ''}</b></label>`).join('');
$('#fe').innerHTML += Object.entries(EXTRAS).map(([k, x]) => `<label class="op" data-x2="${k}"><input type="checkbox" name="extra" value="${k}"><span>${x.nombre}</span><b>${S(x.unico || x.mes)}${x.mes ? ' al mes' : ''}</b></label>`).join('');
$('#f').addEventListener('change', e => { if (e.target.name === 'plan') D.plan = e.target.value; if (e.target.name === 'forma') D.forma = e.target.value; if (e.target.name === 'extra') D.extras = $$('[name=extra]:checked').map(x => x.value); pintar(); });
const CAMPOS = { neg2: 'n', negocio: 'n', pNeg: 'n', ciudad: 'ciudad', pCiu: 'ciudad', cambios: 'cambios', distinto: 'distinto', funcion: 'funcion', ref: 'ref', persona: 'persona', cel: 'cel', cuando: 'cuando', sugiere: 'sugiere' };
Object.entries(CAMPOS).forEach(([id, k]) => $('#' + id).addEventListener('input', e => { D[k] = e.target.value; $('#error').textContent = ''; if (id === 'negocio' && C3) C3.nombre(D.n); k === 'n' || k === 'ciudad' ? cambio() : pintar(); })); $('#f').addEventListener('submit', e => e.preventDefault());
const irA = p => { D.paso = p; pintar(); scrollTo(0, 0); $(`.paso[data-p="${p}"] h1`).focus({ preventScroll: true }); };
const alto = p => p === 0 && !D.n.trim() ? ['#neg2', 'Escribe el nombre de tu negocio.'] : p === 4 && !D.persona.trim() ? ['#persona', 'Escribe tu nombre.'] : p === 4 && D.cel.replace(/\D/g, '').length < (AQUI ? 9 : 10) ? ['#cel', AQUI ? 'Escribe tu celular, con 9 dígitos.' : 'Escribe tu celular con el código de tu país.'] : null;
const falta = p => { const q = alto(p); $('#error').textContent = q ? q[1] : ''; if (q) $(q[0]).focus(); return !!q; };
$('#sigue').addEventListener('click', () => { if (!falta(D.paso)) irA(D.paso + 1); }); $('#atras').addEventListener('click', () => irA(D.paso - 1));
const cuenta = () => cotizar(D, D.plan === 'gestiona' && hoy() < CONFIG.gestionaDesde ? CONFIG.gestionaDesde : hoy());
const filas = r => { const u = r.pagos.filter(p => !p.concepto.startsWith('Mes')).map(p => [p.concepto, p.fecha, S(p.monto)]), m = r.pagos.filter(p => p.concepto.startsWith('Mes')); return m.length ? [...u, [`${m.length} pagos mensuales`, m[0].fecha, S(r.mes) + ' c/u', 1]] : u; };
const pedido = () => { const r = cuenta(), g = RUBROS[D.rubro], l = (t, v) => v && v.length ? `\n${t}: ${Array.isArray(v) ? v.join(', ') : v.trim()}` : ''; return `Hola, Ariel. Quiero mi página web.\n${l('Negocio', D.n)}${l('Rubro', g.n)}${l('Ciudad', D.ciudad)}${AQUI || PAIS === 'OT' ? '' : l('País', PAISES[PAIS].n)}${D.gana.length ? '\n\nQuiero que logre esto:' + D.gana.map(i => '\n- ' + g.g[i][1]).join('') : ''}\n${l('Partir de', D.cero ? 'cero' : 'la plantilla ' + PLANTILLAS[D.m].n)}${l('Color', D.color ? COLORES[D.color] || '#' + D.color : '')}${l('Secciones', D.sec)}${l('Cambiaría', D.cambios)}${l('Nos hace distintos', D.distinto)}${l('Función especial', D.funcion)}${l('Página que me gusta', D.ref)}${l('Ya tengo', D.tengo)}\n\nPlan: ${r.plan.nombre}${r.cuotas ? ', en cuotas' : ''}${l('Adicionales', r.extras.map(x => x.nombre))}\n${filas(r).map(([c, , s]) => `${c}: ${s}`).join('\n')}\nTotal del primer año: ${S(r.anio)}\n${l('Soy', D.persona)}${l('Celular', D.cel)}${l('Escríbeme', D.cuando.toLowerCase())}${l('Además', D.sugiere)}`; };
const enlace = (asunto, t) => CONFIG.whatsapp ? `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(t)}` : `mailto:${CONFIG.correo}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(t)}`;
// Botón directo: el mensaje dice el negocio y de qué red llega la persona (?de=instagram)
const REDES = { instagram: 'Instagram', facebook: 'Facebook', youtube: 'YouTube' }, RED = REDES[new URLSearchParams(location.search).get('de')];
const saludo = () => `Hola, Ninakuru. Quiero una página web para mi negocio${D.n.trim() ? ', ' + D.n.trim() : ''}.${RED ? ` Los vi en ${RED}.` : ''} ¿Me das información?`;
const directos = () => $$('[data-wa]').forEach(x => { x.href = enlace('Quiero mi página web', saludo()); });
$('#enviar').addEventListener('click', () => { if (falta(4)) return; $('#nota').textContent = CONFIG.whatsapp ? 'Se abre tu WhatsApp con el pedido escrito. Falta que toques enviar.' : 'Se abre tu correo con el pedido escrito. Falta que toques enviar.'; location.href = enlace('Quiero mi página web: ' + D.n.trim(), pedido()); });
$('#copiar').addEventListener('click', async () => { if (falta(4)) return; try { await navigator.clipboard.writeText(pedido()); $('#nota').textContent = 'Copiado. Pégalo donde quieras escribirme.'; } catch { $('#nota').textContent = 'Tu navegador no dejó copiar. Usa Enviar mi pedido.'; } });
$('#fm').addEventListener('submit', e => { e.preventDefault(); const t = $('#mTexto').value.trim(); $('#mErr').textContent = t ? '' : 'Escribe tu mensaje.'; if (!t) return $('#mTexto').focus(); const m = $('[name=tipo]:checked').value; location.href = enlace(m, `Hola, Ariel. ${m}.\n\n${t}\n\n${$('#mNom').value.trim()}`); });

function pintar() {
  guardar(); directos(); Object.entries(CAMPOS).forEach(([id, k]) => { const e = $('#' + id); if (document.activeElement !== e && e.value !== D[k]) e.value = D[k]; });
  document.documentElement.style.setProperty('--c', '#' + (D.color || { gym: 'd4a23a', clinica: 'ff7a59', academia: '4a5bff', hotel: 'd9ae4f', rooftop: 'ffd21f', barberia: '685cff', polleria: 'ffc72c', restaurante: '156ba8' }[D.m])); $('.mio').textContent = D.n.trim() || 'el tuyo'; $('#neon').textContent = D.n.trim() || 'Tu negocio'; $('#gRubro').value = $('#rubro').value = D.rubro;
  const p = PLANTILLAS[D.m]; $('#pRubros').innerHTML = botones(Object.fromEntries(claves.map(k => [k, PLANTILLAS[k].n])), D.m); $('#pVis').innerHTML = botones(Object.fromEntries(p.vistas), seccion); $('#pReto').textContent = 'Haz la prueba: ' + p.prueba[0].toLowerCase() + p.prueba.slice(1);
  $('#pCuesta').textContent = `Así, con todo lo que hace, es el plan ${PLANES[p.plan].nombre}: ${S(PLANES[p.plan].unico)}${PLANES[p.plan].mes ? ` y ${S(PLANES[p.plan].mes)} al mes` : ''}. Solo para que te encuentren, ${S(PLANES.presencia.unico)}.`; $('#abrir').href = ruta();
  $$('.colores').forEach(c => { c.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.c === D.color)); c.querySelector('label').classList.toggle('on', !!D.color && !COLORES[D.color]); });
  $$('.paso').forEach(x => { x.hidden = +x.dataset.p !== D.paso; }); $$('#camino button').forEach((b, i) => { b.disabled = i > D.paso; b.classList.toggle('ya', i < D.paso); i === D.paso ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); });
  $('#sigue').hidden = D.paso === 4; $('#atras').hidden = !D.paso; $('#enviar').hidden = $('#copiar').hidden = D.paso !== 4;
  if (D.cero && D.plan === 'presencia') D.plan = 'atiende'; const r = cuenta(), rec = recomendado(); $(`[name=base][value=${D.cero ? 'cero' : D.m}]`).checked = true; $(`[name=plan][value=${D.plan}]`).checked = true; $('[name=plan][value=presencia]').disabled = D.cero; { const c = CUOTAS[D.plan]; $('#ff').hidden = !c; if (c) $('#tcuotas').textContent = `${S(c.inicial)} al empezar y ${c.meses} cuotas de ${S(c.mes)} al mes. Pagas lo mismo.`; } $(`[name=forma][value=${D.forma === 'cuotas' ? 'cuotas' : 'unico'}]`).checked = true;
  $('#reco').textContent = !rec ? 'Todos incluyen tus colores, tus fotos y tus textos.' : rec === D.plan ? `Con lo que marcaste, te sirve ${PLANES[rec].nombre}.` : NIVEL.indexOf(D.plan) < NIVEL.indexOf(rec) ? `Marcaste cosas que recién están en ${PLANES[rec].nombre}.` : `Con lo que marcaste te alcanza ${PLANES[rec].nombre}, que cuesta menos.`;
  $('[data-x2=cuidado]').hidden = !!PLANES[D.plan].mes || r.cuotas; $$('[name=extra]').forEach(x => { x.checked = D.extras.includes(x.value); });
  $('#bneg').textContent = D.n.trim() || 'Tu negocio'; $('#bplan').textContent = `Plan ${r.plan.nombre}, ${D.cero ? 'desde cero' : 'desde la plantilla ' + p.n}`; $('#bpagos').innerHTML = filas(r).map(([c, f, s, d]) => `<li><span>${c}<small>${d ? 'desde el ' : f === hoy() ? 'al firmar' : ''}${f === hoy() ? '' : fecha(f)}</small></span><b>${s}</b></li>`).join(''); $('#btot').textContent = S(r.anio); $('#mini').style.opacity = D.cero ? .25 : ''; if (D.paso === 4) $('#mensaje').textContent = pedido();
}

// --- Pagos: el enlace que recibe el cliente
function pagos(t) {
  const o = decodificar(t); if (!o) { $('#pt').textContent = 'Tus pagos'; $('#pc').innerHTML = `<p class="guia">Aquí ves tus pagos con el enlace que te envío al firmar el acuerdo. Si lo abriste y ves esto, llegó cortado: pídemelo de nuevo.</p><a class="boton" href="#pedir">Aún no tengo pedido</a>`; return; }
  const S = n => enMoneda(n, o.m === 'USD'), sig = o.c.find(x => !x[3]), pag = o.c.filter(x => x[3]).reduce((s, x) => s + x[1], 0), tot = o.c.reduce((s, x) => s + x[1], 0); $('#pt').textContent = o.n;
  const comoPagar = o.m !== 'USD' && CONFIG.yape && CONFIG.titular ? `<p>Yape o Plin al <b>${E(CONFIG.yape)}</b></p><p>Debe aparecer <b>${E(CONFIG.titular)}</b>. Si sale otro nombre, no pagues y escríbeme.</p>${CONFIG.tarjeta ? `<p style="margin-top:12px"><a href="${E(CONFIG.tarjeta)}">Pagar con tarjeta</a></p>` : ''}` : '<p>Escríbeme y te confirmo a qué cuenta pagar. No pagues a un número que no te haya dado yo.</p>';
  $('#pc').innerHTML = `<p class="guia">Plan ${E(o.p)}. Pagado: ${S(pag)} de ${S(tot)}.</p><div class="dos"><ol class="cobros">${o.c.map(x => `<li><span>${E(x[0])}<br><small>${fecha(x[2])}</small></span><b>${S(x[1])}</b><span class="${x[3] ? 'ok' : x === sig ? 'toca' : ''}">${x[3] ? 'Pagado' : x === sig ? 'Toca este' : 'Pendiente'}</span></li>`).join('')}</ol>
    <aside class="boleta solo">${sig ? `<h2>Siguiente pago</h2><p class="tot" style="border:0"><span>${E(sig[0])}</span><strong>${S(sig[1])}</strong></p>${comoPagar}<a class="boton" style="margin-top:8px" href="${E(enlace('Pago de ' + o.n, `Hola, Ariel. ${CONFIG.yape ? 'Ya hice' : 'Quiero hacer'} este pago:\n${o.n}\n${sig[0]}: ${S(sig[1])}\n${CONFIG.yape ? '\nAdjunto la captura.' : ''}`))}">${CONFIG.yape ? 'Ya pagué, enviar captura' : 'Quiero hacer este pago'}</a>` : '<h2>Todo pagado</h2><p>Gracias. No debes nada.</p>'}</aside></div>`;
}
let donde = 0;
function ver(ini) {
  const h = location.hash.slice(1), id = h.startsWith('pagar') ? 'pagar' : ['probar', 'planes', 'pedir', 'ayuda'].find(x => x === h) || 'inicio'; if (h === 'contenido') return; if (vista === 'inicio' && !ini) donde = ultimo; vista = id;
  $$('.vista').forEach(v => { v.hidden = v.id !== id; }); document.body.dataset.vista = id; $$('nav a').forEach(a => a.hash === '#' + id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')); if (id === 'pagar') pagos(h.slice(6)); if (id === 'inicio') abrirCalle(); else if (C3) C3.activa(false);
  if (innerWidth <= 900) modo('cel'); pintar(); cargar(); escala(); scrollTo({ top: id === 'inicio' ? donde : 0, behavior: 'instant' }); if (!ini) $(id === 'pedir' ? `.paso[data-p="${D.paso}"] h1` : `#${id} h1`).focus({ preventScroll: true }); mover();
}
let ultimo = 0; addEventListener('scroll', () => { if (vista === 'inicio' && scrollY) ultimo = scrollY; }, { passive: true }); $('.marca').addEventListener('click', () => { ultimo = donde = 0; if (vista === 'inicio') scrollTo({ top: 0, behavior: 'smooth' }); });
$('#saltar').addEventListener('click', e => { e.preventDefault(); if (vista === 'inicio') scrollTo(0, largo() + innerHeight); $('#contenido').tabIndex = -1; $('#contenido').focus({ preventScroll: true }); });
// cambiar de sección es encender una luz desde donde tocaste
let luz = [innerWidth / 2, 40]; addEventListener('pointerdown', e => { luz = [e.clientX, e.clientY]; }, true);
addEventListener('hashchange', () => { if (QUIETO || !document.startViewTransition) return ver(false); document.documentElement.style.setProperty('--lx', luz[0] + 'px'); document.documentElement.style.setProperty('--ly', luz[1] + 'px'); document.startViewTransition(() => ver(false)); }); addEventListener('resize', () => { escala(); mover(); }); listas(); ganancias(); ver(true);
