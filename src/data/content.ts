export type Lang = 'en' | 'de';

export const content = {
  en: {
    role: 'M.Sc. Informatics @ TU München · Software Engineering, IT Security & Distributed Systems',
    availability: 'Open to Working Student & Junior Software / Security Roles in Munich',
    heroBio:
      "Computer Science graduate and Master's student at the Technical University of Munich (TUM), with a strong interest in software engineering, IT security, and distributed systems. Experienced in software development and simulation-based research, particularly in analyzing security and performance trade-offs in blockchain systems. I enjoy tackling complex technical problems, exploring new technologies, and developing practical solutions through analytical thinking and continuous learning.",
    ctaProjects: 'Explore Projects',
    ctaSandbox: 'Launch Security & Consensus Lab',
    sections: {
      projects: 'Featured Engineering & Research',
      experience: 'Experience & Education',
      sandbox: 'Interactive Security & Consensus Lab',
      focus: 'Core Focus Areas & Technical Stack',
    },
    focusAreas: [
      'Software Engineering & Development',
      'IT Security & Cybersecurity',
      'Distributed Systems',
      'Blockchain Technology',
      'Simulation & Performance Analysis',
      'Data Analysis',
    ],
    projects: [
      {
        title: 'Atosim — Blockchain Security & Performance Simulation',
        tag: 'Java · Kotlin · Thesis & HiWi Research',
        description:
          'Simulation-based research framework developed for B.Sc. thesis ("Toward Enhanced Overall Security of the Bitcoin System Through Pareto-Optimal Configuration") and ongoing HiWi research at TUM & Ulm, analyzing security and performance trade-offs in Proof-of-Work systems.',
        highlights: ['Security vs. throughput trade-offs', 'Pareto-optimal analysis', 'Multi-threaded JVM engine'],
        github: 'https://github.com/DarrenHendarmin',
      },
      {
        title: 'NetGuard C++ — Network Intrusion & PCAP Analyzer',
        tag: 'C++20 · IT Security & Systems',
        description:
          'Zero-dependency C++20 network intrusion detector and binary PCAP analyzer featuring bounds-checked std::span frame parsing, sliding-window SYN flood/port scan/ARP spoofing detection, JSONL SIEM alerts, Docker support, and ASan/UBSan CI.',
        highlights: ['Zero-copy L2–L4 parsing', 'Sub-millisecond inspection', 'ASan & UBSan verified'],
        github: 'https://github.com/DarrenHendarmin/netguard-cpp',
      },
      {
        title: 'Interactive Security & PoW Consensus Lab',
        tag: 'TypeScript · React · Web Crypto API',
        description:
          'Browser-native engineering utility combining an interactive Proof-of-Work fork/attack simulator with client-side JWT auditing, Shannon entropy analysis, and Web Crypto SHA-256 inspection.',
        highlights: ['100% client-side execution', 'Real-time trade-off modeling', 'Bilingual DE/EN UI'],
        github: 'https://github.com/DarrenHendarmin',
      },
    ],
    experience: [
      {
        period: '08/2026 – Present',
        title: 'Student Research Assistant (HiWi) — Blockchain Security',
        org: 'TU München & Universität Ulm',
        bullets: [
          'Developing modular simulation components and automated experiment pipelines for distributed consensus research.',
          'Analyzing security and performance trade-offs under adversarial scenarios and co-authoring research publications.',
        ],
      },
      {
        period: '04/2023 – 08/2023',
        title: 'Software Engineering & Penetration Testing Intern',
        org: 'PwC',
        bullets: [
          'Contributed to software feature development and technical architecture of the METUS modeling platform.',
          'Executed systematic software testing and web/application penetration testing engagements.',
        ],
      },
      {
        period: '2021 – Present',
        title: 'M.Sc. & B.Sc. in Informatics (Computer Science)',
        org: 'Technical University of Munich (TUM)',
        bullets: [
          'B.Sc. Thesis on Pareto-optimal security and performance configurations in Proof-of-Work blockchains.',
          'Focus areas: Software Engineering, IT Security, Distributed Systems, Simulation & Data Analysis.',
        ],
      },
    ],
    sandbox: {
      powTitle: 'Proof-of-Work Security & Performance Trade-Off Simulator',
      powDesc:
        'Adjust block interval, network propagation delay, and attacker hashpower to analyze fork rates, throughput, and selfish mining profitability thresholds.',
      cryptoTitle: 'Client-Side JWT & Entropy Inspector (Web Crypto)',
      cryptoDesc:
        'Audit JWT headers/claims for weak algorithms (alg: none / missing signature) or evaluate secret entropy and live SHA-256 digests locally in your browser.',
    },
  },
  de: {
    role: 'M.Sc. Informatik @ TU München · Softwareentwicklung, IT-Sicherheit & Verteilte Systeme',
    availability: 'Offen für Werkstudenten- & Junior-Stellen (Software / Security) in München',
    heroBio:
      'Informatik-Absolvent und Masterstudent an der Technischen Universität München (TUM) mit großem Interesse an Softwareentwicklung, IT-Sicherheit und verteilten Systemen. Erfahrung in der Softwareentwicklung sowie in simulationsbasierter Forschung, insbesondere bei der Analyse von Sicherheits- und Leistungsaspekten von Blockchain-Systemen. Ich beschäftige mich gerne mit komplexen technischen Fragestellungen, arbeite mich in neue Technologien ein und entwickle analytisch fundierte, praxisorientierte Lösungen.',
    ctaProjects: 'Projekte ansehen',
    ctaSandbox: 'Security- & Konsens-Labor starten',
    sections: {
      projects: 'Ausgewählte Projekte & Forschung',
      experience: 'Berufserfahrung & Studium',
      sandbox: 'Interaktives Security- & Konsens-Labor',
      focus: 'Schwerpunkte & Tech-Stack',
    },
    focusAreas: [
      'Software Engineering & Development',
      'IT-Sicherheit & Cybersecurity',
      'Verteilte Systeme (Distributed Systems)',
      'Blockchain-Technologie',
      'Simulation & Performanzanalyse',
      'Datenanalyse (Data Analysis)',
    ],
    projects: [
      {
        title: 'Atosim — Blockchain-Sicherheits- & Performanzsimulation',
        tag: 'Java · Kotlin · Bachelorarbeit & HiWi-Forschung',
        description:
          'Simulationsbasiertes Forschungs-Framework aus der Bachelorarbeit („Toward Enhanced Overall Security of the Bitcoin System Through Pareto-Optimal Configuration“) und laufender HiWi-Forschung an TUM & Ulm zur Analyse von Sicherheits- und Leistungsaspekten in Blockchain-Systemen.',
        highlights: ['Sicherheits- & Leistungs-Trade-offs', 'Pareto-Optimierung', 'Multithreaded JVM-Engine'],
        github: 'https://github.com/DarrenHendarmin',
      },
      {
        title: 'NetGuard C++ — Network Intrusion & PCAP Analyzer',
        tag: 'C++20 · IT-Sicherheit & Systementwicklung',
        description:
          'Abhängigkeitsfreier C++20-Netzwerk-Analysator (NIDS) zur Echtzeit-Erkennung von TCP-SYN-Floods, Port-Scans und ARP-Spoofing inkl. JSONL-SIEM-Alerting, Docker und ASan/UBSan-CI.',
        highlights: ['Zero-Copy L2–L4 Parsing', 'Sub-Millisekunden Latenz', 'ASan & UBSan geprüft'],
        github: 'https://github.com/DarrenHendarmin/netguard-cpp',
      },
      {
        title: 'Interaktives Security- & PoW-Konsens-Labor',
        tag: 'TypeScript · React · Web Crypto API',
        description:
          'Clientseitige Web-Anwendung mit interaktivem Proof-of-Work-Simulator sowie lokalem JWT-Auditor, Passwort-Entropie-Rechner und Web-Crypto-SHA-256-Hashing.',
        highlights: ['100% lokale Ausführung', 'Echtzeit-Trade-off-Analyse', 'Zweisprachig DE/EN'],
        github: 'https://github.com/DarrenHendarmin',
      },
    ],
    experience: [
      {
        period: '08/2026 – heute',
        title: 'Studentische Hilfskraft (HiWi) — Blockchain Security',
        org: 'TU München & Universität Ulm',
        bullets: [
          'Weiterentwicklung modularer Simulationskomponenten und automatisierter Experiment-Pipelines für verteilte Konsenssysteme.',
          'Analyse von Sicherheits- und Leistungsaspekten unter Angriffsmodellen sowie Mitarbeit an wissenschaftlichen Publikationen.',
        ],
      },
      {
        period: '04/2023 – 08/2023',
        title: 'Praktikant im Bereich Softwareentwicklung & Pentesting',
        org: 'PwC',
        bullets: [
          'Weiterentwicklung der METUS-Modeling-Software und Implementierung technischer Lösungen.',
          'Durchführung von systematischem Software-Testing und Penetration-Testing.',
        ],
      },
      {
        period: '2021 – heute',
        title: 'M.Sc. & B.Sc. Informatik',
        org: 'Technische Universität München (TUM)',
        bullets: [
          'Bachelorarbeit zur Pareto-optimalen Sicherheits- und Leistungskonfiguration von Proof-of-Work-Blockchains.',
          'Schwerpunkte: Softwareentwicklung, IT-Sicherheit, Verteilte Systeme, Simulation und Datenanalyse.',
        ],
      },
    ],
    sandbox: {
      powTitle: 'Proof-of-Work Sicherheits- & Leistungs-Simulator',
      powDesc:
        'Passen Sie Blockintervall, Netzwerk-Propagationsverzögerung und Angreifer-Hashrate an, um Fork-Raten, Durchsatz und Selfish-Mining-Schwellenwerte in Echtzeit zu analysieren.',
      cryptoTitle: 'Clientseitiger JWT- & Entropie-Inspektor (Web Crypto)',
      cryptoDesc:
        'Prüfen Sie JWT-Tokens auf unsichere Algorithmen (alg: none / fehlende Signatur) oder berechnen Sie Entropie und SHA-256-Hashes direkt im Browser.',
    },
  },
};
