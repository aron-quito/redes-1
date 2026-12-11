# Pautas, Esquema de Trabajo y Entregables — Unidad II (Redes I)

> **Curso:** 26-II ESIS REDES I-A F2 — Universidad Nacional Jorge Basadre Grohmann  
> **Docente:** Mg. Reynaldo Alfonte Zapana  
> **Organización base (continuidad U1):** Policlínico de Especialidades Médicas *"Salud & Vida"* S.A.C. (Tacna, Perú — planta única de 450 m²)  
> **Fecha límite de entrega:** **Jueves 10 de diciembre de 2026, 23:59**  
> **Fuente normativa:** `contexto_U2/redes1_producto2.pdf` / `UNIDAD 2 FINAL/PAUTAS REDES I.pdf` y Memoria Técnica oficial de la Unidad I (`memoria_tecnica_redes1.pdf` = `latex/main.pdf` + `plano/index.html`)

---

## 1. Línea Base Heredada de la Unidad I (Lo que YA tenemos)

Todo el trabajo de la Unidad II debe construirse estrictamente sobre la infraestructura diseñada en la Unidad I. Cualquier cambio o adición debe quedar **explicitado y justificado** en la Sección 1 (*Revisión del proyecto de la Unidad I*).

* **Organización:** Policlínico de Especialidades Médicas *"Salud & Vida"* S.A.C. (30.00 m × 15.00 m = 450 m², planta única).
* **Personal y volumen de terminales:** 38–50 trabajadores; **48 tomas activas** (**44 dispositivos finales cableados + 4 Access Points intermediarios**) + 8 tomas de reserva física = **56 puertos** en Patch Panels. Al sumar **4 dispositivos inalámbricos representativos** conectados a los 4 APs, la simulación U2 modela exactamente **48 dispositivos finales + 8 dispositivos intermediarios = 56 nodos** (cumple estrictamente el rango de **30 a 60 dispositivos finales** exigido para U2).
* **Distribución física en MDF (Rack 42U):**
  * `PP01` (24p UTP Cat 6, U39) → **24 dispositivos activos** (Recepción/Admisión/Caja: 6; Sala de Espera: 2 incl. `AP-01`; Triaje: 3; Farmacia: 3; Consultorios 01–05: 10).
  * `PP02` (24p UTP Cat 6, U35) → **15 dispositivos activos** (Consultorios 06–08: 6; Administración/Jefatura: 7 incl. `AP-04`; Pasillo Central: `AP-02` y `AP-03`) + 8 reservas + 1 libre.
  * `PP03` (24p F/UTP Cat 6A Blindado, U31) → **9 enlaces activos** (Rayos X/Ecografía: 3; Laboratorio Clínico: 3; Servidores MDF: HCE, PACS, NAS) + 15 puertos libres.
* **Equipamiento activo declarado en U1:**
  * `SW-ACC-01` (U37): Switch L2 Administrable 24p GbE PoE+ (370 W) + 4 uplinks SFP+ 10G.
  * `SW-ACC-02` (U33): Switch L2 Administrable 24p GbE PoE+ (370 W) + 4 uplinks SFP+ 10G.
  * `SW-CORE` (U29): Switch Core / Distribución 24p GbE + 4 puertos SFP+ 10G (enlaces DAC 10G a ambos switches de acceso).
  * **4 Access Points Wi-Fi 6 (IEEE 802.11ax) PoE+:** `AP-01` (Sala de Espera, red pública), `AP-02` (Pasillo Oeste), `AP-03` (Pasillo Este), `AP-04` (Administración).
  * **3 Servidores en MDF:** Servidor HCE/EMR, Servidor PACS (imágenes DICOM), NAS de respaldo.
* **Topología física:** Estrella jerárquica centrada en el MDF; cableado UTP Cat 6 LSZH (85%) y F/UTP Cat 6A blindado (15%), terminación T568B.
* **Integrantes del grupo (5):**
  1. Cachicatari Quito Aron Rene (`2024-119011`)
  2. Banchello Pino Rojas Raul Farid (`2024-119009`)
  3. Nina Estuco William Andre (`2024-119006`)
  4. Mamani Lima Josue Fernando (`2025-19055`)
  5. Briceño Pihuaycho Fernando Jesus (`2024-119029`)

