"use client";

import { useState } from "react";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { ArrowRight, Sparkles, Heart, Quote } from "lucide-react";
import Link from "next/link";

export function SampleGallery() {
    const [activeTheme, setActiveTheme] = useState(0);

    const themes = [
        {
            id: 0,
            label: "Bright",
            name: "화사한 봄날",
            desc: "꽃잎이 흩날리는 듯한 생동감.\n가장 많은 신부님들이 선택한 베스트셀러.",
            color: "bg-pink-500",
            bgClass: "bg-gradient-to-br from-[#FFF0F5] to-[#FFE4E1]",
        },
        {
            id: 1,
            label: "Simple",
            name: "모던 앤 심플",
            desc: "군더더기 없는 타이포그래피.\n사진이 가장 돋보이는 갤러리형 디자인.",
            color: "bg-gray-900",
            bgClass: "bg-gradient-to-br from-white to-gray-50",
        },
        {
            id: 2,
            label: "Romantic",
            name: "미드나잇 로맨스",
            desc: "차분하고 고급스러운 무드.\n호텔 예식에 어울리는 우아한 스타일.",
            color: "bg-indigo-900",
            bgClass: "bg-gradient-to-br from-[#1a1a2e] to-[#16213e]",
        },
    ];

    return (
        <Section className="py-24 bg-white">
            <div className="max-w-6xl mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">취향대로 고르는 디자인</h2>
                    <p className="text-gray-500">우리 분위기에 꼭 맞는 템플릿을 미리 확인해보세요.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

                    {/* Left: Theme Selector (Desktop: Col 4) */}
                    <div className="lg:col-span-4 space-y-4">
                        {themes.map((theme, idx) => (
                            <div
                                key={idx}
                                onClick={() => setActiveTheme(idx)}
                                className={cn(
                                    "cursor-pointer p-6 rounded-2xl transition-all duration-300 border-2 relative overflow-hidden group",
                                    activeTheme === idx
                                        ? "border-pink-300 bg-pink-50/50 shadow-md scale-[1.02]"
                                        : "border-transparent bg-gray-50 hover:bg-gray-100"
                                )}
                            >
                                <div className="relative z-10 flex items-start justify-between">
                                    <div>
                                        <span className={cn(
                                            "text-xs font-bold uppercase tracking-wider mb-1 block",
                                            activeTheme === idx ? "text-pink-500" : "text-gray-400"
                                        )}>
                                            {theme.label}
                                        </span>
                                        <h3 className={cn(
                                            "text-lg font-bold mb-1",
                                            activeTheme === idx ? "text-gray-900" : "text-gray-600"
                                        )}>
                                            {theme.name}
                                        </h3>
                                        <p className="text-sm text-gray-500 whitespace-pre-line leading-relaxed">
                                            {theme.desc}
                                        </p>
                                    </div>
                                    <div className={cn(
                                        "w-4 h-4 rounded-full border-2",
                                        activeTheme === idx
                                            ? "border-pink-500 bg-pink-500"
                                            : "border-gray-300 bg-transparent"
                                    )} />
                                </div>
                                {activeTheme === idx && (
                                    <motion.div
                                        layoutId="activeGlow"
                                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-30"
                                    />
                                )}
                            </div>
                        ))}

                        <div className="pt-6 hidden lg:block">
                            <Link href="/sample">
                                <Button className="w-full rounded-full py-6 bg-gray-900 hover:bg-gray-800 text-white font-bold text-lg shadow-lg group">
                                    모든 샘플 보기
                                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </Button>
                            </Link>
                        </div>
                    </div>

                    {/* Right: Preview Mockup (No Phone Frame) */}
                    <div className="lg:col-span-8 flex justify-center lg:justify-end">
                        <div className="relative w-[300px] h-[580px] bg-white rounded-[40px] shadow-2xl border border-gray-100 ring-1 ring-gray-900/5 overflow-hidden">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeTheme}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.4 }}
                                    className={cn(
                                        "w-full h-full flex flex-col relative",
                                        themes[activeTheme].bgClass
                                    )}
                                >
                                    {/* Mockup Content Based on Theme */}

                                    {/* Header Area */}
                                    <div className="p-8 pt-20 text-center relative z-10 flex-1 flex flex-col justify-center">
                                        {activeTheme === 0 && (
                                            // Bright Theme
                                            <>
                                                <span className="text-pink-400 text-xs font-serif tracking-widest mb-4 block">WEDDING INVITATION</span>
                                                <h2 className="text-3xl font-serif text-gray-800 mb-2 leading-tight">
                                                    김민수<br />
                                                    <span className="text-pink-400 text-xl font-light">&</span><br />
                                                    이영희
                                                </h2>
                                                <div className="my-8">
                                                    <div className="w-32 h-32 mx-auto bg-pink-100 rounded-full flex items-center justify-center relative overflow-hidden">
                                                        <Sparkles className="text-pink-300 w-12 h-12 animate-pulse" />
                                                        <div className="absolute inset-0 border-4 border-white/50 rounded-full" />
                                                    </div>
                                                </div>
                                                <p className="text-sm text-gray-500 font-light">
                                                    2025년 4월 5일 토요일<br />
                                                    오후 12:30 아펠가모
                                                </p>
                                            </>
                                        )}

                                        {activeTheme === 1 && (
                                            // Simple Theme
                                            <>
                                                <div className="w-full h-1 bg-gray-900 w-8 mx-auto mb-8" />
                                                <h2 className="text-2xl font-bold text-gray-900 mb-6 tracking-tight">
                                                    MINSU<br />
                                                    YOUNGHEE
                                                </h2>
                                                <div className="w-48 h-64 mx-auto bg-gray-200 grayscale mb-6" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=300)', backgroundSize: 'cover' }} />
                                                <div className="text-xs font-bold text-gray-900 border-t border-b border-gray-200 py-3 mt-auto">
                                                    2025. 04. 05. SAT 12:30
                                                </div>
                                            </>
                                        )}

                                        {activeTheme === 2 && (
                                            // Romantic Theme
                                            <div className="text-white">
                                                <Quote className="w-6 h-6 mx-auto mb-6 text-indigo-300 opacity-50" />
                                                <p className="text-xs text-indigo-200 tracking-[0.2em] mb-4">INVITING YOU</p>
                                                <h2 className="text-2xl font-serif mb-8 text-white">
                                                    Minsu & Younghee
                                                </h2>
                                                <div className="relative w-full aspect-[3/4] mb-8 overflow-hidden rounded-t-full border border-white/20">
                                                    <div className="absolute inset-0 bg-indigo-500/30 mix-blend-overlay z-10" />
                                                    <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=300)' }} />
                                                </div>
                                                <p className="text-[10px] text-indigo-200 font-light tracking-widest">
                                                    APRIL 05, 2025
                                                </p>
                                            </div>
                                        )}
                                    </div>

                                    {/* Bottom Action */}
                                    <div className="p-4 relative z-10 mt-auto">
                                        <div className="w-full py-3 bg-white/90 backdrop-blur rounded-full shadow-lg text-center text-xs font-medium text-gray-800">
                                            청첩장 열어보기
                                        </div>
                                    </div>

                                    {/* Floating Particles for Theme 0 */}
                                    {activeTheme === 0 && (
                                        <div className="absolute inset-0 pointer-events-none">
                                            <div className="absolute top-10 left-10 w-2 h-2 bg-pink-300 rounded-full opacity-50 animate-ping" />
                                            <div className="absolute top-40 right-10 w-1 h-1 bg-yellow-200 rounded-full opacity-50 animate-pulse" />
                                        </div>
                                    )}
                                </motion.div>
                            </AnimatePresence>
                        </div>

                        <div className="block lg:hidden mt-8 w-full px-4">
                            <Link href="/sample">
                                <Button className="w-full rounded-full py-6 bg-gray-900 hover:bg-gray-800 text-white font-bold text-lg shadow-lg">
                                    모든 샘플 보기
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
}
