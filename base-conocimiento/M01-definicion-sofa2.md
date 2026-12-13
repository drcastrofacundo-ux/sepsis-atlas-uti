---
id: M01
titulo: "Definición Moderna, SOFA-2, Fisiología de la Falla Orgánica y Síndrome Post-Sepsis"
subtitulo: "De Sepsis-3 y SSC 2026 a la recalibración SOFA-2 (Ranzani JAMA 2025), límites de la IA y secuelas post-UCI"
ultima_actualizacion: 2026-11-25
piloto_fase2: false
fuentes_nlm:
  - "General"
  - "SOFA-2"
  - "2026"
  - "Actualizaciones ChatGPT"
fuentes_vault:
  - "04-Recursos/Papers/MOC Sepsis.md"
  - "01-Clínica/Sepsis y shock séptico.md"
  - "Sepsis y Shock Septico/ (SOFA-2, Singer 2026, Post-sepsis)"
palabras_clave:
  - Sepsis-3
  - SSC 2026
  - ESICM 2025
  - SOFA-2
  - Ranzani 2025
  - Bai 2026
  - qSOFA
  - ECMO
  - AUPRC
  - Singer 2026
  - post-sepsis
---

# M01 — Definición Moderna, SOFA-2, Fisiología de la Falla Orgánica y Síndrome Post-Sepsis

---

## 1. Capa Base — Desde cero (Conceptos, Criterios y Fundamentos)

### 1.1 Qué es sepsis hoy (Sepsis-3 a SSC 2026)
Desde el consenso **Sepsis-3 (*JAMA* 2016)**, la **sepsis** se define operativamente como una **disfunción orgánica potencialmente mortal causada por una respuesta desregulada del huésped a una infección** — abandonando definitivamente los antiguos criterios inespecíficos de SRIS.

- **Criterio operativo clínico:** sospecha o confirmación de infección + un incremento agudo **$\Delta\text{SOFA} \ge 2\text{ puntos}$** respecto al estado basal (asumido $0$ si se desconoce), equivalente a una mortalidad intrahospitalaria basal $\ge 10\%$.
- **Shock séptico:** subgrupo de sepsis en el que persisten anomalías circulatorias y celulares/metabólicas profundas capaces de elevar sustancialmente la mortalidad:
  1. Requerimiento de **vasopresores** para sostener $\text{PAM} \ge 65\text{ mmHg}$, **y**
  2. **Lactato sérico $> 2\text{ mmol/L}$** ($> 18\text{ mg/dL}$) **pese a una resucitación volémica adecuada** ($\text{mortalidad hospitalaria}>40\%$).

### 1.2 Herramientas de cribado vs. puntaje de falla orgánica
| Herramienta | Propósito real | Rendimiento y límite crítico | Uso recomendado (SSC 2026) |
| :--- | :--- | :--- | :--- |
| **qSOFA** ($\text{FR}\ge 22$, $\text{PAS}\le 100$, $\text{GCS}<15$) | Alerta rápida fuera de UCI | **Sensibilidad pobre** ($51\%$ para mortalidad fuera de UCI, `PMID 29404582`) | **Nunca usar como regla de exclusión** ni herramienta única de tamizaje |
| **NEWS2 / SIRS** | Cribado temprano de deterioro | Mayor sensibilidad inicial en urgencias/piso | Útil para disparar evaluación clínica rápida, sin definir sepsis por sí solo |
| **SOFA / SOFA-2** | Cuantificación objetiva de disfunción multiorgánica | Evalúa $6$ sistemas ($0\text{–}4$ puntos c/u; $0\text{–}24$ totales) | Diagnóstico operativo de disfunción orgánica ($\Delta \ge 2$) y seguimiento en UCI |

---

## 2. Capa Profundidad R2–R3 y Frontera (2022–2026)

