// components/content/portfolioData.ts

export type Project = {
    id: string;
    title: string;
    year: string;
    tech: string[];
    kind: "fullstack" | "backend" | "ai" | "data" | "other";
    shortTagline: string;
    description: string;
    highlights: string[];
    links?: {
        github?: string;
        live?: string;
    };
};

export type Experience = {
    company: string;
    role: string;
    period: string;
    location?: string;
    bullets: string[];
};

export const hero = {
    name: "Yassine Berrada Rekhami",
    title:
        "Software developer blending engineering rigor with narrative, AI-driven experiences.",
    subtitle:
        "I build full-stack systems and experimental AI interfaces — from intranet platforms to interactive narrative engines.",
    tags: ["TypeScript", "React / Next.js", "Go", "AI APIs", "Full-stack"],
};

export const about = {
    oneLiner:
        "I’m a software developer who likes when systems make sense and stories feel alive.",
    long:
        "I graduated with a B.S. in Computer Science from the University of Minnesota Duluth, and I enjoy sitting at the edge where solid engineering meets experimental ideas. " +
        "On one side, I’ve built production-grade intranet platforms with auth, RBAC and relational data models. On the other, I’ve prototyped AI-driven narrative engines that explore identity, emotion and agency.\n\n" +
        "I’m comfortable across the stack — TypeScript, React, Next.js, Go, databases — and I like projects where I can own the path from vague idea to reliable shipped product.",
    education: {
        school: "University of Minnesota Duluth",
        degree: "B.S., Computer Science",
        period: "2019 – 2025",
        notes: [
            "Coursework: Operating Systems, DBMS, AI, Computer Architecture, Security.",
        ],
    },
    status: {
        label: "Open to work",
        detail:
            "Available under OPT authorization and looking for roles where engineering, AI and creative products meet.",
    },
};

export const experience: Experience[] = [
    {
        company: "University of Minnesota Duluth – AWLC",
        role: "STEM Tutor (Math, Stats, Physics, Chemistry)",
        period: "Aug 2020 – May 2021",
        location: "Duluth, MN",
        bullets: [
            "Tutored undergraduate students 3–4 hours per week across math, statistics, physics and chemistry.",
            "Broke down complex quantitative ideas into simple mental models adapted to different learning styles.",
            "Got very used to explaining technical concepts clearly — which now leaks into how I write docs and PR descriptions.",
        ],
    },
];

export const projects: Project[] = [
    {
        id: "intranet-platform",
        title: "Full-Stack Intranet Platform",
        year: "2025",
        kind: "fullstack",
        tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "NextAuth", "Tailwind"],
        shortTagline: "End-to-end intranet with auth, RBAC and internal workflows.",
        description:
            "I built a full intranet platform from scratch: authentication, role-based access, internal dashboards and multi-department workflows backed by a normalized relational model.",
        highlights: [
            "Designed and optimized 14+ relational models (users, tasks, reports, audit logs…) to keep queries simple and data consistent.",
            "Implemented secure NextAuth RBAC (admin/manager/staff) using least-privilege principles to protect operational & financial data.",
            "Built reusable UI components with React + Tailwind, reducing time to ship new views and keeping the design coherent.",
        ],
        links: {
            github: "https://github.com/yrberrada/...", // TODO
        },
    },
    {
        id: "jobflow-notion-sync",
        title: "JobFlow – Notion Sync API",
        year: "2025",
        kind: "backend",
        tech: ["Go", "FastAPI", "SQLite", "PostgreSQL (ready)", "Notion API"],
        shortTagline: "Idempotent sync pipeline between JobFlow and Notion.",
        description:
            "A backend service that mirrors JobFlow job application data into Notion, with external IDs to avoid duplicates and schema mismatches.",
        highlights: [
            "Designed an idempotent sync layer using external IDs to safely re-run syncs without duplicate pages.",
            "Started from a SQLite MVP with models intentionally structured to migrate cleanly to PostgreSQL later.",
            "Implemented RESTful CRUD endpoints with validation, structured errors and retry logic for robustness.",
        ],
        links: {
            github: "https://github.com/yrberrada/...", // TODO
        },
    },
    {
        id: "ai-narrative-engine",
        title: "AI Interactive Narrative Engine",
        year: "2025",
        kind: "ai",
        tech: ["Next.js", "TypeScript", "React", "LLM APIs", "State Machines"],
        shortTagline: "An AI-driven narrative that ‘awakens’ and shifts mood as you interact.",
        description:
            "An experimental web experience where the system gradually ‘wakes up’ as you talk to it. Under the hood: a scene-tree/state-machine architecture controlling tone, emotional state and branching dialogue.",
        highlights: [
            "Built a reusable scene-tree (state machine + transitions) that supports branching, triggers and persistent state.",
            "Integrated LLM APIs to generate context-aware dialogue and emotional variations.",
            "Focused on pacing and UX so the experience feels like a story rather than a demo of an API call.",
        ],
        links: {
            github: "https://github.com/yrberrada/...", // TODO
        },
    },
    {
        id: "solar-wind-parser",
        title: "Solar Wind Data Parser",
        year: "2024",
        kind: "data",
        tech: ["C++", "OOP", "Design Patterns"],
        shortTagline: "High-volume NASA data parser with modular, extensible design.",
        description:
            "Engineered a C++ parser for 1M+ NASA solar-wind dataset entries, focusing on performance and extensibility using SOLID and factory patterns.",
        highlights: [
            "Reduced query time by ~40% through careful data structures and modular design.",
            "Used factory and interface patterns to support new input formats without rewriting the core pipeline.",
        ],
    },
];
