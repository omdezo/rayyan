"use client";

import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CheckCircle, Download, Home, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function SuccessPage() {
    return (
        <main className="min-h-screen bg-gray-50">
            <Header />

            <div className="pt-32 pb-20 container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center min-h-[85vh]">
                <div className="max-w-lg w-full bg-white p-10 md:p-14 rounded-[2.5rem] shadow-2xl shadow-primary-900/5 border border-gray-100 text-center relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary-400 via-primary-500 to-primary-600"></div>

                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200, damping: 20 }}
                        className="w-28 h-28 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner"
                    >
                        <CheckCircle className="w-14 h-14" />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <h1 className="text-4xl font-bold text-gray-900 mb-4">تم الدفع بنجاح!</h1>
                        <p className="text-gray-600 mb-10 text-lg leading-relaxed">
                            شكراً لطلبك. تم إرسال رابط التحميل إلى بريدك الإلكتروني بنجاح.
                        </p>

                        <div className="bg-primary-50 p-8 rounded-2xl border border-primary-100 mb-10">
                            <h3 className="font-bold text-gray-900 mb-4 text-lg">ملفاتك جاهزة للتحميل</h3>
                            <button className="w-full py-4 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-all shadow-lg shadow-primary-600/20 flex items-center justify-center gap-3 font-bold text-lg hover:-translate-y-1">
                                <Download className="w-6 h-6" />
                                <span>تحميل الملفات (PDF/PPT)</span>
                            </button>
                        </div>

                        <Link
                            href="/"
                            className="inline-flex items-center gap-2 text-gray-500 hover:text-primary-600 font-bold transition-colors"
                        >
                            <Home className="w-5 h-5" />
                            <span>العودة للرئيسية</span>
                        </Link>
                    </motion.div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
