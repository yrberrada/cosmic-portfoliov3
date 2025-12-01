// components/scenes/SceneProjects.tsx
import { motion } from "framer-motion";

const PROJECTS = [
    {
        title: "Pfizer Territory Design",
        tags: ["Optimization", "Python", "Gurobi"],
        description:
            "MILP models to redesign sales territories, balancing distance and workload with multiple objectives.",
    },
    {
        title: "ICA Environmental Audio Separation",
        tags: ["Signal Processing", "ICA / IVA", "PyTorch"],
        description:
            "Separation of overlapping forest/marine soundscapes with STFT, ICA and AuxIVA variants.",
    },
    {
        title: "Teach Me Intelligence",
        tags: ["Next.js", "Interactive Story", "AI"],
        description:
            "An AI narrative experience where a childlike core grows into a more capable system.",
    },
];

export default function SceneProjects() {
    return (
        <motion.section
            key="scene-4"
            className="h-screen w-full flex items-center justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
        >
            <div className="max-w-5xl px-6">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400 mb-3">
                    Scene 4 · Constellations
                </p>
                <h2 className="text-3xl md:text-4xl font-semibold mb-6">
                    A few things I’ve actually built
                </h2>
                <div className="grid md:grid-cols-3 gap-5 text-sm">
                    {PROJECTS.map((p) => (
                        <div
                            key={p.title}
                            className="rounded-2xl border border-slate-700/80 bg-slate-900/40 p-4 hover:border-slate-300/80 hover:bg-slate-900/80 transition"
                        >
                            <h3 className="font-semibold mb-2">{p.title}</h3>
                            <p className="text-slate-300 mb-3">{p.description}</p>
                            <div className="flex flex-wrap gap-1.5">
                                {p.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="px-2 py-0.5 rounded-full bg-slate-800 text-[11px] text-slate-200"
                                    >
                    {tag}
                  </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </motion.section>
    );
}
