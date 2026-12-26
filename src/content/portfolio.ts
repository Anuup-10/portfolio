import type { PortfolioContent } from './types';

/* ─────────────────────────────────────────────────────────────────────────────
 * ANUP.EXE — CONTENT SOURCE OF TRUTH
 *
 * Edit this file to update the site. Nothing here is hidden in components.
 *
 * PLACEHOLDERS TO FILL IN (all optional — the UI degrades gracefully):
 *   - contact.email      → your public email address (currently null → shows a hint)
 *   - contact.linkedin   → your LinkedIn URL (currently null → shows a hint)
 *   - projects[] GuideMyAdventure.repoUrl / demoUrl → live URL once you have one
 *   - journey[].period   → dates you can confirm (leave null where unknown)
 *   - certifications[]   → add entries only when you actually hold them
 *   - owner.status.openToOpportunities → set true ONLY if you are ready to show the status badge
 *
 * ACCURACY RULES USED THROUGHOUT THIS FILE:
 *   - No employer, job title, years of experience, certification or award is claimed
 *     unless it was supplied by the owner.
 *   - "hands-on" / "familiar" labels are a starting point — adjust them to match reality.
 *   - All investigation cases are ILLUSTRATIVE, SANITISED scenarios using documentation
 *     IP ranges (RFC 5737) and reserved domains (RFC 2606). They are not real incidents.
 *   - Links point only to real, verified URLs. Missing links are null + placeholder text.
 * ───────────────────────────────────────────────────────────────────────────── */

export const ILLUSTRATIVE_DISCLAIMER =
  'Illustrative, sanitised scenario. Not a real customer incident and not a record of a live engagement — exercises are practised only against an isolated lab environment. IP addresses use documentation ranges (RFC 5737) and domains use reserved names (RFC 2606). No confidential logs, customer data, internal infrastructure or private detection rules are reproduced.';

const CONTACT_ENDPOINT: string | null =
  (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined)?.trim() || null;

