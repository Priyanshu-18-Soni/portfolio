export const personal = {
  name: "Priyanshu Soni",
  year: 2026,
  role: "Student Developer (Backend and ML)",
  // VERIFY: Keep the contact address aligned with the current résumé.
  email: "priyanshuts249@gmail.com",
  github: "https://github.com/Priyanshu-18-Soni",
  linkedin: "https://www.linkedin.com/in/priyanshu-soni-b88444326",
};

export const hero = {
  title: "I build backend systems and ML tools.",
  lead: "I'm Priyanshu, a BSc IT student in Mumbai. I led the backend for SocietyPro, a housing-society platform that is live, and built a model-driven admission estimator you can try below.",
  work: { label: "See SocietyPro", href: "#work" },
  emailLabel: "Email me",
};

export const header = {
  home: "#top",
  skip: { label: "Skip to content", href: "#content" },
  links: [
    { label: "Work", href: "#work" },
    { label: "Background", href: "#background" },
    { label: "Contact", href: "#contact" },
  ],
};

export const contact = {
  title: "Contact",
  emailHref: `mailto:${personal.email}`,
  profiles: [
    { label: "LinkedIn", href: personal.linkedin },
    { label: "GitHub", href: personal.github },
  ],
  resume: { label: "Resume", href: "/resume.pdf", request: `mailto:${personal.email}?subject=Resume%20request` },
};

export const society = {
  title: "SocietyPro",
  description: "Housing societies use the platform to manage residents, delegate committee permissions and track maintenance payments.",
  facts: [
    ["Role", "Backend lead, team of 2"],
    ["Stack", "Node, Express, MongoDB, JWT, Razorpay (test mode)"],
    ["Backend", "42 feature API routes, 6 Mongoose models and 7 backend test scripts"],
  ],
  story: "A checkout confirmation and a Razorpay webhook can arrive for the same bill. I used an atomic bill update and a unique ledger index on bill and entry type so a repeat confirmation can’t record a second income entry. Both paths use timing-safe signature comparison.",
  links: [
    { label: "Open SocietyPro", href: "https://society-pro-mern.vercel.app/" },
    { label: "GitHub", href: personal.github + "/SocietyPro_MERN" },
  ],
  screens: [
    ["Owner dashboard", "Dashboard showing resident count, maintenance dues and open grievances.", "dashboard", 1918, 985],
    ["Maintenance payments", "Bills grouped by payment status with late fees and receipts.", "payments", 1918, 1000],
    ["Resident management", "Resident directory with account roles and pending approvals.", "residents", 1918, 1125],
    ["Committee permissions", "Committee roster showing which members can manage bills and residents.", "committee", 1918, 939],
  ].map(([caption, alt, file, width, height]) => ({
    caption, alt, src: `/societypro-${file}.png`, width, height,
  })),
};

export const predictor = {
  title: "Master’s Admission Predictor",
  description: "I used 500 records from the Kaggle Graduate Admissions dataset and an 80/20 split to train a scikit-learn Linear Regression model. CGPA has the strongest effect when comparing changes of one standard deviation.",
  demoNote: "The demo above runs the same seven coefficients in your browser. The full app is on Streamlit.",
  links: [
    { label: "Open Streamlit app", href: "https://admission-predictor-fzdhmrw9g5spzeluyayyxo.streamlit.app/" },
    { label: "GitHub", href: personal.github + "/admission-predictor" },
  ],
};

export const demo = {
  title: "Admission estimator",
  result: "Estimated chance",
  more: "Adjust other inputs",
  researchOptions: ["No", "Yes"],
  footnote: "Coefficients from my trained scikit-learn Linear Regression (R² about 0.82, mean absolute error about 4 percentage points on a 20% held-out test set, 500 records). Sliders are limited to the dataset's range. An estimate, not a guarantee.",
  // Weights from the saved scikit-learn model in training-column order.
  intercept: -1.421447071901647,
  fields: [
    { id: "gre", label: "GRE", min: 290, max: 340, step: 1, initial: 316, weight: 0.0024344383948367563 },
    { id: "toefl", label: "TOEFL", min: 92, max: 120, step: 1, initial: 107, weight: 0.002995873371518576 },
    { id: "rating", label: "University rating", min: 1, max: 5, step: 1, initial: 3, weight: 0.0025687977435265557 },
    { id: "sop", label: "SOP", min: 1, max: 5, step: 0.5, initial: 3.5, weight: 0.0018136900128124 },
    { id: "lor", label: "LOR", min: 1, max: 5, step: 0.5, initial: 3.5, weight: 0.01723798366142546 },
    { id: "cgpa", label: "CGPA", min: 6.8, max: 9.92, step: 0.01, initial: 8.5, weight: 0.11252708444059883 },
    { id: "research", label: "Research experience", initial: 0, weight: 0.02402678764620617 },
  ],
};

export const background = {
  title: "Background",
  education: "BSc Information Technology, Thakur Shyam Narayan Degree College (TSDC), 2024 to 2027 (expected).",
  timeline: [
    // VERIFY: Confirm the CSI role start date.
    ["Head, CSI Committee PR Team (2026 to now)", "Leading a five-member team handling outreach for the committee's upcoming events, Envision and HackVision at TSDC."],
    // VERIFY: Dates taken from the résumé. Confirm against the course certificate.
    ["AI/ML course, Naviotech (Nov 2025 to Jan 2026)", "Coursework in artificial intelligence and machine learning."],
    ["AI Web Development course, Edupro (Jan to Mar 2025)", "Coursework in AI-powered web development."],
  ],
  skills: "Working with React, Node.js, Express, MongoDB, Python, scikit-learn, Streamlit and Flutter.",
};

export const siteMetadata = {
  title: `${personal.name} | ${personal.role}`,
  description: hero.lead,
  url: process.env.NEXT_PUBLIC_SITE_URL || (process.env.NODE_ENV === "development" ? "http://localhost:3000" : undefined),
  schemaContext: "https://schema.org",
};
