// components/scenes/SceneAbout.tsx
"use client";

import { motion } from "framer-motion";

export default function SceneAbout() {
    return (
        <motion.section
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.5 }}
            className="relative h-screen flex items-center justify-center px-6 overflow-y-auto"
        >
            {/* Dark navy gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#0C1117] to-[#111A26]" />

            <div className="relative z-10 w-full max-w-5xl py-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="mb-12"
                >
                    <p className="text-xs uppercase tracking-[0.3em] text-[#7DF9FF]/60 mb-3">
                        About
                    </p>
                    <h2 className="text-3xl md:text-4xl font-light" style={{ color: "#F2F2F2" }}>
                        Personal Core
                    </h2>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    {/* Left: Avatar/Visual */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="rounded-2xl border border-[#7DF9FF]/10 bg-[#0C1117]/60 backdrop-blur-xl p-8 flex items-center justify-center"
                        style={{ minHeight: "300px" }}
                    >
                        <div className="w-48 h-48 rounded-full bg-gradient-to-br from-[#7DF9FF]/20 to-[#00C49A]/20 flex items-center justify-center">
                            <div className="text-6xl font-light" style={{ color: "#7DF9FF" }}>
                                YB
                            </div>
                        </div>
                    </motion.div>

                    {/* Right: Text */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                        className="space-y-4 text-sm md:text-base leading-relaxed"
                        style={{ color: "#9AA4B3" }}
                    >
                        <p>
                            I'm a software engineer who graduated from the University of Minnesota Duluth
                            with a B.S. in Computer Science.
                        </p>
                        <p>
                            I like projects where I can take something from fuzzy idea to shipped product —
                            especially when they blend solid engineering with storytelling, AI, or experimental UX.
                        </p>
                        <p>
                            My stack lives in <span style={{ color: "#7DF9FF" }}>TypeScript/React, Python, Go, SQL</span> —
                            with strong comfort around data, APIs, and end-to-end product thinking.
                        </p>
                        <p className="text-xs italic" style={{ color: "#9AA4B3" }}>
                            Trilingual (English, French, Arabic) · US-based · Open to work under OPT
                        </p>
                    </motion.div>
                </div>

                {/* Three spotlight cards */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="grid md:grid-cols-3 gap-6"
                >
                    {[
                        { title: "Skills", items: ["Full-stack dev", "System design", "Data engineering", "AI integration"] },
                        { title: "Values", items: ["Clarity over complexity", "Ship fast, iterate", "Ownership end-to-end"] },
                        { title: "Approach", items: ["From prototype to production", "Clear communication", "Structured thinking"] },
                    ].map((card, i) => (
                        <div
                            key={card.title}
                            className="group rounded-2xl border border-[#7DF9FF]/10 bg-[#0C1117]/60 backdrop-blur-xl p-6 hover:border-[#7DF9FF]/30 transition-all"
                        >
                            <h3 className="text-sm font-medium uppercase tracking-wider mb-4" style={{ color: "#7DF9FF" }}>
                                {card.title}
                            </h3>
                            <ul className="space-y-2 text-xs" style={{ color: "#9AA4B3" }}>
                                {card.items.map((item) => (
                                    <li key={item} className="flex items-start gap-2">
                                        <span style={{ color: "#7DF9FF" }}>•</span>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </motion.div>
            </div>
        </motion.section>
    );
}