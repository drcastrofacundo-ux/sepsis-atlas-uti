---
id: M04
titulo: "Microcirculación, Transporte de O₂, Oxigenación, Gap CO₂ y Biología del Lactato"
subtitulo: "De la heterogeneidad capilar (Østergaard) y ANDROMEDA-SHOCK-2 al efecto Haldane (Dubin 2025), Gudelunas 2024 y lactilación"
ultima_actualizacion: 2026-11-25
piloto_fase2: false
fuentes_nlm:
  - "Microcirculacion - Bibliografia extensa"
  - "Microcirculacion - Sintesis clinica y fenotipos"
  - "Oxigeno - clase Martes UTI"
  - "General"
  - "Varios"
fuentes_vault:
  - "Sepsis y Shock Septico/"
  - "04-Recursos/Papers/MOC Sepsis.md"
  - "00 Radar Bibliografico/"
palabras_clave:
  - microcirculación
  - CTH
  - Ince
  - PPV
  - ANDROMEDA-SHOCK-2
  - CRT
  - Gap CO2
  - efecto Haldane
  - hiperoxia
  - hipoxemia oculta
  - lactato
  - lactilación
---

# M04 — Microcirculación, Transporte de O₂, Oxigenación, Gap CO₂ y Biología del Lactato

---

## 1. Capa Base — Desde cero (Fisiología, Histología y Fundamentos)

### 1.1 Transporte global y extracción tisular de oxígeno ($\text{DO}_2$ / $\text{VO}_2$ / $\text{ERO}_2$)
La entrega sistémica de oxígeno hacia los tejidos depende del gasto cardíaco ($\text{GC}$) y del contenido arterial de oxígeno ($\text{CaO}_2$):

$$\text{CaO}_2 = (\text{Hb} \times 1{,}34 \times \text{SaO}_2) + (0{,}003 \times \text{PaO}_2)$$
$$\text{DO}_2 = \text{GC} \times \text{CaO}_2 \times 10\ (\text{mL/min})$$
$$\text{VO}_2 = \text{GC} \times (\text{CaO}_2 - \text{CvO}_2) \times 10, \qquad \text{ERO}_2 = \frac{\text{VO}_2}{\text{DO}_2}$$

En fisiología normal, cuando la $\text{DO}_2$ cae, los tejidos mantienen constante su $\text{VO}_2$ aumentando progresivamente la **tasa de extracción ($\text{ERO}_2$)** desde ~$25\%$ hasta ~$50\text{–}60\%$ (**fase independiente de flujo**). Al cruzar el punto crítico (**$\text{DO}_{2\text{crit}} \approx 300\text{–}330\text{ mL/min/m}^2$**), la extracción se satura y la $\text{VO}_2$ cae linealmente con el flujo (**fase dependiente de flujo**), disparando glucólisis anaerobia e hiperlactatemia hipóxica verdadera.

