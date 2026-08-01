// ─────────────────────────────────────────────────────────────────────────
// All portfolio content lives here. Edit this file to update your site —
// you should never need to touch component code just to change text/links.
// ─────────────────────────────────────────────────────────────────────────

export const profile = {
  name: "A Chandhana",
  tags: ["Computer Science Student", "Full-Stack Developer","Software Engineer", "AI Enthusiast","Product Engineer"],
  phone: "+91 99084 43376",
  email: "chandhanaa1509@gmail.com",
  github: "https://github.com/chandhanaa1509",

  linkedin: "https://www.linkedin.com/in/chandhana-a-484575327",

  resumeUrl: `${import.meta.env.BASE_URL}assets/resume.pdf`,
  about:
    "Computer Science Engineering student with hands-on experience building Java backend and full-stack applications using SpringBoot, React, MongoDB, and RESTful APIs. Strong foundation in Data Structures & Algorithms, Object-Oriented Program-ming, DBMS, Operating Systems, and Software Engineering. Passionate about designing scalable, high-quality software, solvingcomplex engineering problems, and building reliable backend systems, with experience integrating AI capabilities using LargeLanguage Models (LLMs) and Retrieval-Augmented Generation (RAG)."
};

export type Project = {
  title: string;
  tagline: string;
  description: string;
  tech: string[];
  // 🔗 Point this to your GitHub repo, a live demo, or a file you drop in
  // public/assets/projects/ (e.g. a screenshot, gif, or write-up PDF).
  link: string;
  accent: "lavender" | "peach" | "mint" | "blush";
};

export const projects: Project[] = [
  {
    title: "CampusFlow",
    tagline: "Student Productivity SaaS Platform",
    description:
      "A full-stack platform to manage assignments, deadlines, study resources, and academic progress, built on a modular and scalable architecture with secure REST APIs and JWT authentication.",
    tech: ["Java", "Spring Boot", "React", "TypeScript", "MongoDB", "JWT", "Tailwind CSS"],
    link: "https://github.com/chandhanaa1509/Student-Life-Manager",
    accent: "lavender",
  },
  {
    title: "VoyageAI",
    tagline: "AI-Powered Travel Assistant",
    description:
      "A full-stack travel planner that generates personalized itineraries through a Retrieval-Augmented Generation (RAG) pipeline built on the Groq API, with modular REST APIs for contextual AI responses.",
    tech: ["Java", "Spring Boot", "React", "TypeScript", "MongoDB", "Groq API", "RAG"],
    link: "https://github.com/chandhanaa1509/VoyageAI",
    accent: "peach",
  },
  {
    title: "DayGlyph",
    tagline: "AI-Powered Visual Journal",
    description:
      "A journaling app that turns daily reflections into AI-generated summaries, personalized insights, titles, and ASCII-based visual art, backed by prompt-engineered Groq AI workflows.",
    tech: ["Java", "Spring Boot", "React", "MongoDB", "Groq API", "Prompt Engineering"],
    link: "https://github.com/chandhanaa1509/dayglyph-ai-journal",
    accent: "mint",
  },

  {
    title: "DocuMind",
    tagline: "RAG-Powered Document Intelligence",
    description:
      "An AI-powered document assistant that transforms uploaded documents into an interactive knowledge base using Retrieval-Augmented Generation (RAG). Features document chunking, semantic retrieval, and Groq LLM integration for accurate, context-aware question answering.",
    tech: ["Java","Spring Boot","React","TypeScript","MongoDB","Groq API","RAG","Tailwind CSS"],
    link: "https://github.com/chandhanaa1509/DocuMind-RAG",
    accent: "blush",
  },
];

export type SkillGroup = {
  label: string;
  skills: string[];
  accent: "lavender" | "peach" | "mint" | "blush" | "butter";
};

export const skillGroups: SkillGroup[] = [
  {
    label: "Languages",
    skills: ["Java","Python","JavaScript","TypeScript", "SQL"],
    accent: "lavender",
  },
  {
    label: "Core CS",
    skills: ["DataBase Management Systems","Object-Oriented Programming","Data Structures & Algorithms","Operating Systems","SDLC","Problem Solving",],
    accent: "peach",
  },
  {
    label: "Backend",
    skills: ["Spring Boot", "Spring Security", "RESTful APIs", "JWT Authentication", "Maven", "Apache Tomcat"],
    accent: "mint",
  },
  {
    label: "Frontend",
    skills: ["React.js", "HTML5", "CSS3", "Tailwind CSS", "React Router", "Responsive Design"],
    accent: "blush",
  },
  {
    label: "Databases",
    skills: ["Oracle SQL", "MongoDB", "Neo4j (Graph DB)"],
    accent: "butter",
  },
  {
    label: "Tools & Deployment",
    skills: ["Git", "GitHub", "Docker", "Postman", "VS Code", "Vercel", "Render"],
    accent: "lavender",
  },
  {
    label: "AI & Emerging Tech",
    skills: ["Generative AI", "LLMs", "Retrieval-Augmented Generation", "Prompt Engineering", "Groq API"],
    accent: "peach",
  },
  {
    label: "Soft Skills",
    skills: ["Problem Solving","Analytical Thinking","Communication","Team Collaboration","Leadership","Adaptability","Ownership","Continuous Learning"],
    accent: "blush",
  },
];

export type EducationItem = {
  degree: string;
  institution: string;
  score: string;
  years: string;
};

export const education: EducationItem[] = [
  {
    degree: "Bachelor of Computer Science Engineering",
    institution: "Sri Sivasubramaniya Nadar College of Engineering",
    score: "CGPA: 8.144",
    years: "2024 – 2028",
  },
  {
    degree: "Higher Secondary Education",
    institution: "BVK Junior College, Tirupati",
    score: "98.4%",
    years: "2022 – 2024",
  },
];

export type Certification = {
  title: string;
  issuer: string;
  description: string;
  link: string;
};


export const certifications: Certification[] = [
  {
    title: "BCG X Data Science Job Simulation",
    issuer: "Forage",
    description:
      "Completed a virtual job simulation involving data exploration, feature engineering, predictive analytics, and communicating business insights.",
    link: `${import.meta.env.BASE_URL}assets/certs/forage-ds.pdf`,
  },
  {
    title: "Microsoft Power BI",
    issuer: "Simplilearn",
    description:"Completed hands-on training covering data visualization, dashboards, Power Query, DAX, data modeling, and business intelligence reporting.",
    link: `${import.meta.env.BASE_URL}assets/certs/powerbi_cert.pdf`,
  },

];

export type InvolvementItem = {
  label: string;
  description: string;
  accent: "lavender" | "peach" | "mint";
};

export const involvement: InvolvementItem[] = [
  {
    label: "Hackathons",
    description:
      "Developed AI-powered and full-stack applications in time-constrained hackathons, working across backend, frontend, databases, and APIs. Shortlisted for the Smart India Hackathon (SIH) for building an AI-driven solution to address a real-world problem.",
    accent: "lavender",
  },
  {
    label: "Leadership",
    description:
      "Organized Data Whiz, a coding competition for 75+ participants during SSN's technical fest Invente. Coordinated 12+ events for the college cultural fest, leading student teams, managing logistics, scheduling, and ensuring smooth event execution.",
    accent: "peach",
  },
  {
    label: "Community",
    description:
      "Contributed 80+ hours as an active NSS volunteer through beach clean-up drives, tree plantationcampaigns, environmental awareness meetings, and public outreach initiatives promoting pollution reduction and sustainablepractices. Strengthened leadership, teamwork, communication, and community engagement while working across diverse volunteer groups.",
    accent: "mint",
  },
];
