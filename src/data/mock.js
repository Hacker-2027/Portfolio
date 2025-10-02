// Mock data for POR SOKKHY's Developer Portfolio

export const personalInfo = {
  name: "POR SOKKHY",
  title: "Full Stack Developer",
  subtitle: "Crafting digital experiences with clean code and innovative solutions",
  email: "por.sokkhy@example.com",
  phone: "+1 (555) 123-4567",
  location: "San Francisco, CA",
  bio: "Passionate full-stack developer with 5+ years of experience building scalable web applications. I specialize in React, Node.js, and cloud technologies, with a keen eye for user experience and performance optimization. I thrive on solving complex problems and turning ideas into robust digital solutions.",
  social: {
    github: "https://github.com/porsokkhy",
    linkedin: "https://linkedin.com/in/porsokkhy",
    twitter: "https://twitter.com/porsokkhy",
    portfolio: "https://porsokkhy.dev"
  }
};

export const skills = {
  frontend: [
    { name: "React", level: 95, category: "Frontend" },
    { name: "Next.js", level: 90, category: "Frontend" },
    { name: "TypeScript", level: 88, category: "Frontend" },
    { name: "Tailwind CSS", level: 92, category: "Frontend" },
    { name: "Vue.js", level: 75, category: "Frontend" }
  ],
  backend: [
    { name: "Node.js", level: 90, category: "Backend" },
    { name: "Python", level: 85, category: "Backend" },
    { name: "Express.js", level: 88, category: "Backend" },
    { name: "FastAPI", level: 82, category: "Backend" },
    { name: "GraphQL", level: 78, category: "Backend" }
  ],
  database: [
    { name: "PostgreSQL", level: 85, category: "Database" },
    { name: "MongoDB", level: 88, category: "Database" },
    { name: "Redis", level: 75, category: "Database" },
    { name: "Prisma", level: 80, category: "Database" }
  ],
  cloud: [
    { name: "AWS", level: 82, category: "Cloud" },
    { name: "Docker", level: 88, category: "Cloud" },
    { name: "Kubernetes", level: 70, category: "Cloud" },
    { name: "Vercel", level: 90, category: "Cloud" }
  ]
};

export const projects = [
  {
    id: 1,
    title: "EcoTrack Analytics",
    description: "A comprehensive sustainability tracking platform that helps companies monitor and reduce their carbon footprint through real-time analytics and AI-powered insights.",
    longDescription: "Built a full-stack web application using React, Node.js, and PostgreSQL that processes environmental data from multiple sources. Implemented machine learning algorithms for predictive analytics and created interactive dashboards for C-suite executives.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop",
    tech: ["React", "Node.js", "PostgreSQL", "Python", "AWS", "Chart.js"],
    github: "https://github.com/porsokkhy/ecotrack-analytics",
    live: "https://ecotrack-demo.vercel.app",
    category: "Full Stack",
    featured: true,
    year: "2024"
  },
  {
    id: 2,
    title: "DevCollab Hub",
    description: "A collaborative platform for developers to share code snippets, get feedback, and build projects together with integrated version control and real-time collaboration features.",
    longDescription: "Developed using Next.js, TypeScript, and MongoDB with Socket.io for real-time communication. Features include live code editing, project management tools, and integrated CI/CD workflows.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=400&fit=crop",
    tech: ["Next.js", "TypeScript", "MongoDB", "Socket.io", "Docker", "Tailwind"],
    github: "https://github.com/porsokkhy/devcollab-hub",
    live: "https://devcollab-hub.com",
    category: "Full Stack",
    featured: true,
    year: "2024"
  },
  {
    id: 3,
    title: "FinanceFlow API",
    description: "A secure RESTful API for financial data processing with advanced authentication, rate limiting, and comprehensive transaction management for fintech applications.",
    longDescription: "Built with FastAPI and PostgreSQL, featuring JWT authentication, automated testing, and comprehensive API documentation. Handles over 10k transactions per minute with 99.9% uptime.",
    image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800&h=400&fit=crop",
    tech: ["FastAPI", "PostgreSQL", "Redis", "JWT", "Docker", "pytest"],
    github: "https://github.com/porsokkhy/financeflow-api",
    live: "https://api.financeflow.dev",
    category: "Backend",
    featured: false,
    year: "2023"
  },
  {
    id: 4,
    title: "Smart Dashboard",
    description: "An intelligent business dashboard with customizable widgets, real-time data visualization, and AI-powered insights for better decision making.",
    longDescription: "Created using React, D3.js, and Node.js with microservices architecture. Features drag-and-drop dashboard builder, advanced filtering, and automated reporting capabilities.",
    image: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=800&h=400&fit=crop",
    tech: ["React", "D3.js", "Node.js", "Express", "MySQL", "AWS"],
    github: "https://github.com/porsokkhy/smart-dashboard",
    live: "https://smart-dashboard-demo.com",
    category: "Frontend",
    featured: false,
    year: "2023"
  },
  {
    id: 5,
    title: "CloudSync Microservices",
    description: "A distributed microservices architecture for file synchronization across multiple cloud providers with automatic conflict resolution and versioning.",
    longDescription: "Implemented using Go, Docker, and Kubernetes with event-driven architecture. Features include automatic scaling, health monitoring, and cross-cloud replication with 99.99% data integrity.",
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&h=400&fit=crop",
    tech: ["Go", "Docker", "Kubernetes", "gRPC", "PostgreSQL", "RabbitMQ"],
    github: "https://github.com/porsokkhy/cloudsync-microservices",
    live: null,
    category: "Backend",
    featured: false,
    year: "2023"
  }
];

