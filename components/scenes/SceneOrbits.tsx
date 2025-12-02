// components/scenes/SceneOrbits.tsx
"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const orbits = [
    {
        title: "Architecture",
        description: "How I design features, organize complexity, and build systems that behave predictably.",
        icon: "⚡",
    },
    {
        title: "Constraints",
        description: "Every project has limits. I find the invariants and work within them to ship reliably.",
        icon: "🎯",
    },
    {
        title: "Iteration",
        description: "Fast feedback loops. Build, test, learn, refine. Prototypes become production.",
        icon: "🔄",
    },
];

export default function SceneOrbits() {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <motion.section
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.5 }}
            className="relative h-screen flex items-center justify-center px-6"
        >
            {/* Light cosmic gradient - blob at 10% opacity renders behind this */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/95 via-[#0C1117]/90 to-[#0A0A0A]/95" />

            <div className="relative z-10 w-full max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-center mb-12"
                >
                    <p className="text-xs uppercase tracking-[0.3em] text-[#00C49A]/60 mb-3">
                        Orbits
                    </p>
                    <h2 className="text-3xl md:text-4xl font-light" style={{ color: "#F2F2F2" }}>
                        Systems & Thinking
                    </h2>
                </motion.div>

                {/* Carousel */}
                <div className="relative">
                    <div className="overflow-hidden">
                        <motion.div
                            animate={{ x: `-${activeIndex * 100}%` }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            className="flex"
                        >
                            {orbits.map((orbit, i) => (
                                <div
                                    key={orbit.title}
                                    className="min-w-full px-4"
                                >
                                    <div className="rounded-3xl border border-[#7DF9FF]/10 bg-[#0C1117]/60 backdrop-blur-xl p-8 md:p-12">
                                        <div className="text-5xl mb-6">{orbit.icon}</div>
                                        <h3 className="text-2xl md:text-3xl font-light mb-4" style={{ color: "#7DF9FF" }}>
                                            {orbit.title}
                                        </h3>
                                        <p className="text-base md:text-lg leading-relaxed" style={{ color: "#9AA4B3" }}>
                                            {orbit.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    </div>

                    {/* Dot navigation */}
                    <div className="flex items-center justify-center gap-2 mt-8">
                        {orbits.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setActiveIndex(i)}
                                className="group relative w-2 h-2 rounded-full transition-all"
                                style={{
                                    background: i === activeIndex ? "#7DF9FF" : "#9AA4B3",
                                    opacity: i === activeIndex ? 1 : 0.3,
                                }}
                            >
                                {i === activeIndex && (
                                    <span className="absolute inset-0 rounded-full bg-[#7DF9FF] animate-ping" />
                                )}
                            </button>
                        ))}
                    </div>

                    {/* Navigation arrows */}
                    <button
                        onClick={() => setActiveIndex(Math.max(0, activeIndex - 1))}
                        disabled={activeIndex === 0}
                        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-10 h-10 rounded-full border border-[#7DF9FF]/20 bg-[#0C1117]/80 backdrop-blur-sm flex items-center justify-center disabled:opacity-30 transition-all hover:border-[#7DF9FF]/50"
                        style={{ color: "#7DF9FF" }}
                    >
                        ←
                    </button>
                    <button
                        onClick={() => setActiveIndex(Math.min(orbits.length - 1, activeIndex + 1))}
                        disabled={activeIndex === orbits.length - 1}
                        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-10 h-10 rounded-full border border-[#7DF9FF]/20 bg-[#0C1117]/80 backdrop-blur-sm flex items-center justify-center disabled:opacity-30 transition-all hover:border-[#7DF9FF]/50"
                        style={{ color: "#7DF9FF" }}
                    >
                        →
                    </button>
                </div>
            </div>
        </motion.section>
    );
}