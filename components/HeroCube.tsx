"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useSpring, useMotionValue, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Gamepad2, FileText, Sparkles, MonitorPlay, Box, MousePointerClick } from "lucide-react";

export default function HeroCube() {
    const [isDragging, setIsDragging] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    // Rotation State
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const rotateX = useSpring(y, { stiffness: 100, damping: 20 });
    const rotateY = useSpring(x, { stiffness: 100, damping: 20 });

    // Auto-rotate effect when not interacting
    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (!isDragging) {
            interval = setInterval(() => {
                x.set(x.get() + 0.5);
            }, 20);
        }
        return () => clearInterval(interval);
    }, [isDragging, x]);

    const handleMouseMove = (e: React.MouseEvent) => {
        if (isDragging || !containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const rotateXVal = ((e.clientY - centerY) / (rect.height / 2)) * -20; // Max 20deg tilt
        const rotateYVal = ((e.clientX - centerX) / (rect.width / 2)) * 20;   // Max 20deg tilt

        // We add to the current auto-rotation value to keep it smooth
        // y.set(rotateXVal);
        // x.set(x.get() + (rotateYVal - (x.get() % 360)) * 0.1); 
    };

    return (
        <section
            ref={containerRef}
            className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden bg-gray-900 pt-20 perspective-1000"
            onMouseDown={() => setIsDragging(true)}
            onMouseUp={() => setIsDragging(false)}
            onMouseLeave={() => setIsDragging(false)}
        // onMouseMove={handleMouseMove}
        >
            {/* Background */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gray-800 via-gray-900 to-black"></div>
            <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.05]"></div>

            {/* Content */}
            <div className="relative z-10 text-center mb-16 pointer-events-none">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white mb-6">
                        <Box className="w-4 h-4 text-primary-400" />
                        <span className="font-bold text-sm">أبعاد جديدة للإبداع</span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight">
                        المكعب <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-200">الرقمي</span>
                    </h1>
                    <p className="text-gray-400 text-lg max-w-md mx-auto flex items-center justify-center gap-2">
                        <MousePointerClick className="w-4 h-4" />
                        <span>اسحب المكعب لاستكشاف الأقسام</span>
                    </p>
                </motion.div>
            </div>

            {/* 3D Cube Container */}
            <div className="relative w-64 h-64 md:w-80 md:h-80 cursor-grab active:cursor-grabbing z-20">
                <motion.div
                    style={{
                        rotateX: rotateX,
                        rotateY: rotateY,
                        transformStyle: "preserve-3d"
                    }}
                    drag
                    dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                    dragElastic={0}
                    onDrag={(e, info) => {
                        x.set(x.get() + info.delta.x * 0.5);
                        y.set(y.get() - info.delta.y * 0.5);
                    }}
                    className="w-full h-full relative"
                >
                    {/* Front Face - Games */}
                    <CubeFace
                        translateZ={160}
                        color="bg-purple-600"
                        icon={<Gamepad2 className="w-16 h-16 text-white" />}
                        title="ألعاب"
                        desc="تجارب تفاعلية"
                    />

                    {/* Back Face - Stories */}
                    <CubeFace
                        translateZ={-160}
                        rotateY={180}
                        color="bg-amber-600"
                        icon={<Sparkles className="w-16 h-16 text-white" />}
                        title="قصص"
                        desc="حكايات ملهمة"
                    />

                    {/* Right Face - PPT */}
                    <CubeFace
                        rotateY={90}
                        translateZ={160}
                        color="bg-blue-600"
                        icon={<FileText className="w-16 h-16 text-white" />}
                        title="عروض"
                        desc="قوالب جاهزة"
                    />

                    {/* Left Face - Media */}
                    <CubeFace
                        rotateY={-90}
                        translateZ={160}
                        color="bg-red-600"
                        icon={<MonitorPlay className="w-16 h-16 text-white" />}
                        title="ميديا"
                        desc="وسائط متعددة"
                    />

                    {/* Top Face - Logo/Brand */}
                    <CubeFace
                        rotateX={90}
                        translateZ={160}
                        color="bg-gray-800"
                        icon={<Box className="w-16 h-16 text-primary-400" />}
                        title="المتجر"
                        desc="الرقمي"
                    />

                    {/* Bottom Face - CTA */}
                    <CubeFace
                        rotateX={-90}
                        translateZ={160}
                        color="bg-emerald-600"
                        icon={<ArrowLeft className="w-16 h-16 text-white" />}
                        title="تصفح"
                        desc="كل المنتجات"
                        link="/products"
                    />
                </motion.div>
            </div>

            {/* Shadow */}
            <div className="w-64 h-12 bg-black/50 blur-2xl rounded-[100%] mt-20 transform scale-x-150"></div>

            <div className="mt-12 relative z-10">
                <Link
                    href="/products"
                    className="px-10 py-4 bg-white text-gray-900 rounded-full font-bold text-lg hover:bg-primary-400 hover:text-white transition-all shadow-lg flex items-center gap-2"
                >
                    <span>تصفح المتجر</span>
                    <ArrowLeft className="w-5 h-5" />
                </Link>
            </div>
        </section>
    );
}

function CubeFace({
    rotateX = 0,
    rotateY = 0,
    translateZ = 0,
    color,
    icon,
    title,
    desc,
    link
}: any) {
    const Content = () => (
        <div className={`absolute inset-0 ${color} border-4 border-white/10 flex flex-col items-center justify-center p-6 backface-hidden shadow-inner`}>
            <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
            <div className="relative z-10 transform transition-transform group-hover:scale-110">
                {icon}
            </div>
            <h3 className="relative z-10 text-3xl font-black text-white mt-4">{title}</h3>
            <p className="relative z-10 text-white/80 font-medium">{desc}</p>
        </div>
    );

    return (
        <div
            className="absolute w-full h-full backface-hidden group cursor-pointer hover:brightness-110 transition-all"
            style={{
                transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(${translateZ}px)`
            }}
        >
            {link ? (
                <Link href={link} className="block w-full h-full">
                    <Content />
                </Link>
            ) : (
                <Content />
            )}
        </div>
    );
}
