const securityScenarios = [
  {
    id: "SEC-401", title: "SSH Management Locked Out (VTY Transport Input)",
    desc: "You cannot SSH into Core-SW1 (10.1.1.5) from your admin workstation, though ping succeeds.",
    trick: "Run 'show run | section line vty'. If 'transport input none' or 'telnet' is set, SSH connections are refused immediately.",
    solutionCmd: "transport input ssh",
    concept: "Best security practice disables Telnet (plaintext) and enforces SSHv2 with RSA keys on VTY lines 0 through 15.",
    commands: {
      "help": "show ip ssh, show run | section line vty, conf t, line vty 0 4, transport input ssh",
      "show ip ssh": "SSH Enabled - version 2.0",
      "show run | section line vty": "line vty 0 4\n login local\n transport input telnet",
      "conf t": "Switch(config)#", "line vty 0 4": "Switch(config-line)#",
      "transport input ssh": "SOLVED"
    },
    fixMsg: "SSH enabled on VTY lines! Remote encrypted management restored.",
    interviewQ: "Interview Q: Which TCP port does SSH use by default?", interviewKey: "22"
  },
  {
    id: "SEC-402", title: "Site-to-Site IPSec VPN Tunnel Stuck in QM_IDLE",
    desc: "Branch-to-HQ encrypted tunnel failed after a firewall policy update. Phase 1 is up, but Phase 2 traffic drops.",
    trick: "Check 'show crypto ipsec sa'. Phase 2 failures almost always stem from mismatched Interesting Traffic ACLs (crypto map match address).",
    solutionCmd: "access-list 110 permit ip 10.10.0.0 0.0.255.255 10.20.0.0 0.0.255.255",
    concept: "IPSec uses IKE Phase 1 (ISAKMP) to build a secure management channel and Phase 2 (IPSec) to encrypt actual user subnets.",
    commands: {
      "help": "show crypto isakmp sa, show crypto ipsec sa, conf t, access-list 110 permit ip 10.10.0.0 0.0.255.255 10.20.0.0 0.0.255.255",
      "show crypto isakmp sa": "dst             src             state          conn-id\n41.210.5.1      41.210.9.1      QM_IDLE        1001",
      "show crypto ipsec sa": "pkts encaps: 0, pkts decaps: 0 (ACL 110 missing remote subnet)",
      "conf t": "Router(config)#",
      "access-list 110 permit ip 10.10.0.0 0.0.255.255 10.20.0.0 0.0.255.255": "SOLVED"
    },
    fixMsg: "Crypto ACL updated! IPSec Phase 2 SA established and encrypting packets.",
    interviewQ: "Interview Q: Which protocol inside IPSec provides both encryption and integrity (ESP or AH)?", interviewKey: "esp"
  }
];

