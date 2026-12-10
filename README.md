# NetAdmin Pro | Enterprise & ISP Core Troubleshooting Simulator

**Live Platform:** [https://kisembo.website](https://kisembo.website)

An interactive web-based CLI simulator and incident response training platform designed to master real-world Network Administration across Cisco IOS, Huawei VRP, and enterprise infrastructure.

## Key Features
- **100+ Real-World Outage Scenarios:** Hands-on troubleshooting tickets covering Layer 2 Switching (VLANs, STP, LACP), Core Routing (OSPF, eBGP, Floating Statics), Network Security (ACLs, SSH, IPSec VPN), and Enterprise Services (DHCP Relay, DNS, HSRP, QoS, MPLS, Fiber Optics).
- **Interactive CLI Console:** Realistic diagnostic and remediation workflow (`show`, `display`, interface configuration, and routing commands).
- **Senior Engineer Mentorship Engine:** Built-in **Pro Troubleshooting Tricks**, exact CLI solutions, and deep protocol theory explanations.
- **Interview Readiness Challenges:** Built-in technical interview checks testing protocol ports, timers, administrative distances, and RFC standards.
- **Session Security & Progress Tracking:** Protected login gate with persistent local score and level tracking.

## Project Structure
- `login.html` & `vercel.json` — Secure entry gate and routing configuration
- `index.html` & `style.css` — Clean green-and-white NOC dashboard and terminal UI
- `app.js` — CLI command parser, scoring engine, and interactive guidance controller
- `scenarios*.js` & `scenario-loader.js` — Modular 100+ lab curriculum packs

## Tech Stack
- **Frontend:** HTML5, CSS3, Vanilla JavaScript (Modular ES6)
- **Deployment:** Vercel Edge Network (`lab.kisembo.website`)