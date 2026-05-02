"use client";

import { Section } from "@/components/ui/section";
import { motion } from "framer-motion";

export function HowItWorks() {
    return (
        <Section className="py-24 bg-white overflow-hidden">
            <div className="text-center mb-16">
                <h2 className="text-xl font-bold text-gray-800">우리의 방식</h2>
                <p className="text-gray-500 mt-2">화면 너머의 감정까지 디자인합니다.</p>
            </div>

            <div className="relative w-full max-w-[320px] mx-auto aspect-[9/16] bg-gray-50 rounded-[40px] border-8 border-gray-100 shadow-2xl overflow-hidden">
                {/* Simulated Screen Content - animating vertically */}
                <motion.div
                    className="w-full h-[300%] bg-gradient-to-b from-white via-[#FFF0F5] to-[#E6E6FA] flex flex-col items-center pt-20 gap-20"
                    animate={{ y: ["0%", "-30%", "-60%"] }}
                    transition={{ duration: 6, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
                >
                    {/* Screen 1: Intro */}
                    <div className="text-center space-y-4 px-6">
                        <div className="w-16 h-16 bg-white rounded-full mx-auto shadow-sm flex items-center justify-center">💌</div>
                        <p className="text-gray-800 font-bold">설레는 시작</p>
                        <p className="text-xs text-gray-500">초대가 도착했습니다.</p>
                    </div>

                    {/* Screen 2: Photo */}
                    <div className="text-center space-y-4 px-6">
                        <div className="w-40 h-52 bg-white rounded-xl shadow-md mx-auto" />
                        <p className="text-gray-800 font-bold">아름다운 순간</p>
                    </div>

                    {/* Screen 3: Map */}
                    <div className="text-center space-y-4 px-6">
                        <div className="w-full h-32 bg-white rounded-xl shadow-sm mx-auto flex items-center justify-center text-xs text-gray-400">지도 View</div>
                        <p className="text-gray-800 font-bold">오시는 길</p>
                    </div>
                </motion.div>
            </div>
        </Section>
    );
}