### 2.1 Guías Internacionales 2025–2026 y Shock Refractario
- **Surviving Sepsis Campaign (SSC) 2026 (`PMID 41869847`):** actualización mayor con **$129$ declaraciones ($46$ nuevas)**. Destacan:
  - Antimicrobianos $< 1\text{ h}$ en shock/sepsis probable y $< 3\text{ h}$ en sepsis posible sin shock; infusión prolongada/continua de $\beta$-lactámicos tras carga = recomendación fuerte, certeza alta; antibióticos antianaeróbicos solo dirigidos ([M09](#module-M09)).
  - **Sedación durante el prono vigil:** deprime el impulso respiratorio y puede ocultar el fracaso y demorar la intubación. *Pendiente de verificar:* que la SSC 2026 la prohíba de forma expresa; en las fuentes abiertas revisadas solo consta que sugiere considerar el prono vigil.
  - Alerta sobre **oximetría de pulso en piel oscura** ([M04](#module-M04)) y metas de PAM individualizadas/conservadoras en $\ge 65\text{ años}$ ([M05](#module-M05)).
- **Consenso ESICM 2025 (`PMID 41236566`):** armoniza fisiología de reanimación inicial, evaluación hemodinámica dinámica y vigilancia de congestión.
- **Shock séptico refractario (análisis secundario exploratorio de ANDROMEDA-SHOCK-2, `PMID 42467247`):** después de $6\text{ h}$ de reanimación, **equivalente de noradrenalina $> 0{,}5\ \mu\text{g/kg/min}$ + llenado capilar $> 3\text{ s}$ + lactato que no baja** identificó $53$ de $1.363$ pacientes, con mortalidad de **$73{,}6\%$** ($\text{LR}+ 8{,}12$). Con la dosis sola fue de $47{,}9\%$. Falta validación externa.

### 2.2 SOFA-2 (Ranzani, Singer, Rhodes et al., *JAMA* 2025, `PMID 41159833`)
Tras casi 30 años desde el SOFA original (Vincent 1996), el score **SOFA-2** fue desarrollado y validado en **$10$ cohortes de $9$ países ($1.319$ UCIs, $3{,}34$ millones de admisiones entre 2014 y 2023)** para reflejar el soporte orgánico contemporáneo (cánula nasal de alto flujo, VNI, ECMO VV/VA, TRR moderna, delirio farmacológico y estandarización de vasopresores):

- **Desempeño estadístico oficial (cohorte Ranzani 2025):**
  - **AUROC mortalidad (evaluación en 2 etapas):** **SOFA-2 $0{,}79$ (IC95% $0{,}76\text{–}0{,}81$)** vs **SOFA-1 $0{,}77$ ($0{,}74\text{–}0{,}81$)**.
  - **Promedio longitudinal días 1–7:** **$\text{AUROC } 0{,}87$** ($0{,}80\text{–}0{,}92$); **pico máximo:** **$\text{AUROC } 0{,}84$**.
  - **Razón de momios por $+1$ punto:** **$\text{OR } 1{,}378$ (IC95% $1{,}375\text{–}1{,}381$)**.
  - **Reclasificación frente a SOFA-1:** $49\%$ igual puntaje (mortalidad $4{,}7\%$), $40\%$ menor puntaje ($8{,}6\%$), $11\%$ mayor puntaje ($13{,}5\%$).
  - *Corrección de auditoría Ítem #11:* las cifras de **$\text{AUROC } 0{,}829$ vs $0{,}796$** pertenecen a la validación externa independiente en MIMIC-IV por **Bai et al. (2026)** (en **Taiwán** fue de $0{,}78$ con ambas versiones, `PMID 42542312`), no al trabajo original de Ranzani.

#### Tabla Completa de Criterios SOFA-2 (0–24 puntos; peor valor de 24 h; Día 1 faltante = 0; Días 2–7 LOCF)
| Sistema Orgánico | 0 pts | 1 pt | 2 pts | 3 pts | 4 pts | Reglas Críticas R3 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Cerebral** | GCS $15$ | GCS $13\text{–}14$ **o** fármacos para delirium | GCS $9\text{–}12$ | GCS $6\text{–}8$ | GCS $3\text{–}5$ / mioclonías | En sedado: usar **último GCS pre-sedación** ($0$ si desconocido), nunca GCS $3$ ficticio |
| **Respiratorio** ($\text{PaFi}$ / $\text{SpFi}$) | $> 300$ | $\le 300$ | $\le 225$ ($\text{SpO}_2/\text{FiO}_2 \le 250$) | $\le 150$ (o $\text{SpFi}\le 200$) **+ soporte ventilatorio avanzado** | $\le 75$ (o $\text{SpFi}\le 120$) **+ soporte avanzado o ECMO** | **Sin soporte avanzado (HFNC/VNI/VMi), el máximo es $2$ pts** aunque $\text{PaFi} \le 150$. **ECMO-VV = 4 resp / 0 CV** |
| **Cardiovascular** (**NE+Epi BASE!**) | $\text{PAM}\ge 70$ sin drogas | $\text{PAM}<70$ sin drogas | **NE+Epi base $\le 0{,}2\ \mu\text{g/kg/min}$** o cualquier otro vasopresor/inotrópico | **$>0{,}2\text{ a }\le 0{,}4$** o dosis baja $+ 2.^\circ$ vasoactivo | **$>0{,}4$** o dosis media $+ 2.^\circ$ vasoactivo o soporte mecánico | **Conversión obligatoria a BASE** (`1 : 2,00 : 1,89 : 1,22`, [M06](#module-M06)). **ECMO-VA = 4 CV + 4 resp** |
| **Hepático** ($\text{Bb mg/dL}$) | $\le 1{,}2$ | $\le 3{,}0$ | $\le 6{,}0$ | $\le 12{,}0$ | $> 12{,}0$ | Equivalencia $\text{SI}$ ($\mu\text{mol/L}$) según tabla original |
| **Renal** | $\text{Cr} \le 1{,}20$ | $\text{Cr}\le 2{,}0$ o diuresis $<0{,}5\text{ mL/kg/h}\ 6\text{–}12\text{ h}$ | $\text{Cr}\le 3{,}5$ o $<0{,}5\ \ge 12\text{ h}$ | $\text{Cr}>3{,}5$ o $<0{,}3\ \ge 24\text{ h}$ o anuria $\ge 12\text{ h}$ | **TRR** o criterios objetivos de TRR | Incluye explícitamente criterios objetivos para evitar sesgo por práctica de inicio de diálisis |
| **Hemostasia** ($\text{Plaq }\times 10^3/\mu\text{L}$) | $> 150$ | $\le 150$ | $\le 100$ | $\le 80$ *(ajustado vs SOFA-1)* | $\le 50$ *(ajustado vs SOFA-1)* | Evaluar además tendencia SIC/SIC-2 ([M08](#module-M08)) |

- **Sistemas evaluados y excluidos en SOFA-2:** los puntajes **gastrointestinal** (estudio ASDI, `n = 406.469`, sin asociación consistente incremental) e **inmunológico** (relación compleja en U de leucocitos) fueron **excluidos formalmente** tras evaluación empírica.

### 2.3 Lectura crítica de ECAs, Modelos de IA en UCI y Síndrome Post-Sepsis
- **Por qué fallan los grandes ECAs de sepsis (Singer & Vincent 2026):** analizan tres razones clave de resultados neutros repetidos: (1) **alta no adherencia a protocolos** complejos, (2) **heterogeneidad del efecto individual del tratamiento (ITE)** — un promedio neutro en ensayos como **BaSICS** o **EGDT** puede mezclar quintiles extremos beneficiados (**Q1 vs Q5**) con grupos dañados, y (3) tiempos de intervención biológicamente tardíos.
- **La IA predictiva rinde peor en UCI (*JAMA Netw Open* 2026, `PMID 41945342`; $198.494$ internaciones, 9 hospitales):** para Sepsis-3 a 8 h, el $\text{AUROC}$ fue de **$0{,}90$ en la guardia, $0{,}82$ en sala y $0{,}76$ en UCI**. Los autores lo atribuyen a la **compresión del riesgo**: en UCI casi todos están alterados. En el **conjunto del hospital** (no en UCI), el $\text{AUROC}$ fue de $0{,}89$ con $\text{AUPRC } 0{,}24$; con el umbral elegido, el valor predictivo positivo fue de $11{,}4\%$, la tasa de falsos positivos de $19{,}3\%$ y hubo que evaluar $8{,}7$ internaciones por cada sepsis. Al contar solo predicciones previas al primer pedido de lactato, el $\text{AUROC}$ bajó a $0{,}75$ (el $\text{AUPRC}$ subió a $0{,}38$).
- **Síndrome Post-Sepsis y Morbimortalidad Tardía (2024–2026):**
  - **¿Es la sepsis o es haber estado crítico? (Arbous et al. 2024, $n = 29.997$ sobrevivientes de UTI apareados):** mortalidad a 3 años **32,7% con sepsis vs 33,6% con infección no séptica ($\text{aHR } 1{,}00$)**, y la calidad de vida tampoco difiere entre sobrevivientes con y sin sepsis (revisión sistemática 2025, 33 estudios). Casi nada de lo que llamamos "síndrome post-sepsis" es específico de la sepsis: es infección grave más estadía en UTI.
  - **Contra la población general, el exceso es enorme y máximo en los que llegaron sanos (Inghammar 2024, cohorte sueca):** mortalidad de los meses 2 a 12 **$\text{HR } 17{,}5$ en previamente sanos vs $2{,}9$ en comórbidos**. La causa dominante del exceso tardío es la **infección ($\text{HR } 6{,}3$)**, con reingreso infeccioso aumentado más de 5 años después: la huella epidemiológica de la inmunosupresión persistente.
  - **Secuelas específicas:** incremento dosis-dependiente de **demencia tardía** (**Sun 2025**, $\text{HR } 1{,}59$, `PMID 40319710`), exceso de eventos cardiovasculares mayores (**MACE**) incluso en adultos jóvenes **$\le 45\text{ años}$ ($\text{HR } 2{,}51$, Wu 2025)** y vulnerabilidad infecciosa/funcional prolongada (**Flick 2026**).
  - **Clínicas de seguimiento post-UCI:** **ENCOMPASS** (*JAMA Intern Med* 2025, *stepped-wedge*, $n = 3.548$) no cambió el compuesto reingreso o muerte a 90 días (48,2% vs 48,0%): bajó la mortalidad al margen (17,3% vs 20,5%) **a costa de más reingresos**, y el compuesto los canceló. El ensayo de **monitoreo remoto 2026** fue negativo, con señal de **daño en $\ge 65$ años**. La SSC 2026 sugiere ofrecer seguimiento con certeza baja. Mejorar secuelas exige prevención *intra-UCI* (evitar sobrecarga, delirium, sedación profunda y debilidad) más que consultas tardías.
  - **Lo accionable al alta, con datos que ya están en la epicrisis:**
    - **Subtipos de sobreviviente con 3 variables (Flick 2026, análisis secundario de CLOVERS, $n = 1.368$):** índice de Charlson, días de internación y destino al alta separan cinco subtipos con mortalidad a 3 meses de **5,1% a 45,5%**; "bajo estado funcional" ($\text{OR } 11{,}1$) y "basal enfermo con enfermedad severa" ($\text{OR } 9{,}7$). Predicen muerte y discapacidad pero **no reingreso**: son fenómenos con determinantes distintos.
    - **Epicrisis escrita para el paciente y su médico de cabecera:** nombrar la palabra "sepsis", listar secuelas esperables (debilidad, fatiga, deterioro cognitivo, riesgo de reinfección) y qué se vigila. Es una declaración de buena práctica de la SSC 2026 y cuesta cinco minutos.
    - **Rehabilitación física a quien estuvo más de 48 h en VM invasiva** (señal consistente en cohortes, con probable confusión por indicación) y **seguimiento cardiovascular del sobreviviente joven** ($\le 45$ años, ver M07).
  - **Debilidad adquirida e inmunosupresión persistente:** sin desenlaces duros nuevos 2024–2026. La debilidad mejora sobre todo en los primeros 3–6 meses y después hace meseta (ventana para concentrar la rehabilitación). El PICS sigue sin definición operativa; lo nuevo es mecanístico (subpoblaciones monocitarias inmunosupresoras por *single-cell*), y los marcadores clásicos (mHLA-DR bajo sostenido, linfopenia persistente) no se validaron 2024–2026 contra desenlaces post-alta. No pedirlos para decidir el seguimiento.


### Novedades del barrido anual 2025–2026 (PubMed + avisos de correo, leídas en abstract)
> Agregadas el 2026-11-26 desde el abstract de PubMed (no el texto completo). Cada una lleva su PMID. Lista completa de candidatos en `candidatos-pubmed-correo.md`.

- **PRONTO** (*Lancet Respir Med* 2026, ECA en 20 guardias del Reino Unido, $n = 5.453$ analizados): sumar **procalcitonina rápida al NEWS2** no cambió el inicio de antibióticos IV a las 3 h (48,4% vs 48,2%) y fue no inferior en mortalidad a 28 días (13,6% vs 16,6%). La procalcitonina no frena antibióticos en la guardia, pero tampoco daña. `PMID 41881047`
- **APT-Sepsis** (*N Engl J Med* 2026, ECA por conglomerados en Malawi y Uganda, 431.394 partos): un programa de higiene de manos, prevención y detección precoz con el paquete **FAST-M** (fluidos, antibióticos, control de foco, traslado, monitoreo) redujo el compuesto de muerte, casi-muerte o infección grave materna (1,4% vs 1,9%; RR 0,68). Es el primer ECA grande de **sepsis obstétrica**, hueco del mapa de cobertura. `PMID 41259754`
- **Paquete de la hora 1 prehospitalario** (*Crit Care Med* 2026, ECA por conglomerados, $n = 381$): no redujo la mortalidad a 28 días (22% vs 27%; RR 0,81; IC95% 0,61–1,08), con desbalance de enrolamiento entre centros. `PMID 42573415`
- **El panorama de los ECAs de sepsis** (*Crit Care* 2026, 62 ECAs, $n = 36.739$): ningún dominio mostró beneficio de mortalidad agrupado — reanimación (RR 0,88; 0,77–1,01), cantidad de fluidos (0,96), tipo de fluido (0,95), vasopresores (0,97), corticoides (0,92; 0,84–1,00) y vitamina C (0,95). Refuerza la sección de por qué fallan los ECAs. `PMID 43074020`
- **Metagenómica clínica — DigiSep** (*Intensive Care Med* 2026, ECA en 24 UTI alemanas, $n = 389$): sumar mNGS a la microbiología estándar no mejoró el primario DOOR/RADAR; en secundarios hubo menos días de VM (6,6 vs 9,3), resolución más rápida del shock y mejor calidad de vida a 90 días, sin diferencia de costos. Señal, no indicación. `PMID 42377463`
- **Fragilidad post-UTI en mayores de 65 con shock séptico** (*Crit Care Med* 2026, post hoc de un ECA de metas de PAM): de 339 sobrevivientes a 90 días, el **36% quedó con fragilidad severa** (CFS $\ge 7$). Se asoció a la fragilidad previa (aOR 2,03 por punto de CFS), al SOFA y al uso de corticoides (aOR 1,72). `PMID 42584186`
- **Factores pronósticos en shock séptico** (*Lancet Respir Med* 2026, metaanálisis de 95 estudios, 4,8 millones de pacientes, 95% observacionales). `PMID 41619747`

---

## 3. Mitos vs. Evidencia — Cómo NO sobreinterpretarlo

1. **Mito: "qSOFA negativo (< 2) descarta sepsis."**
   - **Realidad:** fuera de UCI, la sensibilidad para mortalidad es de apenas **$51\%$** (`PMID 29404582`); sirve únicamente como alerta de mal pronóstico rápido en urgencias, jamás para descartar sepsis.
2. **Mito: "En SOFA-2, un paciente sedado en asistencia respiratoria puntúa GCS = 3 (4 puntos cerebrales) y un paciente con PaFi 120 con cánula nasal simple puntúa 3 puntos respiratorios."**
   - **Realidad (Ranzani *JAMA* 2025):** en pacientes sedados se utiliza el **último GCS pre-sedación** ($0$ si desconocido); y en respiratorio **sin soporte avanzado (HFNC/VNI/VM)** el máximo puntaje posible es **$2$**, aunque la $\text{PaFi}$ sea $\le 150$!
3. **Mito: "Cargar la dosis de noradrenalina en bitartrato directo al calculador SOFA-2 sin convertir a base."**
   - **Realidad (Ítem #11):** duplica falsamente la dosis, pasando erróneamente de CV $2$ ($\le 0{,}2$) a CV $4$ ($> 0{,}4$).
4. **Mito: "Cada 48 horas debemos disparar alerta de protocolo si ΔSOFA ≥ 2 respecto al ingreso, o confiar en algoritmos de IA con AUROC 0,94."**
   - **Realidad (Ítem #8e & *JAMA Netw Open* 2026):** no existe regla validada de re-alarma rígida a las 48 h; y en UCI la discriminación del modelo estudiado bajó a **$\text{AUROC } 0{,}76$** (`PMID 41945342`).
5. **Mito: "La sedación suave ayuda al paciente hipoxémico a tolerar el prono vigil."**
   - **Realidad:** puede deprimir la respiración y demorar una intubación necesaria. Si no tolera el prono vigil, hay que reevaluar el soporte y no sedarlo para que aguante. (La prohibición expresa de la SSC 2026 está pendiente de verificar.)

---

## 4. Especificación del Simulador / Atlas Interactivo

- **Nombre UI:** *Calculadora Inteligente SOFA-1 vs. SOFA-2 (Conversor NE Base/Sal + ECMO + Sedación)*
- **Controles:** 6 selectores orgánicos + `Formulación NA` (`Base` / `Bitartrato 2:1` / `Bitartrato anhidro 1,89:1` / `HCl 1,22:1`), `Soporte ventilatorio avanzado` (`Ninguno` / `HFNC-VNI-VMi` / `ECMO-VV` / `ECMO-VA`), `Paciente sedado + último GCS previo`, `TRR activa`.
- **Salidas:** puntaje SOFA-2 exacto ($0\text{–}24$) comparado lado a lado contra SOFA-1, mostrando qué órganos reclasifican ($40\%$ baja / $11\%$ sube, Ranzani 2025), advertencia automática si $\text{PaFi} \le 150$ sin soporte avanzado (tope $2$ pts) o ECMO-VA ($4$ CV + $4$ Resp), y calculadora educativa de compresión **AUROC vs AUPRC** en UCI.
- **SVG:** mapa interactivo de 6 órganos mostrando diferencias exactas SOFA-1 vs SOFA-2 y reglas especiales.

---

## 5. Actividades de Entrenamiento (SATI)

### 5.1 Preguntas de Opción Múltiple (estilo Examen Integrador SATI — 5 opciones)

**Pregunta 1.** Mujer de $62\text{ años}$ con neumonía bilateral, sin delirium. Respira con máscara con reservorio, sin alto flujo ni ventilación no invasiva, con $\text{PaO}_2/\text{FiO}_2\ 130$. Recibió midazolam para un procedimiento y ahora tiene $\text{GCS } 8$; antes de la sedación era de $14$. Está con noradrenalina a $0{,}30\ \mu\text{g/kg/min}$, calculada como **bitartrato monohidrato**, sin otro vasoactivo. ¿Qué puntaje de **SOFA-2** corresponde a los componentes respiratorio, cardiovascular y cerebral?
- A) Respiratorio 3, cardiovascular 2, cerebral 1.
- B) Respiratorio 2, cardiovascular 2, cerebral 1.
- C) Respiratorio 2, cardiovascular 3, cerebral 1.
- D) Respiratorio 2, cardiovascular 2, cerebral 3.
- E) Respiratorio 3, cardiovascular 3, cerebral 3.

**Pregunta 2.** En la validación original, **SOFA-2** obtuvo un AUROC de $0{,}79$ (IC95% $0{,}76\text{–}0{,}81$) para mortalidad en UTI, frente a $0{,}77$ ($0{,}74\text{–}0{,}81$) del SOFA original. ¿Cuál es la mejor interpretación para el trabajo diario?
- A) Permite estimar con precisión la mortalidad de cada paciente el día del ingreso a la UTI.
- B) Predice mucho mejor, y por eso conviene usarlo para decidir cuándo limitar el soporte.
- C) Como la diferencia es chica, los puntajes de ambas versiones se pueden intercambiar.
- D) Discrimina parecido; su aporte principal es describir mejor el soporte orgánico actual.
- E) Al sumar los dominios intestinal e inmune, detecta fallas que el original no medía.

