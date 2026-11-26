import { resolvePublicAsset } from "./lib/asset";

export type ChapterId = "overview" | "projects" | "tools" | "contact";

export type ChapterMeta = {
  id: ChapterId;
  number: string;
  code: string;
  jpLabel: string;
  title: string;
  subtitle: string;
};

export type ProjectCategory = "ai-ml" | "data" | "engineering";

export type ProjectItem = {
  id: number;
  slug: string;
  title: string;
  category: ProjectCategory;
  categoryLabel: string;
  summary: string;
  description: string;
  focusArea: string;
  tools: string[];
  image: string;
  webLink?: string;
  codeLink?: string;
  featured?: boolean;
};

export type ToolGroupId = "ai-data" | "backend" | "frontend-workflow";

export type ToolIconKey =
  | "python"
  | "pandas"
  | "streamlit"
  | "xgboost"
  | "matplotlib"
  | "sql"
  | "excel"
  | "powerbi"
  | "go"
  | "typescript"
  | "javascript"
  | "nodejs"
  | "php"
  | "laravel"
  | "react"
  | "tailwindcss"
  | "git"
  | "github";

export type ToolItem = {
  id: number;
  name: string;
  iconKey: ToolIconKey;
  hoverColor: string;
  invertWellOnHover?: boolean;
  group: ToolGroupId;
};

export type ToolGroupMeta = {
  id: ToolGroupId;
  label: string;
  caption: string;
};

export type ProfileInfo = {
  name: string;
  shortName: string;
  headline: string;
  bio: string;
  portrait: string;
  locationNote: string;
  links: {
    github: string;
    linkedin: string;
    email?: string;
  };
};

export const CHAPTERS: readonly ChapterMeta[] = [
  {
    id: "overview",
    number: "01",
    code: "CH.01",
    jpLabel: "第01話",
    title: "Overview",
    subtitle: "AI, Data, Machine Learning & Software Engineering",
  },
  {
    id: "projects",
    number: "02",
    code: "CH.02",
    jpLabel: "第02話",
    title: "Projects",
    subtitle: "Selected machine learning, analytics, and software systems",
  },
  {
    id: "tools",
    number: "03",
    code: "CH.03",
    jpLabel: "第03話",
    title: "Tools",
    subtitle: "Technical stack grouped by domain",
  },
  {
    id: "contact",
    number: "04",
    code: "CH.04",
    jpLabel: "第04話",
    title: "Contact",
    subtitle: "Colophon and direct channels",
  },
] as const;

export const PROFILE: ProfileInfo = {
  name: "Farhan Husyen Ramadhan",
  shortName: "Farhan HR",
  headline: "AI · Data · Machine Learning · Software Engineering",
  bio: "IT practitioner working across machine learning models, data analytics systems, and full-stack software engineering with Python, Go, and TypeScript.",
  portrait: "assets/foto_profile.webp",
  locationNote: "Available for AI/ML, Data Analytics, and Software Engineering work",
  links: {
    github: "https://github.com/farhanhr",
    linkedin: "https://linkedin.com/in/farhanhram",
  },
};

