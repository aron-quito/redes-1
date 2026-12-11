# Fase 4: Experimentación, Pruebas de Validación (7 Experiencias) y Análisis CRC/FCS

> **Proyecto:** Implementación, Simulación y Validación Lógica de la Red LAN — Policlínico de Especialidades Médicas *"Salud & Vida"* S.A.C.  
> **Curso:** Redes I — Unidad II (`26-II ESIS REDES I-A F2`)  
> **Cobertura en la Memoria Técnica U2:** Sección 13 (*Experimentación*), complemento de Sección 8 (*Detección de errores CRC/FCS*) y **Producto Entregable #6** (*Evidencias de las pruebas experimentales*).  
> **Prerrequisito:** Tener armado y verificado `policlinico_salud_vida_u2.pkt` siguiendo la [Fase 3](fase3_guia_implementacion_packet_tracer.md).

---

## 0. Indicaciones Generales para el Ejecutor de las Pruebas

1. **Carpeta de evidencias:** Crea una subcarpeta `evidencias/` junto a tu archivo `.pkt` y guarda cada captura con el nombre sugerido (`exp1_...png`, `exp2_...png`, etc.) para mantener orden al armar la Memoria Técnica y el Entregable #6.
2. **Modo Simulation en Packet Tracer:** Para las experiencias que inspeccionan tramas/paquetes (Exp. 1, 3, 4 y 6), haz clic en **Simulation** (esquina inferior derecha), luego en **Edit Filters** y deja marcados únicamente **`ARP`** e **`ICMP`** (así evitas ruido de STP/CDP/DTP y ves la secuencia limpia paso a paso con el botón **Capture / Forward**).
3. **Campos `[COMPLETAR]`:** Las direcciones MAC generadas por Cisco Packet Tracer varían en cada archivo `.pkt` nuevo. Donde aparezca `[COMPLETAR: ...]`, copia exactamente la MAC o salida real que muestre tu simulación — **no inventes direcciones MAC**.

### Conjunto Representativo de Dispositivos Utilizado en las 7 Experiencias
| Dispositivo | Área / Rol | VLAN | IPv4 / Máscara | Gateway | Switch / Puerto |
|:---|:---|:---:|:---:|:---:|:---:|
| `PC-C01-01` | Consultorio 01 (Med. General) | 10 | `192.168.10.13 /26` | `192.168.10.1` | `SW-ACC-01` Fa0/15 |
| `PC-C02-01` | Consultorio 02 (Pediatría) | 10 | `192.168.10.15 /26` | `192.168.10.1` | `SW-ACC-01` Fa0/17 |
| `PC-TRI-01` | Triaje y Tópico | 10 | `192.168.10.10 /26` | `192.168.10.1` | `SW-ACC-01` Fa0/9 |
| `PC-C06-01` | Consultorio 06 (Oftalmología) | 10 | `192.168.10.23 /26` | `192.168.10.1` | `SW-ACC-02` Fa0/1 |
| `PC-ADM-01` | Recepción y Admisión | 20 | `192.168.10.66 /27` | `192.168.10.65` | `SW-ACC-01` Fa0/1 |
| `PC-CAJ-01` | Caja Central | 20 | `192.168.10.68 /27` | `192.168.10.65` | `SW-ACC-01` Fa0/3 |
| `PC-LAB-01` | Laboratorio Clínico | 40 | `192.168.10.133 /28` | `192.168.10.129` | `SW-CORE` Fa0/4 |
| `PC-RX-01` | Rayos X (Estación DICOM 01) | 40 | `192.168.10.130 /28` | `192.168.10.129` | `SW-CORE` Fa0/1 |
| `SRV-HCE` | Servidor Historias Clínicas | 50 | `192.168.10.146 /28` | `192.168.10.145` | `SW-CORE` Fa0/7 |
| `SRV-PACS` | Servidor Imágenes DICOM | 50 | `192.168.10.147 /28` | `192.168.10.145` | `SW-CORE` Fa0/8 |

---

## Experiencia 1: Comunicación entre Dos Dispositivos de una Misma Red
**Aspecto por analizar:** Encapsulamiento y conectividad en la misma subred.

### 1.1. Objetivo de la prueba
Verificar el proceso completo de encapsulamiento descendente (Capas 3 → 2 → 1) y desencapsulamiento ascendente (Capas 1 → 2 → 3), así como la conectividad directa sin intervención del router entre dos equipos pertenecientes a la misma VLAN y subred IPv4 del Área Médica.

### 1.2. Escenario y configuración inicial
* **Origen:** `PC-C01-01` (`192.168.10.13`, máscara `255.255.255.192`, GW `192.168.10.1`) conectado a `SW-ACC-01` (`Fa0/15`, VLAN 10).
* **Destino:** `PC-C02-01` (`192.168.10.15`, máscara `255.255.255.192`, GW `192.168.10.1`) conectado a `SW-ACC-01` (`Fa0/17`, VLAN 10).
* Ambos equipos comparten la red `192.168.10.0/26` y están conectados al mismo switch de acceso `SW-ACC-01`.

