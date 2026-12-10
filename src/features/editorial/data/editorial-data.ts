export interface EditorialNavLink {
  id: number;
  name: string;
  href: string;
}

export interface EditorialClientReview {
  id: number;
  name: string;
  position: string;
  img: string;
  review: string;
}

export interface EditorialProjectTag {
  id: number;
  name: string;
  path: string;
}

export interface EditorialProject {
  title: string;
  desc: string;
  subdesc: string;
  href: string;
  texture: string;
  logo: string;
  logoClassName: string;
  spotlight: string;
  tags: readonly EditorialProjectTag[];
}

export type DeveloperAnimationName = "idle" | "victory" | "clapping" | "salute";

export interface EditorialWorkExperience {
  id: number;
  name: string;
  pos: string;
  duration: string;
  title: string;
  icon: string;
  animation: DeveloperAnimationName;
  borderDurationMs: number;
}

export interface EditorialApproachPhase {
  id: number;
  order: string;
  title: string;
  description: string;
  animationSpeed: number;
  dotSize: number;
  backdropClassName: string;
  colors: readonly (readonly [number, number, number])[];
}

export interface EditorialFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface EditorialHeroSizes {
  deskScale: number;
  deskPosition: [number, number, number];
  cubePosition: [number, number, number];
  reactLogoPosition: [number, number, number];
  ringPosition: [number, number, number];
  targetPosition: [number, number, number];
}

export const EDITORIAL_NAV_LINKS: readonly EditorialNavLink[] = [
  { id: 1, name: "Home", href: "#home" },
  { id: 2, name: "About", href: "#about" },
  { id: 3, name: "Work", href: "#work" },
  { id: 4, name: "Contact", href: "/contact" },
];

export const EDITORIAL_CLIENT_REVIEWS: readonly EditorialClientReview[] = [
  {
    id: 1,
    name: "Emily Johnson",
    position: "Marketing Director at GreenLeaf",
    img: "/editorial/assets/review1.png",
    review:
      "Working with Adrian was a fantastic experience. He transformed our outdated website into a modern, user-friendly platform. His attention to detail and commitment to quality are unmatched. Highly recommend him for any web dev projects.",
  },
  {
    id: 2,
    name: "Mark Rogers",
    position: "Founder of TechGear Shop",
    img: "/editorial/assets/review2.png",
    review:
      "Adrian's expertise in web development is truly impressive. He delivered a robust and scalable solution for our e-commerce site, and our online sales have significantly increased since the launch. He's a true professional! Fantastic work.",
  },
  {
    id: 3,
    name: "John Dohsas",
    position: "Project Manager at UrbanTech",
    img: "/editorial/assets/review3.png",
    review:
      "I can't say enough good things about Adrian. He was able to take our complex project requirements and turn them into a seamless, functional website. His problem-solving abilities are outstanding.",
  },
  {
    id: 4,
    name: "Ether Smith",
    position: "CEO of BrightStar Enterprises",
    img: "/editorial/assets/review4.png",
    review:
      "Adrian was a pleasure to work with. He understood our requirements perfectly and delivered a website that exceeded our expectations. His skills in both frontend backend dev are top-notch.",
  },
  {
    id: 5,
    name: "Daniel Brooks",
    position: "VP of Product at NovaStack",
    img: "/editorial/assets/review1.png",
    review:
      "Rarely do you find an engineer with both architectural rigor and genuine design taste. Every sprint shipped on schedule with clean TypeScript, fluid motion, and zero regressions.",
  },
  {
    id: 6,
    name: "Sophia Lin",
    position: "Co-Founder at PulseLabs",
    img: "/editorial/assets/review2.png",
    review:
      "From complex 3D product showcases to sub-second Next.js performance, the execution was effortless. Async communication across time zones was crystal clear from day one.",
  },
];

const DEFAULT_PROJECT_TAGS: readonly EditorialProjectTag[] = [
  { id: 1, name: "React.js", path: "/editorial/assets/react.svg" },
  { id: 2, name: "TailwindCSS", path: "/editorial/assets/tailwindcss.png" },
  { id: 3, name: "TypeScript", path: "/editorial/assets/typescript.png" },
  { id: 4, name: "Framer Motion", path: "/editorial/assets/framer.png" },
];