export const PROJECTS: readonly ProjectItem[] = [
  {
    id: 1,
    slug: "terralitik-java-drought-ews",
    title: "Terralitik - Java Drought Risk EWS",
    category: "ai-ml",
    categoryLabel: "AI & ML",
    summary:
      "Geospatial drought early warning dashboard combining XGBoost forecasting with interactive regional risk maps.",
    description:
      "An early warning system that combines geospatial data and interactive visualizations to deliver environmental risk insights across Java through Streamlit dashboards and XGBoost modeling.",
    focusArea: "Geospatial Drought EWS",
    tools: ["Python", "Streamlit", "Pandas", "XGBoost"],
    image: "assets/proyek/terralitik.webp",
    webLink: "https://terralitik-ews.streamlit.app/",
    codeLink: "https://github.com/farhanhr/terralitik",
    featured: true,
  },
  {
    id: 2,
    slug: "behavioral-risk-analysis",
    title: "Behavioral Risk Analysis & Warning System",
    category: "ai-ml",
    categoryLabel: "AI & ML",
    summary:
      "XGBoost credit default scoring pipeline with batch risk segmentation and collections views in Streamlit.",
    description:
      "Developed a behavioral risk warning system using XGBoost to predict credit card default risk from customer financial behavior. Built a Streamlit dashboard for batch risk scoring, portfolio segmentation, and collections insights.",
    focusArea: "Credit Default Modeling",
    tools: ["Python", "Streamlit", "Pandas", "Matplotlib", "XGBoost"],
    image: "assets/proyek/behavioral-risk-analysis.webp",
    webLink: "https://behavioral-risk-analysis-4yakxefcjbkgrwyqj2rzlq.streamlit.app/",
    codeLink: "https://github.com/farhanhr/behavioral-risk-analysis",
    featured: true,
  },
  {
    id: 3,
    slug: "fixu-depression-detection",
    title: "FixU: Depression Detection App",
    category: "ai-ml",
    categoryLabel: "AI & ML",
    summary:
      "Android mental-state assessment app applying an artificial neural network model for tailored user feedback.",
    description:
      "FixU is a mobile depression detection application that uses an artificial neural network to assess mental state from user inputs, focusing on accessibility and tailored feedback.",
    focusArea: "Neural Mental-State App",
    tools: ["Android Studio", "Kotlin", "Firebase"],
    image: "assets/proyek/fixu.webp",
    webLink: "https://github.com/7innovations/fixu-mobile-development/releases/tag/v1.0.1",
    codeLink: "https://github.com/7innovations/fixu-mobile-development",
  },
  {
    id: 4,
    slug: "ecommerce-analytics-dashboard",
    title: "Ecommerce Analytics Dashboard",
    category: "data",
    categoryLabel: "Data",
    summary:
      "Interactive Streamlit analytics dashboard tracking sales trends, customer segments, and order performance.",
    description:
      "Interactive E-commerce Analytics Dashboard built with Streamlit to visualize sales trends, customer insights, and order performance through interactive charts for data-driven reporting.",
    focusArea: "Sales & Customer Analytics",
    tools: ["Python", "Streamlit", "Pandas", "Matplotlib"],
    image: "assets/proyek/analytics-dashboard.webp",
    webLink: "https://e-commerce-dashboard-kstx6nvwsgenzs29m2kkme.streamlit.app/",
  },
  {
    id: 5,
    slug: "lending-club-risk-analyst",
    title: "Lending Club Risk Analyst",
    category: "data",
    categoryLabel: "Data",
    summary:
      "Credit scorecard and borrower behavior analysis across Lending Club loan performance records.",
    description:
      "Credit risk analysis on Lending Club loan data to explore borrower behavior and identify patterns related to loan performance, applying credit scorecard concepts and machine learning techniques for financial risk assessment.",
    focusArea: "Credit Scorecard Analysis",
    tools: ["Python", "Pandas", "Matplotlib"],
    image: "assets/proyek/lending-club-analysis.webp",
    codeLink: "https://github.com/farhanhr/lending-club-risk-analyst",
  },
  {
    id: 6,
    slug: "not-medyum-rest-api",
    title: "Not Medyum Rest API",
    category: "engineering",
    categoryLabel: "Engineering",
    summary:
      "Content publishing REST API in Go built with Hexagonal Architecture, Fiber, Supabase, and ImageKit.",
    description:
      "A minimalist content publishing REST API built with Go and Fiber following Hexagonal Architecture, integrating Supabase for database persistence and ImageKit for media storage.",
    focusArea: "Go Hexagonal REST API",
    tools: ["Go", "Fiber", "Supabase", "ImageKit"],
    image: "assets/proyek/not-medyum.webp",
    codeLink: "https://github.com/farhanhr/go-api-hex-architecture",
  },
  {
    id: 7,
    slug: "to-be-profesional-center",
    title: "To Be Profesional Center",
    category: "engineering",
    categoryLabel: "Engineering",
    summary:
      "Consulting and training platform built with Laravel, MySQL, and AlpineJS for schedule management.",
    description:
      "To Be Professional Center is a consulting, training, and professional development web platform built to present services and manage training schedules for individuals and organizations.",
    focusArea: "Training Portal & Schedule",
    tools: ["Laravel", "TailwindCSS", "MySQL", "AlpineJS"],
    image: "assets/proyek/tbp-center.gif",
    codeLink: "https://github.com/farhanhr/tbp-center",
  },
] as const;

export const TOOL_GROUPS: readonly ToolGroupMeta[] = [
  {
    id: "ai-data",
    label: "AI, ML & Data Science",
    caption: "Modeling, geospatial early warning, and exploratory analytics",
  },
  {
    id: "backend",
    label: "Backend & Systems",
    caption: "APIs, server runtimes, and strongly typed application code",
  },
  {
    id: "frontend-workflow",
    label: "Frontend & Workflow",
    caption: "Interfaces, styling systems, and version control",
  },
] as const;