**Pregunta 3.** El hospital evalúa un modelo de alerta de sepsis. Un estudio en $198.494$ internaciones informa, para Sepsis-3 y en el conjunto del hospital, un $\text{AUROC}$ de $0{,}89$ y, con el umbral elegido, una sensibilidad de $82\%$ y un valor predictivo positivo de $11{,}4\%$. En las predicciones a $8\text{ h}$, el $\text{AUROC}$ fue de $0{,}90$ en la guardia y de $0{,}76$ en la UTI. ¿Qué conclusión es la más adecuada antes de instalarlo en la UTI?
- A) La mayoría de las alertas serían falsas; hay que probarlo primero en silencio en esta UTI.
- B) El AUROC de 0,89 significa que acertaría en casi nueve de cada diez alertas que emita.
- C) La sensibilidad del 82 % permite descartar sepsis cuando el sistema no emite una alerta.
- D) El AUROC menor en la UTI se corrige bajando el umbral hasta igualar el de la guardia.
- E) El valor predictivo del 11 % mejoraría al usarlo en salas con menos casos de sepsis.

**Pregunta 4.** Dos cohortes siguieron a sobrevivientes de sepsis tratados en UTI. Una los comparó con sobrevivientes de UTI con **infección sin sepsis**: la mortalidad a 3 años fue de $32{,}7\%$ vs $33{,}6\%$ ($\text{aHR } 1{,}00$). La otra los comparó con la **población general**: entre los meses 2 y 12 el $\text{HR}$ de muerte fue de $3{,}0$. ¿Qué lectura concilia mejor los dos resultados?
- A) El segundo estudio está sesgado, porque el primero demuestra que no hay exceso de riesgo.
- B) La sepsis causa por sí sola ese exceso, porque el segundo estudio incluyó más controles.
- C) El riesgo desaparece al año, y por eso no se lo detecta en el seguimiento a tres años.
- D) Los resultados se contradicen y no permiten orientar el seguimiento después del alta.
- E) El exceso de riesgo existe, pero no parece propio de la sepsis frente a otra infección grave.

