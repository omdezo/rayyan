"use client";

import { useState, useMemo } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import QuickViewModal from "@/components/QuickViewModal";
import { products, categories, countries, Category, Country, Product } from "@/lib/data";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Zap, BookOpen, Gamepad2, LayoutTemplate, Sparkles, MapPin } from "lucide-react";
import clsx from "clsx";

export default function ProductsPage() {
    const [selectedCategory, setSelectedCategory] = useState<Category | "All">("All");
    const [selectedCountry, setSelectedCountry] = useState<Country | "All">("All");
    const [searchQuery, setSearchQuery] = useState("");
    const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

    // Map categories to icons
    const categoryIcons = {
        "AI Games": <Gamepad2 className="w-5 h-5" />,
        "Guidance": <BookOpen className="w-5 h-5" />,
        "General": <LayoutTemplate className="w-5 h-5" />,
        "Stories": <Sparkles className="w-5 h-5" />,
    };

    // Country Themes Configuration
    const countryThemes: Record<string, { flag: string; color: string; bg: string; accent: string }> = {
        "Oman": { flag: "🇴🇲", color: "text-red-600", bg: "bg-red-50", accent: "border-red-200" },
        "Saudi": { flag: "🇸🇦", color: "text-green-600", bg: "bg-green-50", accent: "border-green-200" },
        "UAE": { flag: "🇦🇪", color: "text-emerald-600", bg: "bg-emerald-50", accent: "border-emerald-200" },
        "Qatar": { flag: "🇶🇦", color: "text-rose-700", bg: "bg-rose-50", accent: "border-rose-200" },
        "Bahrain": { flag: "🇧🇭", color: "text-red-500", bg: "bg-red-50", accent: "border-red-200" },
        "Kuwait": { flag: "🇰🇼", color: "text-teal-600", bg: "bg-teal-50", accent: "border-teal-200" },
    };

    const filteredProducts = useMemo(() => {
        return products.filter((product) => {
            const categoryMatch = selectedCategory === "All" || product.category === selectedCategory;
            const countryMatch = selectedCountry === "All" || !product.country || product.country === selectedCountry;
            const searchMatch = product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                product.description.toLowerCase().includes(searchQuery.toLowerCase());
            return categoryMatch && countryMatch && searchMatch;
        });
    }, [selectedCategory, selectedCountry, searchQuery]);

    // Determine current theme based on selection
    const currentTheme = selectedCountry !== "All" ? countryThemes[selectedCountry] : null;

    return (
        <main className={clsx("min-h-screen transition-colors duration-500", currentTheme ? currentTheme.bg : "bg-gray-50")}>
            <Header />

            {/* Hero Section */}
            <div className={clsx(
                "pt-32 pb-10 border-b transition-colors duration-500",
                currentTheme ? "bg-white/50 border-white/20" : "bg-white border-gray-100"
            )}>
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-10">
                        <div>
                            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                                {selectedCountry !== "All" ? `منتجات ${selectedCountry} ${countryThemes[selectedCountry].flag}` : "المتجر"}
                            </h1>
                            <p className="text-gray-500">تصفح أفضل المنتجات الرقمية المختارة بعناية</p>
                        </div>

                        {/* Search Bar */}
                        <div className="relative w-full md:w-96 group">
                            <input
                                type="text"
                                placeholder="ابحث عن منتج..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full px-6 py-3.5 pr-12 rounded-full bg-white/80 border border-gray-200 focus:bg-white focus:ring-2 focus:ring-primary-100 focus:border-primary-500 outline-none transition-all shadow-sm"
                            />
                            <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-primary-500 transition-colors w-5 h-5" />
                        </div>
                    </div>

                    {/* Visual Category Filters */}
                    <div className="flex flex-wrap gap-3 mb-12">
                        <button
                            onClick={() => setSelectedCategory("All")}
                            className={clsx(
                                "px-6 py-3 rounded-2xl flex items-center gap-2 transition-all duration-300 border",
                                selectedCategory === "All"
                                    ? "bg-gray-900 text-white border-gray-900 shadow-lg shadow-gray-900/20 scale-105"
                                    : "bg-white text-gray-600 border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                            )}
                        >
                            <Zap className="w-5 h-5" />
                            <span className="font-bold">الكل</span>
                        </button>
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setSelectedCategory(cat.id)}
                                className={clsx(
                                    "px-6 py-3 rounded-2xl flex items-center gap-2 transition-all duration-300 border",
                                    selectedCategory === cat.id
                                        ? "bg-primary-600 text-white border-primary-600 shadow-lg shadow-primary-600/20 scale-105"
                                        : "bg-white text-gray-600 border-gray-200 hover:border-primary-200 hover:text-primary-600"
                                )}
                            >
                                {categoryIcons[cat.id as keyof typeof categoryIcons]}
                                <span className="font-bold">{cat.name}</span>
                            </button>
                        ))}
                    </div>

                    {/* Enhanced Country Filters */}
                    {(selectedCategory === "All" || selectedCategory === "AI Games" || selectedCategory === "Guidance") && (
                        <div className="mb-8">
                            <div className="flex items-center gap-2 mb-4 text-gray-500">
                                <MapPin className="w-5 h-5" />
                                <span className="font-bold">اختر الدولة:</span>
                            </div>

                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
                                <button
                                    onClick={() => setSelectedCountry("All")}
                                    className={clsx(
                                        "relative overflow-hidden p-4 rounded-2xl border-2 transition-all duration-300 flex flex-col items-center justify-center gap-2 group",
                                        selectedCountry === "All"
                                            ? "bg-gray-900 border-gray-900 text-white shadow-xl scale-105"
                                            : "bg-white border-gray-100 text-gray-600 hover:border-gray-300 hover:shadow-md"
                                    )}
                                >
                                    <span className="text-2xl mb-1">🌍</span>
                                    <span className="font-bold">الجميع</span>
                                </button>

                                {countries.map((country) => {
                                    const theme = countryThemes[country.id];
                                    const isSelected = selectedCountry === country.id;

                                    return (
                                        <button
                                            key={country.id}
                                            onClick={() => setSelectedCountry(country.id)}
                                            className={clsx(
                                                "relative overflow-hidden p-4 rounded-2xl border-2 transition-all duration-300 flex flex-col items-center justify-center gap-2 group",
                                                isSelected
                                                    ? `bg-white ${theme.accent} shadow-xl scale-105 ring-2 ring-offset-2 ring-primary-100`
                                                    : "bg-white border-gray-100 hover:border-gray-200 hover:shadow-lg"
                                            )}
                                        >
                                            <span className="text-4xl mb-1 transform group-hover:scale-110 transition-transform duration-300 filter drop-shadow-sm">
                                                {theme.flag}
                                            </span>
                                            <span className={clsx(
                                                "font-bold transition-colors",
                                                isSelected ? "text-gray-900" : "text-gray-500 group-hover:text-gray-900"
                                            )}>
                                                {country.name}
                                            </span>

                                            {/* Active Indicator */}
                                            {isSelected && (
                                                <motion.div
                                                    layoutId="activeCountry"
                                                    className={clsx("absolute bottom-0 left-0 right-0 h-1.5", theme.bg.replace('bg-', 'bg-gradient-to-r from-transparent via-').replace('-50', '-500 to-transparent'))}
                                                />
                                            )}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Product Grid */}
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {filteredProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        <AnimatePresence mode="popLayout">
                            {filteredProducts.map((product, index) => (
                                <motion.div
                                    key={product.id}
                                    layout
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.3, delay: index * 0.05 }}
                                    onClick={() => setQuickViewProduct(product)}
                                    className="cursor-pointer"
                                >
                                    <ProductCard product={product} />
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-20 text-center">
                        <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm">
                            <Search className="w-10 h-10 text-gray-400" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">لا توجد نتائج</h3>
                        <p className="text-gray-500 mb-8">لم نتمكن من العثور على ما تبحث عنه. حاول تغيير الفلاتر.</p>
                        <button
                            onClick={() => { setSelectedCategory("All"); setSelectedCountry("All"); setSearchQuery(""); }}
                            className="px-8 py-3 bg-gray-900 text-white rounded-full hover:bg-gray-800 transition-colors font-bold"
                        >
                            مسح جميع الفلاتر
                        </button>
                    </div>
                )}
            </div>

            <Footer />

            {/* Quick View Modal */}
            <QuickViewModal
                product={quickViewProduct}
                isOpen={!!quickViewProduct}
                onClose={() => setQuickViewProduct(null)}
            />
        </main>
    );
}
