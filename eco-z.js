// Cardiología · Eco: función longitudinal con z por edad, posoperatorio (conductos y neovasos) e informe del eco.
// Datos de referencia (cotejados con Parameter(z), github.com/parameterz, y EchoZ, github.com/ZafeerUlIslam/Echo-Z):
//  · TAPSE: Koestenberger M y col. J Am Soc Echocardiogr 2009;22:715-9 (media y DE por edad, en meses; interpolación lineal).
//  · MAPSE: Koestenberger M y col. Am Heart J 2012;164:125-31 (558 niños), ídem.
//  · S′ del VD (TAPSV): Koestenberger M y col. Am J Cardiol 2012;109:116-21 (media y límites z ±2 por edad; DE asimétrica).
//  · S′, e′ y a′ (VD, septo, pared lateral del VI): Eidem BW y col. J Am Soc Echocardiogr 2004;17:212-21 (media y DE por grupo de edad).
(function(){
const $ = id => document.getElementById(id);
const num = id => { const el = $(id); if (!el) return NaN; const s = String(el.value).trim(); if (s === '') return NaN; const n = parseFloat(s.replace(',', '.')); return isFinite(n) ? n : NaN; };
const f = (n, d = 0) => isFinite(n) ? n.toLocaleString('es-AR', { maximumFractionDigits: d, minimumFractionDigits: 0 }) : '–';
const fz = z => isFinite(z) ? (z > 0 ? '+' : '') + f(z, 2) : '–';
const pill = (cls, t) => `<div class="pill ${cls}"><span>${t}</span></div>`;
const tiles = a => `<div class="tiles">${a.join('')}</div>`;
const tile = (k, v, s) => `<div class="tile"><span class="k">${k}</span><span class="v">${v}</span>${s ? `<span class="s">${s}</span>` : ''}</div>`;
const fire = el => el.dispatchEvent(new Event('input', { bubbles: true }));

function edadDias(){
  const d = num('taDias'); if (isFinite(d)) return d;
  try { const p = JSON.parse(localStorage.getItem('pac') || '{}'); if (p.nac) return (Date.now() - Date.parse(p.nac)) / 864e5; return +p.dias; } catch (e) { return NaN; }
}

// ---------- Datos ----------
const KT = { // TAPSE (cm), meses
  g: [0,1,2,3,4,5,6,7,8,9,10,11,12,24,36,48,60,72,84,96,108,120,132,144,156,168,180,192,204,216],
  m: [0.91,1.14,1.14,1.14,1.31,1.31,1.31,1.44,1.44,1.44,1.44,1.44,1.55,1.65,1.74,1.82,1.87,1.9,1.94,1.97,2.01,2.05,2.1,2.14,2.2,2.26,2.33,2.39,2.45,2.47],
  s: [0.116667,0.141667,0.141667,0.141667,0.151667,0.151667,0.151667,0.156667,0.156667,0.156667,0.156667,0.156667,0.15,0.145,0.131667,0.128333,0.131667,0.141667,0.15,0.151667,0.143333,0.135,0.135,0.153333,0.171667,0.193333,0.196667,0.205,0.205,0.21] };
const KM = { // MAPSE (cm), meses (desde 1 mes)
  g: [1,2,3,4,5,6,7,8,9,10,11,12,24,36,48,60,72,84,96,108,120,132,144,156,168,180,192,204,216],
  m: [0.57,0.67,0.73,0.77,0.77,0.77,0.84,0.84,0.84,0.91,0.91,0.91,1.07,1.11,1.14,1.2,1.29,1.28,1.29,1.39,1.37,1.37,1.41,1.45,1.45,1.58,1.63,1.61,1.63],
  s: [0.093333,0.098333,0.113333,0.103333,0.103333,0.103333,0.106667,0.106667,0.106667,0.106667,0.106667,0.106667,0.101667,0.098333,0.106667,0.14,0.128333,0.105,0.12,0.171667,0.131667,0.088333,0.125,0.128333,0.12,0.13,0.148333,0.156667,0.163333] };
const KS_AGES = [0.08333,0.1667,0.25,0.333,0.41667,0.5,0.58333,0.6667,0.75,0.8333,0.91667,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18];
const KS = [[7.2,4.8,9.5],[8.5,6.5,10.5],[8.7,6.3,11],[9.1,6.3,11.8],[9.8,6.4,13.2],[9.1,7.5,10.6],[9.5,7.3,11.8],[9.7,6.4,12.9],[9.9,6.4,13.4],[10.6,9.1,13.1],[11.1,8.1,14.1],[11.0,7.7,14.4],[11.4,8.7,14.0],[11.7,8.3,15.1],[12.2,9.3,15.0],[12.3,9.4,15.2],[12.4,9.6,15.3],[12.6,9.7,15.4],[12.7,9.8,15.6],[12.5,9.5,15.5],[12.8,10.4,15.2],[13.1,10.3,15.9],[12.9,9.9,16.4],[13.2,10.7,15.8],[13.3,10.0,17.7],[13.8,10.5,17.1],[14.1,10.1,18.1],[14.0,10.1,17.9],[14.3,10.7,17.9]]; // S′ VD cm/s: [media, z −2, z +2]
const EG = ['< 1 año', '1–5 años', '6–9 años', '10–13 años', '14–18 años'];
const EI = { // Eidem 2004, cm/s: [media, DE] por grupo
  rv_e: [[13.8,8.2],[17.1,4.0],[16.5,3.0],[16.5,3.1],[16.7,2.8]], rv_a: [[9.8,2.4],[10.9,2.7],[9.8,2.7],[10.3,3.4],[10.1,2.6]],
  se_s: [[5.4,1.2],[7.1,1.5],[8.0,1.3],[8.2,1.3],[9.0,1.5]], se_e: [[8.1,2.5],[11.8,2.0],[13.4,1.9],[14.5,2.6],[14.9,2.4]], se_a: [[6.1,1.5],[6.0,1.3],[5.9,1.3],[6.1,2.3],[6.2,1.5]],
  lv_s: [[5.7,1.6],[7.7,2.1],[9.5,2.1],[10.8,2.9],[12.3,2.9]], lv_e: [[9.7,3.3],[15.1,3.4],[17.2,3.7],[19.6,3.4],[20.6,3.8]], lv_a: [[5.7,1.8],[6.5,1.9],[6.7,1.9],[6.4,1.8],[6.7,1.6]] };

function interp(T, mo, x){ // devuelve {m, lo, hi, z} (en las unidades de la tabla)
  if (!(mo >= T.g[0]) || mo > T.g[T.g.length - 1]) return null;
  let i = T.g.findIndex(g => g >= mo); if (i < 0) return null;
  let a = i, b = i; if (T.g[i] !== mo) { a = i - 1; b = i; }
  const r = a === b ? 0 : (mo - T.g[a]) / (T.g[b] - T.g[a]);
  const at = k => (T.m[a] + k * T.s[a]) + r * ((T.m[b] + k * T.s[b]) - (T.m[a] + k * T.s[a]));
  const z = isFinite(x) ? ((x - T.m[a]) / T.s[a]) + r * (((x - T.m[b]) / T.s[b]) - ((x - T.m[a]) / T.s[a])) : NaN;
  return { m: at(0), lo: at(-2), hi: at(2), z };
}
function ksAt(y, x){
  let t = Math.min(18, Math.max(0.08333, y)); let i = KS_AGES.indexOf(t);
  if (i < 0) { i = KS_AGES.findIndex(a => a > t) - 1; if (i < 0) i = KS_AGES.length - 1; }
  const [m, lo, hi] = KS[i]; const z = isFinite(x) ? (x >= m ? (x - m) / ((hi - m) / 2) : (x - m) / ((m - lo) / 2)) : NaN;
  return { m, lo, hi, z };
}
const eiIdx = y0 => { const y = y0 + 0.01; return y < 1 ? 0 : y < 6 ? 1 : y < 10 ? 2 : y < 14 ? 3 : 4; };

const ROWS = [
  { g: 'Ventrículo derecho' },
  { id: 'l_tapse', n: 'TAPSE', u: 'mm', link: 'eTap', ref: 'Koestenberger 2009', fn: (x, d) => { const r = interp(KT, d / 30.4375, x / 10); return r && { m: r.m * 10, lo: r.lo * 10, hi: r.hi * 10, z: r.z }; } },
  { id: 'l_tsv', n: 'S′ del VD (TAPSV)', u: 'cm/s', link: 'eTsv', ref: 'Koestenberger 2012', fn: (x, d) => ksAt(d / 365.25, x) },
  { id: 'l_rve', n: 'e′ del VD', u: 'cm/s', ref: 'Eidem 2004', ei: 'rv_e' },
  { id: 'l_rva', n: 'a′ del VD', u: 'cm/s', ref: 'Eidem 2004', ei: 'rv_a' },
  { g: 'Ventrículo izquierdo' },
  { id: 'l_mapse', n: 'MAPSE', u: 'mm', link: 'eMap', ref: 'Koestenberger 2012', fn: (x, d) => { const r = interp(KM, Math.max(1, d / 30.4375), x / 10); return r && { m: r.m * 10, lo: r.lo * 10, hi: r.hi * 10, z: r.z }; } },
  { id: 'l_ses', n: 'S′ septal', u: 'cm/s', ref: 'Eidem 2004', ei: 'se_s' },
  { id: 'l_see', n: 'e′ septal', u: 'cm/s', ref: 'Eidem 2004', ei: 'se_e' },
  { id: 'l_sea', n: 'a′ septal', u: 'cm/s', ref: 'Eidem 2004', ei: 'se_a' },
  { id: 'l_lvs', n: 'S′ lateral del VI', u: 'cm/s', ref: 'Eidem 2004', ei: 'lv_s' },
  { id: 'l_lve', n: 'e′ lateral del VI', u: 'cm/s', ref: 'Eidem 2004', ei: 'lv_e' },
  { id: 'l_lva', n: 'a′ lateral del VI', u: 'cm/s', ref: 'Eidem 2004', ei: 'lv_a' }
];
ROWS.forEach(r => { if (r.ei) r.fn = (x, d) => { const [m, sd] = EI[r.ei][eiIdx(d / 365.25)]; return { m, lo: m - 2 * sd, hi: m + 2 * sd, z: isFinite(x) ? (x - m) / sd : NaN }; }; });

function buildLon(){
  const t = $('lonT'); if (!t) return;
  t.innerHTML = '<thead><tr><th>Medida</th><th>Valor</th><th>z</th><th>Esperado<br>(z −2 a +2)</th></tr></thead><tbody>' + ROWS.map(r => r.g ? `<tr class="grp"><td colspan="4">${r.g}</td></tr>` :
    `<tr${r.link ? ' class="lnk"' : ''}><td>${r.n}<br><small class="zr">${r.ref}</small></td><td><input id="${r.id}" inputmode="decimal" autocomplete="off" aria-label="${r.n} en ${r.u}"><br><small class="zr">${r.u}</small></td><td class="zv" id="${r.id}_z">–</td><td id="${r.id}_e">–</td></tr>`).join('') + '</tbody>';
  ROWS.filter(r => r.id).forEach(r => {
    $(r.id).addEventListener('input', () => { calcLon(); if (r.link && $(r.link) && $(r.link).value !== $(r.id).value) { $(r.link).value = $(r.id).value; fire($(r.link)); } });
    if (r.link && $(r.link)) $(r.link).addEventListener('input', () => { if ($(r.id).value !== $(r.link).value) { $(r.id).value = $(r.link).value; calcLon(); } });
  });
}
function calcLon(){
  const d = edadDias(), out = $('rElon'); if (!out) return;
  if (!isFinite(d)) { ROWS.filter(r => r.id).forEach(r => { $(r.id + '_z').textContent = '–'; $(r.id + '_e').textContent = '–'; }); out.innerHTML = '<div class="empty">Cargá la edad del paciente en la barra de arriba.</div>'; return; }
  const bajos = [];
  ROWS.filter(r => r.id).forEach(r => {
    const x = num(r.id), q = r.fn(x, d), zc = $(r.id + '_z'), ec = $(r.id + '_e');
    if (!q) { zc.textContent = '–'; ec.textContent = 'fuera de rango'; return; }
    const dd = r.u === 'mm' ? 1 : 1;
    ec.innerHTML = `${f(q.m, dd)} ${r.u}<br><small class="zr">${f(q.lo, dd)}–${f(q.hi, dd)}</small>`;
    zc.textContent = fz(q.z); zc.className = 'zv' + (isFinite(q.z) ? (q.z >= 2 ? ' hi' : q.z <= -2 ? ' lo' : '') : '');
    if (isFinite(q.z) && q.z <= -2) bajos.push(`${r.n} (z ${fz(q.z)})`);
  });
  const y = d / 365.25, grupo = EG[eiIdx(y)];
  let h = `<p class="hint">Edad: ${y >= 2 ? f(Math.floor(y + 0.01)) + ' años' : y >= 1 / 12 * 2 ? f(Math.floor(d / 30.4375 + 0.01)) + ' meses' : f(Math.floor(d)) + ' días'} · Doppler tisular comparado con el grupo ${grupo} (Eidem 2004).</p>`;
  if (bajos.length) h += pill('warn', `<b>Por debajo de z −2:</b> ${bajos.join(', ')}. Interpretar con el contexto: tras cirugía con bypass y pericardiotomía el TAPSE y la S′ del VD caen de forma esperable.`);
  out.innerHTML = h;
}

// ---------- Posoperatorio ----------
const PO = [['poCon', 'Conducto / homoinjerto VD–AP'], ['poNeoP', 'Neopulmonar / supravalvular'], ['poRD', 'Rama pulmonar derecha'], ['poRI', 'Rama pulmonar izquierda'], ['poNeoA', 'Neoaorta / válvula aórtica'], ['poArc', 'Arco / istmo']];
function calcPos(){
  const out = $('rEpos'); if (!out) return;
  const t = PO.map(([id, n]) => { const v = num(id); return v > 0 ? tile(n, `${f(4 * v * v, 0)}<small>mmHg</small>`, `${f(v, 1)} m/s · gradiente pico`) : ''; }).filter(Boolean);
  out.innerHTML = t.length ? tiles(t) : '<div class="empty">Cargá las velocidades pico que midas.</div>';
}

// ---------- Informe ----------
const txt = el => el ? el.textContent.replace(/\s+/g, ' ').trim() : '';
function tilesOf(id){ const c = $(id); if (!c) return []; return [...c.querySelectorAll('.tile')].map(t => { const k = txt(t.querySelector('.k')), v = txt(t.querySelector('.v')); return k && v && v !== '–' ? `${k} ${v}` : ''; }).filter(Boolean); }
function informe(){
  const L = [], pa = (() => { try { return JSON.parse(localStorage.getItem('pac') || '{}'); } catch (e) { return {}; } })();
  const d = edadDias(), kg = +pa.kg, talla = num('zTalla') || num('tpT');
  const edad = !isFinite(d) ? '' : d < 60 ? `${Math.floor(d)} días` : d < 730 ? `${Math.floor(d / 30.4375 + 0.01)} meses` : `${Math.floor(d / 365.25 + 0.01)} años`;
  const bsa = txt($('rBSA')).match(/SC[^·]*?([\d,]+)\s*m²/i);
  L.push('ECOCARDIOGRAMA');
  L.push('Paciente: ' + [kg > 0 ? (kg >= 10 ? f(kg, 1) + ' kg' : f(kg * 1000, 0) + ' g') : '', isFinite(talla) ? f(talla, 1) + ' cm' : '', edad, pa.eg && d < 730 ? `EG ${String(pa.eg).replace('.', ',')} sem` : ''].filter(Boolean).join(' · '));
  const sc = tilesOf('rBSA').find(x => /Haycock|DuBois|Mosteller/i.test(x)); if (sc) L.push('Superficie corporal: ' + sc.replace(/^SC\s*/i, ''));
  // z-scores
  const zm = document.querySelector('#sZm [aria-pressed="true"]'); const filas = [];
  document.querySelectorAll('#zTable tbody tr').forEach(tr => { const i = tr.querySelector('input'); if (!i || !String(i.value).trim()) return; const z = txt(tr.querySelector('.zv')); filas.push(`${txt(tr.cells[0]).replace('🔗', '').trim()}: ${i.value} ${txt(tr.querySelector('.zr'))}${z && z !== '–' ? ` (z ${z})` : ''}`); });
  if (filas.length) { L.push('', `Dimensiones (z-score ${zm ? txt(zm) : ''}):`); filas.forEach(x => L.push('- ' + x)); }
  const sec = (t, ids) => { const a = ids.flatMap(tilesOf); if (a.length) { L.push('', t + ':'); a.forEach(x => L.push('- ' + x)); } };
  sec('Función sistólica del VI', ['rEvi']);
  if ($('eDisc') && $('eDisc').checked) L.push('- Movimiento septal anómalo: FA y FE por Teichholz no fiables.');
  const lon = []; ROWS.filter(r => r.id).forEach(r => { const v = num(r.id); if (isFinite(v)) lon.push(`${r.n}: ${String($(r.id).value)} ${r.u} (z ${txt($(r.id + '_z'))})`); });
  if (lon.length) { L.push('', 'Función longitudinal (z por edad):'); lon.forEach(x => L.push('- ' + x)); }
  sec('Función diastólica', ['rEdia']); { const vd = tilesOf('rEvd').filter(x => !(lon.length && /^(TAPSE|TAPSV)/.test(x))); if (vd.length) { L.push('', 'Ventrículo derecho:'); vd.forEach(x => L.push('- ' + x)); } } sec('Gasto cardíaco', ['rEgc']); sec('Qp:Qs', ['rQpD', 'rQp']);
  sec('Doppler y presiones', ['rGrad', 'rPSAP', 'rPAPm', 'rCont']); sec('Presiones de llenado', ['rEpre']); sec('Precarga', ['rEflu']); sec('Índice de Tei', ['rEtei']);
  const po = PO.map(([id, n]) => { const v = num(id); return v > 0 ? `${n}: ${f(v, 1)} m/s, gradiente pico ${f(4 * v * v, 0)} mmHg` : ''; }).filter(Boolean);
  ['poIAo', 'poICo'].forEach((id, k) => { const v = $(id) && $(id).value; if (v) po.push(`${k ? 'Insuficiencia del conducto / neopulmonar' : 'Insuficiencia neoaórtica'}: ${v}`); });
  if (po.length) { L.push('', 'Posoperatorio:'); po.forEach(x => L.push('- ' + x)); }
  sec('Derrame pericárdico', ['rEder']);
  if (L.length <= 3) L.push('', '(Sin mediciones cargadas todavía.)');
  L.push('', 'Generado con la Calculadora Neonatal: revisar y completar la descripción anatómica.');
  $('infTxt').value = L.join('\n');
}

function init(){
  if (!$('lonT')) return;
  buildLon(); calcLon(); calcPos();
  PO.forEach(([id]) => $(id) && $(id).addEventListener('input', calcPos));
  $('taDias') && $('taDias').addEventListener('input', calcLon);
  window.addEventListener('message', e => { if (e.data && e.data.type === 'pac') setTimeout(calcLon, 80); });
  $('infGen').onclick = informe;
  $('infCopy').onclick = async () => { if (!$('infTxt').value) informe(); try { await navigator.clipboard.writeText($('infTxt').value); $('infCopy').textContent = 'Copiado ✓'; } catch (e) { $('infTxt').select(); document.execCommand && document.execCommand('copy'); $('infCopy').textContent = 'Copiado ✓'; } setTimeout(() => $('infCopy').textContent = 'Copiar', 1600); };
  document.addEventListener('click', e => { const t = e.target.closest && e.target.closest('#clr'); if (t) setTimeout(() => { ROWS.filter(r => r.id).forEach(r => { $(r.id).value = ''; }); calcLon(); calcPos(); $('infTxt').value = ''; }, 30); }, true);
  window.EcoZ = { calcLon, informe };
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
