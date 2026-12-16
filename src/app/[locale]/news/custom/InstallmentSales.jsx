'use client';

import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
    CreditCard,
    CalendarDays,
    Percent,
    UserCheck,
    Rocket,
    CheckCircle,
    ChevronDown,
    Phone,
    Calculator,
    TrendingUp,
    Shield,
    Clock,
    FileText,
    Building,
    Banknote,
    PiggyBank,
    ArrowRight,
    Star,
    Award,
    Target,
    Zap,
    BarChart3,
    CircleDollarSign,
    Sparkles,
    MessageCircle,
    HandCoins,
    Wallet,
    BadgeCheck,
    Scale,
    Gift,
    ArrowDown,
    Package
} from 'lucide-react';
import PhoneModal from '@/app/components/PhoneModal/PhoneModal';

const InstallmentSales = ({ locale }) => {
    const { t: tProducts } = useTranslation('products');
    const [openFaq, setOpenFaq] = useState(null);
    const [selectedPlan, setSelectedPlan] = useState(1);
    const [showPhoneModal, setShowPhoneModal] = useState(false);
    const [isMounted, setIsMounted] = useState(false);

    React.useEffect(() => {
        setIsMounted(true);
    }, []);

    const faqData = [
        {
            question: "چه مدارکی برای خرید اقساطی شهربازی نیاز است؟",
            answer: "برای خرید اقساطی تجهیزات شهربازی تنها به چک صیادی معتبر (صیاد ۲ یا بنفش) نیاز دارید. نیازی به ضامن، سند ملکی یا فیش حقوقی نیست. تنها کافیست اعتبار بانکی چک شما تایید شود که این فرآیند کمتر از ۴۸ ساعت زمان می‌برد."
        },
        {
            question: "حداکثر مدت اقساط چقدر است؟",
            answer: "شرایط پرداخت اقساط بسته به میزان خرید از ۴ تا ۱۲ ماه متغیر است. برای خریدهای بالای ۵ میلیارد تومان، امکان تقسیط تا ۱۸ ماه نیز وجود دارد. مبلغ پیش‌پرداخت حداقل ۳۰ درصد است."
        },
        {
            question: "آیا امکان خرید تمام محصولات به صورت اقساطی وجود دارد؟",
            answer: "بله، تمام محصولات فان‌تک شامل لیزرتگ، ایرهاکی رباتیک، هند اسپید، تجهیزات اتاق فرار، سافت پلی و... مشمول طرح فروش اقساطی می‌شوند. حتی پکیج‌های کامل راه‌اندازی شهربازی نیز قابل خرید اقساطی هستند."
        },
        {
            question: "نرخ کارمزد اقساط چقدر است؟",
            answer: "نرخ کارمزد ما بسیار رقابتی و کمتر از نرخ بانکی است. بسته به مدت بازپرداخت، کارمزد بین ۲ تا ۴ درصد ماهانه است. برای مشتریان قدیمی و خریدهای عمده، تخفیفات ویژه‌ای در نظر گرفته شده است."
        },
        {
            question: "آیا می‌توان اقساط را زودتر تسویه کرد؟",
            answer: "بله، تسویه زودتر از موعد بدون هیچ جریمه‌ای امکان‌پذیر است و در صورت تسویه کامل، سود ماه‌های باقی‌مانده محاسبه نخواهد شد. این انعطاف‌پذیری به شما اجازه می‌دهد در صورت رونق کسب‌وکار، سریع‌تر بدهی خود را تسویه کنید."
        },
        {
            question: "ضمانت دستگاه‌ها در خرید اقساطی چگونه است؟",
            answer: "ضمانت و خدمات پس از فروش در خرید اقساطی دقیقاً مشابه خرید نقدی است. تمام دستگاه‌ها دارای ۱۸ ماه گارانتی کامل و ۱۰ سال خدمات پس از فروش هستند. نصب و آموزش نیز رایگان انجام می‌شود."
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
        "headline": "فروش اقساطی تجهیزات شهربازی - شروع کسب‌وکار با سرمایه کم",
        "image": "https://funtec.ir/installment-hero.webp",
        "description": "راهنمای کامل خرید اقساطی تجهیزات شهربازی، وسایل بازی و تفریحی با چک صیادی بدون ضامن",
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
        "datePublished": "2024-04-10",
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
                "name": "فروش اقساطی تجهیزات شهربازی",
                "item": "https://funtec.ir/fa/news/فروش-اقساطی-وسایل-شهربازی"
            }
        ]
    };

    const paymentPlans = [
        { months: 4, downPayment: 40, monthlyRate: 2, label: 'اقتصادی' },
        { months: 8, downPayment: 30, monthlyRate: 2.5, label: 'محبوب' },
        { months: 12, downPayment: 30, monthlyRate: 3, label: 'بلندمدت' }
    ];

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

                {/* Hero Section - Redesigned */}
                <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
                    {/* Background Image */}
                    <div className="absolute inset-0 z-0">
                        <Image
                            src="/installment-hero.webp"
                            alt="فروش اقساطی تجهیزات شهربازی - خرید وسایل شهربازی با چک"
                            fill
                            className="object-cover"
                            priority
                        />
                        {/* Dark Overlay */}
                        <div className="absolute inset-0 bg-slate-950/80" />
                        {/* Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/50 via-transparent to-slate-950" />
                    </div>

                    {/* Decorative Gold Glow */}
                    <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-amber-500/20 rounded-full blur-[120px] z-0" />
                    <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-yellow-500/10 rounded-full blur-[100px] z-0" />

                    {/* Content */}
                    <div className="relative z-10 w-full max-w-6xl mx-auto px-4 py-20">
                        <div className="text-center">
                            {/* Badge */}
                            <div className="inline-flex items-center gap-2 px-5 py-2.5 mb-8 rounded-full bg-amber-500/10 border border-amber-500/30 backdrop-blur-sm">
                                <CircleDollarSign className="w-5 h-5 text-amber-400" />
                                <span className="text-sm font-semibold text-amber-300">فرصت ویژه سرمایه‌گذاری ۱۴۰۵</span>
                            </div>

                            {/* Main Title */}
                            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight">
                                <span className="block text-transparent bg-clip-text bg-gradient-to-l from-amber-300 via-yellow-400 to-amber-500">
                                    فروش اقساطی
                                </span>
                                <span className="block text-white mt-2 text-3xl sm:text-4xl md:text-5xl">
                                    تجهیزات شهربازی
                                </span>
                            </h1>

                            {/* Subtitle */}
                            <p className="text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed px-4">
                                با <strong className="text-amber-400">خرید اقساطی شهربازی</strong>، همین امروز کسب‌وکار خود را راه‌اندازی کنید.
                                <br className="hidden sm:block" />
                                <strong className="text-amber-300">بدون ضامن • بدون سند • فقط با چک صیادی</strong>
                            </p>

                            {/* Trust Badges */}
                            <div className="flex flex-wrap justify-center gap-3 mb-10">
                                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/80 border border-slate-700">
                                    <Shield className="w-4 h-4 text-amber-400" />
                                    <span className="text-sm font-medium text-slate-200">بدون ضامن</span>
                                </div>
                                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/80 border border-slate-700">
                                    <Clock className="w-4 h-4 text-amber-400" />
                                    <span className="text-sm font-medium text-slate-200">تا ۱۲ ماه اقساط</span>
                                </div>
                                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/80 border border-slate-700">
                                    <Percent className="w-4 h-4 text-amber-400" />
                                    <span className="text-sm font-medium text-slate-200">کمترین کارمزد</span>
                                </div>
                            </div>

                            {/* CTA Buttons */}
                            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                                <a
                                    href="tel:+989194609590"
                                    className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-l from-amber-500 to-yellow-500 rounded-xl font-bold text-lg text-slate-900 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-amber-500/30"
                                >
                                    <Calculator className="w-6 h-6" />
                                    <span>محاسبه اقساط من</span>
                                </a>
                                <a
                                    href="#how-it-works"
                                    className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-slate-800/80 border border-slate-600 rounded-xl font-bold text-lg text-white transition-all duration-300 hover:bg-slate-700 hover:border-slate-500"
                                >
                                    <FileText className="w-6 h-6" />
                                    <span>شرایط و مدارک</span>
                                </a>
                            </div>
                        </div>

                        {/* Stats Row */}
                        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
                            {[
                                { value: '۳۰٪', label: 'پیش‌پرداخت' },
                                { value: '۱۲', label: 'ماه اقساط' },
                                { value: '۴۸', label: 'ساعت تایید' },
                                { value: '۱۰۰+', label: 'مشتری راضی' }
                            ].map((stat, i) => (
                                <div key={i} className="text-center p-4 rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-sm">
                                    <div className="text-2xl sm:text-3xl font-black text-amber-400 mb-1">
                                        {stat.value}
                                    </div>
                                    <div className="text-sm text-slate-400">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Scroll Indicator */}
                    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
                        <a href="#intro" className="flex flex-col items-center gap-2 text-slate-400 hover:text-amber-400 transition-colors">
                            <span className="text-sm">ادامه مطلب</span>
                            <ArrowDown className="w-5 h-5 animate-bounce" />
                        </a>
                    </div>
                </section>

                {/* Main Content */}
                <main className="relative z-10 max-w-7xl mx-auto px-4 py-20">

                    {/* Introduction Section */}
                    <section id="intro" className="mb-24 scroll-mt-20">
                        <div className="relative p-6 sm:p-8 md:p-12 rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 overflow-hidden">
                            {/* Decorative */}
                            <div className="absolute top-0 right-0 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

                            <div className="relative grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                                <div>
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="p-3 rounded-2xl bg-amber-500/20 border border-amber-500/30">
                                            <TrendingUp className="w-7 h-7 text-amber-400" />
                                        </div>
                                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
                                            مدل هوشمند <span className="text-amber-400">سرمایه‌گذاری</span>
                                        </h2>
                                    </div>

                                    <div className="space-y-4 text-slate-300 text-base sm:text-lg leading-relaxed">
                                        <p>
                                            در شرایط اقتصادی امروز، <strong className="text-white">مدیریت نقدینگی</strong> مهم‌ترین مهارت یک مدیر موفق است. چرا باید تمام سرمایه خود را در ابتدا صرف خرید دستگاه کنید در حالی که می‌توانید با <strong className="text-amber-400">خرید اقساطی تجهیزات شهربازی</strong>، بخشی از بودجه را صرف دکوراسیون، تبلیغات و سرمایه در گردش کنید؟
                                        </p>

                                        <p>
                                            مدل <strong className="text-amber-400">سرمایه گذاری شهربازی</strong> ما بر این اصل استوار است: <em className="text-amber-300 not-italic font-semibold">"دستگاه‌ها خودشان اقساطشان را می‌پردازند"</em>. با شروع فعالیت شهربازی، درآمد روزانه شما به راحتی می‌تواند اقساط ماهانه را پوشش دهد.
                                        </p>
                                    </div>
                                </div>

                                {/* ROI Card */}
                                <div className="bg-slate-950/50 rounded-2xl p-5 sm:p-6 border border-slate-700">
                                    <h3 className="text-lg sm:text-xl font-bold text-amber-400 mb-4 flex items-center gap-2">
                                        <BarChart3 className="w-5 h-5 sm:w-6 sm:h-6" />
                                        مثال: پکیج لیزرتگ ۵ نفره
                                    </h3>

                                    <div className="space-y-3">
                                        <div className="flex justify-between items-center p-3 rounded-xl bg-slate-800/80">
                                            <span className="text-slate-400 text-sm sm:text-base">قیمت پکیج:</span>
                                            <span className="font-bold text-white text-sm sm:text-base">۱,۲۰۰,۰۰۰,۰۰۰ تومان</span>
                                        </div>
                                        <div className="flex justify-between items-center p-3 rounded-xl bg-slate-800/80">
                                            <span className="text-slate-400 text-sm sm:text-base">پیش‌پرداخت (۳۰٪):</span>
                                            <span className="font-bold text-white text-sm sm:text-base">۳۶۰,۰۰۰,۰۰۰ تومان</span>
                                        </div>
                                        <div className="flex justify-between items-center p-3 rounded-xl bg-slate-800/80">
                                            <span className="text-slate-400 text-sm sm:text-base">مبلغ هر قسط (۸ ماه):</span>
                                            <span className="font-bold text-amber-400 text-sm sm:text-base">≈ ۱۱۵,۰۰۰,۰۰۰ تومان</span>
                                        </div>

                                        <div className="h-px bg-slate-700 my-2" />

                                        <div className="flex justify-between items-center p-3 rounded-xl bg-green-500/10 border border-green-500/30">
                                            <span className="text-green-400 text-sm sm:text-base">درآمد ماهانه تخمینی:</span>
                                            <span className="font-bold text-green-400 text-sm sm:text-base">۱۵۰,۰۰۰,۰۰۰+ تومان</span>
                                        </div>

                                        <p className="text-xs text-slate-500 text-center mt-3">
                                            * بر اساس ۱۵ بازی در روز، ۲۵ روز فعالیت
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Benefits Section */}
                    <section className="mb-24">
                        <div className="text-center mb-12">
                            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                                مزایای <span className="text-transparent bg-clip-text bg-gradient-to-l from-amber-400 to-yellow-500">خرید اقساطی</span>
                            </h2>
                            <p className="text-lg sm:text-xl text-slate-400 max-w-3xl mx-auto">
                                چرا سرمایه‌گذاران هوشمند از طرح اقساطی فان‌تک استفاده می‌کنند؟
                            </p>
                        </div>

                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                            {[
                                {
                                    icon: Shield,
                                    title: 'بدون ضامن و سند',
                                    desc: 'نیازی به ضامن، سند ملکی یا فیش حقوقی نیست. فقط چک صیادی معتبر.',
                                    color: 'bg-emerald-500'
                                },
                                {
                                    icon: Percent,
                                    title: 'کمترین کارمزد بازار',
                                    desc: 'نرخ کارمزد ما کمتر از بانک‌ها است. شفاف و بدون هزینه پنهان.',
                                    color: 'bg-amber-500'
                                },
                                {
                                    icon: CalendarDays,
                                    title: 'اقساط بلندمدت',
                                    desc: 'امکان بازپرداخت تا ۱۲ ماه و در موارد خاص تا ۱۸ ماه.',
                                    color: 'bg-blue-500'
                                },
                                {
                                    icon: Zap,
                                    title: 'تحویل سریع',
                                    desc: 'پس از تایید اعتبار، تولید بلافاصله آغاز می‌شود.',
                                    color: 'bg-purple-500'
                                },
                                {
                                    icon: Award,
                                    title: 'گارانتی کامل',
                                    desc: 'خرید اقساطی هیچ تفاوتی با نقدی ندارد. ۱۸ ماه گارانتی.',
                                    color: 'bg-rose-500'
                                },
                                {
                                    icon: HandCoins,
                                    title: 'تسویه زودتر بدون جریمه',
                                    desc: 'هر زمان بخواهید بدون جریمه تسویه کنید.',
                                    color: 'bg-teal-500'
                                }
                            ].map((item, i) => (
                                <div
                                    key={i}
                                    className="group p-5 sm:p-6 rounded-2xl bg-slate-900 border border-slate-800 transition-all duration-300 hover:border-amber-500/40 hover:bg-slate-800/50"
                                >
                                    <div className={`inline-flex p-3 rounded-xl ${item.color} mb-4`}>
                                        <item.icon className="w-6 h-6 text-white" />
                                    </div>

                                    <h3 className="text-lg sm:text-xl font-bold text-white mb-2">{item.title}</h3>
                                    <p className="text-slate-400 text-sm sm:text-base">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Payment Calculator */}
                    <section className="mb-24">
                        <div className="text-center mb-12">
                            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                                <span className="text-transparent bg-clip-text bg-gradient-to-l from-amber-400 to-yellow-500">محاسبه‌گر</span> اقساط
                            </h2>
                            <p className="text-lg sm:text-xl text-slate-400">
                                پلن مناسب خود را انتخاب کنید
                            </p>
                        </div>

                        <div className="relative p-5 sm:p-8 md:p-12 rounded-3xl bg-slate-900 border border-slate-700 overflow-hidden">
                            {/* Top Accent Line */}
                            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-l from-amber-500 via-yellow-400 to-amber-500" />

                            {/* Plan Selection */}
                            <div className="grid grid-cols-3 gap-3 sm:gap-6 mb-8">
                                {paymentPlans.map((plan, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setSelectedPlan(i)}
                                        className={`relative p-3 sm:p-6 rounded-xl sm:rounded-2xl border-2 transition-all duration-300 ${selectedPlan === i
                                            ? 'border-amber-500 bg-amber-500/10'
                                            : 'border-slate-700 bg-slate-800/50 hover:border-slate-600'
                                            }`}
                                    >
                                        {i === 1 && (
                                            <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 px-2 sm:px-3 py-0.5 sm:py-1 bg-amber-500 rounded-full text-[10px] sm:text-xs font-bold text-slate-900 whitespace-nowrap">
                                                پیشنهادی
                                            </div>
                                        )}

                                        <div className="text-center">
                                            <div className={`text-xl sm:text-2xl md:text-3xl font-black mb-1 ${selectedPlan === i ? 'text-amber-400' : 'text-white'}`}>
                                                {plan.months}
                                            </div>
                                            <div className="text-xs sm:text-sm text-slate-400 mb-2 sm:mb-3">ماهه</div>

                                            <div className="hidden sm:block space-y-1 text-xs sm:text-sm">
                                                <div className="flex justify-between gap-1">
                                                    <span className="text-slate-500">پیش:</span>
                                                    <span className="font-medium">{plan.downPayment}٪</span>
                                                </div>
                                                <div className="flex justify-between gap-1">
                                                    <span className="text-slate-500">کارمزد:</span>
                                                    <span className="font-medium">{plan.monthlyRate}٪</span>
                                                </div>
                                            </div>
                                        </div>
                                    </button>
                                ))}
                            </div>

                            {/* Calculator Display */}
                            <div className="bg-slate-950 rounded-2xl p-4 sm:p-6 border border-slate-800">
                                <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 mb-6">
                                    <div>
                                        <label className="block text-sm text-slate-400 mb-2">مبلغ خرید (تومان)</label>
                                        <div className="relative">
                                            <input
                                                type="text"
                                                value="۲,۰۰۰,۰۰۰,۰۰۰"
                                                readOnly
                                                className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white text-base sm:text-lg font-bold focus:outline-none focus:border-amber-500 text-left"
                                                dir="ltr"
                                            />
                                            <Wallet className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm text-slate-400 mb-2">تعداد اقساط</label>
                                        <div className="relative">
                                            <input
                                                type="text"
                                                value={`${paymentPlans[selectedPlan].months} ماه`}
                                                readOnly
                                                className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white text-base sm:text-lg font-bold focus:outline-none"
                                            />
                                            <CalendarDays className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                                        </div>
                                    </div>
                                </div>

                                <div className="h-px bg-slate-800 my-4 sm:my-6" />

                                <div className="grid grid-cols-3 gap-2 sm:gap-4">
                                    <div className="text-center p-3 sm:p-4 rounded-xl bg-slate-800/50">
                                        <div className="text-xs sm:text-sm text-slate-400 mb-1">پیش‌پرداخت</div>
                                        <div className="text-sm sm:text-xl md:text-2xl font-black text-white">
                                            {(2000000000 * paymentPlans[selectedPlan].downPayment / 100 / 1000000).toLocaleString('fa-IR')}
                                        </div>
                                        <div className="text-[10px] sm:text-xs text-slate-500">میلیون تومان</div>
                                    </div>

                                    <div className="text-center p-3 sm:p-4 rounded-xl bg-amber-500/10 border border-amber-500/30">
                                        <div className="text-xs sm:text-sm text-amber-400 mb-1">هر قسط</div>
                                        <div className="text-sm sm:text-xl md:text-2xl font-black text-amber-400">
                                            ≈ {Math.round((2000000000 * (100 - paymentPlans[selectedPlan].downPayment) / 100 * (1 + paymentPlans[selectedPlan].monthlyRate * paymentPlans[selectedPlan].months / 100)) / paymentPlans[selectedPlan].months / 1000000).toLocaleString('fa-IR')}
                                        </div>
                                        <div className="text-[10px] sm:text-xs text-amber-500/70">میلیون تومان</div>
                                    </div>

                                    <div className="text-center p-3 sm:p-4 rounded-xl bg-slate-800/50">
                                        <div className="text-xs sm:text-sm text-slate-400 mb-1">کل پرداختی</div>
                                        <div className="text-sm sm:text-xl md:text-2xl font-black text-white">
                                            ≈ {Math.round(2000000000 * (1 + paymentPlans[selectedPlan].monthlyRate * paymentPlans[selectedPlan].months / 100) / 1000000000).toLocaleString('fa-IR')}
                                        </div>
                                        <div className="text-[10px] sm:text-xs text-slate-500">میلیارد تومان</div>
                                    </div>
                                </div>

                                <p className="text-center text-xs sm:text-sm text-slate-500 mt-4">
                                    * محاسبه تقریبی است. برای پیش‌فاکتور دقیق تماس بگیرید.
                                </p>
                            </div>

                            <div className="text-center mt-6 sm:mt-8">
                                <a
                                    href="tel:+989194609590"
                                    className="inline-flex items-center gap-3 px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-l from-amber-500 to-yellow-500 rounded-xl font-bold text-base sm:text-lg text-slate-900 transition-all duration-300 hover:scale-105"
                                >
                                    <Phone className="w-5 h-5 sm:w-6 sm:h-6" />
                                    دریافت پیش‌فاکتور رسمی
                                </a>
                            </div>
                        </div>
                    </section>

                    {/* Comparison Table */}
                    <section className="mb-24">
                        <div className="text-center mb-12">
                            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                                مقایسه <span className="text-amber-400">نقدی</span> و <span className="text-amber-400">اقساطی</span>
                            </h2>
                            <p className="text-lg sm:text-xl text-slate-400">
                                کدام روش برای شما مناسب‌تر است؟
                            </p>
                        </div>

                        <div className="overflow-x-auto -mx-4 px-4">
                            <table className="w-full min-w-[500px]">
                                <thead>
                                    <tr className="bg-slate-800">
                                        <th className="p-3 sm:p-4 text-right text-slate-400 font-medium text-sm sm:text-base rounded-tr-xl">معیار</th>
                                        <th className="p-3 sm:p-4 text-center text-sm sm:text-base">
                                            <div className="inline-flex items-center gap-1 sm:gap-2 text-slate-300">
                                                <Banknote className="w-4 h-4 sm:w-5 sm:h-5" />
                                                نقدی
                                            </div>
                                        </th>
                                        <th className="p-3 sm:p-4 text-center text-sm sm:text-base rounded-tl-xl">
                                            <div className="inline-flex items-center gap-1 sm:gap-2 text-amber-400">
                                                <CreditCard className="w-4 h-4 sm:w-5 sm:h-5" />
                                                اقساطی
                                            </div>
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-800">
                                    {[
                                        { label: 'سرمایه اولیه', cash: '۱۰۰٪', installment: '۳۰٪', winner: 'installment' },
                                        { label: 'نقدینگی آزاد', cash: 'محدود', installment: 'زیاد', winner: 'installment' },
                                        { label: 'ریسک', cash: 'بالا', installment: 'پایین', winner: 'installment' },
                                        { label: 'رشد سریع‌تر', cash: 'محدود', installment: 'بیشتر', winner: 'installment' },
                                        { label: 'هزینه نهایی', cash: 'کمتر', installment: 'کمی بیشتر', winner: 'cash' },
                                        { label: 'ضمانت', cash: 'کامل', installment: 'کامل', winner: 'equal' },
                                    ].map((row, i) => (
                                        <tr key={i} className="bg-slate-900/50 hover:bg-slate-800/50 transition-colors">
                                            <td className="p-3 sm:p-4 font-medium text-white text-sm sm:text-base">{row.label}</td>
                                            <td className={`p-3 sm:p-4 text-center text-sm sm:text-base ${row.winner === 'cash' ? 'text-green-400' : 'text-slate-400'}`}>
                                                {row.winner === 'cash' && <CheckCircle className="w-4 h-4 inline ml-1" />}
                                                {row.cash}
                                            </td>
                                            <td className={`p-3 sm:p-4 text-center text-sm sm:text-base ${row.winner === 'installment' ? 'text-amber-400' : 'text-slate-400'}`}>
                                                {row.winner === 'installment' && <CheckCircle className="w-4 h-4 inline ml-1" />}
                                                {row.installment}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="mt-6 sm:mt-8 p-4 sm:p-6 rounded-2xl bg-amber-500/10 border border-amber-500/20">
                            <p className="text-center text-amber-300 text-sm sm:text-base md:text-lg">
                                <strong>نتیجه:</strong> اگر نقدینگی دارید خرید نقدی بهتر است. در غیر این صورت <strong>خرید اقساطی</strong> هوشمندانه‌تر است.
                            </p>
                        </div>
                    </section>

                    {/* How It Works */}
                    <section id="how-it-works" className="mb-24 scroll-mt-20">
                        <div className="text-center mb-12">
                            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                                مراحل <span className="text-transparent bg-clip-text bg-gradient-to-l from-amber-400 to-yellow-500">خرید اقساطی</span>
                            </h2>
                            <p className="text-lg sm:text-xl text-slate-400">
                                فرآیند ساده خرید وسایل شهربازی با چک
                            </p>
                        </div>

                        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                            <div className="relative h-[300px] sm:h-[400px] rounded-3xl overflow-hidden order-2 lg:order-1">
                                <Image
                                    src="/installment-check.webp"
                                    alt="خرید وسایل شهربازی با چک"
                                    fill
                                    className="object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                            </div>

                            <div className="space-y-4 sm:space-y-6 order-1 lg:order-2">
                                {[
                                    { step: '۱', title: 'مشاوره و انتخاب', desc: 'با کارشناسان تماس بگیرید' },
                                    { step: '۲', title: 'ارائه چک صیادی', desc: 'چک‌های اقساط + تضمین' },
                                    { step: '۳', title: 'بررسی اعتبار', desc: 'تایید در ۴۸ ساعت' },
                                    { step: '۴', title: 'عقد قرارداد', desc: 'شروع تولید دستگاه‌ها' },
                                    { step: '۵', title: 'تحویل و نصب', desc: 'آموزش کامل پرسنل' }
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-3 sm:gap-4">
                                        <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-amber-500 to-yellow-500 flex items-center justify-center font-black text-slate-900 text-base sm:text-lg">
                                            {item.step}
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-white text-base sm:text-lg">{item.title}</h3>
                                            <p className="text-slate-400 text-sm sm:text-base">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Requirements */}
                    <section className="mb-24">
                        <div className="p-5 sm:p-8 md:p-12 rounded-3xl bg-slate-900 border border-slate-700">
                            <div className="grid md:grid-cols-2 gap-8 md:gap-12">
                                <div>
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="p-2.5 sm:p-3 rounded-xl bg-green-500/20 border border-green-500/30">
                                            <FileText className="w-6 h-6 sm:w-7 sm:h-7 text-green-400" />
                                        </div>
                                        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold">مدارک لازم</h2>
                                    </div>

                                    <ul className="space-y-3 sm:space-y-4">
                                        {[
                                            'چک صیادی (بنفش) معتبر',
                                            'کارت ملی صاحب چک',
                                            'شماره شبا حساب',
                                            'آدرس محل نصب'
                                        ].map((item, i) => (
                                            <li key={i} className="flex items-center gap-3">
                                                <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-green-400 flex-shrink-0" />
                                                <span className="text-slate-300 text-sm sm:text-base md:text-lg">{item}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <div className="mt-6 p-3 sm:p-4 rounded-xl bg-green-500/10 border border-green-500/20">
                                        <p className="text-green-300 text-xs sm:text-sm">
                                            <strong>توجه:</strong> نیازی به ضامن یا سند ملکی نیست!
                                        </p>
                                    </div>
                                </div>

                                <div>
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="p-2.5 sm:p-3 rounded-xl bg-amber-500/20 border border-amber-500/30">
                                            <Scale className="w-6 h-6 sm:w-7 sm:h-7 text-amber-400" />
                                        </div>
                                        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold">شرایط چک</h2>
                                    </div>

                                    <ul className="space-y-3">
                                        {[
                                            'چک نوع صیادی (بنفش)',
                                            'بدون سابقه برگشتی',
                                            'فاصله ۳۰ روزه بین چک‌ها',
                                            'یک چک تضمین کل مبلغ',
                                            'امضا مطابق نمونه بانکی'
                                        ].map((item, i) => (
                                            <li key={i} className="flex items-center gap-3">
                                                <div className="w-2 h-2 rounded-full bg-amber-400 flex-shrink-0" />
                                                <span className="text-slate-300 text-sm sm:text-base">{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Products */}
                    <section className="mb-24">
                        <div className="text-center mb-12">
                            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                                محصولات <span className="text-amber-400">اقساطی</span>
                            </h2>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
                            {[
                                { name: 'لیزرتگ', price: 'از ۱.۲ میلیارد' },
                                { name: 'ایرهاکی رباتیک', price: 'از ۴۵۰ میلیون' },
                                { name: 'هند اسپید', price: 'از ۳۰۰ میلیون' },
                                { name: 'اتاق فرار', price: 'از ۵۰۰ میلیون' },
                                { name: 'بولینگ کودک', price: 'از ۶۰۰ میلیون' },
                                { name: 'سافت پلی', price: 'بر اساس متراژ' },
                                { name: 'ترامپولین', price: 'بر اساس متراژ' },
                                { name: 'پکیج کامل', price: 'مشاوره رایگان' }
                            ].map((product, i) => (
                                <div
                                    key={i}
                                    className="p-3 sm:p-4 rounded-xl bg-slate-800/50 border border-slate-700 hover:border-amber-500/30 transition-colors"
                                >
                                    <h3 className="font-bold text-white text-sm sm:text-base mb-1">{product.name}</h3>
                                    <p className="text-xs sm:text-sm text-amber-400">{product.price}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Success Story */}
                    <section className="mb-24">
                        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 items-center">
                            <div className="order-2 lg:order-1">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="p-2.5 sm:p-3 rounded-xl bg-amber-500/20 border border-amber-500/30">
                                        <Award className="w-6 h-6 sm:w-7 sm:h-7 text-amber-400" />
                                    </div>
                                    <h2 className="text-xl sm:text-2xl md:text-3xl font-bold">داستان موفقیت</h2>
                                </div>

                                <blockquote className="text-base sm:text-lg text-slate-300 leading-relaxed mb-6 border-r-4 border-amber-500 pr-4">
                                    "با سرمایه ۵۰۰ میلیون، لیزرتگ ۸ نفره راه‌اندازی کردم. ۳۰٪ پیش‌پرداخت دادم و بقیه را در ۱۰ قسط پرداختم. الان ماهانه بیش از ۲۰۰ میلیون درآمد دارم!"
                                </blockquote>

                                <div className="flex items-center gap-3 sm:gap-4">
                                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-amber-500 to-yellow-500 flex items-center justify-center font-bold text-slate-900 text-sm sm:text-base">
                                        م.ر
                                    </div>
                                    <div>
                                        <div className="font-bold text-white text-sm sm:text-base">محمد رضایی</div>
                                        <div className="text-xs sm:text-sm text-slate-400">مدیر مجموعه تفریحی پلاس</div>
                                    </div>
                                </div>
                            </div>

                            <div className="order-1 lg:order-2 relative h-[250px] sm:h-[350px] rounded-3xl overflow-hidden">
                                <Image
                                    src="/installment-success.webp"
                                    alt="موفقیت سرمایه گذاری شهربازی"
                                    fill
                                    className="object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-slate-950/60 via-transparent to-transparent" />
                            </div>
                        </div>
                    </section>

                    {/* FAQ */}
                    <section className="mb-24">
                        <div className="text-center mb-12">
                            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                                سوالات <span className="text-amber-400">متداول</span>
                            </h2>
                        </div>

                        <div className="max-w-4xl mx-auto space-y-3 sm:space-y-4">
                            {faqData.map((faq, i) => (
                                <div
                                    key={i}
                                    className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden"
                                >
                                    <button
                                        onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                        className="w-full flex items-center justify-between p-4 sm:p-6 text-right"
                                    >
                                        <h3 className="text-sm sm:text-base md:text-lg font-bold text-white pl-4">{faq.question}</h3>
                                        <ChevronDown
                                            className={`w-5 h-5 sm:w-6 sm:h-6 text-amber-400 flex-shrink-0 transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`}
                                        />
                                    </button>

                                    <div className={`overflow-hidden transition-all duration-300 ${openFaq === i ? 'max-h-96 pb-4 sm:pb-6' : 'max-h-0'}`}>
                                        <p className="px-4 sm:px-6 text-slate-400 text-sm sm:text-base leading-relaxed">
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
                                        src="/installment-hero.webp"
                                        alt="خرید اقساطی تجهیزات شهربازی با چک صیادی - فان‌تک"
                                        fill
                                        className="object-cover opacity-30"
                                        sizes="100vw"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-br from-amber-600/90 via-yellow-600/80 to-amber-900/90" />
                                </div>

                                <div className="relative p-10 sm:p-16 text-center">
                                    <div className="w-20 h-20 mx-auto mb-6 rounded-3xl bg-white/20 backdrop-blur flex items-center justify-center">
                                        <HandCoins className="w-10 h-10 text-white" />
                                    </div>

                                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4">
                                        همین امروز با ۳۰٪ پیش‌پرداخت شروع کنید
                                    </h2>

                                    <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
                                        ما با فروش اقساطی تجهیزات شهربازی، مسیر را برای سرمایه‌گذاران هموار کرده‌ایم. دستگاه‌ها خودشان اقساطشان را می‌پردازند.
                                    </p>

                                    <div className="flex flex-wrap justify-center gap-3 mb-6">
                                        {['بدون ضامن', 'چک صیادی', 'تایید ۴۸ ساعته', '۱۸ ماه گارانتی'].map((text, i) => (
                                            <div key={i} className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-sm">
                                                <CheckCircle className="w-4 h-4 text-amber-300" />
                                                <span>{text}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                        <button
                                            onClick={() => setShowPhoneModal(true)}
                                            className="inline-flex items-center justify-center gap-3 px-8 py-5 bg-white text-amber-700 rounded-2xl font-black text-xl shadow-2xl hover:bg-amber-50 transition"
                                        >
                                            <Phone className="w-6 h-6" />
                                          تماس با کارشناسان
                                        </button>
                                        <Link
                                            href={`/${locale}/catalogue`}
                                            className="inline-flex items-center justify-center gap-3 px-8 py-5 bg-amber-500 hover:bg-amber-400 rounded-2xl font-bold text-xl transition text-white"
                                        >
                                            <Package className="w-6 h-6" />
                                            کاتالوگ ۱۴۰۵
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
                            themeColor="#f59e0b"
                        />
                    )}
                </AnimatePresence>
            </div>
        </>
    );
};

export default InstallmentSales;
