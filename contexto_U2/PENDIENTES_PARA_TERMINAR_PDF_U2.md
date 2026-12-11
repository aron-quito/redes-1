# Guía Detallada de Pendientes para Finalizar la Memoria Técnica PDF (Unidad II)

> **Proyecto:** Red LAN del Policlínico de Especialidades Médicas "Salud & Vida" S.A.C. (Tacna, Perú — 450 m²)  
> **Curso:** 26-II ESIS REDES I-A F2 — Docente: Mg. Reynaldo Alfonte Zapana  
> **Archivo PDF objetivo:** `contexto_U2/entregables/memoria_tecnica_redes1_u2.pdf`  
> **Fuente LaTeX:** `latex_u2/main.tex` (las imágenes pendientes se invocan desde `latex_u2/capitulos/sec12_14_implementacion_experiencias_wireshark.tex`)

---

## 1. Estado actual del proyecto (qué ya está 100% listo)

Antes de ejecutar lo pendiente, confirma lo que **ya está terminado y subido al repositorio**:

| Entregable | Archivo en el repositorio | Estado |
| :--- | :--- | :--- |
| **#1 Memoria Técnica (PDF)** | `contexto_U2/entregables/memoria_tecnica_redes1_u2.pdf` (27 págs.: portada + 2 índice + ~19 cuerpo + 3 anexos) | **99% listo — SOLO FALTA RECOMPILAR PDF** (las **9/9 capturas PNG** ya están verificadas y los textos LaTeX sincronizados). |
| **#2 Diagrama Lógico Oficial** | `contexto_U2/entregables/diagrama_logico_red_u2.svg` y `.png` (4000×2560 px) | **100% listo** (y ya incrustado como Figura 1 del PDF). |
| **#3 Archivo Packet Tracer** | `contexto_U2/policlinico_salud_vida_u2.pkt` (56 nodos, 51 enlaces, auditado 0 hallazgos) | **100% listo**. |
| **#4 Captura Real Wireshark** | `contexto_U2/entregables/captura_trafico_redes1_u2.pcapng` (12 paquetes reales `arp or icmp` en `en0`) | **100% listo** (y los datos reales de las 12 tramas ya están redactados en la Sección 14 del PDF). |
| **#5 Presentación + Guion Oral** | `contexto_U2/entregables/presentacion_redes1_u2_policlinico.pdf` (12 diapositivas) + `guion_defensa_oral_u2.md` | **100% listo**. |
| **#6 Carpeta de Evidencias** | `contexto_U2/evidencias/` | **9/9 LISTO (100% verificado)** |

---

## 2. Qué falta exactamente para terminar el PDF al 100%

En el PDF actual, el comando LaTeX `\evidenciacaptura{nombre.png}{...}{...}` busca automáticamente cada imagen dentro de `contexto_U2/evidencias/`.
- Si el archivo **existe**, LaTeX lo incrusta automáticamente en alta calidad.
- Si el archivo **no existe todavía**, LaTeX dibuja un recuadro azul de aviso: `[Espacio reservado para captura real: contexto_U2/evidencias/<archivo>.png]`.

Por lo tanto, **terminar el PDF al 100% consiste únicamente en:**
1. Guardar las **8 capturas PNG faltantes** en `contexto_U2/evidencias/` con los **nombres exactos** de la tabla siguiente.
2. Ejecutar el comando de recompilación LaTeX (Sección 5) para que desaparezcan los 8 recuadros reservados y se incrusten las 8 imágenes reales.
3. Verificar visualmente el PDF final (`memoria_tecnica_redes1_u2.pdf`) y su número de páginas.

### Tabla maestra de las 9 figuras de evidencia en el PDF