En el **shock séptico**, la curva $\text{DO}_2/\text{VO}_2$ sufre dos alteraciones críticas: (1) el techo de $\text{ERO}_2$ máxima se aplana por *shunt* microcirculatorio y falla mitocondrial (ver [M02](#module-M02)), y (2) la demanda metabólica basal suele elevarse, haciendo posible la **hipoxia tisular localizada aun con $\text{DO}_2$ global y $\text{S}_{\text{vc}}\text{O}_2$ aparentemente normales o altas**.

### 1.2 Arquitectura funcional de la unidad microvascular ($< 20\ \mu\text{m}$) y reología eritrocitaria
La macrohemodinamia (presión arterial, PVC, gasto cardíaco) únicamente transporta sangre hasta los grandes vasos; el intercambio real de gases, nutrientes y lactato sucede en vasos **$< 20\ \mu\text{m}$** (arteriolas terminales, metaarteriolas, capilares verdaderos y vénulas postcapilares):
- **Difusión radial de Krogh:** la distancia máxima que puede difundir el $\text{O}_2$ desde un capilar permeable hacia las mitocondrias disminuye drásticamente si el edema intersticial separa las células del endotelio (ver [M03](#module-M03)) o si capilares vecinos se cierran dejando "islotes hipóxicos".
- **Deformabilidad eritrocitaria (Baskurt; Piagnerelli):** en estado sano, un glóbulo rojo de $\sim 7{,}5\ \mu\text{m}$ debe deformarse para atravesar capilares de $3\text{–}5\ \mu\text{m}$. En sepsis, el estrés oxidativo y la lesión del glicocálix/espectrina vuelven rígido al eritrocito, enlenteciendo el tránsito capilar y favoreciendo microtrombosis y agregación junto a plaquetas y NETs ([M08](#module-M08)).

### 1.3 Ventanas clínicas e integradores metabólicos al pie de cama
1. **Ventana cutánea — Tiempo de Llenado Capilar (CRT):** compresión firme durante $10\text{ s}$ sobre la falange distal (con placa o dedo estandarizado) y cronómetro: normal $\le 3{,}0\text{ s}$. Es un reflejo directo del flujo arteriolar cutáneo y del tono simpático local, respondiendo en minutos a intervenciones reales de flujo/presión.
2. **Saturación venosa central ($\text{S}_{\text{vc}}\text{O}_2$):** balance global entre aporte y consumo ($\approx 1 - \text{ERO}_2$). Valores bajos ($< 65\text{–}70\%$) con anemia/hipoxia/bajo GC indican déficit de aporte o hiperextracción; valores **altos ($> 80\%$)** con lactato alto traducen *shunt* microcirculatorio o disfunción mitocondrial (*no* bienestar tisular).
3. **Diferencia veno-arterial de $\text{PCO}_2$ ($\Delta P_{\text{v-a}}\text{CO}_2$ o Gap $\text{CO}_2$):** por la ecuación de Fick aplicada al $\text{CO}_2$, $\Delta P_{\text{v-a}}\text{CO}_2 \propto \text{VCO}_2 / \text{GC}$. Normalmente $\le 6\text{ mmHg}$; un gap $> 6\text{ mmHg}$ sugiere clásicamente flujo sistémico insuficiente para "lavar" el $\text{CO}_2$ tisular (salvo artefacto Haldane!).
4. **Lactato sérico:** lejos de ser un mero "desecho de anaerobiosis", en sepsis responde al menos a tres fuentes simultáneas: (a) hipoperfusión verdadera por $\text{DO}_2 < \text{DO}_{2\text{crit}}$, (b) **glucólisis aerobia acelerada por estímulo $\beta_2$-adrenérgico** sobre la bomba $\text{Na}^+/\text{K}^+$-ATPasa muscular (**Levy 2005**, reversible con ouabaína experimental), y (c) **aclaramiento hepático/renal reducido**.

---

## 2. Capa Profundidad R2–R3 y Frontera (2022–2026)

### 2.1 Microcirculación sublingual, CTH maligna e incoherencia hemodinámica
- **De Backer et al. 2002:** hallazgo fundacional vigente: la proporción de vasos pequeños perfundidos (**PPV**, $< 20\ \mu\text{m}$) cae dramáticamente en sepsis al **$48\%$ frente al $90\%$** en sujetos sanos, independientemente de la PAM sistémica una vez corregida la hipotensión extrema.
- **Heterogeneidad del Tiempo de Tránsito Capilar — CTH "maligna" (Østergaard et al. 2015):** cuando unos capilares quedan obstruidos por microtrombos/edema y los vecinos reciben un flujo altísimo de compensación, los eritrocitos cruzan demasiado rápido (*shunt* funcional), reduciendo el tiempo disponible para descargar $\text{O}_2$. Subir ciegamente el gasto cardíaco con inotrópicos en presencia de CTH alta puede incluso empeorar el desvío capilar sin oxigenar los islotes hipóxicos.
- **Incoherencia hemodinámica (Ince 2015) y fenotipos 2025:** Ince clasificó 4 tipos de desconexión macro-micro: Tipo 1 (heterogeneidad inflamatoria), Tipo 2 (hemodilución por exceso de fluidos que reduce densidad funcional capilar y hematocrito capilar), Tipo 3 (taponamiento/vasoconstricción venosa por PVC alta o vasopresores excesivos) y Tipo 4 (edema intersticial con ampliación de la distancia de Krogh). Las nuevas taxonomías integradas **4V-2C (Vélez-Páez et al. 2025)** y **SLOOP (Huang et al. 2025)** refinan esta lectura acoplando variables venosas, macrohemodinámicas y de microscopía capilar.
- **Utilidad clínica actual de la videomicroscopía SDF/IDF:**
  - **DAMIS 2023:** integrar mediciones de microcirculación sublingual al pie de cama modificó efectivamente las prescripciones médicas en UCI, pero **no redujo la mortalidad a 30 días** — recordatorio de que medir mejor un lecho no mejora supervivencia mientras no exista una terapia microcirculatoria selectiva eficaz asociada al protocolo.
  - **Zhang et al. 2026:** conservar una **$\text{PPV}_{6\text{h}} > 68{,}6\%$** tras la resucitación temprana predijo supervivencia con **$\text{AUC } 0{,}788$**, reafirmando su valor como marcador pronóstico dinámico.
- **Monitoreo: qué avanzó y qué no (síntesis propia):**
  - **El consenso sigue siendo el de 2018** (segundo consenso ESICM de microcirculación sublingual): densidad capilar funcional y hematocrito capilar como capacidad **difusiva**, velocidad eritrocitaria como capacidad **convectiva**. No hay un tercero.
  - **Lo que sí avanzó es el análisis automatizado** (MicroTools, visión computacional, 2026), que ataca el cuello de botella del análisis offline por operador entrenado.
  - **Un tubo de sangre le ganó a la cámara** (piloto 2025, un centro): heparán sulfato plasmático por cromatografía-masas **AUC 0,85** vs densidad de De Backer **0,71**. Coherente con CLOVERS (M03), pero el método tampoco está disponible.
  - **El momento importa:** las alteraciones que **persisten a las 72 h** pesan más que las iniciales, y la PPV es el predictor microcirculatorio más fuerte. La pendiente de recuperación de la $\text{StO}_2$ tras el test de oclusión vascular (NIRS) se altera antes que los marcadores globales.
  - **Pruebas hemodinámicas agudas para medir el acoplamiento macro-micro (Crit Care 2026, no leído completo):** usar la elevación pasiva de piernas y el desafío de PAM para identificar a quién le sirve seguir reanimando la macrohemodinamia y a quién solo le suma sobrecarga y toxicidad adrenérgica.
  - **Se sabe medir la microcirculación mucho mejor de lo que se sabe tratarla:** no hay intervenciones microcirculatorias específicas nuevas 2024–2026 (vasopresina, terlipresina y fluidos con datos de 2010–2013).
- **Reología eritrocitaria (Baskurt / Piagnerelli):** la rigidez eritrocitaria sigue siendo un mecanismo clásico fisiopatológicamente validado; en nuestra revisión 2024–2026 **no surgieron nuevos ECAs** de terapias específicas modificadoras de deformabilidad eritrocitaria con beneficio clínico duro.

### 2.2 CRT y Gap $\text{CO}_2$: Del protocolo ANDROMEDA-2 al efecto Haldane (2025–2026)
- **CRT como guía operativa superior al lactato seriado:**
  - **ANDROMEDA-SHOCK-2 (*JAMA* 2025, `n = 1.467`, detallado en M05):** confirmó que una estrategia fisiológica guiada por **CRT** reduce fluidos en 6 h ($595$ vs $847\text{ mL}$), mejora días libres de soporte orgánico ($16{,}5$ vs $15{,}4$) y alcanza Win Ratio positivo ($\text{SWR } 1{,}16$, $p = 0{,}04$).
  - **YesReCan (Brosse et al. 2026):** valida la estandarización práctica y reproducibilidad interobservador del CRT en el paciente crítico real.
- **El péndulo del Gap $\text{CO}_2$ ($\Delta P_{\text{v-a}}\text{CO}_2$):**
  - **Valor pronóstico (Cheng et al. 2025):** un gap persistentemente $> 6\text{ mmHg}$ identificó mortalidad marcadamente superior (**$46{,}7\%$ vs $8{,}3\%$** cuando se normaliza).
  - **Fracaso como algoritmo único de intervención:** tanto **Su et al. 2018** como el ensayo aleatorizado **LACTEL 2025** resultaron **negativos** al intentar guiar la resucitación estrictamente para corregir $\Delta P_{\text{v-a}}\text{CO}_2$.
  - **Efecto Haldane como gran trampa interpretativa (Dubin & Pozo, *Chest* 2025):** al oxigenar más la hemoglobina (o cuando coexisten hiperoxia e hiperflujo con $\text{S}_{\text{v}}\text{O}_2$ elevada), se desplaza el $\text{CO}_2$ desde la hemoglobina hacia la forma disuelta aumentando artificialmente la $P_{\text{v}}\text{CO}_2$ sin cambios en el contenido total de $\text{CO}_2$. Resultado: **un $\Delta P_{\text{v-a}}\text{CO}_2 > 6\text{ mmHg}$ puede ser un falso positivo inducido por efecto Haldane/hiperoxia**, desencadenando bolos o dobutamina innecesarios si no se integra el contenido de $\text{CO}_2$, $\text{S}_{\text{vc}}\text{O}_2$ y CRT.
- **La historia completa del gap, en cuatro pasos (síntesis propia 2026):**
  1. **Fisiología:** el gap es un marcador de **adecuación del flujo** para lavar el $\text{CO}_2$, no de hipoxia tisular (rango normal $2\text{–}6\text{ mmHg}$; Lamia 2006; Ltaief 2021). El cociente $P_{\text{v-a}}\text{CO}_2/C_{\text{a-v}}\text{O}_2 > 1{,}4$ se propuso como señal de metabolismo anaeróbico (Mekontso-Dessap 2002).
  2. **Propuesta como meta:** Vallée 2008 instaló el corte de **6 mmHg** — con $\text{S}_{\text{vc}}\text{O}_2 \ge 70\%$ ya alcanzada, un gap $> 6$ identificaba pacientes todavía mal reanimados — y Ospina-Tascón 2013 ($n = 85$) asoció el gap persistentemente alto en las primeras 6 h con más disfunción orgánica y mortalidad. El $\Delta$ del gap tras un bolo se exploró también como marcador de respuesta a fluidos cuando no hay gasto cardíaco medido (Mesquida, AUC $0{,}76\text{–}0{,}83$).
  3. **Dos ECAs negativos:** Su 2018 (reanimación guiada por el cociente vs $\text{S}_{\text{v}}\text{O}_2$: sin diferencias en mortalidad ni disfunción orgánica) y **LACTEL 2025** ($n = 179$, lactato $\ge 3$): el grupo guiado por índices $\text{CO}_2\text{-O}_2$ recibió **más volumen, más noradrenalina y más dobutamina** sin mejor aclaramiento de lactato ni mortalidad (44,9% vs 33,3%, NS).
  4. **Por qué:** el gap está dominado por el efecto Haldane y la curva de disociación del $\text{CO}_2$ más que por el gasto cardíaco (Dubin y Pozo 2025). Asociación pronóstica no es utilidad terapéutica: el cociente es mayor en no sobrevivientes (SMD $0{,}75$) pero con heterogeneidad del 83% (Dubin 2022).
  - **Conclusión docente:** usar el gap para **interpretar** el estado hemodinámico junto con respuesta a fluidos, ecocardiografía y perfusión periférica; **no** para fijar un objetivo numérico de reanimación.

### 2.3 Oxigenoterapia en Sepsis: Ni hiperoxia (HYPERS2S) ni hipoxemia extrema (LOCO2) + Sesgo del oxímetro
- **Toxicidad microcirculatoria de la hiperoxia:** en modelos fisiológicos (**Farquhar 2009**, **AVOID**, **IOTA**), la hiperoxia ($\text{PaO}_2 > 150\text{–}300\text{ mmHg}$) provoca vasoconstricción arteriolar reactiva (sobre todo coronaria y cerebral) y caída de densidad capilar perfundida.
- **HYPERS2S (Asfar 2017):** detenido precozmente en shock séptico ventilado: $\text{FiO}_2\ 1{,}0$ durante 24 h mostró tendencia adversa en mortalidad (**$43\%$ vs $35\%$**) y más debilidad adquirida en UCI / atelectasias.
- **LOCO2 (Barrot 2020):** el péndulo opuesto restrictivo ($\text{PaO}_2\ 55\text{–}70\text{ mmHg}$ / $\text{SpO}_2\ 88\text{–}92\%$) en SDRA aumentó la **mortalidad a 90 d ($44{,}4\%$ vs $30{,}4\%$)** y los episodios de **isquemia mesentérica**.
- **Consenso de mega-ECAs (HOT-ICU; UK-ROX $n = 16.500$; LOGICAL $n = 1.840$):** sin ventaja clínica de dianas liberales extremas ni conservadoras extremas; la **zona segura práctica en UCI séptica** se sitúa en **$\text{SpO}_2\ 92\text{–}96\%$ ($\text{PaO}_2\ 65\text{–}90\text{ mmHg}$)**.
- **Sesgo cutáneo de la oximetría de pulso (Gudelunas et al. 2024):** en presencia de piel oscura y baja perfusión/vasoconstricción periférica, la **hipoxemia arterial oculta** ($\text{SaO}_2 < 88\%$ medida en gasometría mientras el pulsioxímetro marca $\text{SpO}_2 \ge 92\%$) tuvo una frecuencia de **$21{,}1\%$ en piel oscura frente a $1{,}1\%$ en piel clara**. Son **voluntarios sanos en laboratorio** ($n = 146$, `PMID 38109495`), no pacientes sépticos: la dirección del sesgo se aplica a la guardia, el porcentaje exacto no. Nunca confiar ciegamente en una $\text{SpO}_2$ de $93\%$ si el paciente tiene piel pigmentada y vasopresores/mala perfusión periférica: confirmar por gasometría arterial.

### 2.4 Biología moderna del Lactato (2020–2026): De marcador a señal epigenética
- **Perseguir el lactato con CRT ya normal se asoció a más muertes (Kattan et al. 2020):** análisis *post hoc* de ANDROMEDA-SHOCK: entre los pacientes cuyo **CRT ya era normal**, los asignados a perseguir el lactato recibieron más fluidos e inotrópicos y murieron más (**$40\%$ vs $23\%$; $\text{OR } 3{,}3$**, IC95% $1{,}5\text{–}7{,}1$; `PMID 32845407`). Es una asociación, no una prueba de causa.
- **Cinética bifásica y fuentes no hipóxicas (**Ahlstedt 2024; Castro 2026; Levy 2005**):** mientras en las primeras horas (típicamente hasta las $12\text{ h}$, heurística bifásica de **Castro 2026**) el lactato suele reflejar componente hemodinámico modificable, la persistencia $> 12\text{ h}$ con perfusión macro/cutánea recuperada obedece frecuentemente a glucólisis $\beta_2$-adrenérgica (**Levy 2005**), fallo hepático (ver [M11](#module-M11)), hipermetabolismo inflamatorio o hibernación celular.
- **Lactato como molécula inmunomoduladora y epigenética:**
  - **La inmunoparálisis es "todo apagado" (Cheng et al. 2016, *Nat Immunol*):** en leucocitos de sépticos inmunoparalizados caen **a la vez la glucólisis y el metabolismo oxidativo** (no un desplazamiento Warburg ↔ OXPHOS), con recuperación al mejorar el paciente y restauración parcial con IFN-γ. Es la base del brazo IFN-γ de ImmunoSep, que mejoró el SOFA sin cambiar la mortalidad (M02).
  - **Lactilación de histonas (Di et al. 2025; Guo et al. 2026):** el lactato actúa como sustrato epigenético (*lactyl-CoA*) modificando lisinas de histonas. En la única cohorte prospectiva humana con desenlace (**Guo 2026**), los que murieron tenían **menos** lactilación al día 3, no más — con solo 6 no sobrevivientes. El cociente de **Di 2025** no le ganó a la procalcitonina (AUC 0,915 vs 0,932), y el preclínico se contradice sobre si conviene subirla o bajarla. Línea de investigación, no test clínico.
- **El "descenso del lactato" como objetivo: cuatro ángulos, misma dirección (síntesis propia):**
  - **No mide la microcirculación:** el clearance de lactato y el cambio del MFI sublingual se asociaron al SOFA cada uno por su lado, pero **no entre sí** (Puskarich 2016, $n = 23$).
  - **No depende del volumen:** en el post hoc de CLASSIC ($n = 777$), la estrategia **restrictiva no retrasó la resolución de la hiperlactatemia** ($\text{HR } 0{,}94$ el día 1). Si el lactato midiera un déficit corregible con fluidos, el brazo restrictivo habría tardado más.
  - **El valor inicial sí, la trayectoria no:** en 12.132 pacientes de sala, el lactato inicial predijo mortalidad con fuerza (RR 2,65 si 2–3,9; 6,69 si $\ge 4$), pero no bajarlo en 6 h no predijo ni pase a UTI ni muerte (Dudaryk 2021, revista de calidad editorial limitada).
  - **El hígado:** en shock séptico hiperdinámico ovino, el clearance de lactato exógeno está deteriorado **sin hipoperfusión hepática** (bloqueo enzimático de piruvato deshidrogenasa y PEPCK; Tapia 2015). El hígado depura ~50% del lactato: con disfunción hepática metabólica, el lactato baja lento por motivos que los fluidos no corrigen.
- **El lactato también es combustible:** en voluntarios sanos, a 8 mmol/L el lactato aportó el **24% del metabolismo oxidativo cerebral** y redujo ~13% el consumo de glucosa (Koep 2025). No son sépticos, pero muestra que la hiperlactatemia es también un sustrato redistribuido. **No infundir lactato como terapia:** el lactato de sodio hipertónico en shock séptico ovino deterioró la presión y la función cardíaca después de las 12 h (Su 2016).
- **En la cama:** medir el lactato al ingreso para **pronóstico y triaje**; antes de las 6–12 h, un lactato alto obliga a buscar y corregir hipoperfusión; después, con CRT, $\text{S}_{\text{vc}}\text{O}_2$ y gap de $\text{CO}_2$ normales, **es metabolismo y no flujo**, y no debe generar más fluidos ni inotrópicos. En el paciente con catecolaminas altas, parte del lactato es glucólisis $\beta_2$ — lo que no significa betabloquear (M06).
- **Cociente Lactato/Albúmina (LAR):** pese a múltiples series retrospectivas entusiastas, su discriminación pronóstica incremental frente al lactato aislado resultó marginal (**$\text{AUC } 0{,}609$ vs $0{,}598$**), sin utilidad para guiar decisiones individuales al pie de cama.


### Novedades del barrido anual 2025–2026 (PubMed + avisos de correo, leídas en abstract)
> Agregadas el 2026-11-26 desde el abstract de PubMed (no el texto completo). Cada una lleva su PMID. Lista completa de candidatos en `candidatos-pubmed-correo.md`.

- **TARTARE-2S** (*Crit Care Med* 2026, ECA, $n = 194$, lactato $> 3$): apuntar a la **perfusión tisular** permitiendo PAM más baja que la recomendada no aumentó los días vivo con lactato normal y sin vasopresores (23 vs 22), con mortalidad a 30 días 24,7% vs 27,8% y sin señales de seguridad. `PMID 41105050`
- **Límites fisiológicos del CRT** (*Crit Care* 2026, endotoxemia humana, $n = 25$): el CRT cuantitativo siguió un curso **bifásico** que cruzó el umbral de 3 s en ambos sentidos en un mismo episodio (8,3 s a la 1,5 h; 1,3 s a las 5 h con inflamación persistente). La **temperatura de la piel** fue el principal determinante (−1,6 s por desvío estándar). Medir el CRT con la piel en cuenta. `PMID 42706575`
- **TRANSPORT** (*Intensive Care Med* 2026, ECA, 187 pacientes oncológicos con shock séptico y Hb $< 9$): transfundir con umbral de 9 vs 7 g/dL no mejoró la caída del lactato a 12 h (52% vs 50%), tuvo **más trombosis** (13% vs 1%) y mortalidad 46% vs 53% (NS); se detuvo por seguridad. `PMID 42616082`

---

## 3. Mitos vs. Evidencia — Cómo NO sobreinterpretarlo

1. **Mito: "El lactato sigue en 3,8 mmol/L tras 6 horas de resucitación aunque el CRT es de 1,8 s y la diuresis normal: hay que pasar otro litro de Ringer y subir noradrenalina."**
   - **Realidad (Kattan 2020; Ahlstedt 2024; Castro 2026):** perseguir el lactato cuando la perfusión periférica (CRT) ya se normalizó se asoció a mayor mortalidad (**$\text{OR } 3{,}3$**, *post hoc*); el lactato puede responder a estímulo $\beta_2$ (Levy 2005) o depuración lenta sin déficit de flujo.
2. **Mito: "Tiene Gap CO₂ de 8 mmHg, por lo tanto el gasto cardíaco es bajo y necesita dobutamina o fluidos."**
   - **Realidad (LACTEL 2025; Dubin & Pozo 2025):** un $\Delta P_{\text{v-a}}\text{CO}_2 > 6\text{ mmHg}$ con $\text{S}_{\text{vc}}\text{O}_2$ alta o hiperoxia puede ser un **falso positivo puro por efecto Haldane**; además LACTEL 2025 demostró que dirigir la terapia por Gap $\text{CO}_2$ no mejora el desenlace frente al estándar.
3. **Mito: "Poner $\text{FiO}_2$ al 100% / $\text{SpO}_2$ 100% da margen de seguridad extra al tejido séptico."**
   - **Realidad (HYPERS2S; Farquhar 2009; UK-ROX):** la hiperoxia genera vasoconstricción arteriolar, estrés oxidativo y caída capilar perfundida; mantener objetivo $\text{SpO}_2\ 92\text{–}96\%$.
4. **Mito: "El pulsioxímetro marca 93%, así que no hace falta gasometría."**
   - **Realidad (Gudelunas 2024):** en pacientes de piel oscura con vasoconstricción/hipoperfusión, la **hipoxemia arterial oculta ($\text{SaO}_2 < 88\%$)** alcanza el **$21{,}1\%$** vs $1{,}1\%$ en piel clara.
5. **Mito: "El cociente Lactato/Albúmina (LAR) es una brújula precisa para la guardia."**
   - **Realidad:** su $\text{AUC}$ global ($0{,}609$ vs $0{,}598$ del lactato solo) carece de poder discriminatorio clínico práctico.

---

## 4. Especificación del Simulador / Atlas Interactivo

- **Nombre UI:** *Simulador Integrado de Microcirculación, Transporte $\text{O}_2$, Haldane y Fenotipo de Lactato*
- **Controles:** `Hb` ($6{,}0\text{–}15{,}0\text{ g/dL}$), `SaO₂` ($82\text{–}100\%$), `PaO₂` ($50\text{–}400\text{ mmHg}$), `Índice Cardíaco` ($1{,}5\text{–}6{,}0\text{ L/min/m}^2$), `CTH / Heterogeneidad capilar (PPV%)` ($30\text{–}95\%$), `CRT` ($1{,}0\text{–}7{,}0\text{ s}$), `Lactato` ($0{,}8\text{–}12{,}0\text{ mmol/L}$), `Horas de resucitación` ($1\text{–}36\text{ h}$), `S_vcO₂` ($40\text{–}92\%$), `Tono piel oscura + vasoconstricción` (toggle), `ΔP_v-a CO₂ medido` ($2\text{–}14\text{ mmHg}$).
- **Motor y salidas:** calcula $\text{CaO}_2$, $\text{DO}_2$ (alerta si $<\text{DO}_{2\text{crit}}\ 300\text{–}330\text{ mL/min/m}^2$), $\text{ERO}_2$, riesgo de vasoconstricción hiperóxica ($\text{PaO}_2 > 150$), alerta **Gudelunas 2024 ($21{,}1\%$ riesgo hipoxemia oculta)**, bandera **Efecto Haldane (Dubin 2025)** si $\text{Gap CO}_2 > 6$ coexiste con $\text{S}_{\text{vc}}\text{O}_2 > 75\%$ / hiperoxia, y clasificador **Kattan 2020** (STOP fluidos si $\text{CRT} \le 3{,}0\text{ s}$ pese a lactato alto).
- **Presets (4):** (1) *Shock con $\text{DO}_2 < 300$ real*, (2) *Trampa Kattan (CRT $1{,}8\text{ s}$ + Lactato $4{,}2$)*, (3) *Trampa Haldane + Hiperoxia ($\text{PaO}_2\ 280$ + $\text{S}_{\text{vc}}\text{O}_2\ 82\%$ + Gap $8$)*, (4) *Hipoxemia oculta Gudelunas (piel oscura + NA alta + $\text{SpO}_2\ 92\%$)*.
- **SVG:** red capilar de Krogh comparando perfusión homogénea ($PPV\ 90\%$) vs CTH maligna/incoherencia de Ince (vasos trombosados + *shunt* rápido + edema intersticial) + curva bifásica $\text{DO}_2/\text{VO}_2$.

---

## 5. Actividades de Entrenamiento (SATI)

### 5.1 Preguntas de Opción Múltiple (estilo Examen Integrador SATI — 5 opciones)

**Pregunta 1.** Varón de $54\text{ años}$, hora $8$ de un shock séptico por neumonía. Tiene $\text{PAM } 69\text{ mmHg}$ con noradrenalina $0{,}15\ \mu\text{g/kg/min}$, diuresis $1\text{ mL/kg/h}$, llenado capilar de $1{,}9\text{ s}$ y $\text{S}_{\text{vc}}\text{O}_2\ 73\%$. El lactato bajó de $6{,}2$ a $3{,}9\text{ mmol/L}$. ¿Qué conducta es la más adecuada?
- A) Dar 1.000 mL de cristaloides, porque el lactato todavía está por encima de 2 mmol/L.
- B) No escalar la reanimación, repetir el lactato y vigilar la perfusión periférica.
- C) Iniciar dobutamina, porque el lactato alto indica que el gasto cardíaco es insuficiente.
- D) Subir la noradrenalina hasta una PAM de 85 mmHg para acelerar la caída del lactato.
- E) Dar bicarbonato de sodio para corregir el lactato antes de cumplir las doce horas.

**Pregunta 2.** Paciente ventilado con $\text{FiO}_2\ 0{,}85$ y $\text{PaO}_2\ 245\text{ mmHg}$. Tiene índice cardíaco de $4{,}1\text{ L/min/m}^2$, llenado capilar de $2{,}2\text{ s}$, $\text{S}_{\text{vc}}\text{O}_2\ 81\%$ y una diferencia venoarterial de $\text{CO}_2$ de $8{,}5\text{ mmHg}$. ¿Cuál es la interpretación más probable?
- A) La diferencia mayor de 6 mmHg confirma un gasto bajo, aunque el índice medido sea alto.
- B) La diferencia indica hipoxia tisular, y corresponde llevar la FiO₂ a 1,0 cuanto antes.
- C) La saturación venosa alta descarta una alteración microvascular en este paciente.
- D) La hiperoxia aumenta la diferencia por efecto Haldane, aunque el flujo sea suficiente.
- E) La diferencia se debe a la ventilación: se corrige al aumentar el volumen minuto.

