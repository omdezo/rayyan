import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, FileText, MonitorPlay, ArrowLeft } from "lucide-react";
import { Product } from "@/lib/data";

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    return (
        <div className="group bg-white rounded-3xl overflow-hidden border border-gray-100 hover:border-primary-200 hover:shadow-2xl hover:shadow-gray-200/50 transition-all duration-500 flex flex-col h-full relative">
            {/* Image Container */}
            <div className="relative h-56 w-full bg-gray-50 overflow-hidden group-hover:bg-gray-100 transition-colors duration-500">
                {/* Placeholder for actual image */}
                <div className="absolute inset-0 flex items-center justify-center text-gray-300">
                    {product.fileType === "PPT" ? (
                        <MonitorPlay className="w-16 h-16 group-hover:scale-110 group-hover:text-primary-300 transition-all duration-500" />
                    ) : (
                        <FileText className="w-16 h-16 group-hover:scale-110 group-hover:text-primary-300 transition-all duration-500" />
                    )}
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Badge */}
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold text-primary-700 shadow-sm border border-gray-100">
                    {product.fileType}
                </div>
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col flex-grow">
                <div className="flex-grow">
                    <div className="flex items-center gap-2 mb-3">
                        <span className="text-xs font-bold text-primary-600 bg-primary-50 px-2 py-1 rounded-md">
                            {product.category}
                        </span>
                        {product.country && (
                            <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded-md">
                                {product.country}
                            </span>
                        )}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-primary-600 transition-colors leading-tight">
                        {product.title}
                    </h3>
                    <p className="text-sm text-gray-500 mb-6 line-clamp-2 leading-relaxed">
                        {product.description}
                    </p>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between mt-auto pt-5 border-t border-gray-50">
                    <div className="flex flex-col">
                        <span className="text-xs text-gray-400 mb-0.5">السعر</span>
                        <span className="text-2xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors">
                            {product.price.toFixed(3)} <span className="text-sm font-medium text-gray-400">ر.ع</span>
                        </span>
                    </div>

                    <Link
                        href={`/products/${product.id}`}
                        className="w-12 h-12 flex items-center justify-center bg-gray-50 text-gray-600 rounded-full hover:bg-primary-600 hover:text-white transition-all duration-300 transform group-hover:scale-110 shadow-sm hover:shadow-primary-600/30"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                </div>
            </div>
        </div>
    );
}
