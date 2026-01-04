"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Gamepad2, FileText, MonitorPlay, Sparkles, Zap, PieChart, Layers, Download, Search } from "lucide-react";

export default function HeroLens() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [isHovered, setIsHovered] = useState(false);

    // Mouse position
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    // Smooth mouse for the lens
    const smoothX = useSpring(x, { stiffness: 150, damping: 20 });
    const smoothY = useSpring(y, { stiffness: 150, damping: 20 });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        x.set(e.clientX - rect.left);
        y.set(e.clientY - rect.top);
    };

    // Mock Grid Items
    const gridItems = [
        { icon: <Gamepad2 className="w-8 h-8" />, color: "bg-purple-100 text-purple-600", title: "ألعاب" },
        { icon: <PieChart className="w-8 h-8" />, color: "bg-blue-100 text-blue-600", title: "عروض" },
        { icon: <Sparkles className="w-8 h-8" />, color: "bg-amber-100 text-amber-600", title: "قصص" },
        { icon: <FileText className="w-8 h-8" />, color: "bg-emerald-100 text-emerald-600", title: "تقارير" },
        { icon: <MonitorPlay className="w-8 h-8" />, color: "bg-red-100 text-red-600", title: "ميديا" },
        { icon: <Layers className="w-8 h-8" />, color: "bg-indigo-100 text-indigo-600", title: "قوالب" },
        { icon: <Zap className="w-8 h-8" />, color: "bg-yellow-100 text-yellow-600", title: "أدوات" },
        { icon: <Download className="w-8 h-8" />, color: "bg-cyan-100 text-cyan-600", title: "ملفات" },
    ];

    // Create a repeated grid for the background
    const repeatedGrid = [...gridItems, ...gridItems, ...gridItems, ...gridItems];

    return (
        <section
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gray-50 pt-20 cursor-none"
        >
            {/* 1. The Blurred/Grayscale Background Layer (Always Visible) */}
            <div className="absolute inset-0 grid grid-cols-4 md:grid-cols-6 gap-4 p-4 opacity-20 pointer-events-none">
                {repeatedGrid.map((item, i) => (
                    <div key={i} className="aspect-square rounded-3xl bg-gray-200 flex flex-col items-center justify-center gap-2 grayscale">
                        <div className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center text-gray-500">
                            {item.icon}
                        </div>
                    </div>
                ))}
            </div>

            {/* 2. The Vibrant/Sharp Layer (Revealed by Mask) */}
            <motion.div
                className="absolute inset-0 grid grid-cols-4 md:grid-cols-6 gap-4 p-4 pointer-events-none"
                style={{
                    maskImage: "radial-gradient(circle 250px at var(--mask-x) var(--mask-y), black 100%, transparent 0)",
                    WebkitMaskImage: "radial-gradient(circle 250px at var(--mask-x) var(--mask-y), black 100%, transparent 0)",
                }}
            >
                {/* We use a motion value listener to update CSS variables for the mask */}
                <MaskUpdater x={smoothX} y={smoothY} />

                {repeatedGrid.map((item, i) => (
                    <div key={i} className={`aspect-square rounded-3xl ${item.color} flex flex-col items-center justify-center gap-2 shadow-lg transform scale-105 transition-transform`}>
                        <div className="w-12 h-12 rounded-full bg-white/50 flex items-center justify-center backdrop-blur-sm">
                            {item.icon}
                        </div>
                        <span className="font-bold text-sm">{item.title}</span>
                    </div>
                ))}
            </motion.div>

            {/* 3. The Lens Cursor */}
            <motion.div
                style={{ x: smoothX, y: smoothY }}
                className="fixed top-0 left-0 w-[500px] h-[500px] -translate-x-1/2 -translate-y-1/2 border-2 border-primary-400/30 rounded-full pointer-events-none z-30 hidden md:flex items-center justify-center"
            >
                <div className="absolute inset-0 bg-primary-400/5 rounded-full backdrop-blur-[1px]"></div>
                {/* Decorative ticks on the lens */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-4 bg-primary-400/50"></div>
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-4 bg-primary-400/50"></div>
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-1 bg-primary-400/50"></div>
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-1 bg-primary-400/50"></div>
            </motion.div>

            {/* 4. Central Content (Always on top) */}
            <div className="relative z-40 text-center max-w-4xl px-4 pointer-events-auto">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    className="bg-white/80 backdrop-blur-xl p-12 rounded-[3rem] shadow-2xl border border-white/50"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 text-primary-700 font-bold text-sm mb-6 border border-primary-100">
                        <Search className="w-4 h-4" />
                        <span>اكتشف الجودة الحقيقية</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-black text-gray-900 mb-6 tracking-tight leading-tight">
                        رؤية جديدة <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-primary-400">للمنتجات الرقمية</span>
                    </h1>

                    <p className="text-xl text-gray-600 mb-10 max-w-xl mx-auto leading-relaxed">
                        استخدم "العدسة السحرية" لاستكشاف تفاصيل مكتبتنا الضخمة. <br />
                        كل ما تحتاجه من عروض، ألعاب، وقصص في مكان واحد.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link
                            href="/products"
                            className="w-full sm:w-auto px-10 py-4 bg-gray-900 text-white rounded-full hover:bg-primary-600 transition-all shadow-xl shadow-gray-900/20 hover:shadow-primary-600/30 font-bold text-lg flex items-center justify-center gap-2 group"
                        >
                            <span>تصفح المكتبة</span>
                            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                        </Link>
                        <Link
                            href="/contact"
                            className="w-full sm:w-auto px-10 py-4 bg-transparent border border-gray-300 text-gray-700 rounded-full hover:border-primary-600 hover:text-primary-600 transition-all font-bold text-lg"
                        >
                            تواصل معنا
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

// Helper to update CSS variables for the mask
function MaskUpdater({ x, y }: { x: any, y: any }) {
    useEffect(() => {
        const update = () => {
            document.documentElement.style.setProperty('--mask-x', `${x.get()}px`);
            document.documentElement.style.setProperty('--mask-y', `${y.get()}px`);
        };
        const unsubscribeX = x.on("change", update);
        const unsubscribeY = y.on("change", update);
        return () => {
            unsubscribeX();
            unsubscribeY();
        };
    }, [x, y]);
    return null;
}