**Pregunta 3.** Mujer de $60\text{ años}$ con shock séptico, ventilada con $\text{FiO}_2\ 0{,}80$, $\text{SpO}_2\ 100\%$ y $\text{PaO}_2\ 230\text{ mmHg}$. No tiene intoxicación por monóxido ni otra indicación de oxígeno en dosis altas. ¿Qué conviene hacer con la oxigenación?
- A) Mantener la FiO₂, porque la reserva de oxígeno protege los órganos durante el shock.
- B) Subir la FiO₂ a 1,0 durante 24 horas, porque redujo la mortalidad en el shock séptico.
- C) Bajar la FiO₂ hasta una PaO₂ de 55 mmHg, porque el límite más bajo es el más seguro.
- D) Mantener la FiO₂ y bajar la PEEP, porque así se evita la toxicidad por el oxígeno.
- E) Bajar la FiO₂ hasta una saturación de 92–96 % y confirmar con una gasometría.

**Pregunta 4.** Después de $5\text{ L}$ de cristaloides, un paciente séptico tiene $\text{PAM } 72\text{ mmHg}$, gasto cardíaco alto, hemoglobina que bajó de $11$ a $7{,}6\text{ g/dL}$ sin sangrado y piel moteada. La videomicroscopía sublingual muestra **menor densidad de capilares**. ¿Qué mecanismo explica mejor el cuadro?
- A) Hemodilución: hay flujo global, pero los capilares con eritrocitos quedan más separados.
- B) Hipovolemia persistente: hace falta más volumen hasta que desaparezca la piel moteada.
- C) Gasto insuficiente: corresponde dobutamina, aunque el gasto medido sea alto.
- D) Anemia por consumo: la sepsis destruye eritrocitos y el volumen dado no influye.
- E) Artefacto de la técnica: con PAM de 72 la microcirculación tiene que ser normal.

