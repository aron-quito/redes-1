# Fase 2: Diseño Lógico de la Red y Esquema de Direccionamiento IPv4 (VLSM)

> **Proyecto:** Implementación, Simulación y Validación Lógica de la Red LAN — Policlínico de Especialidades Médicas *"Salud & Vida"* S.A.C.  
> **Curso:** Redes I — Unidad II (`26-II ESIS REDES I-A F2`)  
> **Cobertura en la Memoria Técnica U2:** Secciones 7 (*Diseño lógico*), 9 (*Dominios de red*), 10 (*Capa de red*) y 11 (*Tabla de direccionamiento*)  
> **Referencia física base:** Memoria Técnica Unidad I y Plano Final Consolidado de la Etapa 4 (`plano_red_preview.png`, Rack 42U en MDF Ala Sur)

---

## 1. Continuidad Físico (U1) ↔ Lógico (U2) y Modificación Justificada

Para garantizar la coherencia estricta entre la infraestructura física diseñada en la Unidad I y el diseño lógico de la Unidad II, se mantiene intacta la organización, los **48 puntos activos** (más 8 reservas físicas = 56 puertos totales), el gabinete Rack 42U del MDF, el cableado UTP Cat 6 LSZH / F-UTP Cat 6A blindado y los 3 switches del rack.

### Modificación justificada respecto a la Unidad I
* **Incorporación de Router de Capa 3 (`R1-POLICLINICO`):** En la Unidad I el diseño se centró en infraestructura física y conmutación de Capa 2 (`SW-ACC-01`, `SW-ACC-02` y `SW-CORE`). Para cumplir los requerimientos lógicos de la Unidad II —segmentación por áreas funcionales mediante subneteo IPv4, delimitación de dominios de broadcast, puerta de enlace predeterminada y enrutamiento inter-área— se incorpora un **Router Cisco 2911 (o ISR 4321)** en el espacio de reserva del Rack 42U (`U40`, libre en el diseño de U1), conectado por enlace troncal Gigabit Ethernet al `SW-CORE` (U29) bajo arquitectura **Router-on-a-Stick (IEEE 802.1Q)**.
* **Correspondencia física 1:1 de Patch Panels ↔ Switches en el Rack 42U:**
  * `PP01` (U39, 24p UTP Cat 6) → **`SW-ACC-01` (U37):** 24 enlaces activos (100% ocupación activa; Ala Norte y accesos).
  * `PP02` (U35, 24p UTP Cat 6) → **`SW-ACC-02` (U33):** 15 enlaces activos (Ala Sur, Administración y APs) + 8 reservas físicas + 1 puerto libre.
  * `PP03` (U31, 24p F/UTP Cat 6A Blindado) → **`SW-CORE` (U29):** 9 enlaces críticos Cat 6A (3 Rayos X DICOM + 3 Laboratorio Clínico + 3 Servidores MDF: `SRV-HCE`, `SRV-PACS`, `SRV-NAS`), ubicados físicamente justo encima del `SW-CORE` en el rack, además de los uplinks troncales hacia `SW-ACC-01`, `SW-ACC-02` y `R1-POLICLINICO`.
  * **Total verificado de enlaces de acceso:** $24 + 15 + 9 = \mathbf{48\text{ puertos de acceso activos}}$ (**44 dispositivos finales cableados + 4 Access Points Wi-Fi 6 intermediarios**, exactamente igual a la matriz de requerimientos de la Unidad I). Al sumar **4 clientes inalámbricos representativos** asociados a los APs, la topología lógica modela **48 dispositivos finales + 8 dispositivos intermediarios (1 Router + 3 Switches + 4 APs) = 56 nodos**.
  * **Saneamiento de etiquetas TIA-606 y modelado en simulador:** (a) Se corrigieron los códigos TIA-606 duplicados entre Recepción (`PP01-01/02`: `ADM-D1/D2`) y Administración General (`PP02-07/08`, renombrados a `GER-D1..D3`, `DIR-D4`, `GER-PRN`, `GER-VOIP`, `GER-AP04`); (b) Debido a que el modelo Cisco `2960-24TT` en Packet Tracer dispone de 2 puertos Gigabit (`Gi0/1–Gi0/2`), el tercer enlace troncal de `SW-CORE` hacia `SW-ACC-02` se modela en `Fa0/24 ↔ Gi0/1` (en la planta física U1 ambos uplinks corresponden a SFP+ 10G).

---

## 2. Diagrama Lógico de la Red

