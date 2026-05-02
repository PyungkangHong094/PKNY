"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

const PAPER_NOISE_URL = `url("data:image/svg+xml,%3Csvg viewBox='0 0 240 240' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.18  0 0 0 0 0.22  0 0 0 0 0.13  0 0 0 0.55 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

const PAPER_FIBER_URL = `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='f'%3E%3CfeTurbulence type='turbulence' baseFrequency='0.012 0.5' numOctaves='2' seed='3'/%3E%3CfeColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.18 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23f)'/%3E%3C/svg%3E")`;

// Simple Butterfly Component
const ButterflyFigure = ({ className }: { className?: string }) => {
    return (
        <div className={cn("w-20 h-20 pointer-events-none", className)} style={{ perspective: "100px" }}>
            <div className="w-full h-full animate-float" style={{ transformStyle: "preserve-3d" }}>
                <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full border-none outline-none" style={{ filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.3))" }}>
                    <g className="wing-anim animate-wing-left origin-right">
                        <path d="M 50 55 C 50 55, 30 5, 10 15 C 0 20, 0 45, 15 50 C 25 53, 40 55, 50 55 Z" fill="#FFB7C5" />
                        <path d="M 50 55 C 45 40, 20 20, 15 25" stroke="#FFE4E1" strokeWidth="1" fill="none" opacity="0.6" />
                        <path d="M 50 55 C 50 55, 15 60, 20 80 C 25 95, 45 90, 50 55 Z" fill="#FFC1CC" />
                    </g>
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

// Paper texture stack — grain + fibers + light gradient
const PaperTexture = ({ tone = "dark" }: { tone?: "dark" | "light" }) => (
    <>
        <div
            className="absolute inset-0 mix-blend-overlay pointer-events-none"
            style={{ backgroundImage: PAPER_NOISE_URL, opacity: tone === "dark" ? 0.45 : 0.3, backgroundSize: "180px 180px" }}
        />
        <div
            className="absolute inset-0 mix-blend-soft-light pointer-events-none"
            style={{ backgroundImage: PAPER_FIBER_URL, opacity: 0.55, backgroundSize: "300px 300px" }}
        />
    </>
);

