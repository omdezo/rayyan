"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Gamepad2, FileText, MonitorPlay, Sparkles, Zap, Globe, Cpu } from "lucide-react";

export default function HeroOrbit() {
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

    // Smooth rotation based on mouse
    const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [20, -20]), { stiffness: 100, damping: 20 });
    const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-20, 20]), { stiffness: 100, damping: 20 });

    // Floating elements
    const items = [
        { icon: <Gamepad2 className="w-8 h-8" />, color: "bg-purple-500", label: "ألعاب", x: -150, y: -100, z: 50, delay: 0 },
        { icon: <FileText className="w-8 h-8" />, color: "bg-blue-500", label: "مستندات", x: 150, y: 100, z: -50, delay: 1 },
        { icon: <MonitorPlay className="w-8 h-8" />, color: "bg-red-500", label: "عروض", x: 180, y: -80, z: 20, delay: 2 },
        { icon: <Sparkles className="w-8 h-8" />, color: "bg-amber-500", label: "إبداع", x: -120, y: 120, z: 80, delay: 3 },
        { icon: <Globe className="w-8 h-8" />, color: "bg-emerald-500", label: "ويب", x: 0, y: -180, z: 0, delay: 4 },
        { icon: <Cpu className="w-8 h-8" />, color: "bg-indigo-500", label: "AI", x: 0, y: 180, z: 0, delay: 5 },
    ];

    return (
        <section
            ref={containerRef}
            onMouseMove={handleMouseMove}
            className="relative min-h-[95vh] flex items-center justify-center overflow-hidden bg-gray-900 perspective-2000"
        >
            {/* Dynamic Background */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gray-800 via-gray-900 to-black"></div>
            <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.05]"></div>

            {/* Central Content */}
            <div className="relative z-20 text-center max-w-4xl px-4 pointer-events-none">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white mb-8 shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                        <Zap className="w-4 h-4 text-primary-400 fill-current" />
                        <span className="font-bold text-sm tracking-wide">الجيل القادم من المنتجات الرقمية</span>
                    </div>

                    <h1 className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tight leading-tight drop-shadow-2xl">
                        عالمك الرقمي <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-primary-200 to-primary-400 animate-gradient-x">اللامتناهي</span>
                    </h1>

                    <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
                        استكشف أبعاداً جديدة من الإبداع. مكتبة شاملة من الأدوات الرقمية المصممة لترتقي بأعمالك إلى مستوى آخر.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pointer-events-auto">
                        <Link
                            href="/products"
                            className="group relative px-10 py-5 bg-white text-gray-900 rounded-full font-bold text-lg overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(255,255,255,0.3)]"
                        >
                            <span className="relative z-10 flex items-center gap-2">
                                تصفح المتجر
                                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                            </span>
                            <div className="absolute inset-0 bg-gradient-to-r from-primary-200 to-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </Link>

                        <Link
                            href="/contact"
                            className="px-10 py-5 bg-transparent border border-white/20 text-white rounded-full font-bold text-lg hover:bg-white/10 hover:border-white/40 transition-all backdrop-blur-sm"
                        >
                            تواصل معنا
                        </Link>
                    </div>
                </motion.div>
            </div>

            {/* 3D Orbiting System */}
            <motion.div
                style={{ rotateX, rotateY }}
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
            >
                {/* Orbital Rings */}
                <div className="absolute w-[600px] h-[600px] border border-white/5 rounded-full animate-[spin_60s_linear_infinite]"></div>
                <div className="absolute w-[800px] h-[800px] border border-white/5 rounded-full animate-[spin_80s_linear_infinite_reverse]"></div>
                <div className="absolute w-[1000px] h-[1000px] border border-white/5 rounded-full animate-[spin_100s_linear_infinite]"></div>

                {/* Floating Items */}
                {items.map((item, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0 }}
                        animate={{
                            opacity: 1,
                            y: [item.y, item.y - 20, item.y],
                            rotate: [0, 10, -10, 0]
                        }}
                        transition={{
                            opacity: { delay: item.delay * 0.2, duration: 1 },
                            y: { repeat: Infinity, duration: 4 + index, ease: "easeInOut" },
                            rotate: { repeat: Infinity, duration: 8, ease: "easeInOut" }
                        }}
                        style={{
                            x: item.x,
                            z: item.z,
                            position: 'absolute'
                        }}
                        className="group pointer-events-auto cursor-pointer"
                    >
                        <div className={`relative w-20 h-20 ${item.color} rounded-2xl flex items-center justify-center shadow-2xl transform transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12`}>
                            <div className="absolute inset-0 bg-white/20 rounded-2xl backdrop-blur-sm"></div>
                            <div className="relative z-10 text-white drop-shadow-md">
                                {item.icon}
                            </div>

                            {/* Label on Hover */}
                            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-white text-sm font-bold opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap border border-white/10">
                                {item.label}
                            </div>

                            {/* Glow Effect */}
                            <div className={`absolute inset-0 ${item.color} blur-xl opacity-40 group-hover:opacity-80 transition-opacity duration-300 -z-10`}></div>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
}