```mermaid
flowchart TB
    R1["R1-POLICLINICO (Cisco 2911 / ISR 4321)<br/>Capa 3 — Router-on-a-Stick (Gi0/0)<br/>Gateways: .1 | .65 | .97 | .129 | .145 | .161"]

    SWC["SW-CORE (U29 — 24p GbE + 4 SFP+ 10G)<br/>SVI VLAN 99: 192.168.10.162/29"]
    SW1["SW-ACC-01 (U37 — 24p PoE+ + 4 SFP+ 10G)<br/>SVI VLAN 99: 192.168.10.163/29"]
    SW2["SW-ACC-02 (U33 — 24p PoE+ + 4 SFP+ 10G)<br/>SVI VLAN 99: 192.168.10.164/29"]

    R1 <== "Trunk 802.1Q (Gi0/0 ↔ Gi0/1)<br/>VLANs 10, 20, 30, 40, 50, 99" ==> SWC
    SWC <== "Trunk 802.1Q (10G DAC / Gi0/2 ↔ Gi0/1)" ==> SW1
    SWC <== "Trunk 802.1Q (10G DAC / Gi0/3 ↔ Gi0/1)" ==> SW2

    subgraph CORE_GRP["Conectados directo a SW-CORE vía PP03 (9 enlaces F/UTP Cat 6A)"]
        direction LR
        V40["VLAN 40 — Diagnóstico Crítico<br/>192.168.10.128/28<br/>Rayos X (2 DICOM, 1 Prn)<br/>Laboratorio (2 PCs, 1 Analizador)"]
        V50["VLAN 50 — Servidores MDF<br/>192.168.10.144/28<br/>SRV-HCE (.146)<br/>SRV-PACS (.147)<br/>SRV-NAS (.148)"]
    end

    subgraph ACC1_GRP["Conectados a SW-ACC-01 vía PP01 (24 enlaces UTP Cat 6)"]
        direction TB
        A1_V10["VLAN 10 — Área Médica (13 nodos)<br/>192.168.10.0/26<br/>Triaje (2 PCs, 1 VoIP)<br/>Consultorios 01–05 (5 PCs, 5 VoIP)"]
        A1_V20["VLAN 20 — Admisión/Farmacia/TV (10 nodos)<br/>192.168.10.64/27<br/>Recepción/Caja (3 PCs, 1 Prn, 2 VoIP)<br/>Farmacia (2 PCs, 1 Prn) + Smart TV Espera"]
        A1_V30["VLAN 30 — WLAN Pacientes (1 AP + clientes)<br/>192.168.10.96/27<br/>AP-01 Sala de Espera (PoE+)"]
    end

    subgraph ACC2_GRP["Conectados a SW-ACC-02 vía PP02 (15 enlaces UTP Cat 6)"]
        direction TB
        A2_V10["VLAN 10 — Área Médica (8 nodos)<br/>192.168.10.0/26<br/>Consultorios 06–08 (3 PCs, 3 VoIP)<br/>AP-02 Pasillo Oeste + AP-03 Pasillo Este"]
        A2_V20["VLAN 20 — Administración (7 nodos)<br/>192.168.10.64/27<br/>Administración/Dir. (4 PCs, 1 Prn, 1 VoIP)<br/>AP-04 Corporativo"]
    end

    SWC --- V40
    SWC --- V50
    SW1 --- A1_V10
    SW1 --- A1_V20
    SW1 --- A1_V30
    SW2 --- A2_V10
    SW2 --- A2_V20
```

### Justificación de la Distribución y Capacidad de los Switches
1. **`SW-ACC-01` (24p PoE+ + uplinks 10G):** Concentra los 24 puestos del `PP01` (Ala Norte y accesos), entregando alimentación PoE+ a 8 teléfonos IP y al `AP-01` (Sala de Espera). Su enlace troncal al `SW-CORE` agrega el tráfico de las VLANs 10, 20 y 30.
2. **`SW-ACC-02` (24p PoE+ + uplinks 10G):** Concentra los 15 puestos activos del `PP02` (Consultorios 06–08, Administración y 3 APs PoE+: `AP-02`, `AP-03`, `AP-04`), dejando **9 puertos libres** para las 8 reservas físicas proyectadas en U1 sin saturar el presupuesto de energía PoE+ (370 W).
3. **`SW-CORE` (24p GbE + 4 SFP+ 10G):** Actúa como núcleo de agregación de alta velocidad. Al conectar directamente los 6 puntos blindados F/UTP Cat 6A de Rayos X y Laboratorio junto con los 3 servidores del MDF (`SRV-HCE`, `SRV-PACS`, `SRV-NAS`), minimiza los saltos físicos para transferencias pesadas de imágenes DICOM (50–300 MB) y evita congestionar los switches de acceso.
4. **`R1-POLICLINICO` (Router Capa 3):** Permite el **enrutamiento inter-VLAN** entre todas las áreas clínicas y administrativas (garantizando, por ejemplo, que Laboratorio consulte registros de Triaje y que cualquier consultorio acceda a los servidores HCE/PACS) mientras mantiene cada área en su propio dominio de broadcast.

---

## 3. Análisis de Dominios de Colisión y Dominios de Broadcast