export const EDITORIAL_PROJECTS: readonly EditorialProject[] = [
  {
    title: "Podcastr - AI Podcast Platform",
    desc: "Podcastr is a revolutionary Software-as-a-Service platform that transforms the way podcasts are created. With advanced AI-powered features like text-to-multiple-voices functionality, it allows creators to generate diverse voiceovers from a single text input.",
    subdesc:
      "Built as a unique Software-as-a-Service app with Next.js 14, Tailwind CSS, TypeScript, Framer Motion and Convex, Podcastr is designed for optimal performance and scalability.",
    href: "https://www.youtube.com/watch?v=zfAb95tJvZQ",
    texture: "/editorial/textures/project/project1.mp4",
    logo: "/editorial/assets/project-logo1.png",
    logoClassName: "editorial-logo-1",
    spotlight: "/editorial/assets/spotlight1.png",
    tags: DEFAULT_PROJECT_TAGS,
  },
  {
    title: "LiveDoc - Real-Time Google Docs Clone",
    desc: "LiveDoc is a powerful collaborative app that elevates the capabilities of real-time document editing. As an enhanced version of Google Docs, It supports millions of collaborators simultaneously, ensuring that every change is captured instantly and accurately.",
    subdesc:
      "With LiveDoc, users can experience the future of collaboration, where multiple contributors work together in real time without any lag, by using Next.js and Liveblocks newest features.",
    href: "https://www.youtube.com/watch?v=y5vE8y_f_OM",
    texture: "/editorial/textures/project/project2.mp4",
    logo: "/editorial/assets/project-logo2.png",
    logoClassName: "editorial-logo-2",
    spotlight: "/editorial/assets/spotlight2.png",
    tags: DEFAULT_PROJECT_TAGS,
  },
  {
    title: "CarePulse - Health Management System",
    desc: "An innovative healthcare platform designed to streamline essential medical processes. It simplifies patient registration, appointment scheduling, and medical record management, providing a seamless experience for both healthcare providers and patients.",
    subdesc:
      "With a focus on efficiency, CarePulse integrates complex forms and SMS notifications, by using Next.js, Appwrite, Twilio and Sentry that enhance operational workflows.",
    href: "https://www.youtube.com/watch?v=lEflo_sc82g",
    texture: "/editorial/textures/project/project3.mp4",
    logo: "/editorial/assets/project-logo3.png",
    logoClassName: "editorial-logo-3",
    spotlight: "/editorial/assets/spotlight3.png",
    tags: DEFAULT_PROJECT_TAGS,
  },
  {
    title: "Horizon - Online Banking Platform",
    desc: "Horizon is a comprehensive online banking platform that offers users a centralized finance management dashboard. It allows users to connect multiple bank accounts, monitor real-time transactions, and seamlessly transfer money to other users.",
    subdesc:
      "Built with Next.js 14, Appwrite, Dwolla and Plaid, Horizon ensures a smooth and secure banking experience, tailored to meet the needs of modern consumers.",
    href: "https://www.youtube.com/watch?v=PuOVqP_cjkE",
    texture: "/editorial/textures/project/project4.mp4",
    logo: "/editorial/assets/project-logo4.png",
    logoClassName: "editorial-logo-4",
    spotlight: "/editorial/assets/spotlight4.png",
    tags: DEFAULT_PROJECT_TAGS,
  },
  {
    title: "Imaginify - AI Photo Manipulation App",
    desc: "Imaginify is a groundbreaking Software-as-a-Service application that empowers users to create stunning photo manipulations using AI technology. With features like AI-driven image editing, a payments system, and a credits-based model.",
    subdesc:
      "Built with Next.js 14, Cloudinary AI, Clerk, and Stripe, Imaginify combines cutting-edge technology with a user-centric approach. It can be turned into a side income or even a full-fledged business.",
    href: "https://www.youtube.com/watch?v=Ahwoks_dawU",
    texture: "/editorial/textures/project/project5.mp4",
    logo: "/editorial/assets/project-logo5.png",
    logoClassName: "editorial-logo-5",
    spotlight: "/editorial/assets/spotlight5.png",
    tags: DEFAULT_PROJECT_TAGS,
  },
];

export function calculateEditorialHeroSizes(
  isSmall: boolean,
  isMobile: boolean,
  isTablet: boolean
): EditorialHeroSizes {
  return {
    deskScale: isSmall ? 0.05 : isMobile ? 0.06 : 0.065,
    deskPosition: isMobile ? [0.5, -4.5, 0] : [0.25, -5.5, 0],
    cubePosition: isSmall
      ? [4, -5, 0]
      : isMobile
        ? [5, -5, 0]
        : isTablet
          ? [5, -5, 0]
          : [9, -5.5, 0],
    reactLogoPosition: isSmall
      ? [3, 4, 0]
      : isMobile
        ? [5, 4, 0]
        : isTablet
          ? [5, 4, 0]
          : [12, 3, 0],
    ringPosition: isSmall
      ? [-5, 7, 0]
      : isMobile
        ? [-10, 10, 0]
        : isTablet
          ? [-12, 10, 0]
          : [-24, 10, 0],
    targetPosition: isSmall
      ? [-5, -10, -10]
      : isMobile
        ? [-9, -10, -10]
        : isTablet
          ? [-11, -7, -10]
          : [-13, -13, -10],
  };
}

