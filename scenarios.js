const scenarios = [
  {
    id: "TICKET #101",
    title: "Branch Office User Can't Reach Gateway (Cisco Switch)",
    desc: "PC-1 in Finance (VLAN 20) lost connectivity. Switchport Gi0/1 was recently reconfigured. Diagnose the port and fix the VLAN assignment.",
    commands: {
      "help": "Available: show vlan brief, show interfaces status, conf t, int gi0/1, switchport access vlan 20",
      "show vlan brief": "VLAN 1 default active Gi0/1\nVLAN 10 Sales active Gi0/2\nVLAN 20 Finance active Gi0/3",
      "show interfaces status": "Port   Name      Status    Vlan\nGi0/1  Finance   connected 1",
      "conf t": "Enter configuration commands, one per line. End with CNTL/Z.",
      "int gi0/1": "Switch(config-if)# Ready for port config.",
      "switchport access vlan 20": "SOLVED"
    },
    fixMsg: "VLAN 20 assigned to Gi0/1! Finance PC-1 is now pinging 192.168.20.1.",
    interviewQ: "Interview Q: What protocol dynamically tags multiple VLANs across a single switch-to-switch link?",
    interviewKey: "802.1q"
  },
  {
    id: "TICKET #102",
    title: "OSPF Neighbor Stuck & Route Missing (Huawei Core Router)",
    desc: "Branch subnet 10.50.0.0/24 is unreachable from HQ. Inspect the Huawei routing table and OSPF peers, then advertise the missing network.",
    commands: {
      "help": "Available: display ip routing-table, display ospf peer, system-view, ospf 1, network 10.50.0.0 0.0.0.255",
      "display ip routing-table": "Destination/Mask   Proto  Pre  Cost  NextHop\n0.0.0.0/0          Static 60   0     10.0.0.1\n10.10.0.0/24       OSPF   10   2     10.0.0.2",
      "display ospf peer": "OSPF Process 1 with Router ID 1.1.1.1\nPeer 2.2.2.2 State: Full (Area 0.0.0.0)",
      "system-view": "Enter system view, return user view with Ctrl+Z.",
      "ospf 1": "[Huawei-ospf-1] Enter area/network commands.",
      "network 10.50.0.0 0.0.0.255": "SOLVED"
    },
    fixMsg: "OSPF network 10.50.0.0/24 advertised! Routing table converged with 0% packet loss.",
    interviewQ: "Interview Q: What is the default administrative distance (preference) of OSPF on Cisco routers?",
    interviewKey: "110"
  },
  {
    id: "TICKET #103",
    title: "Users Getting 169.254.x.x APIPA Addresses",
    desc: "Employees on VLAN 30 are pulling 169.254.12.44 instead of 10.30.0.x. The central DHCP server sits on 10.1.1.10 across Router R1.",
    commands: {
      "help": "Available: show ip interface brief, show run int gi0/2, conf t, int gi0/2, ip helper-address 10.1.1.10",
      "show ip interface brief": "Interface   IP-Address    OK? Method Status\nGi0/2       10.30.0.1     YES manual up",
      "show run int gi0/2": "interface GigabitEthernet0/2\n ip address 10.30.0.1 255.255.255.0\n ! No DHCP relay configured",
      "conf t": "Router(config)#",
      "int gi0/2": "Router(config-if)#",
      "ip helper-address 10.1.1.10": "SOLVED"
    },
    fixMsg: "DHCP Relay (ip helper-address) enabled! Clients on VLAN 30 are receiving valid IP leases.",
    interviewQ: "Interview Q: Name the 4 steps of the DHCP lease process in order (4-letter acronym).",
    interviewKey: "dora"
  }
];
