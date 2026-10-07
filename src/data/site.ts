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
  { label: "Home", targetId: "home" },
  { label: "About", targetId: "about" },
  { label: "Projects", targetId: "projects" },
  { label: "Speaking", targetId: "speaking" },
  { label: "Contact", targetId: "contact" }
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
      "I turn real problems into practical digital products, from web platforms and mobile apps to automation systems."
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
    slug: "spiritlifeekklesianetwork",
    name: "Spirit Life Ekklesia Network",
    category: "Ministry Platform",
    status: "Active / In Development",
    tag: "Active",
    summary:
      "A digital platform direction for Spirit Life Ekklesia Network, supporting ministry communication, visibility and online engagement.",
    details:
      "Planned around a clear public presence for the ministry, with room for programs, messages, updates, contact pathways and future digital tools.",
    technologies: ["Web Platform", "Responsive UI", "Content", "Community"],
    websiteUrl: "https://www.spiritlifeekklesianetwork.org/"
  },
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
    technologies: ["React", "Node.js", "Express", "PostgreSQL", "Prisma", "JWT", "RBAC"],
    websiteUrl: "https://uniquecollegekwali.vercel.app/"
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
    name: "EFATA App",
    category: "Mobile App",
    status: "App Under Development",
    tag: "Under Development",
    summary:
      "A Flutter logistics app under development for commercial transportation, goods movement and contract logistics.",
    details:
      "The app side of EFATA is being built to support truck, tipper, tanker and goods logistics workflows from a mobile experience.",
    technologies: ["Flutter", "Dart", "Logistics", "Transport", "Service Requests"]
  },
  {
    slug: "efata-projects",
    name: "EFATA Website",
    category: "React.js Website",
    status: "Website Built",
    tag: "Built",
    summary:
      "The already-built public website for EFATA Logistics, created with React.js to present services and help visitors make contact.",
    details:
      "This website makes EFATA Logistics easier to understand from the web, with service information, trust-building content and contact pathways.",
    technologies: ["React.js", "Vite", "Responsive UI", "Service Pages"],
    websiteUrl: "https://www.efata.io/"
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

export const drives = [
  { title: "Technology", icon: Sparkles, text: "Using software as a practical tool for solving visible problems." },
  { title: "Opportunity", icon: Lightbulb, text: "Helping people notice possibilities early enough to prepare for them." },
  { title: "Education", icon: GraduationCap, text: "Treating school as a foundation, not the whole destination." },
  { title: "Purpose", icon: UsersRound, text: "Building with people, usefulness and long-term growth in mind." },
  { title: "Voice", icon: Megaphone, text: "Turning ideas into conversations students can actually act on." }
];
