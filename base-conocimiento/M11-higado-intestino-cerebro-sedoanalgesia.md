---
id: M11
titulo: "Hígado, Intestino, Encefalopatía Séptica (SAE) y Sedoanalgesia Crítica (PRIS y MIRA-PK)"
subtitulo: "De SRLI/SALD (Chen 2026) y Scheffler 2018 a NUTRIREA-2/3, SuDDICU 2026, Ferlini 2023, PRIS y Midazolam PK (Smeets/Shudofsky)"
ultima_actualizacion: 2026-11-25
piloto_fase2: false
fuentes_nlm:
  - "Higado en shock"
  - "[Tesis] Albumina, Glicocalix y PK de Midazolam - MIRA-Research"
  - "[SATI] clases"
  - "General"
fuentes_vault:
  - "Sepsis y Shock Septico/ (Hígado, Intestino, SAE, PRIS, Midazolam PK, Sedoanalgesia 2022-2026, PVC vs no-PVC)"
  - "00 Radar Bibliografico/"
palabras_clave:
  - SRLI
  - SALD
  - hepatitis hipóxica
  - microbioma
  - SuDDICU
  - zonulina
  - NUTRIREA
  - encefalopatía séptica
  - PRIS
  - propofol
  - midazolam
  - 1-OH-MG
  - Smeets
  - abstinencia opioide
---

# M11 — Hígado, Intestino, Encefalopatía Séptica (SAE) y Sedoanalgesia Crítica (PRIS y MIRA-PK)

---

## 1. Capa Base — Desde cero (Fisiología, Histología y Farmacocinética Hepato-Intestinal-SNC)

### 1.1 Hígado en sepsis: Zonas lobulillares, SRLI/SALD vs. Hepatitis Hipóxica
El hígado recibe doble irrigación (vena porta $75\%$ de flujo y $50\%$ del $\text{O}_2$; arteria hepática $25\%$ de flujo y $50\%$ del $\text{O}_2$ mediante respuesta amortiguadora arterial). Los hepatocitos se organizan en tres zonas metabólicas: la **Zona 1** (periportal, rica en $\text{O}_2$) y la **Zona 3** (centrolobulillar alrededor de la vena central, pobre en $\text{O}_2$ y rica en citocromo **CYP450**).

