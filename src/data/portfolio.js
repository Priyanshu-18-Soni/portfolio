// ============================================================
// Portfolio Data — edit this single file to update all content
// ============================================================

export const personal = {
  name: "Priyanshu Soni",
  headline: "Full-Stack (MERN) + AI/ML Developer",
  tagline:
    "I build and deploy real-world products: marketplaces, multi-tenant platforms and AI-powered apps.",
  resumeUrl: "/resume.pdf",
  email: "priyanshu8523@gmail.com",
  github: "https://github.com/priyanshu",       // ← replace with your actual URL
  linkedin: "https://linkedin.com/in/priyanshu", // ← replace with your actual URL
  typingStrings: ["MERN Stack", "AI/ML", "Problem Solver"],
};

export const navLinks = [
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Tech Stack", href: "#tech" },
  { label: "Contact", href: "#contact" },
];

// ── Projects ────────────────────────────────────────────────
export const projects = [
  {
    id: "eventhub",
    title: "EventHub",
    shortDesc:
      "Two-sided event-planner / client marketplace with real-time bookings, reviews and dashboards.",
    techStack: ["React", "Node.js", "Express", "MongoDB", "Socket.io"],
    liveUrl: "https://eventhub.example.com",   // ← replace
    githubUrl: "https://github.com/priyanshu/eventhub", // ← replace
    isLive: true,
    featured: true,  // large card in bento grid
    caseStudy: {
      problem:
        "Event planning involves fragmented communication between planners and clients, leading to missed deadlines and poor coordination.",
      solution:
        "Built a two-sided marketplace where planners list services and clients can browse, compare, book and pay — all in one platform with real-time chat and notifications.",
      architecture:
        "MERN stack with Socket.io for real-time updates. REST API with role-based auth (JWT). Cloudinary for media uploads. MongoDB aggregation pipelines for analytics dashboards.",
      challenges:
        "Handling concurrent booking conflicts with optimistic locking; scaling WebSocket connections across multiple server instances using Redis adapter.",
      techStack: ["React", "Node.js", "Express", "MongoDB", "Socket.io", "JWT", "Cloudinary"],
    },
  },
  {
    id: "societypro",
    title: "SocietyPro",
    shortDesc:
      "Multi-tenant housing-society management platform handling maintenance, complaints, billing and announcements.",
    techStack: ["React", "Node.js", "Express", "MongoDB", "Razorpay"],
    liveUrl: "https://societypro.example.com",   // ← replace
    githubUrl: "https://github.com/priyanshu/societypro", // ← replace
    isLive: true,
    featured: true,
    caseStudy: {
      problem:
        "Housing societies in India still rely on WhatsApp groups and spreadsheets for maintenance tracking, billing, and complaint management.",
      solution:
        "Created a multi-tenant SaaS platform where each society gets an isolated workspace for residents, committee members and admins with role-based dashboards.",
      architecture:
        "MERN stack with tenant isolation via MongoDB database-per-tenant strategy. Razorpay integration for online maintenance payments. Nodemailer for email notifications.",
      challenges:
        "Designing a scalable multi-tenant data model; implementing Razorpay webhooks for reliable payment reconciliation; building a notification system that works across email, in-app and push.",
      techStack: ["React", "Node.js", "Express", "MongoDB", "Razorpay", "Nodemailer"],
    },
  },
  {
    id: "placeholder",
    title: "Next project coming soon",
    shortDesc: "Something exciting is in the works. Stay tuned.",
    techStack: [],
    liveUrl: null,
    githubUrl: null,
    isLive: false,
    featured: false,
    caseStudy: null,
  },
];

// ── About & Education ───────────────────────────────────────
export const about = {
  intro:
    "I'm Priyanshu — a developer who cares about shipping products that solve real problems. I work across the full stack with the MERN ecosystem and explore AI/ML to add intelligence where it matters.",
  education: {
    degree: "BSc Information Technology",
    institution: "Thakur Shyam Narayan Degree College (TSDC)",
    graduatingYear: 2027,
  },
  languages: ["English", "Hindi", "Marathi"],
};

// ── Experience ──────────────────────────────────────────────
export const experience = [
  {
    role: "AI / Web Development Intern",
    company: "Company Name",          // ← replace
    period: "Month Year – Month Year", // ← replace
    bullets: [
      "Developed and deployed AI-powered features integrated into a full-stack web application.",
      "Collaborated with the team on REST API design and frontend component architecture.",
      "Improved model inference latency by optimising data preprocessing pipelines.",
    ],
  },
  {
    role: "AIML Intern",
    company: "Company Name",          // ← replace
    period: "Month Year – Month Year", // ← replace
    bullets: [
      "Trained and evaluated machine-learning models for classification and regression tasks.",
      "Built data pipelines using Python, Pandas and Scikit-learn.",
      "Documented experiment results and presented findings to the mentorship team.",
    ],
  },
];

// ── Tech Stack (no percentages) ─────────────────────────────
export const techStack = {
  Frontend: ["React", "Next.js", "Tailwind CSS", "HTML5", "CSS3", "JavaScript"],
  Backend: ["Node.js", "Express.js", "REST APIs", "Socket.io"],
  Database: ["MongoDB", "Mongoose", "Firebase"],
  "AI / ML": ["Python", "Scikit-learn", "Pandas", "NumPy", "TensorFlow"],
  Tools: ["Git", "GitHub", "VS Code", "Postman", "Docker", "Figma"],
};

// ── Leadership ──────────────────────────────────────────────
export const leadership = {
  title: "Head, CSI Committee Public Relations Team",
  description:
    "Led a team responsible for outreach, event promotion and cross-college communication for the Computer Society of India student chapter. Coordinated social-media campaigns, designed promotional material and managed sponsor relations for flagship events.",
};

// ── SEO / Metadata ──────────────────────────────────────────
export const siteMetadata = {
  title: "Priyanshu Soni — Full-Stack & AI/ML Developer",
  description:
    "Portfolio of Priyanshu Soni — MERN stack and AI/ML developer building marketplaces, multi-tenant platforms and intelligent applications.",
  ogImage: "/og-image.png", // ← add an OG image to public/
  url: "https://priyanshusoni.dev", // ← replace with your domain
};
