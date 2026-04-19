# MPC Masterclass Exhaustiva: Producción de Rap Avanzada en Akai MPC

Este documento es un tutorial paso a paso diseñado para llevarte desde la configuración inicial y la manipulación de audio analógico, hasta la exportación y el diseño de sonido de nivel maestro, aplicable a cualquier unidad del ecosistema MPC.

---

## MÓDULO 1: Configuración de Audio, Arquitectura y Coloración

Para comenzar un proyecto de rap, la primera decisión técnica es la configuración del motor de audio. Las diferentes eras del Boom Bap están dictadas por la resolución de bits.

### Tutorial 1.1: Entendiendo y Configurando la Profundidad de Bits

El clásico MPC 60 operaba a 12 bits, mientras que el reverenciado MPC 3000 estableció el estándar de 16 bits. Hoy en día puedes elegir.

**Diferencia Técnica:**

| Resolución | Rango Dinámico | Característica Sónica | Aplicación Recomendada |
|-----------|---------------|----------------------|------------------------|
| **12 bits** | ~72 dB | Aliasing, distorsión armónica, textura "sucia" y granulada | Emulación vintage, Boom Bap clásico de era dorada |
| **16 bits** | ~96 dB | Estándar CD. Impacto clásico y contundente sin ruido excesivo | Samplear vinilo para Boom Bap. Calidad de referencia universal |
| **24 bits** | ~144 dB | Máximo headroom. Grabación limpia sin ruido de fondo apreciable | Instrumentos en vivo, modo controlador hacia DAW (Trap, R&B moderno) |

**Aplicación Práctica:**
- Si vas a samplear un vinilo sucio buscando la textura clásica del Boom Bap, configura tu proyecto o graba a **16 bits**; esto introduce sutilmente armónicos cálidos en los transitorios.
- Si usas el MPC en modo controlador hacia un DAW para música moderna (Trap, R&B), trabaja a **24 bits** para máximo headroom.

---

### Tutorial 1.2: El Truco de la E-mu SP-1200 (Aliasing a 45 RPM)

La E-mu SP-1200 tenía solo 10 segundos de memoria total. Para aprovecharla, los productores grababan los discos a 45 RPM en lugar de 33.3 RPM — la muestra duraba menos tiempo, ocupaba menos RAM. El resultado colateral fue el sonido de 12 bits que definió el Boom Bap.

**Paso a Paso:**

1. **Grabación Analógica:** Configura tu tocadiscos a **45 RPM** (en lugar de 33.3 RPM) y aumenta el Pitch del plato al máximo. Graba tu muestra de jazz o soul directamente al Sampler del MPC.

2. **Re-afinación en el MPC:** Ve a **Program Edit** → selecciona el Pad con el sample.

3. **Ajuste de Tune:** Reduce agresivamente el parámetro **Tune** (afinación) en semitonos negativos hasta devolver el sample a su velocidad original.

> **Por qué funciona:** Al forzar esta reducción matemática sin Time-Stretch moderno, el motor digital no puede interpolar limpiamente y genera **aliasing** (distorsión armónica digital) y pérdida de brillo en los agudos, recreando exactamente la suciedad de 12 bits de la era dorada.

---

## MÓDULO 2: Sampleo, Chopping y Extracción (Stems)

El corte forense de un sample requiere conocer qué algoritmo usar según la fuente musical.

### Tutorial 2.1: 3 Métodos de Chopping Paso a Paso

Ve a la pantalla **Sample Edit** y accede a la pestaña de **Chop**. Tienes tres vías:

#### Método 1: Manual (Para Melodías y Cuerdas)

1. Usa el dial principal para mover los marcadores de **Start** y **End**.
2. Haz **zoom al máximo** en la forma de onda.
3. Coloca el corte estrictamente en los **Cruces por Cero** (Zero-Crossings — la línea horizontal central).
4. Esto garantiza que no haya "clics" ni pops indeseados al disparar el pad.