| # | Nombre exacto del archivo en `contexto_U2/evidencias/` | Figura en PDF | Sección | Estado |
| :-: | :--- | :---: | :--- | :---: |
| 1 | `pt_topologia_completa.png` | Figura 3 | Sec. 12 — Implementación en simulador | **LISTO (verificado)** |
| 2 | `exp1_01_recorrido_pdu.png` | Figura 4 | Sec. 13.1 — Experiencia 1 (Intra-VLAN) | **LISTO (verificado: `PC-C01-01` `Fa0/15` ↔ `PC-C02-01` `Fa0/17`)** |
| 3 | `exp2_02_mac_despues.png` | Figura 5 | Sec. 13.2 — Experiencia 2 (Tabla MAC) | **LISTO (verificado: `Fa0/15` `000d.bd97.b681`, `Fa0/17` `0004.9ae9.2868`)** |
| 4 | `exp3_01_inundacion_vlan10.png` | Figura 6 | Sec. 13.3 — Experiencia 3 (Flooding) | **LISTO (verificado: flooding confinado a VLAN 10)** |
| 5 | `exp4_01_arp_request_pdu.png` | Figura 7 | Sec. 13.4 — Experiencia 4 (ARP) | **LISTO (verificado: `FFFF.FFFF.FFFF`, `0x0806`, `0x0001`)** |
| 6 | `exp5_01_ping_lab_triaje_hce.png` | Figura 8 | Sec. 13.5 — Experiencia 5 (`ping` inter-VLAN) | **LISTO (ya incrustada)** |
| 7 | `exp6_01_trama_inbound_r1.png` | Figura 9 | Sec. 13.6 — Experiencia 6 (Trama Ethernet) | **LISTO (verificado: Ethernet II + IPv4 + ICMP tras `R1`)** |
| 8 | `exp7_01_error_mascara_fallo.png` | Figura 10 | Sec. 13.7 — Experiencia 7 (Error IP/máscara) | **LISTO (verificado: `192.168.20.23` → 100% loss vs `192.168.10.23` → 0% loss)** |
| 9 | `ws_01_ethernet_arp_icmp.png` | Figura 11 | Sec. 14 — Análisis real en Wireshark | **LISTO (verificado: 12 paquetes `arp or icmp` + Ethernet II/IPv4/ICMP)** |

---

## 3. Procedimiento detallado paso a paso para cada captura faltante

> **Atajo en macOS:** Usa `Cmd + Shift + 4` para recortar limpio solo la ventana o zona relevante (evita capturas de toda la pantalla con texto ilegible). Guarda cada archivo en formato `.png` dentro de `/Users/aron/CODIGO/redes-1/contexto_U2/evidencias/`.

### Captura 1 — `pt_topologia_completa.png` (Figura 3: Topología general en Packet Tracer)
1. Abre `contexto_U2/policlinico_salud_vida_u2.pkt` en Cisco Packet Tracer 9.0.1.
2. Asegúrate de estar en modo **Realtime** (esquina inferior derecha) y espera unos segundos hasta que todos los triángulos de enlace estén en **verde**.
3. Ajusta el zoom (`Cmd + -` o lupa) para que se vean los **56 nodos completos** (`R1-POLICLINICO`, los 3 switches, los 4 APs y los 48 dispositivos finales) con sus enlaces inalámbricos correctamente apuntando a `AP-01`, `AP-02/03` y `AP-04`.
4. **Opcional recomendado:** si deseas, toma la captura con la topología limpia centrada (sin ventanas tapándola).
5. Guarda como `contexto_U2/evidencias/pt_topologia_completa.png`.

---

### Captura 2 — `exp1_01_recorrido_pdu.png` (Figura 4: Experiencia 1 — Comunicación intra-VLAN)
- **Equipos:** `PC-C01-01` (`192.168.10.13/26`, `SW-ACC-01 Fa0/15`) → `PC-C02-01` (`192.168.10.15/26`, `SW-ACC-01 Fa0/17`), ambos en **VLAN 10**.
- **Pasos:**
  1. En modo **Realtime**, abre `PC-C01-01` → *Desktop* → *Command Prompt* y ejecuta `ping 192.168.10.15` (esto pre-resuelve ARP para que la animación sea limpia).
  2. Cambia a modo **Simulation** (botón inferior derecho).
  3. Haz clic en **Show All/None** para desmarcar todos los protocolos, luego **Edit Filters** y marca solo **ICMP** y **ARP**.
  4. Selecciona la herramienta **Add Simple PDU** (icono de sobre cerrado `P`), haz clic en `PC-C01-01` y luego en `PC-C02-01`.
  5. Pulsa **Capture/Forward** (`>|`) 1 o 2 veces hasta que el sobre pase por `SW-ACC-01` y llegue a `PC-C02-01` (comprobarás que **NO sube** a `SW-CORE` ni a `R1-POLICLINICO`).
  6. Haz clic sobre el sobre en `SW-ACC-01` (o en el *Event List*) para abrir la pestaña **OSI Model** donde se ven Capas 1 y 2 (`In Layers` / `Out Layers`).
  7. Captura mostrando el panel **OSI Model** y, si cabe al lado, el estado *Successful* en la barra inferior.
  8. Guarda como `contexto_U2/evidencias/exp1_01_recorrido_pdu.png`.

