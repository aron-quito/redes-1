var stats = {
    devicesOk: 0,
    devicesFail: [],
    linksOk: 0,
    linksFail: [],
    iosOk: 0,
    iosFail: [],
    ipOk: 0,
    ipFail: [],
    wifiNotes: []
};

function safeAddDevice(name, model, x, y) {
    var ok = addDevice(name, model, x, y);
    if (ok) {
        stats.devicesOk++;
    } else {
        stats.devicesFail.push(name + " (" + model + ")");
    }
    return ok;
}

function safeAddLink(d1, p1, d2, p2, type) {
    var ok = addLink(d1, p1, d2, p2, type);
    if (ok) {
        stats.linksOk++;
    } else {
        stats.linksFail.push(d1 + ":" + p1 + " <-> " + d2 + ":" + p2);
    }
    return ok;
}

function safeConfigureWiredIp(name, ip, mask, gw) {
    try {
        configurePcIp(name, false, ip, mask, gw);
        var dev = ipc.network().getDevice(name);
        try {
            var hp = dev.getProcess("HostIpProcess");
            if (hp && gw) {
                hp.setDefaultGateway(gw);
            }
        } catch (e1) {}
        stats.ipOk++;
        return true;
    } catch (e) {
        stats.ipFail.push(name + " (" + ip + "): " + e);
        return false;
    }
}

function safeConfigureIos(name, lines) {
    try {
        configureIosDevice(name, lines.join("\n"));
        stats.iosOk++;
        return true;
    } catch (e) {
        stats.iosFail.push(name + ": " + e);
        return false;
    }
}

function tryInstallLaptopWifi(name) {
    try {
        var dev = ipc.network().getDevice(name);
        if (!dev) {
            return false;
        }
        dev.setPower(false);
        try {
            dev.removeModule("0");
        } catch (e1) {}
        var ok = false;
        try {
            ok = dev.addModule("0", allModuleTypes["Linksys-WPC300N"], "Linksys-WPC300N");
        } catch (e2) {}
        if (!ok) {
            try {
                ok = dev.addModule("0", allModuleTypes["PT-LAPTOP-NM-1W"], "PT-LAPTOP-NM-1W");
            } catch (e3) {}
        }
        dev.setPower(true);
        return ok;
    } catch (e) {
        return false;
    }
}

function tryConfigureAp(name, ssid, channel) {
    try {
        var dev = ipc.network().getDevice(name);
        var port = dev.getPort("Port 1");
        if (!port) {
            stats.wifiNotes.push(name + ": revisar Port 1 (SSID=" + ssid + ", Ch=" + channel + ")");
            return false;
        }
        var applied = false;
        if (typeof port.setSsid === "function") {
            port.setSsid(ssid);
            applied = true;
        }
        if (typeof port.setChannel === "function") {
            port.setChannel(channel);
        }
        if (!applied) {
            stats.wifiNotes.push(name + ": asignar Port 1 -> SSID=" + ssid + ", Canal=" + channel);
        }
        return applied;
    } catch (e) {
        stats.wifiNotes.push(name + ": asignar Port 1 -> SSID=" + ssid + ", Canal=" + channel);
        return false;
    }
}

function tryConfigureWirelessClient(name, ssid, ip, mask, gw) {
    try {
        var dev = ipc.network().getDevice(name);
        var port = dev.getPort("Wireless0");
        if (!port) {
            stats.wifiNotes.push(name + ": cambiar NIC a WPC300N y configurar Wireless0 (SSID=" + ssid + ", IP=" + ip + ")");
            return false;
        }
        try {
            dev.setDhcpFlag(false);
        } catch (e1) {}
        try {
            if (typeof port.setDhcpClientFlag === "function") {
                port.setDhcpClientFlag(false);
            }
        } catch (e2) {}
        var ssidOk = false;
        try {
            if (typeof port.setSsid === "function") {
                port.setSsid(ssid);
                ssidOk = true;
            }
        } catch (e3) {}
        try {
            port.setIpSubnetMask(ip, mask);
        } catch (e4) {}
        try {
            port.setDefaultGateway(gw);
        } catch (e5) {}
        try {
            var hp = dev.getProcess("HostIpProcess");
            if (hp) {
                hp.setDefaultGateway(gw);
            }
        } catch (e6) {}
        if (!ssidOk) {
            stats.wifiNotes.push(name + ": verificar Wireless0 -> SSID=" + ssid + ", IP=" + ip + ", GW=" + gw);
        }
        return ssidOk;
    } catch (e) {
        stats.wifiNotes.push(name + ": verificar Wireless0 -> SSID=" + ssid + ", IP=" + ip);
        return false;
    }
}

