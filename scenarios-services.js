const servicesScenarios = [
  {
    id: "SRV-501", title: "VoIP Calls Choppy During Large File Downloads (QoS)",
    desc: "Staff report robotic audio on IP phones whenever users download large files over the WAN link.",
    trick: "Check 'show policy-map interface'. Voice RTP packets (UDP 16384-32767) need Priority Queuing (LLQ) marked with DSCP EF (46).",
    solutionCmd: "priority percent 30",
    concept: "Low Latency Queuing (LLQ) gives real-time voice packets strict priority ahead of bulk data to keep jitter below 30ms.",
    commands: {
      "help": "show policy-map interface gi0/0, conf t, policy-map WAN-QOS, class VOICE, priority percent 30",
      "show policy-map interface gi0/0": "Class-map: VOICE (match-any)\n  Match: ip dscp ef (46)\n  Queueing: FIFO (Drops: 4120)",
      "conf t": "Router(config)#", "policy-map WAN-QOS": "Router(config-pmap)#", "class VOICE": "Router(config-pmap-c)#",
      "priority percent 30": "SOLVED"
    },
    fixMsg: "LLQ Priority Queue applied to DSCP EF! VoIP call quality crystal clear.",
    interviewQ: "Interview Q: What DSCP value is standard for Expedited Forwarding (Voice traffic)?", interviewKey: "46"
  },
  {
    id: "SRV-502", title: "Outdoor Access Point Failing to Join Wireless Controller",
    desc: "A newly mounted outdoor AP gets an IP via DHCP on VLAN 40, but cannot discover the WLC at 10.1.5.50 across subnets.",
    trick: "APs broadcast CAPWAP discovery on Layer 2. Across Layer 3 subnets, configure DHCP Option 43 pointing to the WLC IP.",
    solutionCmd: "option 43 ip 10.1.5.50",
    concept: "Lightweight APs use CAPWAP (UDP 5246/5247) to register with a WLC via broadcast, DNS ('cisco-capwap-controller'), or DHCP Option 43.",
    commands: {
      "help": "show ip dhcp pool AP-POOL, conf t, ip dhcp pool AP-POOL, option 43 ip 10.1.5.50",
      "show ip dhcp pool AP-POOL": "Pool AP-POOL : network 10.40.0.0 255.255.255.0\n default-router 10.40.0.1 (No Option 43)",
      "conf t": "Router(config)#", "ip dhcp pool AP-POOL": "Router(dhcp-config)#",
      "option 43 ip 10.1.5.50": "SOLVED"
    },
    fixMsg: "DHCP Option 43 pushed! Outdoor AP joined WLC and broadcasting SSID.",
    interviewQ: "Interview Q: Which DHCP option tells a Lightweight AP the IP address of its Wireless LAN Controller?", interviewKey: "43"
  }
];

