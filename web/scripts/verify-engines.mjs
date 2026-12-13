import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { GLOSARIO, entradas, siglasEnTexto } from '../src/data/glosario.ts';
import {
  ALTO,
  ANCHO,
  barrasSofa,
  cepilloGlicocalix,
  curvaConcentracion,
  curvaDosisRespuesta,
  curvaPresionVolumen,
  curvaSobrevida,
  ecgDerivacionII,
  grillaMonitor,
  ondaArterial,
  pletismografia,
  presionViaAerea,
  redCapilar,
} from '../src/engines/heroPaths.ts';
import { calcDualAliIfc, M03_PRESETS, simulateM03 } from '../src/engines/m03Engine.ts';
import { M05_PRESETS, simulateM05 } from '../src/engines/m05Engine.ts';
import { construirGuyton, crearEscalas, flujoRetornoVenoso } from '../src/engines/m05Guyton.ts';
import { M15_PRESETS, pesoPredicho, simulateM15 } from '../src/engines/m15Engine.ts';
import { M14_PRESETS, simulateM14 } from '../src/engines/m14Engine.ts';
import { RECAPT_AR, simulateM16 } from '../src/engines/m16Engine.ts';
import {
  M17_PRESETS,
  faseNutricional,
  nivelHipoglucemia,
  simulateM17,
  transicionSubcutanea,
} from '../src/engines/m17Engine.ts';
import {
  M18_PRESETS,
  calcularQsofa,
  calcularQsofaP,
  simulateM18,
} from '../src/engines/m18Engine.ts';
import {
  M19_PRESETS,
  SOBREVIDA_ENGOREN,
  clasificarSubtipo,
  simulateM19,
} from '../src/engines/m19Engine.ts';
import {
  M20_PRESETS,
  cargaDeAlertas,
  clasificarUrgencia,
  mortalidadAparente,
  simulateM20,
} from '../src/engines/m20Engine.ts';
import { M09_PRESETS, simulateM09 } from '../src/engines/m09Engine.ts';

// ---- M03 Verification ----
const aliA = calcDualAliIfc(180, 'mg/L', 20, 'g/L');
const aliB = calcDualAliIfc(18, 'mg/dL', 2.0, 'g/dL');
assert.equal(aliA.aliDirecto, 9.0, 'M03 ALI directo 180 mg/L / 20 g/L debe ser 9.0');
assert.equal(aliA.ifcPalacios, 90.0, 'M03 IFC Palacios debe ser 90.0');
assert.equal(aliB.aliDirecto, 9.0, 'M03 equivalencia mg/dL + g/dL debe dar 9.0');
assert.equal(aliB.ifcPalacios, 90.0, 'M03 equivalencia Palacios debe dar 90.0');

const outSano = simulateM03(M03_PRESETS[0].inputs);
assert.ok(outSano.igc > 0.94, `M03 sano I_gc > 0.94 (got ${outSano.igc})`);
assert.ok(outSano.sigma > 0.78, `M03 sano sigma > 0.78 (got ${outSano.sigma})`);

const outShock = simulateM03(M03_PRESETS[2].inputs);
assert.ok(outShock.igc < 0.35, `M03 shock I_gc < 0.35 (got ${outShock.igc})`);
assert.ok(outShock.tera > 13, `M03 shock TERA > 13%/h (got ${outShock.tera})`);

// ---- M05 Verification ----
const m05Bit = simulateM05({
  pas: 108,
  pad: 44,
  fc: 120,
  pvc: 8,
  pesoKg: 75,
  formulacion: 'bitartrato_mono',
  dosisNa: 0.48,
  ppv: 14,
  svv: 12,
  crt: 4.1,
  htaCronica: false,
  piaAlta: false,
  disfuncionVd: false,
  vexusCongestion: false,
  sinusalVmVt8: true,
});
assert.ok(Math.abs(m05Bit.naBaseEq - 0.24) < 1e-6, 'M05 conversion bitartrato->base 0.48 debe dar 0.24');
assert.ok(Math.abs(m05Bit.pam - 65.333) < 0.05, `M05 PAM debe ser ~65.33 (got ${m05Bit.pam})`);
assert.equal(m05Bit.pp, 64, 'M05 PP debe ser 64');
assert.ok(Math.abs(m05Bit.dsi - 2.727) < 0.01, `M05 DSI debe ser ~2.73 (got ${m05Bit.dsi})`);
assert.ok(m05Bit.vneri !== null && Math.abs(m05Bit.vneri - 44 / (0.48 * 120)) < 1e-4, 'M05 VNERi debe coincidir');
assert.equal(m05Bit.vneriBand, 'critica', 'M05 VNERi 0.76 debe caer en banda critica (<2.6)');

const m05Base = simulateM05({
  pas: 108,
  pad: 44,
  fc: 120,
  pvc: 8,
  pesoKg: 75,
  formulacion: 'base',
  dosisNa: 0.24,
  ppv: 14,
  svv: 12,
  crt: 4.1,
  htaCronica: false,
  piaAlta: false,
  disfuncionVd: false,
  vexusCongestion: false,
  sinusalVmVt8: true,
});
assert.ok(
  m05Bit.vneri !== null && m05Base.vneri !== null && Math.abs(m05Bit.vneri - m05Base.vneri) < 1e-6,
  'M05 VNERi debe ser identico entre 0.48 bitartrato y 0.24 base'
);

const m05Pia = simulateM05({
  pas: 100,
  pad: 48,
  fc: 110,
  pvc: 14,
  pesoKg: 75,
  formulacion: 'base',
  dosisNa: 0.2,
  ppv: 18,
  svv: 15,
  crt: 3.5,
  htaCronica: false,
  piaAlta: true,
  disfuncionVd: false,
  vexusCongestion: false,
  sinusalVmVt8: true,
});
assert.equal(m05Pia.ppvValida, false, 'PIA >= 12 debe invalidar PPV');
assert.equal(m05Pia.plrConfiable, false, 'PIA >= 12 debe marcar PLR no confiable (AUROC 0.71)');

// ---- M09 Verification ----
const baseArc = {
  farmaco: 'piperacilina',
  modalidad: 'continua_24h',
  conCarga: true,
  dosisCargaMg: 4000,
  dosisDiariaMg: 18000,
  pesoKg: 80,
  uClcrMlMin: 175,
  sepsisVdExp: true,
  ckrtEfluenteMlKgH: 0,
  adsorcion: 'ninguna',
  albuminaGdL: 2.8,
  micMgL: 4,
  bolsaMeropenem: 'cambio_6_8h',
};
const m09Cont = simulateM09(baseArc);
const m09Bolus = simulateM09({ ...baseArc, modalidad: 'bolo_30m', conCarga: false });
assert.ok(
  m09Cont.pctFt4xMic_24_48 > m09Bolus.pctFt4xMic_24_48,
  `M09 ARC continua (${m09Cont.pctFt4xMic_24_48.toFixed(1)}%) debe superar bolo (${m09Bolus.pctFt4xMic_24_48.toFixed(1)}%)`
);

const meroStable = simulateM09({
  farmaco: 'meropenem',
  modalidad: 'continua_24h',
  conCarga: true,
  dosisCargaMg: 2000,
  dosisDiariaMg: 3000,
  pesoKg: 75,
  uClcrMlMin: 30,
  sepsisVdExp: true,
  ckrtEfluenteMlKgH: 25,
  adsorcion: 'ninguna',
  albuminaGdL: 2.5,
  micMgL: 2,
  bolsaMeropenem: 'cambio_6_8h',
});
const meroDegraded = simulateM09({
  farmaco: 'meropenem',
  modalidad: 'continua_24h',
  conCarga: true,
  dosisCargaMg: 2000,
  dosisDiariaMg: 3000,
  pesoKg: 75,
  uClcrMlMin: 30,
  sepsisVdExp: true,
  ckrtEfluenteMlKgH: 25,
  adsorcion: 'ninguna',
  albuminaGdL: 2.5,
  micMgL: 2,
  bolsaMeropenem: 'unica_24h',
});
assert.ok(
  meroDegraded.troughFree48h < meroStable.troughFree48h,
  `M09 Meropenem bolsa 24h (${meroDegraded.troughFree48h.toFixed(2)}) debe caer respecto a recambio 6-8h (${meroStable.troughFree48h.toFixed(2)})`
);

const cefLra = simulateM09({
  farmaco: 'cefepime',
  modalidad: 'extendida_3h',
  conCarga: true,
  dosisCargaMg: 2000,
  dosisDiariaMg: 6000,
  pesoKg: 75,
  uClcrMlMin: 15,
  sepsisVdExp: true,
  ckrtEfluenteMlKgH: 0,
  adsorcion: 'ninguna',
  albuminaGdL: 2.5,
  micMgL: 4,
  bolsaMeropenem: 'cambio_6_8h',
});
assert.ok(cefLra.troughTotal48h > 20, `M09 Cefepime LRA valle > 20 mg/L (got ${cefLra.troughTotal48h.toFixed(1)})`);
assert.ok(
  cefLra.alerts.some((a) => a.title.includes('NEUROTOXICIDAD CEFEPIME')),
  'M09 Cefepime valle > 20 mg/L debe disparar alerta de neurotoxicidad'
);

// ---- M05 panel C: diagrama de Guyton ----
// Regresion: el punto de trabajo tiene que caer SOBRE las dos curvas y bajar de
// flujo cuando sube la PVC. Antes flotaba entre ambas y se movia al reves.
function distanciaAPolilinea(puntos, px, py) {
  let min = Infinity;
  for (let i = 1; i < puntos.length; i++) {
    const [x1, y1] = puntos[i - 1];
    const [x2, y2] = puntos[i];
    const dx = x2 - x1;
    const dy = y2 - y1;
    const largo2 = dx * dx + dy * dy;
    const t = largo2 === 0 ? 0 : Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / largo2));
    min = Math.min(min, Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy)));
  }
  return min;
}