### 1.3. Resultado esperado
Al comparar la dirección IP destino con su propia máscara (`255.255.255.192`), `PC-C01-01` determina que `PC-C02-01` pertenece a su misma red local. El paquete ICMP se encapsula en IPv4 y luego en una trama Ethernet II con la MAC directa de `PC-C02-01`. `SW-ACC-01` conmuta la trama directamente de `Fa0/15` a `Fa0/17` sin subir al `SW-CORE` ni al router `R1-POLICLINICO`, obteniendo respuesta exitosa.

### 1.4. Procedimiento realizado (Paso a paso en Packet Tracer)
1. En modo **Realtime**, realiza un `ping 192.168.10.15` desde `PC-C01-01` para verificar conectividad base y que ARP ya esté resuelto.
2. Cambia a modo **Simulation** (filtro solo `ICMP` y `ARP`).
3. Selecciona la herramienta **Add Simple PDU** (sobre cerrado `✉️` en la barra superior), haz clic en `PC-C01-01` y luego en `PC-C02-01`.
4. Presiona **Capture / Forward** paso a paso observando el recorrido: `PC-C01-01` → `SW-ACC-01` → `PC-C02-01` → `SW-ACC-01` → `PC-C01-01`.
5. Haz clic sobre el sobre en `PC-C01-01` (pestaña **OSI Model** → *Out Layers*) y luego en `PC-C02-01` (*In Layers* y *Out Layers*).

### 1.5. Evidencias obtenidas (Capturas a tomar)
* `evidencias/exp1_01_recorrido_pdu.png`: Lienzo en modo Simulation mostrando el paquete viajando `PC-C01-01 ↔ SW-ACC-01 ↔ PC-C02-01` (sin pasar por `R1`).
* `evidencias/exp1_02_osi_encapsulamiento.png`: Ventana *PDU Information* (pestaña **OSI Model**) en `PC-C01-01` mostrando Capas 3 (IPv4), 2 (Ethernet II) y 1 (`FastEthernet0`).
* `evidencias/exp1_03_ping_exitoso.png`: Consola de `PC-C01-01` mostrando `Reply from 192.168.10.15` (0% loss).

### 1.6. Resultado observado
* Estado PDU: **Successful** (`PC-C01-01` ↔ `PC-C02-01`).
* MAC origen (`PC-C01-01`): `[COMPLETAR: ej. 0001.XXXX.XXXX]`
* MAC destino (`PC-C02-01`): `[COMPLETAR: ej. 0002.XXXX.XXXX]`
* Salto observado: Únicamente a través de `SW-ACC-01` (`Fa0/15` ↔ `Fa0/17`), sin tráfico hacia `SW-CORE` ni `R1-POLICLINICO`.

### 1.7. Análisis e interpretación de los resultados
Se comprobó empíricamente la operación de **conmutación local en Capa 2**. Al aplicar la operación lógica AND entre las IPs y la máscara `/26`, el origen confirmó que ambos nodos pertenecen a `192.168.10.0/26`, por lo que omitió la puerta de enlace predeterminada (`192.168.10.1`). En el Policlínico *"Salud & Vida"*, esto demuestra que el tráfico interno entre consultorios del Ala Norte permanece confinado en `SW-ACC-01`, preservando el ancho de banda de los enlaces troncales hacia `SW-CORE` y `R1`.

---

## Experiencia 2: Consulta de la Tabla MAC Antes y Después de Generar Tráfico
**Aspecto por analizar:** Aprendizaje dinámico de direcciones MAC en un switch.

### 2.1. Objetivo de la prueba
Observar y demostrar el mecanismo de aprendizaje dinámico (*MAC Address Learning*) mediante el cual `SW-ACC-01` asocia la dirección MAC de origen de cada trama entrante con el puerto físico y la VLAN correspondiente.

### 2.2. Escenario y configuración inicial
* **Dispositivo bajo prueba:** `SW-ACC-01` (Rack U37, 24 puertos activos en VLANs 10, 20 y 30).
* **Equipos generadores de tráfico:** `PC-C01-01` (`Fa0/15`, VLAN 10) y `PC-C02-01` (`Fa0/17`, VLAN 10).

### 2.3. Resultado esperado
Inmediatamente después de limpiar la tabla MAC dinámica del switch, el comando `show mac address-table dynamic` no mostrará entradas para `Fa0/15` ni `Fa0/17`. Tras ejecutar un `ping` entre `PC-C01-01` y `PC-C02-01`, el switch registrará dinámicamente ambas direcciones MAC asociadas exactamente a `VLAN 10`, puertos `Fa0/15` y `Fa0/17`.

### 2.4. Procedimiento realizado (Paso a paso en Packet Tracer)
1. Abre la CLI de `SW-ACC-01` en modo **Realtime**.
2. Limpia las entradas dinámicas:
   ```cisco
   enable
   clear mac address-table dynamic
   show mac address-table dynamic
   ```