**Pregunta 5.** Varón de $74\text{ años}$ con fiebre, confusión y probable foco urinario. Tiene $\text{PA } 82/44\text{ mmHg}$ después del primer bolo, lactato $4{,}1\text{ mmol/L}$ y **NEWS2** de $10$. La procalcitonina rápida es de $0{,}2\text{ ng/mL}$. Los síntomas empezaron hace $5\text{ h}$. ¿Qué conducta es la más adecuada?
- A) Esperar una segunda procalcitonina a las 6 h y decidir el antibiótico según cómo cambie.
- B) Diferir el antibiótico hasta tener el urocultivo, porque el valor bajo aleja una bacteriana.
- C) Tomar cultivos e iniciar el antibiótico ahora; la procalcitonina baja no descarta sepsis.
- D) Iniciar solo vasopresores y buscar otra causa, porque el valor bajo descarta la infección.
- E) Dar una dosis única de antibiótico y suspenderlo si la segunda procalcitonina sigue baja.

**Pregunta 6.** Mujer de $58\text{ años}$, previamente sana, internada en sala por neumonía. Tiene $\text{FR } 24\text{/min}$, $\text{PA } 108/60\text{ mmHg}$ y $\text{GCS } 15$: **qSOFA** de $1$. Además presenta $\text{PaO}_2/\text{FiO}_2\ 210$ con oxígeno por máscara, creatinina $2{,}3\text{ mg/dL}$ (previa $0{,}8$), bilirrubina $1{,}0\text{ mg/dL}$ y plaquetas $140.000/\text{mm}^3$. ¿Qué corresponde concluir?
- A) No tiene sepsis, porque el qSOFA es menor de 2; corresponde repetirlo en seis horas.
- B) Tiene una infección sin sepsis, porque no está hipotensa ni tiene alterado el sensorio.
- C) No se puede definir hasta tener el lactato, que es parte del criterio de sepsis actual.
- D) Tiene sepsis, porque hay infección y el SOFA subió 2 o más; el qSOFA no la descarta.
- E) Tiene shock séptico, porque la falla renal aguda equivale a hipoperfusión persistente.

