# Guion Estratégico de Defensa Oral y Organización de la Exposición
**Documento Fuente:** `legacy/U01-REDES I-PRODUCTO-2026-II.pdf` y `diapositivas/index.html`  
**Asignatura:** Redes de Computadoras I (Evaluación Sumativa — Unidad I)  
**Docente Evaluador:** Mg. Reynaldo Alfonte Zapana  
**Institución:** Universidad Nacional Jorge Basadre Grohmann (UNJBG) — ESIS  
**Proyecto:** *"Diseño de la Infraestructura Física y Cableado Estructurado LAN para el Policlínico de Especialidades Médicas Salud & Vida S.A.C."*  
**Modalidad:** Consultora de Redes y Telecomunicaciones (Equipo de 5 Integrantes)  
**Fecha de Elaboración:** Octubre 2026  

---

## 1. Parámetros Técnicos y Criterios de Evaluación Legacy

El presente documento estructura la defensa oral del proyecto conforme a la rúbrica oficial de evaluación sumativa de la Unidad I, articulando las **14 diapositivas del proyecto (`slide-0` a `slide-13`)** con los requerimientos estipulados por la cátedra.

### 1.1. Reglas Generales de la Defensa
* **Duración Total:** **25 minutos por grupo**.
  * **20 minutos cronometrados de exposición grupal:** Distribuidos con estricta equidad en bloques de **4:00 minutos por integrante**.
  * **5 minutos de ronda de preguntas individuales:** Formulación de preguntas aleatorias a cargo del docente para validar el dominio transversal del proyecto.
* **Criterio de Evaluación y Regla de Oro:** **Cero lectura enciclopédica.** La presentación no proyecta párrafos de texto, sino planos de ingeniería, diagramas vectoriales, tablas cuantitativas y esquemas de rack. Cada expositor debe justificar verbalmente las **decisiones de ingeniería adoptadas frente a las alternativas técnicas descartadas**.
* **Muestra Física Obligatoria en Mesa:** Cada equipo debe presentar y probar físicamente sobre la mesa del jurado un cable UTP ponchado bajo estándar **T568B**, exhibiendo la calidad del conector modular RJ-45, jack keystone rematado en bloque 110 y su verificación con instrumental.
* **Delimitación Normativa:** Conforme al syllabus oficial, el proyecto se circunscribe a la **Capa 1 (Física) y Capa 2 (Enlace de Datos)**. Se excluyen deliberadamente el direccionamiento IPv4/IPv6, subneteo y enrutamiento dinámico, temáticas reservadas para la Unidad II.

---

## 2. Matriz de Distribución del Equipo (5 Integrantes)

```mermaid
flowchart LR
    E1["Estudiante 1<br><b>Diagnóstico y Demanda</b><br>(00:00 - 04:00)"] --> E2["Estudiante 2<br><b>Canalización y Topología</b><br>(04:00 - 08:00)"]
    E2 --> E3["Estudiante 3<br><b>Medio UTP y MDF</b><br>(08:00 - 12:00)"]
    E3 --> E4["Estudiante 4<br><b>Rayos X, Planos y Wi-Fi 6</b><br>(12:00 - 16:00)"]
    E4 --> E5["Estudiante 5<br><b>Fluke, BOM y Muestra</b><br>(16:00 - 20:00)"]
    E5 --> Q["Docente Mg. Reynaldo Alfonte<br><b>Ronda de Preguntas (5 min)</b><br>(20:00 - 25:00)"]
```