---

### Captura 3 — `exp2_02_mac_despues.png` (Figura 5: Experiencia 2 — Tabla MAC antes y después)
- **Equipos:** CLI de `SW-ACC-01` + `PC-C01-01` (`192.168.10.13`) → `PC-C02-01` (`192.168.10.15`).
- **Pasos:**
  1. Vuelve a modo **Realtime**.
  2. Haz clic en `SW-ACC-01` → pestaña **CLI** y ejecuta:
     ```cisco
     enable
     clear mac address-table dynamic
     show mac address-table dynamic
     ```
     *(Verás la tabla vacía o sin `Fa0/15` ni `Fa0/17`).*
  3. Sin cerrar el CLI, abre `PC-C01-01` → *Command Prompt* y ejecuta:
     ```cmd
     ping 192.168.10.15
     ```
  4. Regresa al CLI de `SW-ACC-01` y vuelve a ejecutar:
     ```cisco
     show mac address-table dynamic
     ```
     *(Ahora aparecerán las entradas dinámicas de `VLAN 10` asociadas a `Fa0/15` y `Fa0/17`).*
  5. Toma el pantallazo de la ventana CLI de `SW-ACC-01` donde se vean **ambas ejecuciones** (`antes` vacía y `después` con `Fa0/15` y `Fa0/17` en `VLAN 10`).
  6. Guarda como `contexto_U2/evidencias/exp2_02_mac_despues.png`.

---

### Captura 4 — `exp3_01_inundacion_vlan10.png` (Figura 6: Experiencia 3 — Inundación unicast confinada a VLAN 10)
- **Equipos:** `SW-ACC-01`, `PC-C01-01` → `PC-C02-01`.
- **Pasos:**
  1. En modo **Realtime**, verifica que `PC-C01-01` ya tenga la MAC de `PC-C02-01` en su caché ARP (ejecuta `ping -n 1 192.168.10.15` en `PC-C01-01`).
  2. En el CLI de `SW-ACC-01`, borra **únicamente** la tabla MAC del switch:
     ```cisco
     clear mac address-table dynamic
     ```
  3. Cambia a modo **Simulation**, deja marcado **únicamente el filtro `ICMP`** (desmarca `ARP`).
  4. Envía un **Simple PDU** (`P`) desde `PC-C01-01` hacia `PC-C02-01`.
  5. Pulsa **Capture/Forward** dos veces: verás que `SW-ACC-01` inunda (replica) los sobres **únicamente hacia los puertos de VLAN 10** (Triaje, Consultorios 02–05, VoIP de VLAN 10 y trunk `Gi0/1`), mientras los equipos de **VLAN 20** (Recepción, Caja, Farmacia) y **VLAN 30** (`AP-01`) **no reciben nada**, y los equipos ajenos de VLAN 10 muestran la marca roja `X` de descarte.
  6. Toma el pantallazo justo en el fotograma donde se observa el *flooding* confinado a VLAN 10 (puedes centrar el zoom en la mitad izquierda del lienzo donde están `SW-ACC-01` y sus hosts).
  7. Guarda como `contexto_U2/evidencias/exp3_01_inundacion_vlan10.png`.

---

### Captura 5 — `exp4_01_arp_request_pdu.png` (Figura 7: Experiencia 4 — Solicitud y respuesta ARP en VLAN 20)
- **Equipos:** `PC-ADM-01` (`192.168.10.66/27`, Recepción) → `PC-CAJ-01` (`192.168.10.68/27`, Caja), ambos en **VLAN 20**.
- **Pasos:**
  1. En modo **Realtime**, abre `PC-ADM-01` → *Command Prompt* y vacía la caché ARP:
     ```cmd
     arp -d
     arp -a
     ```
     *(Debe responder `No ARP Entries Found`).*
  2. Cambia a modo **Simulation** y deja activos los filtros **ARP** e **ICMP**.
  3. Envía un **Simple PDU** (`P`) desde `PC-ADM-01` hacia `PC-CAJ-01`.
  4. En la primera fila del *Event List* (paquete verde/amarillo `ARP` saliendo de `PC-ADM-01`), haz clic en el sobre y abre la pestaña **Outbound PDU Details**.
  5. Verifica que se vean claramente:
     - `ETHERNET II`: `DEST ADDR: FFFF.FFFF.FFFF` (broadcast) y `TYPE: 0x0806`
     - `ARP`: `OPCODE: 0x0001`, `SRC IP: 192.168.10.66`, `TARGET IP: 192.168.10.68`, `TARGET MAC: 0000.0000.0000`
  6. Toma el pantallazo de **Outbound PDU Details** (si quieres, también puedes abrir `PC-ADM-01` después de completar la animación y ejecutar `arp -a` para comprobar la entrada aprendida).
  7. Guarda como `contexto_U2/evidencias/exp4_01_arp_request_pdu.png`.