| Tipo de Dominio | Cantidad en *"Salud & Vida"* | Fundamento Técnico Aplicado al Proyecto |
|:---|:---:|:---|
| **Dominios de Colisión (red cableada)** | **51 dominios** independientes | Cada puerto activo de un switch Layer 2 en modo **Full-Duplex** (IEEE 802.3ab) conforma un dominio de colisión independiente (enlace punto a punto sin colisiones). Conteo: **44** enlaces hacia dispositivos finales cableados + **4** enlaces cableados hacia los Access Points + **2** uplinks troncales (`SW-CORE` ↔ `SW-ACC-01` y `SW-ACC-02`) + **1** enlace troncal (`SW-CORE` ↔ `R1`) = **51 dominios de colisión cableados**. |
| **Dominios de Colisión / Contención (WLAN)** | **4 celdas WLAN** (`AP-01` a `AP-04`) | Cada Access Point comparte el medio radioeléctrico (half-duplex) entre sus clientes asociados, gestionando el acceso al medio mediante **CSMA/CA** (IEEE 802.11ax). |
| **Dominios de Broadcast** | **6 dominios** independientes | Los switches **no** segmentan dominios de broadcast por sí solos (inundan `FF:FF:FF:FF:FF:FF` dentro de la misma VLAN). Al segmentar en **6 VLANs** delimitadas por las **6 subinterfaces de Capa 3** del Router `R1` (`Gi0/0.10`, `.20`, `.30`, `.40`, `.50`, `.99`), se confina el tráfico broadcast (como solicitudes ARP) exclusivamente a su subred funcional. |

---

## 4. Esquema de Direccionamiento IPv4 y Memoria de Cálculo VLSM

* **Bloque privado asignado:** **`192.168.10.0/24`** (Clase C privada RFC 1918 — 256 direcciones totales: `.0` a `.255`).
* **Método:** **VLSM (Variable Length Subnet Mask)** ordenado de mayor a menor demanda de hosts por área funcional, considerando los 48 dispositivos activos actuales, puertas de enlace, clientes inalámbricos y holgura de crecimiento.
* **Política de asignación:** **IPv4 estática** en todos los equipos cableados, servidores, APs y dispositivos inalámbricos de prueba, facilitando auditoría, pruebas ICMP/ARP y trazabilidad en Cisco Packet Tracer.

### Tabla Resumen de Subredes (VLSM sobre `192.168.10.0/24`)

| VLAN | Área / Función del Policlínico | Activos Cableados | Demanda Proyectada | Prefijo / Máscara | Dirección de Red | Puerta de Enlace (`R1`) | Rango de Hosts Utilizables | Dirección de Broadcast | Hosts Útiles |
|:---:|:---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| **10** | **Área Médica** (Consultorios 01–08, Triaje, `AP-02`, `AP-03`) | 21 | ~35 | `/26`<br/>`255.255.255.192` | `192.168.10.0` | `192.168.10.1` | `.1` – `.62` | `192.168.10.63` | **62** |
| **20** | **Administración, Recepción, Caja, Farmacia y Turnero** | 17 | ~24 | `/27`<br/>`255.255.255.224` | `192.168.10.64` | `192.168.10.65` | `.65` – `.94` | `192.168.10.95` | **30** |
| **30** | **WLAN Pacientes / Sala de Espera** (`AP-01` + móviles) | 1 | ~28 | `/27`<br/>`255.255.255.224` | `192.168.10.96` | `192.168.10.97` | `.97` – `.126` | `192.168.10.127` | **30** |
| **40** | **Diagnóstico Crítico** (Rayos X DICOM y Laboratorio) | 6 | ~10 | `/28`<br/>`255.255.255.240` | `192.168.10.128` | `192.168.10.129` | `.129` – `.142` | `192.168.10.143` | **14** |
| **50** | **Servidores de Misión Crítica (MDF)** (HCE, PACS, NAS) | 3 | ~8 | `/28`<br/>`255.255.255.240` | `192.168.10.144` | `192.168.10.145` | `.145` – `.158` | `192.168.10.159` | **14** |
| **99** | **Gestión de Infraestructura** (SVIs de Switches) | — | 4 | `/29`<br/>`255.255.255.248` | `192.168.10.160` | `192.168.10.161` | `.161` – `.166` | `192.168.10.167` | **6** |
| — | *Espacio libre reservado para expansión futura* | — | — | — | `192.168.10.168` – `.255` | — | — | — | *(88 IPs)* |

### Verificación Matemática VLSM
* **VLAN 10 (`/26`):** $2^{32-26} - 2 = 2^6 - 2 = 62$ hosts útiles. Salto de subred = $64$. Bloque: `.0` a `.63`.
* **VLAN 20 (`/27`):** $2^{32-27} - 2 = 2^5 - 2 = 30$ hosts útiles. Salto de subred = $32$. Bloque: `.64` a `.95`.
* **VLAN 30 (`/27`):** $2^{32-27} - 2 = 2^5 - 2 = 30$ hosts útiles. Salto de subred = $32$. Bloque: `.96` a `.127`.
* **VLAN 40 (`/28`):** $2^{32-28} - 2 = 2^4 - 2 = 14$ hosts útiles. Salto de subred = $16$. Bloque: `.128` a `.143`.
* **VLAN 50 (`/28`):** $2^{32-28} - 2 = 2^4 - 2 = 14$ hosts útiles. Salto de subred = $16$. Bloque: `.144` a `.159`.
* **VLAN 99 (`/29`):** $2^{32-29} - 2 = 2^3 - 2 = 6$ hosts útiles. Salto de subred = $8$. Bloque: `.160` a `.167`.
* **Eficiencia:** Se utilizan **168 direcciones** (65.6% del bloque `/24`) con **0 solapamientos** y **88 direcciones libres** para crecimiento del policlínico.

