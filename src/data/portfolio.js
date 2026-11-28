// ============================================================
// Portfolio Data — edit this single file to update all content
// ============================================================

export const personal = {
  name: "Priyanshu Soni",
  headline: "Full-Stack Developer & AI/ML Enthusiast",
  tagline:
    "I build and deploy real-world products: a multi-tenant society management platform and machine-learning apps.",
  // TODO: add resume.pdf to public/
  resumeUrl: "/resume.pdf",
  email: "priyanshu8523@gmail.com",
  github: "https://github.com/Priyanshu-18-Soni",
  linkedin: "https://www.linkedin.com/in/priyanshu-soni-b88444326",
  typingStrings: ["MERN Stack", "Flutter & Firebase", "Python & ML"],
};

export const navLinks = [
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Training & Courses", href: "#experience" },
  { label: "Tech Stack", href: "#tech" },
  { label: "Leadership", href: "#leadership" },
  { label: "Contact", href: "#contact" },
];

// ── Projects ────────────────────────────────────────────────
export const projects = [
  {
    id: "societypro",
    title: "SocietyPro",
    shortDesc:
      "Multi-tenant housing society management platform with role-based dashboards, resident management and online maintenance payments.",
    techStack: ["React", "Node.js", "Express", "MongoDB", "JWT", "Razorpay"],
    liveUrl: "https://society-pro-mern.vercel.app/",
    githubUrl: "https://github.com/Priyanshu-18-Soni/SocietyPro_MERN",
    isLive: true,
    featured: true,
    colSpan: "md:col-span-7",
    caseStudy: {
      problem:
        "Housing societies often manage maintenance, residents and payments through WhatsApp groups and spreadsheets, which makes tracking and accountability hard.",
      solution:
        "A multi-tenant platform where each society gets its own isolated workspace, with separate dashboards for super admins, society admins and residents, plus online payments.",
      architecture:
        "MERN stack. JWT authentication with role-based access control (SuperAdmin, SocietyAdmin, Resident), tenant-isolation middleware so each society only sees its own data, and Razorpay order creation with payment signature verification.",
      challenges:
        "Designing tenant isolation and role-based access correctly, and verifying payments securely on the server side.",
      myRole:
        "Group project. I built the backend (auth, RBAC, tenant isolation, payments).",
      techStack: [
        "React",
        "Node.js",
        "Express",
        "MongoDB",
        "Mongoose",
        "JWT",
        "Razorpay",
        "Vercel",
      ],
    },
  },
  {
    // TODO: add dataset, model, accuracy and a case study later
    id: "admission-predictor",
    title: "Master's Admission Predictor",
    shortDesc:
      "Machine-learning app that predicts the chances of admission to a master's degree program.",
    techStack: ["Python", "Machine Learning", "Streamlit"],
    liveUrl: "https://admission-predictor-fzdhmrw9g5spzeluyayyxo.streamlit.app/",
    githubUrl: "https://github.com/Priyanshu-18-Soni/admission-predictor",
    isLive: true,
    featured: false,
    colSpan: "md:col-span-5",
    caseStudy: null,
  },
];

// ── About & Education ───────────────────────────────────────
export const about = {
  intro:
    "I'm Priyanshu, a BSc IT student who builds full-stack products and ML apps. I enjoy taking an idea from database design to a deployed product.",
  education: {
    degree: "BSc Information Technology",
    institution: "Thakur Shyam Narayan Degree College (TSDC)",
    graduatingYear: 2027,
  },
  languages: ["English", "Hindi", "Marathi"],
};

// ── Training & Courses ──────────────────────────────────────
export const experience = [
  {
    role: "AI Web Development Course",
    company: "Edupro",
    period: "", // TODO: add dates
    bullets: [
      "Hands-on training in AI-powered web development.",
      // TODO: add topics learned
    ],
  },
  {
    role: "AI/ML Course",
    company: "Naviotech",
    period: "", // TODO: add dates
    bullets: [
      "Hands-on training in AI and machine learning.",
      // TODO: add topics learned
    ],
  },
];

// ── Tech Stack (no percentages) ─────────────────────────────
export const techStack = {
  "Frontend & Mobile": ["React", "Flutter", "Tailwind CSS", "HTML5", "CSS3", "JavaScript"],
  Backend: ["Node.js", "Express.js", "REST APIs", "JWT Auth"],
  "Database & Cloud": ["MongoDB", "Mongoose", "Firebase"],
  "AI / ML": ["Python", "Pandas", "NumPy", "Streamlit"],
  Tools: ["Git", "GitHub", "Vercel", "Razorpay API"],
};

// ── Leadership ──────────────────────────────────────────────
export const leadership = {
  title: "Head, CSI Committee Public Relations Team",
  description:
    "Leading a 5-member PR team at TSDC, responsible for outreach and promotion for the committee's upcoming flagship events, Envision and HackVision.",
};

// ── SEO / Metadata ──────────────────────────────────────────
export const siteMetadata = {
  title: "Priyanshu Soni — Full-Stack Developer & AI/ML Enthusiast",
  description:
    "Portfolio of Priyanshu Soni — Full-Stack Developer & AI/ML Enthusiast building a multi-tenant society management platform and machine-learning apps.",
  ogImage: "/og-image.png", // TODO: add an OG image to public/
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
};
