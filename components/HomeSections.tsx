"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { ArrowRight, CheckCircle, Zap, Star, MousePointer2 } from "lucide-react";

// --- Marquee Section ---
export function MarqueeSection() {
    return (
        <section className="py-20 bg-[#0F0F0F] overflow-hidden border-y border-white/5">
            <div className="relative flex overflow-x-hidden group">
                <div className="animate-marquee whitespace-nowrap flex gap-8 items-center">
                    {[...Array(2)].map((_, i) => (
                        <div key={i} className="flex gap-8 items-center opacity-50 group-hover:opacity-100 transition-opacity duration-500">
                            <span className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white/20 to-white/5 uppercase tracking-tighter">
                                Creative • Digital • Future • Design •
                            </span>
                            <span className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary-500/20 to-purple-500/20 uppercase tracking-tighter">
                                Innovation • Art • Magic •
                            </span>
                        </div>
                    ))}
                </div>
                <div className="absolute top-0 animate-marquee2 whitespace-nowrap flex gap-8 items-center">
                    {[...Array(2)].map((_, i) => (
                        <div key={i} className="flex gap-8 items-center opacity-50 group-hover:opacity-100 transition-opacity duration-500">
                            <span className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white/20 to-white/5 uppercase tracking-tighter">
                                Creative • Digital • Future • Design •
                            </span>
                            <span className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary-500/20 to-purple-500/20 uppercase tracking-tighter">
                                Innovation • Art • Magic •
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

// --- Parallax Showcase ---
export function ParallaxSection() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    });

    const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
    const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);
    const rotate = useTransform(scrollYProgress, [0, 1], [-5, 5]);

    return (
        <section ref={ref} className="py-32 bg-white relative overflow-hidden">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-black text-gray-900 mb-6"
                    >
                        إبداع <span className="text-primary-600">بلا حدود</span>
                    </motion.h2>
                    <p className="text-xl text-gray-500 max-w-2xl mx-auto">
                        اكتشف مجموعة مختارة من أفضل المنتجات الرقمية التي صممت لتلهمك.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
                    {/* Card 1 - Moves Up */}
                    <motion.div style={{ y: y1 }} className="relative group">
                        <div className="aspect-[3/4] rounded-[2.5rem] overflow-hidden shadow-2xl bg-gray-100 relative">
                            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60 z-10"></div>
                            <div className="absolute bottom-0 left-0 p-8 z-20 text-white">
                                <h3 className="text-2xl font-bold mb-2">تصاميم عصرية</h3>
                                <p className="text-gray-300">قوالب جاهزة للإبداع</p>
                            </div>
                            {/* Placeholder Image */}
                            <div className="w-full h-full bg-blue-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-700">
                                <Zap className="w-20 h-20 text-blue-500 opacity-50" />
                            </div>
                        </div>
                    </motion.div>

                    {/* Card 2 - Static but Rotates */}
                    <motion.div style={{ rotate }} className="relative z-10 md:-mt-20">
                        <div className="aspect-[3/4] rounded-[2.5rem] overflow-hidden shadow-2xl bg-gray-900 relative border-8 border-white">
                            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80 z-10"></div>
                            <div className="absolute bottom-0 left-0 p-8 z-20 text-white">
                                <h3 className="text-2xl font-bold mb-2">ذكاء اصطناعي</h3>
                                <p className="text-gray-300">أدوات المستقبل بين يديك</p>
                            </div>
                            <div className="w-full h-full bg-purple-900 flex items-center justify-center group-hover:scale-110 transition-transform duration-700">
                                <Star className="w-20 h-20 text-purple-400 opacity-50" />
                            </div>
                        </div>
                    </motion.div>

                    {/* Card 3 - Moves Down */}
                    <motion.div style={{ y: y2 }} className="relative group">
                        <div className="aspect-[3/4] rounded-[2.5rem] overflow-hidden shadow-2xl bg-gray-100 relative">
                            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60 z-10"></div>
                            <div className="absolute bottom-0 left-0 p-8 z-20 text-white">
                                <h3 className="text-2xl font-bold mb-2">محتوى تعليمي</h3>
                                <p className="text-gray-300">تعلم بطريقة ممتعة</p>
                            </div>
                            <div className="w-full h-full bg-green-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-700">
                                <MousePointer2 className="w-20 h-20 text-green-500 opacity-50" />
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

// --- Steps Section ---
export function StepsSection() {
    return (
        <section className="py-32 bg-[#0F0F0F] text-white relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('/grid-pattern.svg')] opacity-[0.03]"></div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <div>
                        <motion.h2
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-5xl md:text-6xl font-black mb-8 leading-tight"
                        >
                            كيف تبدأ <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-l from-primary-400 to-purple-400">رحلتك معنا؟</span>
                        </motion.h2>
                        <p className="text-xl text-gray-400 mb-12 leading-relaxed">
                            خطوات بسيطة تفصلك عن امتلاك أفضل المنتجات الرقمية. لقد صممنا تجربة المستخدم لتكون سلسة وسريعة.
                        </p>

                        <div className="space-y-8">
                            {[
                                { title: "تصفح المنتجات", desc: "اختر من بين مئات المنتجات المميزة.", icon: "01" },
                                { title: "أضف للسلة", desc: "عملية شراء آمنة وسريعة.", icon: "02" },
                                { title: "تحميل فوري", desc: "احصل على ملفاتك في ثوانٍ.", icon: "03" },
                            ].map((step, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.2 }}
                                    className="flex items-start gap-6 group"
                                >
                                    <div className="text-4xl font-black text-primary-500/20 group-hover:text-primary-500 transition-colors duration-300">
                                        {step.icon}
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-bold mb-2 group-hover:text-primary-400 transition-colors">{step.title}</h3>
                                        <p className="text-gray-500">{step.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <div className="relative">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="aspect-square rounded-[3rem] bg-gradient-to-br from-primary-500 to-purple-600 p-1 shadow-2xl"
                        >
                            <div className="w-full h-full bg-[#1a1a1a] rounded-[2.9rem] flex items-center justify-center overflow-hidden relative">
                                <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-10"></div>
                                <div className="text-center p-8">
                                    <div className="w-24 h-24 bg-primary-500 rounded-full mx-auto mb-6 flex items-center justify-center animate-bounce">
                                        <ArrowRight className="w-10 h-10 text-white rotate-180" />
                                    </div>
                                    <h3 className="text-3xl font-bold text-white mb-2">ابدأ الآن</h3>
                                    <p className="text-gray-400">انضم إلى مجتمع المبدعين</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
