import {
  Bot,
  Brain,
  Code2,
  Compass,
  GraduationCap,
  Lightbulb,
  Megaphone,
  Rocket,
  Sparkles,
  UsersRound
} from "lucide-react";

export const siteUrl = "https://mrpathfinder.online";

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Speaking", href: "#speaking" },
  { label: "Insights", href: "#insights" },
  { label: "Contact", href: "#contact" }
];

export const socialLinks: Array<{
  label: string;
  href: string;
  icon: "github" | "linkedin" | "youtube" | "instagram" | "x" | "facebook" | "whatsapp";
}> = [];

export const pillars = [
  {
    title: "Build",
    icon: Code2,
    summary:
      "I turn real problems into practical digital products, from web platforms and mobile apps to automation systems and AI experiments."
  },
  {
    title: "Explore",
    icon: Brain,
    summary:
      "I study artificial intelligence, emerging technology, innovation and the way today's tools are changing tomorrow's opportunities."
  },
  {
    title: "Guide",
    icon: Compass,
    summary:
      "I help students and young people think earlier and more clearly about school, work, skills, purpose and life after graduation."
  }
];

export const focusAreas = [
  { label: "Software Engineering", icon: Code2 },
  { label: "Artificial Intelligence", icon: Bot },
  { label: "Student Development", icon: GraduationCap },
  { label: "Future Readiness", icon: Rocket }
];

export const projects = [
  {
    slug: "unique-college",
    name: "Unique College",
    category: "Featured Build",
    status: "Active / Production Development",
    tag: "Active",
    summary:
      "A full-stack school management system and digital platform for Unique College of Health Science and Technology.",
    details:
      "Designed as an institutional platform with authentication, role-based administration, student records and scalable school operations in mind.",
    technologies: ["React", "Node.js", "Express", "PostgreSQL", "Prisma", "JWT", "RBAC"]
  },
  {
    slug: "startrack",
    name: "StarTrack",
    category: "In Development",
    status: "In Development",
    tag: "In Development",
    summary:
      "A business management application for inventory tracking, seller monitoring, sales, returns, reports and offline synchronization.",
    details:
      "Built with Flutter for businesses that need better daily visibility without making their teams wrestle with complicated tools.",
    technologies: ["Flutter", "Dart", "Offline Sync", "Inventory", "Reports"]
  },
  {
    slug: "efata",
    name: "EFATA",
    category: "Featured Build",
    status: "Active Development",
    tag: "Active",
    summary:
      "A logistics technology project for commercial transportation, goods movement and contract logistics.",
    details:
      "The wider EFATA ecosystem includes a Flutter application and a public web platform covering truck, tipper, tanker and goods logistics.",
    technologies: ["Flutter", "React", "Logistics", "Transport", "Service Requests"]
  },
  {
    slug: "efata-website",
    name: "EFATA Website",
    category: "Featured Build",
    status: "Built / Active",
    tag: "Built",
    summary:
      "A public React/Vite website that helps customers understand EFATA Logistics services and make logistics requests.",
    details:
      "Built to make a logistics service easier to understand, trust and contact from the web.",
    technologies: ["React", "Vite", "Responsive UI", "Service Pages"]
  },
  {
    slug: "whatsapp-bible",
    name: "WhatsApp Bible",
    category: "Experiment",
    status: "Functional Project / Experimental Deployment",
    tag: "Experiment",
    summary:
      "A WhatsApp-based Bible assistant with verse lookup, group interaction, reminders, user profiles and admin capabilities.",
    details:
      "An applied messaging experiment using WhatsApp Web integration, scheduled reminders, SQLite storage and user statistics.",
    technologies: ["Node.js", "Express", "WhatsApp Web", "SQLite", "Reminders"]
  },
  {
    slug: "social-media-manager",
    name: "Social Media Manager",
    category: "In Development",
    status: "In Development",
    tag: "In Development",
    summary:
      "A social publishing and scheduling platform designed around workspaces, scheduling, publishing, billing and AI-assisted features.",
    details:
      "Currently planned around Flutter, NestJS, PostgreSQL, Prisma, Redis, BullMQ and cloud storage for reliable content operations.",
    technologies: ["Flutter", "NestJS", "PostgreSQL", "Prisma", "Redis", "BullMQ"]
  },
  {
    slug: "pathfinder-ai-trader",
    name: "Pathfinder AI Trader",
    category: "Research",
    status: "Research / Experimental Development",
    tag: "Research",
    summary:
      "A safety-first AI-assisted trading research and market-analysis project.",
    details:
      "Current work includes a read-only IQ Option traderoom market-data reader and research into intelligent trading analysis.",
    technologies: ["AI Research", "Market Data", "Read-only Tools", "Analysis"]
  },
  {
    slug: "the-winning-team",
    name: "The Winning Team",
    category: "Featured Build",
    status: "Built",
    tag: "Built",
    summary:
      "A mobile-first personalized flyer generator that lets users upload, position, zoom and download campaign or event flyers.",
    details:
      "Processing happens locally in the browser, keeping the experience fast and simple for end users.",
    technologies: ["Browser Canvas", "Mobile UI", "Image Upload", "Local Processing"]
  },
  {
    slug: "techiespathfinder",
    name: "TechiesPathFinder",
    category: "Learning Journey",
    status: "Earlier Initiative",
    tag: "Journey",
    summary:
      "An earlier technology initiative focused on helping students understand technology and prepare for opportunities.",
    details:
      "It remains part of the path that shaped MrPathFinder, but it does not define the full brand today.",
    technologies: ["Technology Education", "Students", "Opportunity"]
  }
];

export const speakingTopics = [
  "Artificial Intelligence and the changing world",
  "Preparing before graduation",
  "Building while in school",
  "Digital opportunity and student development",
  "Career preparation, mindset and communication",
  "Technology, entrepreneurship and purposeful learning"
];

export const insightThemes = [
  "AI and humans",
  "Future jobs",
  "Education beyond certificates",
  "Technology and opportunity",
  "Future of money",
  "Robotics and future cities"
];

export const journey = [
  "Curious about technology",
  "Learning software engineering",
  "Building practice projects",
  "Building real products",
  "Exploring AI",
  "Teaching and sharing",
  "Building MrPathFinder"
];

export const toolGroups = [
  {
    title: "Frontend",
    tools: ["React", "Next.js", "JavaScript", "TypeScript", "HTML", "CSS"]
  },
  {
    title: "Mobile",
    tools: ["Flutter", "Dart"]
  },
  {
    title: "Backend",
    tools: ["Node.js", "Express", "NestJS"]
  },
  {
    title: "Data",
    tools: ["PostgreSQL", "Prisma", "SQLite"]
  },
  {
    title: "Platforms",
    tools: ["Git", "GitHub", "Vercel", "Render", "Appwrite", "Firebase"]
  },
  {
    title: "Interests",
    tools: ["Artificial Intelligence", "Automation", "Product Development", "Software Architecture", "Emerging Technology"]
  }
];

export const drives = [
  { title: "Technology", icon: Sparkles, text: "Using software as a practical tool for solving visible problems." },
  { title: "Opportunity", icon: Lightbulb, text: "Helping people notice possibilities early enough to prepare for them." },
  { title: "Education", icon: GraduationCap, text: "Treating school as a foundation, not the whole destination." },
  { title: "Purpose", icon: UsersRound, text: "Building with people, usefulness and long-term growth in mind." },
  { title: "Voice", icon: Megaphone, text: "Turning ideas into conversations students can actually act on." }
];
