"use client";

import { useLayoutEffect, useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

// Reusable Butterfly Component
const ButterflyFigure = ({ className, id }: { className?: string, id?: string }) => {
    return (
        <div id={id} className={cn("absolute top-20 left-[15%] w-24 h-24 pointer-events-none", className)} style={{ perspective: "100px" }}>
            <div className="w-full h-full animate-float" style={{ transformStyle: "preserve-3d" }}>
                <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-md">
                    {/* Left Wing Group */}
                    <g className="wing-anim animate-wing-left origin-right">
                        <path d="M 50 55 C 50 55, 30 5, 10 15 C 0 20, 0 45, 15 50 C 25 53, 40 55, 50 55 Z" fill="#FFB7C5" />
                        <path d="M 50 55 C 45 40, 20 20, 15 25" stroke="#FFE4E1" strokeWidth="1" fill="none" opacity="0.6" />
                        <path d="M 50 55 C 50 55, 15 60, 20 80 C 25 95, 45 90, 50 55 Z" fill="#FFC1CC" />
                    </g>
                    {/* Right Wing Group */}
                    <g className="wing-anim animate-wing-right origin-left">
                        <path d="M 50 55 C 50 55, 70 5, 90 15 C 100 20, 100 45, 85 50 C 75 53, 60 55, 50 55 Z" fill="#FFB7C5" />
                        <path d="M 50 55 C 55 40, 80 20, 85 25" stroke="#FFE4E1" strokeWidth="1" fill="none" opacity="0.6" />
                        <path d="M 50 55 C 50 55, 85 60, 80 80 C 75 95, 55 90, 50 55 Z" fill="#FFC1CC" />
                    </g>
                </svg>
            </div>
        </div>
    );
};

export function ButterflyIntro() {
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const cardRef = useRef<HTMLDivElement>(null);
    const heroRef = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const butterflies = gsap.utils.toArray(".butterfly-instance");

            const flightPath = [
                { x: 120, y: -50 },
                { x: 200, y: 80 },
                { x: 50, y: 150 },
                { x: -50, y: 50 },
                { x: 50, y: 250 },
                { x: 0, y: 340 }
            ];

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top top",
                    end: "+=300%",
                    scrub: 1,
                    pin: true,
                },
            });

            // 1. Flight Animation
            tl.to(butterflies, {
                motionPath: {
                    path: flightPath,
                    curviness: 1.5,
                    autoRotate: false,
                },
                rotationZ: 0,
                rotationX: 0,
                duration: 10,
                ease: "power1.inOut",
                stagger: 0.15,
            }, "flight");

            // 2. Text Reveal (Mid-flight)
            tl.to(textRef.current, {
                opacity: 0,
                y: 50,
                duration: 2,
                onComplete: () => {
                    const p = textRef.current?.querySelector("p");
                    if (p) p.innerText = "초대는 이렇게 시작돼요";
                }
            }, "flight+=3");

            tl.to(textRef.current, {
                opacity: 1,
                y: 280,
                duration: 2,
            }, "flight+=5");

            // 3. Card Reveal
            tl.fromTo(cardRef.current,
                { y: 100, opacity: 0, scale: 0.9 },
                { y: 0, opacity: 1, scale: 1, duration: 3, ease: "back.out(1.2)" },
                "flight+=7"
            );

            // 4. Landing & Transition (The "Magic" Moment)
            // Butterflies suck in
            tl.to(butterflies, {
                x: "+=40",
                y: "+=30",
                scale: 0,
                opacity: 0,
                duration: 2,
                ease: "back.in(1.7)",
                stagger: 0.1,
            }, "landing");

            // Text fades out
            tl.to(textRef.current, { opacity: 0, duration: 1 }, "landing");

            // 5. Scene Transformation
            // Card dissolves/expands
            tl.to(cardRef.current, {
                scale: 5,
                opacity: 0,
                filter: "blur(20px)",
                duration: 2,
                ease: "power2.inOut"
            }, "transition");

            // Background shift
            tl.to(containerRef.current, {
                backgroundColor: "#FFF0F5",
                duration: 2
            }, "transition");

            // Hero Content Rises
            tl.fromTo(heroRef.current,
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 2, ease: "power2.out" },
                "transition+=1"
            );

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className="relative w-full h-screen bg-white overflow-hidden flex flex-col items-center justify-center">
            {/* Background Noise */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}>
            </div>

            {/* --- BUTTERFLIES --- */}
            <ButterflyFigure className="butterfly-instance z-30 opacity-30 blur-[1px]" />
            <ButterflyFigure className="butterfly-instance z-40 opacity-60" />
            <ButterflyFigure className="butterfly-instance z-50 drop-shadow-lg" id="main-butterfly" />

            {/* Intro Text */}
            <div ref={textRef} className="absolute z-20 top-40 w-full text-center pointer-events-none">
                <p className="text-gray-400 text-sm font-light transition-colors">
                    아래로 내려와 주세요
                </p>
            </div>

            {/* Landing Card */}
            <div ref={cardRef} className="absolute top-[400px] w-64 h-80 bg-gray-50 rounded-2xl shadow-lg border border-gray-100 flex items-center justify-center opacity-0 z-10 overflow-hidden transform-gpu">
                <div className="text-center space-y-2">
                    <div className="w-16 h-16 bg-[#E0E0E0] rounded-full mx-auto animate-pulse" />
                    <div className="h-2 w-20 bg-[#E0E0E0] rounded mx-auto" />
                </div>
            </div>

            {/* --- HERO CONTENT (REAL INVITATION) --- */}
            <div ref={heroRef} className="absolute z-60 w-full max-w-md px-6 text-center opacity-0 flex flex-col items-center justify-center h-full pb-20">
                <div className="space-y-12">
                    {/* Names */}
                    <div className="space-y-4">
                        <div className="flex items-center justify-center gap-4 text-2xl font-serif text-gray-900">
                            <span>홍평강</span>
                            <span className="text-sm text-pink-400 align-middle">&</span>
                            <span>이나영</span>
                        </div>
                    </div>

                    {/* Date & Time */}
                    <div className="space-y-2">
                        <p className="text-lg text-gray-800 tracking-widest font-light">
                            2026. 10. 10. SAT
                        </p>
                        <p className="text-sm text-gray-500 font-light tracking-wider">
                            오후 1시 30분
                        </p>
                    </div>

                    {/* Venue */}
                    <div className="space-y-1">
                        <p className="text-sm text-gray-800 font-medium">
                            더그레이스홀
                        </p>
                        <p className="text-xs text-gray-500 font-light">
                            3층 그랜드볼룸
                        </p>
                    </div>

                    {/* Countdown */}
                    <div className="pt-8">
                        <Countdown />
                    </div>
                </div>
            </div>
        </div>
    );
}