safeAddDevice("R1-POLICLINICO", "2911", 1080, 60);
safeAddDevice("SW-ACC-01", "2960-24TT", 520, 210);
safeAddDevice("SW-CORE", "2960-24TT", 1080, 210);
safeAddDevice("SW-ACC-02", "2960-24TT", 1640, 210);

var acc1Vlan20 = [
    ["PC-ADM-01", "PC-PT", 80, 380, "FastEthernet0/1", "192.168.10.66", "R1-PP1-P01_PC-ADM-01"],
    ["PC-ADM-02", "PC-PT", 220, 380, "FastEthernet0/2", "192.168.10.67", "R1-PP1-P02_PC-ADM-02"],
    ["PC-CAJ-01", "PC-PT", 360, 380, "FastEthernet0/3", "192.168.10.68", "R1-PP1-P03_PC-CAJ-01"],
    ["PRN-REC-01", "Printer-PT", 500, 380, "FastEthernet0/4", "192.168.10.69", "R1-PP1-P04_PRN-REC-01"],
    ["VOIP-ADM-01", "PC-PT", 640, 380, "FastEthernet0/5", "192.168.10.70", "R1-PP1-P05_VOIP-ADM-01"],
    ["VOIP-CAJ-02", "PC-PT", 80, 500, "FastEthernet0/6", "192.168.10.71", "R1-PP1-P06_VOIP-CAJ-02"],
    ["TV-ESP-01", "PC-PT", 220, 500, "FastEthernet0/7", "192.168.10.72", "R1-PP1-P07_TV-ESP-01"],
    ["PC-FAR-01", "PC-PT", 360, 500, "FastEthernet0/12", "192.168.10.73", "R1-PP1-P12_PC-FAR-01"],
    ["PC-FAR-02", "PC-PT", 500, 500, "FastEthernet0/13", "192.168.10.74", "R1-PP1-P13_PC-FAR-02"],
    ["PRN-FAR-01", "Printer-PT", 640, 500, "FastEthernet0/14", "192.168.10.75", "R1-PP1-P14_PRN-FAR-01"]
];

safeAddDevice("AP-01", "AccessPoint-PT", 140, 650);
safeAddDevice("MOB-PAC-01", "SMARTPHONE-PT", 320, 650);
safeAddDevice("MOB-PAC-02", "Laptop-PT", 500, 650);