---

### Captura 6 — `exp6_01_trama_inbound_r1.png` (Figura 9: Experiencia 6 — Trama Ethernet II y reencapsulamiento en R1)
- **Equipos:** `PC-RX-01` (`192.168.10.130/28`, VLAN 40) → `SRV-PACS` (`192.168.10.147/28`, VLAN 50) atravesando `R1-POLICLINICO`.
- **Pasos:**
  1. En modo **Realtime**, abre `PC-RX-01` → *Command Prompt* y ejecuta `ping 192.168.10.147` para pre-resolver ARP en ambos lados (confirma respuestas con `TTL=127`).
  2. Cambia a modo **Simulation** con filtro **solo `ICMP`**.
  3. Envía un **Simple PDU** (`P`) de `PC-RX-01` a `SRV-PACS`.
  4. Pulsa **Capture/Forward** hasta que el sobre llegue a **`R1-POLICLINICO`**.
  5. Haz clic en el sobre dentro de `R1-POLICLINICO` y abre **Inbound PDU Details** (o coloca **Inbound** y **Outbound PDU Details**): deben verse los campos `ETHERNET II` (`PREAMBLE`, `SFD`, `DEST ADDR`, `SRC ADDR`, `TYPE: 0x0800`, `FCS: 0x00000000`), `IP` (`SRC IP: 192.168.10.130`, `DST IP: 192.168.10.147`, `TTL`) e `ICMP`.
  6. Toma el pantallazo claro de esa ventana PDU.
  7. Guarda como `contexto_U2/evidencias/exp6_01_trama_inbound_r1.png`.

---

### Captura 7 — `exp7_01_error_mascara_fallo.png` (Figura 10: Experiencia 7 — Error controlado de máscara VLSM)
- **Equipo:** `PC-C06-01` (Consultorio 06, `SW-ACC-02 Fa0/1`, VLAN 10).
- **Pasos:**
  1. Cambia a modo **Realtime**.
  2. Abre `PC-C06-01` → *Desktop* → *IP Configuration* y cambia **temporalmente** *Subnet Mask* de `255.255.255.192` a **`255.255.255.240`** (`/28`).
  3. Abre *Command Prompt* en `PC-C06-01` y ejecuta:
     ```cmd
     ipconfig
     ping 192.168.10.1
     ping 192.168.10.146
     ```
     *(Ambos pings fallarán con `Request timed out` porque bajo `/28` la red calculada es `192.168.10.16/28`, dejando fuera al gateway `.1` y a `SRV-HCE` `.146`).*
  4. Toma el pantallazo de esa consola donde se ve `Subnet Mask: 255.255.255.240` y el fallo de `ping`.
  5. **OBLIGATORIO — RESTAURAR CONFIGURACIÓN:**
     - Vuelve a *IP Configuration* de `PC-C06-01` y restaura la máscara correcta: **`255.255.255.192`**.
     - Ejecuta `ping 192.168.10.1` y `ping 192.168.10.146` para confirmar recuperación (`0% loss`).
     - Si la consola aún muestra el fallo arriba y la recuperación abajo, puedes incluso tomar el pantallazo justo ahí (se ve el diagnóstico y la solución en una sola imagen).
     - Guarda el archivo `.pkt` con `Cmd + S` **solo después de haber restaurado `255.255.255.192`**.
  6. Guarda la imagen como `contexto_U2/evidencias/exp7_01_error_mascara_fallo.png`.

---