En la sepsis coexisten dos síndromes hepáticos diferenciados:
1. **Disfunción Hepática Asociada a Sepsis (SALD / SRLI):** definición clásica operativa **$\text{Bilirrubina} > 2{,}0\text{ mg/dL} + \text{INR} > 1{,}5$** (o colestasis séptica temprana sin isquemia masiva). Mecanismo: los PAMPs/LPS portales activan las **células de Kupffer** vía **TLR4 $\to$ NLRP3 $\to$ GSDMD** y citocinas (TNF-$\alpha$, IL-1$\beta$, IL-6), suprimiendo transcripcionalmente los transportadores canaliculares de sales biliares (**BSEP, MRP2**) y las enzimas del **CYP3A4**. Mortalidad asociada elevada (**$54\text{–}68\%$**).
2. **Hepatitis Hipóxica (*Shock Liver*):** necrosis isquémica/por reperfusión centrada en la **Zona 3** secundaria a caída abrupta del flujo o congestión venosa hepática extrema (falla derecha/taponamiento) con elevación súbita de **$\text{AST/ALT} > 10\text{–}20\times\text{LSN}$** y caída precoz de factores de coagulación/proteína C ([M08](#module-M08)). Mortalidad **$64\%$** (**$\text{RR } 2{,}94$**). Para orientar el patrón hepatocelular vs. colestásico en lesiones asociadas a fármacos (DILI), recordar el **Factor R de la EASL** [$R = (\text{ALT}/\text{LSN}) / (\text{FA}/\text{LSN})$] y la **Ley de Hy** (injuria hepatocelular + ictericia $\ge 2\times\text{LSN}$ sin obstrucción = alto riesgo de fallo fulminante).

### 1.2 Barrera intestinal, microbioma y perfusión esplácnica
El epitelio intestinal monocapa renovado desde criptas depende del acoplamiento microvascular de las vellosidades (circulación en contracorriente muy vulnerable al bajo gasto y vasopresores). La pérdida de moco protector, uniones estrechas y anaerobios productores de **ácidos grasos de cadena corta (butirato)** transforma al intestino de órgano digestivo en motor proinflamatorio y reservorio de patógenos resistentes.

### 1.3 Farmacología básica de Sedoanalgesia en Sepsis
- **Propofol:** lipofílico altamente ligado a proteínas, formulado en emulsión lipídica; aclarado principalmente por metabolismo hepático de alta extracción pero con riesgo directo de toxicidad mitocondrial directa (**PRIS**) a dosis altas sostenidas.
- **Midazolam:** metabolizado casi exclusivamente por **CYP3A4** hepático/intestinal a **$1\text{-OH-midazolam}$** (metabolito activo con afinidad $\text{Ki } 2{,}2\text{ nM}$ equivalente a $\sim 60\text{–}80\%$ de la potencia sedante del padre), el cual se conjuga por UGT a **$1\text{-OH-midazolam glucurónido (1-OH-MG)}$** (activo en $\sim 10\%$ y **excretado 100% por vía renal**!). Además es altamente lipofílico y **adsorbido por plásticos de PVC estándar**.

---

## 2. Capa Profundidad R2–R3 y Frontera (2022–2026)

### 2.1 Hígado en shock: Señal temprana de Chen 2026
- **Chen et al. 2026 (Modelado predictivo en SALD):** modelos *Random Forest* validados alcanzaron $\text{AUC } 0{,}867 / 0{,}862$ mostrando mediante análisis **SHAP** que pequeñas elevaciones tempranas subumbrales — **$\text{Bilirrubina} > 0{,}75\text{–}0{,}80\text{ mg/dL}$ e $\text{INR} > 1{,}45$** — ya señalan activación de SALD incipiente horas o días antes de cumplir los criterios tardíos $\text{Bb}>2{,}0$ / $\text{INR}>1{,}5$.

### 2.2 Intestino, Microbioma, Nutrición y Descontaminación (2018–2026)
- **Caída de dos mitos de permeabilidad y translocación:**
  - **Varkila et al. 2024 — el test más limpio de la translocación en humanos:** comparó bacteriemias por enterococo (flora intestinal) con bacteriemias por estafilococo coagulasa-negativo (flora de piel), midiendo biomarcadores de injuria de barrera **48 h antes** del evento. El score de barrera no discriminó entre ambas (**$\text{aOR } 1{,}12$**; IC95% $0{,}93\text{–}1{,}34$): si la translocación fuera el mecanismo, la barrera rota debería predecir la bacteriemia intestinal y no la cutánea. La hipótesis "intestino motor de la falla multiorgánica" sigue como marco (PQI 2025), pero con muy pocas medidas confiables de función intestinal.
  - **I-FABP y citrulina** fallaron incluso contra endoscopia en el escenario de máxima isquemia; ningún biomarcador de permeabilidad está validado para uso clínico.
  - **Scheffler et al. 2018 (`PMID 29459849`, Ítem #16):** demostró que los **kits ELISA comerciales de "zonulina"** utilizados en múltiples estudios críticos miden en realidad **properdina** (proteína del complemento C3) y **no pre-haptoglobina 2 ("zonulina real")** — invalidando correlaciones clínicas simples como la supuesta relación lineal con pTLR4 citada en síntesis secundarias!
- **Microbioma, Fibra, Probióticos y SDD:**
  - **Wozniak et al. 2024:** la pérdida rápida de diversidad $\alpha$ del microbioma intestinal (caída del índice de **Shannon $-0{,}1/\text{día}$**) duplicó el riesgo de muerte/sobreinfección (**$\text{HR } 1{,}99$**), fundamentando la restricción de antianaeróbicos innecesarios en **SSC 2026** ([M09](#module-M09)).
  - **Fibra enteral:** la inulina fue neutra en un ECA fase 2 en sepsis (2025), y una fórmula con fructooligosacáridos en trauma ventilado (**Serbanescu 2025**) **aceleró** la pérdida de *Bifidobacterium* y la expansión de enterobacterias, sobre todo en quienes venían con antibióticos antianaeróbicos. No agregar fibra "para reparar el microbioma" (la fibra por motilidad es otra discusión). El trasplante de microbiota fecal en críticos tiene solo un piloto sin desenlaces clínicos.
  - **Probióticos en críticos — Contraindicados en sepsis grave:** **PROSPECT (2021)** encontró *L. rhamnosus* en un sitio estéril, o como germen único o predominante en uno no estéril, con **$\text{OR } 14{,}02$** ($15$ vs $1$ casos; `PMID 34546300`), sin reducir la neumonía, y **PROPATRIA** demostró exceso de isquemia intestinal letal en pancreatitis grave.
  - **Descontaminación Digestiva Selectiva (SuDDICU 2026, `PMID 41159880`, $n = 9.289$):** **neutra en mortalidad hospitalaria a 90 días ($27{,}9\%$ vs $29{,}5\%$; $\text{OR } 0{,}94$)**, con menos bacteriemias (4,9% vs 6,8%) y **menos organismos resistentes ($16{,}8\%$ vs $26{,}8\%$)**: el temor a que "seleccione resistencia" no está sostenido por los datos. El metaanálisis bayesiano actualizado (32 ECAs, $n = 27.687$) sí da **$\text{RR } 0{,}91$** con probabilidad posterior del 99,2% de reducir mortalidad. Ensayado en ecologías con baja prevalencia de multirresistentes, distintas de la nuestra.
- **Gradación de la injuria gastrointestinal:** AGI III–IV o GIDS 2–4 se asociaron a mortalidad ($\text{OR } 2{,}78$). Sirve como score pronóstico y lenguaje común, no para decidir conducta; el GIDS de 24 h no es confiable y su validación prospectiva (GUTPHOS) no está publicada.
- **Nutrición en Shock y POCUS Gástrico:**
  - **Ecografía del antro gástrico:** SROC-AUC $0{,}86$ para predecir **intolerancia a la nutrición enteral** (metaanálisis en revista de calidad editorial limitada). Es lo único accionable del capítulo intestinal: no necesita insumos.
  - **NUTRIREA-2 (Reignier 2018):** nutrición enteral temprana a dosis calórica plena en shock con dosis altas de vasopresores multiplicó por casi 4 la **isquemia mesentérica ($\text{HR } 3{,}84$)** frente a parenteral inicial en esa fase inestable.
  - **NUTRIREA-3 (*Lancet Respir Med* 2023):** restricción calórico-proteica inicial (**$6\text{ kcal/kg/día}$** primeros días vs $25\text{ kcal/kg/d}$) aceleró salida de UCI con menor intolerancia digestiva y menor isquemia en shock vasopresor.

### 2.3 Encefalopatía Asociada a Sepsis (SAE): EEG, PESS y Perfusión Cerebral
- **Frecuencia:** hasta **$70\%$** de pacientes con sepsis grave desarrollan disfunción neurológica difusa aguda.
- **Ferlini et al. 2023 ($n = 92$ sépticos sin enfermedad neurológica previa, $7.431\text{ horas}$ de cEEG):** **$0\%$ de convulsiones**, pero **$25\%$ con descargas periódicas (PD)**, asociadas a SAE (**$\text{OR } 8{,}98$**; IC95% $1{,}11\text{–}72{,}8$), a mortalidad ajustada por gravedad (**$\text{OR } 2{,}94$**) y a peor desenlace funcional ($\text{OR } 3{,}82$); la reactividad conservada se asoció a buen desenlace. En el séptico "puro", el cEEG rinde como **escala de severidad** (fondo, reactividad, carga de PD), no como caza de estatus. IC muy anchos: es una señal, no una estimación.
- **Tronco encefálico — cohorte PRORETRO ($n = 322$ críticos profundamente sedados, no solo sépticos):** latencia **P14 $> 16\text{ ms}$** → mortalidad a 28 días **$\text{HR ajustado } 3{,}0$**. Sin potenciales evocados, los **reflejos** dicen algo parecido gratis: la ausencia de **reflejo tusígeno** y **fotomotor** se asoció a mortalidad, y la del **oculocefalógiro** a despertar retardado ($\text{OR } 2{,}1$). En el sedado profundo (RASS −4/−5), donde el CAM-ICU no sirve, el examen de tronco diario es la ventana al cerebro.
- **Autorregulación cerebral y $\text{PAM}_{\text{óptima}}$ (Peng et al. 2024, `n = 51`):** titular PAM hacia autorregulación cerebral individualizada ($\text{PAM}_{\text{opt}}$ media $84{,}5\text{ mmHg}$) redujo delirium en esa serie pequeña ($30{,}8\%$ vs $60\%$). *Lectura crítica R3:* tamaño muestral muy reducido (`n=51`) y tensión abierta con **OPTPRESS 2025** (daño sistémico al fijar $\text{PAM } 80\text{–}85\text{ mmHg}$ de rutina); **no** escalar PAM indiscriminadamente sin monitorización multimodal dedicada.
- **Elección de sedante y delirio:** **MENDS2 (*NEJM* 2021, $n = 422$)** demostró equivalencia entre dexmedetomidina y propofol ligero en días sin delirio/coma, días libres de VM, muerte a 90 días y **cognición a 6 meses**. Pese al entusiasmo preclínico por la dexmedetomidina, en humanos sépticos lo que mueve el cerebro es la **profundidad** de la sedación, no la molécula.
- **Estado del arte 2026 (Shankar-Hari, Sharshar y col., *Intensive Care Med* 2026):** SAE en hasta el 70%, con mortalidad proporcional a la severidad clínica y electroencefalográfica; mecanismos principales neuroinflamación e isquemia, con falla bioenergética y estrés oxidativo; regiones vulnerables corteza frontal, hipocampo, sistema límbico y tronco. **No hay definición operativa consensuada ni tratamiento específico**: control de la sepsis, protocolo de delirium y evitar neurotóxicos. En curso: KiSS (levetiracetam vs placebo en shock séptico).
- **Glicocálix y memoria (Hippensteel 2019):** los fragmentos de **heparán sulfato** liberados por la degradación del glicocálix (M03) cruzan la barrera hematoencefálica, se unen al BDNF y bloquean la potenciación a largo plazo hipocampal en ratones; en 20 sépticos, el patrón de sulfatación al ingreso se asoció a deterioro cognitivo al alta. Prueba de concepto ($n = 6$ deteriorados), pero es el eslabón mecanístico más limpio entre endotelio y cognición.
- **Neuroimagen (Polito 2013, $n = 71$, sin actualización 2024–2026):** la RM fue **normal en la mitad** (una RM limpia no descarta SAE) y mostró **infartos en 29%**, asociados de forma independiente a **CID** (M08), foco neurológico y peor pronóstico. En el séptico con CID y signo focal, la imagen sí cambia conducta.
- **Biomarcadores, todavía de investigación:** la revisión sistemática de O'Keeffe 2025 (28 estudios, 54 biomarcadores, solo 14 medidos más de una vez) no pudo hacer metaanálisis. Lo más consistente fue **NfL** y **S100β**; el mejor número duro es un AUC de 0,73 para NfL en neumonía (no shock). El succinato (AUC 0,92 validado en 18 personas) es interesante por el mecanismo y probablemente sobreajustado. No pedir NSE, S100β ni NfL para diagnosticar SAE.
- **Cognición a largo plazo, dos lecturas que no se contradicen del todo:** los registros administrativos muestran más demencia con dosis-respuesta (Sun 2025: $\text{HR } 1{,}25$, y $1{,}76$ con $\ge 2$ episodios; Underwood 2026: +160 casos por 1.000 personas-año a 10 años post-bacteriemia, y paradójicamente más riesgo con **PCR pico más baja**). La única cohorte prospectiva que midió cognición con MMSE/MoCA (Sahu 2026, $n = 84$, 55% de pérdida de seguimiento) no encontró efecto independiente de la sepsis frente a otros críticos ($\text{OR } 1{,}49$; IC95% $0{,}63\text{–}3{,}56$) y sí **mejoría entre el mes 1 y el 6**. Para la familia: mejora en el primer semestre, conviene control cognitivo antes de los 6 meses, y el riesgo a largo plazo sube sobre todo si repite sepsis (ver M01, síndrome post-sepsis).

### 2.4 Sedoanalgesia Crítica: PRIS, Farmacocinética de Midazolam (MIRA) e Insumos (2022–2026)
- **Síndrome por Infusión de Propofol (PRIS):**
  - *Mecanismo:* desacople oxidativo mitocondrial con bloqueo de **carnitina palmitoiltransferasa I (CPT-I)** (impidiendo $\beta$-oxidación de ácidos grasos de cadena larga) e inhibición directa de **Complejos I–III / CoQ10**. El sitio exacto sigue en discusión: en músculo humano, Krajčová 2019 (`PMID 31584947`) confirmó la inhibición de la oxidación de ácidos grasos, pero por un mecanismo que no parece ser la CPT-I.
  - *Incidencia:* **$1{,}1\%$** en la cohorte prospectiva de Roberts 2009 ($n = 1.017$; `PMID 19874582`) y **$2{,}9\%$** en Li 2022 (`PMID 35724444`). En la Pitié-Salpêtrière hubo **4 casos probables en 10 años**, entre 121 pacientes que recibieron propofol (Djahel 2025, `PMID 41647789`). *Dosis:* en neurotrauma, por cada $\text{mg/kg/h}$ por encima de $5$ la chance casi se duplicó ($\text{OR } 1{,}93$; IC95% $1{,}12\text{–}3{,}32$; $n = 67$, 7 casos; Cremer 2001, `PMID 11197401`). **Una dosis menor no lo descarta:** hay casos con $< 4\text{ mg/kg/h}$ (Krajčová 2015, `PMID 26558513`).
  - *Clínica y biomarcador:* acidosis láctica inexplicable (cuando la macrohemodinamia mejora!), hiperkalemia, rabdomiólisis (**Schroeppel 2014**, `PMID 23742861`: un protocolo de tamizaje con **$\text{CPK} > 5.000\text{ U/L}$** como alarma bajó los casos de $2{,}9\%$ a $0{,}19\%$ en trauma, en un estudio antes-después), lipemia, patrón tipo Brugada en ECG y shock cardiogénico refractario.
  - *Rescate — lo que tiene consenso:* suspender el propofol de inmediato y pasar a otro sedante; tratar la hiperkalemia y las arritmias como siempre; sostener la hemodinamia; considerar **hemofiltración continua temprana** (recomendación de Hemphill 2019 sobre 168 casos publicados, `PMID 30857601`) y **ECMO-VA** en el colapso refractario (reportes de casos; Dauwe 2021, `PMID 33052421`). No hay ensayos: es evidencia de casos y opinión de expertos.
  - *Rescate — lo que NO está demostrado:*
    - **Glucosa a $6\text{–}8\text{ mg/kg/min}$:** es una hipótesis de **prevención** (la falta de carbohidratos obligaría a usar grasas), no una pauta de rescate probada; la revisión de Mirrakhimov 2015 (`PMID 25954513`) dice que "podría, posiblemente" reducir el riesgo. A 70 kg serían unos $600\text{–}800\text{ g/día}$, con riesgo de hiperglucemia y sobrecarga. Lo razonable es no dejar al paciente sin aporte de carbohidratos y controlar la glucemia.
    - **Insulina:** para la hiperkalemia (con glucosa) o la hiperglucemia, no como tratamiento del PRIS.
    - **Bicarbonato:** su papel en la acidosis láctica se discute, pero se usó en muchos casos publicados. No está contraindicado: se decide por el pH, la hiperkalemia y la ventilación disponible.
    - **Milrinona y glucagón:** fundamento teórico (saltean el receptor $\beta$). No justifican demorar el vasopresor que el paciente necesite.
- **Farmacocinética de Midazolam en Sepsis y LRA (Tesis MIRA — Ítem #4):**
  - **Inflamación suprime CYP3A4 (Smeets et al. 2022, `PMID 35397768`):** cuando la **IL-6 sube de $116 \to 300\text{ pg/mL}$**, el aclaramiento de midazolam cae **$-24\%$**; paralelamente, un ascenso de creatinina de **$100 \to 200\ \mu\text{mol/L}$** reduce en **$-60\%$** el aclaramiento renal del metabolito activo **$1\text{-OH-MG}$**, causando despertar impredecible por días! (*Nota de auditoría Ítem #4: respaldado además en adultos por **Kirwan 2012**, **Le Carpentier 2022** [`PMID 35776074`] y **Shudofsky 2026** [`PMID 42468972`]; eliminado **Neupane 2022** por ser cohorte pediátrica).*
  - **Trampa de la CKRT (Smeets et al. 2024, `PMID 37926072`):** la terapia continua depura hasta el **$43\%$ del metabolito $1\text{-OH-MG}$**, pero **NO depura el midazolam padre** (muy lipofílico y ligado a proteínas $96\%$).
  - **Interacciones fatales en UCI:** **fluconazol** inhibe CYP3A4 elevando hasta **$4\times$** el área bajo curva de midazolam (**Ahonen 1999**); recordar también que los **carbapenémicos derrumban los niveles de ácido valproico en $-96\%$** en $<24\text{ h}$ (precipitando estado epiléptico).
  - **Trampa de las tubuladuras (Insumos PVC vs no-PVC):** las líneas intravenosas estándar de **PVC plastificado adsorben masivamente** midazolam, diazepam y nitroglicerina en sus primeros centímetros plásticos, reduciendo la dosis real recibida al paciente e induciendo falsa resistencia; emplear tubuladuras **no-PVC (polietileno/polipropileno)**.
- **Abstinencia iatrogénica y nuevos ensayos de sedación (2025–2026):**
  - **A2B 2025:** compara clonidina vs dexmedetomidina vs propofol en sedación ligera de UCI; **SESAR 2025** demostró que el **sevoflurano inhalado fue inferior al propofol** en SDRA (más LRA/acidosis/peores días sin VM); **Zhong 2026** encontró más taquicardia supraventricular con dexmedetomidina ($22{,}2\%$ vs $16{,}3\%$); el $88{,}1\%$ de esos episodios apareció ya sin la infusión (`PMID 41845485`, observacional).
- **El séptico ventilado: qué dice la evidencia 2022–2026 (síntesis propia, 116 referencias verificadas en PubMed):**
  - **Profundidad antes que molécula.** La sedación profunda precoz se asocia de forma consistente a peor pronóstico; en una cohorte de 10.204 ventilados (*Lancet Respir Med* 2026), el tiempo en sedación profunda **inducida por fármacos** se asoció a mortalidad ($\text{RR } 1{,}18$) y la sedación profunda **recibida fue 2,8 veces más frecuente que la indicada**: auditar RASS medido contra RASS objetivo. Excepción: en SDRA moderado-grave no se encontró esa asociación. Solo el 75% de los RASS de enfermería eran correctos en una auditoría 2026.
  - **Sedantes.** **A2B** (*JAMA* 2025, $n = 1.404$): ni dexmedetomidina ni clonidina acortaron la extubación frente a propofol, con **más agitación y más bradicardia grave**. En shock séptico, la dexmedetomidina no mostró efecto en mortalidad (metaanálisis de 8 ECAs). Midazolam frente a otros sedantes: **más delirium ($\text{RR } 2{,}39$)**, más tiempo a extubación y más estadía (17 ECAs). Remimazolam: no inferior en ECAs chinos cortos con desenlaces sustitutos — sin lugar todavía. **Volátiles:** SESAR peor en SDRA y metaanálisis con posible aumento de mortalidad ($\text{RR } 1{,}17$, certeza baja) y más LRA con sevoflurano.
  - **Analgesia.** **Ketamina como adyuvante, no monoterapia** (guía SCCS/SSAI 2024), con alucinaciones en 26% vs 7% en una emulación de ensayo. Fentanilo vs morfina (ANALGESIC): más delirium con fentanilo (RR 1,19, $p = 0{,}053$). **Paracetamol IV:** hipotensión en el 45,5%, PAM −6,75 mmHg, más con fiebre — relevante en el séptico con vasopresores. En obesidad, dosificar opioides por peso ideal redujo el consumo (retrospectivo).
  - **Delirium.** Haloperidol (AID-ICU): primario neutro pero **mortalidad menor a 90 días y a 1 año** (44,7% vs 51,6%; desenlace secundario). **Melatonina:** PADIS 2025 la sugiere, pero Pro-MEDIC, DEMEL y el metaanálisis de *Intensive Care Med* 2025 son negativos — opcional, sin beneficio demostrado en ECA. La dexmedetomidina nocturna fue la única intervención de sueño que redujo delirium ($\text{RR } 0{,}43$).
  - **Monitoreo.** El ECA argentino de **BIS** (Huespe, *Chest* 2024, Hospital Italiano) no mejoró días libres de delirium/coma en general, pero **redujo el propofol** y mejoró ese desenlace en sedación $> 24$ h.
  - **Bundle y movilización.** El primer ECA pragmático del **bundle ABCDEF fue negativo en delirium** (37,9% vs 36,4%, adherencia completa solo el 50% de los días): mantenerlo sin prometerle el efecto. **TEAM:** la movilización precoz intensificada no aumentó los días vivo fuera del hospital y tuvo **más eventos adversos**, peor en pacientes con vasopresores.
  - **PRIS en cohorte:** incidencia 2,9% con mortalidad asociada del 36,8%, en infusiones de mediana 147 h.
  - **Umbral real de vigilancia de abstinencia opioide — IWS (`PMID 37151892`, Ítem #12):** vigilar abstinencia iatrogénica desde **$\ge 72\text{ horas}$ de infusión continua** o dosis acumuladas **$\ge 1.200\ \mu\text{g/día}$ de fentanilo ($\approx 50\ \mu\text{g/h}$)** — no esperar a $> 5\text{ días}$!

---

## 3. Mitos vs. Evidencia — Cómo NO sobreinterpretarlo

1. **Mito: "Un paciente con midazolam en CKRT no acumula droga porque la máquina 'lava' los sedantes."**
   - **Realidad (Smeets 2024; Le Carpentier 2022):** la CKRT depura **$43\%$ de $1\text{-OH-MG}$**, pero **NO depura el midazolam padre**, mientras la IL-6 alta bloquea su metabolismo CYP3A4 ($-24\%$) y el fluconazol multiplica su exposición hasta **$4\times$** (**Ahonen 1999**).
2. **Mito: "Medimos 'zonulina' sérica comercial y probióticos para sellar el intestino en shock séptico."**
   - **Realidad (Scheffler 2018; PROSPECT 2021; PROPATRIA):** el ELISA comercial mide **properdina**, no zonulina; y los probióticos no redujeron la neumonía y se asociaron a más aislamientos del propio *L. rhamnosus* ($\text{OR } 14{,}02$; PROSPECT), y a más isquemia intestinal en pancreatitis grave (PROPATRIA).
3. **Mito: "El paciente en shock con vasopresores necesita nutrición enteral plena (25–30 kcal/kg/d) desde el día 1."**
   - **Realidad (NUTRIREA-2/3):** en shock con vasopresores altos, enteral plena precoz dispara isquemia mesentérica ($\text{HR } 3{,}84$); mejor inicio hipocalórico trófico ($6\text{ kcal/kg/d}$).
4. **Mito: "Solo buscamos síndrome por propofol (PRIS) cuando supera 7 días, y solo buscamos abstinencia opioide después del día 5."**
   - **Realidad:** el riesgo de PRIS sube por encima de **$5\text{ mg/kg/h}$** (Cremer 2001), pero también hay casos precoces y con dosis menores: en Roberts 2009 apareció a los 3 días de mediana (rango 1–6) y solo el $18\%$ superaba los $5\text{ mg/kg/h}$. Vigilar CPK, acidosis y triglicéridos desde los primeros días; y la abstinencia opioide (IWS) exige vigilancia ya desde **$\ge 72\text{ h}$ o $\ge 1.200\ \mu\text{g/día}$ de fentanilo** (**Ítem #12**).
5. **Mito: "En un paciente séptico con carbapenem, su anticonvulsivante habitual ácido valproico seguirá protegiéndolo."**
   - **Realidad:** los carbapenémicos reducen la valproatemia en **$-96\%$**, exigiendo cambio inmediato de fármaco antiepiléptico.

---

## 4. Especificación del Simulador / Atlas Interactivo

- **Nombre UI:** *Simulador Integrado Hepato-Intestinal y Neuro-Farmacológico (SRLI / PRIS / MIRA-PK Midazolam)*
- **Controles:** `IL-6 / Inflamación` ($20\text{–}600\text{ pg/mL}$), `SCr` ($70\text{–}350\ \mu\text{mol/L}$), `CKRT activa` (toggle), `Fluconazol concomitante` (toggle), `Tubuladura PVC vs No-PVC`, `Dosis Propofol` ($1\text{–}8\text{ mg/kg/h}$), `Dosis Fentanilo` ($\mu\text{g/h}$) + `Horas de infusión`, `Bilirrubina / INR / AST`, `Vasopresor + Kcal enteral`.
- **Salidas:** alerta **Chen 2026** ($\text{Bb}>0{,}75$ o $\text{INR}>1{,}45$), alerta **PRIS** por dosis ($> 5\text{ mg/kg/h}$) y duración, sin asignar un porcentaje de riesgo, cálculo cinético de acumulación de **Midazolam + $1\text{-OH-MG}$** (Smeets 2022/2024 + Ahonen 1999 + adsorción PVC), bandera **IWS ($\ge 72\text{ h}$ / $\ge 1.200\ \mu\text{g/d}$)** y alerta **NUTRIREA-2/3** de isquemia mesentérica.
- **SVG:** eje hepato-intestino-mitocondria cerebral integrando Zona 3 / BSEP-CYP3A4 / vellosidad intestinal / cadena respiratoria CPT-I.

---

## 5. Actividades de Entrenamiento (SATI)

### 5.1 Preguntas de Opción Múltiple (estilo Examen Integrador SATI — 5 opciones)

**Pregunta 1.** Varón de $59\text{ años}$ con SDRA, sedado con **propofol a $6{,}5\text{ mg/kg/h}$ durante $44\text{ h}$**. Aparecen bradicardia, patrón tipo Brugada, lactato de $9{,}2\text{ mmol/L}$, $\text{K}^+\ 6{,}4\text{ mEq/L}$, suero lipémico y $\text{CPK}$ de $14.500\text{ U/L}$. ¿Qué es lo primero?
- A) Reducir el propofol a la mitad y controlar la CPK y el lactato cada seis horas.
- B) Mantener el propofol y pedir una coronariografía urgente por las alteraciones nuevas del ECG.
- C) Mantener el propofol y dar dantroleno por sospecha de hipertermia maligna.
- D) Cambiar a sevoflurano inhalado, porque mejoró la supervivencia en el SDRA.
- E) Suspender el propofol, tratar la hiperkalemia y considerar temprano la hemofiltración.

**Pregunta 2.** Paciente séptica en reemplazo renal continuo. Recibió **midazolam durante 6 días y fluconazol durante 4**. La infusión se suspendió hace $36\text{ h}$ y sigue sin despertar. ¿Cuál es la explicación farmacológica más completa?
- A) Eliminación rápida por el filtro: el midazolam ya no puede explicar la falta de despertar.
- B) Menor metabolismo por inflamación y fluconazol, con metabolitos activos acumulados.
- C) Inducción del metabolismo por fluconazol, con una abstinencia que simula el coma.
- D) Tolerancia al midazolam: a los seis días los receptores dejan de responder al fármaco.
- E) Falta de metabolitos activos: el midazolam se elimina sin cambios por vía biliar.

