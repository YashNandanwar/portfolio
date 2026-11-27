export const resumeData = {
  name: "Yash Nandanwar",
  role: "Artificial Intelligence & Data Science Student",
  contact: {
    email: "yashnandanwar2005@gmail.com",
    phone: "919730638487",
    linkedin: "https://linkedin.com/in/yashnandanwar",
    github: "https://github.com/YashNandanwar",
  },
  education: [
    {
      institution: "Yeshwantrao Chavan College of Engineering",
      location: "Nagpur, India",
      degree: "B.Tech, Artificial Intelligence & Data Science",
      score: "CGPA: 7.86/10",
      period: "Aug 2023 - Jun 2027"
    },
    {
      institution: "ST. XAVIER'S, Nagpur",
      location: "Nagpur, India",
      degree: "CBSE",
      score: "Class XII: 67.6% ",
      period: "Completed 2023"
    },
    {
      institution: "Sandipani School, Nagpur",
      location: "Nagpur, India",
      degree: "CBSE",
      score: "Class X: 73.5%",
      period: "Completed 2021"
    }
  ],
  experience: [
    {
      title: "Data Analytics Intern",
      company: "Alexler",
      location: "Nagpur",
      period: "Jun 2025 - Jul 2025",
      description: [
        "Cleaned and preprocessed 5+ multi-sheet datasets containing 500+ student records across academics, mental health, and usage patterns.",
        "Built Pivot Tables, Lookup functions, correlation analysis, and Matplotlib visualizations to identify 12+ trends and 3 behavioral drivers, improving reporting efficiency by 35%."
      ]
    },
    {
      title: "Summer Vacation Trainee",
      company: "Ordnance Factory Ambajhari",
      location: "Nagpur",
      period: "Jun 2026",
      description: [
        "Successfully completed a 1-month Summer Vacation Course at Ordnance Factory Ambajhari, a Unit of Yantra India Limited under the Ministry of Defence.",
        "Gained exposure to professional work practices and organizational operations; received Good & Satisfactory performance evaluation."
      ]
    }
  ],
  projects: [
    {
      name: "TokenShield",
      tagline: "Real-Time Behavioral Security Engine",
      period: "Oct 2025 - Present",
      description: "A low-latency HTTP behavioral scoring system designed to detect and mitigate session hijacking attempts.",
      technologies: ["Redis", "Nginx", "iptables", "Docker", "Scikit-learn"],
      features: [
        "Processed 7 concurrent signals in <5ms, achieving 99.9% uptime.",
        "Engineered a 4-layer mitigation pipeline with <172ms response time.",
        "Simulated 68 req/sec peak loads using a 10-node Docker swarm.",
        "Implemented an Isolation Forest model achieving 91% precision and 94% detection."
      ],
      github: "",
      live: ""
    },
    {
      name: "FILEGUARD AI",
      tagline: "AI-Powered Smart File Security & Integrity Scanner",
      period: "Nov 2026 - Present",
      description: "A full-stack cybersecurity platform that performs multi-stage static file analysis to detect malware indicators, file corruption, suspicious binaries, and potential security threats before installation.",
      technologies: ["Next.js 14", "TypeScript", "Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "ClamAV", "YARA", "VirusTotal API", "pefile", "ReportLab"],
      features: [
        "Engineered a 7-stage static analysis pipeline integrating ClamAV, YARA, PE binary inspection, and VirusTotal threat intelligence.",
        "Implemented SHA-256/MD5 hashing, magic-byte verification, archive integrity checks, and ZIP-bomb and path traversal detection.",
        "Developed an explainable 0–100 risk scoring engine with categorized threat assessments and actionable security recommendations.",
        "Built persistent scan history, real-time security dashboards, and downloadable PDF audit reports with isolated, zero-execution file handling."
      ],
      github: "https://github.com/YashNandanwar/FILEGUARD-AI",
      live: "https://fileguard-ai.vercel.app"
    },
    {
      name: "MORPH57",
      tagline: "AI-Powered ATS-Optimized Resume Builder",
      period: "Apr 2026 - May 2026",
      description: "An AI-powered resume platform processing job descriptions to tailor resumes with high keyword match accuracy.",
      technologies: ["Next.js 14", "TypeScript", "Python", "FastAPI", "PostgreSQL", "Prisma"],
      features: [
        "Processed 50+ job descriptions with 91% keyword match accuracy.",
        "Architected 2 AI agents for job-description parsing and resume tailoring.",
        "Implemented 5+ professional templates with PDF export using React-PDF.",
        "Developed resume history management supporting 20+ tailored resumes, reducing rework time by 90%."
      ],
      github: "",
      live: ""
    }
  ],
  skills: {
    languages: ["Python", "Java", "C++", "C", "SQL"],
    frontend: ["HTML", "CSS", "JavaScript", "TypeScript", "Next.js", "React"],
    backend: ["Flask", "FastAPI", "REST APIs"],
    databases: ["PostgreSQL", "MySQL", "MongoDB"],
    dataAndAI: ["Pandas", "NumPy", "Matplotlib", "Scikit-learn", "NLTK", "Machine Learning", "Data Analytics"],
    tools: ["Git", "GitHub", "Docker", "Redis", "Nginx", "Prisma", "Vercel", "Streamlit", "Figma", "Canva", "VS Code", "Postman"]
  },
  achievements: [
    {
      name: "Generative AI",
      issuer: "AWS",
      context: ""
    },
    {
      name: "ML Workshop",
      issuer: "IIT Bombay",
      context: ""
    },
    {
      name: "Data Visualisation",
      issuer: "Tata Group (Forage)",
      context: "Top 10% badge"
    },
    {
      name: "Committee Head (Design)",
      issuer: "CTSC",
      context: "Led 2 departmental publications: DHYAAS magazine & Technosavvy newspaper"
    },
    {
      name: "Symphonica Finalist",
      issuer: "YASH 26.0",
      context: "Eagles Club Member"
    },
    {
      name: "YouTuber & Guitarist",
      issuer: "13+ years performing",
      context: "3+ technical workshops conducted"
    }
  ]
};
