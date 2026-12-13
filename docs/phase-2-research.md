# Phase 2: Research — Knowledge Taxonomy, DAG, Tools, Certifications & AI Mapping

**Project:** AI-Powered Cybersecurity Knowledge, Research & Learning Platform  
**Previous Phase:** [phase-1-analysis.md](file:///c:/Users/jagad/OneDrive/Desktop/Roadmap/docs/phase-1-analysis.md)  
**Source Curriculum:** [Roadmap.txt](file:///c:/Users/jagad/OneDrive/Desktop/Roadmap/Roadmap.txt)

---

## 1. Level-Wise Mastery Framework (`Roadmap.txt` §6)

Every topic, tool, exercise, project, and certification in the knowledge graph is tagged with one of six mastery levels:

| Level | Name | Focus | Typical Outcomes |
|---|---|---|---|
| **L1** | Absolute Beginner | Computer & networking basics, OS navigation, basic scripting | Understands how computers, networks, and OSes operate. |
| **L2** | Foundation | Core security principles, Linux/Windows internals, TCP/IP, crypto basics | Can read packet captures, write basic scripts, harden a host. |
| **L3** | Intermediate | Applied offensive/defensive workflows, web/API security, SIEM, cloud basics | Can perform guided pentests, triage SOC alerts, build lab projects. |
| **L4** | Advanced | Adversary emulation, detection engineering, exploit dev, cloud/K8s security | Can hunt threats, write custom detections, audit complex architectures. |
| **L5** | Specialist | Deep domain mastery (OT/ICS, firmware/hardware, AI security, PQC, red team) | Leads specialised assessments, publishes CVEs or research tooling. |
| **L6** | Architect / Researcher | Enterprise/defence security architecture, novel research, national security | Designs zero-trust/military-grade systems; contributes to DRDO/R&D. |

---

## 2. Complete Knowledge Taxonomy & Prerequisite DAG (`A`–`L`)

### Branch A: Computer Science & Technical Foundations
- **Subbranches:** Computer Architecture (`A1`), Operating Systems & Linux/Windows Internals (`A2`), Networking & Protocols (`A3`), Cryptography Mathematics (`A4`), Databases & Virtualisation (`A5`), Programming & Algorithms (`A6`).
- **Key Topics:** Binary/Assembly basics, Processes/Threads/Memory, Linux permissions & systemd, Windows Registry/AD basics, OSI & TCP/IP, DNS/DHCP/HTTP(S), Modular arithmetic & number theory, SQL/NoSQL, Docker/KVM, Python/C/Bash.
- **Prerequisites:** None (Entry point at `L1`).

### Branch B: Network Security
- **Subbranches:** Network Architecture (`B1`), Perimeter & Segmentation (`B2`), Monitoring & Forensics (`B3`), Wireless & Zero Trust (`B4`).
- **Key Topics:** Firewall rulesets, IDS/IPS (Snort/Suricata), VPNs (IPsec/WireGuard), VLANs & micro-segmentation, Zero Trust Network Access (ZTNA), WPA3/802.1X, PCAP traffic analysis, Network forensics.
- **Prerequisites:** `A3` (Networking & Protocols).

### Branch C: System & Endpoint Security
- **Subbranches:** OS Hardening (`C1`), Kernel & Memory Security (`C2`), Endpoint Detection (`C3`), Hardware-Rooted Trust (`C4`).
- **Key Topics:** Windows & Linux hardening, EDR telemetry, Sysmon/auditd, Kernel modules & eBPF, ASLR/DEP/CFI, Privilege escalation mechanics, Sandboxing/seccomp, Secure Boot & TPM 2.0.
- **Prerequisites:** `A1`, `A2` (OS Internals).

### Branch D: Offensive Security
- **Subbranches:** Reconnaissance & Scanning (`D1`), Web & API Pentesting (`D2`), Network & Active Directory (`D3`), Mobile & Wireless (`D4`), Vulnerability Research & Exploit Dev (`D5`), Red Teaming (`D6`).
- **Key Topics:** OSINT, OWASP Top 10, GraphQL/REST API testing, Kerberoasting & AD BloodHound paths, Android/iOS reversing, Fuzzing (AFL++/libFuzzer), Reverse engineering (Ghidra), Binary exploitation (ROP/heap), Adversary emulation (MITRE ATT&CK).
- **Prerequisites:** `A2`, `A3`, `A6` → `D1` → `D2`/`D3` → `D5`/`D6`.

### Branch E: Defensive Security
- **Subbranches:** SOC & SIEM (`E1`), Detection Engineering (`E2`), Incident Response & Forensics (`E3`), Malware Analysis (`E4`), Threat Intelligence & Hunting (`E5`).
- **Key Topics:** Log ingestion & correlation, Sigma/YARA rules, DFIR timelines & memory forensics (Volatility), Static/dynamic malware analysis, Cyber Threat Intelligence (STIX/TAXII), Proactive threat hunting, SOAR playbooks.
- **Prerequisites:** `A2`, `B3`, `C3`.

### Branch F: Application & Software Security
- **Subbranches:** Secure SDLC & Architecture (`F1`), Web/API/DB Security (`F2`), Identity & Access Management (`F3`), DevSecOps & Supply Chain (`F4`).
- **Key Topics:** Threat modeling (STRIDE), OAuth 2.0/OIDC/SAML, SQLi/XSS/SSRF mitigations, SAST/DAST/SCA, SBOMs & SLSA, Container & Kubernetes security.
- **Prerequisites:** `A5`, `A6`, `A3`.

### Branch G: Cloud & Infrastructure Security
- **Subbranches:** Cloud Architecture & IAM (`G1`), Workload & IaC Security (`G2`), Multi-Cloud & Serverless (`G3`).
- **Key Topics:** AWS/Azure/GCP IAM least privilege, Terraform/IaC scanning, CloudTrail/GuardDuty, EKS/AKS/GKE security, Serverless function isolation.
- **Prerequisites:** `A3`, `A5`, `F4`.

### Branch H: Cryptography & Data Security
- **Subbranches:** Symmetric & Asymmetric (`H1`), PKI & Protocols (`H2`), Applied & Privacy (`H3`), Post-Quantum & Advanced (`H4`).
- **Key Topics:** AES/ChaCha20, RSA/ECC, SHA-2/3 & HMAC, X.509/PKI & TLS 1.3, Key management (HSM/KMS), Homomorphic encryption, Zero-Knowledge Proofs (ZKPs), NIST Post-Quantum Cryptography (ML-KEM, ML-DSA).
- **Prerequisites:** `A4` (Crypto Math).

### Branch I: Hardware, Embedded & IoT Security
- **Subbranches:** Hardware & Bus Security (`I1`), Firmware & Embedded (`I2`), IoT & Automotive (`I3`).
- **Key Topics:** JTAG/UART/SPI/I2C extraction, Firmware unpacking & emulation (Binwalk/QEMU), RTOS security, BLE/Zigbee/LoRaWAN, CAN bus & automotive ECU security.
- **Prerequisites:** `A1`, `C2`, `C4`.

### Branch J: Industrial & Critical Infrastructure Security
- **Subbranches:** OT/ICS Protocols (`J1`), SCADA & Plant Defence (`J2`).
- **Key Topics:** Purdue Model, Modbus/DNP3/OPC-UA, PLC security, Air-gapped network monitoring, Critical infrastructure resilience.
- **Prerequisites:** `B1`, `B2`, `I2`.

### Branch K: Artificial Intelligence & Cybersecurity
- **Subbranches:** AI for Cyber Defence & Offence (`K1`), Adversarial ML (`K2`), LLM & Agentic Security (`K3`), AI Governance (`K4`).
- **Key Topics:** ML-based anomaly detection, Automated triage, Evasion/poisoning/model extraction attacks, OWASP Top 10 for LLMs (prompt injection, indirect injection, tool misuse), AI risk frameworks (NIST AI RMF).
- **Prerequisites:** `A6`, `E2`, `F2`.

### Branch L: Specialised & Emerging Domains (Defence & National Security)
- **Subbranches:** Defence & Military Cyber (`L1`), Indian National Security & DRDO (`L2`), Emerging Tech (`L3`).
- **Key Topics:** Cyber defence architecture, Cross-domain guards, Critical infrastructure & C4ISR resilience, DRDO/CERT-In/NCIIPC frameworks, Quantum-safe migration.
- **Prerequisites:** `B4`, `E5`, `G1`, `H4`, `J2`.

---

## 3. Tools, Certifications & Resources Mapping

| Level | Core Tools | Target Certifications | Free & Paid Resources |
|---|---|---|---|
| **L1–L2** | Wireshark, Nmap, tcpdump, Bash, Python, Git, VirtualBox/VMware | CompTIA Security+, ISC2 CC, Cisco CCST | TryHackMe (Pre-Security), Professor Messer, OverTheWire, Linux Journey |
| **L3** | Burp Suite, Metasploit, Splunk/Wazuh, Sigma, YARA, Docker | eJPT, CompTIA CySA+, AWS SAA, PNPT | Hack The Box, PortSwigger Web Security Academy, Blue Team Labs Online |
| **L4** | BloodHound, Ghidra, Volatility, Suricata, Trivy, Terraform | OSCP, BTL1/BTL2, AWS Security Specialty, CKS | SANS Cyber Aces, Malware Unicorn, DFIR Report, CloudSecDocs |
| **L5–L6** | AFL++, Frida, QEMU, Binwalk, MISP, Custom AI/RAG Agents | OSEP/OSED, CISSP, CISM, SABSA, GIAC (GXPN/GCFA) | NIST SPs, MITRE ATT&CK, arXiv/IEEE/USENIX Security papers, DRDO/CERT-In advisories |

---

## 4. AI + Cybersecurity Mapping (`Roadmap.txt` §8)

- **Where AI Excels:** Log triage & alert correlation, Sigma/YARA rule drafting, code review & SAST triage, OSINT summarisation, phishing analysis, and boilerplate exploit/script generation.
- **Human-in-the-Loop Requirement:** Reviewing AI-generated code for subtle logic/security bugs, validating exploitability, avoiding false-positive/false-negative traps in detection rules.
- **AI Limitations:** Hallucinated CVEs/citations, inability to reason reliably about novel physical/hardware side-channels without telemetry, context-window limits on massive codebases, and susceptibility to adversarial prompt injection.

---

## 5. Career, Earning & Defence Readiness (`Roadmap.txt` §12, §14, §15)

- **L3+ (Intermediate):** Bug bounty (web/API scopes), junior SOC/pentest internships, technical writing.
- **L4+ (Advanced):** Freelance security audits, red/blue team roles, cloud security engineering.
- **L5–L6 (Specialist/Architect):** Independent consulting, vulnerability research, Defence/DRDO-aligned R&D, national critical infrastructure architecture.
