"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Copy, MapPin } from "lucide-react";

export function InvitationInfo() {
    return (
        <Section className="py-24 bg-gray-50">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="max-w-sm mx-auto px-6"
            >
                <div className="bg-white rounded-[2rem] p-8 shadow-xl shadow-gray-200/50 text-center space-y-8 border border-gray-100">
                    <div className="space-y-4">
                        <p className="text-xs text-pink-500 font-bold tracking-widest uppercase">
                            WEDDING DAY
                        </p>
                        <h3 className="text-2xl font-serif text-gray-900">
                            2026. 10. 10.
                        </h3>
                        <p className="text-gray-600 font-medium">
                            토요일 오후 1시 30분
                        </p>
                    </div>

                    <div className="w-8 h-[1px] bg-gray-200 mx-auto" />

                    <div className="space-y-2">
                        <h4 className="text-lg font-bold text-gray-900">
                            더그레이스홀
                        </h4>
                        <p className="text-sm text-gray-500">
                            서울 강남구 테헤란로 123<br />
                            3층 그랜드볼룸
                        </p>
                    </div>

                    <div className="flex gap-2 justify-center pt-2">
                        <Button variant="outline" size="sm" className="rounded-full text-xs h-9 px-4 border-gray-200 text-gray-600 hover:bg-gray-50 hover:text-gray-900">
                            <MapPin className="w-3 h-3 mr-1.5" />
                            지도 보기
                        </Button>
                        <Button variant="outline" size="sm" className="rounded-full text-xs h-9 px-4 border-gray-200 text-gray-600 hover:bg-gray-50 hover:text-gray-900">
                            <Copy className="w-3 h-3 mr-1.5" />
                            주소 복사
                        </Button>
                    </div>
                </div>
            </motion.div>
        </Section>
    );
}