let flujoPrevio = Infinity;
for (const pvc of [0, 2, 6, 9, 12, 16]) {
  const enMeseta = pvc >= 12;
  const g = construirGuyton(pvc, 8 + pvc * 0.45 + 0.24 * 7, enMeseta);
  const e = crearEscalas(g.ejes);

  const px = e.x(g.puntoTrabajo.rap);
  const py = e.y(g.puntoTrabajo.flujo);

  const rectaVr = g.retornoVenoso.map((p) => [e.x(p.rap), e.y(p.flujo)]);
  const curvaCard = g.curvaCardiaca.map((p) => [e.x(p.rap), e.y(p.flujo)]);

  const dVr = distanciaAPolilinea(rectaVr, px, py);
  const dCard = distanciaAPolilinea(curvaCard, px, py);
  assert.ok(dVr < 1, `M05 Guyton PVC ${pvc}: el punto debe caer sobre el retorno venoso (dist ${dVr.toFixed(2)})`);
  assert.ok(dCard < 1.5, `M05 Guyton PVC ${pvc}: el punto debe caer sobre la curva cardiaca (dist ${dCard.toFixed(2)})`);

  // Subir la RAP siempre baja el retorno venoso.
  assert.ok(
    g.puntoTrabajo.flujo < flujoPrevio,
    `M05 Guyton: subir la PVC a ${pvc} debe bajar el flujo (${g.puntoTrabajo.flujo.toFixed(2)} vs ${flujoPrevio.toFixed(2)})`
  );
  flujoPrevio = g.puntoTrabajo.flujo;

  // El retorno venoso corta flujo cero exactamente en la Pmsf.
  assert.ok(
    Math.abs(flujoRetornoVenoso(g.retornoVenoso[1].rap, g.retornoVenoso[1].rap)) < 1e-9,
    'M05 Guyton: el retorno venoso debe valer 0 cuando la RAP iguala la Pmsf'
  );
}

// Caso borde: si la RAP supera la Pmsf no hay gradiente, el flujo es 0 y el
// punto tiene que seguir apoyado en la meseta de la curva de retorno venoso.
const gSinGradiente = construirGuyton(18, 15.4, true);
const eBorde = crearEscalas(gSinGradiente.ejes);
assert.equal(gSinGradiente.puntoTrabajo.flujo, 0, 'M05 Guyton: RAP > Pmsf debe dar flujo 0');
const dBorde = distanciaAPolilinea(
  gSinGradiente.retornoVenoso.map((p) => [eBorde.x(p.rap), eBorde.y(p.flujo)]),
  eBorde.x(gSinGradiente.puntoTrabajo.rap),
  eBorde.y(gSinGradiente.puntoTrabajo.flujo)
);
assert.ok(dBorde < 1, `M05 Guyton RAP > Pmsf: el punto debe seguir sobre la curva (dist ${dBorde.toFixed(2)})`);

// Un corazon en meseta casi no gana flujo si sigue subiendo la RAP.
const gMeseta = construirGuyton(13, 16, true);
const gReserva = construirGuyton(7, 13, false);
const gananciaMeseta = gMeseta.curvaCardiaca.at(-1).flujo / gMeseta.puntoTrabajo.flujo;
const gananciaReserva = gReserva.curvaCardiaca.at(-1).flujo / gReserva.puntoTrabajo.flujo;
assert.ok(gananciaMeseta < 1.1, `M05 Guyton meseta: ganancia residual < 1.1 (got ${gananciaMeseta.toFixed(2)})`);
assert.ok(gananciaReserva > 1.2, `M05 Guyton con reserva: ganancia > 1.2 (got ${gananciaReserva.toFixed(2)})`);

// ---- M15 Verification ----
// Peso predicho (ARDSNet): varon 50 + 0.91*(talla-152.4), mujer 45.5 + 0.91*(...)
assert.ok(Math.abs(pesoPredicho('varon', 170) - 66.0) < 0.1, `M15 PCP varon 170 cm ~66 kg (got ${pesoPredicho('varon', 170).toFixed(1)})`);
assert.ok(Math.abs(pesoPredicho('mujer', 155) - 47.9) < 0.1, `M15 PCP mujer 155 cm ~47.9 kg (got ${pesoPredicho('mujer', 155).toFixed(1)})`);

// La trampa del peso real: 6 mL/kg reales en un obeso son ~10 mL/kg de peso predicho.
const m15Trampa = simulateM15(M15_PRESETS.find((p) => p.id === 'trampa_peso').inputs);
assert.ok(Math.abs(m15Trampa.vtPorKgReal - 6) < 0.1, 'M15 el preset usa 6 mL/kg de peso real');
assert.ok(m15Trampa.vtPorKgPcp > 9.5, `M15 eso debe dar > 9.5 mL/kg de PCP (got ${m15Trampa.vtPorKgPcp.toFixed(1)})`);
assert.ok(
  m15Trampa.alerts.some((a) => a.titulo.includes('Volumen corriente')),
  'M15 debe alertar por volumen corriente alto'
);

// Presion de distension y distensibilidad.
const m15Prot = simulateM15(M15_PRESETS.find((p) => p.id === 'protegido').inputs);
assert.equal(m15Prot.driving, 12, 'M15 ΔP = meseta - PEEP = 22 - 10');
assert.ok(Math.abs(m15Prot.compliance - 330 / 12) < 1e-6, 'M15 Crs = VT / ΔP');
assert.equal(m15Prot.severidadBerlin, 'moderado', `M15 PaO2/FiO2 190 es moderado (got ${m15Prot.severidadBerlin})`);
assert.ok(!m15Prot.criterioEolia, 'M15 el caso protegido no cumple EOLIA');

// Cor pulmonale: los 4 factores de Mekontso Dessap.
const m15Vd = simulateM15(M15_PRESETS.find((p) => p.id === 'grave_vd').inputs);
assert.equal(m15Vd.corPulmonale.puntaje, 4, `M15 el caso de VD debe tener los 4 factores (got ${m15Vd.corPulmonale.puntaje})`);
assert.equal(m15Vd.severidadBerlin, 'grave', 'M15 PaO2/FiO2 95 es grave');
assert.ok(
  m15Vd.conductas.find((c) => c.titulo === 'Prono').tono === 'red',
  'M15 con PaO2/FiO2 < 150 el prono debe quedar indicado'
);

// Definicion global 2024: el alto flujo entra aunque Berlin no lo clasifique.
const m15Hf = simulateM15(M15_PRESETS.find((p) => p.id === 'alto_flujo').inputs);
assert.equal(m15Hf.severidadBerlin, 'sin_criterio', 'M15 Berlin no clasifica al paciente en alto flujo');
assert.ok(m15Hf.cumpleGlobal, 'M15 la definicion global 2024 si lo toma');

// SpO2 > 97 invalida el indice SpO2/FiO2 (no se puede leer en la meseta de la curva).
const m15Sat = simulateM15({ ...M15_PRESETS[0].inputs, spo2: 99 });
assert.equal(m15Sat.safi, null, 'M15 con SpO2 > 97 el indice SpO2/FiO2 no es valido');

// ---- M14 Verification ----
// Lee 2007: 1 set 73,1%, 2 sets 89,7%, 3 sets 98,2% con 20 mL por set.
const m14Ok = simulateM14(M14_PRESETS.find((p) => p.id === 'bien_hecho').inputs);
assert.ok(Math.abs(m14Ok.rendimientoFinal - 98.2) < 0.01, `M14 3 sets de 20 mL antes del ATB = 98,2% (got ${m14Ok.rendimientoFinal.toFixed(1)})`);
assert.equal(m14Ok.urgencia, 'alta', 'M14 la perforacion es de urgencia alta');
assert.ok(m14Ok.dentroDeVentana, 'M14 4 h cae dentro de la ventana de 6 h');
assert.ok(m14Ok.duracionAtb.includes('STOP-IT'), 'M14 tras control de foco abdominal debe citar STOP-IT');

// El peor escenario: 1 set, 5 mL y despues del antibiotico.
const m14Mal = simulateM14(M14_PRESETS.find((p) => p.id === 'un_set_tarde').inputs);
const esperado = 73.1 * 0.6 * 0.529;
assert.ok(Math.abs(m14Mal.rendimientoFinal - esperado) < 0.01, `M14 1 set/5 mL/post-ATB (got ${m14Mal.rendimientoFinal.toFixed(1)})`);
assert.ok(m14Mal.rendimientoFinal < 25, 'M14 ese escenario debe quedar por debajo del 25%');
assert.equal(m14Mal.alerts.length >= 3, true, 'M14 debe alertar por sets, volumen y momento');
// En shock, una PCT baja no autoriza a no tratar.
assert.equal(m14Mal.pctLectura.tono, 'red', 'M14 PCT baja en shock: no sirve para no tratar');

// Fascitis fuera de la ventana de 6 h.
const m14Fasc = simulateM14(M14_PRESETS.find((p) => p.id === 'fascitis').inputs);
assert.equal(m14Fasc.urgencia, 'maxima', 'M14 la fascitis es de urgencia maxima');
assert.ok(!m14Fasc.dentroDeVentana, 'M14 10 h queda fuera de la ventana');
assert.ok(
  m14Fasc.alerts.some((a) => a.detalle.includes('32%')),
  'M14 debe citar 19% vs 32% de mortalidad en la fascitis tardia'
);

// Necrosis pancreatica: el apuro juega en contra.
const inputsPanc = M14_PRESETS.find((p) => p.id === 'pancreatitis').inputs;
const m14Panc = simulateM14({ ...inputsPanc, horasHastaControl: 12 });
assert.equal(m14Panc.urgencia, 'diferido', 'M14 la necrosis pancreatica infectada es diferida');
assert.ok(m14Panc.focoDetalle.includes('POINTER'), 'M14 debe citar POINTER');
const m14PancApuro = simulateM14({ ...inputsPanc, horasHastaControl: 6 });
assert.ok(
  m14PancApuro.alerts.some((a) => a.titulo.includes('Drenaje inmediato')),
  'M14 drenar antes de 24 h en necrosis pancreatica debe alertar'
);
// Con pancreatitis como contexto, una PCT alta no confirma infeccion.
assert.ok(m14Panc.pctLectura.detalle.includes('sin infección'), 'M14 la PCT debe leerse con su contexto');

// ---- M16 Verification ----
// El error mas frecuente: creer que ceftazidima-avibactam cubre las MBL.
const m16Ndm = simulateM16({ mecanismo: 'ndm', foco: 'bacteriemia', renal: 'normal', shock: true });
assert.ok(
  m16Ndm.noActivas.some((o) => o.droga.includes('Ceftazidima-avibactam sola')),
  'M16 NDM: ceftazidima-avibactam sola debe figurar como NO activa'
);
assert.ok(
  m16Ndm.activas.some((o) => o.droga.includes('Aztreonam-avibactam')),
  'M16 NDM: aztreonam-avibactam debe figurar como activa'
);
assert.ok(
  m16Ndm.alerts.some((a) => a.titulo.includes('avibactam solo no alcanza')),
  'M16 NDM debe alertar sobre el avibactam'
);

// En KPC si es la opcion de primera linea.
const m16Kpc = simulateM16({ mecanismo: 'kpc', foco: 'bacteriemia', renal: 'normal', shock: false });
assert.ok(
  m16Kpc.activas.some((o) => o.droga.includes('Ceftazidima-avibactam')),
  'M16 KPC: ceftazidima-avibactam debe ser activa'
);

