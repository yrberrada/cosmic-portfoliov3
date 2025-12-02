// components/QuantumBlobBackground.tsx
"use client";

import BlobShaderMesh from "./BlobShaderMesh";

type Props = {
    active: boolean;
    opacity?: number;
};

export default function QuantumBlobBackground({ active, opacity = 1 }: Props) {
    if (!active) return null; // Don't mount at all when inactive

    return (
        <div
            className="pointer-events-none fixed inset-0 z-0"
            style={{ opacity }}
        >
            <BlobShaderMesh />
        </div>
    );
}