**Mejor para:** Bucles melódicos de cuerdas, pianos, voces. Cualquier material tonal donde los clics son audibles.

#### Método 2: Threshold (Para Drum Breaks limpios)

1. Selecciona el modo **Threshold** (Umbral).
2. Ajusta el nivel en dB para que la máquina detecte automáticamente los transitorios (picos) de los bombos y cajas.
3. La MPC coloca marcadores automáticamente en cada golpe detectado.

**Mejor para:** Breaks de batería con golpes claramente separados. Extrae baterías sueltas en segundos.

#### Método 3: Lazy Chop (Para fluidez y groove)

1. Reproduce el sample completo.
2. Mientras suena, **golpea los pads físicamente** al ritmo de la música.
3. La máquina colocará un marcador de corte (slice) en el milisegundo exacto de tu golpe.
4. Cuando termines, presiona **Shift + Convert** → selecciona **"New Drum Program Using Slices"** para asignar los cortes a los pads automáticamente.

**Mejor para:** Cuando quieres que el groove quede orgánicamente atado a tu propio timing biológico.

---

### Tutorial 2.2: Separación de Stems por IA (MPC 3.0 / Firmware 2.14+)

Disponible en MPC X, Live II, One+, Key 61 con firmware 2.14 o superior.

**Flujo completo:**

1. Entra a **Sample Edit** y toca la pestaña **Stems**.
2. Presiona **Create Stems**. El algoritmo offline procesará el archivo.
   > Requiere la previa descarga del modelo vía Wi-Fi (registro inMusic requerido). Una vez descargado, corre 100% offline.
3. El MPC generará **4 capas aisladas:** Voces, Bajo, Batería y Melodía.

**Flujo práctico para Boom Bap:**
- Mutea el Stem de la batería original del disco de vinilo viejo.
- Quédate con un bucle de cuerdas y piano estéril.
- Deja espacio libre para que programes tus propios Drum Chops masivos sin choques de frecuencias.

---

## MÓDULO 3: Ingeniería Rítmica y la Matemática del Groove

El rap no se sostiene sobre rejillas perfectas. Se sostiene sobre el desplazamiento micro-rítmico.

### Tutorial 3.1: Control del Swing de Roger Linn

El Swing retrasa matemáticamente las subdivisiones pares (la segunda semicorchea de cada par).

En la pantalla principal (**Main**), localiza el porcentaje de **Time Correct (TC)**:

| Porcentaje | Efecto | Aplicación |
|-----------|--------|------------|
| **50%** | Ningún swing. Notas perfectamente cuantizadas | Música electrónica estricta, no recomendado para hip hop orgánico |
| **54% – 56%** | Retraso sutil. "Suelto" sin sonar sincopado | Hi-hats relajados. Punto de entrada ideal para principiantes |
| **62%** | El legendario **"Rebote de NY"** (NY Bounce) | Cabeceo inevitable en ritmos de 90 BPM. Costa Este clásica |
| **66%** | Tresillo perfecto | Blues, hip hop fuertemente arrastrado, influencia de J Dilla |

---

### Tutorial 3.2: J Dilla "Drunk Feel" y Grabación Sin Cuantizar

El "Drunk Feel" o "Dilla Time" no es un error — es una elección compositiva deliberada.

**Paso a paso:**

1. **Desactiva el Metrónomo:** Apaga completamente la función **Time Correct**.
2. **Finger Drumming:** Toca el bombo y la caja puramente de oído. La imperfección biológica humana quedará registrada.
3. **Track Shift (Micro-Nudging):** Ve a los ajustes de la pista MIDI → ajusta los **Ticks** (PPQN):
   - Desplaza la pista de los **Hi-Hats** unos **10 a 15 ticks hacia adelante** (anticipación).
   - Desplaza la pista de la **Caja** de **-5 a -10 ticks** (retraso).