**Pregunta 5.** Mujer de $66\text{ años}$, hora $3$ de un shock séptico. Tiene $\text{PAM } 68\text{ mmHg}$ con noradrenalina $0{,}12\ \mu\text{g/kg/min}$ y lactato de $1{,}9\text{ mmol/L}$, pero el **llenado capilar es de $4{,}8\text{ s}$** y las rodillas están moteadas. La sala está templada. ¿Qué corresponde?
- A) Considerar resuelto el shock, porque la presión y el lactato ya están en valores normales.
- B) Considerar que hay hipoperfusión, y evaluar la respuesta a fluidos y la función cardíaca.
- C) Esperar hasta que suba el lactato, porque sin ese dato no se puede hablar de hipoperfusión.
- D) Dar 30 mL/kg de cristaloides sin más evaluación, porque el llenado capilar está prolongado.
- E) Suspender la noradrenalina, porque la vasoconstricción explica por sí sola el hallazgo.

**Pregunta 6.** Dos ensayos probaron guiar la reanimación con índices derivados del $\text{CO}_2$ venoarterial y no mejoraron los desenlaces. En uno, la mortalidad a 28 días fue de $33{,}3\%$ vs $44{,}9\%$ ($p = 0{,}15$; $n = 179$). ¿Cómo conviene usar esa diferencia de $\text{CO}_2$?
- A) Como meta principal, porque la mortalidad fue once puntos menor en uno de los ensayos.
- B) Como indicación de dobutamina siempre que supere los 6 mmHg, sin mirar otros datos.
- C) Como un dato más sobre el flujo, sin tomar su corrección como meta de la reanimación.
- D) Como prueba de hipoxia tisular, porque solo aumenta cuando falta oxígeno en la célula.
- E) De ninguna manera, porque dos ensayos neutros demuestran que no informa sobre el flujo.