**Pregunta 3.** Paciente ventilado, en las primeras $24\text{ h}$ de un shock séptico, con noradrenalina a $0{,}6\ \mu\text{g/kg/min}$ en ascenso, abdomen distendido y lactato en aumento. ¿Qué conducta nutricional es la más prudente?
- A) Iniciar nutrición enteral con todas las calorías, para proteger la mucosa intestinal.
- B) Iniciar nutrición enteral con todas las calorías y probióticos, para evitar neumonía.
- C) Postergar la nutrición enteral hasta estabilizar el shock y evaluar isquemia intestinal.
- D) Iniciar nutrición parenteral con todas las calorías, porque redujo la mortalidad.
- E) Iniciar nutrición enteral por sonda pospilórica, porque elimina el riesgo de isquemia.

**Pregunta 4.** Se suspende la dexmedetomidina después de $4\text{ días}$. Diez horas más tarde, el paciente tiene una taquicardia supraventricular de $150\text{ lpm}$ que requiere un antiarrítmico. ¿Cómo se relaciona con el fármaco?
- A) La relación está descartada, porque después de 10 horas ya no queda droga en sangre.
- B) La relación está confirmada, porque la arritmia apareció después de suspenderla.
- C) La arritmia indica una sepsis nueva, y corresponde ampliar los antibióticos sin más datos.
- D) La asociación es posible, pero antes hay que buscar foco, hipovolemia, potasio y dolor.
- E) La arritmia es una bradicardia compensada, y corresponde indicar atropina en bolo.

