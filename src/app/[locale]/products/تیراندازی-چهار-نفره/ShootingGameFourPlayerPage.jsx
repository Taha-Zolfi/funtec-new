"use client"

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
    Phone, X, Shield, Zap, Users, Award, Check, Star, ArrowRight,
    Target, Clock, Wrench, Headphones, CheckCircle, Package, Monitor, Sparkles,
    Gamepad2, Crosshair, Layers, Ruler, Trophy, MapPin
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import PhoneModal from '@/app/components/PhoneModal/PhoneModal'

// ============================================================================
// SEO SCHEMA DATA
// ============================================================================
const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "گیم تیراندازی چهارنفره فان‌تک",
    "alternateName": "Four Player Shooting Game FunTec",
    "description": "گیم تیراندازی چهارنفره فان‌تک، دستگاه تیراندازی گروهی با سیستم لگد پنوماتیک، دو مانیتور نمایش امتیاز و بدنه تمام فلز، مخصوص شهربازی‌های سرپوشیده و مراکز گیمینگ.",
    "image": [
        "https://funtec.ir/ta1.webp",
        "https://funtec.ir/ta2.webp",
        "https://funtec.ir/ta3.webp"
    ],
    "brand": { "@type": "Brand", "name": "فان‌تک" },
    "manufacturer": { "@type": "Organization", "name": "فان‌تک", "url": "https://funtec.ir" },
    "category": "تجهیزات شهربازی",
    "offers": {
        "@type": "Offer",
        "availability": "https://schema.org/InStock",
        "priceCurrency": "IRR",
        "seller": { "@type": "Organization", "name": "فان‌تک" }
    },
    "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.9", "reviewCount": "84" }
}

const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "گیم تیراندازی چهارنفره برای چه سنینی مناسب است؟",
            "acceptedAnswer": { "@type": "Answer", "text": "این دستگاه برای نوجوانان و بزرگسالان از سن ۱۰ سال به بالا طراحی شده و شدت لگد پنوماتیک برای هر رده سنی از طریق پنل کنترل مرکزی قابل تنظیم است." }
        },
        {
            "@type": "Question",
            "name": "تفاوت مدل ۲۲+۲۳ با مدل ۴۵ هدف چیست؟",
            "acceptedAnswer": { "@type": "Answer", "text": "مدل استاندارد شامل ۲۲ هدف پنوماتیک متحرک و ۲۳ هدف ثابت است و مدل حرفه‌ای دارای ۴۵ هدف تمام پنوماتیک برای تجربه‌ای پرچالش‌تر است." }
        },
        {
            "@type": "Question",
            "name": "فضای مورد نیاز برای نصب دستگاه چقدر است؟",
            "acceptedAnswer": { "@type": "Answer", "text": "حداقل فضای مورد نیاز ۳ در ۳ متر با ارتفاع ۳ متر است." }
        },
        {
            "@type": "Question",
            "name": "گارانتی و خدمات پس از فروش دستگاه چگونه است؟",
            "acceptedAnswer": { "@type": "Answer", "text": "این دستگاه با ۱۲ ماه گارانتی و ۶۰ ماه خدمات پس از فروش فان‌تک عرضه می‌شود." }
        }
    ]
}

// ============================================================================
// ANIMATED SECTION WRAPPER
// ============================================================================
const AnimatedSection = ({ children, className = "", delay = 0 }) => {
    const ref = useRef(null)
    return (
        <div
            ref={ref}
            className={`transform transition-all duration-700 ease-out ${className}`}
            style={{ opacity: 1, transform: 'translateY(0)', transitionDelay: `${delay}ms` }}
        >
            {children}
        </div>
    )
}