<details>
<summary>Ver respuestas y justificación (Preguntas 1–6)</summary>

1. **Respuesta correcta: B.** La perfusión clínica está bien y el lactato **baja**. No hace falta que sea normal para dejar de empujar. **Evidencia:** en un análisis *post hoc* de ANDROMEDA-SHOCK, los pacientes con llenado capilar ya normal asignados a perseguir el lactato recibieron más fluidos e inotrópicos y murieron más ($40\%$ vs $23\%$; $\text{OR } 3{,}3$; IC95% $1{,}5\text{–}7{,}1$; `PMID 32845407`). **Los errores:** A, C y D tratan el número; E cambia el pH, no la causa. **Límite:** es un análisis *post hoc*. Si el lactato deja de bajar o vuelve a subir, hay que buscar foco no controlado, isquemia o falla hepática.
2. **Respuesta correcta: D.** Con mucha oxigenación venosa, la hemoglobina transporta menos $\text{CO}_2$ y su presión venosa sube sin que falte flujo: es el **efecto Haldane** (Dubin y Pozo 2025, `PMID 40210306`). El gasto medido y la perfusión apoyan esa lectura. **Los errores:** A le cree más al indicador que a la medición; B agrava la hiperoxia; C va demasiado lejos: una saturación venosa alta puede coexistir con mala extracción; E confunde: la ventilación cambia la $\text{PCO}_2$ de los dos lados. **Conducta:** bajar la $\text{FiO}_2$ y repetir la medición antes de interpretarla.
3. **Respuesta correcta: E.** No hay beneficio en la hiperoxia. **Evidencia:** en HYPERS2S, $\text{FiO}_2\ 1{,}0$ en shock séptico dio $43\%$ vs $35\%$ de mortalidad ($p = 0{,}12$) y el ensayo se detuvo por seguridad (`PMID 28219612`). El otro extremo tampoco: en LOCO2 (SDRA), una $\text{PaO}_2$ de $55\text{–}70$ se asoció a más mortalidad a 90 días ($44{,}4\%$ vs $30{,}4\%$) y hubo cinco isquemias mesentéricas (`PMID 32160661`). **Los errores:** A y B sostienen la hiperoxia; C se va al extremo opuesto; D arriesga colapso pulmonar sin corregir el problema. **Límite:** $92\text{–}96\%$ es un rango práctico, no el ganador de un ensayo. En piel oscura o mala perfusión, confirmá con gasometría.
4. **Respuesta correcta: A.** Es la **alteración tipo 2** de la clasificación de Ince: hemodilución con caída de la densidad capilar, aunque la macrohemodinamia parezca buena (`PMID 26729241`). Más cristaloides pueden empeorar el aporte de oxígeno. **Los errores:** B y C intentan subir un flujo que ya es alto; D ignora los $5\text{ L}$; E supone una coherencia que en la sepsis se pierde: De Backer encontró $48\%$ de vasos pequeños perfundidos, frente a $90\%$ en sanos (`PMID 12091178`). **Límite:** la videomicroscopía todavía es una herramienta de investigación. La transfusión se decide por sus propios criterios, no por esta imagen.
5. **Respuesta correcta: B.** Un lactato casi normal no descarta **hipoperfusión**. El llenado capilar prolongado obliga a buscar la causa: precarga, función cardíaca o presión insuficiente. **Evidencia:** en los ensayos ANDROMEDA, un llenado capilar inicial normal se asoció a menos mortalidad a 28 días que uno alterado ($21{,}1\%$ vs $34{,}3\%$; `PMID 43025026`). En ANDROMEDA-SHOCK-2, el protocolo guiado por llenado capilar fue superior en el desenlace compuesto, sobre todo por menos soporte vital (`PMID 41159835`). **Los errores:** A y C esperan al lactato; D da volumen sin saber si responde o lo tolera; E quita la presión de perfusión. **Límite:** el frío, la edad y el color de la piel modifican el llenado capilar: medilo con técnica uniforme.
6. **Respuesta correcta: C.** Que un valor **informe** no quiere decir que **corregirlo** mejore al paciente. Los dos ensayos fueron neutros: LACTEL (`PMID 39615831`) y Su 2018 (`PMID 30278407`). **Los errores:** A lee como real una diferencia compatible con el azar, en un ensayo pequeño cuyo objetivo era el lactato; B convierte un número en indicación; D es falso, porque depende sobre todo del flujo y del transporte de $\text{CO}_2$; E confunde falta de beneficio como meta con falta de información. **Para la guardia:** si está alto, mirá el gasto con ecografía, la perfusión y la $\text{PaO}_2$ antes de actuar.