export const experience = [
  {
    id: 1,
    title: "Senior Full Stack Developer",
    company: "TechFlow Solutions",
    location: "San Francisco, CA",
    period: "2022 - Present",
    description: "Lead development of enterprise web applications serving 100k+ users. Architect scalable solutions using React, Node.js, and AWS. Mentor junior developers and drive technical decision-making.",
    achievements: [
      "Reduced application load time by 40% through performance optimization",
      "Led migration to microservices architecture improving system reliability",
      "Mentored 5 junior developers and established coding standards"
    ],
    tech: ["React", "Node.js", "AWS", "PostgreSQL", "Docker"]
  },
  {
    id: 2,
    title: "Full Stack Developer",
    company: "InnovateTech Inc",
    location: "San Francisco, CA", 
    period: "2020 - 2022",
    description: "Developed and maintained multiple client-facing applications using modern web technologies. Collaborated with design teams to implement pixel-perfect UI/UX and integrated third-party APIs.",
    achievements: [
      "Built 15+ responsive web applications from concept to deployment",
      "Implemented automated testing reducing bugs by 60%",
      "Optimized database queries improving response time by 35%"
    ],
    tech: ["Vue.js", "Python", "FastAPI", "MongoDB", "Redis"]
  },
  {
    id: 3,
    title: "Frontend Developer",
    company: "StartupLab",
    location: "Remote",
    period: "2019 - 2020", 
    description: "Focused on creating intuitive user interfaces for mobile-first applications. Worked closely with UX designers to translate wireframes into interactive, responsive web applications.",
    achievements: [
      "Developed mobile-first applications with 95% user satisfaction",
      "Implemented design system reducing development time by 25%",
      "Collaborated with 3 cross-functional teams on product launches"
    ],
    tech: ["React", "TypeScript", "Styled Components", "Jest", "Figma"]
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Sarah Chen",
    role: "Product Manager",
    company: "TechFlow Solutions",
    content: "Por is an exceptional developer who consistently delivers high-quality solutions. His ability to understand complex requirements and translate them into elegant code is remarkable. He's also a great team player and mentor.",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face"
  },
  {
    id: 2,
    name: "Michael Rodriguez",
    role: "CTO",
    company: "InnovateTech Inc",
    content: "Working with Por was a game-changer for our development team. His expertise in full-stack development and his proactive approach to problem-solving helped us launch our product 2 months ahead of schedule.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
  },
  {
    id: 3,
    name: "Emily Johnson",
    role: "Lead Designer", 
    company: "StartupLab",
    content: "Por has an incredible eye for detail and user experience. He brings designs to life with smooth animations and interactions that truly enhance the user journey. His collaboration skills are outstanding.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face"
  }
];

export const services = [
  {
    id: 1,
    title: "Full Stack Development",
    description: "End-to-end web application development using modern technologies and best practices.",
    icon: "Code2",
    features: ["Custom Web Applications", "API Development", "Database Design", "Performance Optimization"]
  },
  {
    id: 2,
    title: "Frontend Development", 
    description: "Creating responsive, interactive user interfaces with focus on user experience and performance.",
    icon: "Monitor",
    features: ["React Applications", "Mobile-First Design", "UI/UX Implementation", "Progressive Web Apps"]
  },
  {
    id: 3,
    title: "Backend Development",
    description: "Robust server-side solutions with scalable architecture and secure implementations.",
    icon: "Server",
    features: ["RESTful APIs", "Microservices", "Database Optimization", "Cloud Integration"]
  },
  {
    id: 4,
    title: "Technical Consulting",
    description: "Strategic guidance on technology choices, architecture decisions, and development processes.",
    icon: "Users",
    features: ["Architecture Review", "Technology Strategy", "Code Audits", "Team Mentoring"]
  }
];