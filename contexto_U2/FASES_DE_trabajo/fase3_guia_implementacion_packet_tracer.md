# Fase 3: Guía Paso a Paso para Construir la Topología en Cisco Packet Tracer (`.pkt`)

> **Dirigido a:** Cualquier integrante del grupo (no requiere haber leído el resto del proyecto para poder construir el archivo `.pkt` desde cero).  
> **Proyecto:** Red LAN del Policlínico de Especialidades Médicas *"Salud & Vida"* S.A.C. — Redes I (Unidad II).  
> **Archivo final a entregar:** `policlinico_salud_vida_u2.pkt`  
> **Tiempo estimado de armado:** 40 a 60 minutos siguiendo el orden exacto de esta guía.

---

## 0. Resumen Rápido (Si estás entrando en frío al proyecto)

Vamos a simular en **Cisco Packet Tracer** la red completa del Policlínico *"Salud & Vida"*:
* **8 dispositivos intermediarios:** **4 en el cuarto MDF** (1 Router `R1-POLICLINICO` + 3 Switches `SW-CORE`, `SW-ACC-01`, `SW-ACC-02`) + **4 Access Points inalámbricos** (`AP-01` a `AP-04`).
* **48 dispositivos finales activos:** **44 cableados** (37 `PC-PT` entre PCs médicas/administrativas, estaciones DICOM, analizador, Smart TV y 12 teléfonos VoIP; 4 `Printer-PT`; 3 `Server-PT`) + **4 inalámbricos representativos** (`MOB-PAC-01`, `MOB-PAC-02`, `TAB-MED-01`, `LAP-ADM-01`). En los switches se ocupan exactamente **48 puertos de acceso activos** (44 finales cableados + 4 uplinks a APs = coherencia 100% con U1).
* **Red dividida en 6 VLANs / subredes IPv4 (VLSM)** dentro del bloque `192.168.10.0/24`, usando **IP estática** en todos los equipos. El router `R1-POLICLINICO` conecta todas las áreas entre sí (*Router-on-a-Stick*) para que, por ejemplo, Laboratorio pueda comunicarse con Triaje y todos accedan a los servidores HCE/PACS.

### Referencias Visuales de Cómo Debe Quedar en Cisco Packet Tracer

#### Vista general del lienzo (*Logical Workspace*)
![Vista general de la topología en Cisco Packet Tracer](img/pt_referencia_completa.png)

#### Zoom técnico: cables troncales y mapa de puertos exactos por switch
![Detalle de puertos y cableado del núcleo MDF](img/pt_detalle_mdf_puertos.png)

---

## Paso 1 — Preparar el Lienzo en Cisco Packet Tracer (Opcional, muy recomendado)

1. Abre **Cisco Packet Tracer** (versión 8.x o superior) y crea un archivo nuevo (`File → New`).
2. Activa la visualización de nombres de puertos para evitar errores al cablear:
   * Menú superior: **Options → Preferences → Interface** → marca la casilla **`Always Show Port Labels in Logical Workspace`**.
3. *(Opcional estético para la exposición)* Usa el icono **Draw Rectangle** (o atajo `Ctrl + R`) en la barra superior, elige *Fill Color* y dibuja los rectángulos de fondo suaves como en la primera imagen:
   * **Arriba centro (gris):** Cuarto MDF (`R1-POLICLINICO`, `SW-CORE`, `SW-ACC-01`, `SW-ACC-02`).
   * **Izquierda (bajo `SW-ACC-01`):** Verde (VLAN 20), Morado (VLAN 30), Azul (VLAN 10).
   * **Centro (bajo `SW-CORE`):** Rojo claro (VLAN 40), Celeste (VLAN 50).
   * **Derecha (bajo `SW-ACC-02`):** Azul (VLAN 10), Verde (VLAN 20).

---

## Paso 2 — Colocar Todos los Dispositivos en el Lienzo

En la esquina **inferior izquierda** de Packet Tracer selecciona cada categoría y arrastra exactamente los modelos indicados:

| Categoría (Abajo-Izq.) | Subcategoría | Modelo Exacto | Cantidad | Nombres (Display Name) |
|:---|:---|:---|:---:|:---|
| **Network Devices** | Routers | `2911` *(o `4321`)* | **1** | `R1-POLICLINICO` |
| **Network Devices** | Switches | `2960-24TT` | **3** | `SW-CORE`, `SW-ACC-01`, `SW-ACC-02` |
| **Network Devices** | Wireless Devices | `AP-PT` | **4** | `AP-01`, `AP-02`, `AP-03`, `AP-04` |
| **End Devices** | End Devices | `Server-PT` | **3** | `SRV-HCE`, `SRV-PACS`, `SRV-NAS` |
| **End Devices** | End Devices | `Printer-PT` | **4** | `PRN-REC-01`, `PRN-FAR-01`, `PRN-GER-01`, `PRN-RX-01` |
| **End Devices** | End Devices | `PC-PT` | **37** | Todas las PCs, Estaciones DICOM, Analizador Bioquímico, Smart TV y Teléfonos VoIP *(ver nota abajo)* |
| **End Devices** | End Devices | `Smartphone-PT` / `Laptop-PT` / `Tablet-PT` | **4** | `MOB-PAC-01`, `MOB-PAC-02`, `TAB-MED-01`, `LAP-ADM-01` |

> [!TIP]
> **Nota práctica sobre los 12 Teléfonos IP (`VOIP-...`), Smart TV y Analizador Bioquímico:**
> En Cisco Packet Tracer el objeto `IP-Phone` no permite asignar IP estática manualmente (exige configurar un servidor DHCP + Telephony-Service). Para evitar fallos y poder ejecutar `ping`, consultar tablas ARP y cumplir el requisito de **IP estática**, representa los 12 teléfonos VoIP, el `TV-ESP-01` y el `ANA-LAB-01` usando **`PC-PT`** (cambiando su etiqueta visible a `VOIP-C01-01`, `TV-ESP-01`, `ANA-LAB-01`, etc.). *(Si deseas diferenciarlos visualmente, puedes cambiar su icono en el botón `Customize Icon in Logical View` dentro de la pestaña `Physical` del equipo, o dejar `PC-PT` claramente etiquetado).*

**Cómo renombrar rápido:** Haz clic directamente sobre el texto debajo de cada icono (ej. `PC0`) y escribe el nombre exacto de la tabla del Paso 4.

---

## Paso 3 — Conectar el Núcleo MDF (Enlaces Troncales Exactos)

Ve a **Connections** (icono del rayo naranja abajo a la izquierda) y realiza **primero** estas 3 conexiones críticas respetando **el cable y el puerto exacto**:

| # | Desde (Equipo y Puerto) | Hasta (Equipo y Puerto) | Tipo de Cable en Packet Tracer |
|:-:|:---|:---|:---|
| **1** | `R1-POLICLINICO` → **`GigabitEthernet0/0`** | `SW-CORE` → **`GigabitEthernet0/1`** | **Copper Straight-Through** (línea negra continua) |
| **2** | `SW-CORE` → **`GigabitEthernet0/2`** | `SW-ACC-01` → **`GigabitEthernet0/1`** | **Copper Cross-Over** (línea negra punteada) |
| **3** | `SW-CORE` → **`FastEthernet0/24`** | `SW-ACC-02` → **`GigabitEthernet0/1`** | **Copper Cross-Over** (línea negra punteada) |

> **Importante:** No uses el rayo automático (*Automatically Choose Connection Type*) para estos 3 enlaces ni para los dispositivos finales, porque asignaría puertos al azar y rompería el script de VLANs del Paso 5. Elige siempre el puerto manualmente.

---

## Paso 4 — Conectar los 48 Enlaces de Acceso (44 Finales Cableados + 4 APs — Cable Cobre Directo)

Para **todos** los dispositivos finales (PCs, Servers, Printers y Access Points) usa siempre **Copper Straight-Through** (línea negra continua), conectando el puerto `FastEthernet0` (o `Port 0` en los `AP-PT`) del equipo final al puerto exacto del switch indicado abajo.