<details>
<summary>Ver respuestas y justificación (Preguntas 1–6)</summary>

1. **Respuesta correcta: B.** **Respiratorio 2:** con $\text{PaFi} \le 150$, los 3 puntos exigen soporte ventilatorio avanzado (alto flujo, VNI o ventilación invasiva); la máscara con reservorio no lo es. **Cardiovascular 2:** $0{,}30$ de bitartrato equivale a $0{,}15\ \mu\text{g/kg/min}$ de base, y el corte es $0{,}2$. **Cerebral 1:** se usa el último GCS previo a la sedación. **Los errores:** A y E puntúan la PaFi sin mirar el soporte; C y E puntúan la sal como si fuera base; D y E puntúan el efecto del midazolam como disfunción cerebral. **Fuente:** SOFA-2 (`PMID 41159833`). **Para la guardia:** un 2 respiratorio no significa que esté bien. Una PaFi de $130$ con reservorio necesita una decisión sobre el soporte, no solo un número.
2. **Respuesta correcta: D.** La ventaja en discriminación es chica y los intervalos se superponen. Lo que cambió son los umbrales y las variables, para reflejar los tratamientos actuales (`PMID 41159833`). **Validaciones externas:** en MIMIC-IV el AUROC fue de $0{,}829$ vs $0{,}796$ (`PMID 41877184`); en guardias de Taiwán, $0{,}78$ con ambos (`PMID 42542312`). **Los errores:** A y B confunden discriminar en un grupo con predecir o decidir en una persona; C ignora la reclasificación: en MIMIC-IV, el $62{,}7\%$ pasó a un puntaje mayor, y en Taiwán el $62{,}3\%$ pasó a uno menor; E es falso, porque esos dominios quedaron afuera por datos insuficientes y falta de validez de contenido. **Regla:** aclará siempre qué versión usaste, sobre todo al comparar con un puntaje previo.
3. **Respuesta correcta: A.** Con un valor predictivo de $11{,}4\%$, unas **8 de cada 9 alertas son falsas**: hay que evaluar $8{,}7$ internaciones para encontrar una sepsis (`PMID 41945342`). En la UTI además discrimina peor, probablemente porque casi todos tienen signos vitales y laboratorio alterados. Una prueba silenciosa muestra cuánto rinde y cuánto interrumpe en tu población. **Los errores:** B confunde discriminación con acierto de las alertas; C pasa por alto que se perdería casi 1 de cada 5 casos; D: cambiar el umbral mueve sensibilidad y especificidad, pero no el AUROC; E es al revés, porque con menos prevalencia el valor predictivo baja. **Dato para la discusión:** al contar solo lo que el modelo avisó antes del primer pedido de lactato, el AUROC bajó de $0{,}89$ a $0{,}75$. Parte de su señal es que el médico ya sospechaba.
4. **Respuesta correcta: E.** Cambia el **comparador**, no la realidad. Frente a la población general el exceso es claro; frente a otra infección grave que también requirió UTI, desaparece. **Evidencia:** Arbous 2024 ($n = 29.997$; `PMID 39563453`) e Inghammar 2024 ($20.313$ casos; `PMID 38962525`), donde el exceso fue mayor en los previamente sanos ($\text{HR } 17{,}5$). **Los errores:** A descarta un estudio porque responde otra pregunta; B confunde cantidad de controles con control de la confusión; C es falso, porque en Inghammar el riesgo seguía elevado después de los 5 años ($\text{HR } 1{,}6$); D renuncia a una lectura que sí es posible. **Para el alta:** el seguimiento se justifica en toda infección grave que pasó por UTI. Que un programa mejore los resultados es otra cuestión: ENCOMPASS no redujo el compuesto de reingreso o muerte a 90 días ($48{,}2\%$ vs $48{,}0\%$; `PMID 40788609`).
5. **Respuesta correcta: C.** Es un **probable shock séptico**: el antibiótico va en la primera hora (SSC 2026, `PMID 41869847`), con cultivos antes si eso no lo demora. La procalcitonina tarda horas en subir y un valor temprano bajo no descarta infección. **Evidencia:** en PRONTO ($n = 5.453$; `PMID 41881047`), sumar procalcitonina rápida al NEWS2 no cambió el inicio de antibióticos a las $3\text{ h}$ ($48{,}4\%$ vs $48{,}2\%$), y la mortalidad fue no inferior ($13{,}6\%$ vs $16{,}6\%$). **Los errores:** A y B demoran el tratamiento en un shock; D descarta infección con un biomarcador; E decide la suspensión con un solo dato, sin mirar la evolución ni los cultivos. **Límite:** en PRONTO el algoritmo era orientativo y el equipo podía apartarse. No prueba que retener antibióticos con un valor bajo sea seguro. Reevaluar diagnósticos alternativos sigue siendo obligatorio.
6. **Respuesta correcta: D.** Sepsis es infección más disfunción orgánica: aumento de **SOFA de 2 puntos o más** sobre el basal. Con SOFA-2 suma 2 por la PaFi, 2 por la creatinina y 1 por las plaquetas. **El qSOFA avisa, no descarta:** en un metaanálisis de 38 estudios, su sensibilidad para mortalidad fuera de la UTI fue de $51{,}2\%$ (`PMID 29404582`). **Los errores:** A usa el qSOFA como regla de exclusión; B exige hipotensión o confusión para hablar de sepsis; C: el lactato integra la definición de **shock** séptico, no la de sepsis (igual hay que pedirlo); E: el shock requiere vasopresores para mantener $\text{PAM} \ge 65$ y lactato $> 2\text{ mmol/L}$ después de reanimar. **Para la guardia:** comparar con la creatinina previa. El basal es $0$ solo cuando no hay disfunción conocida.

