"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Target, Heart, Zap, Users, ArrowLeft, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-white selection:bg-primary-100 selection:text-primary-900">
            <Header />

            {/* Hero Section - Clean & Bold */}
            <section className="pt-40 pb-20 px-4 sm:px-6 lg:px-8">
                <div className="container mx-auto max-w-6xl text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="text-primary-600 font-bold tracking-wider uppercase mb-4 block">قصتنا</span>
                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-gray-900 mb-8 leading-tight">
                            نصنع <span className="text-primary-500 relative inline-block">
                                الأثر
                                <svg className="absolute w-full h-3 -bottom-1 left-0 text-primary-200 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                                    <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                                </svg>
                            </span> <br />
                            من خلال التصميم
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-500 max-w-3xl mx-auto leading-relaxed">
                            ريان للتصميم هي أكثر من مجرد متجر. نحن مجتمع من المبدعين، المعلمين، والحالمين الذين يؤمنون بقوة المحتوى الرقمي في تغيير العالم.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Image / Video Placeholder - Wide */}
            <section className="px-4 sm:px-6 lg:px-8 mb-32">
                <div className="container mx-auto max-w-7xl">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative aspect-video rounded-[3rem] overflow-hidden shadow-2xl"
                    >
                        <div className="absolute inset-0 bg-gray-900/10"></div>
                        <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
                            <span className="text-gray-400 font-bold text-xl">صورة الفريق / فيديو تعريفي</span>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Values Grid */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-black text-gray-900 mb-4">قيمنا الأساسية</h2>
                        <div className="w-20 h-1.5 bg-primary-500 mx-auto rounded-full"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { title: "الإبداع", desc: "نبتكر حلولاً خارج الصندوق دائماً.", icon: <Zap className="w-8 h-8 text-yellow-500" />, color: "bg-yellow-50" },
                            { title: "الجودة", desc: "لا نقبل بأقل من الامتياز في كل بكسل.", icon: <Star className="w-8 h-8 text-primary-500" />, color: "bg-primary-50" },
                            { title: "الشغف", desc: "نحب ما نعمل، وهذا يظهر في منتجاتنا.", icon: <Heart className="w-8 h-8 text-red-500" />, color: "bg-red-50" },
                        ].map((val, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.2 }}
                                className="bg-white p-10 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100"
                            >
                                <div className={`w-16 h-16 ${val.color} rounded-2xl flex items-center justify-center mb-6`}>
                                    {val.icon}
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-3">{val.title}</h3>
                                <p className="text-gray-500 leading-relaxed text-lg">{val.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
                <div className="container mx-auto max-w-5xl relative">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary-100 rounded-full blur-3xl -z-10 opacity-50"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-100 rounded-full blur-3xl -z-10 opacity-50"></div>

                    <div className="bg-gray-900 rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden">
                        <div className="relative z-10">
                            <h2 className="text-4xl md:text-5xl font-black mb-6">جاهز للبدء؟</h2>
                            <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
                                انضم إلى الآلاف من العملاء السعداء وابدأ رحلتك الإبداعية معنا اليوم.
                            </p>
                            <div className="flex flex-col sm:flex-row justify-center gap-4">
                                <Link
                                    href="/products"
                                    className="px-8 py-4 bg-primary-500 text-gray-900 rounded-xl font-bold text-lg hover:bg-primary-400 transition-all flex items-center justify-center gap-2"
                                >
                                    <span>تصفح المنتجات</span>
                                    <ArrowLeft className="w-5 h-5" />
                                </Link>
                                <Link
                                    href="/contact"
                                    className="px-8 py-4 bg-transparent border border-white/20 text-white rounded-xl font-bold text-lg hover:bg-white/10 transition-all"
                                >
                                    تواصل معنا
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