export const TOOLS: readonly ToolItem[] = [
  { id: 1, name: "Python", iconKey: "python", hoverColor: "#3776AB", group: "ai-data" },
  { id: 2, name: "Pandas", iconKey: "pandas", hoverColor: "#150458", group: "ai-data" },
  { id: 3, name: "Streamlit", iconKey: "streamlit", hoverColor: "#C82828", group: "ai-data" },
  { id: 4, name: "XGBoost", iconKey: "xgboost", hoverColor: "#0F62FE", group: "ai-data" },
  { id: 5, name: "Matplotlib", iconKey: "matplotlib", hoverColor: "#11557C", group: "ai-data" },
  { id: 6, name: "SQL", iconKey: "sql", hoverColor: "#336791", group: "ai-data" },
  { id: 7, name: "Excel", iconKey: "excel", hoverColor: "#217346", group: "ai-data" },
  {
    id: 8,
    name: "Power BI",
    iconKey: "powerbi",
    hoverColor: "#F2C811",
    invertWellOnHover: true,
    group: "ai-data",
  },
  { id: 9, name: "Go", iconKey: "go", hoverColor: "#007D9C", group: "backend" },
  { id: 10, name: "TypeScript", iconKey: "typescript", hoverColor: "#3178C6", group: "backend" },
  {
    id: 11,
    name: "JavaScript",
    iconKey: "javascript",
    hoverColor: "#F7DF1E",
    invertWellOnHover: true,
    group: "backend",
  },
  { id: 12, name: "Node.js", iconKey: "nodejs", hoverColor: "#2D7D2D", group: "backend" },
  { id: 13, name: "PHP", iconKey: "php", hoverColor: "#5B5F97", group: "backend" },
  { id: 14, name: "Laravel", iconKey: "laravel", hoverColor: "#D92318", group: "backend" },
  { id: 15, name: "React", iconKey: "react", hoverColor: "#087EA4", group: "frontend-workflow" },
  {
    id: 16,
    name: "Tailwind CSS",
    iconKey: "tailwindcss",
    hoverColor: "#38BDF8",
    invertWellOnHover: true,
    group: "frontend-workflow",
  },
  { id: 17, name: "Git", iconKey: "git", hoverColor: "#D9381E", group: "frontend-workflow" },
  { id: 18, name: "GitHub", iconKey: "github", hoverColor: "#181717", group: "frontend-workflow" },
] as const;

// Legacy compatibility exports retained until unused legacy components are removed.
const LegacyImages = {
  HeroImage: resolvePublicAsset(PROFILE.portrait),
};

export default LegacyImages;

export const listTools = [
  { id: 1, image: resolvePublicAsset("assets/tools/python.png"), name: "Python" },
  { id: 2, image: resolvePublicAsset("assets/tools/database.png"), name: "SQL" },
  { id: 3, image: resolvePublicAsset("assets/tools/excel.png"), name: "Excel" },
  { id: 4, image: resolvePublicAsset("assets/tools/power_bi.png"), name: "Power BI" },
  { id: 5, image: resolvePublicAsset("assets/tools/js.png"), name: "Javascript" },
  { id: 6, image: resolvePublicAsset("assets/tools/typescript.png"), name: "TypeScript" },
  { id: 7, image: resolvePublicAsset("assets/tools/go.png"), name: "Go" },
  { id: 8, image: resolvePublicAsset("assets/tools/nodejs.png"), name: "Node JS" },
  { id: 9, image: resolvePublicAsset("assets/tools/git.png"), name: "Git" },
  { id: 10, image: resolvePublicAsset("assets/tools/github.png"), name: "Github" },
  { id: 11, image: resolvePublicAsset("assets/tools/reactjs.png"), name: "ReactJS" },
  { id: 12, image: resolvePublicAsset("assets/tools/tailwind.png"), name: "TailwindJS" },
  { id: 13, image: resolvePublicAsset("assets/tools/php.png"), name: "PHP" },
  { id: 14, image: resolvePublicAsset("assets/tools/laravel.png"), name: "Laravel" },
];

export const listProjects = PROJECTS.map((project) => ({
  id: project.id,
  image: resolvePublicAsset(project.image),
  name: project.title,
  description: project.description,
  tools: project.tools,
  webLink: project.webLink ?? "",
  codeLink: project.codeLink ?? "",
}));