// BLEE: piperacilina-tazobactam no, aunque el antibiograma la informe sensible.
const m16Blee = simulateM16({ mecanismo: 'blee', foco: 'bacteriemia', renal: 'normal', shock: false });
assert.ok(
  m16Blee.noActivas.some((o) => o.droga.includes('Piperacilina-tazobactam') && o.evidencia.includes('12,3%')),
  'M16 BLEE debe citar MERINO contra piperacilina-tazobactam'
);

// CRAB: sumar meropenem a la colistina no suma.
const m16Crab = simulateM16({ mecanismo: 'crab', foco: 'neumonia', renal: 'lra', shock: true });
assert.ok(
  m16Crab.noActivas.some((o) => o.droga.includes('Colistina + meropenem')),
  'M16 CRAB: la combinacion con meropenem debe figurar como no util'
);
assert.ok(m16Crab.toxicidad.length >= 2, 'M16 CRAB con LRA debe advertir toxicidad');

// SAMR en neumonia: la daptomicina no sirve.
const m16Samr = simulateM16({ mecanismo: 'samr', foco: 'neumonia', renal: 'normal', shock: false });
assert.ok(
  m16Samr.alerts.some((a) => a.titulo.includes('Daptomicina no sirve en neumonía')),
  'M16 SAMR en neumonia debe alertar por daptomicina'
);

// Candidemia en CKRT: fluconazol a dosis plena.
const m16Cand = simulateM16({ mecanismo: 'candida', foco: 'bacteriemia', renal: 'ckrt', shock: false });
assert.ok(
  m16Cand.alerts.some((a) => a.detalle.includes('800 mg')),
  'M16 candidemia en CKRT debe pedir fluconazol a dosis plena'
);

// La epidemiologia argentina debe sumar ~100%.
const sumaRecapt = RECAPT_AR.reduce((s, r) => s + r.pct, 0);
assert.ok(Math.abs(sumaRecapt - 97.5) < 0.1, `M16 RECAPT-AR suma ~97,5% (got ${sumaRecapt.toFixed(1)})`);

// ---- M17 Verification ----

// Niveles de hipoglucemia de la ADA 2026.
assert.equal(nivelHipoglucemia(95), 0, 'M17 glucemia 95 no es hipoglucemia');
assert.equal(nivelHipoglucemia(69), 1, 'M17 glucemia 69 es nivel 1');
assert.equal(nivelHipoglucemia(54), 1, 'M17 glucemia 54 todavia es nivel 1');
assert.equal(nivelHipoglucemia(38), 2, 'M17 glucemia 38 es nivel 2');

// Fases nutricionales.
assert.equal(faseNutricional(1), 'aguda_temprana', 'M17 dia 1 es fase aguda temprana');
assert.equal(faseNutricional(5), 'aguda_tardia', 'M17 dia 5 es fase aguda tardia');
assert.equal(faseNutricional(12), 'recuperacion', 'M17 dia 12 es recuperacion');

// Transicion a subcutanea: 50% del requerimiento de 24 h.
const m17Trans = transicionSubcutanea(4, 80);
assert.equal(m17Trans.requerimiento24h, 96, 'M17 4 U/h son 96 U en 24 h');
assert.equal(m17Trans.basalUi, 48, 'M17 la basal es el 50% del requerimiento de 24 h');
assert.equal(m17Trans.glarginaTempranaUi, 20, 'M17 glargina temprana 0,25 U/kg en 80 kg = 20 U');

// Shock septico dia 2: insulina indicada y restriccion calorica.
const m17Shock = simulateM17(M17_PRESETS[0].inputs);
assert.ok(m17Shock.iniciarInsulina, 'M17 glucemia 210 debe indicar insulina');
assert.equal(m17Shock.metaTexto, '140–180 mg/dL', 'M17 la meta debe ser 140-180');
assert.ok(m17Shock.restriccionInicial, 'M17 dia 2 en shock debe restringir calorias');
assert.equal(m17Shock.kcalKgDia, 6, 'M17 NUTRIREA-3: 6 kcal/kg/dia en la fase aguda');
assert.deepEqual(m17Shock.proteinaGKgDia, [0.2, 0.4], 'M17 proteina 0,2-0,4 g/kg en fase aguda');
assert.ok(m17Shock.profilaxisIndicada, 'M17 shock es factor de riesgo de sangrado digestivo');
assert.ok(!m17Shock.transfundirGr, 'M17 Hb 8,2 sin isquemia no se transfunde');

// Se corto la enteral con el goteo activo: la alerta roja del Caso 1.
const m17Corte = simulateM17(M17_PRESETS[1].inputs);
assert.ok(
  m17Corte.alerts.some((a) => a.tono === 'red' && a.titulo.includes('cortó la enteral')),
  'M17 enteral interrumpida con goteo activo debe alertar en rojo'
);

// Capilar engañoso: tres motivos a la vez.
const m17Cap = simulateM17(M17_PRESETS[2].inputs);
assert.ok(!m17Cap.muestraConfiable, 'M17 capilar con vasopresores/renal/vitamina C no es confiable');
assert.ok(
  m17Cap.motivoMuestra.includes('vasopresores') &&
    m17Cap.motivoMuestra.includes('insuficiencia renal') &&
    m17Cap.motivoMuestra.includes('vitamina C'),
  'M17 debe nombrar los tres motivos que invalidan el capilar'
);
// La misma muestra en sangre arterial si es confiable.
const m17Art = simulateM17({ ...M17_PRESETS[2].inputs, muestra: 'arterial' });
assert.ok(m17Art.muestraConfiable, 'M17 la sangre arterial es confiable aun con vasopresores');

// Ventilado sin factores de riesgo que pasa a sala con profilaxis: el Caso 3.
const m17Vent = simulateM17(M17_PRESETS[3].inputs);
assert.ok(!m17Vent.profilaxisIndicada, 'M17 la ventilacion sola no indica profilaxis');
assert.ok(
  m17Vent.alerts.some((a) => a.tono === 'red' && a.titulo.includes('sin factor de riesgo')),
  'M17 profilaxis sin factor firme debe alertar en rojo'
);
assert.ok(
  m17Vent.alerts.some((a) => a.titulo.includes('Pasa a sala')),
  'M17 debe pedir suspender la profilaxis antes del pase a sala'
);

// Realimentacion: fosforo bajo al reiniciar la nutricion.
const m17Real = simulateM17(M17_PRESETS[4].inputs);
assert.ok(m17Real.realimentacion, 'M17 fosforo 1,4 con nutricion activa es realimentacion');
assert.ok(
  m17Real.alerts.some((a) => a.detalle.includes('91% vs 78%')),
  'M17 realimentacion debe citar la sobrevida de Doig 2015'
);

// Cateter central con 25.000 plaquetas: PACER.
const m17Pacer = simulateM17(M17_PRESETS[5].inputs);
assert.ok(m17Pacer.transfundirPlaquetas, 'M17 PACER: 25.000 plaquetas antes del cateter se transfunden');
assert.ok(m17Pacer.transfundirGr, 'M17 Hb 6,6 esta por debajo del umbral de 7');
// Sin procedimiento, las mismas plaquetas no se transfunden.
const m17SinProc = simulateM17({ ...M17_PRESETS[5].inputs, colocaCateterCentral: false });
assert.ok(!m17SinProc.transfundirPlaquetas, 'M17 sin procedimiento no se transfunden plaquetas');
// Por encima de 50.000, PACER no aplica.
const m17Plaq60 = simulateM17({ ...M17_PRESETS[5].inputs, plaquetas: 60 });
assert.ok(!m17Plaq60.transfundirPlaquetas, 'M17 con 60.000 plaquetas PACER no indica transfusion');

// Los seis presets deben devolver siempre los cuatro bloques.
for (const p of M17_PRESETS) {
  const out = simulateM17(p.inputs);
  assert.equal(out.bloques.length, 4, `M17 preset ${p.id} debe tener 4 bloques`);
  assert.equal(out.factoresSangrado.length, 5, `M17 preset ${p.id} debe listar 5 factores`);
}

// ---- M18 Verification ----

// qSOFA estandar: FR >= 22, PAS <= 100, estado mental.
assert.equal(calcularQsofa(24, 96, false).puntaje, 2, 'M18 qSOFA FR 24 + PAS 96 = 2');
assert.equal(calcularQsofa(24, 96, true).puntaje, 3, 'M18 qSOFA con alteracion mental = 3');
assert.equal(calcularQsofa(18, 120, false).puntaje, 0, 'M18 qSOFA normal = 0');
assert.equal(calcularQsofa(22, 100, false).puntaje, 2, 'M18 los umbrales 22 y 100 son inclusivos');

// qSOFA-P (Cagino 2022): FR >= 35 y PAS <= 85.
assert.equal(calcularQsofaP(36, 84).puntaje, 2, 'M18 qSOFA-P FR 36 + PAS 84 = 2');
assert.equal(calcularQsofaP(35, 85).puntaje, 2, 'M18 los umbrales 35 y 85 son inclusivos');
assert.equal(calcularQsofaP(30, 88).puntaje, 0, 'M18 FR 30 y PAS 88 no alcanzan el qSOFA-P');

// La divergencia entre los dos puntajes es el punto del modulo.
const m18Emb = simulateM18({ ...M18_PRESETS[1].inputs, fr: 30, pas: 95 });
assert.equal(m18Emb.qsofa, 2, 'M18 embarazada: el qSOFA estandar da 2 con FR 30 y PAS 95');
assert.equal(m18Emb.qsofaP, 0, 'M18 embarazada: el qSOFA-P no se positiviza con esos valores');
assert.ok(
  m18Emb.alerts.some((a) => a.titulo.includes('qSOFA da positivo y el qSOFA-P no')),
  'M18 debe senalar la divergencia entre los dos puntajes'
);

// Un puntaje negativo con hipoperfusion no descarta: el error del Caso 1.
assert.ok(
  m18Emb.alerts.some(
    (a) => a.tono === 'red' && a.titulo.includes('Puntaje negativo con hipoperfusión')
  ),
  'M18 qSOFA-P 0 con lactato alto debe advertir que igual es sepsis materna'
);
// Sin hipoperfusion ni taquicardia extrema, esa advertencia no corresponde.
const m18EmbOk = simulateM18({
  ...M18_PRESETS[1].inputs,
  fr: 20,
  pas: 110,
  fc: 96,
  lactato: 1.2,
  temperatura: 37,
});
assert.ok(
  !m18EmbOk.alerts.some((a) => a.titulo.includes('Puntaje negativo con hipoperfusión')),
  'M18 sin hipoperfusion no debe forzar la advertencia de sepsis materna'
);