**Pregunta 5.** Paciente séptico sin enfermedad neurológica previa, con encefalopatía. El EEG continuo muestra **descargas periódicas, sin crisis**. Hay reactividad y no hay movimientos anormales. ¿Cómo se interpreta?
- A) Como marcador de gravedad: buscar causas y no tratarlas como estatus en forma automática.
- B) Como estatus no convulsivo confirmado: iniciar tres antiepilépticos por vía endovenosa.
- C) Como un hallazgo sin valor: suspender el monitoreo y no buscar otras causas del cuadro.
- D) Como signo de muerte encefálica: iniciar la evaluación formal durante ese mismo día.
- E) Como efecto esperable de la sepsis: la reactividad descarta cualquier mal pronóstico funcional.

**Pregunta 6.** Paciente séptico ventilado, con buena analgesia y meta de **sedación ligera**. Recibe propofol $1{,}5\text{ mg/kg/h}$ y tiene frecuencia de $54\text{ lpm}$. Se propone cambiar a dexmedetomidina "para extubarlo antes y con menos agitación". ¿Qué respondés?
- A) Conviene el cambio: en A2B redujo la mortalidad a 180 días frente al propofol.
- B) Conviene el cambio: en A2B hubo menos agitación, aunque la extubación fue igual.
- C) Conviene clonidina: en A2B acortó dos días la extubación, sin causar bradicardia.
- D) No hay motivo para el cambio: en A2B no acortó la extubación y hubo más bradicardia.
- E) Conviene midazolam: en A2B fue el sedante más seguro para el paciente bradicárdico.

