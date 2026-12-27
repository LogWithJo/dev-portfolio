export const portfolioData = {
  name: "Youssef Ashraf",
  handle: "LogWithJo",
  phone: "01277731886",
  email: "logwithjo@gmail.com",
  resumeUrl:
    "https://drive.google.com/file/d/1m8KoDs73HyhsYksOXfl1fZme96QeXRGG/view",
  about:
    "I’m Youssef, a full-stack developer based in Cairo. I spend most of my time building production web apps with React, TypeScript, and Supabase—trying to keep the architecture clean and the UX fast. Outside of shipping projects, I solve daily algorithmic challenges on Codewars to keep my problem-solving sharp, and I live inside Ubuntu Linux tweaking my workflow to stay organized.",
  location: "Cairo, Egypt",
  socials: {
    github: "https://github.com/LogWithJo",
    linkedin: "https://www.linkedin.com/in/logwithjo/",
    codewars: "https://www.codewars.com/users/Youssef2211",
  },
  projects: [
    {
      title: "LandIt — Job Application Tracker",
      summary:
        "Full-stack job search and offer-comparison MVP featuring OAuth authentication, AI-powered JSON extraction for CVs and job descriptions, and secure data isolation.",
      tech: [
        "React 19",
        "TypeScript",
        "Supabase",
        "PostgreSQL (RLS)",
        "Tailwind CSS",
        "shadcn/ui",
        "TanStack Query",
      ],
      liveUrl: "https://land-it-weld.vercel.app",
      githubUrl: "https://github.com/LogWithJo/LandIt",
      image: "/landit.png",
    },
    {
      title: "Renue — Subscription Manager",
      summary:
        "Recurring subscription tracker built on Feature-Sliced Design (FSD) supporting dual currencies (EGP & USD), custom monthly reset days, and spend analytics.",
      tech: ["React", "TypeScript", "FSD", "Supabase", "Tailwind CSS", "Zod"],
      liveUrl: "https://renue.vercel.app",
      githubUrl: "https://github.com/LogWithJo/Renues",
      image: "/renue.png",
    },
    {
      title: "vite-tanstack-fsd-template",
      summary:
        "Production-ready starter template structured with Feature-Sliced Design, bilingual i18n (Arabic/English), and pre-configured Supabase Auth.",
      tech: [
        "Vite",
        "TypeScript",
        "TanStack Router",
        "TanStack Query",
        "i18n",
        "shadcn/ui",
      ],
      // liveUrl: "#",
      githubUrl: "https://github.com/LogWithJo/vite-tanstack-fsd-template",
    },
  ],
  skills: [
    {
      title: "Frontend",
      skills: [
        "React",
        "TypeScript",
        "Vite",
        "Tailwind CSS",
        "shadcn/ui",
        "TanStack Router",
        "TanStack Query",
        "Zod",
      ],
    },
    {
      title: "Backend & Database",
      skills: [
        "Supabase",
        "PostgreSQL",
        "Row Level Security (RLS)",
        "Node.js",
        "Express",
        "Prisma",
        "REST APIs",
      ],
    },
    {
      title: "Architecture & Tools",
      skills: [
        "Feature-Sliced Design (FSD)",
        "Git & GitHub",
        "Linux (Ubuntu)",
        "AI-Assisted Workflows",
      ],
    },
  ],
} as const;
