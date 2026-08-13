const profileData = {
  name: "Hetvi Malaviya",
  title: "Full Stack Developer & AI Enthusiast",
  bio: "Motivated MCA student with a strong foundation in web development and database management. Skilled in HTML, CSS, JavaScript, PHP, MySQL, and MongoDB, with a growing focus on React.js development. Experienced in developing academic and personal projects, including web applications and AI-powered solutions. Passionate about creating responsive, user-friendly applications and continuously learning modern technologies.",
  email: "malaviyahetvi027@gmail.com",

  github: "https://github.com/hetvi111",
  linkedin: "https://www.linkedin.com/in/hetvi-malaviya-5a4",
  stats: {
    projectsCount: 4,
    skillsCount: 14,
    experienceYears: "Fresher / MCA"
  }
};

const projectsData = [
  {
    title: "Personal Finance Tracker",
    subtitle: "AI-Powered Budget & Transaction Intelligence",
    description: "Built a full-stack finance tracking application with income/expense management, budget tracking, and category-wise analytics. Integrates Gemini API for personalized spending insights and automated budget recommendations.",
    highlights: [
      "Built complete full-stack finance tracking app with income/expense management, budget tracking, and category-wise analytics using React.js, Node.js, Express.js, and MongoDB.",
      "Integrated Gemini API to generate personalized spending insights and budget recommendations based on user transaction history.",
      "Implemented JWT authentication and interactive dashboards (Recharts) for a secure, data-driven user experience."
    ],
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Gemini API", "JWT", "Recharts", "Tailwind CSS"],
    category: "Full Stack",
    githubUrl: "https://github.com/hetvi111",
    liveUrl: "#",
    featured: true,
    badge: "Full Stack + AI",
    order: 1
  },
  {
    title: "InterviewVerse AI",
    subtitle: "Smart Interview & Aptitude Preparation Platform",
    description: "Developed an AI-powered interview preparation platform with mock interviews, aptitude tests, and coding challenges with real-time AI answer evaluations.",
    highlights: [
      "Developed an AI-powered interview preparation platform with mock interviews, aptitude tests, and coding challenges.",
      "Integrated AI-based answer evaluation, performance analytics, and real-time feedback for candidates.",
      "Engineered backend pipelines with FastAPI and MongoDB for real-time candidate assessment storage."
    ],
    techStack: ["Python", "FastAPI", "MongoDB", "Gemini API", "HTML", "CSS", "JavaScript"],
    category: "AI & ML",
    githubUrl: "https://github.com/hetvi111",
    liveUrl: "#",
    featured: true,
    badge: "AI Platform",
    order: 2
  },
  {
    title: "SRIMCA AI Assistant",
    subtitle: "RAG Architecture Assistant with Vector Search",
    description: "Built an intelligent university campus assistant using Retrieval-Augmented Generation (RAG) architecture, semantic vector search, and LLM response generation.",
    highlights: [
      "Built an AI-powered assistant using RAG (Retrieval-Augmented Generation) architecture.",
      "Implemented vector search and LLM-based response generation for academic queries.",
      "Designed high-performance API endpoints using Python, FastAPI, and MongoDB."
    ],
    techStack: ["Python", "FastAPI", "MongoDB", "RAG Architecture", "Vector Search", "LLM APIs"],
    category: "AI & ML",
    githubUrl: "https://github.com/hetvi111",
    liveUrl: "#",
    featured: true,
    badge: "RAG / Vector Search",
    order: 3
  },
  {
    title: "Employee Management System",
    subtitle: "Role-Based Enterprise Workforce Management",
    description: "Developed a full-stack Employee Management System with role-based authentication, attendance tracking, leave workflows, salary calculation, and an admin dashboard.",
    highlights: [
      "Developed a full-stack Employee Management System with role-based authentication and employee management features.",
      "Implemented attendance tracking, leave management, salary management, and admin dashboard functionalities.",
      "Constructed secure REST APIs with Node.js, Express.js, JWT, and MongoDB."
    ],
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Tailwind CSS"],
    category: "Full Stack",
    githubUrl: "https://github.com/hetvi111",
    liveUrl: "#",
    featured: true,
    badge: "Enterprise Web App",
    order: 4
  }
];