<details>
<summary>Ver respuestas y justificación (Preguntas 1–6)</summary>

1. **Respuesta correcta: E.** Es un **síndrome por infusión de propofol** probable. La medida central es suspenderlo por completo. **Evidencia:** el riesgo crece por encima de $5\text{ mg/kg/h}$ (`PMID 11197401`). Una revisión de 168 casos recomienda considerar temprano la hemofiltración (`PMID 30857601`). **Los errores:** A y B siguen exponiendo a la droga; C trata otra enfermedad, sin fiebre, rigidez ni anestésico inhalatorio; D contradice SESAR: la supervivencia a 90 días fue **menor** con sevoflurano ($47{,}1\%$ vs $55{,}7\%$; `PMID 40098564`). **Prevención:** no superar $4\text{ mg/kg/h}$ por tiempo prolongado, y controlar triglicéridos y CPK. Si el shock es refractario, la ECMO solo tiene respaldo en reportes de casos.
2. **Respuesta correcta: B.** Se suman tres frenos. **Inflamación:** el aclaramiento bajó un $24\%$ al subir la IL-6 de $116$ a $300\text{ pg/mL}$ (`PMID 35397768`). **Fluconazol:** en diez pacientes críticos, la concentración de midazolam llegó hasta cuatro veces la inicial (`PMID 10341997`). **Riñón:** se acumula el glucurónido activo. **Los errores:** A es falso: el filtro casi no elimina midazolam, aunque sí parte del glucurónido (`PMID 37926072`); C invierte el efecto: el fluconazol inhibe; D no explica un coma; E niega los metabolitos. **Límites:** los estudios de IL-6 y del filtro son en COVID-19, y el segundo tiene cinco pacientes. **No atribuirlo todo a la droga:** descartá estatus no convulsivo, lesión estructural y causas metabólicas.
3. **Respuesta correcta: C.** El vasopresor en ascenso y un abdomen sospechoso obligan a **frenar y estudiar**. **Evidencia:** en NUTRIREA-2, la vía enteral temprana con calorías completas tuvo más isquemia intestinal que la parenteral ($19$ vs $5$ casos; $\text{HR } 3{,}84$; `PMID 29128300`). En NUTRIREA-3, un aporte bajo redujo a la mitad ese riesgo frente al habitual (`PMID 36958363`). **Los errores:** A y D dan calorías completas en la fase aguda, sin beneficio en la mortalidad; B suma probióticos, que en PROSPECT no redujeron la neumonía y aparecieron como germen aislado con más frecuencia (`PMID 34546300`); E no elimina el riesgo. **Cuando mejore:** empezar con dosis bajas y progresar según la tolerancia.
4. **Respuesta correcta: D.** Que aparezca después **no prueba que sea por eso**, pero la hipótesis es razonable: al retirar un $\alpha_2$-agonista puede aumentar el tono simpático. **Evidencia:** en Zhong 2026, la taquicardia supraventricular fue más frecuente con dexmedetomidina ($22{,}2\%$ vs $16{,}3\%$; `PMID 41845485`), y la mayoría de los episodios apareció ya sin la infusión. **Los errores:** A niega un posible efecto de rebote; B confunde secuencia con causa; C diagnostica sin datos; E no corresponde al ritmo. **Límite:** es un estudio observacional. **Para la guardia:** bajá la infusión de a poco si fue prolongada, y registrá cuándo se suspendió.
5. **Respuesta correcta: A.** En Ferlini 2023 ($n = 92$), cerca del $25\%$ tuvo descargas periódicas y **ninguno tuvo crisis**. Las descargas se asociaron a encefalopatía ($\text{OR } 8{,}98$) y a peor evolución funcional ($\text{OR } 3{,}82$; `PMID 37161485`). **Los errores:** B diagnostica un estatus que el trazado no muestra; C descarta una señal útil; D es incompatible con un EEG reactivo; E va demasiado lejos: la reactividad se asoció a mejor evolución, pero no la asegura. **Buscar:** cefepime, uremia, hepatopatía, hipoglucemia y lesión estructural. **Límite:** fue un solo centro y se excluyó a pacientes con enfermedad neurológica previa. Si hay duda de estatus, el EEG se revisa con un especialista.
6. **Respuesta correcta: D.** En A2B, ni la dexmedetomidina ni la clonidina fueron superiores al propofol para llegar antes a la extubación. Hubo **más agitación** ($\text{RR } 1{,}54$) y **más bradicardia grave** ($\text{RR } 1{,}62$), con igual mortalidad a 180 días (`PMID 40388916`). Este paciente ya está bradicárdico. **Los errores:** A, B y C invierten los resultados; E inventa un grupo: el midazolam no se comparó. **Sepsis en particular:** MENDS2 tampoco encontró diferencias en días sin delirio ni coma, ventilación o mortalidad (`PMID 33528922`). **Lo que cambia la evolución:** analgesia primero, sedación ligera y evaluar todos los días si se puede suspender.