// El adulto estandar no usa qSOFA-P.
const m18Std = simulateM18(M18_PRESETS[0].inputs);
assert.ok(!m18Std.usaQsofaP, 'M18 el adulto estandar no usa qSOFA-P');
assert.equal(m18Std.qsofaP, null, 'M18 sin poblacion obstetrica el qSOFA-P es null');

// Embarazada del Caso 1: utero sobre la cava.
const m18Caso1 = simulateM18(M18_PRESETS[1].inputs);
assert.ok(
  m18Caso1.alerts.some((a) => a.tono === 'red' && a.titulo.includes('boca arriba')),
  'M18 decubito supino en el 3er trimestre debe alertar en rojo'
);
assert.ok(
  m18Caso1.recordatorios.some((r) => r.titulo.includes('útero a la izquierda')),
  'M18 debe recordar desplazar el utero'
);

// Puerpera: qSOFA-P positivo con los dos componentes.
const m18Puer = simulateM18(M18_PRESETS[2].inputs);
assert.equal(m18Puer.qsofaP, 2, 'M18 puerpera con FR 36 y PAS 84: qSOFA-P 2 de 2');
assert.ok(
  m18Puer.alerts.some((a) => a.tono === 'red' && a.titulo.includes('qSOFA-P positivo')),
  'M18 qSOFA-P positivo debe pedir tratarla como sepsis materna'
);

// Neutropenia febril: antibiotico inmediato y estrategia de escalada.
const m18Neu = simulateM18(M18_PRESETS[3].inputs);
assert.ok(
  m18Neu.alerts.some((a) => a.tono === 'red' && a.titulo.includes('Neutropenia febril')),
  'M18 fiebre con menos de 500 neutrofilos debe alertar en rojo'
);
assert.ok(
  m18Neu.recordatorios.some((r) => r.titulo.includes('escalada')),
  'M18 sin colonizacion previa corresponde escalada'
);
const m18NeuRes = simulateM18({ ...M18_PRESETS[3].inputs, colonizadoResistentes: true });
assert.ok(
  m18NeuRes.recordatorios.some((r) => r.titulo.includes('desescalar')),
  'M18 con colonizacion por resistentes corresponde empezar amplio y desescalar'
);

// 72 h afebril: How Long permite cortar sin esperar la aplasia.
const m18Afeb = simulateM18(M18_PRESETS[4].inputs);
assert.ok(
  m18Afeb.alerts.some((a) => a.detalle.includes('16,1 vs 13,6')),
  'M18 a las 72 h afebril debe citar How Long'
);

// Anciano fragil: 65 trial y datos de pronostico.
const m18Anc = simulateM18(M18_PRESETS[5].inputs);
assert.ok(Math.abs(m18Anc.pam - 62) < 0.5, `M18 PAM de 104/41 es ~62 (got ${m18Anc.pam.toFixed(1)})`);
assert.equal(m18Anc.presionPulso, 63, 'M18 presion de pulso de 104/41 es 63');
assert.ok(
  m18Anc.recordatorios.some((r) => r.titulo.includes('60–65')),
  'M18 anciano debe traer la meta del 65 trial'
);
assert.ok(m18Anc.pronostico.length >= 3, 'M18 anciano fragil debe traer datos de pronostico');
// Con CFS 7 aparece la mortalidad al año de Dong 2023.
const m18Anc7 = simulateM18({ ...M18_PRESETS[5].inputs, cfs: 7 });
assert.ok(
  m18Anc7.pronostico.some((p) => p.valor === '75,9%'),
  'M18 con CFS >= 7 debe mostrar la mortalidad al año de los muy fragiles'
);
assert.ok(
  !m18Anc.pronostico.some((p) => p.valor === '75,9%'),
  'M18 con CFS 5 no corresponde el dato de los muy fragiles'
);

// Cirrotico con PBE: albumina de Sort 1999.
const m18Pbe = simulateM18(M18_PRESETS[6].inputs);
assert.ok(
  m18Pbe.alerts.some((a) => a.titulo.includes('PBE confirmada') && a.detalle.includes('1,5 g/kg')),
  'M18 con 900 PMN debe pedir albumina 1,5 g/kg'
);
// Por debajo de 250 PMN no es PBE y la albumina pierde respaldo.
const m18NoPbe = simulateM18({ ...M18_PRESETS[6].inputs, pmnAscitis: 180 });
assert.ok(
  m18NoPbe.alerts.some((a) => a.titulo.includes('ya no está respaldada')),
  'M18 sin PBE la albumina queda con beneficio incierto'
);
assert.ok(
  m18Pbe.recordatorios.some((r) => r.titulo.includes('Paracentesis')),
  'M18 cirrotico con ascitis debe pedir paracentesis'
);
// El umbral de 250 es inclusivo.
assert.ok(
  simulateM18({ ...M18_PRESETS[6].inputs, pmnAscitis: 250 }).alerts.some((a) =>
    a.titulo.includes('PBE confirmada')
  ),
  'M18 el umbral de 250 PMN es inclusivo'
);

// Trasplantado: el dato que rompe el reflejo.
const m18Tx = simulateM18(M18_PRESETS[7].inputs);
assert.ok(
  m18Tx.recordatorios.some((r) => r.detalle.includes('84% vs 66%')),
  'M18 trasplantado debe traer la cohorte alemana'
);

// Todos los presets devuelven los 6 signos leidos.
for (const p of M18_PRESETS) {
  const out = simulateM18(p.inputs);
  assert.equal(out.signos.length, 6, `M18 preset ${p.id} debe leer 6 signos`);
  assert.ok(out.fisiologia.length > 40, `M18 preset ${p.id} debe describir la fisiologia`);
  // Cada poblacion devuelve algo accionable: una alerta, un recordatorio o los dos.
  assert.ok(
    out.alerts.length + out.recordatorios.length >= 1,
    `M18 preset ${p.id} debe devolver al menos una alerta o un recordatorio`
  );
}

// ---- M19 Verification ----

// Los dos subtipos que el abstract de Flick 2026 nombra con su OR.
const m19Grave = clasificarSubtipo(M19_PRESETS[3].inputs);
assert.equal(m19Grave.id, 'basal_enfermo_enfermedad_grave', 'M19 Charlson alto + larga + institucion');
assert.equal(m19Grave.banda, 'muy_alto', 'M19 ese subtipo es el de riesgo muy alto');
assert.ok(m19Grave.orPublicado.includes('9,7'), 'M19 basal enfermo lleva el OR 9,7 publicado');

const m19Func = clasificarSubtipo(M19_PRESETS[2].inputs);
assert.equal(m19Func.id, 'bajo_estado_funcional', 'M19 no volver a casa define bajo estado funcional');
assert.ok(m19Func.orPublicado.includes('11,1'), 'M19 bajo estado funcional lleva el OR 11,1');

// El extremo favorable: los tres ejes a favor.
const m19Sano = clasificarSubtipo(M19_PRESETS[1].inputs);
assert.equal(m19Sano.id, 'basal_sano_corta', 'M19 los tres ejes a favor dan el extremo bajo');
assert.equal(m19Sano.banda, 'bajo', 'M19 ese subtipo es el de riesgo bajo');
assert.equal(m19Sano.orPublicado, null, 'M19 los subtipos intermedios no inventan OR');

// Los subtipos reconstruidos no se atribuyen un OR del paper.
for (const p of M19_PRESETS) {
  const s = clasificarSubtipo(p.inputs);
  if (s.id !== 'basal_enfermo_enfermedad_grave' && s.id !== 'bajo_estado_funcional') {
    assert.equal(s.orPublicado, null, `M19 ${s.id} no debe declarar un OR publicado`);
  }
  assert.ok(s.mortalidadTexto.includes('Flick 2026'), `M19 ${s.id} debe citar la fuente del rango`);
}

// Un solo eje en contra queda en la banda intermedia.
assert.equal(
  clasificarSubtipo({ ...M19_PRESETS[1].inputs, charlson: 4 }).banda,
  'intermedio',
  'M19 solo el Charlson alto queda en banda intermedia'
);
assert.equal(
  clasificarSubtipo({ ...M19_PRESETS[1].inputs, diasInternacion: 20 }).banda,
  'intermedio',
  'M19 solo la internacion prolongada queda en banda intermedia'
);
// Los dos ejes en contra, pero vuelve a casa.
assert.equal(
  clasificarSubtipo({ ...M19_PRESETS[1].inputs, charlson: 4, diasInternacion: 20 }).id,
  'comorbido_internacion_larga',
  'M19 dos ejes en contra con alta a domicilio'
);

// El destino manda sobre los otros dos ejes.
assert.equal(
  clasificarSubtipo({ ...M19_PRESETS[1].inputs, destino: 'institucion' }).id,
  'bajo_estado_funcional',
  'M19 sin comorbilidad ni internacion larga, el destino solo ya define el subtipo'
);

// Caso 1: las banderas que la epicrisis se olvido.
const m19Caso1 = simulateM19(M19_PRESETS[0].inputs);
const activas = m19Caso1.banderas.filter((b) => b.activa).map((b) => b.titulo);
assert.ok(activas.includes('Rehabilitación física'), 'M19 9 dias de ventilacion piden rehabilitacion');
assert.ok(activas.includes('Evaluación cognitiva'), 'M19 5 dias de delirium piden evaluacion cognitiva');
assert.ok(activas.includes('Debilidad adquirida en la UTI'), 'M19 ventilacion >= 7 dias con corticoides');
assert.ok(activas.includes('Control cardiovascular'), 'M19 42 años entra en el grupo de <= 45');
assert.ok(activas.includes('Revisar la hemoglobina al alta'), 'M19 Hb 9,2 por debajo de 10');
assert.equal(activas.length, 5, 'M19 el Caso 1 enciende las cinco banderas');

// El basal sano no enciende ninguna.
const m19SanoOut = simulateM19(M19_PRESETS[1].inputs);
assert.equal(
  m19SanoOut.banderas.filter((b) => b.activa).length,
  0,
  'M19 el basal sano sin ventilacion ni delirium no enciende banderas'
);

// El umbral de 48 h de ventilacion de la SSC 2026.
assert.ok(
  !simulateM19({ ...M19_PRESETS[1].inputs, diasVentilacion: 2 }).banderas.find(
    (b) => b.titulo === 'Rehabilitación física'
  ).activa,
  'M19 con 2 dias (48 h) todavia no se cumple el "mas de 48 h"'
);
assert.ok(
  simulateM19({ ...M19_PRESETS[1].inputs, diasVentilacion: 3 }).banderas.find(
    (b) => b.titulo === 'Rehabilitación física'
  ).activa,
  'M19 con 3 dias se pasa de las 48 h'
);

