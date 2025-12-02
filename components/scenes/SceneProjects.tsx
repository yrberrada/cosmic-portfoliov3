// components/scenes/SceneProjects.tsx
"use client";

import { motion } from "framer-motion";
import { projects } from "../content/portfolioData";

const kindLabel: Record<string, string> = {
    fullstack: "Full-stack",
    backend: "Backend / Infra",
    ai: "AI & Interfaces",
    data: "Data & Systems",
    other: "Project",
};

export default function SceneProjects() {
    return (
        <motion.section
            className="relative min-h-screen overflow-y-auto text-slate-100"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
        >
            {/* Dark mode - minimal stars + matte gradient (NO shaders) */}
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950" />

            {/* Minimal stars */}
            <div className="absolute inset-0 opacity-30">
                {[...Array(50)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-[1px] h-[1px] bg-white rounded-full"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            opacity: Math.random() * 0.5 + 0.3,
                        }}
                    />
                ))}
            </div>

            <div className="relative z-10 px-6 py-16 md:py-20">
                <div className="max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className="mb-10"
                    >
                        <p className="text-xs uppercase tracking-[0.25em] text-slate-500 mb-3">
                            Projects · Real Ships
                        </p>
                        <h2 className="text-3xl md:text-4xl font-semibold text-slate-50">
                            Real constraints. <span className="text-emerald-300">Real experience.</span>
                        </h2>
                    </motion.div>

                    <div className="space-y-5">
                        {projects.map((p, idx) => (
                            <motion.article
                                key={p.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 + idx * 0.1, duration: 0.5 }}
                                whileHover={{ y: -4 }}
                                className="group border border-slate-800/60 rounded-2xl bg-slate-900/40 backdrop-blur-sm px-5 py-5 md:px-7 md:py-6 flex flex-col md:flex-row gap-5 hover:border-emerald-500/30 hover:bg-slate-900/60 hover:shadow-[0_0_30px_rgba(52,211,153,0.1)] transition-all cursor-pointer"
                            >
                                <div className="md:w-48 flex flex-col gap-2 text-xs text-slate-400 shrink-0">
                                    <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-slate-700/70 bg-slate-800/50 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-slate-300">
                                        {kindLabel[p.kind] ?? "Project"}
                                    </span>
                                    <span className="text-[11px] text-slate-500 mt-1">
                                        {p.year}
                                    </span>
                                    <div className="mt-2 flex flex-wrap gap-1.5">
                                        {p.tech.slice(0, 4).map((t) => (
                                            <span
                                                key={t}
                                                className="rounded-full bg-slate-800/70 px-2.5 py-1 text-[10px] text-slate-300 border border-slate-700/60"
                                            >
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex-1 min-w-0">
                                    <h3 className="text-lg md:text-xl font-semibold text-slate-50 flex flex-wrap items-center gap-3 mb-2 group-hover:text-emerald-300 transition-colors">
                                        {p.title}
                                        <div className="flex gap-2">
                                            {p.links?.github && (
                                                <a
                                                    href={p.links.github}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="text-[11px] font-normal text-cyan-300/90 hover:text-cyan-200 underline-offset-2 hover:underline transition"
                                                    onClick={(e) => e.stopPropagation()}
                                                >
                                                    GitHub →
                                                </a>
                                            )}
                                            {p.links?.live && (
                                                <a
                                                    href={p.links.live}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="text-[11px] font-normal text-emerald-300/90 hover:text-emerald-200 underline-offset-2 hover:underline transition"
                                                    onClick={(e) => e.stopPropagation()}
                                                >
                                                    Live →
                                                </a>
                                            )}
                                        </div>
                                    </h3>

                                    <p className="text-sm md:text-base text-slate-300 mb-3">
                                        {p.shortTagline}
                                    </p>

                                    <p className="text-xs md:text-sm text-slate-400 mb-4">
                                        {p.description}
                                    </p>

                                    <ul className="space-y-2 text-xs md:text-sm text-slate-400">
                                        {p.highlights.map((h) => (
                                            <li key={h} className="flex gap-2.5 items-start">
                                                <span className="mt-[6px] h-1 w-1 rounded-full bg-emerald-400/70 flex-shrink-0" />
                                                <span>{h}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.article>
                        ))}
                    </div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8, duration: 0.6 }}
                        className="mt-10 text-center text-[11px] uppercase tracking-[0.25em] text-slate-500/80"
                    >
                        scroll ↓ for contact
                    </motion.div>
                </div>
            </div>
        </motion.section>
    );
}