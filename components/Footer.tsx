import Link from "next/link";
import { Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-secondary-900 text-white pt-20 pb-10 border-t border-secondary-800">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-16">
                    {/* Brand */}
                    <div className="col-span-1 md:col-span-2">
                        <h3 className="text-3xl font-bold text-white mb-6">
                            ريان <span className="text-primary-400">للتصميم</span>
                        </h3>
                        <p className="text-gray-400 leading-relaxed max-w-md text-lg">
                            وجهتك الأولى للمنتجات الرقمية التعليمية والترفيهية في سلطنة عمان والخليج. نقدم محتوى عالي الجودة يلبي احتياجاتكم ويرتقي بتطلعاتكم.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-xl font-bold mb-8 text-white">روابط سريعة</h4>
                        <ul className="space-y-4">
                            <li>
                                <Link href="/" className="text-gray-400 hover:text-primary-400 transition-colors flex items-center gap-2 group">
                                    <span className="w-1.5 h-1.5 bg-primary-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                                    الرئيسية
                                </Link>
                            </li>
                            <li>
                                <Link href="/products" className="text-gray-400 hover:text-primary-400 transition-colors flex items-center gap-2 group">
                                    <span className="w-1.5 h-1.5 bg-primary-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                                    المنتجات
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="text-gray-400 hover:text-primary-400 transition-colors flex items-center gap-2 group">
                                    <span className="w-1.5 h-1.5 bg-primary-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                                    اتصل بنا
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-xl font-bold mb-8 text-white">تواصل معنا</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-4 text-gray-400">
                                <Mail className="w-5 h-5 text-primary-400 mt-1" />
                                <span>info@example.com</span>
                            </li>
                            <li className="flex items-start gap-4 text-gray-400">
                                <Phone className="w-5 h-5 text-primary-400 mt-1" />
                                <span className="dir-ltr text-right">+968 1234 5678</span>
                            </li>
                            <li className="flex items-start gap-4 text-gray-400">
                                <MapPin className="w-5 h-5 text-primary-400 mt-1" />
                                <span>مسقط، سلطنة عمان</span>
                            </li>
                        </ul>
                        <div className="flex gap-4 mt-8">
                            <a href="#" className="p-3 bg-secondary-800 rounded-full hover:bg-primary-600 hover:text-white text-gray-400 transition-all duration-300">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-3 bg-secondary-800 rounded-full hover:bg-primary-600 hover:text-white text-gray-400 transition-all duration-300">
                                <Twitter className="w-5 h-5" />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-secondary-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-gray-500 text-sm">
                    <p>© {new Date().getFullYear()} جميع الحقوق محفوظة لريان للتصميم.</p>

                </div>
            </div>
        </footer>
    );
}
