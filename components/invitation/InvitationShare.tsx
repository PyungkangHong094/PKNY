"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { MessageCircle, Link as LinkIcon } from "lucide-react";
import Script from "next/script";

// Placeholder Key - Replace with real env variable in production
const KAKAO_KEY = "YOUR_JAVASCRIPT_KEY";

export function InvitationShare() {

    useEffect(() => {
        // Initialize Kakao SDK if available
        if (typeof window !== "undefined" && (window as any).Kakao) {
            if (!(window as any).Kakao.isInitialized()) {
                // (window as any).Kakao.init(KAKAO_KEY); // Uncomment when key is ready
            }
        }
    }, []);

    const handleShare = () => {
        const { Kakao } = window as any;
        if (!Kakao || !Kakao.isInitialized()) {
            alert("카카오톡 공유 기능을 사용할 수 없습니다. (키 미설정)");
            return;
        }

        Kakao.Share.sendDefault({
            objectType: 'feed',
            content: {
                title: '홍평강 ❤️ 이나영 결혼합니다',
                description: '2026년 5월 16일 오후 1시 30분\n더그레이스홀 3층 그랜드볼룸',
                imageUrl: 'https://images.unsplash.com/photo-1511285560982-1356c11d4606?q=80&w=800&auto=format&fit=crop',
                link: {
                    mobileWebUrl: window.location.href,
                    webUrl: window.location.href,
                },
            },
            buttons: [
                {
                    title: '청첩장 보기',
                    link: {
                        mobileWebUrl: window.location.href,
                        webUrl: window.location.href,
                    },
                },
            ],
        });
    };

    return (
        <Section className="pb-24 bg-gray-50">
            <Script
                src="https://t1.kakaocdn.net/kakao_js_sdk/2.7.1/kakao.min.js"
                integrity="sha384-kDljxUXHaJ9xAb2AzRd59KkkjCEpZFrC5IeUbACj8/O6pLbPNsS1YydYos20DBGk"
                crossOrigin="anonymous"
            />

            <div className="max-w-md mx-auto px-6 grid grid-cols-2 gap-3">
                <button
                    onClick={handleShare}
                    className="w-full bg-[#FAE100] hover:bg-[#ebd500] text-[#3C1E1E] font-bold h-14 rounded-xl flex items-center justify-center gap-2 shadow-sm transition-transform active:scale-95"
                >
                    <MessageCircle className="fill-[#3C1E1E]" size={20} />
                    카카오톡 공유
                </button>
                <button
                    onClick={() => {
                        navigator.clipboard.writeText(window.location.href);
                        alert("청첩장 링크가 복사되었습니다.");
                    }}
                    className="w-full bg-white hover:bg-gray-50 text-gray-700 font-bold h-14 rounded-xl flex items-center justify-center gap-2 shadow-sm border border-gray-200 transition-transform active:scale-95"
                >
                    <LinkIcon size={20} />
                    링크 복사
                </button>
            </div>
        </Section>
    );
}
