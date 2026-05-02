"use client";

import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Phone, MessageCircle } from "lucide-react";
import { Card } from "@/components/ui/card";

export function Rsvp() {
    return (
        <Section className="bg-[#FFF0F3]/30 pb-32">
            <div className="text-center mb-10">
                <h2 className="text-xl font-bold text-gray-800">마음 전하실 곳</h2>
                <p className="text-gray-500 mt-2 text-sm">축하의 마음을 담아 전달해 주세요.</p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
                <Card className="flex flex-col items-center justify-center p-4 gap-3 bg-white/60">
                    <span className="text-sm font-bold text-gray-700">신랑에게 연락하기</span>
                    <div className="flex gap-2">
                        <Button variant="ghost" size="icon" className="rounded-full bg-blue-50 text-blue-400 hover:bg-blue-100 w-10 h-10">
                            <Phone className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="rounded-full bg-yellow-50 text-yellow-500 hover:bg-yellow-100 w-10 h-10">
                            <MessageCircle className="w-4 h-4" />
                        </Button>
                    </div>
                </Card>
                <Card className="flex flex-col items-center justify-center p-4 gap-3 bg-white/60">
                    <span className="text-sm font-bold text-gray-700">신부에게 연락하기</span>
                    <div className="flex gap-2">
                        <Button variant="ghost" size="icon" className="rounded-full bg-pink-50 text-pink-400 hover:bg-pink-100 w-10 h-10">
                            <Phone className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="rounded-full bg-yellow-50 text-yellow-500 hover:bg-yellow-100 w-10 h-10">
                            <MessageCircle className="w-4 h-4" />
                        </Button>
                    </div>
                </Card>
            </div>

            <div className="space-y-3">
                <Button className="w-full h-14 text-base rounded-2xl shadow-lg shadow-pink-200/50 bg-[#FFB7C5] hover:bg-[#FFAEC0] text-white font-bold">
                    참석 의사 전달하기
                </Button>
            </div>
        </Section>
    );
}