### 4.1. Equipos conectados a `SW-CORE` (9 cables — `Fa0/1` a `Fa0/9`)
| Puerto en `SW-CORE` | Dispositivo Destino | VLAN | IPv4 Estática | Máscara | Puerta de Enlace |
|:---:|:---|:---:|:---:|:---:|:---:|
| **`Fa0/1`** | `PC-RX-01` (DICOM 01) | 40 | `192.168.10.130` | `255.255.255.240` | `192.168.10.129` |
| **`Fa0/2`** | `PC-RX-02` (DICOM 02) | 40 | `192.168.10.131` | `255.255.255.240` | `192.168.10.129` |
| **`Fa0/3`** | `PRN-RX-01` (Impresora Placas) | 40 | `192.168.10.132` | `255.255.255.240` | `192.168.10.129` |
| **`Fa0/4`** | `PC-LAB-01` (Analista Lab 01) | 40 | `192.168.10.133` | `255.255.255.240` | `192.168.10.129` |
| **`Fa0/5`** | `PC-LAB-02` (Analista Lab 02) | 40 | `192.168.10.134` | `255.255.255.240` | `192.168.10.129` |
| **`Fa0/6`** | `ANA-LAB-01` (Analizador Bioq.) | 40 | `192.168.10.135` | `255.255.255.240` | `192.168.10.129` |
| **`Fa0/7`** | `SRV-HCE` (Servidor HCE) | 50 | `192.168.10.146` | `255.255.255.240` | `192.168.10.145` |
| **`Fa0/8`** | `SRV-PACS` (Servidor PACS) | 50 | `192.168.10.147` | `255.255.255.240` | `192.168.10.145` |
| **`Fa0/9`** | `SRV-NAS` (Servidor NAS) | 50 | `192.168.10.148` | `255.255.255.240` | `192.168.10.145` |

### 4.2. Equipos conectados a `SW-ACC-01` (24 cables — `Fa0/1` a `Fa0/24`)
| Puerto en `SW-ACC-01` | Dispositivo Destino | VLAN | IPv4 Estática | Máscara | Puerta de Enlace |
|:---:|:---|:---:|:---:|:---:|:---:|
| **`Fa0/1`** | `PC-ADM-01` (Recepción 01) | 20 | `192.168.10.66` | `255.255.255.224` | `192.168.10.65` |
| **`Fa0/2`** | `PC-ADM-02` (Recepción 02) | 20 | `192.168.10.67` | `255.255.255.224` | `192.168.10.65` |
| **`Fa0/3`** | `PC-CAJ-01` (Caja Central) | 20 | `192.168.10.68` | `255.255.255.224` | `192.168.10.65` |
| **`Fa0/4`** | `PRN-REC-01` (Impresora Rec.) | 20 | `192.168.10.69` | `255.255.255.224` | `192.168.10.65` |
| **`Fa0/5`** | `VOIP-ADM-01` (Tel. Recepción) | 20 | `192.168.10.70` | `255.255.255.224` | `192.168.10.65` |
| **`Fa0/6`** | `VOIP-CAJ-02` (Tel. Caja) | 20 | `192.168.10.71` | `255.255.255.224` | `192.168.10.65` |
| **`Fa0/7`** | `TV-ESP-01` (Smart TV Turnos) | 20 | `192.168.10.72` | `255.255.255.224` | `192.168.10.65` |
| **`Fa0/8`** | `AP-01` (Sala de Espera — `Port 0`) | 30 | *(Sin IP — Puente L2)* | — | — |
| **`Fa0/9`** | `PC-TRI-01` (Triaje 01) | 10 | `192.168.10.10` | `255.255.255.192` | `192.168.10.1` |
| **`Fa0/10`** | `PC-TRI-02` (Triaje 02) | 10 | `192.168.10.11` | `255.255.255.192` | `192.168.10.1` |
| **`Fa0/11`** | `VOIP-TRI-01` (Tel. Triaje) | 10 | `192.168.10.12` | `255.255.255.192` | `192.168.10.1` |
| **`Fa0/12`** | `PC-FAR-01` (Farmacia 01) | 20 | `192.168.10.73` | `255.255.255.224` | `192.168.10.65` |
| **`Fa0/13`** | `PC-FAR-02` (Farmacia 02) | 20 | `192.168.10.74` | `255.255.255.224` | `192.168.10.65` |
| **`Fa0/14`** | `PRN-FAR-01` (Tickets Farm.) | 20 | `192.168.10.75` | `255.255.255.224` | `192.168.10.65` |
| **`Fa0/15`** | `PC-C01-01` (Consultorio 01) | 10 | `192.168.10.13` | `255.255.255.192` | `192.168.10.1` |
| **`Fa0/16`** | `VOIP-C01-01` (Tel. C01) | 10 | `192.168.10.14` | `255.255.255.192` | `192.168.10.1` |
| **`Fa0/17`** | `PC-C02-01` (Consultorio 02) | 10 | `192.168.10.15` | `255.255.255.192` | `192.168.10.1` |
| **`Fa0/18`** | `VOIP-C02-01` (Tel. C02) | 10 | `192.168.10.16` | `255.255.255.192` | `192.168.10.1` |
| **`Fa0/19`** | `PC-C03-01` (Consultorio 03) | 10 | `192.168.10.17` | `255.255.255.192` | `192.168.10.1` |
| **`Fa0/20`** | `VOIP-C03-01` (Tel. C03) | 10 | `192.168.10.18` | `255.255.255.192` | `192.168.10.1` |
| **`Fa0/21`** | `PC-C04-01` (Consultorio 04) | 10 | `192.168.10.19` | `255.255.255.192` | `192.168.10.1` |
| **`Fa0/22`** | `VOIP-C04-01` (Tel. C04) | 10 | `192.168.10.20` | `255.255.255.192` | `192.168.10.1` |
| **`Fa0/23`** | `PC-C05-01` (Consultorio 05) | 10 | `192.168.10.21` | `255.255.255.192` | `192.168.10.1` |
| **`Fa0/24`** | `VOIP-C05-01` (Tel. C05) | 10 | `192.168.10.22` | `255.255.255.192` | `192.168.10.1` |

