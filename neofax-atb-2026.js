/* NeoFax 2026 (Merative) · antimicrobianos para la vista «Comparar» de Antimicrobianos.
   Resumen propio de las dosis neonatales estructuradas; verificar siempre en la página indicada.
   Esquema igual al de taketomo.js: s = [{t, k:'sep'|'men' (o v: expresión para la fila Garrahan), by:'EG'|'EPM'|'EPN',
   b:[[semMin, semMax(excl), díasMin, díasMax(incl), 'dosis c/intervalo'], ...]}]. dif = diferencia con Garrahan 2026.
   No reemplaza a la tabla Garrahan, que es la fuente principal de la app. Revisado: 30/11/2026. */
window.NFX_ATB = {
 ampicilina: { n: 'Ampicilina', pag: 196, s: [
   { t: 'Sepsis precoz (empírica)', k: 'sep', by: 'EG', b: [[0, 35, 0, 7, '50 c/12'], [0, 35, 8, 28, '75 c/12'], [35, 99, 0, 28, '50 c/8']] },
   { t: 'Meningitis (SGB)', k: 'men', by: 'EPN', b: [[0, 99, 0, 7, '100 c/8'], [0, 99, 8, 999, '75 c/6']] }],
   dif: 'Meningitis en la primera semana: Garrahan 100 mg/kg c/12 h (200 mg/kg/día); NeoFax 100 mg/kg c/8 h (300 mg/kg/día).' },
 genta: { n: 'Gentamicina', pag: 999, s: [
   { t: 'Dosis habitual (intervalo prolongado)', k: 'sep', by: 'EPM', b: [[0, 30, 0, 7, '5 c/48'], [0, 30, 8, 28, '4 c/36'], [0, 30, 29, 999, '4 c/24'], [30, 35, 0, 7, '4,5 c/36'], [30, 35, 8, 999, '4 c/24'], [35, 99, 0, 999, '4 c/24']] }],
   dif: 'Estrategia distinta: Garrahan usa 2,5–4 mg/kg c/12–24 h; NeoFax 4–5 mg/kg con intervalo prolongado (c/24–48 h) según EPM. Ambas se ajustan con dosajes.' },
 amikacina: { n: 'Amikacina', pag: 108, s: [
   { t: 'Por EPM y días de vida', k: 'sep', by: 'EPM', b: [[0, 30, 0, 7, '14 c/48'], [0, 30, 8, 28, '12 c/36'], [0, 30, 29, 999, '12 c/24'], [30, 35, 0, 7, '12 c/36'], [30, 35, 8, 999, '12 c/24'], [35, 99, 0, 999, '12 c/24']] }],
   dif: 'Estrategia distinta: Garrahan 7,5–10 mg/kg c/12–24 h; NeoFax 12–20 mg/kg c/20–48 h (por peso o por EPM). Con > 2000 g en la primera semana, Garrahan da ≈ 20 mg/kg/día y NeoFax ≈ 10–12.' },
 vanco: { n: 'Vancomicina', pag: 2390, s: [
   { t: 'Dosis habitual (10–15 mg/kg)', k: 'sep', by: 'EPM', b: [[0, 30, 0, 14, '10-15 c/18'], [0, 30, 15, 999, '10-15 c/12'], [30, 37, 0, 14, '10-15 c/12'], [30, 37, 15, 999, '10-15 c/8'], [37, 45, 0, 7, '10-15 c/12'], [37, 45, 8, 999, '10-15 c/8'], [45, 99, 0, 999, '10-15 c/6']] }],
   dif: 'Con < 1200 g Garrahan usa c/24 h; NeoFax c/18 h (≤ 29 sem de EPM). Ambas se ajustan por dosaje (valle o AUC).' },
 cefotaxima: { n: 'Cefotaxima', pag: 546, s: [
   { t: 'Sepsis', k: 'sep', by: 'EG', b: [[0, 99, 0, 6, '50 c/12'], [0, 32, 7, 999, '50 c/8'], [32, 99, 7, 999, '50 c/6']] },
   { t: 'Meningitis (100–150 mg/kg/día; luego 150–200)', k: 'men', by: 'EPN', b: [[0, 99, 0, 7, '50-75 c/12 ó 33-50 c/8'], [0, 99, 8, 999, '37,5-50 c/6 ó 50-67 c/8']] }],
   dif: 'Meningitis: Garrahan da 200 mg/kg/día la primera semana y 300 después; NeoFax 100–150 y luego 150–200 mg/kg/día.' },
 ceftazidima: { n: 'Ceftazidima', pag: 565, s: [
   { t: 'Dosis habitual (30 mg/kg)', k: 'sep', by: 'EPM', b: [[0, 30, 0, 28, '30 c/12'], [0, 30, 29, 999, '30 c/8'], [30, 37, 0, 14, '30 c/12'], [30, 37, 15, 999, '30 c/8'], [37, 45, 0, 7, '30 c/12'], [37, 45, 8, 999, '30 c/8'], [45, 99, 0, 999, '30 c/8']] }],
   dif: 'Garrahan usa 50 mg/kg por dosis; NeoFax 30 mg/kg como dosis habitual (50 mg/kg c/8 h en el lactante febril y en meningitis).' },
 meropenem: { n: 'Meropenem', pag: 1484, s: [
   { t: 'Infecciones no meníngeas', k: 'sep', by: 'EG', b: [[0, 32, 0, 13, '20 c/12'], [0, 32, 14, 999, '20 c/8'], [32, 99, 0, 13, '20 c/8'], [32, 99, 14, 999, '30 c/8']] },
   { t: 'Meningitis', k: 'men', by: 'EG', b: [[0, 32, 0, 13, '40 c/12'], [0, 32, 14, 999, '40 c/8'], [32, 99, 0, 999, '40 c/8']] }] },
 aciclovir: { n: 'Aciclovir', pag: 50, s: [
   { t: 'Herpes simplex', v: 'herpes', by: 'EPM', b: [[0, 30, 0, 999, '20 c/8-12'], [30, 99, 0, 999, '20 c/8']] },
   { t: 'Varicela-zóster', v: '^varicela$', by: 'EPN', b: [[0, 99, 0, 999, '10-15 c/8']] }],
   dif: 'Coincide en herpes (c/8 h; NeoFax acepta c/8–12 h en < 30 sem de EPM). Por prospecto: c/12 h si la EPM es < 34 sem.' },
 fluco: { n: 'Fluconazol', pag: 924, s: [
   { t: 'Candidiasis invasiva (carga 12–25 mg/kg)', k: 'sep', by: 'EG', b: [[0, 30, 0, 14, '6-12 c/48'], [0, 30, 15, 999, '6-12 c/24'], [30, 99, 0, 7, '6-12 c/48'], [30, 99, 8, 999, '6-12 c/24']] }],
   dif: 'En la primera semana (o las dos primeras si la EG ≤ 29 sem) NeoFax usa c/48 h; Garrahan c/24 h desde 1200 g.' },
 pipetazo: { n: 'Piperacilina-tazobactam', pag: 1933, s: [
   { t: 'Dosis habitual', k: 'sep', by: 'EPM', b: [[0, 30, 0, 28, '100 c/12'], [0, 30, 29, 999, '100 c/8'], [30, 37, 0, 14, '100 c/12'], [30, 37, 15, 999, '100 c/8'], [37, 45, 0, 7, '100 c/12'], [37, 45, 8, 999, '100 c/8'], [45, 99, 0, 999, '100 c/8']] }] },
 clinda: { n: 'Clindamicina', pag: 684, s: [
   { t: 'Dosis habitual', k: 'sep', by: 'EG', b: [[32, 37, 0, 999, '7 c/8'], [37, 99, 0, 999, '9 c/8']] }],
   dif: 'Garrahan usa 5–7,5 mg/kg; NeoFax 7 mg/kg (32–36 sem) y 9 mg/kg (término) c/8 h. NeoFax no da dosis para < 32 sem.' },
 metro: { n: 'Metronidazol', pag: 1531, s: [
   { t: 'Infecciones por anaerobios (carga 15 mg/kg)', k: 'sep', by: 'EPM', b: [[24, 26, 0, 999, '7,5 c/24'], [26, 28, 0, 999, '10 c/24'], [28, 34, 0, 999, '7,5 c/12'], [34, 41, 0, 999, '7,5 c/8'], [41, 99, 0, 999, '7,5 c/6']] }],
   dif: 'Con < 1200 g Garrahan usa c/48 h el primer mes; NeoFax c/24 h entre 24 y 27 sem de EPM.' },
 peni: { n: 'Penicilina G', pag: 1876, u: 'U', s: [
   { t: 'Bacteriemia por SGB', k: 'sep', by: 'EPN', b: [[0, 99, 0, 7, '50000 c/12'], [0, 99, 8, 999, '50000 c/8']] },
   { t: 'Meningitis por SGB', k: 'men', by: 'EPN', b: [[0, 99, 0, 7, '150000 c/8'], [0, 99, 8, 999, '125000 c/6']] }] },
 ceftriaxona: { n: 'Ceftriaxona', pag: 604, s: [],
   dif: 'NeoFax (KIDs List): precaución en menores de 3 semanas por riesgo de kernícterus; en sepsis solo ante falta de cefotaxima (≥ 28 sem y ≥ 15 días: 50 mg/kg c/12 h). Coincide con la advertencia de Garrahan.' },
 anfob: { n: 'Anfotericina B', pag: 174, s: [
   { t: 'Infección fúngica', k: 'sep', by: 'EPN', b: [[0, 99, 0, 999, '1 c/24']] }] }
};
