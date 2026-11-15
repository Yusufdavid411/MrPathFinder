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

export const siteUrl = "https://www.mrpathfinder.online";

export const navigation = [
  { label: "Home", targetId: "home" },
  { label: "About", targetId: "about" },
  { label: "Projects", targetId: "projects" },
  { label: "Resume", targetId: "resume" },
  { label: "Speaking", targetId: "speaking" },
  { label: "Contact", targetId: "contact" }
];

export const socialLinks: Array<{
  label: string;
  href: string;
  icon: "github" | "linkedin" | "youtube" | "instagram" | "x" | "facebook" | "whatsapp";
}> = [
  { label: "YouTube", href: "https://www.youtube.com/@mrpathfinder0", icon: "youtube" },
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61591806241963", icon: "facebook" },
  { label: "Instagram", href: "https://www.instagram.com/mr_davidyusuf", icon: "instagram" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/david-yusuf-b537623a4", icon: "linkedin" }
];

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

export const resume = {
  name: "David Yusuf",
  title: "Software Developer",
  location: "Lokoja, Nigeria",
  email: "yusufdavid411@gmail.com",
  phone: "08066380823",
  summary:
    "Software developer focused on building practical web and mobile products with clean interfaces, useful backend systems and real-world business workflows. Currently studying Mathematics at Federal University Lokoja while building products across education, logistics, ministry and business operations.",
  downloads: [
    {
      label: "PDF",
      href: "/resume/david-yusuf-software-developer-resume.pdf",
      type: "Best for applications and sharing"
    },
    {
      label: "DOCX",
      href: "/resume/david-yusuf-software-developer-resume.docx",
      type: "Editable Word format"
    },
    {
      label: "TXT",
      href: "/resume/david-yusuf-software-developer-resume.txt",
      type: "Plain text for portals"
    }
  ],
  experience: [
    {
      role: "Full Stack Developer",
      company: "Unique College of Health Science and Technology",
      period: "May 2026 - Present",
      summary:
        "Building a school management and public web platform for institutional operations, student records and digital visibility.",
      highlights: [
        "Developed responsive React interfaces for school-facing pages and administrative workflows.",
        "Worked on authentication, role-aware access patterns and structured data flows for school operations.",
        "Built with React, Node.js, Express, PostgreSQL, Prisma, JWT and RBAC concepts."
      ]
    },
    {
      role: "Mobile App Developer",
      company: "EFATA App",
      period: "2026 - Present",
      summary:
        "Developing a Flutter logistics application for truck, tipper, tanker and goods movement workflows.",
      highlights: [
        "Designed mobile-first logistics flows for service requests and transport coordination.",
        "Worked with Flutter and Dart to shape a practical cross-platform application experience.",
        "Structured the app direction around usability, transport categories and operational clarity."
      ]
    },
    {
      role: "Frontend Developer",
      company: "EFATA Website",
      period: "2026",
      summary:
        "Built the public EFATA Logistics website with React.js to present services and create contact pathways for customers.",
      highlights: [
        "Created responsive service pages for logistics categories and company information.",
        "Focused on clear layout, trust-building content and simple conversion paths.",
        "Built with React.js, Vite, responsive CSS and deployment-ready frontend practices."
      ]
    },
    {
      role: "Full Stack Developer",
      company: "Spirit Life Ekklesia Network",
      period: "2026 - Present",
      summary:
        "Working on digital products for ministry communication, member engagement and content management.",
      highlights: [
        "Built reusable frontend components for public-facing ministry pages and content sections.",
        "Worked on dashboard and content-management ideas for sermons, events, programs and updates.",
        "Applied React, Laravel, Flutter, API design and admin workflow thinking across the ecosystem."
      ]
    },
    {
      role: "Software Developer",
      company: "StarTrack",
      period: "2026 - Present",
      summary:
        "Developing a business management application for inventory tracking, seller monitoring, sales, returns and reports.",
      highlights: [
        "Designed product flows for inventory, seller activity, reports and return management.",
        "Planned offline-aware business workflows for teams that need reliable day-to-day visibility.",
        "Built around Flutter, Dart, structured data and practical reporting requirements."
      ]
    }
  ],
  skills: [
    {
      group: "Frontend",
      items: ["React", "Next.js", "JavaScript", "TypeScript", "Vite", "HTML", "CSS", "Tailwind CSS", "Sass", "Responsive UI"]
    },
    {
      group: "Mobile",
      items: ["Flutter", "Dart", "Cross-platform apps", "Mobile UI", "Offline-aware workflows"]
    },
    {
      group: "Backend",
      items: ["Node.js", "Express", "NestJS", "Laravel", "REST APIs", "Authentication", "JWT", "RBAC"]
    },
    {
      group: "Data",
      items: ["PostgreSQL", "Prisma", "SQLite", "Data modeling", "Reports"]
    },
    {
      group: "Tools and Platforms",
      items: ["Git", "GitHub", "Vercel", "Render", "Firebase", "Appwrite", "Deployment workflows"]
    },
    {
      group: "Product Engineering",
      items: ["UI/UX implementation", "Admin dashboards", "School systems", "Logistics systems", "Business tools", "AI-assisted development"]
    }
  ],
  education: [
    {
      program: "BSc Mathematics",
      institution: "Federal University Lokoja",
      period: "2024 - Present"
    },
    {
      program: "Software Engineering Program",
      institution: "ALX Software Engineering",
      period: "2023 - Present"
    }
  ],
  featuredProjects: [
    "Unique College school management platform",
    "EFATA Flutter logistics app",
    "EFATA React.js website",
    "Spirit Life Ekklesia Network web and app ecosystem",
    "StarTrack inventory and business management app"
  ]
};

export const speakingTopics = [
  "Artificial Intelligence and the changing world",
  "Preparing before graduation",
  "Building while in school",
  "Digital opportunity and student development",
  "Career preparation, mindset and communication",
  "Technology, entrepreneurship and purposeful learning"
];

export const speakingPhotos = [
  {
    src: "/images/teaching-session-01.jpg",
    alt: "Students learning web development with laptops during a practical class",
    caption: "Hands-on web development class"
  },
  {
    src: "/images/teaching-session-02.jpg",
    alt: "David Yusuf guiding students during a practical technology session",
    caption: "Teaching practical digital skills"
  },
  {
    src: "/images/teaching-session-03.jpg",
    alt: "David Yusuf explaining a coding concept to students in a training room",
    caption: "Explaining code and product thinking"
  },
  {
    src: "/images/teaching-session-04.jpg",
    alt: "Students working together on a laptop during a technology workshop",
    caption: "Supporting learners one-on-one"
  },
  {
    src: "/images/teaching-session-05.jpg",
    alt: "Students practicing with laptops during a training session",
    caption: "Students practicing what they learn"
  }
];

export const drives = [
  { title: "Technology", icon: Sparkles, text: "Using software as a practical tool for solving visible problems." },
  { title: "Opportunity", icon: Lightbulb, text: "Helping people notice possibilities early enough to prepare for them." },
  { title: "Education", icon: GraduationCap, text: "Treating school as a foundation, not the whole destination." },
  { title: "Purpose", icon: UsersRound, text: "Building with people, usefulness and long-term growth in mind." },
  { title: "Voice", icon: Megaphone, text: "Turning ideas into conversations students can actually act on." }
];
