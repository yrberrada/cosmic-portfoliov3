// components/sections/AboutSection.tsx
"use client";

import { about } from "../content/portfolioData";

export default function AboutSection() {
    return (
        <section className="relative max-w-3xl mx-auto text-sm sm:text-base leading-relaxed">
            <p className="text-xs uppercase tracking-[0.25em] text-slate-400 mb-4">
                About
            </p>

            <h2 className="text-2xl sm:text-3xl font-semibold text-slate-50 mb-4">
                {about.oneLiner}
            </h2>

            <p className="text-slate-300 whitespace-pre-line mb-6">
                {about.long}
            </p>

            <div className="grid gap-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] mt-4 border border-white/5 rounded-xl bg-black/40 backdrop-blur-xl p-4 sm:p-5">
                <div>
                    <h3 className="text-xs font-medium tracking-wide text-slate-400 mb-1">
                        Education
                    </h3>
                    <p className="text-sm text-slate-100">
                        {about.education.degree}
                    </p>
                    <p className="text-xs text-slate-400">
                        {about.education.school}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                        {about.education.period}
                    </p>
                    <ul className="mt-2 text-xs text-slate-400 list-disc list-inside space-y-0.5">
                        {about.education.notes.map((note) => (
                            <li key={note}>{note}</li>
                        ))}
                    </ul>
                </div>

                <div className="space-y-3">
                    <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/5 px-3 py-2">
                        <p className="text-xs font-medium text-emerald-300">
                            {about.status.label}
                        </p>
                        <p className="text-xs text-emerald-100/90 mt-1">
                            {about.status.detail}
                        </p>
                    </div>

                    <p className="text-xs text-slate-400">
                        I like projects where I can own the path from a fuzzy idea to a
                        reliable shipped product — especially when they mix{" "}
                        <span className="text-slate-100">engineering</span> with{" "}
                        <span className="text-slate-100">storytelling or UX experiments</span>.
                    </p>
                </div>
            </div>
        </section>
    );
}