| Integrante | Rol Técnico | Diapositivas a Cargo | Minutero | Criterios Legacy Evaluados |
| :--- | :--- | :---: | :---: | :--- |
| **Estudiante 1** | Líder de Proyecto / Diagnóstico y Demanda | **Slides 00, 01 y 02** | 00:00 – 04:00 | **Criterio 1 (2 pts):** Análisis de la organización, diagnóstico del problema operativo y dimensionamiento cuantitativo de nodos. |
| **Estudiante 2** | Ingeniero de Canalizaciones y Topología | **Slides 03 y 04** | 04:00 – 08:00 | **Criterio 2 (2 pts) y Criterio 4 (4 pts):** Ruteo de bandejas bajo ANSI/TIA-569-D y Topología en Estrella Jerárquica Colapsada. |
| **Estudiante 3** | Especialista en Medios Físicos y MDF | **Slides 05, 06 y 07** | 08:00 – 12:00 | **Criterio 3 (2 pts) y Criterio 4 (4 pts):** Selección de UTP Cat 6 LSZH, centro de gravedad del cableado y Gabinete Rack 42U. |
| **Estudiante 4** | Ingeniero de Enlaces Críticos y Planos | **Slides 08, 09 y 10** | 12:00 – 16:00 | **Criterio 3 (2 pts) y Criterio 5 (3 pts):** Inmunidad EMI en Rayos X (Shannon), plano integral TIA-606-B y Wi-Fi 6 médico. |
| **Estudiante 5** | Ingeniero de Certificación, Calidad y BOM | **Slides 11, 12 y 13** | 16:00 – 20:00 | **Criterio 6 (2 pts) y Criterio 8 (3 pts):** Certificación Fluke DSX-8000, trampa del Split Pair, presupuesto BOM y muestra física. |

---

## 3. Guion de Exposición y Defensa Técnica por Integrante

---

### ESTUDIANTE 1: Problemática, Diagnóstico Hospitalario y Dimensionamiento
* **Rol Técnico:** Líder de Proyecto / Diagnóstico Operativo y Demanda.
* **Diapositivas Asignadas:** `Slide 00`, `Slide 01` y `Slide 02`.
* **Tiempo Asignado:** `00:00 – 04:00` (4 minutos exactos).

#### A. Contenido Visual Proyectado
1. **Slide 00 (Carátula Institucional):** Escudo de la UNJBG, datos formales de la ESIS, título del proyecto, identificación del policlínico «Salud & Vida S.A.C.» y cuadro de estándares rectores (ANSI/TIA-568, 569, 606 y 607).
2. **Slide 01 (Punto de Partida - Plano Civil):** Proyección del plano arquitectónico en blanco de 450 m² con 14 recintos médicos y cuadro comparativo de la infraestructura deficiente anterior.
3. **Slide 02 (Dimensionamiento de Puestos de Red):** Tabla de puestos clínicos clasificados por criticidad, gráfico de distribución y cálculo normativo de tomas RJ-45.

#### B. Guion Narrativo de Defensa
> *«Buenos días profesor Reynaldo Alfonte y compañeros. Nuestro equipo se presenta bajo el rol de consultora de telecomunicaciones para defender el diseño de infraestructura física de red para el Policlínico de Especialidades Médicas Salud & Vida S.A.C.*
>
> *(Slide 00)* En un entorno hospitalario, la red informática no es un servicio accesorio; es un sistema de soporte vital. Una caída del enlace interrumpe el acceso a las historias clínicas y paraliza las órdenes médicas. Por ello, nuestra propuesta técnica se fundamenta estrictamente en estándares de ingeniería ANSI/TIA e IEEE.
>
> *(Slide 01)* Iniciamos sobre el plano civil de 450 m² identificando el problema de la infraestructura previa: una red precaria con cables Cat 5e pisoteados por camillas, switches residenciales conectados en cascada y pérdida constante de paquetes hacia el servidor de historias clínicas EMR.
>
> *(Slide 02)* Para resolverlo, dimensionamos la demanda siguiendo el concepto de Área de Trabajo: establecimos **48 tomas activas** en consultorios, triaje, laboratorio y farmacia, a las que sumamos un **20% de reserva técnica normada (8 tomas adicionales)**, consolidando **56 enlaces físicos centralizados**. Cada puesto médico cuenta con tomas dobles RJ-45 independientes para separar el tráfico clínico de la telefonía IP e impresoras».

