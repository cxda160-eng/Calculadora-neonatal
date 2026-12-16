// Trazados Doppler y modo M esquemáticos e interactivos (Cardiología).
// Dibujo propio en SVG: no son imágenes reales de pacientes ni copias de libros.
(function () {
  const $ = id => document.getElementById(id);
  const box = $('dvBox');
  if (!box) return;
  const NS = 'http://www.w3.org/2000/svg';
  const W = 360, H = 232, X0 = 40, X1 = 352, Y0 = 12, Y1 = 188, EY = 212;
  const fmt = (x, d = 2) => x.toFixed(d).replace('.', ',');
  const num = id => { const e = $(id); if (!e) return NaN; const x = parseFloat(String(e.value || '').replace(',', '.')); return isFinite(x) && x > 0 ? x : NaN; };

  // bump asimétrico 0→1→0 entre a y b, con el pico en la fracción m
  const bump = (t, a, b, m) => {
    if (t <= a || t >= b) return 0;
    const u = (t - a) / (b - a);
    return u < m ? Math.sin(Math.PI / 2 * u / m) : Math.cos(Math.PI / 2 * (u - m) / (1 - m));
  };
  const UNIT = { 'm/s': { st: 0.05, d: 2 }, 'cm/s': { st: 0.5, d: 1 }, 'mm': { st: 0.5, d: 1 } };
  const DRAG = '<br><span class="u">Arrastrá la línea amarilla hasta lo que mediste: el valor pasa al campo y el cálculo se actualiza. Punteada = todavía no cargaste ese dato (muestra un valor de ejemplo).</span>';

  // Cada modo: líneas (campo, valor de ejemplo, momento del ciclo, signo), eje, línea de base y envolvente v(t, V) con t en [0,1) de un ciclo.
  const MODES = {
    it: {
      tab: 'IT', title: 'Insuficiencia tricuspídea (Doppler continuo)', bern: true, lim: 6,
      lines: [{ f: 'dIT', def: 2.8, t: 0.21, lab: 'pico', s: -1, lp: 'b' }],
      base: 0.22, range: V => Math.max(4, Math.ceil(V[0] + 0.8)),
      env: (t, V) => -V[0] * bump(t, 0.035, 0.44, 0.45) + 0.55 * bump(t, 0.5, 0.7, 0.4) + 0.4 * bump(t, 0.8, 0.97, 0.45),
      sub: [['ok', 'Envolvente completa'], ['bad', 'Envolvente incompleta']],
      subEnv: { bad: { ghost: true } },
      txt: {
        ok: '<b>Dónde medir:</b> apical 4 cámaras (o eje corto / entrada del VD), Doppler <b>continuo</b> con el cursor alineado al jet que muestra el color. Medí el <b>pico del borde nítido</b> de la envolvente sistólica, sin la "barba" (los puntos dispersos por encima del borde).<br><b>Cálculo:</b> PSVD = 4 × v² + presión de AD.',
        bad: '<b>Error frecuente:</b> con un jet trivial o mal alineado la envolvente queda débil e incompleta y el pico <b>subestima</b> la presión (la línea punteada marca dónde estaría el pico real). No informes una PSVD con este trazado: buscá otra ventana o usá CIV, ductus o los signos indirectos (septum, relación VD/VI).'
      }
    },
    civ: {
      tab: 'CIV', title: 'CIV izquierda → derecha (Doppler continuo)', bern: true, lim: 6,
      lines: [{ f: 'dCIV', def: 4, t: 0.17, lab: 'pico' }],
      base: 0.86, range: V => Math.max(5, Math.ceil(V[0] + 0.8)),
      env: (t, V) => V[0] * bump(t, 0.03, 0.42, 0.35) + 0.35 * bump(t, 0.47, 0.62, 0.4),
      txt: {
        ok: '<b>Dónde medir:</b> paraesternal eje largo o corto, Doppler <b>continuo</b> alineado con el chorro de la CIV que muestra el color. Shunt izquierda → derecha holosistólico; medí el <b>pico sistólico</b>.<br><b>Cálculo:</b> PSVD = TA sistólica − 4 × v². La TA tiene que ser <b>simultánea</b> y no debe haber obstrucción del tracto de salida del VI.<br><b>Ojo:</b> una CIV grande no restrictiva tiene velocidad baja porque las presiones se igualan; un flujo bidireccional ya indica presión del VD ≈ sistémica.'
      }
    },
    da: {
      tab: 'Ductus', title: 'Ductus arterioso (vista ductal)', bern: true, lim: 4.5,
      lines: [{ f: 'dDA', def: 2, t: 0.4, lab: 'pico sistólico' }],
      base: 0.82, range: V => Math.max(3, Math.ceil(V[0] + 0.8)),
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
      tab: 'IP', title: 'Insuficiencia pulmonar (eje corto, tracto de salida del VD)', bern: true, lim: 4, order: true,
      lines: [{ f: 'dIPp', def: 1.5, t: 0.47, lab: 'proto' }, { f: 'dIPf', def: 0.9, t: 0.975, lab: 'tele', lp: 'b' }],
      base: 0.62, range: V => Math.max(2.5, Math.ceil(Math.max(V[0], V[1]) + 0.6)),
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
    },
    mi: {
      tab: 'Mitral', title: 'Llenado mitral (Doppler pulsado)', thin: 0.5, lim: 2.5,
      lines: [{ f: 'eE', def: 0.8, t: 0.5, lab: 'E' }, { f: 'eA', def: 0.5, t: 0.88, lab: 'A', lp: 'b' }],
      base: 0.85, range: V => Math.max(1.5, Math.ceil((Math.max(V[0], V[1]) + 0.3) * 2) / 2),
      env: (t, V) => V[0] * bump(t, 0.44, 0.68, 0.25) + V[1] * bump(t, 0.8, 0.975, 0.5),
      extra: V => { let s = `E/A ${fmt(V[0] / V[1], 1)}`; const ep = num('eEp'); if (ep) s += ` · E/E′ ${fmt(V[0] * 100 / ep, 1)}`; return s; },
      sub: [['ok', 'Normal'], ['ra', 'Relajación alterada'], ['rs', 'Restrictivo']],
      subEnv: {
        ra: { range: () => 1.5, env: t => 0.5 * bump(t, 0.44, 0.76, 0.3) + 0.8 * bump(t, 0.8, 0.975, 0.5), note: 'E/A < 1 · TD largo' },
        rs: { range: () => 1.5, env: t => 1.25 * bump(t, 0.44, 0.58, 0.3) + 0.3 * bump(t, 0.84, 0.97, 0.5), note: 'E/A > 2 · TD corto' }
      },
      txt: {
        ok: '<b>Dónde medir:</b> apical 4 cámaras, Doppler <b>pulsado</b> con la muestra (1–2 mm) en la punta de las valvas mitrales abiertas, alineada con el flujo. Medí el pico de la onda <b>E</b> (llenado rápido) y de la <b>A</b> (contracción auricular). El tiempo de desaceleración (TD) va del pico de E hasta donde su pendiente corta la línea de base.<br><b>Ojo en el recién nacido:</b> en las primeras semanas E/A ≤ 1 puede ser normal (relajación inmadura). Con FC alta E y A se fusionan: no informes E/A con ondas fusionadas.',
        ra: '<b>Relajación alterada:</b> E baja, A dominante (E/A < 1) y TD prolongado. Fuera del período neonatal sugiere disfunción diastólica leve (hipertrofia, miocardiopatía).',
        rs: '<b>Patrón restrictivo:</b> E alta y en punta, A pequeña (E/A > 2) y TD corto: presiones de llenado elevadas. Correlacioná con E/E′ y el tamaño de la AI.'
      }
    },
    tdi: {
      tab: 'TDI', title: 'Doppler tisular del anillo mitral lateral', unit: 'cm/s', thin: 0.72, lim: 30,
      lines: [{ f: 'l_lvs', def: 7, t: 0.17, lab: 'S′' }, { f: 'eEp', also: 'l_lve', def: 10, t: 0.52, lab: 'e′', s: -1, lp: 'b' }, { f: 'l_lva', def: 7, t: 0.9, lab: 'a′', s: -1, lp: 'b' }],
      base: 0.45, range: V => Math.max(14, Math.ceil(Math.max(...V) + 3)),
      env: (t, V) => V[0] * bump(t, 0.06, 0.38, 0.35) + 2.5 * bump(t, 0.015, 0.05, 0.5) - 1.5 * bump(t, 0.4, 0.45, 0.5)
        - V[1] * bump(t, 0.45, 0.64, 0.35) - V[2] * bump(t, 0.82, 0.975, 0.5),
      extra: V => { const E = num('eE'); return E ? `E/E′ ${fmt(E * 100 / V[1], 1)}` : ''; },
      sub: [['ok', 'Anillo mitral (VI)'], ['vd', 'Anillo tricuspídeo (VD)']],
      subEnv: {
        vd: { live: true, title: 'Doppler tisular del anillo tricuspídeo lateral', extra: null,
          lines: [{ f: 'eTsv', def: 8, t: 0.17, lab: 'S′ (TAPSV)' }, { f: 'l_rve', def: 11, t: 0.52, lab: 'e′', s: -1, lp: 'b' }, { f: 'l_rva', def: 10, t: 0.9, lab: 'a′', s: -1, lp: 'b' }] }
      },
      txt: {
        ok: '<b>Dónde medir:</b> apical 4 cámaras, Doppler <b>tisular pulsado</b> con la muestra en el anillo mitral lateral (o septal) y el cursor paralelo al movimiento longitudinal. Escala baja (≈ ±20 cm/s) y ganancia baja. Medí los picos: <b>S′</b> en la sístole (arriba), <b>e′</b> en la diástole temprana y <b>a′</b> con la contracción auricular (abajo). La espiga corta al inicio es la contracción isovolumétrica: no la confundas con S′.<br>Con la E mitral cargada, la app muestra E/E′ (presión de llenado).',
        vd: '<b>VD:</b> la muestra va en el anillo tricuspídeo lateral (pared libre). S′ del VD = TAPSV; e′ y a′ entran en la tabla de z por edad.'
      }
    },
    tap: {
      tab: 'TAPSE', title: 'TAPSE (modo M del anillo tricuspídeo)', kind: 'mm', unit: 'mm', lim: 30,
      lines: [{ f: 'eTap', def: 9, t: 0.4, lab: 'TAPSE' }],
      base: 0.8, range: V => Math.max(12, Math.ceil(V[0] + 4)),
      sub: [['ok', 'TAPSE'], ['map', 'MAPSE']],
      subEnv: { map: { live: true, title: 'MAPSE (modo M del anillo mitral lateral)', lines: [{ f: 'eMap', def: 6, t: 0.4, lab: 'MAPSE' }] } },
      txt: {
        ok: '<b>Dónde medir:</b> apical 4 cámaras, <b>modo M</b> con el cursor sobre el anillo tricuspídeo lateral, lo más paralelo posible a la pared libre del VD. TAPSE = desplazamiento del anillo desde el final de la diástole (inicio del QRS, punto más bajo) hasta el final de la sístole (punto más alto).<br><b>Ojo:</b> un cursor oblicuo subestima; tras cirugía cardíaca con pericardiotomía el TAPSE baja sin que haya disfunción global.',
        map: '<b>MAPSE:</b> igual que el TAPSE, con el cursor de modo M sobre el anillo mitral lateral.'
      }
    },
    vti: {
      tab: 'VTI', title: 'VTI del tracto de salida del VI (Doppler pulsado, apical 5 cámaras)', thin: 0.55, lim: 2.5, area: true,
      lines: [{ f: 'daV', def: 1, t: 0.15, lab: 'pico', s: -1, lp: 'b', vti: true }],
      base: 0.15, range: V => Math.max(1.5, Math.ceil((V[0] + 0.3) * 2) / 2),
      shape: t => bump(t, 0.04, 0.44, 0.33),
      env: (t, V) => -V[0] * bump(t, 0.04, 0.44, 0.33) + 0.25 * bump(t, 0.52, 0.68, 0.4),
      sub: [['ok', 'Aórtico (TSVI)'], ['pu', 'Pulmonar (TSVD)']],
      subEnv: {
        pu: { live: true, title: 'VTI del tracto de salida del VD (Doppler pulsado, eje corto)',
          lines: [{ f: 'dpV', def: 0.9, t: 0.2, lab: 'pico', s: -1, lp: 'b', vti: true }],
          shape: t => bump(t, 0.05, 0.45, 0.45),
          env: (t, V) => -V[0] * bump(t, 0.05, 0.45, 0.45) }
      },
      txt: {
        ok: '<b>Dónde medir:</b> apical 5 cámaras, Doppler <b>pulsado</b> con la muestra 0,5–1 cm por debajo de la válvula aórtica, alineada con el flujo (se aleja del transductor: va debajo de la línea). Con la función VTI/"trace" del equipo recorré el <b>borde externo modal</b> de la curva, del inicio al regreso a la línea de base. El área sombreada es el VTI (cm). Promediá 3 latidos y medí el diámetro del tracto <b>al mismo nivel</b> que la muestra.<br><b>Cálculos:</b> volumen latido = 0,785 × D² × VTI; gasto = VL × FC.<br>En el dibujo, al arrastrar el pico la app recalcula el área con la FC cargada (o 140 lpm) y la pasa al campo VTI; en el paciente usá el VTI que te da el ecógrafo.<br><b>Ojo:</b> con la muestra en la válvula la curva se acelera y el VTI se sobreestima; un mal ángulo lo subestima.',
        pu: '<b>Dónde medir:</b> eje corto paraesternal, Doppler pulsado en el tracto de salida del VD justo antes de la válvula pulmonar. La curva pulmonar es más redondeada (pico más tardío) que la aórtica. Trazá el borde modal y medí el diámetro del anillo pulmonar en el mismo nivel.<br>Con el VTI aórtico, la app calcula el <b>Qp:Qs</b>. Un tiempo de aceleración corto (pico precoz, curva en "punta") sugiere presión pulmonar alta.'
      }
    },
    vp: {
      tab: 'V. pulm.', title: 'Vena pulmonar (Doppler pulsado)', thin: 0.45, live: false,
      lines: [], base: 0.75, range: () => 1,
      env: t => 0.5 * bump(t, 0.08, 0.42, 0.5) + 0.55 * bump(t, 0.46, 0.78, 0.3) - 0.17 * bump(t, 0.86, 0.98, 0.5),
      labels: [['S', 0.25, 0.5], ['D', 0.6, 0.55], ['Ar', 0.92, -0.17]],
      sub: [['ok', 'Normal'], ['ob', 'Obstruida']],
      subEnv: { ob: { thin: 0, base: 0.9, range: () => 2.5, env: t => 1.75 + 0.12 * Math.sin(2 * Math.PI * t) + 0.08 * Math.sin(6 * Math.PI * t), labels: [] } },
      txt: {
        ok: '<b>Dónde medir:</b> apical 4 cámaras o supraesternal (vista del "cangrejo"), Doppler pulsado con la muestra 1–2 cm dentro de la vena pulmonar, guiado por color. Flujo fásico hacia la AI: onda <b>S</b> (sístole) y <b>D</b> (diástole), y una pequeña onda <b>Ar</b> reversa con la contracción auricular. En el recién nacido la D puede ser igual o mayor que la S.',
        ob: '<b>Obstrucción / estenosis de vena pulmonar:</b> flujo continuo, turbulento, de alta velocidad y sin fasicidad (no vuelve a la línea de base). Pensá en estenosis de venas pulmonares o en un drenaje venoso anómalo obstruido; medí el gradiente medio.'
      }
    }
  };

  // VTI (cm) = pico (m/s) × 100 × tiempo de eyección × media de la forma; eyección ≈ 40 % del ciclo
  const vtiK = c => { const fc = num('dFC') || 140, cyc = 60 / fc; let a = 0; for (let i = 0; i < 400; i++) a += c.shape((i + 0.5) / 400); return 100 * cyc * a / 400; };

  // tarjeta de «Calculadoras y eco» donde está el cálculo de cada trazado
  const GO = { it: 's-dop', civ: 's-dop', da: 's-dop', ip: 's-dop', mi: 'e-dia', tdi: 'e-lon', tap: 'e-lon', vti: 's-qp' };
  const tab = k => { const b = document.querySelector('#sView [data-v="' + k + '"]'); b && b.click(); };
  $('dvGo').onclick = () => { const t = $($('dvGo').dataset.t); tab('tools'); if (t) setTimeout(() => t.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60); };

  let mode = 'it', sub = 'ok', drag = -1;
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.setAttribute('role', 'img');
  svg.style.cssText = 'width:100%;height:auto;display:block;border-radius:10px;touch-action:none;user-select:none;background:#0b0d12';
  $('dvSvg').appendChild(svg);

  const M = () => MODES[mode];
  // configuración vigente: el modo más las diferencias del subpatrón elegido; solo es arrastrable si tiene campos reales
  const cfg = () => {
    const m = M(), s = sub !== 'ok' && m.subEnv && m.subEnv[sub];
    const c = Object.assign({ unit: 'm/s', kind: 'sp', thin: 0 }, m, s || {});
    c.live = s ? !!s.live : m.live !== false;
    return c;
  };
  const vals = c => c.lines.map(l => { const x = num(l.f); return isFinite(x) ? (l.vti ? x / vtiK(c) : x) : l.def; });
  const geo = () => { const c = cfg(), V = vals(c), R = c.range(V); return { c, V, R, by: Y0 + (Y1 - Y0) * c.base, sc: (Y1 - Y0) * Math.max(c.base, 1 - c.base) / R }; };
  const rnd = (i => () => (i = (i * 16807) % 2147483647) / 2147483647);
  const N = 320, xs = i => X0 + (X1 - X0) * i / N;

  function axis(c, R, by, sc, onlyUp) {
    let h = '';
    const step = R <= 3 ? 0.5 : R <= 6 ? 1 : R <= 14 ? 2 : R <= 30 ? 5 : 10;
    for (let v = -Math.ceil(R / step) * step; v <= R + 1e-6; v += step) {
      const y = by - v * sc; if (y < Y0 - 0.5 || y > Y1 + 0.5 || (onlyUp && v < 0)) continue;
      h += `<line x1="${X0}" x2="${X1}" y1="${y}" y2="${y}" stroke="#ffffff" stroke-opacity="${Math.abs(v) < 1e-6 ? 0 : 0.07}"/>`;
      h += `<text x="${X0 - 5}" y="${y + 3.5}" fill="#8a93a6" font-size="9" text-anchor="end">${fmt(Math.abs(v), step < 1 ? 1 : 0)}</text>`;
    }
    return h + `<text x="4" y="${Y0 + 8}" fill="#8a93a6" font-size="8.5">${c.kind === 'mm' ? 'mm' : c.unit}</text>`;
  }
  function ecg() {
    let p = '';
    for (let i = 0; i <= N; i++) {
      const t = (2 * i / N) % 1;
      const y = EY - 9 * Math.exp(-Math.pow(t / 0.012, 2)) - 9 * Math.exp(-Math.pow((t - 1) / 0.012, 2))
        + 2.5 * Math.exp(-Math.pow((t - 0.025) / 0.01, 2)) - 3 * Math.exp(-Math.pow((t - 0.3) / 0.05, 2)) - 1.5 * Math.exp(-Math.pow((t - 0.88) / 0.03, 2));
      p += (i ? 'L' : 'M') + xs(i).toFixed(1) + ',' + y.toFixed(1);
    }
    return `<path d="${p}" stroke="#4ade80" stroke-width="1.2" fill="none"/><text x="4" y="${EY + 3}" fill="#4ade80" font-size="8.5">ECG</text>`;
  }
  function calipers(c, V, by, sc) {
    let h = '';
    const U = UNIT[c.unit] || UNIT['m/s'];
    c.lines.forEach((l, k) => {
      const s = l.s || 1, val = V[k], y = by - s * val * sc, set = isFinite(num(l.f));
      const xm = xs(Math.round(l.t * N / 2));
      h += `<line x1="${X0}" x2="${X1}" y1="${y}" y2="${y}" stroke="#ffd166" stroke-width="1.6" ${set ? '' : 'stroke-dasharray="5 4"'}/>`;
      h += `<circle cx="${xm}" cy="${y}" r="4" fill="#ffd166"/>`;
      h += `<rect x="${X1 - 14}" y="${y - 9}" width="14" height="18" rx="4" fill="#ffd166"/><path d="M${X1 - 10},${y - 2}h6M${X1 - 10},${y + 2}h6" stroke="#0b0d12" stroke-width="1.2"/>`;
      const lbl = l.vti ? `VTI ${fmt(val * vtiK(c), 1)} cm · pico ${fmt(val)} m/s` : `${l.lab}: ${fmt(val, U.d)} ${c.unit}` + (c.bern ? ` → 4v² = ${Math.round(4 * val * val)} mmHg` : '');
      // con tres calibres (TDI) los rótulos se escalonan en x para no pisarse
      const tx = c.lines.length > 2 ? X0 + 4 + k * 92 : X0 + 4;
      const ty = l.lp === 'b' ? y + 14 : y - 6;
      h += `<text x="${tx}" y="${ty}" fill="#ffd166" font-size="10" font-weight="600" paint-order="stroke" stroke="#0b0d12" stroke-width="3">${lbl}</text>`;
    });
    return h;
  }

  function drawSpectral(c, V, R, by, sc) {
    const ghost = !!c.ghost;
    const vel = i => { const t = (2 * i / N) % 1; let v = c.env(t, V); if (ghost && v < 0) v *= 0.62 * (0.85 + 0.15 * Math.sin(i * 1.7)); return v; };
    const yv = v => by - v * sc;
    let h = axis(c, R, by, sc);
    // relleno: lleno (continuo / turbulento) o en banda (pulsado laminar, tisular)
    let path;
    if (c.thin) {
      path = `M${xs(0)},${yv(vel(0))}`;
      for (let i = 1; i <= N; i++) path += `L${xs(i).toFixed(1)},${yv(vel(i)).toFixed(1)}`;
      for (let i = N; i >= 0; i--) path += `L${xs(i).toFixed(1)},${yv(vel(i) * c.thin).toFixed(1)}`;
      path += 'Z';
    } else {
      path = `M${xs(0)},${by}`;
      for (let i = 0; i <= N; i++) path += `L${xs(i).toFixed(1)},${yv(vel(i)).toFixed(1)}`;
      path += `L${xs(N)},${by}Z`;
    }
    h += `<path d="${path}" fill="#aab4c4" fill-opacity="${ghost ? 0.25 : c.thin ? 0.55 : 0.42}"/>`;
    const r = rnd(7); let tex = '';
    for (let i = 0; i <= N; i++) {
      const v = vel(i); if (Math.abs(v) < 0.02 * R) continue;
      const lo = c.thin || 0, k = 0.35 + 0.65 * r();
      const a = lo ? lo + (1 - lo) * k * 0.5 : 1 - k * 0.9, b = lo ? lo + (1 - lo) * (0.5 + k * 0.5) : 1 - k * 0.35;
      tex += `M${xs(i).toFixed(1)},${yv(v * a).toFixed(1)}L${xs(i).toFixed(1)},${yv(v * b).toFixed(1)}`;
      if (!lo && r() < 0.25) tex += `M${xs(i).toFixed(1)},${yv(v * (1 + 0.04 * r())).toFixed(1)}l0.01,0`;
    }
    h += `<path d="${tex}" stroke="#e9eef6" stroke-opacity="${ghost ? 0.18 : 0.33}" stroke-width="0.9" stroke-linecap="round" fill="none"/>`;
    if (!ghost) {
      let edge = ''; for (let i = 0; i <= N; i++) edge += (i ? 'L' : 'M') + xs(i).toFixed(1) + ',' + yv(vel(i)).toFixed(1);
      h += `<path d="${edge}" stroke="#f4f7fb" stroke-width="1.1" fill="none" stroke-opacity=".85"/>`;
    }
    if (c.area && c.shape) {
      let a = `M${xs(0)},${by}`; const n2 = N / 2;
      for (let i = 0; i <= n2 * 0.5; i++) { const t = i / n2; a += `L${xs(i).toFixed(1)},${yv(-V[0] * c.shape(t)).toFixed(1)}`; }
      a += `L${xs(n2 * 0.5).toFixed(1)},${by}Z`;
      h += `<path d="${a}" fill="#ffd166" fill-opacity=".28" stroke="#ffd166" stroke-width="1.6" stroke-dasharray="3 2"/>`;
      h += `<text x="${xs(n2 * 0.24)}" y="${by + 13}" fill="#ffd166" font-size="9.5" text-anchor="middle">área = VTI</text>`;
    }
    h += `<line x1="${X0}" x2="${X1}" y1="${by}" y2="${by}" stroke="#7fd1ff" stroke-width="1" stroke-opacity=".8"/>`;
    (c.labels || []).forEach(([t, tt, v]) => { h += `<text x="${xs(Math.round(tt * N / 2))}" y="${yv(v) + (v < 0 ? 13 : -5)}" fill="#ffd166" font-size="11" font-weight="700" text-anchor="middle">${t}</text>`; });
    if (ghost) {
      const yr = yv(-V[0]);
      h += `<line x1="${X0}" x2="${X1}" y1="${yr}" y2="${yr}" stroke="#ffd166" stroke-dasharray="4 3" stroke-opacity=".9"/>`;
      h += `<text x="${X1 - 2}" y="${yr + 12}" fill="#ffd166" font-size="9.5" text-anchor="end">pico real ${fmt(V[0])} m/s</text>`;
      h += `<text x="${X1 - 2}" y="${yv(-V[0] * 0.62) + 12}" fill="#ff8a8a" font-size="9.5" text-anchor="end">lo que se mediría ≈ ${fmt(V[0] * 0.62)} m/s</text>`;
    }
    return h;
  }

  // modo M: el anillo sube hacia el ápex (transductor) en la sístole y baja en la diástole (e′ y a′)
  function drawMmode(c, V, R, by, sc) {
    const A = V[0];
    const d = t => t < 0.04 ? 0 : t < 0.4 ? A * Math.pow(Math.sin(Math.PI / 2 * (t - 0.04) / 0.36), 1.3)
      : t < 0.62 ? A * (1 - 0.7 * Math.pow(Math.sin(Math.PI / 2 * (t - 0.4) / 0.22), 1.2))
      : t < 0.84 ? A * 0.3 : A * 0.3 * Math.cos(Math.PI / 2 * Math.min(1, (t - 0.84) / 0.14));
    let h = '';
    const r = rnd(11);
    // tejido: bandas que acompañan el movimiento, con amplitud menor lejos del anillo
    const bands = [[-70, 0.35, 0.25, 9], [-48, 0.55, 0.32, 7], [-28, 0.8, 0.4, 5], [0, 1, 0.95, 6], [16, 0.7, 0.22, 4], [34, 0.4, 0.15, 6]];
    bands.forEach(([off, k, op, w]) => {
      let p = '';
      for (let i = 0; i <= N; i++) { const t = (2 * i / N) % 1; p += (i ? 'L' : 'M') + xs(i).toFixed(1) + ',' + (by + off - d(t) * k * sc).toFixed(1); }
      h += `<path d="${p}" stroke="#d7dde8" stroke-opacity="${op}" stroke-width="${w}" fill="none"/>`;
    });
    let dots = '';
    for (let j = 0; j < 900; j++) { const i = Math.floor(r() * N), t = (2 * i / N) % 1, off = -80 + r() * 125, k = Math.max(0.2, 1 - Math.abs(off) / 90); dots += `M${xs(i).toFixed(1)},${(by + off - d(t) * k * sc).toFixed(1)}l1.2,0`; }
    h += `<path d="${dots}" stroke="#c8d0dd" stroke-opacity=".22" stroke-width="1.4" fill="none"/>`;
    h += axis(c, R, by, sc, true);
    h += `<line x1="${X0}" x2="${X1}" y1="${by}" y2="${by}" stroke="#7fd1ff" stroke-width="1" stroke-dasharray="3 3" stroke-opacity=".8"/>`;
    h += `<text x="${X1 - 2}" y="${by + 13}" fill="#7fd1ff" font-size="9" text-anchor="end">fin de diástole (QRS)</text>`;
    const xm = xs(Math.round(0.4 * N / 2)), yt = by - A * sc;
    h += `<path d="M${xm},${by - 2}V${yt + 6}" stroke="#ffd166" stroke-width="1.5"/><path d="M${xm - 4},${yt + 7}l4,-6l4,6" fill="#ffd166"/>`;
    return h;
  }

  function draw() {
    const { c, V, R, by, sc } = geo();
    let h = c.kind === 'mm' ? drawMmode(c, V, R, by, sc) : drawSpectral(c, V, R, by, sc);
    h += ecg();
    if (c.live) h += calipers(c, V, by, sc);
    const ex = c.live && c.extra ? c.extra(V) : (c.note || '');
    if (ex) h += `<text x="${X1 - 4}" y="${Y0 + 10}" fill="#ffffff" font-size="10.5" font-weight="700" text-anchor="end" paint-order="stroke" stroke="#0b0d12" stroke-width="3">${ex}</text>`;
    svg.innerHTML = h;
    $('dvTitle').textContent = c.title;
    const ev = window.EcoViews && EcoViews.draw(mode, sub);
    $('dvView').innerHTML = ev ? `<svg viewBox="0 0 360 222" role="img" aria-label="${ev.caption}" style="width:100%;height:auto;display:block;border-radius:10px;background:#0b0d12">${ev.svg}</svg>` : '';
    $('dvCap').textContent = ev ? ev.caption : '';
    const go = GO[mode]; $('dvGo').hidden = !go; $('dvGo').dataset.t = go || '';
    $('dvTxt').innerHTML = (M().txt[sub] || M().txt.ok) + (c.live ? DRAG : '');
  }

  function buildSub() {
    const m = M(), el = $('dvSub');
    el.hidden = !m.sub;
    if (!m.sub) return;
    el.innerHTML = m.sub.map(([k, t]) => `<button type="button" data-s="${k}" aria-pressed="${k === sub}">${t}</button>`).join('');
    el.querySelectorAll('button').forEach(b => b.onclick = () => { sub = b.dataset.s; buildSub(); draw(); });
  }
  function setMode(k, s) {
    mode = k; sub = s || 'ok';
    $('dvSeg').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === k));
    buildSub(); draw();
  }
  const seg = $('dvSeg');
  seg.style.flexWrap = 'wrap';
  seg.innerHTML = Object.entries(MODES).map(([k, m]) => `<button type="button" data-m="${k}" aria-pressed="${k === mode}" style="flex:1 0 18%">${m.tab}</button>`).join('');
  seg.querySelectorAll('button').forEach(b => b.onclick = () => setMode(b.dataset.m));

  // arrastre de los calibres
  const yOf = ev => { const r = svg.getBoundingClientRect(); return (ev.clientY - r.top) * H / r.height; };
  svg.addEventListener('pointerdown', ev => {
    const { c, V, by, sc } = geo();
    if (!c.live || !c.lines.length) return;
    const y = yOf(ev);
    let best = -1, bd = 1e9;
    c.lines.forEach((l, k) => { const dd = Math.abs(by - (l.s || 1) * V[k] * sc - y); if (dd < bd) { bd = dd; best = k; } });
    if (bd > 40) return;
    drag = best; svg.setPointerCapture(ev.pointerId); move(ev); ev.preventDefault();
  });
  const move = ev => {
    if (drag < 0) return;
    const { c, V, by, sc } = geo(), l = c.lines[drag], U = UNIT[c.unit] || UNIT['m/s'];
    let v = (l.s || 1) * (by - yOf(ev)) / sc;
    v = Math.round(v / U.st) * U.st;
    v = Math.min(c.lim || 6, Math.max(U.st * 2, v));
    if (c.order) { if (drag === 0 && v < V[1]) v = V[1]; if (drag === 1 && v > V[0]) v = V[0]; }
    [l.f, l.also].filter(Boolean).forEach(id => { const e = $(id); if (!e) return; e.value = l.vti ? fmt(v * vtiK(c), 1) : fmt(v, U.d); e.dispatchEvent(new Event('input', { bubbles: true })); });
    draw();
  };
  svg.addEventListener('pointermove', move);
  const end = () => { drag = -1; };
  svg.addEventListener('pointerup', end); svg.addEventListener('pointercancel', end);

  const watch = new Set(['eE', 'eEp', 'dFC']);
  Object.values(MODES).forEach(m => [m, ...Object.values(m.subEnv || {})].forEach(c => (c.lines || []).forEach(l => watch.add(l.f))));
  watch.forEach(id => $(id) && $(id).addEventListener('input', () => { if (drag < 0) draw(); }));
  document.querySelectorAll('[data-dv]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault(); const [k, s] = a.dataset.dv.split(':'); tab('tr'); setMode(k, s); window.scrollTo({ top: 0, behavior: 'smooth' });
  }));
  window.dvRedraw = draw;
  setMode('it');
})();