> **Resultado:** Esta tensión entre elementos que "tiran" y "empujan" crea la disonancia rítmica característica de Dilla — el groove parece flotar sin anclaje a la cuadrícula.

---

### Tutorial 3.3: Trap Rolls, Note Repeat y Ghost Notes (Air Delay)

#### Método Trap (Note Repeat)

1. Mantén presionado **Note Repeat**.
2. Configúralo a **1/16**.
3. Presiona un pad de Hi-Hat.
4. Varía la **presión de tu dedo** rítmicamente para alterar el Velocity en tiempo real.
5. Sobre la marcha, cambia la resolución a **1/32** o **1/64** para insertar ráfagas ametralladoras clásicas de Atlanta.

#### Método Ghost Notes (Air Delay Pro)

1. Ve a los **Insert Effects** del pad de tu Hi-Hat.
2. Carga **Air Delay Pro**.
3. Configura:
   - **Delay Time:** Sincronizado (Sync) → **1/8T** (octavo de tresillo)
   - **Feedback:** Estrictamente al **0%**
   - **Mix:** **30%**

> **Resultado:** Cada golpe primario generará un único eco fantasma en el tresillo exacto con menos volumen, creando un groove rodante sin ensuciar visualmente el secuenciador MIDI.

---

## MÓDULO 4: Escultura de Baterías y Polifonía

### Tutorial 4.1: Diseño de Baterías Híbridas (Layering y Cancelación de Fase)

Un bombo o caja profesional casi siempre consta de **3 capas superpuestas**.

**Arquitectura de capas:**

| Capa | Rango de Frecuencia | Propósito |
|------|-------------------|-----------|
| **Capa 1 (Impacto)** | ~200 Hz (grave) | El "cuerpo" — la pegada que sientes en el pecho |
| **Capa 2 (Ataque)** | Medios | El "clap" — penetra la mezcla y define el golpe |
| **Capa 3 (Textura)** | Agudos (siseo/ruido de vinilo) | La "piel" — textura analógica y carácter |

**Corrección de Fase (Crucial):**
Si dos transitorios graves chocan, se cancelan, perdiendo potencia. Para arreglarlo:
1. Retrasa las muestras secundarias aplicando un Delay de inserción de **1 a 10 milisegundos**.
2. En la pestaña **Amp Envelope** de las capas secundarias, aumenta levemente el **Attack (Ataque)**.

> Esto silencia el frente afilado inicial de los samples secundarios, permitiendo que solo el transitorio punzante del sample primario perfore la mezcla de forma limpia.

---

### Tutorial 4.2: Choke Groups y la Técnica "DJ Premier"

#### Choke Groups

En **Program Edit → Mute Group**, asigna varios samples vocales o metales cortados al mismo **Mute Group** (ej. Grupo 1).

Al golpear un pad, este cortará instantáneamente el audio de los demás, eliminando colas indeseadas — exactamente como un hi-hat acústico (el cerrado corta al abierto).

#### 16 Levels — El Mosaico de Premier

1. Presiona **16 Levels** y selecciona un pad.
2. Elige el parámetro a distribuir en los 16 pads:
   - **Velocity:** Baterías dinámicas con los dedos (golpes fantasma y fuertes desde el mismo pad)
   - **Tune:** Líneas de bajo cromáticas desde un solo sub-grave o 808
   - **Filter:** Hi-hats filtrados oscuros vs. estridentes
   - **Decay:** Cola larga vs. golpe staccato desde el mismo sonido

> **La clave de Premier:** Extrae 2-3 notas de metales rotos, vocales accidentales o rasgueos disonantes de discos oscuros de jazz. Los asigna a pads distintos del mismo Choke Group. Toca estos fragmentos en un orden completamente nuevo — el "mosaico sincopado" que define *Illmatic*, *Moment of Truth* y el Boom Bap de la Costa Este.

---

## MÓDULO 5: Low End Theory (Sub-Graves, 808s y Sidechain)

El poder del rap reside bajo los 100 Hz. Aquí tratamos quirúrgicamente estas frecuencias.

