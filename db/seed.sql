-- Phase 6: Idempotent Seed Script for PostgreSQL (db/schema.sql)

-- 1. Learning Levels (L1 - L6)
INSERT INTO learning_levels (code, name, description, sort_order) VALUES
  ('L1', 'Absolute Beginner', 'Computer & networking basics, OS navigation, basic scripting', 1),
  ('L2', 'Foundation', 'Core security principles, Linux/Windows internals, TCP/IP, crypto basics', 2),
  ('L3', 'Intermediate', 'Applied offensive/defensive workflows, web/API security, SIEM, cloud basics', 3),
  ('L4', 'Advanced', 'Adversary emulation, detection engineering, exploit dev, cloud/K8s security', 4),
  ('L5', 'Specialist', 'Deep domain mastery (OT/ICS, firmware/hardware, AI security, PQC, red team)', 5),
  ('L6', 'Architect / Researcher', 'Enterprise/defence security architecture, novel research, national security', 6)
ON CONFLICT (code) DO NOTHING;

-- 2. All 12 Cybersecurity Branches (A - L)
INSERT INTO branches (code, slug, title, description, sort_order) VALUES
  ('A', 'foundations', 'Computer Science & Technical Foundations', 'Computer architecture, OS internals, TCP/IP, crypto math, databases, programming.', 1),
  ('B', 'network-security', 'Network Security', 'Firewalls, IDS/IPS, VPNs, segmentation, Zero Trust, traffic analysis.', 2),
  ('C', 'system-security', 'System & Endpoint Security', 'OS hardening, EDR, kernel & memory security, privilege escalation, TPM.', 3),
  ('D', 'offensive-security', 'Offensive Security', 'Pentesting, web/API, Active Directory, exploit dev, reverse engineering, red teaming.', 4),
  ('E', 'defensive-security', 'Defensive Security', 'SOC, SIEM, detection engineering, DFIR, malware analysis, threat hunting.', 5),
  ('F', 'application-security', 'Application & Software Security', 'Secure SDLC, OWASP, IAM, DevSecOps, software supply chain, containers.', 6),
  ('G', 'cloud-security', 'Cloud & Infrastructure Security', 'AWS/Azure/GCP IAM, IaC security, Kubernetes, serverless, multi-cloud.', 7),
  ('H', 'cryptography', 'Cryptography & Data Security', 'Symmetric/asymmetric, PKI, TLS 1.3, ZKPs, homomorphic & post-quantum crypto.', 8),
  ('I', 'hardware-iot', 'Hardware, Embedded & IoT Security', 'JTAG/UART, firmware extraction, RTOS, BLE/Zigbee, automotive CAN bus.', 9),
  ('J', 'ot-ics-security', 'Industrial & Critical Infrastructure Security', 'Purdue Model, Modbus/DNP3/OPC-UA, SCADA, cyber-physical resilience.', 10),
  ('K', 'ai-cybersecurity', 'Artificial Intelligence & Cybersecurity', 'AI for defence/offence, adversarial ML, LLM security, AI governance.', 11),
  ('L', 'defence-national-security', 'Specialised & Emerging Domains (Defence & DRDO)', 'Military cyber defence, DRDO-aligned R&D, NCIIPC, quantum-safe systems.', 12)
ON CONFLICT (code) DO NOTHING;

-- 3. Core Tools
INSERT INTO tools (name, category, description, official_url) VALUES
  ('Wireshark', 'Network Analysis', 'Packet capture and protocol dissection tool', 'https://www.wireshark.org/'),
  ('Nmap', 'Reconnaissance', 'Network discovery and security auditing', 'https://nmap.org/'),
  ('Burp Suite', 'Web/API Security', 'Web application security testing proxy', 'https://portswigger.net/burp'),
  ('Wazuh', 'SIEM / XDR', 'Open-source threat detection and compliance', 'https://wazuh.com/'),
  ('Ghidra', 'Reverse Engineering', 'NSA software reverse engineering framework', 'https://ghidra-sre.org/'),
  ('MISP', 'Threat Intelligence', 'Open-source threat intelligence sharing platform', 'https://www.misp-project.org/')
ON CONFLICT (name) DO NOTHING;

-- 4. Core Certifications
INSERT INTO certifications (code, name, provider, official_url) VALUES
  ('SEC+', 'CompTIA Security+', 'CompTIA', 'https://www.comptia.org/certifications/security'),
  ('OSCP', 'OffSec Certified Professional', 'OffSec', 'https://www.offsec.com/courses/pen-200/'),
  ('BTL1', 'Blue Team Level 1', 'Security Blue Team', 'https://www.securityblue.team/certifications/blue-team-level-1'),
  ('CISSP', 'Certified Information Systems Security Professional', 'ISC2', 'https://www.isc2.org/certifications/cissp'),
  ('SABSA', 'SABSA Chartered Security Architect', 'SABSA Institute', 'https://sabsa.org/')
ON CONFLICT (code) DO NOTHING;
