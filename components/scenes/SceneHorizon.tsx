// components/scenes/SceneHorizon.tsx
import { motion } from "framer-motion";

export default function SceneHorizon() {
    return (
        <motion.section
            key="scene-2"
            className="h-screen w-full flex items-center justify-center"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
        >
            <div className="max-w-3xl px-6">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400 mb-3">
                    Scene 2 · Event Horizon
                </p>
                <h2 className="text-3xl md:text-4xl font-semibold mb-4">
                    How I fell into AI
                </h2>
                <ul className="space-y-2 text-slate-300">
                    <li>
                        <span className="font-semibold">2019–2025:</span> BSc in Computer
                        Science & Mathematics — OS, DBMS, security, AI, plus a lot of
                        project work.
                    </li>
                    <li>
                        <span className="font-semibold">2024–…:</span> MSc in Artificial
                        Intelligence @ CentraleSupélec — deep learning, optimization, big
                        data, group projects.
                    </li>
                    <li>
                        <span className="font-semibold">Side projects & hacks:</span> Pfizer
                        territory optimization, ICA audio separation, AI narratives,
                        Minecraft AI NPC, this portfolio…
                    </li>
                </ul>
            </div>
        </motion.section>
    );
}
