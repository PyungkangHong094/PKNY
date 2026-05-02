"use client";

import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function CTA() {
    return (
        <Section className="py-32 bg-white text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
                당신의 초대도,<br />기억에 남을 수 있습니다.
            </h2>

            <div className="flex flex-col gap-3 max-w-[200px] mx-auto">
                <Button className="h-14 rounded-full bg-[#FFB7C5] hover:bg-[#FFAEC0] text-white font-bold text-lg shadow-lg shadow-pink-100">
                    우리 청첩장 만들기
                </Button>
                <Link href="/sample" className="w-full">
                    <Button variant="ghost" className="w-full text-gray-500 font-normal">
                        샘플 더 보기
                    </Button>
                </Link>
            </div>
        </Section>
    );
}
