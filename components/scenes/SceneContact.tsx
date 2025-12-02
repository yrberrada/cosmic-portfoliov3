// components/scenes/SceneContact.tsx
"use client";

import { motion } from "framer-motion";

export default function SceneContact() {
    return (
        <motion.section
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.5 }}
            className="relative h-screen flex items-center justify-center px-6"
        >
            {/* Navy → teal gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#0A1422] via-[#0C1A28] to-[#113344]" />

            {/* Gentle glow */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(125,249,255,0.1),transparent_60%)]" />

            <div className="relative z-10 max-w-2xl text-center">
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-xs uppercase tracking-[0.3em] mb-4"
                    style={{ color: "#7DF9FF" }}
                >
                    Contact
                </motion.p>

                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="text-4xl md:text-5xl font-light mb-6"
                    style={{ color: "#F2F2F2" }}
                >
                    Let's build something real
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="text-base mb-12 leading-relaxed"
                    style={{ color: "#9AA4B3" }}
                >
                    If this resonated, I'd be happy to talk.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="flex flex-wrap items-center justify-center gap-4"
                >
                    <a
                        href="mailto:your.email@example.com"
                        className="group relative overflow-hidden rounded-full px-8 py-3 text-sm font-medium transition-all hover:scale-105"
                        style={{
                            background: "linear-gradient(135deg, #7DF9FF 0%, #00C49A 100%)",
                            color: "#050505",
                        }}
                    >
                        <span className="relative z-10">Email</span>
                        <div className="absolute inset-0 bg-white/20 opacity-0 transition-opacity group-hover:opacity-100" />
                    </a>

                    <a
                        href="/Resume_SDE.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full px-8 py-3 text-sm font-medium transition-all hover:scale-105"
                        style={{
                            border: "1px solid #7DF9FF40",
                            color: "#7DF9FF",
                            background: "transparent",
                        }}
                    >
                        Resume
                    </a>

                    <a
                        href="https://github.com/yrberrada"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full px-8 py-3 text-sm font-medium transition-all hover:scale-105"
                        style={{
                            border: "1px solid #7DF9FF40",
                            color: "#7DF9FF",
                            background: "transparent",
                        }}
                    >
                        GitHub
                    </a>

                    <a
                        href="https://linkedin.com/in/yourprofile"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full px-8 py-3 text-sm font-medium transition-all hover:scale-105"
                        style={{
                            border: "1px solid #7DF9FF40",
                            color: "#7DF9FF",
                            background: "transparent",
                        }}
                    >
                        LinkedIn
                    </a>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                    className="mt-12 text-xs"
                    style={{ color: "#9AA4B3" }}
                >
                    Available under OPT authorization
                </motion.div>
            </div>
        </motion.section>
    );
}