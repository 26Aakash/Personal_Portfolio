export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface ExpertiseCategory {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  icon: "layout" | "server" | "database" | "shieldCheck";
  skills: string[];
}

export type ProjectCategory = "All" | "Full Stack" | "Frontend" | "Team Project";

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: Exclude<ProjectCategory, "All">;
  featured?: boolean;
  technologies: string[];
  highlights: string[];
  liveUrl?: string;
  githubUrl?: string;
  /**
   * Optional path inside /public for a real project screenshot.
   */
  screenshot?: string;
  showPreview?: boolean;
  previewLayout: "portal" | "travel" | "tracker" | "canvas" | "learning";
}

export interface ExperienceItem {
  id: string;
  company: string;
  shortName?: string;
  role: string;
  type: string;
  period: string;
  responsibilities: string[];
  techGroups: {
    label: string;
    items: string[];
  }[];
}

export interface AchievementItem {
  id: string;
  title: string;
  period: string;
  category: "Hackathon" | "Scholarship" | "Certification" | "Leadership";
  description: string;
}

export const siteConfig = {
  name: "Aakash Joshi",
  title: "Full Stack Developer",
  tagline:
    "Building modern, responsive and scalable web applications with a focus on clean architecture, intuitive user experiences and practical problem-solving.",
  location: "India",
  email: "joshiaakashhld@gmail.com",
  github: "https://github.com/26Aakash",
  linkedin: "https://linkedin.com/in/aakash-joshi-8a1a63298/",
  resumePdfPath: "/resume/Aakash_Joshi_Resume.pdf",
  resumeFileName: "Aakash_Joshi_Resume.pdf",
  /**
   * Toggle to false to hide the "Available for opportunities" indicator in the Hero section.
   */
  availableForOpportunities: true,
  /**
   * Real profile photograph stored in /public/images/.
   */
  profileImage: "/images/portfolio-profile.png",
  siteUrl: "https://aakashjoshi.dev",
};

export const navItems: NavItem[] = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Expertise", href: "#expertise", id: "expertise" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export const aboutData = {
  heading: "About Me",
  paragraphs: [
    "I am a recently graduated Computer Science engineer from Uttarakhand Technical University with practical exposure to Full Stack Web Development and cross-platform application development. Over the course of my internships and academic projects, I have worked across both frontend interfaces and backend services to deliver reliable, structured applications.",
    "My hands-on experience spans building and consuming REST APIs, integrating relational and NoSQL databases, implementing authentication flows with JWT and Firebase, and debugging application logic end to end. I enjoy turning real requirements into clean, maintainable code.",
    "I am deeply interested in building scalable and user-friendly applications, and I feel comfortable working with modern development tools, cloud fundamentals, testing workflows, and collaborative engineering practices.",
  ],
  highlights: [
    {
      label: "Education",
      value: "B.Tech in Computer Science & Engineering",
      detail: "Uttarakhand Technical University (2023–2026) · Diploma in ECE (2019–2022)",
    },
    {
      label: "Core Focus",
      value: "Full Stack Web & App Development",
      detail: "React, Next.js, Node.js, Python, REST APIs & database integration",
    },
    {
      label: "Engineering Mindset",
      value: "Clean Architecture & Quality Assurance",
      detail: "Responsive UI, Postman API testing, debugging & SDLC/STLC discipline",
    },
  ],
};

export const expertiseCategories: ExpertiseCategory[] = [
  {
    id: "frontend",
    index: "01",
    title: "Frontend Development",
    subtitle: "Responsive web and mobile interfaces, component architecture, and state management.",
    icon: "layout",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React.js",
      "Next.js",
      "React Native",
      "Tailwind CSS",
    ],
  },
  {
    id: "backend",
    index: "02",
    title: "Backend Development",
    subtitle: "Server-side application logic, API design, and secure authentication.",
    icon: "server",
    skills: [
      "Node.js",
      "Express.js",
      "Python",
      "FastAPI",
      "Django",
      "REST APIs",
      "JWT Authentication",
    ],
  },
  {
    id: "database-tools",
    index: "03",
    title: "Database, Cloud & Tools",
    subtitle: "Data modeling, persistence layers, cloud foundations, and everyday developer tooling.",
    icon: "database",
    skills: [
      "MongoDB",
      "MySQL",
      "PostgreSQL",
      "SQLite",
      "Firebase",
      "Oracle Cloud (OCI)",
      "Expo",
      "Git",
      "GitHub",
      "VS Code",
      "Linux",
    ],
  },
  {
    id: "testing-practices",
    index: "04",
    title: "Software Testing & Development Practices",
    subtitle: "Quality assurance workflows, API verification, defect tracking, and lifecycle discipline.",
    icon: "shieldCheck",
    skills: [
      "Manual Testing",
      "API Testing",
      "Postman",
      "Selenium (Basic)",
      "Jira",
      "SDLC",
      "STLC",
      "Test Case Design",
      "Functional Testing",
      "Bug Reporting",
      "Debugging",
    ],
  },
];

