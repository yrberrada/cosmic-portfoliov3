// components/scenes/SceneCore.tsx
import { motion } from "framer-motion";

export default function SceneCore() {
    return (
        <motion.section
            key="scene-3"
            className="h-screen w-full flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
        >
            <div className="max-w-4xl px-6">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400 mb-3">
                    Scene 3 · Quantum Core
                </p>
                <h2 className="text-3xl md:text-4xl font-semibold mb-4">
                    What I actually work with
                </h2>
                <div className="grid md:grid-cols-3 gap-5 text-sm text-slate-200">
                    <div className="rounded-2xl border border-slate-700/80 bg-slate-900/40 p-4">
                        <p className="text-xs uppercase tracking-[0.2em] text-slate-400 mb-2">
                            Core Tech
                        </p>
                        <ul className="space-y-1">
                            <li>Python, TypeScript, SQL</li>
                            <li>React / Next.js</li>
                            <li>Git, GitHub workflows</li>
                        </ul>
                    </div>
                    <div className="rounded-2xl border border-slate-700/80 bg-slate-900/40 p-4">
                        <p className="text-xs uppercase tracking-[0.2em] text-slate-400 mb-2">
                            AI & Optimization
                        </p>
                        <ul className="space-y-1">
                            <li>ML / DL with PyTorch</li>
                            <li>ICA / IVA, signal processing</li>
                            <li>Gurobi, MILP models</li>
                        </ul>
                    </div>
                    <div className="rounded-2xl border border-slate-700/80 bg-slate-900/40 p-4">
                        <p className="text-xs uppercase tracking-[0.2em] text-slate-400 mb-2">
                            Meta Skills
                        </p>
                        <ul className="space-y-1">
                            <li>Rapid prototyping</li>
                            <li>UX-aware engineering</li>
                            <li>Storytelling & presentations</li>
                        </ul>
                    </div>
                </div>
            </div>
        </motion.section>
    );
}