---

## 2. Notas de Auditoría: Decisiones Confirmadas y Pendientes respecto a la Unidad I

> [!NOTE]
> Se registran las brechas detectadas respecto a la Unidad I junto con las decisiones ya acordadas por el equipo y los puntos que aún faltan cerrar antes de la implementación final.

### Nota 1 — Router / Dispositivo de Capa 3 (Puerta de Enlace) ✅ DECIDIDO (Alternativa A)
* **Brecha en U1:** El Rack 42U y el BOM final de U1 solo incluían 2 Switches L2 (`SW-ACC-01`, `SW-ACC-02`) y 1 `SW-CORE` (sin Router ni Firewall en el rack/BOM).
* **Decisión del equipo:** **Se incorpora formalmente un Router de Capa 3** (ej. Cisco 2911 / ISR 4321 en Packet Tracer) en el espacio libre del Rack 42U (`U40` o zona de expansión `U11–U18`), conectado al `SW-CORE` (U29). Actuará como **puerta de enlace predeterminada** y ejecutará el enrutamiento inter-subred (Router-on-a-Stick mediante subinterfaces 802.1Q o interfaces dedicadas). Esta modificación quedará justificada en la Sección 1 (*Revisión del proyecto U1*).

### Nota 2 — Esquema de Direccionamiento IPv4 y Subneteo ✅ DECIDIDO (Por áreas/funciones)
* **Brecha en U1:** El direccionamiento IPv4 quedó explícitamente pendiente para la Unidad II.
* **Decisión del equipo:**
  * **Subneteo por áreas/funciones del Policlínico**, utilizando el bloque privado más viable y claro para cálculo y defensa (se propondrá `192.168.10.0/24` o `172.16.0.0/22` con **VLSM** ajustado al número de hosts + holgura de crecimiento por área).
  * **Conectividad inter-área garantizada:** Todas las áreas operativas (Consultorios, Triaje, Laboratorio, Rayos X, Admisión/Farmacia, Administración) tendrán enrutamiento hacia los **Servidores del MDF (HCE, PACS, NAS)** y entre sí para intercambio clínico (p. ej., acceso de Laboratorio a registros de Triaje), manteniendo la red pública de pacientes (`AP-01`) segmentada en su propia subred.

### Nota 3 — Asignación de Puertos de `PP03` y Correspondencia Físico ↔ Lógico ✅ DEFINIDO
* **Brecha en U1:** En la tabla del rack de U1 `PP03` figuraba como "Puestos 49–56" (8), pero el mapa detallado contiene **9 enlaces activos Cat 6A blindados** (3 Rayos X + 3 Laboratorio + 3 Servidores MDF), sin precisar a qué switch se parcheaban Rayos X y Lab.
* **Criterio técnico adoptado (estricta correspondencia con el Rack 42U de U1):**
  * `PP01` (U39) → **`SW-ACC-01` (U37):** 24 dispositivos activos (Recepción/Caja, Sala de Espera + `AP-01`, Triaje, Farmacia, Consultorios 01–05).
  * `PP02` (U35) → **`SW-ACC-02` (U33):** 15 dispositivos activos (Consultorios 06–08, Administración + `AP-04`, Pasillo Central `AP-02` y `AP-03`) + 9 puertos libres/reserva.
  * `PP03` (U31) → **`SW-CORE` (U29):** 9 enlaces críticos Cat 6A blindados (3 Rayos X DICOM + 3 Laboratorio Clínico + 3 Servidores MDF: HCE, PACS, NAS), ubicados físicamente justo encima del `SW-CORE` en el Rack 42U, además de los uplinks troncales hacia `SW-ACC-01`, `SW-ACC-02` y el nuevo **Router**.
  * **Total exacto de puertos de acceso activos:** 24 + 15 + 9 = **48 enlaces de acceso activos** (44 dispositivos finales cableados + 4 Access Points Wi-Fi 6 intermediarios; coincide exactamente con los 48 puertos activos de la Tabla de Requerimientos de U1). Además, se normalizaron las etiquetas TIA-606 duplicadas en `PP02-07..13` (`GER-*`/`DIR-*` para Administración/Dirección frente a `ADM-*` de Recepción/Admisión en `PP01-01..02`).

