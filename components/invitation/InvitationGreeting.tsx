"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";

export function InvitationGreeting() {
    return (
        <Section className="py-24 bg-white">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20%" }}
                transition={{ duration: 1 }}
                className="max-w-md mx-auto px-6 text-center space-y-12"
            >
                <div className="space-y-2">
                    <p className="text-xs text-pink-400 font-medium tracking-widest uppercase mb-6">
                        INVITATION
                    </p>
                    <h2 className="text-xl font-serif text-gray-900 leading-relaxed whitespace-pre-line">
                        소중한 분들을<br />초대합니다
                    </h2>
                </div>

                <div className="space-y-8">
                    <p className="text-sm text-gray-600 leading-[2.5] font-light break-keep">
                        서로 다른 길을 걸어온 두 사람이<br />
                        같은 방향을 바라보며<br />
                        하나의 약속을 하려 합니다.
                    </p>
                    <p className="text-sm text-gray-600 leading-[2.5] font-light break-keep">
                        소중한 분들을 모시고<br />
                        그 시작의 자리를 함께하고 싶습니다.
                    </p>
                </div>

                <div className="pt-8 flex flex-col items-center gap-6">
                    <div className="w-[1px] h-12 bg-gray-200" />

                    <div className="flex items-center gap-8 text-sm text-gray-800">
                        <div className="text-center">
                            <span className="text-xs text-gray-400 block mb-1">GROOM</span>
                            홍평강
                        </div>
                        <div className="text-center">
                            <span className="text-xs text-gray-400 block mb-1">BRIDE</span>
                            이나영
                        </div>
                    </div>
                </div>
            </motion.div>
        </Section>
    );
}
