/* Calculadora Neonatal · BASE ÚNICA DE FÁRMACOS · vasoactivos
   Único lugar donde se definen dosis, topes, indicaciones, diluciones y textos de los vasoactivos.
   Lo usan Infusiones (cálculo, alertas, vademécum y modo Estándar 48 mL), Cardio (alertas del VIS)
   y las pruebas, que verifican que coincida con la pestaña NeoFax.
   Unidades: dosis en la unidad de cada fármaco (mcg/kg/min o U/kg/min); conc de ampolla en mcg/mL (U/mL si base:"U").
   Al cambiar una dosis: actualizar "rev" con la fuente y la fecha, y correr las pruebas. */
window.FARMACOS = window.FARMACOS || {};
window.FARMACOS.vasoactivos = {
 revisado: "2026-11-30",
 drugs: [
 {id:"adrenalina",rev:"Taketomo 18.ª ed. · NeoFax nov. 2024 (la edición 2026 recibida no incluye esta monografía) · algoritmo ACCM 2017 en NeoFax 2026 · protocolo Hospital Fernández 2023. Revisado: 30/11/2026.",name:"Adrenalina",g:"ino",unit:"min",amtU:"mg",range:[0.05,1],step:0.01,ref:0.1,start:0.1,maxC:64,maxTxt:"64 mcg/mL (Taketomo)",
  amp:{txt:"1 mg/mL",c:1000},inter:{c:100,txt:"1 mL de ampolla (1 mg) + 9 mL de SF = 100 mcg/mL"},dil:"SG 5% o SF",titr:[0.05,0.1,0.2,0.3,0.5,0.75,1],
  ind:"Shock con hipotensión refractaria a volumen y dopamina/dobutamina; bajo gasto cardíaco.",
  dosis:"0,05–1 mcg/kg/min en infusión continua (Taketomo y NeoFax: 0,1–1). Shock séptico que no responde a líquidos ni a dopamina: 0,05–0,3 mcg/kg/min (algoritmo ACCM 2017, en NeoFax 2026). Protocolo del Hospital Fernández: hasta 0,3. Dosis bajas con efecto β predominante (inotropía, cronotropía); dosis altas con efecto α (vasoconstricción); por encima de 0,5 se describen vasoconstricción excesiva y aumento de lactato y glucemia.",
  adv:"Taquicardia, arritmias, hiperglucemia, aumento del lactato, isquemia periférica; necrosis por extravasación.",
  mon:"FC, TA (idealmente invasiva), glucemia, lactato, perfusión periférica, diuresis, sitio de infusión.",
  notas:"Concentración máxima 64 mcg/mL (Taketomo); NeoFax recomienda 10 mcg/mL. Preferir acceso central. Extravasación: fentolamina local. Se inactiva en soluciones alcalinas: no mezclar con bicarbonato."},
 {id:"noradrenalina",rev:"NeoFax 2026 (pág. 1728) · Taketomo 18.ª ed. · protocolo Hospital Fernández 2023. Revisado: 30/11/2026.",name:"Noradrenalina",g:"ino",unit:"min",amtU:"mg",range:[0.02,2],step:0.01,ref:0.1,start:0.1,
  amp:{txt:"1 mg/mL (4 mg/4 mL)",c:1000},inter:{c:100,txt:"1 mL de ampolla (1 mg) + 9 mL de SG 5% = 100 mcg/mL"},dil:"SG 5% (de preferencia) o SF",titr:[0.02,0.05,0.1,0.2,0.3,0.5,0.75,1,1.5,2],
  esq:[
   {id:"gral",n:"General / prematuros",start:0.1,max:1,src:"Taketomo · protocolo Hospital Fernández",tit:"Inicio 0,05–0,1 mcg/kg/min y titular según TA (Taketomo, niños: máximo 1–2). En prematuros, protocolo del Hospital Fernández 0,02–0,4 mcg/kg/min. En neonatos la dosis óptima no está establecida."},
   {id:"sep",n:"Shock séptico (EG > 35 semanas)",start:0.2,max:2,src:"NeoFax 2026",tit:"Inicio 0,2–0,5 mcg/kg/min; titular cada 30 min hasta la presión objetivo. Rango habitual 0,2–2 mcg/kg/min; pueden requerirse dosis mayores (máximo individual reportado 7,1)."}],
  ind:"Shock vasodilatado (séptico) con hipotensión diastólica; hipotensión sistémica en HPPN.",
  dosis:"Según indicación (elegila arriba). General / prematuros: 0,05–1 mcg/kg/min (protocolo del Hospital Fernández 0,02–0,4). Shock séptico en EG > 35 semanas (NeoFax 2026): inicio 0,2–0,5, rango habitual 0,2–2 mcg/kg/min, titular cada 30 min.",
  adv:"Vasoconstricción excesiva, isquemia distal y esplácnica, arritmias, necrosis por extravasación.",
  mon:"TA invasiva, FC, perfusión, diuresis, lactato, sitio de infusión.",
  notas:"Vena grande o acceso central; conseguir una vía central lo antes posible (una dilución por vía periférica solo como puente). Diluyente: SG 5 % de preferencia porque la dextrosa reduce la oxidación; el SF también es compatible (NeoFax 2026: SG 5 %, SG 5 % + SF, SF, Ringer lactato). Corregir la hipovolemia antes de empezar. No suspender en forma abrupta: descender de a poco. Extravasación: fentolamina 1–5 mg en 5 mL de SF. No mezclar con bicarbonato."},
 {id:"dobutamina",rev:"NeoFax nov. 2024 · Taketomo 18.ª ed. · protocolo Hospital Fernández 2023. Revisado: 30/11/2026.",name:"Dobutamina",g:"ino",unit:"min",amtU:"mg",range:[2,25],step:0.5,ref:5,start:5,
  amp:{txt:"12,5 mg/mL (250 mg/20 mL)",c:12500},maxC:4000,maxTxt:"4 mg/mL (NeoFax; Taketomo admite 5 mg/mL)",dil:"SG 5% o SF",titr:[2,5,7.5,10,15,20,25],
  ind:"Disfunción miocárdica y bajo gasto con TA conservada.",
  dosis:"2–25 mcg/kg/min (habitual 5–15) en infusión continua (NeoFax). Taketomo y protocolo del Hospital Fernández: 2–20 mcg/kg/min.",
  adv:"Taquicardia, arritmias, hipotensión por vasodilatación periférica (efecto β2).",
  mon:"FC, TA, perfusión, función ventricular por ecocardiografía.",
  notas:"Concentración recomendada 2 mg/mL; máxima 4 mg/mL (NeoFax; Taketomo admite 5 mg/mL). Incompatible con bicarbonato y soluciones alcalinas."},
 {id:"dopamina",rev:"NeoFax nov. 2024 · Taketomo 18.ª ed. · algoritmo ACCM 2017 en NeoFax 2026 · protocolo Hospital Fernández 2023. Revisado: 30/11/2026.",name:"Dopamina",g:"ino",unit:"min",amtU:"mg",range:[2,20],step:0.5,ref:5,start:5,
  amp:{txt:"40 mg/mL (200 mg/5 mL)",c:40000},maxC:3200,maxTxt:"3,2 mg/mL",dil:"SG 5% o SF",titr:[2,5,7.5,10,12.5,15,20],
  ind:"Hipotensión arterial en el recién nacido.",
  dosis:"2–20 mcg/kg/min. Efecto dosis-dependiente: 2–5 dopaminérgico, 5–10 β, >10 α predominante. En muy bajo peso empezar con 2–5. Shock séptico que no responde a líquidos (algoritmo ACCM 2017, en NeoFax 2026): primera línea con menos de 10 mcg/kg/min, con o sin dobutamina; si no responde, pasar a adrenalina 0,05–0,3 mcg/kg/min.",
  adv:"Taquicardia, arritmias, aumento de la resistencia vascular pulmonar, isquemia y necrosis por extravasación, supresión transitoria de TSH y prolactina.",
  mon:"FC, TA, perfusión, diuresis, sitio de infusión.",
  notas:"Concentración máxima 3,2 mg/mL. Extravasación: fentolamina. Incompatible con bicarbonato."},
 {id:"milrinona",rev:"NeoFax 2026 (pág. 1569) · Taketomo 18.ª ed. · protocolo Hospital Fernández 2023. Revisado: 30/11/2026.",name:"Milrinona",g:"ino",unit:"min",amtU:"mg",range:[0.25,1],step:0.05,ref:0.5,start:0.33,
  amp:{txt:"1 mg/mL (10 mg/10 mL)",c:1000},maxC:200,maxTxt:"200 mcg/mL",dil:"SG 5% o SF",titr:[0.25,0.33,0.4,0.5,0.6,0.75,1],
  ind:"Bajo gasto en el postoperatorio cardíaco; disfunción ventricular; adyuvante en HPPN refractaria.",
  dosis:"Mantenimiento 0,3–0,75 mcg/kg/min (NeoFax 2026; Taketomo y protocolo 0,25–0,75). Carga opcional (NeoFax 2026): 50 mcg/kg en 15 min o 75 mcg/kg en 60 min, seguida de la infusión; en < 30 semanas de EG pasar la carga en 3 h. Muchos protocolos, incluido el del Hospital Fernández, la evitan por riesgo de hipotensión (sobre todo con disfunción renal): la presión suele caer un 5–9 % tras la carga. En HPPN refractaria se usaron 0,33–0,99 mcg/kg/min. Datos mayormente de lactantes y niños tras cirugía cardíaca.",
  adv:"Hipotensión, taquicardia, arritmias (incluida TV no sostenida), trombocitopenia, hipopotasemia, aumento de enzimas hepáticas.",
  mon:"TA, FC y ECG continuos; plaquetas, potasio, líquidos y electrolitos, función renal, sitio de infusión.",
  notas:"Eliminación renal: reducir dosis en insuficiencia renal. Vida media prolongada en prematuros. Asegurar volemia antes de empezar. Aportar potasio antes y durante la infusión. Concentración de mantenimiento 200 mcg/mL. Incompatible en Y con furosemida, imipenem y procainamida (NeoFax 2026). En prematuros < 30 semanas no previno el bajo flujo sistémico y aumentó la taquicardia (FC ≥ 160 en el 67 %)."},
 {id:"vasopresina",rev:"NeoFax 2026 (pág. 2418) · Taketomo 18.ª ed. (págs. 1457–1458) · Vademécum Neonatal 2019 · protocolo Hospital Fernández 2023. Revisado: 30/11/2026.",name:"Vasopresina",g:"ino",unit:"min",base:"U",amtU:"U",range:[0.0001,0.02],step:0.00001,ref:0.00017,start:0.00017,dp:5,
  amp:{txt:"20 U/mL",c:20},dil:"SF o SG 5%",titr:[0.0001,0.00017,0.00034,0.0005,0.0007,0.001,0.0014,0.002,0.005,0.01,0.02],
  inter:{c:2,txt:"1 mL de ampolla (20 U) + 9 mL de SG 5 % = 2 U/mL (Dilución 1 del protocolo)"},
  esq:[
   {id:"hipo",n:"Hipotensión",start:0.00017,max:0.0007,tit:"Inicio 0,17 mU/kg/min (10,2 mU/kg/h). Subir 0,17 mU/kg/min cada 20 min hasta un máximo de 0,7 mU/kg/min (42 mU/kg/h)."},
   {id:"hppn",n:"HPPN refractaria (adyuvante del óxido nítrico)",start:0.0001,max:0.0014,tit:"Inicio 0,1 mU/kg/min (6 mU/kg/h). Subir 0,1 mU/kg/min cada 1 h según respuesta, hasta un máximo de 1,4 mU/kg/min (84 mU/kg/h). Hiponatremia en hasta el 68 % de los pacientes."},
   {id:"cx",n:"Poscirugía cardíaca con bypass",start:0.0003,max:0.0012,tit:"Inicio 0,3 mU/kg/min (18 mU/kg/h). En los estudios se usaron 0,08–1,2 mU/kg/min (4,8–72 mU/kg/h)."},
   {id:"shock",n:"Shock vasodilatado refractario",start:0.001,max:0.02,tit:"Inicio 1–2 mU/kg/min (60–120 mU/kg/h). Ajustar según respuesta, hasta un máximo de 20 mU/kg/min (1200 mU/kg/h). Rango excepcional: el máximo que publica NeoFax cita un estudio de dosis bajas, por lo que es un dato de evidencia muy débil."}],
  ind:"Hipotensión refractaria a catecolaminas, HPPN refractaria al óxido nítrico, poscirugía cardíaca con bypass y shock vasodilatado refractario. La dosis cambia según la indicación: elegila arriba.",
  dosis:"Según indicación (NeoFax 2026), en U/kg/min: hipotensión 0,00017–0,0007 (0,17–0,7 mU/kg/min); HPPN refractaria 0,0001–0,0014 (0,1–1,4 mU/kg/min); poscirugía cardíaca con bypass 0,00008–0,0012 (0,08–1,2 mU/kg/min), inicio 0,0003; shock vasodilatado refractario: inicio 0,001–0,002 y máximo 0,02 (1–20 mU/kg/min). Taketomo (18.ª ed.): neonatos 0,00017–0,01 U/kg/min; lactantes poscirugía cardíaca 0,0003–0,002 U/kg/min. Vademécum Neonatal 2019 (Travaglianti): 0,0001–0,02 U/kg/min. Guías australianas (ANMF) y de Leeds para hipotensión: máximo 0,002 U/kg/min. No suspender en forma abrupta: descender en 24–48 h.",
  adv:"Hiponatremia por retención de agua (hasta el 68 % en HPPN), oliguria, vasoconstricción excesiva con isquemia periférica, mesentérica o coronaria, bradicardia o taquiarritmias, caída del gasto cardíaco, hipertensión, trombocitopenia, necrosis por extravasación.",
  mon:"TA invasiva, FC, natremia frecuente (también después de suspender), osmolaridad sérica y urinaria, densidad urinaria, diuresis y balance hídrico, perfusión periférica, lactato, plaquetas, sitio de infusión.",
  notas:"Dosis en UNIDADES por kg por minuto (U/kg/min). Cuidado con las miliunidades: 0,0005 U/kg/min = 0,5 mU/kg/min. Concentración de administración: 0,1 o 1 U/mL; NeoFax acepta concentraciones estándar de 0,01 a 1 U/mL. Administrar por vía central. Dilución intermedia: 2 U/mL (Dilución 1 del protocolo del Hospital Fernández, la misma en todos los modos). Solución diluida: descartar a las 18 h a temperatura ambiente o a las 24 h en heladera. Vida media de 10 min o menos (adultos; 10–35 min según Taketomo): el efecto de un cambio se ve en minutos. Suele permitir descender otras catecolaminas. En diabetes insípida la dosis es otra y va POR HORA: 0,5–10 mU/kg/h (0,0005–0,01 U/kg/h, Taketomo); no usar esta calculadora para esa indicación. Incompatibles en Y según el Vademécum: anfotericina B (convencional y complejo lipídico), diazepam, diazóxido, fenitoína e indometacina. Medicamento de alto riesgo: doble chequeo."}
 ],
 // Modo «Estándar 48 mL»: protocolo del Hospital J. A. Fernández (Román Ortega, 2023)
 std: {
  adrenalina:{amps:[{p:"1 mg/mL",c:1000,ml:3}],eq:0.1,rng:[0.05,0.3],via:"Preferir acceso central. Más estable en dextrosa.",max:"Hasta 0,3 mcg/kg/min en el protocolo: por encima de 0,5 se describen vasoconstricción excesiva y aumento de lactato y glucemia."},
  noradrenalina:{amps:[{p:"1 mg/mL (4 mL)",c:1000,ml:3}],eq:0.1,rng:[0.02,0.4],via:"Acceso venoso central (el protocolo la indica solo por vía central). SG 5 % de preferencia; el SF también es compatible según NeoFax 2026.",max:"Rango del protocolo 0,02–0,4 mcg/kg/min (prematuros). En shock séptico con EG > 35 semanas NeoFax 2026 usa 0,2–2: elegí esa indicación fuera del modo Estándar."},
  dopamina:{amps:[{p:"200 mg/5 mL (40 mg/mL)",c:40000,ml:2},{p:"100 mg/5 mL (20 mg/mL)",c:20000,ml:4}],eq:3,rng:[2,20],via:"Preferir acceso central.",max:"En muy bajo peso empezar con 2–5 mcg/kg/min y titular."},
  dobutamina:{amps:[{p:"250 mg/20 mL (12,5 mg/mL)",c:12500,ml:12},{p:"14 mg/mL",c:14000,ml:10}],eq:5,rng:[2,20],via:"Admite vía periférica o central.",max:"Rango del protocolo 2–20 mcg/kg/min."},
  milrinona:{amps:[{p:"10 mg/10 mL (1 mg/mL)",c:1000,ml:7}],eq:0.25,rng:[0.25,0.75],via:"Preferir acceso central.",max:"Protocolo: sin dosis de carga (riesgo de hipotensión). NeoFax 2026 la describe como opcional: 50 mcg/kg en 15 min o 75 mcg/kg en 60 min (3 h en < 30 semanas)."},
  vasopresina:{amps:[{p:"20 U/mL",c:20,ml:2.5,pre:{c:2,txt:"Dilución 1: 1 mL de ampolla + 9 mL de SG 5 % = 2 U/mL (2000 mU/mL)",name:"Dilución 1"}}],eq:0.00017,rng:[0.00017,0.01],via:"Acceso venoso central.",max:"Rangos del protocolo: hipotensión 0,17–0,67 mU/kg/min · HTPP 0,1–1,2 mU/kg/min · shock vasodilatado refractario 0,17–10 mU/kg/min. Empezar por el extremo inferior."}
 },
 // Umbrales de las alertas del VIS en Cardio (U/kg/min)
 vis: { vasopresina: { alta: 0.002, max: 0.02 } }
};