### 4.3. Equipos conectados a `SW-ACC-02` (15 cables — `Fa0/1` a `Fa0/15`)
| Puerto en `SW-ACC-02` | Dispositivo Destino | VLAN | IPv4 Estática | Máscara | Puerta de Enlace |
|:---:|:---|:---:|:---:|:---:|:---:|
| **`Fa0/1`** | `PC-C06-01` (Consultorio 06) | 10 | `192.168.10.23` | `255.255.255.192` | `192.168.10.1` |
| **`Fa0/2`** | `VOIP-C06-01` (Tel. C06) | 10 | `192.168.10.24` | `255.255.255.192` | `192.168.10.1` |
| **`Fa0/3`** | `PC-C07-01` (Consultorio 07) | 10 | `192.168.10.25` | `255.255.255.192` | `192.168.10.1` |
| **`Fa0/4`** | `VOIP-C07-01` (Tel. C07) | 10 | `192.168.10.26` | `255.255.255.192` | `192.168.10.1` |
| **`Fa0/5`** | `PC-C08-01` (Consultorio 08) | 10 | `192.168.10.27` | `255.255.255.192` | `192.168.10.1` |
| **`Fa0/6`** | `VOIP-C08-01` (Tel. C08) | 10 | `192.168.10.28` | `255.255.255.192` | `192.168.10.1` |
| **`Fa0/7`** | `PC-GER-01` (Admin 01) | 20 | `192.168.10.76` | `255.255.255.224` | `192.168.10.65` |
| **`Fa0/8`** | `PC-GER-02` (Admin 02) | 20 | `192.168.10.77` | `255.255.255.224` | `192.168.10.65` |
| **`Fa0/9`** | `PC-GER-03` (Admin 03) | 20 | `192.168.10.78` | `255.255.255.224` | `192.168.10.65` |
| **`Fa0/10`** | `PC-DIR-04` (Dirección) | 20 | `192.168.10.79` | `255.255.255.224` | `192.168.10.65` |
| **`Fa0/11`** | `PRN-GER-01` (Multifuncional) | 20 | `192.168.10.80` | `255.255.255.224` | `192.168.10.65` |
| **`Fa0/12`** | `VOIP-GER-01` (Tel. Jefatura) | 20 | `192.168.10.81` | `255.255.255.224` | `192.168.10.65` |
| **`Fa0/13`** | `AP-04` (Admin — `Port 0`) | 20 | *(Sin IP — Puente L2)* | — | — |
| **`Fa0/14`** | `AP-02` (Pasillo O — `Port 0`) | 10 | *(Sin IP — Puente L2)* | — | — |
| **`Fa0/15`** | `AP-03` (Pasillo E — `Port 0`) | 10 | *(Sin IP — Puente L2)* | — | — |

*(Los puertos `Fa0/16` a `Fa0/24` de `SW-ACC-02` quedan libres: son las reservas de la Unidad I).*

---

## Paso 5 — Configurar Router y Switches (Copiar y Pegar en la Pestaña `CLI`)