const skillsData = [
  // Frontend
  { name: "React.js", category: "Frontend", proficiency: 90, level: "Advanced", icon: "react", order: 1 },
  { name: "JavaScript (ES6+)", category: "Frontend", proficiency: 92, level: "Advanced", icon: "javascript", order: 2 },
  { name: "HTML5", category: "Frontend", proficiency: 95, level: "Expert", icon: "html5", order: 3 },
  { name: "CSS3 / Tailwind CSS", category: "Frontend", proficiency: 90, level: "Advanced", icon: "css3", order: 4 },
  { name: "TypeScript (Basic)", category: "Frontend", proficiency: 75, level: "Intermediate", icon: "typescript", order: 5 },
  { name: "Frontend Development", category: "Frontend", proficiency: 92, level: "Advanced", icon: "layout", order: 6 },
  
  // Backend
  { name: "Node.js", category: "Backend", proficiency: 88, level: "Advanced", icon: "nodejs", order: 7 },
  { name: "Express.js", category: "Backend", proficiency: 88, level: "Advanced", icon: "server", order: 8 },
  { name: "PHP", category: "Backend", proficiency: 82, level: "Intermediate", icon: "php", order: 9 },
  { name: "Python / FastAPI", category: "Backend", proficiency: 85, level: "Intermediate", icon: "python", order: 10 },
  { name: "REST APIs", category: "Backend", proficiency: 90, level: "Advanced", icon: "api", order: 11 },
  
  // Database
  { name: "MongoDB", category: "Database", proficiency: 92, level: "Advanced", icon: "mongodb", order: 12 },
  { name: "MySQL", category: "Database", proficiency: 86, level: "Intermediate", icon: "mysql", order: 13 },
  
  // Tools & AI
  { name: "Git / GitHub", category: "Tools & Others", proficiency: 90, level: "Advanced", icon: "git", order: 14 },
  { name: "Postman", category: "Tools & Others", proficiency: 88, level: "Advanced", icon: "postman", order: 15 },
  { name: "Gemini API & LLMs", category: "AI & Architecture", proficiency: 85, level: "Intermediate", icon: "sparkles", order: 16 },
  { name: "RAG Architecture", category: "AI & Architecture", proficiency: 84, level: "Intermediate", icon: "cpu", order: 17 },
  { name: "JWT Authentication", category: "Tools & Others", proficiency: 88, level: "Advanced", icon: "lock", order: 18 }
];

const educationData = [
  {
    degree: "Master of Computer Applications (MCA)",
    field: "Computer Application",
    institution: "Shrimad Rajchandra Institute of Management and Computer Application (SRIMCA)",
    university: "Uka Tarsadia University (UTU)",
    period: "Pursuing (2025 - Present)",
    score: "Active MCA Scholar",
    description: "Specializing in advanced Full Stack Development, Cloud Computing, Database Management, and Artificial Intelligence solutions.",
    order: 1
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    field: "Computer Application",
    institution: "Smt. Z. S. Patel College of Computer Application",
    university: "Veer Narmad South Gujarat University (VNSGU)",
    period: "2023 - 2025",
    score: "CGPA: 8.98 / 10.0",
    description: "Graduated with distinction (8.98 CGPA). Built solid foundations in software engineering, database systems (MongoDB, MySQL), PHP, and web development.",
    order: 2
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    field: "Higher Secondary Education",
    institution: "RamKrishna Vidhya Bhavan",
    university: "GSEB",
    period: "2021 - 2022",
    score: "Completed with Merit",
    description: "Higher secondary school with strong focus on computer basics and academic fundamentals.",
    order: 3
  },
  {
    degree: "Secondary School Certificate (SSC)",
    field: "Secondary Education",
    institution: "RamKrishna Vidhya Bhavan",
    university: "GSEB",
    period: "2020 - 2021",
    score: "Completed with Distinction",
    description: "Foundational secondary education with distinction.",
    order: 4
  }
];

module.exports = {
  profileData,
  projectsData,
  skillsData,
  educationData
};
