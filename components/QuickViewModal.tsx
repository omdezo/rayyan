"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Check, ShieldCheck, CreditCard, ArrowRight, Download } from "lucide-react";
import Link from "next/link";
import { Product } from "@/lib/data";

interface QuickViewModalProps {
    product: Product | null;
    isOpen: boolean;
    onClose: () => void;
}

export default function QuickViewModal({ product, isOpen, onClose }: QuickViewModalProps) {
    if (!product) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 pointer-events-none"
                    >
                        <div className="bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[2.5rem] shadow-2xl pointer-events-auto relative flex flex-col md:flex-row">

                            {/* Close Button */}
                            <button
                                onClick={onClose}
                                className="absolute top-4 right-4 z-10 p-2 bg-white/50 hover:bg-white rounded-full transition-colors backdrop-blur-md"
                            >
                                <X className="w-6 h-6 text-gray-500" />
                            </button>

                            {/* Image Section */}
                            <div className="w-full md:w-1/2 bg-gray-50 p-8 flex items-center justify-center relative overflow-hidden">
                                <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-5"></div>
                                <div className="relative w-full aspect-[4/3] bg-white shadow-xl rounded-2xl overflow-hidden flex items-center justify-center group">
                                    <div className="absolute inset-0 bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center text-primary-300">
                                        <span className="text-6xl font-black opacity-20 tracking-tighter">{product.fileType}</span>
                                    </div>
                                    <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur px-3 py-1.5 rounded-full shadow-sm text-primary-700 font-bold text-xs flex items-center gap-1">
                                        <Download className="w-3 h-3" />
                                        <span>تحميل فوري</span>
                                    </div>
                                </div>
                            </div>

                            {/* Content Section */}
                            <div className="w-full md:w-1/2 p-8 flex flex-col">
                                <div className="mb-4">
                                    <span className="text-primary-700 font-bold bg-primary-50 px-3 py-1 rounded-full text-xs border border-primary-100">
                                        {product.category}
                                    </span>
                                </div>

                                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 leading-tight">
                                    {product.title}
                                </h2>

                                <p className="text-gray-600 mb-6 leading-relaxed text-sm flex-grow">
                                    {product.description}
                                </p>

                                <div className="space-y-3 mb-8 bg-gray-50 p-4 rounded-xl border border-gray-100">
                                    <div className="flex items-center gap-3 text-gray-700 text-sm">
                                        <Check className="w-4 h-4 text-green-500" />
                                        <span>ملف عالي الجودة ({product.fileType})</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-gray-700 text-sm">
                                        <ShieldCheck className="w-4 h-4 text-green-500" />
                                        <span>دفع آمن 100%</span>
                                    </div>
                                </div>

                                <div className="mt-auto">
                                    <div className="flex items-end gap-2 mb-6">
                                        <span className="text-3xl font-bold text-primary-600">
                                            {product.price.toFixed(3)}
                                        </span>
                                        <span className="text-gray-500 font-medium mb-1">ر.ع</span>
                                    </div>

                                    <div className="flex gap-3">
                                        <Link
                                            href={`/checkout?product=${product.id}`}
                                            className="flex-1 py-3.5 bg-primary-600 text-white text-center rounded-xl hover:bg-primary-700 transition-all shadow-lg shadow-primary-600/20 font-bold"
                                        >
                                            شراء الآن
                                        </Link>
                                        <Link
                                            href={`/products/${product.id}`}
                                            className="px-6 py-3.5 border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-all font-bold flex items-center justify-center"
                                        >
                                            <ArrowRight className="w-5 h-5" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
