"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useSpring, useTransform, useMotionValue } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, FileText, Gamepad2, MonitorPlay, Sparkles } from "lucide-react";

export default function Hero3D() {
    const ref = useRef<HTMLDivElement>(null);

    // Mouse position state
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    // Smooth spring animation for mouse movement
    const mouseX = useSpring(x, { stiffness: 150, damping: 15 });
    const mouseY = useSpring(y, { stiffness: 150, damping: 15 });

    // Parallax transforms
    const rotateX = useTransform(mouseY, [-0.5, 0.5], [15, -15]);
    const rotateY = useTransform(mouseX, [-0.5, 0.5], [-15, 15]);

    const cardRotateX = useTransform(mouseY, [-0.5, 0.5], [10, -10]);
    const cardRotateY = useTransform(mouseX, [-0.5, 0.5], [-10, 10]);

    // Floating elements transforms
    const floatX1 = useTransform(mouseX, [-0.5, 0.5], [-30, 30]);
    const floatY1 = useTransform(mouseY, [-0.5, 0.5], [-30, 30]);

    const floatX2 = useTransform(mouseX, [-0.5, 0.5], [40, -40]);
    const floatY2 = useTransform(mouseY, [-0.5, 0.5], [40, -40]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;

        const rect = ref.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;

        const mouseXPos = e.clientX - rect.left;
        const mouseYPos = e.clientY - rect.top;

        const xPct = mouseXPos / width - 0.5;
        const yPct = mouseYPos / height - 0.5;

        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <section
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative min-h-[95vh] flex items-center justify-center overflow-hidden bg-gray-50 pt-20"
        >
            {/* Dynamic Background Grid */}
            <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.03] pointer-events-none"></div>

            {/* Ambient Glows */}
            <motion.div
                style={{ x: floatX2, y: floatY2 }}
                className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-200/30 rounded-full blur-3xl pointer-events-none"
            />
            <motion.div
                style={{ x: floatX1, y: floatY1 }}
                className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary-200/20 rounded-full blur-3xl pointer-events-none"
            />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                {/* Text Content */}
                <div className="text-right order-2 lg:order-1">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-white border border-primary-100 text-primary-700 text-sm font-bold mb-6 shadow-sm">
                            <Sparkles className="w-4 h-4" />
                            <span>المتجر الرقمي الأول في الخليج</span>
                        </span>

                        <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-8 leading-tight tracking-tight">
                            حول أفكارك إلى <br />
                            <span className="relative inline-block">
                                <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-primary-400">واقع رقمي</span>
                                <span className="absolute bottom-2 left-0 w-full h-3 bg-primary-100/50 -z-0 skew-x-12"></span>
                            </span>
                        </h1>

                        <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-xl">
                            اكتشف مكتبة ضخمة من العروض التقديمية الاحترافية، ألعاب الذكاء الاصطناعي، والقصص التفاعلية. صممت لتبهر جمهورك.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center gap-4">
                            <Link
                                href="/products"
                                className="w-full sm:w-auto px-10 py-4 bg-gray-900 text-white rounded-full hover:bg-primary-600 transition-all shadow-xl shadow-gray-900/20 hover:shadow-primary-600/30 font-bold text-lg flex items-center justify-center gap-2 group"
                            >
                                <span>ابدأ التصفح</span>
                                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                            </Link>
                            <Link
                                href="/contact"
                                className="w-full sm:w-auto px-10 py-4 bg-white text-gray-700 border border-gray-200 rounded-full hover:border-primary-600 hover:text-primary-600 transition-all font-bold text-lg shadow-sm hover:shadow-md"
                            >
                                تواصل معنا
                            </Link>
                        </div>
                    </motion.div>
                </div>

                {/* 3D Interactive Elements */}
                <div className="relative h-[500px] flex items-center justify-center order-1 lg:order-2 perspective-1000">
                    <motion.div
                        style={{ rotateX, rotateY, z: 100 }}
                        className="relative w-full max-w-md aspect-square"
                    >
                        {/* Main Card */}
                        <motion.div
                            style={{ rotateX: cardRotateX, rotateY: cardRotateY }}
                            className="absolute inset-0 bg-white rounded-[2.5rem] shadow-2xl shadow-primary-900/10 border border-white/50 backdrop-blur-sm flex flex-col items-center justify-center p-8 z-20"
                        >
                            <div className="w-24 h-24 bg-gradient-to-br from-primary-100 to-primary-50 rounded-3xl flex items-center justify-center mb-6 shadow-inner">
                                <MonitorPlay className="w-12 h-12 text-primary-600" />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">عروض تفاعلية</h3>
                            <p className="text-gray-500 text-center mb-6">قوالب PPT احترافية جاهزة للتعديل</p>
                            <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: "0%" }}
                                    animate={{ width: "70%" }}
                                    transition={{ duration: 1.5, delay: 0.5 }}
                                    className="h-full bg-primary-500 rounded-full"
                                />
                            </div>
                        </motion.div>

                        {/* Floating Elements */}
                        <motion.div
                            style={{ x: floatX1, y: floatY1, z: 50 }}
                            className="absolute -top-10 -right-10 bg-white p-5 rounded-3xl shadow-xl border border-gray-100 z-30"
                        >
                            <Gamepad2 className="w-10 h-10 text-purple-500" />
                        </motion.div>

                        <motion.div
                            style={{ x: floatX2, y: floatY2, z: 30 }}
                            className="absolute -bottom-5 -left-5 bg-white p-5 rounded-3xl shadow-xl border border-gray-100 z-30"
                        >
                            <FileText className="w-10 h-10 text-blue-500" />
                        </motion.div>

                        {/* Decorative Circle */}
                        <div className="absolute inset-0 border-2 border-dashed border-gray-200 rounded-full animate-spin-slow -z-10 opacity-50"></div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
