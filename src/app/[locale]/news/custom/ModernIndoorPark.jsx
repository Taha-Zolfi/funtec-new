'use client';

import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence } from 'framer-motion';
import {
    Phone,
    Sparkles,
    Box,
    CheckCircle,
    ChevronDown,
    ArrowRight,
    Users,
    Cpu,
    Rocket,
    Layers,
    Zap,
    Wifi,
    MonitorPlay,
    Share2,
    Lightbulb,
    ScanLine,
    Shield,
    TrendingUp,
    Target,
    Star,
    MapPin,
    Building2,
    CircleDollarSign,
    Hammer,
    HeartHandshake,
    ThumbsUp,
    Truck
} from 'lucide-react';
import PhoneModal from '@/app/components/PhoneModal/PhoneModal';

function Trophy(props) {
    return (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
            <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
            <path d="M4 22h16" />
            <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
            <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
            <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
        </svg>
    );
}

function Crosshair(props) {
    return (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="22" x2="18" y1="12" y2="12" />
            <line x1="6" x2="2" y1="12" y2="12" />
            <line x1="12" x2="12" y1="6" y2="2" />
            <line x1="12" x2="12" y1="22" y2="18" />
        </svg>
    );
}

function Lock(props) {
    return (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
    );
}

const SectionBadge = ({ text }) => (
    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-6">
        <Sparkles className="w-4 h-4 text-indigo-400" />
        <span className="text-indigo-300 text-sm font-semibold tracking-wide">{text}</span>
    </div>
);

const SectionHeader = ({ badge, title, subtitle }) => (
    <div className="text-center mb-16 max-w-3xl mx-auto">
        {badge && <SectionBadge text={badge} />}
        <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-5 leading-tight">
            {title}
        </h2>
        <p className="text-gray-400 text-lg leading-relaxed">{subtitle}</p>
    </div>
);

