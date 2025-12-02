// components/scenes/SceneIntro.tsx
"use client";

import { motion } from "framer-motion";

export default function SceneIntro({ onEnter }: { onEnter: () => void }) {
    return (
        <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="relative h-screen flex flex-col items-center justify-center px-6"
        >
            {/* Gradient background */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#050505] to-[#0A0A0A]" />

            <div className="relative z-10 max-w-2xl text-center">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    className="text-5xl md:text-7xl font-light mb-6 tracking-tight"
                    style={{ color: "#F2F2F2" }}
                >
                    Hi, I'm Yassine
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="text-base md:text-lg mb-12 leading-relaxed"
                    style={{ color: "#9AA4B3" }}
                >
                    I build systems, interfaces, and ideas that feel thoughtful and well-shaped.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.6 }}
                    className="flex flex-wrap items-center justify-center gap-4"
                >
                    <button
                        onClick={onEnter}
                        className="group relative overflow-hidden rounded-full px-8 py-3 text-sm font-medium transition-all hover:scale-105"
                        style={{
                            background: "linear-gradient(135deg, #7DF9FF 0%, #00C49A 100%)",
                            color: "#050505",
                        }}
                    >
                        <span className="relative z-10">Explore</span>
                        <div className="absolute inset-0 bg-white/20 opacity-0 transition-opacity group-hover:opacity-100" />
                    </button>

                    <button
                        onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" })}
                        className="rounded-full px-8 py-3 text-sm font-medium transition-all hover:scale-105"
                        style={{
                            border: "1px solid #7DF9FF40",
                            color: "#7DF9FF",
                            background: "transparent",
                        }}
                    >
                        Get in touch
                    </button>
                </motion.div>
            </div>
        </motion.section>
    );
}