</details>

### 5.2 Casos "Detectá el error de guardia" (2 casos)
1. **Caso 1 — "Tiene 72 h de fentanilo a 60 µg/h (1.440 µg/d) pero todavía no lleva 5 días, así que cortamos de golpe la bomba sin pauta de transición":** Agitación severa, taquicardia $135$, diarrea e hipertensión a las 8 horas que se confunden con nuevo shock o infección.
   - *Error oculto:* **Ítem #12 (`PMID 37151892`)**: ya superó ambos umbrales de riesgo para **síndrome de abstinencia iatrogénica ($\ge 72\text{ h}$ y $\ge 1.200\ \mu\text{g/d}$)**.
2. **Caso 2 — "Epiléptico séptico estable con valproato a quien se rotó antibiótico a meropenem hace 36 h, y presenta estatus epiléptico":** El equipo solicita TAC nueva sin revisar interacciones.
   - *Error oculto:* los **carbapenémicos desploman los niveles séricos de ácido valproico en $-96\%$** por inducción de acilpéptido hidrolasa/inhibición de hidrólisis enteral del glucurónido.

### 5.3 Flashcards de repaso rápido (6 tarjetas)
1. **¿Qué mide realmente el kit comercial de "zonulina" (Scheffler 2018, `PMID 29459849`)?** → **Properdina** (complemento), **NO pre-haptoglobina 2**.
2. **¿Qué se sabe del riesgo de PRIS según la dosis de propofol?** → Es infrecuente (**$1{,}1\text{–}2{,}9\%$** en cohortes) y el riesgo sube por encima de **$5\text{ mg/kg/h}$** ($\text{OR } 1{,}93$ por cada $\text{mg/kg/h}$; Cremer 2001), pero **hay casos con $< 4\text{ mg/kg/h}$**. Alarma práctica: **$\text{CPK} > 5.000\text{ U/L}$**.
3. **¿Qué depura y qué NO depura la CKRT respecto al midazolam (Smeets 2024)?** → Depura **$43\%$ del metabolito $1\text{-OH-MG}$**, pero **NO depura midazolam padre**; además IL-6 alta ($300\text{ pg/mL}$) reduce su CL en $-24\%$.
4. **¿Qué ensayos adultos reemplazan a Neupane 2022 (pediátrico) en PK de midazolam?** → **Le Carpentier 2022** (`PMID 35776074`), **Smeets 2022/2024** (`35397768`/`37926072`) y **Shudofsky 2026** (`PMID 42468972`).
5. **¿Desde qué umbral temporal o de dosis diaria se debe prevenir abstinencia opioide (IWS)?** → **$\ge 72\text{ horas}$** o **$\ge 1.200\ \mu\text{g/día}$ de fentanilo ($\approx 50\ \mu\text{g/h}$)**.
6. **¿Qué ocurre con el ácido valproico al iniciar un carbapenémico y con midazolam al dar fluconazol?** → Carbapenem **reduce valproato $-96\%$**; fluconazol **eleva midazolam hasta $4\times$**.
7. **¿Qué mostró SuDDICU sobre resistencia?** → Menos organismos resistentes con SDD (16,8% vs 26,8%), con mortalidad a 90 días neutra (27,9% vs 29,5%).