---

## 5. Tabla Maestra de Direccionamiento IPv4 (Completa)

### 5.1. Dispositivos Intermediarios (Router y Switches — MDF Rack 42U)

| Dispositivo | Modelo Packet Tracer | Interfaz | Función / VLAN | Dirección IPv4 | Máscara de Subred | Puerta de Enlace |
|:---|:---|:---|:---|:---:|:---:|:---:|
| **`R1-POLICLINICO`** | Router 2911 | `Gi0/0.10` | Gateway VLAN 10 (Área Médica) | `192.168.10.1` | `255.255.255.192` | N/A |
| **`R1-POLICLINICO`** | Router 2911 | `Gi0/0.20` | Gateway VLAN 20 (Adm./Admisión/Farm.) | `192.168.10.65` | `255.255.255.224` | N/A |
| **`R1-POLICLINICO`** | Router 2911 | `Gi0/0.30` | Gateway VLAN 30 (WLAN Pacientes) | `192.168.10.97` | `255.255.255.224` | N/A |
| **`R1-POLICLINICO`** | Router 2911 | `Gi0/0.40` | Gateway VLAN 40 (Rayos X / Lab.) | `192.168.10.129` | `255.255.255.240` | N/A |
| **`R1-POLICLINICO`** | Router 2911 | `Gi0/0.50` | Gateway VLAN 50 (Servidores MDF) | `192.168.10.145` | `255.255.255.240` | N/A |
| **`R1-POLICLINICO`** | Router 2911 | `Gi0/0.99` | Gateway VLAN 99 (Gestión) | `192.168.10.161` | `255.255.255.248` | N/A |
| **`SW-CORE`** | Switch 2960 / 3560 | `VLAN 99` (SVI) | Administración del núcleo | `192.168.10.162` | `255.255.255.248` | `192.168.10.161` |
| **`SW-ACC-01`** | Switch 2960-24TT | `VLAN 99` (SVI) | Administración Switch Acceso 01 | `192.168.10.163` | `255.255.255.248` | `192.168.10.161` |
| **`SW-ACC-02`** | Switch 2960-24TT | `VLAN 99` (SVI) | Administración Switch Acceso 02 | `192.168.10.164` | `255.255.255.248` | `192.168.10.161` |

> **Nota sobre enlaces troncales entre equipos del MDF:**
> * `R1-POLICLINICO (Gi0/0)` ↔ `SW-CORE (Gi0/1)`: Trunk 802.1Q (todas las VLANs).
> * `SW-CORE (Gi0/2)` ↔ `SW-ACC-01 (Gi0/1)`: Trunk 802.1Q (VLANs 10, 20, 30, 99).
> * `SW-CORE (Fa0/24 o Gi0/3)` ↔ `SW-ACC-02 (Gi0/1)`: Trunk 802.1Q (VLANs 10, 20, 99). *(Si se usa Switch 2960-24TT que tiene 2 puertos Gigabit `Gi0/1–Gi0/2`, el tercer enlace troncal de `SW-CORE` hacia `SW-ACC-02` puede ir por `Fa0/24`, o usar `Switch 3560-24PS` en el Core con puertos Gigabit/SFP).*

---

### 5.2. Los 48 Enlaces de Acceso Activos (44 Dispositivos Finales Cableados + 4 APs Intermediarios) y 4 Clientes WLAN — Trazabilidad Completa con U1

#### A. VLAN 10 — Área Médica (`192.168.10.0/26` | Máscara `255.255.255.192` | Gateway `192.168.10.1`) — 21 enlaces activos

