const coreBank = [
  { cat: "BGP", title: "eBGP Peer Stuck in Idle/Active State", desc: "ISP uplink peer 41.210.12.1 is stuck in Active state. Verify AS number and neighbor IP.", trick: "BGP 'Active' means the router is actively trying to connect but failing—check TCP port 179 reachability, wrong remote-as, or missing update-source loopback.", cmd: "neighbor 41.210.12.1 remote-as 65001", concept: "eBGP requires exact matching AS numbers and direct reachability (or ebgp-multihop) over TCP 179.", q: "Which TCP port does BGP use?", k: "179" },
  { cat: "OSPF", title: "OSPF Stuck in EXSTART/EXCHANGE (MTU Mismatch)", desc: "Huawei NE40 and Cisco ASR routers are stuck in EXSTART over a fiber link.", trick: "OSPF peers stuck in EXSTART almost always indicate an IP MTU mismatch (e.g., 1500 vs 9000 jumbo frames) in Database Description packets.", cmd: "ip ospf mtu-ignore", concept: "OSPF checks interface MTU during DBD exchange; mismatched MTUs prevent adjacency from reaching FULL.", q: "What OSPF state indicates full database synchronization?", k: "full" },
  { cat: "NAT", title: "Branch Users Cannot Browse Internet (Missing Overload)", desc: "Internal 192.168.10.0/24 hosts can ping the router LAN IP but fail to reach 8.8.8.8.", trick: "Check 'show ip nat translations'. If translations are empty, verify 'ip nat inside' on LAN, 'ip nat outside' on WAN, and 'overload' (PAT).", cmd: "ip nat inside source list 1 interface gi0/0 overload", concept: "PAT (NAT Overload) maps thousands of private IPs to a single public IP using unique source TCP/UDP port numbers.", q: "What type of NAT maps multiple private IPs to one public IP using ports?", k: "pat" },
  { cat: "HSRP", title: "Gateway Failover Failing (Preempt Disabled)", desc: "Primary core router recovered after reboot, but standby router is still holding the virtual VIP 10.1.1.1.", trick: "Run 'show standby brief'. Without 'standby preempt', a higher-priority router will not reclaim the Active role after rebooting.", cmd: "standby 1 preempt", concept: "HSRP uses virtual IP/MAC redundancy. Preemption forces failover back to the primary router once it recovers.", q: "What is the default HSRP priority value?", k: "100" },
  { cat: "SEC", title: "ACL Blocking Legitimate HTTPS Web Traffic", desc: "After applying ACL 101 inbound on Gi0/1, users can ping web servers but HTTPS websites time out.", trick: "Remember every Cisco/Huawei ACL ends with an invisible 'deny ip any any'. Always permit TCP 443 and DNS UDP 53.", cmd: "access-list 101 permit tcp any any eq 443", concept: "Standard ACLs filter only by source IP (place near destination); Extended ACLs filter by IP, protocol, and port (place near source).", q: "Which port does HTTPS use?", k: "443" },
  { cat: "DNS", title: "Users Reach 8.8.8.8 by IP but Fail by Domain Name", desc: "Ping to 8.8.8.8 succeeds with 12ms latency, but 'ping google.com' returns 'could not find host'.", trick: "When IP works but names fail, immediately test UDP/TCP port 53 with 'nslookup' and verify the DHCP DNS server option.", cmd: "ip name-server 8.8.8.8", concept: "DNS translates FQDNs to IP addresses over UDP 53 (queries) and TCP 53 (zone transfers/large responses).", q: "Which transport protocol and port handles standard DNS queries?", k: "53" },
  { cat: "MPLS", title: "MPLS LDP Session Down Between PE1 and PE2", desc: "L3VPN customer traffic is blackholed across the MPLS core because labels are not being distributed.", trick: "Check 'show mpls ldp neighbor'. LDP requires a /32 loopback route in OSPF/IS-IS and uses TCP/UDP port 646.", cmd: "mpls ip", concept: "MPLS switches packets using 32-bit labels instead of IP routing lookups, relying on LDP to bind labels to IGP prefixes.", q: "Which port does MPLS LDP use for discovery and sessions?", k: "646" },
  { cat: "FIBER", title: "High Packet Loss & CRC Errors on 10G Fiber Uplink", desc: "Core link shows 'up/up' but ping drops 35% of packets and interface counters show rising CRC/Input errors.", trick: "Run 'show interfaces transceiver detail'. Low Rx optical power (e.g., -24 dBm) means dirty fiber patch cords, macro-bending, or failing SFP.", cmd: "clean fiber connector / replace sfp", concept: "Optical transceivers require Rx power within sensitivity thresholds (typically -3 dBm to -14 dBm for LR optics); attenuation causes FCS/CRC frame drops.", q: "What Layer 2 trailer field detects corrupted frames on an interface?", k: "fcs" }
];

const generatedLabs = [];
for (let i = 1; i <= 96; i++) {
  const b = coreBank[i % coreBank.length];
  const siteNum = 100 + i;
  generatedLabs.push({
    id: `${b.cat}-${siteNum}`,
    title: `[Site-${siteNum}] ${b.title}`,
    desc: `${b.desc} (Incident #${siteNum} escalated by NOC).`,
    trick: b.trick,
    solutionCmd: b.cmd,
    concept: b.concept,
    commands: {
      "help": `Available: diagnose, show status, ${b.cmd}`,
      "diagnose": `[DIAGNOSTIC LOG] Anomaly detected on Site-${siteNum}: ${b.trick}`,
      "show status": `Interface/Protocol Status: DEGRADED on Site-${siteNum}. Ready for remediation.`,
      [b.cmd]: "SOLVED"
    },
    fixMsg: `Site-${siteNum} ${b.cat} incident resolved! Service SLA restored to 99.99%.`,
    interviewQ: `Interview Q (${b.cat}): ${b.q}`,
    interviewKey: b.k
  });
}

const allScenarios = [
  ...scenarios.map(s => ({ ...s, trick: "Inspect interface status and routing/VLAN tables first.", solutionCmd: Object.keys(s.commands).find(k => s.commands[k] === "SOLVED"), concept: s.fixMsg })),
  ...switchingScenarios,
  ...generatedLabs
];