---

## 6. Referencias Verificadas y Registro de Correcciones

1. **Chen et al.** Early SHAP prediction of sepsis-associated liver dysfunction ($\text{Bb}>0.75\text{–}0.80$, $\text{INR}>1.45$, $\text{AUC } 0.867/0.862$). 2026.
2. **Scheffler L et al.** Commercial "zonulin" ELISA detects properdin rather than prehaptoglobin-2. 2018. `PMID 29459849`.
3. **Varkila MRJ et al.** *Ann Intensive Care*. 2024. `PMID 38536623`; **Wozniak H (2024); SuDDICU** *N Engl J Med*. 2026. `PMID 41159880`; metaanálisis bayesiano de SDD, *NEJM Evid*. 2026. `PMID 41985173`; **PROSPECT** (2021) `PMID 34546300`; **NUTRIREA-2 (2018) & NUTRIREA-3 (2023).** **Soranno DE et al. (PQI).** *Crit Care*. 2025;29:81. `PMID 40011975`. **Serbanescu 2025** (scFOS en trauma), *BMC Med*. `PMID 41462238`; inulina en sepsis, *Crit Care*. 2025. `PMID 39806400`. I-FABP/citrulina vs endoscopia `PMID 41399684`; AGI/GIDS y mortalidad `PMID 41944494`; ecografía gástrica (Frontiers) `PMID 42088308`; TMF piloto `PMID 42174754`.

