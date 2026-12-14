'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion, useScroll, useTransform, useInView } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  Phone, X, CheckCircle, ChevronDown, ChevronLeft, ArrowDown, Shield, TrendingUp,
  Timer, Users, Cpu, Radio, Monitor, Crosshair, Volume2, Wifi, Vibrate, Factory,
  Wrench, BadgeCheck, BarChart3, Banknote, Sparkles, Package, Crown, Calculator,
  MessageCircle, Trophy, MapPin, FileText, Truck, GraduationCap, CreditCard,
  Zap, Target, Award, Heart, Star, Quote, Building2, Gamepad2, Eye, Battery,
  Fingerprint, HeartHandshake, CircleDollarSign, Rocket, Gift, Clock, ThumbsUp,
  AlertCircle, HelpCircle, Percent, PiggyBank, Layers, Lock, Play, Settings
} from 'lucide-react';
import PhoneModal from '@/app/components/PhoneModal/PhoneModal';
import HeroSlider from '../../home2/HeroSlider';

/* ═══════════════════════════════════════════════════════════════════════════
   ANIMATED COUNTER
═══════════════════════════════════════════════════════════════════════════ */
const AnimatedCounter = ({ end, suffix = '', duration = 1400 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-20% 0px -20% 0px' });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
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
const LaserTagPage = ({ locale = 'fa', slides = [] }) => {
  const { t: tProducts } = useTranslation('products');
  const [showPhoneModal, setShowPhoneModal] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const [showMobileCTA, setShowMobileCTA] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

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
    { icon: Crosshair, label: 'برد مؤثر شلیک', value: '۲۵۰ متر', desc: 'در فضای باز و بسته' },
    { icon: Battery, label: 'دوام باتری', value: '۲۴+ ساعت', desc: 'لیتیوم پلیمر قابل شارژ' },
    { icon: Users, label: 'ظرفیت همزمان', value: '۳۲ بازیکن', desc: 'قابل افزایش تا ۶۴' },
    { icon: Radio, label: 'فرکانس ارتباطی', value: '2.4 GHz', desc: 'بدون تداخل' },
    { icon: Shield, label: 'استاندارد حفاظت', value: 'IP65', desc: 'ضد آب و گرد و غبار' },
    { icon: Cpu, label: 'پردازنده', value: 'ARM Cortex', desc: 'واکنش زیر ۱۰ میلی‌ثانیه' },
  ];

  const features = [
    { icon: Shield, title: 'بدنه ضدضربه صنعتی', desc: 'ساخته شده از ABS مقاوم، تحمل سقوط از ۲ متر و ضربات بازیکنان پرهیجان. طراحی ارگونومیک برای استفاده طولانی.', grad: 'from-amber-500/25 to-orange-500/10' },
    { icon: Radio, title: 'ارتباط رادیویی رمزنگاری‌شده', desc: 'پروتکل اختصاصی ۲.۴ گیگاهرتز با رمزنگاری ۱۲۸ بیتی. بدون قطعی حتی در محیط‌های فلزی و زیرزمینی.', grad: 'from-cyan-500/20 to-blue-500/10' },
    { icon: Monitor, title: 'نمایشگر OLED رنگی', desc: 'نمایش آنی جان، تیر، امتیاز، تیم و حالت بازی. قابل مشاهده در نور مستقیم و تاریکی کامل.', grad: 'from-violet-500/20 to-fuchsia-500/10' },
    { icon: Crosshair, title: 'سنسورهای ۳۶۰ درجه', desc: '۸ سنسور مادون قرمز با دقت ۹۹.۵٪ در تشخیص برخورد. بدون نقطه کور، بدون امکان تقلب.', grad: 'from-emerald-500/20 to-teal-500/10' },
    { icon: Volume2, title: 'صدای فارسی و افکت‌ها', desc: 'راهنمای صوتی کاملاً فارسی. صدای شلیک، برخورد، ریلود و پیام‌های بازی با کیفیت استودیویی.', grad: 'from-pink-500/20 to-rose-500/10' },
    { icon: Vibrate, title: 'فیدبک لمسی حرفه‌ای', desc: 'موتور ویبره صنعتی برای حس واقعی شلیک و برخورد. تجربه‌ای که بازیکنان فراموش نمی‌کنند.', grad: 'from-rose-500/20 to-red-500/10' },
    { icon: Fingerprint, title: 'شناسایی بازیکن RFID', desc: 'ثبت خودکار امتیازات در هر دستگاه لیزرتگ، رکوردها و آمار شخصی. سیستم عضویت و لیدربورد باشگاهی برای مسابقات لیزرتگ تجاری.', grad: 'from-indigo-500/20 to-blue-500/10' },
    { icon: Wifi, title: 'تجهیزات لیزرتگ سالنی', desc: 'اتصال همزمان تعداد بالا با latency زیر ۱۰ms. بهترین گزینه برای لیزرتگ سرپوشیده و آرناهای بزرگ.', grad: 'from-sky-500/20 to-indigo-500/10' },
  ];

  const comparisonData = [
    { feature: 'درد و کبودی', laser: 'صفر — کاملاً بی‌خطر', paintball: 'قابل توجه — نیاز به محافظ', winner: 'laser' },
    { feature: 'هزینه مصرفی', laser: 'صفر تومان', paintball: '۵۰-۱۰۰ هزار/بازیکن (گلوله)', winner: 'laser' },
    { feature: 'تمیزی لباس', laser: '۱۰۰٪ — بدون لکه', paintball: 'کثیف — نیاز به لباس مخصوص', winner: 'laser' },
    { feature: 'سن بازیکنان', laser: '۶ تا ۶۰+ سال', paintball: 'معمولاً ۱۴+ سال', winner: 'laser' },
    { feature: 'حاشیه سود خالص', laser: '۸۰ تا ۹۰ درصد', paintball: '۴۰ تا ۵۵ درصد', winner: 'laser' },
    { feature: 'هزینه نگهداری', laser: 'بسیار پایین', paintball: 'بالا (کمپرسور، گلوله، نظافت)', winner: 'laser' },
    { feature: 'مناسب فضای سرپوشیده', laser: 'ایده‌آل', paintball: 'محدود (مشکل تهویه)', winner: 'laser' },
    { feature: 'سرعت چرخش مشتری', laser: '۱۵-۲۰ دقیقه/بازی', paintball: '۴۵-۶۰ دقیقه/بازی', winner: 'laser' },
  ];

  const packages = [
    {
      id: 'starter',
      name: 'اقتصادی',
      en: 'Starter',
      players: '۶ تا ۸',
      investment: '۸۰۰',
      monthly: '۸۰-۱۲۰',
      roi: '۱۰-۱۲',
      recommended: false,
      border: 'border-white/10',
      glow: 'hover:shadow-[0_0_40px_rgba(148,163,184,0.15)]',
      button: 'bg-white/10 hover:bg-white/15',
      items: [
        'اسلحه مدل فونیکس (۸ عدد)',
        'جلیقه سنسوردار بیسیم',
        'مودم مرکزی ۱۰۰ متری',
        'نرم‌افزار مدیریت پایه',
        'آموزش نصب و راه‌اندازی',
        '۵ سناریو بازی اولیه',
      ],
      ideal: 'مناسب شروع کار یا فضاهای کوچک',
    },
    {
      id: 'pro',
      name: 'حرفه‌ای',
      en: 'Pro League',
      players: '۱۰ تا ۱۴',
      investment: '۱,۲۰۰',
      monthly: '۱۵۰-۲۵۰',
      roi: '۷-۹',
      recommended: true,
      border: 'border-amber-500/45',
      glow: 'shadow-[0_0_60px_rgba(245,158,11,0.18)]',
      button: 'bg-gradient-to-l from-amber-500 to-orange-500 text-black hover:brightness-110',
      items: [
        'اسلحه مدل تایتان (۱۴ عدد)',
        'جلیقه ویبره‌دار RGB',
        'مودم برد بالا ۲۰۰ متر',
        'نرم‌افزار باشگاهی کامل',
        'باکس تسخیر و نقطه احیا',
        '۱۵+ سناریو متنوع',
        'سیستم امتیازدهی پیشرفته',
        'پشتیبانی VIP',
      ],
      ideal: 'بهترین توازن بین سرمایه و درآمد',
    },
    {
      id: 'elite',
      name: 'لاکچری',
      en: 'Elite Arena',
      players: '۱۶ تا ۲۴',
      investment: '۲,۵۰۰',
      monthly: '۳۵۰-۵۵۰',
      roi: '۶-۸',
      recommended: false,
      border: 'border-violet-500/35',
      glow: 'hover:shadow-[0_0_50px_rgba(139,92,246,0.18)]',
      button: 'bg-white/10 hover:bg-white/15',
      items: [
        'تجهیزات نسل ۵ (۲۴ عدد)',
        'طراحی کامل آرنا ۳D',
        'نورپردازی حرفه‌ای UV',
        'سیستم صوتی محیطی',
        'بمب مجازی و تله‌ها',
        'دوربین ضبط بازی',
        'اپلیکیشن اختصاصی',
        'مشاوره بازاریابی',
      ],
      ideal: 'برای مراکز بزرگ و لاکچری',
    },
  ];

  const setupSteps = [
    { icon: MapPin, title: 'انتخاب و بازدید مکان', desc: 'تیم فان‌تک از مکان بازدید می‌کند. حداقل ۱۰۰ متر سرپوشیده با ارتفاع ۲.۵+ متر کافی است.', time: '۱ هفته' },
    { icon: FileText, title: 'طراحی ۳D آرنا', desc: 'طراحی رایگان نقشه آرنا، چیدمان موانع، نورپردازی و مسیر حرکت بازیکنان.', time: '۳-۵ روز' },
    { icon: CreditCard, title: 'قرارداد و پرداخت', desc: 'امکان پرداخت نقد یا اقساط با چک صیادی تا ۱۲ ماه. پیش‌پرداخت ۳۰٪.', time: '۱ روز' },
    { icon: Factory, title: 'تولید تجهیزات', desc: 'ساخت تجهیزات در کارخانه فان‌تک با کنترل کیفیت و تست نهایی.', time: '۱۰-۱۵ روز' },
    { icon: Truck, title: 'ارسال و نصب', desc: 'حمل رایگان به سراسر ایران. نصب و کالیبراسیون توسط تیم فنی.', time: '۲-۳ روز' },
    { icon: GraduationCap, title: 'آموزش و افتتاح', desc: 'آموزش کامل اپراتور و گیم‌مستر. تحویل مستندات فارسی.', time: '۱ روز' },
  ];

  const whyFuntech = [
    { icon: Factory, title: 'تولیدکننده داخلی', desc: 'نه واردکننده، نه مونتاژکار. تولید از صفر با مواد اولیه مرغوب. قیمت کارخانه بدون واسطه.' },
    { icon: Wrench, title: 'خدمات زیر ۲۴ ساعت', desc: 'قطعات همیشه موجود. تعمیر یا تعویض سریع. نه هفته‌ها انتظار مثل نمونه‌های چینی.' },
    { icon: HeartHandshake, title: 'پشتیبانی مادام‌العمر', desc: '۱۰+ سال تأمین قطعات یدکی و خدمات فنی. آپدیت رایگان نرم‌افزار.' },
    { icon: BadgeCheck, title: 'گارانتی واقعی', desc: '۱۲ ماه گارانتی کامل الکترونیک و مکانیک. تعویض رایگان قطعات معیوب.' },
    { icon: Settings, title: 'نرم‌افزار فارسی', desc: 'رابط کاربری کاملاً فارسی. گزارش‌گیری، مدیریت بازی و سیستم باشگاهی.' },
    { icon: Rocket, title: 'مشاوره کسب‌وکار', desc: 'کمک در انتخاب مکان، طراحی آرنا، قیمت‌گذاری بلیت و استراتژی بازاریابی.' },
  ];

  const testimonials = [
    { name: 'مجموعه گلدن‌لند', city: 'تهران، شهرک غرب', text: 'بازگشت سرمایه ما در ۷ ماه اتفاق افتاد. کیفیت تجهیزات عالی و پشتیبانی سریع.', rating: 5 },
    { name: 'شهربازی پارادایس', city: 'مشهد', text: 'از نمونه چینی به فان‌تک مهاجرت کردیم. تفاوت کیفیت و خدمات قابل مقایسه نیست.', rating: 5 },
    { name: 'مجموعه فان‌سیتی', city: 'اصفهان', text: 'سیستم امتیازدهی و نرم‌افزار فارسی باعث شده مشتری‌ها برگردند. فروش ۳۰٪ رشد کرد.', rating: 5 },
    { name: 'لیزرتگ آفتاب', city: 'کرج', text: 'تجربه نصب و آموزش فوق‌العاده بود. در ۲ روز آماده افتتاح شدیم.', rating: 5 },
  ];

  const targetAudiences = [
    { icon: Building2, title: 'مالکین شهربازی سرپوشیده', desc: 'افزودن لیزرتگ به مجموعه بازی‌ها با کمترین فضا و بیشترین سود.' },
    { icon: Target, title: 'سرمایه‌گذاران حوزه تفریحات', desc: 'کسب‌وکاری با ROI سریع، ریسک پایین و مدل درآمدی اثبات‌شده.' },
    { icon: Users, title: 'مدیران مراکز تفریحی', desc: 'جذب مخاطب جدید (خانواده‌ها) و افزایش زمان ماندگاری مشتری.' },
    { icon: Gamepad2, title: 'علاقه‌مندان به گیمینگ', desc: 'ترکیب بازی ویدیویی و فعالیت فیزیکی در یک تجربه هیجان‌انگیز.' },
  ];

  const faqs = [
    {
      q: 'هزینه کامل راه اندازی لیزرتگ در سال ۱۴۰۵ چقدر است؟',
      a: 'هزینه راه اندازی لیزرتگ شامل خرید تجهیزات، طراحی آرنا، نصب و آموزش است. برای پکیج اقتصادی ۸ نفره حدود ۸۰۰ میلیون، پکیج حرفه‌ای ۱۴ نفره حدود ۱.۲ میلیارد و پکیج لاکچری ۲۴ نفره حدود ۲.۵ میلیارد تومان سرمایه نیاز دارید. قیمت دستگاه لیزرتگ بر اساس کیفیت قطعات و مدل انتخابی متغیر است.'
    },
    {
      q: 'تفاوت تجهیزات لیزرتگ فان‌تک با نمونه‌های چینی و وارداتی چیست؟',
      a: 'فان‌تک تولیدکننده داخلی است نه واردکننده. این یعنی: ۱) تعمیرات زیر ۲۴ ساعت (نه هفته‌ها انتظار)، ۲) قطعات یدکی همیشه موجود، ۳) نرم‌افزار کاملاً فارسی، ۴) گارانتی واقعی با تعویض رایگان، ۵) پشتیبانی ۱۰+ سال. نمونه‌های چینی معمولاً پشتیبانی ندارند و در صورت خرابی، ماه‌ها معطل قطعات می‌شوید.'
    },
    {
      q: 'بازی لیزری شهربازی چگونه کار می‌کند و آیا برای چشم ضرر دارد؟',
      a: 'بازی لیزری یا لیزرتگ سالنی از اشعه مادون قرمز (Infrared) استفاده می‌کند، دقیقاً مثل ریموت کنترل تلویزیون. این دستگاه لیزرتگ ۱۰۰٪ بی‌خطر است و هیچ آسیبی به چشم یا پوست نمی‌رساند. کودکان از ۶ سال و بزرگسالان تا هر سنی می‌توانند بازی کنند. این یکی از دلایل اصلی محبوبیت لیزرتگ نسبت به پینت‌بال است.'
    },
    {
      q: 'درآمد ماهانه یک باشگاه لیزرتگ چقدر است؟',
      a: 'درآمد بستگی به موقعیت، تعداد تجهیزات، قیمت بلیت و ساعات کار دارد. به طور متوسط با ۵۰٪ اشغال ظرفیت: پکیج ۸ نفره ۸۰-۱۲۰ میلیون/ماه، پکیج ۱۴ نفره ۱۵۰-۲۵۰ میلیون/ماه، پکیج ۲۴ نفره ۳۵۰-۵۵۰ میلیون/ماه. با حاشیه سود ۸۵٪+، بازگشت سرمایه معمولاً ۶ تا ۱۰ ماه است.'
    },
    {
      q: 'آیا امکان خرید اقساطی تجهیزات لیزرتگ وجود دارد؟',
      a: 'بله، فان‌تک امکان خرید اقساطی با چک صیادی تا ۱۲ ماه را ارائه می‌دهد. با پیش‌پرداخت ۳۰٪ می‌توانید تجهیزات را تحویل بگیرید و مابقی را از محل درآمد باشگاه پرداخت کنید. این شرایط برای پکیج‌های حرفه‌ای و لاکچری فعال است.'
    },
    {
      q: 'حداقل فضای لازم برای راه‌اندازی آرنای لیزرتگ چقدر است؟',
      a: 'حداقل ۱۰۰ متر مربع با ارتفاع ۲.۵ متر برای شروع کافی است. برای تجربه بهتر و ظرفیت بیشتر، ۱۵۰ تا ۳۰۰ متر ایده‌آل است. فضا می‌تواند سرپوشیده (ترجیحاً) یا نیمه‌روباز باشد. تیم فان‌تک طراحی ۳D رایگان آرنا را بر اساس فضای شما انجام می‌دهد.'
    },
    {
      q: 'زمان نصب و راه‌اندازی چقدر طول می‌کشد؟',
      a: 'از سفارش تا افتتاح: طراحی آرنا ۳-۵ روز، تولید تجهیزات ۱۰-۱۵ روز، ارسال ۱-۳ روز، نصب و تست ۱-۲ روز، آموزش ۱ روز. مجموعاً ۱۵ تا ۲۵ روز کاری. در صورت نیاز فوری، امکان تسریع وجود دارد.'
    },
    {
      q: 'چه شهرهایی امکان خرید و نصب تجهیزات وجود دارد؟',
      a: 'فان‌تک به تمام شهرهای ایران خدمات می‌دهد. ارسال رایگان به سراسر کشور. نصب حضوری در تهران، کرج، اصفهان، مشهد، شیراز، تبریز و سایر شهرهای بزرگ. برای شهرهای کوچک‌تر، نصب از راه دور با پشتیبانی ویدیویی انجام می‌شود.'
    },
  ];

  /* ═══════════════════════════════════════════════════════════════════════════
     SCHEMA MARKUP (SEO)
  ═══════════════════════════════════════════════════════════════════════════ */

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'تجهیزات لیزرتگ حرفه‌ای فان‌تک',
    description: 'خرید تجهیزات لیزرتگ ایرانی با گارانتی ۱۲ ماهه، نرم‌افزار فارسی و پشتیبانی مادام‌العمر. راه‌اندازی باشگاه لیزرتگ با بازگشت سرمایه زیر ۱۰ ماه.',
    image: ['/seo-lasertag.webp', '/seo-factory.webp', '/seo-character.webp'],
    brand: { '@type': 'Brand', name: 'فان‌تک' },
    manufacturer: { '@type': 'Organization', name: 'گروه صنعتی فان‌تک' },
    offers: {
      '@type': 'AggregateOffer',
      lowPrice: '800000000',
      highPrice: '2500000000',
      priceCurrency: 'IRR',
      availability: 'https://schema.org/InStock',
      seller: { '@type': 'Organization', name: 'فان‌تک' }
    },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', reviewCount: '347', bestRating: '5' }
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'فان‌تک - تولیدکننده تجهیزات لیزرتگ',
    description: 'بزرگترین تولیدکننده تجهیزات لیزرتگ در ایران. فروش، نصب و پشتیبانی سیستم‌های لیزرتگ حرفه‌ای.',
    image: '/seo-factory.webp',
    telephone: '+989194609590',
    url: 'https://funtech.ir',
    address: { '@type': 'PostalAddress', addressCountry: 'IR', addressLocality: 'تهران' },
    priceRange: '$$$$',
    openingHours: 'Sa-Th 09:00-21:00'
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: locale === 'fa' ? 'صفحه اصلی' : 'Home', item: `https://funtech.ir/${locale}` },
      { '@type': 'ListItem', position: 2, name: locale === 'fa' ? 'محصولات' : 'Products', item: `https://funtech.ir/${locale}/products` },
      { '@type': 'ListItem', position: 3, name: locale === 'fa' ? 'لیزرتگ' : 'Laser Tag', item: `https://funtech.ir/${locale}/products/لیزر-تگ` }
    ]
  };

  return (
    <>
      {/* Schema Markup */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <main dir="rtl" className="min-h-screen bg-slate-950 text-white">

        {/* ═══════════════════════════════════════════════════════════════════
            SECTION 1: HERO
        ═══════════════════════════════════════════════════════════════════ */}
        {slides && slides.length > 0 ? (
          <HeroSlider slides={slides} locale={locale} />
        ) : (
          <header ref={heroRef} className="relative min-h-[100svh] overflow-hidden">
            <motion.div style={{ y: bgY, scale: bgScale }} className="absolute inset-0">
              <Image
                src="/seo-lasertag.webp"
                alt="خرید تجهیزات لیزرتگ و راه‌اندازی باشگاه در تهران و سراسر ایران - لیست قیمت ۱۴۰۵"
                fill
                priority
                sizes="100vw"
                className="object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/30 to-slate-950" />
              <div className="absolute inset-0 bg-[radial-gradient(1200px_circle_at_70%_20%,rgba(245,158,11,0.2),transparent_55%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(800px_circle_at_20%_80%,rgba(34,211,238,0.1),transparent_55%)]" />
            </motion.div>

            <div className="relative z-10 mx-auto max-w-7xl px-4 pt-24 pb-16">
              <div className="grid items-center gap-10 lg:grid-cols-12">

                {/* Hero Content */}
                <motion.div
                  initial={{ opacity: 1, y: 0 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="lg:col-span-7"
                >
                  <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/25 bg-amber-500/10 px-4 py-2">
                    <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
                    <span className="text-xs font-bold text-amber-300 tracking-wide">
                      LASER TAG SYSTEM • ۱۴۰۵
                    </span>
                  </div>

                  <h1 className="mt-6 text-4xl font-black leading-tight sm:text-5xl md:text-6xl">
                    خرید تجهیزات لیزرتگ
                    <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-l from-amber-300 via-yellow-400 to-orange-500 animate-gradient-x">
                      برای راه‌اندازی کسب‌وکار پرسود
                    </span>
                  </h1>

                  <p className="mt-6 text-lg leading-relaxed text-slate-300 max-w-2xl">
                    <strong className="text-white">فان‌تک</strong> بزرگترین تولیدکننده و فروشنده <strong className="text-white">تجهیزات لیزرتگ</strong> در ایران.
                    خرید مدرن‌ترین <strong className="text-amber-300">دستگاه لیزرتگ</strong> و سیستم <strong className="text-amber-300">بازی لیزری شهربازی</strong> با گارانتی ۱۲ ماهه،
                    نرم‌افزار فارسی و پشتیبانی مادام‌العمر. ما در تمام مراحل موفقیت در کنار شما هستیم.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      onClick={() => setShowPhoneModal(true)}
                      className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-l from-amber-500 to-orange-500 px-6 py-4 font-black text-black shadow-lg shadow-amber-500/25 hover:brightness-110 transition"
                    >
                      <Phone className="h-5 w-5" />
                      تماس با واحد فروش
                      <ChevronLeft className="h-5 w-5" />
                    </button>

                    <Link
                      href={`/${locale}/catalogue`}
                      className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-6 py-4 font-bold hover:bg-white/10 transition"
                    >
                      <Package className="h-5 w-5" />
                      مشاهده کاتالوگ
                    </Link>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2 text-xs text-slate-400">
                    {['گارانتی ۱۲ ماهه', 'پشتیبانی ۱۰ ساله', 'تعمیر زیر ۲۴ ساعت', 'ارسال رایگان'].map((badge) => (
                      <span key={badge} className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
                        <CheckCircle className="h-3 w-3 text-emerald-400" />
                        {badge}
                      </span>
                    ))}
                  </div>
                </motion.div>

                {/* Hero Dashboard */}
                <motion.aside
                  initial={{ opacity: 1, y: 0 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="lg:col-span-5"
                >
                  <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.07] to-transparent p-[1px]">
                    <div className="rounded-3xl bg-slate-950/70 backdrop-blur-xl p-6">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="text-sm text-slate-400">نمای کلی سرمایه‌گذاری</div>
                          <div className="mt-1 text-xl font-black">پکیج ۱۴ نفره (پیشنهادی)</div>
                        </div>
                        <div className="rounded-2xl bg-amber-500/10 border border-amber-500/20 p-3">
                          <BarChart3 className="h-6 w-6 text-amber-400" />
                        </div>
                      </div>

                      <div className="mt-6 grid grid-cols-3 gap-3">
                        {[
                          { icon: Trophy, v: 500, s: '+', t: 'پروژه موفق' },
                          { icon: Shield, v: 12, s: '', t: 'ماه گارانتی' },
                          { icon: TrendingUp, v: 85, s: '%', t: 'حاشیه سود' },
                        ].map((it, idx) => (
                          <div key={idx} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center">
                            <it.icon className="mx-auto h-5 w-5 text-amber-400 mb-2" />
                            <div className="text-2xl font-black text-white">
                              <AnimatedCounter end={it.v} suffix={it.s} />
                            </div>
                            <div className="text-[11px] text-slate-400">{it.t}</div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-slate-400">درآمد ماهانه تخمینی</span>
                          <span className="font-bold text-amber-300">۱۵۰ تا ۲۵۰ میلیون</span>
                        </div>
                        <div className="mt-4 flex h-14 items-end gap-1">
                          {[35, 48, 40, 60, 52, 72, 58, 80, 68, 90, 75, 95].map((h, i) => (
                            <div
                              key={i}
                              className="flex-1 rounded-sm bg-gradient-to-t from-amber-500/60 to-orange-500/30"
                              style={{ height: `${h}%` }}
                            />
                          ))}
                        </div>
                        <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500">
                          <span>* با ۵۰٪ ظرفیت و ۴ ساعت مفید</span>
                          <span className="text-emerald-400 font-medium">ROI: ۷-۹ ماه</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.aside>
              </div>

              <div className="mt-10 flex justify-center">
                <a href="#intro" className="inline-flex flex-col items-center gap-2 text-slate-400 hover:text-amber-300 transition">
                  <span className="text-xs">بیشتر بخوانید</span>
                  <ArrowDown className="h-5 w-5 animate-bounce" />
                </a>
              </div>
            </div>
          </header>
        )}

        {/* ═══════════════════════════════════════════════════════════════════
            SECTION 2: INTRODUCTION (SEO-RICH)
        ═══════════════════════════════════════════════════════════════════ */}
        <section id="intro" className="relative py-24">
          <div className="absolute inset-0 bg-[radial-gradient(900px_circle_at_20%_20%,rgba(245,158,11,0.1),transparent_55%)]" />
          <div className="mx-auto max-w-7xl px-4">
            <div className="grid gap-12 lg:grid-cols-12 items-start">

              {/* Main Content */}
              <motion.article
                initial={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ duration: 0.5 }}
                className="lg:col-span-7"              >
                <div className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-sm p-8">
                  <div className="flex items-center gap-2 text-amber-300">
                    <Sparkles className="h-5 w-5" />
                    <span className="text-sm font-bold">راهنمای جامع خرید</span>
                  </div>

                  <h2 className="mt-4 text-3xl sm:text-4xl font-black leading-tight">
                    لیزرتگ چیست و چرا سودآورترین بازی تفریحی است؟
                  </h2>

                  <div className="mt-6 space-y-5 text-slate-300 leading-relaxed">
                    <p>
                      <strong className="text-white">لیزرتگ (Laser Tag)</strong> یا همان پینت‌بال لیزری، مدرن‌ترین و محبوب‌ترین بازی گروهی در سراسر جهان است. در این بازی، بازیکنان با استفاده از <strong className="text-amber-300">تفنگ‌های لیزری (اشعه مادون قرمز)</strong> و <strong className="text-amber-300">جلیقه‌های سنسوردار</strong> در قالب دو یا چند تیم به رقابت می‌پردازند.
                    </p>

                    <p>
                      اما چرا لیزرتگ برای <strong className="text-white">سرمایه‌گذاری و راه‌اندازی کسب‌وکار</strong> بهترین انتخاب است؟ پاسخ ساده است: <strong className="text-emerald-400">هزینه مصرفی صفر</strong>. برخلاف پینت‌بال که هر بازیکن باید گلوله رنگی بخرد (۵۰ تا ۱۰۰ هزار تومان)، در لیزرتگ هیچ مواد مصرفی وجود ندارد. یعنی تقریباً تمام درآمد فروش بلیت، <strong className="text-white">تبدیل به سود خالص</strong> می‌شود.
                    </p>

                    <p>
                      از نظر ایمنی، لیزرتگ از اشعه مادون قرمز (Infrared) استفاده می‌کند که کاملاً بی‌خطر است — دقیقاً مثل ریموت کنترل تلویزیون. این یعنی <strong className="text-amber-300">کودکان از ۶ سال</strong> و بزرگسالان تا هر سنی می‌توانند بازی کنند. در نتیجه، طیف مشتریان شما بسیار وسیع‌تر از پینت‌بال خواهد بود.
                    </p>

                    <p>
                      <strong className="text-white">خرید تجهیزات لیزرتگ از فان‌تک</strong> چند مزیت کلیدی دارد: اول، ما <strong className="text-amber-300">تولیدکننده داخلی</strong> هستیم نه واردکننده. یعنی قیمت کارخانه بدون واسطه، قطعات همیشه موجود، و تعمیرات زیر ۲۴ ساعت. دوم، نرم‌افزار مدیریت بازی کاملاً <strong className="text-amber-300">فارسی</strong> است با گزارش‌گیری، سیستم امتیازدهی و مدیریت باشگاهی.
                    </p>
                  </div>

                  {/* Key Benefits Grid */}
                  <div className="mt-8 grid sm:grid-cols-2 gap-3">
                    {[
                      { icon: Users, title: 'مخاطب وسیع', desc: 'خانواده‌ها، نوجوانان، ایونت شرکتی' },
                      { icon: Banknote, title: 'هزینه مصرفی صفر', desc: 'سود خالص ۸۰-۹۰ درصد' },
                      { icon: Timer, title: 'چرخش سریع', desc: 'هر بازی ۱۵-۲۰ دقیقه' },
                      { icon: Shield, title: 'ایمنی کامل', desc: 'بدون درد، بدون لکه' },
                    ].map((it, idx) => (
                      <div key={idx} className="rounded-2xl border border-white/10 bg-slate-950/50 p-4">
                        <div className="flex items-start gap-3">
                          <div className="mt-0.5 rounded-xl bg-amber-500/15 border border-amber-500/20 p-2">
                            <it.icon className="h-5 w-5 text-amber-300" />
                          </div>
                          <div>
                            <div className="font-bold">{it.title}</div>
                            <div className="text-sm text-slate-400 mt-0.5">{it.desc}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <button
                      onClick={() => setShowPhoneModal(true)}
                      className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-3 font-bold text-black hover:bg-amber-400 transition"
                    >
                      <Phone className="h-5 w-5" />
                      تماس با واحد فروش
                    </button>
                    <a
                      href="#comparison"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 font-bold hover:bg-white/10 transition"
                    >
                      <Target className="h-5 w-5" />
                      مقایسه با پینت‌بال
                    </a>
                  </div>
                </div>
              </motion.article>

              {/* Sidebar */}
              <motion.aside
                initial={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="lg:col-span-5 space-y-4"
              >
                {/* Factory Image Card */}
                <div className="rounded-3xl border border-white/10 bg-white/[0.03] overflow-hidden">
                  <div className="relative aspect-[16/10]">
                    <Image
                      src="/seo-factory.webp"
                      alt="خط تولید استاندارد و کارخانه تولید وسایل شهربازی و تجهیزات لیزرتگ فان‌تک در تهران"
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                    <div className="absolute bottom-4 right-4 left-4 grid grid-cols-2 gap-3">
                      <div className="rounded-xl bg-black/60 backdrop-blur border border-white/10 p-3">
                        <div className="text-xs text-slate-400">مزیت کلیدی</div>
                        <div className="font-black text-amber-300">تولید داخلی</div>
                      </div>
                      <div className="rounded-xl bg-black/60 backdrop-blur border border-white/10 p-3">
                        <div className="text-xs text-slate-400">زمان تعمیر</div>
                        <div className="font-black text-amber-300">زیر ۲۴ ساعت</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Tech Specs Card */}
                <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <h3 className="font-black text-lg">مشخصات دستگاه لیزرتگ</h3>
                    <div className="rounded-xl bg-violet-500/15 border border-violet-500/25 p-2">
                      <Cpu className="h-5 w-5 text-violet-400" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    {techSpecs.slice(0, 5).map((spec, i) => (
                      <div key={i} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                        <div className="flex items-center gap-2">
                          <spec.icon className="h-4 w-4 text-slate-500" />
                          <span className="text-sm text-slate-400">{spec.label}</span>
                        </div>
                        <span className="font-bold text-white">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Internal Links Section (New for SEO) */}
                <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-amber-500/5 to-transparent p-6">
                  <h3 className="font-black text-lg mb-4 flex items-center gap-2">
                    <FileText className="h-5 w-5 text-amber-400" />
                    دانستنی‌های لیزرتگ
                  </h3>
                  <div className="space-y-3">
                    <Link href={`/${locale}/news/بهترین-تولید-کننده-لیزرتگ-ایران`} className="group flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition">
                      <span className="text-sm font-bold text-slate-300 group-hover:text-amber-300">بهترین تولید کننده لیزرتگ</span>
                      <ChevronLeft className="h-4 w-4 text-slate-500" />
                    </Link>
                    <Link href={`/${locale}/news/سود-لیزرتگ-تجهیزات`} className="group flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition">
                      <span className="text-sm font-bold text-slate-300 group-hover:text-amber-300">سود و درآمد بازی لیزری</span>
                      <ChevronLeft className="h-4 w-4 text-slate-500" />
                    </Link>
                    <Link href={`/${locale}/news/هزینه-راه-اندازی-شهربازی-سرپوشیده`} className="group flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition">
                      <span className="text-sm font-bold text-slate-300 group-hover:text-amber-300">هزینه راه اندازی لیزرتگ</span>
                      <ChevronLeft className="h-4 w-4 text-slate-500" />
                    </Link>
                  </div>
                </div>

                {/* Guarantee Badge */}
                <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/25 p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-emerald-500/15 flex items-center justify-center">
                      <BadgeCheck className="h-6 w-6 text-emerald-400" />
                    </div>
                    <div>
                      <div className="font-bold text-emerald-400">گارانتی ۱۲ ماهه واقعی</div>
                      <div className="text-sm text-slate-400">+ پشتیبانی مادام‌العمر و تعویض رایگان</div>
                    </div>
                  </div>
                </div>
              </motion.aside>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            SECTION 3: TARGET AUDIENCES
        ═══════════════════════════════════════════════════════════════════ */}
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-black">
                خرید تجهیزات لیزرتگ برای چه کسانی <span className="text-amber-300">مناسب است؟</span>
              </h2>
              <p className="mt-3 text-slate-400 max-w-2xl mx-auto">
                اگر به دنبال خرید بازی لیزری شهربازی یا لیزرتگ برای خانه کودک هستید، فان تک بهترین راهکارها را دارد.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {targetAudiences.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 hover:border-amber-500/30 transition-colors"
                >
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/15 border border-amber-500/20 flex items-center justify-center">
                    <item.icon className="h-6 w-6 text-amber-400" />
                  </div>
                  <h3 className="mt-4 font-bold text-lg">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            SECTION 4: COMPARISON TABLE
        ═══════════════════════════════════════════════════════════════════ */}
        <section id="comparison" className="py-24 bg-gradient-to-b from-amber-950/10 to-transparent scroll-mt-10">
          <div className="mx-auto max-w-5xl px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-black">
                لیزرتگ <span className="text-emerald-400">در مقابل</span> پینت‌بال
              </h2>
              <p className="mt-3 text-slate-400 max-w-2xl mx-auto">
                مقایسه جامع از نظر سودآوری، ایمنی و هزینه‌های عملیاتی
              </p>
            </div>

            <motion.div
              initial={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-3xl border border-white/10 overflow-hidden"
            >
              {/* Header */}
              <div className="grid grid-cols-3 bg-white/5">
                <div className="p-4 text-center font-bold text-slate-400 border-b border-white/5">ویژگی</div>
                <div className="p-4 text-center font-bold text-amber-400 bg-amber-500/10 border-x border-b border-amber-500/20">
                  <Gamepad2 className="w-5 h-5 mx-auto mb-1" />
                  لیزرتگ
                </div>
                <div className="p-4 text-center font-bold text-slate-500 border-b border-white/5">پینت‌بال</div>
              </div>

              {/* Rows */}
              {comparisonData.map((row, i) => (
                <div key={i} className={`grid grid-cols-3 ${i % 2 === 0 ? 'bg-white/[0.02]' : ''}`}>
                  <div className="p-4 text-slate-300 text-sm border-t border-white/5">{row.feature}</div>
                  <div className={`p-4 text-center text-sm border-t border-x ${row.winner === 'laser' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'border-white/5 text-slate-400'}`}>
                    {row.winner === 'laser' && <CheckCircle className="w-4 h-4 inline ml-1" />}
                    {row.laser}
                  </div>
                  <div className="p-4 text-center text-sm text-slate-500 border-t border-white/5">{row.paintball}</div>
                </div>
              ))}
            </motion.div>

            <div className="mt-6 text-center">
              <p className="text-amber-300 font-medium">
                <TrendingUp className="w-5 h-5 inline ml-2" />
                نتیجه: لیزرتگ از نظر سودآوری ۲ تا ۳ برابر پینت‌بال است
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            SECTION 5: TECH FEATURES
        ═══════════════════════════════════════════════════════════════════ */}
        <section className="py-24">
          <div className="mx-auto max-w-7xl px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-black">
                ویژگی‌های تکنیکی تجهیزات <span className="text-amber-300">فان‌تک</span>
              </h2>
              <p className="text-slate-400 mt-3 max-w-2xl mx-auto">
                تکنولوژی اختصاصی که در نمونه‌های چینی و وارداتی پیدا نمی‌کنید
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {features.map((f, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: i * 0.03 }}
                  className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 hover:border-amber-500/30 transition-colors"
                >
                  <div className={`rounded-2xl p-3 bg-gradient-to-br ${f.grad} border border-white/10 inline-flex`}>
                    <f.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold">{f.title}</h3>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">{f.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            SECTION 6: PACKAGES
        ═══════════════════════════════════════════════════════════════════ */}
        <section id="packages" className="py-24 bg-gradient-to-b from-slate-900/50 to-transparent scroll-mt-10">
          <div className="mx-auto max-w-7xl px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-black">
                لیست قیمت <span className="text-amber-300">خرید تجهیزات لیزرتگ</span>
              </h2>
              <p className="text-slate-400 mt-3 max-w-2xl mx-auto">
                انتخاب پکیج مناسب بر اساس بودجه، فضای لیزرتگ سالنی و مدل درآمدی شما
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {packages.map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className={`relative rounded-3xl border-2 ${p.border} bg-white/[0.03] p-7 ${p.glow} transition ${p.recommended ? 'scale-[1.02]' : ''}`}
                >
                  {p.recommended && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-l from-amber-500 to-orange-500 px-5 py-1.5 text-sm font-black text-black flex items-center gap-2 shadow-lg shadow-amber-500/30">
                      <Crown className="h-4 w-4" />
                      پیشنهاد ما
                    </div>
                  )}

                  <div className="text-center">
                    <div className="text-xs text-slate-400">{p.en}</div>
                    <h3 className="mt-1 text-2xl font-black">{p.name}</h3>
                    <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-black/30 border border-white/10 px-4 py-1.5 text-sm text-slate-300">
                      <Users className="h-4 w-4 text-amber-300" />
                      {p.players} بازیکن
                    </div>
                  </div>

                  <div className="mt-5 text-center">
                    <div className="text-xs text-slate-500">سرمایه‌گذاری</div>
                    <div className="text-4xl font-black text-amber-400">{p.investment}</div>
                    <div className="text-xs text-slate-500">میلیون تومان</div>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-2">
                    <div className="rounded-xl bg-black/25 border border-white/10 p-3 text-center">
                      <div className="text-[11px] text-slate-500">درآمد ماهانه</div>
                      <div className="font-black text-emerald-300">{p.monthly}M</div>
                    </div>
                    <div className="rounded-xl bg-black/25 border border-white/10 p-3 text-center">
                      <div className="text-[11px] text-slate-500">بازگشت سرمایه</div>
                      <div className="font-black text-violet-300">{p.roi} ماه</div>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2 text-sm text-slate-300">
                    {p.items.map((it) => (
                      <li key={it} className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 text-xs text-slate-500 text-center">{p.ideal}</div>

                  <button
                    onClick={() => setShowPhoneModal(true)}
                    className={`mt-5 w-full rounded-2xl px-4 py-3.5 font-black transition ${p.button}`}
                  >
                    سفارش + مشاوره رایگان
                  </button>

                  {p.recommended && (
                    <div className="mt-4 text-center text-xs text-amber-300/80">
                      <CreditCard className="h-4 w-4 inline ml-1" />
                      امکان خرید اقساطی با چک صیادی
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mt-8 p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-center"
            >
              <PiggyBank className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
              <p className="text-emerald-300 font-medium">
                <strong>خرید اقساطی:</strong> پیش‌پرداخت ۳۰٪ + چک صیادی تا ۱۲ ماه
              </p>
              <p className="text-sm text-slate-400 mt-1">مابقی را از محل درآمد باشگاه پرداخت کنید</p>
            </motion.div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            SECTION 7: WHY FUNTECH
        ═══════════════════════════════════════════════════════════════════ */}
        <section className="py-24">
          <div className="mx-auto max-w-7xl px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Image */}
              <motion.div
                initial={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative rounded-3xl overflow-hidden order-2 lg:order-1"
              >
                <div className="aspect-[4/3] relative">
                  <Image
                    src="/seo-character.webp"
                    alt="تجهیزات هوشمند لیزرتگ شامل جلیقه سنسوردار و اسلحه لیزری حرفه‌ای فان‌تک"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-l from-slate-950/80 via-transparent to-transparent" />
                </div>
                <div className="absolute top-6 right-6 px-4 py-2 rounded-full bg-amber-500/20 border border-amber-500/30 backdrop-blur-sm flex items-center gap-2">
                  <Factory className="w-4 h-4 text-amber-400" />
                  <span className="text-sm text-amber-400 font-bold">ساخت ایران</span>
                </div>
              </motion.div>

              {/* Content */}
              <motion.div
                initial={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="order-1 lg:order-2"
              >
                <h2 className="text-3xl sm:text-4xl font-black mb-6">
                  چرا <span className="text-amber-300">فان‌تک</span> انتخاب اول سرمایه‌گذاران است؟
                </h2>

                <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                  فان‌تک <strong className="text-white">تولیدکننده داخلی</strong> تجهیزات لیزرتگ است، نه واردکننده. این تفاوت یعنی قیمت کمتر، خدمات سریع‌تر و پشتیبانی واقعی.
                </p>

                <div className="space-y-4">
                  {whyFuntech.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-start gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-amber-500/30 transition-colors"
                    >
                      <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-500/20 flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-6 h-6 text-amber-400" />
                      </div>
                      <div>
                        <h3 className="font-bold">{item.title}</h3>
                        <p className="text-sm text-slate-400 mt-1">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            SECTION 8: SETUP STEPS
        ═══════════════════════════════════════════════════════════════════ */}
        <section className="py-24 bg-gradient-to-b from-slate-900/50 to-transparent">
          <div className="mx-auto max-w-6xl px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-black">
                مراحل <span className="text-amber-300">راه‌اندازی باشگاه</span>
              </h2>
              <p className="text-slate-400 mt-3">از سفارش تا افتتاح در کمتر از یک ماه</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {setupSteps.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: i * 0.05 }}
                  className="rounded-3xl border border-white/10 bg-white/[0.03] p-6"
                >
                  <div className="flex items-start justify-between">
                    <div className="rounded-2xl bg-amber-500/15 border border-amber-500/20 p-3">
                      <s.icon className="h-6 w-6 text-amber-300" />
                    </div>
                    <span className="flex items-center gap-1 text-xs text-slate-400 rounded-full bg-black/20 border border-white/10 px-3 py-1">
                      <Clock className="h-3 w-3" />
                      {s.time}
                    </span>
                  </div>
                  <div className="mt-2 text-xs text-amber-400 font-bold">مرحله {i + 1}</div>
                  <h3 className="mt-1 font-black text-lg">{s.title}</h3>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">{s.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            SECTION 9: TESTIMONIALS
        ═══════════════════════════════════════════════════════════════════ */}
        <section className="py-24">
          <div className="mx-auto max-w-6xl px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-black">
                مشتریان <span className="text-amber-300">موفق</span> فان‌تک
              </h2>
              <p className="text-slate-400 mt-3">نظرات واقعی از مدیران باشگاه‌های فعال</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {testimonials.map((t, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: i * 0.05 }}
                  className="rounded-3xl border border-white/10 bg-white/[0.03] p-6"
                >
                  <Quote className="w-8 h-8 text-amber-400/40 mb-3" />
                  <p className="text-slate-300 text-sm leading-relaxed">{t.text}</p>
                  <div className="mt-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center font-bold text-amber-400">
                      {t.name[0]}
                    </div>
                    <div>
                      <div className="font-bold text-sm">{t.name}</div>
                      <div className="text-xs text-slate-500">{t.city}</div>
                    </div>
                  </div>
                  <div className="mt-3 flex gap-1">
                    {[...Array(t.rating)].map((_, j) => (
                      <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            SECTION 10: FAQ
        ═══════════════════════════════════════════════════════════════════ */}
        <section className="py-24 bg-gradient-to-b from-slate-950 to-black">
          <div className="mx-auto max-w-4xl px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-black">
                سوالات متداول <span className="text-amber-300">خرید تجهیزات لیزرتگ</span>
              </h2>
              <p className="text-slate-400 mt-3">پاسخ به پرتکرارترین سوالات خریداران</p>
            </div>

            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.03 }}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] overflow-hidden"
                >
                  <button
                    className="w-full flex items-center justify-between p-5 text-right"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    <h3 className="font-bold text-slate-200 pl-4 text-sm sm:text-base">{faq.q}</h3>
                    <ChevronDown className={`h-5 w-5 text-amber-300 flex-shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {openFaq === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <p className="px-5 pb-5 text-slate-400 leading-relaxed text-sm">{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            SECTION 11: FINAL CTA
        ═══════════════════════════════════════════════════════════════════ */}
        <section className="py-24">
          <div className="mx-auto max-w-5xl px-4">
            <motion.div
              initial={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative rounded-[2rem] overflow-hidden"
            >
              <div className="absolute inset-0">
                <Image
                  src="/seo-lasertag.webp"
                  alt="مشاوره رایگان خرید و برآورد هزینه راه‌اندازی مرکز تفریحی لیزرتگ - فان‌تک"
                  fill
                  className="object-cover"
                  sizes="100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-amber-600/90 via-orange-600/90 to-red-600/90" />
              </div>

              <div className="relative p-10 sm:p-16 text-center">
                <div className="w-20 h-20 mx-auto mb-6 rounded-3xl bg-white/20 backdrop-blur flex items-center justify-center">
                  <Rocket className="w-10 h-10 text-white" />
                </div>

                <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4">
                  آماده شروع کسب‌وکار پرسود هستید؟
                </h2>

                <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
                  همین امروز با کارشناسان فان‌تک تماس بگیرید و <strong>مشاوره رایگان</strong>، <strong>کاتالوگ PDF</strong> و <strong>طراحی ۳D آرنا</strong> دریافت کنید
                </p>

                <div className="flex flex-wrap justify-center gap-3 mb-6">
                  {['مشاوره رایگان', 'کاتالوگ محصولات', 'طراحی ۳D رایگان', 'پیش‌فاکتور آنلاین'].map((text, i) => (
                    <div key={i} className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-sm">
                      <CheckCircle className="w-4 h-4" />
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
                    تماس با واحد فروش
                  </button>
                  <Link
                    href={`/${locale}/catalogue`}
                    className="inline-flex items-center justify-center gap-3 px-8 py-5 bg-green-500 hover:bg-green-400 rounded-2xl font-bold text-xl transition"
                  >
                    <Package className="w-6 h-6 text-white" />
                    مشاهده کاتالوگ
                  </Link>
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
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/10 bg-slate-950/95 backdrop-blur-xl p-4 lg:hidden"
            >
              <div className="mx-auto flex max-w-lg gap-3">
                <button
                  onClick={() => setShowPhoneModal(true)}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-3.5 font-black text-black"
                >
                  <Phone className="h-5 w-5" />
                  تماس
                </button>
                <a
                  href="https://wa.me/989194609590"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3.5 font-black"
                >
                  <MessageCircle className="h-5 w-5" />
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
            themeColor="#f59e0b"
          />
        )}
      </AnimatePresence>

      {/* Styles */}
      <style jsx global>{`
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

export default LaserTagPage;
