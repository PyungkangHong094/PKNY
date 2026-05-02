"use client";

import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";

const scheduleItems = [
    { time: "12:00", title: "예식 시작", desc: "사회자의 개식 선언과 함께\n예식을 시작합니다." },
    { time: "12:30", title: "사진 촬영", desc: "가족, 친지, 친구분들과 함께\n기념 사진을 촬영합니다." },
    { time: "13:00", title: "연회장 이동", desc: "준비된 식사를 즐기시며\n담소를 나누시기 바랍니다." },
];

export function Schedule() {
    return (
        <Section className="bg-[#FAFAFA]">
            <div className="text-center mb-12 space-y-2">
                <span className="text-[#FFB7C5] tracking-widest text-xs uppercase font-bold">Wedding Day</span>
                <h2 className="text-2xl font-bold text-gray-800">5월 24일 토요일</h2>
                <p className="text-gray-500">오후 12시</p>
            </div>

            <div className="relative space-y-6 before:absolute before:left-[19px] before:top-2 before:h-full before:w-[2px] before:bg-gray-200">
                {scheduleItems.map((item, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ delay: index * 0.2, duration: 0.6 }}
                        className="relative flex items-start gap-6"
                    >
                        {/* Dot */}
                        <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white border-4 border-[#F0F6FA] shadow-sm shrink-0">
                            <div className="h-2.5 w-2.5 rounded-full bg-[#AEC6CF]" />
                        </div>

                        {/* Card */}
                        <Card className="flex-1 py-5 px-6 mb-2 border-none shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)]">
                            <div className="flex flex-col gap-1">
                                <span className="text-[#FFB7C5] font-bold text-sm bg-[#FFB7C5]/10 px-2 py-0.5 rounded-md w-fit mb-2">{item.time}</span>
                                <h3 className="text-lg font-bold text-gray-800">{item.title}</h3>
                                <p className="text-gray-500 text-sm whitespace-pre-line leading-relaxed">{item.desc}</p>
                            </div>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </Section>
    );
}