export function EnvelopeIntro() {
    const [isOpen, setIsOpen] = useState(false);
    const [isHidden, setIsHidden] = useState(false);

    useEffect(() => {
        if (!isHidden) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isHidden]);

    const handleOpen = () => {
        if (isOpen) return;
        setIsOpen(true);
        setTimeout(() => setIsHidden(true), 3500);
    };

    if (isHidden) return null;

    return (
        <div className={cn(
            "fixed inset-0 z-[100] flex items-center justify-center bg-[#141a10] transition-opacity duration-1000",
            isOpen ? "opacity-0 pointer-events-none delay-[2500ms]" : "opacity-100"
        )}>
            {/* Ambient room light */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: "radial-gradient(ellipse at 50% 35%, rgba(120,150,90,0.18) 0%, rgba(20,26,16,0) 55%)" }}
            />

            {/* Envelope Container */}
            <div className={cn(
                "relative transition-all duration-[1200ms] w-full h-full origin-center",
                isOpen ? "scale-105" : "scale-100"
            )} style={{ perspective: "1500px" }}>

                {/* === Envelope Back (Inside) === */}
                <div className="absolute inset-0 bg-[#3a4f2f] overflow-hidden flex flex-col items-center justify-start pt-16">
                    <PaperTexture />
                    {/* Inner deep shadow at top from closed flap */}
                    <div
                        className="absolute inset-x-0 top-0 h-1/2 pointer-events-none"
                        style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.15) 60%, transparent 100%)" }}
                    />
                    {/* Inner side shadows */}
                    <div className="absolute inset-0 pointer-events-none" style={{ boxShadow: "inset 0 0 80px rgba(0,0,0,0.55)" }} />

                    {/* The pulling out invitation card */}
                    <div className={cn(
                        "relative bg-gradient-to-b from-[#fdfbf7] to-[#f4eedf] w-[90%] h-[120%] rounded-t-md flex items-start justify-center pt-10 transform transition-transform duration-[1800ms] ease-[cubic-bezier(0.25,1,0.5,1)] delay-[700ms] overflow-hidden",
                        isOpen ? "translate-y-[-40px]" : "translate-y-[10%]"
                    )}
                        style={{ boxShadow: "0 -5px 18px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.9)" }}
                    >
                        <div
                            className="absolute inset-0 mix-blend-multiply pointer-events-none opacity-25"
                            style={{ backgroundImage: PAPER_NOISE_URL, backgroundSize: "200px 200px" }}
                        />
                        <div className="relative text-center font-serif text-[#465c37]">
                            <p className="text-xl tracking-[0.32em] mb-3 font-semibold text-[#8b7d6b]">INVITATION</p>
                            <div className="w-16 h-[1px] bg-[#8b7d6b] mx-auto opacity-50"></div>
                        </div>
                    </div>
                </div>

                {/* === Bottom Flap === */}
                <div
                    className="absolute inset-0 flex items-end justify-center pb-28 sm:pb-32 z-[5]"
                    style={{
                        background: "linear-gradient(155deg, #4a6136 0%, #56703f 45%, #3f5430 100%)",
                        clipPath: "polygon(0 100%, 50% 55%, 100% 100%)",
                        filter: "drop-shadow(0 -6px 12px rgba(0,0,0,0.45))",
                    }}
                >
                    <PaperTexture />
                    {/* Diagonal fold highlight (left edge of bottom flap) */}
                    <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                            background: "linear-gradient(to bottom right, rgba(255,255,255,0.18) 0%, transparent 8%)",
                            clipPath: "polygon(0 100%, 50% 55%, 50% 56%)",
                        }}
                    />
                    <div className={cn(
                        "transition-opacity duration-700 delay-500 relative z-10",
                        isOpen ? "opacity-0" : "opacity-100"
                    )}>
                        <p className="text-[#e2e8df] font-serif text-[12px] italic tracking-[0.3em] opacity-90 text-center">
                            This invitation is<br />exclusively for you
                        </p>
                    </div>
                </div>

                {/* === Left Flap === */}
                <div
                    className="absolute inset-0 origin-left"
                    style={{
                        background: "linear-gradient(110deg, #506b3a 0%, #5d7846 50%, #455e30 100%)",
                        clipPath: "polygon(0 0, 50% 55%, 0 100%)",
                        filter: "drop-shadow(4px 0 8px rgba(0,0,0,0.35))",
                    }}
                >
                    <PaperTexture />
                    {/* Right edge dark line — paper edge */}
                    <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                            background: "linear-gradient(120deg, transparent 49.4%, rgba(0,0,0,0.35) 50%, transparent 50.6%)",
                            clipPath: "polygon(0 0, 50% 55%, 0 100%)",
                        }}
                    />
                </div>

                {/* === Right Flap === */}
                <div
                    className="absolute inset-0 origin-right"
                    style={{
                        background: "linear-gradient(250deg, #4d6738 0%, #597343 50%, #3f5530 100%)",
                        clipPath: "polygon(100% 0, 50% 55%, 100% 100%)",
                        filter: "drop-shadow(-4px 0 8px rgba(0,0,0,0.35))",
                    }}
                >
                    <PaperTexture />
                    {/* Left edge dark line */}
                    <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                            background: "linear-gradient(240deg, transparent 49.4%, rgba(0,0,0,0.35) 50%, transparent 50.6%)",
                            clipPath: "polygon(100% 0, 50% 55%, 100% 100%)",
                        }}
                    />
                </div>

                {/* === Top Flap (opening part) === */}
                <div
                    className="absolute inset-0 origin-top z-10"
                    style={{
                        transformStyle: "preserve-3d",
                        transform: isOpen ? "rotateX(-180deg)" : "rotateX(0deg)",
                        transition: "transform 1.4s cubic-bezier(0.4, 0.0, 0.2, 1)",
                    }}
                >
                    {/* Front (visible when closed) */}
                    <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                            background: "linear-gradient(180deg, #6b8a4f 0%, #5a7641 45%, #46602f 100%)",
                            clipPath: "polygon(0 0, 100% 0, 50% 58%)",
                            backfaceVisibility: "hidden",
                            filter: "drop-shadow(0 8px 14px rgba(0,0,0,0.5))",
                        }}
                    >
                        <PaperTexture />
                        {/* Top edge highlight (where light hits) */}
                        <div
                            className="absolute inset-x-0 top-0 h-[3px]"
                            style={{ background: "linear-gradient(to bottom, rgba(255,255,255,0.5), transparent)" }}
                        />
                        {/* Soft sheen running down from top */}
                        <div
                            className="absolute inset-0"
                            style={{
                                background: "linear-gradient(180deg, rgba(255,255,255,0.18) 0%, transparent 30%)",
                                clipPath: "polygon(0 0, 100% 0, 50% 58%)",
                            }}
                        />
                        {/* Tip shadow — subtle dark gather where flap point sits */}
                        <div
                            className="absolute inset-0"
                            style={{
                                background: "radial-gradient(ellipse at 50% 58%, rgba(0,0,0,0.35) 0%, transparent 25%)",
                                clipPath: "polygon(0 0, 100% 0, 50% 58%)",
                            }}
                        />
                    </div>

                    {/* Back (visible when opened) */}
                    <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                            background: "linear-gradient(180deg, #3f522e 0%, #4a6136 100%)",
                            clipPath: "polygon(0 0, 100% 0, 50% 58%)",
                            transform: "rotateX(180deg)",
                            backfaceVisibility: "hidden",
                        }}
                    >
                        <PaperTexture />
                        <div
                            className="absolute inset-0"
                            style={{
                                boxShadow: "inset 0 -10px 24px rgba(0,0,0,0.4)",
                                clipPath: "polygon(0 0, 100% 0, 50% 58%)",
                            }}
                        />
                    </div>
                </div>

                {/* === Vignette over the whole envelope === */}
                <div
                    className="absolute inset-0 pointer-events-none z-[15]"
                    style={{
                        background: "radial-gradient(ellipse at 50% 50%, transparent 35%, rgba(0,0,0,0.45) 100%)",
                    }}
                />

                {/* === Wax Seal === */}
                <button
                    onClick={handleOpen}
                    aria-label="봉투 열기"
                    className={cn(
                        "absolute left-[50%] -translate-x-1/2 z-20 transition-all duration-700 ease-in-out outline-none group",
                        isOpen
                            ? "opacity-0 scale-150 pointer-events-none top-[10%]"
                            : "opacity-100 scale-100 hover:scale-[1.04] active:scale-95 cursor-pointer top-[58%] -translate-y-1/2"
                    )}
                >
                    <div
                        className="relative w-[136px] h-[136px] sm:w-[156px] sm:h-[156px]"
                        style={{ transform: "rotate(-4deg)" }}
                    >
                        {/* Soft contact shadow under the wax (asymmetric) */}
                        <div
                            className="absolute inset-0 pointer-events-none"
                            style={{
                                background: "radial-gradient(ellipse 55% 42% at 56% 76%, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 75%)",
                                transform: "translate(5px, 13px) scale(1.05)",
                                filter: "blur(9px)",
                            }}
                        />

                        {/* Wax SVG with PBR-style material (diffuse + specular + displacement) */}
                        <svg
                            viewBox="-18 -16 156 156"
                            className="absolute inset-0 w-full h-full overflow-visible"
                            style={{ filter: "drop-shadow(2px 6px 5px rgba(0,0,0,0.45))" }}
                        >
                            <defs>
                                {/* === COLOR === Deep antique bronze (not red) === */}
                                <radialGradient id="wax-base" cx="34%" cy="22%" r="88%">
                                    <stop offset="0%" stopColor="#f8d99a" />
                                    <stop offset="18%" stopColor="#dca860" />
                                    <stop offset="42%" stopColor="#9d6628" />
                                    <stop offset="68%" stopColor="#4d2c0c" />
                                    <stop offset="88%" stopColor="#1a0d02" />
                                    <stop offset="100%" stopColor="#08040a" />
                                </radialGradient>

                                {/* Cool shadow patch on opposite side */}
                                <radialGradient id="wax-cool-shadow" cx="78%" cy="80%" r="55%">
                                    <stop offset="0%" stopColor="rgba(20,10,2,0.7)" />
                                    <stop offset="60%" stopColor="rgba(20,10,2,0.3)" />
                                    <stop offset="100%" stopColor="rgba(20,10,2,0)" />
                                </radialGradient>

                                {/* Subsurface warmth — subtle red-orange glow at edges */}
                                <radialGradient id="wax-subsurface" cx="50%" cy="50%" r="55%">
                                    <stop offset="80%" stopColor="rgba(155,80,30,0)" />
                                    <stop offset="92%" stopColor="rgba(155,80,30,0.35)" />
                                    <stop offset="100%" stopColor="rgba(80,32,8,0.6)" />
                                </radialGradient>

                                {/* Recess floor — diagonal lighting, very dark */}
                                <linearGradient id="wax-recess" x1="22%" y1="8%" x2="78%" y2="92%">
                                    <stop offset="0%" stopColor="#1a0d02" />
                                    <stop offset="35%" stopColor="#3d2308" />
                                    <stop offset="70%" stopColor="#6e431a" />
                                    <stop offset="100%" stopColor="#a47238" />
                                </linearGradient>

                                {/* Recess deep vignette */}
                                <radialGradient id="recess-vignette" cx="48%" cy="44%" r="60%">
                                    <stop offset="50%" stopColor="rgba(0,0,0,0)" />
                                    <stop offset="100%" stopColor="rgba(8,4,0,0.85)" />
                                </radialGradient>

                                {/* Logo metallic gold gradient */}
                                <linearGradient id="logo-gold" x1="20%" y1="5%" x2="65%" y2="100%">
                                    <stop offset="0%" stopColor="#fff1c8" />
                                    <stop offset="35%" stopColor="#e6b063" />
                                    <stop offset="75%" stopColor="#8c5a20" />
                                    <stop offset="100%" stopColor="#3d2008" />
                                </linearGradient>

                                {/* === FILTERS === */}

                                {/* Surface micro-roughness via turbulence + displacement */}
                                <filter id="wax-displaced" x="-12%" y="-12%" width="124%" height="124%">
                                    <feTurbulence
                                        type="fractalNoise"
                                        baseFrequency="0.65 0.55"
                                        numOctaves="2"
                                        seed="11"
                                        result="microNoise"
                                    />
                                    <feDisplacementMap
                                        in="SourceGraphic"
                                        in2="microNoise"
                                        scale="1.4"
                                        xChannelSelector="R"
                                        yChannelSelector="G"
                                    />
                                </filter>

                                {/* PBR-style material: diffuse + specular combined */}
                                <filter id="wax-material" x="-15%" y="-15%" width="130%" height="130%">
                                    {/* Smoothed alpha for lighting computations */}
                                    <feGaussianBlur in="SourceAlpha" stdDeviation="2" result="smooth" />

                                    {/* Diffuse (matte) lighting — sets overall shading */}
                                    <feDiffuseLighting
                                        in="smooth"
                                        surfaceScale="6"
                                        diffuseConstant="1.05"
                                        lightingColor="#fff2d4"
                                        result="diffuse"
                                    >
                                        <feDistantLight azimuth="220" elevation="55" />
                                    </feDiffuseLighting>

                                    {/* Specular (glossy) lighting — sharp highlights */}
                                    <feSpecularLighting
                                        in="smooth"
                                        surfaceScale="7"
                                        specularConstant="2.2"
                                        specularExponent="38"
                                        lightingColor="#ffffff"
                                        result="specular"
                                    >
                                        <feDistantLight azimuth="220" elevation="58" />
                                    </feSpecularLighting>

                                    {/* Mask both to source shape */}
                                    <feComposite in="diffuse" in2="SourceAlpha" operator="in" result="diffuseMasked" />
                                    <feComposite in="specular" in2="SourceAlpha" operator="in" result="specularMasked" />

                                    {/* Multiply diffuse onto source color */}
                                    <feBlend in="SourceGraphic" in2="diffuseMasked" mode="multiply" result="afterDiffuse" />

                                    {/* Add specular highlights */}
                                    <feComposite
                                        in="specularMasked"
                                        in2="afterDiffuse"
                                        operator="arithmetic"
                                        k1="0"
                                        k2="0.85"
                                        k3="1"
                                        k4="0"
                                    />
                                </filter>

                                {/* Inner shadow for the recess (deep stamp impression) */}
                                <filter id="recess-deep" x="-30%" y="-30%" width="160%" height="160%">
                                    <feGaussianBlur in="SourceAlpha" stdDeviation="3" />
                                    <feOffset dx="1.4" dy="3.4" result="off" />
                                    <feComposite
                                        in2="SourceAlpha"
                                        operator="arithmetic"
                                        k2="-1"
                                        k3="1"
                                        result="hole"
                                    />
                                    <feFlood floodColor="#0a0501" floodOpacity="1" />
                                    <feComposite in2="hole" operator="in" result="shadow" />
                                    <feComposite in="SourceGraphic" in2="shadow" operator="over" />
                                </filter>

                                {/* Logo PBR — same diffuse + specular treatment for raised feel */}
                                <filter id="logo-material" x="-25%" y="-25%" width="150%" height="150%">
                                    <feGaussianBlur in="SourceAlpha" stdDeviation="0.5" result="smooth" />

                                    <feDiffuseLighting
                                        in="smooth"
                                        surfaceScale="3"
                                        diffuseConstant="1"
                                        lightingColor="#fff5dc"
                                        result="ldiff"
                                    >
                                        <feDistantLight azimuth="225" elevation="50" />
                                    </feDiffuseLighting>

                                    <feSpecularLighting
                                        in="smooth"
                                        surfaceScale="4"
                                        specularConstant="2.4"
                                        specularExponent="48"
                                        lightingColor="#ffffff"
                                        result="lspec"
                                    >
                                        <feDistantLight azimuth="225" elevation="52" />
                                    </feSpecularLighting>

                                    <feComposite in="ldiff" in2="SourceAlpha" operator="in" result="ldiffMasked" />
                                    <feComposite in="lspec" in2="SourceAlpha" operator="in" result="lspecMasked" />

                                    <feBlend in="SourceGraphic" in2="ldiffMasked" mode="multiply" result="afterLDiff" />
                                    <feComposite
                                        in="lspecMasked"
                                        in2="afterLDiff"
                                        operator="arithmetic"
                                        k1="0"
                                        k2="1"
                                        k3="1"
                                        k4="0"
                                    />
                                </filter>

                                {/* Letter cast shadow (offset darker text) */}
                                <filter id="letter-shadow" x="-30%" y="-30%" width="160%" height="160%">
                                    <feGaussianBlur in="SourceAlpha" stdDeviation="0.6" result="b" />
                                    <feOffset in="b" dx="1.2" dy="1.6" result="offset" />
                                    <feFlood floodColor="#000000" floodOpacity="0.85" />
                                    <feComposite in2="offset" operator="in" />
                                </filter>

                                {/* === Shape definition (irregular wax blob path) === */}
                                <path
                                    id="wax-shape"
                                    d="
                    M 64 0
                    C 90 -2, 116 12, 122 38
                    C 126 56, 124 70, 118 82
                    Q 124 88, 122 98
                    Q 118 108, 108 104
                    C 100 116, 80 122, 62 121
                    Q 50 124, 44 132
                    Q 38 138, 32 132
                    Q 28 130, 28 124
                    C 18 120, 8 108, 4 90
                    Q -4 84, 0 76
                    Q 4 70, 10 72
                    C 4 56, 4 36, 12 22
                    C 24 6, 44 0, 64 0 Z
                  "
                                />
                            </defs>

                            {/* === BACKGROUND DRIP DROPLETS === */}
                            <g filter="url(#wax-material)">
                                <ellipse cx="46" cy="138" rx="9" ry="6" fill="url(#wax-base)" />
                                <ellipse cx="56" cy="142" rx="3" ry="2" fill="url(#wax-base)" />
                                <circle cx="-4" cy="78" r="3.2" fill="url(#wax-base)" />
                                <circle cx="-10" cy="84" r="1.8" fill="url(#wax-base)" />
                                <circle cx="124" cy="34" r="3" fill="url(#wax-base)" />
                                <circle cx="129" cy="40" r="1.5" fill="url(#wax-base)" />
                                <ellipse cx="120" cy="105" rx="4" ry="2.8" fill="url(#wax-base)" />
                            </g>

                            {/* === MAIN WAX BLOB with PBR material === */}
                            <g filter="url(#wax-displaced)">
                                <use href="#wax-shape" fill="url(#wax-base)" filter="url(#wax-material)" />
                                {/* Cool shadow patch overlay */}
                                <use href="#wax-shape" fill="url(#wax-cool-shadow)" />
                                {/* Subsurface scattering glow at edges */}
                                <use href="#wax-shape" fill="url(#wax-subsurface)" style={{ mixBlendMode: "screen" }} opacity="0.5" />
                            </g>

                            {/* === Surface flow lines (where wax pooled while solidifying) === */}
                            <g opacity="0.4" pointerEvents="none">
                                <path
                                    d="M 22 14 Q 48 6, 86 12"
                                    stroke="rgba(255,240,200,0.55)"
                                    strokeWidth="0.5"
                                    fill="none"
                                    strokeLinecap="round"
                                />
                                <path
                                    d="M 26 22 Q 52 16, 92 22"
                                    stroke="rgba(255,240,200,0.3)"
                                    strokeWidth="0.4"
                                    fill="none"
                                    strokeLinecap="round"
                                />
                                <path
                                    d="M 100 88 Q 114 96, 116 110"
                                    stroke="rgba(8,4,0,0.5)"
                                    strokeWidth="0.4"
                                    fill="none"
                                    strokeLinecap="round"
                                />
                                <path
                                    d="M 6 86 Q 14 100, 24 110"
                                    stroke="rgba(8,4,0,0.4)"
                                    strokeWidth="0.4"
                                    fill="none"
                                    strokeLinecap="round"
                                />
                            </g>

                            {/* === Surface dust/imperfections === */}
                            <g pointerEvents="none">
                                {[
                                    [42, 18, 0.6, 0.55],
                                    [88, 22, 0.5, 0.5],
                                    [22, 48, 0.7, 0.6],
                                    [100, 56, 0.5, 0.5],
                                    [32, 92, 0.6, 0.55],
                                    [76, 102, 0.5, 0.5],
                                    [14, 68, 0.4, 0.45],
                                    [104, 78, 0.5, 0.5],
                                    [58, 12, 0.4, 0.5],
                                    [50, 110, 0.5, 0.5],
                                    [80, 18, 0.35, 0.45],
                                    [18, 30, 0.4, 0.45],
                                ].map(([cx, cy, r, op], i) => (
                                    <circle key={`d${i}`} cx={cx} cy={cy} r={r} fill="#08040a" opacity={op} />
                                ))}
                                {/* Small bright micro-bubbles */}
                                {[
                                    [36, 32, 0.3],
                                    [72, 38, 0.25],
                                    [50, 64, 0.3],
                                    [82, 70, 0.25],
                                ].map(([cx, cy, r], i) => (
                                    <circle key={`b${i}`} cx={cx} cy={cy} r={r} fill="#fff5d0" opacity="0.55" />
                                ))}
                            </g>

                            {/* === STAMPED RECESS === */}
                            <g>
                                <circle
                                    cx="60"
                                    cy="60"
                                    r="40"
                                    fill="url(#wax-recess)"
                                    filter="url(#recess-deep)"
                                />
                                <circle cx="60" cy="60" r="40" fill="url(#recess-vignette)" />

                                {/* Decorative pinstripe rings */}
                                <circle
                                    cx="60"
                                    cy="60"
                                    r="34.5"
                                    fill="none"
                                    stroke="rgba(8,4,0,0.7)"
                                    strokeWidth="0.7"
                                />
                                <circle
                                    cx="60"
                                    cy="60"
                                    r="34.5"
                                    fill="none"
                                    stroke="rgba(255,230,170,0.35)"
                                    strokeWidth="0.4"
                                    transform="translate(0.5,1.4)"
                                />
                                <circle
                                    cx="60"
                                    cy="60"
                                    r="32"
                                    fill="none"
                                    stroke="rgba(8,4,0,0.4)"
                                    strokeWidth="0.3"
                                />

                                {/* Decorative stars/dots around the ring (8-fold) */}
                                {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
                                    const rad = (deg * Math.PI) / 180;
                                    const r = 34.5;
                                    const cx = 60 + r * Math.cos(rad);
                                    const cy = 60 + r * Math.sin(rad);
                                    return (
                                        <g key={deg}>
                                            <circle cx={cx} cy={cy} r="1.3" fill="rgba(8,4,0,0.85)" />
                                            <circle cx={cx - 0.4} cy={cy - 0.5} r="0.7" fill="url(#logo-gold)" filter="url(#logo-material)" />
                                        </g>
                                    );
                                })}
                            </g>

                            {/* === RAISED P&L MONOGRAM === */}
                            {/* Cast shadow */}
                            <text
                                x="60"
                                y="69"
                                textAnchor="middle"
                                fontFamily="Georgia, 'Times New Roman', serif"
                                fontSize="32"
                                fontWeight="700"
                                fill="rgba(0,0,0,0.95)"
                                fontStyle="italic"
                                style={{ letterSpacing: "-1.5px" }}
                                transform="translate(1.5, 1.8)"
                            >
                                P<tspan fontSize="22" dx="-2" dy="-3" fontStyle="normal">&</tspan><tspan dx="-2" dy="3">L</tspan>
                            </text>

                            {/* Raised gold metallic letters with PBR material */}
                            <text
                                x="60"
                                y="69"
                                textAnchor="middle"
                                fontFamily="Georgia, 'Times New Roman', serif"
                                fontSize="32"
                                fontWeight="700"
                                fill="url(#logo-gold)"
                                fontStyle="italic"
                                style={{ letterSpacing: "-1.5px" }}
                                filter="url(#logo-material)"
                            >
                                P<tspan fontSize="22" dx="-2" dy="-3" fontStyle="normal">&</tspan><tspan dx="-2" dy="3">L</tspan>
                            </text>

                            {/* Top-edge highlight on letters */}
                            <text
                                x="60"
                                y="69"
                                textAnchor="middle"
                                fontFamily="Georgia, 'Times New Roman', serif"
                                fontSize="32"
                                fontWeight="700"
                                fill="rgba(255,250,225,0.5)"
                                fontStyle="italic"
                                style={{ letterSpacing: "-1.5px", mixBlendMode: "screen" }}
                                transform="translate(-0.6, -0.7)"
                            >
                                P<tspan fontSize="22" dx="-2" dy="-3" fontStyle="normal">&</tspan><tspan dx="-2" dy="3">L</tspan>
                            </text>
                        </svg>

                        {/* Glossy wet sheen — large soft */}
                        <div
                            className="absolute pointer-events-none mix-blend-screen"
                            style={{
                                top: "8%",
                                left: "14%",
                                width: "46%",
                                height: "26%",
                                background: "radial-gradient(ellipse at center, rgba(255,250,225,0.65) 0%, rgba(255,250,225,0) 65%)",
                                filter: "blur(4px)",
                                borderRadius: "50%",
                            }}
                        />

                        {/* Sharp specular hotspot */}
                        <div
                            className="absolute pointer-events-none"
                            style={{
                                top: "16%",
                                left: "26%",
                                width: "10%",
                                height: "5%",
                                background: "radial-gradient(ellipse, rgba(255,255,255,1) 0%, transparent 65%)",
                                filter: "blur(0.4px)",
                            }}
                        />

                        {/* Secondary smaller glint */}
                        <div
                            className="absolute pointer-events-none"
                            style={{
                                top: "30%",
                                left: "18%",
                                width: "5%",
                                height: "3%",
                                background: "radial-gradient(ellipse, rgba(255,255,255,0.85) 0%, transparent 70%)",
                                filter: "blur(0.3px)",
                            }}
                        />
                    </div>
                </button>

                {/* Butterfly bursting out */}
                <div
                    className={cn(
                        "absolute top-[60%] left-[50%] -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none transition-all duration-[3000ms]",
                        isOpen ? "opacity-100" : "opacity-0"
                    )}
                    style={{
                        transform: isOpen ? "translate(-20%, -250%) scale(1.8) rotate(-20deg)" : "translate(-50%, -50%) scale(0.3) rotate(0deg)",
                        transitionTimingFunction: "cubic-bezier(0.25, 0.1, 0.25, 1)",
                    }}
                >
                    <ButterflyFigure
                        className={cn(
                            "transition-opacity duration-[1500ms] delay-[700ms]",
                            isOpen ? "opacity-100 filter drop-shadow-[0_0_15px_rgba(255,183,197,0.6)]" : "opacity-0"
                        )}
                    />
                </div>

            </div>

            {/* Instruction text */}
            {!isOpen && (
                <div className="absolute bottom-6 sm:bottom-10 text-[#a3b893] text-[13px] animate-pulse tracking-[0.35em] font-light opacity-90">
                    봉투의 씰을 터치해 주세요
                </div>
            )}
        </div>
    );
}
