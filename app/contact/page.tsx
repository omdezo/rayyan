"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, MessageSquare, ArrowLeft, Instagram, Twitter } from "lucide-react";

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-gray-50 selection:bg-primary-100 selection:text-primary-900">
            <Header theme="dark" />

            {/* Hero Section - Dark & Creative */}
            <section className="relative pt-32 pb-20 overflow-hidden bg-[#0F0F0F] text-white">
                <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.05]"></div>
                <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-primary-600/20 rounded-full blur-[100px] animate-pulse"></div>
                <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[100px] animate-pulse delay-1000"></div>

                <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">
                            لنصنع شيئاً <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-blue-400">عظيماً</span> معاً
                        </h1>
                        <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
                            لديك سؤال؟ اقتراح؟ أو فقط تريد أن تقول مرحباً؟ نحن هنا للاستماع.
                        </p>
                    </motion.div>
                </div>
            </section>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 -mt-10 relative z-20">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">

                    {/* Contact Info Cards */}
                    <div className="lg:col-span-1 space-y-6">
                        <ContactCard
                            icon={<Phone className="w-6 h-6" />}
                            title="اتصل بنا"
                            info="+968 1234 5678"
                            color="bg-primary-50 text-primary-600"
                            delay={0}
                        />
                        <ContactCard
                            icon={<Mail className="w-6 h-6" />}
                            title="البريد الإلكتروني"
                            info="hello@rayan.design"
                            color="bg-blue-50 text-blue-600"
                            delay={0.1}
                        />
                        <ContactCard
                            icon={<MapPin className="w-6 h-6" />}
                            title="الموقع"
                            info="مسقط، سلطنة عمان"
                            color="bg-purple-50 text-purple-600"
                            delay={0.2}
                        />

                        {/* Socials */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            className="bg-gray-900 p-8 rounded-3xl text-white text-center"
                        >
                            <h3 className="font-bold text-xl mb-6">تابعنا على التواصل</h3>
                            <div className="flex justify-center gap-4">
                                <a href="#" className="p-4 bg-white/10 rounded-2xl hover:bg-primary-500 hover:text-black transition-all duration-300">
                                    <Instagram className="w-6 h-6" />
                                </a>
                                <a href="#" className="p-4 bg-white/10 rounded-2xl hover:bg-blue-500 hover:text-white transition-all duration-300">
                                    <Twitter className="w-6 h-6" />
                                </a>
                            </div>
                        </motion.div>
                    </div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="lg:col-span-2"
                    >
                        <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl shadow-gray-200/50 border border-gray-100 relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-32 h-32 bg-primary-50 rounded-br-full -z-0"></div>

                            <div className="relative z-10">
                                <div className="flex items-center gap-3 mb-8">
                                    <div className="w-12 h-12 bg-gray-900 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-gray-900/20">
                                        <MessageSquare className="w-6 h-6" />
                                    </div>
                                    <h2 className="text-3xl font-bold text-gray-900">أرسل رسالة</h2>
                                </div>

                                <form className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <InputGroup label="الاسم" placeholder="الاسم الكامل" />
                                        <InputGroup label="البريد الإلكتروني" placeholder="name@example.com" type="email" />
                                    </div>
                                    <InputGroup label="الموضوع" placeholder="كيف يمكننا مساعدتك؟" />
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-2">الرسالة</label>
                                        <textarea rows={6} className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all focus:bg-white resize-none" placeholder="اكتب تفاصيل رسالتك هنا..."></textarea>
                                    </div>

                                    <button
                                        type="submit"
                                        className="w-full sm:w-auto px-10 py-4 bg-gray-900 text-white rounded-2xl hover:bg-primary-600 transition-all shadow-lg shadow-gray-900/20 font-bold text-lg flex items-center justify-center gap-3 hover:-translate-y-1 group"
                                    >
                                        <span>إرسال الرسالة</span>
                                        <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform rtl:group-hover:-translate-x-1" />
                                    </button>
                                </form>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>

            <Footer />
        </main>
    );
}

function ContactCard({ icon, title, info, color, delay }: any) {
    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay }}
            className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer"
        >
            <div className="flex items-center gap-4">
                <div className={`w-14 h-14 ${color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-sm`}>
                    {icon}
                </div>
                <div>
                    <h3 className="font-bold text-gray-900 text-lg">{title}</h3>
                    <p className="text-gray-500 font-medium dir-ltr text-right">{info}</p>
                </div>
            </div>
        </motion.div>
    );
}

function InputGroup({ label, placeholder, type = "text" }: any) {
    return (
        <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">{label}</label>
            <input
                type={type}
                className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all focus:bg-white"
                placeholder={placeholder}
            />
        </div>
    )
}
