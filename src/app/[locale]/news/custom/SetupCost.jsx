'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Calculator,
    Building2,
    Headphones,
    CheckCircle,
    ChevronDown,
    Phone,
    MessageCircle,
    FileText,
    TrendingUp,
    Clock,
    Shield,
    Target,
    Layers,
    BarChart3,
    Lightbulb,
    Truck,
    Key,
    Hammer,
    Sparkles,
    ArrowDown,
    CircleDollarSign,
    Ruler,
    Palette,
    Cpu,
    Banknote,
    Timer,
    Rocket,
    Coins,
    PieChart,
    MapPin,
    Zap,
    BadgeCheck,
    ChevronRight,
    Gem,
    Crown,
    ArrowUpRight,
    Package
} from 'lucide-react';
import PhoneModal from '@/app/components/PhoneModal/PhoneModal';

const SetupCost = ({ locale }) => {
    const { t: tProducts } = useTranslation('products');
    const [openFaq, setOpenFaq] = useState(null);
    const [activeStep, setActiveStep] = useState(0);
    const [showPhoneModal, setShowPhoneModal] = useState(false);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    // Calculator State
    const [spaceSize, setSpaceSize] = useState(250);
    const [qualityLevel, setQualityLevel] = useState(1);

    // Auto-advance roadmap
    useEffect(() => {
        const interval = setInterval(() => {
            setActiveStep((prev) => (prev + 1) % 6);
        }, 4000);
        return () => clearInterval(interval);
    }, []);

    const costPerMeter = qualityLevel === 0 ? 15 : qualityLevel === 1 ? 22 : 35;
    const totalInvestment = Math.round(spaceSize * costPerMeter);
    const monthlyRevenue = Math.round(spaceSize * (qualityLevel === 0 ? 0.5 : qualityLevel === 1 ? 0.8 : 1.2));
    const monthlyProfit = Math.round(monthlyRevenue * 0.7);
    const roiMonths = Math.round(totalInvestment / monthlyProfit);

    const qualityOptions = [
        { id: 0, name: 'اکونومی', desc: 'تجهیزات پایه', icon: '💰' },
        { id: 1, name: 'استاندارد', desc: 'توصیه شده', recommended: true, icon: '⭐' },
        { id: 2, name: 'لاکچری', desc: 'بالاترین کیفیت', icon: '👑' }
    ];

    const roadmapSteps = [
        { icon: Target, title: 'تحقیق بازار', duration: '۲-۴ هفته', tasks: ['تحلیل رقبا', 'انتخاب موقعیت', 'بررسی جمعیت هدف'] },
        { icon: Key, title: 'تهیه ملک و مجوز', duration: '۴-۸ هفته', tasks: ['قرارداد اجاره', 'مجوز کسب', 'تأییدیه آتش‌نشانی'] },
        { icon: Ruler, title: 'طراحی و معماری', duration: '۲-۳ هفته', tasks: ['طراحی ۳D رایگان', 'جانمایی تجهیزات', 'نقشه تأسیسات'] },
        { icon: Hammer, title: 'اجرای زیرساخت', duration: '۴-۶ هفته', tasks: ['برق‌کشی صنعتی', 'سیستم تهویه', 'دکوراسیون'] },
        { icon: Truck, title: 'نصب تجهیزات', duration: '۲-۴ هفته', tasks: ['تحویل دستگاه‌ها', 'نصب و راه‌اندازی', 'تست نهایی'] },
        { icon: Rocket, title: 'افتتاح', duration: '۱ هفته', tasks: ['آموزش پرسنل', 'کمپین افتتاحیه', 'شروع فعالیت'] }
    ];

    const faqData = [
        {
            question: "حداقل سرمایه لازم برای خانه بازی چقدر است؟",
            answer: "حداقل سرمایه برای یک خانه بازی کوچک ۱۰۰ متری حدود ۱.۵ میلیارد تومان است. این شامل تجهیزات پایه، دکور ساده و هزینه‌های راه‌اندازی می‌شود. برای یک مجموعه استاندارد، بودجه ۳-۵ میلیارد توصیه می‌شود."
        },
        {
            question: "هزینه ساخت شهربازی سرپوشیده چقدر است؟",
            answer: "هزینه ساخت شهربازی سرپوشیده بسته به متراژ، موقعیت و سطح تجهیزات از ۲ تا ۱۵ میلیارد تومان متغیر است. به طور متوسط هر متر مربع بین ۱۵ تا ۳۵ میلیون تومان هزینه دارد."
        },
        {
            question: "زمان بازگشت سرمایه شهربازی چقدر است؟",
            answer: "با مدیریت صحیح و انتخاب تجهیزات پرسود مانند لیزرتگ و اتاق فرار، بازگشت سرمایه بین ۱۲ تا ۲۴ ماه است. تجهیزات مدرن با هزینه نگهداری پایین، ROI بهتری دارند."
        },
        {
            question: "آیا فان‌تک طرح توجیهی ارائه می‌دهد؟",
            answer: "بله، تیم مشاوره فان‌تک برای هر پروژه یک طرح توجیهی اختصاصی شامل برآورد هزینه‌ها، پیش‌بینی درآمد، تحلیل بازار و زمان‌بندی اجرا ارائه می‌دهد. این خدمت برای مشتریان جدی کاملاً رایگان است."
        },
        {
            question: "چه مجوزهایی برای شهربازی لازم است؟",
            answer: "مجوزهای اصلی شامل پروانه کسب از اتحادیه، تأییدیه آتش‌نشانی، و در برخی موارد مجوز بهداشت است. فان‌تک در فرآیند اخذ مجوزها مشاوره رایگان می‌دهد."
        }
    ];

    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqData.map((faq) => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": { "@type": "Answer", "text": faq.answer }
        }))
    };

    const articleSchema = {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": "هزینه راه‌اندازی شهربازی سرپوشیده | لیست قیمت ۱۴۰۵",
        "image": "https://funtec.ir/setup-cost-plan.webp",
        "author": {
            "@type": "Organization",
            "name": "فان تک"
        },
        "publisher": {
            "@type": "Organization",
            "name": "فان تک",
            "logo": {
                "@type": "ImageObject",
                "url": "https://funtec.ir/logo.png"
            }
        },
        "datePublished": "2024-06-20",
        "dateModified": "2026-01-30",
        "description": "راهنمای جامع هزینه راه‌اندازی شهربازی سرپوشیده و خانه بازی در سال ۱۴۰۵. بررسی دقیق سرمایه لازم، سودآوری و بازگشت سرمایه."
    };

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": 1,
                "name": "خانه",
                "item": "https://funtec.ir/fa"
            },
            {
                "@type": "ListItem",
                "position": 2,
                "name": "اخبار و مقالات",
                "item": "https://funtec.ir/fa/news"
            },
            {
                "@type": "ListItem",
                "position": 3,
                "name": "هزینه راه‌اندازی شهربازی",
                "item": "https://funtec.ir/fa/news/هزینه-راه-اندازی-شهربازی-سرپوشیده"
            }
        ]
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />

            <div dir="rtl" className="min-h-screen bg-slate-950 text-white">

                {/* Hero Section */}
                <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
                    {/* Background Image */}
                    <div className="absolute inset-0 z-0">
                        <Image
                            src="/setup-cost-plan.webp"
                            alt="هزینه راه اندازی شهربازی سرپوشیده"
                            fill
                            className="object-cover"
                            priority
                        />
                        <div className="absolute inset-0 bg-slate-950/80" />
                        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/50 via-transparent to-slate-950" />
                    </div>

                    {/* Decorative Glows */}
                    <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-violet-500/20 rounded-full blur-[120px] z-0" />
                    <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-[100px] z-0" />

                    {/* Content */}
                    <div className="relative z-10 w-full max-w-6xl mx-auto px-4 py-20">
                        <div className="text-center">
                            {/* Badge */}
                            <div className="inline-flex items-center gap-2 px-5 py-2.5 mb-8 rounded-full bg-violet-500/10 border border-violet-500/30 backdrop-blur-sm">
                                <TrendingUp className="w-5 h-5 text-violet-400" />
                                <span className="text-sm font-semibold text-violet-300">گزارش سرمایه‌گذاری ۱۴۰۵</span>
                            </div>

                            {/* Title */}
                            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight">
                                <span className="block text-transparent bg-clip-text bg-gradient-to-l from-violet-300 via-purple-400 to-violet-500">
                                    هزینه راه‌اندازی
                                </span>
                                <span className="block text-white mt-2 text-3xl sm:text-4xl md:text-5xl">
                                    شهربازی سرپوشیده
                                </span>
                            </h1>

                            {/* Subtitle */}
                            <p className="text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed px-4">
                                راهنمای کامل <strong className="text-violet-400">هزینه ساخت شهربازی</strong> و برآورد دقیق
                                <br className="hidden sm:block" />
                                <strong className="text-violet-300">سرمایه لازم برای خانه بازی</strong> با طرح توجیهی رایگان
                            </p>

                            {/* Trust Badges */}
                            <div className="flex flex-wrap justify-center gap-3 mb-10">
                                {[
                                    { icon: Coins, text: '۲-۱۵ میلیارد سرمایه' },
                                    { icon: Clock, text: '۴-۶ ماه اجرا' },
                                    { icon: TrendingUp, text: '۱۲-۲۴ ماه بازگشت' }
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/80 border border-slate-700">
                                        <item.icon className="w-4 h-4 text-violet-400" />
                                        <span className="text-sm font-medium text-slate-200">{item.text}</span>
                                    </div>
                                ))}
                            </div>

                            {/* CTA Buttons */}
                            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                                <a
                                    href="#calculator"
                                    className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-l from-violet-500 to-purple-500 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-violet-500/30"
                                >
                                    <Calculator className="w-6 h-6" />
                                    <span>محاسبه هزینه من</span>
                                </a>
                                <a
                                    href="tel:+989191771727"
                                    className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-slate-800/80 border border-slate-600 rounded-xl font-bold text-lg text-white transition-all duration-300 hover:bg-slate-700 hover:border-slate-500"
                                >
                                    <FileText className="w-6 h-6" />
                                    <span>طرح توجیهی رایگان</span>
                                </a>
                            </div>
                        </div>

                        {/* Stats Row */}
                        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
                            {[
                                { value: '۵.۵', label: 'میلیارد میانگین سرمایه', suffix: '' },
                                { value: '۷۰', label: 'درصد حاشیه سود', suffix: '٪' },
                                { value: '۱۸', label: 'ماه بازگشت سرمایه', suffix: '' },
                                { value: '۱۰۰', label: 'پروژه موفق', suffix: '+' }
                            ].map((stat, i) => (
                                <div key={i} className="text-center p-4 rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-sm">
                                    <div className="text-2xl sm:text-3xl font-black text-violet-400 mb-1">
                                        {stat.value}{stat.suffix}
                                    </div>
                                    <div className="text-sm text-slate-400">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Scroll Indicator */}
                    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
                        <a href="#breakdown" className="flex flex-col items-center gap-2 text-slate-400 hover:text-violet-400 transition-colors">
                            <span className="text-sm">ساختار هزینه‌ها</span>
                            <ArrowDown className="w-5 h-5 animate-bounce" />
                        </a>
                    </div>
                </section>

                {/* Main Content */}
                <main className="relative z-10 max-w-7xl mx-auto px-4 py-20">

                    {/* Cost Breakdown Section */}
                    <section id="breakdown" className="mb-24 scroll-mt-20">
                        <div className="relative p-6 sm:p-8 md:p-12 rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 overflow-hidden">
                            {/* Decorative */}
                            <div className="absolute top-0 right-0 w-72 h-72 bg-violet-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

                            <div className="relative grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                                <div>
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="p-3 rounded-2xl bg-violet-500/20 border border-violet-500/30">
                                            <PieChart className="w-7 h-7 text-violet-400" />
                                        </div>
                                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
                                            ساختار <span className="text-violet-400">هزینه‌ها</span>
                                        </h2>
                                    </div>

                                    <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8">
                                        بدانید پول شما کجا هزینه می‌شود. در یک شهربازی ۳۰۰ متری با سرمایه <strong className="text-white">۵.۵ میلیارد تومان</strong>، توزیع هزینه‌ها به این شکل است:
                                    </p>

                                    {/* Breakdown Bars */}
                                    <div className="space-y-4">
                                        {[
                                            { icon: Cpu, name: 'تجهیزات بازی', percent: 55, amount: '۳ میلیارد', color: 'bg-violet-500' },
                                            { icon: Palette, name: 'دکوراسیون و نورپردازی', percent: 20, amount: '۱.۱ میلیارد', color: 'bg-pink-500' },
                                            { icon: Building2, name: 'زیرساخت و تأسیسات', percent: 15, amount: '۸۰۰ میلیون', color: 'bg-blue-500' },
                                            { icon: FileText, name: 'مجوزها و متفرقه', percent: 10, amount: '۵۵۰ میلیون', color: 'bg-amber-500' }
                                        ].map((item, i) => (
                                            <div key={i} className="group">
                                                <div className="flex items-center justify-between mb-2">
                                                    <div className="flex items-center gap-2">
                                                        <item.icon className="w-4 h-4 text-slate-400" />
                                                        <span className="font-medium text-sm sm:text-base">{item.name}</span>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-xs text-slate-500">{item.amount}</span>
                                                        <span className="font-bold text-lg">{item.percent}٪</span>
                                                    </div>
                                                </div>
                                                <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                                                    <div
                                                        className={`h-full ${item.color} rounded-full transition-all duration-500`}
                                                        style={{ width: `${item.percent}%` }}
                                                    />
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="mt-6 p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-start gap-3">
                                        <Lightbulb className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                                        <p className="text-sm text-slate-300">
                                            <strong className="text-amber-400">نکته طلایی:</strong> بیش از نیمی از سرمایه را برای تجهیزات کنار بگذارید. تجهیزات باکیفیت = درآمد بالاتر + هزینه نگهداری صفر
                                        </p>
                                    </div>
                                </div>

                                {/* Image */}
                                <div className="relative h-[350px] sm:h-[450px] rounded-2xl overflow-hidden">
                                    <Image
                                        src="/setup-cost-construction.webp"
                                        alt="ساخت و اجرای شهربازی سرپوشیده"
                                        fill
                                        className="object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />

                                    <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
                                        <div className="grid grid-cols-2 gap-3">
                                            <div className="p-3 sm:p-4 rounded-xl bg-black/60 backdrop-blur-sm border border-white/10">
                                                <div className="text-xl sm:text-2xl font-black text-violet-400">۵.۵</div>
                                                <div className="text-xs text-slate-400">میلیارد کل هزینه</div>
                                            </div>
                                            <div className="p-3 sm:p-4 rounded-xl bg-black/60 backdrop-blur-sm border border-white/10">
                                                <div className="text-xl sm:text-2xl font-black text-green-400">۷۰٪</div>
                                                <div className="text-xs text-slate-400">حاشیه سود</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Interactive Calculator Section */}
                    <section id="calculator" className="mb-24 scroll-mt-20">
                        <div className="text-center mb-12">
                            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                                <span className="text-transparent bg-clip-text bg-gradient-to-l from-violet-400 to-purple-500">محاسبه‌گر</span> سرمایه
                            </h2>
                            <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto">
                                پارامترها را تنظیم کنید و هزینه را ببینید
                            </p>
                        </div>

                        <div className="relative p-5 sm:p-8 md:p-12 rounded-3xl bg-slate-900 border border-slate-700 overflow-hidden">
                            {/* Top Accent Line */}
                            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-l from-violet-500 via-purple-400 to-violet-500" />

                            <div className="grid lg:grid-cols-5 gap-8">
                                {/* Controls */}
                                <div className="lg:col-span-2 space-y-6">
                                    {/* Space Size */}
                                    <div className="p-5 rounded-2xl bg-slate-800/50 border border-slate-700">
                                        <div className="flex justify-between items-center mb-4">
                                            <label className="font-medium flex items-center gap-2">
                                                <Ruler className="w-5 h-5 text-violet-400" />
                                                متراژ فضا
                                            </label>
                                            <span className="text-2xl font-black text-violet-400">{spaceSize} <span className="text-base font-normal text-slate-500">متر</span></span>
                                        </div>
                                        <input
                                            type="range"
                                            min="100"
                                            max="600"
                                            step="50"
                                            value={spaceSize}
                                            onChange={(e) => setSpaceSize(Number(e.target.value))}
                                            className="w-full h-2 bg-slate-700 rounded-full appearance-none cursor-pointer accent-violet-500 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:bg-violet-500 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:shadow-lg"
                                        />
                                        <div className="flex justify-between text-xs text-slate-500 mt-2">
                                            <span>۱۰۰ متر</span>
                                            <span>۶۰۰ متر</span>
                                        </div>
                                    </div>

                                    {/* Quality Level */}
                                    <div className="p-5 rounded-2xl bg-slate-800/50 border border-slate-700">
                                        <label className="font-medium flex items-center gap-2 mb-4">
                                            <Gem className="w-5 h-5 text-pink-400" />
                                            سطح کیفیت
                                        </label>
                                        <div className="grid grid-cols-3 gap-2">
                                            {qualityOptions.map((opt) => (
                                                <button
                                                    key={opt.id}
                                                    onClick={() => setQualityLevel(opt.id)}
                                                    className={`relative p-3 sm:p-4 rounded-xl text-center transition-all duration-300 ${qualityLevel === opt.id
                                                        ? 'bg-violet-600 text-white shadow-lg shadow-violet-600/20'
                                                        : 'bg-slate-700/50 text-slate-400 hover:bg-slate-700'
                                                        }`}
                                                >
                                                    {opt.recommended && qualityLevel !== opt.id && (
                                                        <div className="absolute -top-2 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-violet-500 rounded text-[10px] font-bold text-white whitespace-nowrap">
                                                            پیشنهادی
                                                        </div>
                                                    )}
                                                    <div className="text-lg sm:text-xl mb-1">{opt.icon}</div>
                                                    <div className="font-bold text-xs sm:text-sm">{opt.name}</div>
                                                    <div className="text-[10px] opacity-70 hidden sm:block">{opt.desc}</div>
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Results */}
                                <div className="lg:col-span-3">
                                    <div className="h-full p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-violet-500/10 to-purple-500/5 border border-violet-500/20">
                                        <div className="flex items-center gap-2 mb-6">
                                            <Sparkles className="w-5 h-5 text-violet-400" />
                                            <h3 className="font-bold">نتیجه محاسبه</h3>
                                        </div>

                                        {/* Main Result */}
                                        <div className="text-center p-6 rounded-xl bg-slate-950/50 mb-6">
                                            <div className="text-sm text-slate-400 mb-2">کل سرمایه‌گذاری</div>
                                            <div className="text-5xl sm:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-l from-violet-400 to-pink-400">
                                                {(totalInvestment / 1000).toFixed(1)}
                                            </div>
                                            <div className="text-slate-400">میلیارد تومان</div>
                                        </div>

                                        <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-6">
                                            {[
                                                { icon: Banknote, value: monthlyRevenue, label: 'میلیون درآمد ماهانه', color: 'text-green-400' },
                                                { icon: CircleDollarSign, value: monthlyProfit, label: 'میلیون سود خالص', color: 'text-emerald-400' },
                                                { icon: Timer, value: roiMonths, label: 'ماه بازگشت سرمایه', color: 'text-violet-400' }
                                            ].map((item, i) => (
                                                <div key={i} className="text-center p-3 sm:p-4 rounded-xl bg-slate-800/50">
                                                    <item.icon className={`w-5 h-5 sm:w-6 sm:h-6 ${item.color} mx-auto mb-2`} />
                                                    <div className={`text-lg sm:text-xl font-bold ${item.color}`}>{item.value}</div>
                                                    <div className="text-[10px] sm:text-xs text-slate-500">{item.label}</div>
                                                </div>
                                            ))}
                                        </div>

                                        <div className="flex flex-col sm:flex-row gap-3 justify-center">
                                            <a
                                                href="tel:+989191771727"
                                                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-violet-600 hover:bg-violet-700 rounded-xl font-bold transition-colors"
                                            >
                                                <Phone className="w-5 h-5" />
                                                دریافت طرح توجیهی
                                            </a>
                                            <a
                                                href="https://wa.me/989191771727"
                                                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 rounded-xl font-bold transition-colors"
                                            >
                                                <MessageCircle className="w-5 h-5" />
                                                مشاوره واتس‌اپ
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <p className="text-center text-xs sm:text-sm text-slate-500 mt-6">
                                * محاسبه تقریبی است. برای برآورد دقیق با کارشناسان تماس بگیرید.
                            </p>
                        </div>
                    </section>

                    {/* Roadmap Section */}
                    <section className="mb-24">
                        <div className="text-center mb-12">
                            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                                مراحل <span className="text-transparent bg-clip-text bg-gradient-to-l from-pink-400 to-violet-400">اجرای پروژه</span>
                            </h2>
                            <p className="text-lg sm:text-xl text-slate-400">
                                از ایده تا افتتاح، گام به گام
                            </p>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 mb-8">
                            {roadmapSteps.map((step, i) => (
                                <button
                                    key={i}
                                    onClick={() => setActiveStep(i)}
                                    className={`relative p-4 sm:p-5 rounded-2xl text-center transition-all duration-300 ${activeStep === i
                                        ? 'bg-violet-600 scale-[1.02]'
                                        : 'bg-slate-800/50 hover:bg-slate-800 border border-slate-700'
                                        }`}
                                >
                                    <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl mx-auto mb-2 sm:mb-3 flex items-center justify-center ${activeStep === i ? 'bg-white/20' : 'bg-slate-700'
                                        }`}>
                                        <step.icon className={`w-5 h-5 sm:w-6 sm:h-6 ${activeStep === i ? 'text-white' : 'text-violet-400'}`} />
                                    </div>
                                    <div className="font-bold text-xs sm:text-sm mb-0.5">{step.title}</div>
                                    <div className={`text-[10px] sm:text-xs ${activeStep === i ? 'text-white/70' : 'text-slate-500'}`}>{step.duration}</div>
                                </button>
                            ))}
                        </div>

                        {/* Active Step Detail */}
                        <div className="p-5 sm:p-6 rounded-2xl bg-slate-900 border border-slate-700">
                            <div className="flex items-center gap-3 sm:gap-4 mb-4">
                                <div className="w-12 h-12 rounded-xl bg-violet-500/20 flex items-center justify-center">
                                    {React.createElement(roadmapSteps[activeStep].icon, { className: "w-6 h-6 text-violet-400" })}
                                </div>
                                <div>
                                    <h3 className="font-bold text-base sm:text-lg">{roadmapSteps[activeStep].title}</h3>
                                    <p className="text-xs sm:text-sm text-slate-500">مدت: {roadmapSteps[activeStep].duration}</p>
                                </div>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {roadmapSteps[activeStep].tasks.map((task, j) => (
                                    <span key={j} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 text-xs sm:text-sm">
                                        <CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-green-400" />
                                        {task}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="text-center mt-6">
                            <span className="text-slate-400">مجموع زمان اجرا: </span>
                            <span className="text-xl font-bold text-violet-400">۴ تا ۶ ماه</span>
                        </div>
                    </section>

                    {/* Business Plan Section */}
                    <section className="mb-24">
                        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 items-center">
                            <div className="relative h-[300px] sm:h-[400px] rounded-3xl overflow-hidden order-2 lg:order-1">
                                <Image
                                    src="/setup-cost-result.webp"
                                    alt="نتیجه موفق راه‌اندازی شهربازی"
                                    fill
                                    className="object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-slate-950/60 via-transparent to-transparent" />

                                <div className="absolute top-6 right-6 px-4 py-2 rounded-full bg-green-500/20 border border-green-500/30 backdrop-blur-sm flex items-center gap-2">
                                    <BadgeCheck className="w-5 h-5 text-green-400" />
                                    <span className="text-sm text-green-400 font-medium">رایگان</span>
                                </div>
                            </div>

                            <div className="order-1 lg:order-2">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="p-3 rounded-2xl bg-violet-500/20 border border-violet-500/30">
                                        <FileText className="w-7 h-7 text-violet-400" />
                                    </div>
                                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
                                        طرح توجیهی <span className="text-violet-400">شهربازی</span>
                                    </h2>
                                </div>

                                <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8">
                                    تیم مشاوره فان‌تک برای فضای شما یک <strong className="text-white">طرح توجیهی اختصاصی</strong> شامل تمام جزئیات مالی و اجرایی ارائه می‌دهد.
                                </p>

                                <div className="grid sm:grid-cols-2 gap-3 mb-8">
                                    {[
                                        { icon: BarChart3, text: 'تحلیل بازار و رقبا' },
                                        { icon: CircleDollarSign, text: 'برآورد دقیق هزینه‌ها' },
                                        { icon: TrendingUp, text: 'پیش‌بینی درآمد ماهانه' },
                                        { icon: PieChart, text: 'محاسبه نقطه سربه‌سر' },
                                        { icon: Layers, text: 'جانمایی ۳D تجهیزات' },
                                        { icon: MapPin, text: 'تحلیل موقعیت مکانی' }
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/50 border border-slate-700">
                                            <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                                            <span className="text-slate-300 text-sm sm:text-base">{item.text}</span>
                                        </div>
                                    ))}
                                </div>

                                <a
                                    href="tel:+989191771727"
                                    className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-l from-violet-500 to-purple-500 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-105"
                                >
                                    <Headphones className="w-6 h-6" />
                                    درخواست طرح توجیهی رایگان
                                    <ArrowUpRight className="w-5 h-5" />
                                </a>
                            </div>
                        </div>
                    </section>

                    {/* Why FunTech */}
                    <section className="mb-24">
                        <div className="text-center mb-12">
                            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
                                چرا <span className="text-violet-400">فان‌تک</span>؟
                            </h2>
                        </div>

                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                            {[
                                { icon: Crown, title: 'تولیدکننده مستقیم', desc: 'قیمت کارخانه بدون واسطه', color: 'bg-amber-500' },
                                { icon: Ruler, title: 'طراحی ۳D رایگان', desc: 'شبیه‌سازی کامل فضای شما', color: 'bg-blue-500' },
                                { icon: Shield, title: 'گارانتی ۲۴ ماه', desc: 'ضمانت کیفیت قطعات', color: 'bg-green-500' },
                                { icon: Zap, title: 'پشتیبانی ۱۰ ساله', desc: 'تأمین قطعات تضمینی', color: 'bg-violet-500' }
                            ].map((item, i) => (
                                <div
                                    key={i}
                                    className="group p-5 sm:p-6 rounded-2xl bg-slate-900 border border-slate-800 transition-all duration-300 hover:border-violet-500/40"
                                >
                                    <div className={`inline-flex p-3 rounded-xl ${item.color} mb-4`}>
                                        <item.icon className="w-6 h-6 text-white" />
                                    </div>
                                    <h3 className="text-lg font-bold text-white mb-1">{item.title}</h3>
                                    <p className="text-slate-500 text-sm">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* FAQ */}
                    <section className="mb-24">
                        <div className="text-center mb-12">
                            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
                                سوالات <span className="text-violet-400">متداول</span>
                            </h2>
                        </div>

                        <div className="max-w-4xl mx-auto space-y-3">
                            {faqData.map((faq, i) => (
                                <div
                                    key={i}
                                    className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden"
                                >
                                    <button
                                        onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                        className="w-full flex items-center justify-between p-4 sm:p-5 text-right"
                                    >
                                        <h3 className="text-sm sm:text-base font-bold text-white pl-4">{faq.question}</h3>
                                        <ChevronDown
                                            className={`w-5 h-5 text-violet-400 flex-shrink-0 transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`}
                                        />
                                    </button>
                                    <div className={`overflow-hidden transition-all duration-300 ${openFaq === i ? 'max-h-60 pb-4 sm:pb-5' : 'max-h-0'}`}>
                                        <p className="px-4 sm:px-5 text-slate-400 text-sm sm:text-base leading-relaxed">
                                            {faq.answer}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Final CTA - Product Style */}
                    <section className="py-24">
                        <div className="mx-auto max-w-5xl px-4">
                            <motion.div
                                initial={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="relative rounded-[2rem] overflow-hidden text-white"
                            >
                                <div className="absolute inset-0">
                                    <Image
                                        src="/setup-cost-result.webp"
                                        alt="مشاوره رایگان برآورد هزینه راه اندازی شهربازی و خانه بازی - فان‌تک"
                                        fill
                                        className="object-cover opacity-30"
                                        sizes="100vw"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-br from-red-600/90 via-orange-600/80 to-red-900/90" />
                                </div>

                                <div className="relative p-10 sm:p-16 text-center">
                                    <div className="w-20 h-20 mx-auto mb-6 rounded-3xl bg-white/20 backdrop-blur flex items-center justify-center">
                                        <Calculator className="w-10 h-10 text-white" />
                                    </div>

                                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4">
                                        آماده سرمایه‌گذاری هوشمند هستید؟
                                    </h2>

                                    <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
                                        همین حالا تماس بگیرید و <strong>طرح توجیهی اختصاصی</strong> شامل برآورد دقیق هزینه‌ها و پیش‌بینی درآمد فضای خود را دریافت کنید.
                                    </p>

                                    <div className="flex flex-wrap justify-center gap-3 mb-6">
                                        {['طرح توجیهی رایگان', 'آنالیز سودآوری', 'مشاوره انتخاب ملک', 'گارانتی طلایی'].map((text, i) => (
                                            <div key={i} className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-sm">
                                                <CheckCircle className="w-4 h-4 text-orange-300" />
                                                <span>{text}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                        <button
                                            onClick={() => setShowPhoneModal(true)}
                                            className="inline-flex items-center justify-center gap-3 px-8 py-5 bg-white text-red-700 rounded-2xl font-black text-xl shadow-2xl hover:bg-amber-50 transition"
                                        >
                                            <Phone className="w-6 h-6" />
                                            تماس با کارشناسان
                                        </button>
                                        <Link
                                            href={`/${locale}/catalogue`}
                                            className="inline-flex items-center justify-center gap-3 px-8 py-5 bg-orange-500 hover:bg-orange-400 rounded-2xl font-bold text-xl transition text-white"
                                        >
                                            <Package className="w-6 h-6" />
                                            لیست قیمت ۱۴۰۵
                                        </Link>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </section>
                </main>

                <AnimatePresence>
                    {isMounted && showPhoneModal && (
                        <PhoneModal
                            onClose={() => setShowPhoneModal(false)}
                            locale={locale}
                            themeColor="#ef4444"
                        />
                    )}
                </AnimatePresence>
            </div>
            <style jsx global>{`
                body {
                    margin: 0;
                    background-color: #020617; /* slate-950 */
                    color: #ffffff;
                    direction: rtl;
                }
            `}</style>
        </>
    );
};

export default SetupCost;
