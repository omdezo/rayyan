"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { products } from "@/lib/data";
import { CreditCard, Wallet, Smartphone } from "lucide-react";

function CheckoutContent() {
    const searchParams = useSearchParams();
    const productId = searchParams.get("product");
    const product = products.find((p) => p.id === productId);

    const [paymentMethod, setPaymentMethod] = useState<"card" | "apple" | "paypal">("card");

    if (!product) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-bold text-gray-900">لم يتم اختيار منتج</h2>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Order Summary */}
            <div className="lg:col-span-1 order-2 lg:order-1">
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm sticky top-24">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">ملخص الطلب</h3>
                    <div className="flex items-start gap-4 mb-6 pb-6 border-b border-gray-100">
                        <div className="w-16 h-16 bg-gray-100 rounded-lg flex-shrink-0"></div>
                        <div>
                            <h4 className="font-medium text-gray-900 line-clamp-2">{product.title}</h4>
                            <span className="text-sm text-gray-500">{product.fileType}</span>
                        </div>
                    </div>
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-600">المجموع الفرعي</span>
                        <span className="font-medium">{product.price.toFixed(3)} ر.ع</span>
                    </div>
                    <div className="flex justify-between items-center mb-6">
                        <span className="text-gray-600">الضريبة</span>
                        <span className="font-medium">0.000 ر.ع</span>
                    </div>
                    <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                        <span className="text-lg font-bold text-gray-900">الإجمالي</span>
                        <span className="text-xl font-bold text-primary-600">{product.price.toFixed(3)} ر.ع</span>
                    </div>
                </div>
            </div>

            {/* Checkout Form */}
            <div className="lg:col-span-2 order-1 lg:order-2">
                <div className="bg-white p-6 md:p-8 rounded-2xl border border-gray-100 shadow-sm">
                    <h2 className="text-2xl font-bold text-gray-900 mb-8">إتمام الشراء</h2>

                    <form className="space-y-6">
                        {/* Personal Info */}
                        <section>
                            <h3 className="text-lg font-bold text-gray-900 mb-4">بيانات التواصل</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">الاسم الكامل</label>
                                    <input type="text" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" placeholder="الاسم" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">البريد الإلكتروني</label>
                                    <input type="email" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" placeholder="example@mail.com" />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">رقم الهاتف (واتساب)</label>
                                    <input type="tel" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" placeholder="+968" />
                                </div>
                            </div>
                        </section>

                        {/* Payment Method */}
                        <section>
                            <h3 className="text-lg font-bold text-gray-900 mb-4">طريقة الدفع</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <button
                                    type="button"
                                    onClick={() => setPaymentMethod("card")}
                                    className={`p-4 border rounded-xl flex flex-col items-center justify-center gap-2 transition-all ${paymentMethod === "card"
                                            ? "border-primary-500 bg-primary-50 text-primary-700"
                                            : "border-gray-200 hover:border-gray-300 text-gray-600"
                                        }`}
                                >
                                    <CreditCard className="w-6 h-6" />
                                    <span className="font-medium">بطاقة بنكية</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setPaymentMethod("apple")}
                                    className={`p-4 border rounded-xl flex flex-col items-center justify-center gap-2 transition-all ${paymentMethod === "apple"
                                            ? "border-primary-500 bg-primary-50 text-primary-700"
                                            : "border-gray-200 hover:border-gray-300 text-gray-600"
                                        }`}
                                >
                                    <Smartphone className="w-6 h-6" />
                                    <span className="font-medium">Apple Pay</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setPaymentMethod("paypal")}
                                    className={`p-4 border rounded-xl flex flex-col items-center justify-center gap-2 transition-all ${paymentMethod === "paypal"
                                            ? "border-primary-500 bg-primary-50 text-primary-700"
                                            : "border-gray-200 hover:border-gray-300 text-gray-600"
                                        }`}
                                >
                                    <Wallet className="w-6 h-6" />
                                    <span className="font-medium">PayPal</span>
                                </button>
                            </div>
                        </section>

                        <button
                            type="submit"
                            className="w-full py-4 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-all shadow-lg shadow-primary-600/20 font-bold text-lg mt-8"
                        >
                            دفع {product.price.toFixed(3)} ر.ع
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default function CheckoutPage() {
    return (
        <main className="min-h-screen bg-gray-50">
            <Header />
            <div className="pt-32 pb-20 container mx-auto px-4 sm:px-6 lg:px-8">
                <Suspense fallback={<div className="text-center py-20">جاري التحميل...</div>}>
                    <CheckoutContent />
                </Suspense>
            </div>
            <Footer />
        </main>
    );
}
