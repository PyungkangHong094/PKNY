"use client";

import { useState } from "react";
import { Section } from "@/components/ui/section";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Mail, MapPin, Calendar, Heart, MessageCircle } from "lucide-react";

export function WhyMobile() {
    const [activeTab, setActiveTab] = useState(0);

    const tabs = [
        {
            id: 0,
            label: "첫 인상",
            title: "봉투를 여는 설렘",
            desc: "단순한 링크 전송이 아닙니다.\n나비가 날아와 앉는 순간, 초대는 시작됩니다.",
            highlight: "감동적인 오프닝",
        },
        {
            id: 1,
            label: "정보 전달",
            title: "한눈에 들어오는 일정",
            desc: "복잡한 약도와 긴 글 대신,\n직관적인 지도와 캘린더로 배려하세요.",
            highlight: "스마트한 안내",
        },
        {
            id: 2,
            label: "참여",
            title: "부담 없는 축하",
            desc: "참석 여부부터 축하 메시지, 송금까지.\n하객이 가장 편안한 방식으로 화답합니다.",
            highlight: "쉬운 화답",
        },
    ];

    return (
        <Section className="py-24 bg-[#F9FAFB]">
            <div className="max-w-6xl mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">왜 모바일 청첩장인가요?</h2>
                    <p className="text-gray-500">하객의 입장에서 경험이 어떻게 달라지는지 확인해보세요.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left: Phone Mockup */}
                    <div className="relative mx-auto w-[280px] h-[560px] bg-gray-900 rounded-[40px] p-3 shadow-2xl border-4 border-gray-800">
                        {/* Notch */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-gray-800 rounded-b-xl z-20" />

                        {/* Screen Content */}
                        <div className="w-full h-full bg-white rounded-[32px] overflow-hidden relative flex flex-col">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeTab}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="w-full h-full p-6 flex flex-col items-center justify-center bg-gray-50"
                                >
                                    {activeTab === 0 && (
                                        // Tab 0: Impression (Butterfly)
                                        <div className="text-center space-y-4">
                                            <div className="w-24 h-24 mx-auto relative">
                                                <div className="absolute inset-0 bg-pink-100 rounded-full blur-xl opacity-50 animate-pulse" />
                                                <svg viewBox="0 0 100 100" className="w-full h-full text-pink-300 drop-shadow-md animate-bounce" style={{ animationDuration: '3s' }}>
                                                    <path d="M 50 55 C 50 55, 30 5, 10 15 C 0 20, 0 45, 15 50 C 25 53, 40 55, 50 55 Z" fill="currentColor" />
                                                    <path d="M 50 55 C 50 55, 70 5, 90 15 C 100 20, 100 45, 85 50 C 75 53, 60 55, 50 55 Z" fill="currentColor" />
                                                    <path d="M 50 55 C 50 55, 15 60, 20 80 C 25 95, 45 90, 50 55 Z" fill="#FFC1CC" />
                                                    <path d="M 50 55 C 50 55, 85 60, 80 80 C 75 95, 55 90, 50 55 Z" fill="#FFC1CC" />
                                                </svg>
                                            </div>
                                            <div className="space-y-1">
                                                <div className="h-2 w-24 bg-gray-200 rounded mx-auto" />
                                                <div className="h-2 w-16 bg-gray-200 rounded mx-auto" />
                                            </div>
                                            <p className="text-xs text-pink-400 font-medium pt-4">초대가 도착했어요</p>
                                        </div>
                                    )}

                                    {activeTab === 1 && (
                                        // Tab 1: Info (Map/Calendar)
                                        <div className="w-full space-y-4">
                                            <div className="bg-white p-4 rounded-xl shadow-sm space-y-2 border border-gray-100">
                                                <div className="flex items-center gap-2 text-gray-400">
                                                    <Calendar size={14} />
                                                    <div className="h-2 w-20 bg-gray-100 rounded" />
                                                </div>
                                                <div className="grid grid-cols-7 gap-1 opacity-50">
                                                    {[...Array(28)].map((_, i) => (
                                                        <div key={i} className={`h-1.5 rounded-full ${i === 15 ? 'bg-pink-400' : 'bg-gray-100'}`} />
                                                    ))}
                                                </div>
                                            </div>
                                            <div className="bg-white p-4 rounded-xl shadow-sm space-y-2 border border-gray-100">
                                                <div className="flex items-center gap-2 text-gray-400">
                                                    <MapPin size={14} />
                                                    <div className="h-2 w-24 bg-gray-100 rounded" />
                                                </div>
                                                <div className="h-20 bg-gray-100 rounded-lg w-full" />
                                            </div>
                                        </div>
                                    )}

                                    {activeTab === 2 && (
                                        // Tab 2: Participation (RSVP)
                                        <div className="w-full space-y-3">
                                            <div className="bg-white p-4 rounded-xl shadow-sm text-center border border-gray-100">
                                                <p className="text-xs text-gray-500 mb-2">참석하시나요?</p>
                                                <div className="flex gap-2">
                                                    <div className="flex-1 h-8 bg-pink-50 rounded-lg flex items-center justify-center text-[10px] text-pink-400 font-bold border border-pink-100">네, 참석합니다</div>
                                                    <div className="flex-1 h-8 bg-gray-50 rounded-lg flex items-center justify-center text-[10px] text-gray-400 border border-gray-100">아니요</div>
                                                </div>
                                            </div>
                                            <div className="bg-white p-4 rounded-xl shadow-sm flex items-center gap-3 border border-gray-100">
                                                <div className="w-8 h-8 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-500">
                                                    <MessageCircle size={14} />
                                                </div>
                                                <div className="h-2 w-32 bg-gray-100 rounded" />
                                            </div>
                                            <div className="bg-white p-4 rounded-xl shadow-sm flex items-center gap-3 border border-gray-100">
                                                <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center text-red-500">
                                                    <Heart size={14} />
                                                </div>
                                                <div className="h-2 w-24 bg-gray-100 rounded" />
                                            </div>
                                        </div>
                                    )}
                                </motion.div>
                            </AnimatePresence>

                            {/* Fake UI Bars */}
                            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-32 h-1 bg-gray-300 rounded-full" />
                        </div>
                    </div>

                    {/* Right: Tabs */}
                    <div className="space-y-6">
                        {tabs.map((tab, idx) => (
                            <div
                                key={idx}
                                onClick={() => setActiveTab(idx)}
                                className={cn(
                                    "cursor-pointer p-6 rounded-2xl transition-all duration-300 border-l-4",
                                    activeTab === idx
                                        ? "bg-white shadow-lg border-pink-300"
                                        : "bg-transparent border-transparent hover:bg-white/50"
                                )}
                            >
                                <div className="flex items-center justify-between mb-2">
                                    <span className={cn(
                                        "text-sm font-bold uppercase tracking-wider",
                                        activeTab === idx ? "text-pink-400" : "text-gray-400"
                                    )}>
                                        {tab.label}
                                    </span>
                                    {activeTab === idx && (
                                        <motion.span
                                            layoutId="activeTag"
                                            className="text-xs bg-pink-100 text-pink-500 px-2 py-1 rounded-full font-medium"
                                        >
                                            Check
                                        </motion.span>
                                    )}
                                </div>
                                <h3 className={cn(
                                    "text-xl font-bold mb-2",
                                    activeTab === idx ? "text-gray-900" : "text-gray-400"
                                )}>
                                    {tab.title}
                                </h3>
                                <p className={cn(
                                    "text-sm leading-relaxed",
                                    activeTab === idx ? "text-gray-600" : "text-gray-300"
                                )}>
                                    {tab.desc.split('\n').map((line, i) => (
                                        <span key={i} className="block">{line}</span>
                                    ))}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </Section>
    );
}