### Nota 4 — Equivalencias en Cisco Packet Tracer y Servicios de Red ✅ DECIDIDO (IP Estática)
* **Brecha en U1:** Equipos no nativos en Packet Tracer (Smart TV, Analizador Bioquímico, Estaciones DICOM, 12 Teléfonos IP, 4 APs Wi-Fi 6) y ausencia de definición sobre IP estática vs. DHCP.
* **Decisión del equipo:**
  * **Direccionamiento IPv4 estático** en todos los dispositivos finales, servidores e interfaces de red (facilita trazabilidad exacta en la Tabla de Direccionamiento, verificación con `ping`/ARP y las 7 pruebas experimentales).
  * **Equivalencias funcionales etiquetadas en Packet Tracer:** `PC-PT` para estaciones médicas, DICOM, analizador bioquímico, terminales de venta y Smart TV; `Printer-PT` para impresoras; `IP-Phone` (o `PC-PT` etiquetado para pruebas `ping`/ARP directas) para telefonía IP; `Server-PT` para HCE, PACS y NAS; `AccessPoint-PT` + clientes inalámbricos representativos con IP estática para los 4 APs.

### Nota 5 — Referencia Única Oficial de la Unidad I ✅ DECIDIDO
* **Decisión del equipo:** Se toma como fuente única oficial de verdad la **Memoria Técnica final entregada** (`memoria_tecnica_redes1.pdf` / `latex/main.tex` + plano consolidado de la Etapa 4 `plano/index.html`, MDF en sector central del Ala Sur, 8 consultorios, 3 switches y 4 APs). Se descartan las divergencias arrastradas en las diapositivas/guion de U1 (`diapositivas/index.html` y `guiones/guion_expo.md`, que mencionaban 6 consultorios, 1 switch de 48p y 2 APs).

### Nota 6 — Captura Real de Tráfico con Wireshark (`.pcap` / `.pcapng`) ✅ GUÍA PASO A PASO LISTA
* **Requisito U2:** Captura real en red propia o laboratorio autorizado (no de Packet Tracer) con MAC, EtherType, IPv4, ARP, ICMP Echo Request/Reply, broadcast y unicast.
* **Solución:** Se incluye en la **Sección 7** de este documento la guía paso a paso exacta (en Windows) para generar y guardar el archivo `.pcapng` limpio en menos de 3 minutos.

### Nota 7 — Revisión de Literatura Científica (Mínimo 5 Artículos en APA 7) ⏳ PENDIENTE
* **Requisito U2:** Consultar mínimo 5 artículos científicos (preferentemente últimos 5 años: 2021–2026) de Google Académico, IEEE Xplore, ACM, ScienceDirect o SciELO y vincularlos en las secciones 6 (*Fundamentos y antecedentes*) y 15 (*Resultados y discusión*).

---

## 3. Lista Maestra de los 6 Productos Entregables

