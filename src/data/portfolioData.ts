export interface StatItem {
  value: string;
  label: string;
  detail: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  iconName: 'code' | 'layout' | 'server' | 'cloud' | 'database' | 'wrench';
  accent: 'cyan' | 'blue' | 'purple';
  skills: {
    name: string;
    tag?: string;
  }[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  duration: string;
  type: string;
  location: string;
  responsibilities: string[];
  tags: string[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  subtitle?: string;
  category: string;
  description: string;
  features: string[];
  techStack: string[];
  image: string;
  images?: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
  fullWidth?: boolean;
}

export interface EducationItem {
  id: string;
  degree: string;
  specialization: string;
  institution: string;
  period: string;
  cgpa?: string;
  status: string;
}

export const PROFILE = {
  initials: 'KSL',
  name: 'Kesamsetty Sai Lokesh',
  greeting: "HELLO, I'M",
  title: 'Full-Stack Developer | Java & Spring Boot | Cloud Enthusiast',
  availability: 'Open to Opportunities',
  heroDescription:
    'B.Tech Computer Science student with hands-on experience in full-stack development, enterprise IT systems, and cloud technologies. Strong foundation in Data Structures & Algorithms, Java, and React with backend expertise in Node.js and Spring Boot.',
  // Place your real portrait photo at public/images/profile.jpg (or .png / .webp)
  profileImages: [
    '/images/profile.jpg',
    '/images/profile.jpeg',
    '/images/profile.png',
    '/images/profile.webp',
  ],
  // Place your PDF resume at public/resume.pdf for one-click direct download
  resumePdfPath: '/resume.pdf',
  location: 'Guntur, Andhra Pradesh, India',
  email: 'Kesamsettysailokesh@gmail.com',
  phone: '+91-9705447245',
  socials: {
    github: 'https://github.com/SaiLokeshkesamsetty',
    linkedin: 'https://www.linkedin.com/in/sai-lokesh-kesamsetty/',
    linkedinIsPlaceholder: false,
  },
};

export const FLOATING_TECH_BADGES = [
  { label: 'React.js', tone: 'cyan' as const },
  { label: 'Java', tone: 'blue' as const },
  { label: 'Docker', tone: 'cyan' as const },
  { label: 'Kubernetes', tone: 'purple' as const },
  { label: 'AWS', tone: 'blue' as const },
  { label: 'Jenkins', tone: 'purple' as const },
  { label: 'GitHub Actions', tone: 'cyan' as const },
];

export const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Certifications', href: '#certifications', id: 'certifications' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const ABOUT_PARAGRAPHS = [
  "I'm a B.Tech Computer Science and Engineering student at KL University (2024 – 2027), with hands-on experience in full-stack development, enterprise IT systems, and cloud technologies.",
  'I have a strong foundation in Data Structures & Algorithms, Java, and React, along with backend expertise in Spring Boot, Node.js, MySQL, and PostgreSQL.',
  'I completed a Full Stack Developer internship at Ira Solutions Ltd building Java & Spring Boot enterprise modules and REST APIs, as well as an AWS Data Engineering virtual internship via EduSkills (AICTE) – AWS Academy with Grade A certification.',
  'Skilled in building scalable solutions, troubleshooting production systems, and consistently strengthening problem-solving through 100+ coding challenges across LeetCode, CodeChef, and HackerRank.',
];

export const ABOUT_STATS: StatItem[] = [
  {
    value: '2027',
    label: 'B.Tech CSE (Expected)',
    detail: 'KL University · Guntur, Andhra Pradesh',
  },
  {
    value: '4★ Java',
    label: 'HackerRank & AWS Certified',
    detail: '3★ Problem Solving · AWS Cloud Practitioner',
  },
  {
    value: '100+',
    label: 'Coding Problems Solved',
    detail: 'LeetCode, CodeChef & HackerRank',
  },
  {
    value: '2',
    label: 'Industry Internships',
    detail: 'Ira Solutions Ltd & AWS Academy (AICTE)',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core algorithmic & system foundations',
    iconName: 'code',
    accent: 'cyan',
    skills: [
      { name: 'Java', tag: 'OOP / Backend' },
      { name: 'JavaScript', tag: 'ES6+' },
      { name: 'C', tag: 'Systems' },
      { name: 'Python', tag: 'Scripting' },
      { name: 'SQL', tag: 'Querying' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Responsive & interactive interfaces',
    iconName: 'layout',
    accent: 'blue',
    skills: [
      { name: 'React.js', tag: 'SPA / Hooks' },
      { name: 'HTML5', tag: 'Semantic' },
      { name: 'CSS3', tag: 'Modern Layout' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    subtitle: 'APIs, services & data access layers',
    iconName: 'server',
    accent: 'purple',
    skills: [
      { name: 'Node.js', tag: 'Runtime' },
      { name: 'Express.js', tag: 'Web Framework' },
      { name: 'REST APIs', tag: 'Architecture' },
      { name: 'JDBC', tag: 'Java DB' },
    ],
  },
  {
    id: 'cloud-devops',
    title: 'Cloud & DevOps',
    subtitle: 'Automation, containers & delivery pipelines',
    iconName: 'cloud',
    accent: 'cyan',
    skills: [
      { name: 'Docker', tag: 'Containers' },
      { name: 'Kubernetes', tag: 'Orchestration' },
      { name: 'AWS', tag: 'Cloud' },
      { name: 'Linux', tag: 'OS / Shell' },
      { name: 'Git', tag: 'VCS' },
      { name: 'GitHub Actions', tag: 'Automation' },
      { name: 'CI/CD', tag: 'Pipelines' },
      { name: 'Infrastructure as Code', tag: 'IaC' },
      { name: 'Microservices', tag: 'Distributed' },
      { name: 'Containerization', tag: 'Runtime' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Relational & document persistence',
    iconName: 'database',
    accent: 'blue',
    skills: [
      { name: 'MySQL', tag: 'Relational' },
      { name: 'MongoDB', tag: 'NoSQL' },
    ],
  },
  {
    id: 'testing-tools',
    title: 'Testing & Tools',
    subtitle: 'Quality verification & daily workflow',
    iconName: 'wrench',
    accent: 'purple',
    skills: [
      { name: 'JUnit', tag: 'Unit Testing' },
      { name: 'Postman', tag: 'API Testing' },
      { name: 'VS Code', tag: 'IDE' },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'aws-data-engineering',
    company: 'EduSkills (AICTE) – AWS Academy, National Internship Portal',
    role: 'AWS Data Engineering Virtual Intern',
    duration: 'Apr 2025 – Jun 2025',
    type: '10 Weeks · 120 Hours Virtual Internship',
    location: 'Remote · India',
    responsibilities: [
      'Completed a 10-week, 120-hour virtual internship on AWS Data Engineering with curriculum provided by AWS Academy.',
      'Gained hands-on exposure to AWS data engineering services, cloud-based data pipelines, and ETL concepts.',
      'Received dual certification from AICTE/EduSkills and APSCHE; awarded Grade A (Very Good: 70–79).',
    ],
    tags: [
      'AWS Data Engineering',
      'Data Pipelines',
      'ETL Concepts',
      'AWS Academy',
      'AICTE / APSCHE',
    ],
  },
  {
    id: 'ira-solutions',
    company: 'Ira Solutions Ltd – IT Department',
    role: 'Full Stack Developer Intern',
    duration: 'Jun 2024 – Nov 2024',
    type: '6 Months · Industry Internship',
    location: 'India',
    responsibilities: [
      'Developed backend modules using Java and Spring Boot, improving internal data processing efficiency.',
      'Built and maintained REST APIs for enterprise tools; optimized SQL queries for better performance.',
      'Assisted in troubleshooting production systems and managing database operations.',
      'Worked in an Agile development environment with exposure to CI/CD pipelines.',
    ],
    tags: [
      'Java',
      'Spring Boot',
      'REST APIs',
      'SQL Optimization',
      'Agile & CI/CD',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'cdgs',
    number: '01',
    title: 'Continuous Documentation Generation System (CDGS)',
    shortTitle: 'CDGS Documentation System',
    category: 'Full-Stack Development | AI | Software Engineering',
    description:
      'A web-based platform that automates technical documentation generation by analyzing GitHub repositories. It uses code parsing, dependency analysis, AI-assisted documentation generation, and diagram generation to produce structured technical documentation.',
    features: [
      'GitHub repository integration.',
      'Automated source-code analysis.',
      'Tree-sitter-based code parsing.',
      'Dependency analysis.',
      'AI-assisted documentation generation.',
      'Mermaid architecture diagrams.',
      'PDF and DOCX export.',
    ],
    techStack: [
      'React',
      'TypeScript',
      'Node.js',
      'Express.js',
      'Supabase',
      'PostgreSQL',
      'GitHub API',
    ],
    image: '/images/projects/cdgs-1-hero.jpg',
    images: [
      '/images/projects/cdgs-1-hero.jpg',
      '/images/projects/cdgs-2-features.png',
      '/images/projects/cdgs-3-cockpit.jpg',
      '/images/projects/cdgs-4-repositories.jpg',
      '/images/projects/cdgs-5-pipelines.png',
      '/images/projects/cdgs-6-workbench.jpg',
      '/images/projects/cdgs-7-diagrams.jpg',
    ],
    // githubUrl: '', // Add your CDGS repository URL here later
    liveUrl: 'https://cdgs.netlify.app/',
    featured: true,
    fullWidth: true,
  },
  {
    id: 'qshield',
    number: '02',
    title: 'QShield',
    shortTitle: 'QShield Security & Risk',
    subtitle: 'Autonomous Parametric Income Protection & Risk Intelligence',
    category: 'Software Engineering / Security',
    description:
      'An autonomous, AI-driven parametric insurance and risk-intelligence platform for gig delivery partners, combining real-time environmental telemetry, ML fraud detection, and automated payout triggers.',
    features: [
      'Zero-touch parametric disruption detection & automated payout triggers.',
      'ML velocity & geo-hopping fraud detection (Random Forest & Gradient Boosting).',
      'Dynamic AI premium pricing with Explainable AI (XAI) risk transparency.',
      'Situational Telemetry HUD with Leaflet maps & Chart.js analytics.',
      'Admin Command Center & Scenario Manager for crisis simulation.',
      'Automated node-cron risk polling & PostgreSQL audit trail.',
    ],
    techStack: [
      'React',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'Python',
      'FastAPI',
      'Leaflet',
      'Chart.js',
      'JWT',
    ],
    image: '/images/projects/qshield-1-hero.jpg',
    images: [
      '/images/projects/qshield-1-hero.jpg',
      '/images/projects/qshield-2-features.png',
      '/images/projects/qshield-3-dashboard.jpg',
      '/images/projects/qshield-4-policy-hub.jpg',
      '/images/projects/qshield-5-active-cover.jpg',
      '/images/projects/qshield-6-live-claim.jpg',
      '/images/projects/qshield-7-admin.jpg',
    ],
    githubUrl: 'https://github.com/SaiLokeshkesamsetty/Q-Shield_DevTrails.git',
    liveUrl: 'https://q-shield.vercel.app/',
  },
  {
    id: 'school-erp',
    number: '03',
    title: 'School ERP Management System',
    shortTitle: 'School ERP Management',
    subtitle: 'Multi-Role Academic & Campus Administration Platform',
    category: 'Full-Stack Web Development',
    description:
      'A full-stack School ERP platform unifying academic and administrative workflows across Admin, Teacher, Student, and Parent portals—covering attendance tracking, exam scheduling, marks entry, timetables, and campus communication.',
    features: [
      'Role-based dashboards for Admin, Teacher, Student, and Parent workflows.',
      'Student, teacher, parent, class, and user administration modules.',
      'Daily attendance marking for teachers and attendance views for students.',
      'Exam scheduling, marks entry, and student result management.',
      'Dedicated teacher and student timetable views.',
      'Built-in announcements, messaging, and analytics dashboards.',
    ],
    techStack: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MySQL',
      'JWT',
      'Recharts',
      'GitHub Actions',
    ],
    image: '/images/projects/school-erp-01-login.jpg',
    images: [
      '/images/projects/school-erp-01-login.jpg',
      '/images/projects/school-erp-02-student-dashboard.png',
      '/images/projects/school-erp-03-timetable.png',
      '/images/projects/school-erp-04-attendance.png',
      '/images/projects/school-erp-05-exams.png',
      '/images/projects/school-erp-06-results.png',
      '/images/projects/school-erp-07-messages.jpg',
      '/images/projects/school-erp-08-teacher-dashboard.png',
      '/images/projects/school-erp-09-students.png',
      '/images/projects/school-erp-10-mark-attendance.jpg',
      '/images/projects/school-erp-11-enter-marks.png',
    ],
    githubUrl: 'https://github.com/SaiLokeshkesamsetty/School_ERP_Management.git',
  },
  {
    id: 'bug-tracker',
    number: '04',
    title: 'BugTracker (CodeTracker)',
    shortTitle: 'BugTracker Issue System',
    subtitle: 'Full-Stack Defect Tracking, Sprint Boards & QA Team Platform',
    category: 'Full-Stack Development | Java & Spring Boot',
    description:
      'A full-stack bug and project tracking system built with Spring Boot and React, enabling engineering and QA teams to authenticate by role, manage projects and sprints, log and filter defects by severity and priority, and review tester verification updates.',
    features: [
      'Role-based JWT login portal & Spring Security authentication filters.',
      'Personal dashboard tracking Total Reported, Open, and Resolved issues.',
      'Project management with dedicated sprint boards & task assignment.',
      'Searchable Issues table with status, priority, severity & assignee filters.',
      'Teams directory for collaborating with QA testers.',
      'Tester Updates feed for verification notes & REST exception handling.',
    ],
    techStack: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'JPA / Hibernate',
      'H2 Database',
      'React',
      'Vite',
      'Recharts',
      'JWT',
    ],
    image: '/images/projects/bug-tracker-1-login.jpg',
    images: [
      '/images/projects/bug-tracker-1-login.jpg',
      '/images/projects/bug-tracker-2-dashboard.jpg',
      '/images/projects/bug-tracker-3-projects.jpg',
      '/images/projects/bug-tracker-4-issues.jpg',
      '/images/projects/bug-tracker-5-sprints.png',
      '/images/projects/bug-tracker-6-teams.jpg',
      '/images/projects/bug-tracker-7-updates.png',
    ],
    githubUrl: 'https://github.com/SaiLokeshkesamsetty/BugTracker.git',
  },
  {
    id: 'movie-booking',
    number: '05',
    title: 'TeluguCinemaHub — Movie Ticket Booking',
    shortTitle: 'TeluguCinemaHub',
    subtitle: 'Full-Stack Cinema Booking Platform with CI/CD & Docker',
    category: 'Full-Stack Web | Cloud & DevOps',
    description:
      'A Telugu movie ticket booking web platform (TeluguCinemaHub) featuring a cinematic hero showcase, movie discovery, search and filtering, authentication, and booking flows—backed by Supabase and automated with Docker, Jenkins, GitHub Actions, Nginx, and Prometheus.',
    features: [
      'Cinematic hero showcase with movie ratings, genres, trailers & ticket pricing.',
      'Search & discovery across Telugu movies, theaters, offers, and events.',
      'User authentication & Supabase-backed data integration.',
      'Containerized multi-environment setup (Docker & Docker Compose).',
      'Automated CI/CD pipelines with Jenkins & GitHub Actions.',
      'Production Nginx reverse proxy & Prometheus monitoring config.',
    ],
    techStack: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Supabase',
      'Docker',
      'Jenkins',
      'GitHub Actions',
      'Nginx',
      'Prometheus',
    ],
    image: '/images/projects/movie-booking-preview.jpg',
    githubUrl: 'https://github.com/SaiLokeshkesamsetty/movieticketbooking.git',
  },
  {
    id: 'grocery-store',
    number: '06',
    title: 'Grabbers — Online Grocery Store',
    shortTitle: 'Grabbers Grocery Website',
    subtitle: 'E-Commerce Grocery Catalog, Auth & Shopping Cart Platform',
    category: 'Frontend / E-Commerce Web Development',
    description:
      'An interactive online grocery storefront ("Grab the Grocery") built with React and Vite, offering categorized product browsing with discount pricing, special-offer carousels, role-based Sign In/Sign Up modals, and a live shopping cart experience.',
    features: [
      'Product catalog across fruits, vegetables, beverages, juices, milkshakes & ice cream.',
      'Discounted INR pricing cards with add-to-cart controls.',
      'Special offers scrolling showcase carousel.',
      'Search bar and category, price & rating filter controls.',
      'Role-based Sign In / Sign Up modals (Admin, Customer, Seller).',
      'Interactive cart modal with live item count, checkout & REST API helpers.',
    ],
    techStack: ['React', 'Vite', 'JavaScript', 'CSS3', 'React Router', 'REST API'],
    image: '/images/projects/grocery-preview.jpg',
    images: [
      '/images/projects/grocery-preview.jpg',
      '/images/projects/grocery-preview-2.jpg',
    ],
    githubUrl: 'https://github.com/SaiLokeshkesamsetty/Grocerywebsite.git',
    fullWidth: true,
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'btech',
    degree: 'Bachelor of Technology',
    specialization: 'Computer Science and Engineering',
    institution: 'KL University, Guntur, Andhra Pradesh',
    period: '2024 – 2027 (Expected)',
    status: 'Pursuing',
  },
  {
    id: 'diploma',
    degree: 'Diploma',
    specialization: 'Computer Science and Engineering',
    institution: 'VMR Polytechnic, Warangal',
    period: '2021 – 2024',
    status: 'Completed',
  },
];

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: 'Cloud' | 'Automation' | 'Full-Stack' | 'Internship' | 'Algorithms';
  issueDate: string;
  expiryDate?: string;
  credentialId?: string;
  certificationNumber?: string;
  badge?: string;
  description: string;
  verifyUrl?: string;
  previewImage?: string;
  fileUrl: string;
  fileType: 'image' | 'pdf';
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'aws-ccp',
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services (AWS)',
    category: 'Cloud',
    issueDate: 'Aug 31, 2025',
    expiryDate: 'Aug 31, 2028',
    credentialId: 'b637da71dee04f67a9b4add228dbba96',
    badge: 'CLF',
    description:
      'Validated foundational understanding of AWS Cloud concepts, core services (EC2, S3, IAM), security, architecture, and cloud operations.',
    verifyUrl: 'https://aws.amazon.com/verification',
    previewImage: '/certificates/aws-ccp.png',
    fileUrl: '/certificates/aws-ccp.pdf',
    fileType: 'pdf',
  },
  {
    id: 'azure-fundamentals',
    title: 'Microsoft Certified: Azure Fundamentals',
    issuer: 'Microsoft',
    category: 'Cloud',
    issueDate: 'Aug 21, 2026',
    credentialId: 'F40BD757518F7F48',
    certificationNumber: '953U6E-D562E2',
    badge: 'AZ-900',
    description:
      'Demonstrated foundational knowledge of cloud services and how those services are provided with Microsoft Azure.',
    previewImage: '/certificates/azure-fundamentals.png',
    fileUrl: '/certificates/azure-fundamentals.pdf',
    fileType: 'pdf',
  },
  {
    id: 'automation-anywhere',
    title: 'Certified Essentials Automation Professional',
    issuer: 'Automation Anywhere',
    category: 'Automation',
    issueDate: 'Jan 2, 2026',
    expiryDate: 'Jan 2, 2028',
    credentialId: 'AAESSE2024A360 - 170713976',
    badge: 'RPA',
    description:
      'Certified in building and deploying intelligent automation workflows using Automation Anywhere Essentials Developer platform.',
    fileUrl: '/certificates/automation-anywhere-essentials.pdf',
    fileType: 'pdf',
  },
  {
    id: 'wipro-java-fullstack',
    title: 'TalentNext: Java Full Stack',
    issuer: 'Wipro Limited · Digital Skills Readiness Program',
    category: 'Full-Stack',
    issueDate: 'Jul – Oct 2026',
    credentialId: 'TNext-SE-2026-J_261072401',
    badge: 'Java',
    description:
      'Successfully completed the Wipro TalentNext Digital Skills Readiness course covering end-to-end Java Full Stack development.',
    previewImage: '/certificates/wipro-java-fullstack.png',
    fileUrl: '/certificates/wipro-java-fullstack.pdf',
    fileType: 'pdf',
  },
  {
    id: 'aws-data-engineering-aicte',
    title: 'Data Engineering Virtual Internship',
    issuer: 'AICTE – EduSkills · AWS Academy',
    category: 'Internship',
    issueDate: 'Apr – Jun 2025',
    credentialId: '10e0c7372e1ccca91835f5c4c19ec83c',
    badge: 'Grade A',
    description:
      'Completed a 10-week virtual internship in Data Engineering with AWS Academy curriculum via the National Internship Portal (Grade A: Very Good).',
    previewImage: '/certificates/aws-data-engineering-aicte.jpg',
    fileUrl: '/certificates/aws-data-engineering-aicte.jpg',
    fileType: 'image',
  },
  {
    id: 'aws-data-engineering-apsche',
    title: 'AWS Data Engineering Short-Term Internship',
    issuer: 'APSCHE & EduSkills',
    category: 'Internship',
    issueDate: 'Apr 1, 2025',
    credentialId: '3addD0EeA03b55D',
    badge: '120 Hrs',
    description:
      'Successfully completed a 120-hour Short-Term Internship on AWS Data Engineering organised by EduSkills in collaboration with APSCHE.',
    previewImage: '/certificates/aws-data-engineering-apsche.jpg',
    fileUrl: '/certificates/aws-data-engineering-apsche.jpg',
    fileType: 'image',
  },
  {
    id: 'algouniversity-dp-camp',
    title: 'Dynamic Programming Camp',
    issuer: 'AlgoUniversity',
    category: 'Algorithms',
    issueDate: 'Certificate of Participation',
    badge: 'DSA',
    description:
      'Completed the Dynamic Programming Camp under the mentorship of Codeforces Master Manas Kumar Verma, conquering Matrix Exponentiation & SQRT Decomposition.',
    previewImage: '/certificates/algouniversity-dp-camp.jpg',
    fileUrl: '/certificates/algouniversity-dp-camp.jpg',
    fileType: 'image',
  },
];

export const CERTIFICATION = {
  title: CERTIFICATIONS[0].title,
  issuer: CERTIFICATIONS[0].issuer,
  credentialCode: CERTIFICATIONS[0].badge ?? 'CLF',
  description: CERTIFICATIONS[0].description,
  certificateImage: CERTIFICATIONS[0].previewImage ?? CERTIFICATIONS[0].fileUrl,
};

export const ACHIEVEMENTS: string[] = [
  'Certified in AWS Cloud Practitioner, Microsoft Azure Fundamentals, and Automation Anywhere Essentials.',
  'Completed Wipro TalentNext Java Full Stack course and 120-hour AWS Data Engineering dual certification (AICTE/EduSkills & APSCHE, Grade A).',
  'Achieved 4 Stars in Java and 3 Stars in Problem Solving on HackerRank.',
  'Solved 100+ coding problems on LeetCode and CodeChef, and completed AlgoUniversity Dynamic Programming Camp.',
];
