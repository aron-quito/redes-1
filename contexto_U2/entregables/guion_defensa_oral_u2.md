# Guion de Defensa Oral y Entrenamiento para Evaluación Individual — Unidad II (Redes I)

> **Curso:** 26-II ESIS REDES I-A F2 — UNJBG  
> **Docente:** Mg. Reynaldo Alfonte Zapana  
> **Duración oficial:** **20 minutos** (presentación + demostración práctica en Packet Tracer y Wireshark) + **5 minutos** de preguntas individuales aleatorias.  
> **Presentación:** 12 diapositivas (`diapositivas_u2/index.html` / `contexto_U2/entregables/presentacion_redes1_u2_policlinico.pdf`).

---

## 1. Reparto Cronometrado de los 20 Minutos (5 Integrantes)

| Integrante | Minutero | Diapositivas | Qué Defiende + Demo en Vivo |
|:---|:---:|:---:|:---|
| **Integrante 1** *(Cachicatari Quito Aron Rene)* | `00:00 – 04:00` | Slides **01, 02, 03** | Continuidad U1 ↔ U2, justificación de `R1-POLICLINICO` en `U40`, `PP03 → SW-CORE`, saneamiento TIA-606 y clasificación exacta (**8 intermediarios + 48 finales = 56 nodos**). |
| **Integrante 2** *(Banchello Pino Rojas Raul Farid)* | `04:00 – 08:00` | Slide **06** + demo PT | Estructura de trama **Ethernet II + 802.1Q**, direccionamiento MAC, unicast/broadcast/multicast, Full-Duplex vs. CSMA/CA y ejercicio matemático **CRC/FCS** aplicado a Rayos X (`PC-RX-01` → `SRV-PACS`). |
| **Integrante 3** *(Nina Estuco William Andre)* | `08:00 – 12:00` | Slides **04, 07** + demo CLI | Mapa de puertos y poda de trunks en `SW-CORE`; aprendizaje de tabla MAC (`show mac address-table`), flooding confinado a VLAN 10 y conteo exacto: **51 dominios de colisión cableados + 4 celdas WLAN + 6 dominios de broadcast**. |
| **Integrante 4** *(Mamani Lima Josue Fernando)* | `12:00 – 16:00` | Slides **05, 08** + demo R1 | Memoria de cálculo **VLSM** (`192.168.10.0/24` en 6 VLANs, 168 usadas, 88 libres), `show ip interface brief` en `R1-POLICLINICO`, operación AND, ARP Request/Reply y reescritura de MAC en Router-on-a-Stick (`TTL 128 → 127`). |
| **Integrante 5** *(Briceño Pihuaycho Fernando Jesus)* | `16:00 – 20:00` | Slides **09, 10, 11, 12** + demo PT & Wireshark | Demo en vivo de `ping` inter-VLAN (`PC-LAB-01 → PC-TRI-01`), diagnóstico Exp. 7 (máscara `/28` vs `/26`), inspección en vivo de `captura_trafico_redes1_u2.pcapng` en **Wireshark** y cierre con los 6 artículos APA 7. |

---

## 2. Entrenamiento Obligatorio: Las 8 Actividades Aleatorias del Docente (Todos los Integrantes)

Según las pautas oficiales, el docente elegirá al azar a **cualquier integrante** para ejecutar y explicar cualquiera de estas 8 acciones en vivo:

### 1. Verificar la conectividad entre dos dispositivos
* **En Packet Tracer:** Abrir `PC-LAB-01` → `Desktop → Command Prompt` → `ping 192.168.10.10` (`PC-TRI-01`, VLAN 40 → VLAN 10) o `ping 192.168.10.146` (`SRV-HCE`, VLAN 50).
* **Qué explicar:** Si sale `Reply from ... TTL=127`, confirma conectividad extremo a extremo pasando por 1 salto de Capa 3 (`R1-POLICLINICO`). Si el 1.er paquete da `Request timed out`, es la resolución ARP inicial normal.

### 2. Consultar e interpretar la tabla MAC de un switch
* **Comando CLI en `SW-ACC-01`:** `enable` → `show mac address-table` (o `show mac address-table dynamic`).
* **Qué explicar:** Muestra 4 columnas: `Vlan` (ej. `10`), `Mac Address` (48 bits aprendida del campo **MAC origen** de tramas entrantes), `Type` (`DYNAMIC`, expiración 300 s) y `Ports` (ej. `Fa0/15` para `PC-C01-01`). En `Gi0/1` aparecen las MACs aprendidas del resto de switches y de `R1`.