// ============================================================================
// CONTENT DATA
// ============================================================================
const getContent = (locale) => ({
    heroBadgeText: locale === 'fa' ? 'جدیدترین نسل تیراندازی گروهی شهربازی' : 'The Newest Generation of Group Shooting Games',
    heroTitle: locale === 'fa' ? 'گیم تیراندازی' : 'Shooting Game',
    heroTitleHighlight: locale === 'fa' ? 'چهارنفره فان‌تک' : 'Four Player FunTec',
    heroSubtitle: locale === 'fa'
        ? 'هیجان واقعی نبرد، در قلب شهربازی شما'
        : 'The Real Thrill of Battle, at the Heart of Your Park',
    heroDescription: locale === 'fa'
        ? 'سیستم لگد پنوماتیک، دو مانیتور نمایش امتیاز و بدنه تمام‌فلز؛ تجربه‌ای که بازدیدکنندگان را بارها به شهربازی شما بازمی‌گرداند.'
        : 'Pneumatic recoil system, dual scoring monitors and an all-metal body for an experience visitors keep coming back for.',
    ctaCatalog: locale === 'fa' ? 'مشاهده کاتالوگ' : 'View Catalog',
    ctaConsult: locale === 'fa' ? 'تماس با واحد فروش' : 'Contact Sales',

    stats: [
        { number: locale === 'fa' ? '۴' : '4', label: locale === 'fa' ? 'بازیکن هم‌زمان' : 'Simultaneous Players', icon: Users },
        { number: locale === 'fa' ? '۴۵' : '45', label: locale === 'fa' ? 'هدف پنوماتیک (مدل حرفه‌ای)' : 'Pneumatic Targets (Pro Model)', icon: Target },
        { number: locale === 'fa' ? '۱۲' : '12', label: locale === 'fa' ? 'ماه گارانتی' : 'Months Warranty', icon: Shield },
        { number: locale === 'fa' ? '۶۰' : '60', label: locale === 'fa' ? 'ماه خدمات پس از فروش' : 'Months After-Sales Service', icon: Wrench }
    ],

    aboutTitle: locale === 'fa' ? 'گیم تیراندازی چهارنفره فان‌تک چیست؟' : 'What is the FunTec Four-Player Shooting Game?',
    aboutSubtitle: locale === 'fa' ? 'ترکیب فناوری پنوماتیک، تصویر زنده و رقابت گروهی' : 'A Blend of Pneumatic Tech, Live Display & Group Competition',
    aboutParagraphs: locale === 'fa' ? [
        {
            title: 'معرفی دستگاه و فلسفه طراحی',
            content: 'گیم تیراندازی چهارنفره فان‌تک یکی از پیشرفته‌ترین دستگاه‌های تیراندازی گروهی است که به‌طور اختصاصی برای شهربازی‌های سرپوشیده، مجتمع‌های تفریحی و مراکز گیمینگ طراحی و تولید شده است. این دستگاه چهار جایگاه تیراندازی مستقل دارد که امکان رقابت هم‌زمان چهار بازیکن را در قالب یک تجربه هیجان‌انگیز و رقابتی فراهم می‌کند. طراحی این محصول با الهام از دستگاه‌های تیراندازی حرفه‌ای شهربازی‌های بین‌المللی صورت گرفته، اما با در نظر گرفتن نیازهای بازار ایران از نظر ابعاد، هزینه نگهداری و سهولت بهره‌برداری بهینه‌سازی شده است. هدف اصلی طراحان فان‌تک، ساخت دستگاهی بوده که هم برای صاحبان کسب‌وکار، سرمایه‌گذاری کم‌ریسک و پربازده باشد و هم برای بازدیدکنندگان، تجربه‌ای به‌یادماندنی و قابل تکرار رقم بزند.'
        },
        {
            title: 'سیستم لگد پنوماتیک؛ حس واقعی شلیک',
            content: 'مهم‌ترین تفاوت گیم تیراندازی چهارنفره فان‌تک با دستگاه‌های مشابه، استفاده از سیستم لگد پنوماتیک اختصاصی است. هر بار که بازیکن ماشه را می‌کشد، یک ضربه پنوماتیک کنترل‌شده به بدنه اسلحه منتقل می‌شود که دقیقاً حس بازگشت (recoil) سلاح‌های واقعی را شبیه‌سازی می‌کند. این فناوری که با کمپرسور هوای فشرده و شیرهای الکترومغناطیسی سریع‌العمل کار می‌کند، باعث می‌شود بازی از حالت یک شبیه‌ساز ساده دیجیتال خارج شده و به یک تجربه فیزیکی و حسی واقعی تبدیل شود. شدت لگد پنوماتیک از طریق پنل کنترل مرکزی قابل تنظیم است، به همین دلیل دستگاه هم برای نوجوانان و هم برای بزرگسالان علاقه‌مند به بازی‌های اکشن، قابل استفاده و ایمن است.'
        },
        {
            title: 'دو مانیتور نمایش، رقابت شفاف و هیجان دوچندان',
            content: 'دستگاه به دو مانیتور مجزا مجهز است؛ یک نمایشگر برای هدایت صحنه بازی و نمایش زنده اهداف، و نمایشگر دوم برای نمایش امتیازات لحظه‌ای، رتبه‌بندی بازیکنان و شمارش معکوس زمان. این معماری دو-مانیتوره باعث می‌شود بازیکنان بدون آنکه تمرکز خود را از میدان تیراندازی از دست بدهند، به‌طور هم‌زمان از وضعیت امتیاز خود و رقبا مطلع باشند. همین ویژگی ساده اما هوشمندانه، حس رقابت را در میان بازیکنان و حتی تماشاگران اطراف دستگاه به‌شدت افزایش می‌دهد و باعث می‌شود گروه‌های دوستانه و خانوادگی، بارها برای تکرار بازی و کسب امتیاز بالاتر مراجعه کنند.'
        },
        {
            title: 'بدنه تمام‌فلز و نورپردازی جذاب',
            content: 'بدنه گیم تیراندازی چهارنفره فان‌تک به‌طور کامل از ورق و پروفیل فلزی صنعتی ساخته شده است؛ انتخابی که استحکام بالا، عمر مفید طولانی و مقاومت در برابر استفاده مداوم و پرتردد شهربازی‌ها را برای دستگاه به ارمغان می‌آورد. برخلاف دستگاه‌های چوبی یا با بدنه ترکیبی که به مرور زمان دچار ترک‌خوردگی، شکستگی یا فرسودگی ظاهری می‌شوند، بدنه فلزی این دستگاه سال‌ها ظاهری یکدست و حرفه‌ای خود را حفظ می‌کند. در کنار استحکام سازه، نورپردازی چندلایه LED که در طراحی محصول تعبیه شده، دستگاه را در محیط شهربازی به‌شدت دیده‌شدنی و جذاب می‌کند و به‌عنوان یک مگنت بصری، توجه بازدیدکنندگان را از فاصله دور به سمت خود جلب می‌کند.'
        },
        {
            title: 'طراحی متنوع؛ چند مدل متناسب با فضای شما',
            content: 'فان‌تک این دستگاه را در چند نسخه متفاوت از نظر تعداد و نوع هدف عرضه می‌کند تا هر مجموعه بتواند مدل متناسب با فضا و بودجه خود را انتخاب کند. در ادامه همین صفحه، به‌طور کامل به تفاوت مدل ۲۲ هدف پنوماتیک به همراه ۲۳ هدف ثابت، و همچنین مدل حرفه‌ای ۴۵ هدف پنوماتیک خواهیم پرداخت. این تنوع باعث می‌شود چه یک شهربازی کوچک در حال راه‌اندازی و چه یک مجموعه تفریحی بزرگ با فضای اختصاصی، بتواند نسخه‌ای از این محصول را متناسب با نیاز خود تهیه کند.'
        },
        {
            title: 'استانداردهای ایمنی و کیفیت ساخت',
            content: 'تمام قطعات پنوماتیک، برقی و سازه‌ای گیم تیراندازی چهارنفره فان‌تک پیش از عرضه، تحت آزمایش‌های سخت‌گیرانه کنترل کیفیت قرار می‌گیرند تا از عملکرد پایدار دستگاه در طولانی‌مدت اطمینان حاصل شود. اتصالات برقی دستگاه دارای پوشش محافظ استاندارد است و مدارهای کنترلی در برابر نوسانات برق شهری محافظت شده‌اند. لبه‌های فلزی بدنه به‌صورت کاملاً صاف و بدون زاویه تیز پرداخت‌کاری شده تا خطر آسیب دیدگی بازیکنان در حین بازی به حداقل برسد. همچنین جایگاه‌های تیراندازی با فاصله ایمن از یکدیگر طراحی شده‌اند تا هم حریم شخصی هر بازیکن حفظ شود و هم امکان تماشای هم‌زمان بازی توسط سایر بازدیدکنندگان اطراف دستگاه فراهم باشد.'
        },
        {
            title: 'خدمات نصب، آموزش و پشتیبانی در سراسر ایران',
            content: 'تیم فنی فان‌تک با پوشش سراسری در استان‌های مختلف کشور، فرآیند نصب، کالیبراسیون و راه‌اندازی گیم تیراندازی چهارنفره را در محل مجموعه شما انجام می‌دهد. پس از نصب، اپراتورهای شهربازی به‌صورت کامل با نحوه راه‌اندازی سناریوهای مختلف، رفع خطاهای ساده و نگهداری روزانه دستگاه آشنا می‌شوند. در کنار این آموزش‌های اولیه، خط پشتیبانی تلفنی فان‌تک در طول دوره ۶۰ ماهه خدمات پس از فروش، همواره پاسخگوی سوالات فنی و ارسال قطعات یدکی مورد نیاز مجموعه‌های مشتری خواهد بود. این سطح از پشتیبانی، یکی از دلایل اصلی اعتماد صدها شهربازی و مرکز تفریحی در سراسر ایران به فان‌تک است.'
        }
    ] : [
        { title: 'Product Introduction', content: 'The FunTec Four-Player Shooting Game is an advanced group shooting system built for indoor amusement parks and gaming centers.' },
        { title: 'Pneumatic Recoil System', content: 'Every trigger pull delivers a controlled pneumatic kick that mimics real recoil, adjustable from the central control panel.' },
        { title: 'Dual Monitor Setup', content: 'One monitor guides gameplay while a second displays live scores and rankings, keeping the competition transparent and exciting.' },
        { title: 'All-Metal Body & Lighting', content: 'A fully metal chassis with multi-layer LED lighting ensures durability and strong visual presence on the arcade floor.' },
        { title: 'Multiple Size Variants', content: 'Available in a 22+23 target standard model and a 45-target professional model to match any venue.' }
    ],

    sizeVariantsTitle: locale === 'fa' ? 'مدل‌های قابل انتخاب' : 'Available Models',
    sizeVariantsSubtitle: locale === 'fa' ? 'دو نسخه متفاوت، متناسب با فضا و اهداف کسب‌وکار شما' : 'Two versions to match your space and business goals',
    sizeVariants: locale === 'fa' ? [
        {
            title: 'مدل استاندارد',
            subtitle: '۲۲ هدف پنوماتیک + ۲۳ هدف ثابت',
            desc: 'این مدل با ترکیب ۲۲ هدف پنوماتیک متحرک و ۲۳ هدف ثابت، تنوع بالایی در سناریوهای بازی ایجاد می‌کند. اهداف پنوماتیک با حرکت و واکنش لحظه‌ای، سرعت عمل بازیکن را به چالش می‌کشند و اهداف ثابت امکان طراحی مراحل دقت‌محور را فراهم می‌کنند. این مدل به دلیل ابعاد متعادل، انتخاب مناسبی برای اکثر شهربازی‌های سرپوشیده با فضای استاندارد ۳ در ۳ متر است.',
            icon: Target
        },
        {
            title: 'مدل حرفه‌ای',
            subtitle: '۴۵ هدف پنوماتیک تمام‌متحرک',
            desc: 'برای مجموعه‌هایی که به دنبال بیشترین سطح هیجان و پیچیدگی بازی هستند، مدل ۴۵ هدف پنوماتیک طراحی شده است. تمامی اهداف در این مدل از نوع پنوماتیک متحرک هستند و ترکیب بالای تعداد اهداف با سرعت واکنش متغیر، تجربه‌ای فشرده و پرچالش برای بازیکنان حرفه‌ای و علاقه‌مندان به بازی‌های رقابتی ایجاد می‌کند. این مدل به‌ویژه برای مراکز گیمینگ تخصصی و رویدادهای مسابقه‌ای توصیه می‌شود.',
            icon: Layers
        }
    ] : [
        { title: 'Standard Model', subtitle: '22 Pneumatic + 23 Fixed Targets', desc: 'A balanced mix of moving pneumatic targets and fixed targets for varied scenarios.', icon: Target },
        { title: 'Professional Model', subtitle: '45 Fully Pneumatic Targets', desc: 'All-pneumatic target array for maximum challenge and competitive events.', icon: Layers }
    ],

    gameScenariosTitle: locale === 'fa' ? 'سه سناریوی هیجان‌انگیز بازی' : 'Three Exciting Game Scenarios',
    gameScenariosSubtitle: locale === 'fa' ? 'هر بار یک تجربه متفاوت' : 'A Different Experience Every Time',
    gameScenarios: locale === 'fa' ? [
        {
            title: 'سناریوی کلاسیک؛ دقت و سرعت',
            desc: 'در این حالت، هر یک از چهار بازیکن به‌طور مستقل و در یک بازه زمانی مشخص، اهداف پنوماتیک و ثابت را هدف قرار می‌دهند. امتیاز هر اصابت بسته به نوع و فاصله هدف محاسبه شده و در پایان زمان، رتبه‌بندی نهایی روی مانیتور دوم نمایش داده می‌شود. این سناریو برای معرفی اولیه بازی به بازدیدکنندگان جدید و همچنین رقابت‌های فردی، گزینه‌ای ایده‌آل است.',
            icon: Crosshair
        },
        {
            title: 'سناریوی تیمی؛ نبرد گروهی',
            desc: 'بازیکنان می‌توانند در قالب دو تیم دونفره در برابر هم قرار بگیرند. در این حالت، اهداف بین دو تیم تقسیم شده و هر تیم باید در سریع‌ترین زمان ممکن، تمام اهداف اختصاصی خود را غیرفعال کند. این سناریو حس کار تیمی، ارتباط و رقابت سالم را در میان بازیکنان تقویت کرده و به‌ویژه برای گروه‌های دوستانه، خانوادگی و رویدادهای شرکتی بسیار محبوب است.',
            icon: Users
        },
        {
            title: 'سناریوی زمان‌محور؛ چالش زمان',
            desc: 'در این حالت هیجان‌انگیز، سیستم به‌طور تصادفی اهداف پنوماتیک را با سرعت‌های متغیر فعال می‌کند و بازیکنان باید در کوتاه‌ترین زمان ممکن واکنش نشان دهند. هرچه سرعت واکنش بازیکن بالاتر باشد، امتیاز بیشتری کسب می‌کند. این سناریو به دلیل ریتم تند و غیرقابل پیش‌بینی، یکی از محبوب‌ترین حالت‌ها در میان نوجوانان و جوانان است و باعث تکرار بازی توسط بازدیدکنندگان می‌شود.',
            icon: Clock
        }
    ] : [
        { title: 'Classic Mode', desc: 'Independent scoring against pneumatic and fixed targets within a set time window.', icon: Crosshair },
        { title: 'Team Mode', desc: 'Two two-player teams compete to clear their assigned targets first.', icon: Users },
        { title: 'Time-Attack Mode', desc: 'Randomized target speeds test rapid reaction time for maximum score.', icon: Clock }
    ],

    idealVenuesTitle: locale === 'fa' ? 'بهترین مکان‌ها برای نصب دستگاه' : 'Best Venues for Installation',
    idealVenuesSubtitle: locale === 'fa' ? 'گیم تیراندازی چهارنفره فان‌تک در چه فضاهایی بیشترین بازدهی را دارد؟' : 'Where This Game Performs Best',
    idealVenues: locale === 'fa' ? [
        { title: 'شهربازی‌های سرپوشیده', desc: 'به‌عنوان یکی از جذاب‌ترین ایستگاه‌های تیراندازی گروهی، در کنار سایر بازی‌های اکشن مانند لیزر تگ عملکرد بسیار خوبی دارد.' },
        { title: 'مراکز گیمینگ و آرکید', desc: 'ترکیب فناوری پنوماتیک و نمایشگرهای دوگانه، این دستگاه را به یکی از پرطرفدارترین ایستگاه‌های مراکز گیمینگ مدرن تبدیل می‌کند.' },
        { title: 'مجتمع‌های تفریحی و فودکورت', desc: 'فضای رقابتی و پرهیجان آن، مشتریان فودکورت و مجتمع‌های خانوادگی را برای گذران وقت بیشتر جذب می‌کند.' },
        { title: 'باشگاه‌ها و کلاب‌های تفریحی', desc: 'مناسب رویدادهای دوستانه، تولد و مسابقات دوره‌ای بین اعضای باشگاه با امکان ثبت رکورد امتیاز.' },
        { title: 'رویدادهای شرکتی و جشنواره‌ها', desc: 'قابلیت جابه‌جایی نسبی و راه‌اندازی سریع، آن را به گزینه‌ای مناسب برای غرفه‌های موقت رویدادها تبدیل می‌کند.' },
        { title: 'مراکز خرید بزرگ', desc: 'نورپردازی جذاب و طراحی فلزی، توجه عابران مرکز خرید را جلب کرده و به افزایش ترافیک ناحیه سرگرمی کمک می‌کند.' }
    ] : [
        { title: 'Indoor Amusement Parks', desc: 'Performs great alongside other action games like laser tag.' },
        { title: 'Gaming & Arcade Centers', desc: 'Dual monitors and pneumatic tech make it a top attraction.' },
        { title: 'Malls & Food Courts', desc: 'Competitive excitement keeps families around longer.' },
        { title: 'Clubs & Recreation Centers', desc: 'Great for birthdays and member tournaments.' },
        { title: 'Corporate Events & Festivals', desc: 'Relatively portable and quick to set up for temporary booths.' },
        { title: 'Shopping Malls', desc: 'Eye-catching lighting draws foot traffic to the entertainment zone.' }
    ],

    featuresTitle: locale === 'fa' ? 'ویژگی‌های منحصربه‌فرد' : 'Unique Features',
    featuresSubtitle: locale === 'fa' ? 'چرا گیم تیراندازی چهارنفره فان‌تک انتخاب هوشمندانه‌ای است؟' : 'Why is FunTec Shooting Game a Smart Choice?',
    features: locale === 'fa' ? [
        {
            icon: Zap,
            title: 'سیستم لگد پنوماتیک اختصاصی',
            description: 'با هر شلیک، یک ضربه پنوماتیک واقعی به بدنه اسلحه منتقل می‌شود که حس بازگشت سلاح واقعی را شبیه‌سازی می‌کند و بازی را از یک نمایش دیجیتال ساده به یک تجربه فیزیکی کامل تبدیل می‌کند.',
            details: ['کمپرسور هوای فشرده', 'شیر الکترومغناطیسی سریع', 'شدت قابل تنظیم']
        },
        {
            icon: Monitor,
            title: 'دو مانیتور نمایش امتیاز و صحنه',
            description: 'یک نمایشگر اهداف زنده بازی را نشان می‌دهد و دومی امتیاز و رتبه‌بندی لحظه‌ای بازیکنان را به نمایش می‌گذارد تا رقابت همیشه شفاف و قابل پیگیری باشد.',
            details: ['نمایش زنده اهداف', 'رتبه‌بندی لحظه‌ای', 'شمارش معکوس زمان']
        },
        {
            icon: Shield,
            title: 'بدنه تمام‌فلز، مقاوم و بادوام',
            description: 'ساخته‌شده از ورق و پروفیل فلزی صنعتی برای مقاومت در برابر استفاده مداوم و پرتردد شهربازی، بدون نگرانی از ترک‌خوردگی یا فرسودگی ظاهری در طول زمان.',
            details: ['فولاد صنعتی', 'مقاوم در برابر ضربه', 'عمر مفید بالا']
        },
        {
            icon: Sparkles,
            title: 'نورپردازی چندلایه LED',
            description: 'ترکیب نورهای رنگی LED در بدنه و اطراف اهداف، دستگاه را از فاصله دور دیده‌شدنی می‌کند و به‌عنوان یک مگنت بصری، توجه بازدیدکنندگان را جلب می‌کند.',
            details: ['نور رنگی پویا', 'جلوه‌های نوری اصابت', 'دیده‌شدن از راه دور']
        },
        {
            icon: Users,
            title: 'بازی هم‌زمان چهار نفره',
            description: 'چهار جایگاه مستقل امکان رقابت یا همکاری هم‌زمان چهار بازیکن را فراهم می‌کند و دستگاه را به یک نقطه تجمع اجتماعی در شهربازی تبدیل می‌کند.',
            details: ['۴ جایگاه مستقل', 'حالت تیمی و انفرادی', 'رقابت خانوادگی']
        },
        {
            icon: Gamepad2,
            title: 'سه سناریوی متنوع بازی',
            description: 'حالت کلاسیک، تیمی و زمان‌محور، سه تجربه کاملاً متفاوت ارائه می‌دهند که باعث می‌شود بازدیدکنندگان بارها برای امتحان سناریوهای مختلف بازگردند.',
            details: ['حالت کلاسیک', 'حالت تیمی', 'چالش زمان']
        },
        {
            icon: Wrench,
            title: 'نصب سریع و راه‌اندازی آسان',
            description: 'تیم فنی فان‌تک نصب کامل دستگاه، کالیبراسیون سیستم پنوماتیک و آموزش اپراتورها را در کمترین زمان ممکن انجام می‌دهد.',
            details: ['نصب توسط تیم فنی', 'کالیبراسیون کامل', 'آموزش اپراتور']
        },
        {
            icon: Award,
            title: 'گارانتی ۱۲ ماهه و خدمات ۶۰ ماهه',
            description: 'اطمینان خاطر کامل برای سرمایه‌گذاری شما؛ ۱۲ ماه گارانتی طلایی به همراه ۶۰ ماه پشتیبانی و خدمات پس از فروش فان‌تک.',
            details: ['۱۲ ماه گارانتی', '۶۰ ماه خدمات', 'پشتیبانی فنی']
        }
    ] : [
        { icon: Zap, title: 'Pneumatic Recoil System', description: 'Real recoil sensation on every shot.', details: ['Compressed Air', 'Fast Solenoid Valves', 'Adjustable Intensity'] },
        { icon: Monitor, title: 'Dual Scoring Monitors', description: 'Live targets and live scoring on two screens.', details: ['Live Targets', 'Live Ranking', 'Countdown Timer'] },
        { icon: Shield, title: 'All-Metal Body', description: 'Industrial steel body built for heavy daily use.', details: ['Industrial Steel', 'Impact Resistant', 'Long Lifespan'] },
        { icon: Sparkles, title: 'Multi-Layer LED Lighting', description: 'Eye-catching lighting visible from a distance.', details: ['Dynamic Colors', 'Hit Effects', 'High Visibility'] },
        { icon: Users, title: 'Four-Player Simultaneous Play', description: 'Four independent stations for group play.', details: ['4 Stations', 'Team & Solo', 'Family Competition'] },
        { icon: Gamepad2, title: 'Three Game Scenarios', description: 'Classic, team and time-attack modes.', details: ['Classic', 'Team', 'Time Attack'] },
        { icon: Wrench, title: 'Fast Installation', description: 'Full setup and calibration by FunTec technicians.', details: ['Expert Install', 'Full Calibration', 'Operator Training'] },
        { icon: Award, title: '12-Month Warranty, 60-Month Service', description: 'Full peace of mind for your investment.', details: ['12mo Warranty', '60mo Service', 'Technical Support'] }
    ],

    specsTitle: locale === 'fa' ? 'مشخصات فنی کامل' : 'Complete Technical Specifications',
    specsSubtitle: locale === 'fa' ? 'جزئیات دقیق برای تصمیم‌گیری هوشمندانه' : 'Detailed Specs for Smart Decision Making',
    specs: locale === 'fa' ? [
        { label: 'ظرفیت بازیکن', value: '۴ نفر هم‌زمان', icon: Users },
        { label: 'فضای مورد نیاز', value: '۳×۳×۳ متر', icon: Ruler },
        { label: 'مدل استاندارد', value: '۲۲ پنوماتیک + ۲۳ ثابت', icon: Target },
        { label: 'مدل حرفه‌ای', value: '۴۵ هدف پنوماتیک', icon: Layers },
        { label: 'تعداد مانیتور', value: '۲ نمایشگر', icon: Monitor },
        { label: 'سیستم شلیک', value: 'لگد پنوماتیک', icon: Zap },
        { label: 'بدنه', value: 'تمام‌فلز صنعتی', icon: Shield },
        { label: 'نورپردازی', value: 'LED چندلایه', icon: Sparkles },
        { label: 'سناریوهای بازی', value: '۳ حالت', icon: Gamepad2 },
        { label: 'برق مصرفی', value: '۲۲۰ ولت تک‌فاز', icon: Zap },
        { label: 'گارانتی', value: '۱۲ ماه', icon: Shield },
        { label: 'خدمات پس از فروش', value: '۶۰ ماه', icon: Wrench }
    ] : [
        { label: 'Player Capacity', value: '4 Simultaneous', icon: Users },
        { label: 'Space Required', value: '3×3×3 m', icon: Ruler },
        { label: 'Standard Model', value: '22 + 23 Targets', icon: Target },
        { label: 'Pro Model', value: '45 Pneumatic Targets', icon: Layers },
        { label: 'Monitors', value: '2 Displays', icon: Monitor },
        { label: 'Shooting System', value: 'Pneumatic Recoil', icon: Zap },
        { label: 'Body', value: 'All-Metal', icon: Shield },
        { label: 'Lighting', value: 'Multi-Layer LED', icon: Sparkles },
        { label: 'Scenarios', value: '3 Modes', icon: Gamepad2 },
        { label: 'Power', value: '220V Single Phase', icon: Zap },
        { label: 'Warranty', value: '12 Months', icon: Shield },
        { label: 'Service', value: '60 Months', icon: Wrench }
    ],

    howItWorksTitle: locale === 'fa' ? 'نحوه عملکرد بازی' : 'How It Works',
    howItWorksSubtitle: locale === 'fa' ? 'از انتخاب حالت تا کسب امتیاز در ۴ مرحله ساده' : 'From Mode Selection to Score in 4 Simple Steps',
    howItWorks: locale === 'fa' ? [
        { step: '۱', title: 'انتخاب سناریو', desc: 'کلاسیک، تیمی یا زمان‌محور' },
        { step: '۲', title: 'استقرار پشت جایگاه', desc: 'آماده‌سازی چهار بازیکن' },
        { step: '۳', title: 'شلیک و لگد پنوماتیک', desc: 'اصابت به اهداف متحرک و ثابت' },
        { step: '۴', title: 'مشاهده امتیاز و رتبه', desc: 'نمایش نتیجه روی مانیتور دوم' }
    ] : [
        { step: '1', title: 'Select Scenario', desc: 'Classic, Team or Time-Attack' },
        { step: '2', title: 'Take Position', desc: 'Four players ready' },
        { step: '3', title: 'Shoot & Feel Recoil', desc: 'Hit moving and fixed targets' },
        { step: '4', title: 'View Score', desc: 'Results on the second monitor' }
    ],

    benefitsTitle: locale === 'fa' ? 'مزایای سرمایه‌گذاری' : 'Investment Benefits',
    benefitsSubtitle: locale === 'fa' ? 'چرا گیم تیراندازی چهارنفره بازگشت سرمایه سریعی دارد؟' : 'Why Does This Game Have Quick ROI?',
    benefits: locale === 'fa' ? [
        { title: 'جذابیت بصری بالا', desc: 'نورپردازی و طراحی فلزی، مگنت بازدیدکننده' },
        { title: 'بازگشت سرمایه سریع', desc: 'ظرفیت چهار نفره، درآمد بالا در واحد زمان' },
        { title: 'فضای بهینه', desc: 'هیجان زیاد در فضای ۳×۳×۳ متر' },
        { title: 'نگهداری آسان', desc: 'بدنه فلزی، هزینه تعمیر و نگهداری پایین' },
        { title: 'تنوع سناریو', desc: 'سه حالت بازی، انگیزه تکرار بازدید' },
        { title: 'مناسب رویدادها', desc: 'ایده‌آل برای گروه‌های شرکتی و جشن‌ها' },
        { title: 'گارانتی و خدمات بلندمدت', desc: '۱۲ ماه گارانتی و ۶۰ ماه خدمات' },
        { title: 'سازگار با هر شهربازی', desc: 'قابل نصب در فضاهای سرپوشیده متنوع' }
    ] : [
        { title: 'High Visual Appeal', desc: 'Lighting and metal design attract visitors' },
        { title: 'Fast ROI', desc: 'Four-player capacity means high throughput' },
        { title: 'Compact Footprint', desc: 'High excitement in 3×3×3 meters' },
        { title: 'Low Maintenance', desc: 'Metal body keeps upkeep costs low' },
        { title: 'Scenario Variety', desc: 'Three modes drive repeat visits' },
        { title: 'Great for Events', desc: 'Ideal for corporate groups and parties' },
        { title: 'Long-Term Warranty', desc: '12-month warranty, 60-month service' },
        { title: 'Fits Any Park', desc: 'Suitable for many indoor layouts' }
    ],

    faqTitle: locale === 'fa' ? 'سوالات متداول' : 'FAQ',
    faqSubtitle: locale === 'fa' ? 'پاسخ به پرسش‌های رایج شما' : 'Answers to Common Questions',
    faqs: locale === 'fa' ? [
        {
            q: 'این دستگاه برای چه سنینی مناسب است؟',
            a: 'گیم تیراندازی چهارنفره فان‌تک برای نوجوانان از ۱۰ سال به بالا و بزرگسالان طراحی شده است. شدت لگد پنوماتیک از طریق پنل کنترل مرکزی قابل تنظیم است، بنابراین می‌توان آن را متناسب با رده سنی و سطح تجربه بازیکنان تنظیم کرد.'
        },
        {
            q: 'آیا سیستم لگد پنوماتیک برای بازیکنان خطرناک است؟',
            a: 'خیر. شدت لگد پنوماتیک کاملاً کنترل‌شده و در محدوده ایمن طراحی شده تا فقط حس واقعی شلیک را منتقل کند، بدون آنکه هیچ آسیبی به دست یا بدن بازیکن وارد شود. تمام قطعات پنوماتیک استاندارد ایمنی دارند و به‌صورت دوره‌ای توسط تیم فنی فان‌تک بازرسی می‌شوند.'
        },
        {
            q: 'تفاوت مدل ۲۲+۲۳ با مدل ۴۵ هدف چیست؟',
            a: 'مدل استاندارد ترکیبی از ۲۲ هدف پنوماتیک متحرک و ۲۳ هدف ثابت است که تنوع خوبی از سناریوهای دقت و سرعت ایجاد می‌کند. مدل حرفه‌ای با ۴۵ هدف تمام‌پنوماتیک، سطح چالش و هیجان بسیار بالاتری دارد و برای مراکز گیمینگ تخصصی و رویدادهای رقابتی توصیه می‌شود.'
        },
        {
            q: 'چقدر فضا برای نصب دستگاه لازم است؟',
            a: 'حداقل فضای مورد نیاز ۳ در ۳ متر با ارتفاع ۳ متر است. این ابعاد فضای کافی برای چهار جایگاه تیراندازی، دو مانیتور نمایش و همچنین ایمنی بازدیدکنندگان اطراف دستگاه را فراهم می‌کند.'
        },
        {
            q: 'زمان بازگشت سرمایه این دستگاه چقدر است؟',
            a: 'با توجه به ظرفیت چهار نفره، جذابیت بصری بالا و امکان بازی مکرر توسط بازدیدکنندگان، اکثر مجموعه‌ها بازگشت سرمایه اولیه را در بازه ۶ تا ۱۰ ماه تجربه می‌کنند. عمر طولانی بدنه فلزی و هزینه نگهداری پایین نیز سودآوری بلندمدت را تضمین می‌کند.'
        },
        {
            q: 'گارانتی و خدمات پس از فروش شامل چه مواردی می‌شود؟',
            a: 'دستگاه با ۱۲ ماه گارانتی طلایی شامل تعمیر و تعویض رایگان قطعات معیوب عرضه می‌شود. علاوه بر آن، ۶۰ ماه خدمات پس از فروش فان‌تک شامل پشتیبانی فنی، تأمین قطعات یدکی و بازدیدهای دوره‌ای را در بر می‌گیرد.'
        },
        {
            q: 'آیا امکان افزودن سناریوی بازی جدید در آینده وجود دارد؟',
            a: 'بله، سیستم نرم‌افزاری دستگاه به‌گونه‌ای طراحی شده که فان‌تک می‌تواند در به‌روزرسانی‌های آینده، سناریوهای بازی جدید را از طریق پشتیبانی فنی به دستگاه اضافه کند تا جذابیت آن برای بازدیدکنندگان همیشگی حفظ شود.'
        },
        {
            q: 'نصب و راه‌اندازی دستگاه چقدر طول می‌کشد؟',
            a: 'تیم فنی فان‌تک نصب فیزیکی، کالیبراسیون سیستم پنوماتیک، تنظیم مانیتورها و آموزش کامل اپراتورها را معمولاً در بازه یک تا دو روز کاری به انجام می‌رساند.'
        },
        {
            q: 'آیا دستگاه نیاز به اپراتور دائمی دارد؟',
            a: 'خیر، دستگاه پس از راه‌اندازی اولیه به‌صورت نیمه‌خودکار عمل می‌کند و یک اپراتور می‌تواند به‌سادگی چندین دستگاه را هم‌زمان نظارت کند. راهنمای صوتی و تصویری روی مانیتورها، بازیکنان را در طول بازی هدایت می‌کند.'
        },
        {
            q: 'توان برق مصرفی دستگاه چقدر است؟',
            a: 'دستگاه با برق تک‌فاز ۲۲۰ ولت کار می‌کند و مصرف انرژی آن در محدوده استاندارد دستگاه‌های مشابه شهربازی است؛ بنابراین نیازی به زیرساخت برقی خاص یا پرهزینه نخواهید داشت.'
        },
        {
            q: 'آیا دستگاه برای فضاهای باز نیز مناسب است؟',
            a: 'گیم تیراندازی چهارنفره فان‌تک اساساً برای فضاهای سرپوشیده طراحی شده تا از قطعات الکترونیکی، مانیتورها و سیستم پنوماتیک در برابر رطوبت و تغییرات آب‌وهوایی محافظت شود. برای نصب در فضای باز، حتماً باید از سایبان یا سازه محافظ مناسب استفاده شود که این مورد را می‌توانید با کارشناسان فنی فان‌تک هماهنگ کنید.'
        },
        {
            q: 'هزینه نگهداری ماهانه دستگاه چقدر است؟',
            a: 'به دلیل بدنه تمام‌فلز و طراحی مقاوم قطعات پنوماتیک، هزینه نگهداری این دستگاه در مقایسه با دستگاه‌های تیراندازی مشابه بسیار پایین است و معمولاً محدود به بازدیدهای دوره‌ای، روان‌کاری اتصالات مکانیکی و بررسی سیستم برق می‌شود که در قالب خدمات ۶۰ ماهه فان‌تک پوشش داده می‌شود.'
        },
        {
            q: 'آیا امکان سفارشی‌سازی رنگ و طرح بدنه دستگاه وجود دارد؟',
            a: 'بله، فان‌تک امکان سفارشی‌سازی رنگ بدنه، طرح گرافیکی رویه دستگاه و حتی رنگ نورپردازی LED را متناسب با هویت بصری و تم شهربازی شما فراهم می‌کند تا دستگاه به‌طور کامل با فضای مجموعه شما هماهنگ باشد.'
        }
    ] : [
        { q: 'What age is this suitable for?', a: 'Designed for ages 10 and up with adjustable recoil intensity.' },
        { q: 'Is the pneumatic recoil dangerous?', a: 'No, the recoil is safely controlled to simulate the sensation without any risk of injury.' },
        { q: 'What is the difference between the two models?', a: 'The standard model has 22 pneumatic and 23 fixed targets; the pro model has 45 fully pneumatic targets.' },
        { q: 'How much space is needed?', a: 'Minimum 3×3×3 meters.' },
        { q: 'What is the ROI period?', a: 'Most venues recover the investment within 6-10 months.' },
        { q: 'What does the warranty cover?', a: '12-month warranty plus 60 months of after-sales service.' }
    ],

    testimonialsTitle: locale === 'fa' ? 'نظرات مشتریان' : 'Customer Reviews',
    testimonialsSubtitle: locale === 'fa' ? 'تجربه موفق مراکز سرگرمی سراسر ایران' : 'Success Stories from Entertainment Centers',
    testimonials: locale === 'fa' ? [
        { name: 'مهندس کریمی', role: 'مدیر شهربازی گالکسی، تهران', content: 'گیم تیراندازی چهارنفره فان‌تک از همان هفته اول نصب، صف‌های طولانی ایجاد کرد. حس واقعی لگد پنوماتیک چیزی است که مشتریان بارها درباره‌اش صحبت می‌کنند و باعث بازگشت مکررشان می‌شود.' },
        { name: 'خانم صادقی', role: 'مالک مرکز گیمینگ نئون، شیراز', content: 'مدل ۴۵ هدف پنوماتیک را برای رویدادهای مسابقه‌ای مجموعه‌مان انتخاب کردیم و بازخورد فوق‌العاده بوده. کیفیت ساخت فلزی و پشتیبانی فنی فان‌تک هم بسیار حرفه‌ای است.' },
        { name: 'آقای طاهری', role: 'سرمایه‌گذار مراکز تفریحی، تبریز', content: 'در کمتر از ۸ ماه هزینه دستگاه برگشت. الان در حال بررسی خرید نسخه دوم برای شعبه جدید هستیم. دو مانیتور نمایش امتیاز واقعاً تجربه رقابتی را جذاب‌تر کرده.' }
    ] : [
        { name: 'Mr. Karimi', role: 'Galaxy Park, Tehran', content: 'Long lines formed from week one thanks to the pneumatic recoil.' },
        { name: 'Ms. Sadeghi', role: 'Neon Gaming Center, Shiraz', content: 'The 45-target pro model was perfect for our competitive events.' },
        { name: 'Mr. Taheri', role: 'Investor, Tabriz', content: 'ROI in under 8 months, already considering a second unit.' }
    ],

    ctaTitle: locale === 'fa' ? 'آماده‌اید هیجان تیراندازی گروهی را وارد شهربازی خود کنید؟' : 'Ready to Bring Group Shooting Thrills to Your Park?',
    ctaDesc: locale === 'fa' ? 'همین حالا با کارشناسان ما تماس بگیرید و کاتالوگ کامل، لیست قیمت و مشاوره رایگان دریافت کنید.' : 'Contact our experts now for catalog, price list and free consultation.',
    ctaButton: locale === 'fa' ? 'تماس با واحد فروش' : 'Contact Sales',
    ctaSecondary: locale === 'fa' ? 'مشاهده کاتالوگ' : 'View Catalog',})