### Captura 8 — `ws_01_ethernet_arp_icmp.png` (Figura 11: Captura real en Wireshark)
- **Archivo ya generado:** `contexto_U2/entregables/captura_trafico_redes1_u2.pcapng` (contiene las 12 tramas reales ya descritas en la Sección 14).
- **Pasos:**
  1. Haz doble clic en `contexto_U2/entregables/captura_trafico_redes1_u2.pcapng` para abrirlo directamente en **Wireshark**.
  2. En la barra de filtro superior escribe `arp or icmp` y pulsa `Enter` (se verán las 12 tramas).
  3. Haz clic en la **trama `#1`** (`ICMP Echo request`, `192.168.145.83 -> 192.168.144.1`) o en la **trama `#3`** (`ARP Request`, `Broadcast`).
  4. En el panel central (*Packet Details*), despliega las flechas de:
     - **Ethernet II** (mostrando `Src`, `Dst` y `Type: 0x0800` o `0x0806`)
     - **Internet Protocol Version 4** + **Internet Control Message Protocol** (si elegiste `#1`) o **Address Resolution Protocol** (si elegiste `#3`).
  5. Toma el pantallazo donde se vean el listado superior de las 12 tramas (ARP + ICMP) y el panel central desplegado.
  6. Guarda como `contexto_U2/evidencias/ws_01_ethernet_arp_icmp.png`.

---

## 4. Mejora opcional recomendada (MACs reales en texto)

Si deseas añadir las direcciones MAC reales exactas de tu topología en los comentarios de las Experiencias 2, 4 y 6 (o tenerlas a la mano para la defensa oral):
1. En Packet Tracer, abre *Extensions → Scripting → Configure PT Script Modules* → **Builder Code Editor**.
2. Pega el contenido de `contexto_U2/packet_tracer/03_exportar_macs_reales.js` y pulsa **Run**.
3. Copiará en ventana las MACs reales de `R1-POLICLINICO`, `SW-CORE`, `SW-ACC-01`, `SW-ACC-02` y los 10 equipos de prueba.

---

## 5. Cómo recompilar el PDF final (1 solo comando)

Una vez guardados los 8 archivos `.png` en `contexto_U2/evidencias/`, abre la Terminal en `/Users/aron/CODIGO/redes-1` y ejecuta:

```bash
cd /Users/aron/CODIGO/redes-1/latex_u2 && \
TEXMFVAR=/tmp/texmf-var /Library/TeX/texbin/pdflatex -interaction=nonstopmode main.tex && \
TEXMFVAR=/tmp/texmf-var /Library/TeX/texbin/pdflatex -interaction=nonstopmode main.tex && \
cp main.pdf ../contexto_U2/entregables/memoria_tecnica_redes1_u2.pdf && \
rm -f main.aux main.log main.out main.toc missfont.log
```

*(Nota: se compila dos veces para que el Índice de contenidos y las referencias cruzadas `Figura X` / `Tabla Y` queden sincronizados con la paginación final).*

### Verificación posterior a la compilación
1. Abre `contexto_U2/entregables/memoria_tecnica_redes1_u2.pdf` y confirma que:
   - **Ya no aparece ningún recuadro** `[Espacio reservado para captura real: ...]`.
   - Todas las imágenes (Figuras 1 a 12) son legibles y no salen cortadas.
   - El **cuerpo principal** (Secciones 2 a 17, excluyendo portada, índice, diagramas de página completa y Sección 18 Anexos) se mantiene dentro del rango exigido de **15–20 páginas** (si al insertar 8 imágenes grandes las páginas del cuerpo suben por encima de 20 netas, basta reducir `width=0.92\linewidth` a `width=0.78\linewidth` en la macro `\evidenciacaptura` dentro de `latex_u2/main.tex`, línea 105, y recompilar).
2. Vuelve a hacer `git add`, `git commit` y `git push` para dejar la versión final respaldada en GitHub.

---

## 6. Checklist final de entrega (antes de las 23:59)

- [ ] **Entregable #1:** `contexto_U2/entregables/memoria_tecnica_redes1_u2.pdf` recompilado con las 9 evidencias reales incrustadas (0 recuadros pendientes).
- [ ] **Entregable #2:** `contexto_U2/entregables/diagrama_logico_red_u2.png` y `.svg`.
- [ ] **Entregable #3:** `contexto_U2/policlinico_salud_vida_u2.pkt` guardado **con la máscara de `PC-C06-01` restaurada en `255.255.255.192`** y validado en `0 hallazgos`.
- [ ] **Entregable #4:** `contexto_U2/entregables/captura_trafico_redes1_u2.pcapng` (12 paquetes `arp or icmp`).
- [ ] **Entregable #5:** `contexto_U2/entregables/presentacion_redes1_u2_policlinico.pdf` (12 diapositivas) + `contexto_U2/entregables/guion_defensa_oral_u2.md` revisado por los 5 integrantes.
- [ ] **Entregable #6:** Carpeta `contexto_U2/evidencias/` completa con los 9 archivos `.png`.
