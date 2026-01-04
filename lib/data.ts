export type Category = "AI Games" | "Guidance" | "General" | "Stories";
export type Country = "Oman" | "Saudi" | "UAE" | "Qatar" | "Bahrain" | "Kuwait";

export interface Product {
    id: string;
    title: string;
    description: string;
    price: number;
    image: string;
    category: Category;
    country?: Country;
    fileType: "PDF" | "PPT";
}

export const products: Product[] = [
    // AI Games - Oman
    {
        id: "1",
        title: "لعبة الذكاء الاصطناعي - النسخة العمانية",
        description: "لعبة تفاعلية ممتعة تعكس الثقافة العمانية باستخدام تقنيات الذكاء الاصطناعي.",
        price: 5.0,
        image: "/placeholder-game-oman.jpg",
        category: "AI Games",
        country: "Oman",
        fileType: "PPT",
    },
    // Guidance - Saudi
    {
        id: "2",
        title: "عرض إرشادي - المملكة العربية السعودية",
        description: "عرض تقديمي شامل للطلاب والمعلمين في المملكة.",
        price: 3.5,
        image: "/placeholder-guide-saudi.jpg",
        category: "Guidance",
        country: "Saudi",
        fileType: "PPT",
    },
    // General
    {
        id: "3",
        title: "قالب عرض احترافي للأعمال",
        description: "تصميم عصري وجذاب مناسب لجميع أنواع العروض التجارية.",
        price: 8.0,
        image: "/placeholder-general.jpg",
        category: "General",
        fileType: "PPT",
    },
    // Stories
    {
        id: "4",
        title: "قصة: رحلة إلى المستقبل",
        description: "قصة مصورة ممتعة للأطفال تعلمهم مبادئ التكنولوجيا.",
        price: 2.0,
        image: "/placeholder-story.jpg",
        category: "Stories",
        fileType: "PDF",
    },
    // AI Games - UAE
    {
        id: "5",
        title: "لعبة التحدي - الإمارات",
        description: "مسابقات وألغاز ممتعة بطابع إماراتي.",
        price: 5.0,
        image: "/placeholder-game-uae.jpg",
        category: "AI Games",
        country: "UAE",
        fileType: "PPT",
    },
];

export const categories: { id: Category; name: string }[] = [
    { id: "AI Games", name: "ألعاب الذكاء الاصطناعي" },
    { id: "Guidance", name: "عروض إرشادية" },
    { id: "General", name: "تصاميم عروض عامة" },
    { id: "Stories", name: "القصص" },
];

export const countries: { id: Country; name: string }[] = [
    { id: "Oman", name: "عمان" },
    { id: "Saudi", name: "السعودية" },
    { id: "UAE", name: "الإمارات" },
    { id: "Qatar", name: "قطر" },
    { id: "Bahrain", name: "البحرين" },
    { id: "Kuwait", name: "الكويت" },
];
