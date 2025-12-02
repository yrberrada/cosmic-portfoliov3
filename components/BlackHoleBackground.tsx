// components/BlackHoleBackground.tsx
"use client";

import BlackHoleShaderMesh from "./BlackHoleShaderMesh";

type Props = {
    active: boolean;
};

export default function BlackHoleBackground({ active }: Props) {
    if (!active) return null; // Don't mount at all when inactive for better performance

    return (
        <div className="pointer-events-none fixed inset-0 z-0">
            <BlackHoleShaderMesh />
        </div>
    );
}