</details>

### 5.2 Casos "Detectá el error de guardia" (2 casos)
1. **Caso 1 — "Dos pacientes y un solo número en el monitor":** Misma guardia, dos camas. *Cama A:* shock séptico ventilado con $\text{FiO}_2\ 0{,}80$, $\text{SpO}_2\ 100\%$ y $\text{PaO}_2\ 310\text{ mmHg}$; se deja así "por si acaso". *Cama B:* paciente de piel oscura con noradrenalina, manos frías y mala onda de pulso, $\text{SpO}_2\ 92\%$ con cánula nasal; se anota "satura bien" y no se pide gasometría.
   - *Error oculto:* Son dos errores opuestos: exceso de oxígeno en la cama A y una hipoxemia que puede estar pasando inadvertida en la B. **Cama A:** bajar la $\text{FiO}_2$ de a pasos hasta $\text{SpO}_2\ 92\text{–}96\%$ y controlar. En HYPERS2S, $\text{FiO}_2\ 1{,}0$ durante 24 h tuvo más eventos adversos graves ($85\%$ vs $76\%$; $p = 0{,}02$); la diferencia de mortalidad ($43\%$ vs $35\%$) no fue significativa ($p = 0{,}12$) y el ensayo se detuvo antes (`PMID 28219612`). **Cama B:** gasometría arterial ahora, revisar la onda y cambiar el sensor de lugar, y titular el oxígeno por $\text{SaO}_2/\text{PaO}_2$ hasta saber cuánto se equivoca el oxímetro en ese paciente. Con baja perfusión, el oxímetro marcó $92\text{–}96\%$ teniendo $\text{SaO}_2 < 88\%$ en el $21{,}1\%$ con piel oscura y el $1{,}1\%$ con piel clara (Gudelunas 2024, `PMID 38109495`). **Límite:** ese estudio se hizo en voluntarios sanos; justifica pedir la gasometría, no calcular el riesgo de tu paciente.
