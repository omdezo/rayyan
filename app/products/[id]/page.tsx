"use client";

import { use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { products } from "@/lib/data";
import { Check, ShieldCheck, Download, CreditCard, ArrowRight, Star } from "lucide-react";
import { motion } from "framer-motion";

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const product = products.find((p) => p.id === id);

    if (!product) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-gray-50">
            <Header />

            <div className="pt-32 pb-20 container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-8">
                    <Link href="/products" className="inline-flex items-center text-gray-500 hover:text-primary-600 transition-colors font-medium">
                        <ArrowRight className="w-5 h-5 ml-2" />
                        العودة للمنتجات
                    </Link>
                </div>

                <div className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden border border-gray-100">
                    <div className="grid grid-cols-1 lg:grid-cols-2">
                        {/* Image Section */}
                        <div className="relative min-h-[500px] bg-gray-100 p-8 lg:p-16 flex items-center justify-center overflow-hidden group">
                            <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-5"></div>

                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5 }}
                                className="relative w-full max-w-md aspect-[4/3] bg-white shadow-2xl rounded-2xl overflow-hidden transform group-hover:scale-105 transition-transform duration-700"
                            >
                                {/* Placeholder Image */}
                                <div className="absolute inset-0 bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center text-primary-300">
                                    <span className="text-8xl font-black opacity-20 tracking-tighter">{product.fileType}</span>
                                </div>
                            </motion.div>

                            {/* Floating Badges */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="absolute top-8 right-8 bg-white/90 backdrop-blur px-5 py-2.5 rounded-full shadow-lg text-primary-700 font-bold flex items-center gap-2 border border-white/50"
                            >
                                <Download className="w-5 h-5" />
                                <span>تحميل فوري</span>
                            </motion.div>
                        </div>

                        {/* Content Section */}
                        <div className="p-8 lg:p-16 flex flex-col justify-center bg-white relative">
                            <div className="mb-6 flex flex-wrap gap-3">
                                <span className="text-primary-700 font-bold bg-primary-50 px-4 py-1.5 rounded-full text-sm border border-primary-100">
                                    {product.category}
                                </span>
                                {product.country && (
                                    <span className="text-gray-600 font-medium bg-gray-100 px-4 py-1.5 rounded-full text-sm border border-gray-200">
                                        {product.country}
                                    </span>
                                )}
                                <span className="text-yellow-600 font-medium bg-yellow-50 px-4 py-1.5 rounded-full text-sm border border-yellow-100 flex items-center gap-1">
                                    <Star className="w-4 h-4 fill-current" />
                                    <span>منتج مميز</span>
                                </span>
                            </div>

                            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                                {product.title}
                            </h1>

                            <p className="text-gray-600 text-lg mb-10 leading-relaxed">
                                {product.description}
                            </p>

                            <div className="flex items-end gap-2 mb-10">
                                <span className="text-5xl font-bold text-primary-600 tracking-tight">
                                    {product.price.toFixed(3)}
                                </span>
                                <span className="text-xl text-gray-500 font-medium mb-2">ر.ع</span>
                            </div>

                            <div className="space-y-5 mb-10 bg-gray-50 p-6 rounded-2xl border border-gray-100">
                                <div className="flex items-center gap-4 text-gray-700">
                                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-green-500">
                                        <Check className="w-6 h-6" />
                                    </div>
                                    <span className="font-medium text-lg">ملف عالي الجودة ({product.fileType})</span>
                                </div>
                                <div className="flex items-center gap-4 text-gray-700">
                                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-green-500">
                                        <ShieldCheck className="w-6 h-6" />
                                    </div>
                                    <span className="font-medium text-lg">دفع آمن 100% ومشفر</span>
                                </div>
                                <div className="flex items-center gap-4 text-gray-700">
                                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-green-500">
                                        <CreditCard className="w-6 h-6" />
                                    </div>
                                    <span className="font-medium text-lg">يدعم Apple Pay و البطاقات البنكية</span>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link
                                    href={`/checkout?product=${product.id}`}
                                    className="flex-1 py-5 bg-primary-600 text-white text-center rounded-2xl hover:bg-primary-700 transition-all shadow-xl shadow-primary-600/30 hover:shadow-primary-600/40 font-bold text-xl"
                                >
                                    شراء الآن
                                </Link>
                                <button className="px-8 py-5 border-2 border-gray-200 text-gray-700 rounded-2xl hover:bg-gray-50 hover:border-gray-300 transition-all font-bold text-lg">
                                    أضف للسلة
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
