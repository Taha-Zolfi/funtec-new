'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence } from 'framer-motion';
import {
    Phone,
    CheckCircle,
    TrendingUp,
    ShieldCheck,
    MessageCircle,
    ChevronDown,
    Star,
    Zap,
    Award,
    Package,
    Wrench,
    Clock,
    BadgeCheck,
    Sparkles,
    Crown,
    Settings,
    Truck,
    HeadphonesIcon,
    RefreshCw,
    DollarSign,
    Layers,
    Target,
    AlertCircle,
    Calculator,
    FileText,
    Building2,
    Users,
    Shield,
    Gem,
    CircleDollarSign,
    ArrowDown,
    ChevronLeft,
    Factory,
    Flame,
    Trophy,
    MapPin,
    HeartHandshake,
    Cpu,
    Eye,
    Briefcase
} from 'lucide-react';
import PhoneModal from '@/app/components/PhoneModal/PhoneModal';

/* ─── Animated Counter ─── */
const AnimatedCounter = ({ end, suffix = '' }) => {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const fired = useRef(false);

    useEffect(() => {
        const obs = new IntersectionObserver(
            ([e]) => {
                if (e.isIntersecting && !fired.current) {
                    fired.current = true;
                    let start = null;
                    const step = (ts) => {
                        if (!start) start = ts;
                        const p = Math.min((ts - start) / 1600, 1);
                        setCount(Math.floor(p * end));
                        if (p < 1) requestAnimationFrame(step);
                    };
                    requestAnimationFrame(step);
                }
            },
            { threshold: 0.2 }
        );
        if (ref.current) obs.observe(ref.current);
        return () => obs.disconnect();
    }, [end]);

    return <span ref={ref}>{count.toLocaleString('fa-IR')}{suffix}</span>;
};

/* ─── Section Heading ─── */
const Heading = ({ children, sub, center }) => (
    <div className={`mb-14 ${center ? 'text-center' : ''}`}>
        <h2 className={`text-3xl md:text-4xl lg:text-[2.7rem] font-[900] text-white leading-snug tracking-tight ${!center ? 'border-r-[5px] border-blue-500 pr-5' : ''}`}>
            {children}
        </h2>
        {sub && <p className={`mt-5 text-[17px] text-gray-400 leading-relaxed max-w-3xl ${center ? 'mx-auto' : ''}`}>{sub}</p>}
    </div>
);

/* ─── Divider ─── */
const Divider = () => <div className="border-t border-white/[0.04]" />;