// El checklist de la SSC 2026 es el mismo para todos: es buena practica.
for (const p of M19_PRESETS) {
  const out = simulateM19(p.inputs);
  assert.equal(out.checklist.length, 5, `M19 preset ${p.id} debe traer los 5 items de epicrisis`);
  assert.ok(
    out.checklist.every((i) => i.obligatorio),
    `M19 preset ${p.id}: los 5 items son buena practica, no opcionales`
  );
  assert.equal(out.banderas.length, 5, `M19 preset ${p.id} debe evaluar las 5 banderas`);
}

// La curva de Engoren: los puntos publicados son los del paper.
const publicados = SOBREVIDA_ENGOREN.filter((p) => p.publicado);
// El alta (100%), el mes 1, el año 1, los 5 años y los 10 años.
assert.equal(publicados.length, 5, 'M19 la curva tiene 5 anclas publicadas');
assert.equal(
  SOBREVIDA_ENGOREN.filter((p) => !p.publicado).length,
  5,
  'M19 el resto de los puntos son interpolados para dibujar la forma'
);
assert.equal(SOBREVIDA_ENGOREN.find((p) => p.meses === 12).sobrevida, 76, 'M19 76% al año');
assert.equal(SOBREVIDA_ENGOREN.find((p) => p.meses === 60).sobrevida, 57, 'M19 57% a 5 años');
assert.equal(SOBREVIDA_ENGOREN.find((p) => p.meses === 120).sobrevida, 48, 'M19 48% a 10 años');
// La curva es monotonamente decreciente.
for (let i = 1; i < SOBREVIDA_ENGOREN.length; i++) {
  assert.ok(
    SOBREVIDA_ENGOREN[i].sobrevida < SOBREVIDA_ENGOREN[i - 1].sobrevida,
    `M19 la sobrevida debe caer en el mes ${SOBREVIDA_ENGOREN[i].meses}`
  );
}
// La caida del primer mes es la mas pronunciada por mes.
const pendiente = (a, b) => (a.sobrevida - b.sobrevida) / (b.meses - a.meses);
for (let i = 2; i < SOBREVIDA_ENGOREN.length; i++) {
  assert.ok(
    pendiente(SOBREVIDA_ENGOREN[0], SOBREVIDA_ENGOREN[1]) >
      pendiente(SOBREVIDA_ENGOREN[i - 1], SOBREVIDA_ENGOREN[i]),
    'M19 la mortalidad se concentra en el primer mes'
  );
}

// El joven previamente sano: riesgo relativo alto.
const m19Joven = simulateM19(M19_PRESETS[4].inputs);
assert.ok(
  m19Joven.alerts.some((a) => a.detalle.includes('HR 17,5')),
  'M19 el joven previamente sano debe traer el HR 17,5 de Inghammar'
);

// ---- M20 Verification ----

// A quien apurar (Rhee 2026).
assert.equal(clasificarUrgencia(true, 3), 'primera_hora', 'M20 el shock manda, sin importar el NEWS2');
assert.equal(clasificarUrgencia(false, 8), 'primera_hora', 'M20 NEWS2 8 sin shock tambien es primera hora');
assert.equal(clasificarUrgencia(false, 7), 'primera_hora', 'M20 el umbral de NEWS2 7 es inclusivo');
assert.equal(clasificarUrgencia(false, 6), 'evaluar', 'M20 NEWS2 6 sin shock da margen para evaluar');

// Efecto codificacion: aritmetica pura (Rhee 2017).
// 300 casos al 30% = 90 muertes; +300 leves al 4% = 12 muertes.
// (90 + 12) / 600 = 17%.
assert.ok(
  Math.abs(mortalidadAparente(300, 30, 300, 4) - 17) < 1e-9,
  `M20 300@30% + 300@4% debe dar 17% (got ${mortalidadAparente(300, 30, 300, 4)})`
);
// Sin casos agregados, el indicador no se mueve.
assert.equal(mortalidadAparente(300, 30, 0, 4), 30, 'M20 sin casos agregados la mortalidad no cambia');
// Agregar casos con la misma mortalidad tampoco la mueve.
assert.ok(
  Math.abs(mortalidadAparente(300, 30, 300, 30) - 30) < 1e-9,
  'M20 agregar casos igual de graves no cambia el indicador'
);
assert.equal(mortalidadAparente(0, 30, 0, 4), 0, 'M20 sin casos no hay mortalidad que calcular');

// Tabla de 2x2 de un algoritmo.
// 200 pacientes, 6% prevalencia = 12 sepsis y 188 sin sepsis.
// Sensibilidad 33% -> VP 3,96 y FN 8,04. Especificidad 83% -> FP 31,96.
const cargaEpic = cargaDeAlertas(33, 83, 6, 200);
assert.ok(Math.abs(cargaEpic.verdaderosPositivos - 3.96) < 1e-9, 'M20 VP = 12 * 0,33');
assert.ok(Math.abs(cargaEpic.falsosNegativos - 8.04) < 1e-9, 'M20 FN = 12 - VP');
assert.ok(Math.abs(cargaEpic.falsosPositivos - 31.96) < 1e-9, 'M20 FP = 188 * 0,17');
assert.ok(Math.abs(cargaEpic.alertasPorDia - 35.92) < 1e-9, 'M20 alertas = VP + FP');
assert.ok(
  Math.abs(cargaEpic.vpp - (3.96 / 35.92) * 100) < 1e-9,
  'M20 VPP = VP / (VP + FP)'
);
assert.ok(
  cargaEpic.alertasPorSepsisDetectada > 9,
  `M20 Epic: mas de 9 alertas por sepsis detectada (got ${cargaEpic.alertasPorSepsisDetectada.toFixed(1)})`
);
// Un algoritmo perfecto no genera falsos positivos.
const cargaPerfecta = cargaDeAlertas(100, 100, 6, 200);
assert.equal(cargaPerfecta.falsosPositivos, 0, 'M20 especificidad 100% no da falsos positivos');
assert.equal(cargaPerfecta.falsosNegativos, 0, 'M20 sensibilidad 100% no deja sepsis sin detectar');
assert.equal(cargaPerfecta.alertasPorSepsisDetectada, 1, 'M20 el ideal es 1 alerta por sepsis');
// Sensibilidad 0: no hay a quien dividir.
assert.equal(
  cargaDeAlertas(0, 83, 6, 200).alertasPorSepsisDetectada,
  null,
  'M20 sin verdaderos positivos la razon no se calcula'
);

// Shock a tiempo: dentro de la ventana.
const m20Ok = simulateM20(M20_PRESETS[0].inputs);
assert.equal(m20Ok.urgencia, 'primera_hora', 'M20 shock = primera hora');
assert.equal(m20Ok.orPorHora, 1.15, 'M20 el OR del shock es 1,15 por hora');
assert.ok(!m20Ok.fueraDeVentana, 'M20 48 min esta dentro de la primera hora');
assert.equal(m20Ok.cumplidos, 6, 'M20 el paquete completo son 6 elementos');
assert.equal(m20Ok.porcentajePaquete, 100, 'M20 6 de 6 es 100%');

// Shock demorado: OR acumulado y exceso absoluto.
const m20Demora = simulateM20(M20_PRESETS[1].inputs);
assert.ok(m20Demora.fueraDeVentana, 'M20 4 h esta fuera de la ventana');
assert.ok(
  Math.abs(m20Demora.orAcumulado - Math.pow(1.15, 4)) < 1e-9,
  'M20 el OR acumulado es 1,15 elevado a las horas'
);
assert.ok(Math.abs(m20Demora.excesoAbsoluto - 6) < 1e-9, 'M20 1,5 puntos por hora x 4 h = 6');
assert.ok(
  m20Demora.alerts.some((a) => a.tono === 'red' && a.titulo.includes('había que apurar')),
  'M20 la demora en el shock debe alertar en rojo'
);
assert.ok(
  m20Demora.alerts.some((a) => a.titulo.includes('Falta el antibiótico')),
  'M20 sin antibiotico en un paciente urgente debe avisar'
);

// Sin shock y NEWS2 bajo: no hay OR por hora y el margen es de 3 h.
const m20Leve = simulateM20(M20_PRESETS[2].inputs);
assert.equal(m20Leve.urgencia, 'evaluar', 'M20 NEWS2 4 sin shock da margen');
assert.equal(m20Leve.orPorHora, null, 'M20 sin asociacion demostrada no se publica un OR');
assert.equal(m20Leve.orAcumulado, null, 'M20 sin OR por hora no hay OR acumulado');
assert.equal(m20Leve.excesoAbsoluto, null, 'M20 el exceso absoluto solo esta medido en el shock');
assert.ok(
  m20Leve.alerts.some((a) => a.titulo.includes('sin gravedad')),
  'M20 amplio espectro en 1 h sin gravedad debe advertir'
);
// Con 2 h todavia esta en ventana para este paciente.
assert.ok(
  !simulateM20({ ...M20_PRESETS[2].inputs, horasHastaAntibiotico: 2 }).fueraDeVentana,
  'M20 sin gravedad la ventana es de 3 h'
);
assert.ok(
  simulateM20({ ...M20_PRESETS[2].inputs, horasHastaAntibiotico: 3.5 }).fueraDeVentana,
  'M20 pasadas las 3 h ya se salio de la ventana de la SSC'
);

// NEWS2 alto sin shock: OR 1,07 y sin exceso absoluto publicado.
const m20News = simulateM20(M20_PRESETS[3].inputs);
assert.equal(m20News.orPorHora, 1.07, 'M20 NEWS2 alto sin shock usa el OR 1,07');
assert.equal(m20News.excesoAbsoluto, null, 'M20 el 1,5% por hora es solo del shock');
assert.ok(m20News.fueraDeVentana, 'M20 2,5 h en un paciente de primera hora esta fuera');

// El indicador que "mejoro".
const m20Cod = simulateM20(M20_PRESETS[4].inputs);
assert.ok(Math.abs(m20Cod.mortalidadAparente - 17) < 1e-9, 'M20 el indicador cae a 17%');
assert.ok(Math.abs(m20Cod.caidaAparente - 13) < 1e-9, 'M20 la caida aparente es de 13 puntos');
assert.equal(m20Cod.casosTotales, 600, 'M20 el denominador pasa a 600');
assert.ok(
  m20Cod.alerts.some((a) => a.tono === 'red' && a.titulo.includes('Efecto codificación')),
  'M20 una caida de 13 puntos debe alertar en rojo'
);

