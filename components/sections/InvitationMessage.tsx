"use client";

import { Section } from "@/components/ui/section";
import { motion } from "framer-motion";

export function InvitationMessage() {
    const text = "서로의 이름을 부르는 것만으로도\n가슴 벅찬 두 사람이\n평생을 약속하려 합니다.\n\n사랑으로 가득 찬 봄날,\n저희의 시작을 함께하며\n따뜻한 축복을 보내주세요.";
    const lines = text.split("\n");

    return (
        <Section className="py-24 text-center bg-white">
            <div className="space-y-6">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={{
                        visible: { transition: { staggerChildren: 0.1 } }
                    }}
                    className="space-y-2"
                >
                    {lines.map((line, i) => (
                        <motion.p
                            key={i}
                            variants={{
                                hidden: { opacity: 0, y: 20 },
                                visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
                            }}
                            className="text-gray-600 leading-8 text-base font-normal min-h-[1.5rem]"
                        >
                            {line}
                        </motion.p>
                    ))}
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                    className="pt-12"
                >
                    <div className="inline-block p-4 border border-[#F5F5F7] rounded-xl bg-gray-50">
                        <p className="text-sm text-gray-500">
                            <strong className="text-gray-800">이철수 · 김영희</strong> 의 장남 <strong className="text-gray-800 text-base">민수</strong>
                            <br className="my-2 block" />
                            <strong className="text-gray-800">박영수 · 최순자</strong> 의 장녀 <strong className="text-gray-800 text-base">지민</strong>
                        </p>
                    </div>
                </motion.div>
            </div>
        </Section>
    );
}
