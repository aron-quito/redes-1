var net = ipc.network();
var targets = [
    ["R1-POLICLINICO", "GigabitEthernet0/0"],
    ["SW-CORE", "Vlan99"],
    ["SW-ACC-01", "Vlan99"],
    ["SW-ACC-02", "Vlan99"],
    ["PC-C01-01", "FastEthernet0"],
    ["PC-C02-01", "FastEthernet0"],
    ["PC-TRI-01", "FastEthernet0"],
    ["PC-C06-01", "FastEthernet0"],
    ["PC-ADM-01", "FastEthernet0"],
    ["PC-CAJ-01", "FastEthernet0"],
    ["PC-LAB-01", "FastEthernet0"],
    ["PC-RX-01", "FastEthernet0"],
    ["SRV-HCE", "FastEthernet0"],
    ["SRV-PACS", "FastEthernet0"],
    ["SRV-NAS", "FastEthernet0"],
    ["MOB-PAC-01", "Wireless0"],
    ["TAB-MED-01", "Wireless0"],
    ["LAP-ADM-01", "Wireless0"]
];
var out = ["DIRECCIONES MAC REALES DE TU ARCHIVO .PKT", "========================================="];
for (var i = 0; i < targets.length; i++) {
    var name = targets[i][0];
    var pname = targets[i][1];
    var dev = net.getDevice(name);
    if (!dev) {
        out.push(name + ": NO ENCONTRADO");
        continue;
    }
    var p = dev.getPort(pname);
    var mac = "N/A";
    var ip = "N/A";
    if (p) {
        try { mac = String(p.getMacAddress()); } catch (e1) {}
        try { ip = String(p.getIpAddress()); } catch (e2) {}
    }
    out.push(name + " (" + pname + ") | IP: " + ip + " | MAC: " + mac);
}
ipc.appWindow().showMessageBox("MACs Reales - Salud y Vida U2", out.join("\n"), "", 1, 0x00000400, 0x00000400, 0x00000400);
