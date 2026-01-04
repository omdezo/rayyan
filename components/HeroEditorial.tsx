"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Star, Crown, Sparkles } from "lucide-react";

export default function HeroEditorial() {
    const containerRef = useRef<HTMLDivElement>(null);

    // Mouse Parallax
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
    const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

    const handleMouseMove = (e: React.MouseEvent) => {
        const { clientX, clientY } = e;
        const { innerWidth, innerHeight } = window;
        mouseX.set((clientX / innerWidth - 0.5) * 30);
        mouseY.set((clientY / innerHeight - 0.5) * 30);
    };

    return (
        <section
            ref={containerRef}
            onMouseMove={handleMouseMove}
            className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#050505] text-white pt-20"
        >
            {/* 1. Background Marquee (Slow, Elegant) */}
            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-10 select-none overflow-hidden">
                <MarqueeRow text="DIGITAL EXCELLENCE • PREMIUM ASSETS • CREATIVE SOLUTIONS •" direction={1} speed={20} />
                <MarqueeRow text="UNLIMITED POSSIBILITIES • HIGH QUALITY • PROFESSIONAL DESIGN •" direction={-1} speed={25} />
                <MarqueeRow text="INSPIRE YOUR AUDIENCE • ELEVATE YOUR WORK • DIGITAL ART •" direction={1} speed={22} />
            </div>

            {/* 2. Ambient Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-900/20 rounded-full blur-[120px] pointer-events-none"></div>

            {/* 3. Main Content */}
            <div className="relative z-10 container mx-auto px-4 flex flex-col items-center text-center">

                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="mb-8"
                >
                    <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full border border-primary-500/30 bg-primary-900/10 backdrop-blur-md">
                        <Crown className="w-4 h-4 text-primary-400" />
                        <span className="text-primary-200 text-sm tracking-[0.2em] uppercase font-medium">The Premium Collection</span>
                    </div>
                </motion.div>

                {/* Headline */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-6xl md:text-8xl lg:text-9xl font-serif font-medium tracking-tight mb-8 leading-[0.9]"
                >
                    <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500">Digital</span>
                    <span className="block italic text-primary-500 font-serif">Luxury</span>
                </motion.h1>

                {/* Description */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="max-w-xl text-gray-400 text-lg md:text-xl leading-relaxed mb-12 font-light"
                >
                    اكتشف أرقى المنتجات الرقمية. تصاميم حصرية، جودة لا تضاهى، وتجربة فريدة تليق بمشروعك القادم.
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="flex flex-col sm:flex-row items-center gap-6"
                >
                    <Link
                        href="/products"
                        className="group relative px-12 py-5 bg-white text-black rounded-full overflow-hidden transition-all hover:scale-105"
                    >
                        <span className="relative z-10 font-bold text-lg tracking-wide flex items-center gap-2">
                            تصفح المجموعة
                            <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
                        </span>
                        <div className="absolute inset-0 bg-primary-400 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500 ease-out"></div>
                    </Link>

                    <Link
                        href="/contact"
                        className="px-12 py-5 text-white border border-white/20 rounded-full font-bold text-lg tracking-wide hover:bg-white/5 transition-all backdrop-blur-sm"
                    >
                        تواصل معنا
                    </Link>
                </motion.div>
            </div>

            {/* 4. Floating "Magazine" Cards (Parallax) */}
            <FloatingImage
                src="/grid-pattern.svg"
                alt="Decorative"
                className="absolute top-[15%] left-[10%] w-48 h-64 opacity-40 hidden lg:block border border-white/10 rounded-lg rotate-[-6deg]"
                x={springX}
                y={springY}
                depth={-1}
            />
            <FloatingImage
                src="/grid-pattern.svg"
                alt="Decorative"
                className="absolute bottom-[20%] right-[10%] w-64 h-80 opacity-40 hidden lg:block border border-white/10 rounded-lg rotate-[6deg]"
                x={springX}
                y={springY}
                depth={1.5}
            />

            {/* Grain Overlay */}
            <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.04] pointer-events-none mix-blend-overlay"></div>
        </section>
    );
}

function MarqueeRow({ text, direction, speed }: { text: string, direction: number, speed: number }) {
    return (
        <div className="flex whitespace-nowrap overflow-hidden">
            <motion.div
                animate={{ x: direction > 0 ? [0, -1000] : [-1000, 0] }}
                transition={{ repeat: Infinity, duration: speed, ease: "linear" }}
                className="flex gap-8 text-8xl md:text-9xl font-black text-white/5 uppercase tracking-tighter font-serif"
            >
                {Array(10).fill(text).map((t, i) => (
                    <span key={i}>{t}</span>
                ))}
            </motion.div>
        </div>
    );
}

function FloatingImage({ src, className, x, y, depth }: any) {
    const moveX = useTransform(x, (val: number) => val * depth);
    const moveY = useTransform(y, (val: number) => val * depth);

    return (
        <motion.div
            style={{ x: moveX, y: moveY }}
            className={className}
        >
            <div className="w-full h-full bg-gradient-to-br from-white/10 to-transparent backdrop-blur-md relative overflow-hidden">
                <div className="absolute inset-0 bg-white/5"></div>
                {/* Placeholder for actual image */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <Star className="w-12 h-12 text-white/20" />
                </div>
            </div>
        </motion.div>
    );
}
