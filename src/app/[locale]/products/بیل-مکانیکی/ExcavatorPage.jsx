'use client';

import { getUrl } from '@/lib/utils'
import { Panorama, Spotlight, ProductHero, ProductFAQ } from '../_detail/Sections'
import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image';
import Link from 'next/link';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import './ExcavatorPage.css';
import PhoneModal from '@/app/components/PhoneModal/PhoneModal';
import { Sun, Snowflake, Droplets, Wrench, ShieldCheck, ZapOff, Layers, Construction, Award, CheckCircle, XCircle, AlertTriangle, Star, ArrowLeft, Wind, Battery, Settings, HeartHandshake, Cpu, Globe, Sparkles } from 'lucide-react'

/* ─── Animation Variants ─── */
const fadeUp = {
    hidden: { opacity: 0, y: 45 },
    visible: (i = 0) => ({
        opacity: 1, y: 0,
        transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
    }),
};
const fadeLeft = {
    hidden: { opacity: 0, x: -45 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};
const fadeRight = {
    hidden: { opacity: 0, x: 45 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.09 } } };

/* ─── Static Data (defined outside component to avoid re-creation) ─── */
const HERO_STATS = [
    { val: '۰٪', label: 'خرابی الکترونیکی' },
    { val: '+۱۵', label: 'سال عمر مفید' },
    { val: '۹۵٪', label: 'کاهش هزینه تعمیر' },
    { val: '+۲۰۰', label: 'مجموعه نصب‌شده' },
];

const STATS_BAND = [
    { val: 200, suf: '+', label: 'مجموعه شهربازی نصب‌شده' },
    { val: 15, suf: '+', label: 'سال عمر مفید تضمین‌شده' },
    { val: 95, suf: '٪', label: 'کاهش هزینه نگهداری' },
    { val: 5, suf: ' سال', label: 'گارانتی کامل بدنه فلزی' },
];

const PSYCH_PILLS = ['تقویت اعتماد به نفس', 'رشد حل مسئله', 'یادگیری علت و معلولی', 'هماهنگی حرکتی'];

const TECH_BLOCKS = [
    { icon: <Battery size={20} />, title: 'چرا سیستم برقی را حذف کردیم؟', body: 'الکترونیک در محیط شنی سه دشمن اصلی دارد: رطوبت، ضربات مکانیکی و گرد شن. به جای مقاوم‌سازی، از ریشه مسئله را حل کردیم و هر قطعه الکتریکی را از دستگاه حذف کردیم.' },
    { icon: <Wind size={20} />, title: 'چرا سیستم پنوماتیک کنار رفت؟', body: 'کمپرسورها برق مصرف می‌کنند، شلنگ‌ها پاره می‌شوند و شیرهای کنترل در محیط شنی خراب می‌شوند. هزینه تعویض سالانه سیل‌های پنوماتیکی به چند میلیون تومان می‌رسد.' },
    { icon: <Settings size={20} />, title: 'مکانیزم خالص فلزی: فلسفه فان‌تک', body: 'تمام حرکات از طریق اهرم‌ها، چرخ‌دنده‌ها، زنجیرها و کابل‌های فولادی انجام می‌شوند. هر مکانیک محلی می‌تواند تعمیر کند. استقلال کامل از سرویس‌کاران گران‌قیمت.' },
];

const COST_BARS = [
    { label: 'دستگاه برقی — قطعات الکترونیکی', pct: 85, cost: '۸–۱۵ میلیون', bad: true },
    { label: 'دستگاه برقی — تکنسین', pct: 70, cost: '۵–۱۰ میلیون', bad: true },
    { label: 'دستگاه برقی — توقف درآمد', pct: 60, cost: '۱۰–۲۰ میلیون', bad: true },
    { label: 'بیل فان‌تک — قطعات', pct: 8, cost: '۵۰۰K–۱M', bad: false },
    { label: 'بیل فان‌تک — توقف کار', pct: 2, cost: 'تقریباً صفر', bad: false },
];