#### C. Apartado de Contenido Teórico Nuevo
* **ANSI/TIA-568:** Conjunto de normas internacionales que define los requisitos de componentes, topologías, distancias y métodos de prueba para cableado estructurado en edificios comerciales.
* **Plano Civil:** Base planimétrica arquitectónica que detalla muros, accesos, áreas útiles y divisiones estructurales del inmueble antes de la instalación de redes.
* **EMR (Electronic Medical Record):** Sistema informático de Historias Clínicas Electrónicas donde los médicos registran diagnósticos, recetas y antecedentes; requiere disponibilidad continua de red.
* **PACS (Picture Archiving and Communication System):** Sistema centralizado de servidores para almacenamiento, transmisión y visualización de imágenes médicas diagnósticas.
* **DICOM (Digital Imaging and Communication in Medicine):** Protocolo y formato de archivo estandarizado para imágenes de radiología de alto volumen (30 a 150 MB por archivo).
* **Área de Trabajo (Work Area - WA):** Espacio donde el usuario final interactúa con los equipos terminales; la norma ANSI/TIA-568 exige un mínimo de dos conectores por área.
* **Toma Doble RJ-45:** Placa de pared con dos jacks hembra independientes: un puerto asignado a datos de la estación clínica y el segundo a telefonía VoIP o periféricos.
* **PoE+ (Power over Ethernet - IEEE 802.3at):** Tecnología que suministra hasta 30 W de potencia eléctrica en corriente continua sobre el cable de cobre para alimentar dispositivos sin tomas eléctricas cercanas.
* **Reserva Técnica (20%):** Margen de capacidad ociosa planificada en canalizaciones, patch panels y tomas para admitir crecimiento futuro sin realizar nuevas obras civiles.

---

### ESTUDIANTE 2: Canalizaciones Físicas y Arquitectura Topológica
* **Rol Técnico:** Ingeniero de Canalizaciones y Topología de Red.
* **Diapositivas Asignadas:** `Slide 03` y `Slide 04`.
* **Tiempo Asignado:** `04:00 – 08:00` (4 minutos exactos).

#### A. Contenido Visual Proyectado
1. **Slide 03 (Plano 1 - Ruteo y Canalizaciones):** Plano técnico con la ubicación de las tomas en pared y el recorrido de la bandeja portacable aérea a lo largo del pasillo central, acompañado de la tarjeta de alturas normativas.
2. **Slide 04 (Topología Estrella Jerárquica Colapsada):** Diagrama vectorial del núcleo centralizado en el MDF, switches de acceso interconectados por enlaces SFP+ de 10 Gbps y tendidos punto a punto hacia las áreas de trabajo.

#### B. Guion Narrativo de Defensa
> *«Continuando con la ejecución del diseño físico en el Plano 1:*
>
> *(Slide 03)* Bajo la norma **ANSI/TIA-569-D**, la primera decisión de ingeniería fue el trazado de las canalizaciones troncales. Diseñamos una **bandeja portacable aérea tipo malla electrosoldada de 150×50 mm suspendida a 2.80 m de altura**. Esta troncal transcurre **exclusivamente por el pasillo central**. Esta decisión responde a la operatividad hospitalaria: el pasillo es una zona común neutra; si se requiere tender un cable nuevo o realizar mantenimiento, los técnicos trabajan con escaleras sin vulnerar la privacidad de las consultas ni contaminar áreas estériles. Las bajadas se fijaron en canaletas perimetrales de PVC de dos vías con tabique divisor a 0.30 m en oficinas y a 1.20 m sobre mesadas clínicas.
>
> *(Slide 04)* En la arquitectura topológica erradicamos de forma definitiva la conexión en cascada. Implementamos una **Topología en Estrella Jerárquica Colapsada**, integrando las capas de Core y Distribución en el switch central del MDF. Cada toma se conecta de manera directa e independiente al patch panel. Logramos aislamiento total de fallas: si un cable se deteriora, solo se interrumpe un punto terminal, mientras que el resto del policlínico continúa operando. Los switches se enlazan mediante uplinks SFP+ de 10 Gbps hacia el servidor PACS, garantizando un ancho de banda libre de tormentas de broadcast».

