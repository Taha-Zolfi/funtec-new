"use client"

import { useEffect, useRef, useState, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Phone, X, ChevronDown, Shield, Zap, Users, Award, Check, Star, ArrowRight, Flame, Target, Clock, Wrench, Headphones, Play, CheckCircle, Package } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import PhoneModal from '@/app/components/PhoneModal/PhoneModal'

// ============================================================================
// SEO SCHEMA DATA
// ============================================================================
const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "گیم آتش نشان فان‌تک",
    "alternateName": "Firefighting Game FunTec",
    "description": "گیم آتش نشان فان‌تک یک سیستم بازی تعاملی و آموزشی برای کودکان و نوجوانان است که تجربه واقعی اطفاء حریق را در محیطی ایمن شبیه‌سازی می‌کند.",
    "image": "https://funtec.ir/atashneshan.png",
    "brand": { "@type": "Brand", "name": "فان‌تک" },
    "manufacturer": { "@type": "Organization", "name": "فان‌تک", "url": "https://funtec.ir" },
    "category": "تجهیزات شهربازی",
    "offers": {
        "@type": "Offer",
        "availability": "https://schema.org/InStock",
        "priceCurrency": "IRR",
        "seller": { "@type": "Organization", "name": "فان‌تک" }
    },
    "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.9", "reviewCount": "127" }
}

const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "گیم آتش نشان برای چه سنینی مناسب است؟",
            "acceptedAnswer": { "@type": "Answer", "text": "گیم آتش نشان فان‌تک برای کودکان و نوجوانان 3 تا 15 سال طراحی شده است." }
        },
        {
            "@type": "Question",
            "name": "آیا گیم آتش نشان ایمن است؟",
            "acceptedAnswer": { "@type": "Answer", "text": "بله، از افکت‌های نوری و دیجیتال استفاده می‌شود و هیچ خطر واقعی وجود ندارد." }
        },
        {
            "@type": "Question",
            "name": "فضای مورد نیاز برای نصب چقدر است؟",
            "acceptedAnswer": { "@type": "Answer", "text": "حداقل فضای مورد نیاز 3 در 2 متر است." }
        },
        {
            "@type": "Question",
            "name": "گارانتی و خدمات پس از فروش چگونه است؟",
            "acceptedAnswer": { "@type": "Answer", "text": "12 ماه گارانتی طلایی و 10 سال خدمات پس از فروش." }
        }
    ]
}


// ============================================================================
// ANIMATED SECTION WRAPPER
// ============================================================================
const AnimatedSection = ({ children, className = "", delay = 0 }) => {
    const ref = useRef(null)
    const [isVisible, setIsVisible] = useState(true)

    return (
        <div
            ref={ref}
            className={`transform transition-all duration-700 ease-out ${className}`}
            style={{
                opacity: 1,
                transform: 'translateY(0)',
                transitionDelay: `${delay}ms`
            }}
        >
            {children}
        </div>
    )
}

