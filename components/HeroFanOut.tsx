"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, FileText, MonitorPlay, PieChart, Layers, Sparkles, Download, Star } from "lucide-react";

export default function HeroFanOut() {
    const [isHovered, setIsHovered] = useState(false);
    const [activeCard, setActiveCard] = useState<number | null>(null);

    // Mock "Files" to display in the stack
    const cards = [
        { id: 1, title: "عرض تسويقي", type: "PPT", gradient: "from-blue-500 to-blue-600", icon: <PieChart className="w-8 h-8 text-white" />, price: "5.000" },
        { id: 2, title: "لعبة تفاعلية", type: "GAME", gradient: "from-purple-500 to-purple-600", icon: <MonitorPlay className="w-8 h-8 text-white" />, price: "3.500" },
        { id: 3, title: "تقرير سنوي", type: "PDF", gradient: "from-red-500 to-red-600", icon: <FileText className="w-8 h-8 text-white" />, price: "8.000" },
        { id: 4, title: "خطة عمل", type: "DOC", gradient: "from-emerald-500 to-emerald-600", icon: <Layers className="w-8 h-8 text-white" />, price: "4.500" },
        { id: 5, title: "حقيبة تدريبية", type: "ZIP", gradient: "from-orange-500 to-orange-600", icon: <Sparkles className="w-8 h-8 text-white" />, price: "12.000" },
    ];

    return (
        <section
            className="relative min-h-[95vh] flex items-center justify-center overflow-hidden bg-gray-50 pt-20"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => { setIsHovered(false); setActiveCard(null); }}
        >
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.03] pointer-events-none"></div>
            <div className="absolute inset-0 bg-gradient-to-b from-white/0 via-white/50 to-white pointer-events-none"></div>

            {/* Ambient Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-100/30 rounded-full blur-3xl pointer-events-none"></div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col lg:flex-row items-center gap-16 lg:gap-24">

                {/* Text Content */}
                <div className="text-center lg:text-right max-w-2xl lg:w-1/2 order-2 lg:order-1">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-primary-100 shadow-sm mb-8">
                            <span className="relative flex h-3 w-3">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-3 w-3 bg-primary-500"></span>
                            </span>
                            <span className="text-primary-700 font-bold text-sm">مكتبة رقمية متكاملة</span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-8 leading-tight tracking-tight">
                            كل أدواتك الرقمية <br />
                            <span className="relative inline-block">
                                <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-primary-400">بين يديك</span>
                                <span className="absolute bottom-3 left-0 w-full h-4 bg-primary-100/50 -z-0 -rotate-2"></span>
                            </span>
                        </h1>

                        <p className="text-xl text-gray-600 mb-10 leading-relaxed">
                            اكتشف مجموعة حصرية من العروض التقديمية، الألعاب التعليمية، والملفات الاحترافية. صممت لتلهم إبداعك وتوفر وقتك.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                            <Link
                                href="/products"
                                className="w-full sm:w-auto px-10 py-4 bg-gray-900 text-white rounded-full hover:bg-primary-600 transition-all shadow-xl shadow-gray-900/20 hover:shadow-primary-600/30 font-bold text-lg flex items-center justify-center gap-2 group"
                            >
                                <span>تصفح المكتبة</span>
                                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                            </Link>
                            <Link
                                href="/contact"
                                className="w-full sm:w-auto px-10 py-4 bg-white text-gray-700 border border-gray-200 rounded-full hover:border-primary-600 hover:text-primary-600 transition-all font-bold text-lg shadow-sm hover:shadow-md"
                            >
                                طلب تصميم خاص
                            </Link>
                        </div>
                    </motion.div>
                </div>

                {/* The Fan Stack */}
                <div className="relative w-full max-w-md h-[500px] flex items-center justify-center order-1 lg:order-2 perspective-1000">
                    <div className="relative w-72 h-96">
                        {cards.map((card, index) => {
                            const offset = index - 2;
                            const isActive = activeCard === index;

                            // Fan calculations
                            const rotate = isHovered ? offset * 12 : offset * 4;
                            const x = isHovered ? offset * 45 : offset * 8;
                            const y = isHovered ? Math.abs(offset) * 15 : offset * -2;
                            const scale = isActive ? 1.15 : (isHovered ? 1 : 0.95);
                            const zIndex = isActive ? 50 : cards.length - Math.abs(offset);

                            return (
                                <motion.div
                                    key={card.id}
                                    initial={{ rotate: offset * 4, x: offset * 8, y: offset * -2 }}
                                    animate={{
                                        rotate: isActive ? 0 : rotate,
                                        x: isActive ? 0 : x,
                                        y: isActive ? -40 : y,
                                        scale: scale,
                                        zIndex: zIndex
                                    }}
                                    whileHover={{ scale: 1.15, rotate: 0, zIndex: 100, y: -40 }}
                                    onHoverStart={() => setActiveCard(index)}
                                    onHoverEnd={() => setActiveCard(null)}
                                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                                    className={`absolute inset-0 rounded-[2rem] bg-gradient-to-br ${card.gradient} p-1 shadow-2xl cursor-pointer transform-gpu`}
                                >
                                    <div className="h-full w-full bg-white/10 backdrop-blur-md rounded-[1.8rem] border border-white/20 p-6 flex flex-col justify-between relative overflow-hidden">
                                        {/* Shine Effect */}
                                        <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

                                        <div className="flex justify-between items-start">
                                            <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm shadow-inner">
                                                {card.icon}
                                            </div>
                                            <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold text-white backdrop-blur-sm border border-white/10">
                                                {card.type}
                                            </span>
                                        </div>

                                        <div className="space-y-4">
                                            <div className="w-full h-32 bg-black/10 rounded-xl backdrop-blur-sm border border-white/10 flex items-center justify-center">
                                                <span className="text-6xl opacity-20 font-black text-white">{card.type}</span>
                                            </div>

                                            <div>
                                                <h3 className="font-bold text-2xl text-white mb-1">{card.title}</h3>
                                                <div className="flex items-center gap-1 text-white/80 text-sm">
                                                    <Star className="w-3 h-3 fill-current" />
                                                    <Star className="w-3 h-3 fill-current" />
                                                    <Star className="w-3 h-3 fill-current" />
                                                    <Star className="w-3 h-3 fill-current" />
                                                    <Star className="w-3 h-3 fill-current" />
                                                    <span className="mr-1">(5.0)</span>
                                                </div>
                                            </div>

                                            <div className="flex items-center justify-between pt-4 border-t border-white/10">
                                                <span className="text-xl font-bold text-white">{card.price} <span className="text-xs font-normal opacity-80">ر.ع</span></span>
                                                <div className="w-8 h-8 bg-white text-gray-900 rounded-full flex items-center justify-center shadow-lg transform hover:scale-110 transition-transform">
                                                    <ArrowLeft className="w-4 h-4" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