// El algoritmo del folleto frente a uno usable.
const m20Epic = simulateM20(M20_PRESETS[5].inputs);
assert.ok(
  m20Epic.alerts.some((a) => a.titulo.includes('alertas por cada sepsis detectada')),
  'M20 Epic debe alertar por la carga de alertas'
);
assert.ok(
  m20Epic.alerts.some((a) => a.titulo.includes('Sensibilidad del 33%')),
  'M20 Epic debe avisar cuantas sepsis se le escapan'
);
const m20Usable = simulateM20(M20_PRESETS[6].inputs);
assert.ok(
  m20Usable.alertasPorSepsisDetectada < 5,
  `M20 el algoritmo usable debe dar menos de 5 alertas por sepsis (got ${m20Usable.alertasPorSepsisDetectada.toFixed(1)})`
);
assert.ok(
  m20Usable.alerts.some((a) => a.detalle.includes('TREWS')),
  'M20 el algoritmo usable todavia necesita que alguien actue'
);
assert.ok(
  !m20Usable.alerts.some((a) => a.titulo.includes('alertas por cada sepsis detectada')),
  'M20 el algoritmo usable no debe disparar la alerta de carga'
);

// Los 7 presets devuelven las cuatro cuentas completas.
for (const p of M20_PRESETS) {
  const out = simulateM20(p.inputs);
  assert.equal(out.totalPaquete, 6, `M20 preset ${p.id}: el paquete siempre tiene 6 elementos`);
  assert.ok(out.urgenciaTitulo.length > 10, `M20 preset ${p.id} debe nombrar la urgencia`);
  assert.ok(out.mortalidadAparente >= 0, `M20 preset ${p.id}: mortalidad aparente valida`);
  assert.ok(out.alertasPorDia >= 0, `M20 preset ${p.id}: carga de alertas valida`);
}

// ---- Glosario: ninguna sigla sin desarrollar, ninguna definicion sin su porque ----

// Toda entrada esta completa: sigla, expansion, que es y por que importa.
for (const [clave, e] of Object.entries(GLOSARIO)) {
  assert.equal(e.sigla, clave.replace(/_/g, '_'), `Glosario: la clave ${clave} debe coincidir con su sigla`);
  assert.ok(e.expansion && e.expansion.length > 5, `Glosario ${clave}: falta el desarrollo de la sigla`);
  assert.ok(e.que && e.que.length > 20, `Glosario ${clave}: falta decir que es`);
  assert.ok(e.porque && e.porque.length > 40, `Glosario ${clave}: falta el porque, que es el punto`);
  // El texto se renderiza plano: nada de markdown que se vea literal en pantalla.
  for (const campo of ['expansion', 'que', 'porque']) {
    assert.ok(!e[campo].includes('*'), `Glosario ${clave}: el campo ${campo} tiene markdown sin renderizar`);
  }
  // El desarrollo tiene que desarrollar de verdad, no repetir la sigla.
  assert.notEqual(
    e.expansion.trim().toLowerCase(),
    e.sigla.trim().toLowerCase(),
    `Glosario ${clave}: la expansion no puede ser la misma sigla`
  );
}

// Toda sigla que un simulador pide tiene que existir en el glosario.
const dirSimuladores = new URL('../src/components/simulators/', import.meta.url);
let clavesPedidas = 0;
for (const archivo of readdirSync(dirSimuladores)) {
  if (!archivo.endsWith('.tsx')) continue;
  const fuente = readFileSync(new URL(archivo, dirSimuladores), 'utf8');
  const m = fuente.match(/<Glosario\s+claves=\{\[([^\]]*)\]\}/);
  if (!m) continue;
  const claves = [...m[1].matchAll(/'([^']+)'/g)].map((x) => x[1]);
  assert.ok(claves.length > 0, `${archivo}: el panel de glosario no pide ninguna sigla`);
  for (const k of claves) {
    assert.ok(GLOSARIO[k], `${archivo}: pide la sigla "${k}", que no está en el glosario`);
  }
  // Sin repetidas dentro de un mismo panel.
  assert.equal(
    new Set(claves).size,
    claves.length,
    `${archivo}: hay siglas repetidas en el panel de glosario`
  );
  clavesPedidas += claves.length;
}
assert.ok(clavesPedidas >= 60, `El glosario debe cubrir los 10 simuladores (got ${clavesPedidas})`);

// El detector de siglas: lo que tiene que encontrar.
assert.deepEqual(siglasEnTexto('El VNERi quedó en 1,85'), ['VNERi'], 'detecta una sigla suelta');
assert.ok(siglasEnTexto('PAD 40 y FC 120').includes('PAD'), 'detecta PAD seguida de un número');
assert.ok(siglasEnTexto('(VExUS ≥ 2)').includes('VExUS'), 'detecta entre paréntesis');
assert.ok(siglasEnTexto('la PAM, el lactato').includes('PAM'), 'detecta antes de una coma');
assert.ok(siglasEnTexto('qSOFA-P positivo').includes('qSOFA-P'), 'detecta una sigla con guión');
assert.ok(siglasEnTexto('relación PK/PD').includes('PK/PD'), 'detecta una sigla con barra');
assert.ok(siglasEnTexto('una ΔP de 18').includes('ΔP'), 'detecta una sigla con letra griega');
assert.ok(siglasEnTexto('PaO₂/FiO₂ 95').includes('PaO₂/FiO₂'), 'detecta una sigla con subíndices');

// Y sobre todo: lo que NO tiene que encontrar.
assert.ok(!siglasEnTexto('por eso pasa').includes('OR'), 'OR no se enciende dentro de "por"');
assert.ok(!siglasEnTexto('POR LA NOCHE').includes('OR'), 'OR no se enciende dentro de "POR"');
assert.ok(!siglasEnTexto('no pasó nada').includes('NA'), 'NA no se enciende dentro de "nada"');
assert.ok(!siglasEnTexto('el VTI del TSVI').includes('VT'), 'VT no se enciende dentro de "VTI"');
assert.ok(!siglasEnTexto('la DPP cayó').includes('PP'), 'PP no se enciende dentro de "DPP"');
assert.ok(!siglasEnTexto('la MPP cayó').includes('PP'), 'PP no se enciende dentro de "MPP"');
assert.ok(!siglasEnTexto('un HRT raro').includes('HR'), 'HR no se enciende dentro de otra sigla');
assert.ok(!siglasEnTexto('qSOFA-P').includes('qSOFA'), 'qSOFA no se enciende dentro de qSOFA-P');
assert.ok(!siglasEnTexto('PaO₂/FiO₂').includes('PP'), 'nada se enciende dentro de un índice');
assert.equal(siglasEnTexto('').length, 0, 'un texto vacío no devuelve siglas');
assert.equal(siglasEnTexto('texto sin ninguna sigla conocida').length, 0, 'no inventa siglas');

// entradas() saltea lo que no existe en vez de romper la pantalla.
assert.equal(entradas(['VNERi', 'no_existe', 'PAD']).length, 2, 'Glosario: entradas() saltea lo inexistente');
assert.equal(entradas([]).length, 0, 'Glosario: una lista vacia no devuelve nada');

// El glosario tiene que cubrir de verdad el cuerpo de los modulos.
const dirModulos = new URL('../../base-conocimiento/', import.meta.url);
const modulos = readdirSync(dirModulos).filter((f) => /^M\d\d-.*\.md$/.test(f));
assert.equal(modulos.length, 19, `Deben verse los 19 modulos del Atlas (got ${modulos.length})`);
let minimo = Infinity;
let peor = null;
for (const archivo of modulos) {
  const texto = readFileSync(new URL(archivo, dirModulos), 'utf8');
  const halladas = siglasEnTexto(texto);
  for (const k of halladas) {
    assert.ok(GLOSARIO[k], `${archivo}: detecto "${k}" sin entrada en el glosario`);
  }
  if (halladas.length < minimo) {
    minimo = halladas.length;
    peor = archivo;
  }
}
// Ningun modulo puede quedar sin siglas explicadas: si uno baja de 8, o el
// detector se rompio o el modulo usa siglas que nadie definio todavia.
assert.ok(minimo >= 8, `${peor} solo tiene ${minimo} siglas explicadas; revisar el glosario`);

// ---- Cabeceras ilustradas ----

// Helper: todos los puntos de un path tienen que caer dentro del lienzo,
// porque si se salen el recorte los come y el dibujo queda mutilado.
function puntosDe(d) {
  return [...d.matchAll(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g)].map((m) => [
    Number(m[1]),
    Number(m[2]),
  ]);
}
function dentroDelLienzo(d, nombre) {
  const ps = puntosDe(d);
  assert.ok(ps.length > 2, `${nombre}: el trazado tiene que tener puntos`);
  for (const [x, y] of ps) {
    assert.ok(x >= -1 && x <= ANCHO + 1, `${nombre}: x=${x} se sale del lienzo`);
    assert.ok(y >= -1 && y <= ALTO + 1, `${nombre}: y=${y} se sale del lienzo`);
  }
  assert.ok(!/NaN|Infinity|undefined/.test(d), `${nombre}: el trazado tiene valores inválidos`);
  return ps;
}

// La onda arterial tiene que comportarse como una onda arterial.
const arterial = ondaArterial(9);
const psArt = dentroDelLienzo(arterial, 'onda arterial');
// En SVG el eje y crece hacia abajo: el pico sistolico es el minimo de y.
const yMin = Math.min(...psArt.map((p) => p[1]));
const yMax = Math.max(...psArt.map((p) => p[1]));
assert.ok(yMax - yMin > 40, 'la onda arterial debe tener amplitud visible');
// Un ciclo con PAS 95 / PAD 42 tiene que quedar por debajo de uno de 120/60.
const arterialBaja = ondaArterial(9, 95, 42, { tau: 0.12 });
const yMinBaja = Math.min(...puntosDe(arterialBaja).map((p) => p[1]));
assert.ok(yMinBaja > yMin, 'una presión más baja debe dibujarse más abajo');
// Y tiene que haber tantos picos como ciclos se pidieron.
let picos = 0;
for (let i = 1; i < psArt.length - 1; i++) {
  if (psArt[i][1] < psArt[i - 1][1] && psArt[i][1] <= psArt[i + 1][1]) picos++;
}
assert.equal(picos, 9, `la onda de 9 ciclos debe tener 9 picos (got ${picos})`);

// La concentración-tiempo cae de forma monótona entre dosis.
const conc = curvaConcentracion(5);
dentroDelLienzo(conc, 'concentración-tiempo');
const psConc = puntosDe(conc).slice(10, 45); // tramo de eliminación de la 1ª dosis
for (let i = 1; i < psConc.length; i++) {
  assert.ok(
    psConc[i][1] >= psConc[i - 1][1] - 0.01,
    'la concentración debe caer de forma monótona después del pico'
  );
}

