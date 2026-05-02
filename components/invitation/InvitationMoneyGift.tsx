"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Section } from "@/components/ui/section";
import { Copy, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const ACCOUNTS = {
    groom: [
        { name: "홍평강", bank: "국민은행", account: "000-0000-0000-00" },
        { name: "아버지 홍길동", bank: "신한은행", account: "000-0000-0000-00" },
        { name: "어머니 심청이", bank: "우리은행", account: "000-0000-0000-00" },
    ],
    bride: [
        { name: "이나영", bank: "신한은행", account: "000-0000-0000-00" },
        { name: "아버지 이몽룡", bank: "농협은행", account: "000-0000-0000-00" },
        { name: "어머니 성춘향", bank: "하나은행", account: "000-0000-0000-00" },
    ],
};

const AccountCard = ({ name, bank, account }: { name: string, bank: string, account: string }) => {
    const handleCopy = () => {
        navigator.clipboard.writeText(`${bank} ${account}`);
        alert(`${name}님의 계좌번호가 복사되었습니다.`);
    };

    return (
        <div className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
            <div className="text-left">
                <p className="text-sm font-bold text-gray-800">{name}</p>
                <p className="text-xs text-gray-500 mt-0.5">{bank} {account}</p>
            </div>
            <button
                onClick={handleCopy}
                className="flex items-center gap-1 px-3 py-1.5 bg-gray-50 hover:bg-gray-100 rounded-lg text-xs text-gray-600 transition-colors"
            >
                <Copy size={12} />
                복사
            </button>
        </div>
    );
};

export function InvitationMoneyGift() {
    const [openGroom, setOpenGroom] = useState(false);
    const [openBride, setOpenBride] = useState(false);

    return (
        <Section className="py-24 bg-white">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="max-w-md mx-auto px-6 text-center space-y-12"
            >
                <div className="space-y-2">
                    <p className="text-xs text-pink-400 font-medium tracking-widest uppercase">
                        FOR YOUR HEART
                    </p>
                    <h3 className="text-xl font-bold text-gray-900">
                        마음 전하실 곳
                    </h3>
                    <p className="text-sm text-gray-500 break-keep">
                        참석이 어려우신 분들을 위해<br />
                        계좌번호를 남깁니다.
                    </p>
                </div>

                <div className="space-y-4">
                    {/* Groom Side */}
                    <div className="border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
                        <button
                            onClick={() => setOpenGroom(!openGroom)}
                            className="w-full flex items-center justify-between p-5 bg-gray-50 hover:bg-gray-100 transition-colors"
                        >
                            <span className="font-bold text-gray-700">신랑측 계좌번호</span>
                            <ChevronDown className={cn("text-gray-400 transition-transform", openGroom && "rotate-180")} size={20} />
                        </button>
                        <AnimatePresence>
                            {openGroom && (
                                <motion.div
                                    initial={{ height: 0 }}
                                    animate={{ height: "auto" }}
                                    exit={{ height: 0 }}
                                    className="overflow-hidden bg-white"
                                >
                                    <div className="p-5 pt-2">
                                        {ACCOUNTS.groom.map((acc, idx) => (
                                            <AccountCard key={idx} {...acc} />
                                        ))}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Bride Side */}
                    <div className="border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
                        <button
                            onClick={() => setOpenBride(!openBride)}
                            className="w-full flex items-center justify-between p-5 bg-pink-50/50 hover:bg-pink-50 transition-colors"
                        >
                            <span className="font-bold text-gray-700">신부측 계좌번호</span>
                            <ChevronDown className={cn("text-gray-400 transition-transform", openBride && "rotate-180")} size={20} />
                        </button>
                        <AnimatePresence>
                            {openBride && (
                                <motion.div
                                    initial={{ height: 0 }}
                                    animate={{ height: "auto" }}
                                    exit={{ height: 0 }}
                                    className="overflow-hidden bg-white"
                                >
                                    <div className="p-5 pt-2">
                                        {ACCOUNTS.bride.map((acc, idx) => (
                                            <AccountCard key={idx} {...acc} />
                                        ))}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

            </motion.div>
        </Section>
    );
}