| # | Hostname | Ambiente | Dispositivo (Equiv. PT) | Patch Panel (U1) | Switch / Puerto | Dirección IPv4 |
|:-:|:---|:---|:---|:---:|:---:|:---:|
| 1 | `PC-TRI-01` | Triaje y Tópico | PC de Registro 01 (`PC-PT`) | `PP01-09` | `SW-ACC-01` Fa0/9 | `192.168.10.10` |
| 2 | `PC-TRI-02` | Triaje y Tópico | PC de Registro 02 (`PC-PT`) | `PP01-10` | `SW-ACC-01` Fa0/10 | `192.168.10.11` |
| 3 | `VOIP-TRI-01` | Triaje y Tópico | Teléfono IP (`IP-Phone`/`PC-PT`) | `PP01-11` | `SW-ACC-01` Fa0/11 | `192.168.10.12` |
| 4 | `PC-C01-01` | Consultorio 01 (Med. Gral.) | PC Médica 01 (`PC-PT`) | `PP01-15` | `SW-ACC-01` Fa0/15 | `192.168.10.13` |
| 5 | `VOIP-C01-01` | Consultorio 01 (Med. Gral.) | Teléfono IP C01 (`IP-Phone`/`PC-PT`) | `PP01-16` | `SW-ACC-01` Fa0/16 | `192.168.10.14` |
| 6 | `PC-C02-01` | Consultorio 02 (Pediatría) | PC Médica 02 (`PC-PT`) | `PP01-17` | `SW-ACC-01` Fa0/17 | `192.168.10.15` |
| 7 | `VOIP-C02-01` | Consultorio 02 (Pediatría) | Teléfono IP C02 (`IP-Phone`/`PC-PT`) | `PP01-18` | `SW-ACC-01` Fa0/18 | `192.168.10.16` |
| 8 | `PC-C03-01` | Consultorio 03 (Ginecología) | PC Médica 03 (`PC-PT`) | `PP01-19` | `SW-ACC-01` Fa0/19 | `192.168.10.17` |
| 9 | `VOIP-C03-01` | Consultorio 03 (Ginecología) | Teléfono IP C03 (`IP-Phone`/`PC-PT`) | `PP01-20` | `SW-ACC-01` Fa0/20 | `192.168.10.18` |
| 10 | `PC-C04-01` | Consultorio 04 (Cardiología) | PC Médica 04 (`PC-PT`) | `PP01-21` | `SW-ACC-01` Fa0/21 | `192.168.10.19` |
| 11 | `VOIP-C04-01` | Consultorio 04 (Cardiología) | Teléfono IP C04 (`IP-Phone`/`PC-PT`) | `PP01-22` | `SW-ACC-01` Fa0/22 | `192.168.10.20` |
| 12 | `PC-C05-01` | Consultorio 05 (Traumatol.) | PC Médica 05 (`PC-PT`) | `PP01-23` | `SW-ACC-01` Fa0/23 | `192.168.10.21` |
| 13 | `VOIP-C05-01` | Consultorio 05 (Traumatol.) | Teléfono IP C05 (`IP-Phone`/`PC-PT`) | `PP01-24` | `SW-ACC-01` Fa0/24 | `192.168.10.22` |
| 14 | `PC-C06-01` | Consultorio 06 (Oftalmol.) | PC Médica 06 (`PC-PT`) | `PP02-01` | `SW-ACC-02` Fa0/1 | `192.168.10.23` |
| 15 | `VOIP-C06-01` | Consultorio 06 (Oftalmol.) | Teléfono IP C06 (`IP-Phone`/`PC-PT`) | `PP02-02` | `SW-ACC-02` Fa0/2 | `192.168.10.24` |
| 16 | `PC-C07-01` | Consultorio 07 (Odontología) | PC Médica 07 (`PC-PT`) | `PP02-03` | `SW-ACC-02` Fa0/3 | `192.168.10.25` |
| 17 | `VOIP-C07-01` | Consultorio 07 (Odontología) | Teléfono IP C07 (`IP-Phone`/`PC-PT`) | `PP02-04` | `SW-ACC-02` Fa0/4 | `192.168.10.26` |
| 18 | `PC-C08-01` | Consultorio 08 (Psicología) | PC Médica 08 (`PC-PT`) | `PP02-05` | `SW-ACC-02` Fa0/5 | `192.168.10.27` |
| 19 | `VOIP-C08-01` | Consultorio 08 (Psicología) | Teléfono IP C08 (`IP-Phone`/`PC-PT`) | `PP02-06` | `SW-ACC-02` Fa0/6 | `192.168.10.28` |
| 20 | `AP-02` | Pasillo Central Oeste | AP Wi-Fi 6 Médico (`AccessPoint-PT`) | `PP02-14` | `SW-ACC-02` Fa0/14 | *(Puente L2 — SSID `Salud_Clinica`)* |
| 21 | `AP-03` | Pasillo Central Este | AP Wi-Fi 6 Médico (`AccessPoint-PT`) | `PP02-15` | `SW-ACC-02` Fa0/15 | *(Puente L2 — SSID `Salud_Clinica`)* |

*(Clientes inalámbricos de prueba opcionales asociados a `AP-02`/`AP-03`: `TAB-MED-01` = `192.168.10.40/26`, `LAP-MED-02` = `192.168.10.41/26`.)*

---

#### B. VLAN 20 — Administración, Recepción, Caja, Farmacia y Turnero (`192.168.10.64/27` | Máscara `255.255.255.224` | Gateway `192.168.10.65`) — 17 enlaces activos