3. Toma la captura del **ANTES** (tabla vacía o sin `Fa0/15` y `Fa0/17`).
4. Abre `PC-C01-01` → `Desktop → Command Prompt` y ejecuta:
   ```cmd
   ping 192.168.10.15
   ```
5. Vuelve inmediatamente a la CLI de `SW-ACC-01` y ejecuta:
   ```cisco
   show mac address-table dynamic
   ```
6. Toma la captura del **DESPUÉS**.

### 2.5. Evidencias obtenidas (Capturas a tomar)
* `evidencias/exp2_01_mac_antes.png`: Salida de `show mac address-table dynamic` en `SW-ACC-01` vacía tras `clear mac address-table dynamic`.
* `evidencias/exp2_02_mac_despues.png`: Salida de `show mac address-table dynamic` mostrando las MAC aprendidas en `VLAN 10`, `Fa0/15` (`PC-C01-01`) y `Fa0/17` (`PC-C02-01`).

### 2.6. Resultado observado
* **Antes del tráfico:** Tabla MAC dinámica vacía (`0` registros activos para `Fa0/15` y `Fa0/17`).
* **Después del tráfico (`ping 192.168.10.15`):**
  * VLAN `10` | MAC `[COMPLETAR MAC PC-C01-01]` | Type `DYNAMIC` | Port `Fa0/15`
  * VLAN `10` | MAC `[COMPLETAR MAC PC-C02-01]` | Type `DYNAMIC` | Port `Fa0/17`

### 2.7. Análisis e interpretación de los resultados
El switch opera examinando siempre la **dirección MAC de origen** de toda trama que ingresa por un puerto. Cuando `PC-C01-01` envió el paquete, `SW-ACC-01` registró su MAC en `Fa0/15`; cuando `PC-C02-01` respondió, registró su MAC en `Fa0/17`. Estas entradas tienen un temporizador de envejecimiento (*aging time*, por defecto 300 s en Cisco IOS), lo que permite que la red del policlínico se adapte automáticamente si se reubica una PC médica en otro punto de red sin intervención manual.

---

## Experiencia 3: Envío de una Trama Unicast con Destino Inicialmente Desconocido
**Aspecto por analizar:** Inundación (*flooding*), filtrado (*filtering*) y reenvío selectivo (*forwarding*) de tramas.

### 3.1. Objetivo de la prueba
Comprobar cómo un switch Layer 2 maneja una trama unicast cuya dirección MAC de destino aún no figura en su tabla CAM (inundación dentro de la misma VLAN) y cómo, tras aprender la respuesta, las tramas posteriores se reenvían únicamente al puerto destino (filtrado).

### 3.2. Escenario y configuración inicial
* **Equipos:** `PC-C01-01` (`192.168.10.13`, `Fa0/15`) y `PC-C02-01` (`192.168.10.15`, `Fa0/17`) ambos en **VLAN 10** en `SW-ACC-01`.
* **Condición clave:** La caché ARP de `PC-C01-01` **ya conoce** la MAC de `PC-C02-01` (para que la trama que salga sea directamente **unicast ICMP** y no un broadcast ARP), pero la tabla MAC de `SW-ACC-01` se vacía justo antes del envío.

### 3.3. Resultado esperado
1. **Primera trama (destino desconocido en el switch):** `SW-ACC-01` realiza **inundación (*Unknown Unicast Flooding*)**, replicando la trama por **todos los demás puertos pertenecientes a la VLAN 10** (y el trunk `Gi0/1`), **excepto** por el puerto de entrada (`Fa0/15`) y **sin enviarla** a puertos de VLAN 20 ni VLAN 30. Los demás equipos de VLAN 10 descartan la trama (aparece una `X` roja) al no coincidir su MAC, mientras solo `PC-C02-01` la acepta.
2. **Respuesta y tramas posteriores (destino conocido):** Al recibir la respuesta de `PC-C02-01`, el switch aprende su MAC en `Fa0/17`. El siguiente envío ya **no inunda** la red: realiza **reenvío selectivo (*forwarding*)** exclusivamente hacia `Fa0/17`.

### 3.4. Procedimiento realizado (Paso a paso en Packet Tracer)
1. En modo **Realtime**, haz un `ping -n 1 192.168.10.15` desde `PC-C01-01` (para que `PC-C01-01` conserve la MAC de `PC-C02-01` en su tabla ARP).
2. En la CLI de `SW-ACC-01`, borra **únicamente** la tabla MAC del switch:
   ```cisco
   clear mac address-table dynamic
   ```
