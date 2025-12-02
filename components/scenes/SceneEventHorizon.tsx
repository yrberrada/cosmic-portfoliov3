// components/scenes/SceneEventHorizon.tsx
"use client";

import { motion } from "framer-motion";

export default function SceneEventHorizon() {
    return (
        <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="relative h-screen flex items-center justify-center px-6"
        >
            {/* Dimensional white flash on enter */}
            <motion.div
                initial={{ opacity: 1 }}
                animate={{ opacity: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="absolute inset-0 bg-white z-[100] pointer-events-none"
            />

            {/* Dark overlay for text readability */}
            <div className="absolute inset-0 bg-black/40" />

            <div className="relative z-10 max-w-3xl text-center">
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                    className="text-xs uppercase tracking-[0.3em] mb-4"
                    style={{ color: "#D58A33" }}
                >
                    Event Horizon
                </motion.p>

                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7, duration: 0.5 }}
                    className="text-4xl md:text-6xl font-light mb-12"
                    style={{ color: "#F2F2F2", textShadow: "0 0 40px rgba(0,0,0,0.8)" }}
                >
                    Pressure becomes <span style={{ color: "#D58A33" }}>clarity</span>
                </motion.h2>

                {/* Three glass cards */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9, duration: 0.5 }}
                    className="grid md:grid-cols-3 gap-4 max-w-4xl mx-auto"
                >
                    {[
                        { title: "Complexity", text: "Dense problems compress into elegant solutions" },
                        { title: "Constraints", text: "Limits define the shape of what's possible" },
                        { title: "Focus", text: "The singularity is where I do my best work" },
                    ].map((card, i) => (
                        <motion.div
                            key={card.title}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1 + i * 0.1, duration: 0.4 }}
                            whileHover={{ y: -8, rotateX: 5 }}
                            className="group rounded-2xl border border-[#D58A33]/20 bg-black/60 backdrop-blur-xl p-6 hover:border-[#D58A33]/40 transition-all cursor-pointer"
                            style={{ transformStyle: "preserve-3d" }}
                        >
                            <h3 className="text-sm font-medium uppercase tracking-wider mb-3" style={{ color: "#D58A33" }}>
                                {card.title}
                            </h3>
                            <p className="text-xs leading-relaxed" style={{ color: "#9AA4B3" }}>
                                {card.text}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </motion.section>
    );
}