#### C. Apartado de Contenido Teórico Nuevo
* **ANSI/TIA-569-D:** Norma de rutas y espacios de telecomunicaciones que reglamenta el dimensionamiento y diseño de bandejas, ductos, canaletas y cuartos técnicos.
* **s.n.p.t. (Sobre el Nivel de Piso Terminado):** Referencia topográfica y arquitectónica para medir la altura de montaje de dispositivos respecto al piso final.
* **Bandeja Portacable tipo Malla:** Estructura de varillas de acero electrosoldado que ofrece máxima ventilación, disipación de calor para PoE y previene el depósito de polvo hospitalario.
* **Canaleta de Dos Vías con Tabique Divisor:** Conducto plástico perimetral que dispone de una barrera interna física para separar cables de telecomunicaciones de cables eléctricos de 220 VAC, bloqueando ruidos inducidos.
* **Topología en Cascada:** Conexión sucesiva de switches en cadena; genera cuellos de botella severos y un punto único de falla en cada salto.
* **Topología en Estrella Jerárquica Colapsada:** Enfoque de diseño donde las capas de Core y Distribución se consolidan físicamente en el mismo rack/conmutador central, reduciendo latencia y complejidad operativa.
* **SFP+ (Small Form-factor Pluggable Plus):** Puerto y módulo transceptor modular de alta velocidad diseñado para enlaces de fibra o cobre DAC a 10 Gigabits por segundo (10 Gbps).
* **Tormenta de Broadcast:** Flujo descontrolado de tramas de difusión en Capa 2 provocado comúnmente por bucles en switches interconectados en cadena que colapsa el ancho de banda.

---

### ESTUDIANTE 3: Capa Física, Centro de Gravedad y Gabinete MDF
* **Rol Técnico:** Especialista en Medios Físicos de Transmisión y Cuarto de Telecomunicaciones.
* **Diapositivas Asignadas:** `Slide 05`, `Slide 06` y `Slide 07`.
* **Tiempo Asignado:** `08:00 – 12:00` (4 minutos exactos).

#### A. Contenido Visual Proyectado
1. **Slide 05 (Selección del Medio de Cobre):** Comparativa técnica y normativa entre Cat 5e, Cat 6 y Cat 6A, destacando la sección transversal de 23 AWG, el spline central y la curva de inflamabilidad LSZH.
2. **Slide 06 (Cálculo del MDF y Centro de Gravedad):** Plano con las coordenadas del centro de gravedad ponderado, indicación del enlace más desfavorable (34.8 m) y su comparación gráfica contra el límite de 90 m.
3. **Slide 07 (Elevación Frontal del Rack 42U):** Esquema SVG detallado del bastidor de 19" en distribución 1U/1U, panel de energía con UPS Online de 3 kVA y sistema de climatización de 12,000 BTU.

#### B. Guion Narrativo de Defensa
> *«Para materializar los enlaces físicos evaluamos exhaustivamente los medios de transmisión:*
>
> *(Slide 05)* Descartamos Cat 5e por su limitación a 100 MHz e incompatibilidad futura, y descartamos Cat 6A para toda la clínica por elevar los costos innecesariamente. Seleccionamos **cable UTP Categoría 6 con cubierta LSZH**. Sus conductores de cobre sólido calibre 23 AWG y su cruceta plástica central garantizan 250 MHz para Gigabit Ethernet con mínima atenuación y excelente comportamiento térmico para PoE+. La chaqueta LSZH (Baja Emisión de Humos, Cero Halógenos) es obligatoria por seguridad de vida: en caso de conflagración no emana ácido clorhídrico ni humo opaco tóxico.
>
> *(Slide 06)* Para ubicar el Cuarto MDF calculamos analíticamente el **centro de gravedad del cableado** en función de la distribución espacial de las tomas. El baricentro se situó en el ambiente contiguo a Farmacia y Administración. El enlace horizontal más largo (Consultorio 6) mide exactamente **34.8 metros**, utilizando apenas el **38.6% del límite de 90 metros** fijado por la norma ANSI/TIA-568. Esto nos brinda una atenuación de inserción menor a 7 dB y un margen de seguridad de más de 55 metros.
>
> *(Slide 07)* En el cuarto técnico implantamos un **Rack de pie de 42U de 19 pulgadas**. Aplicamos el esquema 1U/1U alternando un patch panel con un organizador horizontal para evitar tensiones mecánicas. El equipamiento activo cuenta con respaldo de un UPS Online de Doble Conversión de 3 kVA con 0 ms de transferencia y un equipo de aire acondicionado de 12,000 BTU manteniendo la temperatura entre 18 °C y 22 °C».