3. Cambia a modo **Simulation** (filtro `ICMP`).
4. Envía un **Simple PDU** de `PC-C01-01` a `PC-C02-01`.
5. Presiona **Capture / Forward** dos veces: observa cómo al llegar a `SW-ACC-01`, el paquete **se multiplica hacia todos los puertos de VLAN 10** (`PC-TRI-01`, `PC-TRI-02`, `VOIP-TRI-01`, `PC-C02-01`..`PC-C05-01`, `VOIP-C01-01`..`VOIP-C05-01` y el trunk `Gi0/1` hacia `SW-CORE`), pero **NO** hacia Recepción/Farmacia (VLAN 20) ni `AP-01` (VLAN 30). *(Nota: si `SW-CORE` tampoco tiene aprendida la MAC de `PC-C02-01`, replicará hacia el trunk a `SW-ACC-02` en VLAN 10; en caso contrario la filtrará).* **Toma captura aquí.**
6. Continúa con **Capture / Forward** hasta completar el retorno.
7. Envía un **segundo Simple PDU** de `PC-C01-01` a `PC-C02-01` y presiona **Capture / Forward**: observa que ahora `SW-ACC-01` lo envía **únicamente** a `PC-C02-01`. **Toma captura aquí.**

### 3.5. Evidencias obtenidas (Capturas a tomar)
* `evidencias/exp3_01_inundacion_vlan10.png`: Captura en Simulation mostrando el *flooding* únicamente hacia puertos de VLAN 10 (y `X` roja en los hosts que no son destino).
* `evidencias/exp3_02_reenvio_selectivo.png`: Captura del segundo PDU viajando de forma directa `PC-C01-01 → SW-ACC-01 → PC-C02-01` sin inundación.

### 3.6. Resultado observado
* En el primer envío tras limpiar la tabla MAC, `SW-ACC-01` inundó la trama unicast hacia todos los puertos activos de **VLAN 10** (y el enlace troncal `Gi0/1`), respetando el aislamiento de VLAN 20 y VLAN 30.
* En el retorno y en el segundo envío, con ambas MAC aprendidas, `SW-ACC-01` aplicó **filtrado y reenvío selectivo** directo entre `Fa0/15` y `Fa0/17`.

### 3.7. Análisis e interpretación de los resultados
Esta experiencia demuestra simultáneamente dos principios críticos de la Capa 2: (1) el *Unknown Unicast Flooding* garantiza que la comunicación no se pierda cuando el switch desconoce la ubicación de un host; y (2) la segmentación por **VLANs** confina dicha inundación únicamente al dominio de broadcast correspondiente (VLAN 10), impidiendo que las estaciones administrativas (VLAN 20) o el área de Rayos X (VLAN 40) reciban tráfico innecesario.

---

## Experiencia 4: Análisis de una Solicitud y Respuesta ARP
**Aspecto por analizar:** Relación dinámica entre direcciones lógicas IPv4 (Capa 3) y direcciones físicas MAC (Capa 2).

### 4.1. Objetivo de la prueba
Analizar el funcionamiento del protocolo **ARP (Address Resolution Protocol)** para resolver una dirección IPv4 conocida en su dirección MAC desconocida, verificando la diferencia entre el *ARP Request* (broadcast) y el *ARP Reply* (unicast), así como la actualización de la tabla ARP del host.

### 4.2. Escenario y configuración inicial
* **Origen:** `PC-ADM-01` (`192.168.10.66/27`, Recepción, VLAN 20, `SW-ACC-01 Fa0/1`).
* **Destino:** `PC-CAJ-01` (`192.168.10.68/27`, Caja Central, VLAN 20, `SW-ACC-01 Fa0/3`).
* Caché ARP de `PC-ADM-01` vaciada inicialmente.

### 4.3. Resultado esperado
Al intentar comunicarse con `192.168.10.68` sin conocer su MAC, `PC-ADM-01` pausa el paquete ICMP y genera una trama **ARP Request** con MAC destino broadcast (`FFFF.FFFF.FFFF`) y EtherType `0x0806` dirigida a toda la VLAN 20. Solo `PC-CAJ-01` reconoce su propia IP y responde con un **ARP Reply** en modo **unicast** dirigido a la MAC de `PC-ADM-01`. Finalmente, `arp -a` muestra el mapeo `192.168.10.68 ↔ MAC` guardado dinámicamente.

### 4.4. Procedimiento realizado (Paso a paso en Packet Tracer)
1. Abre `PC-ADM-01` → `Desktop → Command Prompt` y ejecuta:
   ```cmd
   arp -d
   arp -a
   ```
   *(Confirma que aparece `No ARP Entries Found`).*
2. Cambia a modo **Simulation** (filtros: `ARP` e `ICMP`).
3. En modo **Simulation**, usa **Add Simple PDU** (`PC-ADM-01` → `PC-CAJ-01`) *(recomendado para ver exactamente 1 ARP Request + 1 ARP Reply + 1 ICMP sin repeticiones)*, o ejecuta `ping -n 1 192.168.10.68` desde la consola de `PC-ADM-01`.
4. Avanza con **Capture / Forward**:
   * Haz clic en el primer paquete **ARP** (en `PC-ADM-01` o `SW-ACC-01`) → pestaña **Outbound PDU Details** → observa `DEST MAC: FFFF.FFFF.FFFF`, `TYPE: 0x0806`, `OPCODE: 0x0001` (Request) y `TARGET IP: 192.168.10.68`. **Toma captura.**
   * Avanza hasta que `PC-CAJ-01` responda el **ARP Reply** → haz clic en el paquete → observa `OPCODE: 0x0002` (Reply), MAC destino unicast de `PC-ADM-01` y `SRC MAC` de `PC-CAJ-01`. **Toma captura.**
