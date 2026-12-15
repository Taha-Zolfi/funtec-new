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
    XCircle,
    ChevronDown,
    ChevronLeft,
    ArrowUpRight,
    ArrowLeft,
    Users,
    Cpu,
    Rocket,
    Layers,
    Zap,
    Wifi,
    MonitorPlay,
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
    Truck,
    Lightbulb,
    Award,
    BarChart3,
    ShieldCheck,
    Headphones,
    BadgeCheck,
    Wrench,
    Factory,
    Globe,
    Eye,
    Grid3X3,
    Activity,
    Gem,
    Clock,
    Crosshair,
    MessageCircle,
    Package,
    Settings,
    Gauge,
    Battery,
    Smartphone,
    Timer
} from 'lucide-react';
import PhoneModal from '@/app/components/PhoneModal/PhoneModal';

/* ────────────────── Design System ────────────────── */

const GridPattern = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0" style={{
            backgroundImage: `
                linear-gradient(rgba(59,130,246,0.03) 1px, transparent 1px),
                linear-gradient(90deg, rgba(59,130,246,0.03) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px'
        }} />
    </div>
);

const GlowOrb = ({ className, color = 'blue' }) => {
    const colors = {
        blue: 'bg-blue-500/12',
        cyan: 'bg-cyan-500/10',
        indigo: 'bg-indigo-500/10',
        purple: 'bg-purple-500/10',
        sky: 'bg-sky-500/10',
    };
    return <div className={`absolute rounded-full blur-[140px] ${colors[color]} ${className}`} />;
};

const FloatingBadge = ({ icon: Icon, text, className = '' }) => (
    <div className={`inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-xl ${className}`}>
        <div className="w-5 h-5 rounded-full bg-blue-500/20 flex items-center justify-center">
            <Icon className="w-3 h-3 text-blue-400" />
        </div>
        <span className="text-[13px] font-medium text-gray-300 tracking-wide">{text}</span>
    </div>
);

const GlassCard = ({ children, className = '', hover = true }) => (
    <div className={`
        relative rounded-[1.5rem]
        bg-gradient-to-b from-white/[0.05] to-white/[0.02]
        border border-white/[0.06]
        backdrop-blur-sm
        ${hover ? 'hover:border-blue-500/20 hover:bg-white/[0.06] hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-500' : ''}
        ${className}
    `}>
        {children}
    </div>
);

const SectionBadge = ({ text, icon: Icon = Sparkles }) => (
    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/[0.08] border border-blue-500/20 mb-8">
        <Icon className="w-3.5 h-3.5 text-blue-400" />
        <span className="text-blue-300 text-xs font-semibold tracking-[0.15em] uppercase">{text}</span>
    </div>
);

const SectionHeader = ({ badge, title, subtitle, badgeIcon }) => (
    <div className="text-center mb-20 max-w-3xl mx-auto">
        {badge && <SectionBadge text={badge} icon={badgeIcon} />}
        <h2 className="text-3xl md:text-[2.75rem] font-extrabold text-white mb-6 leading-[1.2] tracking-tight">
            {title}
        </h2>
        <p className="text-gray-400 text-lg leading-relaxed max-w-2xl mx-auto">{subtitle}</p>
    </div>
);

const NumberBlock = ({ value, label, icon: Icon, color = 'text-blue-400' }) => (
    <div className="relative group text-center p-6">
        <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-500/20 transition-colors duration-500">
            <Icon className={`w-5 h-5 ${color}`} />
        </div>
        <div className="text-3xl md:text-4xl font-black text-white mb-2 tracking-tight">{value}</div>
        <div className="text-sm text-gray-500 leading-snug max-w-[140px] mx-auto">{label}</div>
    </div>
);

/* ──────────────────────────────────────────────────────────────
   MAIN COMPONENT
   ────────────────────────────────────────────────────────────── */

const BestLaserTag = ({ locale }) => {
    const { t: tProducts } = useTranslation('products');
    const [isMounted, setIsMounted] = useState(false);
    const [showPhoneModal, setShowPhoneModal] = useState(false);
    const [openFaq, setOpenFaq] = useState(null);

    useEffect(() => { setIsMounted(true); }, []);

    /* ─── Data ─── */

    const heroStats = [
        { value: '۵۰۰+', label: 'پروژه موفق لیزرتگ', icon: Building2 },
        { value: '۲۴', label: 'استان تحت پوشش', icon: MapPin },
        { value: '۲ سال', label: 'گارانتی تعویض', icon: ShieldCheck },
        { value: '۴۸h', label: 'خدمات اضطراری', icon: Clock },
    ];

    const keyFeatures = [
        { icon: Factory, title: 'خرید مستقیم از کارخانه', desc: 'تولید کننده لیزرتگ در ایران. حذف واسطه‌ها و دلال‌ها. خرید تجهیزات لیزرتگ با قیمت کارخانه و ۳۰٪ ارزان‌تر از بازار.' },
        { icon: ShieldCheck, title: 'گارانتی واقعی تعویض', desc: 'تنها فروشنده لیزرتگ که حتی شکستگی بدنه و خرابی باتری را هم گارانتی تعویض بی‌قید و شرط می‌کند.' },
        { icon: Cpu, title: 'تکنولوژی SMD صنعتی', desc: 'بردهای چندلایه ضد نویز و ضد ضربه. طراحی شده برای شرایط سخت شهربازی و لیزرتگ تجاری.' },
        { icon: Wrench, title: 'خدمات ۴۸ ساعته', desc: 'تعهد: در صورت خرابی دستگاه لیزرتگ، قطعه جایگزین ظرف ۴۸ ساعت به دست شما می‌رسد. در تمام ایران.' },
        { icon: Globe, title: 'استاندارد صادراتی', desc: 'صادرات تجهیزات لیزرتگ به عراق، ترکیه و عمان. کیفیت بین‌المللی با قیمت لیزرتگ ایرانی.' },
        { icon: Users, title: 'شبکه باشگاه‌های لیزرتگ', desc: 'اتصال به شبکه یکپارچه سراسری. برگزاری لیگ‌های لیزرتگ و ایونت‌های بازی لیزری شهربازی.' },
    ];

    const comparisonData = [
        { feature: 'جنس بدنه', funtec: 'پلی‌کربنات تزریقی (نشکن)', other: 'ABS خشک یا پرینت ۳D (شکننده)' },
        { feature: 'تکنولوژی ارتباطی', funtec: 'Wi-Fi صنعتی + Zigbee (بدون تداخل)', other: 'رادیویی ساده RF (نویزپذیر)' },
        { feature: 'باتری', funtec: 'لیتیوم پلیمر ۲۰ ساعته + شارژ سریع', other: 'باتری قلمی یا اسیدی سنگین' },
        { feature: 'نمایشگر', funtec: 'OLED رنگی روی اسلحه', other: 'بدون نمایشگر / سون‌سگمنت قدیمی' },
        { feature: 'گارانتی', funtec: '۲ سال تعویض بی‌قید‌و‌شرط', other: '۶ ماه تعمیر (بدون مصرفی‌ها)' },
        { feature: 'نرم‌افزار', funtec: 'ویندوز/اندروید + آپدیت ابری', other: 'سخت‌افزاری محدود و غیرقابل تغییر' },
        { feature: 'سنسور جلیقه', funtec: '۳۶۰ درجه — ۸ ناحیه مستقل', other: '۲ تا ۴ سنسور ساده' },
        { feature: 'وزن اسلحه', funtec: '۸۰۰ گرم (سبک‌ترین در ایران)', other: '۱.۲ تا ۱.۸ کیلوگرم' },
    ];

    const productSpecs = [
        { label: 'وزن اسلحه', value: '۸۰۰ گرم', icon: Gauge },
        { label: 'باتری', value: '۲۰ ساعت', icon: Battery },
        { label: 'برد مؤثر', value: '۱۵۰ متر', icon: Target },
        { label: 'سنسور', value: '۳۶۰ درجه', icon: Activity },
        { label: 'نمایشگر', value: 'OLED رنگی', icon: Smartphone },
        { label: 'شارژ', value: 'سریع ۹۰ دقیقه', icon: Zap },
    ];

    const investmentInfo = [
        { title: 'پکیج ۸ نفره', desc: 'مناسب خانه‌کودک و فضاهای کوچک. شروع لیزرتگ برای خانه کودک و مراکز بازی.', range: 'تماس بگیرید', icon: Package },
        { title: 'پکیج ۱۰ نفره', desc: 'محبوب‌ترین پکیج. ایده‌آل برای لیزرتگ سالنی و شهربازی‌های متوسط.', range: 'تماس بگیرید', icon: Users },
        { title: 'پکیج ۱۲-۲۰ نفره', desc: 'لیزرتگ حرفه‌ای و تجاری. مناسب مراکز بزرگ و پارک‌های تفریحی.', range: 'تماس بگیرید', icon: Building2 },
    ];

    const setupSteps = [
        { step: '01', title: 'مشاوره و بازدید', desc: 'بررسی فضا، تحلیل بازار محلی و پیشنهاد بهینه تعداد و نوع تجهیزات لیزرتگ.', icon: Eye },
        { step: '02', title: 'طراحی آرنا', desc: 'طراحی سه‌بعدی میدان بازی لیزرتگ. چیدمان موانع برای حداکثر هیجان.', icon: Grid3X3 },
        { step: '03', title: 'تولید و ساخت', desc: 'تولید تجهیزات لیزرتگ اختصاصی شما در کارخانه. نظارت کیفیت چندمرحله‌ای.', icon: Hammer },
        { step: '04', title: 'نصب و آموزش', desc: 'نصب حرفه‌ای در محل + آموزش کامل اپراتورها. آماده درآمدزایی از روز اول.', icon: Rocket },
    ];

    const faqData = [
        { q: 'قیمت دستگاه لیزرتگ چقدر است؟', a: 'قیمت لیزرتگ بسته به تعداد جلیقه‌ها، نوع اسلحه و امکانات نرم‌افزاری متفاوت است. با خرید مستقیم از کارخانه فان‌تک، تجهیزات لیزرتگ را ۳۰٪ ارزان‌تر از بازار دریافت می‌کنید. برای لیست قیمت دقیق تماس بگیرید.' },
        { q: 'هزینه راه‌اندازی لیزرتگ در شهربازی چقدر است؟', a: 'هزینه راه‌اندازی لیزرتگ شامل تجهیزات بازیکنان، طراحی و ساخت آرنا و سیستم نرم‌افزاری است. برای یک مجموعه ۱۰ نفره استاندارد، هزینه بین ۸۰۰ میلیون تا ۲ میلیارد تومان متغیر است. بازگشت سرمایه ۶ تا ۱۲ ماه.' },
        { q: 'بهترین تولید کننده لیزرتگ در ایران کدام است؟', a: 'فان‌تک با بیش از ۵۰۰ پروژه موفق، بهترین تولید کننده لیزرتگ در ایران است. تکنولوژی ارتباطی Wi-Fi صنعتی، بدنه پلی‌کربنات نشکن، گارانتی ۲ ساله تعویض و صادرات به کشورهای همسایه از مزایای فان‌تک است.' },
        { q: 'آیا لیزرتگ برای خانه کودک مناسب است؟', a: 'بله! لیزرتگ برای خانه کودک و مراکز بازی کودکان بسیار مناسب است. پکیج‌های ۸ نفره فان‌تک برای فضاهای کوچک طراحی شده‌اند. بازی لیزری ایمن‌ترین بازی گروهی برای کودکان ۶ سال به بالاست.' },
        { q: 'تفاوت لیزرتگ سالنی و سرپوشیده با لیزرتگ فضای باز چیست؟', a: 'لیزرتگ سالنی (سرپوشیده) در فضای بسته با نورپردازی خاص انجام می‌شود و تجربه تعاملی‌تری دارد. تجهیزات لیزرتگ فان‌تک هم برای فضای باز و هم سالنی مناسب هستند. برد ۱۵۰ متری اسلحه‌ها هر دو حالت را پوشش می‌دهد.' },
        { q: 'زمان تحویل سفارش تجهیزات لیزرتگ چقدر است؟', a: 'به دلیل تولید مداوم در کارخانه، سفارشات استاندارد ظرف ۷ تا ۱۰ روز کاری آماده تحویل هستند. نصب و آموزش در محل شما یک‌روزه انجام می‌شود. ارسال به سراسر ایران.' },
        { q: 'آیا لیزرتگ تجاری سودآور است؟', a: 'لیزرتگ تجاری یکی از سودآورترین تجهیزات شهربازی است. حاشیه سود ۸۵٪ (بدون هزینه مصرفی)، بازگشت سرمایه ۶ تا ۱۲ ماهه و ظرفیت ۱۰ تا ۳۰ نفر همزمان. لیزرتگ حرفه‌ای فان‌تک بهترین انتخاب برای سرمایه‌گذاری است.' },
        { q: 'آیا فان‌تک در طراحی نقشه آرنا هم کمک می‌کند؟', a: 'بله. تیم مهندسی فان‌تک نقشه فضای شما را دریافت کرده و بهترین چیدمان موانع و نورپردازی را به صورت رایگان و سه‌بعدی طراحی می‌کند. طراحی آرنا برای حداکثر هیجان بازی لیزری بهینه‌سازی می‌شود.' },
    ];

    /* ─── Schemas ─── */

    const schemas = {
        faq: {
            '@context': 'https://schema.org', '@type': 'FAQPage',
            mainEntity: faqData.map(item => ({ '@type': 'Question', name: item.q, acceptedAnswer: { '@type': 'Answer', text: item.a } }))
        },
        article: {
            '@context': 'https://schema.org', '@type': 'Article',
            headline: 'بهترین تولید کننده لیزرتگ در ایران | خرید تجهیزات لیزرتگ با قیمت کارخانه | فان‌تک',
            image: ['https://funtec.ir/seo-factory.webp', 'https://funtec.ir/lasertag.webp'],
            author: { '@type': 'Organization', name: 'فان‌تک', url: 'https://funtec.ir' },
            publisher: { '@type': 'Organization', name: 'فان‌تک', logo: { '@type': 'ImageObject', url: 'https://funtec.ir/logo.png' } },
            datePublished: '2024-02-10',
            dateModified: new Date().toISOString().split('T')[0],
            description: 'فان‌تک بهترین تولید کننده لیزرتگ در ایران. خرید مستقیم تجهیزات لیزرتگ از کارخانه با قیمت تولید. گارانتی ۲ ساله تعویض. لیزرتگ سالنی، تجاری و حرفه‌ای برای شهربازی و خانه کودک.',
            keywords: 'تولید کننده لیزرتگ, خرید لیزرتگ, قیمت لیزرتگ, تجهیزات لیزرتگ, دستگاه لیزرتگ, بازی لیزری, لیزرتگ سالنی, لیزرتگ تجاری, لیزرتگ حرفه ای, راه اندازی لیزرتگ, هزینه راه اندازی لیزرتگ, لیزرتگ برای شهربازی, فروش لیزرتگ, قیمت دستگاه لیزرتگ, بهترین تولید کننده لیزرتگ در ایران'
        },
        product: {
            '@context': 'https://schema.org', '@type': 'Product',
            name: 'تجهیزات لیزرتگ حرفه‌ای فان‌تک',
            description: 'دستگاه لیزرتگ حرفه‌ای با بدنه پلی‌کربنات نشکن، باتری ۲۰ ساعته، نمایشگر OLED رنگی و ارتباط Wi-Fi صنعتی. تولید ایران.',
            brand: { '@type': 'Brand', name: 'فان‌تک' },
            manufacturer: { '@type': 'Organization', name: 'فان‌تک' },
            image: 'https://funtec.ir/lasertag.webp',
            offers: { '@type': 'AggregateOffer', priceCurrency: 'IRR', availability: 'https://schema.org/InStock', offerCount: '3' }
        },
        breadcrumb: {
            '@context': 'https://schema.org', '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'خانه', item: 'https://funtec.ir' },
                { '@type': 'ListItem', position: 2, name: 'مقالات', item: 'https://funtec.ir/news' },
                { '@type': 'ListItem', position: 3, name: 'بهترین تولید کننده لیزرتگ', item: `https://funtec.ir${locale==='fa'?'':'/'+locale}/news/بهترین-تولید-کننده-لیزرتگ-ایران` }
            ]
        },
    };

    return (
        <div dir="rtl" className="min-h-screen bg-[#030712] text-gray-200 selection:bg-blue-500/30 selection:text-blue-200 overflow-x-hidden">
            {Object.values(schemas).map((s, i) => (
                <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
            ))}

            {/* ═══════════════════════════════════════════
                HERO
               ═══════════════════════════════════════════ */}
            <header className="relative min-h-[100vh] flex flex-col">
                <GridPattern />
                <GlowOrb className="w-[700px] h-[500px] top-[-100px] right-[-200px]" color="blue" />
                <GlowOrb className="w-[500px] h-[400px] bottom-[100px] left-[-150px]" color="cyan" />
                <GlowOrb className="w-[300px] h-[300px] top-[40%] left-[50%]" color="indigo" />

                {/* Hero BG Image */}
                <div className="absolute inset-0 pointer-events-none">
                    <Image
                        src="/seo-factory.webp"
                        alt="خط تولید پیشرفته تجهیزات لیزرتگ فان‌تک - بهترین تولید کننده لیزرتگ در ایران"
                        fill
                        className="object-cover opacity-[0.07]"
                        priority
                    />
                </div>

                <div className="relative z-10 flex-1 flex items-center">
                    <div className="container mx-auto px-4 py-32 lg:py-40">
                        <div className="max-w-5xl mx-auto text-center">
                            <FloatingBadge
                                icon={Star}
                                text="بهترین تولید کننده لیزرتگ در ایران — انتخاب اول سرمایه‌گذاران"
                                className="mb-10"
                            />

                            <h1 className="text-[clamp(2.2rem,6vw,5rem)] font-black text-white leading-[1.15] tracking-tight mb-8">
                                خرید{' '}
                                <span className="relative inline-block">
                                    <span className="text-transparent bg-clip-text bg-gradient-to-l from-blue-400 via-cyan-400 to-sky-400">
                                        تجهیزات لیزرتگ
                                    </span>
                                    <span className="absolute -bottom-2 left-0 right-0 h-[3px] bg-gradient-to-l from-blue-400 via-cyan-400 to-sky-400 rounded-full opacity-40" />
                                </span>
                                <br />
                                مستقیم از کارخانه
                            </h1>

                            <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-400 mb-14 leading-[1.9]">
                                فان‌تک تولید کننده تجهیزات لیزرتگ حرفه‌ای در ایران. فروش{' '}
                                <strong className="text-blue-300 font-semibold">دستگاه لیزرتگ</strong> با قیمت کارخانه.{' '}
                                <strong className="text-blue-300 font-semibold">لیزرتگ سالنی</strong>، تجاری و سرپوشیده
                                برای شهربازی و خانه کودک. تکنولوژی آلمانی، تولید ایرانی. گارانتی ۲ ساله تعویض.
                            </p>

                            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
                                <button
                                    onClick={() => setShowPhoneModal(true)}
                                    className="group relative inline-flex items-center justify-center gap-3 px-9 py-[18px] bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-bold text-[17px] transition-all duration-300 shadow-2xl shadow-blue-600/25 hover:shadow-blue-500/40"
                                >
                                    <Phone className="w-5 h-5" />
                                    <span>دریافت قیمت و مشاوره رایگان</span>
                                    <ArrowUpRight className="w-4 h-4 opacity-0 -mr-4 group-hover:opacity-100 group-hover:mr-0 transition-all duration-300" />
                                </button>
                                <Link
                                    href="#comparison"
                                    className="inline-flex items-center justify-center gap-3 px-9 py-[18px] bg-white/[0.04] hover:bg-white/[0.08] text-white border border-white/[0.08] hover:border-white/[0.15] rounded-2xl font-bold text-[17px] transition-all duration-300"
                                >
                                    <BarChart3 className="w-5 h-5 text-blue-400" />
                                    مقایسه با رقبا
                                </Link>
                            </div>

                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-1 rounded-3xl bg-white/[0.02] border border-white/[0.06] overflow-hidden backdrop-blur-sm">
                                {heroStats.map((stat, idx) => (
                                    <NumberBlock key={idx} {...stat} />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="relative z-10 flex justify-center pb-10">
                    <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-1.5">
                        <div className="w-1.5 h-3 rounded-full bg-white/40" />
                    </div>
                </div>
            </header>

            <main>

                {/* ────── Why Right Manufacturer ────── */}
                <section className="relative py-28 lg:py-36">
                    <GridPattern />
                    <GlowOrb className="w-[500px] h-[400px] top-[10%] left-[-100px]" color="blue" />

                    <div className="relative z-10 container mx-auto px-4 max-w-4xl text-center">
                        <SectionBadge text="اهمیت انتخاب درست" icon={Shield} />
                        <h2 className="text-3xl md:text-[2.4rem] font-extrabold text-white mb-8 leading-[1.3] tracking-tight">
                            انتخاب تولیدکننده لیزرتگ،
                            <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-l from-red-400 to-orange-400">مرگ و زندگی کسب‌وکار شماست</span>
                        </h2>
                        <div className="text-gray-400 text-[17px] leading-[2.2] space-y-5 max-w-3xl mx-auto text-right">
                            <p>
                                باشگاه لیزرتگ شما بهترین دکور و بهترین مکان را هم داشته باشد، اگر <strong className="text-white font-semibold">دستگاه لیزرتگ</strong> وسط بازی قطع شود، مشتری دیگر برنمی‌گردد. بازار ایران پر از تجهیزات بی‌کیفیت کپی‌شده و وارداتی بدون گارانتی است.
                            </p>
                            <GlassCard hover={false} className="p-6 text-right">
                                <p className="text-blue-200 text-[16px] leading-[2]">
                                    انتخاب <strong className="text-white font-bold">بهترین تولید کننده لیزرتگ</strong> یعنی تضمین درآمد پایدار برای سال‌های آینده. قیمت تجهیزات لیزرتگ مهم است، اما <strong className="text-white">کیفیت و گارانتی</strong> مهم‌تر.
                                </p>
                            </GlassCard>
                        </div>
                    </div>
                </section>

                {/* ────── Key Features ────── */}
                <section className="relative py-28 lg:py-36">
                    <div className="absolute inset-0 bg-gradient-to-b from-blue-950/15 via-transparent to-transparent" />
                    <GridPattern />

                    <div className="relative z-10 container mx-auto px-4 max-w-6xl">
                        <SectionHeader
                            badge="مزایای فان‌تک"
                            badgeIcon={Award}
                            title="چرا فان‌تک بهترین فروشنده لیزرتگ است؟"
                            subtitle="تولید کننده تجهیزات لیزرتگ حرفه‌ای با تکنولوژی آلمانی. خرید لیزرتگ با قیمت کارخانه و گارانتی واقعی."
                        />

                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                            {keyFeatures.map((item, idx) => (
                                <GlassCard key={idx} className="p-7">
                                    <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-5">
                                        <item.icon className="w-5 h-5 text-blue-400" />
                                    </div>
                                    <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                                    <p className="text-gray-400 text-sm leading-[1.8]">{item.desc}</p>
                                </GlassCard>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ────── Comparison Table ────── */}
                <section id="comparison" className="relative py-28 lg:py-36 scroll-mt-24">
                    <GridPattern />
                    <GlowOrb className="w-[600px] h-[400px] top-[20%] right-[-200px]" color="indigo" />

                    <div className="relative z-10 container mx-auto px-4 max-w-5xl">
                        <SectionHeader
                            badge="مقایسه تخصصی"
                            badgeIcon={BarChart3}
                            title="فان‌تک در مقابل رقبا"
                            subtitle="مقایسه فنی تجهیزات لیزرتگ فان‌تک با سایر تولید‌کنندگان و واردکنندگان. تفاوت کیفیت دستگاه لیزرتگ را ببینید."
                        />

                        <GlassCard hover={false} className="overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full text-right min-w-[650px]">
                                    <thead>
                                        <tr className="border-b border-white/[0.06]">
                                            <th className="px-6 py-5 text-sm font-bold text-gray-500 uppercase tracking-wider">ویژگی</th>
                                            <th className="px-6 py-5 text-sm font-bold text-blue-400 uppercase tracking-wider">
                                                <span className="flex items-center gap-2 justify-end">
                                                    تجهیزات فان‌تک
                                                    <BadgeCheck className="w-4 h-4" />
                                                </span>
                                            </th>
                                            <th className="px-6 py-5 text-sm font-bold text-gray-600 uppercase tracking-wider">سایر تولیدکنندگان / وارداتی</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {comparisonData.map((row, idx) => (
                                            <tr key={idx} className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors">
                                                <td className="px-6 py-4 font-semibold text-white text-sm">{row.feature}</td>
                                                <td className="px-6 py-4 text-sm">
                                                    <span className="inline-flex items-center gap-1.5 text-blue-300 font-medium">
                                                        <CheckCircle className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
                                                        {row.funtec}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-gray-500 text-sm">{row.other}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </GlassCard>
                    </div>
                </section>

                {/* ────── Product Showcase ────── */}
                <section className="relative py-28 lg:py-36">
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/10 to-transparent" />
                    <GridPattern />

                    <div className="relative z-10 container mx-auto px-4 max-w-6xl">
                        <GlassCard hover={false} className="p-8 md:p-14 overflow-hidden">
                            <div className="grid lg:grid-cols-2 gap-14 items-center">
                                <div>
                                    <SectionBadge text="محصول شاخص" icon={Gem} />
                                    <h2 className="text-3xl md:text-[2.4rem] font-extrabold text-white mb-6 leading-[1.3]">
                                        طراحی ارگونومیک
                                        <br />
                                        <span className="text-transparent bg-clip-text bg-gradient-to-l from-blue-400 to-cyan-400">برای ماراتن‌های طولانی</span>
                                    </h2>
                                    <p className="text-gray-400 leading-[2] text-[16px] mb-6">
                                        هزاران ساعت تست کاربری در طراحی اسلحه‌های لیزرتگ فان‌تک. وزن متعادل ۸۰۰ گرمی، گریپ فوق‌العاده و توزیع وزن مناسب. بازیکنان حتی پس از ۱۰ سانس بازی لیزری هم احساس خستگی نمی‌کنند.
                                    </p>
                                    <p className="text-gray-400 leading-[2] text-[16px] mb-8">
                                        جلیقه‌های هوشمند با پارچه تنفس‌پذیر نانو و سنسورهای ۳۶۰ درجه. بهداشتی، سبک و دقیق — هیچ شلیکی بی‌پاسخ نمی‌ماند.
                                    </p>

                                    {/* Specs Grid */}
                                    <div className="grid grid-cols-3 gap-3 mb-8">
                                        {productSpecs.map((spec, i) => (
                                            <div key={i} className="text-center p-3 rounded-xl bg-blue-500/[0.06] border border-blue-500/10">
                                                <spec.icon className="w-5 h-5 text-blue-400 mx-auto mb-2" />
                                                <div className="text-sm font-extrabold text-white mb-0.5">{spec.value}</div>
                                                <div className="text-[11px] text-gray-500 font-medium">{spec.label}</div>
                                            </div>
                                        ))}
                                    </div>

                                    <Link
                                        href={`/${locale}/products/لیزر-تگ`}
                                        className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 font-bold text-[15px] transition-colors group"
                                    >
                                        خرید تجهیزات لیزرتگ و مشخصات فنی کامل
                                        <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                                    </Link>
                                </div>

                                <div className="relative aspect-[3/4] rounded-3xl overflow-hidden bg-gray-900 border border-white/[0.06]">
                                    <Image
                                        src="/lasertag.webp"
                                        alt="اسلحه لیزرتگ حرفه‌ای فان‌تک - دستگاه لیزرتگ با قیمت کارخانه"
                                        fill
                                        className="object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#030712]/80 via-transparent to-transparent" />
                                    <div className="absolute bottom-5 left-5 right-5">
                                        <div className="p-4 rounded-2xl bg-white/[0.08] backdrop-blur-xl border border-white/[0.1]">
                                            <div className="font-bold text-white text-lg mb-1">مدل Phoenix Pro 2026</div>
                                            <div className="text-sm text-blue-400">پرچمدار تجهیزات لیزرتگ ایران</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </GlassCard>
                    </div>
                </section>

                {/* ────── Investment Packages ────── */}
                <section className="relative py-28 lg:py-36">
                    <GridPattern />
                    <GlowOrb className="w-[500px] h-[400px] bottom-[10%] left-[-100px]" color="sky" />

                    <div className="relative z-10 container mx-auto px-4 max-w-5xl">
                        <SectionHeader
                            badge="پکیج‌های فروش"
                            badgeIcon={Package}
                            title="قیمت لیزرتگ — پکیج‌های خرید"
                            subtitle="فروش تجهیزات لیزرتگ در پکیج‌های متنوع. لیزرتگ برای شهربازی، خانه کودک و مراکز تفریحی. استعلام قیمت دستگاه لیزرتگ."
                        />

                        <div className="grid md:grid-cols-3 gap-5">
                            {investmentInfo.map((pkg, idx) => (
                                <GlassCard key={idx} className={`p-7 flex flex-col ${idx === 1 ? 'border-blue-500/20 bg-blue-500/[0.04]' : ''}`}>
                                    {idx === 1 && (
                                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-blue-600 text-white text-xs font-bold">
                                            محبوب‌ترین
                                        </div>
                                    )}
                                    <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-5">
                                        <pkg.icon className="w-5 h-5 text-blue-400" />
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-2">{pkg.title}</h3>
                                    <p className="text-gray-400 text-sm leading-[1.8] mb-6 flex-1">{pkg.desc}</p>
                                    <div className="text-lg font-extrabold text-blue-400 mb-4">{pkg.range}</div>
                                    <button
                                        onClick={() => setShowPhoneModal(true)}
                                        className="w-full py-3 rounded-xl bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/20 text-blue-300 font-bold text-sm transition-colors"
                                    >
                                        استعلام قیمت لیزرتگ
                                    </button>
                                </GlassCard>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ────── Setup Steps ────── */}
                <section className="relative py-28 lg:py-36">
                    <div className="absolute inset-0 bg-gradient-to-b from-blue-950/10 via-transparent to-transparent" />
                    <GridPattern />

                    <div className="relative z-10 container mx-auto px-4 max-w-4xl">
                        <SectionHeader
                            badge="راه‌اندازی"
                            badgeIcon={Rocket}
                            title="راه‌اندازی لیزرتگ در ۴ مرحله"
                            subtitle="از مشاوره اولیه تا افتتاح. هزینه راه‌اندازی لیزرتگ در شهربازی را قبل از شروع بدانید."
                        />

                        <div className="relative">
                            <div className="hidden md:block absolute right-[2.35rem] top-16 bottom-16 w-px bg-gradient-to-b from-blue-500/30 via-cyan-500/30 to-blue-500/30" />

                            <div className="space-y-6">
                                {setupSteps.map((item, idx) => (
                                    <div key={idx} className="flex gap-5 items-start group">
                                        <div className="relative z-10 flex-shrink-0 w-[4.7rem] h-[4.7rem] rounded-2xl bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border border-blue-500/20 flex flex-col items-center justify-center group-hover:border-blue-500/40 transition-colors duration-500">
                                            <item.icon className="w-5 h-5 text-blue-400 mb-1" />
                                            <span className="text-[11px] font-black text-blue-400/70">{item.step}</span>
                                        </div>
                                        <GlassCard className="flex-1 p-6">
                                            <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                                            <p className="text-gray-400 text-sm leading-[1.8]">{item.desc}</p>
                                        </GlassCard>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* ────── Deep SEO Content ────── */}
                <section className="relative py-28 lg:py-36">
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/8 to-transparent" />
                    <GridPattern />

                    <div className="relative z-10 container mx-auto px-4 max-w-4xl">
                        <SectionHeader
                            badge="راهنمای خرید"
                            badgeIcon={Lightbulb}
                            title="راهنمای کامل خرید تجهیزات لیزرتگ"
                            subtitle="همه چیز درباره خرید لیزرتگ، قیمت دستگاه لیزرتگ و هزینه راه‌اندازی بازی لیزری در شهربازی."
                        />

                        <div className="space-y-6">
                            <GlassCard hover={false} className="p-8">
                                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                                        <CircleDollarSign className="w-5 h-5 text-blue-400" />
                                    </div>
                                    قیمت دستگاه لیزرتگ و هزینه راه‌اندازی
                                </h3>
                                <p className="text-gray-400 leading-[2] mb-5">
                                    قیمت لیزرتگ بسته به تعداد جلیقه‌ها، نوع اسلحه و سطح امکانات نرم‌افزاری متفاوت است. هزینه راه‌اندازی لیزرتگ در شهربازی شامل تجهیزات بازیکنان، طراحی آرنا، نورپردازی و سیستم نرم‌افزار می‌شود. خرید تجهیزات لیزرتگ مستقیم از فان‌تک ۳۰٪ ارزان‌تر از بازار:
                                </p>
                                <ul className="space-y-2.5">
                                    {[
                                        'پکیج ۸ نفره: مناسب لیزرتگ برای خانه کودک و فضاهای کوچک',
                                        'پکیج ۱۰ نفره: محبوب‌ترین — ایده‌آل لیزرتگ سالنی و شهربازی',
                                        'پکیج ۱۲-۲۰ نفره: لیزرتگ تجاری و حرفه‌ای برای مراکز بزرگ',
                                        'طراحی رایگان آرنا + نورپردازی بر اساس نقشه شما',
                                        'نرم‌افزار مدیریت + اپلیکیشن اختصاصی شامل قیمت'
                                    ].map((item, i) => (
                                        <li key={i} className="flex items-start gap-3 text-gray-400 text-[15px]">
                                            <CheckCircle className="w-4 h-4 text-blue-400 mt-1 flex-shrink-0" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </GlassCard>

                            <GlassCard hover={false} className="p-8">
                                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                                        <Target className="w-5 h-5 text-blue-400" />
                                    </div>
                                    لیزرتگ برای شهربازی — سودآوری و بازگشت سرمایه
                                </h3>
                                <p className="text-gray-400 leading-[2] mb-5">
                                    بازی لیزری شهربازی یکی از سودآورترین تجهیزات مراکز تفریحی است. لیزرتگ تجاری حاشیه سود ۸۵٪ دارد (بدون هزینه مصرفی) و بازگشت سرمایه ۶ تا ۱۲ ماهه. لیزرتگ حرفه‌ای فان‌تک با ظرفیت ۱۰ تا ۳۰ بازیکن همزمان، بالاترین درآمد به ازای هر متر مربع را ایجاد می‌کند.
                                </p>
                                <div className="grid grid-cols-3 gap-3">
                                    {[
                                        { label: 'حاشیه سود', value: '۸۵٪' },
                                        { label: 'بازگشت سرمایه', value: '۶-۱۲ ماه' },
                                        { label: 'هزینه مصرفی', value: '۰٪' },
                                    ].map((s, i) => (
                                        <div key={i} className="text-center p-4 rounded-xl bg-blue-500/[0.06] border border-blue-500/10">
                                            <div className="text-xl font-black text-blue-400 mb-1">{s.value}</div>
                                            <div className="text-[11px] text-gray-500 font-medium">{s.label}</div>
                                        </div>
                                    ))}
                                </div>
                            </GlassCard>

                            <GlassCard hover={false} className="p-8">
                                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                                        <Settings className="w-5 h-5 text-blue-400" />
                                    </div>
                                    ویژگی‌های فنی دستگاه لیزرتگ فان‌تک
                                </h3>
                                <p className="text-gray-400 leading-[2] mb-5">
                                    تجهیزات لیزرتگ فان‌تک با تکنولوژی SMD صنعتی و ارتباط Wi-Fi + Zigbee طراحی شده‌اند. بدنه پلی‌کربنات تزریقی (نشکن)، باتری لیتیوم پلیمر ۲۰ ساعته با شارژ سریع، نمایشگر OLED رنگی و سنسورهای ۳۶۰ درجه. مشخصات فنی که هیچ رقیبی در ایران ندارد:
                                </p>
                                <div className="grid sm:grid-cols-2 gap-3">
                                    {[
                                        { title: 'بدنه نشکن', desc: 'پلی‌کربنات تزریقی — مقاوم در برابر ضربه و سقوط' },
                                        { title: 'ارتباط بدون تداخل', desc: 'Wi-Fi صنعتی + Zigbee — بدون نویز حتی با ۳۰ بازیکن' },
                                        { title: 'نرم‌افزار هوشمند', desc: 'تحت ویندوز/اندروید — آپدیت ابری — سناریوهای نامحدود' },
                                        { title: 'سبک‌ترین در ایران', desc: 'وزن اسلحه فقط ۸۰۰ گرم — مناسب بازی‌های طولانی' },
                                    ].map((item, i) => (
                                        <div key={i} className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.05]">
                                            <h4 className="font-bold text-white text-[15px] mb-1">{item.title}</h4>
                                            <p className="text-[13px] text-gray-500">{item.desc}</p>
                                        </div>
                                    ))}
                                </div>
                            </GlassCard>

                            <GlassCard hover={false} className="p-8">
                                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                                        <Users className="w-5 h-5 text-blue-400" />
                                    </div>
                                    لیزرتگ برای خانه کودک و مراکز بازی
                                </h3>
                                <p className="text-gray-400 leading-[2]">
                                    لیزرتگ برای خانه کودک یکی از محبوب‌ترین و سودآورترین تجهیزات بازی گروهی است. بازی لیزری ایمن‌ترین بازی گروهی برای کودکان ۶ سال به بالاست (بدون تماس فیزیکی). پکیج‌های ۸ نفره فان‌تک مخصوص فضاهای کوچک طراحی شده‌اند. لیزرتگ سرپوشیده نیاز به فضای زیادی ندارد — حتی ۵۰ متر مربع هم برای شروع کافی است. خرید بازی لیزری از فان‌تک شامل طراحی رایگان آرنا و آموزش کامل اپراتور است.
                                </p>
                            </GlassCard>

                            <GlassCard hover={false} className="p-8">
                                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                                        <Hammer className="w-5 h-5 text-blue-400" />
                                    </div>
                                    خرید لیزرتگ با قیمت کارخانه — بدون واسطه
                                </h3>
                                <p className="text-gray-400 leading-[2]">
                                    فان‌تک تولید کننده مستقیم تجهیزات لیزرتگ در ایران است. فروش لیزرتگ بدون واسطه و با قیمت کارخانه. قیمت تجهیزات لیزرتگ فان‌تک ۳۰٪ کمتر از بازار است چون هیچ دلال و نماینده‌ای در مسیر نیست. تمامی خرید تجهیزات لیزرتگ شامل ۲ سال گارانتی تعویض بی‌قید‌و‌شرط، طراحی رایگان آرنا، نصب در محل و آموزش اپراتور است.
                                </p>
                            </GlassCard>
                        </div>
                    </div>
                </section>

                {/* ────── FAQ ────── */}
                <section className="relative py-28 lg:py-36">
                    <GridPattern />

                    <div className="relative z-10 container mx-auto px-4 max-w-3xl">
                        <SectionHeader
                            badge="سوالات متداول"
                            badgeIcon={Lightbulb}
                            title="پاسخ به سوالات رایج خریداران لیزرتگ"
                            subtitle="سوالاتی که قبل از خرید تجهیزات لیزرتگ و راه‌اندازی بازی لیزری شهربازی پرسیده می‌شود."
                        />

                        <div className="space-y-3">
                            {faqData.map((item, idx) => (
                                <GlassCard key={idx} hover={false} className={`overflow-hidden transition-all duration-300 ${openFaq === idx ? 'border-blue-500/20' : ''}`}>
                                    <button
                                        onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                                        className="w-full p-6 text-right font-bold text-white flex justify-between items-center gap-4 hover:bg-white/[0.02] transition-colors"
                                    >
                                        <span className="text-[15px] leading-relaxed">{item.q}</span>
                                        <div className={`w-8 h-8 rounded-lg bg-white/[0.05] flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${openFaq === idx ? 'rotate-180' : ''}`}>
                                            <ChevronDown className="w-4 h-4 text-gray-500" />
                                        </div>
                                    </button>
                                    {openFaq === idx && (
                                        <div className="px-6 pb-6 text-gray-400 leading-[2] text-[15px] border-t border-white/[0.04] pt-4">
                                            {item.a}
                                        </div>
                                    )}
                                </GlassCard>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ────── Final CTA ────── */}
                <section className="relative py-28 lg:py-36">
                    <GlowOrb className="w-[600px] h-[500px] top-[20%] left-[30%]" color="blue" />

                    <div className="relative z-10 container mx-auto px-4 max-w-5xl">
                        <div className="relative rounded-[2.5rem] overflow-hidden">
                            <div className="absolute inset-0">
                                <Image
                                    src="/seo-factory.webp"
                                    alt="مشاوره رایگان خرید مستقیم تجهیزات لیزرتگ از کارخانه فان‌تک"
                                    fill
                                    className="object-cover opacity-10"
                                    sizes="100vw"
                                />
                                <div className="absolute inset-0 bg-gradient-to-br from-blue-950/95 via-[#030712]/95 to-indigo-950/95" />
                                <GridPattern />
                            </div>

                            <div className="relative p-10 sm:p-14 md:p-20 text-center">
                                <div className="w-20 h-20 mx-auto mb-8 rounded-3xl bg-blue-500/15 border border-blue-500/20 flex items-center justify-center">
                                    <Award className="w-9 h-9 text-blue-400" />
                                </div>

                                <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-5 tracking-tight">
                                    به خانواده بزرگ فان‌تک بپیوندید
                                </h2>

                                <p className="text-lg text-gray-300 mb-10 max-w-2xl mx-auto leading-[2]">
                                    بیش از ۵۰۰ پروژه موفق لیزرتگ در سراسر ایران. خرید تجهیزات لیزرتگ با قیمت کارخانه، گارانتی تعویض و پشتیبانی مادام‌العمر. داستان موفقیت بعدی شمایید.
                                </p>

                                <div className="flex flex-wrap justify-center gap-2.5 mb-12">
                                    {['تولید ملی', 'گارانتی ۲ ساله تعویض', 'پشتیبانی ۲۴/۷', 'ارسال سراسری', 'طراحی رایگان آرنا', 'قیمت کارخانه'].map((text, i) => (
                                        <div key={i} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.07] backdrop-blur-sm text-sm text-white/80 border border-white/[0.08]">
                                            <CheckCircle className="w-3.5 h-3.5 text-blue-400" />
                                            <span className="font-medium">{text}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                    <button
                                        onClick={() => setShowPhoneModal(true)}
                                        className="group inline-flex items-center justify-center gap-3 px-10 py-5 bg-white text-blue-900 rounded-2xl font-extrabold text-xl hover:bg-gray-100 transition-all duration-300 shadow-2xl shadow-white/10"
                                    >
                                        <Phone className="w-6 h-6" />
                                        تماس با واحد فروش
                                        <ArrowUpRight className="w-5 h-5 opacity-0 -mr-3 group-hover:opacity-100 group-hover:mr-0 transition-all duration-300" />
                                    </button>
                                    <Link
                                        href={`/${locale}/catalogue`}
                                        className="inline-flex items-center justify-center gap-3 px-10 py-5 bg-blue-600 hover:bg-blue-500 rounded-2xl font-bold text-xl transition-all duration-300 text-white shadow-lg shadow-blue-600/20"
                                    >
                                        <Box className="w-6 h-6" />
                                        کاتالوگ و قیمت‌ها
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
                        themeColor="#2563eb"
                    />
                )}
            </AnimatePresence>
        </div>
    );
};

export default BestLaserTag;