| # | Producto Entregable | Formato | Especificaciones Clave | Estado |
|:-:|:---|:---:|:---|:---:|
| **1** | **Memoria técnica de Unidad II** | `.pdf` | **15 a 20 páginas** (sin contar portada, anexos ni diagramas). 18 secciones obligatorias. Centrada en contenidos de U2 sin repetir innecesariamente U1. Mín. 5 artículos científicos en APA 7. | [ ] Pendiente |
| **2** | **Diagrama lógico de la red** | `.png` / `.svg` / `.pdf` | Dispositivos finales e intermediarios, enlaces, subredes/IPs, dominios de colisión y broadcast, en correspondencia directa con el diseño físico de U1. | [ ] Pendiente |
| **3** | **Archivo de simulación** | `.pkt` | Cisco Packet Tracer representando la infraestructura del Policlínico (~48 dispositivos finales activos), direccionamiento IPv4 configurado, conectividad validada y listo para demostración en vivo. | [ ] Pendiente |
| **4** | **Captura de tráfico Wireshark** | `.pcap` o `.pcapng` | Captura real en red propia o laboratorio autorizado con paquetes visibles de: Ethernet (MAC + EtherType), IPv4, ARP, ICMP (Echo Request/Reply), broadcast y unicast. | [ ] Pendiente |
| **5** | **Presentación de exposición** | `.pdf` / `.pptx` / HTML | **10 a 12 diapositivas** enfocadas en explicar y defender el diseño (no teoría pura), pensada para **20 min** de exposición + demo práctica en vivo + **5 min** de preguntas. | [ ] Pendiente |
| **6** | **Evidencias de pruebas experimentales** | Carpeta / Anexos / PDF | Capturas y registros completos de las **7 experiencias obligatorias** en Packet Tracer + capturas comentadas de Wireshark + evidencia complementaria de CRC/FCS. | [ ] Pendiente |

---

## 4. Esquema de Trabajo Detallado por Fases

### Fase 1: Alineamiento, Decisiones Pendientes y Revisión de U1
* [ ] Resolver las **Notas de Auditoría 1 a 4** (definir inclusión de Router o Switch L3, esquema de subneteo IPv4, asignación exacta de `PP03` a switches y equivalencias en Packet Tracer).
* [ ] Elaborar el cuadro de **trazabilidad Físico (U1) ↔ Lógico (U2)** y redactar la justificación técnica de toda modificación respecto a la Unidad I.
* [ ] Buscar y seleccionar los **5+ artículos científicos** (últimos 5 años) y registrar sus citas en formato **APA 7** (ej. Zotero / BibTeX).

### Fase 2: Diseño Lógico y Direccionamiento IPv4
* [ ] Diseñar el **esquema de direccionamiento IPv4** y memoria de cálculo de subneteo (dirección de red, máscara, prefijo CIDR, rango de hosts utilizables, dirección de broadcast y puerta de enlace).
* [ ] Construir la **Tabla de Direccionamiento completa** (dispositivo, código TIA-606 de U1, interfaz/puerto de switch, dirección IP, máscara, puerta de enlace).
* [ ] Elaborar el **Diagrama Lógico de la Red** señalando:
  * Switches (`SW-CORE`, `SW-ACC-01`, `SW-ACC-02`), Router/Gateway, 4 APs, 3 Servidores y los grupos de estaciones finales.
  * Identificación visual y conteo exacto de **dominios de colisión** (1 por cada puerto activo en full-duplex) y **dominios de broadcast** (delimitados por interfaz de Capa 3 / subred).
* [ ] Justificar técnicamente la distribución y capacidad de los switches (densidad de puertos, PoE+ para APs y teléfonos IP, uplinks 10G).

### Fase 3: Implementación en Cisco Packet Tracer (`.pkt`)
* [ ] Construir la topología en Packet Tracer respetando los ambientes y los ~48 dispositivos activos del Policlínico *"Salud & Vida"*.
* [ ] Configurar nombres de host, interfaces, direccionamiento IPv4, máscaras y puertas de enlace en todos los equipos.
* [ ] Verificar conectividad base extremo a extremo y consistencia con la tabla de direccionamiento.
* [ ] Seleccionar el **conjunto representativo de dispositivos** (ej. PC Admisión, PC Consultorio 01, PC Rayos X, Servidor PACS, PC Administración) sobre el cual se documentarán las pruebas experimentales.

### Fase 4: Experimentación Obligatoria (7 Experiencias en Packet Tracer)
Cada una de las 7 experiencias **debe documentarse obligatoriamente con estos 7 sub-apartados**:
1. Objetivo de la prueba
2. Escenario y configuración inicial
3. Resultado esperado
4. Procedimiento realizado
5. Evidencias obtenidas (capturas)
6. Resultado observado
7. Análisis e interpretación de los resultados