const FEATURES = [
    { icon: <Cpu />, title: 'صفر خرابی الکترونیکی', desc: 'دستگاه همیشه آماده‌به‌کار است. در ۵ سال اول بهره‌برداری هیچ هزینه‌ای برای قطعات الکترونیکی نخواهید داشت.', tag: 'صرفه‌جویی ۱۰۰٪' },
    { icon: <Wrench />, title: 'حداقل هزینه نگهداری', desc: 'فقط روغن‌کاری دوره‌ای ساده که خودتان انجام می‌دهید. هر مکانیک محلی در صورت نیاز کمک می‌کند.', tag: 'کاهش ۹۵٪ هزینه' },
    { icon: <Layers />, title: 'ساختار تمام فلزی', desc: 'بدنه از فولاد گرم‌کار ضخیم با پوشش رنگ پودری ضدزنگ. برای دهه‌ها در برابر استفاده فشرده دوام می‌آورد.', tag: 'دوام ۱۵+ سال' },
    { icon: <ShieldCheck />, title: 'ایمنی کامل برای کودکان', desc: 'بدون سیم برقی یعنی خطر برق‌گرفتگی صفر. تمام لبه‌ها پولیش و گرد شده. والدین با آرامش کامل فرزندشان را می‌سپارند.', tag: 'ایمنی کلاس A' },
    { icon: <Globe />, title: 'نصب در هر نقطه‌ای', desc: 'بدون نیاز به سیم‌کشی برق، دستگاه را هر کجای بخش شنی شهربازی که خواستید قرار دهید. هیچ محدودیت مکانی ندارید.', tag: 'نصب آزاد' },
    { icon: <Sparkles />, title: 'جذابیت بصری خیره‌کننده', desc: 'طراحی صنعتی با ظرافت هنری. کودکان را مثل آهن‌ربا جذب می‌کند و بهترین سوژه برای محتوای شبکه‌های اجتماعی است.', tag: 'مغناطیس کودکان' },
];

const WEATHER_DATA = [
    { icon: Sun, label: 'گرمای شدید', val: 'تا ۵۵°C' },
    { icon: Snowflake, label: 'سرمای کوهستانی', val: 'تا -۱۵°C' },
    { icon: Droplets, label: 'رطوبت ساحلی', val: 'تا ۹۵٪' },
    { icon: Wind, label: 'طوفان شنی', val: 'مقاوم کامل' },
];

const SPECS = [
    { label: 'جنس بدنه اصلی', val: 'فولاد St52 — ۳mm' },
    { label: 'جنس محورها', val: 'فولاد Cr-Mo ضد زنگ' },
    { label: 'پوشش رنگ', val: 'پودری الکترواستاتیک ۸۰μm' },
    { label: 'نوع جوش', val: 'CO₂ پیوسته — تمام درزها' },
    { label: 'استاندارد ایمنی', val: 'EN 1176 اروپا' },
    { label: 'ظرفیت کاربر', val: 'تا ۷۵ کیلوگرم' },
    { label: 'عمر مفید', val: 'حداقل ۱۵ سال' },
];

const COMPARISON = [
    { f: 'هزینه برق ماهانه', g: 'صفر', b: '۳۰۰–۵۰۰ هزار تومان' },
    { f: 'نیاز به تکنسین برقی', g: 'هرگز', b: 'هر ۱–۲ ماه یک‌بار' },
    { f: 'خرابی ناگهانی و توقف درآمد', g: 'بسیار نادر', b: 'ماهانه' },
    { f: 'هزینه قطعات سالانه', g: '۵۰۰K–۱M تومان', b: '۵–۱۵M تومان' },
    { f: 'ایمنی در محیط مرطوب', g: 'کامل — برق‌گرفتگی صفر', b: 'ریسک بالا' },
    { f: 'نصب و راه‌اندازی', g: 'ساده — بدون سیم‌کشی', b: 'نیاز به برقکشی' },
    { f: 'دوام در محیط شنی', g: 'عالی — طراحی‌شده برای آن', b: 'ضعیف' },
    { f: 'تجربه کودک', g: 'واقعی و مکانیکی', b: 'دکمه‌ای و منفعل' },
    { f: 'گارانتی بدنه', g: '۵ سال', b: '۱–۲ سال' },
    { f: 'عمر مفید کلی', g: '۱۵–۲۰ سال', b: '۵–۸ سال' },
];