var acc1Vlan10 = [
    ["PC-TRI-01", "PC-PT", 80, 810, "FastEthernet0/9", "192.168.10.10", "R1-PP1-P09_PC-TRI-01"],
    ["PC-TRI-02", "PC-PT", 220, 810, "FastEthernet0/10", "192.168.10.11", "R1-PP1-P10_PC-TRI-02"],
    ["VOIP-TRI-01", "PC-PT", 360, 810, "FastEthernet0/11", "192.168.10.12", "R1-PP1-P11_VOIP-TRI-01"],
    ["PC-C01-01", "PC-PT", 500, 810, "FastEthernet0/15", "192.168.10.13", "R1-PP1-P15_PC-C01-01"],
    ["VOIP-C01-01", "PC-PT", 640, 810, "FastEthernet0/16", "192.168.10.14", "R1-PP1-P16_VOIP-C01-01"],
    ["PC-C02-01", "PC-PT", 80, 940, "FastEthernet0/17", "192.168.10.15", "R1-PP1-P17_PC-C02-01"],
    ["VOIP-C02-01", "PC-PT", 220, 940, "FastEthernet0/18", "192.168.10.16", "R1-PP1-P18_VOIP-C02-01"],
    ["PC-C03-01", "PC-PT", 360, 940, "FastEthernet0/19", "192.168.10.17", "R1-PP1-P19_PC-C03-01"],
    ["VOIP-C03-01", "PC-PT", 500, 940, "FastEthernet0/20", "192.168.10.18", "R1-PP1-P20_VOIP-C03-01"],
    ["PC-C04-01", "PC-PT", 640, 940, "FastEthernet0/21", "192.168.10.19", "R1-PP1-P21_PC-C04-01"],
    ["VOIP-C04-01", "PC-PT", 150, 1070, "FastEthernet0/22", "192.168.10.20", "R1-PP1-P22_VOIP-C04-01"],
    ["PC-C05-01", "PC-PT", 360, 1070, "FastEthernet0/23", "192.168.10.21", "R1-PP1-P23_PC-C05-01"],
    ["VOIP-C05-01", "PC-PT", 570, 1070, "FastEthernet0/24", "192.168.10.22", "R1-PP1-P24_VOIP-C05-01"]
];

var coreVlan40 = [
    ["PC-RX-01", "PC-PT", 880, 430, "FastEthernet0/1", "192.168.10.130", "R1-PP3-P01_PC-RX-01_DICOM1"],
    ["PC-RX-02", "PC-PT", 1080, 430, "FastEthernet0/2", "192.168.10.131", "R1-PP3-P02_PC-RX-02_DICOM2"],
    ["PRN-RX-01", "Printer-PT", 1280, 430, "FastEthernet0/3", "192.168.10.132", "R1-PP3-P03_PRN-RX-01"],
    ["PC-LAB-01", "PC-PT", 880, 570, "FastEthernet0/4", "192.168.10.133", "R1-PP3-P04_PC-LAB-01"],
    ["PC-LAB-02", "PC-PT", 1080, 570, "FastEthernet0/5", "192.168.10.134", "R1-PP3-P05_PC-LAB-02"],
    ["ANA-LAB-01", "PC-PT", 1280, 570, "FastEthernet0/6", "192.168.10.135", "R1-PP3-P06_ANA-LAB-01"]
];

var coreVlan50 = [
    ["SRV-HCE", "Server-PT", 880, 770, "FastEthernet0/7", "192.168.10.146", "R1-PP3-P07_SRV-HCE"],
    ["SRV-PACS", "Server-PT", 1080, 770, "FastEthernet0/8", "192.168.10.147", "R1-PP3-P08_SRV-PACS"],
    ["SRV-NAS", "Server-PT", 1280, 770, "FastEthernet0/9", "192.168.10.148", "R1-PP3-P09_SRV-NAS"]
];

var acc2Vlan10 = [
    ["PC-C06-01", "PC-PT", 1500, 380, "FastEthernet0/1", "192.168.10.23", "R1-PP2-P01_PC-C06-01"],
    ["VOIP-C06-01", "PC-PT", 1660, 380, "FastEthernet0/2", "192.168.10.24", "R1-PP2-P02_VOIP-C06-01"],
    ["PC-C07-01", "PC-PT", 1820, 380, "FastEthernet0/3", "192.168.10.25", "R1-PP2-P03_PC-C07-01"],
    ["VOIP-C07-01", "PC-PT", 1980, 380, "FastEthernet0/4", "192.168.10.26", "R1-PP2-P04_VOIP-C07-01"],
    ["PC-C08-01", "PC-PT", 2140, 380, "FastEthernet0/5", "192.168.10.27", "R1-PP2-P05_PC-C08-01"],
    ["VOIP-C08-01", "PC-PT", 1560, 520, "FastEthernet0/6", "192.168.10.28", "R1-PP2-P06_VOIP-C08-01"]
];
safeAddDevice("AP-02", "AccessPoint-PT", 1740, 520);
safeAddDevice("AP-03", "AccessPoint-PT", 1920, 520);
safeAddDevice("TAB-MED-01", "TabletPC-PT", 2100, 520);

