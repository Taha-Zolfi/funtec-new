'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import Image from 'next/image';
import { getUrl } from '@/lib/utils';
import Link from 'next/link';
import { AnimatePresence } from 'framer-motion';
import {
    TrendingUp,
    BarChart3,
    PieChart,
    Target,
    Briefcase,
    Users,
    Calculator,
    CheckCircle,
    XCircle,
    Phone,
    Lightbulb,
    Shield,
    Clock,
    Award,
    Zap,
    Coins,
    Gem,
    Rocket,
    BrainCircuit,
    ChevronDown,
    ChevronLeft,
    Wallet,
    Building2,
    MapPin,
    Star,
    Wrench,
    HeartHandshake,
    ShieldCheck,
    CircleDollarSign,
    Factory,
    Package,
    Sparkles,
    BadgeCheck,
    Layers,
    Eye,
    ThumbsUp,
    MessageCircle,
    Globe,
    Cpu,
    Crown,
    Flame,
    Trophy
} from 'lucide-react';
import PhoneModal from '@/app/components/PhoneModal/PhoneModal';

/* ───────────────────────────────────────────────
   UTILITY: Animated counter on scroll‑into‑view
   ─────────────────────────────────────────────── */
const AnimatedCounter = ({ end, suffix = '' }) => {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const triggered = useRef(false);

    useEffect(() => {
        const obs = new IntersectionObserver(
            ([e]) => {
                if (e.isIntersecting && !triggered.current) {
                    triggered.current = true;
                    let start = null;
                    const step = (ts) => {
                        if (!start) start = ts;
                        const p = Math.min((ts - start) / 1800, 1);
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

/* ───────────────────────────────────────────────
   UTILITY: Section heading
   ─────────────────────────────────────────────── */
const Heading = ({ children, sub, center }) => (
    <div className={`mb-14 ${center ? 'text-center' : ''}`}>
        <h2 className={`text-3xl md:text-4xl lg:text-[2.7rem] font-[900] text-white leading-snug tracking-tight ${!center ? 'border-r-[5px] border-emerald-500 pr-5' : ''}`}>
            {children}
        </h2>
        {sub && <p className={`mt-5 text-[17px] text-gray-400 leading-relaxed max-w-3xl ${center ? 'mx-auto' : ''}`}>{sub}</p>}
    </div>
);

/* ───────────────────────────────────────────────
   UTILITY: Divider
   ─────────────────────────────────────────────── */
const Divider = () => <div className="border-t border-white/[0.04]" />;

/* ═══════════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════════ */
const AmusementInvestment = ({ locale }) => {
    const { t: tProducts } = useTranslation('products');
    const [mounted, setMounted] = useState(false);
    const [modal, setModal] = useState(false);
    const [faq, setFaq] = useState(null);

    useEffect(() => setMounted(true), []);

    /* ── FAQ Data ── */
    const faqs = [
        { q: 'سودآورترین تجهیزات شهربازی در سال ۱۴۰۵ کدام‌اند؟', a: 'بر اساس تحلیل بازار، لیزرتگ و بازی‌های گروهی شهربازی بالاترین حاشیه سود (تا ۸۵٪) را دارند. این دستگاه‌های گروهی شهربازی هیچ مواد مصرفی ندارند و برای بزرگسالان و نوجوانان بسیار جذاب‌اند — بهترین بازی گروهی برای شهربازی.' },
        { q: 'حداقل هزینه راه اندازی شهربازی سرپوشیده چقدر است؟', a: 'هزینه راه اندازی شهربازی سرپوشیده به متراژ و سطح کیفی بستگی دارد. برای مجموعه ۲۰۰ متری استاندارد، سرمایه لازم برای راه اندازی شهربازی حدود ۲ تا ۳ میلیارد تومان است. با تمرکز روی لیزرتگ می‌توان با ۱.۵ میلیارد شروع کرد.' },
        { q: 'زمان بازگشت سرمایه (ROI) چقدر است؟', a: 'با مکان‌یابی صحیح و خرید تجهیزات شهربازی مدرن، بازگشت سرمایه بین ۸ تا ۱۴ ماه خواهد بود. تجهیزات سودآور شهربازی مثل لیزرتگ می‌تواند این بازه را به ۶ ماه برساند.' },
        { q: 'آیا خرید تجهیزات شهربازی با قیمت کارخانه ممکن است؟', a: 'بله. فان‌تک به عنوان تولید کننده تجهیزات شهربازی و تولید کننده بازی‌های گروهی شهربازی، بدون واسطه و با قیمت کارخانه عرضه می‌کند — ۲۰ تا ۳۰٪ ارزان‌تر از بازار.' },
        { q: 'بهترین تولید کننده لیزرتگ در ایران کیست؟', a: 'فان‌تک با ۱۵+ سال تجربه، بهترین تولید کننده لیزرتگ در ایران است. هزینه راه اندازی لیزرتگ در شهربازی شامل گارانتی، آموزش اپراتور و طراحی رایگان آرنا می‌شود.' },
        { q: 'چه وسایلی برای سرمایه‌گذاری پیشنهاد می‌شود؟', a: 'وسایل شهربازی برای سرمایه‌گذاری باید استهلاک پایین، جذابیت بالا و درآمد گروهی داشته باشند. دستگاه بازی گروهی مانند لیزرتگ، VR مالتی‌پلیر و تفریحات تیمی شهربازی بهترین‌ها هستند.' },
        { q: 'آیا ملک شخصی لازم است؟', a: 'خیر. بیشتر شهربازی‌های موفق در مال‌ها و پاساژهای پرتردد با قرارداد اجاره ۳-۵ ساله فعالیت می‌کنند.' },
        { q: 'تفاوت تجهیزات شهربازی جدید با قدیمی چیست؟', a: 'تجهیزات شهربازی جدید (الکترونیکی) مثل لیزرتگ و VR استهلاک بسیار پایین (<۵٪)، نیاز تعمیراتی حداقلی و جذابیت بالاتری دارند. تجهیزات مکانیکی قدیمی هزینه نگهداری کمرشکنی دارند.' }
    ];

    /* ── JSON‑LD Schemas ── */
    const schemas = [
        {
            '@context': 'https://schema.org', '@type': 'FAQPage',
            mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
        },
        {
            '@context': 'https://schema.org', '@type': 'Article',
            headline: 'خرید و فروش تجهیزات شهربازی | قیمت لوازم شهربازی | راه اندازی شهربازی ۱۴۰۵',
            image: 'https://funtec.ir/amusement-investment-cover.jpg',
            author: { '@type': 'Organization', name: 'فان تک' },
            publisher: { '@type': 'Organization', name: 'فان تک', logo: { '@type': 'ImageObject', url: 'https://funtec.ir/logo.png' } },
            datePublished: '2024-03-20', dateModified: new Date().toISOString().split('T')[0],
            description: 'راهنمای جامع خرید تجهیزات شهربازی، قیمت لوازم شهربازی، راه اندازی شهربازی سرپوشیده، بازی‌های گروهی و تیمی شهربازی و بررسی هزینه سرمایه‌گذاری.',
            keywords: 'تجهیزات شهربازی, لوازم شهربازی, خرید تجهیزات شهربازی, قیمت تجهیزات شهربازی, بازی گروهی شهربازی, راه اندازی شهربازی, لیزرتگ, تولید کننده تجهیزات شهربازی'
        },
        {
            '@context': 'https://schema.org', '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'خانه', item: 'https://funtec.ir' },
                { '@type': 'ListItem', position: 2, name: 'مقالات', item: 'https://funtec.ir/blog' },
                { '@type': 'ListItem', position: 3, name: 'سرمایه‌گذاری در شهربازی', item: 'https://funtec.ir/fa/news/درآمد-شهربازی-سرمایه-گذاری' }
            ]
        },
        {
            '@context': 'https://schema.org', '@type': 'Organization',
            name: 'فان تک', url: 'https://funtec.ir', logo: 'https://funtec.ir/logo.png',
            description: 'تولید کننده تجهیزات شهربازی و بازی‌های گروهی | فروش لوازم شهربازی سرپوشیده با قیمت کارخانه',
            contactPoint: { '@type': 'ContactPoint', telephone: '+98-919-177-1727', contactType: 'sales' }
        },
        {
            '@context': 'https://schema.org', '@type': 'Product',
            name: 'تجهیزات شهربازی فان‌تک',
            brand: { '@type': 'Brand', name: 'فان تک' },
            description: 'تولید و فروش تجهیزات شهربازی سرپوشیده و مدرن شامل لیزرتگ، VR، سافت‌پلی و بازی‌های گروهی با قیمت کارخانه',
            offers: { '@type': 'AggregateOffer', priceCurrency: 'IRR', lowPrice: '15000000000', highPrice: '60000000000', offerCount: '3' }
        }
    ];

    return (
        <div dir="rtl" className="min-h-screen bg-[#09090b] text-gray-200 selection:bg-emerald-500/25 selection:text-emerald-200">
            {/* ── Schemas ── */}
            {schemas.map((s, i) => (
                <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
            ))}

            {/* ═══════════════════════════════════════════
                HERO
               ═══════════════════════════════════════════ */}
            <header className="relative min-h-screen flex items-center overflow-hidden">
                {/* BG */}
                <div className="absolute inset-0">
                    <div className="absolute inset-0 bg-gradient-to-b from-[#09090b] via-[#0c1016] to-[#09090b]" />
                    <div className="absolute -top-60 -right-60 w-[700px] h-[700px] rounded-full bg-emerald-600/[0.06] blur-[180px]" />
                    <div className="absolute -bottom-60 -left-60 w-[600px] h-[600px] rounded-full bg-cyan-600/[0.05] blur-[160px]" />
                    <div className="absolute inset-0 opacity-[0.025]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.08) 1px,transparent 1px)', backgroundSize: '64px 64px' }} />
                </div>

                <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-40">
                    {/* Breadcrumb */}
                    <nav aria-label="Breadcrumb" className="mb-10">
                        <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-gray-500">
                            <li><Link href={`/${locale}`} className="hover:text-emerald-400 transition-colors">خانه</Link></li>
                            <li><ChevronLeft className="w-3 h-3" /></li>
                            <li><Link href={getUrl(locale, '/blog')} className="hover:text-emerald-400 transition-colors">مقالات</Link></li>
                            <li><ChevronLeft className="w-3 h-3" /></li>
                            <li className="text-emerald-400 font-medium">سرمایه‌گذاری در شهربازی</li>
                        </ol>
                    </nav>

                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/[0.08] border border-emerald-500/15 mb-10">
                        <Flame className="w-4 h-4 text-emerald-400" />
                        <span className="text-emerald-400 text-sm font-bold">تحلیل اقتصادی بازار تفریحات ایران ـ ۱۴۰۵</span>
                    </div>

                    {/* H1 */}
                    <h1 className="text-[2.5rem] sm:text-5xl md:text-6xl lg:text-7xl font-[900] text-white leading-[1.12] mb-8">
                        تولید کننده تجهیزات شهربازی
                        <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-l from-emerald-400 via-teal-400 to-cyan-400">
                            فروش مستقیم از کارخانه
                        </span>
                    </h1>

                    <p className="max-w-3xl text-lg sm:text-xl text-gray-400 leading-relaxed mb-14">
                        راهنمای جامع <strong className="text-white">خرید تجهیزات شهربازی</strong> با <strong className="text-white">قیمت کارخانه</strong>، محاسبه <strong className="text-white">هزینه راه اندازی شهربازی سرپوشیده</strong>، معرفی سودآورترین <strong className="text-white">بازی‌های گروهی شهربازی</strong> و <strong className="text-white">تجهیزات شهربازی مدرن</strong> برای سرمایه‌گذاری هوشمند.
                    </p>

                    {/* CTAs */}
                    <div className="flex flex-col sm:flex-row gap-4 mb-24">
                        <button onClick={() => setModal(true)} className="px-8 py-[18px] bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl font-bold flex items-center justify-center gap-3 transition-colors shadow-lg shadow-emerald-600/20 text-[15px]">
                            <Phone className="w-5 h-5" />
                            مشاوره رایگان + استعلام قیمت
                        </button>
                        <Link href="#equipment" className="px-8 py-[18px] bg-white/[0.04] hover:bg-white/[0.07] text-white border border-white/10 rounded-2xl font-bold flex items-center justify-center gap-3 transition-colors text-[15px]">
                            <Package className="w-5 h-5 text-gray-400" />
                            مشاهده تجهیزات و قیمت‌ها
                        </Link>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
                        {[
                            { label: 'بازگشت سرمایه', val: 10, suf: ' ماه', Icon: Clock, c: 'text-emerald-400' },
                            { label: 'حاشیه سود خالص', val: 65, suf: '٪', Icon: PieChart, c: 'text-blue-400' },
                            { label: 'رشد سالانه بازار', val: 28, suf: '٪', Icon: TrendingUp, c: 'text-purple-400' },
                            { label: 'رضایت سرمایه‌گذاران', val: 94, suf: '٪', Icon: Star, c: 'text-amber-400' }
                        ].map((s, i) => (
                            <div key={i} className="p-5 sm:p-6 rounded-2xl bg-white/[0.025] border border-white/[0.05] hover:border-white/[0.09] transition-colors">
                                <s.Icon className={`w-6 h-6 mb-3 ${s.c}`} />
                                <div className="text-[1.7rem] font-[900] text-white mb-0.5"><AnimatedCounter end={s.val} suffix={s.suf} /></div>
                                <div className="text-xs text-gray-500 tracking-wide">{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </header>

            <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* ═══════ 1. WHY INVEST ═══════ */}
                <section className="py-24">
                    <Divider />
                    <div className="pt-24">
                        <Heading sub="در اقتصاد تورمی ایران، صنعت تفریحات یکی از معدود بازارهای مقاوم در برابر رکود (Recession‑Proof) است.">
                            چرا سرمایه‌گذاری در تجهیزات شهربازی؟
                        </Heading>

                        <div className="space-y-6 text-gray-300 text-[17px] leading-[2] text-justify">
                            <p>
                                بازار طلا و ارز صرفاً ارزش پول را حفظ می‌کنند (سود غیرعملیاتی) و بازار مسکن دچار رکود معاملاتی شده. اما <strong className="text-white">فروش تجهیزات شهربازی</strong> و سرمایه‌گذاری در مراکز تفریحی، همزمان «امنیت سرمایه» و «جریان سود عملیاتی بالا» را تضمین می‌کند. مراکز تفریحی مجهز به <strong className="text-white">تجهیزات شهربازی مدرن</strong> و <strong className="text-white">تجهیزات شهربازی جدید</strong>، جریان نقدینگی روزانه و بدون واسطه دارند.
                            </p>

                            {/* Insight box */}
                            <div className="bg-[#111318] p-7 sm:p-8 rounded-2xl border border-white/[0.05] my-10">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-2xl bg-amber-500/10 flex items-center justify-center shrink-0 mt-1">
                                        <Lightbulb className="w-6 h-6 text-amber-400" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-[800] text-white mb-3">اثر رژ لب (Lipstick Effect)</h3>
                                        <p className="text-gray-400 leading-relaxed text-[15px]">
                                            در دوران رکود، مصرف‌کنندگان خریدهای بزرگ را حذف می‌کنند اما هزینه <strong className="text-white">«شادی‌های کوچک و در دسترس»</strong> مثل تفریح در شهربازی را نگه می‌دارند. به همین دلیل <strong className="text-white">خرید لوازم شهربازی</strong> و راه‌اندازی مراکز تفریحی یک سرمایه‌گذاری ضد‌رکود محسوب می‌شود.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <p>
                                برخلاف صنایع تولیدی که درگیر چک‌های مدت‌دار و مطالبات معوق‌اند، درآمد شهربازی <strong className="text-white">نقد و آنی</strong> است. همچنین <strong className="text-white">قیمت تجهیزات شهربازی</strong> همگام با تورم رشد می‌کند و ارزش دارایی‌های شما محفوظ می‌ماند. <strong className="text-white">قیمت لوازم شهربازی</strong> امروز، نسبت به سال آینده بسیار مناسب‌تر است.
                            </p>
                        </div>

                        {/* Benefits Grid */}
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-14">
                            {[
                                { Icon: CircleDollarSign, t: 'جریان نقدی روزانه', d: 'درآمد لحظه‌ای بدون فاکتور و مطالبات معوق — نقد‌ترین بیزینس ممکن' },
                                { Icon: Shield, t: 'مقاوم در برابر تورم', d: 'قیمت لوازم شهربازی و بلیط همگام با تورم رشد می‌کند' },
                                { Icon: Users, t: 'بازار هدف گسترده', d: 'کودکان، نوجوانان، خانواده‌ها و سازمان‌ها همه مشتری شما هستند' },
                                { Icon: TrendingUp, t: 'رشد ۲۸٪ سالانه صنعت', d: 'بازار تفریحات ایران در اوج رشد انفجاری قرار دارد' },
                                { Icon: Zap, t: 'بازگشت سریع سرمایه', d: 'با تجهیزات شهربازی جدید، ROI زیر ۱۲ ماه واقعی است' },
                                { Icon: HeartHandshake, t: 'نیاز اجتماعی پایدار', d: 'تفریح نیاز اساسی خانواده‌هاست، نه کالای لوکس' }
                            ].map((c, i) => (
                                <div key={i} className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.04] hover:border-emerald-500/15 transition-colors group">
                                    <c.Icon className="w-7 h-7 text-emerald-400 mb-4 group-hover:scale-110 transition-transform" />
                                    <h3 className="text-[17px] font-bold text-white mb-2">{c.t}</h3>
                                    <p className="text-gray-500 text-sm leading-relaxed">{c.d}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── Image: Modern Park ── */}
                <div className="relative w-full h-[400px] sm:h-[500px] rounded-3xl overflow-hidden mb-24">
                    <Image
                        src="/modern-park-guide.webp"
                        alt="سرمایه گذاری در شهربازی مدرن و سودآور"
                        fill
                        className="object-cover hover:scale-105 transition-transform duration-700"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 100vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-transparent" />
                </div>

                {/* ═══════ 2. EQUIPMENT CATEGORIES ═══════ */}
                <section id="equipment" className="py-24">
                    <Divider />
                    <div className="pt-24">
                        <Heading center sub="معرفی تجهیزات بازی گروهی و دستگاه‌های سودآور شهربازی با بالاترین نرخ بازگشت سرمایه">
                            تجهیزات شهربازی سرپوشیده و مدرن
                        </Heading>

                        <div className="grid md:grid-cols-2 gap-5 lg:gap-6">
                            {[
                                {
                                    t: 'لیزرتگ (نبرد کهکشانی)', sub: 'بهترین دستگاه بازی گروهی برای شهربازی', badge: 'پرسودترین', Icon: Target, g: 'from-emerald-600 to-teal-600',
                                    d: 'محبوب‌ترین تفریح تیمی شهربازی. مناسب تولد، تیم‌بیلدینگ سازمانی و جمع خانوادگی. فان‌تک بهترین تولید کننده لیزرتگ در ایران است.',
                                    pros: ['درآمد ساعتی: ۳–۵ میلیون تومان', 'هزینه مصرفی: صفر مطلق', 'استهلاک: بسیار پایین', 'ظرفیت ۱۰–۳۰ نفر همزمان']
                                },
                                {
                                    t: 'واقعیت مجازی (VR)', sub: 'تجهیزات شهربازی جدید و تکنولوژیک', badge: 'پرطرفدار', Icon: BrainCircuit, g: 'from-blue-600 to-indigo-600',
                                    d: 'جدیدترین تجهیزات شهربازی مدرن. جذب نسل Z و گیمرها. بازی قابل بروزرسانی بدون تغییر سخت‌افزار. فضای مورد نیاز حداقلی.',
                                    pros: ['درآمد هر ایستگاه: روزانه ۲ میلیون', 'فضای مورد نیاز: فقط ۴ مترمربع', 'جذابیت بصری فوق‌العاده', 'مناسب همه رده‌های سنی']
                                },
                                {
                                    t: 'سافت پلی (Soft Play)', sub: 'لوازم شهربازی ویژه کودکان', badge: 'ضروری', Icon: Rocket, g: 'from-orange-500 to-rose-500',
                                    d: 'ایمن‌ترین بخش شهربازی سرپوشیده برای سنین ۳ تا ۱۰ سال. درآمد پایدار با بلیط ساعتی و مکمل عالی سایر بخش‌ها.',
                                    pros: ['ظرفیت پذیرش بالا', 'نیاز به اپراتور کم', 'محبوبیت همیشگی', 'ایمنی تضمین‌شده']
                                },
                                {
                                    t: 'بازی‌های تیکتی (Redemption)', sub: 'دستگاه‌های گروهی و رقابتی شهربازی', badge: 'مکمل', Icon: Coins, g: 'from-purple-600 to-pink-600',
                                    d: 'ماشین‌های مهارتی و شانسی که با اهدای جایزه حس رقابت ایجاد می‌کنند. نرخ شارژ مجدد کارت و بازگشت مشتری را افزایش می‌دهند.',
                                    pros: ['نرخ بازگشت مشتری فوق‌العاده', 'مکمل درآمدی عالی', 'انگیزه شارژ کارت', 'تنوع بالای بازی']
                                }
                            ].map((c, i) => (
                                <article key={i} className="group rounded-3xl bg-[#111318] border border-white/[0.04] hover:border-white/[0.09] overflow-hidden transition-colors">
                                    <div className={`h-1 bg-gradient-to-r ${c.g}`} />
                                    <div className="p-7 sm:p-8">
                                        <div className="flex items-start justify-between mb-6">
                                            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${c.g} flex items-center justify-center shadow-lg`}>
                                                <c.Icon className="w-7 h-7 text-white" />
                                            </div>
                                            <span className={`px-3 py-1 rounded-full text-[11px] font-bold bg-gradient-to-r ${c.g} text-white`}>{c.badge}</span>
                                        </div>
                                        <h3 className="text-[22px] font-[800] text-white mb-1">{c.t}</h3>
                                        <p className="text-sm text-gray-500 mb-4">{c.sub}</p>
                                        <p className="text-gray-400 text-[15px] leading-relaxed mb-6">{c.d}</p>
                                        <ul className="space-y-2.5">
                                            {c.pros.map((p, j) => (
                                                <li key={j} className="flex items-center gap-3 text-sm text-gray-300">
                                                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />{p}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </article>
                            ))}
                        </div>

                        {/* Other Equipment */}
                        <div className="mt-10 p-7 rounded-2xl bg-white/[0.015] border border-white/[0.04]">
                            <h3 className="text-lg font-bold text-white mb-5 flex items-center gap-3">
                                <Layers className="w-5 h-5 text-emerald-400" />
                                سایر لوازم شهربازی قابل عرضه توسط فان‌تک
                            </h3>
                            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                                {['ایرهاکی حرفه‌ای', 'فوتبال دستی استاندارد', 'بولینگ مینیاتوری', 'سکه‌اندازهای مدرن', 'شبیه‌ساز رانندگی', 'بسکتبال الکترونیکی', 'دستگاه پنجه طلایی', 'سیستم کارت‌خوان هوشمند', 'تجهیزات کافه و بوفه', 'دکوراسیون تم‌دار', 'نورپردازی حرفه‌ای', 'سیستم صوتی ۳۶۰°'].map((x, i) => (
                                    <div key={i} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.025] border border-white/[0.04] text-sm text-gray-300">
                                        <BadgeCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />{x}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* ═══════ 3. GROUP GAMES ═══════ */}
                <section className="py-24">
                    <Divider />
                    <div className="pt-24">
                        <Heading sub="بازی‌های گروهی و تیمی شهربازی بالاترین درآمد سرانه و بیشترین نرخ بازگشت مشتری را دارند.">
                            بازی‌های گروهی شهربازی: قلب تپنده سودآوری
                        </Heading>

                        <div className="space-y-6 text-gray-300 text-[17px] leading-[2] text-justify">
                            <p>
                                <strong className="text-white">بازی‌های تیمی شهربازی</strong> نسل جدید صنعت تفریحات هستند. برخلاف دستگاه‌های تک‌نفره، <strong className="text-white">دستگاه‌های گروهی شهربازی</strong> تجربه‌ای اجتماعی خلق می‌کنند که مشتریان حاضرند برایش چند برابر هزینه کنند. <strong className="text-white">تفریحات تیمی شهربازی</strong> مانند لیزرتگ هر بار تجربه‌ای متفاوت ارائه می‌دهند و مشتری را به بازگشت ترغیب می‌کنند.
                            </p>
                        </div>

                        {/* Comparison Cards */}
                        <div className="grid sm:grid-cols-3 gap-5 mt-12">
                            {[
                                { t: 'لیزرتگ', rev: '۵ میلیون/ساعت', cap: '۱۰–۳۰ نفر', aud: 'نوجوان + بزرگسال', roi: '۶ ماه', best: true },
                                { t: 'VR مالتی‌پلیر', rev: '۲ میلیون/ایستگاه', cap: '۴–۸ نفر', aud: 'گیمرها + نسل Z', roi: '۱۰ ماه', best: false },
                                { t: 'اسکیپ‌روم', rev: '۳ میلیون/سانس', cap: '۴–۶ نفر', aud: 'خانواده + دوستان', roi: '۸ ماه', best: false }
                            ].map((g, i) => (
                                <div key={i} className={`p-6 rounded-2xl border transition-colors ${g.best ? 'bg-emerald-500/[0.04] border-emerald-500/15' : 'bg-white/[0.02] border-white/[0.04]'}`}>
                                    <h4 className="text-xl font-bold text-white mb-5">{g.t}</h4>
                                    <div className="space-y-3 text-sm">
                                        {[['درآمد:', g.rev, 'text-emerald-400 font-bold'], ['ظرفیت:', g.cap, 'text-white'], ['مخاطب:', g.aud, 'text-white'], ['بازگشت سرمایه:', g.roi, 'text-blue-400 font-bold']].map(([l, v, cls], j) => (
                                            <div key={j} className="flex justify-between">
                                                <span className="text-gray-500">{l}</span>
                                                <span className={cls}>{v}</span>
                                            </div>
                                        ))}
                                    </div>
                                    {g.best && (
                                        <div className="mt-5 pt-4 border-t border-emerald-500/15 text-center">
                                            <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full inline-flex items-center gap-1.5">
                                                <Crown className="w-3.5 h-3.5" /> بالاترین سودآوری
                                            </span>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                        <div className="mt-10 p-6 rounded-2xl bg-white/[0.015] border border-white/[0.04]">
                            <p className="text-gray-400 text-[15px] leading-relaxed">
                                <strong className="text-white">خرید دستگاه بازی گروهی</strong> از فان‌تک شامل مزایای ویژه است: <strong className="text-white">قیمت دستگاه بازی گروهی</strong> مستقیم از کارخانه، گارانتی ۲ ساله، آموزش رایگان اپراتور و طراحی ۳بعدی آرنا. ما به عنوان <strong className="text-white">تولید کننده بازی‌های گروهی شهربازی</strong> تمام نیازهایتان را پوشش می‌دهیم.
                            </p>
                        </div>
                    </div>

                    {/* ── Image: Laser Tag Arena ── */}
                    <div className="relative w-full h-[300px] sm:h-[400px] rounded-3xl overflow-hidden mt-12 border border-white/[0.05]">
                        <Image
                            src="/laser-tag-mega-arena.webp"
                            alt="آرنای لیزرتگ حرفه‌ای - پرسودترین بخش شهربازی"
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 800px"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-[#09090b]/80 via-transparent to-transparent" />
                        <div className="absolute bottom-6 right-6 max-w-sm">
                            <span className="inline-block px-3 py-1 rounded-full bg-emerald-600/90 text-white text-xs font-bold mb-2 backdrop-blur-md">پروژه اجرا شده</span>
                            <p className="text-white font-bold text-lg">آرنای لیزرتگ کهکشانی — شعبه تهران</p>
                        </div>
                    </div>
                </section>

                {/* ═══════ 4. ROI TABLE ═══════ */}
                <section className="py-24">
                    <Divider />
                    <div className="pt-24">
                        <Heading sub="محاسبه دقیق هزینه راه اندازی شهربازی و سود خالص ماهانه بر اساس داده‌های واقعی بازار ایران ۱۴۰۵">
                            تحلیل بازگشت سرمایه (ROI) تجهیزات شهربازی
                        </Heading>

                        <p className="text-gray-300 text-[17px] leading-[2] text-justify mb-10">
                            یکی از مهم‌ترین سوالات سرمایه‌گذاران، <strong className="text-white">هزینه راه اندازی شهربازی</strong> و مدت بازگشت اصل پول است. جدول زیر تحلیل مالی واقع‌بینانه مجموعه تفریحی ۲۵۰ متری (لیزرتگ + VR + کافه) با <strong className="text-white">قیمت تجهیزات شهربازی</strong> سال ۱۴۰۵ را نشان می‌دهد:
                        </p>

                        <div className="overflow-x-auto rounded-2xl border border-white/[0.05] bg-[#111318]">
                            <table className="w-full text-right min-w-[600px]">
                                <thead>
                                    <tr className="bg-white/[0.025]">
                                        {['ردیف هزینه / درآمد', 'مبلغ (تومان)', 'توضیحات'].map((h, i) => (
                                            <th key={i} className="p-5 text-xs font-bold text-gray-500 border-b border-white/[0.04] uppercase tracking-wider">{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/[0.025]">
                                    {[
                                        { l: 'سرمایه ثابت (خرید تجهیزات + دکور)', a: '۳,۵۰۰,۰۰۰,۰۰۰', n: 'پک ۱۰ نفره لیزرتگ، ۴ ایستگاه VR، سافت‌پلی، دکور تم‌دار', Icon: Wallet, type: 'exp' },
                                        { l: 'هزینه جاری ماهانه', a: '۱۵۰,۰۰۰,۰۰۰', n: 'اجاره، حقوق ۴ پرسنل، انرژی، بازاریابی دیجیتال', Icon: Building2, type: 'exp' },
                                        { l: 'درآمد ماهانه (بدبینانه)', a: '۳۵۰,۰۰۰,۰۰۰', n: 'ضریب اشغال ۲۰٪ — فقط تعطیلات', Icon: Banknote, type: 'inc-lo' },
                                        { l: 'درآمد ماهانه (واقع‌بینانه)', a: '۶۰۰,۰۰۰,۰۰۰', n: 'ضریب اشغال ۴۰٪ — مدیریت استاندارد', Icon: Banknote, type: 'inc' },
                                        { l: 'سود خالص ماهانه', a: '۴۵۰,۰۰۰,۰۰۰', n: 'درآمد واقع‌بینانه پس از کسر هزینه‌ها', Icon: Calculator, type: 'profit' },
                                        { l: 'زمان بازگشت سرمایه', a: '~ ۸ ماه', n: 'بازگشت ۳.۵ میلیارد در کمتر از یک سال', Icon: Clock, type: 'roi' }
                                    ].map((r, i) => {
                                        const color = { exp: 'text-red-400', 'inc-lo': 'text-emerald-400/70', inc: 'text-emerald-400', profit: 'text-amber-400', roi: 'text-blue-400' }[r.type];
                                        const bg = { inc: 'bg-emerald-500/[0.025]', profit: 'bg-amber-500/[0.025]', roi: 'bg-blue-500/[0.025]' }[r.type] || '';
                                        return (
                                            <tr key={i} className={`hover:bg-white/[0.015] transition-colors ${bg}`}>
                                                <td className="p-5"><span className="flex items-center gap-2.5"><r.Icon className={`w-4 h-4 shrink-0 ${color}`} /><span className={`font-medium text-sm ${color}`}>{r.l}</span></span></td>
                                                <td className={`p-5 font-bold text-sm ${color}`}>{r.a}</td>
                                                <td className="p-5 text-xs text-gray-500 hidden sm:table-cell">{r.n}</td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>

                        <div className="mt-6 p-5 rounded-xl bg-emerald-500/[0.04] border border-emerald-500/10 flex items-start gap-3">
                            <Sparkles className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                            <p className="text-emerald-300/90 text-sm leading-relaxed">
                                <strong>نکته:</strong> اعداد بالا بر اساس <strong className="text-emerald-200">خرید تجهیزات شهربازی با قیمت کارخانه</strong> فان‌تک محاسبه شده‌اند. خرید از واسطه ۲۰–۳۰٪ هزینه اضافه و بازگشت سرمایه طولانی‌تر دارد.
                            </p>
                        </div>
                    </div>
                </section>

                {/* ── Image: Setup Cost Plan ── */}
                <div className="grid md:grid-cols-2 gap-6 mb-24 items-center">
                    <div className="relative h-[300px] rounded-3xl overflow-hidden border border-white/[0.05]">
                        <Image
                            src="/setup-cost-plan.webp"
                            alt="پلان چیدمان شهربازی و نقشه راه اندازی"
                            fill
                            className="object-cover hover:scale-105 transition-transform duration-500"
                        />
                    </div>
                    <div className="space-y-6">
                        <div className="p-6 rounded-2xl bg-[#111318] border border-white/[0.05]">
                            <h4 className="text-lg font-bold text-white mb-2">چرا پلان چیدمان مهم است؟</h4>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                چیدمان صحیح دستگاه‌ها (Zoning) می‌تواند درآمد شما را تا ۴۰٪ افزایش دهد. ما در فان‌تک، پلان شما را طوری طراحی می‌کنیم که "گردش مشتری" (Customer Flow) به حداکثر برسد.
                            </p>
                        </div>
                        <div className="p-6 rounded-2xl bg-[#111318] border border-white/[0.05]">
                            <h4 className="text-lg font-bold text-white mb-2">طراحی ۳بعدی رایگان</h4>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                قبل از اینکه حتی یک آجر روی آجر بگذارید، ما شهربازیِ ساخته‌شده‌ی شما را در قالب تصاویر ۳بعدی و ویدیو (Walk-through) به شما نشان می‌دهیم تا با اطمینان هزینه کنید.
                            </p>
                        </div>
                    </div>
                </div>

                {/* ═══════ 5. PRICING PACKAGES ═══════ */}
                <section className="py-24">
                    <Divider />
                    <div className="pt-24">
                        <Heading center sub="قیمت تجهیزات شهربازی بسته به نوع، کیفیت و تعداد متفاوت است. سه پکیج پیشنهادی سال ۱۴۰۵:">
                            قیمت لوازم شهربازی و پکیج‌های سرمایه‌گذاری
                        </Heading>

                        <div className="grid sm:grid-cols-3 gap-5">
                            {[
                                {
                                    t: 'پکیج برنزی', sub: 'شروع اقتصادی', price: '۱.۵ میلیارد', area: '۱۰۰–۱۵۰ متر', pop: false,
                                    items: ['لیزرتگ ۶ نفره', 'سافت‌پلی کوچک', 'سیستم بلیط‌فروشی', 'دکوراسیون پایه', 'آموزش اپراتور']
                                },
                                {
                                    t: 'پکیج نقره‌ای', sub: 'محبوب‌ترین انتخاب', price: '۳.۵ میلیارد', area: '۲۰۰–۳۰۰ متر', pop: true,
                                    items: ['لیزرتگ ۱۲ نفره', '۴ ایستگاه VR', 'سافت‌پلی متوسط', 'کافه و بوفه', 'دکور تم‌دار', 'سیستم CRM', 'طراحی ۳بعدی رایگان']
                                },
                                {
                                    t: 'پکیج طلایی', sub: 'مجموعه VIP', price: '۶+ میلیارد', area: '۴۰۰+ متر', pop: false,
                                    items: ['لیزرتگ ۲۰ نفره', '۸ ایستگاه VR', 'سافت‌پلی بزرگ', 'بولینگ + ایرهاکی', 'رستوران تم‌دار', 'اسکیپ‌روم', 'برندینگ کامل']
                                }
                            ].map((p, i) => (
                                <div key={i} className={`relative rounded-2xl border overflow-hidden ${p.pop ? 'bg-emerald-500/[0.03] border-emerald-500/15' : 'bg-white/[0.015] border-white/[0.04]'}`}>
                                    {p.pop && <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-emerald-500 to-teal-500" />}
                                    <div className="p-6 sm:p-7">
                                        {p.pop && <span className="inline-block mb-4 text-[11px] font-bold px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/15">پیشنهاد ویژه</span>}
                                        <h3 className="text-xl font-[800] text-white">{p.t}</h3>
                                        <p className="text-sm text-gray-500 mb-4">{p.sub}</p>
                                        <div className="text-[1.75rem] font-[900] text-white mb-0.5">{p.price}</div>
                                        <p className="text-xs text-gray-500 mb-6">فضا: {p.area}</p>
                                        <ul className="space-y-2 mb-7">
                                            {p.items.map((x, j) => (
                                                <li key={j} className="flex items-center gap-2 text-sm text-gray-300">
                                                    <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />{x}
                                                </li>
                                            ))}
                                        </ul>
                                        <button onClick={() => setModal(true)} className={`w-full py-3 rounded-xl font-bold text-sm transition-colors ${p.pop ? 'bg-emerald-600 hover:bg-emerald-500 text-white' : 'bg-white/[0.04] hover:bg-white/[0.07] text-white border border-white/[0.08]'}`}>
                                            استعلام قیمت دقیق
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <p className="mt-6 text-center text-sm text-gray-500">
                            قیمت‌ها تقریبی و مبتنی بر نرخ فروردین ۱۴۰۵ هستند. برای <strong className="text-gray-400">استعلام دقیق قیمت تجهیزات شهربازی</strong> تماس بگیرید.
                        </p>
                    </div>
                </section>

                {/* ═══════ 6. MISTAKES ═══════ */}
                <section className="py-24">
                    <Divider />
                    <div className="pt-24">
                        <Heading sub="حدود ۲۰٪ مراکز تفریحی در سال اول شکست می‌خورند. دلایل تکراری و قابل‌پیشگیری‌اند.">
                            اشتباهات مرگبار در خرید لوازم شهربازی
                        </Heading>

                        <div className="space-y-3.5">
                            {[
                                { t: 'خرید تجهیزات بی‌کیفیت و پراستهلاک', d: 'خرید لوازم شهربازی چینی ارزان‌قیمت که نیمی از سال خراب‌اند. قیمت لوازم شهربازی بی‌کیفیت ابتدا پایین است اما هزینه تعمیر و از‌دست‌دادن مشتری جبران‌ناپذیر است.' },
                                { t: 'نادیده‌گرفتن طراحی تجربه (UX)', d: 'چیدن دستگاه کنار دیوار کافی نیست! شهربازی مدرن نیاز به تم‌سازی (فضایی، جنگلی، سایبرپانک) دارد. مشتری باید در یک داستان غرق شود.' },
                                { t: 'ضعف در بازاریابی و فروش', d: 'نداشتن پکیج تولد، عدم همکاری با مدارس/سازمان‌ها. شهربازی سرپوشیده نباید فقط منتظر مشتری گذری بماند.' },
                                { t: 'صرفه‌جویی غلط در لوکیشن', d: 'زیرزمین بدون تهویه یا مکان کور. در راه اندازی شهربازی سرپوشیده، لوکیشن مناسب مهم‌ترین عامل موفقیت است.' },
                                { t: 'عدم تنوع تجهیزات', d: 'فقط یک نوع بازی کافی نیست. وسایل شهربازی برای سرمایه‌گذاری باید ترکیبی از گروهی، انفرادی، کودکانه و بزرگسالانه باشند.' },
                                { t: 'بی‌توجهی به خدمات پس از فروش', d: 'خرید از فروشنده‌ای بدون گارانتی و پشتیبانی. هر ساعت خرابی دستگاه = از‌دست‌رفتن میلیون‌ها تومان درآمد.' }
                            ].map((e, i) => (
                                <div key={i} className="flex items-start gap-4 p-5 rounded-2xl bg-red-500/[0.025] border border-red-500/[0.07] hover:border-red-500/15 transition-colors">
                                    <XCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                                    <div><h4 className="font-bold text-white mb-1 text-[15px]">{e.t}</h4><p className="text-gray-400 text-sm leading-relaxed">{e.d}</p></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ═══════ 7. WHY FUNTEC ═══════ */}
                <section className="py-24">
                    <Divider />
                    <div className="pt-24">
                        <Heading center sub="فان‌تک فقط فروشنده نیست — شریک موفقیت شما در سرمایه‌گذاری شهربازی است.">
                            چرا فان‌تک؟ بهترین تولید کننده تجهیزات شهربازی
                        </Heading>

                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {[
                                { Icon: Factory, t: 'تولید مستقیم کارخانه', d: 'خرید تجهیزات شهربازی با قیمت کارخانه. ۲۰–۳۰٪ صرفه‌جویی نسبت به واسطه‌ها.' },
                                { Icon: ShieldCheck, t: 'گارانتی بی‌قید‌و‌شرط', d: 'تمام تجهیزات شهربازی جدید ما ۲ سال گارانتی تعویض قطعات دارند.' },
                                { Icon: Wrench, t: 'خدمات ۲۴/۷', d: 'تیم فنی شبانه‌روزی + قطعات یدکی همیشه موجود در انبار تهران.' },
                                { Icon: MapPin, t: 'مشاوره لوکیشن', d: 'تحلیل رایگان مکان با داده‌های جمعیتی، ترافیکی و رقابتی.' },
                                { Icon: Calculator, t: 'طرح توجیهی رایگان', d: 'Business Plan اختصاصی با محاسبه دقیق هزینه راه اندازی شهربازی.' },
                                { Icon: Users, t: 'آموزش جامع پرسنل', d: 'آموزش رایگان اپراتور، مدیر مجموعه و تیم فروش.' },
                                { Icon: Gem, t: 'طراحی ۳بعدی رایگان', d: 'رندر ۳بعدی پلان چیدمان شهربازی سرپوشیده شما.' },
                                { Icon: Trophy, t: 'تجربه ۱۵+ ساله', d: '۵۰+ شهربازی موفق در ایران و خاورمیانه.' },
                                { Icon: Zap, t: 'نصب در ۳۰ روز', d: 'تولید، ارسال و نصب تجهیزات شهربازی مدرن در کمتر از یک ماه.' }
                            ].map((c, i) => (
                                <div key={i} className="p-6 rounded-2xl bg-white/[0.015] border border-white/[0.04] hover:border-emerald-500/15 transition-colors group">
                                    <div className="w-10 h-10 rounded-xl bg-emerald-500/[0.08] flex items-center justify-center mb-4 group-hover:bg-emerald-500/15 transition-colors">
                                        <c.Icon className="w-5 h-5 text-emerald-400" />
                                    </div>
                                    <h3 className="text-[16px] font-bold text-white mb-2">{c.t}</h3>
                                    <p className="text-gray-500 text-sm leading-relaxed">{c.d}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ═══════ 8. CTA BANNER ═══════ */}
                <section className="py-10">
                    <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460] border border-white/[0.05]">
                        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle,rgba(255,255,255,.3) 1px,transparent 1px)', backgroundSize: '22px 22px' }} />
                        <div className="relative p-8 sm:p-12 lg:p-16 grid lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 text-indigo-300 text-sm font-bold mb-6 border border-indigo-500/15">
                                    <HeartHandshake className="w-4 h-4" /> شریک سرمایه‌گذاری شما
                                </div>
                                <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-[900] text-white mb-6 leading-snug">
                                    نگران ریسک سرمایه هستید؟<br /><span className="text-indigo-400">ما کنار شما هستیم!</span>
                                </h2>
                                <p className="text-[17px] text-gray-300 mb-8 leading-relaxed">
                                    از لحظه انتخاب ملک تا افتتاحیه و بعد آن. <strong className="text-white">فروش تجهیزات شهربازی</strong> فقط بخشی از کار ماست. ما <strong className="text-white">بیزینس‌مدل کامل</strong> به شما تحویل می‌دهیم.
                                </p>
                                <ul className="space-y-3 mb-10">
                                    {['مشاوره رایگان حقوقی قرارداد ملکی', 'طراحی ۳بعدی رایگان پلان چیدمان', 'گارانتی بی‌قید‌و‌شرط تعویض قطعات', 'آموزش کامل پرسنل و مدیریت', 'طرح توجیهی اختصاصی با برآورد سود'].map((x, i) => (
                                        <li key={i} className="flex items-center gap-3 text-indigo-100 text-sm">
                                            <CheckCircle className="w-4 h-4 text-indigo-400 shrink-0" />{x}
                                        </li>
                                    ))}
                                </ul>
                                <button onClick={() => setModal(true)} className="inline-flex items-center justify-center gap-3 w-full sm:w-auto px-8 py-4 bg-white text-indigo-900 rounded-2xl font-[800] text-lg hover:bg-indigo-50 transition-colors">
                                    <Phone className="w-5 h-5" /> دریافت مشاوره تخصصی
                                </button>
                            </div>

                            <div className="hidden lg:block space-y-4">
                                {[
                                    { n: '۵۰+', l: 'شهربازی موفق راه‌اندازی‌شده' },
                                    { n: '۱۵+', l: 'سال تجربه تولید و مشاوره' },
                                    { n: '۹۴٪', l: 'رضایت سرمایه‌گذاران' },
                                    { n: '۸', l: 'ماه میانگین بازگشت سرمایه' }
                                ].map((s, i) => (
                                    <div key={i} className="flex items-center gap-5 p-5 rounded-2xl bg-white/[0.04] border border-white/[0.05]">
                                        <div className="text-[1.7rem] font-[900] text-indigo-400 w-20 text-center shrink-0">{s.n}</div>
                                        <div className="text-white font-medium text-[15px]">{s.l}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* ═══════ 9. ROADMAP ═══════ */}
                <section className="py-24">
                    <Divider />
                    <div className="pt-24">
                        <Heading sub="پروسه تاسیس شهربازی سرپوشیده موفق یک علم است نه اتفاق. نقشه راه ۱۲ هفته‌ای فان‌تک:">
                            نقشه راه: از ایده تا افتتاح شهربازی
                        </Heading>

                        <div className="mt-10">
                            {[
                                { s: '۱', t: 'تحقیقات بازار و امکان‌سنجی', d: 'بررسی کشش منطقه، تحلیل رقبا و تعیین دقیق سرمایه لازم برای راه اندازی شهربازی.', dur: 'هفته ۱' },
                                { s: '۲', t: 'انتخاب ملک و اخذ مجوزها', d: 'مشاوره حقوقی قرارداد، بررسی فنی ملک و اخذ مجوز از اتحادیه و شهرداری.', dur: 'هفته ۲–۳' },
                                { s: '۳', t: 'طراحی معماری و کانسپت', d: 'خلق تم شهربازی (فضایی، جنگلی…)، طراحی ۳بعدی چیدمان تجهیزات شهربازی سرپوشیده.', dur: 'هفته ۳–۴' },
                                { s: '۴', t: 'تولید و ساخت تجهیزات', d: 'تولید لوازم شهربازی در کارخانه، اجرای دکوراسیون تم‌دار و زیرساخت‌های فنی.', dur: 'هفته ۴–۸' },
                                { s: '۵', t: 'استخدام و آموزش تیم', d: 'جذب اپراتور، آموزش مشتری‌مداری و کار با تجهیزات بازی گروهی.', dur: 'هفته ۸–۱۰' },
                                { s: '۶', t: 'افتتاحیه و شروع درآمدزایی', d: 'کمپین تبلیغاتی پیش‌افتتاح، دعوت اینفلوئنسرها و شروع بهره‌برداری.', dur: 'هفته ۱۰–۱۲' }
                            ].map((r, i) => (
                                <div key={i} className="flex gap-5 group">
                                    <div className="flex flex-col items-center">
                                        <div className="w-11 h-11 rounded-full bg-[#111318] border-2 border-emerald-500/25 text-emerald-400 font-[900] text-sm flex items-center justify-center shrink-0 group-hover:bg-emerald-600 group-hover:text-white group-hover:border-emerald-600 transition-all">
                                            {r.s}
                                        </div>
                                        {i < 5 && <div className="w-px flex-1 bg-white/[0.04] min-h-[32px]" />}
                                    </div>
                                    <div className="pb-10">
                                        <div className="flex flex-wrap items-center gap-3 mb-1.5">
                                            <h4 className="text-[17px] font-bold text-white group-hover:text-emerald-400 transition-colors">{r.t}</h4>
                                            <span className="text-[11px] px-2 py-0.5 rounded-full bg-white/[0.04] text-gray-500 border border-white/[0.05]">{r.dur}</span>
                                        </div>
                                        <p className="text-gray-400 text-sm leading-relaxed">{r.d}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ═══════ 10. FAQ ═══════ */}
                <section className="py-24">
                    <Divider />
                    <div className="pt-24">
                        <Heading center sub="پاسخ سوالات رایج درباره خرید تجهیزات شهربازی، هزینه راه اندازی، بازی‌های گروهی و لیزرتگ">
                            سوالات متداول سرمایه‌گذاران
                        </Heading>

                        <div className="space-y-3 max-w-3xl mx-auto">
                            {faqs.map((f, i) => (
                                <div key={i} className="rounded-2xl bg-[#111318] border border-white/[0.04] overflow-hidden">
                                    <button onClick={() => setFaq(faq === i ? null : i)} className="w-full flex items-center justify-between p-5 sm:p-6 text-right hover:bg-white/[0.015] transition-colors">
                                        <span className="font-bold text-[15px] text-white leading-relaxed pl-4">{f.q}</span>
                                        <ChevronDown className={`w-5 h-5 text-gray-500 shrink-0 transition-transform duration-300 ${faq === i ? 'rotate-180' : ''}`} />
                                    </button>
                                    <div className={`overflow-hidden transition-all duration-300 ${faq === i ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'}`}>
                                        <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-gray-400 text-sm leading-relaxed border-t border-white/[0.04] pt-4">
                                            {f.a}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ═══════ 11. LONG‑FORM SEO CONTENT ═══════ */}
                <section className="py-24">
                    <Divider />
                    <div className="pt-24">
                        <Heading>
                            راهنمای کامل خرید و فروش تجهیزات شهربازی
                        </Heading>

                        <article className="space-y-7 text-gray-300 text-[16px] leading-[2.1] text-justify">
                            <p>
                                اگر به دنبال <strong className="text-white">خرید تجهیزات شهربازی</strong> هستید، مهم‌ترین نکته انتخاب <strong className="text-white">تولید کننده تجهیزات شهربازی</strong> معتبر است. <strong className="text-white">فروش تجهیزات شهربازی</strong> از طریق واسطه‌ها معمولاً با قیمت بالاتر و بدون گارانتی واقعی همراه است. فان‌تک به‌عنوان تولیدکننده مستقیم، <strong className="text-white">قیمت تجهیزات شهربازی</strong> را بدون حاشیه واسطه و با بهترین کیفیت عرضه می‌کند.
                            </p>

                            <h3 className="text-2xl font-[800] text-white !mt-12">انواع لوازم شهربازی سرپوشیده</h3>
                            <p>
                                <strong className="text-white">تجهیزات شهربازی سرپوشیده</strong> شامل طیف گسترده‌ای از <strong className="text-white">لوازم شهربازی</strong> می‌شود: از <strong className="text-white">بازی‌های گروهی شهربازی</strong> مانند لیزرتگ و VR مالتی‌پلیر تا <strong className="text-white">بازی‌های تیمی شهربازی</strong> مانند فوتبال دستی و ایرهاکی. <strong className="text-white">خرید لوازم شهربازی</strong> باید با دید سرمایه‌گذاری انجام شود نه صرفاً خرید کالا.
                            </p>

                            <h3 className="text-2xl font-[800] text-white !mt-12">عوامل مؤثر بر قیمت لوازم شهربازی</h3>
                            <p>
                                <strong className="text-white">قیمت لوازم شهربازی</strong> تحت تأثیر عوامل مختلفی است: نوع تکنولوژی (الکترونیکی یا مکانیکی)، کیفیت ساخت (صنعتی یا وارداتی)، ظرفیت پذیرش و برند سازنده. <strong className="text-white">تجهیزات شهربازی مدرن</strong> مثل لیزرتگ و VR اگرچه قیمت بالاتری دارند، به‌دلیل استهلاک پایین و درآمدزایی فوق‌العاده، <strong className="text-white">تجهیزات سودآور شهربازی</strong> محسوب می‌شوند.
                            </p>

                            <h3 className="text-2xl font-[800] text-white !mt-12">هزینه و سرمایه لازم برای راه اندازی شهربازی</h3>
                            <p>
                                برای <strong className="text-white">راه اندازی شهربازی سرپوشیده</strong>، <strong className="text-white">هزینه راه اندازی شهربازی</strong> شامل چند بخش اصلی می‌شود: اجاره/خرید ملک، <strong className="text-white">خرید تجهیزات شهربازی</strong>، دکوراسیون و تم‌سازی، هزینه‌های اداری و مجوزها. <strong className="text-white">سرمایه لازم برای راه اندازی شهربازی</strong> بسته به متراژ و سطح کیفی از ۱.۵ تا ۶+ میلیارد تومان متغیر است.
                            </p>

                            <h3 className="text-2xl font-[800] text-white !mt-12">دستگاه‌های گروهی شهربازی و سودآوری</h3>
                            <p>
                                در انتخاب <strong className="text-white">وسایل شهربازی برای سرمایه‌گذاری</strong>، <strong className="text-white">دستگاه‌های گروهی شهربازی</strong> اولویت اول هستند. <strong className="text-white">تجهیزات بازی گروهی</strong> به‌دلیل ظرفیت بالای پذیرش، درآمد سرانه بیشتر و هیجان اجتماعی، بالاترین ROI صنعت تفریحات را دارند. <strong className="text-white">خرید دستگاه بازی گروهی</strong> از فان‌تک شامل مشاوره رایگان، نصب و آموزش کامل است.
                            </p>

                            <h3 className="text-2xl font-[800] text-white !mt-12">لیزرتگ: سودآورترین تجهیز شهربازی</h3>
                            <p>
                                <strong className="text-white">هزینه راه اندازی لیزرتگ در شهربازی</strong> نسبت به درآمد حاصل بسیار اقتصادی است. فان‌تک <strong className="text-white">بهترین تولید کننده لیزرتگ در ایران</strong> است و <strong className="text-white">دستگاه بازی گروهی برای شهربازی</strong> با کیفیت جهانی تولید می‌کند. <strong className="text-white">بهترین بازی گروهی برای شهربازی</strong> همان لیزرتگ است: بدون مواد مصرفی، بدون استهلاک قابل‌توجه و با درآمد ساعتی ۳ تا ۵ میلیون تومان.
                            </p>

                            <h3 className="text-2xl font-[800] text-white !mt-12">تجهیزات شهربازی جدید ۱۴۰۵</h3>
                            <p>
                                <strong className="text-white">تجهیزات شهربازی جدید</strong> امسال شامل نسل‌های پیشرفته لیزرتگ IR، واقعیت مجازی با ردیاب حرکت بدن (Full‑Body Tracking)، بازی‌های هولوگرافیک و <strong className="text-white">تفریحات تیمی شهربازی</strong> تعاملی هستند. فان‌تک به‌عنوان <strong className="text-white">تولید کننده بازی‌های گروهی شهربازی</strong>، جدیدترین تکنولوژی‌ها را بومی‌سازی و با <strong className="text-white">خرید تجهیزات شهربازی با قیمت کارخانه</strong> عرضه می‌کند.
                            </p>
                        </article>
                    </div>
                </section>

                {/* ═══════ 12. FINAL CTA ═══════ */}
                <section className="py-10 pb-28">
                    <div className="relative rounded-3xl overflow-hidden">
                        <div className="absolute inset-0">
                            <Image src="/laser-tag-profit-hero.webp" alt="خرید تجهیزات شهربازی - مشاوره سرمایه‌گذاری - فان‌تک" fill className="object-cover" sizes="100vw" />
                            <div className="absolute inset-0 bg-gradient-to-br from-emerald-700/[0.92] via-teal-700/[0.92] to-cyan-800/[0.92]" />
                        </div>
                        <div className="relative p-8 sm:p-12 lg:p-16 text-center">
                            <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-white/15 flex items-center justify-center">
                                <Briefcase className="w-8 h-8 text-white" />
                            </div>
                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-[900] mb-5 text-white leading-snug">
                                آماده شروع یک بیزینس پرسود هستید؟
                            </h2>
                            <p className="text-lg text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed">
                                <strong className="text-white">خرید تجهیزات شهربازی با قیمت کارخانه</strong> + طرح توجیهی رایگان + مشاوره تخصصی راه اندازی. <strong className="text-white">تولید کننده تجهیزات شهربازی</strong> فان‌تک منتظر تماس شماست.
                            </p>
                            <div className="flex flex-wrap justify-center gap-2.5 mb-10">
                                {['مشاوره رایگان', 'طرح توجیهی', 'آنالیز لوکیشن', 'پیش‌فاکتور آنلاین', 'قیمت کارخانه', 'گارانتی ۲ ساله'].map((t, i) => (
                                    <div key={i} className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 text-sm text-white">
                                        <CheckCircle className="w-3.5 h-3.5 text-emerald-300 shrink-0" />{t}
                                    </div>
                                ))}
                            </div>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <button onClick={() => setModal(true)} className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-emerald-700 rounded-2xl font-[800] text-lg shadow-xl hover:bg-emerald-50 transition-colors">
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

            {/* ── Modal ── */}
            <AnimatePresence>
                {mounted && modal && (
                    <PhoneModal
                        onClose={() => setModal(false)}
                        locale={locale}
                        themeColor="#10b981"
                    />
                )}
            </AnimatePresence>
        </div>
    );
};

export default AmusementInvestment;

/* ── Inline SVG helper ── */
function Banknote(props) {
    return (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect width="20" height="12" x="2" y="6" rx="2" />
            <circle cx="12" cy="12" r="2" />
            <path d="M6 12h.01M18 12h.01" />
        </svg>
    );
}