| Exp. | Actividad Obligatoria | Aspecto por Analizar | Sugerencia aplicada a *"Salud & Vida"* |
|:---:|:---|:---|:---|
| **1** | Comunicación entre dos dispositivos de una misma red | Encapsulamiento y conectividad | Ej. `PC-C01` ↔ `PC-C02` o `PC-ADM-01` ↔ `PC-CAJ-01` (modo Simulation, capas OSI/PDU). |
| **2** | Consulta de la tabla MAC antes y después de generar tráfico | Aprendizaje de direcciones MAC | `show mac address-table` en `SW-ACC-01` (limpia → tras envío de tráfico). |
| **3** | Envío de trama unicast con destino inicialmente desconocido | Inundación (*flooding*) y reenvío (*forwarding*) | Borrar tabla MAC (`clear mac address-table dynamic`) y observar inundación en modo Simulation. |
| **4** | Análisis de una solicitud y respuesta ARP | Relación entre direcciones MAC e IP | Limpiar caché ARP (`arp -d`), enviar paquete y capturar ARP Request (broadcast `FF:FF:FF:FF:FF:FF`) y ARP Reply (unicast) + `arp -a`. |
| **5** | Ejecución de pruebas mediante `ping` | Mensajes ICMP y conectividad | `ping` entre estaciones y hacia Servidor HCE/PACS; analizar Echo Request (Tipo 8) y Echo Reply (Tipo 0). |
| **6** | Análisis de una trama Ethernet | Campos, estructura y encapsulamiento | Inspección PDU (Inbound/Outbound) en Packet Tracer: Preámbulo, MAC Dest/Orig, EtherType, Datos, FCS. *(Complementar cálculo de CRC-32 con ejemplo manual/herramienta ya que PT no calcula CRC real).* |
| **7** | Configuración incorrecta de IP o máscara de red | Diagnóstico y solución de problemas | Introducir error controlado (ej. máscara o subred errónea en una PC de consultorio), diagnosticar el fallo con `ipconfig`/`ping`/Simulation, corregir y validar recuperación. |

### Fase 5: Análisis de Tráfico Real con Wireshark (`.pcap` / `.pcapng`)
* [ ] Capturar tráfico real en red propia o laboratorio autorizado generando tráfico ARP e ICMP (`arp -d`, `ping` a puerta de enlace y a otro host local).
* [ ] Guardar el archivo limpio `.pcap` o `.pcapng` como entregable oficial.
* [ ] Tomar capturas de pantalla y redactar explicación técnica de los **6 elementos mínimos obligatorios**:
  1. Dirección MAC de origen y destino.
  2. Tipo de protocolo transportado por la trama Ethernet (campo `EtherType`: ej. `0x0800` IPv4, `0x0806` ARP).
  3. Dirección IP de origen y destino.
  4. Mensajes ARP (Request broadcast y Reply unicast).
  5. Mensajes ICMP (`Echo Request` y `Echo Reply`).
  6. Tráfico **broadcast** y **unicast** (y, si aparece, multicast).

### Fase 6: Redacción de la Memoria Técnica (18 Secciones, 15–20 páginas)
> **Regla de extensión:** Aproximadamente **15 a 20 páginas** de cuerpo principal, **sin contar portada, anexos ni diagramas**. Evitar repetir teoría pura o contenido extenso de la Unidad I; relacionar cada concepto de Capa 2 y Capa 3 con el funcionamiento real de la red del Policlínico.

