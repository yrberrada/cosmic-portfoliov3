// components/SceneManager.tsx
"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";

import SceneApproach from "./scenes/SceneApproach";
import SceneOrbit from "./scenes/SceneOrbit";
import SceneHorizon from "./scenes/SceneHorizon";
import SceneCore from "./scenes/SceneCore";
import SceneProjects from "./scenes/SceneProjects";
import SceneContact from "./scenes/SceneContact";

const SCENES = [
    { id: 0, label: "Approach" },
    { id: 1, label: "Orbit" },
    { id: 2, label: "Horizon" },
    { id: 3, label: "Core" },
    { id: 4, label: "Projects" },
    { id: 5, label: "Contact" },
];

const clamp = (v: number, min: number, max: number) =>
    Math.min(max, Math.max(min, v));

export default function SceneManager() {
    const [sceneIndex, setSceneIndex] = useState(0);

    const goToScene = useCallback((next: number) => {
        setSceneIndex((current) => {
            const clamped = clamp(next, 0, SCENES.length - 1);
            if (clamped === current) return current;
            return clamped;
        });
    }, []);

    const goNext = useCallback(() => {
        goToScene((sceneIndex) + 1);
    }, [goToScene, sceneIndex]);

    const goPrev = useCallback(() => {
        goToScene((sceneIndex) - 1);
    }, [goToScene, sceneIndex]);

    // scroll & keyboard navigation
    useEffect(() => {
        let scrollTimeout: ReturnType<typeof setTimeout> | null = null;

        const onWheel = (e: WheelEvent) => {
            if (scrollTimeout) return;
            scrollTimeout = setTimeout(() => {
                scrollTimeout = null;
            }, 700);

            if (e.deltaY > 0) goNext();
            else if (e.deltaY < 0) goPrev();
        };

        const onKey = (e: KeyboardEvent) => {
            if (e.key === "ArrowDown" || e.key === "PageDown") {
                e.preventDefault();
                goNext();
            }
            if (e.key === "ArrowUp" || e.key === "PageUp") {
                e.preventDefault();
                goPrev();
            }
        };

        window.addEventListener("wheel", onWheel, { passive: true });
        window.addEventListener("keydown", onKey);

        return () => {
            window.removeEventListener("wheel", onWheel);
            window.removeEventListener("keydown", onKey);
            if (scrollTimeout) clearTimeout(scrollTimeout);
        };
    }, [goNext, goPrev]);

    const renderScene = () => {
        switch (sceneIndex) {
            case 0:
                // ✅ Wire the CTA to goNext
                return <SceneApproach onEnter={goNext} />;
            case 1:
                return <SceneOrbit />;
            case 2:
                return <SceneHorizon />;
            case 3:
                return <SceneCore />;
            case 4:
                return <SceneProjects />;
            case 5:
                return <SceneContact />;
            default:
                return <SceneApproach onEnter={goNext} />;
        }
    };

    return (
        <div className="relative min-h-screen bg-black text-white">
            {/* HUD */}
            <header className="pointer-events-none fixed top-0 left-0 right-0 z-30 flex items-center justify-between px-6 py-4 md:px-10 md:py-6">
                <div className="pointer-events-auto text-xs font-semibold tracking-[0.3em] uppercase text-slate-400">
                    YB · Cosmic Portfolio
                </div>

                <nav className="pointer-events-auto flex items-center gap-3 text-[11px] text-slate-400">
                    {SCENES.map((s) => (
                        <button
                            key={s.id}
                            onClick={() => goToScene(s.id)}
                            className={`relative flex h-7 items-center gap-2 rounded-full px-3 transition ${
                                sceneIndex === s.id
                                    ? "bg-white/10 text-slate-100"
                                    : "hover:bg-white/5"
                            }`}
                        >
              <span
                  className={`h-1.5 w-1.5 rounded-full transition ${
                      sceneIndex === s.id
                          ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]"
                          : "bg-slate-500"
                  }`}
              />
                            <span className="hidden md:inline">{s.label}</span>
                        </button>
                    ))}
                </nav>
            </header>

            {/* Scene container */}
            <div className="relative z-10 h-screen">
                <AnimatePresence mode="wait">{renderScene()}</AnimatePresence>
            </div>

            {/* Scroll hint */}
            <div className="pointer-events-none fixed bottom-4 left-1/2 z-30 -translate-x-1/2 text-[11px] uppercase tracking-[0.25em] text-slate-500">
                Scroll or use ↑ ↓
            </div>
        </div>
    );
}