const ModernIndoorPark = ({ locale }) => {
    const { t: tProducts } = useTranslation('products');
    const [isMounted, setIsMounted] = useState(false);
    const [showPhoneModal, setShowPhoneModal] = useState(false);
    const [openFaq, setOpenFaq] = useState(null);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    const stats = [
        { value: '۱۵۰+', label: 'پروژه موفق نصب تجهیزات شهربازی', icon: Building2 },
        { value: '۲۴', label: 'استان تحت پوشش فروش و خدمات', icon: MapPin },
        { value: '۵', label: 'سال گارانتی تجهیزات شهربازی', icon: Shield },
        { value: '۹۸٪', label: 'رضایت مشتریان از خرید تجهیزات', icon: ThumbsUp }
    ];

    const productCategories = [
        {
            title: 'تجهیزات بازی گروهی و تیمی',
            desc: 'لیزرتگ، بامپرکار، نبرد توپ و دستگاه‌های گروهی شهربازی. ایده‌آل برای تفریحات تیمی و افزایش درآمد مجموعه.',
            icon: Users,
            color: 'from-violet-500 to-purple-600',
            features: ['لیزرتگ نسل ۴', 'بامپرکار حرفه‌ای', 'نبرد توپ هوشمند', 'بازی‌های تیمی VR']
        },
        {
            title: 'تجهیزات شهربازی سرپوشیده',
            desc: 'سافت‌پلی، ترامپولین پارک، نینجا کورس و تمامی لوازم شهربازی سرپوشیده مدرن با طراحی تعاملی.',
            icon: Building2,
            color: 'from-blue-500 to-cyan-500',
            features: ['سافت‌پلی مدرن', 'ترامپولین پارک', 'نینجا کورس', 'پلی‌گراند تعاملی']
        },
        {
            title: 'شبیه‌ساز و واقعیت مجازی',
            desc: 'شبیه‌سازهای حرکت، VR سوار‌شدنی، سینمای تعاملی ۷ بعدی. دستگاه‌های مدرن و جدید با بالاترین سودآوری.',
            icon: MonitorPlay,
            color: 'from-pink-500 to-rose-500',
            features: ['VR ۳۶۰ درجه', 'شبیه‌ساز رانندگی', 'سینما ۷ بعدی', 'شبیه‌ساز پرواز']
        },
        {
            title: 'تجهیزات اتوماسیون و هوشمند',
            desc: 'سیستم کارت‌خوان RFID، مچ‌بند هوشمند، نرم‌افزار باشگاه مشتریان و اپلیکیشن اختصاصی شهربازی.',
            icon: Cpu,
            color: 'from-amber-500 to-orange-500',
            features: ['کارت‌خوان RFID', 'مچ‌بند هوشمند', 'نرم‌افزار مدیریت', 'اپلیکیشن اختصاصی']
        }
    ];

    const whyUs = [
        {
            icon: Hammer,
            title: 'تولید کننده مستقیم',
            desc: 'خرید تجهیزات شهربازی با قیمت کارخانه بدون واسطه. تولید کننده تجهیزات شهربازی و بازی‌های گروهی در ایران.'
        },
        {
            icon: Shield,
            title: 'گارانتی ۵ ساله',
            desc: 'تمامی لوازم شهربازی با ۵ سال گارانتی و ۱۰ سال خدمات پس از فروش عرضه می‌شوند.'
        },
        {
            icon: Truck,
            title: 'نصب سراسری',
            desc: 'ارسال و نصب تجهیزات شهربازی در تمامی نقاط ایران. تیم نصب حرفه‌ای با تجربه بالا.'
        },
        {
            icon: Lightbulb,
            title: 'مشاوره رایگان طراحی',
            desc: 'از ایده‌پردازی تا اجرا. طراحی پلان شهربازی، تخمین هزینه راه‌اندازی و انتخاب بهترین وسایل شهربازی برای سرمایه‌گذاری.'
        },
        {
            icon: TrendingUp,
            title: 'تحلیل سودآوری',
            desc: 'بررسی سرمایه لازم برای راه‌اندازی شهربازی و پیش‌بینی بازگشت سرمایه قبل از خرید.'
        },
        {
            icon: HeartHandshake,
            title: 'پشتیبانی مادام‌العمر',
            desc: 'قطعات یدکی همیشه موجود. تیم فنی پاسخگوی ۲۴ ساعته برای رفع هر مشکل تجهیزات.'
        }
    ];

    const investmentSteps = [
        {
            step: '۰۱',
            title: 'مشاوره و بازدید',
            desc: 'بررسی فضای شما، تحلیل بازار محلی و ارائه پیشنهاد بهینه تجهیزات شهربازی متناسب با بودجه.'
        },
        {
            step: '۰۲',
            title: 'طراحی و پلان',
            desc: 'طراحی سه‌بعدی و زون‌بندی هوشمند فضا برای حداکثر بهره‌وری از متراژ. بر اساس اصول Smart Zoning.'
        },
        {
            step: '۰۳',
            title: 'تولید و ساخت',
            desc: 'تولید تجهیزات با بالاترین کیفیت در کارخانه. نظارت کیفیت چندمرحله‌ای قبل از ارسال.'
        },
        {
            step: '۰۴',
            title: 'نصب و راه‌اندازی',
            desc: 'نصب حرفه‌ای توسط تیم متخصص. آموزش اپراتورها و تحویل کامل مجموعه آماده بهره‌برداری.'
        }
    ];

    const techList = [
        {
            title: 'واقعیت ترکیبی (Mixed Reality)',
            icon: ScanLine,
            desc: 'ترکیب دنیای فیزیکی و دیجیتال. مثل لیزرتگ هوشمند که بازیکنان با محیط فیزیکی تعامل دارند اما امتیازات و افکت‌ها دیجیتالی هستند. بهترین بازی گروهی برای شهربازی.'
        },
        {
            title: 'اتوماسیون و RFID',
            icon: Wifi,
            desc: 'حذف پول نقد و بلیط کاغذی. استفاده از مچ‌بندهای هوشمند که هم کیف پول هستند و هم کلید کمد و ثبت رکوردها. کاهش ۴۰٪ هزینه‌های عملیاتی.'
        },
        {
            title: 'گیمیفیکیشن (Gamification)',
            icon: Trophy,
            desc: 'تبدیل مشتری به هوادار وفادار. سیستم سطح‌بندی، لیگ‌های هفتگی و جوایز دیجیتال برای بازگشت دوباره مشتری. افزایش ۶۰٪ نرخ بازگشت.'
        }
    ];

    const comparisonData = {
        headers: ['ویژگی', 'شهربازی سنتی', 'شهربازی مدرن فان‌تک'],
        rows: [
            ['نوع تجهیزات', 'مکانیکی و قدیمی', 'دیجیتال، تعاملی و هوشمند'],
            ['هزینه نگهداری', 'بسیار بالا', 'حداقلی (بدون استهلاک مکانیکی)'],
            ['درآمد به ازای هر متر', 'پایین', '۳ تا ۵ برابر بیشتر'],
            ['بازی‌های گروهی', 'محدود', 'لیزرتگ، VR تیمی، نبرد توپ و...'],
            ['سیستم پرداخت', 'ژتون / بلیط کاغذی', 'کارت RFID / مچ‌بند هوشمند'],
            ['قابلیت به‌روزرسانی', 'ندارد', 'به‌روزرسانی نرم‌افزاری مداوم'],
            ['جذابیت برای نوجوانان', 'کم', 'بسیار بالا'],
            ['قابلیت اشتراک‌گذاری', 'ندارد', 'مناسب شبکه‌های اجتماعی']
        ]
    };

    const zoningData = [
        { title: 'High Energy Zone', desc: 'لیزرتگ، ترامپولین، نینجا کورس — صدای زیاد، نورپردازی پویا', color: 'bg-red-500', icon: Zap },
        { title: 'Social Zone', desc: 'بولینگ، بیلیارد، کافه گیم — نور ملایم، فضای گفتگو', color: 'bg-blue-500', icon: Share2 },
        { title: 'Immersive Zone', desc: 'اتاق فرار، VR، سینمای تعاملی — تمرکز بالا، ایزوله', color: 'bg-purple-500', icon: Layers },
        { title: 'Kids Zone', desc: 'سافت‌پلی، منطقه بازی کودکان — ایمن، رنگارنگ، نظارت دوربینی', color: 'bg-green-500', icon: Star }
    ];

    const faqData = [
        {
            q: 'تجهیزات مدرن شهربازی چه تفاوتی با دستگاه‌های قدیمی دارند؟',
            a: 'تجهیزات شهربازی مدرن (مانند VR، لیزرتگ و دستگاه‌های تعاملی) فضای کمتری اشغال می‌کنند، استهلاک مکانیکی ندارند، قابلیت به‌روزرسانی نرم‌افزاری دارند و درآمد به ازای هر متر مربع آن‌ها ۳ تا ۵ برابر دستگاه‌های سنتی است.'
        },
        {
            q: 'هزینه راه‌اندازی شهربازی سرپوشیده مدرن چقدر است؟',
            a: 'هزینه راه‌اندازی شهربازی بسته به متراژ، نوع تجهیزات و سطح هوشمندسازی متفاوت است. برای یک مجموعه ۳۰۰ تا ۵۰۰ متری، سرمایه لازم بین ۲ تا ۸ میلیارد تومان است. تیم مشاوره فان‌تک تخمین دقیق بر اساس فضای شما ارائه می‌دهد.'
        },
        {
            q: 'سودآورترین تجهیزات شهربازی کدامند؟',
            a: 'دستگاه‌های بازی گروهی مثل لیزرتگ (بازگشت سرمایه ۶ تا ۱۲ ماهه)، شبیه‌سازهای VR (درآمد بالا با فضای کم) و ترامپولین پارک از تجهیزات سودآور شهربازی محسوب می‌شوند. بازی‌های تیمی شهربازی به دلیل ظرفیت همزمان بالا، بیشترین سودآوری را دارند.'
        },
        {
            q: 'آیا می‌توان شهربازی قدیمی را به مدرن تبدیل کرد؟',
            a: 'بله. فان‌تک خدمات نوسازی و مدرنیزه کردن شهربازی‌های قدیمی را ارائه می‌دهد. شامل جایگزینی تجهیزات فرسوده، هوشمندسازی سیستم پرداخت، بازطراحی فضا و افزودن بازی‌های گروهی و تعاملی.'
        },
        {
            q: 'بهترین تولید کننده تجهیزات شهربازی در ایران کدام است؟',
            a: 'فان‌تک با بیش از ۱۵۰ پروژه موفق، تولید کننده مستقیم تجهیزات شهربازی و بازی‌های گروهی در ایران است. فروش تجهیزات با قیمت کارخانه، ۵ سال گارانتی و نصب سراسری از مزایای خرید از فان‌تک است.'
        },
        {
            q: 'هزینه راه‌اندازی لیزرتگ در شهربازی چقدر است؟',
            a: 'راه‌اندازی لیزرتگ حرفه‌ای (۱۰ تا ۲۰ نفره) شامل تجهیزات بازیکنان، طراحی آرنا و سیستم نرم‌افزاری، از ۸۰۰ میلیون تا ۲ میلیارد تومان هزینه دارد. فان‌تک به عنوان بهترین تولید کننده لیزرتگ در ایران، قیمت رقابتی و کیفیت اروپایی ارائه می‌دهد.'
        },
        {
            q: 'چه تجهیزاتی برای سرمایه‌گذاری در شهربازی مناسب‌تر هستند؟',
            a: 'وسایل شهربازی برای سرمایه‌گذاری باید سه ویژگی داشته باشند: ظرفیت همزمان بالا، هزینه نگهداری پایین و جذابیت برای طیف سنی وسیع. دستگاه‌های بازی گروهی شهربازی مانند لیزرتگ و ترامپولین این سه معیار را به بهترین شکل دارند.'
        }
    ];

    const schemas = {
        faq: {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqData.map((item) => ({
                '@type': 'Question',
                name: item.q,
                acceptedAnswer: { '@type': 'Answer', text: item.a }
            }))
        },
        article: {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: 'تجهیزات شهربازی مدرن و سرپوشیده | فروش و قیمت تجهیزات شهربازی | فان‌تک',
            image: 'https://funtec.ir/modern-park-cover.jpg',
            author: { '@type': 'Organization', name: 'فان‌تک' },
            publisher: {
                '@type': 'Organization',
                name: 'فان‌تک',
                logo: { '@type': 'ImageObject', url: 'https://funtec.ir/logo.png' }
            },
            datePublished: '2024-04-10',
            dateModified: new Date().toISOString().split('T')[0],
            description:
                'تولید کننده و فروشنده تجهیزات شهربازی مدرن و سرپوشیده. خرید لوازم شهربازی، بازی‌های گروهی و تیمی، لیزرتگ و VR با قیمت کارخانه. مشاوره رایگان راه‌اندازی شهربازی.',
            keywords:
                'تجهیزات شهربازی, فروش تجهیزات شهربازی, خرید تجهیزات شهربازی, قیمت تجهیزات شهربازی, لوازم شهربازی, تجهیزات شهربازی سرپوشیده, راه اندازی شهربازی, بازی های گروهی شهربازی, لیزرتگ'
        },
        breadcrumb: {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'خانه', item: 'https://funtec.ir' },
                { '@type': 'ListItem', position: 2, name: 'مقالات', item: 'https://funtec.ir/blog' },
                {
                    '@type': 'ListItem',
                    position: 3,
                    name: 'تجهیزات شهربازی مدرن',
                    item: 'https://funtec.ir/fa/news/تجهیزات-شهربازی-سرپوشیده-مدرن'
                }
            ]
        },
        organization: {
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'فان‌تک',
            url: 'https://funtec.ir',
            logo: 'https://funtec.ir/logo.png',
            description: 'تولید کننده تجهیزات شهربازی مدرن و بازی‌های گروهی در ایران',
            contactPoint: {
                '@type': 'ContactPoint',
                telephone: '+989191771727',
                contactType: 'sales'
            }
        }
    };

    return (
        <div
            dir="rtl"
            className="min-h-screen bg-[#040810] text-gray-200 selection:bg-indigo-500/30 selection:text-indigo-200"
        >
            {/* Structured Data */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.article) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.organization) }}
            />

            {/* ═══════════ HERO ═══════════ */}
            <header className="relative overflow-hidden">
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-indigo-600/10 rounded-full blur-[180px]" />
                    <div className="absolute bottom-0 right-0 w-[500px] h-[400px] bg-purple-600/10 rounded-full blur-[140px]" />
                </div>

                <div className="relative z-10 container mx-auto px-4 pt-32 pb-24 lg:pt-44 lg:pb-36">
                    <div className="max-w-5xl mx-auto text-center">
                        <SectionBadge text="تولید کننده تجهیزات شهربازی مدرن در ایران" />

                        <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white mb-8 leading-[1.2] tracking-tight">
                            فروش تجهیزات{' '}
                            <span className="text-transparent bg-clip-text bg-gradient-to-l from-indigo-400 via-purple-400 to-pink-400">
                                شهربازی مدرن
                            </span>
                            <br className="hidden md:block" />
                            و بازی‌های گروهی
                        </h1>

                        <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-400 mb-12 leading-relaxed">
                            خرید تجهیزات شهربازی سرپوشیده با قیمت کارخانه. از{' '}
                            <strong className="text-indigo-300">لیزرتگ</strong> و{' '}
                            <strong className="text-indigo-300">واقعیت مجازی</strong> تا{' '}
                            <strong className="text-indigo-300">ترامپولین پارک</strong> و{' '}
                            <strong className="text-indigo-300">سافت‌پلی</strong> — همه چیز برای
                            راه‌اندازی شهربازی پر‌سود. بهترین وسایل شهربازی برای سرمایه‌گذاری با ۵
                            سال گارانتی و نصب سراسری.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <button
                                onClick={() => setShowPhoneModal(true)}
                                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-bold text-lg transition-all duration-300 shadow-lg shadow-indigo-600/20 hover:shadow-indigo-500/30"
                            >
                                <Phone className="w-5 h-5" />
                                دریافت مشاوره و قیمت رایگان
                            </button>
                            <Link
                                href={`/${locale}/products`}
                                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-white/20 rounded-2xl font-bold text-lg transition-all duration-300"
                            >
                                <Box className="w-5 h-5 text-indigo-400" />
                                مشاهده کاتالوگ تجهیزات
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Stats Bar */}
                <div className="relative z-10 border-t border-white/5 bg-white/[0.02] backdrop-blur-sm">
                    <div className="container mx-auto px-4">
                        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-x-reverse divide-white/5">
                            {stats.map((stat, idx) => (
                                <div key={idx} className="flex items-center gap-4 py-8 px-6 justify-center">
                                    <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center flex-shrink-0">
                                        <stat.icon className="w-6 h-6 text-indigo-400" />
                                    </div>
                                    <div>
                                        <div className="text-2xl md:text-3xl font-extrabold text-white">
                                            {stat.value}
                                        </div>
                                        <div className="text-sm text-gray-500 leading-snug">{stat.label}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </header>

            {/* ═══════════ MAIN ═══════════ */}
            <main>
                {/* ─── Why Modern ─── */}
                <section className="py-24 lg:py-32">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="grid lg:grid-cols-2 gap-16 items-center">
                            <div>
                                <SectionBadge text="چرا شهربازی مدرن؟" />
                                <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-8 leading-tight">
                                    چرا شهربازی‌های سنتی دیگر{' '}
                                    <span className="text-red-400">سودآور نیستند؟</span>
                                </h2>
                                <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
                                    <p>
                                        نسل جدید مشتریان (Gen Z و Alpha) با گوشی هوشمند و کنسول‌های
                                        بازی بزرگ شده‌اند. آن‌ها دیگر با دستگاه‌های تکراری مکانیکی
                                        هیجان‌زده نمی‌شوند. تجهیزات شهربازی جدید باید{' '}
                                        <strong className="text-white">تعاملی</strong>،{' '}
                                        <strong className="text-white">قابل اشتراک‌گذاری</strong> در
                                        شبکه‌های اجتماعی و{' '}
                                        <strong className="text-white">هوشمند</strong> باشند.
                                    </p>
                                    <div className="pr-6 border-r-2 border-indigo-500 bg-indigo-500/5 rounded-l-xl py-4 pl-4">
                                        <p className="text-indigo-200">
                                            "مراکز تفریحی که تجهیزات شهربازی مدرن و بازی‌های گروهی را
                                            جایگزین دستگاه‌های قدیمی کردند، به طور میانگین{' '}
                                            <strong className="text-white">۳ برابر</strong> افزایش
                                            درآمد داشتند."
                                        </p>
                                    </div>
                                    <p>
                                        شهربازی مدرن فقط جای بازی نیست — یک{' '}
                                        <strong className="text-white">مقصد اجتماعی</strong> است.
                                        دستگاه‌های بازی گروهی شهربازی مانند لیزرتگ و VR تیمی، مشتری
                                        را از بازدیدکننده ساده به{' '}
                                        <strong className="text-white">هوادار وفادار</strong> تبدیل
                                        می‌کنند.
                                    </p>
                                </div>
                            </div>

                            <div className="relative">
                                <div className="rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-indigo-900/20">
                                    <Image
                                        src="/modern-park-guide.webp"
                                        alt="تفاوت تجهیزات شهربازی مدرن و قدیمی - فروش لوازم شهربازی"
                                        width={800}
                                        height={600}
                                        className="object-cover w-full aspect-[4/3]"
                                    />
                                    <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-[#040810] via-[#040810]/80 to-transparent">
                                        <div className="text-xs text-indigo-400 font-bold mb-1 tracking-widest uppercase">
                                            Transformation
                                        </div>
                                        <div className="text-xl font-bold text-white">
                                            از شهربازی مکانیکی به تجهیزات هوشمند
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ─── Product Categories ─── */}
                <section className="py-24 lg:py-32 bg-[#060c18]/50">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <SectionHeader
                            badge="دسته‌بندی تجهیزات"
                            title="لوازم شهربازی برای هر نیاز"
                            subtitle="از تجهیزات بازی گروهی و تیمی تا سیستم‌های اتوماسیون. تمامی لوازم شهربازی مدرن و جدید با قیمت کارخانه."
                        />

                        <div className="grid md:grid-cols-2 gap-6">
                            {productCategories.map((cat, idx) => (
                                <article
                                    key={idx}
                                    className="group relative p-8 rounded-3xl bg-[#0a0f1a] border border-white/5 hover:border-indigo-500/30 transition-all duration-300"
                                >
                                    <div
                                        className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${cat.color} flex items-center justify-center mb-6 opacity-80 group-hover:opacity-100 transition-opacity`}
                                    >
                                        <cat.icon className="w-7 h-7 text-white" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-3">{cat.title}</h3>
                                    <p className="text-gray-400 leading-relaxed mb-6">{cat.desc}</p>
                                    <div className="flex flex-wrap gap-2">
                                        {cat.features.map((f, i) => (
                                            <span
                                                key={i}
                                                className="px-3 py-1.5 rounded-lg bg-white/5 text-sm text-gray-300 border border-white/5"
                                            >
                                                {f}
                                            </span>
                                        ))}
                                    </div>
                                </article>
                            ))}
                        </div>

                        <div className="text-center mt-12">
                            <Link
                                href={`/${locale}/products`}
                                className="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 font-bold text-lg transition-colors"
                            >
                                مشاهده لیست کامل تجهیزات و قیمت‌ها
                                <ArrowRight className="w-5 h-5 rotate-180" />
                            </Link>
                        </div>
                    </div>
                </section>

                {/* ─── Comparison Table ─── */}
                <section className="py-24 lg:py-32">
                    <div className="container mx-auto px-4 max-w-5xl">
                        <SectionHeader
                            badge="مقایسه"
                            title="شهربازی سنتی یا مدرن؟"
                            subtitle="مقایسه جامع تجهیزات شهربازی قدیمی با لوازم شهربازی مدرن. کدام برای سرمایه‌گذاری بهتر است؟"
                        />

                        <div className="overflow-x-auto rounded-2xl border border-white/10">
                            <table className="w-full text-right">
                                <thead>
                                    <tr className="bg-white/5">
                                        {comparisonData.headers.map((h, i) => (
                                            <th
                                                key={i}
                                                className={`px-6 py-4 text-sm font-bold uppercase tracking-wider ${i === 0
                                                    ? 'text-gray-400'
                                                    : i === 1
                                                        ? 'text-red-400'
                                                        : 'text-indigo-400'
                                                    }`}
                                            >
                                                {h}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {comparisonData.rows.map((row, idx) => (
                                        <tr
                                            key={idx}
                                            className="border-t border-white/5 hover:bg-white/[0.02] transition-colors"
                                        >
                                            <td className="px-6 py-4 font-semibold text-white text-sm">
                                                {row[0]}
                                            </td>
                                            <td className="px-6 py-4 text-gray-500 text-sm">{row[1]}</td>
                                            <td className="px-6 py-4 text-gray-300 text-sm font-medium">
                                                {row[2]}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>

                {/* ─── Technologies ─── */}
                <section id="technologies" className="py-24 lg:py-32 bg-[#060c18]/50">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <SectionHeader
                            badge="تکنولوژی‌ها"
                            title="تکنولوژی‌های ضروری تجهیزات شهربازی ۱۴۰۵"
                            subtitle="فناوری‌هایی که یک مرکز تفریحی معمولی را به مقصد گردشگری تبدیل می‌کنند و درآمد شهربازی را چند برابر می‌کنند."
                        />

                        <div className="grid md:grid-cols-3 gap-6">
                            {techList.map((tech, idx) => (
                                <article
                                    key={idx}
                                    className="p-8 rounded-3xl bg-[#0a0f1a] border border-white/5 hover:border-indigo-500/30 transition-all duration-300"
                                >
                                    <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center mb-6">
                                        <tech.icon className="w-7 h-7 text-indigo-400" />
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-3">{tech.title}</h3>
                                    <p className="text-gray-400 leading-relaxed">{tech.desc}</p>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ─── Smart Zoning ─── */}
                <section className="py-24 lg:py-32">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="rounded-[2rem] bg-[#0a0f1a] border border-white/5 p-8 md:p-16 overflow-hidden">
                            <div className="grid lg:grid-cols-2 gap-12 items-center">
                                <div>
                                    <SectionBadge text="طراحی فضا" />
                                    <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6 leading-tight">
                                        استراتژی زون‌بندی هوشمند
                                    </h2>
                                    <p className="text-gray-400 leading-relaxed mb-8">
                                        در طراحی شهربازی مدرن، فضاها بر اساس{' '}
                                        <strong className="text-white">"سطح انرژی"</strong> تقسیم
                                        می‌شوند نه فقط سن. این رویکرد باعث افزایش زمان ماندگاری
                                        مشتری و فروش بیشتر لوازم شهربازی جانبی می‌شود. تیم طراحی
                                        فان‌تک پلان اختصاصی برای فضای شما ارائه می‌دهد.
                                    </p>

                                    <div className="space-y-3">
                                        {zoningData.map((zone, i) => (
                                            <div
                                                key={i}
                                                className="flex items-start gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/5"
                                            >
                                                <div
                                                    className={`w-2 rounded-full ${zone.color} self-stretch flex-shrink-0`}
                                                />
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <zone.icon className="w-4 h-4 text-gray-500 flex-shrink-0" />
                                                        <h4 className="font-bold text-white">
                                                            {zone.title}
                                                        </h4>
                                                    </div>
                                                    <p className="text-sm text-gray-500">{zone.desc}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="relative h-[450px] rounded-3xl overflow-hidden border border-white/10 bg-[#080d17]">
                                    <Image
                                        src="/setup-cost-plan.webp"
                                        alt="نقشه زون بندی شهربازی مدرن - طراحی لوازم شهربازی سرپوشیده"
                                        fill
                                        className="object-contain p-4 opacity-60"
                                    />
                                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                                        <span className="bg-indigo-600 text-white text-xs font-bold px-4 py-2 rounded-full">
                                            طراحی پلان رایگان
                                        </span>
                                        <button
                                            onClick={() => setShowPhoneModal(true)}
                                            className="bg-white/10 backdrop-blur text-white text-xs font-bold px-4 py-2 rounded-full border border-white/20 hover:bg-white/20 transition-colors"
                                        >
                                            درخواست مشاوره
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ─── Why Us ─── */}
                <section className="py-24 lg:py-32 bg-[#060c18]/50">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <SectionHeader
                            badge="چرا فان‌تک؟"
                            title="خرید تجهیزات شهربازی مستقیم از تولید‌کننده"
                            subtitle="فان‌تک تولید کننده تجهیزات شهربازی مدرن و بازی‌های گروهی در ایران. خرید لوازم شهربازی با قیمت کارخانه، بدون واسطه."
                        />

                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {whyUs.map((item, idx) => (
                                <article
                                    key={idx}
                                    className="p-7 rounded-2xl bg-[#0a0f1a] border border-white/5 hover:border-indigo-500/20 transition-all duration-300"
                                >
                                    <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center mb-5">
                                        <item.icon className="w-6 h-6 text-indigo-400" />
                                    </div>
                                    <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                                    <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ─── Investment Steps ─── */}
                <section className="py-24 lg:py-32">
                    <div className="container mx-auto px-4 max-w-5xl">
                        <SectionHeader
                            badge="مراحل همکاری"
                            title="راه‌اندازی شهربازی سرپوشیده در ۴ مرحله"
                            subtitle="از مشاوره اولیه تا تحویل کامل مجموعه. هزینه راه‌اندازی شهربازی را قبل از شروع بدانید."
                        />

                        <div className="relative">
                            <div className="hidden lg:block absolute right-[2.1rem] top-12 bottom-12 w-px bg-gradient-to-b from-indigo-500/50 via-purple-500/50 to-indigo-500/50" />

                            <div className="space-y-8">
                                {investmentSteps.map((item, idx) => (
                                    <div key={idx} className="flex gap-6 items-start">
                                        <div className="relative z-10 flex-shrink-0 w-16 h-16 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center">
                                            <span className="text-xl font-extrabold text-indigo-400">
                                                {item.step}
                                            </span>
                                        </div>
                                        <div className="flex-1 p-6 rounded-2xl bg-[#0a0f1a] border border-white/5">
                                            <h3 className="text-xl font-bold text-white mb-2">
                                                {item.title}
                                            </h3>
                                            <p className="text-gray-400 leading-relaxed">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* ─── SEO Content Block ─── */}
                <section className="py-24 lg:py-32 bg-[#060c18]/50">
                    <div className="container mx-auto px-4 max-w-4xl">
                        <SectionHeader
                            badge="راهنمای جامع"
                            title="راهنمای کامل خرید تجهیزات شهربازی"
                            subtitle="همه چیزی که قبل از خرید لوازم شهربازی و سرمایه‌گذاری در صنعت تفریحات باید بدانید."
                        />

                        <div className="space-y-8">
                            <div className="p-8 rounded-2xl bg-[#0a0f1a] border border-white/5">
                                <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                                    <CircleDollarSign className="w-7 h-7 text-indigo-400 flex-shrink-0" />
                                    هزینه راه‌اندازی شهربازی سرپوشیده
                                </h3>
                                <p className="text-gray-400 leading-relaxed mb-4">
                                    سرمایه لازم برای راه‌اندازی شهربازی بسته به متراژ، نوع تجهیزات
                                    و سطح هوشمندسازی متفاوت است. برای یک شهربازی سرپوشیده ۳۰۰ تا
                                    ۵۰۰ متری با تجهیزات مدرن، هزینه راه‌اندازی بین ۲ تا ۸ میلیارد
                                    تومان برآورد می‌شود. مهم‌ترین عوامل تأثیرگذار بر قیمت تجهیزات
                                    شهربازی عبارتند از:
                                </p>
                                <ul className="space-y-2 text-gray-400">
                                    {[
                                        'متراژ و موقعیت مکانی فضا',
                                        'نوع و تعداد دستگاه‌های بازی (گروهی، انفرادی، کودک)',
                                        'سطح هوشمندسازی (اتوماسیون RFID، اپلیکیشن، باشگاه مشتریان)',
                                        'طراحی داخلی و تم‌بندی (سایبرپانک، فضایی، جنگل و...)',
                                        'سیستم نورپردازی و صدا'
                                    ].map((item, i) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <CheckCircle className="w-5 h-5 text-indigo-400 mt-0.5 flex-shrink-0" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="p-8 rounded-2xl bg-[#0a0f1a] border border-white/5">
                                <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                                    <Users className="w-7 h-7 text-indigo-400 flex-shrink-0" />
                                    بازی‌های گروهی و تیمی شهربازی
                                </h3>
                                <p className="text-gray-400 leading-relaxed mb-4">
                                    دستگاه‌های بازی گروهی شهربازی محبوب‌ترین و سودآورترین تجهیزات
                                    در مراکز تفریحی مدرن هستند. تفریحات تیمی شهربازی باعث می‌شوند
                                    مشتریان گروهی بیایند، مدت بیشتری بمانند و بار‌ها بازگردند.
                                    مهم‌ترین تجهیزات بازی گروهی شامل:
                                </p>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    {[
                                        {
                                            title: 'لیزرتگ',
                                            desc: 'بهترین بازی گروهی. ۱۰ تا ۳۰ نفر همزمان. بازگشت سرمایه ۶ تا ۱۲ ماه.'
                                        },
                                        {
                                            title: 'VR تیمی',
                                            desc: 'تجربه واقعیت مجازی گروهی. مأموریت‌های ۲ تا ۶ نفره.'
                                        },
                                        {
                                            title: 'بامپرکار',
                                            desc: 'ماشین‌های برقی برخوردی. مناسب تمام سنین.'
                                        },
                                        {
                                            title: 'اتاق فرار',
                                            desc: 'حل معما گروهی. مدت بازی ۴۵ تا ۶۰ دقیقه.'
                                        }
                                    ].map((game, i) => (
                                        <div
                                            key={i}
                                            className="p-4 rounded-xl bg-white/[0.03] border border-white/5"
                                        >
                                            <h4 className="font-bold text-white mb-1">{game.title}</h4>
                                            <p className="text-sm text-gray-500">{game.desc}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="p-8 rounded-2xl bg-[#0a0f1a] border border-white/5">
                                <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                                    <Target className="w-7 h-7 text-indigo-400 flex-shrink-0" />
                                    انتخاب بهترین وسایل شهربازی برای سرمایه‌گذاری
                                </h3>
                                <p className="text-gray-400 leading-relaxed">
                                    وسایل شهربازی برای سرمایه‌گذاری باید سه ویژگی کلیدی داشته
                                    باشند:{' '}
                                    <strong className="text-white">ظرفیت همزمان بالا</strong> (تعداد
                                    بازیکن در ساعت)،{' '}
                                    <strong className="text-white">هزینه نگهداری پایین</strong>{' '}
                                    (بدون قطعات مکانیکی فرسایشی) و{' '}
                                    <strong className="text-white">
                                        جذابیت برای طیف سنی وسیع
                                    </strong>{' '}
                                    (کودک، نوجوان و بزرگسال). تجهیزات سودآور شهربازی مانند لیزرتگ،
                                    ترامپولین پارک و شبیه‌سازهای VR این سه معیار را به بهترین شکل
                                    دارند. فان‌تک به عنوان تولید کننده بازی‌های گروهی شهربازی،
                                    مشاوره تخصصی برای انتخاب تجهیزات متناسب با بودجه و فضای شما
                                    ارائه می‌دهد.
                                </p>
                            </div>

                            <div className="p-8 rounded-2xl bg-[#0a0f1a] border border-white/5">
                                <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                                    <Crosshair className="w-7 h-7 text-indigo-400 flex-shrink-0" />
                                    لیزرتگ: پرسودترین دستگاه بازی گروهی
                                </h3>
                                <p className="text-gray-400 leading-relaxed mb-4">
                                    لیزرتگ بدون شک بهترین بازی گروهی برای شهربازی است. هزینه
                                    راه‌اندازی لیزرتگ در شهربازی نسبت به سایر تجهیزات بسیار معقول
                                    بوده و بازگشت سرمایه آن بین ۶ تا ۱۲ ماه است. فان‌تک به عنوان
                                    بهترین تولید کننده لیزرتگ در ایران، سیستم‌هایی با کیفیت اروپایی
                                    و قیمت داخلی تولید می‌کند.
                                </p>
                                <div className="grid sm:grid-cols-3 gap-4">
                                    {[
                                        { label: 'ظرفیت همزمان', value: '۱۰ تا ۳۰ نفر' },
                                        { label: 'بازگشت سرمایه', value: '۶ تا ۱۲ ماه' },
                                        { label: 'رده سنی', value: '۶ سال به بالا' }
                                    ].map((stat, i) => (
                                        <div
                                            key={i}
                                            className="text-center p-4 rounded-xl bg-indigo-500/5 border border-indigo-500/10"
                                        >
                                            <div className="text-lg font-extrabold text-indigo-400 mb-1">
                                                {stat.value}
                                            </div>
                                            <div className="text-xs text-gray-500">{stat.label}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="p-8 rounded-2xl bg-[#0a0f1a] border border-white/5">
                                <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                                    <Hammer className="w-7 h-7 text-indigo-400 flex-shrink-0" />
                                    خرید تجهیزات شهربازی با قیمت کارخانه
                                </h3>
                                <p className="text-gray-400 leading-relaxed">
                                    یکی از مهم‌ترین دغدغه‌های سرمایه‌گذاران، قیمت تجهیزات شهربازی
                                    است. خرید مستقیم از تولید کننده تجهیزات شهربازی (بدون واسطه)
                                    می‌تواند تا ۳۰ تا ۴۰ درصد هزینه‌ها را کاهش دهد. فان‌تک با
                                    حذف واسطه‌ها، فروش تجهیزات شهربازی با قیمت کارخانه را ممکن
                                    کرده است. تمامی خرید لوازم شهربازی شامل ۵ سال گارانتی کامل،
                                    آموزش اپراتور و خدمات پس از فروش سراسری است.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ─── FAQ ─── */}
                <section className="py-24 lg:py-32">
                    <div className="container mx-auto px-4 max-w-3xl">
                        <SectionHeader
                            badge="سوالات متداول"
                            title="پاسخ به سوالات رایج درباره تجهیزات شهربازی"
                            subtitle="سوالاتی که بیشتر سرمایه‌گذاران قبل از خرید لوازم شهربازی و راه‌اندازی شهربازی سرپوشیده می‌پرسند."
                        />

                        <div className="space-y-3">
                            {faqData.map((item, idx) => (
                                <div
                                    key={idx}
                                    className="rounded-2xl bg-[#0a0f1a] border border-white/5 overflow-hidden hover:border-indigo-500/20 transition-colors"
                                >
                                    <button
                                        onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                                        className="w-full p-6 text-right font-bold text-white flex justify-between items-center gap-4"
                                    >
                                        <span className="text-base leading-relaxed">{item.q}</span>
                                        <ChevronDown
                                            className={`w-5 h-5 text-gray-500 flex-shrink-0 transition-transform duration-300 ${openFaq === idx ? 'rotate-180' : ''
                                                }`}
                                        />
                                    </button>
                                    {openFaq === idx && (
                                        <div className="px-6 pb-6 text-gray-400 leading-relaxed border-t border-white/5 pt-4">
                                            {item.a}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ─── CTA ─── */}
                <section className="py-24 lg:py-32">
                    <div className="container mx-auto px-4 max-w-5xl">
                        <div className="relative rounded-[2rem] overflow-hidden">
                            <div className="absolute inset-0">
                                <Image
                                    src="/modern-park-guide.webp"
                                    alt="مشاوره خرید تجهیزات شهربازی مدرن و سرپوشیده - فان‌تک"
                                    fill
                                    className="object-cover opacity-20"
                                    sizes="100vw"
                                />
                                <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/95 via-[#0a0f1a]/90 to-purple-950/95" />
                            </div>

                            <div className="relative p-10 sm:p-16 text-center">
                                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-indigo-500/20 backdrop-blur flex items-center justify-center">
                                    <Rocket className="w-8 h-8 text-indigo-400" />
                                </div>

                                <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-5">
                                    آماده راه‌اندازی شهربازی مدرن هستید؟
                                </h2>

                                <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
                                    با تیم مهندسی فان‌تک تماس بگیرید. مشاوره رایگان، تخمین هزینه
                                    راه‌اندازی شهربازی، طراحی پلان و فروش تجهیزات شهربازی با قیمت
                                    کارخانه.
                                </p>

                                <div className="flex flex-wrap justify-center gap-3 mb-10">
                                    {[
                                        'تولید کننده مستقیم',
                                        'قیمت کارخانه',
                                        'گارانتی ۵ ساله',
                                        'نصب سراسری',
                                        'مشاوره رایگان',
                                        'طراحی پلان'
                                    ].map((text, i) => (
                                        <div
                                            key={i}
                                            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-sm text-white/80"
                                        >
                                            <CheckCircle className="w-4 h-4 text-indigo-400" />
                                            <span>{text}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                    <button
                                        onClick={() => setShowPhoneModal(true)}
                                        className="inline-flex items-center justify-center gap-3 px-8 py-5 bg-white text-indigo-900 rounded-2xl font-extrabold text-xl hover:bg-gray-100 transition-colors shadow-xl shadow-white/10"
                                    >
                                        <Phone className="w-6 h-6" />
                                        تماس و دریافت قیمت
                                    </button>
                                    <Link
                                        href={`/${locale}/catalogue`}
                                        className="inline-flex items-center justify-center gap-3 px-8 py-5 bg-indigo-600 hover:bg-indigo-500 rounded-2xl font-bold text-xl transition-colors text-white"
                                    >
                                        <Box className="w-6 h-6" />
                                        کاتالوگ تجهیزات
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            {/* Phone Modal */}
            <AnimatePresence>
                {isMounted && showPhoneModal && (
                    <PhoneModal
                        onClose={() => setShowPhoneModal(false)}
                        locale={locale}
                        themeColor="#6366f1"
                    />
                )}
            </AnimatePresence>
            <style jsx global>{`
                body {
                    margin: 0;
                    background-color: #040810;
                    color: #ffffff;
                    direction: rtl;
                }
            `}</style>
        </div>
    );
};

export default ModernIndoorPark;