| # | Hostname | Ambiente | Dispositivo (Equiv. PT) | Patch Panel (U1) | Switch / Puerto | Dirección IPv4 |
|:-:|:---|:---|:---|:---:|:---:|:---:|
| 22 | `PC-ADM-01` | Recepción y Admisión | PC de Admisión 01 (`PC-PT`) | `PP01-01` | `SW-ACC-01` Fa0/1 | `192.168.10.66` |
| 23 | `PC-ADM-02` | Recepción y Admisión | PC de Admisión 02 (`PC-PT`) | `PP01-02` | `SW-ACC-01` Fa0/2 | `192.168.10.67` |
| 24 | `PC-CAJ-01` | Caja Central | PC de Caja 01 (`PC-PT`) | `PP01-03` | `SW-ACC-01` Fa0/3 | `192.168.10.68` |
| 25 | `PRN-REC-01` | Admisión / Caja | Impresora Láser (`Printer-PT`) | `PP01-04` | `SW-ACC-01` Fa0/4 | `192.168.10.69` |
| 26 | `VOIP-ADM-01` | Recepción | Teléfono IP 01 (`IP-Phone`/`PC-PT`) | `PP01-05` | `SW-ACC-01` Fa0/5 | `192.168.10.70` |
| 27 | `VOIP-CAJ-02` | Caja Central | Teléfono IP 02 (`IP-Phone`/`PC-PT`) | `PP01-06` | `SW-ACC-01` Fa0/6 | `192.168.10.71` |
| 28 | `TV-ESP-01` | Sala de Espera General | Smart TV Turnos (`PC-PT` etiq.) | `PP01-07` | `SW-ACC-01` Fa0/7 | `192.168.10.72` |
| 29 | `PC-FAR-01` | Farmacia Asistencial | Terminal de Venta 01 (`PC-PT`) | `PP01-12` | `SW-ACC-01` Fa0/12 | `192.168.10.73` |
| 30 | `PC-FAR-02` | Farmacia Asistencial | Terminal de Venta 02 (`PC-PT`) | `PP01-13` | `SW-ACC-01` Fa0/13 | `192.168.10.74` |
| 31 | `PRN-FAR-01` | Farmacia Asistencial | Impresora Térmica (`Printer-PT`) | `PP01-14` | `SW-ACC-01` Fa0/14 | `192.168.10.75` |
| 32 | `PC-GER-01` | Administración General | Puesto Admin. 01 (`PC-PT`) | `PP02-07` | `SW-ACC-02` Fa0/7 | `192.168.10.76` |
| 33 | `PC-GER-02` | Administración General | Puesto Admin. 02 (`PC-PT`) | `PP02-08` | `SW-ACC-02` Fa0/8 | `192.168.10.77` |
| 34 | `PC-GER-03` | Administración General | Puesto Admin. 03 (`PC-PT`) | `PP02-09` | `SW-ACC-02` Fa0/9 | `192.168.10.78` |
| 35 | `PC-DIR-04` | Dirección Médica | Puesto Dirección 04 (`PC-PT`) | `PP02-10` | `SW-ACC-02` Fa0/10 | `192.168.10.79` |
| 36 | `PRN-GER-01` | Administración General | Multifuncional Red (`Printer-PT`) | `PP02-11` | `SW-ACC-02` Fa0/11 | `192.168.10.80` |
| 37 | `VOIP-GER-01` | Administración General | Teléfono IP Jefatura (`IP-Phone`/`PC-PT`) | `PP02-12` | `SW-ACC-02` Fa0/12 | `192.168.10.81` |
| 38 | `AP-04` | Administración (Sector E) | AP Wi-Fi 6 Admin (`AccessPoint-PT`) | `PP02-13` | `SW-ACC-02` Fa0/13 | *(Puente L2 — SSID `Salud_Admin`)* |

*(Cliente inalámbrico de prueba opcional asociado a `AP-04`: `LAP-ADM-01` = `192.168.10.85/27`.)*

---

#### C. VLAN 30 — WLAN Pública de Pacientes (`192.168.10.96/27` | Máscara `255.255.255.224` | Gateway `192.168.10.97`) — 1 enlace AP + clientes inalámbricos

| # | Hostname | Ambiente | Dispositivo (Equiv. PT) | Patch Panel (U1) | Switch / Puerto | Dirección IPv4 |
|:-:|:---|:---|:---|:---:|:---:|:---:|
| 39 | `AP-01` | Sala de Espera General | AP Wi-Fi 6 Público (`AccessPoint-PT`) | `PP01-08` | `SW-ACC-01` Fa0/8 | *(Puente L2 — SSID `Salud_Pacientes`)* |
| *W1* | `MOB-PAC-01` | Sala de Espera (Wi-Fi) | Smartphone Paciente 01 (`Smartphone-PT`) | Inalámbrico | Asociado a `AP-01` | `192.168.10.100` |
| *W2* | `MOB-PAC-02` | Sala de Espera (Wi-Fi) | Laptop Paciente 02 (`Laptop-PT`) | Inalámbrico | Asociado a `AP-01` | `192.168.10.101` |

---

#### D. VLAN 40 — Diagnóstico Crítico: Rayos X y Laboratorio (`192.168.10.128/28` | Máscara `255.255.255.240` | Gateway `192.168.10.129`) — 6 enlaces F/UTP Cat 6A

