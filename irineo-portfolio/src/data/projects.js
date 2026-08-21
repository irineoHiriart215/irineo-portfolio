export const projects = [
  {
  id: "lapf-management-platform",
  title: "LAPF Enterprise Management Platform",
  type: "Enterprise Software - Capstone Project",
  year: "2026",
  status: "In Progress",
  description: "An enterprise management platform designed to digitize treasury operations, automate payment reconciliation, and enforce administrative regulations for regional sports organizations.",
  tags: ["Laravel", "PHP", "MariaDB", "PMBOK v6", "Software Architecture"],
  color: "bg-blue-600/15",
  fullDescription: "Developed as a formal extension and final degree project for the Liga Amateur Platense de Fútbol (LAPF) by a team of 5 systems engineering students, covering 30 affiliated institutions across 5 regional jurisdictions. The project addresses critical administrative and financial bottlenecks by replacing manual, error-prone workflows with a centralized digital infrastructure. Operating under a formal Service Agreement and following strict PMBOK v6 project management standards, the system digitizes treasury operations, automates bank reconciliation, and enforces regulatory controls for player transfers and disciplinary tracking.",
  images: [
    // Agrega aquí las capturas cuando estén disponibles en el desarrollo
  ],
  githubUrl: "",
  liveUrl: "",
  pdfUrl: "",
  contributions: [
    "Elicited functional requirements through direct discovery meetings with the League President and Treasurer, translating organizational priorities into formal system specifications",
    "Analyzed and mapped internal administrative and treasury processes to design a tailored system architecture aligned with operational workflows.",
    "Co-authored project charters, scope baselines, and management plans following PMBOK v6 standards to govern future full-stack development phases.",
  ],
  features: [
    {
      title: "Automated Treasury & Dynamic Account Ledger",
      desc: "Engineered a centralized proof-of-payment upload system that dynamically updates club ledger balances and automates email notifications for upcoming or overdue debt."
    },
    {
      title: "Automated Financial Reconciliation Engine",
      desc: "Designed an automated reconciliation module to cross-reference incoming club payments against vendor costs, administrative expenses, and staff payroll."
    },
    {
      title: "State-Based Administrative Lockouts",
      desc: "Implemented automated enforcement rules that restrict administrative transactions (such as player transfers) for clubs exceeding 60-day debt thresholds."
    },
    {
      title: "Eligibility & Disciplinary Tracking",
      desc: "Created dedicated modules for senior player medical clearance validation and disciplinary sanction management for youth categories (6th division to infants)."
    },
    {
      title: "Public Inter-League Transfer Registry",
      desc: "Digitized physical book records into a public, searchable ledger for inter-league player transfers, ensuring transparency across affiliated clubs."
    }
  ]
  },
  {
    id: "incident-requirements-manager",
    title: "Requirement & Incident Management System",
    type: "System Design - Full-Stack Development",
    year: "2024",
    status: "Completed",
    description: "A centralized management system designed to track technical requirements and system incidents. Built with a focus on traceability and operational transparency for engineering teams.",
    tags: ["Node.js", "Express.js", "React.js", "MySQL"],
    color: "bg-emerald-600/15",
    fullDescription: "The development of this platform followed a rigorous engineering lifecycle, beginning with the critical phase of requirement elicitation and analysis to align technical goals with organizational needs. I contributed extensively to the initial system design, architecting the relational database schema and defining the UI/UX framework to ensure operational efficiency. My primary technical focus was the backend engineering, where I designed and developed a comprehensive suite of RESTful API endpoints to facilitate secure and scalable data orchestration. During the final stages of the project, I transitioned to the client-side implementation, optimizing frontend components and refining the interface to enhance the overall user experience and ensure a high standard of system reliability.",
    images: [
      "/projects/Requirement/MLogIn.png",
      "/projects/Requirement/MReqFilters.png",
      "/projects/Requirement/MNewReq.png",
      "/projects/Requirement/MBurguer.png",
      "/projects/Requirement/ReqHome.png",
      "/projects/Requirement/UsersHome.png",
      "/projects/Requirement/ReqFilters.png",
      "/projects/Requirement/MReqHome.png",
      "/projects/Requirement/NewReq.png",
    ],
    githubUrl: "",
    liveUrl: "",
    contributions: [
    "Led the requirement elicitation and analysis phase, translating complex business workflows into a structured technical roadmap.",
    "Architected and developed a comprehensive RESTful API layer to orchestrate secure data delivery and enforce strict state-machine logic for incident transitions.",
    "Spearheaded the mobile-first UX design, implementing strategic information architecture to prioritize critical data points and optimize workflows for users on the move.",
    "Designed a highly normalized PostgreSQL database schema optimized for high-density data management, ensuring departmental isolation and full auditability.",
    "Orchestrated the transition to frontend development, refining UI components and implementing complex client-side logic to reduce operational friction for end-users.",
    "Integrated a requirement-linking engine to ensure full traceability and impact analysis, aligning the system with ISO 9001 software quality management standards."
  ],
  features: [
    {
      title: "Cross-Module Dependency & Traceability",
      desc: "Engineered a relational mapping system that links technical requirements with concurrent incidents. This provides a rigorous audit trail and facilitates proactive impact analysis during the system’s development lifecycle."
    },
    {
      title: "Enterprise RBAC & Directory Orchestration",
      desc: "Developed a centralized directory for managing employee profiles and departmental assignments, integrated with a Role-Based Access Control (RBAC) model to ensure data security and operational isolation."
    },
    {
      title: "Multi-Dimensional Query Engine",
      desc: "Implemented an advanced filtering layer designed for high-density datasets. This allows administrators to perform multi-parameter queries in real-time, isolating critical incidents by priority, status, or type to maintain operational visibility."
    },
    {
    title: "Context-Aware Mobile Interface",
    desc: "Designed a specialized mobile experience focused on field operations. By applying strategic information architecture, the interface prioritizes high-impact data—such as urgent status updates and real-time alerts—ensuring maximum utility and minimal cognitive load for users in mobile environments."
  },
  {
    title: "Integrity-First Input Validation",
    desc: "Implemented a rigorous frontend validation engine and custom error-handling framework. This ensures data consistency at the point of entry, preventing incomplete requirement submissions and maintaining the overall reliability of the system’s relational records."
  }
  ]
  },
  {
    id: "measured-parking-app",
    title: "Measured Parking App",
    type: "Mobile Applications Development",
    year: "2025",
    status: "Completed",
    description: "An independent dual-interface information system for urban parking management. Engineered for a high-performance mobile experience, real-time data synchronization and administrative zone management, featuring a redirection bridge to official municipal payment platforms.",
    tags: ["React Native", "Expo Go", "Google Maps API", "Node.js", "Express.js", "MySQL", "Zustand"],
    color: "bg-slate-500/20",
    fullDescription:"An independent full-stack project developed by a team of three using Git. It is a real-time information system designed to manage and display urban parking data. While contributing to the React Native frontend, I primarily focused on the Backend (Node.js, Express, and MySQL), implementing the logic to manage parking zones and pricing dynamically. The system allows administrators to update parking rules in real-time and provides mobile users with accurate information before redirecting them to the official SEM La Plata app for payment.",
    images: [
      "/projects/Parking/Home.jpg",
      "/projects/Parking/UserInfo.jpeg", 
      "/projects/Parking/ZoneSelection.jpeg",      
      "/projects/Parking/UserHome.jpeg",
      "/projects/Parking/Parking.jpeg",
      "/projects/Parking/Advise.jpeg", 
      "/projects/Parking/NewZone.jpeg"
    ],
    githubUrl: "", 
    liveUrl: "",
    features: [
      { title: "Dynamic Administrative Control", desc: "A centralized interface for real-time management of parking zones, operating hours, and pricing rules." },
      { title: "Map-Based Information Layer", desc: "Interactive mobile interface using Google Maps for consulting parking zones and active regulations based on geolocation." },
      { title: "Official Service Bridge", desc: "Automated redirection logic that facilitates the transition from information discovery to the official municipal payment platform." }
    ],
    contributions: [
      "Designed and implemented the MySQL relational database schema to manage dynamic zone pricing and user records.",
      "Developed the RESTful API using Node.js and Express to handle administrative updates and mobile data requests.",
      "Integrated Google Maps SDK on the mobile client to visualize parking boundaries and user geolocation.",
      "Managed version control and collaborative workflows using Git within a team of three developers.",
      "Developed the redirection logic to ensure a reliable handoff between the custom information system and external municipal apps."
    ]
  },
  {
    id: "event-management-paltform",
    title: "Event & Ticket Management Platform",
    type: "Software Engineering Project (Full-Stack, QA)",
    year: "2025",
    status: "Completed",
    description: "Django-based platform with CI/CD pipelines via GitHub Actions and unit testing in a 5-person team.",
    tags: ["Django", "Python", "CI/CD", "GitHub Actions"],
    color: "bg-indigo-600/15",
    fullDescription: "Developed by a team of five using Git, this project focuses on the robust orchestration of event lifecycle and ticket sales. My primary technical contribution centered on the backend infrastructure and the implementation of Software Quality standards. I engineered some of the CI/CD pipelines to automate testing and deployment, ensuring that every logic update maintained system integrity. The platform was designed to handle concurrent user requests.",
    images: [],
    githubUrl: "",
    liveUrl: "",
    features: [
      { 
        title: "Automated CI/CD Pipeline", 
        desc: "Implementation of GitHub Actions for automated building, testing, and deployment to maintain a stable production environment." 
      },
      { 
        title: "Transactional Ticket Logic", 
        desc: "Secure backend implementation for ticket generation and distribution, preventing double-booking and ensuring data consistency." 
      },
      { 
        title: "Scalable Event Management", 
        desc: "Administrative tools for real-time creation and monitoring of large-scale events and inventory." 
      }
    ],
    contributions: [
      "Architected the CI/CD workflow using GitHub Actions to automate unit testing and integration checks.",
      "Implemented a comprehensive unit testing suite using Jest to ensure logic reliability across critical backend services.",
      "Developed RESTful API endpoints for ticket transactions and user authentication using Node.js and Express.",
      "Collaborated in a team of five, managing complex merge strategies and Pull Requests to maintain code quality."
    ],
  }
];