2. **Caso 2 — "El gap que no baja":** Shock séptico ya reanimado y ventilado: $\text{CRT } 2{,}0\text{ s}$, lactato en descenso, $\text{S}_{\text{vc}}\text{O}_2\ 82\%$, $\text{PaO}_2\ 220\text{ mmHg}$. El $\text{Gap CO}_2$ da $7{,}5\text{ mmHg}$. El equipo concluye que falta gasto cardíaco y pasa $1.500\text{ mL}$ de cristaloides.
   - *Error oculto:* Se trató un número aislado que contradice al resto del cuadro: el $\text{CRT}$ es normal, el lactato baja y la $\text{S}_{\text{vc}}\text{O}_2$ es alta. Con hiperoxia y sangre venosa muy oxigenada, el **efecto Haldane** puede elevar la $P_{\text{v}}\text{CO}_2$ sin que falte flujo (Dubin y Pozo 2025, `PMID 40210306`). **Qué hacer:** no dar volumen por el gap; bajar la $\text{FiO}_2$ a una meta de $\text{SpO}_2\ 92\text{–}96\%$ y repetir las dos gasometrías, bien tomadas y sin demora. Si el gap sigue alto, medir el flujo (VTI o gasto) y dar líquidos solo si hay hipoperfusión **y** respuesta a fluidos demostrada. **Evidencia:** guiar la reanimación por índices de $\text{CO}_2\text{-O}_2$ no mejoró la depuración de lactato en LACTEL ($43{,}8\%$ vs $50\%$; $p = 0{,}497$; `PMID 39615831`), y en Su 2018 tampoco mejoró el pronóstico (`PMID 30278407`). **Límite:** un gap alto no siempre es falso; con $\text{CRT}$ prolongado o lactato en ascenso obliga a buscar bajo gasto.

### 5.3 Flashcards de repaso rápido (6 tarjetas)
1. **¿Qué porcentaje cayó la perfusión de pequeños vasos ($<20\ \mu\text{m}$) en De Backer 2002?** → **$48\%$** frente al **$90\%$** normal; en Zhang 2026 una $\text{PPV}_{6\text{h}} > 68{,}6\%$ predijo supervivencia ($\text{AUC } 0{,}788$).
2. **¿Qué pasa si se empuja el tratamiento por lactato alto cuando el CRT ya está $\le 3\text{ s}$ (Kattan 2020)?** → Se asoció a más mortalidad (**$40\%$ vs $23\%$; $\text{OR } 3{,}3$**, análisis *post hoc*).
3. **¿Cómo produce el efecto Haldane un falso positivo del Gap $\text{CO}_2$ (Dubin & Pozo 2025)?** → La alta saturación/oxigenación venosa desplaza $\text{CO}_2$ desde la hemoglobina al plasma disuelto, elevando $P_{\text{v}}\text{CO}_2$ y $\Delta P_{\text{v-a}}\text{CO}_2$ sin déficit de gasto cardíaco.
4. **¿Qué resultados opuestos mostraron HYPERS2S y LOCO2 sobre el blanco de $\text{O}_2$?** → **HYPERS2S** ($\text{FiO}_2\ 1{,}0$): $43\%$ vs $35\%$ mort y debilidad; **LOCO2** ($\text{PaO}_2\ 55\text{–}70$): $44{,}4\%$ vs $30{,}4\%$ mort e isquemia mesentérica → blanco seguro **$\text{SpO}_2\ 92\text{–}96\%$**.
5. **¿Cuál fue la tasa de hipoxemia oculta en piel oscura con hipoperfusión en Gudelunas 2024?** → **$21{,}1\%$** frente a **$1{,}1\%$** en piel clara.
6. **¿Para qué sirve hoy medir el cociente Lactato/Albúmina (LAR) en la toma de decisiones?** → Discriminación muy pobre (**$\text{AUC } 0{,}609$ vs $0{,}598$** del lactato solo); no sustituye la evaluación multimodal.
7. **¿Qué modifica el CRT además de la perfusión?** → La temperatura de la piel (−1,6 s por desvío estándar): en endotoxemia humana el CRT cruzó los 3 s en ambos sentidos en un mismo episodio (`PMID 42706575`).

