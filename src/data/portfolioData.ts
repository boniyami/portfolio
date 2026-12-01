import { ExperienceItem, ProfileData, ProjectItem, SkillGroup } from '../types/portfolio';

export const PROFILE: ProfileData = {
  name: 'Boni Yamin',
  headline: 'Junior Full-Stack & Backend Software Engineer',
  location: 'Dhaka, Bangladesh',
  availability: 'Open to Dhaka on-site/hybrid & remote international roles',
  positioning:
    'Analytical problem-solver combining a B.Sc. in Mathematics and prior high school mathematics teaching experience with hands-on full-stack and backend engineering (.NET / ASP.NET Core, C#, SQL Server, JavaScript/TypeScript, React, Angular, and Node.js/Express/MongoDB).',
  githubUrl: 'https://github.com/boniyami',
  githubHandle: 'github.com/boniyami',
  // Placeholder recruiter-ready links (update with live URLs/files before deployment)
  linkedinUrl: 'https://www.linkedin.com/in/boni-yamin-placeholder',
  email: 'boniyamin.dev@example.com',
  resumeUrl: '#contact',
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'backend',
    title: 'Backend & Frameworks',
    subtitle: 'RESTful API design, security workflows, and enterprise .NET / Node.js architectures',
    skills: [
      'C#',
      'ASP.NET Core Web API',
      'ASP.NET MVC',
      '.NET MAUI',
      'Node.js',
      'Express.js',
      'REST APIs',
      'Swagger / OpenAPI',
      'JWT Auth & Refresh Token Rotation',
      'Role-Based Access Control (RBAC)',
      'Audit Logging',
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend & UI',
    subtitle: 'Component-driven interfaces, form workflows, and responsive layouts',
    skills: [
      'React',
      'Angular',
      'JavaScript',
      'TypeScript',
      'HTML5',
      'CSS3',
      'Responsive UI Layouts',
    ],
  },
  {
    id: 'databases',
    title: 'Databases & Data Engineering',
    subtitle: 'Relational modeling, query optimization, transactional integrity, and reporting',
    skills: [
      'Microsoft SQL Server',
      'SQL Server Express (SQLEXPRESS / MSSQLLocalDB)',
      'Entity Framework Core',
      'MongoDB',
      'Database Design & Normalization',
      'Stored Procedures & Views',
      'Triggers, Indexes & Sequences',
      'Transactions & Error Handling',
      'Excel Dashboards & Reporting',
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Engineering Workflow',
    subtitle: 'Version control, API verification, mobile tooling, and local debugging',
    skills: [
      'Git',
      'GitHub',
      'Visual Studio 2022',
      'VS Code',
      'PowerShell',
      'Postman',
      'Android SDK CLI & Emulators',
      'Windows Development Environment',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'hms-system',
    title: 'Hospital Management System',
    repoLabel: 'HMS_FinalProject_IsDB / Hospital_Management_API / HMS_DB',
    category: 'Full-Stack / .NET',
    timeline: '2026',
    role: 'Backend & Database Architect',
    featured: true,
    summary:
      'Full-stack healthcare management system built with ASP.NET Core Web API and SQL Server supporting clinical operations, secure access control, and structured auditability.',
    techStack: [
      'C#',
      'ASP.NET Core Web API',
      'SQL Server',
      'Entity Framework Core',
      'JWT Refresh Token Rotation',
      'RBAC',
      'Swagger / OpenAPI',
    ],
    architectureHighlights: [
      'Implemented JWT authentication with refresh token rotation and Role-Based Access Control (RBAC) across clinical and administrative roles.',
      'Built an audit logging mechanism to trace sensitive state changes and operational actions.',
      'Designed relational modules and API endpoints covering doctors, schedules, patients, medical records, diagnoses, prescriptions, lab tests, medicines, and bed allocations.',
      'Structured HMS_DB in SQL Server with clean relational constraints and transactional consistency.',
    ],
    githubUrl: 'https://github.com/boniyami',
  },
  {
    id: 'egamers-crud',
    title: 'EGamers CRUD Application',
    repoLabel: 'EGamers-CRUD-apllication / EGamersCRUDApi / EGamers_Client',
    category: 'Full-Stack / .NET',
    timeline: 'October 2026',
    role: 'Full-Stack Developer',
    featured: true,
    summary:
      'Full-stack player and game management web application pairing an ASP.NET Core Web API backend (EGamersCRUDApi) with a modular Angular frontend (EGamers_Client).',
    techStack: ['ASP.NET Core Web API', 'C#', 'Angular', 'TypeScript', 'Entity Framework Core', 'SQL Server'],
    architectureHighlights: [
      'Decoupled backend REST API (EGamersCRUDApi) and SPA frontend client (EGamers_Client) for clean separation of concerns.',
      'Implemented full Create, Read, Update, and Delete workflows for player profiles and game records.',
      'Published and documented full-stack source code on GitHub in October 2026.',
    ],
    githubUrl: 'https://github.com/boniyami',
  },
  {
    id: 'product-sales-system',
    title: 'Product & Sales Management System',
    repoLabel: 'ProductSaleApi + Angular',
    category: 'Full-Stack / .NET',
    timeline: 'September 2026',
    role: 'Full-Stack Developer',
    summary:
      'Backend API and Angular client supporting inventory product management, sales tracking, image file uploads, and Entity Framework Core data seeding.',
    techStack: ['ASP.NET Core Web API', 'C#', 'Angular', 'Entity Framework Core', 'SQL Server', 'REST APIs'],
    architectureHighlights: [
      'Built ProductSaleApi endpoints for product catalog management and sales transaction tracking.',
      'Integrated image upload handling for product media assets alongside API data models.',
      'Configured Entity Framework Core database seeding for repeatable local development and testing setups.',
    ],
    githubUrl: 'https://github.com/boniyami',
  },
  {
    id: 'gamearea-ecommerce',
    title: 'GAMEArea / GameStore E-Commerce',
    repoLabel: 'GAMEArea / GameStore-ECommerce',
    category: 'Node.js / Express',
    timeline: '2026',
    role: 'Full-Stack JavaScript Developer',
    featured: true,
    summary:
      'Full-stack PC game e-commerce web application built with Node.js, Express, and MongoDB featuring shopping cart controls, email-based delivery checkout, and admin access restrictions.',
    techStack: ['Node.js', 'Express.js', 'MongoDB', 'JavaScript', 'HTML5', 'CSS3'],
    architectureHighlights: [
      'Implemented interactive shopping cart state and quantity controls across the storefront catalog.',
      'Engineered an email-based game delivery checkout workflow for order fulfillment.',
      'Added role/admin route restrictions to protect catalog management and administrative operations.',
    ],
    githubUrl: 'https://github.com/boniyami',
  },
  {
    id: 'byte-space-ui',
    title: 'Byte Space Landing & Auth UI',
    repoLabel: 'byte-space-landing / boniyami/byte-space',
    category: 'Frontend',
    timeline: 'October 2026',
    role: 'Frontend Developer (Doin Tech Assessment)',
    summary:
      'Responsive landing page, login, and signup user interface completed and deployed in October 2026 as a technical frontend assessment for Doin Tech Limited.',
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI Design'],
    architectureHighlights: [
      'Delivered clean, responsive landing, login, and signup views tailored for multi-device viewports.',
      'Completed and deployed under assessment deadlines with structured layout hierarchy and form UX.',
    ],
    githubUrl: 'https://github.com/boniyami',
  },
  {
    id: 'schooldb-sql',
    title: 'schoolDB — Relational SQL Server System',
    repoLabel: 'schoolDB (DDL.sql & DML.sql)',
    category: 'Databases',
    timeline: '2026',
    role: 'Database Developer',
    featured: true,
    summary:
      'Comprehensive Microsoft SQL Server database project demonstrating production-grade schema architecture, programmability objects, and transactional error handling.',
    techStack: [
      'Microsoft SQL Server',
      'T-SQL',
      'Stored Procedures',
      'Triggers & Views',
      'Clustered / Non-Clustered Indexes',
      'Transactions',
    ],
    architectureHighlights: [
      'Organized schema boundaries using custom SQL schemas, sequences, and clustered/non-clustered indexes for query performance.',
      'Authored stored procedures, user-defined functions (UDFs), views, triggers, and cursors across DDL.sql and DML.sql.',
      'Implemented explicit transaction blocks with TRY...CATCH error handling to safeguard data integrity.',
    ],
    githubUrl: 'https://github.com/boniyami',
  },
  {
    id: 'relational-db-structures',
    title: 'Domain Database Systems Collection',
    repoLabel: 'Inventory, College & Vehicle Repair DBs',
    category: 'Databases',
    timeline: '2026',
    role: 'Database Designer',
    summary:
      'Normalized relational database structures and SQL implementations covering Inventory Management, College Management, and Vehicle Repair Management workflows.',
    techStack: ['Microsoft SQL Server', 'SQL Server Express', 'Database Design', 'T-SQL', 'Excel Reporting'],
    architectureHighlights: [
      'Modeled entity relationships, foreign key constraints, and lookup structures for three distinct business domains.',
      'Built SQL inventory tracking tables and structured queries suitable for operational reporting and Excel dashboards.',
    ],
    githubUrl: 'https://github.com/boniyami',
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: 'itransition',
    role: 'Intern Developer Training Program (.NET Specialization)',
    organization: 'Itransition',
    period: 'Starts December 11, 2026 (2-Month Online Program)',
    locationOrMode: 'Remote / Online',
    type: 'training',
    badge: 'Upcoming',
    highlights: [
      'Qualified after passing the October 2026 .NET Development placement assessment with 75% (46.36 of 62.00 points).',
      'Selected for the 2-month intensive .NET specialization engineering training track.',
    ],
  },
  {
    id: 'datheon',
    role: 'Full-Stack Web Development Intern',
    organization: 'Datheon',
    period: 'Started October 2026',
    locationOrMode: 'Internship',
    type: 'experience',
    highlights: [
      'Contributing to full-stack web application features spanning frontend UI workflows and backend API integration.',
    ],
  },
  {
    id: 'dointech',
    role: 'Frontend Assessment Project (byte-space)',
    organization: 'Doin Tech Limited',
    period: 'Completed & Deployed October 2026',
    locationOrMode: 'Assessment Deliverable',
    type: 'experience',
    highlights: [
      'Designed, built, and deployed the byte-space-landing / boniyami/byte-space landing, login, and signup UI.',
    ],
  },
  {
    id: 'softgrowtech',
    role: 'Backend Developer Intern',
    organization: 'SoftGrowTech',
    period: 'Started September 1, 2026',
    locationOrMode: 'Remote',
    type: 'experience',
    highlights: [
      'Developing and maintaining backend services, RESTful endpoints, and database operations in a remote engineering setup.',
    ],
  },
  {
    id: 'star-computer',
    role: 'Software Engineer Association',
    organization: 'Star Computer Systems Limited',
    period: '2026',
    locationOrMode: 'Dhaka, Bangladesh',
    type: 'experience',
    highlights: [
      'Associated in a Software Engineer capacity collaborating within enterprise software workflows and .NET/SQL environments.',
    ],
  },
  {
    id: 'isdb-bisew',
    role: 'IT Scholarship Programme — Enterprise Software Development',
    organization: 'IsDB-BISEW (Islamic Development Bank – Bangladesh Islamic Solidarity Educational Wakf)',
    period: 'Completed Late 2026 (8.5 Months, 13 Modules)',
    locationOrMode: 'Dhaka, Bangladesh',
    type: 'training',
    highlights: [
      'Completed an intensive 8.5-month, 13-module professional training curriculum covering SQL, C#, HTML, CSS, JavaScript, ASP.NET MVC, ASP.NET Core, Angular, React, and .NET MAUI.',
      'Delivered capstone full-stack Hospital Management System (HMS) with ASP.NET Core Web API and SQL Server.',
    ],
  },
  {
    id: 'bsc-math',
    role: 'B.Sc. in Mathematics',
    organization: 'Bachelor of Science Degree',
    period: 'Completed by September 2026',
    locationOrMode: 'Bangladesh',
    type: 'education',
    highlights: [
      'Built strong foundations in formal logic, discrete structures, linear algebra, probability, and quantitative problem-solving.',
    ],
  },
  {
    id: 'math-teacher',
    role: 'Assistant Teacher of Mathematics',
    organization: 'High School (Earlier Career)',
    period: 'Prior to Software Engineering Transition',
    locationOrMode: 'On-site',
    type: 'experience',
    highlights: [
      'Taught high school mathematics, translating abstract analytical concepts into clear, structured step-by-step explanations.',
      'Brings classroom communication clarity, patience in debugging, and analytical discipline to engineering teams.',
    ],
  },
];

export const CATEGORY_FILTERS = [
  'All',
  'Full-Stack / .NET',
  'Node.js / Express',
  'Frontend',
  'Databases',
] as const;
