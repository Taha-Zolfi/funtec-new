'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
    TrendingUp,
    BarChart3,
    Zap,
    Users,
    Clock,
    CheckCircle,
    ChevronDown,
    Phone,
    Calculator,
    Award,
    MessageCircle,
    Banknote,
    Timer,
    Battery,
    Gift,
    Activity,
    Gauge,
    Building2,
    PartyPopper,
    Shield,
    Star,
    ArrowDown,
    Coins,
    PieChart,
    Wallet,
    CircleDollarSign,
    BadgePercent,
    Rocket,
    Target,
    Gem,
    Crown,
    Flame,
    Sparkles,
    Package
} from 'lucide-react';
import PhoneModal from '@/app/components/PhoneModal/PhoneModal';

/* ─── Animated Counter ─── */
const AnimatedCounter = ({ end, suffix = '', prefix = '' }) => {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const fired = useRef(false);

    useEffect(() => {
        const obs = new IntersectionObserver(
            ([e]) => {
                if (e.isIntersecting && !fired.current) {
                    fired.current = true;
                    let start = null;
                    const duration = 2000;
                    const step = (ts) => {
                        if (!start) start = ts;
                        const p = Math.min((ts - start) / duration, 1);
                        setCount(Math.floor(p * end));
                        if (p < 1) requestAnimationFrame(step);
                    };
                    requestAnimationFrame(step);
                }
            },
            { threshold: 0.1 }
        );
        if (ref.current) obs.observe(ref.current);
        return () => obs.disconnect();
    }, [end]);

    return <span ref={ref}>{prefix}{count.toLocaleString('fa-IR')}{suffix}</span>;
};

