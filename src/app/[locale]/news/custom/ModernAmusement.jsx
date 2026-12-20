'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { getUrl } from '@/lib/utils';
import Link from 'next/link';
import { AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
    Zap,
    Cpu,
    Monitor,
    Lightbulb,
    ChevronLeft,
    Calendar,
    Clock,
    Eye,
    Phone,
    CheckCircle,
    Package,
    MessageCircle,
    ChevronDown,
    Target,
    Users,
    Shield,
    TrendingUp,
    Star,
    Award,
    Factory,
    Wrench,
    Sparkles,
    Layers,
    HeartHandshake,
    Flame,
    Crown,
    Gem,
    BadgeCheck,
    ShieldCheck,
    CircleDollarSign,
    Gamepad2,
    Tv,
    Glasses,
    Footprints,
    BrainCircuit,
    ArrowDown,
    Trophy,
    MapPin
} from 'lucide-react';
import PhoneModal from '@/app/components/PhoneModal/PhoneModal';

/* ─── Animated Counter ─── */
const AnimatedCounter = ({ end, suffix = '' }) => {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const fired = useRef(false);
    useEffect(() => {
        const obs = new IntersectionObserver(([e]) => {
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
        }, { threshold: 0.2 });
        if (ref.current) obs.observe(ref.current);
        return () => obs.disconnect();
    }, [end]);
    return <span ref={ref}>{count.toLocaleString('fa-IR')}{suffix}</span>;
};