var acc2Vlan20 = [
    ["PC-GER-01", "PC-PT", 1520, 740, "FastEthernet0/7", "192.168.10.76", "R1-PP2-P07_GER-D1"],
    ["PC-GER-02", "PC-PT", 1700, 740, "FastEthernet0/8", "192.168.10.77", "R1-PP2-P08_GER-D2"],
    ["PC-GER-03", "PC-PT", 1880, 740, "FastEthernet0/9", "192.168.10.78", "R1-PP2-P09_GER-D3"],
    ["PC-DIR-04", "PC-PT", 2060, 740, "FastEthernet0/10", "192.168.10.79", "R1-PP2-P10_DIR-D4"],
    ["PRN-GER-01", "Printer-PT", 1520, 890, "FastEthernet0/11", "192.168.10.80", "R1-PP2-P11_GER-PRN"],
    ["VOIP-GER-01", "PC-PT", 1700, 890, "FastEthernet0/12", "192.168.10.81", "R1-PP2-P12_GER-VOIP"]
];
safeAddDevice("AP-04", "AccessPoint-PT", 1880, 890);
safeAddDevice("LAP-ADM-01", "Laptop-PT", 2060, 890);

var i;
var row;
for (i = 0; i < acc1Vlan20.length; i++) {
    row = acc1Vlan20[i];
    safeAddDevice(row[0], row[1], row[2], row[3]);
}
for (i = 0; i < acc1Vlan10.length; i++) {
    row = acc1Vlan10[i];
    safeAddDevice(row[0], row[1], row[2], row[3]);
}
for (i = 0; i < coreVlan40.length; i++) {
    row = coreVlan40[i];
    safeAddDevice(row[0], row[1], row[2], row[3]);
}
for (i = 0; i < coreVlan50.length; i++) {
    row = coreVlan50[i];
    safeAddDevice(row[0], row[1], row[2], row[3]);
}
for (i = 0; i < acc2Vlan10.length; i++) {
    row = acc2Vlan10[i];
    safeAddDevice(row[0], row[1], row[2], row[3]);
}
for (i = 0; i < acc2Vlan20.length; i++) {
    row = acc2Vlan20[i];
    safeAddDevice(row[0], row[1], row[2], row[3]);
}

safeAddLink("R1-POLICLINICO", "GigabitEthernet0/0", "SW-CORE", "GigabitEthernet0/1", "straight");
safeAddLink("SW-CORE", "GigabitEthernet0/2", "SW-ACC-01", "GigabitEthernet0/1", "cross");
safeAddLink("SW-CORE", "FastEthernet0/24", "SW-ACC-02", "GigabitEthernet0/1", "cross");

for (i = 0; i < coreVlan40.length; i++) {
    safeAddLink("SW-CORE", coreVlan40[i][4], coreVlan40[i][0], "FastEthernet0", "straight");
}
for (i = 0; i < coreVlan50.length; i++) {
    safeAddLink("SW-CORE", coreVlan50[i][4], coreVlan50[i][0], "FastEthernet0", "straight");
}
for (i = 0; i < acc1Vlan20.length; i++) {
    safeAddLink("SW-ACC-01", acc1Vlan20[i][4], acc1Vlan20[i][0], "FastEthernet0", "straight");
}
safeAddLink("SW-ACC-01", "FastEthernet0/8", "AP-01", "Port 0", "straight");
for (i = 0; i < acc1Vlan10.length; i++) {
    safeAddLink("SW-ACC-01", acc1Vlan10[i][4], acc1Vlan10[i][0], "FastEthernet0", "straight");
}
for (i = 0; i < acc2Vlan10.length; i++) {
    safeAddLink("SW-ACC-02", acc2Vlan10[i][4], acc2Vlan10[i][0], "FastEthernet0", "straight");
}
for (i = 0; i < acc2Vlan20.length; i++) {
    safeAddLink("SW-ACC-02", acc2Vlan20[i][4], acc2Vlan20[i][0], "FastEthernet0", "straight");
}
safeAddLink("SW-ACC-02", "FastEthernet0/13", "AP-04", "Port 0", "straight");
safeAddLink("SW-ACC-02", "FastEthernet0/14", "AP-02", "Port 0", "straight");
safeAddLink("SW-ACC-02", "FastEthernet0/15", "AP-03", "Port 0", "straight");

