"use client"

import { getUrl } from '@/lib/utils'
import { Spotlight, ProductHero, ProductFAQ } from '../_detail/Sections'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Baby, ShieldCheck, Zap, ChevronLeft, Phone, Heart, Target, BadgeCheck, TrendingUp, Play, Star, Crown, CheckCircle2, CheckCircle, ArrowDown, Rocket, Package } from 'lucide-react'
import PhoneModal from '../../../components/PhoneModal/PhoneModal'

const KidsPlayPage = ({ locale = 'fa' }) => {
    const [isMounted, setIsMounted] = useState(false)
    const [showPhoneModal, setShowPhoneModal] = useState(false)
    const { t: tProducts } = useTranslation('products')

    useEffect(() => {
        setIsMounted(true)
    }, [])

    const features = [
        {
            title: 'استاندارد و ایمنی',
            desc: 'دارای نشان ملی استاندارد برای تمام تجهیزات خانه کودک',
            icon: <ShieldCheck className="h-8 w-8" />,
            color: 'text-emerald-400',
            bg: 'bg-emerald-400/10',
            border: 'border-emerald-400/20'
        },
        {
            title: 'پرورش مهارت',
            desc: 'تجهیزات مناسب کودکان برای رشد خلاقیت و هوش هیجانی',
            icon: <Heart className="h-8 w-8" />,
            color: 'text-pink-400',
            bg: 'bg-pink-400/10',
            border: 'border-pink-400/20'
        },
        {
            title: 'سودآوری بالا',
            desc: 'وسایل شهربازی برای سرمایه گذاری مطمئن و زودبازده',
            icon: <TrendingUp className="h-8 w-8" />,
            color: 'text-yellow-400',
            bg: 'bg-yellow-400/10',
            border: 'border-yellow-400/20'
        },
        {
            title: 'بدون واسطه',
            desc: 'خرید لوازم خانه کودک مستقیم از تولید کننده خانه کودک',
            icon: <BadgeCheck className="h-8 w-8" />,
            color: 'text-blue-400',
            bg: 'bg-blue-400/10',
            border: 'border-blue-400/20'
        }
    ]

    const packages = [
        {
            name: 'پکیج اقتصادی (نغمه)',
            price: 'شروع از ۵۵۰ میلیون',
            target: 'مناسب فضاهای کوچک ۴۰ تا ۶۰ متر',
            features: [
                'سازه سافت پلی استاندارد (لوازم خانه کودک)',
                'استخر توپ ۳×۳ ایمن',
                'کف‌پوش تاتامی ۲۰ میل درجه یک',
                'تجهیزات مناسب کودکان نوپا'
            ],
            color: 'border-slate-700 bg-slate-900',
            btnColor: 'bg-slate-700 hover:bg-slate-600',
            icon: <Baby className="w-6 h-6" />
        },
        {
            name: 'پکیج حرفه‌ای (آوا)',
            price: 'شروع از ۹۵۰ میلیون',
            target: 'فضاهای متوسط ۱۰۰ تا ۱۵۰ متر',
            features: [
                'جرثقیل دستی کودکان (۲ عدد)',
                'دستگاه های خانه کودک مدرن',
                'ترامپولین ۴ تخته استاندارد',
                'دیوارهای تعاملی و بازی های گروهی شهربازی'
            ],
            color: 'border-pink-500/50 bg-gradient-to-b from-slate-900 to-pink-900/20',
            btnColor: 'bg-pink-600 hover:bg-pink-500',
            popular: true,
            icon: <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
        },
        {
            name: 'پکیج VIP (رویال)',
            price: 'طراحی اختصاصی',
            target: 'مراکز تجاری بزرگ بالای ۲۰۰ متر',
            features: [
                'لاین‌های ماجراجویی کامل',
                'خرید تجهیزات شهربازی سنگین',
                'سینما ۵ بعدی کودکان',
                'اتوماسیون و راه اندازی شهربازی سرپوشیده'
            ],
            color: 'border-yellow-500/50 bg-gradient-to-b from-slate-900 to-yellow-900/20',
            btnColor: 'bg-yellow-500 text-slate-900 hover:bg-yellow-400',
            icon: <Crown className="w-6 h-6 text-yellow-400" />
        }
    ]

    const faqs = [
        {
            q: 'هزینه راه اندازی خانه کودک چقدر است؟',
            a: 'هزینه راه اندازی شهربازی و خانه کودک بسته به متراژ و نوع تجهیزات انتخابی متغیر است. برای دریافت دقیق قیمت لوازم خانه کودک با مشاوران فان‌تک تماس بگیرید.'
        },
        {
            q: 'چرا باید جرثقیل دستی کودکان بخریم؟',
            a: 'خرید جرثقیل دستی کودکان یکی از بهترین سرمایه‌گذاری‌هاست، زیرا این دستگاه استهلاک بسیار پایینی دارد و جزو محبوب‌ترین بازی های کودکان شهربازی محسوب می‌شود.'
        },
        {
            q: 'آیا شما تولید کننده خانه کودک هستید یا واردکننده؟',
            a: 'فان‌تک تولید کننده تجهیزات شهربازی و لوازم خانه کودک در ایران است و تمامی محصولات با گارانتی معتبر و خدمات پس از فروش عرضه می‌شوند.'
        },
        {
            q: 'نحوه دریافت لیست قیمت تجهیزات شهربازی چگونه است؟',
            a: 'برای دریافت لیست قیمت بروز ۱۴۰۵ شامل قیمت تجهیزات شهربازی مدرن و لوازم خانه کودک، کافیست با ما تماس بگیرید یا در واتس‌اپ پیام ارسال کنید.'
        },
        {
            q: 'آیا امکان خرید اقساطی تجهیزات خانه کودک وجود دارد؟',
            a: 'بله، فان‌تک برای حمایت از سرمایه‌گذاران، شرایط ویژه‌ای برای فروش اقساطی تجهیزات شهربازی و خرید دستگاه بازی گروهی در نظر گرفته است.'
        },
        {
            q: 'تفاوت تجهیزات شهربازی مدرن با مدل‌های قدیمی چیست؟',
            a: 'تجهیزات مدرن شامل بازی‌های تعاملی و هوشمند هستند که جذب مخاطب بسیار بالاتری دارند. برای مشاهده جدیدترین وسایل شهربازی برای سرمایه گذاری به بخش محصولات مراجعه کنید.'
        },
        {
            q: 'گارانتی و خدمات پس از فروش شامل چه مواردی است؟',
            a: 'تمامی دستگاه‌های تولید شده در فان‌تک دارای گارانتی تعویض قطعات و ۱۰ سال خدمات پس از فروش واقعی هستند.'
        },
        {
            q: 'آیا مشاوره برای راه اندازی شهربازی سرپوشیده دارید؟',
            a: 'بله، تیم متخصص ما از صفر تا صد شامل طراحی پلان، انتخاب دستگاه مناسب خانه کودک و نصب و اجرا در کنار شماست.'
        }
    ]

    return (
        <>

            <main dir="rtl" className="min-h-screen bg-slate-950 text-slate-200">

                {/* ═══════════════════════════════════════════════════════════════════
                    HERO SECTION
                ═══════════════════════════════════════════════════════════════════ */}
                <ProductHero
                    locale={locale}
                    slug="خانه-کودک"
                    intro="features"
                    features="seo-content"
                    title={
                      <>
                        {' '}
                        خرید <strong>لوازم خانه کودک</strong> و تجهیزات مدرن{' '}
                      </>
                    }
                    secondary={
                      <Link href="#seo-content">
                        راهنمای خرید
                        <ArrowDown />
                      </Link>
                    }
                    lead={
                      <>
                        فان‌تک؛ معتبرترین <strong>تولید کننده خانه کودک</strong> و مجری صفر تا صد{' '}
                        <strong>راه اندازی شهربازی سرپوشیده</strong>. بهترین <strong>قیمت لوازم خانه کودک</strong> را از ما
                        بخواهید.
                      </>
                    }
                  />

                {/* ═══════════════════════════════════════════════════════════════════
                    FEATURES GRID
                ═══════════════════════════════════════════════════════════════════ */}
                <section data-block="strengths" id="features" className="py-24 relative">
                    <div className="container mx-auto px-6">
                        <Spotlight art="kids-blocks">
                            <h2 className="mb-6">{{fa:'مزایای تجهیزات خانه کودک', en:'Benefits of indoor play equipment', ar:'مزايا تجهيزات ألعاب الأطفال'}[locale]}</h2>
                        </Spotlight>
                        <motion.div
                            initial={false}
                            whileInView={{ opacity: 1 }}
                            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
                        >
                            {features.map((f, i) => (
                                <motion.div
                                    key={i}
                                    initial={false}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className={`p-6 rounded-3xl border ${f.border} ${f.bg} hover:bg-slate-900 transition-colors group`}
                                >
                                    <div className={`${f.color} mb-4 transform group-hover:scale-110 transition-transform`}>{f.icon}</div>
                                    <h3 className="text-xl font-black text-white mb-2">{f.title}</h3>
                                    <p className="text-sm text-slate-400 leading-relaxed font-medium">{f.desc}</p>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </section>

                {/* ═══════════════════════════════════════════════════════════════════
                    PRODUCT SHOWCASE (BENTO)
                ═══════════════════════════════════════════════════════════════════ */}
                <section data-block="collection" id="collection" className="py-24 bg-slate-900 overflow-hidden">
                    <div className="container mx-auto px-6">
                        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                            <div>
                                <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
                                    <span className="text-yellow-400">دستگاه های خانه کودک</span> پرفروش
                                </h2>
                                <p className="text-slate-400 max-w-md">گلچینی از بهترین تجهیزات مناسب کودکان با بالاترین استاندارد.</p>
                            </div>
                            <Link href={getUrl(locale, `/products`)} className="flex items-center gap-2 text-pink-400 hover:text-pink-300 font-bold transition-colors">
                                مشاهده تمام محصولات <ChevronLeft className="w-4 h-4" />
                            </Link>
                        </div>

                        <div className="grid md:grid-cols-12 grid-rows-2 gap-6 h-[800px] md:h-[600px]">
                            {/* Large Item - Soft Play */}
                            <div className="md:col-span-8 md:row-span-2 relative rounded-[2.5rem] overflow-hidden group shadow-2xl border border-white/5">
                                <Image src="/kids-club-softplay.webp" alt="تجهیزات سافت پلی و لوازم خانه کودک" fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent p-10 flex flex-col justify-end">
                                    <div className="bg-pink-600 w-fit px-3 py-1 rounded-lg text-xs font-bold text-white mb-3">پرفروش‌ترین</div>
                                    <h3 className="text-3xl font-black text-white mb-2">سازه ماجراجویی (تجهیزات خانه کودک)</h3>
                                    <p className="text-slate-200">مهیج‌ترین بازی های کودکان شهربازی شامل سرسره، استخر توپ و موانع ایمن.</p>
                                </div>
                            </div>

                            {/* Small Item 1 - Crane */}
                            <div className="md:col-span-4 md:row-span-1 relative rounded-[2.5rem] overflow-hidden group shadow-xl border border-white/5">
                                <Image src="/bil1.webp" alt="جرثقیل دستی کودکان" fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent p-8 flex flex-col justify-end">
                                    <h3 className="text-xl font-black text-white mb-1">جرثقیل دستی کودکان</h3>
                                    <p className="text-xs text-slate-300">محبوب‌ترین دستگاه خانه کودک</p>
                                </div>
                            </div>

                            {/* Small Item 2 - Interactive */}
                            <div className="md:col-span-4 md:row-span-1 relative rounded-[2.5rem] overflow-hidden group shadow-xl border border-white/5">
                                <Image src="/basketball-action.webp" alt="بازی های گروهی شهربازی" fill className="object-cover transition-transform duration-700 group-hover:scale-110 grayscale" />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent p-8 flex flex-col justify-center items-center text-center group-hover:bg-purple-600/90 transition-colors">
                                    <Zap className="w-12 h-12 text-white mb-4 animate-pulse" />
                                    <h3 className="text-xl font-black text-white mb-2">بازی های گروهی</h3>
                                    <p className="text-xs text-purple-100">تفریحات تیمی شهربازی مدرن</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ═══════════════════════════════════════════════════════════════════
                    PRICING & PACKAGES
                ═══════════════════════════════════════════════════════════════════ */}
                <section data-block="packages" id="packages" className="py-24 relative">
                    <div className="container mx-auto px-6">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
                                استعلام <span className="text-blue-500">قیمت لوازم خانه کودک</span>
                            </h2>
                            <p className="text-slate-400">بهترین قیمت تجهیزات شهربازی متناسب با بودجه شما</p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            {packages.map((pkg, i) => (
                                <motion.div
                                    key={i}
                                    whileHover={{ y: -10 }}
                                    className={`relative rounded-[2.5rem] border ${pkg.color} p-8 flex flex-col`}
                                >
                                    {pkg.popular && (
                                        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-yellow-500 to-amber-500 text-slate-900 px-6 py-1.5 rounded-full text-xs font-black shadow-lg shadow-yellow-500/20">
                                            انتخاب هوشمندانه
                                        </div>
                                    )}

                                    <div className="mb-8">
                                        <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 text-white border border-white/10">
                                            {pkg.icon}
                                        </div>
                                        <h3 className="text-2xl font-black text-white mb-2">{pkg.name}</h3>
                                        <div className="text-slate-400 text-xs font-bold mb-4">{pkg.target}</div>
                                        <div className="text-3xl font-black text-white tracking-tight">{pkg.price}</div>
                                    </div>

                                    <ul className="space-y-4 mb-10 flex-1">
                                        {pkg.features.map((f, j) => (
                                            <li key={j} className="flex items-center gap-3 text-sm text-slate-300 font-medium">
                                                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                                                {f}
                                            </li>
                                        ))}
                                    </ul>

                                    <button
                                        onClick={() => setShowPhoneModal(true)}
                                        className={`w-full py-4 rounded-xl font-black text-white transition-all shadow-lg ${pkg.btnColor}`}
                                    >
                                        دریافت لیست قیمت تجهیزات
                                    </button>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ═══════════════════════════════════════════════════════════════════
                    SEO MEGA CONTENT SECTION (Targeted Keywords)
                ═══════════════════════════════════════════════════════════════════ */}
                <section data-block="kids-guide" id="seo-content" className="py-24 bg-slate-900 overflow-hidden relative border-t border-slate-800">
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-pink-500/5 rounded-full blur-[120px] -mr-40 -mt-40 pointer-events-none" />

                    <div className="container mx-auto px-6 max-w-5xl relative z-10">
                        <div className="prose prose-invert prose-lg max-w-none prose-headings:font-black prose-p:text-slate-300 prose-p:leading-loose prose-a:text-pink-400 prose-img:rounded-[2rem]">

                            {/* INTRO: لوازم خانه کودک & تولید کننده */}
                            <div className="mb-20">
                                <h2 className="text-4xl md:text-5xl lg:text-6xl mb-8 leading-tight">
                                    راهنمای جامع <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400">خرید لوازم خانه کودک</span> و راه اندازی شهربازی
                                </h2>
                                <p className="text-xl font-medium text-slate-200 border-r-4 border-pink-500 pr-6 pl-4 py-4 bg-pink-500/5 rounded-r-xl">
                                    آیا به دنبال <strong>خرید لوازم خانه کودک</strong> با بالاترین کیفیت و قیمت رقابتی هستید؟ فان‌تک به عنوان برترین <strong>تولید کننده خانه کودک</strong> و <strong>تولید کننده تجهیزات شهربازی</strong> در ایران، مجموعه‌ای کامل از <strong>دستگاه های خانه کودک</strong> و <strong>تجهیزات شهربازی سرپوشیده</strong> را به شما ارائه می‌دهد. این راهنما به شما کمک می‌کند تا بهترین تصمیم را برای سرمایه‌گذاری بگیرید.
                                </p>
                            </div>

                            {/* CHAPTER 1: دستگاه های خانه کودک & جرثقیل */}
                            <div className="mb-20 bg-slate-800/30 p-10 rounded-[3rem] border border-white/5">
                                <h3 className="text-3xl md:text-4xl text-white mb-8 flex items-center gap-3">
                                    <Target className="w-10 h-10 text-yellow-400" />
                                    پرفروش‌ترین دستگاه های خانه کودک
                                </h3>
                                <p>
                                    انتخاب <strong>دستگاه مناسب خانه کودک</strong> کلید موفقیت شماست. یکی از محبوب‌ترین گزینه‌ها، <strong>جرثقیل دستی کودکان</strong> است. این دستگاه نه تنها جذابیت بصری فوق‌العاده‌ای دارد بلکه باعث تقویت مهارت‌های حرکتی می‌شود. اگر قصد <strong>خرید جرثقیل دستی کودکان</strong> را دارید، فان‌تک بهترین <strong>قیمت جرثقیل دستی کودکان</strong> را با ضمانت طولانی مدت ارائه می‌دهد.
                                </p>
                                <p>
                                    علاوه بر این، <strong>تجهیزات مناسب کودکان</strong> دیگری نیز وجود دارند که باید در لیست خرید خود قرار دهید:
                                </p>
                                <ul className="grid md:grid-cols-2 gap-6 list-none p-0 my-8">
                                    {[
                                        { t: "بازی های کودکان شهربازی", d: "شامل سافت پلی، استخر توپ و ترامپولین که همگی باید در لیست خرید تجهیزات شهربازی شما باشند." },
                                        { t: "بازی های گروهی شهربازی", d: "دستگاه‌هایی که تعامل اجتماعی را تقویت می‌کنند، مانند ایر هاکی کودک و ویدئو گیم‌های چندنفره." },
                                        { t: "تجهیزات بازی گروهی", d: "میزهای تعاملی و دیوارهای هوشمند که جزو جدیدترین تجهیزات شهربازی مدرن هستند." },
                                        { t: "وسایل شهربازی برای سرمایه گذاری", d: "شامل تکان‌دهنده‌ها و مری‌گو‌راند که درآمدزایی ثابتی دارند." },
                                    ].map((item, i) => (
                                        <li key={i} className="bg-slate-900 p-6 rounded-2xl border border-slate-700 hover:border-pink-500/30 transition-colors">
                                            <strong className="block text-xl text-pink-400 mb-2">{item.t}</strong>
                                            <span className="text-sm text-slate-400">{item.d}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* CHAPTER 2: تجهیزات خانه کودک & قیمت */}
                            <div className="mb-20">
                                <h2 className="text-4xl md:text-5xl mb-12 text-white flex gap-4">
                                    <span className="w-16 h-16 rounded-3xl bg-blue-600 flex items-center justify-center text-3xl shadow-lg shadow-blue-600/30">۲</span>
                                    بررسی قیمت لوازم خانه کودک و هزینه ها
                                </h2>

                                <div className="space-y-10">
                                    <div className="flex flex-col md:flex-row gap-10 items-center">
                                        <div className="flex-1">
                                            <h4 className="text-3xl font-black text-blue-400 mb-4">هزینه راه اندازی شهربازی چقدر است؟</h4>
                                            <p>
                                                یکی از سوالات متداول، درباره <strong>هزینه راه اندازی شهربازی</strong> است. این هزینه مستقیماً به متراژ و نوع <strong>لوازم شهربازی</strong> انتخاب شده بستگی دارد. ما در فان‌تک پکیج‌های متنوعی برای <strong>خرید تجهیزات شهربازی</strong> آماده کرده‌ایم که شامل <strong>تجهیزات شهربازی جدید</strong> و مدرن است.
                                            </p>
                                            <p>
                                                برای اطلاع دقیق از <strong>قیمت تجهیزات شهربازی</strong> و دریافت مشاوره رایگان در خصوص <strong>راه اندازی شهربازی سرپوشیده</strong>، همین حالا با کارشناسان فروش ما تماس بگیرید. <strong>فروش تجهیزات شهربازی</strong> در فان‌تک بدون واسطه و با قیمت درب کارخانه انجام می‌شود.
                                            </p>
                                        </div>
                                        <div className="flex-1 relative h-64 w-full rounded-2xl overflow-hidden border border-white/10">
                                            <Image src="/kids-club-softplay.webp" alt="قیمت لوازم شهربازی و خرید دستگاه بازی گروهی" fill className="object-cover" />
                                        </div>
                                    </div>

                                    <div className="bg-blue-900/10 p-6 rounded-2xl border border-blue-500/20">
                                        <h5 className="text-xl font-bold text-blue-300 mb-2">چرا فان‌تک؟</h5>
                                        <p className="text-sm">
                                            ما به عنوان <strong>تولید کننده بازی های گروهی شهربازی</strong> و <strong>تجهیزات خانه کودک</strong>، کیفیت و ایمنی را تضمین می‌کنیم. تمامی <strong>لوازم لوازم خانه کودک</strong> تولید ما دارای استاندارد ملی بوده و برای استفاده در مهدکودک‌ها و مراکز بازی ایده‌آل هستند. اگر به دنبال <strong>خرید لوازم شهربازی</strong> با دوام بالا هستید، فان‌تک انتخاب اول سرمایه‌گذاران است.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* CHAPTER 3: راه اندازی شهربازی سرپوشیده */}
                            <div className="mb-20">
                                <h2 className="text-4xl md:text-5xl mb-8 text-white flex items-center gap-4">
                                    <span className="w-16 h-16 rounded-3xl bg-emerald-600 flex items-center justify-center text-3xl shadow-lg shadow-emerald-600/30">۳</span>
                                    مراحل راه اندازی شهربازی سرپوشیده
                                </h2>
                                <p>
                                    فرآیند <strong>راه اندازی شهربازی سرپوشیده</strong> نیازمند برنامه‌ریزی دقیق است. از انتخاب ملک تا <strong>خرید دستگاه بازی گروهی</strong> و نصب نهایی، همه مراحل باید مهندسی شده باشد.
                                </p>

                                <div className="grid md:grid-cols-2 gap-8 my-10">
                                    <div className="bg-slate-800 p-8 rounded-3xl border-l-4 border-emerald-500">
                                        <h5 className="text-xl font-black text-white mb-2">۱. مشاوره و امکان‌سنجی</h5>
                                        <p className="text-sm">
                                            بررسی پتانسیل مکان و برآورد <strong>قیمت دستگاه بازی گروهی</strong> و سایر هزینه‌ها.
                                        </p>
                                    </div>
                                    <div className="bg-slate-800 p-8 rounded-3xl border-l-4 border-emerald-500">
                                        <h5 className="text-xl font-black text-white mb-2">۲. طراحی و چیدمان</h5>
                                        <p className="text-sm">
                                            جایگذاری <strong>تجهیزات شهربازی سرپوشیده</strong> متناسب با فضای موجود برای حداکثر بهره‌وری.
                                        </p>
                                    </div>
                                    <div className="bg-slate-800 p-8 rounded-3xl border-l-4 border-emerald-500">
                                        <h5 className="text-xl font-black text-white mb-2">۳. تولید و ساخت</h5>
                                        <p className="text-sm">
                                            ساخت <strong>دستگاه های خانه کودک</strong> و <strong>تفریحات تیمی شهربازی</strong> با بهترین متریال در کارخانه فان‌تک.
                                        </p>
                                    </div>
                                    <div className="bg-slate-800 p-8 rounded-3xl border-l-4 border-emerald-500">
                                        <h5 className="text-xl font-black text-white mb-2">۴. نصب و استانداردسازی</h5>
                                        <p className="text-sm">
                                            نصب تمامی <strong>وسایل شهربازی برای سرمایه گذاری</strong> و اخذ مجوزهای لازم.
                                        </p>
                                    </div>
                                </div>
                                <p>
                                    برای دریافت مشاوره رایگان در زمینه <strong>قیمت لوازم شهربازی</strong> و مشاهده کاتالوگ <strong>تجهیزات شهربازی مدرن</strong>، با ما در تماس باشید. ما بهترین <strong>بازی های تیمی شهربازی</strong> و <strong>دستگاه های گروهی شهربازی</strong> را برای شما فراهم می‌کنیم.
                                </p>
                            </div>

                        </div>
                    </div>
                </section>

                {/* ═══════════════════════════════════════════════════════════════════
                    FAQ SECTION
                ═══════════════════════════════════════════════════════════════════ */}
                <ProductFAQ items={faqs} title="سوالات متداول شما" />

                {/* ═══════════════════════════════════════════════════════════════════
                    SECTION 11: FINAL CTA
                ═══════════════════════════════════════════════════════════════════ */}
                <section data-block="contact" id="contact" className="py-24">
                    <div className="mx-auto max-w-5xl px-4">
                        <motion.div
                            initial={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="relative rounded-[2rem] overflow-hidden"
                        >
                            <div className="absolute inset-0">
                                <Image
                                    src="/kids-club-softplay.webp"
                                    alt="مشاوره رایگان خرید و برآورد هزینه راه‌اندازی مرکز تفریحی خانه کودک - فان‌تک"
                                    fill
                                    className="object-cover"
                                    sizes="100vw"
                                />
                                <div className="absolute inset-0 bg-gradient-to-br from-pink-600/90 via-purple-600/90 to-blue-600/90" />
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
                                            <CheckCircle className="w-4 h-4 text-emerald-400" />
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
                                        href={getUrl(locale, `/catalogue`)}
                                        className="inline-flex items-center justify-center gap-3 px-8 py-5 bg-emerald-500 hover:bg-emerald-400 text-white rounded-2xl font-black text-xl shadow-2xl transition-all hover:-translate-y-1"
                                    >
                                        <Package className="w-6 h-6" />
                                        مشاهده کاتالوگ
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
        </>
    )
}

export default KidsPlayPage;
