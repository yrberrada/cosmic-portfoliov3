// components/scenes/SceneApproach.tsx
"use client";

import React from "react";
// If you want the black-hole shader as background later:
// import BlackHoleShaderMesh from "../BlackHoleShaderMesh";

interface SceneApproachProps {
    onEnter: () => void;
}

export default function SceneApproach({ onEnter }: SceneApproachProps) {
    return (
        <section className="relative h-screen w-full overflow-hidden bg-black text-white">
            {/* Background layer (shader / stars / gradient) */}
            <div className="pointer-events-none absolute inset-0">
                {/* <BlackHoleShaderMesh />  or your gradient / starfield */}
            </div>

            {/* Foreground content */}
            <div className="relative z-10 flex h-full flex-col items-center justify-center px-6">
                <div className="max-w-3xl text-center space-y-6">
                    <p className="text-xs tracking-[0.3em] uppercase text-slate-400">
                        Scene 1 · Approach
                    </p>

                    <h1 className="text-3xl md:text-5xl font-semibold leading-tight">
                        Approaching the{" "}
                        <span className="bg-gradient-to-r from-sky-300 via-emerald-300 to-violet-400 bg-clip-text text-transparent">
              singularity
            </span>
                    </h1>

                    <p className="text-sm md:text-base text-slate-300/80">
                        You&apos;re entering a gravity well made of code, research, and fast
                        prototyping. Each step closer, the rules of usual portfolios bend:
                        sections become scenes, scroll becomes orbit, and interactions warp
                        around you.
                    </p>

                    <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:justify-center">
                        <button
                            type="button"
                            onClick={onEnter}
                            className="pointer-events-auto rounded-full bg-white text-black px-6 py-2 text-sm font-medium tracking-wide shadow-[0_0_40px_rgba(255,255,255,0.35)] hover:bg-slate-100 hover:shadow-[0_0_60px_rgba(255,255,255,0.5)] transition"
                        >
                            Enter the singularity
                        </button>

                        <p className="text-[11px] uppercase tracking-[0.25em] text-slate-500">
                            Scroll · ↓ to explore
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