// ============================================================================
// CONTENT DATA
// ============================================================================
const getContent = (locale) => ({
    // Hero
    heroBadge: locale === 'fa' ? '🔥 محصول پرفروش سال ۱۴۰۳' : '🔥 Best Seller 2024',
    heroTitle: locale === 'fa' ? 'گیم آتش نشان' : 'Firefighting Game',
    heroTitleHighlight: locale === 'fa' ? 'فان‌تک' : 'FunTec',
    heroSubtitle: locale === 'fa'
        ? 'تجربه‌ای هیجان‌انگیز و آموزشی برای نسل آینده'
        : 'An Exciting Educational Experience for Future Generations',
    heroDescription: locale === 'fa'
        ? 'شبیه‌سازی واقعی اطفاء حریق در محیطی کاملاً ایمن برای کودکان و نوجوانان'
        : 'Real fire extinguishing simulation in a completely safe environment',
    ctaCatalog: locale === 'fa' ? 'مشاهده کاتالوگ' : 'View Catalog',
    ctaConsult: locale === 'fa' ? 'تماس با واحد فروش' : 'Contact Sales',

    stats: [
        { number: locale === 'fa' ? '۱۲۷+' : '127+', label: locale === 'fa' ? 'مشتری راضی' : 'Happy Clients', icon: Users },
        { number: locale === 'fa' ? '۴.۹' : '4.9', label: locale === 'fa' ? 'امتیاز کاربران' : 'User Rating', icon: Star },
        { number: locale === 'fa' ? '۱۰' : '10', label: locale === 'fa' ? 'سال گارانتی' : 'Years Warranty', icon: Shield },
        { number: '24/7', label: locale === 'fa' ? 'پشتیبانی' : 'Support', icon: Headphones }
    ],

    // About
    aboutTitle: locale === 'fa' ? 'گیم آتش نشان چیست؟' : 'What is Firefighting Game?',
    aboutSubtitle: locale === 'fa' ? 'ترکیبی از مهارت، هیجان و آموزش' : 'A Mix of Skill, Excitement & Education',
    aboutParagraphs: [
        {
            title: locale === 'fa' ? 'معرفی سیستم بازی' : 'Game System Introduction',
            content: locale === 'fa'
                ? 'گیم آتش نشان فان‌تک یک سیستم بازی تعاملی و آموزشی پیشرفته است که کودکان و نوجوانان را در نقش قهرمانان آتش‌نشان قرار می‌دهد. این سیستم با استفاده از تکنولوژی‌های روز دنیا، تجربه‌ای واقعی و هیجان‌انگیز از مقابله با حریق را در محیطی کاملاً ایمن فراهم می‌کند. کودکان می‌توانند با استفاده از نازل‌های مخصوص، آتش‌های مجازی را خاموش کرده و امتیاز کسب کنند.'
                : 'FunTec Firefighting Game is an advanced interactive and educational gaming system that puts children in the role of firefighter heroes.'
        },
        {
            title: locale === 'fa' ? 'نحوه عملکرد هوشمند' : 'Smart Operation',
            content: locale === 'fa'
                ? 'در این سیستم هوشمند، بازیکنان با استفاده از نازل‌های مخصوص که به سیستم مرکزی متصل هستند، اهداف مجازی یا فیزیکی که در حال سوختن نمایش داده می‌شوند را هدف قرار می‌دهند. سیستم پردازش تصویر فان‌تک با دقت بالا، محل اصابت و میزان اطفاء را تشخیص داده و به صورت لحظه‌ای امتیاز می‌دهد. این سیستم با الگوریتم‌های هوش مصنوعی، سطح دشواری را بر اساس عملکرد بازیکن تنظیم می‌کند.'
                : 'Players use special nozzles connected to the central system to target virtual or physical targets that are displayed as burning.'
        },
        {
            title: locale === 'fa' ? 'ارزش آموزشی بی‌نظیر' : 'Unparalleled Educational Value',
            content: locale === 'fa'
                ? 'این بازی علاوه بر جنبه سرگرمی، دارای ابعاد آموزشی قدرتمندی است. کودکان با مفاهیم مهمی مانند ایمنی در برابر آتش، اهمیت کار تیمی، سرعت عمل در شرایط بحرانی و مسئولیت‌پذیری آشنا می‌شوند. این آموزش‌ها به صورت غیرمستقیم و از طریق بازی منتقل می‌شوند که موثرترین روش یادگیری برای کودکان است.'
                : 'This game offers powerful educational dimensions. Children learn about fire safety, teamwork, quick action in critical situations.'
        },
        {
            title: locale === 'fa' ? 'تناسب اندام و سلامت جسمی' : 'Physical Fitness & Health',
            content: locale === 'fa'
                ? 'تحرک فیزیکی بالای این بازی یکی از مزایای اصلی آن است. بازیکنان باید به سرعت حرکت کنند، هدف‌گیری دقیق انجام دهند و نازل سنگین را کنترل کنند. این فعالیت‌ها باعث تخلیه انرژی اضافی، تقویت هماهنگی چشم و دست، بهبود تمرکز و افزایش نشاط و شادابی در کودکان می‌شود. برخلاف بازی‌های ویدیویی، این بازی کودکان را فعال نگه می‌دارد.'
                : 'High physical activity is one of the main advantages of this game. Players must move quickly, aim precisely, and control the heavy nozzle.'
        }
    ],

    // Features
    featuresTitle: locale === 'fa' ? 'ویژگی‌های منحصربه‌فرد' : 'Unique Features',
    featuresSubtitle: locale === 'fa' ? 'چرا گیم آتش نشان فان‌تک انتخاب هوشمندانه‌ای است؟' : 'Why is FunTec Firefighting Game a Smart Choice?',
    features: [
        {
            icon: Shield,
            title: locale === 'fa' ? 'شبیه‌سازی واقعی و ۱۰۰٪ ایمن' : 'Realistic & 100% Safe Simulation',
            description: locale === 'fa'
                ? 'استفاده از افکت‌های نوری LED پیشرفته و پروجکشن دیجیتال 4K برای شبیه‌سازی آتش بدون هیچ‌گونه خطر واقعی. تمام متریال‌ها ضد حریق و دارای گواهی استاندارد بین‌المللی CE و ISO هستند.'
                : 'Advanced LED light effects and 4K digital projection for fire simulation without any real danger.',
            details: [locale === 'fa' ? 'افکت‌های LED پیشرفته' : 'Advanced LED Effects', locale === 'fa' ? 'متریال ضد حریق' : 'Fireproof Materials', locale === 'fa' ? 'گواهی CE و ISO' : 'CE & ISO Certified']
        },
        {
            icon: Zap,
            title: locale === 'fa' ? 'تجهیزات صنعتی و فوق مقاوم' : 'Industrial Grade Equipment',
            description: locale === 'fa'
                ? 'طراحی بدنه از آلیاژ فولاد ضدزنگ و نازل‌ها با متریال‌های صنعتی درجه یک برای استفاده مداوم و طولانی‌مدت. مقاوم در برابر ۱۰۰,۰۰۰ بار استفاده و دارای پوشش نانو ضد خش.'
                : 'Stainless steel alloy body design and industrial-grade nozzles for continuous long-term use.',
            details: [locale === 'fa' ? 'فولاد ضد زنگ' : 'Stainless Steel', locale === 'fa' ? 'پوشش نانو' : 'Nano Coating', locale === 'fa' ? '۱۰۰K بار استفاده' : '100K Uses']
        },
        {
            icon: Target,
            title: locale === 'fa' ? 'سیستم امتیازدهی هوش مصنوعی' : 'AI Scoring System',
            description: locale === 'fa'
                ? 'پردازش دقیق و لحظه‌ای عملکرد بازیکنان با استفاده از الگوریتم‌های هوش مصنوعی پیشرفته. نمایش امتیازات و رتبه‌بندی روی نمایشگرهای دیجیتال با کیفیت 4K و لیدربورد آنلاین.'
                : 'Precise real-time processing of player performance using advanced AI algorithms.',
            details: [locale === 'fa' ? 'پردازش AI' : 'AI Processing', locale === 'fa' ? 'نمایشگر 4K' : '4K Display', locale === 'fa' ? 'لیدربورد آنلاین' : 'Online Leaderboard']
        },
        {
            icon: Users,
            title: locale === 'fa' ? 'بازی گروهی تا ۴ نفر' : 'Multiplayer Up to 4 Players',
            description: locale === 'fa'
                ? 'امکان رقابت یا همکاری تا ۴ نفر به صورت همزمان. حالت‌های مختلف بازی شامل تیمی، مسابقه‌ای، آموزشی و حالت داستانی برای تقویت روحیه تعامل اجتماعی و کار گروهی.'
                : 'Competition or cooperation for up to 4 players simultaneously.',
            details: [locale === 'fa' ? '۴ بازیکن همزمان' : '4 Simultaneous Players', locale === 'fa' ? 'حالت تیمی' : 'Team Mode', locale === 'fa' ? 'حالت داستانی' : 'Story Mode']
        },
        {
            icon: Wrench,
            title: locale === 'fa' ? 'نصب سریع در ۴۸ ساعت' : 'Quick 48-Hour Installation',
            description: locale === 'fa'
                ? 'تیم متخصص فان‌تک نصب و راه‌اندازی کامل سیستم را در کمتر از ۴۸ ساعت انجام می‌دهد. آموزش کامل اپراتورها، تنظیمات نرم‌افزاری و تست نهایی همگی شامل خدمات نصب است.'
                : 'FunTec expert team completes full installation in less than 48 hours.',
            details: [locale === 'fa' ? 'نصب ۴۸ ساعته' : '48-Hour Setup', locale === 'fa' ? 'آموزش رایگان' : 'Free Training', locale === 'fa' ? 'پشتیبانی ۲۴/۷' : '24/7 Support']
        },
        {
            icon: Award,
            title: locale === 'fa' ? 'سفارشی‌سازی کامل برند' : 'Full Brand Customization',
            description: locale === 'fa'
                ? 'امکان سفارشی‌سازی کامل ابعاد، رنگ‌بندی و تم ظاهری بر اساس فضا و برند شما. تم‌های آماده شامل آتش‌نشانی مدرن، کلاسیک، فانتزی و حتی درج لوگوی اختصاصی شما.'
                : 'Full customization of dimensions, colors and appearance theme based on your space and brand.',
            details: [locale === 'fa' ? 'تم‌های متنوع' : 'Various Themes', locale === 'fa' ? 'برندینگ اختصاصی' : 'Custom Branding', locale === 'fa' ? 'ابعاد سفارشی' : 'Custom Sizes']
        }
    ],

    // Specs
    specsTitle: locale === 'fa' ? 'مشخصات فنی کامل' : 'Complete Technical Specifications',
    specsSubtitle: locale === 'fa' ? 'جزئیات دقیق برای تصمیم‌گیری هوشمندانه' : 'Detailed Specs for Smart Decision Making',
    specs: [
        { label: locale === 'fa' ? 'ظرفیت بازیکن' : 'Player Capacity', value: locale === 'fa' ? '۱ تا ۴ نفر' : '1-4 Players', icon: Users },
        { label: locale === 'fa' ? 'رده سنی' : 'Age Range', value: locale === 'fa' ? '۳ تا ۱۵ سال' : '3-15 Years', icon: Users },
        { label: locale === 'fa' ? 'مدت هر بازی' : 'Game Duration', value: locale === 'fa' ? '۳ تا ۵ دقیقه' : '3-5 Minutes', icon: Clock },
        { label: locale === 'fa' ? 'ابعاد حداقل' : 'Min. Dimensions', value: locale === 'fa' ? '۳×۲ متر' : '3×2 Meters', icon: Target },
        { label: locale === 'fa' ? 'ارتفاع سقف' : 'Ceiling Height', value: locale === 'fa' ? '۲.۵ متر' : '2.5 Meters', icon: Target },
        { label: locale === 'fa' ? 'سیستم کنترل' : 'Control System', value: locale === 'fa' ? 'هوشمند AI' : 'AI Smart', icon: Zap },
        { label: locale === 'fa' ? 'نمایشگر' : 'Display', value: locale === 'fa' ? 'LED 4K 55"' : 'LED 4K 55"', icon: Zap },
        { label: locale === 'fa' ? 'صدا' : 'Audio', value: locale === 'fa' ? 'استریو ۵.۱' : 'Stereo 5.1', icon: Zap },
        { label: locale === 'fa' ? 'برق مصرفی' : 'Power', value: locale === 'fa' ? '۲۲۰V تک فاز' : '220V Single', icon: Zap },
        { label: locale === 'fa' ? 'توان مصرفی' : 'Wattage', value: locale === 'fa' ? '۵۰۰ وات' : '500W', icon: Zap },
        { label: locale === 'fa' ? 'گارانتی' : 'Warranty', value: locale === 'fa' ? '۱۲ ماه طلایی' : '12 Months', icon: Shield },
        { label: locale === 'fa' ? 'خدمات' : 'Service', value: locale === 'fa' ? '۱۰ سال' : '10 Years', icon: Wrench }
    ],

    // How It Works
    howItWorksTitle: locale === 'fa' ? 'نحوه عملکرد بازی' : 'How It Works',
    howItWorksSubtitle: locale === 'fa' ? 'از شروع بازی تا کسب امتیاز در ۴ مرحله ساده' : 'From Start to Score in 4 Simple Steps',
    howItWorks: [
        { step: '۱', title: locale === 'fa' ? 'انتخاب حالت' : 'Select Mode', desc: locale === 'fa' ? 'تک‌نفره، تیمی یا مسابقه' : 'Solo, Team or Competition' },
        { step: '۲', title: locale === 'fa' ? 'گرفتن نازل' : 'Grab Nozzle', desc: locale === 'fa' ? 'آماده‌سازی تجهیزات' : 'Prepare Equipment' },
        { step: '۳', title: locale === 'fa' ? 'اطفاء حریق' : 'Fight Fire', desc: locale === 'fa' ? 'خاموش کردن آتش‌ها' : 'Extinguish Fires' },
        { step: '۴', title: locale === 'fa' ? 'کسب امتیاز' : 'Get Score', desc: locale === 'fa' ? 'مشاهده رتبه‌بندی' : 'View Rankings' }
    ],

    // Benefits
    benefitsTitle: locale === 'fa' ? 'مزایای سرمایه‌گذاری' : 'Investment Benefits',
    benefitsSubtitle: locale === 'fa' ? 'چرا گیم آتش نشان بازگشت سرمایه سریعی دارد؟' : 'Why Does This Game Have Quick ROI?',
    benefits: [
        { title: locale === 'fa' ? 'جذابیت فوق‌العاده' : 'Extreme Appeal', desc: locale === 'fa' ? 'جذابیت بالا برای کودکان و نوجوانان' : 'High appeal for kids and teens' },
        { title: locale === 'fa' ? 'آموزش + سرگرمی' : 'Edutainment', desc: locale === 'fa' ? 'ترکیب یادگیری و تفریح' : 'Mix of learning and fun' },
        { title: locale === 'fa' ? 'فضای کم' : 'Small Footprint', desc: locale === 'fa' ? 'درآمد بالا با فضای کم' : 'High income, small space' },
        { title: locale === 'fa' ? 'نگهداری ارزان' : 'Low Maintenance', desc: locale === 'fa' ? 'هزینه نگهداری ناچیز' : 'Minimal maintenance cost' },
        { title: locale === 'fa' ? 'نصب سریع' : 'Quick Setup', desc: locale === 'fa' ? 'راه‌اندازی در ۴۸ ساعت' : 'Setup in 48 hours' },
        { title: locale === 'fa' ? 'سفارشی‌سازی' : 'Customization', desc: locale === 'fa' ? 'مطابق با برند شما' : 'Match your brand' },
        { title: locale === 'fa' ? 'بازی مجدد' : 'Replay Value', desc: locale === 'fa' ? 'نرخ بازگشت مشتری بالا' : 'High customer return rate' },
        { title: locale === 'fa' ? 'همه فصول' : 'All Seasons', desc: locale === 'fa' ? 'استفاده سرپوشیده' : 'Indoor use' }
    ],

    // FAQ
    faqTitle: locale === 'fa' ? 'سوالات متداول' : 'FAQ',
    faqSubtitle: locale === 'fa' ? 'پاسخ به پرسش‌های رایج شما' : 'Answers to Common Questions',
    faqs: [
        {
            q: locale === 'fa' ? 'گیم آتش نشان برای چه سنینی مناسب است؟' : 'What age is suitable?',
            a: locale === 'fa' ? 'گیم آتش نشان فان‌تک برای کودکان و نوجوانان ۳ تا ۱۵ سال طراحی شده است. سیستم دارای سطوح مختلف دشواری است که برای هر سنی قابل تنظیم است. کودکان کوچک‌تر با سطح آسان و نوجوانان با چالش‌های سخت‌تر بازی می‌کنند.' : 'Designed for ages 3-15 with adjustable difficulty levels.'
        },
        {
            q: locale === 'fa' ? 'آیا گیم آتش نشان کاملاً ایمن است؟' : 'Is it completely safe?',
            a: locale === 'fa' ? 'بله، ایمنی اولویت اول طراحی بوده است. تمام افکت‌های آتش با نور LED و پروجکشن دیجیتال ایجاد می‌شوند. هیچ آتش واقعی، گرما یا دود وجود ندارد. تمام متریال‌ها دارای گواهی ایمنی بین‌المللی CE و ISO هستند.' : 'Yes, all fire effects are LED and digital projection. No real fire, heat or smoke.'
        },
        {
            q: locale === 'fa' ? 'فضای مورد نیاز برای نصب چقدر است؟' : 'What space is needed?',
            a: locale === 'fa' ? 'حداقل فضای مورد نیاز ۳ در ۲ متر با ارتفاع سقف ۲.۵ متر است. برای تجربه بهتر و بازی گروهی ۴ نفره، فضای ۴ در ۳ متر توصیه می‌شود. سیستم قابلیت سفارشی‌سازی برای فضاهای مختلف را دارد.' : 'Minimum 3x2 meters with 2.5m ceiling. Recommended 4x3 meters for 4-player mode.'
        },
        {
            q: locale === 'fa' ? 'گارانتی و خدمات پس از فروش چگونه است؟' : 'What about warranty?',
            a: locale === 'fa' ? 'گیم آتش نشان با ۱۲ ماه گارانتی طلایی ارائه می‌شود که شامل تعمیر و تعویض قطعات معیوب رایگان است. همچنین ۱۰ سال خدمات پس از فروش و پشتیبانی ۲۴/۷ آنلاین در دسترس است.' : '12-month golden warranty with 10 years after-sales service and 24/7 support.'
        },
        {
            q: locale === 'fa' ? 'آیا نیاز به اپراتور دائمی دارد؟' : 'Does it need an operator?',
            a: locale === 'fa' ? 'خیر، سیستم کاملاً خودکار است و نیازی به اپراتور دائمی ندارد. یک نفر می‌تواند همزمان چندین دستگاه را نظارت کند. سیستم دارای راهنمای صوتی و تصویری برای بازیکنان است.' : 'No, the system is fully automatic with audio-visual guides for players.'
        },
        {
            q: locale === 'fa' ? 'زمان نصب و راه‌اندازی چقدر است؟' : 'How long is installation?',
            a: locale === 'fa' ? 'تیم متخصص فان‌تک نصب و راه‌اندازی کامل را در ۴۸ ساعت انجام می‌دهد. این شامل نصب فیزیکی، تنظیمات نرم‌افزاری، کالیبراسیون و آموزش کامل پرسنل شما می‌شود.' : 'Expert team completes full installation in 48 hours including training.'
        },
        {
            q: locale === 'fa' ? 'درآمدزایی این دستگاه چقدر است؟' : 'What is the income potential?',
            a: locale === 'fa' ? 'با توجه به جذابیت بالای بازی و نرخ بازگشت مشتری، معمولاً سرمایه اولیه در ۶ تا ۱۲ ماه برگشت می‌شود. هزینه نگهداری پایین و عمر طولانی دستگاه (۱۰+ سال)، سودآوری بلندمدت را تضمین می‌کند.' : 'ROI typically in 6-12 months with 10+ years lifespan and low maintenance.'
        },
        {
            q: locale === 'fa' ? 'آیا امکان سفارشی‌سازی وجود دارد؟' : 'Can it be customized?',
            a: locale === 'fa' ? 'بله، سفارشی‌سازی کامل امکان‌پذیر است شامل انتخاب ابعاد، رنگ‌بندی، تم ظاهری (مدرن، کلاسیک، فانتزی) و درج لوگو و برند اختصاصی شما روی دستگاه.' : 'Yes, full customization including dimensions, colors, themes and your logo.'
        }
    ],

    // Testimonials
    testimonialsTitle: locale === 'fa' ? 'نظرات مشتریان' : 'Customer Reviews',
    testimonialsSubtitle: locale === 'fa' ? 'تجربه موفق مراکز سرگرمی سراسر ایران' : 'Success Stories from Entertainment Centers',
    testimonials: [
        { name: locale === 'fa' ? 'مهندس احمدی' : 'Mr. Ahmadi', role: locale === 'fa' ? 'مدیر شهربازی ستاره، تهران' : 'Star Amusement Park, Tehran', content: locale === 'fa' ? 'گیم آتش نشان پرطرفدارترین بازی مجموعه ما شده. کودکان عاشق این بازی هستند و والدین از جنبه آموزشی آن بسیار راضی‌اند. درآمد ماهانه این دستگاه ۳ برابر بقیه بازی‌هاست.' : 'The firefighting game has become the most popular game in our collection.' },
        { name: locale === 'fa' ? 'خانم رحیمی' : 'Mrs. Rahimi', role: locale === 'fa' ? 'مالک مرکز بازی خانواده، اصفهان' : 'Family Game Center, Isfahan', content: locale === 'fa' ? 'کیفیت ساخت و خدمات پس از فروش فان‌تک عالی است. ۶ ماه است نصب کردیم و هیچ مشکل فنی نداشتیم. پشتیبانی ۲۴ ساعته واقعاً کار می‌کند.' : 'Build quality and after-sales service is excellent. No issues in 6 months.' },
        { name: locale === 'fa' ? 'آقای محمدی' : 'Mr. Mohammadi', role: locale === 'fa' ? 'سرمایه‌گذار مراکز تفریحی، مشهد' : 'Investor, Mashhad', content: locale === 'fa' ? 'بازگشت سرمایه سریع‌تر از انتظار بود. فقط ۸ ماه طول کشید تا هزینه کامل دستگاه برگشت. الان به فکر خرید دستگاه دوم هستم.' : 'ROI was faster than expected. Full cost recovered in just 8 months.' }
    ],

    // CTA
    ctaTitle: locale === 'fa' ? 'آماده‌اید قهرمانان کوچک را شگفت‌زده کنید؟' : 'Ready to Amaze Little Heroes?',
    ctaDesc: locale === 'fa' ? 'همین حالا با کارشناسان ما تماس بگیرید و کاتالوگ کامل، لیست قیمت و مشاوره رایگان دریافت کنید.' : 'Contact our experts now for catalog, price list and free consultation.',
    ctaButton: locale === 'fa' ? 'تماس با واحد فروش' : 'Contact Sales',
    ctaSecondary: locale === 'fa' ? 'مشاهده کاتالوگ' : 'View Catalog',
    footerNote: locale === 'fa' ? 'فان‌تک | پیشرو در طراحی و تولید تجهیزات مدرن شهربازی و مراکز سرگرمی ایران' : 'FunTec | Leader in Modern Amusement Equipment Design & Manufacturing'
})