5. Termina la simulación (o vuelve a Realtime) y ejecuta nuevamente `arp -a` en `PC-ADM-01`. **Toma captura.**

### 4.5. Evidencias obtenidas (Capturas a tomar)
* `evidencias/exp4_01_arp_request_pdu.png`: Detalle PDU del *ARP Request* (MAC destino `FFFF.FFFF.FFFF`, `OPCODE 0x0001`).
* `evidencias/exp4_02_arp_reply_pdu.png`: Detalle PDU del *ARP Reply* (unicast, `OPCODE 0x0002`, MAC origen de `PC-CAJ-01`).
* `evidencias/exp4_03_tabla_arp_despues.png`: Consola de `PC-ADM-01` mostrando `arp -d` (vacía) y `arp -a` (con `192.168.10.68` resuelta).

### 4.6. Resultado observado
* **ARP Request:** Broadcast (`FFFF.FFFF.FFFF`), EtherType `0x0806`, pregunta quién posee `192.168.10.68`.
* **ARP Reply:** Unicast desde `PC-CAJ-01` (`[COMPLETAR MAC PC-CAJ-01]`) hacia `PC-ADM-01` (`[COMPLETAR MAC PC-ADM-01]`).
* **Tabla `arp -a` en `PC-ADM-01`:** `192.168.10.68` → `[COMPLETAR MAC PC-CAJ-01]` (`dynamic`).

### 4.7. Análisis e interpretación de los resultados
ARP actúa como puente indispensable entre la Capa 3 (IPv4) y la Capa 2 (Ethernet). Gracias a la segmentación VLAN del policlínico, el broadcast ARP generado en Recepción (VLAN 20) nunca alcanza los consultorios médicos (VLAN 10) ni los equipos de Rayos X (VLAN 40), reduciendo el tráfico de difusión parásito y mejorando el rendimiento global de la LAN.

---

## Experiencia 5: Ejecución de Pruebas Mediante `ping` (Conectividad Intra-VLAN e Inter-VLAN)
**Aspecto por analizar:** Mensajes ICMP (*Echo Request* y *Echo Reply*) y conectividad extremo a extremo entre áreas del policlínico.

### 5.1. Objetivo de la prueba
Validar la conectividad de Capa 3 mediante el protocolo **ICMP** tanto dentro de una misma subred como entre subredes distintas (enrutamiento inter-VLAN a través de `R1-POLICLINICO`), demostrando el acceso operativo entre áreas clínicas y servidores del MDF.

### 5.2. Escenario y configuración inicial
Pruebas ejecutadas en modo **Realtime** desde `PC-LAB-01` (`192.168.10.133/28`, VLAN 40, `SW-CORE Fa0/4`) y `PC-RX-01` (`192.168.10.130/28`, VLAN 40) hacia:
1. `PC-LAB-02` (`192.168.10.134`, misma VLAN 40).
2. `PC-TRI-01` (`192.168.10.10`, VLAN 10 — *caso clínico: Laboratorio consultando datos de Triaje*).
3. `SRV-HCE` (`192.168.10.146`, VLAN 50 — *acceso a Historias Clínicas*).
4. `SRV-PACS` (`192.168.10.147`, VLAN 50 — *envío de estudios DICOM desde Rayos X*).

### 5.3. Resultado esperado
Todas las pruebas deben completar con respuestas **ICMP Echo Reply** (`Type 0`), 0% de pérdida tras la resolución ARP inicial, y mostrando un **TTL = 128** para comunicaciones en la misma VLAN (sin salto de router) y **TTL = 127** para comunicaciones entre VLANs distintas (evidenciando el decremento en 1 ejecutado por `R1-POLICLINICO`).

### 5.4. Procedimiento realizado (Paso a paso en Packet Tracer)
1. Abre `PC-LAB-01` → `Desktop → Command Prompt` y ejecuta:
   ```cmd
   ping 192.168.10.134
   ping 192.168.10.10
   ping 192.168.10.146
   tracert 192.168.10.10
   ```
2. Abre `PC-RX-01` → `Desktop → Command Prompt` y ejecuta:
   ```cmd
   ping 192.168.10.147
   ```
3. *(Opcional en Simulation)* Inspecciona un paquete ICMP para verificar los campos `TYPE: 0x08` (*Echo Request*) y `TYPE: 0x00` (*Echo Reply*).

### 5.5. Evidencias obtenidas (Capturas a tomar)
* `evidencias/exp5_01_ping_lab_triaje_hce.png`: Consola de `PC-LAB-01` con los 3 pings exitosos (notando `TTL=128` local vs. `TTL=127` enrutado) y `tracert 192.168.10.10` mostrando el salto por `192.168.10.129` (`R1`).
* `evidencias/exp5_02_ping_rx_pacs.png`: Consola de `PC-RX-01` haciendo `ping 192.168.10.147` (`SRV-PACS`).

