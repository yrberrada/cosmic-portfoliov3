// components/sections/ProjectsSection.tsx
"use client";

import { projects } from "../content/portfolioData";

const kindLabel: Record<string, string> = {
    fullstack: "Full-stack",
    backend: "Backend / Infra",
    ai: "AI & Interfaces",
    data: "Data & Systems",
    other: "Project",
};

export default function ProjectsSection() {
    return (
        <section className="relative max-w-5xl mx-auto">
            <div className="flex items-baseline justify-between gap-4 mb-6">
                <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-slate-400">
                        Selected Work
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-semibold text-slate-50 mt-2">
                        Things I’ve actually shipped.
                    </h2>
                </div>
            </div>

            <div className="space-y-4">
                {projects.map((p) => (
                    <article
                        key={p.id}
                        className="group border border-white/5 rounded-2xl bg-black/40 backdrop-blur-xl px-4 py-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row gap-4 hover:border-white/15 transition-colors"
                    >
                        <div className="sm:w-40 flex flex-col gap-1 text-xs text-slate-400 shrink-0">
              <span className="inline-flex w-fit items-center gap-1 rounded-full border border-slate-700/70 bg-black/40 px-2 py-0.5 text-[11px] uppercase tracking-[0.18em] text-slate-300">
                {kindLabel[p.kind] ?? "Project"}
              </span>
                            <span className="text-[11px] text-slate-500 mt-1">
                {p.year}
              </span>
                            <div className="mt-2 flex flex-wrap gap-1.5">
                                {p.tech.slice(0, 4).map((t) => (
                                    <span
                                        key={t}
                                        className="rounded-full bg-slate-900/70 px-2 py-0.5 text-[10px] text-slate-300 border border-slate-700/60"
                                    >
                    {t}
                  </span>
                                ))}
                            </div>
                        </div>

                        <div className="flex-1 min-w-0">
                            <h3 className="text-base sm:text-lg font-medium text-slate-50 flex flex-wrap items-center gap-2">
                                {p.title}
                                {p.links?.github && (
                                    <a
                                        href={p.links.github}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-[11px] font-normal text-sky-300/80 hover:text-sky-200 underline-offset-2 hover:underline"
                                    >
                                        GitHub
                                    </a>
                                )}
                                {p.links?.live && (
                                    <a
                                        href={p.links.live}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-[11px] font-normal text-emerald-300/80 hover:text-emerald-200 underline-offset-2 hover:underline"
                                    >
                                        Live
                                    </a>
                                )}
                            </h3>

                            <p className="text-sm text-slate-300 mt-1">
                                {p.shortTagline}
                            </p>

                            <p className="text-xs sm:text-sm text-slate-400 mt-2">
                                {p.description}
                            </p>

                            <ul className="mt-3 space-y-1.5 text-xs text-slate-400">
                                {p.highlights.map((h) => (
                                    <li key={h} className="flex gap-2 items-start">
                                        <span className="mt-[5px] h-[3px] w-[3px] rounded-full bg-slate-500 flex-shrink-0" />
                                        <span>{h}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
