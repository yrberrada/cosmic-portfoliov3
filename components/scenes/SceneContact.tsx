// components/scenes/SceneContact.tsx
import { motion } from "framer-motion";

export default function SceneContact() {
    return (
        <motion.section
            key="scene-5"
            className="h-screen w-full flex items-center justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
        >
            <div className="max-w-xl px-6 text-center">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400 mb-3">
                    Scene 5 · Signal
                </p>
                <h2 className="text-3xl md:text-4xl font-semibold mb-4">
                    Let’s build something weird and useful
                </h2>
                <p className="text-slate-300 mb-6">
                    If you&apos;re working on AI tools, optimization problems, or
                    interactive experiences and need someone who ships fast and cares about
                    craft, I&apos;d love to talk.
                </p>
                <div className="flex flex-wrap justify-center gap-4 text-sm">
                    <a
                        href="mailto:your.email@example.com"
                        className="px-5 py-2.5 rounded-full bg-slate-100 text-black font-medium hover:bg-white transition"
                    >
                        Email me
                    </a>
                    <a
                        href="https://www.linkedin.com"
                        target="_blank"
                        rel="noreferrer"
                        className="px-5 py-2.5 rounded-full border border-slate-500 font-medium hover:border-slate-300 transition"
                    >
                        LinkedIn
                    </a>
                    <a
                        href="https://github.com"
                        target="_blank"
                        rel="noreferrer"
                        className="px-5 py-2.5 rounded-full border border-slate-500 font-medium hover:border-slate-300 transition"
                    >
                        GitHub
                    </a>
                </div>
            </div>
        </motion.section>
    );
}