// ============================================================================
// MAIN COMPONENT
// ============================================================================
const AtashneshanPage = ({ locale = 'fa' }) => {
    const { t: tProducts } = useTranslation('products')
    const [showPhoneModal, setShowPhoneModal] = useState(false)
    const [activeAccordion, setActiveAccordion] = useState(null)
    const [mounted, setMounted] = useState(false)

    const texts = getContent(locale)
    const isRTL = locale === 'fa' || locale === 'ar'

    useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) return null

    return (
        <>
            {/* Schema.org JSON-LD */}
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

            <main className={`min-h-screen bg-[#030303] text-white ${isRTL ? 'rtl' : 'ltr'}`} dir={isRTL ? 'rtl' : 'ltr'}>

                {/* ==================== HERO ==================== */}
                <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
                    {/* Background Effects */}
                    <div className="absolute inset-0 pointer-events-none">
                        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,100,0,0.15),transparent_60%)]" />
                        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(255,60,0,0.1),transparent_50%)]" />
                        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-orange-600/10 rounded-full blur-[150px] animate-pulse" />
                        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-orange-500/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />
                    </div>

                    {/* Floating Fire Particles */}
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        {[...Array(15)].map((_, i) => (
                            <div
                                key={i}
                                className="absolute w-1 h-1 bg-orange-400/60 rounded-full"
                                style={{
                                    left: `${10 + Math.random() * 80}%`,
                                    bottom: '-5%',
                                    animation: `floatUp ${4 + Math.random() * 3}s ease-in-out infinite`,
                                    animationDelay: `${Math.random() * 5}s`
                                }}
                            />
                        ))}
                    </div>

                    {/* Content */}
                    <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 px-5 py-2.5 mb-8 bg-orange-500/10 border border-orange-500/30 rounded-full backdrop-blur-sm animate-fadeInDown">
                            <span className="text-sm font-semibold text-orange-300">{texts.heroBadge}</span>
                        </div>

                        {/* Title */}
                        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black mb-6 leading-[1.1] animate-fadeInUp">
                            <span className="text-white">{texts.heroTitle}</span>
                            <br />
                            <span className="bg-gradient-to-l from-orange-400 via-orange-500 to-orange-600 bg-clip-text text-transparent">
                                {texts.heroTitleHighlight}
                            </span>
                        </h1>

                        {/* Subtitle */}
                        <p className="text-xl sm:text-2xl text-gray-300 mb-4 max-w-3xl mx-auto animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
                            {texts.heroSubtitle}
                        </p>
                        <p className="text-lg text-orange-400/90 mb-12 animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
                            {texts.heroDescription}
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
                            <Link
                                href={`/${locale}/catalogue`}
                                className="group flex items-center gap-3 px-8 py-4 bg-gradient-to-l from-orange-500 to-orange-600 text-white font-bold text-lg rounded-full shadow-xl shadow-orange-500/25 hover:shadow-orange-500/40 transition-all duration-300 hover:-translate-y-1"
                            >
                                <span>{texts.ctaCatalog}</span>
                                <ArrowRight className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                            </Link>
                            <button
                                onClick={() => setShowPhoneModal(true)}
                                className="flex items-center gap-3 px-8 py-4 bg-white/5 backdrop-blur-md border border-white/20 text-white font-bold text-lg rounded-full hover:bg-white/10 hover:border-orange-500/40 transition-all duration-300"
                            >
                                <Phone className="w-5 h-5" />
                                <span>{texts.ctaConsult}</span>
                            </button>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto animate-fadeInUp" style={{ animationDelay: '0.5s' }}>
                            {texts.stats.map((stat, index) => (
                                <div key={index} className="group relative p-6 bg-white/[0.03] backdrop-blur-sm border border-white/10 rounded-2xl hover:border-orange-500/40 transition-all duration-300">
                                    <stat.icon className="w-6 h-6 text-orange-400 mx-auto mb-3" />
                                    <div className="text-3xl font-black text-white mb-1">{stat.number}</div>
                                    <div className="text-sm text-gray-400">{stat.label}</div>
                                </div>
                            ))}
                        </div>


                    </div>
                </section>

                {/* ==================== ABOUT ==================== */}
                <section className="py-24 md:py-32 bg-gradient-to-b from-[#030303] via-[#0a0a0a] to-[#030303]">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="grid lg:grid-cols-2 gap-16 items-center">
                            {/* Image */}
                            <AnimatedSection className="order-2 lg:order-1">
                                <div className="relative">
                                    <div className="absolute -inset-4 bg-gradient-to-br from-orange-500/20 to-orange-600/10 rounded-[40px] blur-3xl opacity-50" />
                                    <div className="relative bg-gradient-to-br from-zinc-900 to-black border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
                                        <Image
                                            src="/atashneshan.png"
                                            alt="گیم آتش نشان فان‌تک - شبیه‌ساز اطفاء حریق برای شهربازی"
                                            width={700}
                                            height={500}
                                            className="w-full h-auto object-cover transition-transform duration-700 hover:scale-105"
                                            priority
                                        />
                                        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black via-black/90 to-transparent">
                                            <div className="flex items-center gap-4">
                                                <div className="flex -space-x-2 -space-x-reverse">
                                                    {[1, 2, 3, 4].map((n) => (
                                                        <div key={n} className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 border-2 border-black flex items-center justify-center text-white text-sm font-bold">
                                                            {n}
                                                        </div>
                                                    ))}
                                                </div>
                                                <div>
                                                    <div className="text-white font-bold">{locale === 'fa' ? 'تا ۴ بازیکن همزمان' : 'Up to 4 Players'}</div>
                                                    <div className="text-gray-400 text-sm">{locale === 'fa' ? 'بازی گروهی و تیمی' : 'Team & Group Play'}</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </AnimatedSection>

                            {/* Content */}
                            <AnimatedSection className="order-1 lg:order-2" delay={100}>
                                <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 bg-orange-500/10 border border-orange-500/20 rounded-full">
                                    <Flame className="w-4 h-4 text-orange-400" />
                                    <span className="text-sm font-medium text-orange-400">{locale === 'fa' ? 'معرفی محصول' : 'Product Introduction'}</span>
                                </div>

                                <h2 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight">
                                    {texts.aboutTitle}
                                </h2>
                                <p className="text-xl text-orange-400 mb-10 font-medium">
                                    {texts.aboutSubtitle}
                                </p>

                                <div className="space-y-8">
                                    {texts.aboutParagraphs.map((para, index) => (
                                        <AnimatedSection key={index} delay={200 + index * 100}>
                                            <div className="relative pr-6 border-r-2 border-orange-500/30 hover:border-orange-500 transition-colors">
                                                <h3 className="text-xl font-bold text-white mb-3">{para.title}</h3>
                                                <p className="text-gray-400 leading-relaxed text-[17px]">{para.content}</p>
                                            </div>
                                        </AnimatedSection>
                                    ))}
                                </div>
                            </AnimatedSection>
                        </div>
                    </div>
                </section>

                {/* ==================== FEATURES ==================== */}
                <section className="py-24 md:py-32 bg-black relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-80 h-80 bg-orange-600/5 rounded-full blur-[150px]" />
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-500/5 rounded-full blur-[180px]" />

                    <div className="max-w-7xl mx-auto px-6 relative z-10">
                        <AnimatedSection className="text-center mb-20">
                            <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 bg-orange-500/10 border border-orange-500/20 rounded-full">
                                <Zap className="w-4 h-4 text-orange-400" />
                                <span className="text-sm font-medium text-orange-400">{locale === 'fa' ? 'ویژگی‌ها' : 'Features'}</span>
                            </div>
                            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
                                {texts.featuresTitle}
                            </h2>
                            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                                {texts.featuresSubtitle}
                            </p>
                        </AnimatedSection>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {texts.features.map((feature, index) => (
                                <AnimatedSection key={index} delay={index * 100}>
                                    <div className="group h-full p-8 bg-gradient-to-br from-white/[0.04] to-transparent border border-white/10 rounded-3xl hover:border-orange-500/40 transition-all duration-500 hover:-translate-y-2">
                                        <div className="w-14 h-14 mb-6 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/25 group-hover:scale-110 transition-transform duration-300">
                                            <feature.icon className="w-7 h-7 text-white" />
                                        </div>
                                        <h3 className="text-xl font-bold text-white mb-4 group-hover:text-orange-300 transition-colors">
                                            {feature.title}
                                        </h3>
                                        <p className="text-gray-400 leading-relaxed mb-6 text-[15px]">
                                            {feature.description}
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                            {feature.details.map((detail, i) => (
                                                <span key={i} className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-xs text-gray-300">
                                                    {detail}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </AnimatedSection>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ==================== SPECS ==================== */}
                <section className="py-24 md:py-32 bg-gradient-to-b from-black via-[#0a0a0a] to-black">
                    <div className="max-w-7xl mx-auto px-6">
                        <AnimatedSection className="text-center mb-16">
                            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
                                {texts.specsTitle}
                            </h2>
                            <p className="text-xl text-gray-400">
                                {texts.specsSubtitle}
                            </p>
                        </AnimatedSection>

                        <AnimatedSection>
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                                {texts.specs.map((spec, index) => (
                                    <div
                                        key={index}
                                        className="group p-5 bg-white/[0.02] border border-white/10 rounded-2xl hover:border-orange-500/40 hover:bg-white/[0.04] transition-all duration-300 text-center"
                                    >
                                        <spec.icon className="w-7 h-7 mx-auto mb-3 text-orange-400" />
                                        <div className="text-xs text-gray-500 mb-1.5">{spec.label}</div>
                                        <div className="text-base font-bold text-orange-400">{spec.value}</div>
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
                            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
                                {texts.howItWorksTitle}
                            </h2>
                            <p className="text-xl text-gray-400">
                                {texts.howItWorksSubtitle}
                            </p>
                        </AnimatedSection>

                        <AnimatedSection>
                            <div className="relative">
                                {/* Connection Line */}
                                <div className="hidden lg:block absolute top-1/4 left-12 right-12 h-0.5 bg-gradient-to-l from-transparent via-orange-500/80 to-transparent -translate-y-1/2" />

                                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                                    {texts.howItWorks.map((step, index) => (
                                        <div key={index} className="relative text-center">
                                            <div className="relative inline-block mb-6">
                                                <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center shadow-xl shadow-orange-500/30 mx-auto">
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
                            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
                                {texts.benefitsTitle}
                            </h2>
                            <p className="text-xl text-gray-400">
                                {texts.benefitsSubtitle}
                            </p>
                        </AnimatedSection>

                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                            {texts.benefits.map((benefit, index) => (
                                <AnimatedSection key={index} delay={index * 75}>
                                    <div className="group p-6 bg-white/[0.02] border border-white/10 rounded-2xl hover:border-orange-500/40 transition-all duration-300">
                                        <div className="flex items-start gap-4">
                                            <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                                                <Check className="w-5 h-5 text-white" />
                                            </div>
                                            <div>
                                                <h3 className="text-base font-bold text-white mb-1 group-hover:text-orange-300 transition-colors">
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
                            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
                                {texts.testimonialsTitle}
                            </h2>
                            <p className="text-xl text-gray-400">
                                {texts.testimonialsSubtitle}
                            </p>
                        </AnimatedSection>

                        <div className="grid md:grid-cols-3 gap-6">
                            {texts.testimonials.map((testimonial, index) => (
                                <AnimatedSection key={index} delay={index * 150}>
                                    <div className="relative h-full p-8 bg-gradient-to-br from-white/[0.04] to-transparent border border-white/10 rounded-3xl">
                                        <div className="absolute top-6 left-6 text-6xl text-orange-500/20 font-serif leading-none">"</div>
                                        <div className="flex gap-1 mb-4">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} className="w-5 h-5 text-orange-400 fill-orange-400" />
                                            ))}
                                        </div>
                                        <p className="text-gray-300 leading-relaxed mb-6 relative z-10">
                                            {testimonial.content}
                                        </p>
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center text-white font-bold">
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
                <section className="py-24 md:py-32 bg-gradient-to-b from-black via-[#0a0a0a] to-black" itemScope itemType="https://schema.org/FAQPage">
                    <div className="max-w-4xl mx-auto px-6">
                        <AnimatedSection className="text-center mb-16">
                            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
                                {texts.faqTitle}
                            </h2>
                            <p className="text-xl text-gray-400">
                                {texts.faqSubtitle}
                            </p>
                        </AnimatedSection>

                        <div className="space-y-4">
                            {texts.faqs.map((faq, index) => (
                                <AnimatedSection key={index} delay={index * 50}>
                                    <div
                                        className="border border-white/10 rounded-2xl overflow-hidden hover:border-orange-500/30 transition-colors"
                                        itemScope
                                        itemProp="mainEntity"
                                        itemType="https://schema.org/Question"
                                    >
                                        <button
                                            onClick={() => setActiveAccordion(activeAccordion === index ? null : index)}
                                            className="w-full flex items-center justify-between p-6 text-right bg-white/[0.02] hover:bg-white/[0.04] transition-colors"
                                        >
                                            <h3 className="text-lg font-bold text-white pl-4" itemProp="name">
                                                {faq.q}
                                            </h3>
                                            <ChevronDown
                                                className={`w-6 h-6 text-orange-400 flex-shrink-0 transition-transform duration-300 ${activeAccordion === index ? 'rotate-180' : ''}`}
                                            />
                                        </button>
                                        <div
                                            className={`overflow-hidden transition-all duration-300 ease-out ${activeAccordion === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
                                            itemScope
                                            itemProp="acceptedAnswer"
                                            itemType="https://schema.org/Answer"
                                        >
                                            <div className="p-6 pt-0 text-gray-400 leading-relaxed" itemProp="text">
                                                {faq.a}
                                            </div>
                                        </div>
                                    </div>
                                </AnimatedSection>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ==================== FINAL CTA - Product Style ==================== */}
                <section className="py-24">
                    <div className="max-w-5xl mx-auto px-6">
                        <motion.div
                            initial={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="relative rounded-[2.5rem] overflow-hidden text-white shadow-2xl"
                        >
                            <div className="absolute inset-0">
                                <Image
                                    src="/atashneshan.png"
                                    alt="مشاوره رایگان خرید گیم آتش نشان فان‌تک"
                                    fill
                                    className="object-cover opacity-20"
                                    sizes="100vw"
                                />
                                <div className="absolute inset-0 bg-gradient-to-br from-orange-600/95 via-red-600/90 to-black" />
                            </div>

                            <div className="relative p-10 sm:p-16 text-center">
                                <div className="w-20 h-20 mx-auto mb-8 rounded-3xl bg-white/20 backdrop-blur flex items-center justify-center">
                                    <Flame className="w-10 h-10 text-white fill-current" />
                                </div>

                                <h2 className="text-3xl sm:text-5xl font-black mb-6 leading-tight">
                                    {texts.ctaTitle}
                                </h2>

                                <p className="text-lg text-white/80 mb-10 max-w-2xl mx-auto">
                                    {texts.ctaDesc}
                                </p>

                                <div className="flex flex-wrap justify-center gap-3 mb-10">
                                    {['مشاوره فنی رایگان', 'کاتالوگ محصولات', 'گارانتی ۱۲ ماهه', 'نصب در محل'].map((text, i) => (
                                        <div key={i} className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-sm">
                                            <CheckCircle className="w-4 h-4 text-orange-300" />
                                            <span>{text}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                    <button
                                        onClick={() => setShowPhoneModal(true)}
                                        className="group inline-flex items-center justify-center gap-3 px-10 py-5 bg-white text-orange-700 rounded-2xl font-black text-xl shadow-2xl hover:bg-orange-50 transition-all hover:-translate-y-1"
                                    >
                                        <Phone className="w-6 h-6" />
                                        {texts.ctaButton}
                                    </button>
                                    <Link
                                        href={`/${locale}/catalogue`}
                                        className="inline-flex items-center justify-center gap-3 px-10 py-5 bg-orange-600 hover:bg-orange-500 rounded-2xl font-bold text-xl transition-all hover:-translate-y-1 text-white shadow-xl"
                                    >
                                        <Package className="w-6 h-6" />
                                        {texts.ctaSecondary}
                                    </Link>
                                </div>
                            </div>
                        </motion.div>

                        <p className="text-center text-gray-500 mt-12">
                            {texts.footerNote}
                        </p>
                    </div>
                </section>

                {/* ==================== PHONE MODAL ==================== */}
                <AnimatePresence>
                    {showPhoneModal && (
                        <PhoneModal
                            onClose={() => setShowPhoneModal(false)}
                            locale={locale}
                            themeColor="#f97316"
                        />
                    )}
                </AnimatePresence>
            </main>

            {/* ==================== STYLES ==================== */}
            <style jsx global>{`
                @keyframes fadeInUp {
                    from { opacity: 0; transform: translateY(30px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes fadeInDown {
                    from { opacity: 0; transform: translateY(-20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes floatUp {
                    0% { opacity: 0; transform: translateY(0) scale(0.5); }
                    10% { opacity: 0.8; }
                    90% { opacity: 0.8; }
                    100% { opacity: 0; transform: translateY(-100vh) scale(1); }
                }
                .animate-fadeInUp {
                    animation: fadeInUp 0.8s ease-out forwards;
                }
                .animate-fadeInDown {
                    animation: fadeInDown 0.6s ease-out forwards;
                }
                .rtl { direction: rtl; }
                .ltr { direction: ltr; }
                html { scroll-behavior: smooth; }
                ::-webkit-scrollbar { width: 8px; }
                ::-webkit-scrollbar-track { background: #0a0a0a; }
                ::-webkit-scrollbar-thumb { background: linear-gradient(to bottom, #ff4500, #ff8c00); border-radius: 4px; }
                ::selection { background: rgba(255, 69, 0, 0.3); color: white; }
            `}</style>
        </>
    )
}

export default AtashneshanPage