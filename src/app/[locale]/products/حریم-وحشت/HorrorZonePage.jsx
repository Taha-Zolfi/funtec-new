'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion, useScroll, useTransform, useInView } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  Phone, X, CheckCircle, ChevronDown, ChevronLeft, ArrowDown, Shield, TrendingUp,
  Timer, Users, Cpu, Radio, Monitor, Eye, Volume2, Wifi, Zap, Factory,
  Wrench, BadgeCheck, BarChart3, Banknote, Sparkles, Package, Crown, Calculator,
  MessageCircle, Trophy, MapPin, FileText, Truck, GraduationCap, CreditCard,
  Target, Award, Star, Quote, Building2, Gamepad2, Clock, ThumbsUp,
  Layers, Lock, Settings, Flame, Ghost, Skull, Activity, AlertTriangle, Play, Maximize2
} from 'lucide-react';
import PhoneModal from '@/app/components/PhoneModal/PhoneModal';

/* ═══════════════════════════════════════════════════════════════════════════
   ANIMATED COUNTER
═══════════════════════════════════════════════════════════════════════════ */
const AnimatedCounter = ({ end, suffix = '', duration = 1400 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-20% 0px -20% 0px' });

  useEffect(() => {
    if (!inView) return;
    const startTime = performance.now();
    const step = (t) => {
      const p = Math.min((t - startTime) / duration, 1);
      setCount(Math.floor(p * end));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, end, duration]);

  return (
    <span ref={ref}>
      {count.toLocaleString('fa-IR')}
      {suffix}
    </span>
  );
};

/* ═══════════════════════════════════════════════════════════════════════════
   MAIN COMPONENT
═══════════════════════════════════════════════════════════════════════════ */
const HorrorZonePage = ({ locale = 'fa' }) => {
  const { t: tProducts } = useTranslation('products');
  const [showPhoneModal, setShowPhoneModal] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const [showMobileCTA, setShowMobileCTA] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  useEffect(() => {
    setIsMounted(true);
    const onScroll = () => setShowMobileCTA(window.scrollY > 650);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const contactNumbers = [
    ...tProducts('detail.phoneModal.numbers', { returnObjects: true, defaultValue: [] }),
    {
      labelKey: 'detail.phoneModal.manager',
      number: '09191771727',
      defaultLabel: locale === 'fa' ? 'مدیر مجموعه - مهندس غفران' : locale === 'en' ? 'Manager - Eng. Ghafran' : 'مدير المجموعة - المهندس غفران'
    }
  ];

  /* ═══════════════════════════════════════════════════════════════════════════
     DATA & CONTENT
  ═══════════════════════════════════════════════════════════════════════════ */

  const techSpecs = [
    { icon: Maximize2, label: 'فضای پیشنهادی', value: '۱۰۰-۵۰۰ متر', desc: 'مربع' },
    { icon: Users, label: 'ظرفیت پذیرش', value: '۴-۸ نفر', desc: 'در هر سانس' },
    { icon: Timer, label: 'مدت زمان اجرا', value: '۳۰-۶۰ روز', desc: 'کاری' },
    { icon: Cpu, label: 'سیستم کنترل', value: 'PLC هوشمند', desc: 'متمرکز' },
    { icon: Volume2, label: 'تجهیزات صدا', value: 'دالبی ۷.۱', desc: 'فراگیر' },
    { icon: Shield, label: 'گارانتی', value: '۱۸ ماه', desc: 'طلایی' },
  ];

  const features = [
    {
      icon: Ghost,
      title: 'سناریوهای داستانی و کارگردانی شده',
      desc: 'ما فقط دکور نمی‌سازیم؛ ما داستان می‌نویسیم. هر پروژه دارای یک سناریو بوک کامل شامل شخصیت‌پردازی اکتورها و نقاط اوج ترس مهندسی شده است.',
      grad: 'from-red-500/25 to-orange-500/10'
    },
    {
      icon: Activity,
      title: 'رباتیک و انیماترونیک پیشرفته',
      desc: 'استفاده از ربات‌های پنوماتیک با سنسورهای حرکتی که در لحظات غیرمنتظره واکنش نشان می‌دهند. قابلیت برنامه‌ریزی دقیق برای حرکات ناگهانی.',
      grad: 'from-orange-500/20 to-amber-500/10'
    },
    {
      icon: Layers,
      title: 'دکوراسیون سینمایی فوق‌رئالستیک',
      desc: 'فضاسازی‌هایی با جزئیات خیره‌کننده، کهنه‌کاری دیوارها و اکسسوری‌های واقعی که حس حضور در یک فیلم ترسناک را القا می‌کنند.',
      grad: 'from-slate-500/20 to-slate-800/10'
    },
    {
      icon: Volume2,
      title: 'سیستم صوتی و نورپردازی هوشمند',
      desc: 'استفاده از اسپیکرهای مخفی و سیستم‌های DMX برای هماهنگی کامل نور و صدا. صدای قدم‌ها و جیغ‌ها دقیقاً از منبع ترس پخش می‌شوند.',
      grad: 'from-red-600/20 to-black/10'
    },
    {
      icon: Eye,
      title: 'مانیتورینگ و امنیت پیشرفته',
      desc: 'دوربین‌های دید در شب در تمام نقاط و دکمه خروج اضطراری (Panic Button) برای اطمینان از سلامت و امنیت کامل بازدیدکنندگان.',
      grad: 'from-emerald-500/20 to-teal-500/10'
    },
    {
      icon: Sparkles,
      title: 'افکت‌های محیطی و بویایی',
      desc: 'شبیه‌سازی بوهای خاص (خون، سوختگی، نم) و تغییرات ناگهانی دما برای درگیر کردن تمام حواس پنج‌گانه مخاطب.',
      grad: 'from-violet-500/20 to-purple-500/10'
    },
  ];

  const packages = [
    {
      id: 'economic',
      name: 'اقتصادی',
      en: 'Standard',
      space: '۱۰۰ متر',
      investment: '۸۵۰',
      monthly: '۸۰-۱۲۰',
      roi: '۸-۱۰',
      recommended: false,
      border: 'border-white/10',
      glow: 'hover:shadow-[0_0_40px_rgba(239,68,68,0.15)]',
      button: 'bg-white/10 hover:bg-white/15',
      items: [
        'طراحی پلان دو بعدی',
        'دکوراسیون پایه (دیوارسازی)',
        'سیستم صوتی ۴ کاناله',
        'نورپردازی سنسوردار',
        '۲ عدد ربات ساده',
        'آموزش ۱ سناریو',
      ],
      ideal: 'مناسب فضاهای محدود و شروع کار',
    },
    {
      id: 'pro',
      name: 'حرفه‌ای',
      en: 'Pro Experience',
      space: '۲۰۰-۳۰۰ متر',
      investment: '۱,۵۰۰',
      monthly: '۱۸۰-۳۰۰',
      roi: '۶-۸',
      recommended: true,
      border: 'border-red-500/45',
      glow: 'shadow-[0_0_60px_rgba(239,68,68,0.18)]',
      button: 'bg-gradient-to-l from-red-600 to-orange-600 text-white hover:brightness-110',
      items: [
        'طراحی ۳D کامل',
        'دکوراسیون سینمایی حرفه‌ای',
        '۵ عدد انیماترونیک پیشرفته',
        'سیستم صوتی دالبی ۷.۱',
        'افکت‌های ویژه (دود و بو)',
        '۳ سناریو تعاملی',
        'آموزش تخصصی اکتوری',
        'گارانتی ۱۸ ماهه',
      ],
      ideal: 'بهترین انتخاب برای مراکز تفریحی مدرن',
    },
    {
      id: 'vip',
      name: 'VIP / عمارت',
      en: 'Elite Horror',
      space: '۴۰۰+ متر',
      investment: '۳,۰۰۰',
      monthly: '۴۵۰+',
      roi: '۵-۷',
      recommended: false,
      border: 'border-amber-500/35',
      glow: 'hover:shadow-[0_0_50px_rgba(245,158,11,0.18)]',
      button: 'bg-white/10 hover:bg-white/15',
      items: [
        'طراحی عمارت وحشت چندطبقه',
        'رباتیک تمام اتوماتیک PLC',
        'ترکیب با اتاق فرار هوشمند',
        'سیستم مانیتورینگ متمرکز',
        'دکوراسیون فوق‌رئالستیک',
        'تبلیغات و برندینگ اختصاصی',
        'پشتیبانی VIP ۲۴ ساعته',
      ],
      ideal: 'برای سرمایه‌گذاری‌های کلان و خاص',
    },
  ];

  const setupSteps = [
    { icon: MapPin, title: 'مشاوره و بازدید', desc: 'بررسی فضا و تحلیل پتانسیل منطقه برای جذب مشتری.', time: '۱ هفته' },
    { icon: FileText, title: 'طراحی سناریو و پلان', desc: 'نگارش سناریو اختصاصی و طراحی ۳D دکوراسیون.', time: '۱۰ روز' },
    { icon: Factory, title: 'تولید و ساخت دکور', desc: 'تولید ربات‌ها و پیش‌ساخته‌های دکور در کارخانه.', time: '۳-۴ هفته' },
    { icon: Truck, title: 'اجرا و نصب', desc: 'اجرای دکوراسیون در محل و نصب سیستم‌های هوشمند.', time: '۲ هفته' },
    { icon: GraduationCap, title: 'آموزش اکتورها', desc: 'آموزش تخصصی بازیگری وحشت و اپراتوری سیستم.', time: '۳ روز' },
    { icon: Play, title: 'افتتاحیه', desc: 'پشتیبانی در روزهای نخست بهره‌برداری و شروع بلیط‌فروشی.', time: '۱ روز' },
  ];

  const faqs = [
    {
      q: 'تفاوت حریم وحشت با تونل وحشت‌های قدیمی چیست؟',
      a: 'تونل وحشت‌های قدیمی تماشاخانه‌ای ایستا بودند، اما حریم وحشت فان‌تک یک تجربه تعاملی است. ما به عنوان تولید کننده کلبه وحشت مدرن، از بازیگران حرفه‌ای (اکتور)، سناریوهای داستانی و ربات‌های هوشمند استفاده می‌کنیم که به حضور بازیکن واکنش نشان می‌دهند.'
    },
    {
      q: 'آیا برای راه‌اندازی و ساخت کلبه وحشت نیاز به مجوز خاصی است؟',
      a: 'بله، برای فعالیت قانونی نیاز به تاییدیه فنی استاندارد و مجوز از اتحادیه مربوطه دارید. تیم مهندسی فان‌تک تمامی استانداردهای ایمنی و حریق را در طراحی لحاظ کرده و در تمام مراحل ساخت تونل وحشت و اخذ مجوز همگام شماست.'
    },
    {
      q: 'هزینه ساخت تونل وحشت و درآمد ماهانه آن چقدر است؟',
      a: 'هزینه ساخت بستگی به متراژ و تعداد ربات‌ها دارد. با توجه به قیمت بالای بلیط، درآمد بسیار بالاست. در پکیج حرفه‌ای، درآمد ماهانه بین ۱۸۰ تا ۳۰۰ میلیون تومان برآورد می‌شود که بازگشت سرمایه سریعی را تضمین می‌کند.'
    },
    {
      q: 'آیا امکان خرید حریم وحشت به صورت اقساطی وجود دارد؟',
      a: 'بله، فان‌تک شرایط فروش کلبه وحشت و تجهیزات شهربازی را به صورت اقساطی با چک صیادی برای سرمایه‌گذاران فراهم کرده است.'
    },
    {
      q: 'مدت زمان بازگشت سرمایه (ROI) در دستگاه حریم وحشت چقدر است؟',
      a: 'به دلیل هزینه جاری پایین و استقبال بی‌نظیر جوانان، بازگشت سرمایه در این صنعت بسیار سریع و معمولاً بین ۶ تا ۱۰ ماه اتفاق می‌افتد.'
    },
  ];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'تجهیزات حریم وحشت و کلبه وحشت فان‌تک',
    image: 'https://funtech.ir/horrorzone.webp',
    description: 'تولید کننده تخصصی کلبه وحشت و تونل وحشت شهربازی با تجهیزات انیماترونیک و سناریوهای تعاملی.',
    brand: { '@type': 'Brand', name: 'FunTec' },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'IRR',
      price: '850000000',
      availability: 'https://schema.org/InStock',
      url: `https://funtech.ir/${locale}/products/حریم-وحشت`
    }
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: locale === 'fa' ? 'صفحه اصلی' : 'Home', item: `https://funtech.ir/${locale}` },
      { '@type': 'ListItem', position: 2, name: locale === 'fa' ? 'محصولات' : 'Products', item: `https://funtech.ir/${locale}/products` },
      { '@type': 'ListItem', position: 3, name: locale === 'fa' ? 'حریم وحشت' : 'Horror Zone', item: `https://funtech.ir/${locale}/products/حریم-وحشت` }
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <main dir="rtl" className="min-h-screen bg-[#020202] text-white">

        {/* ═══════════════════════════════════════════════════════════════════
            SECTION 1: HERO
        ═══════════════════════════════════════════════════════════════════ */}
        <header ref={heroRef} className="relative min-h-[100svh] overflow-hidden flex items-center">
          <motion.div style={{ y: bgY, scale: bgScale }} className="absolute inset-0">
            <Image
              src="/horrorzone.webp"
              alt="خرید و راه‌اندازی حریم وحشت و اتاق وحشت حرفه‌ای - لیست قیمت تجهیزات ۱۴۰۵"
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-50 contrast-[1.2] grayscale-[0.3]"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-[#020202]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.15),transparent_70%)]" />
          </motion.div>

          <div className="relative z-10 mx-auto max-w-7xl px-6 pt-20 pb-16 w-full">
            <div className="grid items-center gap-12 lg:grid-cols-12">

              {/* Hero Content */}
              <motion.div
                initial={{ opacity: 1, x: 0 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="lg:col-span-7"
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-1.5 backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-red-600 animate-pulse" />
                  <span className="text-xs font-bold text-red-400 tracking-wider">
                    HORROR EXPERIENCE • ۱۴۰۵
                  </span>
                </div>

                <h1 className="mt-6 text-5xl font-black leading-tight sm:text-6xl md:text-7xl drop-shadow-2xl">
                  خرید و ساخت
                  <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-l from-red-500 via-orange-600 to-red-800 animate-gradient-x">
                    کلبه وحشت و تونل وحشت
                  </span>
                </h1>

                <p className="mt-6 text-lg sm:text-xl leading-relaxed text-slate-300 max-w-2xl drop-shadow-md">
                  فان‌تک؛ برترین <strong>تولید کننده کلبه وحشت</strong> و عمارت‌های تسخیر شده در ایران.
                  ارائه مناسب‌ترین <strong>قیمت تونل وحشت شهربازی</strong> با دکوراسیون سینمایی و <strong>دستگاه حریم وحشت</strong> هوشمند برای سودآوری تضمینی.
                </p>

                <div className="mt-8 flex flex-wrap gap-4">
                  <button
                    onClick={() => setShowPhoneModal(true)}
                    className="group relative inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r from-red-700 to-red-900 px-8 py-4 font-black text-white shadow-lg shadow-red-900/25 hover:shadow-red-600/40 hover:scale-105 transition-all duration-300 border border-red-500/30"
                  >
                    <Phone className="h-5 w-5 transition-transform group-hover:rotate-12" />
                    تماس با واحد فروش
                  </button>

                  <Link
                    href={`/${locale}/catalogue`}
                    className="inline-flex items-center gap-3 rounded-2xl border border-white/20 bg-white/5 px-8 py-4 font-bold backdrop-blur-sm hover:bg-white/10 transition-all duration-300"
                  >
                    <Package className="h-5 w-5" />
                    مشاهده کاتالوگ
                  </Link>
                </div>

                <div className="mt-8 flex flex-wrap gap-3 text-xs sm:text-sm text-slate-400 font-medium">
                  {['گارانتی ۱۸ ماهه', 'طراحی ۳D رایگان', 'نصب در سراسر ایران', 'پشتیبانی ۱۰ ساله'].map((badge) => (
                    <span key={badge} className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
                      <BadgeCheck className="h-3.5 w-3.5 text-red-500" />
                      {badge}
                    </span>
                  ))}
                </div>
              </motion.div>

              {/* Hero Stats */}
              <motion.aside
                initial={{ opacity: 1, x: 0 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="lg:col-span-5 hidden lg:block"
              >
                <div className="relative rounded-[2rem] border border-white/10 bg-slate-900/40 backdrop-blur-xl p-8 shadow-2xl">
                  <div className="absolute -top-10 -right-10 w-32 h-32 bg-red-600/20 rounded-full blur-3xl animate-pulse" />

                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { icon: Trophy, v: 80, s: '+', t: 'پروژه موفق' },
                      { icon: Shield, v: 18, s: '', t: 'ماه گارانتی' },
                      { icon: TrendingUp, v: 90, s: '%', t: 'حاشیه سود' },
                      { icon: Timer, v: 6, s: '', t: 'ماه ROI' },
                    ].map((it, idx) => (
                      <div key={idx} className="rounded-2xl border border-white/5 bg-white/5 p-5 text-center hover:bg-white/10 transition-colors">
                        <div className="text-3xl font-black text-white mb-1">
                          <AnimatedCounter end={it.v} suffix={it.s} />
                        </div>
                        <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{it.t}</div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 p-4 rounded-2xl bg-gradient-to-r from-red-900/20 to-transparent border border-red-500/20">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-red-400 font-bold">تقاضای بازار (۱۴۰۵)</span>
                      <Activity className="h-4 w-4 text-red-500" />
                    </div>
                    <div className="h-2 w-full bg-red-950/50 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: '92%' }}
                        transition={{ duration: 1.5, delay: 0.5 }}
                        className="h-full bg-red-600 rounded-full"
                      />
                    </div>
                  </div>

                  {/* Internal Links Section (New for SEO) */}
                  <div className="mt-6 rounded-2xl border border-white/10 bg-gradient-to-br from-red-500/5 to-transparent p-6">
                    <h3 className="font-black text-lg mb-4 flex items-center gap-2">
                      <FileText className="h-5 w-5 text-red-400" />
                      دانستنی‌های حریم وحشت
                    </h3>
                    <div className="space-y-3">
                      <Link href={`/${locale}/news/تجهیزات-مدرن-شهربازی`} className="group flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition">
                        <span className="text-sm font-bold text-slate-300 group-hover:text-red-300">تجهیزات مدرن شهربازی</span>
                        <ChevronLeft className="h-4 w-4 text-slate-500" />
                      </Link>
                      <Link href={`/${locale}/news/تجهیزات-شهربازی-سرپوشیده-مدرن`} className="group flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition">
                        <span className="text-sm font-bold text-slate-300 group-hover:text-red-300">تجهیزات شهربازی سرپوشیده</span>
                        <ChevronLeft className="h-4 w-4 text-slate-500" />
                      </Link>
                      <Link href={`/${locale}/news/لیست-قیمت-تجهیزات-شهربازی-1405`} className="group flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition">
                        <span className="text-sm font-bold text-slate-300 group-hover:text-red-300">لیست قیمت تجهیزات ۱۴۰۵</span>
                        <ChevronLeft className="h-4 w-4 text-slate-500" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.aside>
            </div>
          </div>
        </header>

        {/* ═══════════════════════════════════════════════════════════════════
            SECTION 2: ABOUT & STANDARDS
        ═══════════════════════════════════════════════════════════════════ */}
        <section className="relative py-24 bg-[#020202]">
          <div className="container mx-auto px-6">
            <div className="grid gap-16 lg:grid-cols-2 items-center">

              <motion.div
                initial={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="order-2 lg:order-1"
              >
                <div className="flex items-center gap-2 text-red-500 mb-4">
                  <Skull className="h-5 w-5" />
                  <span className="text-sm font-bold uppercase tracking-widest">تلفیق هنر و آدرنالین</span>
                </div>

                <h2 className="text-3xl sm:text-4xl font-black text-white mb-6 leading-tight">
                  حریم وحشت؛ ماشین چاپ پول در صنعت تفریحات
                </h2>

                <div className="space-y-4 text-slate-400 text-lg leading-relaxed">
                  <p>
                    حریم وحشت (Horror Zone) تکامل یافته‌ترین شکل سرگرمی‌های ترسناک است. برخلاف تونل‌های وحشت قدیمی، پروژه‌های فان‌تک یک **«تئاتر تعاملی»** هستند که در آن مرز بین واقعیت و کابوس گم می‌شود.
                  </p>
                  <p className="text-slate-200 border-r-4 border-red-600 pr-4">
                    ما با ترکیب دکوراسیون سینمایی، ربات‌های انیماترونیک و سیستم‌های صوتی جهت‌دار، فضایی را خلق می‌کنیم که مشتریان برای تجربه دوباره آن لحظه‌شماری می‌کنند.
                  </p>
                  <p>
                    تمامی تجهیزات ما در کارخانه اختصاصی فان‌تک در **تهران** تولید شده و دارای استانداردهای ایمنی و حریق لازم برای اخذ مجوزهای قانونی هستند.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 mt-8">
                  {[
                    { icon: Flame, title: 'متریال ضدحریق', desc: 'ایمنی کامل در برابر آتش‌سوزی' },
                    { icon: Shield, title: 'استاندارد ملی', desc: 'تضمین اخذ مجوز بهره‌برداری' },
                  ].map((b, i) => (
                    <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-red-500/30 transition-colors">
                      <div className="rounded-lg bg-red-600/20 p-2"><b.icon className="h-5 w-5 text-red-500" /></div>
                      <div>
                        <div className="font-bold text-white text-sm">{b.title}</div>
                        <div className="text-xs text-slate-500 mt-0.5">{b.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="order-1 lg:order-2 relative"
              >
                <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-red-900/20">
                  <Image
                    src="/seo-factory.webp"
                    alt="کارخانه تولید تجهیزات شهربازی و حریم وحشت فان‌تک در تهران"
                    width={800}
                    height={600}
                    className="w-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-500"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-8">
                    <div className="flex items-center gap-3">
                      <Factory className="h-8 w-8 text-red-600" />
                      <div>
                        <div className="font-bold text-white uppercase tracking-tighter">Manufacturing Excellence</div>
                        <div className="text-xs text-slate-400">خط تولید انحصاری فان‌تک در ایران</div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            SECTION 3: TECH BENTO GRID
        ═══════════════════════════════════════════════════════════════════ */}
        <section className="py-24 bg-[#050505]">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-5xl font-black mb-4">تکنولوژی‌های <span className="text-red-600">وحشت</span></h2>
              <p className="text-slate-400 max-w-2xl mx-auto text-lg">مهندسی دقیق ترس با استفاده از آخرین دستاوردهای مکاترونیک</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {features.map((f, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className={`group relative p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] hover:border-red-600/30 transition-all duration-300 overflow-hidden ${i === 0 || i === 3 ? 'lg:col-span-2' : ''}`}
                >
                  <div className="relative z-10">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-red-600 to-black flex items-center justify-center mb-6 shadow-lg shadow-red-900/20 group-hover:scale-110 transition-transform duration-500">
                      <f.icon className="text-white h-7 w-7" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3">{f.title}</h3>
                    <p className="text-slate-400 leading-relaxed text-base">{f.desc}</p>
                  </div>
                  {/* Decorative Glow */}
                  <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-red-600/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.div>
              ))}
            </div>

            {/* Technical Specs Bar */}
            <div className="mt-8 grid grid-cols-2 md:grid-cols-6 gap-4">
              {techSpecs.map((s, i) => (
                <div key={i} className="p-4 rounded-2xl bg-black border border-white/5 text-center group hover:border-red-500/20 transition-colors">
                  <s.icon className="mx-auto mb-2 h-5 w-5 text-slate-500 group-hover:text-red-500 transition-colors" />
                  <div className="text-[10px] text-slate-500 mb-1 font-bold uppercase">{s.label}</div>
                  <div className="text-base font-black text-slate-200">{s.value}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            SECTION 4: PACKAGES
        ═══════════════════════════════════════════════════════════════════ */}
        <section id="packages" className="py-24 relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-red-900/5 blur-[150px] rounded-full pointer-events-none" />

          <div className="container mx-auto px-6 relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-5xl font-black mb-4">هزینه ساخت و <span className="text-red-600">قیمت کلبه وحشت</span></h2>
              <p className="text-slate-400 max-w-2xl mx-auto text-lg">برآورد هزینه راه اندازی حریم وحشت بر اساس فضا و تجهیزات انیماترونیک</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {packages.map((p, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`relative flex flex-col p-8 rounded-[2.5rem] border transition-all duration-500 ${p.recommended
                    ? 'bg-gradient-to-b from-slate-900 to-black border-red-600 shadow-2xl shadow-red-900/30 scale-105 z-10'
                    : 'bg-white/[0.01] border-white/10 hover:border-white/20'
                    }`}
                >
                  {p.recommended && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-1.5 bg-red-600 text-white text-xs font-black uppercase tracking-widest rounded-full shadow-lg">
                      Recommended
                    </div>
                  )}

                  <div className="text-center mb-8">
                    <div className="text-xs text-slate-500 font-bold mb-1 uppercase">{p.en}</div>
                    <h3 className={`text-3xl font-black ${p.recommended ? 'text-white' : 'text-slate-200'}`}>{p.name}</h3>
                    <p className="text-sm text-slate-500 mt-2">{p.ideal}</p>
                    <div className="mt-6 flex items-baseline justify-center gap-2">
                      <span className={`text-5xl font-black ${p.recommended ? 'text-red-500' : 'text-white'}`}>{p.investment}</span>
                      <span className="text-sm text-slate-500 font-bold">میلیون</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-8">
                    <div className="p-4 rounded-2xl bg-white/5 text-center border border-white/5">
                      <div className="text-[10px] text-slate-500 font-bold mb-1">درآمد ماهانه</div>
                      <div className="font-black text-emerald-400 text-lg">{p.monthly}M</div>
                    </div>
                    <div className="p-4 rounded-2xl bg-white/5 text-center border border-white/5">
                      <div className="text-[10px] text-slate-500 font-bold mb-1">ROI تقریبی</div>
                      <div className="font-black text-orange-400 text-lg">{p.roi} ماه</div>
                    </div>
                  </div>

                  <ul className="space-y-4 mb-10 flex-1">
                    {p.items.map((item, j) => (
                      <li key={j} className="flex items-start gap-3 text-sm text-slate-300">
                        <CheckCircle className={`h-5 w-5 flex-shrink-0 ${p.recommended ? 'text-red-500' : 'text-slate-600'}`} />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => setShowPhoneModal(true)}
                    className={`w-full py-5 rounded-2xl font-black text-lg transition-all duration-300 ${p.recommended
                      ? 'bg-red-600 text-white hover:bg-red-500 shadow-xl shadow-red-900/40'
                      : 'bg-white/5 text-white hover:bg-white/10 border border-white/10'
                      }`}
                  >
                    سفارش و برآورد هزینه
                  </button>
                </motion.div>
              ))}
            </div>

            <div className="mt-12 p-8 rounded-[2rem] bg-white/[0.02] border border-white/5 text-center max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-6">
              <div className="flex items-center gap-3">
                <CreditCard className="h-8 w-8 text-red-600" />
                <span className="text-slate-300 font-bold text-lg">فروش اقساطی با چک صیادی</span>
              </div>
              <div className="h-10 w-px bg-white/10 hidden sm:block" />
              <p className="text-slate-400 text-sm leading-relaxed">
                برای پروژه‌های بالای ۵۰۰ میلیون تومان، امکان پرداخت در ۱۲ قسط فراهم است.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            SECTION 5: SETUP STEPS
        ═══════════════════════════════════════════════════════════════════ */}
        <section className="py-24 bg-[#020202]">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-5xl font-black mb-4">نقشه راه <span className="text-red-600">اجرا</span></h2>
              <p className="text-slate-400 max-w-2xl mx-auto text-lg">از اولین تماس تا شب افتتاحیه در کنار شما هستیم</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {setupSteps.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="relative group p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-red-600/20 transition-all"
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className="rounded-2xl bg-red-600/10 border border-red-600/20 p-4 group-hover:scale-110 transition-transform duration-500">
                      <s.icon className="h-8 w-8 text-red-500" />
                    </div>
                    <span className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-slate-400">
                      {s.time}
                    </span>
                  </div>
                  <div className="text-xs text-red-600 font-black mb-2 uppercase tracking-tighter">Phase 0{i + 1}</div>
                  <h3 className="text-2xl font-black text-white mb-3">{s.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{s.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            AWWWWARDS STYLE FINAL CTA
        ═══════════════════════════════════════════════════════════════════ */}
        <section className="py-24 relative overflow-hidden bg-[#020202]">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative rounded-[3.5rem] overflow-hidden border border-white/10 group"
            >
              {/* Background */}
              <div className="absolute inset-0 z-0">
                <Image
                  src="/horrorzone.webp"
                  alt="مشاوره خرید، قیمت تجهیزات و راه‌اندازی صفر تا صد حریم وحشت در تهران و ایران"
                  fill
                  className="object-cover opacity-30 transition-transform duration-1000 group-hover:scale-110 grayscale-[0.5]"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-red-900/90 via-black to-black" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(220,38,38,0.2),transparent_70%)]" />
              </div>

              <div className="relative z-10 p-12 sm:p-24 text-center">
                <motion.div
                  initial={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="w-24 h-24 mx-auto mb-10 rounded-3xl bg-red-600/20 backdrop-blur-md flex items-center justify-center border border-red-500/30 shadow-2xl shadow-red-900/40"
                >
                  <Flame className="w-12 h-12 text-red-500 animate-pulse" />
                </motion.div>

                <h2 className="text-4xl sm:text-7xl font-black text-white mb-8 tracking-tighter leading-none">
                  کسب‌وکار <span className="text-red-600">ترسناک</span> و <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-600">
                    پولساز خود را آغاز کنید
                  </span>
                </h2>

                <p className="text-xl text-slate-400 mb-14 max-w-2xl mx-auto leading-relaxed">
                  تیم فنی فان‌تک آماده طراحی اختصاصی و برآورد دقیق هزینه پروژه شماست. همین حالا اولین قدم را بردارید.
                </p>

                <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                  <button
                    onClick={() => setShowPhoneModal(true)}
                    className="group relative inline-flex items-center gap-4 px-12 py-7 bg-white text-black rounded-3xl font-black text-2xl transition-all hover:scale-105 hover:shadow-[0_0_50px_rgba(255,255,255,0.2)] active:scale-95"
                  >
                    <Phone className="w-8 h-8" />
                    تماس با واحد فروش
                  </button>

                  <Link
                    href={`/${locale}/catalogue`}
                    className="inline-flex items-center gap-4 px-12 py-7 bg-white/5 backdrop-blur-xl border border-white/10 text-white rounded-3xl font-bold text-2xl transition-all hover:bg-white/10 hover:border-white/30"
                  >
                    <Package className="w-8 h-8 text-red-500" />
                    مشاهده کاتالوگ
                  </Link>
                </div>

                <div className="mt-16 flex flex-wrap justify-center gap-10 text-white/40 text-sm font-black tracking-widest uppercase">
                  <span className="flex items-center gap-3"><BadgeCheck className="w-5 h-5 text-red-600" /> مشاوره فنی رایگان</span>
                  <span className="flex items-center gap-3"><BadgeCheck className="w-5 h-5 text-red-600" /> طراحی ۳D سناریو</span>
                  <span className="flex items-center gap-3"><BadgeCheck className="w-5 h-5 text-red-600" /> طرح توجیهی اقتصادی</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            STICKY MOBILE CTA
        ═══════════════════════════════════════════════════════════════════ */}
        <AnimatePresence>
          {showMobileCTA && (
            <motion.div
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              exit={{ y: 100 }}
              className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/5 bg-black/90 backdrop-blur-2xl p-4 lg:hidden"
            >
              <div className="flex gap-3">
                <button
                  onClick={() => setShowPhoneModal(true)}
                  className="flex-1 rounded-2xl bg-red-600 py-4 font-black text-white shadow-lg"
                >
                  تماس با واحد فروش
                </button>
                <a
                  href="https://wa.me/989194609590"
                  className="flex-1 flex items-center justify-center rounded-2xl bg-emerald-600 py-4 font-black text-white shadow-lg"
                >
                  <MessageCircle className="h-5 w-5 mr-2" />
                  واتس‌اپ
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="h-20 lg:hidden" />
      </main>

      {/* Phone Modal */}
      <AnimatePresence>
        {isMounted && showPhoneModal && (
          <PhoneModal
            onClose={() => setShowPhoneModal(false)}
            phoneNumbers={contactNumbers}
            locale={locale}
            themeColor="#dc2626"
          />
        )}
      </AnimatePresence>

      <style jsx global>{`
        body {
          margin: 0;
          background-color: #020202;
          color: white;
          direction: rtl;
        }
        @keyframes gradient-x {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 4s ease infinite;
        }
      `}</style>
    </>
  );
};

export default HorrorZonePage;
