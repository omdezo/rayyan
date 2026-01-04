"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Gamepad2, Sparkles, Zap, Star, Sticker, Play, Music } from "lucide-react";
import clsx from "clsx";

export default function HeroGenZ() {
    return (
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#0F0F0F] pt-20">
            {/* 1. Dynamic Background Mesh */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-600/30 rounded-full blur-[100px] animate-pulse"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-lime-500/20 rounded-full blur-[100px] animate-pulse delay-1000"></div>
                <div className="absolute top-[40%] left-[40%] w-[30%] h-[30%] bg-pink-500/20 rounded-full blur-[80px] animate-pulse delay-700"></div>
            </div>

            {/* 2. Floating "Stickers" / Elements */}
            <FloatingSticker icon={<Gamepad2 />} color="bg-purple-500" rotate={-12} x="-35vw" y="-20vh" delay={0} />
            <FloatingSticker icon={<Sparkles />} color="bg-yellow-400" rotate={15} x="38vw" y="-15vh" delay={0.5} />
            <FloatingSticker icon={<Zap />} color="bg-lime-400" rotate={-8} x="-30vw" y="25vh" delay={1} />
            <FloatingSticker icon={<Music />} color="bg-pink-500" rotate={10} x="35vw" y="20vh" delay={1.5} />

            <div className="relative z-10 container mx-auto px-4 text-center">

                {/* Badge */}
                <motion.div
                    initial={{ scale: 0, rotate: -10 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                    className="inline-block mb-6"
                >
                    <div className="bg-white text-black px-6 py-2 rounded-full font-black text-sm uppercase tracking-widest border-2 border-black shadow-[4px_4px_0px_0px_rgba(255,255,255,0.3)] transform -rotate-2 hover:rotate-2 transition-transform cursor-default">
                        🚀 For Next-Gen Creators
                    </div>
                </motion.div>

                {/* Main Title */}
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-6xl md:text-8xl font-black text-white mb-8 leading-tight tracking-tight"
                >
                    أطلق العنان <br />
                    <span className="relative inline-block px-4">
                        <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-yellow-400">لخيالك</span>
                        <svg className="absolute w-full h-4 -bottom-1 left-0 text-purple-500" viewBox="0 0 100 10" preserveAspectRatio="none">
                            <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                        </svg>
                    </span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="text-xl md:text-2xl text-gray-300 mb-12 max-w-2xl mx-auto font-medium"
                >
                    المكان الأروع لتحميل الألعاب، القصص، والعروض التقديمية. <br />
                    <span className="text-lime-400 font-bold">صممت لتبهرك!</span> 😎✨
                </motion.p>

                {/* Action Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-6"
                >
                    <Link
                        href="/products"
                        className="relative group w-full sm:w-auto"
                    >
                        <div className="absolute inset-0 bg-purple-600 rounded-2xl translate-y-2 translate-x-2 group-hover:translate-y-3 group-hover:translate-x-3 transition-transform"></div>
                        <div className="relative px-10 py-5 bg-white text-black rounded-2xl font-black text-xl border-2 border-black flex items-center justify-center gap-3 group-hover:-translate-y-1 group-hover:-translate-x-1 transition-transform">
                            <span>تصفح المتجر</span>
                            <Play className="w-6 h-6 fill-black" />
                        </div>
                    </Link>

                    <Link
                        href="/contact"
                        className="w-full sm:w-auto px-10 py-5 bg-transparent text-white border-2 border-white/20 rounded-2xl font-bold text-xl hover:bg-white/10 transition-colors backdrop-blur-sm"
                    >
                        تواصل معنا
                    </Link>
                </motion.div>

                {/* Floating Cards Preview */}
                <div className="mt-20 flex justify-center gap-6 perspective-1000 hidden md:flex">
                    <ProductPreviewCard title="ألعاب" color="bg-purple-500" rotate={-5} delay={0.8} />
                    <ProductPreviewCard title="قصص" color="bg-pink-500" rotate={5} delay={0.9} />
                    <ProductPreviewCard title="عروض" color="bg-blue-500" rotate={-3} delay={1.0} />
                </div>
            </div>
        </section>
    );
}

function FloatingSticker({ icon, color, rotate, x, y, delay }: any) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay, type: "spring", stiffness: 200 }}
            className={`absolute hidden md:flex items-center justify-center w-16 h-16 ${color} rounded-2xl border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] z-20`}
            style={{
                left: `calc(50% + ${x})`,
                top: `calc(50% + ${y})`,
                rotate: rotate
            }}
        >
            <motion.div
                animate={{ y: [0, -10, 0], rotate: [0, 5, -5, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="text-black"
            >
                {icon}
            </motion.div>
        </motion.div>
    );
}

function ProductPreviewCard({ title, color, rotate, delay }: any) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, type: "spring" }}
            whileHover={{ y: -20, rotate: 0, scale: 1.1 }}
            className={`relative w-48 h-64 ${color} rounded-3xl border-4 border-black p-4 flex flex-col justify-between shadow-[8px_8px_0px_0px_rgba(255,255,255,0.2)] cursor-pointer`}
            style={{ rotate }}
        >
            <div className="w-full h-32 bg-black/10 rounded-xl border-2 border-black/10 flex items-center justify-center">
                <Star className="w-10 h-10 text-white" />
            </div>
            <div>
                <h3 className="text-2xl font-black text-white mb-1">{title}</h3>
                <div className="w-full h-2 bg-white/30 rounded-full"></div>
            </div>
        </motion.div>
    );
}
