const switchingScenarios = [
  {
    id: "SW-201", title: "Trunk Link Dropping VLAN 50 Traffic (Native VLAN Mismatch)",
    desc: "Switch-A and Switch-B are connected via Gi0/24. Users in VLAN 50 cannot reach the core, and CDP logs show native VLAN mismatch.",
    trick: "Always run 'show interfaces trunk' first on both ends. Both sides of an 802.1Q trunk MUST share the exact same Native VLAN and allowed VLAN list.",
    solutionCmd: "switchport trunk native vlan 99",
    concept: "Untagged frames traverse the Native VLAN. If Switch-A uses VLAN 1 and Switch-B uses VLAN 99, traffic leaks across VLANs or STP blocks the port.",
    commands: {
      "help": "show interfaces trunk, show cdp neighbors, conf t, int gi0/24, switchport trunk native vlan 99",
      "show interfaces trunk": "Port   Mode   Encapsulation  Status    Native vlan\nGi0/24 on     802.1q         trunking  1 (Mismatch: Peer is 99)",
      "show cdp neighbors": "%CDP-4-NATIVE_VLAN_MISMATCH: Native VLAN mismatch discovered on Gi0/24 (1), with SW-Core Gi0/24 (99).",
      "conf t": "Switch(config)#", "int gi0/24": "Switch(config-if)#",
      "switchport trunk native vlan 99": "SOLVED"
    },
    fixMsg: "Native VLAN aligned to 99! Trunk forwarding cleanly.",
    interviewQ: "Interview Q: Which IEEE standard defines VLAN trunking encapsulation?", interviewKey: "802.1q"
  },
  {
    id: "SW-202", title: "Port Disabled by BPDU Guard (Err-Disabled State)",
    desc: "An employee plugged a mini desktop switch into desk port Fa0/12. The port immediately went dark (err-disabled).",
    trick: "Check 'show interfaces status err-disabled'. When PortFast receives a BPDU from an unauthorized switch, BPDU Guard shuts it down to prevent Layer 2 loops.",
    solutionCmd: "shutdown / no shutdown (after removing rogue switch)",
    concept: "PortFast skips STP Listening/Learning states for end-hosts. Pairing it with BPDU Guard protects the network from accidental switching loops.",
    commands: {
      "help": "show interfaces status, show spanning-tree summary, int fa0/12, shutdown, no shutdown",
      "show interfaces status": "Port   Name   Status        Vlan\nFa0/12 Desk12 err-disabled  10",
      "show spanning-tree summary": "PortFast BPDU Guard Default is enabled",
      "int fa0/12": "Switch(config-if)#", "shutdown": "Interface Fa0/12 administratively down.",
      "no shutdown": "SOLVED"
    },
    fixMsg: "Rogue switch disconnected and port Fa0/12 recovered from err-disabled state!",
    interviewQ: "Interview Q: What STP feature immediately transitions an access port to Forwarding state?", interviewKey: "portfast"
  },
  {
    id: "SW-203", title: "LACP EtherChannel Member Port Suspended",
    desc: "Two 1Gbps uplinks (Gi0/1, Gi0/2) are bundled in Port-Channel 1, but bandwidth is capped at 1Gbps and Gi0/2 is suspended.",
    trick: "Run 'show etherchannel summary'. In LACP, one side must be 'active' (initiates negotiation); if both sides are 'passive', the bundle never forms.",
    solutionCmd: "channel-group 1 mode active",
    concept: "LACP (802.3ad) aggregates physical links into one logical interface. Active+Active or Active+Passive works; Passive+Passive stays down.",
    commands: {
      "help": "show etherchannel summary, show run int gi0/2, int gi0/2, channel-group 1 mode active",
      "show etherchannel summary": "Group  Port-channel  Protocol  Ports\n1      Po1(SU)       LACP      Gi0/1(P) Gi0/2(s - suspended)",
      "show run int gi0/2": "interface Gi0/2\n channel-group 1 mode passive",
      "int gi0/2": "Switch(config-if)#",
      "channel-group 1 mode active": "SOLVED"
    },
    fixMsg: "Gi0/2 negotiated LACP Active! Port-Channel 1 now running at full 2Gbps.",
    interviewQ: "Interview Q: What is the open IEEE standard protocol for link aggregation?", interviewKey: "lacp"
  }
];
