"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Gamepad2, FileText, Sparkles, Zap, Star, Trophy, Crown } from "lucide-react";
import clsx from "clsx";

export default function HeroBento() {
    return (
        <section className="min-h-[90vh] bg-gray-50 pt-24 pb-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
            <div className="container mx-auto max-w-7xl">
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 grid-rows-3 md:grid-rows-2 gap-4 h-full min-h-[800px] md:min-h-[600px]">

                    {/* 1. Main Title Block (Large) */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="col-span-1 md:col-span-2 lg:col-span-2 row-span-1 md:row-span-2 bg-white rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-gray-100 flex flex-col justify-between relative overflow-hidden group"
                    >
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-primary-100 transition-colors duration-500"></div>

                        <div className="relative z-10">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-900 text-white text-sm font-bold mb-6 w-fit">
                                <Crown className="w-4 h-4 text-primary-400" />
                                <span>المتجر الرقمي #1</span>
                            </div>
                            <h1 className="text-4xl md:text-6xl font-black text-gray-900 leading-tight mb-6">
                                كل ما تحتاجه <br />
                                <span className="text-primary-600">لتبدع وتتميز</span>
                            </h1>
                            <p className="text-gray-500 text-lg md:text-xl max-w-md leading-relaxed mb-8">
                                مكتبة متكاملة من العروض التقديمية، الألعاب التفاعلية، والقصص الملهمة.
                            </p>
                        </div>

                        <div className="relative z-10 flex flex-wrap gap-3">
                            <Link
                                href="/products"
                                className="px-8 py-4 bg-gray-900 text-white rounded-2xl font-bold hover:bg-primary-600 transition-all flex items-center gap-2 shadow-lg shadow-gray-900/10"
                            >
                                <span>تصفح المتجر</span>
                                <ArrowLeft className="w-5 h-5" />
                            </Link>
                            <Link
                                href="/contact"
                                className="px-8 py-4 bg-white border border-gray-200 text-gray-700 rounded-2xl font-bold hover:border-primary-600 hover:text-primary-600 transition-all"
                            >
                                تواصل معنا
                            </Link>
                        </div>
                    </motion.div>

                    {/* 2. Games Block (Medium) */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="col-span-1 md:col-span-1 lg:col-span-1 row-span-1 bg-purple-50 rounded-[2.5rem] p-8 border border-purple-100 flex flex-col justify-between relative overflow-hidden group hover:shadow-xl hover:shadow-purple-100/50 transition-all duration-300 cursor-pointer"
                    >
                        <div className="absolute -right-4 -top-4 w-24 h-24 bg-purple-200 rounded-full blur-2xl opacity-50"></div>
                        <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-4 group-hover:scale-110 transition-transform duration-300">
                            <Gamepad2 className="w-8 h-8 text-purple-600" />
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-1">ألعاب ذكية</h3>
                            <p className="text-purple-700 font-medium text-sm">تجارب تعليمية ممتعة</p>
                        </div>
                        <div className="absolute bottom-4 left-4 w-10 h-10 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 shadow-sm">
                            <ArrowLeft className="w-5 h-5 text-purple-600" />
                        </div>
                    </motion.div>

                    {/* 3. PPT Block (Medium) */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="col-span-1 md:col-span-1 lg:col-span-1 row-span-1 bg-blue-50 rounded-[2.5rem] p-8 border border-blue-100 flex flex-col justify-between relative overflow-hidden group hover:shadow-xl hover:shadow-blue-100/50 transition-all duration-300 cursor-pointer"
                    >
                        <div className="absolute -right-4 -top-4 w-24 h-24 bg-blue-200 rounded-full blur-2xl opacity-50"></div>
                        <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-4 group-hover:scale-110 transition-transform duration-300">
                            <FileText className="w-8 h-8 text-blue-600" />
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-1">عروض PPT</h3>
                            <p className="text-blue-700 font-medium text-sm">قوالب احترافية جاهزة</p>
                        </div>
                        <div className="absolute bottom-4 left-4 w-10 h-10 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 shadow-sm">
                            <ArrowLeft className="w-5 h-5 text-blue-600" />
                        </div>
                    </motion.div>

                    {/* 4. Stories Block (Tall) */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="col-span-1 md:col-span-1 lg:col-span-1 row-span-1 md:row-span-2 bg-amber-50 rounded-[2.5rem] p-8 border border-amber-100 flex flex-col relative overflow-hidden group hover:shadow-xl hover:shadow-amber-100/50 transition-all duration-300 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-5"></div>
                        <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-auto group-hover:scale-110 transition-transform duration-300">
                            <Sparkles className="w-8 h-8 text-amber-600" />
                        </div>

                        <div className="mt-8">
                            <div className="flex -space-x-2 space-x-reverse mb-4">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200"></div>
                                ))}
                                <div className="w-10 h-10 rounded-full border-2 border-white bg-amber-200 flex items-center justify-center text-xs font-bold text-amber-800">+50</div>
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-1">قصص ملهمة</h3>
                            <p className="text-amber-700 font-medium text-sm leading-relaxed">
                                مكتبة متجددة من القصص المصورة والمسموعة للأطفال.
                            </p>
                        </div>
                    </motion.div>

                    {/* 5. Stats/Trust Block (Small) */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="col-span-1 md:col-span-1 lg:col-span-1 row-span-1 bg-gray-900 rounded-[2.5rem] p-8 flex flex-col items-center justify-center text-center relative overflow-hidden group"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-black"></div>
                        <div className="relative z-10">
                            <Trophy className="w-10 h-10 text-primary-400 mx-auto mb-2" />
                            <span className="text-3xl font-black text-white block mb-1">+1000</span>
                            <span className="text-gray-400 text-sm font-bold">عميل سعيد</span>
                        </div>
                    </motion.div>

                    {/* 6. New Arrival Block (Small) */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="col-span-1 md:col-span-1 lg:col-span-1 row-span-1 bg-emerald-50 rounded-[2.5rem] p-8 border border-emerald-100 flex items-center justify-between relative overflow-hidden group cursor-pointer hover:bg-emerald-100 transition-colors"
                    >
                        <div>
                            <span className="bg-emerald-200 text-emerald-800 text-xs font-bold px-2 py-1 rounded-full mb-2 inline-block">جديد</span>
                            <h3 className="text-xl font-bold text-gray-900">باقات المعلمين</h3>
                        </div>
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
                            <Zap className="w-6 h-6 text-emerald-600" />
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