| # | Hostname | Ambiente | Dispositivo (Equiv. PT) | Patch Panel (U1) | Switch / Puerto | Dirección IPv4 |
|:-:|:---|:---|:---|:---:|:---:|:---:|
| 40 | `PC-RX-01` | Rayos X y Ecografía | Estación DICOM 01 (`PC-PT`) | `PP03-01` | `SW-CORE` Fa0/1 | `192.168.10.130` |
| 41 | `PC-RX-02` | Rayos X y Ecografía | Estación DICOM 02 (`PC-PT`) | `PP03-02` | `SW-CORE` Fa0/2 | `192.168.10.131` |
| 42 | `PRN-RX-01` | Rayos X y Ecografía | Impresora Radiológica (`Printer-PT`) | `PP03-03` | `SW-CORE` Fa0/3 | `192.168.10.132` |
| 43 | `PC-LAB-01` | Laboratorio Clínico | Estación Analista 01 (`PC-PT`) | `PP03-04` | `SW-CORE` Fa0/4 | `192.168.10.133` |
| 44 | `PC-LAB-02` | Laboratorio Clínico | Estación Analista 02 (`PC-PT`) | `PP03-05` | `SW-CORE` Fa0/5 | `192.168.10.134` |
| 45 | `ANA-LAB-01` | Laboratorio Clínico | Analizador Bioquímico (`PC-PT` etiq.) | `PP03-06` | `SW-CORE` Fa0/6 | `192.168.10.135` |

---

#### E. VLAN 50 — Servidores de Misión Crítica MDF (`192.168.10.144/28` | Máscara `255.255.255.240` | Gateway `192.168.10.145`) — 3 enlaces F/UTP Cat 6A

| # | Hostname | Ambiente | Dispositivo (Equiv. PT) | Patch Panel (U1) | Switch / Puerto | Dirección IPv4 |
|:-:|:---|:---|:---|:---:|:---:|:---:|
| 46 | `SRV-HCE` | Rack MDF (U25–U26) | Servidor Historias Clínicas (`Server-PT`) | `PP03-07` | `SW-CORE` Fa0/7 | `192.168.10.146` |
| 47 | `SRV-PACS` | Rack MDF (U23–U24) | Servidor Imágenes DICOM (`Server-PT`) | `PP03-08` | `SW-CORE` Fa0/8 | `192.168.10.147` |
| 48 | `SRV-NAS` | Rack MDF (U21–U22) | Almacenamiento NAS Backup (`Server-PT`) | `PP03-09` | `SW-CORE` Fa0/9 | `192.168.10.148` |

---

## 6. Scripts Base de Configuración CLI (Listos para Cisco Packet Tracer — Fase 3)

### 6.1. `R1-POLICLINICO` (Router 2911 — Router-on-a-Stick)
```cisco
enable
configure terminal
hostname R1-POLICLINICO
no ip domain-lookup

interface GigabitEthernet0/0
 description TRUNK_8021Q_A_SW-CORE_GI0/1
 no shutdown
 exit

interface GigabitEthernet0/0.10
 description GW_VLAN10_AREA_MEDICA
 encapsulation dot1Q 10
 ip address 192.168.10.1 255.255.255.192
 exit

interface GigabitEthernet0/0.20
 description GW_VLAN20_ADMIN_RECEPCION_FARMACIA
 encapsulation dot1Q 20
 ip address 192.168.10.65 255.255.255.224
 exit

interface GigabitEthernet0/0.30
 description GW_VLAN30_WLAN_PACIENTES
 encapsulation dot1Q 30
 ip address 192.168.10.97 255.255.255.224
 exit

interface GigabitEthernet0/0.40
 description GW_VLAN40_RAYOSX_LABORATORIO
 encapsulation dot1Q 40
 ip address 192.168.10.129 255.255.255.240
 exit

interface GigabitEthernet0/0.50
 description GW_VLAN50_SERVIDORES_MDF
 encapsulation dot1Q 50
 ip address 192.168.10.145 255.255.255.240
 exit

interface GigabitEthernet0/0.99
 description GW_VLAN99_GESTION_MDF
 encapsulation dot1Q 99
 ip address 192.168.10.161 255.255.255.248
 exit

end
write memory
```