safeConfigureIos("R1-POLICLINICO", [
    "hostname R1-POLICLINICO",
    "no ip domain-lookup",
    "interface GigabitEthernet0/0",
    "description TRUNK_8021Q_A_SW-CORE_GI0/1",
    "no shutdown",
    "exit",
    "interface GigabitEthernet0/0.10",
    "description GW_VLAN10_AREA_MEDICA",
    "encapsulation dot1Q 10",
    "ip address 192.168.10.1 255.255.255.192",
    "exit",
    "interface GigabitEthernet0/0.20",
    "description GW_VLAN20_ADMIN_RECEPCION_FARMACIA",
    "encapsulation dot1Q 20",
    "ip address 192.168.10.65 255.255.255.224",
    "exit",
    "interface GigabitEthernet0/0.30",
    "description GW_VLAN30_WLAN_PACIENTES",
    "encapsulation dot1Q 30",
    "ip address 192.168.10.97 255.255.255.224",
    "exit",
    "interface GigabitEthernet0/0.40",
    "description GW_VLAN40_RAYOSX_LABORATORIO",
    "encapsulation dot1Q 40",
    "ip address 192.168.10.129 255.255.255.240",
    "exit",
    "interface GigabitEthernet0/0.50",
    "description GW_VLAN50_SERVIDORES_MDF",
    "encapsulation dot1Q 50",
    "ip address 192.168.10.145 255.255.255.240",
    "exit",
    "interface GigabitEthernet0/0.99",
    "description GW_VLAN99_GESTION_MDF",
    "encapsulation dot1Q 99",
    "ip address 192.168.10.161 255.255.255.248",
    "exit"
]);

var swCoreCfg = [
    "hostname SW-CORE",
    "no ip domain-lookup",
    "vlan 10",
    "name AREA_MEDICA",
    "vlan 20",
    "name ADMIN_RECEPCION_FARMACIA",
    "vlan 30",
    "name WLAN_PACIENTES",
    "vlan 40",
    "name DIAGNOSTICO_CRITICO",
    "vlan 50",
    "name SERVIDORES_MDF",
    "vlan 99",
    "name GESTION",
    "exit",
    "interface vlan 99",
    "description SVI_GESTION_SW-CORE",
    "ip address 192.168.10.162 255.255.255.248",
    "no shutdown",
    "exit",
    "ip default-gateway 192.168.10.161",
    "interface GigabitEthernet0/1",
    "description TRUNK_A_R1-POLICLINICO_GI0/0",
    "switchport mode trunk",
    "switchport trunk allowed vlan 10,20,30,40,50,99",
    "exit",
    "interface GigabitEthernet0/2",
    "description TRUNK_A_SW-ACC-01_GI0/1",
    "switchport mode trunk",
    "switchport trunk allowed vlan 10,20,30,99",
    "exit",
    "interface FastEthernet0/24",
    "description TRUNK_A_SW-ACC-02_GI0/1",
    "switchport mode trunk",
    "switchport trunk allowed vlan 10,20,99",
    "exit"
];
for (i = 0; i < coreVlan40.length; i++) {
    swCoreCfg.push("interface " + coreVlan40[i][4], "description " + coreVlan40[i][6], "switchport mode access", "switchport access vlan 40", "spanning-tree portfast", "exit");
}
for (i = 0; i < coreVlan50.length; i++) {
    swCoreCfg.push("interface " + coreVlan50[i][4], "description " + coreVlan50[i][6], "switchport mode access", "switchport access vlan 50", "spanning-tree portfast", "exit");
}
swCoreCfg.push("interface range FastEthernet0/10 - 23", "description PUERTO_LIBRE_PP03", "shutdown", "exit");
safeConfigureIos("SW-CORE", swCoreCfg);

