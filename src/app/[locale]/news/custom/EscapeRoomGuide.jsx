'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Head from 'next/head';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
    Lightbulb,
    Layout,
    Settings,
    Users,
    ShieldAlert,
    MessageCircle,
    Lock,
    Cpu,
    Palette,
    BookOpen,
    CheckCircle,
    ChevronDown,
    Phone,
    Award,
    Zap,
    Eye,
    Volume2,
    Fingerprint,
    Timer,
    Shield,
    AlertTriangle,
    Camera,
    DoorOpen,
    Sparkles,
    Target,
    TrendingUp,
    Wrench,
    Headphones,
    Rocket,
    Package
} from 'lucide-react';
import PhoneModal from '@/app/components/PhoneModal/PhoneModal';

const EscapeRoomGuide = ({ locale }) => {
    const { t: tProducts } = useTranslation('products');
    const [openFaq, setOpenFaq] = useState(null);
    const [isVisible, setIsVisible] = useState({});
    const [showPhoneModal, setShowPhoneModal] = useState(false);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setIsVisible((prev) => ({
                            ...prev,
                            [entry.target.id]: true
                        }));
                    }
                });
            },
            { threshold: 0.1 }
        );

        document.querySelectorAll('[data-animate]').forEach((el) => {
            observer.observe(el);
        });

        return () => observer.disconnect();
    }, []);

    const faqData = [
        {
            question: "هزینه راه اندازی اتاق فرار چقدر است؟",
            answer: "هزینه راه اندازی اتاق فرار بسته به سطح پیچیدگی سناریو، کیفیت دکوراسیون و نوع تجهیزات الکترونیکی از ۵۰۰ میلیون تومان تا ۳ میلیارد تومان متغیر است. اتاق‌های ساده‌تر با قفل‌های مکانیکی ارزان‌تر هستند، اما اتاق‌های هوشمند با سنسورها و افکت‌های ویژه سرمایه‌گذاری بیشتری نیاز دارند."
        },
        {
            question: "چه مدت زمانی برای راه اندازی یک اتاق فرار نیاز است؟",
            answer: "فرآیند کامل راه اندازی اتاق فرار شامل طراحی سناریو، ساخت دکور و نصب تجهیزات معمولاً بین ۳ تا ۶ ماه زمان می‌برد. البته این زمان بسته به پیچیدگی پروژه و آمادگی مکان می‌تواند کمتر یا بیشتر باشد."
        },
        {
            question: "آیا برای اتاق فرار مجوز خاصی لازم است؟",
            answer: "بله، برای راه اندازی اتاق فرار به مجوزهای شهرداری، اتحادیه صنف مربوطه و تاییدیه ایمنی آتش‌نشانی نیاز دارید. همچنین رعایت استانداردهای ایمنی و داشتن خروجی اضطراری الزامی است."
        },
        {
            question: "بهترین تم برای اتاق فرار چیست؟",
            answer: "تم‌های ترسناک (Horror)، جنایی (Crime) و ماجراجویی بیشترین طرفدار را در ایران دارند. با این حال، تم‌های خانوادگی و فانتزی هم مخاطبان خاص خود را دارند. انتخاب تم باید بر اساس تحلیل بازار محلی و مخاطبین هدف شما باشد."
        },
        {
            question: "تجهیزات اسکیپ روم از کجا تهیه می‌شود؟",
            answer: "تجهیزات اسکیپ روم شامل قفل‌های هوشمند، سنسورها و سیستم‌های کنترل مرکزی توسط شرکت‌های تخصصی مانند فان‌تک طراحی و ساخته می‌شوند. ما تمامی تجهیزات الکترونیکی را به صورت سفارشی و متناسب با سناریوی شما تولید می‌کنیم."
        },
        {
            question: "آیا امکان ارتقای اتاق فرار موجود وجود دارد؟",
            answer: "بله، امکان ارتقای اتاق‌های فرار موجود با اضافه کردن تجهیزات هوشمند، سنسورهای جدید و افکت‌های صوتی و نوری وجود دارد. این کار می‌تواند تجربه بازیکنان را به طرز چشمگیری بهبود دهد و جذابیت اتاق شما را افزایش دهد."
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
        "headline": "راهنمای کامل راه اندازی اتاق فرار در سال ۲۰۲۶",
        "image": "https://funtec.ir/escape-room-hero.webp",
        "description": "آموزش جامع راه اندازی اتاق فرار شامل طراحی سناریو، تجهیزات اسکیپ روم، قفل های هوشمند و نکات ایمنی",
        "author": {
            "@type": "Organization",
            "name": "فان‌تک"
        },
        "publisher": {
            "@type": "Organization",
            "name": "فان‌تک",
            "logo": {
                "@type": "ImageObject",
                "url": "https://funtec.ir/logo.png"
            }
        },
        "datePublished": "2026-01-01",
        "dateModified": new Date().toISOString().split('T')[0]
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
                "name": "راهنمای راه اندازی اتاق فرار",
                "item": "https://funtec.ir/fa/news/راهنمای-راه-اندازی-اتاق-فرار"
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

            <div dir="rtl" className="min-h-screen bg-gradient-to-b from-gray-950 via-purple-950/20 to-gray-950 text-white overflow-hidden">

                {/* Hero Section */}
                <section className="relative min-h-[90vh] flex items-center justify-center">
                    {/* Animated Background */}
                    <div className="absolute inset-0">
                        <Image
                            src="/escape-room-hero.webp"
                            alt="راه اندازی اتاق فرار - طراحی و اجرای حرفه‌ای اسکیپ روم"
                            fill
                            className="object-cover opacity-40"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-gray-950/60 via-purple-900/40 to-gray-950" />

                        {/* Animated Grid */}
                        <div className="absolute inset-0 opacity-20">
                            <div className="absolute inset-0" style={{
                                backgroundImage: `
                                    linear-gradient(rgba(139, 92, 246, 0.3) 1px, transparent 1px),
                                    linear-gradient(90deg, rgba(139, 92, 246, 0.3) 1px, transparent 1px)
                                `,
                                backgroundSize: '50px 50px',
                                animation: 'pulse 4s ease-in-out infinite'
                            }} />
                        </div>

                        {/* Floating Particles */}
                        <div className="absolute inset-0 overflow-hidden">
                            {[...Array(20)].map((_, i) => (
                                <div
                                    key={i}
                                    className="absolute w-1 h-1 bg-purple-500 rounded-full animate-pulse"
                                    style={{
                                        left: `${Math.random() * 100}%`,
                                        top: `${Math.random() * 100}%`,
                                        animationDelay: `${Math.random() * 3}s`,
                                        animationDuration: `${2 + Math.random() * 3}s`
                                    }}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Hero Content */}
                    <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
                        <div className="inline-flex items-center gap-2 px-6 py-2 mb-8 rounded-full border border-purple-500/50 bg-purple-500/10 backdrop-blur-sm animate-pulse">
                            <Sparkles className="w-5 h-5 text-yellow-400" />
                            <span className="text-sm font-medium text-purple-300">راهنمای جامع ۲۰۲۶</span>
                        </div>

                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight">
                            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-yellow-400 bg-clip-text text-transparent">
                                راه اندازی اتاق فرار
                            </span>
                            <br />
                            <span className="text-white/90 text-3xl md:text-5xl">از صفر تا صد</span>
                        </h1>

                        <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed">
                            آموزش کامل و تخصصی <strong className="text-purple-400">طراحی سناریو اتاق فرار</strong>، نصب و راه‌اندازی <strong className="text-pink-400">تجهیزات اسکیپ روم</strong> و <strong className="text-yellow-400">قفل های هوشمند اتاق فرار</strong> با رعایت تمامی استانداردهای ایمنی
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a
                                href="tel:+989191771727"
                                className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(168,85,247,0.4)]"
                            >
                                <Phone className="w-6 h-6 group-hover:animate-bounce" />
                                مشاوره رایگان
                            </a>
                            <a
                                href="#content"
                                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl font-bold text-lg transition-all duration-300 hover:bg-white/20"
                            >
                                <BookOpen className="w-6 h-6" />
                                شروع مطالعه
                            </a>
                        </div>
                    </div>

                    {/* Scroll Indicator */}
                    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
                        <ChevronDown className="w-8 h-8 text-purple-400" />
                    </div>
                </section>

                {/* Main Content */}
                <main id="content" className="relative z-10 max-w-7xl mx-auto px-4 py-20">

                    {/* Introduction Section */}
                    <section
                        id="intro"
                        data-animate
                        className={`mb-24 transition-all duration-1000 ${isVisible['intro'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                    >
                        <div className="relative p-8 md:p-12 rounded-3xl bg-gradient-to-br from-gray-900/80 to-purple-900/30 backdrop-blur-xl border border-purple-500/20 overflow-hidden">
                            {/* Glow Effect */}
                            <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

                            <div className="relative">
                                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
                                    چرا <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">اتاق فرار</span> کسب‌وکاری سودآور است؟
                                </h2>

                                <div className="prose prose-lg prose-invert max-w-none">
                                    <p className="text-gray-300 leading-relaxed text-lg">
                                        صنعت <strong className="text-purple-400">اتاق فرار</strong> یا <strong className="text-pink-400">اسکیپ روم (Escape Room)</strong> در سال‌های اخیر به یکی از پررونق‌ترین بخش‌های صنعت تفریحات تبدیل شده است. بر اساس آمار جهانی، این صنعت تا سال ۲۰۲۶ به ارزش بیش از ۲ میلیارد دلار خواهد رسید. در ایران نیز، با توجه به استقبال چشمگیر جوانان و خانواده‌ها از این نوع تفریحات، <strong className="text-yellow-400">راه اندازی اتاق فرار</strong> فرصتی طلایی برای سرمایه‌گذاران هوشمند است.
                                    </p>

                                    <p className="text-gray-300 leading-relaxed text-lg mt-6">
                                        برخلاف شهربازی‌های سنتی که نیاز به فضای بزرگ و تجهیزات گران‌قیمت دارند، یک اتاق فرار موفق در فضای ۵۰ تا ۱۰۰ متر مربع قابل راه‌اندازی است. نکته کلیدی موفقیت در این کسب‌وکار، <strong className="text-purple-400">طراحی سناریوی جذاب</strong> و استفاده از <strong className="text-pink-400">تجهیزات هوشمند اسکیپ روم</strong> است که تجربه‌ای فراموش‌نشدنی برای بازیکنان خلق می‌کند.
                                    </p>
                                </div>

                                {/* Stats Grid */}
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
                                    {[
                                        { value: '۲ میلیارد $', label: 'ارزش بازار جهانی' },
                                        { value: '۴۵ دقیقه', label: 'میانگین زمان بازی' },
                                        { value: '۶-۲ نفر', label: 'ظرفیت هر بازی' },
                                        { value: '۸۵٪', label: 'نرخ بازگشت مشتری' }
                                    ].map((stat, i) => (
                                        <div key={i} className="text-center p-4 rounded-2xl bg-white/5 border border-white/10">
                                            <div className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                                                {stat.value}
                                            </div>
                                            <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Scenario Writing Section */}
                    <section
                        id="scenario"
                        data-animate
                        className={`mb-24 transition-all duration-1000 delay-100 ${isVisible['scenario'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                    >
                        <div className="grid lg:grid-cols-2 gap-8 items-center">
                            <div className="relative h-[400px] lg:h-[500px] rounded-3xl overflow-hidden group">
                                <Image
                                    src="/escape-room-concept.webp"
                                    alt="طراحی سناریو اتاق فرار - سناریونویسی حرفه‌ای اسکیپ روم"
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-transparent" />
                                <div className="absolute bottom-0 left-0 right-0 p-6">
                                    <span className="inline-flex items-center gap-2 px-4 py-2 bg-purple-600/80 backdrop-blur-sm rounded-full text-sm">
                                        <BookOpen className="w-4 h-4" />
                                        سناریونویسی حرفه‌ای
                                    </span>
                                </div>
                            </div>

                            <div>
                                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">
                                        طراحی سناریو اتاق فرار
                                    </span>
                                </h2>

                                <div className="space-y-4 text-gray-300 text-lg leading-relaxed">
                                    <p>
                                        <strong className="text-white">سناریو</strong> قلب تپنده هر اتاق فرار است. یک داستان جذاب و منسجم می‌تواند تفاوت بین یک تجربه معمولی و یک خاطره فراموش‌نشدنی باشد. در <strong className="text-purple-400">طراحی سناریو اتاق فرار</strong>، باید به چند نکته کلیدی توجه کنید:
                                    </p>

                                    <ul className="space-y-3">
                                        {[
                                            'داستان باید ساده اما درگیرکننده باشد',
                                            'شخصیت‌های داستان باید قابل همذات‌پنداری باشند',
                                            'پازل‌ها باید منطقی و مرتبط با داستان باشند',
                                            'نقاط عطف داستانی برای حفظ هیجان ضروری است',
                                            'پایان‌بندی قوی تجربه را کامل می‌کند'
                                        ].map((item, i) => (
                                            <li key={i} className="flex items-start gap-3">
                                                <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-0.5" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <p className="mt-6">
                                        تم‌های محبوب در ایران شامل <strong className="text-red-400">اتاق‌های ترسناک</strong>، <strong className="text-blue-400">جنایی و کارآگاهی</strong>، <strong className="text-green-400">ماجراجویی و گنج‌یابی</strong> و <strong className="text-purple-400">علمی-تخیلی</strong> هستند. تیم سناریونویسی ما با بررسی بازار محلی شما، بهترین تم را پیشنهاد می‌دهد.
                                    </p>
                                </div>

                                {/* Theme Cards */}
                                <div className="grid grid-cols-2 gap-4 mt-8">
                                    {[
                                        { icon: ShieldAlert, title: 'ترسناک', color: 'from-red-500 to-rose-600' },
                                        { icon: Eye, title: 'جنایی', color: 'from-blue-500 to-cyan-600' },
                                        { icon: Target, title: 'ماجراجویی', color: 'from-green-500 to-emerald-600' },
                                        { icon: Cpu, title: 'علمی-تخیلی', color: 'from-purple-500 to-violet-600' }
                                    ].map((theme, i) => (
                                        <div
                                            key={i}
                                            className={`p-4 rounded-2xl bg-gradient-to-r ${theme.color} bg-opacity-20 border border-white/10 flex items-center gap-3 transition-transform duration-300 hover:scale-105`}
                                        >
                                            <theme.icon className="w-8 h-8" />
                                            <span className="font-bold">{theme.title}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Decor & Set Design Section */}
                    <section
                        id="decor"
                        data-animate
                        className={`mb-24 transition-all duration-1000 delay-200 ${isVisible['decor'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                    >
                        <div className="relative p-8 md:p-12 rounded-3xl bg-gradient-to-br from-pink-900/30 to-gray-900/80 backdrop-blur-xl border border-pink-500/20 overflow-hidden">
                            <div className="absolute top-0 left-0 w-96 h-96 bg-pink-600/20 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />

                            <div className="relative">
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="p-3 rounded-2xl bg-pink-500/20 border border-pink-500/30">
                                        <Palette className="w-8 h-8 text-pink-400" />
                                    </div>
                                    <h2 className="text-3xl md:text-4xl font-bold">
                                        طراحی دکور و فضای فیزیکی
                                    </h2>
                                </div>

                                <div className="grid lg:grid-cols-2 gap-8">
                                    <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
                                        <p>
                                            دکوراسیون و طراحی فضا، بازیکنان را از لحظه ورود در دنیای داستان غوطه‌ور می‌کند. یک اتاق فرار حرفه‌ای باید از نظر بصری کاملاً واقع‌گرایانه طراحی شود. استفاده از متریال‌های باکیفیت، نورپردازی سینمایی و جزئیات دقیق، تفاوت یک اتاق آماتور و حرفه‌ای است.
                                        </p>

                                        <h3 className="text-xl font-bold text-white mt-8">اصول کلیدی طراحی فضا:</h3>

                                        <div className="space-y-4">
                                            {[
                                                { title: 'نورپردازی سینمایی', desc: 'استفاده از نورهای LED RGB، نور سیاه (UV) و افکت‌های نوری برای ایجاد اتمسفر مناسب' },
                                                { title: 'صداگذاری محیطی', desc: 'پخش موسیقی متناسب با تم و افکت‌های صوتی برای افزایش تنش و هیجان' },
                                                { title: 'پروپس و اکسسوری', desc: 'استفاده از آیتم‌های واقعی و دست‌ساز برای افزایش واقع‌گرایی' },
                                                { title: 'مخفی‌کاری هوشمند', desc: 'طراحی مکان‌های مخفی غیرقابل تشخیص برای سرنخ‌ها و قفل‌ها' }
                                            ].map((item, i) => (
                                                <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/10">
                                                    <h4 className="font-bold text-pink-400 mb-1">{item.title}</h4>
                                                    <p className="text-sm text-gray-400">{item.desc}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
                                        <p>
                                            در طراحی فضای اتاق فرار، باید هم زیبایی‌شناسی و هم عملکرد را در نظر گرفت. هر عنصر دکوری باید یا بخشی از پازل باشد یا به تقویت داستان کمک کند. فضاهای مرده و بی‌استفاده، تجربه بازیکن را ضعیف می‌کنند.
                                        </p>

                                        <h3 className="text-xl font-bold text-white mt-8">نکات فنی ساخت دکور:</h3>

                                        <ul className="space-y-3">
                                            {[
                                                'استفاده از متریال‌های ضدحریق و استاندارد',
                                                'طراحی دسترسی سریع برای تعمیرات و نگهداری',
                                                'سیم‌کشی مخفی و ایمن برای تجهیزات الکترونیکی',
                                                'رعایت ارگونومی برای جلوگیری از آسیب بازیکنان',
                                                'استفاده از رنگ‌های مناسب روانشناسی تم'
                                            ].map((item, i) => (
                                                <li key={i} className="flex items-start gap-3">
                                                    <div className="w-2 h-2 rounded-full bg-pink-400 flex-shrink-0 mt-2" />
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>

                                        <p className="text-sm text-gray-400 mt-6 p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20">
                                            <strong className="text-yellow-400">نکته مهم:</strong> دکوراسیون اتاق فرار باید به گونه‌ای طراحی شود که در صورت آسیب یا فرسودگی، به راحتی قابل تعمیر یا تعویض باشد.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Electronic Equipment Section */}
                    <section
                        id="electronics"
                        data-animate
                        className={`mb-24 transition-all duration-1000 delay-300 ${isVisible['electronics'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                    >
                        <div className="text-center mb-12">
                            <h2 className="text-3xl md:text-5xl font-bold mb-4">
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                                    تجهیزات اسکیپ روم
                                </span>
                            </h2>
                            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                                قفل های هوشمند اتاق فرار و سیستم‌های IOT که تجربه بازیکنان را متحول می‌کنند
                            </p>
                        </div>

                        <div className="grid lg:grid-cols-2 gap-8 items-center mb-12">
                            <div className="order-2 lg:order-1 space-y-6">
                                <div className="text-gray-300 text-lg leading-relaxed space-y-4">
                                    <p>
                                        <strong className="text-white">تجهیزات الکترونیکی</strong> تفاوت بین یک اتاق فرار معمولی و یک تجربه درجه یک را ایجاد می‌کنند. استفاده از <strong className="text-cyan-400">قفل های هوشمند اتاق فرار</strong>، سنسورهای پیشرفته و سیستم‌های اتوماسیون، تجربه‌ای مشابه بازی‌های ویدیویی AAA را در دنیای واقعی خلق می‌کند.
                                    </p>

                                    <p>
                                        بر خلاف قفل‌های سنتی که نیاز به کلید یا رمز دارند، <strong className="text-blue-400">تجهیزات اسکیپ روم</strong> مدرن با سنسورها و سیستم‌های کنترل مرکزی کار می‌کنند. این سیستم‌ها امکان ایجاد پازل‌های پیچیده و غیرقابل‌پیش‌بینی را فراهم می‌کنند.
                                    </p>
                                </div>
                            </div>

                            <div className="order-1 lg:order-2 relative h-[350px] rounded-3xl overflow-hidden group">
                                <Image
                                    src="/escape-room-detail.webp"
                                    alt="تجهیزات اسکیپ روم - قفل های هوشمند و سنسورهای اتاق فرار"
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-gray-950/80 via-transparent to-gray-950/80" />
                            </div>
                        </div>

                        {/* Equipment Grid */}
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {[
                                {
                                    icon: Lock,
                                    title: 'قفل‌های مغناطیسی',
                                    desc: 'قفل‌های الکترومغناطیسی که با حل پازل به صورت خودکار باز می‌شوند',
                                    color: 'from-blue-500 to-cyan-500'
                                },
                                {
                                    icon: Fingerprint,
                                    title: 'سنسورهای لمسی',
                                    desc: 'سنسورهای خازنی برای تشخیص لمس اشیا یا سطوح خاص',
                                    color: 'from-purple-500 to-pink-500'
                                },
                                {
                                    icon: Eye,
                                    title: 'سنسور تشخیص حرکت',
                                    desc: 'سنسورهای PIR و لیزری برای فعال‌سازی افکت‌ها',
                                    color: 'from-green-500 to-emerald-500'
                                },
                                {
                                    icon: Volume2,
                                    title: 'سیستم صوتی هوشمند',
                                    desc: 'پخش خودکار صداها و راهنمایی‌ها در زمان مناسب',
                                    color: 'from-orange-500 to-yellow-500'
                                },
                                {
                                    icon: Zap,
                                    title: 'کنترل نورپردازی',
                                    desc: 'سیستم DMX برای کنترل هوشمند نورهای LED',
                                    color: 'from-red-500 to-rose-500'
                                },
                                {
                                    icon: Cpu,
                                    title: 'سیستم کنترل مرکزی',
                                    desc: 'اتوماسیون کامل اتاق با قابلیت ریست و مانیتورینگ',
                                    color: 'from-indigo-500 to-violet-500'
                                }
                            ].map((item, i) => (
                                <div
                                    key={i}
                                    className="group relative p-6 rounded-2xl bg-gray-900/50 border border-gray-800 overflow-hidden transition-all duration-500 hover:border-gray-600 hover:shadow-[0_0_30px_rgba(0,0,0,0.5)]"
                                >
                                    <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />

                                    <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${item.color} mb-4`}>
                                        <item.icon className="w-6 h-6 text-white" />
                                    </div>

                                    <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                                    <p className="text-gray-400">{item.desc}</p>
                                </div>
                            ))}
                        </div>

                        {/* Additional Equipment Info */}
                        <div className="mt-12 p-8 rounded-3xl bg-gradient-to-r from-cyan-900/30 to-blue-900/30 border border-cyan-500/20">
                            <h3 className="text-2xl font-bold text-white mb-4">تجهیزات تخصصی فان‌تک</h3>
                            <p className="text-gray-300 text-lg leading-relaxed mb-6">
                                ما در فان‌تک تمامی <strong className="text-cyan-400">تجهیزات اسکیپ روم</strong> را به صورت سفارشی و متناسب با نیاز هر پروژه طراحی و تولید می‌کنیم. از ساده‌ترین قفل‌های مغناطیسی تا پیچیده‌ترین سیستم‌های تعاملی، همه چیز با گارانتی و پشتیبانی کامل ارائه می‌شود.
                            </p>

                            <div className="grid sm:grid-cols-3 gap-4">
                                {[
                                    { icon: Wrench, text: 'نصب و راه‌اندازی' },
                                    { icon: Headphones, text: 'پشتیبانی ۲۴/۷' },
                                    { icon: Award, text: 'گارانتی ۲ ساله' }
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-white/5">
                                        <item.icon className="w-6 h-6 text-cyan-400" />
                                        <span className="font-medium">{item.text}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Safety Section */}
                    <section
                        id="safety"
                        data-animate
                        className={`mb-24 transition-all duration-1000 delay-400 ${isVisible['safety'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                    >
                        <div className="relative p-8 md:p-12 rounded-3xl bg-gradient-to-br from-red-900/20 to-gray-900/80 backdrop-blur-xl border border-red-500/20 overflow-hidden">
                            <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

                            <div className="relative">
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="p-3 rounded-2xl bg-red-500/20 border border-red-500/30">
                                        <Shield className="w-8 h-8 text-red-400" />
                                    </div>
                                    <h2 className="text-3xl md:text-4xl font-bold">
                                        ایمنی و استانداردهای اتاق فرار
                                    </h2>
                                </div>

                                <div className="grid lg:grid-cols-2 gap-8">
                                    <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
                                        <p>
                                            <strong className="text-red-400">ایمنی</strong> مهم‌ترین اولویت در راه اندازی اتاق فرار است. حوادث ناگوار در برخی کشورها باعث شده استانداردهای سختگیرانه‌ای برای این صنعت وضع شود. ما در فان‌تک تمام استانداردهای ایمنی بین‌المللی و ملی را رعایت می‌کنیم.
                                        </p>

                                        <div className="space-y-4">
                                            {[
                                                {
                                                    icon: DoorOpen,
                                                    title: 'خروجی اضطراری',
                                                    desc: 'درهایی که در هر شرایطی از داخل قابل باز شدن باشند'
                                                },
                                                {
                                                    icon: AlertTriangle,
                                                    title: 'سیستم قطع برق',
                                                    desc: 'باز شدن خودکار تمام قفل‌ها در صورت قطع برق'
                                                },
                                                {
                                                    icon: Camera,
                                                    title: 'دوربین مداربسته',
                                                    desc: 'نظارت مداوم توسط گیم‌مستر با دید شب'
                                                },
                                                {
                                                    icon: MessageCircle,
                                                    title: 'سیستم ارتباطی',
                                                    desc: 'امکان تماس صوتی فوری با گیم‌مستر'
                                                }
                                            ].map((item, i) => (
                                                <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                                                    <div className="p-2 rounded-lg bg-red-500/20">
                                                        <item.icon className="w-5 h-5 text-red-400" />
                                                    </div>
                                                    <div>
                                                        <h4 className="font-bold text-white mb-1">{item.title}</h4>
                                                        <p className="text-sm text-gray-400">{item.desc}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
                                        <h3 className="text-2xl font-bold text-white">چک‌لیست ایمنی اتاق فرار</h3>

                                        <ul className="space-y-3">
                                            {[
                                                'استفاده از متریال‌های ضدحریق در تمام دکور',
                                                'نصب کپسول آتش‌نشانی و سیستم اعلام حریق',
                                                'روشنایی اضطراری در تمام مسیرها',
                                                'علائم خروجی اضطراری شب‌نما',
                                                'آموزش کارکنان برای شرایط اضطراری',
                                                'تست منظم تمام سیستم‌های ایمنی',
                                                'بیمه مسئولیت مدنی و حوادث',
                                                'رعایت حداکثر ظرفیت مجاز اتاق'
                                            ].map((item, i) => (
                                                <li key={i} className="flex items-start gap-3">
                                                    <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-0.5" />
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>

                                        <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20">
                                            <p className="text-sm text-red-300">
                                                <strong>هشدار:</strong> عدم رعایت استانداردهای ایمنی می‌تواند منجر به جریمه‌های سنگین، تعطیلی مجموعه و حتی پیگرد قانونی شود.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Why Choose Us Section */}
                    <section
                        id="why-us"
                        data-animate
                        className={`mb-24 transition-all duration-1000 delay-500 ${isVisible['why-us'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                    >
                        <div className="text-center mb-12">
                            <h2 className="text-3xl md:text-5xl font-bold mb-4">
                                چرا <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">فان‌تک</span>؟
                            </h2>
                            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                                ما بیش از ۵ سال تجربه در طراحی و راه اندازی اتاق فرار داریم
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {[
                                {
                                    icon: Award,
                                    value: '+۵۰',
                                    title: 'پروژه موفق',
                                    desc: 'اتاق فرار در سراسر ایران'
                                },
                                {
                                    icon: Users,
                                    value: '+۱۵',
                                    title: 'تیم متخصص',
                                    desc: 'مهندس و طراح حرفه‌ای'
                                },
                                {
                                    icon: Timer,
                                    value: '۵+',
                                    title: 'سال تجربه',
                                    desc: 'در صنعت تفریحات'
                                },
                                {
                                    icon: TrendingUp,
                                    value: '۹۸٪',
                                    title: 'رضایت مشتری',
                                    desc: 'بازخورد مثبت'
                                }
                            ].map((item, i) => (
                                <div
                                    key={i}
                                    className="group relative p-6 rounded-2xl bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700 overflow-hidden text-center transition-all duration-500 hover:border-purple-500/50 hover:shadow-[0_0_30px_rgba(168,85,247,0.2)]"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                    <div className="relative">
                                        <div className="inline-flex p-4 rounded-2xl bg-purple-500/20 mb-4 group-hover:scale-110 transition-transform duration-300">
                                            <item.icon className="w-8 h-8 text-purple-400" />
                                        </div>

                                        <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-2">
                                            {item.value}
                                        </div>

                                        <h3 className="text-xl font-bold text-white mb-1">{item.title}</h3>
                                        <p className="text-gray-400 text-sm">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Services List */}
                        <div className="mt-12 p-8 rounded-3xl bg-gradient-to-r from-purple-900/30 to-pink-900/30 border border-purple-500/20">
                            <h3 className="text-2xl font-bold text-white mb-6 text-center">خدمات تخصصی ما</h3>

                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {[
                                    'مشاوره و امکان‌سنجی پروژه',
                                    'طراحی سناریو و استوری‌بورد',
                                    'طراحی معماری و دکوراسیون',
                                    'تولید تجهیزات الکترونیکی',
                                    'نصب و راه‌اندازی کامل',
                                    'آموزش کارکنان و گیم‌مستر',
                                    'پشتیبانی و نگهداری',
                                    'ارتقا و بروزرسانی',
                                    'مشاوره بازاریابی'
                                ].map((service, i) => (
                                    <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white/5">
                                        <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                                        <span className="text-gray-300">{service}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* FAQ Section */}
                    <section
                        id="faq"
                        data-animate
                        className={`mb-24 transition-all duration-1000 delay-600 ${isVisible['faq'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                    >
                        <div className="text-center mb-12">
                            <h2 className="text-3xl md:text-5xl font-bold mb-4">
                                سوالات <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">متداول</span>
                            </h2>
                            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                                پاسخ سوالات رایج درباره راه اندازی اتاق فرار
                            </p>
                        </div>

                        <div className="max-w-4xl mx-auto space-y-4">
                            {faqData.map((faq, i) => (
                                <div
                                    key={i}
                                    className="rounded-2xl bg-gray-900/50 border border-gray-800 overflow-hidden transition-all duration-300 hover:border-gray-700"
                                >
                                    <button
                                        onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                        className="w-full flex items-center justify-between p-6 text-right"
                                    >
                                        <h3 className="text-lg font-bold text-white pr-4">{faq.question}</h3>
                                        <ChevronDown
                                            className={`w-6 h-6 text-purple-400 flex-shrink-0 transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`}
                                        />
                                    </button>

                                    <div className={`overflow-hidden transition-all duration-300 ${openFaq === i ? 'max-h-96 pb-6' : 'max-h-0'}`}>
                                        <p className="px-6 text-gray-400 leading-relaxed">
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
                                        src="/escape-room-hero.webp"
                                        alt="مشاوره رایگان راه اندازی اتاق فرار هوشمند - فان‌تک"
                                        fill
                                        className="object-cover opacity-40"
                                        sizes="100vw"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-br from-purple-900/90 via-pink-900/80 to-purple-900/90" />
                                </div>

                                <div className="relative p-10 sm:p-16 text-center">
                                    <div className="w-20 h-20 mx-auto mb-6 rounded-3xl bg-white/20 backdrop-blur flex items-center justify-center">
                                        <Rocket className="w-10 h-10 text-white" />
                                    </div>

                                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4">
                                        آماده راه اندازی اتاق فرار خود هستید؟
                                    </h2>

                                    <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
                                        از طراحی سناریو و دکور تا نصب پیشرفته‌ترین تجهیزات هوشمند و سیستم‌های الکترونیکی، ما در تمام مراحل همراه شما هستیم.
                                    </p>

                                    <div className="flex flex-wrap justify-center gap-3 mb-6">
                                        {['طراحی سناریو رایگان', 'تجهیزات هوشمند IOT', 'گارانتی طلایی', 'پشتیبانی فنی'].map((text, i) => (
                                            <div key={i} className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-sm">
                                                <CheckCircle className="w-4 h-4 text-purple-300" />
                                                <span>{text}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                        <button
                                            onClick={() => setShowPhoneModal(true)}
                                            className="inline-flex items-center justify-center gap-3 px-8 py-5 bg-white text-purple-700 rounded-2xl font-black text-xl shadow-2xl hover:bg-amber-50 transition"
                                        >
                                            <Phone className="w-6 h-6" />
                                            تماس با واحد فنی
                                        </button>
                                        <Link
                                            href={`/${locale}/catalogue`}
                                            className="inline-flex items-center justify-center gap-3 px-8 py-5 bg-purple-600 hover:bg-purple-500 rounded-2xl font-bold text-xl transition text-white"
                                        >
                                            <Package className="w-6 h-6" />
                                            کاتالوگ تجهیزات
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
                            themeColor="#9333ea"
                        />
                    )}
                </AnimatePresence>

                {/* Custom Styles for Animations */}
                <style jsx>{`
                    @keyframes pulse {
                        0%, 100% { opacity: 0.2; }
                        50% { opacity: 0.3; }
                    }
                `}</style>
            </div>
        </>
    );
};

export default EscapeRoomGuide;