### 6.2. `SW-CORE` (Switch Core — Rack U29)
```cisco
enable
configure terminal
hostname SW-CORE
no ip domain-lookup

vlan 10
 name AREA_MEDICA
vlan 20
 name ADMIN_RECEPCION_FARMACIA
vlan 30
 name WLAN_PACIENTES
vlan 40
 name DIAGNOSTICO_CRITICO
vlan 50
 name SERVIDORES_MDF
vlan 99
 name GESTION
exit

interface vlan 99
 description SVI_GESTION_SW-CORE
 ip address 192.168.10.162 255.255.255.248
 no shutdown
exit
ip default-gateway 192.168.10.161

! Enlaces Troncales podados por VLAN (R1, SW-ACC-01, SW-ACC-02)
interface GigabitEthernet0/1
 description TRUNK_A_R1-POLICLINICO_GI0/0
 switchport mode trunk
 switchport trunk allowed vlan 10,20,30,40,50,99
exit
interface GigabitEthernet0/2
 description TRUNK_A_SW-ACC-01_GI0/1
 switchport mode trunk
 switchport trunk allowed vlan 10,20,30,99
exit
interface FastEthernet0/24
 description TRUNK_A_SW-ACC-02_GI0/1
 switchport mode trunk
 switchport trunk allowed vlan 10,20,99
exit

! Puertos Acceso PP03: Rayos X y Laboratorio (VLAN 40)
interface range FastEthernet0/1 - 6
 switchport mode access
 switchport access vlan 40
 spanning-tree portfast
exit
interface FastEthernet0/1
 description R1-PP3-P01_PC-RX-01_DICOM1
interface FastEthernet0/2
 description R1-PP3-P02_PC-RX-02_DICOM2
interface FastEthernet0/3
 description R1-PP3-P03_PRN-RX-01
interface FastEthernet0/4
 description R1-PP3-P04_PC-LAB-01
interface FastEthernet0/5
 description R1-PP3-P05_PC-LAB-02
interface FastEthernet0/6
 description R1-PP3-P06_ANA-LAB-01
exit

! Puertos Acceso PP03: Servidores MDF (VLAN 50)
interface range FastEthernet0/7 - 9
 switchport mode access
 switchport access vlan 50
 spanning-tree portfast
exit
interface FastEthernet0/7
 description R1-PP3-P07_SRV-HCE
interface FastEthernet0/8
 description R1-PP3-P08_SRV-PACS
interface FastEthernet0/9
 description R1-PP3-P09_SRV-NAS
exit

! Seguridad L2: puertos libres de PP03 apagados administrativamente
interface range FastEthernet0/10 - 23
 description PUERTO_LIBRE_PP03
 shutdown
exit

end
write memory
```

### 6.3. `SW-ACC-01` (Switch Acceso 01 — Rack U37, PP01)
```cisco
enable
configure terminal
hostname SW-ACC-01
no ip domain-lookup

vlan 10
 name AREA_MEDICA
vlan 20
 name ADMIN_RECEPCION_FARMACIA
vlan 30
 name WLAN_PACIENTES
vlan 99
 name GESTION
exit

interface vlan 99
 description SVI_GESTION_SW-ACC-01
 ip address 192.168.10.163 255.255.255.248
 no shutdown
exit
ip default-gateway 192.168.10.161

interface GigabitEthernet0/1
 description TRUNK_A_SW-CORE_GI0/2
 switchport mode trunk
 switchport trunk allowed vlan 10,20,30,99
exit
interface GigabitEthernet0/2
 description UPLINK_RESERVA
 shutdown
exit

! Recepcion, Caja, TV Espera y Farmacia (VLAN 20)
interface range FastEthernet0/1 - 7
 switchport mode access
 switchport access vlan 20
 spanning-tree portfast
exit
interface range FastEthernet0/12 - 14
 switchport mode access
 switchport access vlan 20
 spanning-tree portfast
exit

! AP-01 Sala de Espera (VLAN 30)
interface FastEthernet0/8
 description R1-PP1-P08_AP-01_PACIENTES
 switchport mode access
 switchport access vlan 30
 spanning-tree portfast
exit

! Triaje y Consultorios 01 al 05 (VLAN 10)
interface range FastEthernet0/9 - 11
 switchport mode access
 switchport access vlan 10
 spanning-tree portfast
exit
interface range FastEthernet0/15 - 24
 switchport mode access
 switchport access vlan 10
 spanning-tree portfast
exit

end
write memory
```

### 6.4. `SW-ACC-02` (Switch Acceso 02 — Rack U33, PP02)
```cisco
enable
configure terminal
hostname SW-ACC-02
no ip domain-lookup

vlan 10
 name AREA_MEDICA
vlan 20
 name ADMIN_RECEPCION_FARMACIA
vlan 99
 name GESTION
exit

interface vlan 99
 description SVI_GESTION_SW-ACC-02
 ip address 192.168.10.164 255.255.255.248
 no shutdown
exit
ip default-gateway 192.168.10.161

interface GigabitEthernet0/1
 description TRUNK_A_SW-CORE_FA0/24
 switchport mode trunk
 switchport trunk allowed vlan 10,20,99
exit
interface GigabitEthernet0/2
 description UPLINK_RESERVA
 shutdown
exit

! Consultorios 06 al 08 y AP-02 / AP-03 Medicos (VLAN 10)
interface range FastEthernet0/1 - 6
 switchport mode access
 switchport access vlan 10
 spanning-tree portfast
exit
interface range FastEthernet0/14 - 15
 switchport mode access
 switchport access vlan 10
 spanning-tree portfast
exit

! Administracion, Direccion y AP-04 (VLAN 20)
interface range FastEthernet0/7 - 13
 switchport mode access
 switchport access vlan 20
 spanning-tree portfast
exit

! Seguridad L2: 8 reservas fisicas U1 + 1 puerto libre apagados
interface range FastEthernet0/16 - 24
 description RESERVA_FISICA_PP02_U1
 shutdown
exit

end
write memory
```