const LaserTagProfit = ({ locale }) => {
    const [openFaq, setOpenFaq] = useState(null);
    const [players, setPlayers] = useState(10);
    const [hours, setHours] = useState(4);
    const [ticketPrice, setTicketPrice] = useState(400000);
    const [occupancy, setOccupancy] = useState(50);
    const [showPhoneModal, setShowPhoneModal] = useState(false);
    const [isMounted, setIsMounted] = useState(false);
    const { t: tProducts } = useTranslation('products');

    useEffect(() => {
        setIsMounted(true);
    }, []);

    // Calculate income
    const dailyIncome = Math.floor((players * (occupancy / 100)) * 4 * hours * ticketPrice);
    const monthlyIncome = dailyIncome * 25;
    const yearlyIncome = monthlyIncome * 12;
    const profitMargin = 0.85;
    const monthlyProfit = Math.floor(monthlyIncome * profitMargin);

    const faqData = [
        {
            question: "هزینه تاسیس باشگاه لیزرتگ چقدر است؟",
            answer: "هزینه تاسیس باشگاه لیزرتگ بسته به تعداد تجهیزات و کیفیت دکوراسیون از ۸۰۰ میلیون تومان تا ۳ میلیارد تومان متغیر است. یک پکیج ۱۰ نفره حرفه‌ای فان‌تک شامل جلیقه، تفنگ، سیستم امتیازدهی و نرم‌افزار مدیریت حدود ۱.۵ میلیارد تومان قیمت دارد."
        },
        {
            question: "قیمت جلیقه لیزرتگ چقدر است؟",
            answer: "قیمت جلیقه لیزرتگ حرفه‌ای فان‌تک با تمام سنسورها، LED های RGB و سیستم صوتی فارسی حدود ۱۲۰ میلیون تومان است. این جلیقه‌ها دارای ۱۸ ماه گارانتی و ۱۰ سال خدمات پس از فروش هستند."
        },
        {
            question: "درآمد روزانه لیزرتگ چقدر است؟",
            answer: "درآمد روزانه لیزرتگ بسته به موقعیت، قیمت بلیط و ساعت کاری متفاوت است. به طور متوسط یک سالن با ۱۰ جلیقه و اشغال ۵۰٪ ظرفیت، روزانه بین ۵ تا ۸ میلیون تومان درآمد دارد."
        },
        {
            question: "هزینه‌های جاری لیزرتگ چقدر است؟",
            answer: "بزرگترین مزیت لیزرتگ هزینه‌های جاری نزدیک به صفر است! برخلاف دستگاه‌های مکانیکی، هیچ قطعه مصرفی گران‌قیمت نیاز ندارد. تنها هزینه‌ها شامل برق و شارژ باتری‌ها است."
        },
        {
            question: "زمان بازگشت سرمایه لیزرتگ چقدر است؟",
            answer: "با اشغال ۵۰٪ ظرفیت، زمان بازگشت سرمایه لیزرتگ بین ۸ تا ۱۲ ماه است. با بازاریابی فعال این زمان می‌تواند به ۶ ماه کاهش یابد."
        }
    ];

    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqData.map((faq) => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer
            }
        }))
    };

    const articleSchema = {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": "درآمد باشگاه لیزرتگ چقدر است؟ | سودآوری لیزرتگ ۱۴۰۵",
        "image": "https://funtec.ir/laser-tag-profit-hero.webp",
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
        "datePublished": "2024-05-15",
        "dateModified": new Date().toISOString().split('T')[0],
        "description": "بررسی دقیق درآمد و سود باشگاه لیزرتگ در سال ۱۴۰۵. محاسبه بازگشت سرمایه، هزینه‌های جاری و راهکارهای افزایش درآمد."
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
                "name": "درآمد باشگاه لیزرتگ",
                "item": "https://funtec.ir/fa/news/سود-لیزرتگ-تجهیزات"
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

            <div dir="rtl" className="min-h-screen bg-[#0a0a0a] text-white overflow-hidden">

                {/* Hero Section - Creative Money Theme */}
                <section className="relative min-h-screen flex items-center">
                    {/* Background */}
                    <div className="absolute inset-0">
                        <Image
                            src="/laser-tag-profit-hero.webp"
                            alt="درآمد لیزرتگ - سودآوری باشگاه لیزرتگ"
                            fill
                            className="object-cover opacity-20"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-bl from-emerald-950/50 via-[#0a0a0a] to-[#0a0a0a]" />
                    </div>

                    {/* Floating Money Icons */}
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        {[...Array(15)].map((_, i) => (
                            <div
                                key={i}
                                className="absolute animate-float opacity-10"
                                style={{
                                    left: `${Math.random() * 100}%`,
                                    top: `${Math.random() * 100}%`,
                                    animationDelay: `${Math.random() * 5}s`,
                                    animationDuration: `${10 + Math.random() * 10}s`
                                }}
                            >
                                <Coins className="w-8 h-8 text-emerald-400" />
                            </div>
                        ))}
                    </div>

                    <div className="relative z-10 w-full max-w-7xl mx-auto px-4 py-20">
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            {/* Left Content */}
                            <div>
                                <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full bg-emerald-500/10 border border-emerald-500/30">
                                    <Flame className="w-4 h-4 text-orange-400 animate-pulse" />
                                    <span className="text-sm font-medium text-emerald-400">پرسودترین سرمایه‌گذاری ۱۴۰۵</span>
                                </div>

                                <h1 className="text-4xl sm:text-5xl md:text-6xl font-black mb-6 leading-tight">
                                    <span className="text-white">درآمد لیزرتگ</span>
                                    <br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-l from-emerald-400 via-green-400 to-teal-400">
                                        ماهی چند؟
                                    </span>
                                </h1>

                                <p className="text-lg text-gray-400 mb-8 leading-relaxed">
                                    با <strong className="text-emerald-400">کسب درآمد از لیزرتگ</strong> تا <strong className="text-white">۸۵٪ سود خالص</strong> داشته باشید! هزینه نگهداری تقریباً صفر، بازگشت سرمایه کمتر از یک سال.
                                </p>

                                {/* Quick Stats */}
                                <div className="grid grid-cols-3 gap-3 mb-8">
                                    <div className="text-center p-4 rounded-2xl bg-gradient-to-b from-emerald-500/20 to-transparent border border-emerald-500/20">
                                        <div className="text-2xl sm:text-3xl font-black text-emerald-400">۸۵٪</div>
                                        <div className="text-xs text-gray-500 mt-1">سود خالص</div>
                                    </div>
                                    <div className="text-center p-4 rounded-2xl bg-gradient-to-b from-blue-500/20 to-transparent border border-blue-500/20">
                                        <div className="text-2xl sm:text-3xl font-black text-blue-400">~۰</div>
                                        <div className="text-xs text-gray-500 mt-1">هزینه نگهداری</div>
                                    </div>
                                    <div className="text-center p-4 rounded-2xl bg-gradient-to-b from-amber-500/20 to-transparent border border-amber-500/20">
                                        <div className="text-2xl sm:text-3xl font-black text-amber-400">۸م</div>
                                        <div className="text-xs text-gray-500 mt-1">بازگشت سرمایه</div>
                                    </div>
                                </div>

                                <div className="flex flex-wrap gap-3">
                                    <a
                                        href="#calculator"
                                        className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-600 rounded-xl font-bold transition-all hover:scale-105"
                                    >
                                        <Calculator className="w-5 h-5" />
                                        محاسبه درآمد من
                                    </a>
                                    <a
                                        href="tel:+989194609590"
                                        className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl font-bold transition-all"
                                    >
                                        <Phone className="w-5 h-5" />
                                        مشاوره رایگان
                                    </a>
                                </div>
                            </div>

                            {/* Right - Live Income Display */}
                            <div className="relative">
                                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-blue-500/20 rounded-3xl blur-3xl" />

                                <div className="relative bg-[#111] rounded-3xl border border-white/10 overflow-hidden">
                                    {/* Header */}
                                    <div className="p-4 border-b border-white/10 flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                                            <span className="text-sm text-gray-400">داشبورد درآمد زنده</span>
                                        </div>
                                        <Activity className="w-5 h-5 text-emerald-400" />
                                    </div>

                                    {/* Main Display */}
                                    <div className="p-8 text-center">
                                        <div className="text-sm text-gray-500 mb-2">درآمد ماهانه تخمینی</div>
                                        <div className="text-5xl sm:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-l from-emerald-400 to-green-400 mb-2">
                                            <AnimatedCounter end={180} suffix=" M" />
                                        </div>
                                        <div className="text-gray-400">میلیون تومان</div>

                                        <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-2 gap-4">
                                            <div>
                                                <div className="text-xs text-gray-500 mb-1">سود خالص</div>
                                                <div className="text-xl font-bold text-green-400">
                                                    <AnimatedCounter end={153} suffix=" M" />
                                                </div>
                                            </div>
                                            <div>
                                                <div className="text-xs text-gray-500 mb-1">سود سالانه</div>
                                                <div className="text-xl font-bold text-emerald-400">
                                                    <AnimatedCounter end={1836} prefix="" suffix=" M" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Bottom Ticker */}
                                    <div className="p-3 bg-emerald-500/10 border-t border-emerald-500/20 flex items-center justify-center gap-2">
                                        <TrendingUp className="w-4 h-4 text-emerald-400" />
                                        <span className="text-sm text-emerald-400">بازگشت سرمایه: ۸ ماه</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
                        <a href="#why" className="flex flex-col items-center text-gray-500 hover:text-emerald-400 transition-colors">
                            <span className="text-xs mb-2">چرا لیزرتگ؟</span>
                            <ArrowDown className="w-5 h-5 animate-bounce" />
                        </a>
                    </div>
                </section>

                {/* Why Section - Visual Comparison */}
                <section id="why" className="py-20 scroll-mt-10">
                    <div className="max-w-7xl mx-auto px-4">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4">
                                چرا لیزرتگ <span className="text-emerald-400">پادشاه سود</span> است؟
                            </h2>
                            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                                مقایسه واقعی با سایر کسب‌وکارهای تفریحی
                            </p>
                        </div>

                        {/* Visual Profit Comparison */}
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
                            {[
                                { name: 'لیزرتگ', profit: 85, maintenance: 2, color: 'emerald', icon: Target, roi: '۸ ماه' },
                                { name: 'شهربازی سنتی', profit: 35, maintenance: 40, color: 'red', icon: Building2, roi: '۳+ سال' },
                                { name: 'VR گیم', profit: 55, maintenance: 25, color: 'orange', icon: Gem, roi: '۱.۵ سال' },
                                { name: 'کافه بازی', profit: 45, maintenance: 30, color: 'yellow', icon: Users, roi: '۲ سال' }
                            ].map((item, i) => (
                                <div
                                    key={i}
                                    className={`relative p-6 rounded-2xl border transition-all hover:scale-105 ${i === 0
                                        ? 'bg-emerald-500/10 border-emerald-500/30'
                                        : 'bg-white/5 border-white/10'
                                        }`}
                                >
                                    {i === 0 && (
                                        <div className="absolute -top-3 right-4 px-3 py-1 bg-emerald-500 rounded-full text-xs font-bold text-black">
                                            <Crown className="w-3 h-3 inline ml-1" />
                                            بهترین
                                        </div>
                                    )}

                                    <item.icon className={`w-8 h-8 mb-4 ${i === 0 ? 'text-emerald-400' : 'text-gray-500'}`} />
                                    <h3 className="font-bold text-lg mb-4">{item.name}</h3>

                                    <div className="space-y-3">
                                        <div>
                                            <div className="flex justify-between text-sm mb-1">
                                                <span className="text-gray-500">سود خالص</span>
                                                <span className={i === 0 ? 'text-emerald-400 font-bold' : 'text-gray-400'}>{item.profit}٪</span>
                                            </div>
                                            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                                <div
                                                    className={`h-full rounded-full ${i === 0 ? 'bg-emerald-500' : 'bg-gray-600'}`}
                                                    style={{ width: `${item.profit}%` }}
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <div className="flex justify-between text-sm mb-1">
                                                <span className="text-gray-500">هزینه نگهداری</span>
                                                <span className={i === 0 ? 'text-green-400 font-bold' : 'text-red-400'}>{item.maintenance}٪</span>
                                            </div>
                                            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                                <div
                                                    className={`h-full rounded-full ${i === 0 ? 'bg-green-500' : 'bg-red-500'}`}
                                                    style={{ width: `${item.maintenance}%` }}
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-4 pt-4 border-t border-white/10 text-center">
                                        <span className="text-xs text-gray-500">بازگشت سرمایه: </span>
                                        <span className={`font-bold ${i === 0 ? 'text-emerald-400' : 'text-gray-400'}`}>{item.roi}</span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Key Benefits */}
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {[
                                { icon: Battery, title: 'صفر قطعه مصرفی', desc: 'فقط شارژ باتری! بدون روغن، بدون لنت، بدون تعویض' },
                                { icon: Shield, title: 'بدون استهلاک', desc: 'جلیقه‌ها ۱۰+ سال عمر می‌کنند چون تماس فیزیکی ندارند' },
                                { icon: Users, title: '۸۰ نفر/ساعت', desc: '۴ راند ۲۰ نفره در ساعت = ظرفیت پذیرش فوق‌العاده' },
                                { icon: PartyPopper, title: 'درآمد ایونت', desc: 'تولدها و تیم‌بیلدینگ شرکتی = رزرو VIP با قیمت بالا' },
                                { icon: Star, title: 'مشتری وفادار', desc: 'سیستم رتبه‌بندی = بازگشت مکرر برای بهبود رکورد' },
                                { icon: Rocket, title: 'مقیاس‌پذیر', desc: 'هر زمان خواستید تعداد جلیقه اضافه کنید' }
                            ].map((item, i) => (
                                <div key={i} className="flex gap-4 p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-emerald-500/30 transition-colors">
                                    <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                                        <item.icon className="w-6 h-6 text-emerald-400" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold mb-1">{item.title}</h3>
                                        <p className="text-sm text-gray-500">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Interactive Calculator Section */}
                <section id="calculator" className="py-20 bg-gradient-to-b from-emerald-950/20 to-transparent scroll-mt-10">
                    <div className="max-w-7xl mx-auto px-4">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4">
                                <span className="text-emerald-400">محاسبه‌گر</span> درآمد شما
                            </h2>
                            <p className="text-gray-400 text-lg">
                                پارامترها رو تغییر بده و ببین چقدر می‌تونی درآمد داشته باشی
                            </p>
                        </div>

                        <div className="grid lg:grid-cols-5 gap-6">
                            {/* Controls */}
                            <div className="lg:col-span-2 space-y-6">
                                {/* Players Slider */}
                                <div className="p-6 rounded-2xl bg-[#111] border border-white/10">
                                    <div className="flex justify-between items-center mb-4">
                                        <label className="font-medium flex items-center gap-2">
                                            <Users className="w-5 h-5 text-emerald-400" />
                                            تعداد جلیقه
                                        </label>
                                        <span className="text-2xl font-black text-emerald-400">{players}</span>
                                    </div>
                                    <input
                                        type="range"
                                        min="5"
                                        max="20"
                                        value={players}
                                        onChange={(e) => setPlayers(Number(e.target.value))}
                                        className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:bg-emerald-500 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:cursor-pointer"
                                    />
                                    <div className="flex justify-between text-xs text-gray-500 mt-2">
                                        <span>۵</span>
                                        <span>۲۰</span>
                                    </div>
                                </div>

                                {/* Hours Slider */}
                                <div className="p-6 rounded-2xl bg-[#111] border border-white/10">
                                    <div className="flex justify-between items-center mb-4">
                                        <label className="font-medium flex items-center gap-2">
                                            <Clock className="w-5 h-5 text-blue-400" />
                                            ساعت کار روزانه
                                        </label>
                                        <span className="text-2xl font-black text-blue-400">{hours}</span>
                                    </div>
                                    <input
                                        type="range"
                                        min="2"
                                        max="10"
                                        value={hours}
                                        onChange={(e) => setHours(Number(e.target.value))}
                                        className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:bg-blue-500 [&::-webkit-slider-thumb]:rounded-full"
                                    />
                                    <div className="flex justify-between text-xs text-gray-500 mt-2">
                                        <span>۲</span>
                                        <span>۱۰</span>
                                    </div>
                                </div>

                                {/* Occupancy Slider */}
                                <div className="p-6 rounded-2xl bg-[#111] border border-white/10">
                                    <div className="flex justify-between items-center mb-4">
                                        <label className="font-medium flex items-center gap-2">
                                            <Gauge className="w-5 h-5 text-amber-400" />
                                            اشغال ظرفیت
                                        </label>
                                        <span className="text-2xl font-black text-amber-400">{occupancy}٪</span>
                                    </div>
                                    <input
                                        type="range"
                                        min="30"
                                        max="100"
                                        step="10"
                                        value={occupancy}
                                        onChange={(e) => setOccupancy(Number(e.target.value))}
                                        className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:bg-amber-500 [&::-webkit-slider-thumb]:rounded-full"
                                    />
                                    <div className="flex justify-between text-xs text-gray-500 mt-2">
                                        <span>۳۰٪</span>
                                        <span>۱۰۰٪</span>
                                    </div>
                                </div>
                            </div>

                            {/* Results */}
                            <div className="lg:col-span-3">
                                <div className="h-full p-8 rounded-3xl bg-gradient-to-br from-emerald-500/10 to-blue-500/10 border border-emerald-500/20">
                                    <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
                                        <Sparkles className="w-6 h-6 text-emerald-400" />
                                        نتیجه محاسبه
                                    </h3>

                                    <div className="grid sm:grid-cols-2 gap-6 mb-8">
                                        <div className="p-6 rounded-2xl bg-black/30 text-center">
                                            <div className="text-sm text-gray-400 mb-2">درآمد روزانه</div>
                                            <div className="text-3xl font-black text-white">
                                                {(dailyIncome / 1000000).toLocaleString('fa-IR', { maximumFractionDigits: 1 })}
                                            </div>
                                            <div className="text-sm text-gray-500">میلیون تومان</div>
                                        </div>

                                        <div className="p-6 rounded-2xl bg-black/30 text-center">
                                            <div className="text-sm text-gray-400 mb-2">درآمد ماهانه</div>
                                            <div className="text-3xl font-black text-emerald-400">
                                                {(monthlyIncome / 1000000).toLocaleString('fa-IR', { maximumFractionDigits: 0 })}
                                            </div>
                                            <div className="text-sm text-gray-500">میلیون تومان</div>
                                        </div>

                                        <div className="p-6 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 text-center">
                                            <div className="text-sm text-emerald-400 mb-2">سود خالص ماهانه</div>
                                            <div className="text-4xl font-black text-emerald-400">
                                                {(monthlyProfit / 1000000).toLocaleString('fa-IR', { maximumFractionDigits: 0 })}
                                            </div>
                                            <div className="text-sm text-emerald-500/70">میلیون تومان</div>
                                        </div>

                                        <div className="p-6 rounded-2xl bg-black/30 text-center">
                                            <div className="text-sm text-gray-400 mb-2">سود سالانه</div>
                                            <div className="text-3xl font-black text-green-400">
                                                {(yearlyIncome * profitMargin / 1000000000).toLocaleString('fa-IR', { maximumFractionDigits: 1 })}
                                            </div>
                                            <div className="text-sm text-gray-500">میلیارد تومان</div>
                                        </div>
                                    </div>

                                    {/* Formula */}
                                    <div className="p-4 rounded-xl bg-black/20 text-center">
                                        <div className="text-xs text-gray-500 mb-2">فرمول محاسبه</div>
                                        <div className="text-sm text-gray-400 font-mono" dir="ltr">
                                            {players} × {occupancy}% × 4 راند × {hours} ساعت × ۴۰۰K × ۲۵ روز = ماهانه
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Investment Packages */}
                <section className="py-20">
                    <div className="max-w-7xl mx-auto px-4">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4">
                                <span className="text-emerald-400">هزینه تاسیس</span> باشگاه لیزرتگ
                            </h2>
                            <p className="text-gray-400 text-lg">
                                قیمت جلیقه لیزرتگ و پکیج‌های سرمایه‌گذاری
                            </p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-6">
                            {[
                                {
                                    name: 'استارتاپ',
                                    players: '۵ نفره',
                                    price: '۸۰۰',
                                    features: ['۵ ست جلیقه + تفنگ', 'نرم‌افزار مدیریت', 'آموزش', '۱۲ ماه گارانتی'],
                                    monthly: '۴۵',
                                    roi: '۱۸',
                                    highlight: false
                                },
                                {
                                    name: 'پرفشنال',
                                    players: '۱۰ نفره',
                                    price: '۱,۵۰۰',
                                    features: ['۱۰ ست جلیقه + تفنگ', 'سیستم رتبه‌بندی', 'مانیتور نتایج', '۱۸ ماه گارانتی', 'نصب رایگان'],
                                    monthly: '۱۵۰',
                                    roi: '۱۰',
                                    highlight: true
                                },
                                {
                                    name: 'آرنا',
                                    players: '۲۰ نفره',
                                    price: '۲,۸۰۰',
                                    features: ['۲۰ ست جلیقه + تفنگ', 'طراحی آرنا', 'سیستم مسابقات', '۱۸ ماه گارانتی', 'نصب + آموزش'],
                                    monthly: '۳۵۰',
                                    roi: '۸',
                                    highlight: false
                                }
                            ].map((pkg, i) => (
                                <div
                                    key={i}
                                    className={`relative p-8 rounded-3xl border-2 transition-all hover:-translate-y-2 ${pkg.highlight
                                        ? 'bg-gradient-to-b from-emerald-500/20 to-transparent border-emerald-500/50 scale-105'
                                        : 'bg-[#111] border-white/10'
                                        }`}
                                >
                                    {pkg.highlight && (
                                        <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-emerald-500 rounded-full text-sm font-bold text-black flex items-center gap-1">
                                            <Star className="w-4 h-4" />
                                            پرفروش
                                        </div>
                                    )}

                                    <div className="text-center mb-6">
                                        <div className="text-gray-400 mb-1">{pkg.name}</div>
                                        <div className="text-3xl font-black">{pkg.players}</div>
                                    </div>

                                    <div className="text-center mb-6">
                                        <div className="text-5xl font-black text-emerald-400">{pkg.price}</div>
                                        <div className="text-gray-500">میلیون تومان</div>
                                    </div>

                                    <ul className="space-y-3 mb-8">
                                        {pkg.features.map((f, j) => (
                                            <li key={j} className="flex items-center gap-2 text-sm">
                                                <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                                                <span className="text-gray-300">{f}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <div className="p-4 rounded-xl bg-white/5 mb-4">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-500">درآمد ماهانه:</span>
                                            <span className="font-bold text-emerald-400">{pkg.monthly}+ میلیون</span>
                                        </div>
                                        <div className="flex justify-between text-sm mt-2">
                                            <span className="text-gray-500">بازگشت سرمایه:</span>
                                            <span className="font-bold text-blue-400">{pkg.roi} ماه</span>
                                        </div>
                                    </div>

                                    <a
                                        href="tel:+989194609590"
                                        className={`block w-full py-3 rounded-xl font-bold text-center transition-all ${pkg.highlight
                                            ? 'bg-emerald-500 hover:bg-emerald-600 text-black'
                                            : 'bg-white/10 hover:bg-white/20'
                                            }`}
                                    >
                                        مشاوره و سفارش
                                    </a>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Equipment Section */}
                <section className="py-20 bg-gradient-to-b from-[#0a0a0a] to-emerald-950/10">
                    <div className="max-w-7xl mx-auto px-4">
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <div className="relative h-[400px] rounded-3xl overflow-hidden">
                                <Image
                                    src="/laser-tag-tech.webp"
                                    alt="قیمت جلیقه لیزرتگ فان‌تک"
                                    fill
                                    className="object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
                            </div>

                            <div>
                                <h2 className="text-3xl sm:text-4xl font-black mb-6">
                                    تجهیزات <span className="text-emerald-400">فان‌تک</span>
                                </h2>

                                <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                                    کیفیت تجهیزات مستقیماً روی <strong className="text-white">درآمد لیزرتگ</strong> شما تأثیر می‌گذارد. جلیقه‌های ما با طراحی ارگونومیک و تکنولوژی روز، تجربه‌ای بی‌نظیر برای بازیکنان خلق می‌کنند.
                                </p>

                                <div className="grid grid-cols-2 gap-4 mb-8">
                                    {[
                                        'صدای فارسی',
                                        'نمایشگر OLED',
                                        'سنسور ۳۶۰°',
                                        'LED RGB',
                                        'باتری ۸ ساعته',
                                        '۱۸ ماه گارانتی'
                                    ].map((f, i) => (
                                        <div key={i} className="flex items-center gap-2">
                                            <CheckCircle className="w-5 h-5 text-emerald-400" />
                                            <span>{f}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                                    <span className="text-emerald-400 font-bold">قیمت جلیقه لیزرتگ: </span>
                                    <span className="text-white">حدود ۱۲۰ میلیون تومان (ست کامل)</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* FAQ Section */}
                <section className="py-20">
                    <div className="max-w-4xl mx-auto px-4">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl sm:text-4xl font-black mb-4">
                                سوالات <span className="text-emerald-400">متداول</span>
                            </h2>
                        </div>

                        <div className="space-y-3">
                            {faqData.map((faq, i) => (
                                <div
                                    key={i}
                                    className="rounded-2xl bg-[#111] border border-white/10 overflow-hidden"
                                >
                                    <button
                                        onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                        className="w-full flex items-center justify-between p-5 text-right"
                                    >
                                        <h3 className="font-bold text-sm sm:text-base pl-4">{faq.question}</h3>
                                        <ChevronDown
                                            className={`w-5 h-5 text-emerald-400 flex-shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`}
                                        />
                                    </button>
                                    <div className={`overflow-hidden transition-all ${openFaq === i ? 'max-h-96 pb-5' : 'max-h-0'}`}>
                                        <p className="px-5 text-gray-400 text-sm leading-relaxed">{faq.answer}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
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
                                    src="/laser-tag-profit-hero.webp"
                                    alt="مشاوره رایگان برآورد درآمد باشگاه لیزرتگ - فان‌تک"
                                    fill
                                    className="object-cover opacity-30"
                                    sizes="100vw"
                                />
                                <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/90 via-lime-600/80 to-teal-900/90" />
                            </div>

                            <div className="relative p-10 sm:p-16 text-center">
                                <div className="w-20 h-20 mx-auto mb-6 rounded-3xl bg-white/20 backdrop-blur flex items-center justify-center">
                                    <TrendingUp className="w-10 h-10 text-white" />
                                </div>

                                <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4">
                                    آماده شروع یک کسب‌وکار فوق سودآور هستید؟
                                </h2>

                                <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
                                    تحلیل سودآوری اختصاصی برای فضای شما کاملاً رایگان است. همین حالا برای دریافت مشاوره و لیست قیمت جدید تماس بگیرید.
                                </p>

                                <div className="flex flex-wrap justify-center gap-3 mb-6">
                                    {['سود ۸۵٪ تضمینی', 'بدون استهلاک', 'مشاوره رایگان', 'نصب در سراسر کشور'].map((text, i) => (
                                        <div key={i} className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-sm">
                                            <CheckCircle className="w-4 h-4 text-lime-300" />
                                            <span>{text}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                    <button
                                        onClick={() => setShowPhoneModal(true)}
                                        className="inline-flex items-center justify-center gap-3 px-8 py-5 bg-white text-emerald-700 rounded-2xl font-black text-xl shadow-2xl hover:bg-emerald-50 transition"
                                    >
                                        <Phone className="w-6 h-6" />
                                        تماس با کارشناسان
                                    </button>
                                    <Link
                                        href={`/${locale}/products/لیزر-تگ`}
                                        className="inline-flex items-center justify-center gap-3 px-8 py-5 bg-emerald-500 hover:bg-emerald-400 rounded-2xl font-bold text-xl transition text-white"
                                    >
                                        <Package className="w-6 h-6" />
                                        مشاهده تجهیزات
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </section>

                <AnimatePresence>
                    {isMounted && showPhoneModal && (
                        <PhoneModal
                            onClose={() => setShowPhoneModal(false)}
                            locale={locale}
                            themeColor="#10b981"
                        />
                    )}
                </AnimatePresence>
            </div>
            <style jsx global>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0) rotate(0deg); }
                    50% { transform: translateY(-20px) rotate(10deg); }
                }
                .animate-float {
                    animation: float 10s ease-in-out infinite;
                }
                body {
                    margin: 0;
                    background-color: #0a0a0a;
                    color: #ffffff;
                    direction: rtl;
                }
            `}</style>
        </>
    );
};

export default LaserTagProfit;
