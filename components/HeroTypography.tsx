"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import clsx from "clsx";

export default function HeroTypography() {
    const [hoveredItem, setHoveredItem] = useState<{ title: string; color: string; icon: string } | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    // Mouse position
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Smooth mouse for the floating image
    const smoothX = useSpring(mouseX, { stiffness: 200, damping: 20 });
    const smoothY = useSpring(mouseY, { stiffness: 200, damping: 20 });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        mouseX.set(e.clientX);
        mouseY.set(e.clientY);
    };

    const keywords = [
        { id: 1, text: "عروض تقديمية", color: "bg-blue-600", icon: "📊", desc: "قوالب احترافية للأعمال" },
        { id: 2, text: "ألعاب تفاعلية", color: "bg-purple-600", icon: "🎮", desc: "تجارب تعليمية ممتعة" },
        { id: 3, text: "قصص ملهمة", color: "bg-amber-600", icon: "📖", desc: "حكايات للأطفال والكبار" },
        { id: 4, text: "موارد تعليمية", color: "bg-emerald-600", icon: "🎓", desc: "أدوات للمعلمين والطلاب" },
    ];

    return (
        <section
            ref={containerRef}
            onMouseMove={handleMouseMove}
            className="relative min-h-[90vh] flex flex-col justify-center overflow-hidden bg-white pt-20"
        >
            {/* Background Texture */}
            <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03] pointer-events-none"></div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="max-w-5xl mx-auto leading-tight">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-5xl md:text-7xl lg:text-8xl font-black text-gray-900 tracking-tighter text-right"
                    >
                        نحن نصنع <br />
                        {keywords.slice(0, 2).map((item) => (
                            <span
                                key={item.id}
                                onMouseEnter={() => setHoveredItem({ title: item.text, color: item.color, icon: item.icon })}
                                onMouseLeave={() => setHoveredItem(null)}
                                className="relative inline-block mx-2 cursor-none group"
                            >
                                <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-b from-gray-900 to-gray-700 transition-colors duration-300 group-hover:text-gray-300">
                                    {item.text}
                                </span>
                                <span className="absolute bottom-4 left-0 w-full h-4 bg-gray-100 -z-0 group-hover:h-full group-hover:bg-black transition-all duration-300 ease-out rounded-lg"></span>
                            </span>
                        ))}
                        <br />
                        و
                        {keywords.slice(2, 4).map((item) => (
                            <span
                                key={item.id}
                                onMouseEnter={() => setHoveredItem({ title: item.text, color: item.color, icon: item.icon })}
                                onMouseLeave={() => setHoveredItem(null)}
                                className="relative inline-block mx-2 cursor-none group"
                            >
                                <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-b from-gray-900 to-gray-700 transition-colors duration-300 group-hover:text-gray-300">
                                    {item.text}
                                </span>
                                <span className="absolute bottom-4 left-0 w-full h-4 bg-gray-100 -z-0 group-hover:h-full group-hover:bg-black transition-all duration-300 ease-out rounded-lg"></span>
                            </span>
                        ))}
                        <br />
                        <span className="text-gray-400">للمبدعين.</span>
                    </motion.h1>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="mt-12 flex flex-col sm:flex-row items-start gap-8"
                    >
                        <p className="text-xl text-gray-500 max-w-xl leading-relaxed">
                            اكتشف مكتبة ضخمة من المنتجات الرقمية المصممة بعناية. <br />
                            كل ما تحتاجه للنجاح في مشروعك القادم، متاح للتحميل الفوري.
                        </p>

                        <Link
                            href="/products"
                            className="group flex items-center gap-4 px-8 py-4 bg-black text-white rounded-full font-bold text-lg hover:bg-primary-600 transition-colors shadow-xl"
                        >
                            <span>تصفح الكل</span>
                            <div className="w-8 h-8 bg-white text-black rounded-full flex items-center justify-center transform group-hover:rotate-45 transition-transform">
                                <ArrowUpRight className="w-5 h-5" />
                            </div>
                        </Link>
                    </motion.div>
                </div>
            </div>

            {/* Floating Reveal Card */}
            <motion.div
                style={{
                    x: smoothX,
                    y: smoothY,
                    translateX: "-50%",
                    translateY: "-50%"
                }}
                className="fixed top-0 left-0 pointer-events-none z-50 hidden md:block"
            >
                <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{
                        scale: hoveredItem ? 1 : 0,
                        opacity: hoveredItem ? 1 : 0,
                        rotate: hoveredItem ? -5 : 0
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    className={clsx(
                        "w-80 h-96 rounded-[2rem] shadow-2xl p-6 flex flex-col justify-between overflow-hidden relative",
                        hoveredItem?.color || "bg-black"
                    )}
                >
                    {/* Abstract Pattern */}
                    <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-20"></div>
                    <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/20 rounded-full blur-3xl"></div>

                    <div className="relative z-10">
                        <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-4xl shadow-inner mb-4">
                            {hoveredItem?.icon}
                        </div>
                        <h3 className="text-3xl font-bold text-white mb-2">{hoveredItem?.title}</h3>
                        <p className="text-white/80 text-lg font-medium">استكشف المجموعة</p>
                    </div>

                    <div className="relative z-10 bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/10">
                        <div className="flex items-center justify-between text-white">
                            <span className="font-bold">45+ منتج</span>
                            <ArrowLeft className="w-5 h-5" />
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </section>
    );
}
