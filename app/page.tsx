// app/page.tsx
"use client";

import SceneManager from "@/components/SceneManager";

export default function HomePage() {
    return (
        <main className="relative min-h-screen bg-black text-slate-100 overflow-hidden">
            <SceneManager />
        </main>
    );
}
