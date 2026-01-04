"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Gamepad2, FileText, MonitorPlay, Sparkles, Zap, PieChart, Layers } from "lucide-react";

export default function HeroParallax() {
    const containerRef = useRef<HTMLDivElement>(null);

    // Mouse interaction
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!containerRef.current) return;
        const { left, top, width, height } = containerRef.current.getBoundingClientRect();
        const x = (e.clientX - left) / width - 0.5;
        const y = (e.clientY - top) / height - 0.5;
        mouseX.set(x);
        mouseY.set(y);
    };

    // Floating Cards Configuration
    const cards = [
        {
            id: 1,
            icon: <Gamepad2 className="w-8 h-8 text-white" />,
            title: "ألعاب تفاعلية",
            color: "bg-purple-500",
            position: "top-20 left-[10%]",
            depth: 30,
            rotation: -10
        },
        {
            id: 2,
            icon: <PieChart className="w-8 h-8 text-white" />,
            title: "عروض تقديمية",
            color: "bg-blue-500",
            position: "top-40 right-[15%]",
            depth: -40,
            rotation: 15
        },
        {
            id: 3,
            icon: <Sparkles className="w-8 h-8 text-white" />,
            title: "قصص ملهمة",
            color: "bg-amber-500",
            position: "bottom-32 left-[20%]",
            depth: 50,
            rotation: 5
        },
        {
            id: 4,
            icon: <Layers className="w-8 h-8 text-white" />,
            title: "قوالب جاهزة",
            color: "bg-emerald-500",
            position: "bottom-20 right-[10%]",
            depth: -30,
            rotation: -8
        },
    ];

    return (
        <section
            ref={containerRef}
            onMouseMove={handleMouseMove}
            className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gray-50 pt-20"
        >
            {/* Background Elements */}
            <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.03] pointer-events-none"></div>
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white/0 via-white/80 to-white pointer-events-none"></div>

            {/* Central Content */}
            <div className="relative z-20 text-center max-w-4xl px-4">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white border border-primary-100 shadow-sm mb-8">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                        <span className="text-gray-600 font-bold text-sm">متاح الآن: مجموعة 2025 الجديدة</span>
                    </div>

                    <h1 className="text-6xl md:text-8xl font-black text-gray-900 mb-8 tracking-tight leading-tight">
                        أطلق العنان <br />
                        <span className="relative inline-block px-4">
                            <span className="relative z-10 text-white">لإبداعك الرقمي</span>
                            <span className="absolute inset-0 bg-primary-600 -skew-x-6 rounded-lg shadow-lg -z-0 transform rotate-2"></span>
                        </span>
                    </h1>

                    <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
                        المتجر الأول في الخليج للمنتجات الرقمية الاحترافية. <br />
                        عروض تقديمية، ألعاب، وقصص مصممة لتلهمك.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <Link
                            href="/products"
                            className="group relative px-10 py-5 bg-gray-900 text-white rounded-full font-bold text-lg overflow-hidden transition-all hover:scale-105 shadow-xl shadow-gray-900/20"
                        >
                            <span className="relative z-10 flex items-center gap-2">
                                تصفح المنتجات
                                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                            </span>
                        </Link>

                        <Link
                            href="/contact"
                            className="px-10 py-5 bg-white border border-gray-200 text-gray-700 rounded-full font-bold text-lg hover:border-primary-600 hover:text-primary-600 transition-all shadow-sm hover:shadow-md"
                        >
                            تواصل معنا
                        </Link>
                    </div>
                </motion.div>
            </div>

            {/* Floating Parallax Cards */}
            {cards.map((card) => (
                <ParallaxCard
                    key={card.id}
                    card={card}
                    mouseX={mouseX}
                    mouseY={mouseY}
                />
            ))}
        </section>
    );
}

function ParallaxCard({ card, mouseX, mouseY }: { card: any, mouseX: any, mouseY: any }) {
    // Parallax transforms
    const x = useTransform(mouseX, [-0.5, 0.5], [card.depth * -1, card.depth]);
    const y = useTransform(mouseY, [-0.5, 0.5], [card.depth * -1, card.depth]);

    // Smooth spring physics
    const springX = useSpring(x, { stiffness: 150, damping: 20 });
    const springY = useSpring(y, { stiffness: 150, damping: 20 });

    return (
        <motion.div
            style={{ x: springX, y: springY, rotate: card.rotation }}
            className={`absolute ${card.position} z-10 hidden lg:block`}
        >
            <motion.div
                whileHover={{ scale: 1.1, rotate: 0, zIndex: 50 }}
                className="relative group cursor-pointer"
            >
                <div className="absolute inset-0 bg-gray-900/10 translate-y-4 translate-x-4 rounded-3xl blur-xl transition-all group-hover:translate-y-6 group-hover:translate-x-6 group-hover:blur-2xl opacity-50"></div>

                <div className="relative w-64 bg-white/80 backdrop-blur-xl border border-white/50 p-6 rounded-3xl shadow-2xl flex items-center gap-4 transition-all duration-300 group-hover:bg-white">
                    <div className={`w-14 h-14 ${card.color} rounded-2xl flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-300`}>
                        {card.icon}
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-900 text-lg">{card.title}</h3>
                        <span className="text-xs font-bold text-primary-600">استكشف الآن</span>
                    </div>

                    <div className="absolute top-1/2 left-4 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0 duration-300">
                        <ArrowLeft className="w-5 h-5 text-gray-400" />
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}