| # | Sección Obligatoria | Contenido Esperado (enfocado al Policlínico *"Salud & Vida"*) |
|:-:|:---|:---|
| 1 | **Portada** | UNJBG, curso, título U2, 5 integrantes, docente, fecha (Diciembre 2026). *(No cuenta en las 15–20 págs.)* |
| 2 | **Introducción** | Contexto, importancia y alcance de esta segunda etapa (diseño lógico, simulación y validación). |
| 3 | **Antecedentes del proyecto** | Resumen conciso de *"Salud & Vida"* y la infraestructura física U1 (450 m², 48 activos, MDF, switches, APs) + justificación de modificaciones. |
| 4 | **Problemática** | Necesidades de comunicación lógica, direccionamiento, conmutación, segmentación y diagnóstico de la red. |
| 5 | **Objetivos** | Objetivo general y objetivos específicos de la Unidad II. |
| 6 | **Fundamentos y antecedentes científicos** | Fundamentos de Capas 2 y 3 + síntesis de los **≥5 artículos científicos** vinculados directamente al proyecto. |
| 7 | **Diseño lógico** | Diagrama lógico, dispositivos finales/intermediarios, conexiones, capacidad de switches y correspondencia físico-lógico. |
| 8 | **Capa de enlace de datos** | Funciones/servicios, tramas Ethernet, MAC, unicast/broadcast/multicast, aprendizaje/reenvío/filtrado/inundación en switches, control de acceso al medio (CSMA/CD vs Full-Duplex), detección de errores (**CRC y FCS**). |
| 9 | **Dominios de red** | Identificación, conteo y análisis técnico de dominios de colisión y dominios de broadcast en *"Salud & Vida"*. |
| 10 | **Capa de red** | Funciones de capa de red, direccionamiento IPv4, subneteo, direcciones de red/host/broadcast, máscaras, puerta de enlace, ARP e ICMP. |
| 11 | **Tabla de direccionamiento** | Dispositivos, interfaces, direcciones IP, máscaras y puertas de enlace (cuando corresponda). *(Si es muy extensa para los 48 nodos, tabla resumen en cuerpo y completa en Anexos).* |
| 12 | **Implementación y configuración** | Procedimiento paso a paso de implementación y configuración en Cisco Packet Tracer. |
| 13 | **Experimentación** | Desarrollo estructurado de las **7 experiencias obligatorias** (con sus 7 sub-apartados cada una). |
| 14 | **Análisis de tráfico** | Práctica en Wireshark: interpretación técnica de tramas Ethernet, ARP, IPv4, ICMP, broadcast y unicast. |
| 15 | **Resultados y discusión** | Interpretación de hallazgos, problemas encontrados, soluciones aplicadas y **contrastación con los artículos científicos** revisados. |
| 16 | **Conclusiones y recomendaciones** | Principales hallazgos técnicos y oportunidades de mejora futura (ej. seguridad L2, VLANs avanzadas, QoS VoIP/DICOM). |
| 17 | **Referencias** | Normas, libros, documentación técnica y **≥5 artículos científicos** en formato **APA 7**. |
| 18 | **Anexos** | Configuraciones CLI, tabla completa de 48 hosts, capturas adicionales, ejercicio complementario de CRC y diagramas en alta resolución. *(No cuenta en las 15–20 págs.)* |

### Fase 7: Presentación y Preparación de la Defensa Oral y Práctica
* [ ] Diseñar **10 a 12 diapositivas** centradas en defender el diseño (sin copiar teoría de la memoria):
  1. Relación entre diseño físico (U1) y diseño lógico (U2) + modificaciones justificadas.
  2. Distribución y configuración de dispositivos.
  3. Esquema de direccionamiento IPv4 y subneteo seleccionado.
  4. Funcionamiento de switches y tablas MAC.
  5. Comunicación mediante Ethernet, ARP e ICMP.
  6. Resultados de las 7 pruebas experimentales y captura Wireshark.
  7. Problemas identificados y soluciones implementadas (Exp. 7 y hallazgos).
  8. Conclusiones principales.
* [ ] Ensayar tiempos: **20 minutos** (exposición + demo en vivo en Packet Tracer y Wireshark) + **5 minutos** de preguntas.
* [ ] **Entrenamiento obligatorio de los 5 integrantes para preguntas aleatorias en vivo:**
  El docente puede elegir a **cualquier integrante al azar** para ejecutar y explicar en vivo:
  * [ ] Verificar conectividad entre dos dispositivos (`ping`).
  * [ ] Consultar e interpretar la tabla MAC de un switch (`show mac address-table`).
  * [ ] Consultar e interpretar la tabla ARP (`arp -a`).
  * [ ] Identificar los campos de una trama Ethernet (Packet Tracer / Wireshark).
  * [ ] Explicar el recorrido de una trama entre dos dispositivos.
  * [ ] Determinar si dos equipos pertenecen a la misma red IPv4 (operación AND con máscara).
  * [ ] Identificar y solucionar un problema de conectividad (IP/máscara/gateway incorrecto).
  * [ ] Explicar el proceso de encapsulamiento y desencapsulamiento.

