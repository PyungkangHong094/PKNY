"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";

export function InvitationLocation() {
    return (
        <Section className="py-24 bg-white">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="max-w-md mx-auto px-6 space-y-12"
            >
                <div className="text-center space-y-2">
                    <p className="text-xs text-pink-400 font-medium tracking-widest uppercase">
                        LOCATION
                    </p>
                    <h3 className="text-xl font-bold text-gray-900">
                        오시는 길
                    </h3>
                </div>

                {/* Map Placeholder */}
                <div className="w-full aspect-[4/3] bg-gray-100 rounded-2xl flex items-center justify-center text-gray-400 text-sm">
                    Map Area (Embed)
                </div>

                {/* Transport Info */}
                <div className="space-y-8">
                    <div className="space-y-2">
                        <h4 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-pink-400" />
                            지하철 이용 시
                        </h4>
                        <p className="text-sm text-gray-600 pl-3.5 leading-relaxed">
                            2호선 강남역 1번 출구 도보 5분<br />
                            신분당선 강남역 3번 출구 도보 7분
                        </p>
                    </div>

                    <div className="space-y-2">
                        <h4 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-pink-400" />
                            자차 이용 시
                        </h4>
                        <p className="text-sm text-gray-600 pl-3.5 leading-relaxed">
                            네비게이션에 '더그레이스홀' 검색<br />
                            건물 내 지하주차장 2시간 무료
                        </p>
                    </div>
                </div>

                {/* Map Buttons */}
                <div className="grid grid-cols-2 gap-3">
                    <Button className="w-full bg-[#03C75A] hover:bg-[#02b351] text-white font-bold h-12 rounded-xl">
                        네이버 지도
                    </Button>
                    <Button className="w-full bg-[#FAE100] hover:bg-[#ebd500] text-[#3C1E1E] font-bold h-12 rounded-xl">
                        카카오 맵
                    </Button>
                </div>
            </motion.div>
        </Section>
    );
}