// La curva presión-volumen es monótona creciente (más presión, más volumen).
const pv = curvaPresionVolumen(0);
const psPv = dentroDelLienzo(pv, 'presión-volumen');
for (let i = 1; i < psPv.length; i++) {
  assert.ok(psPv[i][1] <= psPv[i - 1][1] + 0.01, 'el volumen no puede bajar al subir la presión');
}

// La sobrevida post-alta solo cae.
const sob = curvaSobrevida([
  [0, 100],
  [1, 91.3],
  [12, 76],
  [60, 57],
  [120, 48],
]);
const psSob = dentroDelLienzo(sob, 'sobrevida');
for (let i = 1; i < psSob.length; i++) {
  assert.ok(psSob[i][1] > psSob[i - 1][1], 'la sobrevida post-alta no puede subir');
}

// Dosis-respuesta: saturación, no línea recta.
const dr = curvaDosisRespuesta();
const psDr = dentroDelLienzo(dr, 'dosis-respuesta');
const primerTramo = psDr[20][1] - psDr[10][1];
const ultimoTramo = psDr[79][1] - psDr[69][1];
assert.ok(
  Math.abs(primerTramo) > Math.abs(ultimoTramo) * 2,
  'la curva dosis-respuesta debe aplanarse al final (Emax), no ser lineal'
);

// Barras del SOFA: una por dominio, ninguna fuera del lienzo.
const barras = barrasSofa([2, 3, 1, 4, 2, 3]);
assert.equal(barras.length, 6, 'el SOFA tiene 6 dominios');
for (const b of barras) {
  assert.ok(b.h > 0, 'ninguna barra puede tener altura cero');
  assert.ok(b.y >= 0 && b.y + b.h <= ALTO, 'las barras deben caber en el lienzo');
  assert.ok(b.x + b.w <= ANCHO + 1, 'las barras no pueden pasarse de ancho');
}
// Un dominio con más puntos dibuja más alto.
assert.ok(barras[3].h > barras[2].h, 'un SOFA de 4 debe dibujarse más alto que uno de 1');

// La red capilar es determinista: dos renders dan el mismo dibujo.
const red1 = redCapilar(70, 0.38);
const red2 = redCapilar(70, 0.38);
assert.deepEqual(red1, red2, 'el dibujo no puede cambiar en cada render');
assert.equal(red1.length, 70, 'deben dibujarse los 70 segmentos pedidos');
const apagados = red1.filter((s) => !s.activo).length;
assert.ok(apagados > 5 && apagados < 50, `la heterogeneidad debe verse (got ${apagados} apagados)`);

// El glicocálix tiene un tramo desprendido, que es el punto del M03.
const pelos = cepilloGlicocalix(90, 0.42, 0.66);
assert.equal(pelos.length, 90, 'deben dibujarse los 90 filamentos');
const rotos = pelos.filter((p) => !p.intacto).length;
assert.ok(rotos > 10, 'tiene que verse el tramo de glicocálix desprendido');
assert.ok(pelos[0].intacto && pelos[89].intacto, 'los extremos quedan intactos');

// La grilla cubre todo el lienzo.
const grilla = grillaMonitor(30);
assert.ok(grilla.includes(`L ${ANCHO},`), 'la grilla debe llegar al borde derecho');
assert.ok(!/NaN/.test(grilla), 'la grilla no puede tener valores inválidos');

// ---- Las cuatro trazas del monitor de la portada ----

// El ECG tiene que parecerse a una derivación II, no a un garabato.
const ecg = ecgDerivacionII(6);
const psEcg = dentroDelLienzo(ecg, 'ECG');
// Un ciclo: la R es el pico más alto (y mínimo), y hay una S por debajo de la línea de base.
const unCiclo = psEcg.slice(0, 101).map((p) => p[1]);
const base = ALTO / 2;
const rIdx = unCiclo.indexOf(Math.min(...unCiclo));
assert.ok(rIdx > 25 && rIdx < 40, `la R debe caer donde va el QRS (got índice ${rIdx})`);
assert.ok(base - unCiclo[rIdx] > 50, 'la R tiene que ser la deflexión más grande');
// La S viene después de la R y cruza por debajo de la línea de base.
const despuesDeR = unCiclo.slice(rIdx, rIdx + 10);
assert.ok(Math.max(...despuesDeR) > base, 'después de la R tiene que haber una S negativa');
// La P (antes del QRS) es chica, y la T (después) es intermedia.
const pMax = base - Math.min(...unCiclo.slice(8, 25));
const tMax = base - Math.min(...unCiclo.slice(48, 70));
const rMax = base - unCiclo[rIdx];
assert.ok(pMax > 0 && pMax < rMax * 0.3, `la P debe ser mucho menor que la R (P=${pMax.toFixed(1)}, R=${rMax.toFixed(1)})`);
assert.ok(tMax > pMax && tMax < rMax * 0.6, 'la T va entre la P y la R en amplitud');
// Seis ciclos, seis complejos.
let qrs = 0;
for (let i = 1; i < psEcg.length - 1; i++) {
  if (psEcg[i][1] < psEcg[i - 1][1] && psEcg[i][1] <= psEcg[i + 1][1] && base - psEcg[i][1] > 50) qrs++;
}
assert.equal(qrs, 6, `el ECG de 6 ciclos debe tener 6 QRS (got ${qrs})`);

// La pletismografía no tiene picos tan agudos como el ECG.
const pleth = pletismografia(6);
dentroDelLienzo(pleth, 'pletismografía');

// La curva del respirador: pico, meseta y caída a la PEEP.
const via = presionViaAerea(4, 10, 24, 30);
const psVia = dentroDelLienzo(via, 'presión en vía aérea');
const yDe = (p) => ALTO - 12 - (p / 40) * (ALTO - 24);
const ciclo = psVia.slice(0, 61).map((p) => p[1]);
assert.ok(Math.abs(Math.min(...ciclo) - yDe(30)) < 1.5, 'la rampa debe llegar al pico de 30');
// En la pausa inspiratoria la presión se queda quieta en la meseta.
const pausa = ciclo.slice(18, 25);
assert.ok(
  Math.max(...pausa) - Math.min(...pausa) < 1,
  'durante la pausa inspiratoria la presión tiene que estar plana'
);
assert.ok(Math.abs(pausa[3] - yDe(24)) < 1.5, 'la meseta debe quedar en 24');
// Y al final de la espiración vuelve cerca de la PEEP, nunca por debajo.
const finEspiracion = ciclo[ciclo.length - 1];
assert.ok(finEspiracion > yDe(14), 'al final de la espiración la presión baja hacia la PEEP');
assert.ok(finEspiracion <= yDe(10) + 0.5, 'la presión nunca puede caer por debajo de la PEEP');
// Una PEEP más alta levanta toda la curva.
const viaPeepAlta = presionViaAerea(4, 16, 28, 34);
const minAlta = Math.min(...puntosDe(viaPeepAlta).map((p) => p[1]));
assert.ok(minAlta < Math.min(...ciclo), 'subir la PEEP y el pico debe dibujar más arriba');

// La portada usa las cuatro trazas, cada una con su color de convención.
const homeFuente = readFileSync(new URL('../src/components/HomeHero.tsx', import.meta.url), 'utf8');
for (const fn of ['ecgDerivacionII', 'ondaArterial', 'pletismografia', 'presionViaAerea']) {
  assert.ok(homeFuente.includes(fn), `la portada debe usar ${fn}`);
}
assert.ok(homeFuente.includes("'#34D399'"), 'el ECG va en verde');
assert.ok(homeFuente.includes("'#FF5C7A'"), 'la presión arterial invasiva va en rojo');

// Cada módulo tiene su motivo asignado, y ninguno queda con el de otro.
const heroFuente = readFileSync(new URL('../src/components/ModuleHero.tsx', import.meta.url), 'utf8');
const mapa = heroFuente.match(/MOTIVO_POR_MODULO[^=]*=\s*\{([^}]*)\}/s)[1];
const asignados = [...mapa.matchAll(/(M\d\d):\s*'(\w+)'/g)].map((m) => [m[1], m[2]]);
assert.equal(asignados.length, 19, `los 19 módulos deben tener motivo (got ${asignados.length})`);
assert.equal(
  new Set(asignados.map((a) => a[1])).size,
  19,
  'cada módulo tiene que tener un motivo propio, no repetido'
);
for (const archivo of modulos) {
  const id = archivo.slice(0, 3);
  assert.ok(
    asignados.some((a) => a[0] === id),
    `${id} no tiene cabecera ilustrada asignada`
  );
}

// VNERi, verificado contra el texto completo (PMC11937472) el 2026-11-27.
assert.ok(
  GLOSARIO.VNERi.expansion.toLowerCase().includes('vascular norepinephrine responsiveness index'),
  'Glosario: VNERi es el indice de respuesta vascular a la noradrenalina, no un "vasoactive index"'
);
assert.ok(
  GLOSARIO.VNERi.formula.includes('bitartrato'),
  'Glosario: la formula del VNERi debe aclarar la sal, porque los cortes se calibraron en bitartrato'
);

// ---- Auditoria 2026-12-13: ninguna entrada invalida puede tranquilizar ----
// M15: con meseta <= PEEP la mecanica no se interpreta.
for (const presionMeseta of [0, 10, 23, 24]) {
  const r = simulateM15({ ...M15_PRESETS[0].inputs, peep: 24, presionMeseta });
  assert.equal(r.proteccion, 'no_interpretable', `M15 meseta ${presionMeseta} con PEEP 24 no se interpreta`);
  assert.equal(r.driving, null, 'M15 sin ΔP valida no se muestra un numero');
  assert.equal(r.compliance, null, 'M15 sin ΔP valida no hay distensibilidad');
  assert.equal(r.corPulmonale.puntaje, null, 'M15 sin ΔP valida no hay puntaje de VD');
  assert.ok(r.conductas.every((c) => c.titulo !== 'Ventilación protectora' || c.tono !== 'ok'), 'M15 invalido no va en verde');
}
assert.equal(simulateM15({ ...M15_PRESETS[0].inputs, vtMl: 0 }).proteccion, 'no_interpretable', 'M15 VT 0 no es protector');
assert.equal(simulateM15(M15_PRESETS[0].inputs).proteccion, 'protectora', 'M15 el escenario inicial sigue siendo protector');
// Meseta > 30 con ΔP chica: el encabezado tiene que coincidir con el detalle.
assert.equal(
  simulateM15({ ...M15_PRESETS[0].inputs, peep: 22, presionMeseta: 32 }).proteccion,
  'fuera',
  'M15 meseta 32 queda fuera de rango aunque la ΔP sea 10'
);
assert.equal(simulateM15({ ...M15_PRESETS[0].inputs, presionMeseta: 25 }).proteccion, 'limite', 'M15 ΔP 15 es zona limite');
// M15: alto flujo y VNI no heredan mecanica, PROSEVA, ROSE ni el puntaje de VD.
for (const soporte of ['alto_flujo', 'vni']) {
  for (const base of M15_PRESETS) {
    const r = simulateM15({ ...base.inputs, soporte });
    assert.equal(r.proteccion, 'no_aplica', `M15 ${soporte}: la mecanica no aplica`);
    assert.equal(r.driving, null, `M15 ${soporte}: sin ΔP`);
    assert.equal(r.corPulmonale.puntaje, null, `M15 ${soporte}: sin puntaje de VD`);
    assert.equal(r.pronoIndicado, false, `M15 ${soporte}: PROSEVA no aplica`);
    assert.ok(r.conductas.every((c) => c.tono === 'neutro'), `M15 ${soporte}: semaforo neutro`);
    assert.ok(!r.alerts.some((a) => /distensión|meseta|cor pulmonale|Volumen corriente/.test(a.titulo)), `M15 ${soporte}: sin alertas de mecanica`);
  }
}
// PROSEVA pedia ademas FiO2 >= 0,6 y PEEP >= 5.
assert.equal(simulateM15({ ...M15_PRESETS[0].inputs, pao2: 60, fio2: 0.5 }).pronoIndicado, false, 'M15 FiO2 0,5 no reproduce PROSEVA');
assert.equal(simulateM15({ ...M15_PRESETS[0].inputs, pao2: 72, fio2: 0.6 }).pronoIndicado, true, 'M15 PaFi 120 con FiO2 0,6 si');