> Fuentes de las ampliaciones de 2.2 y 2.3: síntesis propias *Intestino, barrera y microbioma en sepsis* y *Encefalopatía asociada a sepsis 2024–2026* (bóveda). Lectura a nivel de abstract o resumen de resultados; los trabajos en revistas pay-to-publish están marcados.
4. **Ferlini L et al.** Periodic discharges and outcome in septic patients. *Crit Care*. 2023;27:179. `PMID 37161485`. **PRORETRO** — Altered lower brainstem response and mortality in deeply sedated critically ill patients. *Intensive Care Med*. 2025;51(6):1050-1061. `PMID 40512201`. **Peng Q et al.** Autoregulation-directed BP management and delirium in septic shock ($n=51$). *J Intensive Med*. 2024. `PMID 39035614`. **Hughes CG et al. (MENDS2).** *N Engl J Med*. 2021. `PMID 33528922`.
4b. **Shankar-Hari M et al.** Current knowledge and challenges of SAE. *Intensive Care Med*. 2026;52(8):1679-1696. `PMID 42301312`. **Hippensteel JA et al.** Heparan sulfate fragments mediate septic cognitive dysfunction. *J Clin Invest*. 2019. `PMID 30720464`. **Polito A et al.** Brain injury in human septic shock (MRI). *Crit Care*. 2013. `PMID 24047502`. **O'Keeffe F et al.** Serum biomarkers of delirium (systematic review). *Intensive Care Med Exp*. 2025. `PMID 40889075`. **Chung HY et al.** NfL in community-acquired pneumonia. 2023. `PMID 36479924`. **Hu H et al.** Succinate in SAE. *iScience*. 2025. `PMID 41550731`. **Sun M et al.** Postoperative sepsis and dementia. *Crit Care*. 2025. `PMID 39915868`. **Underwood J et al.** Dementia after bloodstream infection. *Age Ageing*. 2026. `PMID 42328806`. **Sahu R et al.** Cognitive recovery after critical illness. *J Intensive Care Med*. 2026. `PMID 41248045`.
5. **PRIS:** Cremer OL, *Lancet* 2001 `PMID 11197401`; Roberts RJ, *Crit Care* 2009 `PMID 19874582`; Schroeppel TJ, 2014 `PMID 23742861`; Krajčová A, 2015 `PMID 26558513` y 2019 `PMID 31584947`; Mirrakhimov AE, 2015 `PMID 25954513`; Hemphill S, *Br J Anaesth* 2019 `PMID 30857601`; Dauwe DF, *Intensive Care Med* 2021 `PMID 33052421`; Li WK, *J Crit Care* 2022 `PMID 35724444`; Djahel (Pitié-Salpêtrière), *Front Neurol* 2025 `PMID 41647789`. Leídos en abstract, salvo Mirrakhimov 2015 y pasajes de Djahel 2025. **SESAR (2025); A2B (2025).**
6. **Tesis MIRA-Research — Midazolam PK:** **Smeets TJL et al.** 2022 (`PMID 35397768`) & 2024 (`PMID 37926072`); **Le Carpentier E et al.** 2022 (`PMID 35776074`); **Shudofsky KN et al.** 2026 (`PMID 42468972`); **Kirwan C (2012); Ahonen J (1999).**
7. **Opioid iatrogenic withdrawal risk ($\ge 72\text{ h}$ / $\ge 1.200\ \mu\text{g/d}$).** `PMID 37151892`.
8. **Sedoanalgesia en el ventilado (síntesis propia, PMID verificados):** PADIS 2025 `PMID 39982143`; sedación profunda en 10.204 ventilados (*Lancet Respir Med* 2026) `PMID 41086817`; COVID-SED `PMID 35705989`; auditoría de RASS `PMID 42300982`; **A2B** (*JAMA* 2025) `PMID 40388916`; dexmedetomidina en shock séptico (MA) `PMID 40966880`; midazolam vs otros sedantes (MA 17 ECAs) `PMID 39827012`; **SESAR** `PMID 40098564`; volátiles (MA) `PMID 40474220`; ketamina (guía SCCS/SSAI) `PMID 39198198`, alucinaciones `PMID 40323454`; **ANALGESIC** `PMID 37235918`; paracetamol IV e hipotensión `PMID 40578485`; opioides por peso ideal `PMID 42262836`; **AID-ICU** `PMID 36286254`, a 1 año `PMID 38170227`; **Pro-MEDIC** `PMID 35220473`, **DEMEL** `PMID 40608082`, MA de melatonina `PMID 41051561`; dexmedetomidina nocturna (MA sueño) `PMID 37302381`; **BIS (Huespe, *Chest* 2024)** `PMID 38901489`; **ABCDEF ECA (Sosnowski 2026)** `PMID 42159452`; **TEAM** `PMID 36286256`, eventos adversos `PMID 39826257`; PRIS en cohorte `PMID 35724444`.

### Registro de correcciones de auditoría (`00-matriz-fuentes.md`)
- **PRIS (2026-12-13):** Retiradas las incidencias de $17\%$ y $31\%$ por dosis: estaban atribuidas a la cohorte de la Pitié-Salpêtrière, que no las informa. Una revisión (Mirrakhimov 2015) las atribuye a Hwang 2013, cuyo texto tampoco las contiene. La pauta de glucosa $6\text{–}8\text{ mg/kg/min}$ deja de figurar como rescate.
- **Ítem #4:** Retirada la cita pediátrica **Neupane 2022 (`PMID 36036654`)** en adultos y reemplazada por **Le Carpentier 2022**, **Smeets 2022/2024** y **Shudofsky 2026**.
- **Ítem #12:** Actualizado el umbral de vigilancia IWS de "$>5$ días" al umbral validado **$\ge 72\text{ h}$ o $\ge 1.200\ \mu\text{g/día}$ de fentanilo**.
- **Ítem #16:** Expuesto el artefacto metodológico de los ELISAs de "zonulina" (**Scheffler 2018**: properdina, no pre-haptoglobina 2) anulando correlaciones no válidas con pTLR4.
