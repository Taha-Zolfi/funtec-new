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
  Layers, Lock, Settings, Lightbulb, Wind, Gauge, Activity, Footprints,
  Brain, Heart, Flame, Gem, Rocket, Gift, AlertTriangle, CircleDot,
  ScanLine, Boxes, Grid3X3, Move3D, Maximize2, RefreshCw, Play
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
const LaserMazePage = ({ locale = 'fa', slides = [] }) => {
  const { t: tProducts } = useTranslation('products');
  const [showPhoneModal, setShowPhoneModal] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const [showMobileCTA, setShowMobileCTA] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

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
    { icon: Users, label: 'تعداد بازیکن', value: '۱-۲ نفر', desc: 'همزمان' },
    { icon: Maximize2, label: 'فضای مورد نیاز', value: '۱۲-۲۵ متر', desc: 'مربع' },
    { icon: Zap, label: 'تعداد پرتو', value: '۱۶-۴۸', desc: 'قابل ارتقا' },
    { icon: Lightbulb, label: 'رنگ لیزر', value: 'سبز/قرمز', desc: 'انتخابی' },
    { icon: Volume2, label: 'سیستم صوتی', value: 'استریو', desc: 'هوشمند' },
    { icon: Shield, label: 'کلاس ایمنی', value: 'Class 1', desc: 'ایمن' },
  ];

  const features = [
    {
      icon: Layers,
      title: 'سناریوهای چندگانه و قابل تنظیم',
      desc: 'دستگاه‌های ما قابلیت تعریف سطوح دشواری مختلف (آسان، متوسط، سخت و حرفه‌ای) را دارند. شما می‌توانید تعداد لیزرهای فعال و حساسیت آن‌ها را برای کودکان یا بزرگسالان تغییر دهید.',
      grad: 'from-purple-500/25 to-fuchsia-500/10'
    },
    {
      icon: Move3D,
      title: 'چیدمان منعطف و هوشمند',
      desc: 'برخلاف سیستم‌های ثابت، لیزر ماز فان‌تک امکان تغییر زاویه و مکان لیزرها را به شما می‌دهد تا هر چند وقت یکبار مسیر بازی را تغییر دهید و تجربه تازه‌ای برای مشتریان تکراری ایجاد کنید.',
      grad: 'from-cyan-500/20 to-blue-500/10'
    },
    {
      icon: Sparkles,
      title: 'جلوه‌های ویژه بصری و صوتی',
      desc: 'استفاده از لیزرهای سبز خطی پرقدرت (اما ایمن)، نورپردازی UV بلک‌لایت، دستگاه دودساز اتوماتیک و سیستم صوتی هیجانی که با هر برخورد یا موفقیت واکنش نشان می‌دهد.',
      grad: 'from-amber-500/20 to-orange-500/10'
    },
    {
      icon: Shield,
      title: 'ایمنی صد در صد تضمینی',
      desc: 'ما از لیزرهای استاندارد Class 1 با توان کنترل‌شده استفاده می‌کنیم که هیچ آسیبی به چشم یا پوست نمی‌رسانند. همچنین طراحی محیط فاقد لبه‌های تیز و خطرناک است.',
      grad: 'from-emerald-500/20 to-teal-500/10'
    },
    {
      icon: Monitor,
      title: 'سیستم امتیازدهی دقیق',
      desc: 'نمایشگر بزرگ LED بیرون اتاق، زمان، امتیاز و تعداد خطاها را به صورت زنده نمایش می‌دهد که باعث ایجاد حس رقابت و جذب تماشاچیان می‌شود.',
      grad: 'from-violet-500/20 to-purple-500/10'
    },
    {
      icon: Cpu,
      title: 'کیفیت ساخت صنعتی',
      desc: 'استفاده از سنسورهای صنعتی مقاوم در برابر گرد و غبار و رطوبت، و آینه‌های با کیفیت بالا که نیاز به تنظیم مداوم را از بین می‌برد.',
      grad: 'from-rose-500/20 to-red-500/10'
    },
    {
      icon: Wind,
      title: 'دستگاه مه‌ساز حرفه‌ای',
      desc: 'مه‌ساز (Fog Machine) اتوماتیک با مایع بهداشتی و ضد حساسیت که پرتوهای لیزر را به صورت خطوط درخشان در فضا نمایان می‌کند.',
      grad: 'from-sky-500/20 to-indigo-500/10'
    },
    {
      icon: RefreshCw,
      title: 'به‌روزرسانی نرم‌افزاری',
      desc: 'امکان افزودن سناریوهای جدید، تغییر موسیقی و صداها، و آپدیت سیستم امتیازدهی به صورت رایگان و از راه دور.',
      grad: 'from-indigo-500/20 to-blue-500/10'
    },
  ];

  const comparisonData = [
    { feature: 'فضای مورد نیاز', laserMaze: '۱۲-۲۵ متر مربع', escapeRoom: '۳۰-۶۰ متر مربع', winner: 'maze' },
    { feature: 'مدت هر بازی', laserMaze: '۲-۳ دقیقه', escapeRoom: '۴۵-۶۰ دقیقه', winner: 'maze' },
    { feature: 'نیاز به اپراتور', laserMaze: 'خیر (اتوماتیک)', escapeRoom: 'بله (حداقل ۱ نفر)', winner: 'maze' },
    { feature: 'ظرفیت ساعتی', laserMaze: '۲۰-۳۰ نفر', escapeRoom: '۶-۸ نفر', winner: 'maze' },
    { feature: 'هزینه راه‌اندازی', laserMaze: 'متوسط', escapeRoom: 'بالا', winner: 'maze' },
    { feature: 'بازگشت سرمایه', laserMaze: '۴-۶ ماه', escapeRoom: '۱۰-۱۴ ماه', winner: 'maze' },
    { feature: 'سن مناسب', laserMaze: '۵ تا ۶۰ سال', escapeRoom: '۱۲ تا ۴۵ سال', winner: 'maze' },
    { feature: 'تکرارپذیری', laserMaze: 'بالا (چالش رکوردشکنی)', escapeRoom: 'پایین (معما یکبار حل شود)', winner: 'maze' },
  ];

  const packages = [
    {
      id: 'compact',
      name: 'فشرده',
      en: 'Compact',
      space: '۱۲-۱۵ متر',
      beams: '۱۶',
      investment: '۳۵۰',
      monthly: '۴۰-۶۰',
      roi: '۶-۸',
      recommended: false,
      border: 'border-white/10',
      glow: 'hover:shadow-[0_0_40px_rgba(148,163,184,0.15)]',
      button: 'bg-white/10 hover:bg-white/15',
      items: [
        '۱۶ پرتو لیزر سبز',
        'سنسورهای نوری دقیق',
        'دستگاه مه‌ساز استاندارد',
        'نرم‌افزار ۳ سناریو',
        'سیستم صوتی استریو',
        'نمایشگر امتیاز LED',
      ],
      ideal: 'مناسب فضاهای کوچک و شروع کار',
    },
    {
      id: 'pro',
      name: 'حرفه‌ای',
      en: 'Pro Mission',
      space: '۱۵-۲۰ متر',
      beams: '۳۲',
      investment: '۵۵۰',
      monthly: '۷۰-۱۰۰',
      roi: '۵-۷',
      recommended: true,
      border: 'border-purple-500/45',
      glow: 'shadow-[0_0_60px_rgba(147,51,234,0.18)]',
      button: 'bg-gradient-to-l from-purple-500 to-fuchsia-500 text-white hover:brightness-110',
      items: [
        '۳۲ پرتو لیزر (سبز + قرمز)',
        'سنسورهای صنعتی IP65',
        'مه‌ساز حرفه‌ای تایمردار',
        'نرم‌افزار ۶ سناریو',
        'نورپردازی UV بلک‌لایت',
        'لیدربورد و رکوردها',
        'طراحی تم اتاق',
      ],
      ideal: 'بهترین توازن بین هزینه و جذابیت',
    },
    {
      id: 'elite',
      name: 'سینمایی',
      en: 'Mission Impossible',
      space: '۲۰-۳۰ متر',
      beams: '۴۸',
      investment: '۸۵۰',
      monthly: '۱۲۰-۱۸۰',
      roi: '۵-۶',
      recommended: false,
      border: 'border-amber-500/35',
      glow: 'hover:shadow-[0_0_50px_rgba(245,158,11,0.18)]',
      button: 'bg-white/10 hover:bg-white/15',
      items: [
        '۴۸ پرتو با الگوی متحرک',
        'لیزرهای داینامیک',
        'طراحی تم سینمایی کامل',
        'سیستم صوتی Surround',
        'دوربین ضبط عملکرد',
        'اپلیکیشن اختصاصی',
        'مشاوره بازاریابی',
      ],
      ideal: 'برای مراکز بزرگ و لاکچری',
    },
  ];

  const setupSteps = [
    { icon: MapPin, title: 'بازدید و اندازه‌گیری', desc: 'تیم فان‌تک از محل بازدید و ابعاد دقیق فضا را ثبت می‌کند.', time: '۱-۲ روز' },
    { icon: FileText, title: 'طراحی ۳D اتاق', desc: 'طراحی رایگان نقشه لیزرها، تم دکوراسیون و چیدمان سناریوها.', time: '۳-۵ روز' },
    { icon: CreditCard, title: 'قرارداد و پرداخت', desc: 'امکان پرداخت نقد یا اقساط. پیش‌پرداخت ۴۰٪.', time: '۱ روز' },
    { icon: Factory, title: 'ساخت و تولید', desc: 'ساخت تجهیزات در کارخانه فان‌تک با تست کیفیت.', time: '۷-۱۰ روز' },
    { icon: Truck, title: 'ارسال و نصب', desc: 'حمل رایگان و نصب توسط تیم فنی متخصص.', time: '۲-۳ روز' },
    { icon: GraduationCap, title: 'آموزش و تحویل', desc: 'آموزش کامل اپراتور و تحویل مستندات.', time: '۱ روز' },
  ];

  const whyFuntech = [
    { icon: Factory, title: 'تولیدکننده داخلی', desc: 'قیمت کارخانه بدون واسطه. قطعات همیشه موجود و تعمیر سریع.' },
    { icon: Wrench, title: 'خدمات زیر ۴۸ ساعت', desc: 'در صورت خرابی، تیم فنی ما در کمتر از ۴۸ ساعت مشکل را برطرف می‌کند.' },
    { icon: Layers, title: 'طراحی تم اختصاصی', desc: 'ما فقط دستگاه نمی‌فروشیم؛ یک اتاق بازی کامل با تم دلخواه شما طراحی می‌کنیم.' },
    { icon: BadgeCheck, title: 'گارانتی ۱۲ ماهه', desc: 'گارانتی واقعی با تعویض رایگان قطعات معیوب.' },
    { icon: Settings, title: 'نرم‌افزار فارسی', desc: 'رابط کاربری کاملاً فارسی با سیستم امتیازدهی و لیدربورد.' },
    { icon: Rocket, title: 'مشاوره کسب‌وکار', desc: 'کمک در انتخاب تم، قیمت‌گذاری بلیت و استراتژی جذب مشتری.' },
  ];

  const usageLocations = [
    { icon: Building2, title: 'شهربازی سرپوشیده', desc: 'جذب‌کننده‌ترین بازی برای فضای محدود' },
    { icon: Boxes, title: 'مراکز خرید و مال‌ها', desc: 'در راهروها یا فضاهای کم‌رفت‌وآمد' },
    { icon: Gamepad2, title: 'اتاق‌های فرار', desc: 'به عنوان بخشی از معما یا چالش نهایی' },
    { icon: Heart, title: 'خانه بازی کودک', desc: 'سطح آسان برای کودکان ۵ تا ۱۲ سال' },
    { icon: Activity, title: 'باشگاه‌های ورزشی', desc: 'تمرین چابکی و واکنش سریع' },
    { icon: Star, title: 'هتل‌ها و ریزورت‌ها', desc: 'تفریح خاص برای مهمانان VIP' },
  ];

  const benefits = [
    { icon: Maximize2, text: 'نیاز به فضای بسیار کم (حتی یک اتاق ۳×۴ متر کافی است)' },
    { icon: Banknote, text: 'هزینه راه‌اندازی پایین نسبت به سایر تجهیزات شهربازی' },
    { icon: Cpu, text: 'سیستم کاملاً اتوماتیک بدون نیاز به اپراتور مستقیم' },
    { icon: TrendingUp, text: 'جریان درآمدی بالا به دلیل مدت کوتاه بازی (۲-۳ دقیقه)' },
    { icon: Eye, text: 'جذابیت بصری بالا که باعث جذب مشتریان عبوری می‌شود' },
    { icon: Wrench, text: 'هزینه نگهداری نزدیک به صفر (بدون قطعات مصرفی)' },
    { icon: Users, text: 'مناسب برای تمام سنین و جنسیت‌ها (۵ تا ۶۰ سال)' },
    { icon: Timer, text: 'بازگشت سرمایه بسیار سریع (زیر ۶ ماه)' },
  ];

  const testimonials = [
    { name: 'مجموعه ستاره شهر', city: 'تهران، شهرک غرب', text: 'لیزر ماز فان‌تک تبدیل به پرفروش‌ترین بازی مجموعه ما شد. صف طولانی همیشگی!', rating: 5 },
    { name: 'شهربازی پردیس', city: 'اصفهان', text: 'با فضای ۱۵ متری، درآمد ماهانه‌ای بالاتر از بازی‌های ۵۰ متری داریم.', rating: 5 },
    { name: 'اتاق فرار رازها', city: 'مشهد', text: 'لیزر ماز به عنوان چالش نهایی اتاق فرار، بازخورد عالی گرفته.', rating: 5 },
    { name: 'مجموعه تفریحی گلستان', city: 'شیراز', text: 'طراحی تم سینمایی فوق‌العاده بود. حس واقعی Mission Impossible!', rating: 5 },
  ];

  const faqs = [
    {
      q: 'لیزر ماز چیست و چگونه کار می‌کند؟',
      a: 'لیزر ماز (Laser Maze) یک بازی تعاملی است که شما را در نقش یک جاسوس یا سارق حرفه‌ای قرار می‌دهد، شبیه فیلم‌های "ماموریت غیرممکن". بازیکنان باید از میان شبکه‌ای درهم‌تنیده از پرتوهای لیزری درخشان عبور کنند بدون اینکه با آن‌ها برخورد داشته باشند. هدف رسیدن به دکمه پایان در کمترین زمان با کمترین خطاست. دستگاه مه‌ساز پرتوهای نامرئی را به صورت خطوط درخشان در فضا نمایان می‌کند.'
    },
    {
      q: 'حداقل فضای مورد نیاز برای نصب لیزر ماز چقدر است؟',
      a: 'حداقل فضای پیشنهادی ما ۳×۴ متر (۱۲ متر مربع) است. در این فضا می‌توان یک سیستم ۱۶ پرتوی راه‌اندازی کرد. برای تجربه بهتر و چیدمان‌های پیچیده‌تر، ۱۵ تا ۲۵ متر مربع ایده‌آل است. ارتفاع سقف حداقل ۲.۵ متر باید باشد.'
    },
    {
      q: 'آیا لیزرها برای چشم خطرناک نیستند؟',
      a: 'خیر، ما از لیزرهای استاندارد Class 1 و Class 2 با توان کنترل‌شده استفاده می‌کنیم که حتی در صورت تابش مستقیم لحظه‌ای، هیچ آسیبی به شبکیه چشم وارد نمی‌کنند. این لیزرها مشابه لیزرهای استفاده‌شده در اسکنرهای فروشگاهی هستند. ایمنی اولویت اول ماست.'
    },
    {
      q: 'آیا دود دستگاه مه‌ساز ضرری برای تنفس دارد؟',
      a: 'خیر، مایع استفاده‌شده در دستگاه‌های مه‌ساز ما کاملاً بهداشتی، بدون بو و ضد حساسیت است. این مایع از گلیسیرین خوراکی ساخته می‌شود و هیچ مشکلی برای تنفس کودکان و بزرگسالان ایجاد نمی‌کند.'
    },
    {
      q: 'هزینه راه اندازی لیزر ماز چقدر است؟',
      a: 'هزینه راه اندازی لیزر ماز بستگی به تعداد پرتوها، اندازه فضا و سطح طراحی تم دارد. پکیج فشرده (۱۶ پرتو) از حدود ۳۵۰ میلیون تومان، پکیج حرفه‌ای (۳۲ پرتو) از ۵۵۰ میلیون و پکیج تجاری (۴۸ پرتو) از ۸۵۰ میلیون تومان شروع می‌شود. هزینه ساخت لیزر ماز در فان‌تک نسبت به نمونه‌های خارجی بسیار اقتصادی است.'
    },
    {
      q: 'درآمد ماهانه یک لیزر ماز چقدر است؟',
      a: 'با توجه به مدت کوتاه هر بازی (۲-۳ دقیقه)، شما می‌توانید ساعتی ۲۰ تا ۳۰ مشتری پذیرش کنید. با قیمت بلیت ۵۰-۱۰۰ هزار تومان و ۴ ساعت اوج کاری، درآمد روزانه ۴ تا ۱۲ میلیون تومان امکان‌پذیر است. بازگشت سرمایه معمولاً ۴ تا ۶ ماه است.'
    },
    {
      q: 'آیا نیاز به اپراتور دائمی است؟',
      a: 'خیر، سیستم کاملاً اتوماتیک است. بازیکن خودش دکمه شروع را می‌زند، بازی می‌کند و امتیاز روی نمایشگر ظاهر می‌شود. فقط یک نفر برای نظارت کلی و فروش بلیت کافی است که می‌تواند همزمان چند بازی را مدیریت کند.'
    },
    {
      q: 'آیا امکان تغییر مسیر لیزرها وجود دارد؟',
      a: 'بله، یکی از مزایای سیستم فان‌تک امکان تغییر زاویه و مکان لیزرها است. شما می‌توانید هر چند هفته یکبار چیدمان را عوض کنید تا برای مشتریان تکراری تجربه تازه‌ای ایجاد شود.'
    },
    {
      q: 'زمان تحویل و نصب چقدر است؟',
      a: 'از زمان سفارش تا تحویل و نصب نهایی: طراحی ۳-۵ روز، تولید ۷-۱۰ روز، نصب ۲-۳ روز. مجموعاً حدود ۱۵ تا ۲۰ روز کاری. در صورت نیاز فوری امکان تسریع وجود دارد.'
    },
    {
      q: 'آیا تم‌های مختلف قابل اجراست؟',
      a: 'بله، ما تم‌های مختلفی مانند خزانه بانک، موزه جواهرات، سفینه فضایی، آزمایشگاه مخفی و مأموریت جاسوسی را طراحی و اجرا می‌کنیم. تم دلخواه شما نیز قابل سفارش است.'
    },
  ];

  /* ═══════════════════════════════════════════════════════════════════════════
     SCHEMA MARKUP (SEO)
  ═══════════════════════════════════════════════════════════════════════════ */

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'سیستم لیزر ماز حرفه‌ای فان‌تک',
    description: 'خرید و راه‌اندازی سیستم لیزر ماز (Laser Maze) برای شهربازی، مراکز تفریحی و اتاق‌های فرار. تجربه هیجان‌انگیز عبور از تله‌های لیزری با طراحی تم سینمایی و سیستم امتیازدهی هوشمند.',
    image: ['/lasermaze.webp'],
    brand: { '@type': 'Brand', name: 'فان‌تک' },
    manufacturer: { '@type': 'Organization', name: 'گروه صنعتی فان‌تک' },
    offers: {
      '@type': 'AggregateOffer',
      lowPrice: '350000000',
      highPrice: '850000000',
      priceCurrency: 'IRR',
      availability: 'https://schema.org/InStock',
      seller: { '@type': 'Organization', name: 'فان‌تک' }
    },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', reviewCount: '156', bestRating: '5' }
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
    name: 'فان‌تک - تولیدکننده سیستم لیزر ماز',
    description: 'طراحی، تولید و نصب سیستم‌های لیزر ماز حرفه‌ای برای مراکز تفریحی در ایران.',
    image: '/lasermaze.webp',
    telephone: '+989194609590',
    url: 'https://funtech.ir',
    address: { '@type': 'PostalAddress', addressCountry: 'IR', addressLocality: 'تهران' },
    priceRange: '$$$',
    openingHours: 'Sa-Th 09:00-21:00'
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: locale === 'fa' ? 'صفحه اصلی' : 'Home', item: `https://funtech.ir/${locale}` },
      { '@type': 'ListItem', position: 2, name: locale === 'fa' ? 'محصولات' : 'Products', item: `https://funtech.ir/${locale}/products` },
      { '@type': 'ListItem', position: 3, name: locale === 'fa' ? 'لیزر ماز' : 'Laser Maze', item: `https://funtech.ir/${locale}/products/لیزر-ماز` }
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
              src="/lasermaze.webp"
              alt="خرید سیستم لیزر ماز و تله لیزری هوشمند برای شهربازی و اتاق فرار - فان‌تک"
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/30 to-slate-950" />
            <div className="absolute inset-0 bg-[radial-gradient(1200px_circle_at_70%_20%,rgba(147,51,234,0.25),transparent_55%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(800px_circle_at_20%_80%,rgba(236,72,153,0.15),transparent_55%)]" />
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
                <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/25 bg-purple-500/10 px-4 py-2">
                  <span className="h-2 w-2 rounded-full bg-purple-400 animate-pulse" />
                  <span className="text-xs font-bold text-purple-300 tracking-wide">
                    LASER MAZE SYSTEM • MISSION IMPOSSIBLE
                  </span>
                </div>

                <h1 className="mt-6 text-4xl font-black leading-tight sm:text-5xl md:text-6xl">
                  خرید لیزر ماز
                  <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-l from-purple-300 via-fuchsia-400 to-pink-500 animate-gradient-x">
                    و استعلام قیمت تجهیزات لیزر ماز
                  </span>
                </h1>

                <p className="mt-6 text-lg leading-relaxed text-slate-300 max-w-2xl">
                  <strong className="text-white">فان‌تک</strong> برترین تولید کننده لیزر ماز و تجهیزات لیزر ماز شهربازی در ایران.
                  راه اندازی لیزر ماز با <strong className="text-purple-300">هزینه ساخت بصرفه</strong> و بازگشت سرمایه سریع.
                  ما در تمام مراحل طراحی و اجرا در کنار شما هستیم.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    onClick={() => setShowPhoneModal(true)}
                    className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-l from-purple-500 to-fuchsia-500 px-6 py-4 font-black text-white shadow-lg shadow-purple-500/25 hover:brightness-110 transition"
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
                  {['گارانتی ۱۲ ماهه', 'نصب رایگان', 'طراحی تم اختصاصی', 'بدون اپراتور'].map((badge) => (
                    <span key={badge} className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
                      <CheckCircle className="h-3 w-3 text-purple-400" />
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
                        <div className="mt-1 text-xl font-black">پکیج ۳۲ پرتو (پیشنهادی)</div>
                      </div>
                      <div className="rounded-2xl bg-purple-500/10 border border-purple-500/20 p-3">
                        <ScanLine className="h-6 w-6 text-purple-400" />
                      </div>
                    </div>

                    <div className="mt-6 grid grid-cols-3 gap-3">
                      {[
                        { icon: Trophy, v: 150, s: '+', t: 'پروژه نصب' },
                        { icon: Timer, v: 6, s: '', t: 'ماه ROI' },
                        { icon: Maximize2, v: 12, s: '', t: 'متر حداقل' },
                      ].map((it, idx) => (
                        <div key={idx} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center">
                          <it.icon className="mx-auto h-5 w-5 text-purple-400 mb-2" />
                          <div className="text-2xl font-black text-white">
                            <AnimatedCounter end={it.v} suffix={it.s} />
                          </div>
                          <div className="text-[11px] text-slate-400">{it.t}</div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-400">ظرفیت ساعتی</span>
                        <span className="font-bold text-purple-300">۲۰-۳۰ بازیکن</span>
                      </div>
                      <div className="mt-3 text-xs text-slate-500">
                        هر بازی فقط ۲-۳ دقیقه = چرخش سریع مشتری = درآمد بالا
                      </div>
                    </div>

                    <div className="mt-4 p-4 rounded-2xl bg-gradient-to-r from-purple-500/10 to-fuchsia-500/10 border border-purple-500/20">
                      <div className="flex items-center gap-3">
                        <Play className="h-5 w-5 text-purple-400" />
                        <div>
                          <div className="font-bold text-purple-300">سیستم کاملاً اتوماتیک</div>
                          <div className="text-xs text-slate-400">بدون نیاز به اپراتور دائمی</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.aside>
            </div>

            <div className="mt-10 flex justify-center">
              <a href="#intro" className="inline-flex flex-col items-center gap-2 text-slate-400 hover:text-purple-300 transition">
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
          <div className="absolute inset-0 bg-[radial-gradient(900px_circle_at_20%_20%,rgba(147,51,234,0.1),transparent_55%)]" />
          <div className="mx-auto max-w-7xl px-4">
            <div className="grid gap-12 lg:grid-cols-12 items-start">

              {/* Main Content */}
              <motion.article
                initial={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ duration: 0.5 }}
                className="lg:col-span-7"
              >
                <div className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-sm p-8">
                  <div className="flex items-center gap-2 text-purple-300">
                    <Sparkles className="h-5 w-5" />
                    <span className="text-sm font-bold">راهنمای کامل</span>
                  </div>

                  <h2 className="mt-4 text-3xl sm:text-4xl font-black leading-tight">
                    لیزر ماز چیست؟ تجربه واقعی ماموریت غیرممکن!
                  </h2>

                  <div className="mt-6 space-y-5 text-slate-300 leading-relaxed">
                    <p>
                      <strong className="text-white">لیزر ماز (Laser Maze)</strong> یا «تله لیزری» یک بازی تعاملی و چالش‌برانگیز است که شما را در نقش یک <strong className="text-purple-300">جاسوس یا سارق حرفه‌ای</strong> قرار می‌دهد، درست شبیه به فیلم‌های اکشن و «ماموریت غیرممکن». در این بازی، بازیکنان باید از میان شبکه‌ای درهم‌تنیده از <strong className="text-purple-300">پرتوهای لیزری درخشان</strong> (معمولاً سبز یا قرمز) عبور کنند، بدون اینکه با آن‌ها برخورد داشته باشند.
                    </p>

                    <p>
                      هدف بازی ساده اما <strong className="text-white">نفس‌گیر</strong> است: رسیدن به انتهای مسیر و فشردن دکمه پایان در <strong className="text-purple-300">کمترین زمان ممکن</strong> با <strong className="text-purple-300">کمترین تعداد خطا</strong>. هر برخورد با لیزر باعث کسر امتیاز یا اضافه شدن جریمه زمانی می‌شود. این مکانیزم ساده اما اعتیادآور باعث می‌شود بازیکنان بارها برگردند تا رکورد خود یا دیگران را بشکنند.
                    </p>

                    <p>
                      سیستم لیزر ماز <strong className="text-white">فان‌تک</strong> با استفاده از <strong className="text-purple-300">لیزرهای ایمن کلاس ۱ و ۲</strong>، سنسورهای دقیق نوری و <strong className="text-purple-300">دستگاه مه‌ساز (Fog Machine)</strong> برای مرئی کردن پرتوها، فضایی وهم‌آلود و جذاب ایجاد می‌کند. این بازی نه تنها یک تفریح عالی برای شهربازی‌ها و مراکز خرید است، بلکه به عنوان یک <strong className="text-white">چالش ورزشی</strong> برای تقویت تمرکز، تعادل و انعطاف‌پذیری بدنی نیز شناخته می‌شود.
                    </p>

                    <p>
                      از نظر <strong className="text-white">سرمایه‌گذاری</strong>، لیزر ماز یکی از بهترین گزینه‌ها برای فضاهای کوچک است. با تنها <strong className="text-purple-300">۱۲ متر مربع</strong> می‌توانید یک سیستم کامل راه‌اندازی کنید. مدت کوتاه هر بازی (۲-۳ دقیقه) به معنای <strong className="text-purple-300">چرخش سریع مشتری</strong> و درآمد بالاتر در مقایسه با بازی‌هایی مثل اتاق فرار است.
                    </p>
                  </div>

                  {/* Key Benefits Grid */}
                  <div className="mt-8 grid sm:grid-cols-2 gap-3">
                    {[
                      { icon: Maximize2, title: 'فضای کم', desc: 'فقط ۱۲ متر مربع کافی است' },
                      { icon: Timer, title: 'بازی سریع', desc: 'هر دور فقط ۲-۳ دقیقه' },
                      { icon: Cpu, title: 'اتوماتیک', desc: 'بدون نیاز به اپراتور' },
                      { icon: Users, title: 'همه سنین', desc: '۵ تا ۶۰ سال' },
                    ].map((it, idx) => (
                      <div key={idx} className="rounded-2xl border border-white/10 bg-slate-950/50 p-4">
                        <div className="flex items-start gap-3">
                          <div className="mt-0.5 rounded-xl bg-purple-500/15 border border-purple-500/20 p-2">
                            <it.icon className="h-5 w-5 text-purple-300" />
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
                      className="inline-flex items-center gap-2 rounded-xl bg-purple-500 px-5 py-3 font-bold text-white hover:bg-purple-400 transition"
                    >
                      <Phone className="h-5 w-5" />
                      تماس با واحد فروش
                    </button>
                    <a
                      href="#comparison"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 font-bold hover:bg-white/10 transition"
                    >
                      <Target className="h-5 w-5" />
                      مقایسه با اتاق فرار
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
                {/* Image Card */}
                <div className="rounded-3xl border border-white/10 bg-white/[0.03] overflow-hidden">
                  <div className="relative aspect-[16/10]">
                    <Image
                      src="/lasermaze.webp"
                      alt="طراحی اختصاصی اتاق لیزر ماز با پرتوهای داینامیک و مه‌ساز حرفه‌ای در تهران"
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                    <div className="absolute bottom-4 right-4 left-4 grid grid-cols-2 gap-3">
                      <div className="rounded-xl bg-black/60 backdrop-blur border border-white/10 p-3">
                        <div className="text-xs text-slate-400">مزیت کلیدی</div>
                        <div className="font-black text-purple-300">ROI سریع</div>
                      </div>
                      <div className="rounded-xl bg-black/60 backdrop-blur border border-white/10 p-3">
                        <div className="text-xs text-slate-400">بازگشت سرمایه</div>
                        <div className="font-black text-purple-300">۴-۶ ماه</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Tech Specs Card */}
                <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <h3 className="font-black text-lg">مشخصات دستگاه لیزر ماز</h3>
                    <div className="rounded-xl bg-purple-500/15 border border-purple-500/25 p-2">
                      <Cpu className="h-5 w-5 text-purple-400" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    {techSpecs.map((spec, i) => (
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

                {/* Internal Links (Knowledge Base) */}
                <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-indigo-500/5 to-transparent p-6">
                  <h3 className="font-black text-lg mb-4 flex items-center gap-2 text-indigo-300">
                    <FileText className="h-5 w-5" />
                    دانستنی‌های لیزر ماز
                  </h3>
                  <div className="space-y-3">
                    <Link href={`/${locale}/news/تجهیزات-مدرن-شهربازی`} className="group flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition">
                      <span className="text-sm font-bold text-slate-300 group-hover:text-indigo-300">آینده لیزر ماز در شهربازی‌ها</span>
                      <ChevronLeft className="h-4 w-4 text-slate-500" />
                    </Link>
                    <Link href={`/${locale}/news/تجهیزات-شهربازی-سرپوشیده-مدرن`} className="group flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition">
                      <span className="text-sm font-bold text-slate-300 group-hover:text-indigo-300">راهنمای جامع تجهیزات لیزر ماز</span>
                      <ChevronLeft className="h-4 w-4 text-slate-500" />
                    </Link>
                    <Link href={`/${locale}/news/درآمد-شهربازی-سرمایه-گذاری`} className="group flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition">
                      <span className="text-sm font-bold text-slate-300 group-hover:text-indigo-300">سودآوری لیزر ماز تجاری</span>
                      <ChevronLeft className="h-4 w-4 text-slate-500" />
                    </Link>
                  </div>
                </div>

                {/* Safety Badge */}
                <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/25 p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-emerald-500/15 flex items-center justify-center">
                      <Shield className="h-6 w-6 text-emerald-400" />
                    </div>
                    <div>
                      <div className="font-bold text-emerald-400">۱۰۰٪ ایمن برای چشم</div>
                      <div className="text-sm text-slate-400">لیزر کلاس ۱ — استاندارد بین‌المللی</div>
                    </div>
                  </div>
                </div>
              </motion.aside>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            SECTION 3: USAGE LOCATIONS
        ═══════════════════════════════════════════════════════════════════ */}
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-black">
                مکان‌های مناسب برای <span className="text-purple-300">نصب لیزر ماز</span>
              </h2>
              <p className="mt-3 text-slate-400 max-w-2xl mx-auto">
                لیزر ماز در هر فضای تفریحی جا می‌شود و همیشه پرمشتری است
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {usageLocations.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 hover:border-purple-500/30 transition-colors"
                >
                  <div className="w-12 h-12 rounded-2xl bg-purple-500/15 border border-purple-500/20 flex items-center justify-center">
                    <item.icon className="h-6 w-6 text-purple-400" />
                  </div>
                  <h3 className="mt-4 font-bold text-lg">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-400">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            SECTION 4: COMPARISON TABLE
        ═══════════════════════════════════════════════════════════════════ */}
        <section id="comparison" className="py-24 bg-gradient-to-b from-purple-950/10 to-transparent scroll-mt-10">
          <div className="mx-auto max-w-5xl px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-black">
                لیزر ماز <span className="text-emerald-400">در مقابل</span> اتاق فرار
              </h2>
              <p className="mt-3 text-slate-400 max-w-2xl mx-auto">
                مقایسه از نظر فضا، درآمد و بازگشت سرمایه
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
                <div className="p-4 text-center font-bold text-purple-400 bg-purple-500/10 border-x border-b border-purple-500/20">
                  <ScanLine className="w-5 h-5 mx-auto mb-1" />
                  لیزر ماز
                </div>
                <div className="p-4 text-center font-bold text-slate-500 border-b border-white/5">اتاق فرار</div>
              </div>

              {/* Rows */}
              {comparisonData.map((row, i) => (
                <div key={i} className={`grid grid-cols-3 ${i % 2 === 0 ? 'bg-white/[0.02]' : ''}`}>
                  <div className="p-4 text-slate-300 text-sm border-t border-white/5">{row.feature}</div>
                  <div className={`p-4 text-center text-sm border-t border-x ${row.winner === 'maze' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'border-white/5 text-slate-400'}`}>
                    {row.winner === 'maze' && <CheckCircle className="w-4 h-4 inline ml-1" />}
                    {row.laserMaze}
                  </div>
                  <div className="p-4 text-center text-sm text-slate-500 border-t border-white/5">{row.escapeRoom}</div>
                </div>
              ))}
            </motion.div>

            <div className="mt-6 text-center">
              <p className="text-purple-300 font-medium">
                <TrendingUp className="w-5 h-5 inline ml-2" />
                نتیجه: لیزر ماز با فضای کمتر، درآمد بیشتر و ROI سریع‌تر
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            SECTION 5: FEATURES
        ═══════════════════════════════════════════════════════════════════ */}
        <section className="py-24">
          <div className="mx-auto max-w-7xl px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-black">
                ویژگی‌های منحصربه‌فرد <span className="text-purple-300">لیزر ماز فان‌تک</span>
              </h2>
              <p className="text-slate-400 mt-3 max-w-2xl mx-auto">
                تکنولوژی و طراحی که در نمونه‌های دیگر پیدا نمی‌کنید
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {features.map((f, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: i * 0.03 }}
                  className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 hover:border-purple-500/30 transition-colors"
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
            SECTION 6: BENEFITS
        ═══════════════════════════════════════════════════════════════════ */}
        <section className="py-20 bg-gradient-to-b from-slate-900/50 to-transparent">
          <div className="mx-auto max-w-6xl px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-black">
                مزایای سرمایه‌گذاری در <span className="text-purple-300">لیزر ماز</span>
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {benefits.map((b, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="flex items-start gap-4 p-5 rounded-2xl bg-white/[0.03] border border-white/10"
                >
                  <div className="w-10 h-10 rounded-xl bg-purple-500/15 border border-purple-500/20 flex items-center justify-center flex-shrink-0">
                    <b.icon className="w-5 h-5 text-purple-400" />
                  </div>
                  <p className="text-slate-300 leading-relaxed">{b.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            SECTION 7: PACKAGES
        ═══════════════════════════════════════════════════════════════════ */}
        <section id="packages" className="py-24 scroll-mt-10">
          <div className="mx-auto max-w-7xl px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-black">
                پکیج‌های <span className="text-purple-300">خرید سیستم لیزر ماز</span>
              </h2>
              <p className="text-slate-400 mt-3 max-w-2xl mx-auto">
                انتخاب بر اساس فضا، بودجه و سطح هیجان مورد نظر
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {packages.map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className={`relative rounded-3xl border-2 ${p.border} bg-white/[0.03] p-7 ${p.glow} transition ${p.recommended ? 'scale-[1.02]' : ''}`}
                >
                  {p.recommended && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-l from-purple-500 to-fuchsia-500 px-5 py-1.5 text-sm font-black text-white flex items-center gap-2 shadow-lg shadow-purple-500/30">
                      <Crown className="h-4 w-4" />
                      پیشنهاد ما
                    </div>
                  )}

                  <div className="text-center">
                    <div className="text-xs text-slate-400">{p.en}</div>
                    <h3 className="mt-1 text-2xl font-black">{p.name}</h3>
                    <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-black/30 border border-white/10 px-4 py-1.5 text-sm text-slate-300">
                      <Zap className="h-4 w-4 text-purple-300" />
                      {p.beams} پرتو | {p.space} متر
                    </div>
                  </div>

                  <div className="mt-5 text-center">
                    <div className="text-xs text-slate-500">سرمایه‌گذاری</div>
                    <div className="text-4xl font-black text-purple-400">{p.investment}</div>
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
                        <CheckCircle className="h-4 w-4 text-purple-400 mt-0.5 flex-shrink-0" />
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
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            SECTION 8: WHY FUNTECH
        ═══════════════════════════════════════════════════════════════════ */}
        <section className="py-24 bg-gradient-to-b from-purple-950/10 to-transparent">
          <div className="mx-auto max-w-7xl px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-black">
                چرا <span className="text-purple-300">فان‌تک</span> بهترین انتخاب است؟
              </h2>
              <p className="text-slate-400 mt-3 max-w-2xl mx-auto">
                ما فقط دستگاه نمی‌فروشیم؛ یک اتاق بازی کامل طراحی و اجرا می‌کنیم
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {whyFuntech.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-start gap-4 p-5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-purple-500/30 transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-purple-500/15 border border-purple-500/20 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-6 h-6 text-purple-400" />
                  </div>
                  <div>
                    <h3 className="font-bold">{item.title}</h3>
                    <p className="text-sm text-slate-400 mt-1">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            SECTION 9: SETUP STEPS
        ═══════════════════════════════════════════════════════════════════ */}
        <section className="py-24">
          <div className="mx-auto max-w-6xl px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-black">
                مراحل <span className="text-purple-300">راه‌اندازی لیزر ماز</span>
              </h2>
              <p className="text-slate-400 mt-3">از سفارش تا افتتاح در کمتر از ۳ هفته</p>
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
                    <div className="rounded-2xl bg-purple-500/15 border border-purple-500/20 p-3">
                      <s.icon className="h-6 w-6 text-purple-300" />
                    </div>
                    <span className="flex items-center gap-1 text-xs text-slate-400 rounded-full bg-black/20 border border-white/10 px-3 py-1">
                      <Clock className="h-3 w-3" />
                      {s.time}
                    </span>
                  </div>
                  <div className="mt-2 text-xs text-purple-400 font-bold">مرحله {i + 1}</div>
                  <h3 className="mt-1 font-black text-lg">{s.title}</h3>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">{s.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            SECTION 10: TESTIMONIALS
        ═══════════════════════════════════════════════════════════════════ */}
        <section className="py-24 bg-gradient-to-b from-slate-900/50 to-transparent">
          <div className="mx-auto max-w-6xl px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-black">
                مشتریان <span className="text-purple-300">موفق</span> فان‌تک
              </h2>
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
                  <Quote className="w-8 h-8 text-purple-400/40 mb-3" />
                  <p className="text-slate-300 text-sm leading-relaxed">{t.text}</p>
                  <div className="mt-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center font-bold text-purple-400">
                      {t.name[0]}
                    </div>
                    <div>
                      <div className="font-bold text-sm">{t.name}</div>
                      <div className="text-xs text-slate-500">{t.city}</div>
                    </div>
                  </div>
                  <div className="mt-3 flex gap-1">
                    {[...Array(t.rating)].map((_, j) => (
                      <Star key={j} className="w-4 h-4 text-purple-400 fill-purple-400" />
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            SECTION 11: FAQ
        ═══════════════════════════════════════════════════════════════════ */}
        <section className="py-24">
          <div className="mx-auto max-w-4xl px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-black">
                سوالات متداول <span className="text-purple-300">لیزر ماز</span>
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
                    <ChevronDown className={`h-5 w-5 text-purple-300 flex-shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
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
            SECTION 12: FINAL CTA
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
                  src="/lasermaze.webp"
                  alt="استعلام قیمت لیزر ماز و تجهیزات نوین تفریحی و شهربازی - تولیدی فان‌تک"
                  fill
                  className="object-cover"
                  sizes="100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/90 via-fuchsia-600/90 to-pink-600/90" />
              </div>

              <div className="relative p-10 sm:p-16 text-center">
                <div className="w-20 h-20 mx-auto mb-6 rounded-3xl bg-white/20 backdrop-blur flex items-center justify-center">
                  <Rocket className="w-10 h-10 text-white" />
                </div>

                <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4">
                  آماده شروع کسب‌وکار پرسود هستید؟
                </h2>

                <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
                  برای دریافت <strong>مشاوره رایگان</strong>، <strong>طراحی ۳D اتاق</strong> و <strong>برآورد هزینه دقیق</strong>، همین حالا با کارشناسان فان‌تک تماس بگیرید
                </p>

                <div className="flex flex-wrap justify-center gap-3 mb-6">
                  {['مشاوره رایگان', 'طراحی ۳D رایگان', 'نصب سراسر ایران', 'گارانتی ۱۲ ماهه'].map((text, i) => (
                    <div key={i} className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-sm">
                      <CheckCircle className="w-4 h-4" />
                      <span>{text}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button
                    onClick={() => setShowPhoneModal(true)}
                    className="inline-flex items-center justify-center gap-3 px-8 py-5 bg-white text-purple-700 rounded-2xl font-black text-xl shadow-2xl hover:bg-purple-50 transition"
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
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-purple-500 px-4 py-3.5 font-black text-white"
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
            themeColor="#9333ea"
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

export default LaserMazePage;