Haz clic en cada equipo, abre la pestaña **`CLI`**:
* Si el router pregunta `Would you like to enter the initial configuration dialog? [yes/no]:`, escribe **`no`** y presiona **Enter** dos veces hasta ver `Router>`.
* En los switches presiona **Enter** hasta ver `Switch>`.
* Copia el bloque completo correspondiente, haz clic derecho dentro de la ventana CLI y elige **Paste** (luego presiona **Enter** una vez más para ejecutar la última línea `write memory`).

### 5.1. Pegar en `R1-POLICLINICO`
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

### 5.2. Pegar en `SW-CORE`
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
 ip address 192.168.10.162 255.255.255.248
 no shutdown
exit
ip default-gateway 192.168.10.161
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
interface range FastEthernet0/1 - 6
 switchport mode access
 switchport access vlan 40
 spanning-tree portfast
exit
interface range FastEthernet0/7 - 9
 switchport mode access
 switchport access vlan 50
 spanning-tree portfast
exit
interface range FastEthernet0/10 - 23
 description PUERTO_LIBRE_PP03
 shutdown
exit
end
write memory
```

### 5.3. Pegar en `SW-ACC-01`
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
 shutdown
exit
interface range FastEthernet0/1 - 7
 switchport mode access
 switchport access vlan 20
 spanning-tree portfast
exit
interface FastEthernet0/8
 switchport mode access
 switchport access vlan 30
 spanning-tree portfast
exit
interface range FastEthernet0/9 - 11
 switchport mode access
 switchport access vlan 10
 spanning-tree portfast
exit
interface range FastEthernet0/12 - 14
 switchport mode access
 switchport access vlan 20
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

### 5.4. Pegar en `SW-ACC-02`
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
 shutdown
exit
interface range FastEthernet0/1 - 6
 switchport mode access
 switchport access vlan 10
 spanning-tree portfast
exit
interface range FastEthernet0/7 - 13
 switchport mode access
 switchport access vlan 20
 spanning-tree portfast
exit
interface range FastEthernet0/14 - 15
 switchport mode access
 switchport access vlan 10
 spanning-tree portfast
exit
interface range FastEthernet0/16 - 24
 description RESERVA_FISICA_PP02_U1
 shutdown
exit
end
write memory
```

> **Truco de tiempo:** Al terminar, presiona el botón **Fast Forward Time** (`⏩` abajo a la izquierda o `Alt + D`) dos veces para que todos los puntos naranjas de los switches pasen inmediatamente a **triángulos verdes**.

---

## Paso 6 — Configurar los 4 Access Points y Clientes Inalámbricos

### 6.1. En cada `AP-PT` (pestaña `Config → Port 1`) — Canales no solapados (1, 6, 11)
| Access Point | SSID exacto | Canal (2.4 GHz en `AP-PT`) | Autenticación (opcional) |
|:---|:---|:---:|:---|
| **`AP-01`** (Sala de Espera) | `Salud_Pacientes` | **1** | Disabled *(red abierta de cortesía)* |
| **`AP-02`** (Pasillo Oeste) | `Salud_Clinica` | **6** | WPA2-PSK: `SaludVida2026` *(o Disabled para simplificar)* |
| **`AP-03`** (Pasillo Este) | `Salud_Clinica` | **11** | WPA2-PSK: `SaludVida2026` *(o Disabled para simplificar)* |
| **`AP-04`** (Administración) | `Salud_Admin` | **1** | WPA2-PSK: `SaludAdmin2026` *(o Disabled para simplificar)* |

### 6.2. Asociar los 4 clientes inalámbricos de prueba
En cada dispositivo inalámbrico, abre **`Config → Wireless0`**, escribe el SSID correspondiente (y la clave si la pusiste), selecciona **`Static`** y asigna su IP:

| Dispositivo | Tipo PT | SSID al que se conecta | IPv4 Estática | Máscara | Gateway |
|:---|:---|:---|:---:|:---:|:---:|
| `MOB-PAC-01` | `Smartphone-PT` | `Salud_Pacientes` (`AP-01`) | `192.168.10.100` | `255.255.255.224` | `192.168.10.97` |
| `MOB-PAC-02` | `Laptop-PT` *(cambiar NIC a `WPC300N`)* | `Salud_Pacientes` (`AP-01`) | `192.168.10.101` | `255.255.255.224` | `192.168.10.97` |
| `TAB-MED-01` | `TabletPC-PT` | `Salud_Clinica` (`AP-02/03`) | `192.168.10.40` | `255.255.255.192` | `192.168.10.1` |
| `LAP-ADM-01` | `Laptop-PT` *(cambiar NIC a `WPC300N`)* | `Salud_Admin` (`AP-04`) | `192.168.10.85` | `255.255.255.224` | `192.168.10.65` |