export const projectsData: ProjectItem[] = [
  {
    id: "mern-job-portal",
    title: "MERN Job Portal",
    tagline: "Full-stack recruitment and job listing web application",
    description:
      "A job portal application built with the MERN stack for job discovery, authentication, and role-based recruitment workflows.",
    category: "Full Stack",
    featured: true,
    technologies: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "JWT Authentication",
    ],
    highlights: [
      "Job listings discovery, search filtering, and application-management functionality",
      "REST APIs for job posting, applications, and user authentication",
      "Role-based workflows separating applicant and recruiter actions",
    ],
    liveUrl: "https://mern-job-portal-eight.vercel.app/",
    githubUrl: "https://github.com/26Aakash/Mern_JobPortal",
    previewLayout: "portal",
    showPreview: false,
  },
  {
    id: "matty-design-tool",
    title: "Matty – Online Graphic Design Tool",
    tagline: "Browser-based graphic editor",
    description:
      "A canvas-based graphic design application with editing tools and authenticated media handling.",
    category: "Full Stack",
    featured: false,
    technologies: [
      "React",
      "React-Konva",
      "Redux",
      "Tailwind CSS",
      "JWT",
      "Cloudinary",
    ],
    highlights: [
      "Interactive 2D canvas manipulation powered by React-Konva",
      "Centralized editor state management with Redux",
      "Authenticated media asset handling with Cloudinary",
    ],
    githubUrl: "https://github.com/26Aakash/Matty_GraphicTool",
    previewLayout: "canvas",
    showPreview: false,
  },
  {
    id: "travel-agency-website",
    title: "Travel Agency Website",
    tagline: "Responsive travel showcase and destination interface",
    description:
      "A responsive travel agency website presenting destinations and travel packages with an accessible layout.",
    category: "Frontend",
    featured: false,
    technologies: ["HTML5", "CSS3", "JavaScript"],
    highlights: [
      "Responsive layout for desktop, tablet, and mobile screens",
      "Clear presentation of destinations and travel packages",
      "Source code maintained publicly on GitHub",
    ],
    githubUrl: "https://github.com/26Aakash/Travel_Agency_Website",
    previewLayout: "travel",
    showPreview: false,
  },
  {
    id: "learning-platform",
    title: "Learning Platform",
    tagline: "Web-based educational content platform",
    description:
      "A learning platform with structured educational content and separate client and server application layers.",
    category: "Full Stack",
    featured: false,
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
    highlights: [
      "Structured educational content organized for focused learning",
      "React client with a Node.js and Express.js backend",
      "Server and database-backed application structure",
    ],
    githubUrl: "https://github.com/26Aakash/Learning_Plateform-Webapp",
    previewLayout: "learning",
    showPreview: false,
  },
];

export const experiencesData: ExperienceItem[] = [
  {
    id: "lummra",
    company: "Lummra",
    role: "Part-Time Software Development Intern",
    type: "Internship",
    period: "July 2026 – October 2026",
    responsibilities: [
      "Developed mobile and web application features using React Native, Expo, Next.js, and Firebase.",
      "Worked on Kundli Matching and AI chatbot features alongside backend and Firebase integration.",
      "Integrated Firebase Authentication and Firebase Admin SDK; contributed to profile, dashboard, and application UI functionality.",
      "Tested application features, debugged dependency, authentication, and build issues, and managed source code via Git and GitHub.",
    ],
    techGroups: [
      {
        label: "Frontend & Mobile",
        items: ["React Native", "Expo", "Next.js"],
      },
      {
        label: "Backend & Services",
        items: ["Firebase Auth", "Firebase Admin SDK", "AI Chatbot Features"],
      },
      {
        label: "Workflow",
        items: ["Git", "GitHub", "Debugging"],
      },
    ],
  },
  {
    id: "gncipl",
    company: "Global Next Consulting India Pvt. Ltd. (GNCIPL)",
    shortName: "GNCIPL",
    role: "Full Stack Web Development Intern",
    type: "Internship",
    period: "March 2026 – May 2026",
    responsibilities: [
      "Worked across MERN stack projects including Travel Agency, E-Learning, Public Scheme Registration, and Matty Graphic Design platforms.",
      "Developed responsive frontend components and backend functionality using MongoDB, Express.js, React.js, and Node.js.",
      "Built and consumed REST APIs, tested application workflows, and validated API responses using Postman.",
      "Contributed to database operations, application testing, debugging, and Git/GitHub workflows.",
    ],
    techGroups: [
      {
        label: "Full Stack (MERN)",
        items: ["MongoDB", "Express.js", "React.js", "Node.js"],
      },
      {
        label: "API & QA",
        items: ["REST APIs", "Postman", "Functional Testing"],
      },
      {
        label: "Workflow",
        items: ["Git", "GitHub", "Debugging"],
      },
    ],
  },
];

export const achievementsData: AchievementItem[] = [
  {
    id: "sih-2025",
    title: "Smart India Hackathon 2025 – College Level Winner",
    period: "2025",
    category: "Hackathon",
    description:
      "Recognized as College Level Winner in Smart India Hackathon 2025, contributing to a digital transport management solution with real-time data evaluation.",
  },
  {
    id: "titan-2024-25",
    title: "Titan Scholarship – 2024–25",
    period: "2024–25",
    category: "Scholarship",
    description:
      "Awarded the Titan Scholarship for the 2024–25 academic year.",
  },
  {
    id: "titan-2025-26",
    title: "Titan Scholarship – 2025–26",
    period: "2025–26",
    category: "Scholarship",
    description:
      "Awarded the Titan Scholarship for the 2025–26 academic year.",
  },
];

export const certificationsAndLeadership = [
  {
    id: "oci-2025",
    kind: "Certification",
    title: "Oracle Cloud Infrastructure 2025 Certified Foundation Associate",
    meta: "Oracle Cloud Infrastructure (OCI) · 2025",
    summary:
      "Verified foundational knowledge of Oracle Cloud Infrastructure core services, cloud architecture, security, and deployment concepts.",
  },
  {
    id: "placement-coordinator",
    kind: "Leadership",
    title: "Placement Cell Coordinator",
    meta: "August 2023 – June 2026",
    summary:
      "Coordinated placement activities and training sessions alongside academic engineering coursework.",
  },
];
