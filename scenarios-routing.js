const routingScenarios = [
  {
    id: "RT-301", title: "eBGP Peering Down Due to Wrong Remote-AS (Huawei NE40)",
    desc: "Core router peer 41.210.12.2 (ISP Upstream AS 65002) is stuck in Idle/Active. Inspect BGP peers and fix the AS number.",
    trick: "Run 'display bgp peer' first. If state is 'Active' or 'Idle', verify the configured remote-as matches the ISP's actual ASN.",
    solutionCmd: "peer 41.210.12.2 as-number 65002",
    concept: "eBGP sessions require matching configured AS numbers on both ends and TCP port 179 reachability before transitioning to Established.",
    commands: {
      "help": "display bgp peer, display current-configuration configuration bgp, system-view, bgp 65001, peer 41.210.12.2 as-number 65002",
      "display bgp peer": "Peer         V    AS  MsgRcvd  MsgSent  State\n41.210.12.2  4 65099        0        4  Active",
      "display current-configuration configuration bgp": "bgp 65001\n peer 41.210.12.2 as-number 65099",
      "system-view": "[Huawei]", "bgp 65001": "[Huawei-bgp]",
      "peer 41.210.12.2 as-number 65002": "SOLVED"
    },
    fixMsg: "BGP Peer 41.210.12.2 transitioned to Established! Full routing table received.",
    interviewQ: "Interview Q: Which BGP path attribute is Cisco-proprietary and evaluated first in best-path selection?", interviewKey: "weight"
  },
  {
    id: "RT-302", title: "OSPF Area Mismatch Preventing Adjacency (Cisco IOS)",
    desc: "Branch router R2 (Gi0/0) cannot form an OSPF neighbor relationship with Core R1. Diagnose the interface OSPF parameters.",
    trick: "Use 'show ip ospf interface gi0/0' on both routers. Hello/Dead timers, subnet mask, authentication, and Area ID must match.",
    solutionCmd: "ip ospf 1 area 0",
    concept: "OSPF routers exchange Hello packets every 10s (Broadcast) or 30s (NBMA). Any mismatch in Area ID drops the Hello packet silently.",
    commands: {
      "help": "show ip ospf neighbor, show ip ospf interface gi0/0, conf t, int gi0/0, ip ospf 1 area 0",
      "show ip ospf neighbor": "Neighbor table empty.",
      "show ip ospf interface gi0/0": "GigabitEthernet0/0 is up, line protocol is up\n  Internet Address 10.0.12.2/30, Area 1 (Peer is Area 0)",
      "conf t": "Router(config)#", "int gi0/0": "Router(config-if)#",
      "ip ospf 1 area 0": "SOLVED"
    },
    fixMsg: "Area aligned to Backbone Area 0! OSPF neighbor reached FULL state.",
    interviewQ: "Interview Q: What multicast IP address do all OSPF routers listen on?", interviewKey: "224.0.0.5"
  },
  {
    id: "RT-303", title: "Floating Static Backup Route Not Failing Over",
    desc: "Primary fiber link (AD 10) went down, but traffic did not fail over to the microwave backup link via 10.99.99.2.",
    trick: "Check 'show ip route'. A floating static route needs an Administrative Distance higher than the primary protocol (e.g., AD 200).",
    solutionCmd: "ip route 0.0.0.0 0.0.0.0 10.99.99.2 200",
    concept: "Routers install the route with the lowest Administrative Distance (AD). Floating statics stay hidden until the primary route disappears.",
    commands: {
      "help": "show ip route, show run | include ip route, conf t, ip route 0.0.0.0 0.0.0.0 10.99.99.2 200",
      "show ip route": "Gateway of last resort is not set",
      "show run | include ip route": "! No backup default route configured",
      "conf t": "Router(config)#",
      "ip route 0.0.0.0 0.0.0.0 10.99.99.2 200": "SOLVED"
    },
    fixMsg: "Floating static route (AD 200) installed! Backup microwave link carrying traffic.",
    interviewQ: "Interview Q: What is the default Administrative Distance of a standard static route on Cisco?", interviewKey: "1"
  }
];

