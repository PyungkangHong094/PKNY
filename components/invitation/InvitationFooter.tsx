"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";

export function InvitationFooter() {
    return (
        <Section className="py-32 bg-gray-50 text-center">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="space-y-8"
            >
                <div className="space-y-4">
                    <p className="text-lg font-serif text-gray-900">
                        함께해 주셔서 감사합니다.
                    </p>
                    <p className="text-sm text-gray-500 font-light">
                        그날, 따뜻한 마음으로 맞이하겠습니다.
                    </p>
                </div>

                <div className="pt-12">
                    <p className="text-[10px] text-gray-300 tracking-widest">
                        FROM HONG & LEE
                    </p>
                </div>
            </motion.div>
        </Section>
    );
}
