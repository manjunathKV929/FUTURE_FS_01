export interface NavItem {
  id: "services" | "projects" | "about" | "contact" | "skills";
  label: string;
  href: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  status: "Completed" | "In Progress" | "Prototype" | "Deployed";
  category: string;
  description: string;
  problem: string;
  contribution: string;
  engineeringDecisions: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export interface SkillCategory {
  title: string;
  items: string[];
}

export interface ServiceItem {
  title: string;
  summary: string;
  deliverables: string[];
}

function normalizeHttpUrl(value: string | undefined): string | undefined {
  if (!value) {
    return undefined;
  }
  const trimmed = value.trim();
  if (!trimmed) {
    return undefined;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
    return undefined;
  } catch {
    return undefined;
  }
}

function normalizeEmail(value: string | undefined): string | undefined {
  if (!value) {
    return undefined;
  }
  const trimmed = value.trim();
  if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return undefined;
  }
  return trimmed;
}

export const SITE_CONFIG = {
  brand: "Code With Manjunath",
  name: "Manjunath Krishnanand Vernekar",
  title: "Full Stack Web Developer",
  siteUrl:
    normalizeHttpUrl(process.env.NEXT_PUBLIC_SITE_URL) ??
    "https://codewithmanjunath-mkv-cwm.vercel.app",
  description:
    "Developer portfolio of Manjunath Krishnanand Vernekar (Code With Manjunath) — Full Stack Web Developer building useful, reliable web applications.",
  heroSummary:
    "I build useful, reliable web applications with clean architecture, accessible interfaces, and practical security fundamentals.",
  githubUrl: normalizeHttpUrl(process.env.NEXT_PUBLIC_GITHUB_URL),
  linkedinUrl: normalizeHttpUrl(process.env.NEXT_PUBLIC_LINKEDIN_URL),
  contactEmail: normalizeEmail(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  portfolioRepoUrl: normalizeHttpUrl(process.env.NEXT_PUBLIC_PORTFOLIO_REPO_URL),
} as const;

/**
 * Navigation order strictly matches the project specification:
 * Services -> Projects -> About Me -> Contact -> Skills
 */
export const NAV_ITEMS: NavItem[] = [
  { id: "services", label: "Services", href: "#services" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "about", label: "About Me", href: "#about" },
  { id: "contact", label: "Contact", href: "#contact" },
  { id: "skills", label: "Skills", href: "#skills" },
];

export const SERVICES: ServiceItem[] = [
  {
    title: "Full-Stack Web Applications",
    summary:
      "End-to-end web applications built with React, Next.js, Node.js, and structured data models designed for maintainability.",
    deliverables: [
      "Component-driven frontend architecture",
      "Server-side route handlers & REST APIs",
      "Database schema design & integration",
    ],
  },
  {
    title: "Responsive Frontend Engineering",
    summary:
      "Clean, fast interfaces written with semantic HTML, TypeScript, and Tailwind CSS that work reliably across mobile and desktop viewports.",
    deliverables: [
      "Mobile-first responsive layouts",
      "WCAG 2.2 AA keyboard & screen-reader support",
      "Minimal bundle size & zero layout shift",
    ],
  },
  {
    title: "API Validation & Security Hardening",
    summary:
      "Practical backend safeguards that validate untrusted input, protect credentials, and prevent common web abuse.",
    deliverables: [
      "Strict Zod schema validation",
      "Rate limiting & spam mitigation",
      "Security headers & safe environment handling",
    ],
  },
  {
    title: "SEO, Testing & Vercel Deployment",
    summary:
      "Production-ready web delivery with clean metadata, automated verification, and reliable hosting workflows.",
    deliverables: [
      "Canonical, Open Graph & JSON-LD metadata",
      "Unit/integration tests & TypeScript checks",
      "CI-ready build & Vercel deployment setup",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "future-interns-fs-01",
    name: "Code With Manjunath — Developer Portfolio",
    status: "Deployed",
    category: "Future Interns — Full Stack Task 01",
    description:
      "A clean, recruiter-ready developer portfolio built with Next.js App Router, TypeScript, and a server-validated contact workflow.",
    problem:
      "Generic portfolio templates often obscure genuine engineering work behind visual clutter, unverified metrics, and insecure client-side forms.",
    contribution:
      "Architected and built the responsive frontend, semantic layout, SEO metadata, strict security headers, and rate-limited /api/contact endpoint with Zod validation and Resend delivery.",
    engineeringDecisions:
      "Kept project content in version-controlled typed modules instead of an unnecessary database; gated optional assets (photo and resume PDF) on filesystem presence to prevent broken controls.",
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Zod",
      "Resend",
    ],
    liveUrl: "https://codewithmanjunath-mkv-cwm.vercel.app/",
    githubUrl: SITE_CONFIG.portfolioRepoUrl,
  },
];

export const ABOUT_CONTENT = {
  intro:
    "I am Manjunath Krishnanand Vernekar, a Computer Science and Engineering student focused on building practical, well-structured full-stack web applications.",
  education: {
    degree: "B.E. in Computer Science and Engineering",
    institution:
      "Mangalore Institute of Technology and Engineering (MITE), Moodbidri",
    status: "Currently Pursuing",
  },
  interests: [
    "Full-stack web architecture using React, Next.js, Node.js, and TypeScript",
    "Designing clean REST APIs with reliable input validation and error handling",
    "Applying web security fundamentals, data structures, and algorithms in C++",
    "Creating accessible, fast-loading interfaces without unnecessary complexity",
  ],
  careerObjective:
    "Seeking Full Stack Web Development internship and entry-level engineering opportunities where I can contribute to production software, learn from experienced teams, and ship reliable features.",
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming Languages",
    items: ["C++", "C", "JavaScript", "TypeScript", "Python", "SQL", "HTML5", "CSS3"],
  },
  {
    title: "Frontend Development",
    items: [
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Responsive Design",
      "Semantic HTML & Accessibility",
    ],
  },
  {
    title: "Backend Development",
    items: [
      "Node.js",
      "Express.js",
      "Next.js Route Handlers",
      "REST APIs",
      "Zod Schema Validation",
    ],
  },
  {
    title: "Databases",
    items: ["MongoDB", "SQL / Relational Modeling"],
  },
  {
    title: "Developer Tools",
    items: ["Git", "GitHub", "Vercel", "ESLint", "Node Test Runner", "VS Code"],
  },
  {
    title: "Core Computer Science Concepts",
    items: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Database Management Systems",
      "Web Security Fundamentals",
    ],
  },
];