var swAcc1Cfg = [
    "hostname SW-ACC-01",
    "no ip domain-lookup",
    "vlan 10",
    "name AREA_MEDICA",
    "vlan 20",
    "name ADMIN_RECEPCION_FARMACIA",
    "vlan 30",
    "name WLAN_PACIENTES",
    "vlan 99",
    "name GESTION",
    "exit",
    "interface vlan 99",
    "description SVI_GESTION_SW-ACC-01",
    "ip address 192.168.10.163 255.255.255.248",
    "no shutdown",
    "exit",
    "ip default-gateway 192.168.10.161",
    "interface GigabitEthernet0/1",
    "description TRUNK_A_SW-CORE_GI0/2",
    "switchport mode trunk",
    "switchport trunk allowed vlan 10,20,30,99",
    "exit",
    "interface GigabitEthernet0/2",
    "description UPLINK_RESERVA",
    "shutdown",
    "exit",
    "interface FastEthernet0/8",
    "description R1-PP1-P08_AP-01_PACIENTES",
    "switchport mode access",
    "switchport access vlan 30",
    "spanning-tree portfast",
    "exit"
];
for (i = 0; i < acc1Vlan20.length; i++) {
    swAcc1Cfg.push("interface " + acc1Vlan20[i][4], "description " + acc1Vlan20[i][6], "switchport mode access", "switchport access vlan 20", "spanning-tree portfast", "exit");
}
for (i = 0; i < acc1Vlan10.length; i++) {
    swAcc1Cfg.push("interface " + acc1Vlan10[i][4], "description " + acc1Vlan10[i][6], "switchport mode access", "switchport access vlan 10", "spanning-tree portfast", "exit");
}
safeConfigureIos("SW-ACC-01", swAcc1Cfg);

var swAcc2Cfg = [
    "hostname SW-ACC-02",
    "no ip domain-lookup",
    "vlan 10",
    "name AREA_MEDICA",
    "vlan 20",
    "name ADMIN_RECEPCION_FARMACIA",
    "vlan 99",
    "name GESTION",
    "exit",
    "interface vlan 99",
    "description SVI_GESTION_SW-ACC-02",
    "ip address 192.168.10.164 255.255.255.248",
    "no shutdown",
    "exit",
    "ip default-gateway 192.168.10.161",
    "interface GigabitEthernet0/1",
    "description TRUNK_A_SW-CORE_FA0/24",
    "switchport mode trunk",
    "switchport trunk allowed vlan 10,20,99",
    "exit",
    "interface GigabitEthernet0/2",
    "description UPLINK_RESERVA",
    "shutdown",
    "exit",
    "interface FastEthernet0/13",
    "description R1-PP2-P13_GER-AP04",
    "switchport mode access",
    "switchport access vlan 20",
    "spanning-tree portfast",
    "exit",
    "interface FastEthernet0/14",
    "description R1-PP2-P14_PAS-AP02",
    "switchport mode access",
    "switchport access vlan 10",
    "spanning-tree portfast",
    "exit",
    "interface FastEthernet0/15",
    "description R1-PP2-P15_PAS-AP03",
    "switchport mode access",
    "switchport access vlan 10",
    "spanning-tree portfast",
    "exit"
];
for (i = 0; i < acc2Vlan10.length; i++) {
    swAcc2Cfg.push("interface " + acc2Vlan10[i][4], "description " + acc2Vlan10[i][6], "switchport mode access", "switchport access vlan 10", "spanning-tree portfast", "exit");
}
for (i = 0; i < acc2Vlan20.length; i++) {
    swAcc2Cfg.push("interface " + acc2Vlan20[i][4], "description " + acc2Vlan20[i][6], "switchport mode access", "switchport access vlan 20", "spanning-tree portfast", "exit");
}
swAcc2Cfg.push("interface range FastEthernet0/16 - 24", "description RESERVA_FISICA_PP02_U1", "shutdown", "exit");
safeConfigureIos("SW-ACC-02", swAcc2Cfg);