export const portfolio: PortfolioContent = {
  contactEndpoint: CONTACT_ENDPOINT,

  owner: {
    name: 'Anup Bhandari',
    alias: 'ANUP.EXE',
    tagline: 'The Digital Nerve Center',
    headlineLead: 'I explore the space between',
    headlineAccent: 'signal & threat.',
    intro:
      "I'm Anup Bhandari, a cybersecurity enthusiast focused on security operations, threat detection, SIEM technologies, and network security.",
    role: 'Cybersecurity Enthusiast · SOC · SIEM · Incident Response',
    location: 'Nepal',
    status: {
      // Shown only after the owner confirms availability. Keep false until then.
      openToOpportunities: false,
      label: 'Open to professional opportunities',
    },
  },

  identity: {
    label: 'Identity',
    heading: 'Behind the signal',
    paragraphs: [
      "I'm Anup Bhandari, a cybersecurity enthusiast from Nepal, studying toward a Bachelor of Computer Science at Texas College of Management & IT, specializing in Cyber Security & Network Technology.",
      'My focus sits in security operations: watching alerts arrive, separating noise from signal, following an event chain across logs, and writing down what happened in a way someone else can act on. Alongside that I spend time on network security, endpoint telemetry, threat intelligence, incident response and web application attacks.',
      'I also build on the web — most recently an adventure-tourism platform, GuideMyAdventure — which gives me a practical feel for how web applications are put together and, as a result, how they break.',
    ],
    interests: [
      'Security Operations (SOC)',
      'SIEM Engineering',
      'Threat Hunting',
      'Incident Response',
      'Network Security',
      'Endpoint Detection & Response',
      'Threat Intelligence',
      'Detection Engineering',
      'Web Application Security',
      'Security Monitoring',
    ],
    philosophy:
      'An alert is a question, not an answer. The job is to trace it back to evidence, state plainly what is known and what is not, and leave behind something that makes the next analyst faster. Detection only matters if it leads to a calm, documented response.',
    direction: [
      'Growing toward detection engineering and threat hunting on top of a solid SOC monitoring foundation.',
      'Building practical, reproducible detection and response work — like the ARTEX project — rather than collecting tool names.',
      'Keeping investigations documented: what was observed, how it was interpreted, and what would catch it next time.',
    ],
  },

  capabilities: [
    {
      id: 'siem',
      name: 'SIEM & Security Monitoring',
      blurb: 'Alert monitoring, event correlation and detection queries across SIEM platforms.',
      items: [
        {
          id: 'wazuh',
          name: 'Wazuh',
          exposure: 'hands-on',
          summary: 'Open-source SIEM/XDR used for log collection, alert triage and rule review.',
          context: 'Alert monitoring, event analysis and detection rule review (see Case 001).',
        },
        {
          id: 'fortisiem',
          name: 'FortiSIEM',
          exposure: 'hands-on',
          summary: 'SIEM console work: monitoring alerts, correlating events and reviewing queries.',
          context: 'Alert investigation and event correlation practice (see Case 001).',
        },
        {
          id: 'logrhythm',
          name: 'LogRhythm',
          exposure: 'familiar',
          summary: 'SIEM platform for log management, monitoring and case workflows.',
          context: 'Familiarity through study and exposure to SIEM concepts.',
        },
        {
          id: 'mitre',
          name: 'MITRE ATT&CK',
          exposure: 'hands-on',
          summary: 'Adversary tactic/technique framework used to map alerts and organise detections.',
          context: 'Mapping findings to techniques in cases and the ARTEX project.',
        },
      ],
    },
    {
      id: 'endpoint',
      name: 'Endpoint Security',
      blurb: 'Reading host telemetry and EDR detections to understand what a process actually did.',
      items: [
        {
          id: 'crowdstrike',
          name: 'CrowdStrike Falcon',
          exposure: 'hands-on',
          summary: 'EDR console for reviewing detections, process trees and host activity.',
          context: 'Endpoint security investigation and CrowdStrike detection analysis (see Case 004).',
        },
      ],
    },
    {
      id: 'systems',
      name: 'Operating Systems',
      blurb: 'Working inside the host: the logs, processes and services investigations are built on.',
      items: [
        {
          id: 'windows',
          name: 'Windows',
          exposure: 'hands-on',
          summary: 'Primary investigation environment: event logs, processes, services, registry.',
          context: 'Endpoint analysis, Sysmon event review and lab work.',
        },
        {
          id: 'linux',
          name: 'Linux',
          exposure: 'hands-on',
          summary: 'Server-side logs, SSH authentication and web server activity.',
          context: 'SSH connection investigations and lab server analysis (see Cases 002, 003).',
        },
      ],
    },
    {
      id: 'network',
      name: 'Network Security',
      blurb: 'Watching traffic for reconnaissance, unauthorised connections and C2 patterns.',
      items: [
        {
          id: 'suricata',
          name: 'Suricata',
          exposure: 'familiar',
          summary: 'Network IDS/IPS for signature and anomaly-based traffic alerts.',
          context: 'Used as the network sensor in the ARTEX lab and for scan-traffic reasoning.',
        },
        {
          id: 'network-traffic-analysis',
          name: 'Network Traffic Analysis',
          exposure: 'hands-on',
          summary: 'Reading flows and packet behaviour to explain what a connection was doing.',
          context: 'Port-scan detection and internal-to-external SSH investigation (Case 002).',
        },
        {
          id: 'firewall-monitoring',
          name: 'Firewall Monitoring',
          exposure: 'hands-on',
          summary: 'Reviewing allow/deny logs, blocked sources and unusual outbound destinations.',
          context: 'Monitoring perimeter logs for scans and suspicious outbound connections.',
        },
      ],
    },
    {
      id: 'threat-intel',
      name: 'Threat Intelligence',
      blurb: 'Turning indicators into context: what is known, how confident, and what to do about it.',
      items: [
        {
          id: 'virustotal',
          name: 'VirusTotal',
          exposure: 'hands-on',
          summary: 'Enriching IPs, domains and file hashes with multi-engine reputation data.',
          context: 'IOC analysis during investigations (Case 005).',
        },
        {
          id: 'attack-mapping',
          name: 'MITRE ATT&CK Mapping',
          exposure: 'hands-on',
          summary: 'Tying observed behaviour to tactics and techniques for reporting.',
          context: 'Used in investigation write-ups and ARTEX detection output.',
        },
        {
          id: 'cyber-kill-chain',
          name: 'Cyber Kill Chain',
          exposure: 'familiar',
          summary: 'Stage model (recon → weaponisation → … → actions) used to frame an intrusion.',
          context: 'Framing where an attacker is in the chain during triage.',
        },
      ],
    },
    {
      id: 'webappsec',
      name: 'Web Application Security',
      blurb: 'Investigating HTTP-level attacks: exploitation attempts, uploads and WAF events.',
      items: [
        {
          id: 'f5-waf',
          name: 'F5 Advanced WAF',
          exposure: 'hands-on',
          summary: 'Reviewing WAF events and attack signatures to understand blocked and passed traffic.',
          context: 'WAF attack investigation (Case 003).',
        },
        {
          id: 'palo-alto',
          name: 'Palo Alto Networks',
          exposure: 'familiar',
          summary: 'Next-generation firewall / security platform exposure for traffic and threat logs.',
          context: 'Studied and observed in security monitoring contexts.',
        },
        {
          id: 'http-investigation',
          name: 'HTTP Attack Investigation',
          exposure: 'hands-on',
          summary: 'Reading access logs and payloads for injection and file-upload attacks.',
          context: 'PHP exploitation and command injection alert analysis (Case 003).',
        },
      ],
    },
    {
      id: 'ir',
      name: 'Incident Response',
      blurb: 'Turning a confirmed alert into a calm, documented response that limits the damage and leaves a record.',
      items: [
        {
          id: 'ir-lifecycle',
          name: 'Incident Response Lifecycle',
          exposure: 'hands-on',
          summary: 'The six-phase cycle — Preparation, Identification, Containment, Eradication, Recovery, Lessons Learned — and how NIST SP 800-61 groups the same work.',
          context: 'Exercised in the ARTEX lab and walked through end-to-end in the illustrative CASE 007 dossier.',
        },
        {
          id: 'ir-playbooks',
          name: 'Playbooks & Runbooks',
          exposure: 'hands-on',
          summary: 'Written step-by-step procedures for the first actions of a response, so they stay consistent under pressure.',
          context: 'Drafted containment checklists and triage runbooks for the ARTEX lab exercises and the sample dossiers.',
        },
        {
          id: 'ir-triage',
          name: 'Alert Triage & Escalation',
          exposure: 'hands-on',
          summary: 'Deciding quickly whether an alert is noise, a true positive or an incident — and who needs to know.',
          context: 'Alert review and escalation decisions practised in the SIEM monitoring cases (Cases 001–006).',
        },
        {
          id: 'ir-containment',
          name: 'Containment & Isolation',
          exposure: 'hands-on',
          summary: 'Limiting the blast radius: isolating a host, blocking a destination and disabling a compromised account.',
          context: 'Host isolation and firewall blocking exercised in the ARTEX lab.',
        },
        {
          id: 'ir-evidence',
          name: 'Evidence Handling & Documentation',
          exposure: 'familiar',
          summary: 'Capturing artefacts in a defensible order, keeping a chain of custody, and writing the timeline down as it happens.',
          context: 'Studied through coursework and applied in lab notes; the illustrative samples follow the same habits.',
        },
        {
          id: 'ir-lessons',
          name: 'Post-Incident Review & Lessons Learned',
          exposure: 'hands-on',
          summary: 'Turning every incident into a written review: root cause, what worked, what did not, and the change that follows.',
          context: 'Post-incident review sections written for the lab exercises and the sample dossiers.',
        },
      ],
    },
  ],

  cases: [
    /* ───────────────────────── CASE 001 ───────────────────────── */
    {
      id: 'case-001',
      code: 'CASE 001',
      title: 'SIEM Monitoring and Threat Detection',
      subtitle: 'From alert queue to escalation decision',
      discipline: 'SIEM · Security Monitoring',
      summary:
        'Triaging a noisy brute-force alert and correlating it with authentication, service creation and outbound traffic events to decide whether it is an incident.',
      tags: ['Wazuh', 'FortiSIEM', 'Windows Event Logs', 'Correlation', 'MITRE ATT&CK T1110'],
      samples: [
        {
          caption: 'Illustrative Wazuh-style correlation rule (sample, not a production rule).',
          language: 'xml',
          code: `<group name="anup_exe_demo,windows,">
  <rule id="100310" level="10">
    <if_sid>60122</if_sid>
    <options>no_full_log</options>
    <description>Sample: $(win.system.computer) — logon success after repeated failures</description>
    <mitre>
      <id>T1110</id>
      <id>T1078</id>
    </mitre>
  </rule>
</group>`,
        },
        {
          caption: 'Illustrative triage query (pseudo-SIEM syntax) used to build the event timeline.',
          language: 'text',
          code: `event.category IN ("authentication","process","network")
AND host = "APP-SRV-01.lab.example.com"
AND @timestamp BETWEEN "2026-01-14T12:00:00Z" AND "2026-01-14T12:20:00Z"
| sort @timestamp asc
| columns @timestamp, event.code, user.name, source.ip, destination.ip, process.name`,
        },
      ],
      parts: {
        overview: {
          label: 'Case overview',
          paragraphs: [
            'An alert fired on a Windows application server for repeated failed logons. The task was to triage it end-to-end in the SIEM console: confirm what the alert actually represents, pull the surrounding events, and decide whether to close it as noise or escalate it as a security incident.',
            'The exercise follows a typical SOC rhythm — monitor, investigate, correlate, document, recommend.',
          ],
        },
        problem: {
          label: 'Problem statement',
          paragraphs: [
            'Failed-logon alerts are common and often benign (stale saved credentials, misconfigured services). Buried in the noise, however, the same pattern can be the opening move of an intrusion. The problem: how do you tell a brute-force attempt that succeeded from background noise, and what evidence makes that conclusion defensible?',
          ],
        },
        context: {
          label: 'Investigation context',
          paragraphs: [
            'Environment: a fictional Windows application server (APP-SRV-01) in the documentation range 192.0.2.0/24, monitored by a SIEM collecting Windows Security logs, Sysmon and firewall traffic.',
            'Samples in this dossier are simplified and use reserved names and addresses so nothing here reflects a real organisation.',
          ],
        },
        methodology: {
          label: 'Methodology',
          paragraphs: ['A repeatable triage loop, applied in order:'],
          bullets: [
            'Read the alert metadata: rule name, severity, host, first/last seen.',
            'Validate the trigger: identify the underlying event IDs and confirm they exist in the raw logs.',
            'Widen the time window and pivot on the source IP, target account and host.',
            'Build a timeline of correlated events (authentication → process → service → network).',
            'Check asset criticality and whether any change request explains the activity.',
            'Decide: true positive, false positive or benign-true-positive — and document why.',
          ],
        },
        technologies: {
          label: 'Technologies',
          paragraphs: [
            'SIEM monitoring consoles (Wazuh-style rules shown here; the same workflow applies in FortiSIEM and LogRhythm), Windows Security event logs, Sysmon, firewall logs, and MITRE ATT&CK for labelling.',
          ],
        },
        detectionLogic: {
          label: 'Detection logic',
          paragraphs: [
            'The alert is a correlation: N failed logons (Event ID 4625) for the same account from one source IP inside a short window, followed by a success (4624) from that same IP. A second rule escalates if a new service (7045) appears on the host soon afterwards.',
            'Think of it as three conditions joined by time: volume of failures + a success + post-authentication change. The samples above show the shape of the rule and the query used to rebuild the timeline.',
          ],
        },
        analysis: {
          label: 'Analysis',
          paragraphs: [
            'Sample timeline reconstructed from the alert (illustrative numbers):',
          ],
          bullets: [
            '12:02:10Z — Source 198.51.100.23 begins failing logons against account svc-backup: 47 × 4625 over 4 minutes.',
            '12:06:41Z — Single 4624 (logon type 10, remote interactive) for svc-backup from the same source.',
            '12:07:02Z — Sysmon Event ID 1: powershell.exe spawned by a service parent with encoded arguments.',
            '12:07:55Z — Security Event ID 7045: new service "SysUpdateHelper" installed.',
            '12:09:30Z — Firewall: host initiates outbound TCP/443 to 203.0.113.10 (not seen before in baseline).',
          ],
        },
        findings: {
          label: 'Findings',
          paragraphs: [
            'The alert was a true positive. The credentials of a service account were guessed and then used interactively. The activity did not stop at authentication: it installed a service and opened an outbound encrypted connection within minutes.',
          ],
          bullets: [
            '47 failures followed by success from one external IP is not normal user behaviour.',
            'Interactive logon (type 10) for a service account is inconsistent with its purpose.',
            'New service + encoded PowerShell + novel outbound destination together indicate follow-on activity.',
            'Mapped techniques: T1110 (Brute Force), T1078 (Valid Accounts), T1059.001 (PowerShell), T1543.003 (Windows Service).',
          ],
        },
        resolution: {
          label: 'Resolution & recommendations',
          paragraphs: [
            'In a real response the host would be isolated and the account disabled or its password reset, pending forensic review. This dossier does not claim a live remediation was performed.',
          ],
          bullets: [
            'Disable the compromised account and reset credentials; review where it is used.',
            'Block 198.51.100.23 at the perimeter and check other hosts for the same source.',
            'Investigate the installed service and the executable it launches; remove only after capture.',
            'Review the firewall logs for 203.0.113.10 across all hosts.',
            'Tune the rule: suppress known scanner sources, keep escalation for failure→success sequences.',
          ],
        },
        lessons: {
          label: 'Lessons learned',
          paragraphs: [
            'A single failed-logon alert is weak evidence; the sequence is the signal. The most valuable step was widening the window and pivoting on the source IP and account.',
            'Writing the timeline as I triaged made the escalation decision obvious to a reader and forced me to separate observed facts from inference.',
          ],
        },
      },
    },

    /* ───────────────────────── CASE 002 ───────────────────────── */
    {
      id: 'case-002',
      code: 'CASE 002',
      title: 'Network Port Scanning Detection',
      subtitle: 'Reconnaissance in perimeter and IDS telemetry',
      discipline: 'Network Security · Traffic Analysis',
      summary:
        'Detecting a horizontal and vertical port scan from firewall denies and Suricata flow logs, then confirming whether the scan was followed by exploitation attempts.',
      tags: ['Suricata', 'Firewall Logs', 'Reconnaissance', 'MITRE ATT&CK T1046'],
      samples: [
        {
          caption: 'Illustrative Suricata threshold rule for scan detection (sample).',
          language: 'suricata',
          code: `alert tcp any any -> 192.0.2.0/24 any (msg:"SAMPLE - TCP SYN sweep to lab web segment"; flags:S; threshold: type threshold, track by_src, count 100, seconds 30; sid:9000101; rev:1; classtype:attempted-recon;)`,
        },
        {
          caption: 'Illustrative firewall log excerpt (documentation addresses only).',
          language: 'text',
          code: `2026-02-03 09:14:02 deny tcp 198.51.100.77 -> 192.0.2.15:21
2026-02-03 09:14:02 deny tcp 198.51.100.77 -> 192.0.2.15:22
2026-02-03 09:14:03 deny tcp 198.51.100.77 -> 192.0.2.15:23
2026-02-03 09:14:03 deny tcp 198.51.100.77 -> 192.0.2.15:25
... 1,020 further lines over 58 seconds ...`,
        },
      ],
      parts: {
        overview: {
          label: 'Case overview',
          paragraphs: [
            'A perimeter sensor alerted on a high volume of short-lived denied TCP connections from one external address to a single internal host. The investigation confirms the activity is a port scan and determines whether anything behind the scan succeeded.',
          ],
        },
        problem: {
          label: 'Problem statement',
          paragraphs: [
            'Port scans are constant background radiation on the internet. The analyst has to answer three questions quickly: is it a scan or legitimate traffic, what was the scanner looking for, and did the scanner find anything useful?',
          ],
        },
        context: {
          label: 'Investigation context',
          paragraphs: [
            'Fictional segment 192.0.2.0/24 protected by a firewall and an IDS sensor. Source 198.51.100.77. The scenario uses documentation addresses throughout.',
          ],
        },
        methodology: {
          label: 'Methodology',
          paragraphs: ['Layered detection and confirmation:'],
          bullets: [
            'Detect: rule threshold on denied connections per source within a time window.',
            'Characterise: count distinct destination ports; classify as vertical (one host, many ports) or horizontal (many hosts, one port).',
            'Confirm by behaviour: SYN sent, no completed handshake, never any allowed traffic in the same session.',
            'Correlate forward: look for later allowed connections or exploit alerts from the same source.',
            'Check the asset: which services were actually reachable on the target.',
          ],
        },
        technologies: {
          label: 'Technologies',
          paragraphs: ['Suricata, firewall monitoring logs, network traffic analysis, SIEM correlation.'],
        },
        detectionLogic: {
          label: 'Detection logic',
          paragraphs: [
            'A single denied packet is meaningless; a count threshold turns it into a signal. The rule counts SYNs by source across 30 seconds. The firewall log then provides the evidence to classify the scan.',
          ],
          bullets: [
            'Threshold: ≥100 denied SYNs from one source in 30 s.',
            'Classification: distinct ports touched / whether any handshake completed.',
            'Escalation: any allowed connection from the same source within the next hour.',
          ],
        },
        analysis: {
          label: 'Analysis',
          paragraphs: ['Observations from the sample logs:'],
          bullets: [
            '1,024 TCP SYN packets from 198.51.100.77 to 192.0.2.15 in 58 seconds, one per port in ascending order.',
            'All denied; no handshake; consistent with an automated full-connect or SYN scanner.',
            'Ports with allow rules on that host: 80, 443, 445 and 3389 — the host was reachable on four ports.',
            'Nine minutes later the same source sent five targeted requests to 445 and 3389; firewall again denied.',
          ],
        },
        findings: {
          label: 'Findings',
          paragraphs: [
            'This was reconnaissance (T1046, Network Service Discovery), not exploitation. However, the follow-up targeted probes show intent to continue past discovery.',
          ],
          bullets: [
            'The scanner learned that 80, 443, 445 and 3389 exist on the host.',
            'Follow-up probes concentrated on SMB and RDP — the highest-value services discovered.',
            'No successful compromise is evidenced in the supplied logs.',
          ],
        },
        resolution: {
          label: 'Resolution & recommendations',
          paragraphs: ['Suggested handling for this scenario:'],
          bullets: [
            'Block 198.51.100.77 at the perimeter for an extended period and watch for rotation of source addresses.',
            'Close or filter unnecessary exposed services; restrict RDP/SMB to internal addresses.',
            'Keep the threshold rule enabled but map it to a lower-severity category with auto-suppression for known scanners.',
            'Create a correlation for “scan followed by allowed connection from same source” to escalate automatically.',
          ],
        },
        lessons: {
          label: 'Lessons learned',
          paragraphs: [
            'Scans are cheap for attackers and easy to ignore — which is why they matter as context for the next alert. Linking the scan to the targeted follow-up changed the priority.',
            'Counting denials per source is simple and effective; the harder part is deciding when a scan deserves escalation.',
          ],
        },
      },
    },

    /* ───────────────────────── CASE 003 ───────────────────────── */
    {
      id: 'case-003',
      code: 'CASE 003',
      title: 'Web Application Attack Investigation',
      subtitle: 'PHP exploitation, command injection and a WAF bypass attempt',
      discipline: 'Web Application Security · WAF',
      summary:
        'Tracing HTTP-level attack attempts against a PHP application: WAF decisions, the payloads that reached the origin, and the evidence of command execution on the server.',
      tags: ['F5 Advanced WAF', 'PHP', 'Command Injection', 'HTTP Logs', 'MITRE ATT&CK T1190'],
      samples: [
        {
          caption: 'Illustrative WAF event line (sample).',
          language: 'text',
          code: `2026-03-18T22:41:07Z POLICY Lab-App-WAF src=198.51.100.41 dst=192.0.2.40:443
  method=GET uri="/catalog/search.php?cmd=;id" action=BLOCKED sig="OS Command Injection (sample)"`,
        },
        {
          caption: 'Illustrative origin access-log excerpt (sample).',
          language: 'text',
          code: `198.51.100.41 - - [18/Mar/2026:22:44:19 +0000] "GET /catalog/search.php?cmd=;whoami HTTP/1.1" 200 4121
198.51.100.41 - - [18/Mar/2026:22:45:02 +0000] "POST /catalog/upload.php HTTP/1.1" 200 318
198.51.100.41 - - [18/Mar/2026:22:45:40 +0000] "GET /uploads/avatar_bak.php HTTP/1.1" 200 97`,
        },
      ],
      parts: {
        overview: {
          label: 'Case overview',
          paragraphs: [
            'A WAF alert reported repeated blocked requests containing shell metacharacters. The investigation checks what the WAF stopped, what it missed, whether the application responded in a way that indicates execution, and what the attacker did next.',
          ],
        },
        problem: {
          label: 'Problem statement',
          paragraphs: [
            'A WAF generating blocks is not the same as an application being safe. The analyst must determine three things: did any malicious request pass the WAF, what did the origin answer, and is there evidence of compromise on the server?',
          ],
        },
        context: {
          label: 'Investigation context',
          paragraphs: [
            'Fictional PHP application on 192.0.2.40 fronted by a WAF; attacker 198.51.100.41. This scenario is illustrative and sanitised, built around common web attack patterns.',
          ],
        },
        methodology: {
          label: 'Methodology',
          paragraphs: ['Working from the edge inward:'],
          bullets: [
            'Collect WAF events for the source IP and summarise signatures/actions.',
            'Pull origin HTTP access logs for the same IP across the same window.',
            'Identify requests present at the origin that were NOT blocked (harder question than what was blocked).',
            'Decode payloads (URL-encoding, double-encoding, mixed case) to see the actual intent.',
            'Check whether response status and size indicate success; compare against evidence of file drops.',
          ],
        },
        technologies: {
          label: 'Technologies',
          paragraphs: ['F5 Advanced WAF, Palo Alto Networks security logs, PHP web server access logs, HTTP attack investigation, MITRE ATT&CK.'],
        },
        detectionLogic: {
          label: 'Detection logic',
          paragraphs: [
            'Two detection layers are combined: the WAF signature for command injection, and origin-log pattern matching for dangerous parameters (cmd=, exec, system) and POSTs to upload endpoints followed by access to newly written files.',
          ],
          bullets: [
            'WAF signature flags shell metacharacters (; | && ` $()) in query strings — blocked.',
            'Origin log correlation: any 200 response to a request with cmd= parameter.',
            'Post-exploitation: a write (POST upload.php) followed by a GET to the same directory is a strong indicator of a dropped web shell.',
          ],
        },
        analysis: {
          label: 'Analysis',
          paragraphs: ['Reconstructed sequence (sample):'],
          bullets: [
            '22:41:07Z — WAF blocks GET /catalog/search.php?cmd=;id with a signature match.',
            '22:43:50Z — Attacker retries with alternate encodings; some blocked, one request variant not matched.',
            '22:44:19Z — Origin log: GET /catalog/search.php?cmd=;whoami returns 200 with an unusually large body; the parameter was passed directly to a shell call in the sample app.',
            '22:45:02Z — POST /catalog/upload.php returns 200; a PHP file appears under /uploads.',
            '22:45:40Z — GET /uploads/avatar_bak.php returns 200 — the uploaded file was requested and executed.',
          ],
        },
        findings: {
          label: 'Findings',
          paragraphs: [
            'The WAF blocked the first attempts but the underlying vulnerability (unsanitised parameter reaching a shell) remained, and a variant reached the origin. Evidence strongly indicates command execution and a web shell drop on the sample server.',
          ],
          bullets: [
            'Vulnerability: OS command injection in search.php (T1190, Exploit Public-Facing Application).',
            'WAF bypass through payload variation — a reminder that WAF is a control, not a fix.',
            'Persistence: uploaded PHP file in a web-accessible uploads directory (T1505.003, Web Shell).',
            'Potential credential exposure from executed shell commands (not assessed further in this sample).',
          ],
        },
        resolution: {
          label: 'Resolution & recommendations',
          paragraphs: ['For this scenario, the response would prioritise patching over blocking:'],
          bullets: [
            'Remove the web shell and take a copy for evidence; take the host offline for review.',
            'Fix the code: avoid passing user input to shell commands; validate against an allowlist; escape output.',
            'Disable script execution in upload directories and restrict file types.',
            'Rotate application and database credentials and check for other webshell files.',
            'Tune WAF rules for encoded variants; block 198.51.100.41.',
          ],
        },
        lessons: {
          label: 'Lessons learned',
          paragraphs: [
            'WAF logs tell you what was blocked; the origin logs tell you what got through. Comparing both is where the real answer lives.',
            'This case directly motivated the design of the ARTEX Target lab, where vulnerable endpoints are isolated and monitored to study exactly these requests.',
          ],
        },
      },
    },

    /* ───────────────────────── CASE 004 ───────────────────────── */
    {
      id: 'case-004',
      code: 'CASE 004',
      title: 'Endpoint Security Investigation',
      subtitle: 'Reading an EDR detection and reconstructing the process tree',
      discipline: 'Endpoint Security · EDR',
      summary:
        'Investigating a CrowdStrike-style detection for suspicious PowerShell launched from an Office application: process lineage, network activity and persistence.',
      tags: ['CrowdStrike Falcon', 'EDR', 'PowerShell', 'MITRE ATT&CK T1059.001'],
      samples: [
        {
          caption: 'Illustrative EDR detection summary (sample). Field names simplified.',
          language: 'json',
          code: `{
  "detection_name": "SAMPLE - Suspicious PowerShell Execution",
  "hostname": "WKSTN-014.lab.example.com",
  "user": "lab\\analyst.two",
  "severity": "high",
  "parent_process": "WINWORD.EXE",
  "process": "powershell.exe",
  "command_line": "powershell.exe -NoP -W Hidden -Enc <base64 sample redacted to placeholder>",
  "technique": "T1059.001",
  "status": "blocked"
}`,
        },
      ],
      parts: {
        overview: {
          label: 'Case overview',
          paragraphs: [
            'An endpoint detection triggered for a suspicious PowerShell command on a user workstation. The investigation reviews the process lineage, what the command attempted, and whether other endpoint evidence shows persistence or lateral movement.',
          ],
        },
        problem: {
          label: 'Problem statement',
          paragraphs: [
            'Endpoint alerts need context to be judged: a base64 PowerShell one-liner is suspicious, but is it part of an active intrusion, a blocked attempt, or legitimate administration? The detective work is in the parent process, the command content and what happened around it.',
          ],
        },
        context: {
          label: 'Investigation context',
          paragraphs: [
            'Fictional workstation WKSTN-014 in 192.0.2.0/24. Detection came from the EDR console; supporting data would come from Sysmon and Windows event logs. All values are sanitised samples.',
          ],
        },
        methodology: {
          label: 'Methodology',
          paragraphs: ['Endpoint-triage checklist:'],
          bullets: [
            'Read the detection: process, parent process, command line, user, whether it was blocked or allowed.',
            'Reconstruct the process tree from the EDR timeline / Sysmon Event ID 1.',
            'Decode the command safely (never run it) to understand intent.',
            'Check network connections tied to the process (Sysmon Event ID 3).',
            'Check persistence locations (Run keys, scheduled tasks, services) and recent file writes.',
            'Decide scope: one host or more; isolate if active.',
          ],
        },
        technologies: {
          label: 'Technologies',
          paragraphs: ['CrowdStrike Falcon (EDR), Sysmon, Windows registry and scheduled task review, MITRE ATT&CK.'],
        },
        detectionLogic: {
          label: 'Detection logic',
          paragraphs: [
            'The EDR flags behavioural anomalies: an Office application spawning a script interpreter with obfuscation flags (-Enc, -W Hidden), followed by network connections. It is behavioural rather than signature-only, which is why it catches a new payload.',
          ],
        },
        analysis: {
          label: 'Analysis',
          paragraphs: ['Sample sequence of evidence:'],
          bullets: [
            'User opened a document attachment named "invoice_scan.docm".',
            'WINWORD.EXE spawned powershell.exe with hidden window and encoded command.',
            'Decoded command (summarised, not executed): download a remote script and run it from memory.',
            'EDR blocked the connection to 203.0.113.50 on port 443.',
            'Registry query showed a Run key added pointing to a file in %APPDATA%.',
          ],
        },
        findings: {
          label: 'Findings',
          paragraphs: [
            'The workstation was targeted by a macro-enabled document that attempted to download and persist malware. Execution was blocked before the payload could run, but the persistence artefact was created.',
          ],
          bullets: [
            'Phishing/document vector leading to script execution (T1204.002 → T1059.001).',
            'Attempted command-and-control over HTTPS to 203.0.113.50 (T1071.001) — blocked.',
            'Persistence attempted via Run key (T1547.001).',
            'Scope at time of analysis: single host; no evidence of lateral movement in the sample.',
          ],
        },
        resolution: {
          label: 'Resolution & recommendations',
          paragraphs: ['Response steps for this scenario:'],
          bullets: [
            'Isolate the workstation via EDR; collect the document and script artefacts as evidence.',
            'Remove the Run-key entry and quarantine the dropped file.',
            'Reset the user’s credentials since the malware attempted execution.',
            'Send the document hash/IOC to threat intel and search other endpoints for the same indicator.',
            'User awareness follow-up about macro-enabled attachments.',
          ],
        },
        lessons: {
          label: 'Lessons learned',
          paragraphs: [
            'Parent-child process relationships are the fastest signal in EDR triage: Office spawning PowerShell is rarely legitimate.',
            'The detection being blocked did not mean the case was closed — the Run key was still created and had to be cleaned up.',
          ],
        },
      },
    },

    /* ───────────────────────── CASE 005 ───────────────────────── */
    {
      id: 'case-005',
      code: 'CASE 005',
      title: 'Threat Intelligence and IOC Investigation',
      subtitle: 'Enriching indicators into a defensible verdict',
      discipline: 'Threat Intelligence · IOC Analysis',
      summary:
        'Taking an alert about a suspicious outbound connection and enriching the IP, domain and file hash with threat intelligence to decide if it is malicious, benign or unknown.',
      tags: ['VirusTotal', 'IOC Analysis', 'MITRE ATT&CK', 'Intelligence Sharing'],
      samples: [
        {
          caption: 'Illustrative IOC package (sample, documentation addresses).',
          language: 'json',
          code: `{
  "indicator": "203.0.113.77",
  "domain": "update-sync.example.net",
  "sha256": "<sample hash placeholder — not a real file>",
  "first_seen": "2026-04-02",
  "source": "sinkhole-alert"
}`,
        },
        {
          caption: 'Illustrative enrichment notes (sample values — not real VirusTotal data).',
          language: 'text',
          code: `IP 203.0.113.77    : hosting provider, AS64500 (sample), 3/94 engines flag as malicious (sample)
domain example.net : registered 3 days before alert, privacy-protected, low reputation (sample)
hash               : matches sample infostealer family tag, 31/72 engines (sample)
ATT&CK hypothesis  : T1071.001 (Application Layer Protocol: Web), T1105 (Ingress Tool Transfer)`,
        },
      ],
      parts: {
        overview: {
          label: 'Case overview',
          paragraphs: [
            'An outbound connection alert pointed to an IP address with little internal history. The task was to enrich the IP, the resolved domain and any associated hash, then produce a verdict: block, monitor, or close.',
          ],
        },
        problem: {
          label: 'Problem statement',
          paragraphs: [
            'Indicators are cheap and decay quickly. A single low detection ratio on VirusTotal proves little; a freshly registered domain plus a matching hash plus the same hosting provider as earlier activity is a much stronger story. The analyst must weigh evidence and state confidence.',
          ],
        },
        context: {
          label: 'Investigation context',
          paragraphs: [
            'Fictional alert from a workstation to 203.0.113.77. Enrichment sources: VirusTotal, passive DNS-style timelines, MITRE ATT&CK and the Cyber Kill Chain. Numbers are placeholders to show the workflow.',
          ],
        },
        methodology: {
          label: 'Methodology',
          paragraphs: ['Intelligence enrichment loop:'],
          bullets: [
            'Collect indicators from the alert: IP, domain, process, file hash if present.',
            'Query VirusTotal for each indicator; note detection ratios and community context.',
            'Check domain age, registration details and passive DNS history.',
            'Look for links to known families/actors and prior alerts in the SIEM.',
            'Map behaviour to MITRE ATT&CK techniques.',
            'Assign confidence and an action: block / monitor / close — and document the reasoning.',
          ],
        },
        technologies: {
          label: 'Technologies',
          paragraphs: ['VirusTotal, threat intelligence platforms, MITRE ATT&CK, Cyber Kill Chain, SIEM alert context.'],
        },
        detectionLogic: {
          label: 'Detection logic',
          paragraphs: [
            'The initial alert was network-based: a workstation contacted an address not present in the baseline, on a non-standard pattern. Threat intel is used afterwards to turn that low-confidence alert into a decision.',
          ],
          bullets: [
            'Newly seen destination + short-lived DNS query → flag for enrichment.',
            'Enrichment scoring: multiple engines + young domain + matching hash → high confidence malicious.',
            'Confidence-based action: high → block and hunt; medium → monitor; low → close.',
          ],
        },
        analysis: {
          label: 'Analysis',
          paragraphs: ['Sample findings from enrichment:'],
          bullets: [
            'Domain had been registered only three days earlier — consistent with a disposable C2 or staging domain.',
            'IP addressed resolved to a hosting provider commonly used for short-lived infrastructure (sample).',
            'Hash matched a known infostealer family (sample), suggesting credential theft as the objective.',
            'No earlier SIEM events for the domain, but the same host had queried two other young domains that week.',
          ],
        },
        findings: {
          label: 'Findings',
          paragraphs: [
            'Verdict: high confidence malicious. The connection forms part of an infostealer-style chain: execution → C2 over HTTPS → possible exfiltration of credentials.',
          ],
          bullets: [
            'T1071.001 — Application Layer Protocol: Web Protocols',
            'T1105 — Ingress Tool Transfer (suspected)',
            'T1555 — Credentials from Password Stores (hypothesis based on family)',
            'Host scope: one workstation implicated in the sample; needs endpoint follow-up.',
          ],
        },
        resolution: {
          label: 'Resolution & recommendations',
          paragraphs: ['Actions for this scenario:'],
          bullets: [
            'Block domain and IP at the firewall/proxy and sinkhole if available.',
            'Hunt the SIEM for the same indicators across all hosts.',
            'Trigger endpoint investigation on the workstation (see Case 004).',
            'Record IOC with confidence and a review/expiry date; share with the team.',
            'If credentials were likely exposed, reset the user’s passwords and tokens.',
          ],
        },
        lessons: {
          label: 'Lessons learned',
          paragraphs: [
            'A single indicator rarely tells the story; domain age, file hash and infrastructure reuse together build confidence.',
            'Documenting confidence levels stops an “unknown” IOC from being treated like proven malicious — and stops it from being ignored.',
          ],
        },
      },
    },

    /* ───────────────────────── CASE 006 ───────────────────────── */
    {
      id: 'case-006',
      code: 'CASE 006',
      title: 'Microsoft 365 Authentication Investigation',
      subtitle: 'Impossible travel, legacy protocols and inbox rules',
      discipline: 'Identity · Cloud Security Monitoring',
      summary:
        'Investigating an alert about an unusual Microsoft 365 sign-in: comparing sign-in locations, checking the authentication protocol, and looking for post-compromise mailbox changes.',
      tags: ['Microsoft 365', 'Sign-in Logs', 'Impossible Travel', 'Inbox Rules', 'MITRE ATT&CK T1110'],
      samples: [
        {
          caption: 'Illustrative Microsoft 365 sign-in log excerpt (sample values).',
          language: 'json',
          code: `[
  {"time":"2026-05-09T06:12:44Z","user":"analyst.one@contoso.example","ip":"198.51.100.200",
   "location":"Lagos, NG","app":"Microsoft 365 Exchange Online","result":"Success","mfa":"Not required"},
  {"time":"2026-05-09T06:14:10Z","user":"analyst.one@contoso.example","ip":"198.51.100.201",
   "location":"Lagos, NG","app":"IMAP4","result":"Success","mfa":"Not required"}
]`,
        },
        {
          caption: 'Illustrative detection query (pseudo-KQL) for post-compromise mailbox activity.',
          language: 'kql',
          code: `OfficeActivity
| where TimeGenerated > ago(24h)
| where Operation in ("New-InboxRule", "Set-InboxRule", "UpdateInboxRules")
| project TimeGenerated, UserId, ClientIP, Operation, Parameters`,
        },
      ],
      parts: {
        overview: {
          label: 'Case overview',
          paragraphs: [
            'An identity alert flagged a sign-in for a Microsoft 365 account from an unusual location. This case walks through checking whether it was a false positive, and if not, what the attacker did after gaining access.',
          ],
        },
        problem: {
          label: 'Problem statement',
          paragraphs: [
            'Users travel and use VPNs, so unusual sign-ins are often legitimate. The investigation must show whether the authentication is plausible (new device, MFA prompt, travel pattern) or whether it shows tell-tale signs of compromise: unfamiliar protocol, no MFA, impossible travel, and mailbox rules created shortly afterwards.',
          ],
        },
        context: {
          label: 'Investigation context',
          paragraphs: [
            'Fictional Microsoft 365 tenant contoso.example; user analyst.one. The scenario is based on publicly documented techniques (password spraying, legacy authentication, inbox rule abuse) and uses documentation addresses.',
          ],
        },
        methodology: {
          label: 'Methodology',
          paragraphs: ['Identity-compromise triage:'],
          bullets: [
            'Review sign-in logs: time, IP, location, app/protocol, result, MFA status.',
            'Check for impossible travel against the user’s previous sign-ins.',
            'Look for failed-then-successful patterns from the same IP range (spraying).',
            'Check which protocols were used — legacy auth (IMAP/POP/SMTP AUTH) bypasses MFA.',
            'Search mailbox activity for inbox rules, forwarding, delegate changes.',
            'Confirm with the user before declaring compromise.',
          ],
        },
        technologies: {
          label: 'Technologies',
          paragraphs: ['Microsoft 365 sign-in and audit logs, Entra ID (identity) concepts, email security, KQL-style queries, MITRE ATT&CK.'],
        },
        detectionLogic: {
          label: 'Detection logic',
          paragraphs: [
            'Detection combines two signals: (1) location/velocity anomaly in sign-in logs, (2) authentication using legacy protocols that do not support MFA. Inbox-rule creation is the post-compromise indicator to hunt for.',
          ],
          bullets: [
            'Alert condition: successful sign-in from a country not seen for this user in the previous 30 days.',
            'Escalation condition: any successful legacy-protocol sign-in OR sign-in without MFA.',
            'Post-exploitation hunt: inbox rule creation or forwarding change from the same client IP.',
          ],
        },
        analysis: {
          label: 'Analysis',
          paragraphs: ['Sample timeline (illustrative):'],
          bullets: [
            '06:08Z — 23 failed IMAP sign-ins for the user from 198.51.100.200 (password spraying).',
            '06:12:44Z — Successful Microsoft 365 sign-in from the same IP, MFA not required for that protocol.',
            '06:14:10Z — IMAP4 sign-in from 198.51.100.201 in the same hosting range.',
            '06:16Z — Audit log: New-InboxRule created, forwarding matches to an external address outside the tenant.',
            'Past sign-ins for this user: Nepal only. Location of alert: Lagos, NG. Impossible travel.',
          ],
        },
        findings: {
          label: 'Findings',
          paragraphs: [
            'The account was compromised through password spraying followed by legacy-protocol authentication that did not require MFA. The attacker created an inbox rule to forward or hide security-related email.',
          ],
          bullets: [
            'T1110.003 — Brute Force: Password Spraying.',
            'T1078.004 — Valid Accounts: Cloud Accounts.',
            'T1564.008 — Hide Artifacts: Email Hiding Rules (suspected, rule creation observed in sample audit log).',
            'Business impact: mailbox exposed, forwarding rules could be used for invoice fraud or data theft.',
          ],
        },
        resolution: {
          label: 'Resolution & recommendations',
          paragraphs: ['Response for this scenario:'],
          bullets: [
            'Revoke all sessions and reset the password; require MFA re-registration.',
            'Remove the malicious inbox rule and inspect any messages it moved or forwarded.',
            'Block legacy authentication at tenant level and enforce MFA / conditional access.',
            'Review other users for the same source IP range (spray may have hit others).',
            'Add an alert for inbox rule creation from unusual client IPs.',
          ],
        },
        lessons: {
          label: 'Lessons learned',
          paragraphs: [
            'MFA is only as strong as the protocols that respect it — legacy authentication is the common bypass.',
            'Email-hiding rules are a quiet post-compromise technique; hunting for them after any cloud credential success matters as much as the initial login.',
          ],
        },
      },
    },

    /* ───────────────────────── CASE 007 ───────────────────────── */
    {
      id: 'case-007',
      code: 'CASE 007',
      title: 'Incident Response: Containing a Credential-Theft Incident',
      subtitle: 'A credential-theft alert walked through the six-phase lifecycle',
      discipline: 'Incident Response',
      summary:
        'An illustrative walkthrough of a credential-theft incident on a single workstation — from the first LSASS-access alert through containment, eradication, recovery and a written post-incident review.',
      tags: ['Incident Response', 'Containment', 'LSASS', 'MITRE ATT&CK T1003.001', 'MITRE ATT&CK T1071.001', 'NIST SP 800-61'],
      samples: [
        {
          caption: 'Illustrative containment checklist excerpt from the response playbook (sample — not a production playbook).',
          language: 'text',
          code: `[CONTAINMENT — CHECKLIST EXCERPT (illustrative)]
1. Confirm the alert and assign an incident lead ......... done 09:14Z
2. Isolate host FIN-WS-07 from the network (EDR containment) done 09:21Z
3. Block 198.51.100.44 at the perimeter firewall .......... done 09:26Z
4. Disable the compromised account, revoke sessions ....... done 09:31Z
5. Capture volatile evidence before any remediation ....... pending
6. Record every action with time, actor and reason ........ in progress`,
        },
        {
          caption: 'Illustrative incident timeline exported by the case tracker (sample values).',
          language: 'json',
          code: `{
  "incident_id": "IR-SAMPLE-007",
  "host": "FIN-WS-07.corp.example",
  "status": "contained",
  "timeline": [
    {"time": "2026-06-12T09:04:12Z", "phase": "Identification", "event": "Sysmon 10: powershell.exe accessed lsass.exe (T1003.001)"},
    {"time": "2026-06-12T09:05:03Z", "phase": "Identification", "event": "Sysmon 11: archive staged in user Temp folder"},
    {"time": "2026-06-12T09:06:40Z", "phase": "Identification", "event": "Sysmon 3: outbound TCP/443 to 198.51.100.44 (sync-node.example.net)"},
    {"time": "2026-06-12T09:21:00Z", "phase": "Containment", "event": "Host isolated via EDR network containment"},
    {"time": "2026-06-12T09:26:00Z", "phase": "Containment", "event": "Perimeter block for 198.51.100.44 (T1041)"},
    {"time": "2026-06-12T10:40:00Z", "phase": "Eradication", "event": "Persistence removed; credentials reset; sessions revoked"}
  ]
}`,
        },
        {
          caption: 'Illustrative containment steps — isolation and firewall block shapes (sample only, documentation addresses).',
          language: 'text',
          code: `# 1. Isolate the host through the EDR console (network containment)
isolate-host --host FIN-WS-07.corp.example --reason "confirmed credential access"
# 2. Block the confirmed external destination at the perimeter firewall
firewall block outbound --dst 198.51.100.44 --proto tcp --port 443 --tag IR-SAMPLE-007
# 3. Verify: no further sessions from the host, and the block rule is logged`,
        },
      ],
      parts: {
        overview: {
          label: 'Case overview',
          paragraphs: [
            'A workstation alert reported a process reading LSASS memory, followed minutes later by an archive being written and an outbound HTTPS connection to an unfamiliar address. This dossier walks the same event from first alert to written review across the six Incident Response phases.',
            'This is an illustrative walkthrough written to show the response process. It was exercised only against an isolated lab environment; no real customer incident is described, and every address, hostname and value below is a sample.',
          ],
        },
        problem: {
          label: 'Problem statement',
          paragraphs: [
            'Credential theft is quiet and fast: by the time an alert surfaces, the stolen material may already be staged and on its way out. The responder has to decide what to contain first, what to preserve before touching the host, and what “recovered” actually means — without destroying the evidence the later review depends on.',
          ],
        },
        context: {
          label: 'Investigation context',
          paragraphs: [
            'Fictional environment: a finance workstation FIN-WS-07 in 192.0.2.0/24, monitored through Sysmon, an EDR console and perimeter firewall logs feeding a SIEM. The suspected external destination is 198.51.100.44, resolving to sync-node.example.net.',
            'Preparation is assumed to have happened before the alert: a written playbook, an up-to-date asset list and a tested isolation process were already in place. NIST SP 800-61 organises the same work into four groupings — Preparation; Detection & Analysis; Containment, Eradication & Recovery; Post-Incident Activity — while this walkthrough uses the six-phase SANS/PICERL wording.',
          ],
        },
        methodology: {
          label: 'Methodology',
          paragraphs: [
            'Each phase produced an output that the next phase used, and every action was written down with time, actor and reason:',
          ],
          bullets: [
            'Preparation — playbooks, contacts and isolation paths ready before anything happens.',
            'Identification — validate the alert, scope the host and build a timeline.',
            'Containment — stop the spread while preserving volatile evidence.',
            'Eradication — remove persistence, malicious artefacts and the access that enabled them.',
            'Recovery — return the host to service from a known-clean state and watch it closely.',
            'Lessons Learned — review, write it down, and change one thing that makes next time better.',
          ],
        },
        technologies: {
          label: 'Technologies',
          paragraphs: [
            'Sysmon (Event IDs 1, 3, 10 and 11), EDR network containment, perimeter firewall block rules, Windows account and session controls, SIEM timeline queries, and MITRE ATT&CK for labelling observed behaviour.',
          ],
        },
        detectionLogic: {
          label: 'Detection logic',
          paragraphs: [
            'The trigger is a behavioural sequence rather than a single rule: a non-security process requesting access to lsass.exe (T1003.001), a staging archive written shortly afterwards, and an outbound connection to an address absent from the host baseline (T1071.001).',
            'During Identification each signal is checked against the host’s normal behaviour; the sequence as a whole is treated as the incident, and a hunt for the same destination across other hosts defines the scope.',
          ],
          bullets: [
            'Sysmon Event ID 10: ProcessAccess on lsass.exe from an unexpected parent process (T1003.001).',
            'Sysmon Event ID 11: archive written to a user temp folder within minutes of the access.',
            'Sysmon Event ID 3 and firewall logs: outbound TCP/443 to 198.51.100.44, not present in baseline.',
          ],
        },
        analysis: {
          label: 'Analysis',
          paragraphs: ['Reconstructed sample timeline from alert to recovery:'],
          bullets: [
            '09:04:12Z — Sysmon 10: powershell.exe opened a handle to lsass.exe with read rights (T1003.001).',
            '09:05:03Z — Sysmon 11: an archive is written to the user temp folder.',
            '09:06:40Z — Outbound TCP/443 to 198.51.100.44 (sync-node.example.net), not seen in baseline (T1071.001).',
            '09:08Z — SIEM rule fires; the alert is assigned and a scope check finds no other host contacting the destination.',
            '09:14Z — Identification confirmed; incident declared and the playbook opened.',
            '09:21Z — Containment: host isolated via EDR; 09:26Z perimeter block applied; 09:31Z account disabled and sessions revoked.',
            '10:05Z — Eradication: scheduled task and startup entry pointing to the staging script removed; credentials reset.',
            '11:30Z — Recovery: host reimaged from the clean baseline, telemetry verified, user access restored under enhanced monitoring for 24 hours.',
          ],
        },
        findings: {
          label: 'Findings',
          paragraphs: [
            'Confirmation of credential theft with an attempted exfiltration. A script executed through PowerShell read LSASS memory, staged the output into an archive, and opened an encrypted outbound connection to an external address.',
          ],
          bullets: [
            'T1003.001 — OS Credential Dumping: LSASS Memory.',
            'T1059.001 — Command and Scripting Interpreter: PowerShell.',
            'T1071.001 — Application Layer Protocol: Web Protocols.',
            'T1041 — Exfiltration Over C2 Channel (attempted; the perimeter block was applied shortly after the first connection).',
            'Scope: one workstation; the destination appeared on no other endpoint in the sample hunt.',
          ],
        },
        resolution: {
          label: 'Resolution & recommendations',
          paragraphs: ['The response covered containment, eradication, recovery and recommendations in that order:'],
          bullets: [
            'Containment: isolated FIN-WS-07 through the EDR, blocked 198.51.100.44 at the perimeter, and disabled the compromised account.',
            'Eradication: removed the scheduled task and startup entry, reset the account credentials and revoked active sessions.',
            'Recovery: reimaged the workstation from the clean baseline, confirmed Sysmon and EDR telemetry were reporting, and kept it under enhanced monitoring for 24 hours.',
            'Recommendations: restrict LSASS access for non-security processes, alert on archives created soon after credential-access events, and block the destination across all egress points.',
          ],
        },
        lessons: {
          label: 'Lessons learned',
          paragraphs: [
            'Post-Incident Review: the playbook worked, but the first ten minutes were slowed by an out-of-date contact list and an unclear evidence-capture order. The review was written the same day, while the timeline was fresh.',
          ],
          bullets: [
            'What worked: the behavioural sequence gave high confidence quickly, and isolation was completed before the staged archive left the network.',
            'What did not: the contact sheet was stale, and the evidence checklist was remembered rather than followed.',
            'Changes made: refreshed the contact list, added an evidence-capture step to the containment playbook, and tuned the archive-after-LSASS-access detection.',
            'Next time: run one tabletop exercise from the updated playbook before the next quarter.',
          ],
        },
      },
    },
  ],

  response: {
    label: 'Incident Response',
    heading: 'From alert to lessons learned',
    intro:
      'Detection is only the beginning. Once an alert is confirmed, the work becomes a calm sequence of decisions: what is happening, how far it has spread, what to stop first, how to remove it, how to come back safely, and what to write down so the next response is faster. NIST SP 800-61 organises this work into Preparation, Detection & Analysis, Containment/Eradication/Recovery and Post-Incident Activity; the phases below use the widely used six-phase SANS/PICERL cycle, which splits the same work into more granular steps.',
    note: 'The lifecycle shown here is the standard six-phase model, practised through the ARTEX lab exercises and the illustrative dossiers on this site. It is a way of explaining the process — not a claim of having responded to real customer incidents.',
    phases: [
      {
        id: 'preparation',
        name: 'Preparation',
        summary:
          'Everything that makes the first ten minutes of an incident calmer: knowing what you own, who to call and what to do first. Preparation happens before any alert and is what the other phases lean on.',
        actions: [
          'Keep a written playbook for the incident types I am most likely to see, starting with credential theft and phishing.',
          'Maintain an asset inventory and contact list so isolation and escalation do not depend on memory.',
          'Test the isolation and blocking process in the lab before trusting it in a live response.',
        ],
        output: 'Playbooks, asset inventory and contact list',
      },
      {
        id: 'identification',
        name: 'Identification',
        summary:
          'Deciding whether an alert is real, what happened and how far it reaches. The goal is a clear, evidence-backed picture of the incident boundary before acting on the host.',
        actions: [
          'Validate the alert against the raw telemetry and map the process tree and network activity.',
          'Build a timeline in time order and separate what is observed from what is inferred.',
          'Hunt the same indicators across other hosts to scope the incident before declaring it contained.',
        ],
        output: 'Validated alert, scope and incident timeline',
      },
      {
        id: 'containment',
        name: 'Containment',
        summary:
          'Stopping the spread while the evidence is still intact. Short-term containment isolates the affected host or account; longer-term containment keeps the business running while the root cause is addressed.',
        actions: [
          'Isolate the affected host through the EDR console once the alert is confirmed.',
          'Block the external destination at the perimeter firewall and disable the compromised account.',
          'Capture volatile evidence before making changes, and log every action with time, actor and reason.',
        ],
        output: 'Contained host and destination, preserved evidence, action log',
      },
      {
        id: 'eradication',
        name: 'Eradication',
        summary:
          'Removing the attacker’s foothold and the weakness that allowed it. This covers persistence, dropped files, stolen credentials and the initial vector.',
        actions: [
          'Remove persistence entries such as scheduled tasks, startup items and malicious services.',
          'Reset compromised credentials, revoke sessions and rotate any related secrets.',
          'Close the original gap — patching, configuration change or access restriction — so the entry point is gone.',
        ],
        output: 'Clean host artefacts, reset credentials and a closed entry point',
      },
      {
        id: 'recovery',
        name: 'Recovery',
        summary:
          'Returning to normal service from a known-clean state, in a controlled way. Recovery includes watching closely afterwards to confirm the threat has not come back.',
        actions: [
          'Rebuild or restore the host from a clean baseline rather than trusting a cleaned system.',
          'Confirm monitoring and logging are reporting before returning the host to the user.',
          'Keep enhanced monitoring on the host for a defined period and verify normal behaviour.',
        ],
        output: 'Restored service, verified telemetry and a monitoring window',
      },
      {
        id: 'lessons-learned',
        name: 'Lessons Learned',
        summary:
          'Turning the incident into something that improves the next response. A written review while the timeline is still fresh is worth more than a vague recollection a month later.',
        actions: [
          'Hold a short review with everyone involved and write down what worked and what slowed us down.',
          'Update the playbook, detection rules or asset records with the specific gap that was found.',
          'Run a small tabletop exercise from the updated playbook to confirm the change holds.',
        ],
        output: 'Post-incident review with a tracked list of improvements',
      },
    ],
    principles: [
      'Contain the blast radius before chasing attribution.',
      'Preserve evidence before you touch the host.',
      'Write down what you know, what you infer and how confident you are.',
      'Recover from a known-clean state, not a convenient one.',
      'Every incident ends with a written lesson.',
    ],
  },

  projects: [
    {
      id: 'artex-defence',
      title: 'ARTEX Defence',
      kicker: 'Detection & response lab · project',
      description:
        'Behavioural detection of agentic offensive frameworks (ARTEX-class) in a virtualised lab. A standard-library-only Python detection engine that fuses a signature layer with a behavioural layer to flag tool-driven attacks.',
      objective:
        'Detect automated offensive tools not just by what they send, but by how they behave — scan bursts, C2 beacons, a recon→exploit→exec→c2 tool chain and credential spraying — and present correlated incidents an analyst can act on.',
      stack: ['Python (stdlib)', 'MITRE ATT&CK', 'Sigma rules', 'Suricata', 'Kali Linux lab'],
      highlights: [
        'Signature layer: AOF user agents, web-shell drops, encoded PowerShell, persistence.',
        'Behavioural layer: EWMA/z-score scan bursts, C2 beaconing, tool-chain state and credential spraying.',
        'Union-find incident correlation, risk scoring, ATT&CK mapping and static HTML report output.',
        'Deterministic mock agent scenarios S1–S8 in an isolated lab, including a user-agent spoofing evasion test (S4).',
        'Outputs alerts, incidents, timeline, IOCs, manifest and Sigma rules.',
      ],
      kind: 'fyp',
      status: 'In progress',
      repoUrl: 'https://github.com/Anuup-10/artex-defence',
      demoUrl: null,
      art: 'network',
      snippets: [
        {
          caption: 'Illustrative detection output shape (sample fields, not real lab results).',
          lines: [
            'incident INC-2026-0001  risk 72  stages: recon → exploit → c2',
            'alerts: SCAN_BURST, WEB_SHELL_ACCESS, C2_BEACON',
            'techniques: T1595, T1505.003, T1071.001',
            'manifest: sha256 + byte count for every generated artefact',
          ],
        },
      ],
    },
    {
      id: 'artex-target',
      title: 'ARTEX Target',
      kicker: 'Companion lab website · project',
      description:
        'A self-defending lab website: a deliberately vulnerable target with an original detection engine, deception layer and containment controls — all loopback-only and standard-library Python.',
      objective:
        'Provide a safe, reproducible victim website that catches and explains automated attacks against it: what was requested, why it is suspicious, and what the defender did about it.',
      stack: ['Python (stdlib)', 'HTTP server', 'TCP port-scan sentinel', 'SMTP alerting', 'Suricata'],
      highlights: [
        'Lab-only vulnerable endpoints (/vuln/exec, /vuln/upload) advertised in robots.txt as bait.',
        'Nine-rule detection engine with a per-source tool-chain state machine.',
        'TCP port-scan sentinel listening on 18 decoy ports.',
        'Honeypot/deception layer and first-confirmed-incident email alerting.',
        'Containment modes (honeypot by default) plus an undefended control site for comparison.',
      ],
      kind: 'fyp',
      status: 'In progress',
      repoUrl: 'https://github.com/Anuup-10/artex-target',
      demoUrl: null,
      art: 'shield',
      snippets: [
        {
          caption: 'Illustrative alert shape (sample fields, not real lab results).',
          lines: [
            'rule WEB_SHELL_DROP   source 192.0.2.50   path /uploads/x.php',
            'rule SCAN_PORTS       decoy ports touched: 6 of 18',
            'tool chain: RECON → EXPLOIT → EXEC → C2',
            'action: containment mode "honeypot"',
          ],
        },
      ],
    },
    {
      id: 'siem-monitoring-work',
      title: 'SIEM Monitoring & Detection Queries',
      kicker: 'Practical work · security monitoring',
      description:
        'Practical security-operations work: monitoring alerts, investigating events, correlating activity across log sources and developing/refining detection queries.',
      objective:
        'Turn raw SIEM alerts into documented investigations with clear evidence, verdicts and tuning notes — the workflow shown in Cases 001–007.',
      stack: ['Wazuh', 'FortiSIEM', 'LogRhythm', 'Windows Event Logs', 'MITRE ATT&CK'],
      highlights: [
        'Alert monitoring, investigation and event correlation.',
        'Detection query development and rule review/tuning.',
        'Incident documentation and security reporting.',
        'Sample queries and write-ups are published in the investigation dossiers; no confidential employer rules or logs are included.',
      ],
      kind: 'practice',
      status: 'Ongoing practice',
      repoUrl: null,
      demoUrl: null,
      art: 'queue',
      snippets: [
        {
          caption: 'What is included in this site (all illustrative samples).',
          lines: [
            '7 dossiers with 10 sections each',
            'sanitised detection logic and sample timelines',
            'no private rules, no customer data, no internal hostnames',
          ],
        },
      ],
    },
    {
      id: 'guidemyadventure',
      title: 'GuideMyAdventure',
      kicker: 'Web development · adventure tourism platform',
      description:
        'An adventure-tourism web platform for Nepal — trip listings, itineraries, bookings and directory features, built on a managed page-builder setup.',
      objective:
        'Give local trekking and adventure operators a manageable, attractive platform to present trips and take enquiries online.',
      stack: ['Web Platform', 'Page Builder', 'Booking Workflow', 'Directory Listings', 'Managed Hosting'],
      highlights: [
        'Trip and activity listings with itinerary and booking enquiry flows.',
        'Directory and listing features for tours and local operators.',
        'Layouts built with a no-code page builder and deployed on managed hosting.',
      ],
      kind: 'web',
      status: 'Web development project',
      repoUrl: null,
      demoUrl: null,
      art: 'compass',
      snippets: [
        {
          caption: 'Live URL',
          lines: ['[ placeholder — add the live site URL in src/content/portfolio.ts ]'],
        },
      ],
    },
    {
      id: 'future-projects',
      title: 'Next build',
      kicker: 'Future projects · open slot',
      description:
        'Space reserved for the next detection-engineering experiment, detection write-up or lab tool. This card is deliberately empty until there is something real to put in it.',
      objective: 'Keep the archive honest: no invented projects, no placeholder screenshots pretending to be shipped work.',
      stack: ['To be determined'],
      highlights: [],
      kind: 'future',
      status: 'Planned',
      repoUrl: null,
      demoUrl: null,
      art: 'horizon',
    },
  ],

  journey: [
    {
      id: 'j-bcs',
      title: 'Started Bachelor of Computer Science',
      detail: 'Texas College of Management & IT — specialization in Cyber Security & Network Technology.',
      period: null,
      status: 'earlier',
      tags: ['Education'],
    },
    {
      id: 'j-web',
      title: 'Built GuideMyAdventure',
      detail: 'An adventure-tourism web platform for Nepal — trip listings, itineraries, bookings and directory features. Web development work that also informs how I reason about web attacks.',
      period: null,
      status: 'earlier',
      tags: ['Web Development', 'Tourism Platform'],
    },
    {
      id: 'j-soc',
      title: 'Security operations practice',
      detail: 'Ongoing hands-on work in SIEM monitoring, alert investigation, event correlation, detection query development and incident documentation across Wazuh, FortiSIEM and LogRhythm exposure.',
      period: 'Ongoing',
      status: 'ongoing',
      tags: ['SOC', 'SIEM', 'Detection', 'Incident Response'],
    },
    {
      id: 'j-artex',
      title: 'ARTEX detection & response lab',
      detail: 'Designing a self-defending lab website (ARTEX Target) and a behavioural detection engine (ARTEX Defence) for agentic offensive frameworks, including containment and alerting.',
      period: 'In progress',
      status: 'in-progress',
      tags: ['Detection Engineering', 'Incident Response'],
    },
  ],

  education: {
    institution: 'Texas College of Management & IT',
    degree: 'Bachelor of Computer Science',
    specialization: 'Cyber Security & Network Technology',
    location: 'Nepal',
    note: 'Beyond coursework, most of my security learning comes from hands-on monitoring practice and lab projects.',
    focusAreas: [
      'Networking & network security',
      'Operating systems (Windows & Linux)',
      'Web technologies & application security',
      'Programming & scripting fundamentals',
      'Databases',
      'Systems security fundamentals',
    ],
  },

  // Leave empty until you hold a certification. The section is hidden while empty.
  certifications: [],

  contact: {
    email: null, // ← placeholder: set to your public email, e.g. 'you@example.com'
    linkedin: null, // ← placeholder: set to 'https://www.linkedin.com/in/…'
    github: 'https://github.com/Anuup-10',
    location: 'Nepal',
    note: 'The fastest way to reach me is GitHub or email. The form below uses your mail app if no delivery endpoint is configured.',
  },
};
