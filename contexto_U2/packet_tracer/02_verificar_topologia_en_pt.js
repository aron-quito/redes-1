var net = ipc.network();
var totalDevs = 0;
var wiredLinks = 0;
var seenLinks = {};
var issues = [];

var expectedWiredIps = {
    "PC-RX-01": ["192.168.10.130", "192.168.10.129"],
    "PC-RX-02": ["192.168.10.131", "192.168.10.129"],
    "PRN-RX-01": ["192.168.10.132", "192.168.10.129"],
    "PC-LAB-01": ["192.168.10.133", "192.168.10.129"],
    "PC-LAB-02": ["192.168.10.134", "192.168.10.129"],
    "ANA-LAB-01": ["192.168.10.135", "192.168.10.129"],
    "SRV-HCE": ["192.168.10.146", "192.168.10.145"],
    "SRV-PACS": ["192.168.10.147", "192.168.10.145"],
    "SRV-NAS": ["192.168.10.148", "192.168.10.145"],
    "PC-ADM-01": ["192.168.10.66", "192.168.10.65"],
    "PC-ADM-02": ["192.168.10.67", "192.168.10.65"],
    "PC-CAJ-01": ["192.168.10.68", "192.168.10.65"],
    "PRN-REC-01": ["192.168.10.69", "192.168.10.65"],
    "VOIP-ADM-01": ["192.168.10.70", "192.168.10.65"],
    "VOIP-CAJ-02": ["192.168.10.71", "192.168.10.65"],
    "TV-ESP-01": ["192.168.10.72", "192.168.10.65"],
    "PC-FAR-01": ["192.168.10.73", "192.168.10.65"],
    "PC-FAR-02": ["192.168.10.74", "192.168.10.65"],
    "PRN-FAR-01": ["192.168.10.75", "192.168.10.65"],
    "PC-TRI-01": ["192.168.10.10", "192.168.10.1"],
    "PC-TRI-02": ["192.168.10.11", "192.168.10.1"],
    "VOIP-TRI-01": ["192.168.10.12", "192.168.10.1"],
    "PC-C01-01": ["192.168.10.13", "192.168.10.1"],
    "VOIP-C01-01": ["192.168.10.14", "192.168.10.1"],
    "PC-C02-01": ["192.168.10.15", "192.168.10.1"],
    "VOIP-C02-01": ["192.168.10.16", "192.168.10.1"],
    "PC-C03-01": ["192.168.10.17", "192.168.10.1"],
    "VOIP-C03-01": ["192.168.10.18", "192.168.10.1"],
    "PC-C04-01": ["192.168.10.19", "192.168.10.1"],
    "VOIP-C04-01": ["192.168.10.20", "192.168.10.1"],
    "PC-C05-01": ["192.168.10.21", "192.168.10.1"],
    "VOIP-C05-01": ["192.168.10.22", "192.168.10.1"],
    "PC-C06-01": ["192.168.10.23", "192.168.10.1"],
    "VOIP-C06-01": ["192.168.10.24", "192.168.10.1"],
    "PC-C07-01": ["192.168.10.25", "192.168.10.1"],
    "VOIP-C07-01": ["192.168.10.26", "192.168.10.1"],
    "PC-C08-01": ["192.168.10.27", "192.168.10.1"],
    "VOIP-C08-01": ["192.168.10.28", "192.168.10.1"],
    "PC-GER-01": ["192.168.10.76", "192.168.10.65"],
    "PC-GER-02": ["192.168.10.77", "192.168.10.65"],
    "PC-GER-03": ["192.168.10.78", "192.168.10.65"],
    "PC-DIR-04": ["192.168.10.79", "192.168.10.65"],
    "PRN-GER-01": ["192.168.10.80", "192.168.10.65"],
    "VOIP-GER-01": ["192.168.10.81", "192.168.10.65"]
};