</details>

### 5.2 Casos "Detectá el error de guardia" (2 casos)
1. **Caso 1 — "Tiene SOFA-2 de 12 puntos al ingreso y lo sedamos para que aguante el prono vigil":** Se puntuó GCS $3$ ($4$ pts) bajo sedación, se ingresó NE bitartrato $0{,}30$ sin dividir $\div 2$ ($3$ pts en vez de $2$) y se sedó en prono sin tubo endotraqueal.
   - *Error oculto:* doble falsificación del puntaje SOFA-2 más un riesgo evitable: sedar sin vía aérea asegurada a un paciente que ya está fallando.
2. **Caso 2 — "qSOFA 1 en guardia, descartamos sepsis y nos quedamos tranquilos":** Paciente febril, taquicárdico con PA $108/48$, oligúrico e hipoxémico ($\text{PAD } 48$, lactato $3{,}4$).
   - *Error oculto:* el qSOFA no descarta sepsis (sensibilidad de **$51\%$** para mortalidad fuera de UCI); ya presenta disfunción renal/hipoxémica y vasoplejia temprana ($\text{PAD} < 50$).

### 5.3 Flashcards de repaso rápido (6 tarjetas)
1. **¿Cuál es el puntaje respiratorio máximo en SOFA-2 si el paciente NO tiene soporte ventilatorio avanzado?** → **$2$ puntos** (aunque $\text{PaFi} \le 150$).
2. **¿Cómo puntúa ECMO-VV vs ECMO-VA en SOFA-2?** → **ECMO-VV:** $4$ resp / $0$ CV; **ECMO-VA:** $4$ CV + $4$ resp.
3. **¿Qué sistemas fueron excluidos de SOFA-2 y por qué?** → **Gastrointestinal** (ASDI `n=406.469` sin asociación consistente) e **Inmunológico** (relación compleja en U).
4. **¿Qué criterio de shock séptico refractario se evaluó en `PMID 42467247`?** → A las $6\text{ h}$: **equivalente de NA $> 0{,}5\ \mu\text{g/kg/min}$ + CRT $> 3\text{ s}$ + lactato que no baja** (mortalidad **$73{,}6\%$**, $n = 53$; exploratorio).
5. **¿Qué pasa con las alertas de IA al pasar de la guardia a la UCI?** → El $\text{AUROC}$ baja de $0{,}90$ a $0{,}76$. En todo el hospital, el valor predictivo fue de $11{,}4\%$: $8{,}7$ internaciones evaluadas por cada sepsis (`PMID 41945342`).
6. **¿Qué distingue a Bai 2026 de Ranzani 2025 en la validación de SOFA-2?** → **Ranzani 2025** ($3{,}34\text{M}$ adm.): AUROC $0{,}79$ vs $0{,}77$; **Bai 2026** (MIMIC-IV): AUROC $0{,}829$ vs $0{,}796$.
7. **¿Qué es el paquete FAST-M del ensayo APT-Sepsis?** → Fluidos, antibióticos, control de foco, traslado si hace falta y monitoreo; junto con higiene de manos y prevención redujo la morbimortalidad infecciosa materna (RR 0,68) en Malawi y Uganda (`PMID 41259754`).