const Countdown = () => {
    const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

    useEffect(() => {
        const target = new Date("2026-10-10T13:30:00").getTime();

        const calculateTime = () => {
            const now = new Date().getTime();
            const difference = target - now;

            if (difference > 0) {
                const days = Math.floor(difference / (1000 * 60 * 60 * 24));
                const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
                const seconds = Math.floor((difference % (1000 * 60)) / 1000);
                setTimeLeft({ days, hours, minutes, seconds });
            }
        };

        calculateTime();
        const interval = setInterval(calculateTime, 1000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="inline-flex gap-4 text-center justify-center bg-gray-50/50 px-6 py-3 rounded-full border border-gray-100/50 backdrop-blur-sm">
            <div className="flex flex-col items-center w-8">
                <span className="text-lg font-medium text-gray-800 tabular-nums leading-none">{timeLeft.days}</span>
                <span className="text-[9px] text-gray-400 uppercase tracking-wider mt-1">Days</span>
            </div>
            <div className="text-sm font-light text-gray-300 pt-0.5">:</div>
            <div className="flex flex-col items-center w-8">
                <span className="text-lg font-medium text-gray-800 tabular-nums leading-none">{String(timeLeft.hours).padStart(2, '0')}</span>
                <span className="text-[9px] text-gray-400 uppercase tracking-wider mt-1">Hour</span>
            </div>
            <div className="text-sm font-light text-gray-300 pt-0.5">:</div>
            <div className="flex flex-col items-center w-8">
                <span className="text-lg font-medium text-gray-800 tabular-nums leading-none">{String(timeLeft.minutes).padStart(2, '0')}</span>
                <span className="text-[9px] text-gray-400 uppercase tracking-wider mt-1">Min</span>
            </div>
            <div className="text-sm font-light text-gray-300 pt-0.5">:</div>
            <div className="flex flex-col items-center w-8">
                <span className="text-lg font-medium text-gray-800 tabular-nums leading-none">{String(timeLeft.seconds).padStart(2, '0')}</span>
                <span className="text-[9px] text-gray-400 uppercase tracking-wider mt-1">Sec</span>
            </div>
        </div>
    );
};