/* ─── Section Heading ─── */
const Heading = ({ children, sub, center, id }) => (
    <div id={id} className={`mb-14 scroll-mt-24 ${center ? 'text-center' : ''}`}>
        <h2 className={`text-3xl md:text-4xl lg:text-[2.7rem] font-[900] text-white leading-snug tracking-tight ${!center ? 'border-r-[5px] border-cyan-500 pr-5' : ''}`}>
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
const ModernAmusement = ({ locale }) => {
    const [isMounted, setIsMounted] = useState(false);
    const [showPhoneModal, setShowPhoneModal] = useState(false);
    const [openFaq, setOpenFaq] = useState(null);
    const { t: tProducts } = useTranslation('products');

    useEffect(() => { setIsMounted(true); }, []);

    /* ── FAQ ── */
    const faqData = [
        { q: 'آیا تجهیزات شهربازی مدرن نیاز به فضای زیادی دارند؟', a: 'خیر. یکی از مزایای اصلی تجهیزات شهربازی جدید مانند لیزر ماز و VR، اشغال فضای بسیار کم نسبت به دستگاه‌های مکانیکی است. در فضای ۱۰۰ متری می‌توانید شهربازی سرپوشیده مدرن کاملی داشته باشید.' },
        { q: 'دوام تجهیزات الکترونیکی شهربازی چقدر است؟', a: 'تجهیزات شهربازی مدرن فان‌تک از استانداردهای صنعتی (Industrial Grade) پیروی می‌کنند. سنسورهای مقاوم در برابر ضربه، بردهای محافظت‌شده و بدنه پلی‌کربنات، عمر مفید ۱۰+ ساله را تضمین می‌کنند.' },
        { q: 'آیا قطعات یدکی تجهیزات شهربازی در ایران موجود است؟', a: 'بله. فان‌تک به عنوان تولید کننده تجهیزات شهربازی، تمام قطعات یدکی را در انبار تهران تأمین می‌کند. وابستگی به واردات و مشکلات ارزی به‌طور کامل حذف شده است.' },
        { q: 'تفاوت تجهیزات شهربازی مدرن با سنتی چیست؟', a: 'تجهیزات شهربازی مدرن (لیزرتگ، VR، لیزر ماز) استهلاک بسیار پایین، هزینه نگهداری حداقلی و نرخ بازگشت سرمایه سریع‌تری نسبت به دستگاه‌های مکانیکی سنتی دارند. همچنین جذابیت بالاتری برای نسل‌های جدید ایجاد می‌کنند.' },
        { q: 'حداقل سرمایه برای راه اندازی شهربازی مدرن چقدر است؟', a: 'هزینه راه اندازی شهربازی سرپوشیده مدرن بسته به متراژ و سطح تجهیزات از ۱.۵ تا ۶+ میلیارد تومان متغیر است. با تمرکز روی تجهیزات سودآور شهربازی مثل لیزرتگ و لیزر ماز می‌توان با بودجه کمتر شروع کرد.' },
        { q: 'آیا خرید تجهیزات شهربازی با قیمت کارخانه امکان‌پذیر است؟', a: 'بله. فان‌تک به عنوان تولید کننده تجهیزات شهربازی و تولید کننده بازی‌های گروهی شهربازی، محصولات را بدون واسطه و با ۲۰ تا ۳۰ درصد تخفیف نسبت به بازار عرضه می‌کند.' },
        { q: 'ترند تجهیزات شهربازی در سال ۲۰۲۶ چیست؟', a: 'Free Roam VR (واقعیت مجازی آزاد)، بازی‌های گروهی تعاملی، دیوارها و کف‌های هوشمند پروجکشنی و سینماهای ۹ بعدی تعاملی مهم‌ترین ترندهای تجهیزات شهربازی جدید در ۲۰۲۶ هستند.' }
    ];

    /* ── Schemas ── */
    const schemas = [
        {
            '@context': 'https://schema.org', '@type': 'FAQPage',
            mainEntity: faqData.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
        },
        {
            '@context': 'https://schema.org', '@type': 'Article',
            headline: 'تجهیزات مدرن شهربازی: انقلاب تکنولوژی در صنعت تفریحات ۲۰۲۶ | فان‌تک',
            image: ['https://funtec.ir/modern_amusement_news.webp', 'https://funtec.ir/lasermaze.webp', 'https://funtec.ir/horrorcinema.webp'],
            author: { '@type': 'Organization', name: 'فان تک', url: 'https://funtec.ir' },
            publisher: { '@type': 'Organization', name: 'فان تک', logo: { '@type': 'ImageObject', url: 'https://funtec.ir/logo.png' } },
            datePublished: '2024-01-05', dateModified: '2026-04-09',
            mainEntityOfPage: { '@type': 'WebPage', '@id': `https://funtec.ir/${locale}/news/تجهیزات-مدرن-شهربازی` },
            description: 'بررسی جامع جدیدترین تجهیزات شهربازی مدرن در سال ۲۰۲۶. لیزر ماز، سینمای وحشت، VR، بازی‌های گروهی و دیوارهای تعاملی. راهنمای کامل خرید تجهیزات شهربازی جدید.',
            keywords: 'تجهیزات شهربازی مدرن, تجهیزات شهربازی جدید, لیزر ماز, خرید تجهیزات شهربازی, تولید کننده تجهیزات شهربازی, بازی‌های گروهی شهربازی, قیمت تجهیزات شهربازی'
        },
        {
            '@context': 'https://schema.org', '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'خانه', item: 'https://funtec.ir' },
                { '@type': 'ListItem', position: 2, name: 'مقالات', item: 'https://funtec.ir/blog' },
                { '@type': 'ListItem', position: 3, name: 'تجهیزات مدرن شهربازی', item: `https://funtec.ir/${locale}/news/تجهیزات-مدرن-شهربازی` }
            ]
        },
        {
            '@context': 'https://schema.org', '@type': 'Organization',
            name: 'فان تک', url: 'https://funtec.ir', logo: 'https://funtec.ir/logo.png',
            description: 'تولید کننده تجهیزات شهربازی مدرن و بازی‌های گروهی | فروش لوازم شهربازی سرپوشیده با قیمت کارخانه',
            contactPoint: { '@type': 'ContactPoint', telephone: '+98-919-177-1727', contactType: 'sales' }
        }
    ];

    return (
        <div dir="rtl" className="min-h-screen bg-[#09090b] text-gray-200 selection:bg-cyan-500/25 selection:text-cyan-200">
            {/* Schemas */}
            {schemas.map((s, i) => (
                <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
            ))}

            {/* ═══════════════════════════════════════════
                HERO
               ═══════════════════════════════════════════ */}
            <header className="relative min-h-screen flex items-center overflow-hidden">
                {/* BG */}
                <div className="absolute inset-0">
                    <Image src="/modern_amusement_news.webp" alt="تجهیزات مدرن شهربازی و تکنولوژی‌های نوین ۲۰۲۶" fill className="object-cover opacity-20" priority sizes="100vw" />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#09090b]/70 via-[#09090b]/50 to-[#09090b]" />
                    <div className="absolute -top-60 -right-60 w-[700px] h-[700px] rounded-full bg-cyan-600/[0.06] blur-[180px]" />
                    <div className="absolute -bottom-60 -left-60 w-[600px] h-[600px] rounded-full bg-blue-600/[0.05] blur-[160px]" />
                    <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.08) 1px,transparent 1px)', backgroundSize: '64px 64px' }} />
                </div>

                <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-40">
                    {/* Breadcrumb */}
                    <nav aria-label="Breadcrumb" className="mb-10">
                        <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-gray-500">
                            <li><Link href={`/${locale}`} className="hover:text-cyan-400 transition-colors">خانه</Link></li>
                            <li><ChevronLeft className="w-3 h-3" /></li>
                            <li><Link href={getUrl(locale, '/blog')} className="hover:text-cyan-400 transition-colors">مقالات</Link></li>
                            <li><ChevronLeft className="w-3 h-3" /></li>
                            <li className="text-cyan-400 font-medium">تجهیزات مدرن شهربازی</li>
                        </ol>
                    </nav>

                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/[0.08] border border-cyan-500/15 mb-10">
                        <Zap className="w-4 h-4 text-cyan-400" />
                        <span className="text-cyan-400 text-sm font-bold">تکنولوژی و آینده صنعت تفریحات ۲۰۲۶</span>
                    </div>

                    {/* H1 */}
                    <h1 className="text-[2.5rem] sm:text-5xl md:text-6xl lg:text-7xl font-[900] text-white leading-[1.12] mb-8">
                        انقلاب
                        <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-l from-cyan-400 via-blue-400 to-purple-400">
                            تجهیزات مدرن شهربازی
                        </span>
                        <br />
                        <span className="text-3xl sm:text-4xl md:text-5xl text-gray-300">در سال ۲۰۲۶</span>
                    </h1>

                    <p className="max-w-3xl text-lg sm:text-xl text-gray-400 leading-relaxed mb-10">
                        بررسی جامع جدیدترین <strong className="text-white">تجهیزات شهربازی مدرن</strong>: از <strong className="text-white">لیزر ماز</strong> و <strong className="text-white">سینمای وحشت تعاملی</strong> تا <strong className="text-white">واقعیت مجازی Free Roam</strong> و <strong className="text-white">بازی‌های گروهی شهربازی</strong>. چرا شهربازی‌های سنتی جای خود را به مراکز تفریحی دیجیتال می‌دهند؟
                    </p>

                    {/* Meta */}
                    <div className="flex flex-wrap items-center gap-5 text-sm text-gray-500 mb-14">
                        <div className="flex items-center gap-2"><Calendar className="w-4 h-4" /><span>انتشار: ۱۴۰۳/۱۰/۱۵</span></div>
                        <div className="flex items-center gap-2"><Clock className="w-4 h-4" /><span>زمان مطالعه: ۲۵ دقیقه</span></div>
                        <div className="flex items-center gap-2"><Eye className="w-4 h-4" /><span>+۱۲,۵۰۰ بازدید</span></div>
                    </div>

                    {/* CTAs */}
                    <div className="flex flex-col sm:flex-row gap-4 mb-20">
                        <a href="#lasermaze" className="px-8 py-[18px] bg-cyan-600 hover:bg-cyan-500 text-white rounded-2xl font-bold flex items-center justify-center gap-3 transition-colors shadow-lg shadow-cyan-600/20 text-[15px]">
                            <Sparkles className="w-5 h-5" />
                            مشاهده تجهیزات مدرن
                        </a>
                        <button onClick={() => setShowPhoneModal(true)} className="px-8 py-[18px] bg-white/[0.04] hover:bg-white/[0.07] text-white border border-white/10 rounded-2xl font-bold flex items-center justify-center gap-3 transition-colors text-[15px]">
                            <Phone className="w-5 h-5 text-gray-400" />
                            مشاوره رایگان مدرن‌سازی
                        </button>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
                        {[
                            { label: 'کاهش استهلاک', val: 85, suf: '٪', Icon: Shield, c: 'text-cyan-400' },
                            { label: 'بازگشت سرمایه', val: 8, suf: ' ماه', Icon: TrendingUp, c: 'text-green-400' },
                            { label: 'رشد جذب مشتری', val: 60, suf: '٪', Icon: Users, c: 'text-purple-400' },
                            { label: 'صرفه‌جویی در فضا', val: 70, suf: '٪', Icon: Layers, c: 'text-amber-400' }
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

                {/* ═══════ INTRO ═══════ */}
                <section className="py-24">
                    <Divider />
                    <div className="pt-24">
                        <Heading sub="نسل جدید (Gen Alpha) دیگر با تاب ساده راضی نمی‌شود. آن‌ها تعامل، هیجان و غوطه‌وری (Immersion) می‌خواهند.">
                            پایان عصر مکانیکی، آغاز انقلاب دیجیتال
                        </Heading>

                        <div className="space-y-6 text-gray-300 text-[17px] leading-[2] text-justify">
                            <p>
                                صنعت شهربازی در حال گذار از عصر «چرخ‌وفلک‌ها» به عصر «تجربه‌های دیجیتال» است. <strong className="text-white">تجهیزات شهربازی مدرن</strong> دیگر فقط دستگاه‌های مکانیکی نیستند — آن‌ها ترکیبی از هوش مصنوعی، واقعیت مجازی، سنسورهای پیشرفته و طراحی تجربه (UX) هستند که مرز بین بازی و واقعیت را محو می‌کنند.
                            </p>
                            <p>
                                در این مقاله جامع، به بررسی دقیق <strong className="text-white">تجهیزات شهربازی جدید</strong> می‌پردازیم که سودآوری مراکز تفریحی را تضمین می‌کنند. از لیزر ماز تا سینماهای چندبعدی، از VR آزاد تا <strong className="text-white">بازی‌های گروهی شهربازی</strong> تعاملی. اگر قصد <Link href={`/${locale}/news/درآمد-شهربازی-سرمایه-گذاری`} className="text-cyan-400 hover:underline font-bold">سرمایه‌گذاری در شهربازی</Link> یا <strong className="text-white">راه اندازی شهربازی سرپوشیده</strong> دارید، این راهنما نقشه راه شماست.
                            </p>
                        </div>

                        {/* Key advantages */}
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-14">
                            {[
                                { Icon: CircleDollarSign, t: 'استهلاک نزدیک به صفر', d: 'تجهیزات شهربازی مدرن بدون قطعات مکانیکی متحرک، هزینه تعمیرات ندارند.' },
                                { Icon: Layers, t: 'فضای مورد نیاز کم', d: 'در ۱۰۰ متر مربع می‌توانید شهربازی مدرن کاملی راه‌اندازی کنید.' },
                                { Icon: Users, t: 'جذب نسل جدید', d: 'Gen Z و Gen Alpha عاشق تجربه‌های دیجیتال و تعاملی هستند.' },
                                { Icon: TrendingUp, t: 'بازگشت سرمایه سریع', d: 'تجهیزات شهربازی جدید بین ۴ تا ۱۰ ماه ROI دارند.' },
                                { Icon: Monitor, t: 'بروزرسانی نرم‌افزاری', d: 'محتوای بازی‌ها بدون تعویض سخت‌افزار قابل تغییر است.' },
                                { Icon: ShieldCheck, t: 'ایمنی بالا', d: 'بدون قطعات مکانیکی خطرناک — مناسب همه سنین.' }
                            ].map((c, i) => (
                                <div key={i} className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.04] hover:border-cyan-500/15 transition-colors group">
                                    <c.Icon className="w-7 h-7 text-cyan-400 mb-4 group-hover:scale-110 transition-transform" />
                                    <h3 className="text-[17px] font-bold text-white mb-2">{c.t}</h3>
                                    <p className="text-gray-500 text-sm leading-relaxed">{c.d}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ═══════ LASER MAZE ═══════ */}
                <section className="py-24">
                    <Divider />
                    <div className="pt-24">
                        <Heading id="lasermaze" sub="یکی از جذاب‌ترین و سودآورترین تجهیزات شهربازی مدرن با بازگشت سرمایه ۴ تا ۸ ماهه">
                            لیزر ماز (Laser Maze): هیجان مأموریت غیرممکن
                        </Heading>

                        {/* Image */}
                        <div className="relative h-[350px] sm:h-[450px] w-full rounded-3xl overflow-hidden border border-white/[0.05] mb-10">
                            <Image src="/lasermaze.webp" alt="لیزر ماز - تجهیزات مدرن شهربازی - خرید لیزر ماز" fill className="object-cover" sizes="100vw" />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-transparent" />
                            <div className="absolute bottom-5 right-5 left-5 p-5 bg-white/[0.06] backdrop-blur-md rounded-2xl border border-white/10">
                                <p className="text-white/90 text-sm font-medium">لیزر ماز فان‌تک: ۳ سطح دشواری، سیستم رکوردگیری هوشمند، طراحی سفارشی</p>
                            </div>
                        </div>

                        <div className="space-y-6 text-gray-300 text-[17px] leading-[2] text-justify">
                            <p>
                                <strong className="text-white">لیزر ماز</strong> یکی از جذاب‌ترین <strong className="text-white">تجهیزات شهربازی مدرن</strong> است که با اشغال فضای کم، بازدهی فوق‌العاده‌ای دارد. بازیکن باید بدون برخورد با پرتوهای لیزر از مسیر عبور کند — دقیقاً مثل فیلم‌های جاسوسی. اگر به دنبال <strong className="text-white">خرید لیزر ماز</strong> هستید، محصولات فان‌تک با سنسورهای صنعتی و قابلیت تنظیم ۳ سطح دشواری، بهترین انتخاب هستند.
                            </p>
                            <p>
                                برای مشاهده <strong className="text-white">قیمت لیزر ماز</strong> و جزئیات فنی، به صفحه <Link href={`/${locale}/products/لیزر-ماز`} className="text-cyan-400 hover:underline font-bold">تجهیزات لیزر ماز فان‌تک</Link> مراجعه کنید.
                            </p>
                        </div>

                        {/* Features */}
                        <div className="grid sm:grid-cols-3 gap-4 mt-10">
                            {[
                                { t: 'تعامل فیزیکی و ذهنی', d: 'بازیکن باید همزمان از هوش و چابکی استفاده کند — تجربه‌ای فراتر از بازی‌های رایج.', Icon: BrainCircuit },
                                { t: 'قابلیت تکرار بالا', d: 'سیستم رکوردگیری باعث می‌شود بازیکنان برای بهبود رکورد بارها برگردند.', Icon: Trophy },
                                { t: 'فتوژنیک و وایرال', d: 'محیط تاریک با لیزرهای رنگی و مه غلیظ، محتوای عالی برای شبکه‌های اجتماعی می‌سازد.', Icon: Star }
                            ].map((c, i) => (
                                <div key={i} className="p-6 rounded-2xl bg-cyan-500/[0.03] border border-cyan-500/10 hover:border-cyan-500/20 transition-colors">
                                    <c.Icon className="w-7 h-7 text-cyan-400 mb-4" />
                                    <h4 className="font-bold text-white mb-2">{c.t}</h4>
                                    <p className="text-gray-500 text-sm leading-relaxed">{c.d}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ═══════ HORROR CINEMA ═══════ */}
                <section className="py-24">
                    <Divider />
                    <div className="pt-24">
                        <Heading id="horror" sub="نسل جدید سینماهای ۷ و ۹ بعدی تمام حواس پنج‌گانه مخاطب را درگیر می‌کنند.">
                            سینمای وحشت و اتاق‌های تعاملی
                        </Heading>

                        <div className="relative h-[350px] sm:h-[450px] w-full rounded-3xl overflow-hidden border border-white/[0.05] mb-10">
                            <Image src="/horrorcinema.webp" alt="سینما وحشت چند بعدی - تجهیزات شهربازی جدید" fill className="object-cover" sizes="100vw" />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-transparent" />
                        </div>

                        <div className="space-y-6 text-gray-300 text-[17px] leading-[2] text-justify">
                            <p>
                                <strong className="text-white">سینماهای ۷ بعدی و ۹ بعدی</strong> با اضافه کردن افکت‌های باد، پاشش آب، بوی خاص و حرکت صندلی، تجربه‌ای فراتر از تماشای فیلم ایجاد می‌کنند. این <strong className="text-white">تجهیزات شهربازی جدید</strong> یکی از پرطرفدارترین بخش‌های هر مرکز تفریحی هستند.
                            </p>
                            <p>
                                همچنین <strong className="text-white">خرید کلبه وحشت</strong> و راه‌اندازی <strong className="text-white">تونل وحشت شهربازی</strong> به صورت تعاملی (که بازیکن بر روند داستان تأثیر می‌گذارد) به شدت محبوب شده. برای <strong className="text-white">قیمت کلبه وحشت</strong> و <strong className="text-white">هزینه ساخت تونل وحشت</strong> به صفحه <Link href={`/${locale}/products/حریم-وحشت`} className="text-red-400 hover:underline font-bold">تجهیزات حریم وحشت</Link> مراجعه کنید.
                            </p>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4 mt-10">
                            {[
                                { t: 'سینمای ۷ بعدی', items: ['صندلی‌های متحرک هیدرولیک', 'افکت باد، آب و بو', 'عینک ۳بعدی', '۵۰+ فیلم اختصاصی'], Icon: Tv },
                                { t: 'کلبه وحشت تعاملی', items: ['سناریوی چندمسیره', 'افکت‌های نوری و صوتی', 'ربات‌های متحرک', 'تجربه غوطه‌ورانه'], Icon: Flame }
                            ].map((c, i) => (
                                <div key={i} className="p-6 rounded-2xl bg-red-500/[0.03] border border-red-500/10">
                                    <c.Icon className="w-7 h-7 text-red-400 mb-4" />
                                    <h4 className="font-bold text-white mb-3 text-lg">{c.t}</h4>
                                    <ul className="space-y-2">
                                        {c.items.map((item, j) => (
                                            <li key={j} className="flex items-center gap-2.5 text-sm text-gray-400">
                                                <CheckCircle className="w-3.5 h-3.5 text-red-400 shrink-0" />{item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ═══════ VR / AR ═══════ */}
                <section className="py-24">
                    <Divider />
                    <div className="pt-24">
                        <Heading id="vr-ar" sub="تکنولوژی VR صنعت شهربازی را دگرگون کرده است. از شبیه‌سازهای پرواز تا بازی‌های تیراندازی گروهی.">
                            واقعیت مجازی (VR) و واقعیت افزوده (AR)
                        </Heading>

                        <div className="space-y-6 text-gray-300 text-[17px] leading-[2] text-justify">
                            <p>
                                از شبیه‌سازهای ترن هوایی که در فضایی ۲ متری حس سقوط از ارتفاع ۱۰۰ متری را شبیه‌سازی می‌کنند تا <strong className="text-white">بازی‌های تیمی شهربازی</strong> تیراندازی گروهی در محیط‌های مجازی — VR یکی از سودآورترین <strong className="text-white">تجهیزات شهربازی مدرن</strong> است.
                            </p>
                        </div>

                        {/* Trend box */}
                        <div className="mt-10 p-7 sm:p-8 rounded-2xl bg-purple-500/[0.04] border border-purple-500/10">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-purple-500/10 flex items-center justify-center shrink-0 mt-1">
                                    <Glasses className="w-6 h-6 text-purple-400" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-[800] text-white mb-3">ترند ۲۰۲۶: Free Roam VR</h3>
                                    <p className="text-gray-400 text-[15px] leading-relaxed">
                                        بازیکنان دیگر به کابل متصل نیستند و آزادانه در سالن بزرگ حرکت می‌کنند. کامپیوترهای کوله‌پشتی یا سیستم‌های استریم وایرلس این آزادی عمل را ممکن ساخته‌اند. <strong className="text-white">تفریحات تیمی شهربازی</strong> با Free Roam VR به سطح کاملاً جدیدی از هیجان می‌رسند. فان‌تک پیشرو در ارائه زیرساخت‌های Free Roam در ایران است.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="grid sm:grid-cols-3 gap-4 mt-10">
                            {[
                                { t: 'شبیه‌ساز پرواز', d: 'صندلی ۳۶۰ درجه + هدست VR. درآمد روزانه ۲ میلیون تومان.', Icon: Gem },
                                { t: 'تیراندازی گروهی', d: 'تا ۸ بازیکن همزمان. دستگاه بازی گروهی محبوب شهربازی.', Icon: Target },
                                { t: 'ترن هوایی VR', d: 'حس سقوط از ارتفاع بدون نیاز به فضای بزرگ.', Icon: Zap }
                            ].map((c, i) => (
                                <div key={i} className="p-6 rounded-2xl bg-purple-500/[0.03] border border-purple-500/10">
                                    <c.Icon className="w-7 h-7 text-purple-400 mb-4" />
                                    <h4 className="font-bold text-white mb-2">{c.t}</h4>
                                    <p className="text-gray-500 text-sm leading-relaxed">{c.d}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ═══════ INTERACTIVE WALLS ═══════ */}
                <section className="py-24">
                    <Divider />
                    <div className="pt-24">
                        <Heading id="interactive" sub="تبدیل دیوارها و کف سالن به سطوح بازی تعاملی — یکی از هوشمندانه‌ترین روش‌های افزایش درآمد.">
                            دیوارها و کف‌های تعاملی (Interactive Projection)
                        </Heading>

                        <div className="relative h-[350px] sm:h-[450px] w-full rounded-3xl overflow-hidden border border-white/[0.05] mb-10">
                            <Image src="/modern-park-guide.webp" alt="بازی‌های تعاملی و دیجیتال - تجهیزات شهربازی مدرن" fill className="object-cover" sizes="100vw" />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-transparent" />
                        </div>

                        <div className="space-y-6 text-gray-300 text-[17px] leading-[2] text-justify">
                            <p>
                                با استفاده از پروژکتورهای هوشمند و سنسورهای لایدار (LiDAR)، کودکان می‌توانند با پرتاب توپ به دیوار امتیاز بگیرند یا با راه رفتن روی زمین، افکت‌های نوری ایجاد کنند. این <strong className="text-white">لوازم شهربازی</strong> استهلاک مکانیکی ندارند و محتوای آن‌ها به راحتی قابل تعویض است.
                            </p>
                            <p>
                                دیوارها و کف‌های تعاملی مکمل عالی برای بخش سافت‌پلی و سالن انتظار هستند. والدین در حین انتظار، کودکان مشغول بازی‌های دیجیتال می‌شوند — افزایش رضایت مشتری بدون هزینه اضافی اپراتور.
                            </p>
                        </div>
                    </div>
                </section>

                {/* ═══════ INVESTMENT ANALYSIS ═══════ */}
                <section className="py-24">
                    <Divider />
                    <div className="pt-24">
                        <Heading id="investment" sub="مقایسه دقیق هزینه اولیه، نگهداری و نرخ بازگشت سرمایه تجهیزات شهربازی مدرن و سنتی">
                            تحلیل هزینه و درآمد تجهیزات مدرن شهربازی
                        </Heading>

                        <p className="text-gray-300 text-[17px] leading-[2] text-justify mb-10">
                            شاید در نگاه اول، <strong className="text-white">قیمت تجهیزات شهربازی</strong> مدرن بالا به نظر برسد، اما با نگاهی به هزینه‌های جاری و درآمد، معادله کاملاً تغییر می‌کند. <strong className="text-white">تجهیزات سودآور شهربازی</strong> مدرن نرخ بازگشت سرمایه بسیار سریع‌تری از دستگاه‌های مکانیکی دارند:
                        </p>

                        {/* Comparison Table */}
                        <div className="overflow-x-auto rounded-2xl border border-white/[0.05] bg-[#111318]">
                            <table className="w-full text-right min-w-[700px]">
                                <thead>
                                    <tr className="bg-white/[0.025]">
                                        {['نوع تجهیزات', 'هزینه اولیه', 'هزینه نگهداری', 'نیاز به اپراتور', 'بازگشت سرمایه'].map((h, i) => (
                                            <th key={i} className="p-5 text-xs font-bold text-gray-500 border-b border-white/[0.04] uppercase tracking-wider">{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/[0.025]">
                                    {[
                                        { name: 'دستگاه مکانیکی (چرخ‌وفلک)', cost: 'بسیار بالا', maint: 'بالا (روغن‌کاری، قطعات)', op: 'بله (تخصصی)', roi: '۱۸–۲۴ ماه', highlight: false },
                                        { name: 'لیزر ماز', cost: 'متوسط', maint: 'بسیار پایین (فقط برق)', op: 'خیر (اتوماتیک)', roi: '۴–۸ ماه', highlight: true },
                                        { name: 'لیزرتگ (بازی گروهی)', cost: 'متوسط', maint: 'بسیار پایین', op: '۱ نفر', roi: '۶–۱۰ ماه', highlight: true },
                                        { name: 'سینمای ۷ بعدی', cost: 'متوسط–بالا', maint: 'متوسط', op: 'بله', roi: '۸–۱۲ ماه', highlight: false },
                                        { name: 'واقعیت مجازی (VR)', cost: 'متوسط', maint: 'پایین', op: '۱ نفر/۴ یونیت', roi: '۵–۹ ماه', highlight: false },
                                        { name: 'دیوار تعاملی', cost: 'پایین–متوسط', maint: 'بسیار پایین', op: 'خیر', roi: '۳–۶ ماه', highlight: true }
                                    ].map((r, i) => (
                                        <tr key={i} className={`hover:bg-white/[0.015] transition-colors ${r.highlight ? 'bg-cyan-500/[0.025]' : ''}`}>
                                            <td className={`p-5 font-bold text-sm ${r.highlight ? 'text-cyan-300' : 'text-white'}`}>{r.name}</td>
                                            <td className="p-5 text-sm text-gray-400">{r.cost}</td>
                                            <td className="p-5 text-sm text-gray-400">{r.maint}</td>
                                            <td className="p-5 text-sm text-gray-400">{r.op}</td>
                                            <td className={`p-5 text-sm font-bold ${r.highlight ? 'text-green-400' : 'text-gray-400'}`}>{r.roi}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="mt-6 p-5 rounded-xl bg-cyan-500/[0.04] border border-cyan-500/10 flex items-start gap-3">
                            <Sparkles className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                            <p className="text-cyan-300/90 text-sm leading-relaxed">
                                <strong>نتیجه:</strong> <strong className="text-cyan-200">تجهیزات شهربازی مدرن</strong> با هزینه نگهداری نزدیک به صفر و نرخ بازگشت سرمایه ۲ تا ۳ برابر سریع‌تر، انتخاب هوشمندانه‌تری برای <strong className="text-cyan-200">وسایل شهربازی برای سرمایه‌گذاری</strong> هستند.
                            </p>
                        </div>
                    </div>
                </section>

                {/* ═══════ FUTURE TRENDS ═══════ */}
                <section className="py-24">
                    <Divider />
                    <div className="pt-24">
                        <Heading id="future" sub="تکنولوژی‌هایی که تا ۲۰۲۶ صنعت تفریحات را دگرگون خواهند کرد.">
                            آینده تجهیزات شهربازی: ترندهای ۲۰۲۶
                        </Heading>

                        <div className="grid sm:grid-cols-2 gap-5">
                            {[
                                { t: 'هوش مصنوعی (AI) در بازی‌ها', d: 'بازی‌هایی که سطح دشواری را بر اساس مهارت بازیکن تنظیم می‌کنند. هر بار تجربه‌ای متفاوت.', Icon: BrainCircuit, color: 'cyan' },
                                { t: 'هولوگرام تعاملی', d: 'تصاویر سه‌بعدی معلق در هوا که بازیکن با آن‌ها تعامل فیزیکی دارد.', Icon: Sparkles, color: 'purple' },
                                { t: 'بازی‌های هپتیک', d: 'دستکش‌ها و جلیقه‌هایی که حس لمس، ضربه و دما را شبیه‌سازی می‌کنند.', Icon: Footprints, color: 'amber' },
                                { t: 'پارک‌های مختلط (Phygital)', d: 'ترکیب دنیای فیزیکی و دیجیتال. بازیکن در محیط واقعی با عناصر مجازی تعامل می‌کند.', Icon: Layers, color: 'green' }
                            ].map((c, i) => (
                                <div key={i} className={`p-7 rounded-2xl bg-${c.color}-500/[0.03] border border-${c.color}-500/10 hover:border-${c.color}-500/20 transition-colors`}>
                                    <c.Icon className={`w-8 h-8 text-${c.color}-400 mb-4`} />
                                    <h4 className="text-lg font-bold text-white mb-2">{c.t}</h4>
                                    <p className="text-gray-400 text-[15px] leading-relaxed">{c.d}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ═══════ WHY FUNTEC ═══════ */}
                <section className="py-24">
                    <Divider />
                    <div className="pt-24">
                        <Heading center sub="فان‌تک فقط فروشنده لوازم شهربازی نیست — پیشرو در تکنولوژی و شریک موفقیت شما در مدرن‌سازی.">
                            چرا فان‌تک بهترین تولید کننده تجهیزات شهربازی مدرن است؟
                        </Heading>

                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {[
                                { Icon: Factory, t: 'تولید داخلی', d: 'تمام تجهیزات شهربازی جدید در کارخانه فان‌تک تولید می‌شوند. خرید تجهیزات شهربازی با قیمت کارخانه.' },
                                { Icon: Cpu, t: 'R&D پیشرفته', d: 'تیم تحقیق و توسعه فان‌تک جدیدترین تکنولوژی‌های دنیا را بومی‌سازی می‌کند.' },
                                { Icon: ShieldCheck, t: 'گارانتی طلایی', d: 'تمام تجهیزات شهربازی مدرن ما ۱۲ تا ۲۴ ماه گارانتی تعویض قطعات دارند.' },
                                { Icon: Wrench, t: 'قطعات یدکی تضمینی', d: 'تأمین قطعات ۱۰ ساله. بدون وابستگی به واردات و مشکلات ارزی.' },
                                { Icon: MapPin, t: 'نصب سراسری', d: 'نصب رایگان در تهران و کرج. اعزام تکنسین به تمام شهرستان‌ها.' },
                                { Icon: HeartHandshake, t: 'مشاوره رایگان', d: 'از انتخاب تجهیزات تا طراحی پلان و طرح توجیهی. کنار شما هستیم.' },
                                { Icon: Award, t: 'تاییدیه استاندارد', d: 'تمام محصولات دارای تاییدیه ایمنی و کیفیت ملی هستند.' },
                                { Icon: Trophy, t: '۱۵+ سال تجربه', d: '۵۰+ شهربازی مدرن موفق در ایران و خاورمیانه.' },
                                { Icon: Users, t: 'آموزش جامع', d: 'آموزش رایگان اپراتور و تیم مدیریت. حضوری و ویدیویی.' }
                            ].map((c, i) => (
                                <div key={i} className="p-6 rounded-2xl bg-white/[0.015] border border-white/[0.04] hover:border-cyan-500/15 transition-colors group">
                                    <div className="w-10 h-10 rounded-xl bg-cyan-500/[0.08] flex items-center justify-center mb-4 group-hover:bg-cyan-500/15 transition-colors">
                                        <c.Icon className="w-5 h-5 text-cyan-400" />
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
                    <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#0d2137] via-[#0c1b2e] to-[#0a1628] border border-white/[0.05]">
                        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle,rgba(255,255,255,.3) 1px,transparent 1px)', backgroundSize: '22px 22px' }} />
                        <div className="relative p-8 sm:p-12 lg:p-16 grid lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 text-cyan-300 text-sm font-bold mb-6 border border-cyan-500/15">
                                    <Zap className="w-4 h-4" /> مدرن‌سازی شهربازی
                                </div>
                                <h2 className="text-3xl sm:text-4xl font-[900] text-white mb-6 leading-snug">
                                    آینده کسب‌وکار شما
                                    <br /><span className="text-cyan-400">امروز شروع می‌شود</span>
                                </h2>
                                <p className="text-[17px] text-gray-300 mb-8 leading-relaxed">
                                    رقابت در صنعت تفریحات هر روز سخت‌تر می‌شود. تنها راه بقا، همگام شدن با <strong className="text-white">تجهیزات شهربازی مدرن</strong> است. فان‌تک شهربازی شما را به مدرن‌ترین تکنولوژی مجهز می‌کند.
                                </p>
                                <ul className="space-y-3 mb-10">
                                    {['تکنولوژی ۲۰۲۶ بومی‌سازی‌شده', 'خدمات تعمیرات ۴۸ ساعته', 'طراحی ۳بعدی پلان رایگان', 'نصب و آموزش در محل', 'طرح توجیهی اختصاصی رایگان'].map((x, i) => (
                                        <li key={i} className="flex items-center gap-3 text-cyan-100 text-sm">
                                            <CheckCircle className="w-4 h-4 text-cyan-400 shrink-0" />{x}
                                        </li>
                                    ))}
                                </ul>
                                <div className="flex flex-col sm:flex-row gap-3">
                                    <button onClick={() => setShowPhoneModal(true)} className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-cyan-900 rounded-2xl font-[800] text-lg hover:bg-cyan-50 transition-colors">
                                        <Phone className="w-5 h-5" /> تماس با کارشناسان
                                    </button>
                                    <Link href={`/${locale}/catalogue`} className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-cyan-500/20 hover:bg-cyan-500/30 text-white rounded-2xl font-bold text-lg transition-colors border border-cyan-500/20">
                                        <Package className="w-5 h-5" /> کاتالوگ محصولات
                                    </Link>
                                </div>
                            </div>
                            <div className="hidden lg:block space-y-4">
                                {[
                                    { n: '۵۰+', l: 'شهربازی مدرن راه‌اندازی‌شده' },
                                    { n: '۱۵+', l: 'سال تجربه تولید' },
                                    { n: '۸۵٪', l: 'کاهش هزینه نگهداری' },
                                    { n: '۴ ماه', l: 'سریع‌ترین بازگشت سرمایه' }
                                ].map((s, i) => (
                                    <div key={i} className="flex items-center gap-5 p-5 rounded-2xl bg-white/[0.04] border border-white/[0.05]">
                                        <div className="text-[1.5rem] font-[900] text-cyan-400 w-24 text-center shrink-0">{s.n}</div>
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
                        <Heading center sub="پاسخ سوالات رایج درباره تجهیزات شهربازی مدرن، قیمت، گارانتی و سرمایه‌گذاری">
                            سوالات متداول تجهیزات مدرن شهربازی
                        </Heading>

                        <div className="space-y-3 max-w-3xl mx-auto">
                            {faqData.map((f, i) => (
                                <div key={i} className="rounded-2xl bg-[#111318] border border-white/[0.04] overflow-hidden">
                                    <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between p-5 sm:p-6 text-right hover:bg-white/[0.015] transition-colors">
                                        <span className="font-bold text-[15px] text-white leading-relaxed pl-4">{f.q}</span>
                                        <ChevronDown className={`w-5 h-5 text-gray-500 shrink-0 transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`} />
                                    </button>
                                    <div className={`overflow-hidden transition-all duration-300 ${openFaq === i ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'}`}>
                                        <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-gray-400 text-sm leading-relaxed border-t border-white/[0.04] pt-4">
                                            {f.a}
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
                            راهنمای جامع تجهیزات شهربازی مدرن و جدید
                        </Heading>

                        <article className="space-y-7 text-gray-300 text-[16px] leading-[2.1] text-justify">
                            <p>
                                <strong className="text-white">تجهیزات شهربازی مدرن</strong> شامل نسل جدیدی از <strong className="text-white">لوازم شهربازی</strong> هستند که بر پایه تکنولوژی‌های دیجیتال، واقعیت مجازی و هوش مصنوعی ساخته شده‌اند. <strong className="text-white">تجهیزات شهربازی جدید</strong> برخلاف دستگاه‌های مکانیکی سنتی، استهلاک بسیار پایین، هزینه نگهداری حداقلی و جذابیت بالاتری برای نسل‌های جدید دارند.
                            </p>

                            <h3 className="text-2xl font-[800] text-white !mt-12">خرید تجهیزات شهربازی مدرن از تولیدکننده</h3>
                            <p>
                                <strong className="text-white">خرید تجهیزات شهربازی</strong> مدرن از <strong className="text-white">تولید کننده تجهیزات شهربازی</strong> مانند فان‌تک، مزایای قابل‌توجهی دارد: <strong className="text-white">قیمت تجهیزات شهربازی</strong> ۲۰ تا ۳۰ درصد پایین‌تر، گارانتی مستقیم کارخانه، تأمین قطعات یدکی تضمینی و پشتیبانی فنی اختصاصی. <strong className="text-white">فروش تجهیزات شهربازی</strong> فان‌تک شامل مشاوره رایگان، طراحی پلان و آموزش تیم نیز می‌شود.
                            </p>

                            <h3 className="text-2xl font-[800] text-white !mt-12">بازی‌های گروهی و تیمی مدرن</h3>
                            <p>
                                <strong className="text-white">بازی‌های گروهی شهربازی</strong> مدرن مانند لیزرتگ، VR مالتی‌پلیر و لیزر ماز، <strong className="text-white">دستگاه‌های گروهی شهربازی</strong> پرسودی هستند. <strong className="text-white">بازی‌های تیمی شهربازی</strong> تجربه اجتماعی خلق می‌کنند که مشتریان حاضرند برایش چند برابر هزینه کنند. <strong className="text-white">تفریحات تیمی شهربازی</strong> برای تولد، تیم‌بیلدینگ سازمانی و گردشگری گروهی ایده‌آل هستند. <strong className="text-white">تجهیزات بازی گروهی</strong> فان‌تک با <strong className="text-white">خرید دستگاه بازی گروهی</strong> مستقیم از کارخانه در دسترس‌اند.
                            </p>

                            <h3 className="text-2xl font-[800] text-white !mt-12">تجهیزات شهربازی سرپوشیده مدرن</h3>
                            <p>
                                <strong className="text-white">تجهیزات شهربازی سرپوشیده</strong> مدرن نیاز به فضای بسیار کمتری نسبت به دستگاه‌های مکانیکی دارند. <strong className="text-white">خرید لوازم شهربازی</strong> مدرن امکان <strong className="text-white">راه اندازی شهربازی سرپوشیده</strong> در فضاهای ۱۰۰ متری مال‌ها و پاساژها را فراهم می‌کند. <strong className="text-white">قیمت لوازم شهربازی</strong> مدرن اگرچه ممکن است بالاتر باشد، اما <strong className="text-white">هزینه راه اندازی شهربازی</strong> کلی (شامل نگهداری و اپراتور) به‌مراتب پایین‌تر خواهد بود.
                            </p>

                            <h3 className="text-2xl font-[800] text-white !mt-12">سرمایه‌گذاری هوشمند در تجهیزات مدرن</h3>
                            <p>
                                <strong className="text-white">وسایل شهربازی برای سرمایه‌گذاری</strong> باید با دید بلندمدت انتخاب شوند. <strong className="text-white">تجهیزات سودآور شهربازی</strong> مدرن مانند لیزرتگ، لیزر ماز و VR با نرخ بازگشت سرمایه ۴ تا ۱۰ ماه، <strong className="text-white">بهترین بازی گروهی برای شهربازی</strong> از نظر سودآوری محسوب می‌شوند. <strong className="text-white">سرمایه لازم برای راه اندازی شهربازی</strong> مدرن بسته به متراژ و سطح تجهیزات از ۱.۵ تا ۶+ میلیارد تومان است.
                            </p>
                        </article>
                    </div>
                </section>

                {/* ═══════ FINAL CTA ═══════ */}
                <section className="py-10 pb-28">
                    <div className="relative rounded-3xl overflow-hidden">
                        <div className="absolute inset-0">
                            <Image src="/modern_amusement_news.webp" alt="مشاوره خرید تجهیزات شهربازی مدرن - فان‌تک" fill className="object-cover opacity-15" sizes="100vw" />
                            <div className="absolute inset-0 bg-gradient-to-br from-cyan-700/[0.92] via-blue-700/[0.92] to-indigo-800/[0.92]" />
                        </div>
                        <div className="relative p-8 sm:p-12 lg:p-16 text-center">
                            <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-white/15 flex items-center justify-center">
                                <Zap className="w-8 h-8 text-white" />
                            </div>
                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-[900] mb-5 text-white leading-snug">
                                شهربازی خود را مدرن کنید
                            </h2>
                            <p className="text-lg text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed">
                                <strong className="text-white">خرید تجهیزات شهربازی با قیمت کارخانه</strong> + مشاوره رایگان مدرن‌سازی + طرح توجیهی اختصاصی. <strong className="text-white">تولید کننده تجهیزات شهربازی</strong> فان‌تک آماده خدمت‌رسانی است.
                            </p>
                            <div className="flex flex-wrap justify-center gap-2.5 mb-10">
                                {['تکنولوژی ۲۰۲۶', 'قیمت کارخانه', 'گارانتی طلایی', 'نصب رایگان', 'مشاوره رایگان', 'خرید اقساطی'].map((t, i) => (
                                    <div key={i} className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 text-sm text-white">
                                        <CheckCircle className="w-3.5 h-3.5 text-cyan-300 shrink-0" />{t}
                                    </div>
                                ))}
                            </div>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <button onClick={() => setShowPhoneModal(true)} className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-cyan-700 rounded-2xl font-[800] text-lg shadow-xl hover:bg-cyan-50 transition-colors">
                                    <Phone className="w-5 h-5" /> تماس با کارشناسان
                                </button>
                                <Link href={`/${locale}/products/لیزر-ماز`} className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white/10 hover:bg-white/20 rounded-2xl font-bold text-lg transition-colors text-white border border-white/20">
                                    <Target className="w-5 h-5" /> مشاهده لیزر ماز
                                </Link>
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
                        themeColor="#06b6d4"
                    />
                )}
            </AnimatePresence>
            <style jsx global>{`
                body {
                    margin: 0;
                    background-color: #09090b;
                    color: #e5e7eb; /* gray-200 */
                    direction: rtl;
                }
            `}</style>
        </div>
    );
};

export default ModernAmusement;
