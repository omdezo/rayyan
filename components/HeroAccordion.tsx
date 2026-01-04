"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Gamepad2, Presentation, BookOpen, Sparkles, ArrowUpRight } from "lucide-react";
import clsx from "clsx";

const panels = [
    {
        id: 1,
        title: "ألعاب ذكية",
        subtitle: "تعلم ومرح",
        description: "ألعاب تفاعلية تعتمد على الذكاء الاصطناعي لتنمية المهارات.",
        icon: <Gamepad2 className="w-8 h-8" />,
        bg: "bg-gradient-to-br from-indigo-600 to-blue-700",
        img: "/grid-pattern.svg",
        link: "/products?category=AI Games"
    },
    {
        id: 2,
        title: "عروض احترافية",
        subtitle: "تميز في عملك",
        description: "قوالب بوربوينت مصممة بعناية لتجعل عرضك لا ينسى.",
        icon: <Presentation className="w-8 h-8" />,
        bg: "bg-gradient-to-br from-emerald-600 to-teal-700",
        img: "/grid-pattern.svg",
        link: "/products?category=General"
    },
    {
        id: 3,
        title: "قصص تفاعلية",
        subtitle: "إلهام وإبداع",
        description: "قصص مصورة ومسموعة تأخذك في رحلة إلى عالم الخيال.",
        icon: <BookOpen className="w-8 h-8" />,
        bg: "bg-gradient-to-br from-rose-600 to-pink-700",
        img: "/grid-pattern.svg",
        link: "/products?category=Stories"
    },
    {
        id: 4,
        title: "موارد تعليمية",
        subtitle: "للمعلمين والطلاب",
        description: "حقائب تدريبية وأدوات مساعدة للعملية التعليمية.",
        icon: <Sparkles className="w-8 h-8" />,
        bg: "bg-gradient-to-br from-amber-500 to-orange-600",
        img: "/grid-pattern.svg",
        link: "/products?category=Guidance"
    },
];

export default function HeroAccordion() {
    const [activePanel, setActivePanel] = useState(0);

    return (
        <section className="relative min-h-[85vh] bg-gray-900 flex flex-col pt-20 overflow-hidden">
            {/* Header Text */}
            <div className="container mx-auto px-4 py-8 text-center relative z-10">
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-3xl md:text-5xl font-bold text-white mb-2"
                >
                    اكتشف <span className="text-primary-400">إبداعك الرقمي</span>
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-gray-400 max-w-xl mx-auto text-sm md:text-base"
                >
                    مرر الفأرة لاستكشاف أقسام المتجر المتنوعة
                </motion.p>
            </div>

            {/* Accordion Container */}
            <div className="flex-grow flex flex-col md:flex-row w-full h-full overflow-hidden">
                {panels.map((panel, index) => {
                    const isActive = activePanel === index;

                    return (
                        <motion.div
                            key={panel.id}
                            layout
                            onClick={() => setActivePanel(index)}
                            onMouseEnter={() => setActivePanel(index)}
                            className={clsx(
                                "relative flex-shrink-0 cursor-pointer overflow-hidden transition-all duration-500 ease-in-out border-b md:border-b-0 md:border-l border-white/10 group",
                                isActive ? "flex-[3] md:flex-[3]" : "flex-[1] md:flex-[1]"
                            )}
                        >
                            {/* Background */}
                            <div className={clsx("absolute inset-0 transition-transform duration-700", panel.bg, isActive ? "scale-100" : "scale-105 opacity-80 group-hover:opacity-100")}>
                                <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-10 mix-blend-overlay"></div>
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                            </div>

                            {/* Content */}
                            <div className="relative h-full w-full p-6 md:p-10 flex flex-col justify-end">

                                {/* Icon (Always visible but moves) */}
                                <motion.div
                                    layout="position"
                                    className={clsx(
                                        "mb-4 w-12 h-12 md:w-16 md:h-16 rounded-2xl flex items-center justify-center backdrop-blur-md border border-white/20 shadow-lg",
                                        isActive ? "bg-white/20 text-white" : "bg-black/20 text-white/70"
                                    )}
                                >
                                    {panel.icon}
                                </motion.div>

                                {/* Text Content */}
                                <div className="relative overflow-hidden">
                                    <motion.h3
                                        layout="position"
                                        className={clsx(
                                            "font-bold text-white mb-2 transition-all duration-300",
                                            isActive ? "text-2xl md:text-4xl" : "text-lg md:text-xl opacity-80"
                                        )}
                                    >
                                        {panel.title}
                                    </motion.h3>

                                    <AnimatePresence mode="wait">
                                        {isActive && (
                                            <motion.div
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: "auto" }}
                                                exit={{ opacity: 0, height: 0 }}
                                                transition={{ duration: 0.3 }}
                                            >
                                                <p className="text-white/80 text-sm md:text-lg mb-6 max-w-md leading-relaxed">
                                                    {panel.description}
                                                </p>

                                                <Link
                                                    href={panel.link}
                                                    className="inline-flex items-center gap-2 px-6 py-3 bg-white text-gray-900 rounded-full font-bold hover:bg-primary-50 transition-colors group/btn"
                                                >
                                                    <span>تصفح القسم</span>
                                                    <ArrowLeft className="w-4 h-4 group-hover/btn:-translate-x-1 transition-transform" />
                                                </Link>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>

                                    {/* Inactive Subtitle */}
                                    {!isActive && (
                                        <motion.p
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            className="text-white/60 text-sm hidden md:block"
                                        >
                                            {panel.subtitle}
                                        </motion.p>
                                    )}
                                </div>

                                {/* Active Indicator Arrow */}
                                <div className={clsx(
                                    "absolute top-6 left-6 transition-all duration-300",
                                    isActive ? "opacity-100 rotate-0" : "opacity-0 -rotate-45"
                                )}>
                                    <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center text-white">
                                        <ArrowUpRight className="w-5 h-5" />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </section>
    );
}
