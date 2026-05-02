"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import Image from "next/image";

// Demo Wedding Images from Unsplash
const DEMO_IMAGES = [
    "https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1511285560982-1356c11d4606?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1520854221256-17451cc330e7?q=80&w=600&auto=format&fit=crop",
];

export function InvitationGallery() {
    return (
        <Section className="py-20 bg-white">
            <div className="max-w-md mx-auto px-4">
                {/* Header (Optional/Subtle) */}
                {/* 
                <div className="text-center mb-12">
                    <p className="text-xs text-pink-400 font-medium tracking-widest uppercase">
                        GALLERY
                    </p>
                </div> 
               */}

                {/* Grid */}
                <div className="grid grid-cols-2 gap-2">
                    {DEMO_IMAGES.map((src, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-10%" }}
                            transition={{ delay: idx * 0.1, duration: 0.8 }}
                            className={`relative aspect-[3/4] bg-gray-100 overflow-hidden ${idx % 2 === 1 ? "mt-8" : "" // Staggered grid effect
                                }`}
                        >
                            <Image
                                src={src}
                                alt={`Wedding Photo ${idx + 1}`}
                                fill
                                className="object-cover"
                            />
                        </motion.div>
                    ))}
                </div>
            </div>
        </Section>
    );
}