for (i = 0; i < acc1Vlan10.length; i++) {
    safeConfigureWiredIp(acc1Vlan10[i][0], acc1Vlan10[i][5], "255.255.255.192", "192.168.10.1");
}
for (i = 0; i < acc2Vlan10.length; i++) {
    safeConfigureWiredIp(acc2Vlan10[i][0], acc2Vlan10[i][5], "255.255.255.192", "192.168.10.1");
}
for (i = 0; i < acc1Vlan20.length; i++) {
    safeConfigureWiredIp(acc1Vlan20[i][0], acc1Vlan20[i][5], "255.255.255.224", "192.168.10.65");
}
for (i = 0; i < acc2Vlan20.length; i++) {
    safeConfigureWiredIp(acc2Vlan20[i][0], acc2Vlan20[i][5], "255.255.255.224", "192.168.10.65");
}
for (i = 0; i < coreVlan40.length; i++) {
    safeConfigureWiredIp(coreVlan40[i][0], coreVlan40[i][5], "255.255.255.240", "192.168.10.129");
}
for (i = 0; i < coreVlan50.length; i++) {
    safeConfigureWiredIp(coreVlan50[i][0], coreVlan50[i][5], "255.255.255.240", "192.168.10.145");
}

tryInstallLaptopWifi("MOB-PAC-02");
tryInstallLaptopWifi("LAP-ADM-01");

tryConfigureAp("AP-01", "Salud_Pacientes", 1);
tryConfigureAp("AP-02", "Salud_Clinica", 6);
tryConfigureAp("AP-03", "Salud_Clinica", 11);
tryConfigureAp("AP-04", "Salud_Admin", 1);

tryConfigureWirelessClient("MOB-PAC-01", "Salud_Pacientes", "192.168.10.100", "255.255.255.224", "192.168.10.97");
tryConfigureWirelessClient("MOB-PAC-02", "Salud_Pacientes", "192.168.10.101", "255.255.255.224", "192.168.10.97");
tryConfigureWirelessClient("TAB-MED-01", "Salud_Clinica", "192.168.10.40", "255.255.255.192", "192.168.10.1");
tryConfigureWirelessClient("LAP-ADM-01", "Salud_Admin", "192.168.10.85", "255.255.255.224", "192.168.10.65");

var resumen = [
    "CONSTRUCCION COMPLETADA - POLICLINICO SALUD & VIDA (U2)",
    "======================================================",
    "Dispositivos creados: " + stats.devicesOk + " / 56",
    "Enlaces cableados:    " + stats.linksOk + " / 51",
    "Equipos IOS config.:  " + stats.iosOk + " / 4",
    "IPs cableadas config: " + stats.ipOk + " / 44"
];

if (stats.devicesFail.length > 0) {
    resumen.push("\n[!] Fallos dispositivos: " + stats.devicesFail.join(", "));
}
if (stats.linksFail.length > 0) {
    resumen.push("\n[!] Fallos enlaces: " + stats.linksFail.join(", "));
}
if (stats.iosFail.length > 0) {
    resumen.push("\n[!] Fallos IOS: " + stats.iosFail.join(", "));
}
if (stats.ipFail.length > 0) {
    resumen.push("\n[!] Fallos IP: " + stats.ipFail.join(", "));
}
if (stats.wifiNotes.length > 0) {
    resumen.push("\n[*] Revision manual rapida Wi-Fi:\n- " + stats.wifiNotes.join("\n- "));
} else {
    resumen.push("\n[OK] Wi-Fi (4 APs + 4 clientes) aplicado via IPC.");
}
resumen.push("\nPresiona Fast Forward Time (Alt+D) x2 y ejecuta 02_verificar_topologia_en_pt.js");

ipc.appWindow().showMessageBox("Policlinico Salud y Vida - Builder U2", resumen.join("\n"), "", 1, 0x00000400, 0x00000400, 0x00000400);
