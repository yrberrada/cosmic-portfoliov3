// components/scenes/SceneOrbit.tsx
import { motion } from "framer-motion";

export default function SceneOrbit() {
    return (
        <motion.section
            key="scene-1"
            className="h-screen w-full flex items-center justify-center"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
        >
            <div className="max-w-3xl px-6">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400 mb-3">
                    Scene 1 · Orbit
                </p>
                <h2 className="text-3xl md:text-4xl font-semibold mb-4">
                    Who I am
                </h2>
                <p className="text-slate-300 mb-4">
                    MSc AI @ CentraleSupélec and BSc CS @ University of Minnesota Duluth.
                    I prototype fast, iterate aggressively, and care about how things feel
                    as much as how they work.
                </p>
                <div className="flex flex-wrap gap-2">
                    {["AI & ML", "Optimization", "Interactive Web", "Rapid Prototyping", "Storytelling"].map(
                        (label) => (
                            <span
                                key={label}
                                className="px-3 py-1 rounded-full bg-slate-900/70 border border-slate-700 text-xs text-slate-200"
                            >
                {label}
              </span>
                        )
                    )}
                </div>
            </div>
        </motion.section>
    );
}