*(En `Laptop-PT`, para ponerle tarjeta Wi-Fi: pestaña `Physical` → apaga el botón de encendido → arrastra fuera el módulo Ethernet → arrastra el módulo `WPC300N` → vuelve a encender).*

---

## Paso 7 — Configurar IPs Estáticas en Todos los Dispositivos Cableados

Para cada PC, Servidor o Impresora de las tablas del **Paso 4**:
* **En `PC-PT` y `Server-PT`:** Clic → pestaña **`Desktop → IP Configuration`** → marcar **`Static`** → llenar **IPv4 Address**, **Subnet Mask** y **Default Gateway**.
* **En `Printer-PT`:** Clic → pestaña **`Config → Settings`** (llenar **Default Gateway**) → luego **`Config → FastEthernet0`** (marcar **Static** y llenar **IPv4 Address** y **Subnet Mask**).

---

## Paso 8 — Verificación Obligatoria Antes de Guardar (`.pkt`)

Abre **`Desktop → Command Prompt`** en las PCs indicadas y verifica estas **6 pruebas de conectividad** (si el primer paquete da *Request timed out* por ARP inicial, los siguientes 3 deben dar `Reply from ...`):

| # | Desde | Comando a ejecutar | Qué valida | Resultado esperado |
|:-:|:---|:---|:---|:---|
| 1 | `PC-C01-01` | `ping 192.168.10.15` (`PC-C02-01`) | Misma VLAN 10 en `SW-ACC-01` | ✅ Reply |
| 2 | `PC-C01-01` | `ping 192.168.10.23` (`PC-C06-01`) | Misma VLAN 10 cruzando `SW-ACC-01 → SW-CORE → SW-ACC-02` | ✅ Reply |
| 3 | `PC-LAB-01` | `ping 192.168.10.10` (`PC-TRI-01`) | Enrutamiento inter-VLAN (Lab VLAN 40 ↔ Triaje VLAN 10 vía `R1`) | ✅ Reply |
| 4 | `PC-RX-01` | `ping 192.168.10.147` (`SRV-PACS`) | Rayos X (VLAN 40) → Servidor PACS (VLAN 50) vía `R1` | ✅ Reply |
| 5 | `PC-ADM-01` | `ping 192.168.10.146` (`SRV-HCE`) | Recepción (VLAN 20) → Servidor HCE (VLAN 50) vía `R1` | ✅ Reply |
| 6 | `MOB-PAC-01` | `ping 192.168.10.97` (Gateway) | Conectividad inalámbrica `AP-01` en VLAN 30 | ✅ Reply |

### Comandos rápidos de auditoría (útiles también para la defensa oral)
* En `R1-POLICLINICO`: `show ip interface brief` (las 6 subinterfaces `Gi0/0.10`..`.99` deben aparecer `up / up`).
* En `SW-CORE`: `show interfaces trunk` (deben figurar `Gi0/1`, `Gi0/2` y `Fa0/24` en modo `trunking`).
* En `SW-ACC-01`: `show mac address-table` (debe mostrar las MAC aprendidas dinámicamente por puerto y VLAN).

### Solución Rápida si Algo Falla (*Troubleshooting*)
* **El enlace entre `R1` y `SW-CORE` está en rojo:** Entra a `R1` CLI y ejecuta `interface Gi0/0` → `no shutdown`.
* **No hay `ping` entre dos VLANs distintas (pero sí dentro de la misma VLAN):** Revisa que el **Default Gateway** en ambas PCs coincida con la subinterfaz de `R1` (`.1`, `.65`, `.97`, `.129`, `.145`) y que `show interfaces trunk` muestre los enlaces en `trunking`.
* **Una PC no responde ni a su propio gateway:** Verifica que el cable esté en el **puerto exacto** de la tabla del Paso 4 (`show vlan brief` en el switch confirma qué puerto está en qué VLAN).

Finalmente, guarda tu archivo como: **`policlinico_salud_vida_u2.pkt`** (`File → Save As`).
