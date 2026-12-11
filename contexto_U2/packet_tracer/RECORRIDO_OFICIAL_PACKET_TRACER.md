# Recorrido Oficial de Implementación y Validación en Cisco Packet Tracer 9.0.1

> **Proyecto:** Policlínico de Especialidades Médicas *"Salud & Vida"* S.A.C. — Redes I (Unidad II)  
> **Entregable generado:** `policlinico_salud_vida_u2.pkt` + evidencias en `evidencias/`  
> **Herramienta:** Cisco Packet Tracer 9.0.1 + módulo oficial de scripting `PTBuilder` (`Builder.pts`)

---

## Etapa 0 — Línea Base Verificada (Auditoría Previa Aprobada)
Antes de abrir Packet Tracer, ya quedaron cerrados y validados matemáticamente (0 solapamientos IP, 0 colisiones de puertos, 0 etiquetas TIA-606 duplicadas):
* **8 Dispositivos Intermediarios:** `R1-POLICLINICO` (`2911`), `SW-CORE` (`2960-24TT`), `SW-ACC-01` (`2960-24TT`), `SW-ACC-02` (`2960-24TT`), `AP-01` a `AP-04` (`AccessPoint-PT`).
* **48 Dispositivos Finales:** 44 cableados (`37 PC-PT`, `4 Printer-PT`, `3 Server-PT`) + 4 inalámbricos (`MOB-PAC-01`, `MOB-PAC-02`, `TAB-MED-01`, `LAP-ADM-01`).
* **51 Enlaces Cableados Full-Duplex** (51 dominios de colisión cableados) + **4 celdas WLAN CSMA/CA** + **6 VLANs/subredes VLSM** sobre `192.168.10.0/24` (6 dominios de broadcast).
* **Mejoras de ingeniería aplicadas en IOS:** `no ip domain-lookup` en los 4 equipos IOS, poda estricta de VLANs en cada trunk de `SW-CORE`, etiquetas `description` TIA-606 en los 48 puertos de acceso y `shutdown` en puertos libres/reserva (`SW-CORE Fa0/10–23`, `SW-ACC-02 Fa0/16–24`, `SW-ACC-01/02 Gi0/2`).

---

## Etapa 1 — Activar el Motor de Scripting `PTBuilder` (1 sola vez, ~30 segundos)
1. Abre **Cisco Packet Tracer 9.0.1** (con tu sesión Cisco NetAcad iniciada) y deja un **lienzo nuevo en blanco** (`File → New`).
2. En la barra superior haz clic en:  
   **`Extensions` → `Scripting` → `Configure PT Script Modules`**
3. Haz clic en **`Add...`** y selecciona el archivo ya preparado en este repositorio:  
   `contexto_U2/packet_tracer/Builder.pts`
4. Selecciona `PTBuilder` en la lista y presiona **`Start`** (cierra la ventana).
5. *(Opcional visual)* Activa etiquetas de puerto: **`Options` → `Preferences` → `Interface`** → marca `Always Show Port Labels in Logical Workspace`.

---

## Etapa 2 — Construir Automáticamente los 56 Equipos, 51 Cables, IOS e IPs (~15 segundos)
1. En Packet Tracer abre **`Extensions` → `Builder Code Editor`**.
2. Abre en tu editor el archivo:  
   `contexto_U2/packet_tracer/01_policlinico_salud_vida_u2_builder.js`
3. Copia **todo** su contenido, pégalo en el *Builder Code Editor* y presiona **`Run`**.
4. Espera unos segundos hasta que aparezca la ventana **`Policlínico Salud & Vida — Builder U2`** confirmando:
   * `Dispositivos creados: 56 / 56`
   * `Enlaces cableados: 51 / 51`
   * `Equipos IOS config.: 4 / 4`
   * `IPs cableadas config: 44 / 44`
5. Presiona **`Fast Forward Time`** (`⏩` abajo a la izquierda o `Alt + D`) **dos veces** para que STP converja y todos los enlaces queden en **verde**.