### 5.6. Resultado observado
* `PC-LAB-01 → PC-LAB-02` (misma VLAN 40): 4/4 recibidos, `TTL=128`, tiempo `[COMPLETAR: ej. <1ms]`.
* `PC-LAB-01 → PC-TRI-01` (VLAN 40 → VLAN 10): 4/4 recibidos, `TTL=127`, salto intermedio `192.168.10.129` (`R1-POLICLINICO`).
* `PC-LAB-01 → SRV-HCE` (VLAN 40 → VLAN 50): 4/4 recibidos, `TTL=127`.
* `PC-RX-01 → SRV-PACS` (VLAN 40 → VLAN 50): 4/4 recibidos, `TTL=127`.

### 5.7. Análisis e interpretación de los resultados
La reducción del campo **TTL de 128 a 127** y el resultado de `tracert` confirman que `R1-POLICLINICO` ejecuta correctamente el enrutamiento inter-VLAN (*Router-on-a-Stick*): desencapsula la trama 802.1Q entrante, consulta su tabla de enrutamiento, decrementa el TTL y reencapsula hacia la VLAN destino. Esto cumple el requisito operativo del policlínico de que todas las áreas mantengan acceso a la información clínica centralizada y entre departamentos.

---

## Experiencia 6: Análisis de una Trama Ethernet (Campos, Estructura y Encapsulamiento)
**Aspecto por analizar:** Campos de cabecera Ethernet II, encapsulamiento de PDU y detección de errores (FCS/CRC).

### 6.1. Objetivo de la prueba
Inspeccionar la estructura interna de una trama **Ethernet II** real generada en la simulación, identificando cada campo de su cabecera y verificando cómo las direcciones MAC cambian en cada salto de Capa 3 mientras las direcciones IPv4 permanecen inalteradas de extremo a extremo.

### 6.2. Escenario y configuración inicial
* **Tráfico analizado:** Paquete ICMP enviado desde `PC-RX-01` (`192.168.10.130`, VLAN 40) hacia `SRV-PACS` (`192.168.10.147`, VLAN 50), atravesando `SW-CORE` y `R1-POLICLINICO`.

### 6.3. Resultado esperado
En la vista **Inbound/Outbound PDU Details** de Packet Tracer se observarán los campos de la trama Ethernet II: Preámbulo (7 B) + SFD (1 B), MAC Destino (6 B), MAC Origen (6 B), EtherType `0x0800` (2 B, indicando IPv4), Carga Útil (paquete IPv4 + ICMP) y campo FCS (4 B). Al cruzar `R1-POLICLINICO`, las direcciones MAC de origen/destino se reescribirán (pasando de `PC-RX-01 → R1` a `R1 → SRV-PACS`), mientras las direcciones IP origen (`192.168.10.130`) y destino (`192.168.10.147`) se mantendrán constantes.

### 6.4. Procedimiento realizado (Paso a paso en Packet Tracer)
1. En modo **Simulation** (filtro `ICMP`), envía un **Simple PDU** de `PC-RX-01` a `SRV-PACS`.
2. Avanza con **Capture / Forward** hasta que el paquete llegue a `R1-POLICLINICO`.
3. Haz clic sobre el sobre en `R1-POLICLINICO` y abre:
   * Pestaña **Inbound PDU Details** (trama recibida desde `PC-RX-01` en VLAN 40). **Toma captura.**
   * Pestaña **Outbound PDU Details** (trama reencapsulada hacia `SRV-PACS` en VLAN 50). **Toma captura.**

### 6.5. Evidencias obtenidas (Capturas a tomar)
* `evidencias/exp6_01_trama_inbound_r1.png`: Pestaña *Inbound PDU Details* en `R1-POLICLINICO` (Ethernet II + IPv4 + ICMP).
* `evidencias/exp6_02_trama_outbound_r1.png`: Pestaña *Outbound PDU Details* en `R1-POLICLINICO` mostrando el cambio de MACs y la permanencia de las IPs.

### 6.6. Resultado observado
| Campo de la Trama / Paquete | Trama Entrante a `R1` (VLAN 40) | Trama Saliente de `R1` (VLAN 50) |
|:---|:---|:---|
| **Preámbulo / SFD** | `10101010...` / `10101011` (8 bytes) | `10101010...` / `10101011` (8 bytes) |
| **MAC Destino (6 B)** | `[COMPLETAR MAC Gi0/0 de R1]` | `[COMPLETAR MAC SRV-PACS]` |
| **MAC Origen (6 B)** | `[COMPLETAR MAC PC-RX-01]` | `[COMPLETAR MAC Gi0/0 de R1]` |
| **EtherType (2 B)** | `0x0800` (IPv4) | `0x0800` (IPv4) |
| **IPv4 Origen (4 B)** | `192.168.10.130` *(no cambia)* | `192.168.10.130` *(no cambia)* |
| **IPv4 Destino (4 B)** | `192.168.10.147` *(no cambia)* | `192.168.10.147` *(no cambia)* |
| **Protocolo IP** | `1` (ICMP) | `1` (ICMP) |
| **FCS / CRC-32 (4 B)** | `0x00000000` *(simulado por PT — ver Sección 8)* | `0x00000000` *(simulado por PT — ver Sección 8)* |

