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
  about1:
    "I'm a Computer Science student passionate about building scalable, user-focused software. I enjoy developing full-stack applications, SaaS platforms, and AI-powered solutions using Java, Spring Boot, React, SQL, MongoDB, REST APIs, and modern AI technologies such as RAG, LLMs, and prompt engineering. I believe in building products that are reliable, intuitive, and designed with both users and scalability in mind.",
  about2:  
    "I'm currently exploring machine learning, generative AI, and system design while continuously strengthening my software engineering and product management skills. I value clean architecture, maintainable code, thoughtful product thinking, collaboration, and continuous learning, and I'm always excited to take on new challenges and build impactful software.",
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
  
  link: string;
};


export const certifications: Certification[] = [
  {
    title: "Add your certification title",
    issuer: "Issuing organization",
    link: "/assets/certs/certificate-1.pdf",
  },
  {
    title: "Add your certification title",
    issuer: "Issuing organization",
    link: "/assets/certs/certificate-2.pdf",
  },
  {
    title: "Add your certification title",
    issuer: "Issuing organization",
    link: "/assets/certs/certificate-3.pdf",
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
      "Built AI-powered and full-stack apps under time pressure, rapidly translating problem statements into functional MVPs with Java, Spring Boot, React, and LLM tech. Shortlisted for the Smart India Hackathon (SIH).",
    accent: "lavender",
  },
  {
    label: "Leadership",
    description:
      "Organized college technical events and the annual cultural fest — leading cross-functional student teams through timelines, stakeholder communication, and logistics for large-scale events.",
    accent: "peach",
  },
  {
    label: "Community",
    description:
      "Active NSS volunteer contributing to community service initiatives, strengthening teamwork, leadership, and communication through social outreach programs.",
    accent: "mint",
  },
];