---

## 5. Distribución Sugerida de Responsabilidades (5 Integrantes)

> Todos los integrantes deben dominar el proyecto completo para la evaluación individual. La distribución recomendada por las pautas es:

| Rol | Responsabilidades Principales | Secciones de Memoria |
|:---|:---|:---|
| **Integrante 1** | Revisión del proyecto U1 (coherencia y modificaciones), problemática, objetivos, búsqueda de ≥5 artículos científicos y diseño lógico. | Sec. 2, 3, 4, 5, 6, 7 |
| **Integrante 2** | Capa de enlace de datos, Ethernet, estructura de tramas, direccionamiento MAC, comunicación unicast/broadcast/multicast y detección de errores (CRC/FCS + ejemplo práctico). | Sec. 8 (y anexo CRC) |
| **Integrante 3** | Funcionamiento de switches, aprendizaje de tablas MAC, reenvío/filtrado/inundación de tramas y análisis de dominios de colisión y broadcast. | Sec. 8 (switches), Sec. 9 |
| **Integrante 4** | Capa de red, esquema de direccionamiento IPv4, subneteo, máscaras, puerta de enlace, protocolo ARP y tabla de direccionamiento + configuración IP. | Sec. 10, 11 |
| **Integrante 5** | Implementación en Cisco Packet Tracer (`.pkt`), ejecución de las 7 experiencias, captura y análisis Wireshark (`.pcapng`), y coordinación de consolidación final (Sec. 15–17 revisadas por todo el equipo). | Sec. 12, 13, 14, 18 *(Sec. 15–17 en conjunto)* |

---

## 6. Rúbrica de Evaluación (Sobre 20 Puntos)

| Criterio de Evaluación Grupal | Puntaje |
|:---|:---:|
| Continuidad del proyecto y diseño lógico de la red | **2** |
| Aplicación de los fundamentos de la capa de enlace de datos | **3** |
| Funcionamiento de switches, tablas MAC y dominios de red | **3** |
| Aplicación de los fundamentos de la capa de red y direccionamiento IPv4 | **3** |
| Implementación y funcionamiento de la red simulada | **2** |
| Experimentación, análisis de tráfico y diagnóstico de problemas | **3** |
| Calidad de la memoria técnica y revisión de literatura científica | **2** |
| Puntualidad y presentación | **2** |
| **TOTAL** | **20** |

> **Evaluación individual:** Al finalizar la exposición, se formulará una pregunta individual aleatoria a cada integrante sobre **cualquier parte del proyecto**. No bastará con mostrar una red funcional si el integrante no puede explicar técnicamente **cómo y por qué funciona**.

---

## 7. Guía Paso a Paso para la Captura Real en Wireshark (Nota 6)

Esta práctica se ejecuta en cualquier PC con **Windows** o **macOS** conectada a tu red local (Wi-Fi o Ethernet) para generar el entregable `.pcapng` con los **6 elementos obligatorios** en una sola captura limpia.

### Paso 1 — Preparación (identificar tu IP y tu Puerta de Enlace)
* **En Windows (CMD como Administrador):** ejecuta `ipconfig` y anota tu **Dirección IPv4** y **Puerta de enlace predeterminada**.
* **En macOS (Terminal):** ejecuta:
  ```bash
  ipconfig getifaddr en0
  route -n get default | grep gateway
  ```
  *(Si usas Ethernet en vez de Wi-Fi, revisa la interfaz activa con `ifconfig`).*