### Tutorial 5.1: Extracción Clásica (Pete Rock Low End Theory)

**Paso a paso:**

1. Duplica la pista de tu sample de vinilo principal en **dos pistas distintas**.

2. **Pista 1 (Cuerpo):**
   - Aplica un **Filtro Paso Alto (High Pass Filter)** cortando todo por debajo de 150 Hz.
   - Dejará intactos los violines, voces y pianos.

3. **Pista 2 (Bajo Sub):**
   - Aplica un **Filtro Paso Bajo (Low Pass Filter)** con pendiente extrema de 24 dB/octava.
   - Bájalo hasta los **90 Hz o 100 Hz** — silenciará todos los medios y agudos.
   - Añade un EQ tipo Pultec con un realce masivo a **60 Hz**.

4. **Efecto Haas (Amplitud Estéreo):**
   - Inserta un Delay súper corto de **10 ms a 40 ms**.
   - Canalízalo únicamente a un lado (Izquierdo o Derecho) en la capa sub-grave.

> **Por qué funciona:** El Haas engaña al cerebro para percibir un bajo extremadamente ancho en los laterales, dejando el Centro (Mono) completamente limpio para que el bombo golpee el pecho sin chocar acústicamente.

---

### Tutorial 5.2: Síntesis de 808s Limpios y "808 Glides" en Keygroups

**Construcción del 808 híbrido:**

1. Carga un golpe seco de bajo acústico o de TR-808 en un **Keygroup Program**.

2. **Filtrado (Capa 1):**
   - Aplica un Filtro Paso Alto a **90 Hz** para limpiar los graves fangosos y turbios originales.

3. **Senoide Base (Capa 2):**
   - Activa el generador de onda interno.
   - Selecciona **Sine Wave (Onda Sinusoidal)** pura y afínala con la Capa 1.
   - Resultado: suciedad de medios/agudos del sample + base matemáticamente limpia que no distorsionará tu Master.

4. **808 Glides / Portamento:**
   - Ve a la pestaña **Portamento** en Program Edit.
   - Activa el modo **Legato**.
   - Ajusta el tiempo de Portamento a tu gusto (**20-40 ms** para Drill/Trap moderno).
   - Superpón notas MIDI en el piano roll y escucharás el clásico deslizamiento (*whoop*) característico del Drill y Trap.

---

### Tutorial 5.3: El "Mother Ducker" (Sidechain Avanzado)

Para evitar que el bajo se coma la fuerza del bombo:

**Configuración:**

1. Copia tu patrón de Kick en una **pista secundaria fantasma** con un sample de "clic" o "hi-hat" súper corto (pista en volumen cero o ruteo silencioso).
   > Los bombos tienen mucho bajo y causan comportamientos inestables al activar el compresor directamente. El kick fantasma solo es el disparador limpio.

2. Inserta **Mother Ducker Input** en el kick fantasma.

3. Inserta **Mother Ducker** (normal) en la pista de tu Bajo (o bus de sub-graves).

4. Asegúrate de que ambos plugins compartan el **mismo número de Bus**.

5. Reduce el **Threshold** en el bajo.

> **Resultado:** Cada vez que el bombo fantasma pegue, el volumen del sub-bajo se agachará instantáneamente (efecto de "bombeo"), dejando paso limpio a los transitorios percusivos de tu ritmo principal.

---

## MÓDULO 6: Compresión, Arreglo Lineal y Modos de Performance

### Tutorial 6.1: Compresión New York (Paralela) para Baterías Densas

El sonido crujiente "East Coast" no se logra solo subiendo el volumen.

**Configuración de NY Compression:**

1. Crea un **Canal de Retorno** (Return Track) u otra pista de submezcla auxiliar.

2. Envía fuertemente todas tus baterías secas a este bus mediante los **Sends**.

