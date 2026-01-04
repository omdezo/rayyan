"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ShoppingBag, Search, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";

export default function Header({ theme = "light" }: { theme?: "light" | "dark" }) {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "الرئيسية", href: "/" },
        { name: "المنتجات", href: "/products" },
        { name: "من نحن", href: "/about" }, // Added for spacing balance
        { name: "اتصل بنا", href: "/contact" },
    ];

    // Helper to determine text color based on state
    const getTextColor = () => {
        if (scrolled) return "text-gray-600 hover:text-primary-600";
        if (theme === "dark") return "text-white/90 hover:text-white";
        return "text-gray-700 hover:text-primary-600";
    };

    const getLogoColor = () => {
        if (scrolled) return "text-gray-800";
        if (theme === "dark") return "text-white";
        return "text-gray-900";
    };

    const getIconColor = () => {
        if (scrolled) return "text-gray-600 hover:text-primary-600 hover:bg-primary-50";
        if (theme === "dark") return "text-white/90 hover:text-white hover:bg-white/10";
        return "text-gray-600 hover:text-primary-600 hover:bg-primary-50";
    };

    return (
        <>
            <motion.header
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5 }}
                className={clsx(
                    "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out",
                    scrolled ? "pt-4" : "pt-0"
                )}
            >
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div
                        className={clsx(
                            "relative flex items-center justify-between transition-all duration-500 rounded-full px-6",
                            scrolled
                                ? "bg-white/80 backdrop-blur-xl shadow-lg shadow-gray-200/20 border border-white/50 py-3 mx-auto max-w-7xl"
                                : "bg-transparent py-6"
                        )}
                    >
                        {/* Logo Section */}
                        <div className="flex items-center gap-3">
                            <Link href="/" className="relative group flex items-center gap-3">
                                <div className={clsx(
                                    "relative overflow-hidden rounded-full border-2 shadow-md transition-all duration-500",
                                    scrolled ? "w-10 h-10 border-primary-400" : (theme === "dark" ? "w-12 h-12 border-white/20" : "w-12 h-12 border-primary-400")
                                )}>
                                    <Image
                                        src="/logo.jpeg"
                                        alt="Logo"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <span className={clsx(
                                    "font-bold tracking-wide transition-all duration-300",
                                    getLogoColor()
                                )}>
                                    ريان <span className={scrolled ? "text-primary-600" : (theme === "dark" ? "text-primary-400" : "text-primary-600")}>للتصميم</span>
                                </span>
                            </Link>
                        </div>

                        {/* Desktop Navigation - Centered & Creative */}
                        <nav className="hidden md:flex absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
                            <ul className="flex items-center gap-1">
                                {navLinks.map((link) => (
                                    <li key={link.name}>
                                        <Link
                                            href={link.href}
                                            className={clsx(
                                                "relative px-5 py-2 rounded-full text-sm font-bold transition-all duration-300 group overflow-hidden",
                                                getTextColor()
                                            )}
                                        >
                                            <span className="relative z-10">{link.name}</span>
                                            <span className="absolute inset-0 bg-primary-50 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center rounded-full -z-0"></span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>

                        {/* Actions Section */}
                        <div className="flex items-center gap-3">
                            <button className={clsx("p-2 rounded-full transition-all duration-300 hidden sm:block", getIconColor())}>
                                <Search className="w-5 h-5" />
                            </button>

                            <div className={clsx("h-6 w-px hidden sm:block", scrolled ? "bg-gray-200" : (theme === "dark" ? "bg-white/20" : "bg-gray-200"))}></div>

                            <button className={clsx("relative p-2 rounded-full transition-all duration-300 group", getIconColor())}>
                                <ShoppingBag className={clsx("transition-all", scrolled ? "w-5 h-5" : "w-6 h-6")} />
                                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white group-hover:scale-110 transition-transform"></span>
                            </button>

                            <div className="hidden sm:flex items-center gap-2">
                                <Link
                                    href="/login"
                                    className={clsx(
                                        "px-4 py-2 rounded-full font-bold text-sm transition-all duration-300",
                                        scrolled
                                            ? "text-gray-600 hover:text-primary-600 hover:bg-primary-50"
                                            : (theme === "dark" ? "text-white hover:bg-white/10" : "text-gray-600 hover:text-primary-600 hover:bg-primary-50")
                                    )}
                                >
                                    تسجيل الدخول
                                </Link>
                                <Link
                                    href="/register"
                                    className={clsx(
                                        "px-5 py-2.5 rounded-full transition-all duration-300 shadow-lg font-bold text-sm",
                                        scrolled
                                            ? "bg-gray-900 text-white hover:bg-primary-600 hover:shadow-primary-600/20 shadow-gray-900/10"
                                            : (theme === "dark"
                                                ? "bg-white text-black hover:bg-primary-400 hover:text-black shadow-white/10"
                                                : "bg-gray-900 text-white hover:bg-primary-600 shadow-gray-900/10")
                                    )}
                                >
                                    حساب جديد
                                </Link>
                            </div>

                            {/* Mobile Menu Toggle */}
                            <button
                                onClick={() => setIsOpen(!isOpen)}
                                className={clsx(
                                    "md:hidden p-2 rounded-lg transition-colors",
                                    getIconColor()
                                )}
                            >
                                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                            </button>
                        </div>
                    </div>
                </div>
            </motion.header>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 md:hidden"
                        />
                        <motion.div
                            initial={{ opacity: 0, y: -20, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -20, scale: 0.95 }}
                            className="fixed top-24 left-4 right-4 bg-white rounded-3xl shadow-2xl z-50 md:hidden overflow-hidden border border-gray-100"
                        >
                            <div className="p-6 space-y-4">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.name}
                                        href={link.href}
                                        onClick={() => setIsOpen(false)}
                                        className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl hover:bg-primary-50 hover:text-primary-600 transition-all group"
                                    >
                                        <span className="font-bold text-lg">{link.name}</span>
                                        <span className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                                            <span className="w-2 h-2 bg-primary-400 rounded-full"></span>
                                        </span>
                                    </Link>
                                ))}
                                <div className="pt-4 mt-4 border-t border-gray-100">
                                    <Link
                                        href="/products"
                                        onClick={() => setIsOpen(false)}
                                        className="block w-full py-4 bg-gray-900 text-white text-center rounded-2xl font-bold text-lg hover:bg-primary-600 transition-colors shadow-lg"
                                    >
                                        تصفح جميع المنتجات
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
