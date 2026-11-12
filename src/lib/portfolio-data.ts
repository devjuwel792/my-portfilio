export const DATA = {
  HEADER: {
    NAME: "Juwel Rana",
    AGE: 25,
    PRONOUN: "he/him",
    EMAIL: "developerjuwel792@gmail.com",
    GITHUB: "https://github.com/devjuwel792",
    LINKEDIN: "https://linkedin.com/in/dev-juwel",
  },
  ABOUT_ME: {
    INTRO: `I'm a passionate <strong>Full Stack Web Developer</strong> with <strong>2+ years of experience</strong> in building functional, user-friendly web applications. I specialize in <strong>Express.js</strong>, <strong>React.js</strong>, <strong>Next.js</strong>, <strong>.NET Core</strong>, <strong>ASP.NET Core</strong>, and <strong>PostgreSQL</strong>, with a strong foundation in both frontend and backend technologies.`,
    EXPERTISE:
      "Frontend: React.js, Next.js, JavaScript, TypeScript, Tailwind CSS, HTML5, CSS3. Backend: C#, ASP.NET Core, Node.js, Express.js, REST API",
  },
  EXPERIENCE: {
    "Join Venture AI": {
      WEBSITE: "https://joinventureai.com/",
      ROLES: [
        {
          POSITION: "Frontend Developer",
          LOCATION: "Dhaka, Bangladesh",
          DURATION: "Sep 2025 – Aug 2026",
          DESCRIPTION: [
            "Built responsive, user-friendly interfaces using modern UI practices",
            "Developed and maintained frontend for course selling and e-commerce websites",
            "Implemented course listings, product pages, cart, and checkout flows",
          ],
          TECH_STACK: [
            "React",
            "Next.js",
            "Tailwind CSS",
            "REST APIs",
            "TypeScript",
          ],
        },
      ],
    },
    "Starsoft Ltd": {
      WEBSITE: "https://starsoft-bd.com/",
      ROLES: [
        {
          POSITION: "Full Stack Web Developer",
          LOCATION: "Dhaka, Bangladesh",
          DURATION: "January 2025 – September 2025",
          DESCRIPTION: [
            "Created sophisticated Point of Sale (POS) and e-commerce software with React.js",
            "Used ASP.NET Core to design RESTful APIs integrated with PostgreSQL",
          ],
          TECH_STACK: [
            "React.js",
            ".NET Core",
            "ASP.NET Core",
            "PostgreSQL",
            "Tailwind CSS",
          ],
        },
      ],
    },
    SoftTask: {
      WEBSITE: "https://softtask.com.bd",
      ROLES: [
        {
          POSITION: "Full Stack Web Developer Intern",
          LOCATION: "Dhaka, Bangladesh",
          DURATION: "February 2024 – December 2024",
          DESCRIPTION: [
            "Used C#, ASP.NET Core, and React.js to develop web applications",
          ],
          TECH_STACK: ["C#", "ASP.NET Core", "React.js", "TypeScript", "SQL"],
        },
      ],
    },
  },
  PROJECTS: [
    {
      TITLE: "Sakeena Institute Website",
      DESCRIPTION: "Modern educational platform for Islamic psychology courses",
      TECHNOLOGIES: [
        "React",
        "RTK Query",
        "Shadcn UI",
        "Tailwind CSS",
        "TypeScript",
        "Vercel",
      ],
      GITHUB: "https://github.com/devjuwel792/sakeena-institute",
      DEMO: "https://sakeena-institute.vercel.app/",
      FEATURED: true,
    },
    {
      TITLE: "Centralized Inventory & Multi-Channel Sales System",
      DESCRIPTION: "Full-stack ERP for product lifecycles and sales analytics",
      TECHNOLOGIES: [
        "React.js",
        "Next.js",
        "Tailwind CSS",
        "Express.js",
        "PostgreSQL",
      ],
      GITHUB: "https://github.com/devjuwel792/erp-solution-bd",
      DEMO: "https://erp-solution-bd.vercel.app/login",
      FEATURED: true,
    },
    {
      TITLE: "ERP RESOLVE Software",
      DESCRIPTION: "Comprehensive ERP for business operations management",
      TECHNOLOGIES: ["ASP.NET Core", "React.js", "Redux Toolkit", "SQL Server"],
      GITHUB: "https://github.com/devjuwel792/erp-resolve",
      DEMO: "https://softtask.com.bd/software/erp-software",
      FEATURED: true,
    },
  ],
  EDUCATION: {
    "Northern University Bangladesh": {
      DEGREE: "Bachelor of Science in Computer Science and Engineering",
      LOCATION: "Dhaka, Bangladesh",
      DURATION: "2025 – Present",
      GRADE: "Ongoing",
    },
    "Dinajpur Polytechnic Institute": {
      DEGREE: "Diploma in Engineering (Computer Technology)",
      LOCATION: "Dinajpur, Bangladesh",
      DURATION: "2019 – 2023",
      GRADE: "3.80 out of 4.00",
    },
  },
  "AWARDS & CERTIFICATIONS": {
    "Certified ASP.NET Core Developer - Tachsoft Ltd": {
      TYPE: "certification",
      DATE: "2023",
      DESCRIPTION:
        "Expertise in building modern web applications using .NET Core",
      FEATURED: true,
    },
  },
  SKILLS: {
    "Front-End Development": [
      "JavaScript (ES6)",
      "TypeScript",
      "React.js",
      "Next.js",
      "Tailwind CSS",
    ],
    "Back-End Development": ["Node.js", "C#", "Express", "ASP.NET Core"],
    "Database Management": ["PostgreSQL", "MongoDB"],
    "Version Control": ["Git", "GitHub"],
  },
} as const;