3. Inserta un Compresor agresivo en el bus de retorno:
   - **Ratio:** Hasta 20:1
   - **Attack:** Rapidísimo (para aplastar los transitorios)
   - **Release:** Rápido (para generar bombeo)
   - La **Reducción de Ganancia (Gain Reduction)** debe superar los **10 dB**.

4. Inserta un **EQ** en este canal:
   - Boost de **6-10 dB** alrededor de los **100 Hz** (cuerpo)
   - Boost de **6-10 dB** alrededor de los **10 kHz** (brillo y crujido)

5. Baja el fader de este canal a cero. Reprodúcelo junto con las baterías limpias y súbelo poco a poco.

> **Resultado:** Mantendrás la pegada (transitorios limpios) y engordarás monstruosamente el peso gracias a la pared sólida del compresor.

---

### Tutorial 6.2: Automatización de Pad Mutes (Arreglo Sustractivo)

1. Construye el **"Súper-Loop" más denso posible** (Bombo, Caja, Hat, Sample, Sintetizador) en un patrón de 4 a 8 compases.

2. Habilita el modo **Track Mute** o **Pad Mute**. Los pads ahora funcionan como interruptores de encendido/apagado de pistas.

3. Pon la máquina en grabación **Overdub** (Rec + Play).

4. Mutea y desmutea pads con los dedos en tiempo real:
   - Quita el bombo para un breakdown tenso.
   - Reintrodúcelo para el estribillo.
   - Retira melodías cuando el vocalista rapea.

> La MPC grabará esta Automatización Longitudinal de estados Mute/Solo, transformando un bucle estático en una canción estructurada y orgánica.

---

### Tutorial 6.3: Arreglo y Performance (MPC OS 3.0 / Next Sequence)

#### Arranger Lineal (MPC OS 3.0)

El OS 3.0 permite una vista gráfica tipo DAW completa:

1. Usa **"Copy Arrangement to Clip Row"** para lanzar escenas.
2. Dibuja transiciones libremente usando **Erase** o **Insert Bars** a lo largo de una línea de tiempo continua.
3. Flujo: crea supersecuencia → mutea pistas para secciones → proyecta clips → esculpe con Copy/Insert Bars.

#### Next Sequence Mode (Para Performance en Vivo)

> No uses Song Mode en vivo — es rígido y no perdona errores de timing.

1. Mapea tus secuencias al **Next Sequence Mode**.
2. Toca un pad para ordenar el cambio de sección.
3. El sistema **"amortigua" la orden** hasta el downbeat o pulso 1 — nunca romperá el tempo.
4. Mapea los potenciómetros **Q-Links** a filtros para crear barridas y cortes explosivos durante las transiciones.

---

## MÓDULO 7: Integración con Sintetizadores Externos (CV/Gate)

Los modelos modernos (Live II, One, X) actúan como cerebros analógicos para racks Eurorack y sintetizadores retro mediante las salidas CV (Control Voltage).

### Tutorial 7.1: Entendiendo V/Oct vs Hz/V

Ve a **Preferences → Hardware → CV/Gate** para calibrar el estándar del equipo conectado:

| Estándar | Descripción | Fabricantes |
|---------|-------------|-------------|
| **V/OCT** (Voltaje por Octava) | 1 V = 1 octava. Escala lineal. 0V→1V = 1 oct, 0V→2V = 2 oct | Roland (modernos), Moog, Eurorack estándar europeo |
| **Hz/V** (Hercio por Voltio) | El voltaje se duplica por cada octava (escala logarítmica) | Korg MS-20, Yamaha (estándar asiático antiguo) |

> ⚠️ **Configúralo mal y tu sintetizador sonará terriblemente desafinado.** Verifica siempre el manual del sintetizador destino.

---

### Tutorial 7.2: Modulación Rítmica de Filtros Analógicos

**Convertir el MPC en un LFO de precisión rítmica:**

1. Conecta un cable desde la **salida CV Out del MPC** a la entrada **"Filter Cutoff CV In"** de tu módulo sintetizador.

