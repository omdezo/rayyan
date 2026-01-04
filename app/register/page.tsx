"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Mail, Lock, User, Eye, EyeOff } from "lucide-react";
import Image from "next/image";

export default function RegisterPage() {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <main className="min-h-screen flex items-center justify-center bg-[#0F0F0F] relative overflow-hidden p-4">
            {/* Background Effects */}
            <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.03]"></div>
            <div className="absolute bottom-[-20%] left-[-10%] w-[60%] h-[60%] bg-primary-600/20 rounded-full blur-[120px] animate-pulse"></div>
            <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-blue-600/20 rounded-full blur-[120px] animate-pulse delay-1000"></div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-[2.5rem] p-8 md:p-10 shadow-2xl relative z-10"
            >
                <div className="text-center mb-8">
                    <Link href="/" className="inline-block mb-6">
                        <div className="w-16 h-16 relative rounded-full border-2 border-white/20 overflow-hidden mx-auto shadow-lg">
                            <Image src="/logo.jpeg" alt="Logo" fill className="object-cover" />
                        </div>
                    </Link>
                    <h1 className="text-3xl font-bold text-white mb-2">انضم إلينا 🚀</h1>
                    <p className="text-gray-400">أنشئ حسابك وابدأ رحلتك الإبداعية</p>
                </div>

                <form className="space-y-5">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-300 mr-1">الاسم الكامل</label>
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="الاسم"
                                className="w-full px-5 py-4 bg-black/20 border border-white/10 rounded-2xl text-white placeholder:text-gray-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all pl-12"
                            />
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-300 mr-1">البريد الإلكتروني</label>
                        <div className="relative">
                            <input
                                type="email"
                                placeholder="name@example.com"
                                className="w-full px-5 py-4 bg-black/20 border border-white/10 rounded-2xl text-white placeholder:text-gray-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all pl-12"
                            />
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-300 mr-1">كلمة المرور</label>
                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="••••••••"
                                className="w-full px-5 py-4 bg-black/20 border border-white/10 rounded-2xl text-white placeholder:text-gray-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all pl-12"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
                            >
                                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full py-4 bg-primary-500 hover:bg-primary-600 text-black font-bold rounded-2xl transition-all transform hover:scale-[1.02] shadow-lg shadow-primary-500/20 flex items-center justify-center gap-2 mt-4"
                    >
                        <span>إنشاء الحساب</span>
                        <ArrowLeft className="w-5 h-5" />
                    </button>
                </form>

                <div className="mt-8 text-center">
                    <p className="text-gray-400">
                        لديك حساب بالفعل؟{" "}
                        <Link href="/login" className="text-white font-bold hover:underline decoration-primary-500 decoration-2 underline-offset-4">
                            سجل دخولك
                        </Link>
                    </p>
                </div>
            </motion.div>
        </main>
    );
}
