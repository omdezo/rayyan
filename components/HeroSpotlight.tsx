"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Gamepad2, FileText, Sparkles, Star } from "lucide-react";

export default function HeroSpotlight() {
    const containerRef = useRef<HTMLDivElement>(null);
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Smooth spotlight movement
    const springConfig = { damping: 25, stiffness: 150 };
    const smoothX = useSpring(mouseX, springConfig);
    const smoothY = useSpring(mouseY, springConfig);

    function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
        const { left, top } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
    }

    const spotlight = useMotionTemplate`radial-gradient(600px circle at ${smoothX}px ${smoothY}px, rgba(212, 175, 55, 0.15), transparent 80%)`;

    const cards = [
        {
            title: "ألعاب تعليمية",
            desc: "تجارب تفاعلية ذكية",
            icon: <Gamepad2 className="w-10 h-10 text-primary-400" />,
            price: "5.000 ر.ع",
            delay: 0.1
        },
        {
            title: "عروض تقديمية",
            desc: "قوالب احترافية جاهزة",
            icon: <FileText className="w-10 h-10 text-blue-400" />,
            price: "8.000 ر.ع",
            delay: 0.2
        },
        {
            title: "قصص رقمية",
            desc: "حكايات ملهمة وممتعة",
            icon: <Sparkles className="w-10 h-10 text-purple-400" />,
            price: "3.000 ر.ع",
            delay: 0.3
        },
    ];

    return (
        <section
            ref={containerRef}
            onMouseMove={handleMouseMove}
            className="relative min-h-[90vh] flex flex-col justify-center overflow-hidden bg-slate-950 pt-20 group"
        >
            {/* Background Grid */}
            <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.05] pointer-events-none"></div>

            {/* The Spotlight Effect */}
            <motion.div
                className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: spotlight }}
            />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-16">

                    {/* Text Content */}
                    <div className="lg:w-1/2 text-right">
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 mb-8">
                                <Star className="w-4 h-4 fill-current" />
                                <span className="font-bold text-sm">الجودة أولاً</span>
                            </div>

                            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
                                المعرض <span className="text-primary-500">الرقمي</span> <br />
                                للمبدعين
                            </h1>

                            <p className="text-xl text-slate-400 mb-10 leading-relaxed max-w-xl">
                                نقدم لك نخبة المنتجات الرقمية في بيئة مصممة خصيصاً لراحتك. تصفح، اختر، وحمل فوراً.
                            </p>

                            <div className="flex flex-wrap gap-4">
                                <Link
                                    href="/products"
                                    className="px-8 py-4 bg-primary-500 text-slate-900 rounded-xl font-bold text-lg hover:bg-primary-400 transition-all shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] flex items-center gap-2"
                                >
                                    <span>دخول المعرض</span>
                                    <ArrowLeft className="w-5 h-5" />
                                </Link>
                                <Link
                                    href="/contact"
                                    className="px-8 py-4 bg-transparent border border-slate-700 text-white rounded-xl font-bold text-lg hover:bg-slate-800 hover:border-slate-600 transition-all"
                                >
                                    تواصل معنا
                                </Link>
                            </div>
                        </motion.div>
                    </div>

                    {/* Spotlight Cards */}
                    <div className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6 perspective-1000">
                        {cards.map((card, idx) => (
                            <SpotlightCard key={idx} card={card} mouseX={mouseX} mouseY={mouseY} />
                        ))}

                        {/* Decorative "More" Card */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="relative h-full min-h-[180px] rounded-3xl border border-slate-800 bg-slate-900/50 p-6 flex items-center justify-center text-center group/card hover:border-primary-500/50 transition-colors cursor-pointer"
                        >
                            <div>
                                <span className="text-4xl font-bold text-slate-700 group-hover/card:text-primary-500 transition-colors">+50</span>
                                <p className="text-slate-500 text-sm mt-2">منتج آخر</p>
                            </div>
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    );
}

function SpotlightCard({ card, mouseX, mouseY }: { card: any, mouseX: any, mouseY: any }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: card.delay }}
            className="group/card relative rounded-3xl border border-slate-800 bg-slate-900/50 p-8 hover:border-primary-500/50 transition-colors duration-300 overflow-hidden"
        >
            {/* Card-specific spotlight */}
            <motion.div
                className="pointer-events-none absolute -inset-px opacity-0 group-hover/card:opacity-100 transition duration-300"
                style={{
                    background: useMotionTemplate`
            radial-gradient(
              300px circle at ${mouseX}px ${mouseY}px,
              rgba(212, 175, 55, 0.1),
              transparent 80%
            )
          `,
                }}
            />

            <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-slate-800 flex items-center justify-center mb-6 group-hover/card:scale-110 transition-transform duration-300 shadow-lg shadow-black/20">
                    {card.icon}
                </div>

                <h3 className="text-xl font-bold text-white mb-2">{card.title}</h3>
                <p className="text-slate-400 text-sm mb-6">{card.desc}</p>

                <div className="flex items-center justify-between pt-4 border-t border-slate-800/50">
                    <span className="text-primary-400 font-bold">{card.price}</span>
                    <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 group-hover/card:bg-primary-500 group-hover/card:text-slate-900 transition-all">
                        <ArrowLeft className="w-4 h-4" />
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