2. Ve al **secuenciador MIDI del MPC** (el Piano Roll) de la pista CV.

3. Dibuja notas alternando entre dos extremos:
   - Nota **C1** = emite **0 Voltios** (filtro cerrado)
   - Nota **C6** = emite **+5 Voltios** (filtro totalmente abierto)

4. Al secuenciar C6 en las corcheas y C1 en el contratiempo, generarás una **onda cuadrada eléctrica estricta**.

> **Resultado:** El MPC se convierte en un LFO de precisión quirúrgica para abrir y cerrar módulos analógicos externos, atado implacablemente a tu tempo de rap.

---

## MÓDULO 8: Optimización de Almacenamiento y Exportación Final al DAW

### Tutorial 8.1: Streaming de Disco (Disk Streaming en MPC OS 3.0)

Con MPC OS 3.0 el límite de 2 GB de RAM desaparece — lee directamente desde almacenamiento.

**Configuración:**

1. Ve a **Menu → Preferences → Project Load/Save**.
2. Asigna la ruta de **Temporary File Location** hacia un SSD externo o SD Card formateada en **exFAT**.

> ⚠️ **Advertencia de Hardware:** Evita las tarjetas SD para trabajos de alto rendimiento prolongado si es posible. Las tarjetas SD tienden a corromperse de forma silenciosa. Un SSD interno es infinitamente más rápido y confiable para proyectos gigantescos.

---

### Tutorial 8.2: Cómo usar "Explode Tracks" sin fallos

Cuando necesitas pasar el instrumental a Pro Tools o Ableton para la mezcla vocal final, cada sample debe estar perfectamente alineado a cero (Milisegundo 1.1.1).

**Flujo completo:**

1. Si creaste tus ritmos en **Song Mode**, primero convierte tu arreglo entero en una única gran Secuencia.

2. **Paso Clave para Baterías:** Ve a la vista principal → selecciona tu Pista de Batería → presiona el ícono del **Lápiz (Track Edit)** → elige **Explode**.
   - Esto descomprime tu único programa de batería, separando cada bombo, caja y hi-hat en su propia **pista MIDI individual**.

3. Ve a **Menu → Save → Audio Mixdown**.

4. Marca la casilla **Explode Tracks** → Exporta.

5. El motor de renderizado generará **archivos estéreo .WAV** absolutos, uno por pista.

6. Arrastra estos archivos a tu DAW — caerán perfectamente alineados, listos para procesar sin ajustes manuales.

---

## Resumen de Técnicas por Nivel

### 🎮 Toy (Fundamentos)
- Entender la profundidad de bits (12/16/24)
- Truco SP-1200 a 45 RPM

### ✍️ Writer (Construcción)
- 3 Métodos de Chopping (Manual, Threshold, Lazy Chop)
- Swing de Roger Linn (54% → 62% → 66%)
- Note Repeat para Trap rolls
- Air Delay Pro para ghost notes (1/8T)

### 👑 King (Avanzado)
- J Dilla "Drunk Feel" (desactivar TC + Track Shift)
- Low End Theory (Pete Rock) — duplicar y filtrar
- 808 Portamento/Glides en Keygroups
- Mother Ducker — Sidechain avanzado
- Drum Layering — 3 capas + corrección de fase
- Choke Groups + 16 Levels — Técnica Premier
- Track Mute Mode — arreglo sustractivo en vivo
- Stem Separation IA (firmware 2.14+)

### 🏆 Legend (Maestro)
- NY Compression paralela
- Disk Streaming OS 3.0
- CV/Gate — modulación de filtros analógicos
- Explode Tracks — exportación multipista perfecta
- Arranger Lineal OS 3.0
- Next Sequence Mode para performance en vivo

---

*Masterclass creada para Hip Hop Knowledge Hub — Abril 2026*  
*Aplicable a: MPC X, MPC Live II, MPC One, MPC One+, MPC Key 61, MPC Key 37*
