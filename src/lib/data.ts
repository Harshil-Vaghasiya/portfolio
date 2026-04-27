export type Skill = {
  group: string;
  items: string[];
};

export const skills: Skill[] = [
  {
    group: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "JavaScript (ES6+)",
      "TypeScript",
      "HTML5",
      "CSS3",
    ],
  },
  {
    group: "UI & Styling",
    items: [
      "Tailwind CSS",
      "Material UI",
      "Framer Motion",
      "GSAP",
      "Responsive Design",
    ],
  },
  {
    group: "Web3",
    items: ["Ethers.js", "Web3.js", "Wallet Integrations", "Smart Contract UI"],
  },
  {
    group: "Data & State",
    items: ["Redux", "Redux Toolkit", "GraphQL", "REST APIs", "React Query"],
  },
  {
    group: "Backend",
    items: ["Node.js", "Express.js", "Nest.js"],
  },
  {
    group: "Tools & Practices",
    items: [
      "Git",
      "Performance Optimization",
      "Component Architecture",
      "Agile",
    ],
  },
];

export type Experience = {
  role: string;
  company?: string;
  location?: string;
  period: string;
  bullets: string[];
};

export const experiences: Experience[] = [
  {
    role: "Senior Frontend Developer",
    company: "Metaborong Technologies",
    location: "Remote · Full-time",
    period: "Jun 2024 — Apr 2026",
    bullets: [
      "Led innovative UI design initiatives that boosted user engagement by 30%.",
      "Optimized web applications to reduce load times by 50% and improve user experience.",
      "Integrated APIs that improved data retrieval speed by 25%.",
      "Mentored 2 junior developers and improved team delivery speed by 50%.",
    ],
  },
  {
    role: "Frontend Web Developer",
    company: "0xytocin Labs",
    location: "Remote",
    period: "Sep 2022 — Apr 2024",
    bullets: [
      "Built Web3 dApps with smart-contract integration using Ethers.js, enabling secure transactions for 1k+ users per day.",
      "Implemented modern frontend frameworks and improved development speed by 40%.",
      "Collaborated with cross-functional teams to deliver projects ahead of schedule.",
      "Developed intuitive UI components that increased user satisfaction ratings.",
      "Maintained high coding standards, resulting in a 20% decrease in bugs.",
    ],
  },
  {
    role: "Junior MERN Stack Developer",
    company: "Topcodx Infotech",
    location: "Surat, Gujarat · On-site · Full-time",
    period: "Sep 2021 — Aug 2022",
    bullets: [
      "Developed dynamic web applications using MERN stack technologies.",
      "Enhanced user experience with responsive design and intuitive interfaces.",
      "Implemented RESTful APIs for seamless data integration and retrieval.",
      "Optimized application performance, reducing load times by 30%.",
      "Gained hands-on experience in version control with Git and GitHub.",
    ],
  },
];

export type Project = {
  title: string;
  tagline: string;
  description: string;
  tags: string[];
  href?: string;
  repo?: string;
  accent: "violet" | "cyan" | "amber" | "rose" | "emerald";
  highlight?: boolean;
  status: "live" | "private";
};

export const projects: Project[] = [
  {
    title: "DDAF",
    tagline: "Decentralised Digital Asset Fund",
    description:
      "High-performance marketing site for a hybrid fund trading digital assets and traditional securities. Built with Next.js SSG, Core Web Vitals optimisation and GSAP scroll-triggered animations, achieving a 95+ Lighthouse performance score.",
    tags: ["Next.js", "GSAP", "Tailwind CSS", "Performance"],
    href: "https://www.ddaf.io/",
    accent: "violet",
    highlight: true,
    status: "live",
  },
  {
    title: "MemeStakes",
    tagline: "Omni-chain meme-token liquid staking",
    description:
      "Full-featured Web3 staking platform that turns meme coins into yield-bearing assets with ~20% APR and gas-free cross-chain staking. Built real-time reward tracking, GraphQL on-chain data handling and Ethers.js wallet flows with sub-2s transaction feedback.",
    tags: ["Next.js", "React", "GraphQL", "Ethers.js", "Web3"],
    href: "https://memestakes-app-three.vercel.app/",
    accent: "cyan",
    highlight: true,
    status: "live",
  },
  {
    title: "Blackstone Legal",
    tagline: "Sydney-based commercial & dispute resolution firm",
    description:
      "Polished marketing site for an Australian law firm covering litigation, commercial advisory, private law and international business consulting. Structured the practice-area journey for lead conversion with WCAG 2.1 AA components, on-page SEO, JSON-LD structured data and XML sitemap.",
    tags: ["Next.js", "Tailwind CSS", "SEO", "Responsive"],
    href: "https://www.blackstonelegal.com.au/",
    accent: "amber",
    status: "live",
  },
  {
    title: "Blockxone",
    tagline: "End-to-end Web3, ERP, AI & cybersecurity partner",
    description:
      "Marketing site for an Australia-based technology consultancy delivering blockchain, smart contracts, DeFi, ERP, AI and BPO solutions. Built with a focus on clear service storytelling, animated sections and enterprise-grade polish.",
    tags: ["Next.js", "Tailwind CSS", "Framer Motion", "Enterprise"],
    href: "https://www.blockxone.io/",
    accent: "emerald",
    status: "live",
  },
  {
    title: "Ground Zero",
    tagline: "Bionic — experimental product site",
    description:
      "Concept product site with an emphasis on motion, typography and a bold identity. Implemented animated hero, section transitions and responsive layouts from the ground up.",
    tags: ["Next.js", "Framer Motion", "Tailwind CSS"],
    href: "https://bionic-ground-zero.vercel.app/",
    accent: "rose",
    status: "live",
  },
  {
    title: "Scooop.xyz",
    tagline: "Next-gen tech-startup acquisition marketplace",
    description:
      "Marketplace connecting founders with buyers for tech acquisitions — browse verified startups, filter by sector and revenue, and move from NDA to close inside one secure platform. Built the marketing site and listings UI.",
    tags: ["Next.js", "Tailwind CSS", "Framer Motion", "Marketplace"],
    href: "https://scoop-frontend-dusky.vercel.app/",
    accent: "violet",
    status: "live",
  },
];