const REVIEWS = [
    { name: 'مهندس کریمی', role: 'مدیر مجموعه کیش‌تفریح', stars: 5, text: 'قبل از خرید بیل فان‌تک ماهی یک‌بار تعمیرکار برقی داشتیم. الان سه سال گذشته و فقط دوبار روغن‌کاری کردیم. درآمد بخش شنی ۴۰ درصد بیشتر شده.' },
    { name: 'خانم احمدی', role: 'مدیر شهربازی آرمان اصفهان', stars: 5, text: 'والدین عاشق این دستگاهند چون می‌دانند برقی نیست. بهترین سرمایه‌گذاری که در ده سال مدیریتم کرده‌ام.' },
    { name: 'آقای رضایی', role: 'تولیدکننده تجهیزات شهربازی', stars: 5, text: 'خودم در این صنعت هستم. فان‌تک یک نوآوری واقعی آورده. ساختار مکانیکی خالص، استاندارد جدیدی برای صنعت است.' },
];

const FAQS = [
    { q: 'بیل مکانیکی شنی فان‌تک واقعاً به هیچ برقی نیاز ندارد؟', a: 'بله، کاملاً درست است. تمام مکانیزم‌های حرکتی از طریق اهرم‌ها، زنجیرها و کابل‌های فولادی کار می‌کنند. هیچ موتور، برد، سنسور یا کابل برقی در این دستگاه وجود ندارد. شما نه به پریز برق نیاز دارید و نه هیچ هزینه برقی خواهید داشت.' },
    { q: 'در صورت نیاز به تعمیر، باید از چه متخصصی کمک بگیریم؟', a: 'هر مکانیک عمومی که آشنایی با سیستم‌های مکانیکی ساده دارد می‌تواند این دستگاه را تعمیر کند. نیازی به تکنسین برقی یا متخصص پنوماتیک نیست. اکثر تعمیرات ساده مثل روغن‌کاری را خود اپراتور می‌تواند انجام دهد.' },
    { q: 'قیمت جرثقیل دستی کودکان فان‌تک چقدر است؟', a: 'قیمت بسته به مدل، ابعاد و تعداد سفارش متفاوت است. برای دریافت قیمت دقیق و مشاوره رایگان با تیم فروش ما تماس بگیرید. برای مجموعه‌های بزرگ و خریدهای عمده تخفیف‌های ویژه داریم.' },
    { q: 'آیا این دستگاه برای شهربازی سرپوشیده مناسب است؟', a: 'بله، این دستگاه به طور ویژه برای شهربازی‌های سرپوشیده ایده‌آل است. بدون نیاز به سیم‌کشی برق، می‌توانید آن را در هر نقطه‌ای از فضای شنی قرار دهید.' },
    { q: 'کودکان چند ساله می‌توانند از این دستگاه استفاده کنند؟', a: 'این دستگاه برای کودکان ۳ تا ۱۲ ساله طراحی شده است. اهرم‌ها به گونه‌ای طراحی شده‌اند که حتی یک کودک ۳ ساله بتواند آن‌ها را حرکت دهد.' },
    { q: 'گارانتی این دستگاه چیست و چه چیزهایی را پوشش می‌دهد؟', a: 'بدنه فلزی اصلی ۵ سال گارانتی کامل دارد. قطعات مکانیکی مثل زنجیر، اهرم و محورها ۲ سال. رنگ پودری ۳ سال گارانتی ضد پوسته‌پوسته شدن.' },
    { q: 'نصب و راه‌اندازی چقدر زمان می‌برد؟', a: 'نصب کامل توسط تیم فنی فان‌تک در کمتر از ۴ ساعت انجام می‌شود. بدون نیاز به سیم‌کشی برق یا کارهای ساختمانی پیچیده.' },
    { q: 'آیا امکان سفارش با رنگ‌بندی سفارشی وجود دارد؟', a: 'بله، با پالت رنگ دلخواه شما سفارش می‌گیریم. برای سفارش‌های بالای ۳ دستگاه، لوگوی شهربازی شما روی بدنه حک می‌شود.' },
    { q: 'آیا این دستگاه در مقیاس‌های مختلف موجود است؟', a: 'بله، فان‌تک این دستگاه را در سه سایز ارائه می‌دهد: مینی، استاندارد (توصیه شده برای بیشتر شهربازی‌ها) و پرو برای ترافیک بالا.' },
];