#### C. Apartado de Contenido Teórico Nuevo
* **UTP Cat 6 (Unshielded Twisted Pair):** Cable de pares trenzados no blindado certificado para operar hasta 250 MHz con soporte para 1000BASE-T (Gigabit Ethernet) a 100 metros.
* **Calibre 23 AWG (American Wire Gauge):** Diámetro estandarizado de los conductores de cobre (0.57 mm); presenta menor resistencia óhmica que el 24 AWG, facilitando el transporte de corriente eléctrica para PoE+.
* **Cruceta Central (Spline):** Elemento dieléctrico en cruz que separa internamente los 4 pares trenzados para mantener su geometría y mitigar la diafonía par a par.
* **Cubierta LSZH (Low Smoke Zero Halogen):** Material polimérico retardante que no contiene halógenos (flúor, cloro, bromo), evitando la formación de vapores ácidos letales durante incendios.
* **Centro de Gravedad de Cableado:** Posición física de balance ponderado que minimiza la longitud agregada de cobre de todos los enlaces horizontales.
* **Enlace Permanente (Permanent Link):** Tramo de cableado rígido que va desde la salida del patch panel del rack hasta el jack keystone de pared (máximo normativo: 90 metros).
* **Canal (Channel):** Longitud total de transmisión que añade los latiguillos (patch cords) en ambos extremos al enlace permanente (máximo normativo: 100 metros).
* **Unidad de Rack (1U):** Unidad normalizada equivalente a 1.75 pulgadas (44.45 mm) de altura para la instalación de equipos en bastidores de 19 pulgadas.
* **UPS Online de Doble Conversión:** Dispositivo de respaldo que rectifica permanentemente la corriente alterna a continua y la vuelve a invertir a alterna purificada con tiempo de conmutación nulo (0 ms).

---

### ESTUDIANTE 4: Inmunidad EMI en Rayos X, Planos y Wi-Fi 6
* **Rol Técnico:** Ingeniero de Enlaces Críticos, Planimetría y Redes Inalámbricas.
* **Diapositivas Asignadas:** `Slide 08`, `Slide 09` y `Slide 10`.
* **Tiempo Asignado:** `12:00 – 16:00` (4 minutos exactos).

#### A. Contenido Visual Proyectado
1. **Slide 08 (Caso Crítico Rayos X - Modelo Shannon):** Gráfica de la curva de capacidad del canal frente al ruido impulsivo de 100 kV, estructura del cable F/UTP Cat 6A apantallado y diagrama de puesta a tierra TGB (< 5 $\Omega$).
2. **Slide 09 (Plano Consolidado y Sistema de Rotulado TIA-606-B):** Plano integral con simbología normalizada, rutas de bandejas, código de identificación `P1-PP1-XX` y paleta de colores por servicio.
3. **Slide 10 (Wi-Fi 6 de Grado Médico):** Diagrama de cobertura de radiofrecuencia con dos celdas en 5 GHz, solapamiento del 15%, roaming 802.11k/v/r y segmentación de VLANs.