---

## 6. Referencias Verificadas y Registro de Correcciones

1. **Ranzani OT, Singer M, Rhodes A, et al.** Development and validation of the SOFA-2 score. *JAMA*. 2025. `PMID 41159833`.
2. **Bai et al.** SOFA-2 versus SOFA-1 en MIMIC-IV ($0{,}829$ vs $0{,}796$). *J Intensive Care*. 2026. `PMID 41877184`; validación en guardias de Taiwán ($0{,}78$ con ambas versiones), *Int J Infect Dis*, `PMID 42542312`.
3. **Surviving Sepsis Campaign (SSC) Guidelines 2026.** `PMID 41869847` ($129$ declaraciones, $46$ nuevas); **ESICM 2025** (`PMID 41236566`).
4. **Refractory septic shock operational definition ($\text{NE}>0.5 + 2$ hypoperfusion).** `PMID 42467247`.
5. **Singer M, Vincent JL.** Why clinical trials in sepsis fail (non-adherence, ITE, BaSICS, EGDT Q1/Q5). 2026.
6. **Performance of a Sepsis Prediction Model Across Different Sepsis Definitions.** *JAMA Netw Open*. 2026. `PMID 41945342` (AUROC a 8 h: 0,90 guardia, 0,82 sala, 0,76 UCI; AUPRC 0,24 en el conjunto del hospital).
7. **Arbous MS et al.** *Crit Care*. 2024. `PMID 39563453`; **Inghammar M et al.** *Open Forum Infect Dis*. 2024. `PMID 38962525`; revisión de calidad de vida post-UTI con y sin sepsis, 2025, `PMID 40138536`; **Sun et al.** *J Crit Care*. 2025. `PMID 40319710`; **Wu et al.** *World J Emerg Med*. 2025. `PMID 40979787`; **Flick RJ et al.** Sepsis survivor subtypes. *Crit Care Med*. 2026. `PMID 41231072`; **ENCOMPASS.** *JAMA Intern Med*. 2025. `PMID 40788609`; monitoreo remoto post-sepsis (Yende 2026), `PMID 42275060`. **Nakanishi N.** ICU-acquired weakness review. *Acute Crit Care*. 2025. `PMID 40903401`. **Sun XF et al.** Immune-cell signatures of PICS. *Med (N Y)*. 2025. `PMID 39824181`.

> Fuente de las ampliaciones de 2.3: síntesis propia *Síndrome post-sepsis y desenlaces a largo plazo* (bóveda), leída a nivel de abstract.

### Registro de correcciones de auditoría (`00-matriz-fuentes.md`)
- **Ítem #8a & #8e:** Eliminado el uso de qSOFA como descarte y retirada la supuesta alerta obligatoria $\Delta\text{SOFA} \ge 2$ cada $48\text{ h}$.
- **Ítem #11:** Separados estrictamente los resultados de **Ranzani 2025** ($0{,}79$ vs $0{,}77$) frente a **Bai 2026** ($0{,}829$ vs $0{,}796$) e incorporada conversión obligatoria a **NE base** y las reglas exactas de sedación, soporte respiratorio avanzado y ECMO en la matriz oficial de SOFA-2.