---

## Etapa 3 — Verificación Inalámbrica Rápida y Auditoría En Vivo (~1 minuto)
1. **Revisar los 4 APs y 4 clientes Wi-Fi** (solo si el mensaje final del Builder reportó que algún campo Wi-Fi requiere ajuste manual en PT 9.0.1):
   * `AP-01` → `Config → Port 1`: SSID **`Salud_Pacientes`**, Canal **1**, Auth Disabled.
   * `AP-02` → `Config → Port 1`: SSID **`Salud_Clinica`**, Canal **6**, Auth Disabled *(o WPA2-PSK si lo configuras igual en `TAB-MED-01`)*.
   * `AP-03` → `Config → Port 1`: SSID **`Salud_Clinica`**, Canal **11**, Auth Disabled.
   * `AP-04` → `Config → Port 1`: SSID **`Salud_Admin`**, Canal **1**, Auth Disabled.
   * Verifica que aparezcan las ondas inalámbricas punteadas hacia `MOB-PAC-01` (`.100`), `MOB-PAC-02` (`.101`), `TAB-MED-01` (`.40`) y `LAP-ADM-01` (`.85`).
2. **Ejecutar el Auditor Automático:**  
   En `Extensions → Builder Code Editor`, borra el código anterior, pega el contenido de:  
   `contexto_U2/packet_tracer/02_verificar_topologia_en_pt.js`  
   y presiona **`Run`**. Debe mostrar **`[APROBADO 100%]`**.
3. **Pruebas de conectividad obligatorias (Desktop → Command Prompt):**
   * `PC-C01-01`: `ping 192.168.10.15` (`PC-C02-01` — misma VLAN 10 en `SW-ACC-01`, `TTL=128`)
   * `PC-C01-01`: `ping 192.168.10.23` (`PC-C06-01` — misma VLAN 10 vía `SW-CORE → SW-ACC-02`, `TTL=128`)
   * `PC-LAB-01`: `ping 192.168.10.10` (`PC-TRI-01` — inter-VLAN 40 → 10 vía `R1`, `TTL=127`)
   * `PC-RX-01`: `ping 192.168.10.147` (`SRV-PACS` — inter-VLAN 40 → 50 vía `R1`, `TTL=127`)
   * `PC-ADM-01`: `ping 192.168.10.146` (`SRV-HCE` — inter-VLAN 20 → 50 vía `R1`, `TTL=127`)
   * `MOB-PAC-01`: `ping 192.168.10.97` (Gateway VLAN 30 vía `AP-01`)
   * `PC-ADM-01`: `ping 192.168.10.162` (`SW-CORE` SVI VLAN 99 gestión)
4. **Guardar el entregable oficial:**  
   `File → Save As` → **`contexto_U2/packet_tracer/policlinico_salud_vida_u2.pkt`**

---

## Etapa 4 — Ejecución de las 7 Experiencias y Capturas (`evidencias/`)
Con `policlinico_salud_vida_u2.pkt` guardado y verificado, ejecuta en orden las **7 experiencias** documentadas en `contexto_U2/FASES_DE_trabajo/fase4_experiencias_y_pruebas_experimentales.md` guardando las **16 capturas PNG** en `contexto_U2/evidencias/` (y asegúrate al terminar la **Experiencia 7** de restaurar la máscara `255.255.255.192` en `PC-C06-01` y volver a guardar el `.pkt`).

## Etapa 5 — Captura Real en Wireshark (`.pcapng`) y Cierre Documental
1. Ejecuta la guía para **macOS** de `contexto_U2/pautas y entregables U2.md` (Sección 7) para obtener `captura_trafico_redes1_u2.pcapng` y las 4 capturas comentadas.
2. Con el `.pkt`, las capturas de `evidencias/` y el `.pcapng` listos, consolidamos la **Memoria Técnica U2 en LaTeX → PDF** (18 secciones, 15–20 páginas, ≥5 artículos científicos en APA 7 `style=apa`) y las **10–12 diapositivas de exposición**.