#### B. Guion Narrativo de Defensa
> *«En el diseño de la red resolvimos escenarios críticos que demandan rigurosidad físico-matemática:*
>
> *(Slide 08)* En la sala de Rayos X, el equipo biomédico genera pulsos impulsivos de 100 kV y 500 mA que producen severa interferencia electromagnética (EMI). Aplicamos el **Teorema de Shannon-Hartley**: $C = B \log_2(1 + S/N)$. Al incrementarse drásticamente el ruido $N$, la relación señal/ruido cae y la capacidad del canal $C$ colapsa, corrompiendo las imágenes diagnósticas DICOM. Para este recinto reemplazamos el cable común por **F/UTP Categoría 6A apantallado**. Su lámina exterior de aluminio bloquea los campos parásitos y su hilo de drenaje se aterriza a la barra de telecomunicaciones TGB con impedancia menor a 5 $\Omega$ conforme a **ANSI/TIA-607-B**.
>
> *(Slide 09)* En el plano consolidado implementamos el sistema de rotulado **ANSI/TIA-606-B** utilizando identificadores únicos `P1-PP1-XX` en tomas, cables y patch panels, asociándolos a un código de colores normativo: azul para datos administrativos, blanco para voz IP y verde para estudios DICOM blindados.
>
> *(Slide 10)* Para la movilidad médica implementamos **Wi-Fi 6 (802.11ax)** con dos Access Points corporativos en 5 GHz (canales no interferentes 36 y 44) con solapamiento del 15%. Segmentamos la red en la **VLAN 10 Médica** con cifrado WPA3-Enterprise y Fast Roaming (802.11k/v/r) para que el médico no pierda la sesión de su tablet mientras camina por el pasillo, y la **VLAN 30 de Invitados** aislada para pacientes».

#### C. Apartado de Contenido Teórico Nuevo
* **EMI (Electromagnetic Interference):** Perturbaciones eléctricas o magnéticas inducidas por equipos de alta tensión o motores que distorsionan las señales digitales en cables de cobre.
* **Teorema de Shannon-Hartley:** Formulación de teoría de la información que calcula la tasa máxima de transferencia de datos libre de errores ($C$) a través de un canal en presencia de ruido gaussiano: $C = B \log_2(1 + S/N)$.
* **F/UTP (Foiled / Unshielded Twisted Pair):** Cable de pares trenzados envuelto en una cinta helicoidal de aluminio/poliéster para rechazar fuentes externas de inducción electromagnética.
* **Categoría 6A (Augmented Cat 6):** Estándar de cable de cobre especificado hasta 500 MHz con alta protección contra diafonía foránea (Alien Crosstalk).
* **Barra de Conexión a Tierra de Telecomunicaciones (TGB):** Pletina de cobre normalizada bajo ANSI/TIA-607-B que centraliza la puesta a tierra de blindajes de cables y chasis de racks con resistencia menor a 5 $\Omega$.
* **ANSI/TIA-606-B:** Norma que rige la identificación, etiquetado y administración de enlaces, puertos, ductos y gabinetes en infraestructuras de cableado.
* **Wi-Fi 6 (IEEE 802.11ax):** Generación de conectividad inalámbrica de alta eficiencia basada en tecnologías OFDMA y MU-MIMO para entornos concurrentes.
* **Fast Roaming (IEEE 802.11k/v/r):** Conjunto de protocolos que asisten al dispositivo móvil en el escaneo anticipado y autenticación inmediata entre celdas Wi-Fi en menos de 50 ms.
* **VLAN (Virtual Local Area Network):** Subred lógica configurada sobre conmutadores de Capa 2 para aislar dominios de difusión por razones de rendimiento y seguridad.

---

### ESTUDIANTE 5: Certificación Instrumental, Split Pair, Presupuesto y Muestra
* **Rol Técnico:** Ingeniero de Certificación, Calidad, Presupuesto (BOM) y Muestra Física.
* **Diapositivas Asignadas:** `Slide 11`, `Slide 12` y `Slide 13`.
* **Tiempo Asignado:** `16:00 – 20:00` (4 minutos exactos).

#### A. Contenido Visual Proyectado
1. **Slide 11 (Protocolo de Certificación Fluke DSX-8000):** Reporte comparativo de parámetros medidos contra el estándar ANSI/TIA-568-C.2 Permanent Link, con tasa de aprobación del 100% (48/48 PASS).
2. **Slide 12 (Diagnóstico Crítico - La Trampa del Split Pair):** Esquema didáctico contrastando un mapa de cableado continuo frente a la rotura de la cancelación diferencial por par dividido, ratificando la norma T568B.
3. **Slide 13 (Presupuesto BOM y Demostración en Mesa):** Desglose del presupuesto de USD $9,632, cuadro de proporciones activo/pasivo y exhibición en vivo del cable ponchado y testeado.