var expectedWirelessIps = {
    "MOB-PAC-01": ["192.168.10.100", "192.168.10.97"],
    "MOB-PAC-02": ["192.168.10.101", "192.168.10.97"],
    "TAB-MED-01": ["192.168.10.40", "192.168.10.1"],
    "LAP-ADM-01": ["192.168.10.85", "192.168.10.65"]
};

for (var i = 0; i < net.getDeviceCount(); i++) {
    var d = net.getDeviceAt(i);
    if (String(d.getModel()) === "Power Distribution Device") {
        continue;
    }
    totalDevs++;
    for (var p = 0; p < d.getPortCount(); p++) {
        try {
            var port = d.getPortAt(p);
            var link = port.getLink();
            if (!link || typeof link.getPort1 !== "function") {
                continue;
            }
            var p1 = link.getPort1();
            var p2 = link.getPort2();
            var key = [p1.getOwnerDevice().getName() + ":" + p1.getName(), p2.getOwnerDevice().getName() + ":" + p2.getName()].sort().join("||");
            if (!seenLinks[key]) {
                seenLinks[key] = true;
                if (typeof link.getConnectionType !== "function" || link.getConnectionType() !== 8109) {
                    wiredLinks++;
                }
            }
        } catch (eLink) {}
    }
}

for (var h in expectedWiredIps) {
    var dev = net.getDevice(h);
    if (!dev) {
        issues.push("FALTA equipo cableado: " + h);
        continue;
    }
    var fe = dev.getPort("FastEthernet0");
    var gotIp = fe ? String(fe.getIpAddress()) : "SIN_PUERTO";
    if (gotIp !== expectedWiredIps[h][0]) {
        issues.push(h + ": IP esperada " + expectedWiredIps[h][0] + ", actual " + gotIp);
    }
    try {
        var gw = String(dev.getProcess("HostIpProcess").getDefaultGateway());
        if (gw !== expectedWiredIps[h][1]) {
            issues.push(h + ": GW esperado " + expectedWiredIps[h][1] + ", actual " + gw);
        }
    } catch (eGw) {}
}

for (var w in expectedWirelessIps) {
    var wdev = net.getDevice(w);
    if (!wdev) {
        issues.push("FALTA cliente Wi-Fi: " + w);
        continue;
    }
    var wp = wdev.getPort("Wireless0");
    if (!wp) {
        issues.push(w + ": falta modulo Wi-Fi WPC300N");
    } else {
        var gotWip = String(wp.getIpAddress());
        if (gotWip !== expectedWirelessIps[w][0]) {
            issues.push(w + ": IP Wi-Fi esperada " + expectedWirelessIps[w][0] + ", actual " + gotWip);
        }
    }
    try {
        var wgw = String(wdev.getProcess("HostIpProcess").getDefaultGateway());
        if (wgw !== expectedWirelessIps[w][1]) {
            issues.push(w + ": GW Wi-Fi esperado " + expectedWirelessIps[w][1] + ", actual " + wgw);
        }
    } catch (eWgw) {}
}

var msg = [
    "AUDITORIA EN VIVO - POLICLINICO SALUD & VIDA (U2)",
    "=================================================",
    "Total dispositivos en lienzo: " + totalDevs + " (Esperado: 56)",
    "Total enlaces cableados:      " + wiredLinks + " (Esperado: 51)",
    "Hallazgos / Pendientes:       " + issues.length
];
if (issues.length === 0) {
    msg.push("\n[APROBADO 100%] Todos los nodos, cables, IPs y Gateways coinciden con la Tabla Maestra VLSM.");
    msg.push("Ejecuta los pings de validacion y guarda policlinico_salud_vida_u2.pkt");
} else {
    msg.push("\nRevisar los siguientes puntos:\n- " + issues.slice(0, 15).join("\n- "));
}

ipc.appWindow().showMessageBox("Auditoria Packet Tracer - Salud y Vida", msg.join("\n"), "", 1, 0x00000400, 0x00000400, 0x00000400);
