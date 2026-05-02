"use client";

import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Copy, MapPin } from "lucide-react";
import { motion } from "framer-motion";

export function Location() {
    return (
        <Section className="bg-white">
            <div className="text-center mb-8">
                <h2 className="text-xl font-bold text-gray-800">오시는 길</h2>
                <p className="text-gray-500 mt-2">서울 강남구 테헤란로 123<br />웨딩컨벤션 1층 그랜드볼룸</p>
            </div>

            <motion.div
                className="w-full aspect-square bg-[#EAF2F7] rounded-2xl mb-6 relative overflow-hidden flex items-center justify-center"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
            >
                <MapPin className="text-[#AEC6CF] w-12 h-12" />
                <span className="absolute bottom-4 text-xs text-gray-400">지도 로딩중...</span>
            </motion.div>

            <div className="flex gap-2 justify-center mb-6">
                <Button variant="outline" size="sm" className="rounded-full text-xs h-8">
                    <Copy className="w-3 h-3 mr-1" />
                    주소 복사
                </Button>
            </div>

            <div className="grid grid-cols-3 gap-2">
                <Button variant="outline" className="text-xs h-12 border-gray-100 bg-[#F5F5F7]">
                    네이버 지도
                </Button>
                <Button variant="outline" className="text-xs h-12 border-gray-100 bg-[#F5F5F7]">
                    카카오 내비
                </Button>
                <Button variant="outline" className="text-xs h-12 border-gray-100 bg-[#F5F5F7]">
                    티맵
                </Button>
            </div>
        </Section>
    );
}
