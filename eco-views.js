// Esquemas de las vistas ecocardiográficas con el cursor y la muestra donde se mide cada trazado.
// Dibujos propios y simplificados (convención: ápex del sector arriba, VI a la derecha en apical).
window.EcoViews = (function () {
  const AX = 180, AY = 6, RAD = 212, ANG = 42 * Math.PI / 180;
  const WALL = '#8d96a8', CAV = '#06080c', TXT = '#cfd6e2';
  const sx = Math.sin(ANG) * RAD, sy = Math.cos(ANG) * RAD;
  const SECTOR = `M${AX},${AY}L${(AX - sx).toFixed(1)},${(AY + sy).toFixed(1)}A${RAD},${RAD} 0 0 0 ${(AX + sx).toFixed(1)},${(AY + sy).toFixed(1)}Z`;

  const defs = `<defs>
    <clipPath id="evClip"><path d="${SECTOR}"/></clipPath>
    <linearGradient id="evMos" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3b82f6"/><stop offset=".35" stop-color="#22d3ee"/><stop offset=".55" stop-color="#facc15"/><stop offset=".8" stop-color="#4ade80"/><stop offset="1" stop-color="#ef4444"/></linearGradient>
    <radialGradient id="evTis" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#2a303b"/><stop offset="1" stop-color="#151920"/></radialGradient>
  </defs>`;

  // cavidad con pared: elipse (cx, cy, rx, ry, rot) o trayecto (d, ancho)
  const ell = (cx, cy, rx, ry, rot = 0) => ({ e: [cx, cy, rx, ry, rot] });
  const tube = (d, w) => ({ d, w });
  function chambers(list) {
    let walls = '', cav = '';
    list.forEach(c => {
      if (c.e) {
        const [cx, cy, rx, ry, rot] = c.e, tr = rot ? ` transform="rotate(${rot} ${cx} ${cy})"` : '';
        walls += `<ellipse cx="${cx}" cy="${cy}" rx="${rx + 6}" ry="${ry + 6}" fill="${WALL}"${tr}/>`;
        cav += `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${CAV}"${tr}/>`;
      } else {
        walls += `<path d="${c.d}" stroke="${WALL}" stroke-width="${c.w + 12}" fill="none" stroke-linecap="round"/>`;
        cav += `<path d="${c.d}" stroke="${CAV}" stroke-width="${c.w}" fill="none" stroke-linecap="round"/>`;
      }
    });
    return walls + cav;
  }
  const lab = (x, y, t) => `<text x="${x}" y="${y}" fill="${TXT}" font-size="10" font-weight="700" text-anchor="middle" opacity=".85">${t}</text>`;
  const leaf = pts => pts.map(([a, b, c, d]) => `<path d="M${a},${b}L${c},${d}" stroke="#e5e9f0" stroke-width="2.2" stroke-linecap="round"/>`).join('');

  // ---- vistas ----
  const A4C = {
    name: 'Apical 4 cámaras',
    body: () => chambers([ell(148, 88, 25, 48, -6), ell(214, 80, 30, 58, 4), ell(146, 167, 27, 25), ell(214, 168, 29, 23),
      tube('M200,196L206,184', 6), tube('M232,197L226,185', 6)])
      + leaf([[124, 137, 134, 123], [170, 137, 160, 124], [187, 141, 199, 128], [242, 141, 229, 128]])
      + lab(148, 92, 'VD') + lab(214, 84, 'VI') + lab(146, 171, 'AD') + lab(214, 172, 'AI'),
    pts: { tvTip: [147, 128], raJet: [144, 160], mvTip: [214, 128], mvLat: [244, 141], tvLat: [122, 138], pv: [205, 186], la: [214, 168] }
  };
  const A5C = {
    name: 'Apical 5 cámaras',
    body: () => chambers([ell(148, 86, 24, 46, -6), ell(212, 78, 30, 56, 4), ell(140, 170, 24, 22), ell(222, 172, 24, 20), tube('M198,128L182,162', 18)])
      + leaf([[124, 134, 133, 121], [168, 134, 159, 122], [175, 160, 185, 156], [190, 166, 181, 164]])
      + lab(148, 90, 'VD') + lab(214, 82, 'VI') + lab(140, 174, 'AD') + lab(222, 176, 'AI') + lab(173, 183, 'Ao'),
    pts: { lvot: [191, 142] }
  };
  const PLAX = {
    name: 'Paraesternal eje largo',
    // reducido y bajado para que entre en el sector
    body: () => '<g transform="translate(18,26) scale(.9)">' + chambers([ell(178, 58, 82, 14), ell(146, 112, 70, 24), ell(262, 104, 44, 13), ell(262, 156, 32, 22)])
      + `<rect x="204" y="70" width="11" height="26" fill="${CAV}"/>`
      + leaf([[218, 96, 230, 100], [218, 113, 230, 108]])
      + lab(178, 62, 'VD') + lab(140, 116, 'VI') + lab(268, 108, 'Ao') + lab(262, 160, 'AI') + lab(194, 86, 'CIV') + '</g>',
    pts: { vsd: [206, 100] }
  };
  const PSAX = {
    name: 'Paraesternal eje corto (grandes vasos)',
    // dibujado desplazado (−30, +8) para que la arteria pulmonar quede dentro del sector
    body: () => '<g transform="translate(-30,8)">' + chambers([ell(128, 152, 26, 22), ell(186, 162, 28, 18), tube('M104,122Q118,60 196,58Q246,58 258,96L264,150', 24), ell(184, 112, 22, 22)])
      + `<path d="M184,112L184,92M184,112L201,123M184,112L167,123" stroke="#e5e9f0" stroke-width="1.6"/>`
      + leaf([[248, 96, 257, 103], [270, 96, 262, 103]])
      + lab(128, 156, 'AD') + lab(186, 168, 'AI') + lab(130, 92, 'TSVD') + lab(282, 140, 'AP') + lab(184, 148, 'Ao') + '</g>',
    pts: { pvalve: [229, 108], rvot: [224, 96], pjet: [229, 108] }
  };
  const DUCT = {
    name: 'Vista ductal (paraesternal alta)',
    body: () => chambers([tube('M150,196Q152,140 170,96', 26), tube('M240,30Q238,120 246,206', 22), tube('M172,92Q200,74 232,80', 10), tube('M168,110Q140,118 120,140', 12)])
      + lab(150, 186, 'AP') + lab(262, 150, 'Ao desc.') + lab(204, 68, 'ductus') + lab(116, 156, 'RPI'),
    pts: { dpa: [180, 88], duct: [205, 77] }
  };

  // ---- elementos del cursor ----
  const toward = ([x, y]) => { const dx = x - AX, dy = y - AY, L = Math.hypot(dx, dy); return [dx / L, dy / L]; };
  function cursor(p, kind) {
    const [ux, uy] = toward(p), ex = AX + ux * 230, ey = AY + uy * 230;
    let h = `<path d="M${AX},${AY}L${ex.toFixed(1)},${ey.toFixed(1)}" stroke="#f8fafc" stroke-width="${kind === 'mm' ? 1.6 : 1.2}" ${kind === 'mm' ? '' : 'stroke-dasharray="4 3"'} opacity=".9"/>`;
    const [x, y] = p, nx = -uy, ny = ux;
    if (kind === 'pw' || kind === 'tdi') {
      // volumen de muestra: dos marcas perpendiculares al cursor
      [-5, 5].forEach(o => { const cx = x + ux * o, cy = y + uy * o; h += `<path d="M${(cx - nx * 7).toFixed(1)},${(cy - ny * 7).toFixed(1)}L${(cx + nx * 7).toFixed(1)},${(cy + ny * 7).toFixed(1)}" stroke="#ffd166" stroke-width="2.4"/>`; });
    } else if (kind === 'cw') {
      h += `<path d="M${x},${y - 6}l5,6l-5,6l-5,-6Z" fill="#ffd166"/>`;
    } else if (kind === 'mm') {
      h += `<circle cx="${x}" cy="${y}" r="5" fill="none" stroke="#ffd166" stroke-width="2"/>`;
    }
    return h;
  }
  const jet = (d, op = 0.85) => `<path d="${d}" fill="url(#evMos)" opacity="${op}"/>`;
  const red = d => `<path d="${d}" fill="#ef4444" opacity=".75"/>`;
  const blue = d => `<path d="${d}" fill="#3b82f6" opacity=".7"/>`;

  // qué vista y qué cursor corresponde a cada trazado
  const SPEC = {
    'it:ok': [A4C, 'cw', 'raJet', 'Doppler continuo a través de la tricúspide, alineado con el jet de IT', v => jet('M147,130Q128,150 136,178Q146,186 156,176Q162,150 147,130Z')],
    'it:bad': [A4C, 'cw', 'raJet', 'Cursor oblicuo al jet: la envolvente queda incompleta', v => jet('M147,130Q128,150 136,178Q146,186 156,176Q162,150 147,130Z', 0.45), 'oblique'],
    'civ:ok': [PLAX, 'cw', 'vsd', 'Doppler continuo alineado con el chorro de la CIV', () => '<g transform="translate(18,26) scale(.9)">' + jet('M210,92Q200,74 190,60Q204,56 214,64Q216,78 210,92Z') + '</g>'],
    'da:ok': [DUCT, 'pw', 'dpa', 'Doppler pulsado en el extremo pulmonar del ductus', () => red('M232,80Q204,72 178,86Q182,94 186,92Q206,84 232,86Z')],
    'da:bi': [DUCT, 'pw', 'dpa', 'Misma posición: el color alterna rojo y azul en el ciclo', () => red('M232,80Q214,74 204,78Q206,84 232,86Z') + blue('M178,86Q190,80 202,79Q202,86 186,92Z')],
    'da:rl': [DUCT, 'pw', 'dpa', 'Misma posición: flujo azul del AP hacia la aorta', () => blue('M232,80Q204,72 178,86Q182,94 186,92Q206,84 232,86Z')],
    'ip:ok': [PSAX, 'cw', 'pjet', 'Doppler continuo a través de la válvula pulmonar, alineado con el jet de IP', () => jet('M229,108Q222,90 208,72Q216,66 224,70Q236,88 229,108Z')],
    'mi:ok': [A4C, 'pw', 'mvTip', 'Doppler pulsado en la punta de las valvas mitrales', () => red('M200,140Q214,124 228,140Q214,150 200,140Z')],
    'mi:ra': 'mi:ok', 'mi:rs': 'mi:ok',
    'tdi:ok': [A4C, 'tdi', 'mvLat', 'Doppler tisular en el anillo mitral lateral'],
    'tdi:vd': [A4C, 'tdi', 'tvLat', 'Doppler tisular en el anillo tricuspídeo lateral'],
    'tap:ok': [A4C, 'mm', 'tvLat', 'Modo M atravesando el anillo tricuspídeo lateral'],
    'tap:map': [A4C, 'mm', 'mvLat', 'Modo M atravesando el anillo mitral lateral'],
    'vp:ok': [A4C, 'pw', 'pv', 'Doppler pulsado 1–2 cm dentro de la vena pulmonar', () => red('M201,194L208,182L212,184L205,196Z')],
    'vp:ob': [A4C, 'pw', 'pv', 'Misma posición: color turbulento por la obstrucción', () => jet('M199,196L208,180L214,183L205,198Z')],
    'vti:ok': [A5C, 'pw', 'lvot', 'Doppler pulsado en el tracto de salida del VI, por debajo de la válvula aórtica', () => blue('M198,128L188,146L182,143L192,125Z')],
    'vti:pu': [PSAX, 'pw', 'rvot', 'Doppler pulsado en el tracto de salida del VD, antes de la válvula pulmonar', () => blue('M212,72Q222,78 226,92L220,94Q216,82 208,77Z')]
  };

  function draw(mode, sub) {
    let s = SPEC[mode + ':' + sub] || SPEC[mode + ':ok'];
    if (typeof s === 'string') s = SPEC[s];
    if (!s) return '';
    const [V, kind, pt, caption, color, flag] = s;
    let p = V.pts[pt];
    // envolvente incompleta: el cursor se desvía del jet
    if (flag === 'oblique') p = [p[0] + 26, p[1] - 4];
    const kindTxt = { cw: 'Doppler continuo', pw: 'Doppler pulsado', tdi: 'Doppler tisular', mm: 'Modo M' }[kind];
    let h = defs + `<path d="${SECTOR}" fill="url(#evTis)"/>`;
    h += `<g clip-path="url(#evClip)">${V.body()}${color ? color() : ''}${cursor(p, kind)}</g>`;
    h += `<path d="${SECTOR}" fill="none" stroke="#3a4150"/>`;
    h += `<text x="8" y="16" fill="#ffffff" font-size="11" font-weight="700">${V.name}</text>`;
    h += `<text x="8" y="30" fill="#ffd166" font-size="10" font-weight="600">${kindTxt}</text>`;
    return { svg: h, caption };
  }
  return { draw };
})();