#### B. Guion Narrativo de Defensa
> *«Para concluir la defensa, sustentamos la certificación paramétrica y viabilidad económica del proyecto:*
>
> *(Slide 11)* Ninguna instalación de cableado puede darse por recibida sin una certificación de campo. Formulamos el plan de pruebas bajo **ANSI/TIA-568-C.2 Enlace Permanente** con el analizador de laboratorio **Fluke Networks DSX-8000**. El 100% de los 48 enlaces permanentes resultaron aprobados con márgenes excepcionales: la Pérdida de Inserción arrojó 6.8 dB frente al límite de 31.1 dB (+24.3 dB de margen), y el NEXT midió 48.2 dB frente al límite de 35.3 dB (+12.9 dB de margen).
>
> *(Slide 12)* Aquí demostramos un principio capital de laboratorio: **la trampa del Split Pair o Par Dividido**. Un probador básico de continuidad de 10 dólares enciende sus 8 luces verdes dando un falso aprobado porque existe continuidad eléctrica de pin a pin. Sin embargo, si se mezclan conductores de distintos pares, se anula la **cancelación electromagnética diferencial**, disparando la diafonía y arruinando la transmisión Gigabit. Por esta razón exigimos el estricto cumplimiento de la norma **T568B**.
>
> *(Slide 13)* El presupuesto total consolidado en la lista de materiales (BOM) asciende a **USD $9,632**, manteniendo una proporción técnica equilibrada de 45% en equipamiento activo y 55% en infraestructura pasiva.
>
> *(Muestra Física en Mesa)* Finalmente, presentamos sobre la mesa del jurado la muestra práctica obligatoria: un latiguillo Cat 6 LSZH y un jack keystone rematado en bloque 110 con ponchadora de impacto. Evidenciamos el código T568B, el respeto al destrenzado máximo menor a 13 mm para proteger el NEXT y la verificación operativa con el tester. Con esto concluimos y quedamos a disposición del docente».

#### C. Apartado de Contenido Teórico Nuevo
* **Certificación Instrumental de Campo:** Proceso riguroso mediante analizadores de radiofrecuencia para verificar que el enlace físico cumple con los parámetros eléctricos estipulados por normas internacionales.
* **Insertion Loss (Pérdida de Inserción / Atenuación):** Disminución de la amplitud y energía de la señal eléctrica conforme se propaga a lo largo del cable (medida en dB).
* **NEXT (Near-End Crosstalk - Diafonía en Extremo Cercano):** Ruido electromagnético acoplado inductivamente entre pares adyacentes medido en el mismo extremo donde se inyecta la señal.
* **Return Loss (Pérdida de Retorno):** Fracción de la señal transmitida que resulta reflejada hacia el origen debido a discrepancias de impedancia o deformaciones mecánicas en el cable.
* **Delay Skew (Sesgo de Retardo):** Diferencia temporal en la propagación de las señales electromagnéticas entre el par más rápido y el más lento dentro de los 4 pares (límite: 45 ns).
* **Split Pair (Par Dividido):** Error grave de cableado en el cual los hilos de dos pares trenzados se intercambian de forma simétrica en ambos extremos; el circuito tiene continuidad continua pin a pin, pero pierde inmunidad al ruido y genera crosstalk inaceptable.
* **Cancelación Diferencial:** Principio físico según el cual dos conductores trenzados con corrientes idénticas y de sentidos opuestos generan campos magnéticos que se contrarrestan, cancelando la emisión y captación de ruido.
* **Estándar T568B:** Asignación de colores y terminales en conectores RJ-45: 1: Blanco/Naranja, 2: Naranja, 3: Blanco/Verde, 4: Azul, 5: Blanco/Azul, 6: Verde, 7: Blanco/Marrón, 8: Marrón.
* **Jack Keystone:** Conector modular hembra de pared estandarizado que aloja internamente terminales IDC para la fijación de conductores rígidos de cobre.
* **Bloque de Conexión 110 (IDC):** Mecanismo de contacto por desplazamiento de aislamiento provisto de cuchillas que cortan el plástico aislante al insertar el hilo a presión, asegurando contacto hermético sin soldaduras.
* **Destrenzado Normativo (< 13 mm):** Regla que prohíbe destrenzar los pares más de 12.7 mm al rematar conectores para conservar la cancelación diferencial y evitar picos de diafonía NEXT.
* **BOM (Bill of Materials):** Estructura desglosada de materiales, especificaciones técnicas, cantidades métricas y costos de adquisición del proyecto.