const CTA_TRUST_ITEMS = ['نصب در سراسر ایران', 'مشاوره رایگان', 'گارانتی ۵ ساله', 'پشتیبانی دائمی'];

/* ─── Sub-components ─── */
const Section = ({ children, className, id, ...attrs }) => {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: '-80px' });
    return (
        <motion.section {...attrs} ref={ref} id={id} className={className}
            initial="hidden" animate={inView ? 'visible' : 'hidden'}>
            {children}
        </motion.section>
    );
};

const Counter = ({ end, suffix = '', duration = 2000 }) => {
    const [count, setCount] = useState(end);
    const ref = useRef(null);
    const inView = useInView(ref, { once: true });
    useEffect(() => {
        if (!inView || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        let frame;
        const start = performance.now();
        const tick = now => {
            const progress = Math.min(1, Math.max(0, (now - start) / duration));
            setCount(Math.floor(progress * end));
            if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, [inView, end, duration]);
    return <span ref={ref}>{count.toLocaleString('fa-IR')}{suffix}</span>;
};

/* ═══════════════════════════
   MAIN COMPONENT
═══════════════════════════ */
const ExcavatorPage = ({ locale = 'fa' }) => {

    const [isMounted, setIsMounted] = useState(false);
    useEffect(() => {
        setIsMounted(true);
    }, []);

    const [showPhoneModal, setShowPhoneModal] = useState(false);
    const openModal = useCallback(() => setShowPhoneModal(true), []);
    const closeModal = useCallback(() => setShowPhoneModal(false), []);

    return (
        <div role="main" className="ex-page" dir="rtl">

            {/* Phone Modal */}
            <AnimatePresence>
                {isMounted && showPhoneModal && (
                    <PhoneModal
                        onClose={closeModal}
                        locale={locale}
                        themeColor="#f5c000"
                    />
                )}
            </AnimatePresence>

            {/* ══════════════════════════════════════
                HERO
            ══════════════════════════════════════ */}
            <ProductHero
                locale={locale}
                slug="بیل-مکانیکی"
                intro="intro"
                features="features"
                title={
                  <>
                    {' '}
                    <strong>بیل مکانیکی شنی</strong> <strong>جرثقیل دستی کودکان</strong>{' '}
                  </>
                }
                lead={
                  <>
                    تنها جرثقیل دستی کودکان در ایران بدون نیاز به برق و پنوماتیک. ساختار تمام فلزی با گارانتی ۵ ساله بدنه
                    و صفر هزینه تعمیرات الکترونیکی.
                  </>
                }
                facts={
                  <div>
                    <div className="hero-chips">
                      <span>
                        <ZapOff size={13} />
                        بدون برق و پنوماتیک
                      </span>
                      <span>
                        <ShieldCheck size={13} />
                        ایمنی EN 1176
                      </span>
                      <span>
                        <Wrench size={13} />
                        نگهداری نزدیک به صفر
                      </span>
                    </div>
                    <div className="hero-stats">
                      {HERO_STATS.map((s, i) => (
                        <div className="hstat" key={i}>
                          <strong>{s.val}</strong>
                          <span>{s.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                }
              />

            {/* ══════════════════════
                STATS BAND
            ══════════════════════ */}
            <Section data-block="stats" id="stats" aria-label="آمار نصب و نگهداری" className="stats-band">
                <div className="hazard-thin" />
                <div className="ex-container stats-inner">
                    {STATS_BAND.map((s, i) => (
                        <motion.div className="stat-item" key={i} variants={fadeUp} custom={i}>
                            <strong><Counter end={s.val} suffix={s.suf} /></strong>
                            <span>{s.label}</span>
                        </motion.div>
                    ))}
                </div>
                <div className="hazard-thin" />
            </Section>

            {/* ══════════════════════
                INTRO — bil2
            ══════════════════════ */}
            <Section data-block="intro" className="intro-section" id="intro">
                <div className="ex-container two-col">
                    <motion.div className="col-text" variants={fadeLeft}>
                        <span className="badge">روانشناسی بازی</span>
                        <h2>چرا بازی با شن<br /><em>ضروری‌ترین تجربه</em> کودکی است؟</h2>
                        <p>روانشناسان کودک از دهه‌هاست تأیید می‌کنند که بازی با شن یکی از غنی‌ترین محیط‌های یادگیری حسی برای کودکان ۲ تا ۱۲ ساله است. وقتی کودک انگشتانش را در شن فرو می‌برد، ذهنش با مفاهیم بنیادین مانند جرم، حجم و نیروی گرانش درگیر می‌شود.</p>
                        <p>بیل مکانیکی شنی فان‌تک <strong>عنصر کنترل ابزار مکانیکی</strong> را وارد بازی می‌کند: کودک پشت فرمان یک ماشین‌آلات واقعی می‌نشیند و می‌بیند شن‌ها بر اساس اراده‌اش جابجا می‌شوند. این تجربه مستقیماً <strong>اعتماد به نفس و مهارت حل مسئله</strong> را در کودکان تقویت می‌کند.</p>
                        <div className="psych-pills">
                            {PSYCH_PILLS.map((t, i) => <span className="pill" key={i}>{t}</span>)}
                        </div>
                    </motion.div>
                    <motion.div className="col-visual" variants={fadeRight}>
                        <div className="img-frame">
                            <Image src="/bil2.webp" alt="کودک در حال بازی با بیل مکانیکی شنی در شهربازی" width={700} height={500} />
                            <div className="img-stripe" />
                        </div>
                    </motion.div>
                </div>
            </Section>

            {/* ══════════════════════
                TECH — bil3
            ══════════════════════ */}
            <Section data-block="engineering" className="tech-section" id="tech">
                <div className="ex-container">
                    <motion.div className="section-head" variants={fadeUp}>
                        <span className="badge">تحلیل فنی</span>
                        <h2>جرثقیل دستی کودکان بدون برق<br /><em>کمترین هزینه، بیشترین درآمد</em></h2>
                        <p>حذف کامل سیستم برقی و پنوماتیک از تجهیزات شهربازی شنی؛ راه‌حلی که فان‌تک برای اولین بار در ایران اجرا کرد</p>
                    </motion.div>
                    <div className="tech-grid">
                        <motion.div className="tech-blocks" variants={stagger}>
                            {TECH_BLOCKS.map((b, i) => (
                                <motion.div className="tech-block" key={i} variants={fadeUp} custom={i}>
                                    <div className="tech-block-icon">{b.icon}</div>
                                    <div>
                                        <h3>{b.title}</h3>
                                        <p>{b.body}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                        <motion.div className="tech-right-col" variants={fadeRight}>
                            <div className="img-frame mb-sm">
                                <Image src="/bil3.webp" alt="جزئیات فنی و مکانیزم بیل مکانیکی شنی فان‌تک" width={700} height={420} />
                                <div className="img-stripe" />
                            </div>
                            <div className="cost-card">
                                <h4>مقایسه هزینه سالانه نگهداری</h4>
                                <div className="cost-bars">
                                    {COST_BARS.map((b, i) => (
                                        <div className="cost-row" key={i}>
                                            <div className="cost-meta">
                                                <span>{b.label}</span>
                                                <span className={`cost-tag ${b.bad ? 'bad' : 'good'}`}>{b.cost}</span>
                                            </div>
                                            <div className="bar-track">
                                                <motion.div
                                                    className={`bar-fill ${b.bad ? 'bad' : 'good'}`}
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: `${b.pct}%` }}
                                                    viewport={{ once: true }}
                                                    transition={{ duration: 1, delay: i * 0.12 }} />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </Section>

            {/* ══════════════════════
                FEATURES
            ══════════════════════ */}
            <Section data-block="strengths" className="features-section" id="features">
                <div className="ex-container">
                    <motion.div className="section-head" variants={fadeUp}>
                        <span className="badge">مزایای رقابتی</span>
                        <Panorama image="bil5"><h2>چرا <em>بیل مکانیکی شنی فان‌تک</em>؟</h2></Panorama>
                        <p>شش دلیل اصلی که این تجهیزات شهربازی را از تمام رقبا جدا می‌کند</p>
                    </motion.div>
                    <motion.div className="features-grid" variants={stagger}>
                        {FEATURES.map((f, i) => (
                            <motion.div className="feature-card" key={i} variants={fadeUp} custom={i}>
                                <div className="fc-tag">{f.tag}</div>
                                <div className="fc-icon">{f.icon}</div>
                                <h3>{f.title}</h3>
                                <p>{f.desc}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </Section>

            {/* ══════════════════════
                DURABILITY — bil4
            ══════════════════════ */}
            <Section data-block="durability" className="durability-section" id="durability">
                <div className="ex-container two-col reverse">
                    <motion.div className="col-text" variants={fadeRight}>
                        <span className="badge">دوام و استحکام</span>
                        <h2>خرید تجهیزات شهربازی که<br /><em>یک‌بار می‌خرید، همیشه دارید</em></h2>
                        <p>بدنه تمام فلزی بیل مکانیکی شنی فان‌تک در شرایط آب‌وهوایی مختلف ایران آزمایش شده است — از گرمای ۵۵ درجه جنوب تا سرمای کوهستانی شمال.</p>
                        <p>ساخته‌شده از <strong>فولاد ساختاری St52</strong> با ضخامت حداقل ۳mm و پوشش رنگ پودری الکترواستاتیک ۸۰–۱۰۰ میکرون که سال‌ها درخشندگی را حفظ می‌کند.</p>
                        <div className="weather-row">
                            {WEATHER_DATA.map((w, i) => (
                                <motion.div className="weather-chip" key={i} variants={fadeUp} custom={i}>
                                    <span className="wc-icon"><w.icon size={22} aria-hidden="true" /></span>
                                    <div>
                                        <strong>{w.val}</strong>
                                        <span>{w.label}</span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                    <motion.div className="col-visual" variants={fadeLeft}>
                        <div className="img-frame mb-sm">
                            <Image src="/bil4.webp" alt="ساختار فلزی و دوام بیل مکانیکی شنی فان‌تک" width={700} height={460} />
                            <div className="img-stripe" />
                        </div>
                        <div className="specs-card">
                            <div className="specs-head">
                                <Construction size={15} />
                                <span>مشخصات فنی مواد</span>
                            </div>
                            {SPECS.map((s, i) => (
                                <div className="spec-row" key={i}>
                                    <span>{s.label}</span>
                                    <span className="spec-val">{s.val}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </Section>

            {/* ══════════════════════
                COMPARISON
            ══════════════════════ */}
            <Section data-block="comparison" className="compare-section" id="compare">
                <div className="ex-container">
                    <Spotlight art="investment-chart">
                        <motion.div className="section-head" variants={fadeUp}>
                            <span className="badge">مقایسه جامع</span>
                            <h2>بیل مکانیکی شنی دستی<br /><em>در برابر مدل‌های برقی</em></h2>
                            <p>مقایسه واقعی و صادقانه هزینه‌ها، دوام و تجربه کودک در هر دو نوع دستگاه</p>
                        </motion.div>
                    </Spotlight>
                    <motion.div data-compare="" className="comp-table" variants={stagger}>
                        <div className="comp-head">
                            <span>معیار مقایسه</span>
                            <span className="ch-good"><CheckCircle size={13} /> بیل فان‌تک (دستی)</span>
                            <span className="ch-bad"><AlertTriangle size={13} /> مدل برقی معمولی</span>
                        </div>
                        {COMPARISON.map((r, i) => (
                            <motion.div className="comp-row" key={i} variants={fadeUp} custom={i}>
                                <span className="comp-f">{r.f}</span>
                                <span className="comp-g"><CheckCircle size={13} />{r.g}</span>
                                <span className="comp-b"><XCircle size={13} />{r.b}</span>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </Section>

            {/* ══════════════════════
                GALLERY + REVIEWS — bil5
            ══════════════════════ */}
            <Section data-block="projects" id="projects" className="gr-section">
                <div className="ex-container">
                    <div className="gr-grid">
                        <motion.div className="gr-left" variants={fadeLeft}>
                            <span className="badge">نمونه نصب‌شده در شهربازی</span>
                            <h2 className="gr-title">در شهربازی‌های<br /><em>سراسر ایران</em></h2>
                            <div className="img-frame gr-img">
                                <Image src="/bil5.webp" alt="بیل مکانیکی شنی نصب‌شده در شهربازی سراسر ایران" width={700} height={560} />
                                <div className="img-stripe" />
                                <div className="gr-badge">
                                    <Award size={13} />
                                    <span>بیش از ۲۰۰ مجموعه نصب‌شده</span>
                                </div>
                            </div>
                        </motion.div>
                        <motion.div className="gr-right" variants={fadeRight}>
                            <span className="badge">نظر مشتریان</span>
                            <h2 className="gr-title">مدیران شهربازی<br /><em>چه می‌گویند؟</em></h2>
                            <div className="reviews-stack">
                                {REVIEWS.map((t, i) => (
                                    <motion.div className="review-card" key={i} variants={fadeUp} custom={i}>
                                        <div className="review-stars">
                                            {Array.from({ length: t.stars }).map((_, j) => (
                                                <Star key={j} size={13} fill="currentColor" />
                                            ))}
                                        </div>
                                        <p>«{t.text}»</p>
                                        <div className="review-author">
                                            <div className="author-avatar">{t.name[0]}</div>
                                            <div>
                                                <strong>{t.name}</strong>
                                                <span>{t.role}</span>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </Section>

            {/* ══════════════════════
                FAQ
            ══════════════════════ */}
            <ProductFAQ
                intro="پاسخ به رایج‌ترین سؤالات مدیران شهربازی درباره خرید جرثقیل دستی کودکان"
                items={FAQS}
                title="سؤال دارید؟ جواب داریم."
              />

            {/* ══════════════════════
                CTA
            ══════════════════════ */}
            <Section data-block="contact" className="cta-section" id="contact">
                <div className="cta-hazard top" />
                <div className="ex-container">
                    <motion.div className="cta-inner" variants={fadeUp}>
                        <HeartHandshake size={42} className="cta-icon" />
                        <h2>آماده خرید تجهیزات شهربازی<br /><em>با کمترین هزینه نگهداری</em> هستید؟</h2>
                        <p>همین امروز با کارشناسان فان‌تک صحبت کنید. مشاوره رایگان، ارسال به سراسر ایران.</p>
                        <div className="cta-btns">
                            <button className="btn-primary" onClick={openModal}>
                                دریافت مشاوره و قیمت رایگان <ArrowLeft size={15} />
                            </button>
                            <Link href={getUrl(locale, `/catalogue`)} className="btn-ghost-light">
                                مشاهده کاتالوگ
                            </Link>
                        </div>
                        <div className="cta-trust">
                            {CTA_TRUST_ITEMS.map((t, i) => (
                                <span key={i}><CheckCircle size={12} />{t}</span>
                            ))}
                        </div>
                    </motion.div>
                </div>
                <div className="cta-hazard bottom" />
            </Section>

        </div>
    );
};

export default ExcavatorPage;