"use client"

import React, { useRef, useState, useEffect } from 'react'
import Image from 'next/image'
import { getUrl } from '@/lib/utils'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import {
    ShieldCheck,
    TrendingUp,
    ChevronLeft,
    ArrowRight,
    BookOpen,
    HelpCircle,
    PlayCircle,
    Clock,
    Calendar,
    Share2,
    CheckCircle2,
    CheckCircle,
    Star,
    Quote,
    Zap,
    Target,
    Users,
    Banknote,
    MapPin,
    Lightbulb,
    Phone,
    Rocket,
    Package,
    BadgeCheck
} from 'lucide-react'
import PhoneModal from '@/app/components/PhoneModal/PhoneModal'

const KidsPlayCenterGuide = ({ locale = 'fa' }) => {
    const [isMounted, setIsMounted] = useState(false)
    const [showPhoneModal, setShowPhoneModal] = useState(false)
    const { t: tProducts } = useTranslation('products')

    useEffect(() => {
        setIsMounted(true)
    }, [])

    return (
        <article dir="rtl" className="min-h-screen bg-slate-950 text-slate-200 pb-24 selection:bg-pink-500 selection:text-white">
            {/* ═══════════════════════════════════════════════════════════════════
          HERO SECTION
      ═══════════════════════════════════════════════════════════════════ */}
            <header className="relative w-full h-[70vh] min-h-[600px] flex items-end pb-20 overflow-hidden bg-slate-900">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/modern-park-guide.webp"
                        alt="راهنمای جامع خرید تجهیزات خانه کودک و تاسیس شهربازی"
                        fill
                        className="object-cover opacity-30 scale-105 saturate-150"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
                    <div className="absolute inset-0 bg-[url('/stars.webp')] opacity-20 animate-pulse" />
                </div>

                <div className="container relative z-10 mx-auto px-6">
                    <div className="max-w-5xl">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                        >
                            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-pink-500/10 border border-pink-500/30 backdrop-blur-md mb-8 shadow-[0_0_20px_rgba(236,72,153,0.3)]">
                                <span className="w-2.5 h-2.5 rounded-full bg-pink-500 animate-ping" />
                                <span className="text-sm font-bold text-pink-300 tracking-wide">جامع‌ترین مقاله تخصصی ۱۴۰۵</span>
                            </div>

                            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-[1.3] mb-8 tracking-tight">
                                صفر تا صد راه‌اندازی و <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 drop-shadow-sm">
                                    خرید تجهیزات خانه کودک
                                </span>
                            </h1>

                            <div className="flex flex-wrap items-center gap-6 text-slate-400 font-bold text-sm bg-slate-900/50 p-4 rounded-2xl border border-slate-800 backdrop-blur-sm w-fit">
                                <div className="flex items-center gap-2">
                                    <Clock className="w-5 h-5 text-yellow-400" />
                                    <span>زمان مطالعه: ۲۵ دقیقه</span>
                                </div>
                                <div className="w-1.5 h-1.5 bg-slate-600 rounded-full" />
                                <div className="flex items-center gap-2">
                                    <Calendar className="w-5 h-5 text-pink-400" />
                                    <span>بروزرسانی: بهمن ۱۴۰۵</span>
                                </div>
                                <div className="w-1.5 h-1.5 bg-slate-600 rounded-full" />
                                <div className="flex items-center gap-2">
                                    <Users className="w-5 h-5 text-cyan-400" />
                                    <span>مخاطب: سرمایه‌گذاران</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </header>

            {/* ═══════════════════════════════════════════════════════════════════
          BREADCRUMB & NAVIGATION
      ═══════════════════════════════════════════════════════════════════ */}
            <div className="sticky top-0 z-30 bg-slate-950/80 backdrop-blur-lg border-b border-slate-800 py-4 mb-16 shadow-lg">
                <div className="container mx-auto px-6 flex items-center justify-between">
                    <nav className="flex items-center gap-3 text-sm font-bold text-slate-500 overflow-x-auto whitespace-nowrap pb-1 md:pb-0">
                        <Link href={`/${locale}`} className="hover:text-pink-400 transition-colors">خانه</Link>
                        <ChevronLeft className="w-4 h-4" />
                        <Link href={getUrl(locale, '/blog')} className="hover:text-pink-400 transition-colors">بلاگ</Link>
                        <ChevronLeft className="w-4 h-4" />
                        <span className="text-slate-200 border-b-2 border-yellow-400 pb-0.5">راهنمای خانه کودک</span>
                    </nav>

                    <Link
                        href={`/${locale}/products/%D8%AE%D8%A7%D9%86%D9%87-%DA%A9%D9%88%D8%AF%DA%A9`}
                        className="hidden md:flex items-center gap-2 bg-gradient-to-r from-pink-600 to-purple-600 text-white px-6 py-2.5 rounded-xl text-sm font-black shadow-lg shadow-pink-600/20 hover:shadow-pink-600/40 hover:scale-105 transition-all"
                    >
                        <Zap className="w-4 h-4 fill-white" />
                        مشاهده محصولات و قیمت
                    </Link>
                </div>
            </div>

            {/* ═══════════════════════════════════════════════════════════════════
          MAIN CONTENT
      ═══════════════════════════════════════════════════════════════════ */}
            <div className="container mx-auto px-6 max-w-5xl">
                <div className="flex flex-col gap-16">

                    {/* INTRODUCTION */}
                    <section className="relative">
                        <div className="absolute -right-10 -top-10 w-32 h-32 bg-yellow-400/10 rounded-full blur-3xl rounded-full" />
                        <div className="bg-slate-900 border border-slate-800 p-8 md:p-12 rounded-[2.5rem] relative overflow-hidden group hover:border-pink-500/30 transition-all duration-500">
                            <Quote className="absolute right-8 top-8 w-16 h-16 text-slate-800 rotate-180 z-0 group-hover:text-pink-500/10 transition-colors" />
                            <h2 className="text-2xl md:text-3xl font-black text-white mb-6 relative z-10 leading-relaxed">
                                انقلاب در صنعت تفریحات کودکان؛ چرا <span className="text-yellow-400">خانه کودک</span> سودآورترین سرمایه‌گذاری سال‌های اخیر است؟
                            </h2>
                            <p className="text-lg leading-[2] text-slate-400 relative z-10 text-justify">
                                در دهه‌های گذشته، حیاط‌های بزرگ و بازی‌های خیابانی بخش جدایی‌ناپذیر کودکی بودند. اما امروز، با رشد آپارتمان‌نشینی و تغییر سبک زندگی شهری، کودکان ما از فضای کافی برای تخلیه انرژی محروم شده‌اند. این «کمبود فضا» دقیقاً همان‌جایی است که «فرصت طلایی» برای شما به عنوان سرمایه‌گذار شکل می‌گیرد. <strong>تجهیزات خانه کودک</strong> دیگر لوکس نیستند؛ بلکه یک ضرورت حیاتی برای سلامت جامعه محسوب می‌شوند. والدینی که نگران امنیت و رشد مهارت‌های فرزندشان هستند، حاضرند بخش قابل توجهی از درآمد ماهانه خود را صرف محیط‌های استاندارد و آموزشی کنند. در این مقاله جامع، ما در فان‌تک (FunTec) تجربیات ۲۰ ساله خود در تولید و تجهیز بیش از ۵۰۰ مرکز بازی در سراسر ایران را در اختیار شما قرار می‌دهیم.
                            </p>
                        </div>
                    </section>

                    {/* TABLE OF CONTENTS - VISUAL */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[
                            { icon: <ShieldCheck />, title: "استاندارد و ایمنی", color: "text-emerald-400", bg: "bg-emerald-400/5", border: "border-emerald-400/20" },
                            { icon: <Banknote />, title: "تحلیل سودآوری", color: "text-yellow-400", bg: "bg-yellow-400/5", border: "border-yellow-400/20" },
                            { icon: <Target />, title: "لیست تجهیزات", color: "text-purple-400", bg: "bg-purple-400/5", border: "border-purple-400/20" },
                            { icon: <MapPin />, title: "انتخاب ملک", color: "text-blue-400", bg: "bg-blue-400/5", border: "border-blue-400/20" },
                        ].map((item, idx) => (
                            <a href={`#sec-${idx}`} key={idx} className={`flex flex-col items-center justify-center p-6 rounded-3xl border ${item.border} ${item.bg} hover:bg-slate-800 transition-all cursor-pointer group`}>
                                <div className={`mb-3 p-3 rounded-2xl bg-slate-900 ${item.color} group-hover:scale-110 transition-transform`}>{item.icon}</div>
                                <span className="font-bold text-slate-300 text-sm">{item.title}</span>
                            </a>
                        ))}
                    </div>

                    {/* SECTION 1: SAFETY FIRST */}
                    <section id="sec-0" className="prose prose-invert prose-lg max-w-none">
                        <h2 className="text-3xl md:text-4xl font-black text-white mb-8 flex items-center gap-4 border-r-4 border-emerald-500 pr-5">
                            <span className="text-emerald-500">۱.</span>
                            استاندارد ملی: خط قرمز راه‌اندازی خانه کودک
                        </h2>
                        <p>
                            بزرگ‌ترین کابوس یک مدیر خانه کودک چیست؟ "حادثه". یک خراش کوچک روی دست کودک می‌تواند اعتبار سال‌ها تلاش شما را در یک لحظه نابود کند. به همین دلیل، در <strong>خرید لوازم خانه کودک</strong>، زیبایی اولویت دوم است؛ اولویت اول و مطلق، <strong>استاندارد و ایمنی</strong> است. سازمان ملی استاندارد ایران با کد ISIRI 11389 قوانین سخت‌گیرانه‌ای برای تجهیزات زمین بازی وضع کرده است.
                        </p>

                        <div className="bg-emerald-950/30 border border-emerald-900/50 p-6 rounded-3xl my-8">
                            <h4 className="text-emerald-400 font-black text-xl mb-4 flex items-center gap-2">
                                <CheckCircle2 className="w-6 h-6" />
                                چک‌لیست ایمنی تجهیزات فان‌تک
                            </h4>
                            <ul className="grid md:grid-cols-2 gap-4 list-none p-0 m-0">
                                {[
                                    "پوشش تمام سطوح فلزی با فوم سرد تزریقی و روکش چرم ضدحساسیت",
                                    "استفاده از بست‌های کمربندی مخفی و درپوش‌های پلاستیکی",
                                    "تست سقوط (Drop Test) برای تمامی کفپوش‌های تاتامی و گرانولی",
                                    "عدم استفاده از زوایای تند (Sharp Edges) در طراحی سازه‌های چوبی و ام‌دی‌اف",
                                    "استفاده از رنگ‌های پلی‌اورتان غیرسمی (Non-toxic) مطابق استاندارد اسباب‌بازی",
                                    "تحمل وزن حداقل ۱۵۰ کیلوگرم برای سازه‌های سافت‌پلی در هر متر مربع"
                                ].map((li, i) => (
                                    <li key={i} className="flex items-start gap-3 text-slate-300 text-sm font-bold bg-emerald-900/10 p-3 rounded-xl border border-emerald-500/10">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 flex-shrink-0" />
                                        {li}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <p>
                            ما در فان‌تک مفتخریم که تمامی محصولاتمان، از جمله <strong>سرسره‌های‌ بادی</strong>، <strong>استخرهای توپ</strong> و <strong>ترامپولین‌ها</strong>، دارای پلاک استاندارد و دفترچه محاسباتی مورد تایید بازرسان استاندارد هستند. خیالتان از بابت مجوزها راحت باشد.
                        </p>
                    </section>

                    {/* IMAGE BLOCK 1 */}
                    <div className="relative h-[400px] md:h-[500px] rounded-[3rem] overflow-hidden border-4 border-slate-800 shadow-2xl group">
                        <Image src="/modern-park-guide.webp" alt="خانه کودک استاندارد با ایمنی بالا" fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
                        <div className="absolute bottom-8 right-8 text-white max-w-lg">
                            <span className="bg-emerald-600 text-white px-3 py-1 rounded-lg text-xs font-bold mb-2 inline-block shadow-lg">نمونه پروژه اجرا شده</span>
                            <h4 className="text-2xl font-black mb-2">طراحی ارگونومیک و ایمن</h4>
                            <p className="text-sm opacity-80">تمامی فضاها با ضربه‌گیرهای استاندارد پوشیده شده‌اند تا کودکان با آزادی کامل بدوند و بازی کنند.</p>
                        </div>
                    </div>

                    {/* SECTION 2: PROFITABILITY */}
                    <section id="sec-1" className="prose prose-invert prose-lg max-w-none pt-12">
                        <h2 className="text-3xl md:text-4xl font-black text-white mb-8 flex items-center gap-4 border-r-4 border-yellow-500 pr-5">
                            <span className="text-yellow-500">۲.</span>
                            ماشین چاپ پول: چرا این بیزینس شکست‌ناپذیر است؟
                        </h2>
                        <p>
                            شاید با خود بگویید "آیا سرمایه‌گذاری در خانه کودک بازگشت دارد؟". پاسخ کوتاه "بله" است. اما بیایید با اعداد صحبت کنیم. صنعت تفریحات کودکان یکی از معدود صنایعی است که حتی در دوران رکود اقتصادی هم رشد می‌کند. چرا؟ چون والدین شاید از هزینه لباس یا رستوران خود کم کنند، اما از شادی و آموزش فرزندشان خیر.
                        </p>

                        <div className="grid md:grid-cols-3 gap-6 my-10">
                            <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 hover:border-yellow-400/50 transition-all group">
                                <div className="w-14 h-14 bg-yellow-400/10 rounded-2xl flex items-center justify-center text-yellow-400 mb-4 group-hover:scale-110 transition-transform">
                                    <TrendingUp className="w-8 h-8" />
                                </div>
                                <h4 className="text-xl font-bold text-white mb-2">بازگشت سرمایه سریع</h4>
                                <p className="text-sm text-slate-400">میانگین زمان بازگشت سرمایه (ROI) در خانه‌های کودک بین ۸ تا ۱۲ ماه است که در مقایسه با مسکن یا طلا فوق‌العاده است.</p>
                            </div>

                            <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 hover:border-pink-400/50 transition-all group">
                                <div className="w-14 h-14 bg-pink-400/10 rounded-2xl flex items-center justify-center text-pink-400 mb-4 group-hover:scale-110 transition-transform">
                                    <Users className="w-8 h-8" />
                                </div>
                                <h4 className="text-xl font-bold text-white mb-2">مشتریان وفادار</h4>
                                <p className="text-sm text-slate-400">کودکان عاشق تکرار هستند. اگر یک بار تجربه خوبی بسازید، آن‌ها والدین خود را مجبور می‌کنند هر هفته بازگردند. مدل درآمدی "تکرارشونده" (Recurring) قدرت اصلی این کار است.</p>
                            </div>

                            <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 hover:border-purple-400/50 transition-all group">
                                <div className="w-14 h-14 bg-purple-400/10 rounded-2xl flex items-center justify-center text-purple-400 mb-4 group-hover:scale-110 transition-transform">
                                    <Banknote className="w-8 h-8" />
                                </div>
                                <h4 className="text-xl font-bold text-white mb-2">درآمد جانبی بالا</h4>
                                <p className="text-sm text-slate-400">فقط بلیط ورودی نیست! برگزاری جشن تولد، بوفه خوراکی‌های سالم، عکاسی از کودکان و گریم صورت می‌تواند تا ۴۰٪ به درآمد خالص شما اضافه کند.</p>
                            </div>
                        </div>

                        <p className="text-lg font-medium text-yellow-100/80 bg-slate-900 p-6 rounded-2xl border-l-4 border-yellow-500">
                            <Lightbulb className="inline-block w-6 h-6 ml-2 text-yellow-500 mb-1" />
                            <strong>نکته طلایی مشاوران فان‌تک:</strong> سودآورترین خانه‌های کودک آن‌هایی هستند که بر روی "بازی‌های تعاملی و مهارتی" تمرکز کرده‌اند، نه صرفاً بازی‌های هیجانی. والدین امروزی به دنبال "آموزش در حین بازی" (Edutainment) هستند.
                        </p>
                    </section>

                    {/* SECTION 3: EQUIPMENT LIST */}
                    <section id="sec-2" className="pt-12">
                        <div className="bg-gradient-to-br from-pink-900/40 to-purple-900/40 border border-white/10 p-8 md:p-12 rounded-[3.5rem] relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-full h-full bg-[url('/curved.webp')] opacity-10 bg-repeat mix-blend-overlay" />

                            <h2 className="text-3xl md:text-5xl font-black text-white mb-10 text-center relative z-10">
                                سبد خرید جادویی: لیست <span className="text-pink-400">تجهیزات ضروری</span>
                            </h2>

                            <div className="grid md:grid-cols-2 gap-12 relative z-10">
                                <div className="space-y-8">
                                    <div>
                                        <h3 className="text-2xl font-black text-pink-300 mb-4 flex items-center gap-3">
                                            <span className="w-8 h-8 rounded-full bg-pink-500 flex items-center justify-center text-white text-sm">A</span>
                                            سازه ماجراجویی (Soft Play)
                                        </h3>
                                        <p className="text-slate-300 leading-loose mb-4">
                                            قلب تپنده هر خانه کودک! سازه‌ای چند طبقه شامل سرسره‌های تونلی، پل‌های معلق، استخر توپ و موانع فومی. این سازه حجم زیادی از کودکان را در خود جای می‌دهد و به دلیل ارتفاع، از فضای عمودی ملک شما بهترین استفاده را می‌کند.
                                        </p>
                                        <ul className="grid grid-cols-2 gap-2 text-sm text-slate-400">
                                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-pink-500 rounded-full" />سرسره اسپیرال</li>
                                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-pink-500 rounded-full" />ترامپولین داخلی</li>
                                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-pink-500 rounded-full" />پنل‌های مارپیچ</li>
                                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-pink-500 rounded-full" />تونل‌های شفاف</li>
                                        </ul>
                                    </div>

                                    <div className="relative h-64 rounded-3xl overflow-hidden border-2 border-white/10 shadow-lg">
                                        <Image src="/kids-club-softplay.webp" alt="سازه سافت پلی خانه کودک" fill className="object-cover" />
                                    </div>
                                </div>

                                <div className="space-y-8">
                                    <div>
                                        <h3 className="text-2xl font-black text-yellow-300 mb-4 flex items-center gap-3">
                                            <span className="w-8 h-8 rounded-full bg-yellow-500 flex items-center justify-center text-slate-900 text-sm">B</span>
                                            جرثقیل دستی کودکان (Sand/Ball Crane)
                                        </h3>
                                        <p className="text-slate-300 leading-loose mb-4">
                                            محصولی که فروش شما را منفجر می‌کند! <strong>جرثقیل دستی کودکان</strong> یک شبیه‌ساز واقعی از دستگاه‌های صنعتی است که با نیروی مکانیکی دست کودک (بدون برق خطرناک) کار می‌کند. این دستگاه هماهنگی چشم و دست (Hand-Eye Coordination) را به شدت تقویت می‌کند و کودکان ساعت‌ها پای آن میخکوب می‌شوند.
                                        </p>
                                        <div className="bg-slate-900/50 p-4 rounded-2xl border border-white/5">
                                            <p className="text-xs text-slate-400 text-justify">
                                                <strong>مزیت رقابتی:</strong> برخلاف بازی‌های دیجیتالی که کودک را تنبل می‌کنند، این دستگاه فعالیت فیزیکی و فکری همزمان می‌طلبد. وجود یک جفت جرثقیل در بخش شنی یا استخر توپ، جذابیت بصری مرکز شما را دوچندان می‌کند.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="relative h-64 rounded-3xl overflow-hidden border-2 border-white/10 shadow-lg">
                                        {/* Using existing placeholder or softplay if specific crane image absent */}
                                        <Image src="/modern-park-guide.webp" alt="جرثقیل دستی کودکان مکانیکی" fill className="object-cover" />
                                    </div>
                                </div>
                            </div>

                            <div className="mt-12 pt-12 border-t border-white/10">
                                <h3 className="text-2xl font-black text-white mb-6">سایر تجهیزات مکمل و پولساز:</h3>
                                <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
                                    {[
                                        { t: "پیست ماشین‌پایی", d: "برای تخلیه انرژی فیزیکی و مسابقه" },
                                        { t: "دیوار لگو (Lego Wall)", d: "پرورش خلاقیت و مهارت ساختن" },
                                        { t: "یونیت مشاغل", d: "آشپزخانه، پمپ بنزین و سوپرمارکت کودک" },
                                        { t: "میزهای هوشمند لمسی", d: "بازی‌های فکری گروهی دیجیتال" }
                                    ].map((it, idx) => (
                                        <div key={idx} className="bg-slate-900/40 p-5 rounded-2xl border border-white/5 hover:bg-slate-900/60 transition-colors">
                                            <h5 className="font-bold text-pink-300 mb-2">{it.t}</h5>
                                            <p className="text-xs text-slate-400">{it.d}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                        </div>
                    </section>

                    {/* SECTION 4: LOCATION & SETUP */}
                    <section id="sec-3" className="prose prose-invert prose-lg max-w-none pt-12">
                        <h2 className="text-3xl md:text-4xl font-black text-white mb-8 flex items-center gap-4 border-r-4 border-blue-500 pr-5">
                            <span className="text-blue-500">۳.</span>
                            راهنمای انتخاب ملک و طراحی پلان
                        </h2>
                        <p>
                            بسیاری از سرمایه‌گذاران ابتدا وسایل را می‌خرند و سپس دنبال جا می‌گردند! این بزرگترین اشتباه ممکن است. <strong>خرید وسایل خانه کودک</strong> باید دقیقاً بر اساس ابعاد و نقشه ملک شما انجام شود (Custom Design). اما یک ملک ایده‌آل چه ویژگی‌هایی دارد؟
                        </p>

                        <ul className="space-y-4 list-none p-0 mt-6">
                            {[
                                { title: "ارتفاع سقف", desc: "حداقل ۲.۸ متر برای نصب سازه‌های دو طبقه استاندارد ضروری است. ارتفاع بیشتر = هیجان بیشتر." },
                                { title: "تهویه مطبوع", desc: "بوی نامطبوع عرق در تابستان می‌تواند مشتریان را فراری دهد. سیستم تهویه قوی حیاتی است." },
                                { title: "دسترسی و پارکینگ", desc: "مادران معمولاً با کالسکه یا خودرو شخصی می‌آیند. پله‌های زیاد بدون آسانسور سم است." },
                                { title: "دید بصری (Visibility)", desc: "پنجره‌های قدی رو به خیابان یا قرارگیری در طبقه همکف پاساژ‌ها بهترین تبلیغ رایگان است." }
                            ].map((item, i) => (
                                <li key={i} className="flex gap-4 items-start bg-slate-900 p-4 rounded-2xl border border-slate-800">
                                    <span className="bg-blue-500/10 text-blue-400 w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm shrink-0">{i + 1}</span>
                                    <div>
                                        <strong className="text-slate-200 block mb-1">{item.title}</strong>
                                        <span className="text-sm text-slate-500">{item.desc}</span>
                                    </div>
                                </li>
                            ))}
                        </ul>

                        <div className="mt-10 bg-blue-900/20 border-l-4 border-blue-500 p-6 rounded-r-2xl">
                            <h4 className="text-blue-300 font-bold mb-2">خدمات طراحی پلان رایگان فان‌تک</h4>
                            <p className="text-sm text-slate-300 mb-4">
                                تیم مهندسی فان‌تک قبل از هر خریدی، نقشه ملک شما را دریافت کرده و یک طراحی سه‌بعدی (3D) کاملاً رایگان ارائه می‌دهد. ما به شما نشان می‌دهیم چطور از هر سانتیمتر فضا پول دربیاورید و نقاط کور (Dead Zones) را به حداقل برسانید.
                            </p>
                            <Link href={`/${locale}/contact`} className="text-blue-400 text-sm font-bold hover:text-blue-300 flex items-center gap-1">
                                درخواست مشاوره و طراحی <ChevronLeft className="w-4 h-4" />
                            </Link>
                        </div>
                    </section>

                    {/* Final CTA - Product Style */}
                    <section className="py-24">
                        <div className="mx-auto max-w-5xl">
                            <motion.div
                                initial={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="relative rounded-[2rem] overflow-hidden"
                            >
                                <div className="absolute inset-0">
                                    <Image
                                        src="/kids-club-softplay.webp"
                                        alt="مشاوره رایگان خرید تجهیزات خانه کودک و راه‌اندازی مرکز بازی - فان‌تک"
                                        fill
                                        className="object-cover"
                                        sizes="100vw"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-br from-pink-600/95 via-rose-600/95 to-purple-600/90" />
                                </div>

                                <div className="relative p-10 sm:p-16 text-center">
                                    <div className="w-20 h-20 mx-auto mb-6 rounded-3xl bg-white/20 backdrop-blur flex items-center justify-center">
                                        <Rocket className="w-10 h-10 text-white" />
                                    </div>

                                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4 leading-tight">
                                        آماده شروع کسب‌وکار پرسود هستید؟
                                    </h2>

                                    <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto font-medium leading-relaxed">
                                        همین امروز با کارشناسان فان‌تک تماس بگیرید و <strong>مشاوره رایگان</strong>، <strong>کاتالوگ PDF</strong> و <strong>طراحی پلان اختصاصی</strong> دریافت کنید
                                    </p>

                                    <div className="flex flex-wrap justify-center gap-3 mb-8">
                                        {['مشاوره رایگان', 'کاتالوگ محصولات', 'طراحی پلان رایگان', 'پیش‌فاکتور آنلاین'].map((text, i) => (
                                            <div key={i} className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-sm font-bold text-white border border-white/10">
                                                <CheckCircle className="w-4 h-4 text-pink-300" />
                                                <span>{text}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                        <button
                                            onClick={() => setShowPhoneModal(true)}
                                            className="inline-flex items-center justify-center gap-3 px-8 py-5 bg-white text-pink-700/90 rounded-2xl font-black text-xl shadow-2xl hover:bg-pink-50 transition-all hover:-translate-y-1"
                                        >
                                            <Phone className="w-6 h-6 fill-current" />
                                            تماس با واحد فروش
                                        </button>
                                        <Link
                                            href={`/${locale}/products/%D8%AE%D8%A7%D9%86%D9%87-%DA%A9%D9%88%D8%AF%DA%A9`}
                                            className="inline-flex items-center justify-center gap-3 px-8 py-5 bg-pink-500 hover:bg-pink-400 text-white rounded-2xl font-black text-xl shadow-2xl transition-all hover:-translate-y-1"
                                        >
                                            <Package className="w-6 h-6" />
                                            مشاهده لیست قیمت
                                        </Link>
                                    </div>

                                    <p className="mt-8 text-xs text-white/50 font-medium">
                                        * امکان خرید اقساطی برای پروژه‌های بالای ۵۰۰ میلیون تومان فراهم است.
                                    </p>
                                </div>
                            </motion.div>
                        </div>
                    </section>

                </div>
            </div>

            <AnimatePresence>
                {isMounted && showPhoneModal && (
                    <PhoneModal
                        onClose={() => setShowPhoneModal(false)}
                        locale={locale}
                        themeColor="#ec4899"
                    />
                )}
            </AnimatePresence>
            <style jsx global>{`
                body {
                    margin: 0;
                    background-color: #020617; /* slate-950 */
                    color: #e2e8f0; /* slate-200 */
                    direction: rtl;
                }
            `}</style>
        </article>
    )
}

export default KidsPlayCenterGuide;
