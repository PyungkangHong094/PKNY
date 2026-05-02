"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export function Hero() {
    return (
        <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-white via-[#FFF0F3] to-white">
            {/* Noise overlay (simulated with CSS or image, using simple opacity for now or SVG) */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="text-center z-10 space-y-6"
            >
                <p className="text-[#AEC6CF] tracking-widest text-sm uppercase font-semibold">
                    We Consolidate Our Love
                </p>
                <div className="space-y-2">
                    <h1 className="text-4xl font-bold text-gray-800 tracking-tight">
                        민수 <span className="text-[#FFB7C5]">&</span> 지민
                    </h1>
                    <p className="text-gray-500 text-lg">2025. 05. 24 SAT 12:00 PM</p>
                </div>

                <p className="text-gray-600 pt-4 leading-relaxed text-sm">
                    아름다운 봄날, <br />
                    저희 두 사람 하나가 됩니다.
                </p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: [0, 10, 0] }}
                transition={{
                    delay: 1.5,
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                className="absolute bottom-12 text-gray-400"
            >
                <ChevronDown className="w-6 h-6" />
            </motion.div>
        </section>
    );
}