// ============================================================================
// MAIN COMPONENT
// ============================================================================
const ShootingGameFourPlayerPage = ({ locale = 'fa' }) => {
    const { t: tProducts } = useTranslation('products')
    const [showPhoneModal, setShowPhoneModal] = useState(false)
    const [mounted, setMounted] = useState(false)

    const texts = getContent(locale)
    const isRTL = locale === 'fa' || locale === 'ar'
    const galleryImages = [
        {
            src: '/ta1.webp',
            title: locale === 'fa' ? 'نمای کلی دستگاه' : 'Full Device View',
            desc: locale === 'fa' ? 'بدنه تمام‌فلز، جایگاه چهار بازیکن و فرم کلی دستگاه در فضای شهربازی.' : 'All-metal body, four-player stations and the complete arcade footprint.'
        },
        {
            src: '/ta2.webp',
            title: locale === 'fa' ? 'تجربه رقابت گروهی' : 'Group Competition Experience',
            desc: locale === 'fa' ? 'زاویه‌ای مناسب برای نمایش هیجان بازی، مانیتورها و فضای تعامل بازیکنان.' : 'A better angle for the gameplay energy, monitors and player interaction.'
        },
        {
            src: '/ta3.webp',
            title: locale === 'fa' ? 'جزئیات سازه و هدف‌ها' : 'Build and Target Details',
            desc: locale === 'fa' ? 'نمای نزدیک‌تر از طراحی صنعتی، هدف‌ها، نورپردازی و کیفیت ساخت محصول.' : 'A closer look at industrial design, targets, lighting and build quality.'
        }
    ]

    useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) return null

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

            <main className={`shooting-page min-h-screen text-white ${isRTL ? 'rtl' : 'ltr'}`} dir={isRTL ? 'rtl' : 'ltr'}>

                {/* ==================== HERO ==================== */}
                <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
                    <div className="shooting-hero-bg absolute inset-0 pointer-events-none" />

                    <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="inline-flex items-center gap-2 px-5 py-2.5 mb-8 bg-sky-500/10 border border-sky-500/30 rounded-full backdrop-blur-sm"
                        >
                            <motion.span
                                animate={{ rotate: [0, 15, -15, 0] }}
                                transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 1 }}
                            >
                                <Target className="w-4 h-4 text-sky-300" />
                            </motion.span>
                            <span className="text-sm font-semibold text-sky-300">{texts.heroBadgeText}</span>
                        </motion.div>

                        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black mb-6 leading-[1.1] animate-fadeInUp">
                            <span className="text-white">{texts.heroTitle}</span>
                            <br />
                            <span className="bg-gradient-to-l from-sky-400 via-blue-500 to-cyan-500 bg-clip-text text-transparent">
                                {texts.heroTitleHighlight}
                            </span>
                        </h1>

                        <p className="text-xl sm:text-2xl text-gray-300 mb-4 max-w-3xl mx-auto animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
                            {texts.heroSubtitle}
                        </p>
                        <p className="text-lg text-sky-400/90 mb-12 animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
                            {texts.heroDescription}
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
                            <Link
                                href={`/${locale}/catalogue`}
                                className="group flex items-center gap-3 px-8 py-4 bg-gradient-to-l from-sky-500 to-blue-600 text-white font-bold text-lg rounded-full shadow-xl shadow-sky-500/25 hover:shadow-sky-500/40 transition-all duration-300 hover:-translate-y-1"
                            >
                                <span>{texts.ctaCatalog}</span>
                                <ArrowRight className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                            </Link>
                            <button
                                onClick={() => setShowPhoneModal(true)}
                                className="flex items-center gap-3 px-8 py-4 bg-white/5 backdrop-blur-md border border-white/20 text-white font-bold text-lg rounded-full hover:bg-white/10 hover:border-sky-500/40 transition-all duration-300"
                            >
                                <Phone className="w-5 h-5" />
                                <span>{texts.ctaConsult}</span>
                            </button>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto animate-fadeInUp" style={{ animationDelay: '0.5s' }}>
                            {texts.stats.map((stat, index) => (
                                <motion.div
                                    key={index}
                                    whileHover={{ y: -4 }}
                                    className="group relative p-6 bg-white/[0.03] backdrop-blur-sm border border-white/10 rounded-2xl hover:border-sky-500/40 transition-all duration-300"
                                >
                                    <motion.div
                                        animate={{ scale: [1, 1.15, 1] }}
                                        transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                                    >
                                        <stat.icon className="w-6 h-6 text-sky-400 mx-auto mb-3" />
                                    </motion.div>
                                    <div className="text-3xl font-black text-white mb-1">{stat.number}</div>
                                    <div className="text-sm text-gray-400">{stat.label}</div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ==================== ABOUT ==================== */}
                <section className="shooting-about py-24 md:py-32">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
                            <AnimatedSection>
                                <div className="shooting-about-copy">
                                    <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-sky-400/[0.07] px-4 py-2 text-sky-300">
                                        <Target className="w-4 h-4" />
                                        <span className="text-sm font-semibold">{locale === 'fa' ? 'معرفی محصول' : 'Product Introduction'}</span>
                                    </div>
                                    <h2 className="mt-6 text-4xl font-black leading-tight text-white md:text-5xl">
                                        {texts.aboutTitle}
                                    </h2>
                                    <p className="mt-5 max-w-2xl text-lg font-medium leading-8 text-sky-200 md:text-xl">
                                        {texts.aboutSubtitle}
                                    </p>

                                    <div className="mt-10 grid gap-4">
                                        {texts.aboutParagraphs.map((para, index) => (
                                            <AnimatedSection key={para.title} delay={120 + index * 90}>
                                                <article className="shooting-about-point">
                                                    <span className="shooting-about-point-index">{String(index + 1).padStart(2, '0')}</span>
                                                    <div>
                                                        <h3 className="text-lg font-bold text-white">{para.title}</h3>
                                                        <p className="mt-2 leading-7 text-slate-400">{para.content}</p>
                                                    </div>
                                                </article>
                                            </AnimatedSection>
                                        ))}
                                    </div>
                                </div>
                            </AnimatedSection>

                            <AnimatedSection delay={100} className="shooting-about-visual-wrap">
                                <div className="shooting-about-visual">
                                    <div className="shooting-about-frame shooting-about-main">
                                        <div className="relative h-full min-h-[420px] overflow-hidden">
                                            <Image
                                                src="/ta1.webp"
                                                alt="گیم تیراندازی چهارنفره فان‌تک - دستگاه تیراندازی گروهی شهربازی"
                                                fill
                                                sizes="(min-width: 1024px) 31vw, calc(100vw - 3rem)"
                                                className="object-cover"
                                                priority
                                            />
                                        </div>
                                        <div className="shooting-about-caption">
                                            <div className="flex items-center gap-3">
                                                <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-sky-300/25 bg-sky-400/15 text-sky-200">
                                                    <Users className="h-5 w-5" />
                                                </span>
                                                <div>
                                                    <p className="font-bold text-white">{locale === 'fa' ? 'تا ۴ بازیکن هم‌زمان' : 'Up to 4 Players'}</p>
                                                    <p className="mt-1 text-sm text-slate-300">{locale === 'fa' ? 'رقابت گروهی با نمایش زندهٔ امتیاز' : 'Live scoring for group competition'}</p>
                                                </div>
                                            </div>
                                            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-5 text-sm">
                                                <div className="flex items-center gap-2 text-slate-200"><Zap className="h-4 w-4 text-sky-300" />{locale === 'fa' ? 'لگد پنوماتیک' : 'Pneumatic recoil'}</div>
                                                <div className="flex items-center gap-2 text-slate-200"><Monitor className="h-4 w-4 text-sky-300" />{locale === 'fa' ? '۲ نمایشگر' : '2 displays'}</div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="shooting-about-secondary">
                                        <figure className="shooting-about-detail">
                                            <Image
                                                src="/ta2.webp"
                                                alt={locale === 'fa' ? 'نمای رقابت گروهی در گیم تیراندازی چهارنفره فان‌تک' : 'Group competition view of the FunTec shooting game'}
                                                fill
                                                sizes="(min-width: 1024px) 16vw, 50vw"
                                                className="object-cover"
                                            />
                                            <figcaption><Monitor className="h-4 w-4" /><span>{locale === 'fa' ? 'نمایش زنده امتیاز' : 'Live scoring'}</span></figcaption>
                                        </figure>
                                        <figure className="shooting-about-detail">
                                            <Image
                                                src="/ta3.webp"
                                                alt={locale === 'fa' ? 'جزئیات اهداف و سازه گیم تیراندازی چهارنفره فان‌تک' : 'Targets and build details of the FunTec shooting game'}
                                                fill
                                                sizes="(min-width: 1024px) 16vw, 50vw"
                                                className="object-cover"
                                            />
                                            <figcaption><Zap className="h-4 w-4" /><span>{locale === 'fa' ? 'هدف‌ها و بازخورد پنوماتیک' : 'Pneumatic targets'}</span></figcaption>
                                        </figure>
                                    </div>
                                </div>
                            </AnimatedSection>
                        </div>
                    </div>
                </section>

                {/* ==================== PRODUCT GALLERY ==================== */}
                <section className="py-20 md:py-28 bg-[#050505] relative overflow-hidden">
                  

                    <div className="max-w-7xl mx-auto px-6 relative z-10">
                        <AnimatedSection className="text-center mb-14">
                            <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 bg-sky-500/10 border border-sky-500/20 rounded-full">
                                <Monitor className="w-4 h-4 text-sky-400" />
                                <span className="text-sm font-medium text-sky-400">{locale === 'fa' ? 'نمای واقعی محصول' : 'Real Product Views'}</span>
                            </div>
                            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
                                {locale === 'fa' ? 'سه زاویه از دستگاه تیراندازی چهارنفره' : 'Three Angles of the Four-Player Shooting Game'}
                            </h2>
                            <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
                                {locale === 'fa'
                                    ? 'برای تصمیم خرید، دیدن خود دستگاه مهم‌تر از هر متن تبلیغاتی است؛ این بخش هر سه تصویر محصول را کنار هم نشان می‌دهد تا فرم، ابعاد، نمایشگرها و جزئیات ساخت بهتر دیده شوند.'
                                    : 'For purchase decisions, seeing the actual unit matters most; this section shows all three product photos side by side.'}
                            </p>
                        </AnimatedSection>

                        <div className="grid lg:grid-cols-[1.25fr_0.75fr] gap-6 items-stretch">
                            <AnimatedSection>
                                <div className="relative min-h-[360px] md:min-h-[560px] rounded-[2rem] overflow-hidden border border-sky-500/20 bg-white/[0.03] shadow-2xl shadow-sky-950/30">
                                    <Image
                                        src={galleryImages[0].src}
                                        alt={galleryImages[0].title}
                                        fill
                                        className="object-cover"
                                        sizes="(min-width: 1024px) 58vw, 100vw"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/15 to-transparent" />
                                    <div className="absolute bottom-0 right-0 left-0 p-6 md:p-8">
                                        <div className="inline-flex items-center gap-2 px-4 py-2 mb-4 rounded-full bg-black/45 border border-white/15 backdrop-blur-md text-sky-200 text-sm font-bold">
                                            <Target className="w-4 h-4" />
                                            {locale === 'fa' ? 'تصویر اصلی' : 'Main View'}
                                        </div>
                                        <h3 className="text-2xl md:text-3xl font-black text-white mb-2">{galleryImages[0].title}</h3>
                                        <p className="text-gray-200 max-w-2xl leading-relaxed">{galleryImages[0].desc}</p>
                                    </div>
                                </div>
                            </AnimatedSection>

                            <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-6">
                                {galleryImages.slice(1).map((image, index) => (
                                    <AnimatedSection key={image.src} delay={(index + 1) * 120}>
                                        <div className="group relative min-h-[260px] rounded-[1.75rem] overflow-hidden border border-white/10 bg-white/[0.03] hover:border-sky-500/40 transition-all duration-500">
                                            <Image
                                                src={image.src}
                                                alt={image.title}
                                                fill
                                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                                                sizes="(min-width: 1024px) 34vw, 100vw"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                                            <div className="absolute bottom-0 right-0 left-0 p-6">
                                                <h3 className="text-xl font-black text-white mb-2">{image.title}</h3>
                                                <p className="text-sm text-gray-300 leading-relaxed">{image.desc}</p>
                                            </div>
                                        </div>
                                    </AnimatedSection>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* ==================== SIZE VARIANTS ==================== */}
                <section className="shooting-features py-24 md:py-32 relative overflow-hidden">
                    <div className="max-w-7xl mx-auto px-6 relative z-10">
                        <AnimatedSection className="text-center mb-16">
                            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">{texts.sizeVariantsTitle}</h2>
                            <p className="text-xl text-gray-400">{texts.sizeVariantsSubtitle}</p>
                        </AnimatedSection>

                        <div className="grid md:grid-cols-2 gap-8">
                            {texts.sizeVariants.map((variant, index) => (
                                <AnimatedSection key={index} delay={index * 150}>
                                    <div className="group h-full p-10 bg-gradient-to-br from-white/[0.04] to-transparent border border-white/10 rounded-3xl hover:border-sky-500/40 transition-all duration-500">
                                        <motion.div
                                            whileHover={{ rotate: 8, scale: 1.1 }}
                                            className="w-16 h-16 mb-6 bg-gradient-to-br from-sky-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-sky-500/25"
                                        >
                                            <variant.icon className="w-8 h-8 text-white" />
                                        </motion.div>
                                        <h3 className="text-2xl font-bold text-white mb-1">{variant.title}</h3>
                                        <p className="text-sky-400 font-medium mb-4">{variant.subtitle}</p>
                                        <p className="text-gray-400 leading-relaxed text-[15px]">{variant.desc}</p>
                                    </div>
                                </AnimatedSection>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ==================== GAME SCENARIOS ==================== */}
                <section className="py-24 md:py-32 bg-gradient-to-b from-black via-[#0a0a0a] to-black">
                    <div className="max-w-7xl mx-auto px-6">
                        <AnimatedSection className="text-center mb-16">
                            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">{texts.gameScenariosTitle}</h2>
                            <p className="text-xl text-gray-400">{texts.gameScenariosSubtitle}</p>
                        </AnimatedSection>

                        <div className="grid md:grid-cols-3 gap-6">
                            {texts.gameScenarios.map((scenario, index) => (
                                <AnimatedSection key={index} delay={index * 120}>
                                    <div className="group h-full p-8 bg-white/[0.02] border border-white/10 rounded-3xl hover:border-sky-500/40 hover:-translate-y-2 transition-all duration-500">
                                        <motion.div
                                            animate={{ y: [0, -6, 0] }}
                                            transition={{ duration: 3, repeat: Infinity, delay: index * 0.4 }}
                                            className="w-14 h-14 mb-6 bg-gradient-to-br from-sky-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg shadow-sky-500/25"
                                        >
                                            <scenario.icon className="w-7 h-7 text-white" />
                                        </motion.div>
                                        <h3 className="text-xl font-bold text-white mb-4">{scenario.title}</h3>
                                        <p className="text-gray-400 leading-relaxed text-[15px]">{scenario.desc}</p>
                                    </div>
                                </AnimatedSection>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ==================== IDEAL VENUES ==================== */}
                <section className="py-24 md:py-32 bg-black relative overflow-hidden">
                    <div className="max-w-7xl mx-auto px-6 relative z-10">
                        <AnimatedSection className="text-center mb-16">
                            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">{texts.idealVenuesTitle}</h2>
                            <p className="text-xl text-gray-400">{texts.idealVenuesSubtitle}</p>
                        </AnimatedSection>

                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {texts.idealVenues.map((venue, index) => (
                                <AnimatedSection key={index} delay={index * 90}>
                                    <div className="group h-full p-7 bg-white/[0.02] border border-white/10 rounded-2xl hover:border-sky-500/40 transition-all duration-300">
                                        <motion.div
                                            whileHover={{ scale: 1.2 }}
                                            className="w-11 h-11 mb-5 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center"
                                        >
                                            <MapPin className="w-5 h-5 text-white" />
                                        </motion.div>
                                        <h3 className="text-lg font-bold text-white mb-2">{venue.title}</h3>
                                        <p className="text-sm text-gray-400 leading-relaxed">{venue.desc}</p>
                                    </div>
                                </AnimatedSection>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ==================== FEATURES ==================== */}
                <section className="py-24 md:py-32 bg-black relative overflow-hidden">
                    <div className="max-w-7xl mx-auto px-6 relative z-10">
                        <AnimatedSection className="text-center mb-14">
                            <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 bg-sky-500/10 border border-sky-500/20 rounded-full">
                                <Zap className="w-4 h-4 text-sky-400" />
                                <span className="text-sm font-medium text-sky-400">{locale === 'fa' ? 'ویژگی‌ها' : 'Features'}</span>
                            </div>
                            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">{texts.featuresTitle}</h2>
                            <p className="text-xl text-gray-400 max-w-2xl mx-auto">{texts.featuresSubtitle}</p>
                        </AnimatedSection>

                        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                            {texts.features.map((feature, index) => (
                                <AnimatedSection
                                    key={index}
                                    delay={index * 100}
                                    className="h-full"
                                >
                                    <article className="shooting-feature-card group h-full p-7 md:p-8">
                                        <div className="shooting-feature-icon">
                                            <feature.icon className="w-7 h-7 text-white" />
                                        </div>
                                        <h3 className="text-xl font-bold text-white mb-4 group-hover:text-sky-300 transition-colors">
                                            {feature.title}
                                        </h3>
                                        <p className="text-slate-400 leading-7 mb-6 text-[15px]">
                                            {feature.description}
                                        </p>
                                        <div className="mt-auto flex flex-wrap gap-2 border-t border-white/[0.08] pt-5">
                                            {feature.details.map((detail, i) => (
                                                <span key={i} className="rounded-full border border-white/[0.09] bg-white/[0.035] px-3 py-1.5 text-xs text-slate-300">
                                                    {detail}
                                                </span>
                                            ))}
                                        </div>
                                    </article>
                                </AnimatedSection>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ==================== SPECS ==================== */}
                <section className="py-24 md:py-32 bg-gradient-to-b from-black via-[#0a0a0a] to-black">
                    <div className="max-w-7xl mx-auto px-6">
                        <AnimatedSection className="text-center mb-16">
                            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">{texts.specsTitle}</h2>
                            <p className="text-xl text-gray-400">{texts.specsSubtitle}</p>
                        </AnimatedSection>

                        <AnimatedSection>
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                                {texts.specs.map((spec, index) => (
                                    <div
                                        key={index}
                                        className="group p-5 bg-white/[0.02] border border-white/10 rounded-2xl hover:border-sky-500/40 hover:bg-white/[0.04] transition-all duration-300 text-center"
                                    >
                                        <spec.icon className="w-7 h-7 mx-auto mb-3 text-sky-400" />
                                        <div className="text-xs text-gray-500 mb-1.5">{spec.label}</div>
                                        <div className="text-base font-bold text-sky-400">{spec.value}</div>
                                    </div>
                                ))}
                            </div>
                        </AnimatedSection>
                    </div>
                </section>

                {/* ==================== HOW IT WORKS ==================== */}
                <section className="py-24 md:py-32 bg-black">
                    <div className="max-w-5xl mx-auto px-6">
                        <AnimatedSection className="text-center mb-16">
                            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">{texts.howItWorksTitle}</h2>
                            <p className="text-xl text-gray-400">{texts.howItWorksSubtitle}</p>
                        </AnimatedSection>

                        <AnimatedSection>
                            <div className="relative">
                                <div className="hidden lg:block absolute top-1/4 left-12 right-12 h-0.5 bg-gradient-to-l from-transparent via-sky-500/80 to-transparent -translate-y-1/2" />

                                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                                    {texts.howItWorks.map((step, index) => (
                                        <div key={index} className="relative text-center">
                                            <div className="relative inline-block mb-6">
                                                <div className="w-20 h-20 bg-gradient-to-br from-sky-500 to-blue-600 rounded-full flex items-center justify-center shadow-xl shadow-sky-500/30 mx-auto">
                                                    <span className="text-3xl font-black text-white">{step.step}</span>
                                                </div>
                                            </div>
                                            <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                                            <p className="text-sm text-gray-400">{step.desc}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </AnimatedSection>
                    </div>
                </section>

                {/* ==================== BENEFITS ==================== */}
                <section className="py-24 md:py-32 bg-gradient-to-b from-black via-[#0a0a0a] to-black">
                    <div className="max-w-7xl mx-auto px-6">
                        <AnimatedSection className="text-center mb-16">
                            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">{texts.benefitsTitle}</h2>
                            <p className="text-xl text-gray-400">{texts.benefitsSubtitle}</p>
                        </AnimatedSection>

                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                            {texts.benefits.map((benefit, index) => (
                                <AnimatedSection key={index} delay={index * 75}>
                                    <div className="group p-6 bg-white/[0.02] border border-white/10 rounded-2xl hover:border-sky-500/40 transition-all duration-300">
                                        <div className="flex items-start gap-4">
                                            <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center">
                                                <Check className="w-5 h-5 text-white" />
                                            </div>
                                            <div>
                                                <h3 className="text-base font-bold text-white mb-1 group-hover:text-sky-300 transition-colors">
                                                    {benefit.title}
                                                </h3>
                                                <p className="text-sm text-gray-400 leading-relaxed">
                                                    {benefit.desc}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </AnimatedSection>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ==================== TESTIMONIALS ==================== */}
                <section className="py-24 md:py-32 bg-black">
                    <div className="max-w-7xl mx-auto px-6">
                        <AnimatedSection className="text-center mb-16">
                            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">{texts.testimonialsTitle}</h2>
                            <p className="text-xl text-gray-400">{texts.testimonialsSubtitle}</p>
                        </AnimatedSection>

                        <div className="grid md:grid-cols-3 gap-6">
                            {texts.testimonials.map((testimonial, index) => (
                                <AnimatedSection key={index} delay={index * 150}>
                                    <div className="relative h-full p-8 bg-gradient-to-br from-white/[0.04] to-transparent border border-white/10 rounded-3xl">
                                        <div className="absolute top-6 left-6 text-6xl text-sky-500/20 font-serif leading-none">"</div>
                                        <div className="flex gap-1 mb-4">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} className="w-5 h-5 text-sky-400 fill-sky-400" />
                                            ))}
                                        </div>
                                        <p className="text-gray-300 leading-relaxed mb-6 relative z-10">
                                            {testimonial.content}
                                        </p>
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 bg-gradient-to-br from-sky-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                                                {testimonial.name.charAt(0)}
                                            </div>
                                            <div>
                                                <div className="text-white font-bold">{testimonial.name}</div>
                                                <div className="text-gray-500 text-sm">{testimonial.role}</div>
                                            </div>
                                        </div>
                                    </div>
                                </AnimatedSection>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ==================== FAQ ==================== */}
                <section className="py-24 md:py-32 bg-gradient-to-b from-black via-[#06111a] to-black relative overflow-hidden" itemScope itemType="https://schema.org/FAQPage">
                    <div className="max-w-6xl mx-auto px-6 relative z-10">
                        <AnimatedSection className="text-center mb-16">
                            <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 bg-sky-500/10 border border-sky-500/20 rounded-full">
                                <Headphones className="w-4 h-4 text-sky-400" />
                                <span className="text-sm font-medium text-sky-400">{locale === 'fa' ? 'پشتیبانی خرید' : 'Buying Support'}</span>
                            </div>
                            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">{texts.faqTitle}</h2>
                            <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">{texts.faqSubtitle}</p>
                        </AnimatedSection>

                        <div className="grid md:grid-cols-2 gap-5">
                            {texts.faqs.map((faq, index) => (
                                <AnimatedSection key={index} delay={index * 50}>
                                    <div
                                        className="group h-full p-6 bg-white/[0.035] border border-white/10 rounded-3xl hover:border-sky-500/35 hover:bg-white/[0.055] transition-all duration-300"
                                        itemScope
                                        itemProp="mainEntity"
                                        itemType="https://schema.org/Question"
                                    >
                                        <div className="flex items-start gap-4 mb-4">
                                            <div className="flex-shrink-0 w-10 h-10 rounded-2xl bg-sky-500/15 border border-sky-400/20 flex items-center justify-center">
                                                <CheckCircle className="w-5 h-5 text-sky-300" />
                                            </div>
                                            <h3 className="text-lg font-bold text-white leading-8 group-hover:text-sky-200 transition-colors" itemProp="name">
                                                {faq.q}
                                            </h3>
                                        </div>
                                        <div
                                            itemScope
                                            itemProp="acceptedAnswer"
                                            itemType="https://schema.org/Answer"
                                        >
                                            <div className="text-gray-400 leading-8 pr-14" itemProp="text">
                                                {faq.a}
                                            </div>
                                        </div>
                                    </div>
                                </AnimatedSection>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ==================== FINAL CTA ==================== */}
                <section className="py-24">
                    <div className="max-w-5xl mx-auto px-6">
                        <motion.div
                            initial={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="relative rounded-[2.5rem] overflow-hidden text-white shadow-2xl"
                        >
                            <div className="absolute inset-0">
                                <Image
                                    src="/ta2.webp"
                                    alt="مشاوره رایگان خرید گیم تیراندازی چهارنفره فان‌تک"
                                    fill
                                    className="object-cover opacity-20"
                                    sizes="100vw"
                                />
                                <div className="absolute inset-0 bg-gradient-to-br from-sky-600/95 via-blue-700/90 to-black" />
                            </div>

                            <div className="relative p-10 sm:p-16 text-center">
                                <motion.div
                                    animate={{ rotate: [0, 10, -10, 0] }}
                                    transition={{ duration: 3, repeat: Infinity }}
                                    className="w-20 h-20 mx-auto mb-8 rounded-3xl bg-white/20 backdrop-blur flex items-center justify-center"
                                >
                                    <Trophy className="w-10 h-10 text-white" />
                                </motion.div>

                                <h2 className="text-3xl sm:text-5xl font-black mb-6 leading-tight">
                                    {texts.ctaTitle}
                                </h2>

                                <p className="text-lg text-white/80 mb-10 max-w-2xl mx-auto">
                                    {texts.ctaDesc}
                                </p>

                                <div className="flex flex-wrap justify-center gap-3 mb-10">
                                    {['مشاوره فنی رایگان', 'کاتالوگ محصولات', 'گارانتی ۱۲ ماهه', 'نصب در محل'].map((text, i) => (
                                        <div key={i} className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-sm">
                                            <CheckCircle className="w-4 h-4 text-sky-300" />
                                            <span>{text}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                    <button
                                        onClick={() => setShowPhoneModal(true)}
                                        className="group inline-flex items-center justify-center gap-3 px-10 py-5 bg-white text-sky-700 rounded-2xl font-black text-xl shadow-2xl hover:bg-sky-50 transition-all hover:-translate-y-1"
                                    >
                                        <Phone className="w-6 h-6" />
                                        {texts.ctaButton}
                                    </button>
                                    <Link
                                        href={`/${locale}/catalogue`}
                                        className="inline-flex items-center justify-center gap-3 px-10 py-5 bg-blue-600 hover:bg-blue-500 rounded-2xl font-bold text-xl transition-all hover:-translate-y-1 text-white shadow-xl"
                                    >
                                        <Package className="w-6 h-6" />
                                        {texts.ctaSecondary}
                                    </Link>
                                </div>
                            </div>
                        </motion.div>

                    </div>
                </section>

                <AnimatePresence>
                    {showPhoneModal && (
                        <PhoneModal
                            onClose={() => setShowPhoneModal(false)}
                            locale={locale}
                            themeColor="#0ea5e9"
                        />
                    )}
                </AnimatePresence>
            </main>

            <style jsx global>{`
                @keyframes fadeInUp {
                    from { opacity: 0; transform: translateY(30px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fadeInUp {
                    opacity: 1;
                    transform: none;
                    animation: none;
                }

                /* ---- Atmospheric base: deep tactical-blue void ---- */
                .shooting-page {
                    position: relative;
                    isolation: isolate;
                    background:
                        radial-gradient(900px 560px at 16% 0%, rgba(14,165,233,0.07), transparent 64%),
                        radial-gradient(850px 620px at 100% 28%, rgba(59,130,246,0.05), transparent 66%),
                        linear-gradient(180deg, #020509 0%, #03070d 48%, #010304 100%);
                }
                /* Keep section transitions quiet so the content remains the visual anchor. */
                .shooting-page > section {
                    position: relative;
                    z-index: 1;
                    background:
                        linear-gradient(180deg, rgba(4,8,15,0.78) 0%, rgba(2,5,10,0.9) 100%) !important;
                }
                .shooting-page > section:nth-of-type(2n) {
                    background:
                        linear-gradient(180deg, rgba(2,5,10,0.9) 0%, rgba(3,7,13,0.82) 100%) !important;
                }
                .shooting-page > section:first-child {
                    background: transparent !important;
                }
                .shooting-page > section > * {
                    position: relative;
                    z-index: 1;
                }
                /* Fine technical grid running through every section */
                .shooting-page > section::before {
                    content: "";
                    position: absolute;
                    inset: 0;
                    pointer-events: none;
                    z-index: 0;
                    background-image:
                        linear-gradient(rgba(14,165,233,0.05) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(148,163,184,0.035) 1px, transparent 1px);
                    background-size: 96px 96px, 96px 96px;
                    opacity: 0.22;
                    -webkit-mask-image: linear-gradient(180deg, transparent, #000 18%, #000 82%, transparent);
                    mask-image: linear-gradient(180deg, transparent, #000 18%, #000 82%, transparent);
                }

                /* ---- Hero: radar / targeting motif ---- */
                .shooting-page .shooting-hero-bg {
                    position: absolute;
                    inset: 0;
                    z-index: 0;
                    background:
                        radial-gradient(68% 62% at 50% 42%, rgba(14,165,233,0.09), transparent 66%),
                        radial-gradient(72% 70% at 82% 12%, rgba(59,130,246,0.06), transparent 64%),
                        linear-gradient(180deg, #02060c 0%, #03101a 48%, #02050a 100%);
                }
                .shooting-hero-bg::before {
                    content: "";
                    position: absolute;
                    inset: 0;
                    background: repeating-radial-gradient(circle at 50% 42%, transparent 0 68px, rgba(14,165,233,0.07) 68px 69px, transparent 69px 136px);
                    -webkit-mask-image: radial-gradient(closest-side at 50% 42%, #000 0%, transparent 80%);
                    mask-image: radial-gradient(closest-side at 50% 42%, #000 0%, transparent 80%);
                    opacity: 0.22;
                    animation: radarPulse 6s ease-in-out infinite;
                }
                .shooting-hero-bg::after {
                    content: "";
                    position: absolute;
                    inset: 0;
                    background:
                        linear-gradient(90deg, transparent calc(50% - 0.5px), rgba(14,165,233,0.08) 50%, transparent calc(50% + 0.5px)),
                        linear-gradient(0deg, transparent calc(50% - 0.5px), rgba(14,165,233,0.06) 50%, transparent calc(50% + 0.5px));
                    -webkit-mask-image: radial-gradient(58% 58% at 50% 42%, #000 0%, transparent 76%);
                    mask-image: radial-gradient(58% 58% at 50% 42%, #000 0%, transparent 76%);
                    opacity: 0.2;
                }
                @keyframes radarPulse {
                    0%, 100% { opacity: 0.16; }
                    50% { opacity: 0.28; }
                }

                .shooting-about {
                    background: linear-gradient(180deg, rgba(4,10,17,0.96), rgba(2,6,11,0.98)) !important;
                }

                .shooting-about-visual {
                    display: grid;
                    grid-template-columns: minmax(0, 1.15fr) minmax(170px, 0.75fr);
                    gap: 0.85rem;
                    align-items: stretch;
                }

                .shooting-about-visual-wrap {
                    position: sticky;
                    top: 6rem;
                    align-self: start;
                }

                .shooting-about-frame {
                    position: relative;
                    overflow: hidden;
                    border: 1px solid rgba(56,189,248,0.2);
                    border-radius: 1.5rem;
                    background: #050a10;
                    box-shadow: 0 24px 70px rgba(0,0,0,0.32);
                }

                .shooting-about-main {
                    min-height: 620px;
                }

                .shooting-about-main > div:first-child {
                    height: 100%;
                }

                .shooting-about-frame::after {
                    content: "";
                    position: absolute;
                    inset: 0;
                    pointer-events: none;
                    background: linear-gradient(180deg, transparent 48%, rgba(1,5,9,0.86) 100%);
                }

                .shooting-about-caption {
                    position: absolute;
                    right: 1.25rem;
                    bottom: 1.25rem;
                    left: 1.25rem;
                    z-index: 1;
                    padding: 1.15rem;
                    border: 1px solid rgba(125,211,252,0.18);
                    border-radius: 0.9rem;
                    background: rgba(3,9,16,0.78);
                    backdrop-filter: blur(14px);
                }

                .shooting-about-secondary {
                    display: grid;
                    grid-template-rows: repeat(2, minmax(0, 1fr));
                    gap: 0.85rem;
                    min-height: 0;
                }

                .shooting-about-detail {
                    position: relative;
                    min-height: 0;
                    overflow: hidden;
                    border: 1px solid rgba(148,163,184,0.18);
                    border-radius: 1rem;
                    background: #050a10;
                }

                .shooting-about-detail::after {
                    content: "";
                    position: absolute;
                    inset: 0;
                    pointer-events: none;
                    background: linear-gradient(180deg, transparent 42%, rgba(1,5,9,0.9) 100%);
                }

                .shooting-about-detail figcaption {
                    position: absolute;
                    right: 0.85rem;
                    bottom: 0.8rem;
                    left: 0.85rem;
                    z-index: 1;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    color: #d9f5ff;
                    font-size: 0.76rem;
                    font-weight: 700;
                    line-height: 1.4;
                }

                .shooting-about-detail figcaption svg {
                    flex: 0 0 auto;
                    color: #7dd3fc;
                }

                .shooting-about-point {
                    display: grid;
                    grid-template-columns: auto 1fr;
                    gap: 0.9rem;
                    align-items: start;
                    padding: 1rem 1.1rem;
                    border: 1px solid rgba(148,163,184,0.12);
                    border-radius: 0.9rem;
                    background: rgba(255,255,255,0.025);
                    transition: border-color 180ms ease, background 180ms ease, transform 180ms ease;
                }

                .shooting-about-point:hover {
                    border-color: rgba(56,189,248,0.28);
                    background: rgba(56,189,248,0.05);
                    transform: translateY(-2px);
                }

                .shooting-about-point-index {
                    display: inline-flex;
                    width: 2rem;
                    height: 2rem;
                    align-items: center;
                    justify-content: center;
                    border-radius: 0.55rem;
                    background: rgba(14,165,233,0.12);
                    color: #7dd3fc;
                    font-size: 0.75rem;
                    font-weight: 800;
                }

                .shooting-feature-card {
                    display: flex;
                    flex-direction: column;
                    border: 1px solid rgba(148,163,184,0.14);
                    border-radius: 1rem;
                    background: linear-gradient(145deg, rgba(12,20,30,0.92), rgba(4,9,15,0.94));
                    transition: border-color 180ms ease, transform 180ms ease, background 180ms ease;
                }

                .shooting-feature-card:hover {
                    border-color: rgba(56,189,248,0.3);
                    background: linear-gradient(145deg, rgba(14,28,42,0.96), rgba(4,10,17,0.96));
                    transform: translateY(-3px);
                }

                .shooting-feature-icon {
                    display: flex;
                    width: 3.25rem;
                    height: 3.25rem;
                    align-items: center;
                    justify-content: center;
                    margin-bottom: 1.35rem;
                    border: 1px solid rgba(56,189,248,0.25);
                    border-radius: 0.8rem;
                    background: rgba(14,165,233,0.13);
                    box-shadow: 0 8px 24px rgba(14,165,233,0.1);
                }

                @media (max-width: 1023px) {
                    .shooting-about-visual-wrap {
                        position: static;
                    }
                }

                @media (max-width: 767px) {
                    .shooting-about-caption {
                        right: 0.75rem;
                        bottom: 0.75rem;
                        left: 0.75rem;
                    }

                    .shooting-about-visual {
                        position: static;
                        grid-template-columns: minmax(0, 1fr);
                    }

                    .shooting-about-main {
                        min-height: 450px;
                    }

                    .shooting-about-secondary {
                        grid-template-columns: repeat(2, minmax(0, 1fr));
                        grid-template-rows: none;
                    }

                    .shooting-about-detail {
                        min-height: 180px;
                    }
                }

                .rtl { direction: rtl; }
                .ltr { direction: ltr; }
                html { scroll-behavior: smooth; }
                ::-webkit-scrollbar { width: 8px; }
                ::-webkit-scrollbar-track { background: #0a0a0a; }
                ::-webkit-scrollbar-thumb { background: linear-gradient(to bottom, #0ea5e9, #3b82f6); border-radius: 4px; }
                ::selection { background: rgba(14, 165, 233, 0.3); color: white; }
                @media (prefers-reduced-motion: reduce) {
                    .shooting-hero-bg::before { animation: none; }
                }
            `}</style>
        </>
    )
}

export default ShootingGameFourPlayerPage
