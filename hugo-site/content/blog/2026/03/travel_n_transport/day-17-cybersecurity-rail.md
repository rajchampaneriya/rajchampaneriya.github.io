---
title: "The Hack That Stops a Nation: Cybersecurity in Rail Operations"
date: 2026-04-04
draft: false
slug: "day-17-cybersecurity-rail"
tags: ["cybersecurity", "OT-security", "SOCI-Act", "critical-infrastructure", "IBM-security", "rail-signalling", "rail-freight", "rail-industry", "rail-economics", "infrastructure"]
categories: ["Industry Experience"]
disclaimer: true
series: ["Australian Rail Deep Dive"]
summary: "Everyone knows cybersecurity is important. But what if, in rail, a cyber breach doesn't only steal data, it stops trains, halts freight, and puts passengers at physical risk? Day 17 maps the attack surface you can't afford to ignore."
weight: 17
ShowToc: true
audio: "/blog/2026/03/travel_n_transport/assests/day17-audio.wav"
---

<div class="content-callout">

> **Day 17 of [Australian Rail Series](https://rajc.work/projects/travel-and-transport/)**
>
> Everyone knows cybersecurity matters. But what if, in rail, the consequences of a breach are measured in trains that stop, freight that doesn't move, and passengers in physical danger?

</div>

## The story

Everyone knows [cybersecurity](https://en.wikipedia.org/wiki/Computer_security) is important. It protects data. It prevents fraud. It keeps businesses running. These are standard facts, recited in boardrooms and security awareness training sessions around the world.

But what if the standard framing is dangerously inadequate for rail?

In most industries, a cybersecurity breach means data is stolen, services are interrupted, or money is lost. In rail, a [cyberattack](https://en.wikipedia.org/wiki/Cyberattack) on [signalling systems](https://en.wikipedia.org/wiki/Railway_signalling) could cause collisions. An attack on [train management systems](https://en.wikipedia.org/wiki/European_Train_Control_System) could halt entire [freight networks](https://en.wikipedia.org/wiki/Freight_rail_transport), disrupting national [supply chains](https://en.wikipedia.org/wiki/Supply_chain). An attack on [operational technology](https://en.wikipedia.org/wiki/Operational_technology) creates more than a headline. It creates physical danger.

This is the reversal: rail cybersecurity isn't an [IT](https://en.wikipedia.org/wiki/Information_technology) problem that happens to involve trains. It's a **safety problem** that happens to involve computers. And the rapid [digitisation](https://en.wikipedia.org/wiki/Digitization) making rail smarter, from [IoT](https://en.wikipedia.org/wiki/Internet_of_things) sensors and [cloud analytics](https://en.wikipedia.org/wiki/Cloud_computing) to digital signalling and [remote monitoring](https://en.wikipedia.org/wiki/Remote_monitoring), is simultaneously making it more vulnerable.

The industry is bridging an [air gap](https://en.wikipedia.org/wiki/Air_gap_(networking)) that kept operational technology safe for decades. The question is whether it's building a new wall as fast as it's demolishing the old one.

---

## Day 17 in pictures

A few visuals for the post.

{{< screenshot_carousel images="/blog/2026/03/travel_n_transport/assests/day17/image1.png, /blog/2026/03/travel_n_transport/assests/day17/image2.png, /blog/2026/03/travel_n_transport/assests/day17/image3.png" interval="4" size="1920x1440" >}}

---

## The deep dive: 8 questions

<div class="deep-dive-question scroll-reveal">

### Why does IT and OT convergence dramatically expand the attack surface for critical national infrastructure?

Rail systems are **[critical national infrastructure](https://en.wikipedia.org/wiki/Critical_infrastructure)**. The convergence of two historically separate domains creates the risk:

- **[IT](https://en.wikipedia.org/wiki/Information_technology) (Information Technology)** covers business systems: email, [ERP](https://en.wikipedia.org/wiki/Enterprise_resource_planning), financial systems, [Maximo](https://www.ibm.com/products/maximo)
- **[OT](https://en.wikipedia.org/wiki/Operational_technology) (Operational Technology)** controls physical processes: [signalling](https://en.wikipedia.org/wiki/Railway_signalling), [train management](https://en.wikipedia.org/wiki/European_Train_Control_System), [SCADA](https://en.wikipedia.org/wiki/SCADA), track monitoring sensors

Historically, OT was **[air-gapped](https://en.wikipedia.org/wiki/Air_gap_(networking))**, physically disconnected from any network. A hacker couldn't reach a signalling system because there was no digital path to it.

[Digitisation](https://en.wikipedia.org/wiki/Digitization) is bridging that gap. [IoT](https://en.wikipedia.org/wiki/Internet_of_things) sensors on track assets connect to [cloud analytics](https://en.wikipedia.org/wiki/Cloud_computing) platforms. [Remote monitoring](https://en.wikipedia.org/wiki/Remote_monitoring) systems access operational technology over networks. [ETCS](https://en.wikipedia.org/wiki/European_Train_Control_System) digital signalling replaces hardwired systems with software. Each connection creates functionality *and* vulnerability simultaneously.

</div>

<div class="deep-dive-question scroll-reveal">

### How does bridging the air gap create vulnerabilities where none previously existed?

The [air gap](https://en.wikipedia.org/wiki/Air_gap_(networking)) was crude but effective. No network connection means no network attack. Now consider the modern rail operations centre:

| System | Connected to | Vulnerability created |
|--------|------------|---------------------|
| [IoT](https://en.wikipedia.org/wiki/Internet_of_things) track sensors | [Cloud analytics](https://en.wikipedia.org/wiki/Cloud_computing) platform | Data interception, [sensor spoofing](https://en.wikipedia.org/wiki/Spoofing_attack) |
| [SCADA](https://en.wikipedia.org/wiki/SCADA) signalling | Remote monitoring dashboard | Unauthorised access to train control |
| Mobile maintenance apps | [Workforce management](https://en.wikipedia.org/wiki/Workforce_management) system | Device compromise, [credential theft](https://en.wikipedia.org/wiki/Credential_stuffing) |
| [Digital twin](https://en.wikipedia.org/wiki/Digital_twin) platform | Multiple data sources | [Data integrity](https://en.wikipedia.org/wiki/Data_integrity) attacks |
| Passenger information | Internet-facing systems | [DDoS](https://en.wikipedia.org/wiki/Denial-of-service_attack), defacement |

Each connection was built for operational benefit. Each also created an [attack vector](https://en.wikipedia.org/wiki/Attack_vector) that didn't exist when the system was isolated. The challenge is capturing digitisation's benefits while managing the cybersecurity risks it introduces.

</div>

<div class="deep-dive-question scroll-reveal">

### Why did the Danish rail attack expose the entire sector's supply chain vulnerability?

Key threats to rail [cybersecurity](https://en.wikipedia.org/wiki/Computer_security):

- **[Ransomware](https://en.wikipedia.org/wiki/Ransomware):** encrypting operational systems to extort payment. In 2022, a [ransomware attack on Danish rail operator DSB's subcontractor Supeo](https://www.securityweek.com/cyberattack-causes-trains-stop-denmark/) forced trains to stop because drivers couldn't access their safety-critical app.
- **[State-sponsored attacks](https://en.wikipedia.org/wiki/Cyberwarfare):** targeting [critical infrastructure](https://en.wikipedia.org/wiki/Critical_infrastructure) for geopolitical objectives
- **[Supply chain compromises](https://en.wikipedia.org/wiki/Supply_chain_attack):** [malware](https://en.wikipedia.org/wiki/Malware) embedded in third-party software updates
- **[Insider threats](https://en.wikipedia.org/wiki/Insider_threat):** disgruntled employees with system access
- **[Denial-of-service](https://en.wikipedia.org/wiki/Denial-of-service_attack):** overwhelming passenger information and ticketing systems

The Danish attack was revelatory: the attackers didn't target DSB directly. They targeted a **subcontractor**, a pattern the [ENISA Railway Cybersecurity report](https://www.enisa.europa.eu/publications/railway-cybersecurity) identifies as a growing risk across European rail. The lesson is that rail cybersecurity extends beyond the operator's network to every vendor, supplier, and partner in the digital ecosystem. The [Australian Cyber Security Centre](https://www.cyber.gov.au/) (ACSC) classifies rail as a "system of national significance" requiring stronger security measures, and the [CISA TSA Security Directives](https://www.tsa.gov/for-industry/surface-transportation) for surface transportation operators mandate similar supply chain controls in the US.

</div>

<div class="deep-dive-question scroll-reveal">

### How does the SOCI Act raise the regulatory bar for rail cybersecurity?

The **[Security of Critical Infrastructure Act 2018](https://www.legislation.gov.au/Details/C2022C00160)** ([SOCI Act](https://en.wikipedia.org/wiki/Security_of_Critical_Infrastructure_Act_2018), amended 2022) mandates:

- [Risk management](https://en.wikipedia.org/wiki/Risk_management) programs for [critical infrastructure](https://en.wikipedia.org/wiki/Critical_infrastructure) assets
- Incident reporting to the [Australian Signals Directorate](https://en.wikipedia.org/wiki/Australian_Signals_Directorate) within specified timeframes
- Government-assisted response powers during significant cyber incidents

[ONRSR](https://www.onrsr.com.au/) is incorporating [cyber risk](https://en.wikipedia.org/wiki/Cyber_risk_quantification) into **[Safety Management System](https://en.wikipedia.org/wiki/Safety_management_system)** requirements, meaning cybersecurity isn't only an IT compliance issue but a safety obligation. The [Australian Government's 2023-2030 Cyber Security Strategy](https://www.homeaffairs.gov.au/about-us/our-portfolios/cyber-security/strategy/2023-2030-australian-cyber-security-strategy) further raises the bar for critical infrastructure operators.

Non-compliance isn't just a regulatory risk. It's a demonstration that the operator hasn't identified a threat that could physically endanger the people on its network.

</div>

<div class="deep-dive-question scroll-reveal">

### Why is network segmentation the foundational first step?

Best-practice cybersecurity for rail follows a layered framework:

| Layer | Purpose |
|-------|---------|
| **[Network segmentation](https://en.wikipedia.org/wiki/Network_segmentation)** | Isolate OT from IT and internet, so a breach in one zone cannot spread |
| **[Asset inventory](https://en.wikipedia.org/wiki/IT_asset_management)** | Know every connected device and its software version |
| **[Continuous monitoring](https://en.wikipedia.org/wiki/Continuous_monitoring)** | Detect anomalous behaviour on OT networks in real-time |
| **[Patch management](https://en.wikipedia.org/wiki/Patch_(computing))** | Update systems without disrupting live operations |
| **[Incident response](https://en.wikipedia.org/wiki/Computer_security_incident_management) planning** | Rehearse response to cyber events before they happen |
| **[Supply chain security](https://en.wikipedia.org/wiki/Supply_chain_attack)** | Vet vendor access and software integrity |

This mirrors the [NIST Cybersecurity Framework](https://www.nist.gov/cyberframework) (CSF 2.0) adapted for OT environments, and aligns with the [IEC 62443](https://www.isa.org/standards-and-publications/isa-standards/isa-iec-62443-series-of-standards) series, the international standard for industrial automation and control system security. [Network segmentation](https://en.wikipedia.org/wiki/Network_segmentation), often implemented using the [Purdue Model](https://en.wikipedia.org/wiki/Purdue_Enterprise_Reference_Architecture) for industrial control systems, is foundational. Without it, a single breach propagates across the entire network and compromises every other layer.

</div>

<div class="deep-dive-question scroll-reveal">

### How can maintainers capture digitisation's benefits while managing cyber risk?

Every digital upgrade adds a potential vulnerability:

| Digital upgrade | Operational benefit | Cyber risk |
|-------------------|-------------------|-----------|
| [IoT](https://en.wikipedia.org/wiki/Internet_of_things) sensors on track | Real-time [condition monitoring](https://en.wikipedia.org/wiki/Condition_monitoring) | Data interception, [sensor spoofing](https://en.wikipedia.org/wiki/Spoofing_attack) |
| Mobile maintenance apps | Paperless work orders | Device compromise |
| [Cloud analytics](https://en.wikipedia.org/wiki/Cloud_computing) | [Predictive maintenance](https://en.wikipedia.org/wiki/Predictive_maintenance) | Unauthorised data access |
| [Remote monitoring](https://en.wikipedia.org/wiki/Remote_monitoring) | Reduced site visits | Unauthorised operational control |
| [Digital twin](https://en.wikipedia.org/wiki/Digital_twin) platforms | Asset simulation | [Data integrity](https://en.wikipedia.org/wiki/Data_integrity) manipulation |

The answer isn't to avoid digitisation. It's to **design security into every digital upgrade from the start**. [Security by design](https://en.wikipedia.org/wiki/Secure_by_design) is cheaper than security by retrofit. And in a safety-critical environment, retrofit may come too late.

</div>

<div class="deep-dive-question scroll-reveal">

### Why is IBM X-Force's transportation-sector threat intelligence uniquely valuable?

[IBM Security](https://www.ibm.com/security) provides a comprehensive rail cybersecurity stack:

- **[QRadar SIEM](https://www.ibm.com/products/qradar-siem):** [threat detection](https://en.wikipedia.org/wiki/Intrusion_detection_system) and response across IT *and* OT environments
- **[X-Force](https://www.ibm.com/x-force) threat intelligence:** specific to transportation sector [attack vectors](https://en.wikipedia.org/wiki/Attack_vector) and [threat actors](https://en.wikipedia.org/wiki/Threat_actor)
- **[IBM Security Guardium](https://www.ibm.com/products/guardium):** data protection for sensitive operational and passenger data
- **[IBM Consulting](https://www.ibm.com/consulting):** cybersecurity strategy and [SOCI Act](https://en.wikipedia.org/wiki/Security_of_Critical_Infrastructure_Act_2018) compliance assessments
- **[Managed security services](https://en.wikipedia.org/wiki/Managed_security_service):** 24/7 monitoring for operators who lack internal [SOC](https://en.wikipedia.org/wiki/Security_operations_center) capability

The **[2024 X-Force Threat Intelligence Index](https://www.ibm.com/reports/threat-intelligence)** identified transportation as one of the **top-5 targeted sectors** for [cyberattacks](https://en.wikipedia.org/wiki/Cyberattack) globally. [IBM](https://en.wikipedia.org/wiki/IBM)'s OT security expertise spans manufacturing, energy, and transport, and translates directly to rail's unique requirements.

</div>

<div class="deep-dive-question scroll-reveal">

### Why must rail build cybersecurity capabilities now for threats that are still emerging?

Emerging challenges that today's defences may not withstand:

1. **[ETCS](https://en.wikipedia.org/wiki/European_Train_Control_System) deployment** creates a software-defined signalling [attack surface](https://en.wikipedia.org/wiki/Attack_surface) replacing hardwired safety
2. **[Autonomous train operations](https://en.wikipedia.org/wiki/Automatic_train_operation)** require impenetrable control system integrity
3. **[Quantum computing](https://en.wikipedia.org/wiki/Quantum_computing)** threatens current [encryption](https://en.wikipedia.org/wiki/Encryption) standards that protect rail communications. [NIST's Post-Quantum Cryptography standardisation](https://www.nist.gov/pqcrypto) is racing to provide replacements
4. **[AI-powered attacks](https://en.wikipedia.org/wiki/Artificial_intelligence_in_cybersecurity)** become more sophisticated, faster, and harder to detect
5. **Regulatory requirements** continue tightening under [SOCI Act](https://en.wikipedia.org/wiki/Security_of_Critical_Infrastructure_Act_2018) amendments

Rail must build cybersecurity capabilities **now** for threats that are still emerging. This is [defence in depth](https://en.wikipedia.org/wiki/Defense_in_depth_(computing)) by design, not defence by reaction. The organisations that treat cybersecurity as an ongoing investment, not a one-time compliance exercise, will be the ones still operating safely when the [threat environment](https://en.wikipedia.org/wiki/Threat_(computer)) shifts.

</div>

---

## Synthesis

[Cybersecurity](https://en.wikipedia.org/wiki/Computer_security) in rail is a domain where the stakes are uniquely high. Unlike most industries where a breach means [data loss](https://en.wikipedia.org/wiki/Data_loss), a rail cyber incident can mean physical danger, [supply chain](https://en.wikipedia.org/wiki/Supply_chain) disruption, and [national security](https://en.wikipedia.org/wiki/National_security) risk. Australian rail's rapid [digitisation](https://en.wikipedia.org/wiki/Digitization) is creating operational benefits but simultaneously expanding the [attack surface](https://en.wikipedia.org/wiki/Attack_surface). The regulatory response ([SOCI Act](https://en.wikipedia.org/wiki/Security_of_Critical_Infrastructure_Act_2018), [ONRSR](https://www.onrsr.com.au/) cyber requirements) is tightening, making cybersecurity compliance both a safety obligation and a legal requirement.

The connections to earlier themes are direct: [data and analytics](https://en.wikipedia.org/wiki/Data_analysis) capabilities ([Day 15](/blog/2026/03/travel_n_transport/day-15-data-analytics-rail/)) provide the monitoring foundation for detecting [anomalous behaviour](https://en.wikipedia.org/wiki/Anomaly_detection). The [sustainability investments](https://en.wikipedia.org/wiki/Sustainability) ([Day 16](/blog/2026/03/travel_n_transport/day-16-sustainability-decarbonization/)) that drive [IoT](https://en.wikipedia.org/wiki/Internet_of_things) and [cloud](https://en.wikipedia.org/wiki/Cloud_computing) adoption simultaneously expand the attack surface. And the [workforce skills gap](https://en.wikipedia.org/wiki/Skills_gap) ([Day 12](/blog/2026/03/travel_n_transport/day-12-rail-workforce-skills/)) is acute in cybersecurity, where specialised [OT security](https://en.wikipedia.org/wiki/Operational_technology) talent is exceptionally scarce.

The uncomfortable truth is that the same [digital transformation](https://en.wikipedia.org/wiki/Digital_transformation) that makes rail smarter makes it more vulnerable. Managing that paradox requires [security architecture](https://en.wikipedia.org/wiki/Information_security) that's as sophisticated as the operational technology it protects.

---

## Vocabulary spotlight

| Term | Definition |
|------|-----------|
| **[IT and OT convergence](https://en.wikipedia.org/wiki/Operational_technology)** | Integration of [Information Technology](https://en.wikipedia.org/wiki/Information_technology) (business systems) and [Operational Technology](https://en.wikipedia.org/wiki/Operational_technology) (train control, [signalling](https://en.wikipedia.org/wiki/Railway_signalling), [SCADA](https://en.wikipedia.org/wiki/SCADA)) networks, creating new cybersecurity [attack surfaces](https://en.wikipedia.org/wiki/Attack_surface) |
| **[SOCI Act](https://en.wikipedia.org/wiki/Security_of_Critical_Infrastructure_Act_2018)** | Australia's [Security of Critical Infrastructure Act 2018](https://www.legislation.gov.au/Details/C2022C00160) (amended 2022), mandating cybersecurity [risk management](https://en.wikipedia.org/wiki/Risk_management) for [critical infrastructure](https://en.wikipedia.org/wiki/Critical_infrastructure) including rail |
| **[Network segmentation](https://en.wikipedia.org/wiki/Network_segmentation)** | Dividing a network into isolated zones so a breach in one cannot spread to others, critical for protecting train control systems |
| **[Air gap](https://en.wikipedia.org/wiki/Air_gap_(networking))** | A physical isolation between a secure network and unsecured networks (including the internet), historically used to protect [OT](https://en.wikipedia.org/wiki/Operational_technology) systems from [cyberattacks](https://en.wikipedia.org/wiki/Cyberattack) |
| **[Ransomware](https://en.wikipedia.org/wiki/Ransomware)** | [Malware](https://en.wikipedia.org/wiki/Malware) that encrypts systems and demands payment for decryption, particularly dangerous when targeting safety-critical [rail operations](https://en.wikipedia.org/wiki/Rail_transport) |
| **[NIST Cybersecurity Framework](https://www.nist.gov/cyberframework)** | A set of guidelines developed by the [National Institute of Standards and Technology](https://www.nist.gov/) for managing and reducing [cybersecurity risk](https://en.wikipedia.org/wiki/Cyber_risk_quantification), widely adopted for [critical infrastructure](https://en.wikipedia.org/wiki/Critical_infrastructure) protection |
| **[IEC 62443](https://www.isa.org/standards-and-publications/isa-standards/isa-iec-62443-series-of-standards)** | International standard series for industrial automation and control system (IACS) security, defining security levels and zones applicable to rail [OT](https://en.wikipedia.org/wiki/Operational_technology) environments |
| **[Purdue Model](https://en.wikipedia.org/wiki/Purdue_Enterprise_Reference_Architecture)** | A reference architecture for industrial control systems that defines hierarchical network zones (Levels 0-5), used to design [network segmentation](https://en.wikipedia.org/wiki/Network_segmentation) strategies that isolate safety-critical rail OT from enterprise IT |

---

## Micro signal

> **Lynch Lens:** The key micro-metric is **"OT asset visibility"**, what percentage of [operational technology](https://en.wikipedia.org/wiki/Operational_technology) devices on a rail network are inventoried, monitored, and patched. The [Dragos ICS/OT Cybersecurity Year in Review](https://www.dragos.com/year-in-review/) consistently finds that most industrial operators, including rail, can account for less than 60% of their connected OT assets. You can't secure what you can't see. The companies that solve OT [asset visibility](https://en.wikipedia.org/wiki/IT_asset_management) will own the rail cybersecurity market.

---

## Macro signal

> **Druckenmiller Lens:** The macro trend is **regulatory acceleration meets expanding attack surface**. Every [IoT](https://en.wikipedia.org/wiki/Internet_of_things) sensor deployed, every [cloud](https://en.wikipedia.org/wiki/Cloud_computing) connection established, every [ETCS](https://en.wikipedia.org/wiki/European_Train_Control_System) digital signalling upgrade installed creates new [attack vectors](https://en.wikipedia.org/wiki/Attack_vector), while the [SOCI Act](https://en.wikipedia.org/wiki/Security_of_Critical_Infrastructure_Act_2018) and [Essential Eight](https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight) mandates tighten compliance requirements annually. Rail operators who treat cybersecurity as a one-time compliance exercise will face compounding risk. Those who invest in [security by design](https://en.wikipedia.org/wiki/Secure_by_design), embedding cybersecurity architecture into every digital upgrade from inception, will avoid the catastrophic costs of retrofit and breach response. The macro bet is that [OT cybersecurity](https://en.wikipedia.org/wiki/Operational_technology) in [critical infrastructure](https://en.wikipedia.org/wiki/Critical_infrastructure) is a multi-decade growth sector, and the organisations that build capability now will define the standards everyone else follows.

---

## In the news

**The [Australian Signals Directorate](https://www.cyber.gov.au/about-us) (ASD) releases new [Essential Eight Maturity Model](https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model) compliance guidelines** for rail operators in early 2026, mandating [patch management](https://en.wikipedia.org/wiki/Patch_(computing)) and [multi-factor authentication](https://en.wikipedia.org/wiki/Multi-factor_authentication) for all train control and [signalling systems](https://en.wikipedia.org/wiki/Railway_signalling) within 12 months. This follows the ASD's [Annual Cyber Threat Report](https://www.cyber.gov.au/about-us/reports-and-statistics/annual-cyber-threat-report) which identified critical infrastructure as facing escalating nation-state targeting.

---

## Sources

| Type | Source |
|------|--------|
| IBM | [IBM Security](https://www.ibm.com/security): *[X-Force Threat Intelligence Index 2024](https://www.ibm.com/reports/threat-intelligence): Transportation Sector Insights* |
| IBM | [IBM QRadar SIEM](https://www.ibm.com/products/qradar-siem): *"Threat Detection for IT and OT Environments"* |
| IBM | [IBM Institute for Business Value](https://www.ibm.com/thought-leadership/institute-business-value): *"Securing Operational Technology in Transportation"* (2024) |
| Government | [Australian Cyber Security Centre](https://www.cyber.gov.au/): *"Critical Infrastructure Cyber Security Assessment"* |
| Government | [Security of Critical Infrastructure Act 2018](https://www.legislation.gov.au/Details/C2022C00160): Legislation text |
| Industry | [ONRSR](https://www.onrsr.com.au/): *"Cyber Security in Rail Safety Management"* |
| Standards | [NIST Cybersecurity Framework](https://www.nist.gov/cyberframework): *"Framework for Improving Critical Infrastructure Cybersecurity"* (CSF 2.0) |
| Standards | [IEC 62443](https://www.isa.org/standards-and-publications/isa-standards/isa-iec-62443-series-of-standards): *"Industrial Automation and Control Systems Security"* (ISA/IEC) |
| Standards | [NIST Post-Quantum Cryptography](https://www.nist.gov/pqcrypto): *"Post-Quantum Cryptography Standardization"* |
| Research | [ENISA](https://www.enisa.europa.eu/publications/railway-cybersecurity): *"Railway Cybersecurity: Good Practices for the Railway Sector"* |
| Research | [Dragos ICS/OT Year in Review](https://www.dragos.com/year-in-review/): *"OT/ICS Cybersecurity Year in Review"* |
| Regulation | [CISA / TSA Security Directives](https://www.tsa.gov/for-industry/surface-transportation): *"Surface Transportation Cybersecurity Requirements"* (US reference) |
| Incident | [SecurityWeek: Danish Rail Cyberattack](https://www.securityweek.com/cyberattack-causes-trains-stop-denmark/): *"Cyberattack Causes Trains to Stop in Denmark"* (2022) |

---

**Next:** [A Tale of Four Railways: International Comparisons](/blog/2026/03/travel_n_transport/day-18-international-rail-comparisons/) · *A familiar question, "how does Australia compare?", leads to an unexpected discovery: no single country has it figured out.*