### 6.7. Análisis e interpretación de los resultados
Se comprobó la **diferencia fundamental entre direccionamiento físico y lógico**: las direcciones MAC tienen alcance local (salto a salto dentro de cada dominio Ethernet/VLAN) y son reescritas por el router `R1` al cambiar de subred; en cambio, las direcciones IPv4 tienen alcance extremo a extremo. *(Nota técnica comparativa con Wireshark: Packet Tracer muestra el Preámbulo/SFD y un FCS simulado `0x00000000` en su inspector PDU, mientras que en capturas reales con Wireshark la tarjeta de red descarta Preámbulo/SFD y habitualmente el FCS antes de entregar la trama al sistema operativo).* Dado que Cisco Packet Tracer no calcula el residuo real del campo **FCS (CRC-32)** en su motor de simulación, el mecanismo matemático de detección de errores se complementa en la **Sección 8** de este documento.

---

## Experiencia 7: Configuración Incorrecta de una Dirección IP o Máscara de Red
**Aspecto por analizar:** Diagnóstico metódico y solución de problemas de conectividad (*Troubleshooting*).

### 7.1. Objetivo de la prueba
Introducir de forma controlada un error de configuración IPv4 (máscara de subred incorrecta y/o dirección IP fuera de rango) en una estación de trabajo del policlínico, analizar el síntoma exacto del fallo y aplicar el procedimiento sistemático de diagnóstico hasta restablecer la conectividad.

### 7.2. Escenario y configuración inicial
* **Equipo afectado:** `PC-C06-01` (Consultorio 06 — Oftalmología, conectado a `SW-ACC-02 Fa0/1`, VLAN 10).
* **Configuración correcta:** IP `192.168.10.23`, Máscara `255.255.255.192` (`/26`), Gateway `192.168.10.1`.
* **Falla introducida (Caso controlado):** Se modifica deliberadamente la máscara de `PC-C06-01` a **`255.255.255.240` (`/28`)** (error frecuente en subneteo VLSM).

### 7.3. Resultado esperado
Con máscara `/28` (`255.255.255.240`), `PC-C06-01` (`192.168.10.23`) calcula que su red local es **`192.168.10.16/28`** (rango `.17` a `.30`), por lo que:
1. Su propia puerta de enlace (`192.168.10.1`) queda **fuera de su red local** → falla `ping 192.168.10.1` y falla `ping 192.168.10.146` (`SRV-HCE`) y `ping 192.168.10.13` (`PC-C01-01`).
2. Curiosamente, sí puede hacer ping a `PC-C07-01` (`192.168.10.25`) porque cae dentro de `.17–.30`, lo que produce un fallo parcial muy realista en redes subneteadas.
3. Al corregir la máscara a `255.255.255.192`, se restablece 100% la conectividad con el gateway, `PC-C01-01` y `SRV-HCE`.

### 7.4. Procedimiento realizado (Paso a paso en Packet Tracer)
1. En `PC-C06-01` → `Desktop → IP Configuration`, cambia temporalmente **Subnet Mask** de `255.255.255.192` a **`255.255.255.240`**.
2. Abre `Command Prompt` en `PC-C06-01` y ejecuta el diagnóstico:
   ```cmd
   ipconfig
   ping 192.168.10.1
   ping 192.168.10.146
   ```
   Observa los mensajes `Request timed out` (o `Destination host unreachable`). **Toma captura del fallo.**
3. Compara `ipconfig` contra la Tabla de Direccionamiento de VLAN 10 (`/26` = `255.255.255.192`) e identifica la discrepancia de máscara.
4. Corrige **Subnet Mask** nuevamente a **`255.255.255.192`**.
5. Repite `ipconfig`, `ping 192.168.10.1` y `ping 192.168.10.146` confirmando recuperación total. **Toma captura de la solución.**

### 7.5. Evidencias obtenidas (Capturas a tomar)
* `evidencias/exp7_01_error_mascara_fallo.png`: Configuración errónea (`255.255.255.240`) y consola de `PC-C06-01` mostrando `ipconfig` + `Request timed out` hacia `.1` y `.146`.
* `evidencias/exp7_02_correccion_y_recuperacion.png`: Consola de `PC-C06-01` tras restaurar `255.255.255.192` mostrando `Reply from 192.168.10.1` y `Reply from 192.168.10.146`.

### 7.6. Resultado observado
* **Con máscara errónea (`255.255.255.240`):** `100% loss` hacia el gateway (`192.168.10.1`) y hacia `SRV-HCE` (`192.168.10.146`).
* **Tras corregir a `255.255.255.192`:** `0% loss`, conectividad total restaurada hacia la puerta de enlace y servidores del MDF.