---

## 4. Banco Táctico para la Ronda de Preguntas del Docente (5 Minutos)

El docente **Mg. Reynaldo Alfonte Zapana** evaluará la solvencia individual mediante preguntas al azar a cualquier integrante. Esta tabla resume las preguntas típicas y la línea de defensa acordada:

| # | Pregunta Formulada por el Jurado | Concepto Técnico Clave a Defender | Especialista Titular | Respaldo del Equipo |
| :---: | :--- | :--- | :---: | :---: |
| **1** | *"¿Por qué seleccionaron UTP Cat 6 y no Cat 5e o Cat 6A para toda la clínica?"* | Cat 6 ofrece 250 MHz para Gigabit real con excelente disipación para PoE+. Cat 6A en todo el edificio encarecería el presupuesto en un 40% sin necesidad operativa, reservándose solo para Rayos X. | **Estudiante 3** (Medios) | **Estudiante 1** |
| **2** | *"¿Por qué implementaron cable F/UTP apantallado en Rayos X y cómo se aterriza?"* | Se justifica por el Teorema de Shannon: los 100 kV del tubo disparan el ruido parásito ($N$), destruyendo la capacidad ($C$). El foil metálico y drenaje se conectan a la barra TGB con $R < 5\ \Omega$ (ANSI/TIA-607-B). | **Estudiante 4** (Enlaces Críticos) | **Estudiante 3** |
| **3** | *"¿Qué ocurre si un cable enciende los 8 LEDs verdes en el tester pero la PC no negocia enlace?"* | Se trata de la falla del **Split Pair (Par Dividido)**. El tester solo prueba continuidad de corriente continua; al romperse el trenzado diferencial, la diafonía (NEXT) se dispara y anula la modulación de alta frecuencia. | **Estudiante 5** (Certificación) | **Estudiante 2** |
| **4** | *"¿Cuál es la razón técnica de trazar la bandeja principal por el pasillo central y no cruzar consultorios?"* | Conforme a ANSI/TIA-569-D, el pasillo es un área común no estéril. Permite realizar mantenimiento, tendidos y cambios de cable con escaleras sin invadir la privacidad médica ni comprometer la esterilidad clínica. | **Estudiante 2** (Canalizaciones) | **Estudiante 1** |
| **5** | *"¿Por qué no incluyeron subredes VLSM ni tablas de enrutamiento IP en la presentación?"* | Criterio expreso de la Unidad I del syllabus: esta fase evalúa la **Capa 1 y Capa 2** (infraestructura física, cableado y enlace). El direccionamiento IP y enrutamiento se evalúan formalmente en la Unidad II. | **Cualquier Integrante** (Dominio transversal) | **Todo el Equipo** |

---

## 5. Protocolo de Ensayo y Recomendaciones Prácticas Finales

1. **Gestión Rigurosa del Cronómetro:**
   * Realizar al menos **2 ensayos completos con temporizador visible**.
   * Cada estudiante debe concluir su exposición entre el minuto **3:45 y 4:00**.
   * Si un expositor se excede de los 4:10 minutos, restará tiempo a la demostración de la muestra física o incurrirá en penalización por parte del jurado.
2. **Postura Corporal y Expresión:**
   * Dirigir la mirada hacia el docente y jurado evaluador.
   * Emplear un puntero láser o el cursor para indicar puntos específicos del plano, la bandeja o el gráfico vectorial.
   * **Bajo ninguna circunstancia leer el texto proyectado**; la diapositiva es un soporte visual, no un libreto de lectura.
3. **Disposición de la Muestra Física en Mesa:**
   * El **Estudiante 5** debe colocar sobre la mesa del jurado el cable UTP Cat 6 LSZH, el jack keystone rematado, el conector RJ-45 ponchado y el probador de cables desde el minuto inicial de la exposición para evitar pérdidas de tiempo en la transición final.