export const EDITORIAL_WORK_EXPERIENCES: readonly EditorialWorkExperience[] = [
  {
    id: 1,
    name: "Freelance Developer",
    pos: "Full-Stack & Frontend Engineer",
    duration: "2023 - Present",
    title:
      "Partnered with founders and teams to architect, design, and ship end-to-end Next.js web applications, interactive 3D interfaces, and AI-powered products.",
    icon: "/editorial/assets/exp-freelance.svg",
    animation: "clapping",
    borderDurationMs: 12000,
  },
  {
    id: 2,
    name: "Lead Frontend Developer",
    pos: "Frontend Architecture & UI Systems",
    duration: "2024 - Present",
    title:
      "Led frontend engineering, design-system tokenization, and performance optimization across modern React, TypeScript, and full-stack cloud platforms.",
    icon: "/editorial/assets/exp-lead.svg",
    animation: "victory",
    borderDurationMs: 16000,
  },
];

export const EDITORIAL_APPROACH_PHASES: readonly EditorialApproachPhase[] = [
  {
    id: 1,
    order: "Phase 1",
    title: "Planning & Strategy",
    description:
      "We collaborate to map out product goals, target audience, and core architecture—defining information hierarchy, interactions, and technical requirements up front.",
    animationSpeed: 4.5,
    dotSize: 2.6,
    backdropClassName: "editorial-approach-phase-1",
    colors: [
      [48, 209, 88],
      [110, 231, 183],
    ],
  },
  {
    id: 2,
    order: "Phase 2",
    title: "Development & Progress Update",
    description:
      "Once the architecture is locked, I dive into engineering—shipping clean, modular builds from initial components to interactive motion with transparent milestone updates.",
    animationSpeed: 3.2,
    dotSize: 2.2,
    backdropClassName: "editorial-approach-phase-2",
    colors: [
      [213, 216, 234],
      [100, 210, 255],
    ],
  },
  {
    id: 3,
    order: "Phase 3",
    title: "Development & Launch",
    description:
      "Every detail is stress-tested for accessibility, SEO, and 95+ Core Web Vitals before production deployment—turning the approved blueprint into a fast, live product.",
    animationSpeed: 3.4,
    dotSize: 2.5,
    backdropClassName: "editorial-approach-phase-3",
    colors: [
      [10, 132, 255],
      [125, 211, 252],
    ],
  },
];

export const EDITORIAL_FAQS: readonly EditorialFaqItem[] = [
  {
    id: "faq-1",
    question: "What types of projects and roles do you take on?",
    answer:
      "I focus on senior frontend architecture, full-stack Next.js & TypeScript web applications, interactive 3D/motion product experiences, and AI-assisted SaaS workflows—working with startups, agencies, and product teams globally.",
  },
  {
    id: "faq-2",
    question:
      "How do you handle communication across international time zones?",
    answer:
      "Based in Pakistan (UTC+5), I maintain reliable daily overlap with UK, EU, and US East Coast teams, paired with structured async Loom/written progress updates so milestones stay transparent and unblocked.",
  },
  {
    id: "faq-3",
    question: "What does your typical build process and timeline look like?",
    answer:
      "Every engagement follows three clear phases: architecture & design-token alignment, iterative feature sprints with live preview deployments, and a final QA, SEO/AIO, and 95+ Core Web Vitals performance pass before launch.",
  },
  {
    id: "faq-4",
    question: "Can you work with existing Figma designs and backend stacks?",
    answer:
      "Yes. I regularly translate Figma design systems into pixel-faithful Tailwind CSS v4 component libraries and integrate seamlessly with Supabase, PostgreSQL, REST/GraphQL APIs, Vercel AI SDK, and cloud media pipelines.",
  },
  {
    id: "faq-5",
    question: "How do we get started on a project or interview?",
    answer:
      "Reach out through the Contact page with a brief overview of your product, timeline, or role. I typically respond within 24 hours to schedule a quick discovery call and outline concrete next steps.",
  },
];
