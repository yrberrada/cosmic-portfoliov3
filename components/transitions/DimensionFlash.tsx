"use client";

import { motion } from "framer-motion";

export default function DimensionFlash() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
                duration: 0.9,
                ease: [0.25, 0.1, 0.25, 1],
            }}
            className="fixed inset-0 z-[999] bg-white pointer-events-none"
        />
    );
}
