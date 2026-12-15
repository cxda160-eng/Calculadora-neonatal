// Trazados Doppler esquemáticos e interactivos (tarjeta «Doppler» de Cardiología).
// Dibujo propio en SVG: no son imágenes reales de pacientes ni copias de libros.
(function () {
  const $ = id => document.getElementById(id);
  const box = $('dvBox');
  if (!box) return;
  const NS = 'http://www.w3.org/2000/svg';
  const W = 360, H = 232, X0 = 40, X1 = 352, Y0 = 12, Y1 = 188, EY = 212;
  const fmt = (x, d = 2) => x.toFixed(d).replace('.', ',');
  const num = id => { const s = ($(id).value || '').replace(',', '.'); const x = parseFloat(s); return isFinite(x) && x > 0 ? x : NaN; };

  // bump asimétrico 0→1→0 entre a y b, con el pico en la fracción m
  const bump = (t, a, b, m) => {
    if (t <= a || t >= b) return 0;
    const u = (t - a) / (b - a);
    return u < m ? Math.sin(Math.PI / 2 * u / m) : Math.cos(Math.PI / 2 * (u - m) / (1 - m));
  };

  // Cada modo: campos que controla, rango del eje, línea de base, envolvente v(t, vals) con t en [0,1) de un ciclo.
  const MODES = {
    it: {
      tab: 'IT', title: 'Insuficiencia tricuspídea (Doppler continuo)',
      lines: [{ f: 'dIT', def: 2.8, t: 0.21, lab: 'pico' }],
      base: 0.22, range: V => Math.max(4, Math.ceil(V[0] + 0.8)), sign: -1,
      env: (t, V) => -V[0] * bump(t, 0.035, 0.44, 0.45) + 0.55 * bump(t, 0.5, 0.7, 0.4) + 0.4 * bump(t, 0.8, 0.97, 0.45),
      sub: [['ok', 'Envolvente completa'], ['bad', 'Envolvente incompleta']],
      txt: {
        ok: '<b>Dónde medir:</b> apical 4 cámaras (o eje corto / entrada del VD), Doppler <b>continuo</b> con el cursor alineado al jet que muestra el color. Medí el <b>pico del borde nítido</b> de la envolvente sistólica, sin la "barba" (los puntos dispersos por encima del borde).<br><b>Cálculo:</b> PSVD = 4 × v² + presión de AD.',
        bad: '<b>Error frecuente:</b> con un jet trivial o mal alineado la envolvente queda débil e incompleta y el pico <b>subestima</b> la presión (la línea punteada marca dónde estaría el pico real). No informes una PSVD con este trazado: buscá otra ventana o usá CIV, ductus o los signos indirectos (septum, relación VD/VI).'
      }
    },
    civ: {
      tab: 'CIV', title: 'CIV izquierda → derecha (Doppler continuo)',
      lines: [{ f: 'dCIV', def: 4, t: 0.17, lab: 'pico' }],
      base: 0.86, range: V => Math.max(5, Math.ceil(V[0] + 0.8)), sign: 1,
      env: (t, V) => V[0] * bump(t, 0.03, 0.42, 0.35) + 0.35 * bump(t, 0.47, 0.62, 0.4),
      txt: {
        ok: '<b>Dónde medir:</b> paraesternal eje largo o corto, Doppler <b>continuo</b> alineado con el chorro de la CIV que muestra el color. Shunt izquierda → derecha holosistólico; medí el <b>pico sistólico</b>.<br><b>Cálculo:</b> PSVD = TA sistólica − 4 × v². La TA tiene que ser <b>simultánea</b> y no debe haber obstrucción del tracto de salida del VI.<br><b>Ojo:</b> una CIV grande no restrictiva tiene velocidad baja porque las presiones se igualan; un flujo bidireccional ya indica presión del VD ≈ sistémica.'
      }
    },
    da: {
      tab: 'Ductus', title: 'Ductus arterioso (vista ductal)',
      lines: [{ f: 'dDA', def: 2, t: 0.4, lab: 'pico sistólico' }],
      base: 0.82, range: V => Math.max(3, Math.ceil(V[0] + 0.8)), sign: 1,
      env: (t, V) => { const p = V[0], ed = 0.35 * p; return t < 0.4 ? ed + (p - ed) * Math.pow(Math.sin(Math.PI / 2 * t / 0.4), 1.4) : p - (p - ed) * Math.pow((t - 0.4) / 0.6, 0.75); },
      sub: [['ok', 'Izq → der'], ['bi', 'Bidireccional'], ['rl', 'Der → izq']],
      subEnv: {
        bi: { base: 0.5, range: () => 2, env: t => -0.9 * bump(t, 0.02, 0.36, 0.4) + 1.1 * bump(t, 0.38, 0.99, 0.15) },
        rl: { base: 0.3, range: () => 2.5, env: t => -1.3 * bump(t, 0.03, 0.55, 0.4) + 0.3 * bump(t, 0.62, 0.95, 0.4) }
      },
      txt: {
        ok: '<b>Dónde medir:</b> vista ductal (paraesternal alta o supraesternal), Doppler pulsado en el <b>extremo pulmonar</b> del ductus (o continuo si hay aliasing). Flujo continuo izquierda → derecha con pico al final de la sístole y caída en la diástole. Medí el <b>pico sistólico</b>.<br><b>Cálculo:</b> PSAP = TA sistólica − 4 × v² (TA simultánea).<br>Una velocidad baja con flujo continuo sugiere ductus grande no restrictivo o presión pulmonar alta.',
        bi: '<b>Flujo bidireccional:</b> derecha → izquierda en la sístole temprana (debajo de la línea de base) e izquierda → derecha en la diástole (arriba). Indica presión pulmonar <b>≈ sistémica</b>. No uses Bernoulli con este patrón: informalo como tal.',
        rl: '<b>Flujo derecha → izquierda</b> predominante en la sístole: presión pulmonar <b>suprasistémica</b>. Correlacioná con la saturación pre y posductal, el flujo por el foramen oval y la función del VD. No uses Bernoulli con este patrón.'
      }
    },
    ip: {
      tab: 'IP', title: 'Insuficiencia pulmonar (eje corto, tracto de salida del VD)',
      lines: [{ f: 'dIPp', def: 1.5, t: 0.47, lab: 'proto' }, { f: 'dIPf', def: 0.9, t: 0.975, lab: 'tele' }],
      base: 0.62, range: V => Math.max(2.5, Math.ceil(Math.max(V[0], V[1]) + 0.6)), sign: 1,
      env: (t, V) => {
        const p = V[0], e = Math.min(V[1], p);
        if (t < 0.4) return -0.9 * bump(t, 0.05, 0.38, 0.4);
        if (t < 0.47) return p * Math.sin(Math.PI / 2 * (t - 0.4) / 0.07);
        if (t < 0.985) return p - (p - e) * Math.pow((t - 0.47) / 0.515, 0.8);
        return e * (1 - (t - 0.985) / 0.015);
      },
      txt: {
        ok: '<b>Dónde medir:</b> eje corto paraesternal, Doppler continuo (o pulsado) en el tracto de salida del VD alineado con el jet de IP. El jet es diastólico (arriba de la línea); abajo se ve el flujo anterógrado sistólico.<br><b>Proto:</b> pico al inicio de la diástole → PAP media ≈ 4 × v² + AD. <b>Tele:</b> velocidad al final de la diástole, en el comienzo del QRS → PAP diastólica ≈ 4 × v² + AD.<br><b>Ojo:</b> una IP libre que cae rápido a cero (igualación precoz) no sirve para estimar presiones.'
      }
    }
  };

  let mode = 'it', sub = 'ok', drag = -1;
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.setAttribute('role', 'img');
  svg.style.cssText = 'width:100%;height:auto;display:block;border-radius:10px;touch-action:none;user-select:none;background:#0b0d12';
  $('dvSvg').appendChild(svg);

  const M = () => MODES[mode];
  const cfg = () => { const m = M(); return sub !== 'ok' && m.subEnv && m.subEnv[sub] ? m.subEnv[sub] : m; };
  const vals = () => M().lines.map(l => { const x = num(l.f); return isFinite(x) ? x : l.def; });
  const live = () => sub === 'ok';

  // escala: el lado más amplio de la línea de base aloja el rango completo
  const geo = () => { const c = cfg(), V = vals(), R = c.range(V); return { c, V, R, by: Y0 + (Y1 - Y0) * c.base, sc: (Y1 - Y0) * Math.max(c.base, 1 - c.base) / R }; };

  // pseudoaleatorio fijo para que el "ruido espectral" no titile
  const rnd = (i => () => (i = (i * 16807) % 2147483647) / 2147483647);

  function draw() {
    const { c, V, R, by, sc } = geo();
    const yv = v => by - v * sc;
    const N = 320, xs = i => X0 + (X1 - X0) * i / N;
    const vel = i => { const t = (2 * i / N) % 1; let v = c.env(t, V); if (mode === 'it' && sub === 'bad') v = v < 0 ? v * 0.62 * (0.85 + 0.15 * Math.sin(i * 1.7)) : v; return v; };
    let h = '';
    // eje y
    const step = R <= 3 ? 0.5 : 1;
    for (let v = -R; v <= R + 1e-6; v += step) {
      const y = yv(v); if (y < Y0 - 0.5 || y > Y1 + 0.5) continue;
      h += `<line x1="${X0}" x2="${X1}" y1="${y}" y2="${y}" stroke="#ffffff" stroke-opacity="${Math.abs(v) < 1e-6 ? 0 : 0.07}"/>`;
      h += `<text x="${X0 - 5}" y="${y + 3.5}" fill="#8a93a6" font-size="9" text-anchor="end">${fmt(Math.abs(v), step < 1 ? 1 : 0)}</text>`;
    }
    h += `<text x="6" y="${Y0 + 8}" fill="#8a93a6" font-size="8.5">m/s</text>`;
    // espectro: relleno + textura + borde
    let path = `M${xs(0)},${by}`;
    for (let i = 0; i <= N; i++) path += `L${xs(i).toFixed(1)},${yv(vel(i)).toFixed(1)}`;
    path += `L${xs(N)},${by}Z`;
    const dim = mode === 'it' && sub === 'bad' ? 0.25 : 0.42;
    h += `<path d="${path}" fill="#aab4c4" fill-opacity="${dim}"/>`;
    const r = rnd(7); let tex = '';
    for (let i = 0; i <= N; i += 1) {
      const v = vel(i); if (Math.abs(v) < 0.05) continue;
      const k = 0.35 + 0.65 * r();
      tex += `M${xs(i).toFixed(1)},${(by - v * sc * (1 - k * 0.9)).toFixed(1)}L${xs(i).toFixed(1)},${(by - v * sc * (1 - k * 0.35)).toFixed(1)}`;
      if (r() < 0.25) { const f = 1 + 0.04 * r(); tex += `M${xs(i).toFixed(1)},${yv(v * f).toFixed(1)}l0.01,0`; }
    }
    h += `<path d="${tex}" stroke="#e9eef6" stroke-opacity="${mode === 'it' && sub === 'bad' ? 0.18 : 0.33}" stroke-width="0.9" stroke-linecap="round" fill="none"/>`;
    if (!(mode === 'it' && sub === 'bad')) {
      let edge = ''; for (let i = 0; i <= N; i++) edge += (i ? 'L' : 'M') + xs(i).toFixed(1) + ',' + yv(vel(i)).toFixed(1);
      h += `<path d="${edge}" stroke="#f4f7fb" stroke-width="1.1" fill="none" stroke-opacity=".85"/>`;
    }
    // línea de base
    h += `<line x1="${X0}" x2="${X1}" y1="${by}" y2="${by}" stroke="#7fd1ff" stroke-width="1" stroke-opacity=".8"/>`;
    // ECG
    let ecg = '';
    for (let i = 0; i <= N; i++) {
      const t = (2 * i / N) % 1;
      const y = EY - 9 * Math.exp(-Math.pow((t - 0.0) / 0.012, 2)) - 9 * Math.exp(-Math.pow((t - 1) / 0.012, 2))
        + 2.5 * Math.exp(-Math.pow((t - 0.025) / 0.01, 2)) - 3 * Math.exp(-Math.pow((t - 0.3) / 0.05, 2)) - 1.5 * Math.exp(-Math.pow((t - 0.88) / 0.03, 2));
      ecg += (i ? 'L' : 'M') + xs(i).toFixed(1) + ',' + y.toFixed(1);
    }
    h += `<path d="${ecg}" stroke="#4ade80" stroke-width="1.2" fill="none"/>`;
    h += `<text x="6" y="${EY + 3}" fill="#4ade80" font-size="8.5">ECG</text>`;
    // calibres
    if (mode === 'it' && sub === 'bad') {
      const yr = yv(-V[0]);
      h += `<line x1="${X0}" x2="${X1}" y1="${yr}" y2="${yr}" stroke="#ffd166" stroke-dasharray="4 3" stroke-opacity=".9"/>`;
      h += `<text x="${X1 - 2}" y="${yr + 12}" fill="#ffd166" font-size="9.5" text-anchor="end">pico real ${fmt(V[0])} m/s</text>`;
      const yf = yv(-V[0] * 0.62 * 1);
      h += `<text x="${X1 - 2}" y="${yf + 12}" fill="#ff8a8a" font-size="9.5" text-anchor="end">lo que se mediría ≈ ${fmt(V[0] * 0.62)} m/s</text>`;
    } else if (live()) {
      M().lines.forEach((l, k) => {
        const val = V[k], s = mode === 'it' ? -1 : 1, y = yv(s * val), set = isFinite(num(l.f));
        const xm = xs(Math.round(l.t * N / 2));
        h += `<line x1="${X0}" x2="${X1}" y1="${y}" y2="${y}" stroke="#ffd166" stroke-width="1.6" ${set ? '' : 'stroke-dasharray="5 4"'}/>`;
        h += `<circle cx="${xm}" cy="${y}" r="4" fill="#ffd166"/>`;
        h += `<rect x="${X1 - 14}" y="${y - 9}" width="14" height="18" rx="4" fill="#ffd166"/><path d="M${X1 - 10},${y - 2}h6M${X1 - 10},${y + 2}h6" stroke="#0b0d12" stroke-width="1.2"/>`;
        const lbl = `${l.lab}: ${fmt(val)} m/s → 4v² = ${Math.round(4 * val * val)} mmHg`;
        const above = mode === 'it' ? false : (k === 1 ? false : true);
        const ty = above ? y - 6 : y + 14;
        h += `<text x="${X0 + 4}" y="${ty}" fill="#ffd166" font-size="10" font-weight="600" paint-order="stroke" stroke="#0b0d12" stroke-width="3">${lbl}</text>`;
      });
    }
    svg.innerHTML = h;
    $('dvTitle').textContent = M().title;
    $('dvTxt').innerHTML = (M().txt[sub] || M().txt.ok) + (live() ? '<br><span class="u">Arrastrá la línea amarilla hasta la velocidad que mediste: el valor pasa al campo y la presión se recalcula. Punteada = todavía no cargaste ese dato (muestra un valor de ejemplo).</span>' : '');
  }

  function buildSub() {
    const m = M(), el = $('dvSub');
    el.hidden = !m.sub;
    if (!m.sub) return;
    el.innerHTML = m.sub.map(([k, t]) => `<button type="button" data-s="${k}" aria-pressed="${k === sub}">${t}</button>`).join('');
    el.querySelectorAll('button').forEach(b => b.onclick = () => { sub = b.dataset.s; buildSub(); draw(); });
  }

  function setMode(k) {
    mode = k; sub = 'ok';
    $('dvSeg').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === k));
    buildSub(); draw();
  }

  $('dvSeg').innerHTML = Object.entries(MODES).map(([k, m]) => `<button type="button" data-m="${k}" aria-pressed="${k === mode}">${m.tab}</button>`).join('');
  $('dvSeg').querySelectorAll('button').forEach(b => b.onclick = () => setMode(b.dataset.m));

  // arrastre
  const toV = ev => {
    const r = svg.getBoundingClientRect(), y = (ev.clientY - r.top) * H / r.height;
    const { by, sc } = geo();
    return { y, v: (by - y) / sc };
  };
  svg.addEventListener('pointerdown', ev => {
    if (!live()) return;
    const { y } = toV(ev), { V, by, sc } = geo();
    const s = mode === 'it' ? -1 : 1;
    let best = -1, bd = 1e9;
    M().lines.forEach((l, k) => { const d = Math.abs(by - s * V[k] * sc - y); if (d < bd) { bd = d; best = k; } });
    if (bd > 40) return;
    drag = best; svg.setPointerCapture(ev.pointerId); move(ev); ev.preventDefault();
  });
  const move = ev => {
    if (drag < 0) return;
    const l = M().lines[drag], s = mode === 'it' ? -1 : 1;
    let v = Math.round(s * toV(ev).v * 20) / 20;
    const lim = mode === 'ip' ? 4 : mode === 'da' ? 4.5 : 6;
    v = Math.min(lim, Math.max(0.2, v));
    if (mode === 'ip') { const o = vals(); if (drag === 0 && v < o[1]) v = o[1]; if (drag === 1 && v > o[0]) v = o[0]; }
    const inp = $(l.f); inp.value = fmt(v);
    inp.dispatchEvent(new Event('input', { bubbles: true }));
    draw();
  };
  svg.addEventListener('pointermove', move);
  const end = () => { drag = -1; };
  svg.addEventListener('pointerup', end); svg.addEventListener('pointercancel', end);

  ['dIT', 'dCIV', 'dDA', 'dIPp', 'dIPf'].forEach(id => $(id) && $(id).addEventListener('input', () => { if (drag < 0) draw(); }));
  document.querySelectorAll('[data-dv]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault(); setMode(a.dataset.dv); box.open = true; box.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
  window.dvRedraw = draw;
  setMode('it');
})();
