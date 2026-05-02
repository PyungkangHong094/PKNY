"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, Minus, Plus, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function InvitationRSVP() {
    const [name, setName] = useState("");
    const [side, setSide] = useState<"groom" | "bride" | null>(null);
    const [meal, setMeal] = useState<boolean | null>(null);
    const [count, setCount] = useState(1);
    const [privacy, setPrivacy] = useState(false);

    const [loading, setLoading] = useState(false);
    const [completed, setCompleted] = useState(false);

    const handleSubmit = async () => {
        if (!name || !side || meal === null) {
            alert("성함과 구분, 식사 여부를 모두 입력해주세요.");
            return;
        }
        if (!privacy) {
            alert("개인정보 수집 이용에 동의해주세요.");
            return;
        }

        setLoading(true);

        try {
            const res = await fetch("/api/rsvp", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, side, meal, count, privacy }),
            });

            if (res.ok) {
                setCompleted(true);
            } else {
                alert("전송에 실패했습니다. 다시 시도해주세요.");
            }
        } catch (e) {
            console.error(e);
            alert("오류가 발생했습니다.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Section className="py-24 bg-pink-50/30">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="max-w-md mx-auto px-6"
            >
                <div className="bg-white rounded-[2rem] p-8 shadow-xl shadow-pink-100/50 border border-pink-100 text-center space-y-8">

                    <div className="space-y-2">
                        <p className="text-xs text-pink-400 font-bold tracking-widest uppercase">
                            RSVP
                        </p>
                        <h3 className="text-xl font-bold text-gray-900">
                            참석 여부 전달
                        </h3>
                        <p className="text-sm text-gray-500 break-keep">
                            귀한 걸음 하시는 분들께 부족함 없이 대접할 수 있도록<br />
                            참석 정보를 알려주시면 감사하겠습니다.
                        </p>
                    </div>

                    {!completed ? (
                        <div className="space-y-8 text-left">
                            {/* 1. Name */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">성함</label>
                                <Input
                                    placeholder="성함을 입력해주세요"
                                    value={name}
                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
                                    className="bg-gray-50 border-gray-200 focus:ring-pink-200 h-12"
                                />
                            </div>

                            {/* 2. Side */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">구분</label>
                                <div className="grid grid-cols-2 gap-3">
                                    <button
                                        onClick={() => setSide("groom")}
                                        className={cn(
                                            "py-3 rounded-xl text-sm font-medium transition-all",
                                            side === "groom"
                                                ? "bg-blue-50 text-blue-600 border border-blue-200 ring-1 ring-blue-200"
                                                : "bg-gray-50 text-gray-500 border border-gray-100 hover:bg-gray-100"
                                        )}
                                    >
                                        신랑측
                                    </button>
                                    <button
                                        onClick={() => setSide("bride")}
                                        className={cn(
                                            "py-3 rounded-xl text-sm font-medium transition-all",
                                            side === "bride"
                                                ? "bg-pink-50 text-pink-600 border border-pink-200 ring-1 ring-pink-200"
                                                : "bg-gray-50 text-gray-500 border border-gray-100 hover:bg-gray-100"
                                        )}
                                    >
                                        신부측
                                    </button>
                                </div>
                            </div>

                            {/* 3. Attendee Count */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">참석 인원 (본인 포함)</label>
                                <div className="flex items-center justify-between bg-gray-50 rounded-xl p-2 border border-gray-100">
                                    <button
                                        onClick={() => setCount(Math.max(1, count - 1))}
                                        className="w-10 h-10 flex items-center justify-center bg-white rounded-lg shadow-sm text-gray-600 hover:bg-gray-100 active:scale-95 transition-transform"
                                    >
                                        <Minus size={16} />
                                    </button>
                                    <span className="text-lg font-bold text-gray-900 w-12 text-center">{count}명</span>
                                    <button
                                        onClick={() => setCount(Math.min(10, count + 1))}
                                        className="w-10 h-10 flex items-center justify-center bg-white rounded-lg shadow-sm text-gray-600 hover:bg-gray-100 active:scale-95 transition-transform"
                                    >
                                        <Plus size={16} />
                                    </button>
                                </div>
                            </div>

                            {/* 4. Meal */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">식사 여부</label>
                                <div className="grid grid-cols-2 gap-3">
                                    <button
                                        onClick={() => setMeal(true)}
                                        className={cn(
                                            "py-3 rounded-xl text-sm font-medium transition-all",
                                            meal === true
                                                ? "bg-gray-900 text-white shadow-md ring-2 ring-gray-900 ring-offset-2"
                                                : "bg-gray-50 text-gray-500 border border-gray-100 hover:bg-gray-100"
                                        )}
                                    >
                                        식사 하고 가요 🍚
                                    </button>
                                    <button
                                        onClick={() => setMeal(false)}
                                        className={cn(
                                            "py-3 rounded-xl text-sm font-medium transition-all",
                                            meal === false
                                                ? "bg-gray-900 text-white shadow-md ring-2 ring-gray-900 ring-offset-2"
                                                : "bg-gray-50 text-gray-500 border border-gray-100 hover:bg-gray-100"
                                        )}
                                    >
                                        마음만 전할게요 🙏
                                    </button>
                                </div>
                            </div>

                            {/* 5. Privacy Consent */}
                            <div className="pt-2">
                                <button
                                    onClick={() => setPrivacy(!privacy)}
                                    className="w-full flex items-start gap-3 text-left group"
                                >
                                    <div className={cn(
                                        "w-5 h-5 mt-0.5 rounded border flex items-center justify-center transition-colors",
                                        privacy ? "bg-gray-900 border-gray-900 text-white" : "bg-white border-gray-300 text-transparent"
                                    )}>
                                        <Check size={12} strokeWidth={3} />
                                    </div>
                                    <div className="flex-1">
                                        <p className={cn("text-sm transition-colors", privacy ? "text-gray-900 font-medium" : "text-gray-500")}>
                                            개인정보 수집 및 이용에 동의합니다
                                        </p>
                                        <p className="text-[10px] text-gray-400 mt-1 leading-relaxed">
                                            수집 항목: 성함, 참석 여부<br />
                                            보유 기간: 예식 종료 후 즉시 파기
                                        </p>
                                    </div>
                                </button>
                            </div>

                            {/* Submit */}
                            <Button
                                onClick={handleSubmit}
                                disabled={loading}
                                className={cn(
                                    "w-full font-bold h-12 rounded-xl text-base shadow-lg transition-all",
                                    privacy
                                        ? "bg-pink-400 hover:bg-pink-500 text-white shadow-pink-200 hover:shadow-pink-300"
                                        : "bg-gray-200 text-gray-400 cursor-not-allowed shadow-none"
                                )}
                            >
                                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "참석 의사 전달하기"}
                            </Button>
                        </div>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="py-12 text-center space-y-4"
                        >
                            <div className="w-16 h-16 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-2xl">✓</span>
                            </div>
                            <h4 className="text-lg font-bold text-gray-900">
                                소중한 마음이 전달되었습니다
                            </h4>
                            <p className="text-sm text-gray-500">
                                {meal ? "따뜻한 식사 한 끼 대접하겠습니다." : "축하해주셔서 진심으로 감사합니다."}
                            </p>
                        </motion.div>
                    )}
                </div>
            </motion.div>
        </Section>
    );
}