### 3. Consultar e interpretar la tabla ARP
* **Comando en cualquier PC (`Command Prompt`):** `arp -a` (para vaciar y forzar consulta nueva: `arp -d` seguido de `ping`).
* **Qué explicar:** Relaciona la dirección lógica **IPv4** (`Internet Address`) con la dirección física **MAC** (`Physical Address`) aprendida dinámicamente (`dynamic`). Para destinos en otra VLAN, la tabla ARP guarda la MAC de la **puerta de enlace** (`R1 Gi0/0`), no la del host remoto.

### 4. Identificar los campos de una trama Ethernet
* **En Packet Tracer (Simulation → clic en sobre → `Inbound/Outbound PDU Details`) o Wireshark (`Ethernet II`):**
  * **Preámbulo (7 B) + SFD (1 B):** sincronización *(visible en PT; retirado por la NIC en Wireshark)*.
  * **MAC Destino (6 B)** y **MAC Origen (6 B)**.
  * **Etiqueta 802.1Q (4 B):** `TPID 0x8100` + `VID` *(solo en los 3 trunks)*.
  * **EtherType (2 B):** `0x0800` = IPv4, `0x0806` = ARP.
  * **Payload (46–1500 B):** paquete IPv4 o mensaje ARP.
  * **FCS (4 B):** CRC-32 para detección de errores *(simulado `0x00000000` en PT; verificado por hardware en NIC real)*.

### 5. Explicar el recorrido de una trama entre dos dispositivos
* **Misma VLAN (`PC-C01-01` `.13` → `PC-C02-01` `.15`, VLAN 10):** `PC-C01-01` hace AND con `/26` → misma red `192.168.10.0/26` → consulta ARP/caché → envía trama con MAC de `PC-C02-01` → `SW-ACC-01` conmuta directo `Fa0/15 → Fa0/17` sin subir a `SW-CORE` ni `R1`.
* **Distinta VLAN (`PC-RX-01` `.130` V40 → `SRV-PACS` `.147` V50):** `PC-RX-01` detecta distinta red → envía trama con **MAC destino de `R1 Gi0/0`** → `SW-CORE` la etiqueta VLAN 40 y la sube por `Gi0/1` → `R1` desencapsula, consulta tabla de rutas, decrementa **TTL 128 → 127**, reescribe **MAC origen = `R1`** y **MAC destino = `SRV-PACS`**, etiqueta VLAN 50 y la devuelve a `SW-CORE` → `SW-CORE` quita la etiqueta y la entrega en `Fa0/8`.

### 6. Determinar si dos equipos pertenecen a la misma red IPv4
* **Método exacto (Operación AND bit a bit):**
  * Ejemplo rápido en pizarra/oral: ¿`192.168.10.13/26` y `192.168.10.25/26` están en la misma red? Máscara `/26` = `255.255.255.192` (salto 64 → bloque `.0` a `.63`). Ambos caen en `192.168.10.0/26` → **SÍ**.
  * ¿`192.168.10.23/28` y `192.168.10.1/26`? Bajo `/28` (salto 16), `.23` cae en `.16–.31`, mientras `.1` cae en `.0–.15` → **NO** (esa es exactamente la falla de la Exp. 7).

### 7. Identificar y solucionar un problema de conectividad
* **Secuencia profesional en 4 pasos:**
  1. Verificar enlaces físicos en verde y VLAN asignada (`show vlan brief` / `show interfaces trunk`).
  2. Ejecutar `ipconfig` en la PC afectada y comparar IP, Máscara y Gateway contra la Tabla VLSM.
  3. Hacer `ping` al propio gateway (ej. `192.168.10.1`): si falla, el error es local (IP/máscara/puerto/VLAN); si responde, revisar el gateway del destino o el router (`show ip interface brief`).
  4. Corregir el parámetro erróneo y confirmar 0% pérdida con `ping`.

### 8. Explicar el proceso de encapsulamiento y desencapsulamiento
* **Encapsulamiento (Emisor, arriba → abajo):** Datos de aplicación (ej. imagen DICOM o petición ICMP) → Segmento/Mensaje (Capa 4 / ICMP) → **Paquete IPv4** (Capa 3: IP origen + IP destino) → **Trama Ethernet II** (Capa 2: MAC origen + MAC destino + EtherType + FCS) → **Bits / señales eléctricas** 4D-PAM5 en cobre Cat 6 / Cat 6A (Capa 1).
* **Desencapsulamiento (Receptor, abajo → arriba):** La NIC recibe bits, verifica el **FCS (CRC-32)** y la MAC destino → retira cabecera Ethernet y revisa `EtherType` → Capa 3 verifica la IP destino y `Protocol` → entrega a ICMP o TCP/UDP → aplicación.