// M09 vancomicina: cada aviso nombra la variable que lo activa.
const vanco = {
  farmaco: 'vancomicina',
  modalidad: 'continua_24h',
  conCarga: true,
  dosisCargaMg: 2000,
  dosisDiariaMg: 4000,
  pesoKg: 80,
  uClcrMlMin: 155,
  sepsisVdExp: true,
  ckrtEfluenteMlKgH: 0,
  adsorcion: 'ninguna',
  albuminaGdL: 2.8,
  micMgL: 1,
  bolsaMeropenem: 'cambio_6_8h',
};
const titulos = (r) => r.alerts.map((a) => a.title).join(' | ');
const vCont = simulateM09(vanco);
assert.ok(vCont.auc48OverMic > 400 && vCont.auc48Total < 600, 'M09 vanco: caso de la auditoria, AUC 520');
assert.equal(vCont.vancoEstado, 'en_rango', 'M09 vanco AUC 520 esta dentro de 400-600');
assert.ok(!/nefrotox/i.test(titulos(vCont)), 'M09 vanco AUC 520 en continua no dispara nefrotoxicidad');
assert.equal(vCont.umbralConcTotal, 25, 'M09 vanco continua: 25 mg/L equivale a AUC 600');
// La MIC cambia el cociente, no la exposicion.
const vMic2 = simulateM09({ ...vanco, micMgL: 2 });
assert.equal(vMic2.auc48Total, vCont.auc48Total, 'M09 la MIC no cambia el AUC');
assert.equal(vMic2.vancoEstado, 'cociente_bajo_por_mic', 'M09 MIC 2 con AUC 520 no es simple subexposicion');
assert.notEqual(simulateM09({ ...vanco, micMgL: 0.5 }).vancoEstado, 'sobreexposicion', 'M09 MIC 0,5 no crea toxicidad');
assert.equal(simulateM09({ ...vanco, dosisDiariaMg: 2000 }).vancoEstado, 'subexposicion', 'M09 AUC < 400 es subexposicion');
// Con AUC > 600 manda la toxicidad, aunque la MIC alta baje el cociente.
const vTox = simulateM09({ ...vanco, uClcrMlMin: 60, micMgL: 4 });
assert.ok(vTox.auc48Total > 600 && vTox.auc48OverMic < 400, 'M09 caso inverso: AUC alta y cociente bajo');
assert.equal(vTox.vancoEstado, 'sobreexposicion', 'M09 la toxicidad se juzga por AUC, no por AUC/MIC');
// Intermitente: AUC en rango con valle > 20 avisa por el valle y lo dice.
const vInt = [20, 25, 30, 35, 40, 50, 60]
  .flatMap((uClcrMlMin) => [1000, 1250, 1500, 2000].map((dosisDiariaMg) => simulateM09({ ...vanco, modalidad: 'bolo_30m', pesoKg: 120, uClcrMlMin, dosisDiariaMg })))
  .filter((r) => r.auc48Total <= 600 && r.troughTotal48h > 20);
assert.ok(vInt.length > 0, 'M09 debe existir un caso intermitente con valle > 20 y AUC <= 600');
for (const r of vInt) {
  assert.notEqual(r.vancoEstado, 'sobreexposicion');
  assert.ok(/valle/i.test(titulos(r)), 'M09 el aviso por valle tiene que nombrar el valle');
}
assert.ok(!/valle/i.test(titulos(simulateM09({ ...vanco, uClcrMlMin: 40 }))), 'M09 en infusion continua no se habla de valle');
// Pip/tazo 18 g de mezcla = 16 g de piperacilina (4 g + 0,5 g).
assert.equal(M09_PRESETS[0].inputs.dosisDiariaMg, 16000, 'M09 el motor recibe piperacilina, no la mezcla');

// M05: si la PPV no es valida, Eadyn no puede sostener una conclusion.
const eadynBase = { ...M05_PRESETS[0].inputs, ppv: 11, svv: 12 };
assert.equal(simulateM05(eadynBase).alertaDesteteNa, true, 'M05 Eadyn 0,92 con PPV valida si avisa');
for (const falla of [{ sinusalVmVt8: false }, { disfuncionVd: true }, { piaAlta: true }]) {
  const r = simulateM05({ ...eadynBase, ...falla });
  assert.equal(r.eadynInterpretable, false, `M05 ${Object.keys(falla)} anula la lectura de Eadyn`);
  assert.equal(r.alertaDesteteNa, false, `M05 ${Object.keys(falla)} inhibe la alerta de destete`);
  assert.ok(Math.abs(r.eadyn - 11 / 12) < 1e-9, 'M05 el cociente se conserva como explicacion');
}
const optp = simulateM05(M05_PRESETS.find((p) => p.id === 'anciano_rigido').inputs);
const optpHta = simulateM05({ ...M05_PRESETS[0].inputs, pas: 100, pad: 52, htaCronica: true });
assert.ok(!/28,6% en hipertensos/.test(JSON.stringify([optp.alerts, optpHta.alerts])), 'M05 OPTPRESS: 39,3 vs 28,6 es la poblacion general');

// Contenido: ningun caso puede quedar sin explicacion al revelarlo.
{
  const { readFileSync: leer } = await import('node:fs');
  const datos = JSON.parse(leer(new URL('../src/data/generated/modules.json', import.meta.url), 'utf8'));
  const vacios = datos.flatMap((m) => m.casosError).filter((c) => !c.resolucion?.trim()).map((c) => c.id);
  assert.deepEqual(vacios, [], `Casos sin resolucion: ${vacios.join(', ')}`);
}

// Preguntas ya revisadas: ni la letra ni el largo pueden delatar la correcta.
{
  const { readFileSync: leer } = await import('node:fs');
  const datos = JSON.parse(leer(new URL('../src/data/generated/modules.json', import.meta.url), 'utf8'));
  const REVISADOS = {
    M01: 6, M02: 6, M03: 4, M04: 6, M05: 7, M06: 4, M07: 6, M08: 6, M09: 7, M10: 6, M11: 6, M12: 10, M14: 8, M15: 8, M16: 8, M17: 8, M18: 8, M19: 8, M20: 8,
  };
  for (const [id, total] of Object.entries(REVISADOS)) {
    const preguntas = datos.find((m) => m.id === id).mcqs;
    assert.equal(preguntas.length, total, `${id} debe tener ${total} preguntas`);
    for (const letra of 'ABCDE') {
      const n = preguntas.filter((q) => q.correcta === letra).length;
      assert.ok(n >= Math.floor(total / 5) && n <= Math.ceil(total / 5), `${id}: la letra ${letra} es correcta ${n} veces`);
    }
    let masLarga = 0;
    for (const q of preguntas) {
      assert.ok(q.justificacion.length > 200, `${q.id} sin justificacion`);
      const largos = q.opciones.map((o) => o.texto.length);
      const correcta = q.opciones.find((o) => o.letra === q.correcta).texto.length;
      if (correcta === Math.max(...largos) && largos.filter((l) => l === correcta).length === 1) masLarga += 1;
      assert.ok(Math.max(...largos) <= 1.4 * Math.min(...largos), `${q.id}: opciones de largo muy desigual`);
    }
    assert.ok(masLarga <= Math.ceil(total * 0.3), `${id}: la correcta es la mas larga en ${masLarga} preguntas`);
  }
}

console.log(
  `OK verify-engines: M03(ALI=${aliA.aliDirecto}/IFC=${aliA.ifcPalacios}), M05(VNERi=${m05Bit.vneri?.toFixed(2)}, PIA block=OK, Guyton punto sobre ambas curvas), M09(ARC ${m09Cont.pctFt4xMic_24_48.toFixed(0)}% vs ${m09Bolus.pctFt4xMic_24_48.toFixed(0)}%, Cefepime trough=${cefLra.troughTotal48h.toFixed(1)} mg/L), M14(hemocultivos ${m14Ok.rendimientoFinal.toFixed(1)}% vs ${m14Mal.rendimientoFinal.toFixed(1)}%), M15(PCP=${m15Trampa.pcpKg.toFixed(0)} kg, VT=${m15Trampa.vtPorKgPcp.toFixed(1)} mL/kg, cor pulmonale ${m15Vd.corPulmonale.puntaje}/4), M16(NDM ${m16Ndm.activas.length} activas / ${m16Ndm.noActivas.length} no activas), M17(${m17Shock.kcalKgDia} kcal/kg en shock, basal ${m17Trans.basalUi} U, PACER plaquetas=${m17Pacer.transfundirPlaquetas}), M18(qSOFA ${m18Emb.qsofa} vs qSOFA-P ${m18Emb.qsofaP} en la embarazada, PAM anciano=${m18Anc.pam.toFixed(0)}), M19(Caso 1 → ${m19Caso1.subtipo.nombre}, ${activas.length}/5 banderas), M20(codificación 30%→${m20Cod.mortalidadAparente.toFixed(0)}%, Epic ${m20Epic.alertasPorSepsisDetectada.toFixed(1)} alertas/sepsis), Glosario(${Object.keys(GLOSARIO).length} siglas, ${clavesPedidas} referencias desde los simuladores)`
);