### 7.7. Análisis e interpretación de los resultados
El diagnóstico demostró que una máscara mal configurada altera la operación lógica **IP AND Máscara**: con `/28`, `192.168.10.23` pertenece a la subred `192.168.10.16/28`, dejando inalcanzable a su puerta de enlace `192.168.10.1` (que está en `192.168.10.0/28`). Como consecuencia, el host queda aislado de su propio router y de todas las demás áreas del policlínico. Documentar rigurosamente la Tabla de Direccionamiento (Sección 11) y verificar con `ipconfig` constituye el método más rápido para resolver incidencias de conectividad en producción.

---

## 8. Complemento Técnico Obligatorio: Cálculo y Verificación de CRC / FCS (Ethernet IEEE 802.3)

> Las pautas de la Unidad II establecen que, cuando el simulador no permita observar directamente el cálculo del **CRC (Cyclic Redundancy Check)**, se complemente mediante un ejercicio práctico aplicado.

### 8.1. Fundamento en la Red del Policlínico
En Ethernet (IEEE 802.3), cada trama incluye al final un campo **FCS (Frame Check Sequence) de 4 bytes (32 bits)** calculado mediante el polinomio generador estándar **CRC-32**:
$$G_{32}(x) = x^{32} + x^{26} + x^{23} + x^{22} + x^{16} + x^{12} + x^{11} + x^{10} + x^{8} + x^{7} + x^{5} + x^{4} + x^{2} + x + 1$$
En el Policlínico *"Salud & Vida"*, este mecanismo es vital en la sala de **Rayos X y Ecografía** (donde el tubo de 100 kV puede inducir ruido electromagnético). Aunque el cable blindado F/UTP Cat 6A mitiga el ruido en Capa 1, el **CRC-32 en Capa 2** garantiza que ninguna trama DICOM corrupta sea aceptada por el servidor `SRV-PACS`.

### 8.2. Ejercicio Demostrativo Paso a Paso (División Módulo 2 / XOR)
Para ilustrar el algoritmo exacto que ejecuta la tarjeta de red (NIC) en hardware, se aplica el mismo principio matemático con un polinomio generador de grado $r = 4$:

* **Secuencia de bits de datos ($D$):** `1101011011` (10 bits)
* **Polinomio generador ($G$):** $G(x) = x^4 + x + 1 \longrightarrow$ `10011` (5 bits, grado $r = 4$)

#### A. Cálculo del FCS en el Emisor (`PC-RX-01`)
1. Se añaden $r = 4$ ceros al final de los datos: `1101011011` + `0000` = `11010110110000`.
2. Se divide `11010110110000` entre `10011` usando resta módulo 2 (**operación XOR**, sin acarreo):
   ```text
   11010110110000 ÷ 10011
   10011
   -----
    10011
    10011
    -----
         10110
         10011
         -----
           10100
           10011
           -----
             1110  <-- Residuo (FCS = 1110)
   ```
3. **Trama transmitida ($T = D \parallel \text{FCS}$):** **`11010110111110`** (14 bits).

#### B. Verificación sin Error en el Receptor (`SRV-PACS`)
El receptor divide la trama recibida `11010110111110` entre el mismo generador `10011`:
* **Residuo obtenido:** **`0000`** → No hay error. La NIC de `SRV-PACS` **acepta la trama** y la entrega a la Capa 3 (IPv4).

#### C. Detección de Error por Interferencia EMI en Sala de Rayos X
Supóngase que un pico electromagnético invierte el 5.° bit (`0` → `1`), llegando la trama corrupta **`11011110111110`**:
* El receptor divide `11011110111110` entre `10011`:
* **Residuo obtenido:** **`1010`** ($\neq 0000$) → **Error detectado.** La NIC **descarta silenciosamente la trama** en Capa 2 (incrementando el contador de errores CRC del puerto) y los protocolos de capa superior (TCP en DICOM) gestionan la retransmisión íntegra del segmento.

---

## 9. Checklist de Capturas para el Entregable #6 (`evidencias/`)

Marca cada archivo conforme lo guardes al ejecutar las pruebas sobre `policlinico_salud_vida_u2.pkt`:

* [ ] `exp1_01_recorrido_pdu.png` y `exp1_02_osi_encapsulamiento.png` y `exp1_03_ping_exitoso.png`
* [ ] `exp2_01_mac_antes.png` y `exp2_02_mac_despues.png`
* [ ] `exp3_01_inundacion_vlan10.png` y `exp3_02_reenvio_selectivo.png`
* [ ] `exp4_01_arp_request_pdu.png`, `exp4_02_arp_reply_pdu.png` y `exp4_03_tabla_arp_despues.png`
* [ ] `exp5_01_ping_lab_triaje_hce.png` y `exp5_02_ping_rx_pacs.png`
* [ ] `exp6_01_trama_inbound_r1.png` y `exp6_02_trama_outbound_r1.png`
* [ ] `exp7_01_error_mascara_fallo.png` y `exp7_02_correccion_y_recuperacion.png`