/* ═══════════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════════ */
const PriceList1405 = ({ locale }) => {
    const { t: tProducts } = useTranslation('products');
    const [openFaq, setOpenFaq] = useState(null);
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [showMobileCTA, setShowMobileCTA] = useState(false);
    const [showPhoneModal, setShowPhoneModal] = useState(false);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
        const handleScroll = () => setShowMobileCTA(window.scrollY > 600);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    /* ── Products ── */
    const products = [
        { category: 'laser', name: 'پکیج لیزرتگ ۵ نفره', subtitle: 'مناسب فضای ۸۰–۱۰۰ متر', priceFrom: 800, priceTo: 950, features: ['۵ جلیقه + تفنگ', 'سیستم امتیازدهی', 'نرم‌افزار مدیریت', '۱۲ ماه گارانتی'], popular: false, badge: null },
        { category: 'laser', name: 'پکیج لیزرتگ ۱۰ نفره', subtitle: 'مناسب فضای ۱۵۰–۲۰۰ متر', priceFrom: 1500, priceTo: 1800, features: ['۱۰ جلیقه + تفنگ', 'مانیتور نتایج', 'سیستم رتبه‌بندی', '۱۸ ماه گارانتی'], popular: true, badge: 'پرفروش' },
        { category: 'laser', name: 'پکیج لیزرتگ ۲۰ نفره آرنا', subtitle: 'مناسب مجموعه‌های بزرگ', priceFrom: 2800, priceTo: 3500, features: ['۲۰ جلیقه + تفنگ', 'طراحی آرنا', 'سیستم مسابقات', 'نصب رایگان'], popular: false, badge: 'حرفه‌ای' },
        { category: 'arcade', name: 'ایرهاکی رباتیک', subtitle: 'سایز ۷ یا ۹ فوت', priceFrom: 450, priceTo: 650, features: ['ربات هوشمند', 'نمایشگر دیجیتال', 'صدای استریو', '۱۸ ماه گارانتی'], popular: true, badge: 'جدید' },
        { category: 'arcade', name: 'هند اسپید (Hand Speed)', subtitle: '۲ تا ۴ نفره', priceFrom: 280, priceTo: 380, features: ['سنسور مادون قرمز', 'LED RGB', 'حالت‌های مختلف بازی', '۱۲ ماه گارانتی'], popular: false, badge: null },
        { category: 'arcade', name: 'لیزر ماز (Laser Maze)', subtitle: 'سایز ۳×۳ تا ۵×۵ متر', priceFrom: 350, priceTo: 550, features: ['سنسورهای دقیق', 'موزیک اختصاصی', 'تایمر دیجیتال', '۱۲ ماه گارانتی'], popular: false, badge: null },
        { category: 'arcade', name: 'بسکتبال الکترونیکی', subtitle: '۱ تا ۲ نفره', priceFrom: 200, priceTo: 320, features: ['شمارنده دیجیتال', 'حالت مسابقه', 'ساختار فلزی', '۱۲ ماه گارانتی'], popular: false, badge: null },
        { category: 'escape', name: 'تجهیزات اتاق فرار (پایه)', subtitle: 'یک اتاق کامل', priceFrom: 500, priceTo: 800, features: ['قفل‌های هوشمند', 'سنسورها', 'سیستم صوتی', 'طراحی سناریو'], popular: false, badge: null },
        { category: 'escape', name: 'تجهیزات اتاق فرار (پیشرفته)', subtitle: 'با افکت‌های ویژه', priceFrom: 800, priceTo: 1500, features: ['پازل‌های مکانیکی', 'افکت‌های نوری', 'سیستم کنترل مرکزی', 'IOT کامل'], popular: true, badge: 'ویژه' },
        { category: 'kids', name: 'سافت پلی (هر متر مربع)', subtitle: 'طراحی سفارشی', priceFrom: 15, priceTo: 25, features: ['فوم استاندارد', 'روکش ضد باکتری', 'رنگ‌بندی دلخواه', 'نصب رایگان'], popular: false, badge: null, unit: 'متر' },
        { category: 'kids', name: 'ترامپولین پارک (هر متر مربع)', subtitle: 'شامل ایمنی و نصب', priceFrom: 20, priceTo: 35, features: ['تور ایمنی', 'پد محافظ', 'فنر استاندارد', 'گارانتی ۲۴ ماه'], popular: false, badge: null, unit: 'متر' },
        { category: 'kids', name: 'استخر توپ مدولار', subtitle: 'قابل تنظیم ابعاد', priceFrom: 80, priceTo: 150, features: ['پنل‌های PVC', 'توپ رنگی استاندارد', 'طرح‌های متنوع', '۱۲ ماه گارانتی'], popular: false, badge: null },
        { category: 'vr', name: 'سینما ۷ بعدی (۶ صندلی)', subtitle: 'شامل محتوا و نصب', priceFrom: 1200, priceTo: 1800, features: ['صندلی متحرک', 'افکت باد و آب', 'عینک ۳D', '۵۰+ فیلم'], popular: false, badge: null },
        { category: 'vr', name: 'شبیه‌ساز پرواز VR', subtitle: '۲ نفره', priceFrom: 600, priceTo: 900, features: ['هدست VR', 'صندلی ۳۶۰ درجه', 'کنترلر', '۱۲ ماه گارانتی'], popular: false, badge: null },
        { category: 'vr', name: 'ایستگاه VR استندینگ', subtitle: 'تک‌نفره با ردیاب بدن', priceFrom: 400, priceTo: 650, features: ['هدست نسل جدید', 'کنترلر دستی', 'سنسور حرکت', '۳۰+ بازی'], popular: false, badge: 'جدید' }
    ];

    const categories = [
        { id: 'all', name: 'همه محصولات', icon: Layers },
        { id: 'laser', name: 'لیزرتگ', icon: Target },
        { id: 'arcade', name: 'آرکید', icon: Zap },
        { id: 'escape', name: 'اتاق فرار', icon: Settings },
        { id: 'kids', name: 'کودک', icon: Users },
        { id: 'vr', name: 'VR / سینما', icon: Gem }
    ];

    const filteredProducts = selectedCategory === 'all' ? products : products.filter(p => p.category === selectedCategory);

    /* ── FAQ ── */
    const faqData = [
        { question: 'چرا قیمت دقیق روی سایت نمی‌زنید؟', answer: 'قیمت تجهیزات شهربازی به دلیل نوسانات ارز، قیمت مواد اولیه و سفارشی‌سازی هر پروژه متغیر است. ما ترجیح می‌دهیم بعد از بررسی نیاز دقیق شما، قیمت نهایی و قطعی اعلام کنیم تا هیچ هزینه پنهانی وجود نداشته باشد.' },
        { question: 'آیا خرید اقساطی تجهیزات شهربازی امکان‌پذیر است؟', answer: 'بله! فان‌تک طرح فروش اقساطی با چک صیادی تا ۱۲ ماه دارد. با پیش‌پرداخت ۳۰٪ تجهیزات را تحویل می‌گیرید و مابقی را در اقساط ماهانه پرداخت می‌کنید. این امکان خرید تجهیزات شهربازی با قیمت کارخانه را برای همه سرمایه‌گذاران فراهم می‌کند.' },
        { question: 'گارانتی تجهیزات شهربازی فان‌تک شامل چه مواردی می‌شود؟', answer: 'گارانتی فان‌تک شامل تمام قطعات الکترونیکی، موتورها، سنسورها و بردهای کنترلی می‌شود. علاوه بر گارانتی ۱۲ تا ۲۴ ماهه، خدمات پس از فروش ۱۰ ساله و تأمین قطعات یدکی تضمین شده است.' },
        { question: 'هزینه نصب تجهیزات شهربازی چقدر است؟', answer: 'برای اکثر محصولات در تهران و کرج نصب رایگان است. برای شهرستان‌ها فقط هزینه ایاب‌وذهاب تکنسین محاسبه می‌شود که قبل از سفارش شفاف اعلام خواهد شد.' },
        { question: 'زمان تولید و تحویل تجهیزات چقدر است؟', answer: 'محصولات موجود در انبار ۳ تا ۷ روز و محصولات سفارشی ۳۰ تا ۴۵ روز زمان تحویل دارند. در صورت فوری بودن، امکان تسریع با هزینه اضافی وجود دارد.' },
        { question: 'آیا قیمت تجهیزات شهربازی شامل آموزش هم می‌شود؟', answer: 'بله. تمام پکیج‌های فان‌تک شامل آموزش رایگان اپراتور، نحوه نگهداری و کار با نرم‌افزار مدیریت هستند. برای پکیج‌های پرمیوم، آموزش حضوری و ویدیویی ارائه می‌شود.' },
        { question: 'آیا تولیدکننده مستقیم هستید یا واسطه؟', answer: 'فان‌تک تولید کننده تجهیزات شهربازی و تولید کننده بازی‌های گروهی شهربازی است. تمام محصولات مستقیماً در کارخانه ما تولید می‌شوند و بدون واسطه به دست شما می‌رسند. به همین دلیل قیمت تجهیزات شهربازی ما ۲۰ تا ۳۰٪ پایین‌تر از بازار واسطه‌هاست.' },
        { question: 'تفاوت قیمت لوازم شهربازی ایرانی و خارجی چقدر است؟', answer: 'تجهیزات شهربازی مدرن ایرانی فان‌تک با کیفیت مشابه برندهای اروپایی، ۴۰ تا ۶۰٪ ارزان‌تر هستند. علاوه بر این، خدمات پس از فروش، گارانتی و تأمین قطعات یدکی بسیار ساده‌تر و سریع‌تر است.' }
    ];

    /* ── Schemas ── */
    const schemas = [
        {
            '@context': 'https://schema.org', '@type': 'FAQPage',
            mainEntity: faqData.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } }))
        },
        {
            '@context': 'https://schema.org', '@type': 'Article',
            headline: 'لیست قیمت تجهیزات شهربازی ۱۴۰۵ | قیمت لوازم شهربازی و خانه بازی',
            image: 'https://funtec.ir/price-list-hero.webp',
            author: { '@type': 'Organization', name: 'فان تک' },
            publisher: { '@type': 'Organization', name: 'فان تک', logo: { '@type': 'ImageObject', url: 'https://funtec.ir/logo.png' } },
            datePublished: '2024-03-20', dateModified: new Date().toISOString().split('T')[0],
            description: 'جدیدترین لیست قیمت تجهیزات شهربازی سال ۱۴۰۵. قیمت لیزرتگ، ایرهاکی، اتاق فرار، سافت پلی و VR. خرید مستقیم از تولید کننده با قیمت کارخانه.',
            keywords: 'قیمت تجهیزات شهربازی, لیست قیمت لوازم شهربازی, قیمت لیزرتگ, خرید تجهیزات شهربازی, تولید کننده تجهیزات شهربازی, قیمت لوازم شهربازی, خرید لوازم شهربازی'
        },
        {
            '@context': 'https://schema.org', '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'خانه', item: 'https://funtec.ir/fa' },
                { '@type': 'ListItem', position: 2, name: 'مقالات', item: 'https://funtec.ir/news' },
                { '@type': 'ListItem', position: 3, name: 'لیست قیمت تجهیزات شهربازی ۱۴۰۵', item: 'https://funtec.ir/fa/news/لیست-قیمت-تجهیزات-شهربازی-1405' }
            ]
        },
        {
            '@context': 'https://schema.org', '@type': 'Organization',
            name: 'فان تک', url: 'https://funtec.ir', logo: 'https://funtec.ir/logo.png',
            description: 'تولید کننده تجهیزات شهربازی | فروش لوازم شهربازی سرپوشیده با قیمت کارخانه | بازی‌های گروهی شهربازی',
            contactPoint: { '@type': 'ContactPoint', telephone: '+98-919-177-1727', contactType: 'sales' }
        },
        {
            '@context': 'https://schema.org', '@type': 'ItemList',
            name: 'لیست قیمت تجهیزات شهربازی فان‌تک ۱۴۰۵',
            itemListElement: products.slice(0, 8).map((p, i) => ({
                '@type': 'ListItem', position: i + 1,
                item: { '@type': 'Product', name: p.name, description: p.subtitle, offers: { '@type': 'AggregateOffer', priceCurrency: 'IRR', lowPrice: String(p.priceFrom * 10000000), highPrice: String(p.priceTo * 10000000) } }
            }))
        }
    ];

    return (
        <>
            {schemas.map((s, i) => (
                <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
            ))}

            <div dir="rtl" className="min-h-screen bg-[#09090b] text-white selection:bg-blue-500/25 selection:text-blue-200">

                {/* ═══════════════════════════════════════════
                    HERO
                   ═══════════════════════════════════════════ */}
                <header className="relative min-h-screen flex items-center overflow-hidden">
                    {/* BG */}
                    <div className="absolute inset-0">
                        <Image src="/price-list-hero.webp" alt="لیست قیمت تجهیزات شهربازی ۱۴۰۵ - فان‌تک" fill className="object-cover opacity-20" priority sizes="100vw" />
                        <div className="absolute inset-0 bg-gradient-to-b from-[#09090b]/70 via-[#09090b]/50 to-[#09090b]" />
                        <div className="absolute -top-60 -right-60 w-[700px] h-[700px] rounded-full bg-blue-600/[0.06] blur-[180px]" />
                        <div className="absolute -bottom-60 -left-60 w-[600px] h-[600px] rounded-full bg-purple-600/[0.05] blur-[160px]" />
                        <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.08) 1px,transparent 1px)', backgroundSize: '64px 64px' }} />
                    </div>

                    <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-40">
                        {/* Breadcrumb */}
                        <nav aria-label="Breadcrumb" className="mb-10">
                            <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-gray-500">
                                <li><Link href={`/${locale}`} className="hover:text-blue-400 transition-colors">خانه</Link></li>
                                <li><ChevronLeft className="w-3 h-3" /></li>
                                <li><Link href={`/${locale}/news`} className="hover:text-blue-400 transition-colors">مقالات</Link></li>
                                <li><ChevronLeft className="w-3 h-3" /></li>
                                <li className="text-blue-400 font-medium">لیست قیمت تجهیزات شهربازی</li>
                            </ol>
                        </nav>

                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/[0.08] border border-blue-500/15 mb-10">
                            <RefreshCw className="w-4 h-4 text-blue-400" />
                            <span className="text-blue-400 text-sm font-bold">بروزرسانی فروردین ۱۴۰۵ — قیمت مستقیم کارخانه</span>
                        </div>

                        {/* H1 */}
                        <h1 className="text-[2.5rem] sm:text-5xl md:text-6xl lg:text-7xl font-[900] text-white leading-[1.12] mb-8">
                            لیست قیمت
                            <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-l from-blue-400 via-purple-400 to-pink-400">
                                تجهیزات شهربازی ۱۴۰۵
                            </span>
                        </h1>

                        <p className="max-w-3xl text-lg sm:text-xl text-gray-400 leading-relaxed mb-14">
                            جامع‌ترین راهنمای <strong className="text-white">قیمت لوازم شهربازی</strong> و <strong className="text-white">هزینه تجهیز خانه بازی</strong> در سال ۱۴۰۵. <strong className="text-white">خرید تجهیزات شهربازی با قیمت کارخانه</strong> مستقیم از <strong className="text-white">تولید کننده تجهیزات شهربازی</strong> فان‌تک، بدون واسطه.
                        </p>

                        {/* CTAs */}
                        <div className="flex flex-col sm:flex-row gap-4 mb-20">
                            <a href="#prices" className="px-8 py-[18px] bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-bold flex items-center justify-center gap-3 transition-colors shadow-lg shadow-blue-600/20 text-[15px]">
                                <CircleDollarSign className="w-5 h-5" />
                                مشاهده قیمت‌ها و محصولات
                            </a>
                            <button onClick={() => setShowPhoneModal(true)} className="px-8 py-[18px] bg-white/[0.04] hover:bg-white/[0.07] text-white border border-white/10 rounded-2xl font-bold flex items-center justify-center gap-3 transition-colors text-[15px]">
                                <Phone className="w-5 h-5 text-gray-400" />
                                دریافت پیش‌فاکتور رسمی
                            </button>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
                            {[
                                { label: 'محصول متنوع', val: 50, suf: '+', Icon: Package, c: 'text-blue-400' },
                                { label: 'ماه گارانتی', val: 24, suf: '', Icon: Shield, c: 'text-green-400' },
                                { label: 'سال خدمات پس از فروش', val: 10, suf: '', Icon: Wrench, c: 'text-purple-400' },
                                { label: 'ماه فروش اقساطی', val: 12, suf: '', Icon: Calculator, c: 'text-amber-400' }
                            ].map((s, i) => (
                                <div key={i} className="p-5 sm:p-6 rounded-2xl bg-white/[0.025] border border-white/[0.05] hover:border-white/[0.09] transition-colors">
                                    <s.Icon className={`w-6 h-6 mb-3 ${s.c}`} />
                                    <div className="text-[1.7rem] font-[900] text-white mb-0.5"><AnimatedCounter end={s.val} suffix={s.suf} /></div>
                                    <div className="text-xs text-gray-500 tracking-wide">{s.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Scroll hint */}
                    <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
                        <a href="#prices" className="text-gray-600 hover:text-blue-400 transition-colors"><ArrowDown className="w-5 h-5" /></a>
                    </div>
                </header>

                <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    {/* ═══════ WHY RANGE PRICES ═══════ */}
                    <section className="py-24">
                        <Divider />
                        <div className="pt-24">
                            <Heading center sub="شفافیت برای ما اولویت است. این عوامل روی قیمت نهایی تجهیزات شهربازی تأثیر می‌گذارند:">
                                چرا قیمت لوازم شهربازی <span className="text-blue-400">بازه‌ای</span> اعلام می‌شود؟
                            </Heading>

                            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                                {[
                                    { Icon: DollarSign, t: 'نوسانات ارز', d: 'قیمت قطعات الکترونیکی وارداتی وابسته به نرخ ارز است و ممکن است هفتگی تغییر کند.' },
                                    { Icon: Layers, t: 'سفارشی‌سازی', d: 'رنگ، ابعاد، تعداد بازیکن و امکانات اختیاری مستقیماً روی قیمت تجهیزات شهربازی تأثیر دارد.' },
                                    { Icon: Package, t: 'تعداد سفارش', d: 'خرید عمده لوازم شهربازی شامل تخفیف ویژه ۱۰ تا ۲۰ درصدی می‌شود.' },
                                    { Icon: Truck, t: 'محل نصب', d: 'هزینه حمل و نصب تجهیزات بسته به شهر و شرایط دسترسی متفاوت است.' }
                                ].map((c, i) => (
                                    <div key={i} className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.04] hover:border-blue-500/15 transition-colors group">
                                        <div className="w-12 h-12 rounded-xl bg-blue-500/[0.08] flex items-center justify-center mb-4 group-hover:bg-blue-500/15 transition-colors">
                                            <c.Icon className="w-6 h-6 text-blue-400" />
                                        </div>
                                        <h3 className="font-bold text-white mb-2">{c.t}</h3>
                                        <p className="text-sm text-gray-500 leading-relaxed">{c.d}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* ═══════ MAIN PRICE LIST ═══════ */}
                    <section id="prices" className="py-24 scroll-mt-16">
                        <Divider />
                        <div className="pt-24">
                            <Heading center sub="قیمت لیزرتگ، ایرهاکی رباتیک، هند اسپید، اتاق فرار، سافت پلی، VR و سایر تجهیزات شهربازی مدرن">
                                <span className="text-transparent bg-clip-text bg-gradient-to-l from-blue-400 to-purple-400">
                                    لیست قیمت وسایل شهربازی سرپوشیده و تجهیزات شهربازی ۱۴۰۵
                                </span>
                            </Heading>

                            <p className="max-w-3xl mx-auto mb-8 text-slate-300 text-center">
                                این بازه‌ها برای برآورد اولیه‌اند. برای مقایسهٔ هزینهٔ نهایی، حمل، نصب، آماده‌سازی فضا و مدت ضمانت را در پیش‌فاکتور بررسی کنید.
                                {' '}<Link href="/products" className="text-sky-300 underline">مشاهدهٔ امکانات دستگاه‌ها</Link>
                                {' '}یا{' '}<Link href="/fa/contact" className="text-sky-300 underline">استعلام قیمت روز</Link>
                            </p>

                            {/* Category Filter */}
                            <div className="flex flex-wrap justify-center gap-2 mb-12">
                                {categories.map((cat) => (
                                    <button
                                        key={cat.id}
                                        onClick={() => setSelectedCategory(cat.id)}
                                        className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full font-medium text-sm transition-all ${selectedCategory === cat.id
                                            ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                                            : 'bg-white/[0.03] text-gray-400 hover:bg-white/[0.06] border border-white/[0.05]'
                                            }`}
                                    >
                                        <cat.icon className="w-4 h-4" />
                                        {cat.name}
                                    </button>
                                ))}
                            </div>

                            {/* Products Grid */}
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {filteredProducts.map((product, i) => (
                                    <article
                                        key={i}
                                        className={`relative rounded-2xl border overflow-hidden transition-colors ${product.popular
                                            ? 'bg-blue-500/[0.04] border-blue-500/15 hover:border-blue-500/25'
                                            : 'bg-white/[0.02] border-white/[0.04] hover:border-white/[0.09]'
                                            }`}
                                    >
                                        {/* Badge */}
                                        {product.badge && (
                                            <div className={`absolute -top-px right-4 px-3 py-1.5 rounded-b-lg text-[11px] font-bold ${product.badge === 'پرفروش' ? 'bg-blue-500 text-white'
                                                : product.badge === 'جدید' ? 'bg-green-500 text-white'
                                                    : 'bg-purple-500 text-white'
                                                }`}>
                                                {product.badge}
                                            </div>
                                        )}

                                        <div className="p-6">
                                            {/* Title */}
                                            <div className="mb-5">
                                                <h3 className="text-lg font-bold text-white mb-1">{product.name}</h3>
                                                <p className="text-sm text-gray-500">{product.subtitle}</p>
                                            </div>

                                            {/* Price */}
                                            <div className="mb-6 pb-5 border-b border-white/[0.04]">
                                                <div className="text-[11px] text-gray-500 mb-1.5 uppercase tracking-wider">بازه قیمت</div>
                                                <div className="flex items-baseline gap-2">
                                                    <span className="text-[1.75rem] font-[900] text-blue-400">{product.priceFrom}</span>
                                                    <span className="text-gray-600">تا</span>
                                                    <span className="text-xl font-bold text-gray-400">{product.priceTo}</span>
                                                    <span className="text-xs text-gray-600">
                                                        {product.unit === 'متر' ? 'میلیون/م²' : 'میلیون تومان'}
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Features */}
                                            <ul className="space-y-2 mb-6">
                                                {product.features.map((f, j) => (
                                                    <li key={j} className="flex items-center gap-2.5 text-sm text-gray-400">
                                                        <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                                                        {f}
                                                    </li>
                                                ))}
                                            </ul>

                                            <button
                                                onClick={() => setShowPhoneModal(true)}
                                                className={`block w-full py-3 rounded-xl font-bold text-sm text-center transition-colors ${product.popular
                                                    ? 'bg-blue-600 hover:bg-blue-500 text-white'
                                                    : 'bg-white/[0.04] hover:bg-white/[0.07] text-white border border-white/[0.06]'
                                                    }`}
                                            >
                                                استعلام قیمت دقیق
                                            </button>
                                        </div>
                                    </article>
                                ))}
                            </div>

                            {/* Alert Note */}
                            <div className="mt-8 p-5 rounded-2xl bg-amber-500/[0.04] border border-amber-500/10 flex items-start gap-3">
                                <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                                <p className="text-sm text-amber-200/80 leading-relaxed">
                                    <strong>توجه:</strong> قیمت‌های فوق تخمینی هستند و بسته به سفارشی‌سازی، نرخ ارز و زمان سفارش تغییر می‌کنند. برای <strong className="text-amber-200">قیمت نهایی و قطعی تجهیزات شهربازی</strong>، با واحد فروش فان‌تک تماس بگیرید.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* ═══════ STANDARD vs PREMIUM ═══════ */}
                    <section className="py-24">
                        <Divider />
                        <div className="pt-24">
                            <Heading center sub="تفاوت بین پکیج‌های استاندارد و پرمیوم تجهیزات شهربازی فان‌تک را بشناسید و هوشمندانه انتخاب کنید.">
                                <span className="text-gray-400">استاندارد</span> یا <span className="text-blue-400">پرمیوم</span>؟
                            </Heading>

                            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                                {/* Standard */}
                                <div className="p-7 sm:p-8 rounded-3xl bg-white/[0.02] border border-white/[0.05]">
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="w-12 h-12 rounded-xl bg-gray-500/10 flex items-center justify-center">
                                            <Package className="w-6 h-6 text-gray-400" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-[800] text-white">پکیج استاندارد</h3>
                                            <p className="text-sm text-gray-500">مناسب شروع کار و بودجه محدود</p>
                                        </div>
                                    </div>
                                    <ul className="space-y-3 mb-6">
                                        {['قطعات با کیفیت استاندارد صنعتی', 'گارانتی ۱۲ ماهه', 'رنگ‌بندی محدود (۵ رنگ)', 'آموزش پایه اپراتور', 'پشتیبانی تلفنی'].map((f, i) => (
                                            <li key={i} className="flex items-center gap-2.5 text-gray-400 text-[15px]">
                                                <CheckCircle className="w-4 h-4 text-gray-500 shrink-0" />{f}
                                            </li>
                                        ))}
                                    </ul>
                                    <div className="p-4 rounded-xl bg-white/[0.03] text-center text-sm">
                                        <span className="text-gray-500">مناسب: </span><span className="text-white">تست بازار، مساحت کوچک</span>
                                    </div>
                                </div>

                                {/* Premium */}
                                <div className="relative p-7 sm:p-8 rounded-3xl bg-blue-500/[0.04] border-2 border-blue-500/20">
                                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-blue-500 rounded-full text-sm font-bold text-white flex items-center gap-1.5">
                                        <Crown className="w-4 h-4" /> پیشنهاد ویژه
                                    </div>
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="w-12 h-12 rounded-xl bg-blue-500/15 flex items-center justify-center">
                                            <Gem className="w-6 h-6 text-blue-400" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-[800] text-white">پکیج پرمیوم</h3>
                                            <p className="text-sm text-blue-400">برای سرمایه‌گذاری حرفه‌ای</p>
                                        </div>
                                    </div>
                                    <ul className="space-y-3 mb-6">
                                        {['قطعات درجه‌یک با بالاترین کیفیت', 'گارانتی ۲۴ ماهه طلایی', 'سفارشی‌سازی کامل (رنگ، سایز، لوگو)', 'آموزش حضوری + ویدیویی جامع', 'پشتیبانی ۲۴/۷ اختصاصی', 'بروزرسانی نرم‌افزار مادام‌العمر'].map((f, i) => (
                                            <li key={i} className="flex items-center gap-2.5 text-[15px]">
                                                <CheckCircle className="w-4 h-4 text-blue-400 shrink-0" />{f}
                                            </li>
                                        ))}
                                    </ul>
                                    <div className="p-4 rounded-xl bg-blue-500/[0.07] text-center text-sm">
                                        <span className="text-gray-400">مناسب: </span><span className="text-blue-400">سرمایه‌گذاری بلندمدت، مراکز بزرگ</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* ═══════ TOTAL COST GUIDE ═══════ */}
                    <section className="py-24">
                        <Divider />
                        <div className="pt-24">
                            <Heading center sub="برآورد کلی هزینه راه اندازی شهربازی سرپوشیده بر اساس متراژ و سطح تجهیزات">
                                <span className="text-purple-400">هزینه راه اندازی شهربازی</span> چقدر می‌شود؟
                            </Heading>

                            <div className="grid sm:grid-cols-3 gap-5 max-w-4xl mx-auto mb-10">
                                {[
                                    { size: 'شهربازی کوچک', area: '۱۰۰ متر', price: '۲–۳', unit: 'میلیارد', c: 'text-blue-400', pop: false },
                                    { size: 'شهربازی متوسط', area: '۳۰۰ متر', price: '۵–۸', unit: 'میلیارد', c: 'text-blue-400', pop: true },
                                    { size: 'مجموعه بزرگ', area: '۵۰۰+ متر', price: '۱۰+', unit: 'میلیارد', c: 'text-purple-400', pop: false }
                                ].map((p, i) => (
                                    <div key={i} className={`p-6 rounded-2xl border text-center ${p.pop ? 'bg-blue-500/[0.04] border-blue-500/15' : 'bg-white/[0.02] border-white/[0.04]'}`}>
                                        <div className={`text-[2rem] font-[900] mb-1 ${p.c}`}>{p.price}</div>
                                        <div className="text-sm text-gray-500 mb-1">{p.unit} تومان</div>
                                        <div className="text-xs text-gray-600">{p.size} ({p.area})</div>
                                    </div>
                                ))}
                            </div>

                            <div className="text-center">
                                <button onClick={() => setShowPhoneModal(true)} className="inline-flex items-center gap-3 px-8 py-4 bg-purple-600 hover:bg-purple-500 rounded-2xl font-bold text-[15px] transition-colors shadow-lg shadow-purple-600/20">
                                    <Calculator className="w-5 h-5" />
                                    محاسبه دقیق برای فضای من
                                </button>
                            </div>
                        </div>
                    </section>

                    {/* ═══════ WARRANTY & QUALITY ═══════ */}
                    <section className="py-24">
                        <Divider />
                        <div className="pt-24">
                            <Heading sub="گارانتی فان‌تک فقط یک برگه کاغذ نیست. پشتیبانی واقعی با تکنسین‌های متخصص و قطعات یدکی تضمین‌شده.">
                                ارزش <span className="text-green-400">گارانتی واقعی</span> تجهیزات شهربازی
                            </Heading>

                            <div className="grid lg:grid-cols-2 gap-10 items-center">
                                {/* Image */}
                                <div className="relative h-[350px] sm:h-[420px] rounded-3xl overflow-hidden border border-white/[0.05]">
                                    <Image src="/price-list-quality.webp" alt="گارانتی و کیفیت تجهیزات شهربازی فان‌تک" fill className="object-cover" sizes="(max-width:1024px) 100vw, 50vw" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-transparent" />
                                    <div className="absolute bottom-5 right-5 left-5 p-5 bg-white/[0.06] backdrop-blur-md rounded-2xl border border-white/10">
                                        <p className="text-white/90 text-sm font-medium">«هر ساعت خرابی دستگاه = از‌دست‌رفتن میلیون‌ها درآمد. گارانتی واقعی یعنی تضمین درآمد شما.»</p>
                                    </div>
                                </div>

                                {/* Details */}
                                <div>
                                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/[0.08] text-green-400 text-sm font-bold mb-6 border border-green-500/15">
                                        <ShieldCheck className="w-4 h-4" /> تضمین کیفیت فان‌تک
                                    </div>

                                    <div className="grid sm:grid-cols-2 gap-4">
                                        {[
                                            { Icon: Clock, t: '۲۴ ماه گارانتی', d: 'تعویض رایگان قطعات معیوب در سراسر ایران' },
                                            { Icon: HeadphonesIcon, t: 'پشتیبانی ۱۰ ساله', d: 'تأمین تضمینی قطعات یدکی برای یک دهه' },
                                            { Icon: Truck, t: 'سرویس ۲۴ ساعته', d: 'اعزام تکنسین متخصص در کمتر از ۲۴ ساعت' },
                                            { Icon: RefreshCw, t: 'بروزرسانی رایگان', d: 'آپدیت نرم‌افزار مدیریت و بازی‌ها بدون هزینه' },
                                            { Icon: Factory, t: 'تولید مستقیم', d: 'قطعات اصلی از کارخانه فان‌تک — نه نمونه چینی' },
                                            { Icon: Award, t: 'تاییدیه استاندارد', d: 'تجهیزات دارای تاییدیه ایمنی و کیفیت ملی' }
                                        ].map((c, i) => (
                                            <div key={i} className="flex gap-3.5 p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:border-green-500/10 transition-colors">
                                                <div className="w-10 h-10 rounded-lg bg-green-500/[0.08] flex items-center justify-center shrink-0">
                                                    <c.Icon className="w-5 h-5 text-green-400" />
                                                </div>
                                                <div>
                                                    <h4 className="font-bold text-sm text-white">{c.t}</h4>
                                                    <p className="text-xs text-gray-500 leading-relaxed mt-0.5">{c.d}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* ═══════ WHY FUNTEC ═══════ */}
                    <section className="py-24">
                        <Divider />
                        <div className="pt-24">
                            <Heading center sub="چرا بیش از ۵۰ شهربازی در ایران و خاورمیانه، فان‌تک را برای خرید تجهیزات شهربازی انتخاب کرده‌اند؟">
                                چرا خرید لوازم شهربازی از فان‌تک؟
                            </Heading>

                            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                {[
                                    { Icon: Factory, t: 'قیمت کارخانه بدون واسطه', d: 'خرید تجهیزات شهربازی با قیمت کارخانه. ۲۰–۳۰٪ ارزان‌تر از بازار واسطه‌ها.' },
                                    { Icon: ShieldCheck, t: 'گارانتی بی‌قید‌و‌شرط', d: 'تمام لوازم شهربازی ما ۱۲ تا ۲۴ ماه گارانتی تعویض قطعات دارند.' },
                                    { Icon: Calculator, t: 'فروش اقساطی تا ۱۲ ماه', d: 'با پیش‌پرداخت ۳۰٪ تجهیزات را تحویل بگیرید و اقساطی بپردازید.' },
                                    { Icon: MapPin, t: 'نصب رایگان تهران و کرج', d: 'تیم متخصص نصب و راه‌اندازی. شهرستان‌ها فقط هزینه سفر.' },
                                    { Icon: Cpu, t: 'تکنولوژی روز دنیا', d: 'تجهیزات شهربازی جدید با آخرین فناوری‌های IR، VR و IoT.' },
                                    { Icon: Trophy, t: '۱۵+ سال تجربه', d: '۵۰+ شهربازی موفق. تجربه‌ای که ریسک سرمایه‌گذاری شما را صفر می‌کند.' },
                                    { Icon: HeartHandshake, t: 'مشاوره رایگان', d: 'از انتخاب ملک تا طرح توجیهی و چیدمان تجهیزات، کنار شما هستیم.' },
                                    { Icon: Sparkles, t: 'طراحی ۳بعدی رایگان', d: 'رندر ۳بعدی پلان چیدمان شهربازی سرپوشیده شما قبل از خرید.' },
                                    { Icon: Users, t: 'آموزش جامع پرسنل', d: 'آموزش رایگان اپراتور، مدیر مجموعه و تیم فروش بلیط.' }
                                ].map((c, i) => (
                                    <div key={i} className="p-6 rounded-2xl bg-white/[0.015] border border-white/[0.04] hover:border-blue-500/15 transition-colors group">
                                        <div className="w-10 h-10 rounded-xl bg-blue-500/[0.08] flex items-center justify-center mb-4 group-hover:bg-blue-500/15 transition-colors">
                                            <c.Icon className="w-5 h-5 text-blue-400" />
                                        </div>
                                        <h3 className="text-[15px] font-bold text-white mb-1.5">{c.t}</h3>
                                        <p className="text-gray-500 text-sm leading-relaxed">{c.d}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* ═══════ CTA BANNER ═══════ */}
                    <section className="py-10">
                        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460] border border-white/[0.05]">
                            <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle,rgba(255,255,255,.3) 1px,transparent 1px)', backgroundSize: '22px 22px' }} />
                            <div className="relative p-8 sm:p-12 lg:p-16 grid lg:grid-cols-2 gap-12 items-center">
                                <div>
                                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 text-blue-300 text-sm font-bold mb-6 border border-blue-500/15">
                                        <Flame className="w-4 h-4" /> پیشنهاد ویژه فروردین ۱۴۰۵
                                    </div>
                                    <h2 className="text-3xl sm:text-4xl font-[900] text-white mb-6 leading-snug">
                                        پیش‌فاکتور رسمی + کاتالوگ PDF
                                        <br />
                                        <span className="text-blue-400">ظرف ۲ ساعت دریافت کنید</span>
                                    </h2>
                                    <p className="text-[17px] text-gray-300 mb-8 leading-relaxed">
                                        لیست خرید خود را بگویید تا کارشناسان فان‌تک <strong className="text-white">پیش‌فاکتور رسمی</strong> با <strong className="text-white">قیمت نهایی تجهیزات شهربازی</strong> را برایتان ارسال کنند. شامل کاتالوگ جامع محصولات و طرح توجیهی رایگان.
                                    </p>
                                    <ul className="space-y-3 mb-10">
                                        {['قیمت مستقیم کارخانه (بدون واسطه)', 'امکان خرید اقساطی تا ۱۲ ماه', 'ارسال و نصب سراسری', 'تاییدیه استاندارد ملی', 'مشاوره رایگان سرمایه‌گذاری'].map((x, i) => (
                                            <li key={i} className="flex items-center gap-3 text-blue-100 text-sm">
                                                <CheckCircle className="w-4 h-4 text-blue-400 shrink-0" />{x}
                                            </li>
                                        ))}
                                    </ul>
                                    <div className="flex flex-col sm:flex-row gap-3">
                                        <button onClick={() => setShowPhoneModal(true)} className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-blue-900 rounded-2xl font-[800] text-lg hover:bg-blue-50 transition-colors">
                                            <Phone className="w-5 h-5" /> تماس با کارشناسان
                                        </button>
                                        <Link href={`/${locale}/catalogue`} className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-blue-500/20 hover:bg-blue-500/30 text-white rounded-2xl font-bold text-lg transition-colors border border-blue-500/20">
                                            <FileText className="w-5 h-5" /> کاتالوگ محصولات
                                        </Link>
                                    </div>
                                </div>
                                <div className="hidden lg:block space-y-4">
                                    {[
                                        { n: '۵۰+', l: 'محصول در لیست قیمت' },
                                        { n: '۲ ساعت', l: 'ارسال پیش‌فاکتور' },
                                        { n: '۳۰٪', l: 'پیش‌پرداخت اقساطی' },
                                        { n: '۱۰ سال', l: 'تضمین خدمات پس از فروش' }
                                    ].map((s, i) => (
                                        <div key={i} className="flex items-center gap-5 p-5 rounded-2xl bg-white/[0.04] border border-white/[0.05]">
                                            <div className="text-[1.5rem] font-[900] text-blue-400 w-24 text-center shrink-0">{s.n}</div>
                                            <div className="text-white font-medium text-[15px]">{s.l}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* ═══════ FAQ ═══════ */}
                    <section className="py-24">
                        <Divider />
                        <div className="pt-24">
                            <Heading center sub="پاسخ سوالات رایج درباره قیمت تجهیزات شهربازی، نحوه خرید، گارانتی و خدمات پس از فروش">
                                سوالات متداول درباره قیمت لوازم شهربازی
                            </Heading>

                            <div className="space-y-3 max-w-3xl mx-auto">
                                {faqData.map((f, i) => (
                                    <div key={i} className="rounded-2xl bg-[#111318] border border-white/[0.04] overflow-hidden">
                                        <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between p-5 sm:p-6 text-right hover:bg-white/[0.015] transition-colors">
                                            <span className="font-bold text-[15px] text-white leading-relaxed pl-4">{f.question}</span>
                                            <ChevronDown className={`w-5 h-5 text-gray-500 shrink-0 transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`} />
                                        </button>
                                        <div className={`overflow-hidden transition-all duration-300 ${openFaq === i ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'}`}>
                                            <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-gray-400 text-sm leading-relaxed border-t border-white/[0.04] pt-4">
                                                {f.answer}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* ═══════ SEO CONTENT ═══════ */}
                    <section className="py-24">
                        <Divider />
                        <div className="pt-24">
                            <Heading>
                                راهنمای جامع قیمت و خرید تجهیزات شهربازی
                            </Heading>

                            <article className="space-y-7 text-gray-300 text-[16px] leading-[2.1] text-justify">
                                <p>
                                    اگر به دنبال <strong className="text-white">لیست قیمت تجهیزات شهربازی</strong> هستید، این صفحه جامع‌ترین مرجع <strong className="text-white">قیمت لوازم شهربازی</strong> و <strong className="text-white">قیمت تجهیزات شهربازی</strong> در سال ۱۴۰۵ است. فان‌تک به عنوان <strong className="text-white">تولید کننده تجهیزات شهربازی</strong>، تمام محصولات را مستقیماً از کارخانه و بدون واسطه عرضه می‌کند. <strong className="text-white">خرید تجهیزات شهربازی با قیمت کارخانه</strong> به این معناست که شما ۲۰ تا ۳۰ درصد نسبت به بازار واسطه‌ها صرفه‌جویی خواهید کرد.
                                </p>

                                <h3 className="text-2xl font-[800] text-white !mt-12">قیمت لیزرتگ و بازی‌های گروهی شهربازی</h3>
                                <p>
                                    <strong className="text-white">قیمت دستگاه بازی گروهی</strong> لیزرتگ بسته به تعداد بازیکن، نوع جلیقه و سیستم نرم‌افزاری متفاوت است. <strong className="text-white">خرید دستگاه بازی گروهی</strong> از فان‌تک شامل مشاوره طراحی آرنا، نصب رایگان و آموزش اپراتور می‌شود. <strong className="text-white">بازی‌های گروهی شهربازی</strong> و <strong className="text-white">بازی‌های تیمی شهربازی</strong> مانند لیزرتگ بالاترین نرخ بازگشت سرمایه (ROI) را در صنعت تفریحات دارند. <strong className="text-white">تولید کننده بازی‌های گروهی شهربازی</strong> فان‌تک، <strong className="text-white">بهترین تولید کننده لیزرتگ در ایران</strong> است.
                                </p>

                                <h3 className="text-2xl font-[800] text-white !mt-12">قیمت تجهیزات شهربازی سرپوشیده</h3>
                                <p>
                                    <strong className="text-white">تجهیزات شهربازی سرپوشیده</strong> شامل طیف گسترده‌ای از <strong className="text-white">لوازم شهربازی</strong> می‌شود: از <strong className="text-white">دستگاه‌های گروهی شهربازی</strong> تا تجهیزات آرکید، سافت‌پلی و VR. <strong className="text-white">قیمت لوازم شهربازی</strong> بسته به نوع تکنولوژی (الکترونیکی یا مکانیکی)، کیفیت ساخت و ظرفیت پذیرش متفاوت است. <strong className="text-white">خرید لوازم شهربازی</strong> از تولیدکننده مستقیم، بهترین راه کاهش <strong className="text-white">هزینه راه اندازی شهربازی</strong> است.
                                </p>

                                <h3 className="text-2xl font-[800] text-white !mt-12">تجهیزات شهربازی مدرن و جدید ۱۴۰۵</h3>
                                <p>
                                    <strong className="text-white">تجهیزات شهربازی مدرن</strong> و <strong className="text-white">تجهیزات شهربازی جدید</strong> سال ۱۴۰۵ شامل نسل‌های پیشرفته لیزرتگ با تکنولوژی IR، واقعیت مجازی با ردیاب حرکت بدن، ایرهاکی رباتیک و <strong className="text-white">تفریحات تیمی شهربازی</strong> تعاملی هستند. <strong className="text-white">فروش تجهیزات شهربازی</strong> فان‌تک شامل جدیدترین محصولات با <strong className="text-white">تجهیزات بازی گروهی</strong> بومی‌سازی‌شده است.
                                </p>

                                <h3 className="text-2xl font-[800] text-white !mt-12">هزینه و سرمایه لازم برای راه اندازی شهربازی</h3>
                                <p>
                                    <strong className="text-white">هزینه راه اندازی شهربازی</strong> و <strong className="text-white">سرمایه لازم برای راه اندازی شهربازی</strong> به عوامل مختلفی بستگی دارد: متراژ، لوکیشن، سطح تجهیزات و هزینه دکوراسیون. برای <strong className="text-white">راه اندازی شهربازی سرپوشیده</strong> ۱۰۰ متری حداقل ۲ میلیارد و برای مجموعه ۳۰۰ متری ۵ تا ۸ میلیارد تومان بودجه نیاز دارید. <strong className="text-white">وسایل شهربازی برای سرمایه‌گذاری</strong> باید با دید سودآوری انتخاب شوند نه صرفاً بر اساس قیمت. <strong className="text-white">تجهیزات سودآور شهربازی</strong> مانند لیزرتگ بازگشت سرمایه ۶ تا ۸ ماهه دارند.
                                </p>

                                <h3 className="text-2xl font-[800] text-white !mt-12">هزینه راه اندازی لیزرتگ</h3>
                                <p>
                                    <strong className="text-white">هزینه راه اندازی لیزرتگ در شهربازی</strong> بسته به تعداد بازیکن و سایز آرنا از ۸۰۰ میلیون تا ۳.۵ میلیارد تومان متغیر است. <strong className="text-white">دستگاه بازی گروهی برای شهربازی</strong> لیزرتگ با درآمد ساعتی ۳ تا ۵ میلیون تومان، <strong className="text-white">بهترین بازی گروهی برای شهربازی</strong> از نظر سودآوری محسوب می‌شود.
                                </p>
                            </article>
                        </div>
                    </section>

                    {/* ═══════ FINAL CTA ═══════ */}
                    <section className="py-10 pb-28">
                        <div className="relative rounded-3xl overflow-hidden">
                            <div className="absolute inset-0">
                                <Image src="/price-list-hero.webp" alt="دریافت لیست قیمت تجهیزات شهربازی ۱۴۰۵ - فان‌تک" fill className="object-cover opacity-15" sizes="100vw" />
                                <div className="absolute inset-0 bg-gradient-to-br from-blue-700/[0.92] via-purple-700/[0.92] to-blue-900/[0.92]" />
                            </div>
                            <div className="relative p-8 sm:p-12 lg:p-16 text-center">
                                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-white/15 flex items-center justify-center">
                                    <Briefcase className="w-8 h-8 text-white" />
                                </div>
                                <h2 className="text-3xl sm:text-4xl md:text-5xl font-[900] mb-5 text-white leading-snug">
                                    آماده خرید تجهیزات شهربازی هستید؟
                                </h2>
                                <p className="text-lg text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed">
                                    <strong className="text-white">قیمت تجهیزات شهربازی</strong> مستقیم از کارخانه + پیش‌فاکتور رسمی + مشاوره رایگان. همین الان تماس بگیرید.
                                </p>
                                <div className="flex flex-wrap justify-center gap-2.5 mb-10">
                                    {['قیمت کارخانه', 'خرید اقساطی', 'گارانتی ۲۴ ماه', 'نصب رایگان', 'ارسال سراسری', 'مشاوره رایگان'].map((t, i) => (
                                        <div key={i} className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 text-sm text-white">
                                            <CheckCircle className="w-3.5 h-3.5 text-blue-300 shrink-0" />{t}
                                        </div>
                                    ))}
                                </div>
                                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                    <button onClick={() => setShowPhoneModal(true)} className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-blue-700 rounded-2xl font-[800] text-lg shadow-xl hover:bg-blue-50 transition-colors">
                                        <Phone className="w-5 h-5" /> تماس با کارشناسان فروش
                                    </button>
                                    <Link href={`/${locale}/products/لیزر-تگ`} className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white/10 hover:bg-white/20 rounded-2xl font-bold text-lg transition-colors text-white border border-white/20">
                                        <Target className="w-5 h-5" /> مشاهده محصولات لیزرتگ
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </section>

                </main>

                {/* ── Sticky Mobile CTA ── */}
                <div className={`fixed bottom-0 left-0 right-0 z-50 p-3.5 bg-[#09090b]/95 backdrop-blur-md border-t border-white/[0.06] transition-transform duration-300 lg:hidden ${showMobileCTA ? 'translate-y-0' : 'translate-y-full'}`}>
                    <div className="flex gap-3">
                        <button onClick={() => setShowPhoneModal(true)} className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold text-sm transition-colors">
                            <Phone className="w-4 h-4" /> تماس
                        </button>
                        <a href="https://wa.me/989194609590" target="_blank" rel="noopener noreferrer" className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 bg-green-600 hover:bg-green-500 rounded-xl font-bold text-sm transition-colors">
                            <MessageCircle className="w-4 h-4" /> واتساپ
                        </a>
                    </div>
                </div>
                <div className="h-20 lg:hidden" />
            </div>

            {/* ── Phone Modal ── */}
            <AnimatePresence>
                {isMounted && showPhoneModal && (
                    <PhoneModal
                        onClose={() => setShowPhoneModal(false)}
                        locale={locale}
                        themeColor="#3b82f6"
                    />
                )}
            </AnimatePresence>
            <style jsx global>{`
                body {
                    margin: 0;
                    background-color: #09090b;
                    color: #ffffff;
                    direction: rtl;
                }
            `}</style>
        </>
    );
};

export default PriceList1405;
