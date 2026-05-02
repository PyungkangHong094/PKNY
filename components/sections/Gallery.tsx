"use client";

import { Section } from "@/components/ui/section";
import { motion } from "framer-motion";
// Using simple colored divs as placeholders instead of external images to ensure stability
// In a real app, next/image would be used here.

const images = [
    "bg-[#FFE4E1]", "bg-[#E6E6FA]", "bg-[#F0F8FF]",
    "bg-[#F5F5DC]", "bg-[#FFF0F5]", "bg-[#F0FFFF]"
];

export function Gallery() {
    return (
        <Section className="pb-24">
            <div className="text-center mb-10">
                <h2 className="text-xl font-bold text-gray-800 tracking-tight">Gallery</h2>
                <p className="text-gray-400 text-sm mt-2">두 사람의 소중한 순간들</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
                {images.map((color, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: idx * 0.1 }}
                        whileHover={{ scale: 1.02 }}
                        className={`relative aspect-[3/4] rounded-2xl overflow-hidden ${color} shadow-sm cursor-pointer`}
                    >
                        {/* Simulated Image Content */}
                        <div className="absolute inset-0 flex items-center justify-center text-black/10 text-4xl font-serif italic">
                            {idx + 1}
                        </div>
                    </motion.div>
                ))}
            </div>
        </Section>
    );
}
