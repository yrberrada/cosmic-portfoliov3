// components/SceneManager.tsx
"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";

import SceneIntro from "./scenes/SceneIntro";
import SceneAbout from "./scenes/SceneAbout";
import SceneOrbits from "./scenes/SceneOrbits";
import SceneEventHorizon from "./scenes/SceneEventHorizon";
import SceneProjects from "./scenes/SceneProjects";
import SceneContact from "./scenes/SceneContact";

import BlackHoleBackground from "./BlackHoleBackground";
import QuantumBlobBackground from "./QuantumBlobBackground";

const SCENES = [
    { id: 0, label: "Intro" },
    { id: 1, label: "About" },
    { id: 2, label: "Orbits" },
    { id: 3, label: "Event Horizon" },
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

    const goNext = useCallback(() => goToScene(sceneIndex + 1), [goToScene, sceneIndex]);
    const goPrev = useCallback(() => goToScene(sceneIndex - 1), [goToScene, sceneIndex]);

    // Scroll + keyboard navigation
    useEffect(() => {
        let locked = false;
        let lockTimeout: ReturnType<typeof setTimeout> | null = null;

        const lock = () => {
            locked = true;
            if (lockTimeout) clearTimeout(lockTimeout);
            lockTimeout = setTimeout(() => { locked = false; }, 700);
        };

        const onWheel = (e: WheelEvent) => {
            if (locked) return;
            if (e.deltaY > 0) { goNext(); lock(); }
            else if (e.deltaY < 0) { goPrev(); lock(); }
        };

        const onKey = (e: KeyboardEvent) => {
            if (e.key === "ArrowDown" || e.key === "PageDown") {
                e.preventDefault();
                if (!locked) { goNext(); lock(); }
            }
            if (e.key === "ArrowUp" || e.key === "PageUp") {
                e.preventDefault();
                if (!locked) { goPrev(); lock(); }
            }
        };

        window.addEventListener("wheel", onWheel, { passive: true });
        window.addEventListener("keydown", onKey);

        return () => {
            window.removeEventListener("wheel", onWheel);
            window.removeEventListener("keydown", onKey);
            if (lockTimeout) clearTimeout(lockTimeout);
        };
    }, [goNext, goPrev]);

    // Background logic per new blueprint
    const particlesActive = sceneIndex === 0; // Intro - subtle quantum particles
    const blobActive = sceneIndex === 2; // Orbits - quantum blob at 10% opacity
    const blackHoleActive = sceneIndex === 3; // Event Horizon - FULL black hole

    const renderScene = () => {
        switch (sceneIndex) {
            case 0: return <SceneIntro onEnter={goNext} />;
            case 1: return <SceneAbout />;
            case 2: return <SceneOrbits />;
            case 3: return <SceneEventHorizon />;
            case 4: return <SceneProjects />;
            case 5: return <SceneContact />;
            default: return <SceneIntro onEnter={goNext} />;
        }
    };

    return (
        <div className="relative min-h-screen bg-[#050505] text-[#F2F2F2] overflow-hidden">
            {/* BACKGROUNDS - only mount when active */}
            <BlackHoleBackground active={blackHoleActive} />
            <QuantumBlobBackground active={blobActive} opacity={0.1} />
            <QuantumBlobBackground active={particlesActive} opacity={0.3} />

            {/* MINIMAL HEADER */}
            <header className="pointer-events-none fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-5 md:px-10">
                <div className="pointer-events-auto text-xs font-light tracking-[0.3em] uppercase text-[#9AA4B3]">
                    YB
                </div>

                <nav className="pointer-events-auto flex items-center gap-2">
                    {SCENES.map((s) => (
                        <button
                            key={s.id}
                            onClick={() => goToScene(s.id)}
                            className={`group relative h-8 px-3 text-[10px] tracking-wider transition-all ${
                                sceneIndex === s.id ? "text-[#7DF9FF]" : "text-[#9AA4B3] hover:text-[#F2F2F2]"
                            }`}
                        >
                            <span className="relative z-10">{s.label}</span>
                            {sceneIndex === s.id && (
                                <span className="absolute inset-0 rounded-full bg-[#7DF9FF]/10 backdrop-blur-sm" />
                            )}
                        </button>
                    ))}
                </nav>
            </header>

            {/* SCENES */}
            <div className="relative z-10 h-screen">
                <AnimatePresence mode="wait">{renderScene()}</AnimatePresence>
            </div>

            {/* SCROLL HINT */}
            <div className="pointer-events-none fixed bottom-6 left-1/2 z-50 -translate-x-1/2">
                <div className="text-[10px] uppercase tracking-[0.3em] text-[#9AA4B3]/60">
                    Scroll
                </div>
            </div>
        </div>
    );
}