---

## 6. Referencias Verificadas y Registro de Correcciones

1. **Østergaard L et al.** Capillary transit time heterogeneity (CTH) and microvascular oxygen extraction in sepsis. 2015.
2. **De Backer D et al.** Microvascular blood flow is altered in patients with sepsis ($<20\ \mu\text{m}$ $48\%$ vs $90\%$). *Am J Respir Crit Care Med*. 2002.
3. **Ince C.** Hemodynamic coherence and the rationale for monitoring the microcirculation. *Crit Care*. 2015. `PMID 26729241`. **Second consensus on the assessment of sublingual microcirculation.** *Intensive Care Med*. 2018. `PMID 29411044`. **MicroTools** (2026) `PMID 41485226`. **Biomarkers of microcirculatory dysfunction in sepsis (piloto, heparán sulfato vs De Backer).** 2025. `PMID 41065504`. *Acute hemodynamic tests for macro-to-microcirculatory coupling*. *Crit Care*. 2026. DOI 10.1186/s13054-026-06018-5. Fuente: síntesis propia *Microcirculación en sepsis — fisiología, monitoreo y pronóstico*.
4. **Vélez-Páez JL et al.** 4V-2C microvascular classification. 2025; **Huang et al.** SLOOP phenotype. 2025.
5. **Bruno RR et al. (DAMIS Study Group).** Sublingual microcirculation evaluation and 30-day mortality in ICU shock. *Intensive Care Med*. 2023.
6. **Zhang et al.** $\text{PPV}_{6\text{h}} > 68.6\%$ ($\text{AUC } 0.788$) prognostic utility in sepsis resuscitation. 2026.
7. **Hernández G et al. (ANDROMEDA-SHOCK 1 & 2).** *JAMA*. 2019 / 2025; **Brosse et al. (YesReCan).** Bedside CRT standardization. 2026.
8. **Cheng et al. (2025); Su L et al.** $P_{\text{v-a}}\text{CO}_2/C_{\text{a-v}}\text{O}_2$-directed resuscitation vs $\text{SvO}_2$ (RCT). *J Crit Care*. 2018. `PMID 30278407`; **Guinot PG et al. (LACTEL).** *Chest*. 2025;167(4):1068-78. `PMID 39615831`.
9. **Dubin A, Pozo MO.** Central venous minus arterial $\text{CO}_2$ and its ratio are misleading surrogates for tissue perfusion. *Chest*. 2025;167(4):923-5. `PMID 40210306`. **Dubin A et al.** Gap ratio vs lactate as mortality predictors (meta-analysis). *Rev Bras Ter Intensiva*. 2022. `PMID 35946659`.
9b. **Mekontso-Dessap A et al.** *Intensive Care Med*. 2002. `PMID 11904655`. **Lamia B, Monnet X, Teboul JL.** *Minerva Anestesiol*. 2006. `PMID 16682934`. **Ltaief Z et al.** Pathophysiology of the veno-arterial $\text{PCO}_2$ gap. *Crit Care*. 2021. `PMID 34461974`. **Vallée F et al.** *Intensive Care Med*. 2008. `PMID 18607565`. **Ospina-Tascón GA et al.** *Crit Care*. 2013. `PMID 24330804`. **Mesquida J et al.** Gap as marker of fluid responsiveness. `PMID 34446823`.
10. **Asfar P et al. (HYPERS2S, *Lancet Respir Med* 2017); Barrot L et al. (LOCO2, *NEJM* 2020); HOT-ICU; UK-ROX ($n=16.500$); LOGICAL ($n=1.840$); Farquhar H et al. (2009).**
11. **Gudelunas MK et al.** Low perfusion and missed diagnosis of hypoxemia by pulse oximetry in darkly pigmented skin ($21.1\%$ vs $1.1\%$; 146 voluntarios sanos). *Anesth Analg*. 2024. `PMID 38109495`.
12. **Kattan E et al.** Lactate-targeted resuscitation in septic shock with normal CRT (post hoc ANDROMEDA-SHOCK). *Ann Intensive Care*. 2020;10:114. `PMID 32845407`.
12b. **Castro R, Hernández G, Kattan E, Bakker J (2026)** cinética bifásica, `PMID 41101140`; **Guo 2026** lactilación con desenlace, `PMID 40663442`; **Cheng SC et al.** Broad defects in leukocyte energy metabolism in sepsis immunoparalysis. *Nat Immunol*. 2016. `PMID 26950237`; **Puskarich MA et al.** *Acad Emerg Med*. 2016. `PMID 26825368`; **Ahlstedt C et al.** (post hoc CLASSIC). *Intensive Care Med*. 2024. `PMID 38598125`, editorial `PMID 38635045`; **Dudaryk R et al.** *Cureus*. 2021. `PMID 33738169`; **Tapia P et al.** *Crit Care*. 2015. `PMID 25898244`; **Koep JL et al.** *J Physiol*. 2025. `PMID 41037311`; **Su F et al.** hypertonic sodium lactate. *Shock*. 2016. `PMID 27392154`; **Wangueu LT et al.** *Crit Care*. 2025. `PMID 41137071`. Fuente: síntesis propia *Lactato e inmunometabolismo en sepsis* (bóveda).
13. **Levy B et al. (2005); Ahlstedt C et al. (2024); Castro R et al. (2026); Cheng SC et al. (2016); Di et al. (2025); Guo et al. (2026).** Adrenergic hyperlactatemia, 12-h biphasic kinetics, immunoparalysis, and histone lactylation.

### Registro de correcciones de auditoría (`00-matriz-fuentes.md`)
- **Ítem #6 (Reología eritrocitaria):** Preservados los aportes clásicos de **Baskurt / Piagnerelli** sobre rigidez del eritrocito séptico dejando explícito que **no existieron actualizaciones terapéuticas duras 2024–2026** (evitando invenciones).
- **Ítem #12 (Gap $\text{CO}_2$ y Haldane):** Corregida la interpretación ingenua de $\Delta P_{\text{v-a}}\text{CO}_2 > 6$ como bajo flujo automático, incorporando el resultado negativo de **LACTEL 2025** / **Su 2018** y el mecanismo del **efecto Haldane (Dubin & Pozo, *Chest* 2025)**.