### Paso 2 — Iniciar la captura en Wireshark
1. Abre **Wireshark**.
2. En la pantalla principal, haz doble clic sobre tu interfaz activa (`Wi-Fi: en0` en macOS, o `Wi-Fi`/`Ethernet` en Windows).
3. Deja Wireshark capturando en segundo plano.

### Paso 3 — Generar tráfico ARP, Broadcast, Unicast e ICMP
* **En Windows (CMD como Administrador)** — reemplaza `192.168.1.1` por tu gateway real:
  ```cmd
  arp -d *
  ping -n 4 192.168.1.1
  arp -a
  ```
* **En macOS (Terminal)** — reemplaza `192.168.1.1` por tu gateway real:
  ```bash
  sudo arp -d 192.168.1.1
  ping -c 4 192.168.1.1
  arp -a
  ```

* `arp -d *` borra la tabla ARP local para forzar que tu PC envíe una solicitud **ARP Request (Broadcast `ff:ff:ff:ff:ff:ff`)** antes del `ping`.
* `ping -n 4 <gateway>` dispara inmediatamente el intercambio **ARP Request (broadcast)** → **ARP Reply (unicast)** seguido de 4 pares de **ICMP Echo Request / Echo Reply (unicast)** sobre IPv4.
* `arp -a` muestra en consola la tabla ARP aprendida (útil como captura de apoyo).

*(Opcional pero recomendado: haz también `ping -n 2 <IP_de_otro_celular_o_PC_en_tu_red>` para tener tráfico entre dos hosts además del gateway).*

### Paso 4 — Detener, filtrar y guardar el archivo `.pcapng`
1. En Wireshark, presiona el botón rojo **Stop (■)** para detener la captura.
2. En la barra de filtro superior (*Display Filter*), escribe:
   ```text
   arp or icmp
   ```
   y presiona **Enter**. Verifica que aparezcan:
   * Al menos 1 paquete **ARP Request** (`Who has <gateway>? Tell <tu_IP>`, destino `Broadcast ff:ff:ff:ff:ff:ff`).
   * Al menos 1 paquete **ARP Reply** (`<gateway> is at <MAC>`, destino unicast).
   * 4 pares **ICMP Echo (ping) request** y **Echo (ping) reply**.
3. Guarda el archivo:
   * Menú **File → Export Specified Packets…** (o **File → Save As…** si prefieres guardar toda la captura).
   * En *Export Specified Packets* selecciona **Displayed** (así el archivo queda 100% limpio solo con los paquetes `arp` e `icmp` relevantes, muy liviano y fácil de defender en la exposición).
   * Guárdalo como: `captura_trafico_redes1_u2.pcapng` (formato *Wireshark/pcapng*).

### Paso 5 — Qué 4 capturas de pantalla tomar para la Memoria Técnica (Sección 14)
Con el filtro `arp or icmp` activo, selecciona cada paquete y expande el panel central (*Packet Details*):
1. **Captura 1 (Trama Ethernet + Broadcast + EtherType ARP):** Selecciona el paquete **ARP Request** y expande `Ethernet II` → señalar **MAC Origen**, **MAC Destino (`ff:ff:ff:ff:ff:ff` — Broadcast)** y **Type: `ARP (0x0806)`**.
2. **Captura 2 (Protocolo ARP Request y Reply):** Expande `Address Resolution Protocol` en ambos paquetes → señalar `Opcode (request 1 / reply 2)`, `Sender MAC/IP` y `Target MAC/IP` (resolviendo la IP a MAC).
3. **Captura 3 (Trama Ethernet Unicast + Paquete IPv4):** Selecciona un **ICMP Echo Request** y expande `Ethernet II` (`Type: IPv4 0x0800`, MACs unicast) e `Internet Protocol Version 4` → señalar **IP Origen**, **IP Destino**, **TTL** y **Protocol: `ICMP (1)`**.
4. **Captura 4 (Mensajes ICMP):** Expande `Internet Control Message Protocol` en el **Echo Request** (`Type: 8`, `Code: 0`) y en su **Echo Reply** (`Type: 0`, `Code: 0`) → señalar `Identifier` y `Sequence Number` coincidentes.
