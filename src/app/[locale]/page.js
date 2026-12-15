import Showcase from './home2/Showcase'
import HeroSlider from './home2/HeroSlider'
import NewsGrid from './home2/NewsGrid'
import AboutSection from './home2/AboutSection'
import ProductsSection from './home2/ProductsSection'
import VideoSection from './home2/VideoSection'
import FAQSection from './home2/FAQSection'
import ContactSection from './home2/ContactSection'
import SEOContentSection from './home2/SEOContentSection'
import LandingMotion from './home2/LandingMotion'
import './home2/landing.css'
import Navbar2 from './home2/Navbar2'

import initTranslations from '../i18n'
import TranslationsProvider from '../components/TranslationsProvider'
import { getNewsData } from '@/lib/data'
import { siteUrl, getUrl } from '@/lib/utils'

const i18nNamespaces = ['common', 'contact', 'home']

export async function generateMetadata({ params }) {
    const { locale } = await params

    const titles = {
        fa: 'خرید تجهیزات شهربازی سرپوشیده و فضای باز | تولیدکننده فان‌تک',
        en: 'Buy Amusement Park Equipment 2026 | Manufacturer | FunTec',
        ar: 'شراء معدات الملاهي 2026 | مصنع معدات ملاهي | فانتك'
    }

    const descriptions = {
        fa: 'بزرگترین مرکز خرید تجهیزات شهربازی در ایران. تولید کننده وسایل شهربازی سرپوشیده، لیزرتگ و اتاق فرار با استاندارد ملی. لیست قیمت ۱۴۰۵ + مشاوره رایگان راه‌اندازی و شرایط اقساطی.',
        en: 'Leading manufacturer of amusement park equipment. Buy indoor rides, laser tag, and escape rooms. 2026 price list and professional consultation.',
        ar: 'أكبر مركز لشراء معدات الملاهي في إيران. مصنع معدات الملاهي الداخلية، ليزر تاغ وغرف الهروب مع المعايير الوطنية. قائمة أسعار 2026.'
    }

    const canonical = `${siteUrl}${getUrl(locale, '')}`

    return {
        title: titles[locale] || titles.fa,
        description: descriptions[locale] || descriptions.fa,
        alternates: {
            canonical: canonical,
            languages: {
                'fa-IR': `${siteUrl}`,
                'en-US': `${siteUrl}/en`,
                'ar-SA': `${siteUrl}/ar`,
            },
        },
        keywords: locale === 'fa'
            ? 'بازی های گروهی شهربازی, بازی های تیمی شهربازی, دستگاه های گروهی شهربازی, تفریحات تیمی شهربازی, تجهیزات بازی گروهی, خرید دستگاه بازی گروهی, قیمت دستگاه بازی گروهی, تولید کننده بازی های گروهی شهربازی, خرید تجهیزات شهربازی, قیمت وسایل شهربازی, تولید کننده تجهیزات شهربازی, وسایل شهربازی سرپوشیده, خرید لیزر تگ, طراحی اتاق فرار, لیست قیمت ۱۴۰۵ شهربازی, فان تک, تجهیزات شهربازی تهران'
            : 'group amusement park games, team building games, group play equipment, amusement rides manufacturer, buy group game machines, FunTec',
        openGraph: {
            title: titles[locale] || titles.fa,
            description: descriptions[locale] || descriptions.fa,
            url: canonical,
            siteName: 'FunTec',
            images: [
                {
                    url: `${siteUrl}/seo-hero.webp`,
                    width: 1200,
                    height: 630,
                    alt: 'تولید تجهیزات شهربازی فان‌تک',
                },
            ],
            type: 'website',
            locale: locale === 'fa' ? 'fa_IR' : locale === 'en' ? 'en_US' : 'ar_SA',
        }
    }
}

export default async function Page({ params }) {
    const { locale } = await params
    const currentLocale = locale || 'fa'

    // SEO-Optimized Hardcoded Hero Slides (7 High-Impact Slides)
    const heroData = {
        fa: [
            {
                id: 1,
                theme: 'general',
                image: '/seo-hero.webp',
                image_mobile: '/seo-hero.webp',
                logo: '/logow.webp',
                title: 'بزرگترین تولید کننده تجهیزات شهربازی مدرن',
                subtitle: 'خرید تجهیزات شهربازی سرپوشیده و فضای باز با استاندارد ملی. لیست قیمت ۱۴۰۵ و مشاوره رایگان راه‌اندازی.',
                primary_button_text: 'لیست قیمت کارخانه',
                primary_button_link: '/fa/news/لیست-قیمت-تجهیزات-شهربازی-1405#prices',
                secondary_button_text: 'مشاهده محصولات',
                secondary_button_link: '/products',
                primary_button_color: '#ff6b9d'
            },
            {
                id: 2,
                theme: 'lasertag',
                image: '/laser-tag-profit-hero.webp',
                image_mobile: '/laser-tag-profit-hero.webp',
                logo: '/logow.webp',
                title: 'خرید لیزرتگ و تجهیزات بازی لیزری',
                subtitle: 'تولید کننده لیزرتگ حرفه‌ای با سیستم بیسیم و جلیقه‌های هوشمند. راه اندازی لیزرتگ در شهربازی و مراکز تفریحی.',
                primary_button_text: 'خرید تجهیزات لیزرتگ',
                primary_button_link: '/products/لیزر-تگ',
                secondary_button_text: 'هزینه راه اندازی',
                secondary_button_link: '/contact',
                primary_button_color: '#3b82f6'
            },
            {
                id: 3,
                theme: 'horror',
                image: '/horrorzone.webp',
                image_mobile: '/horrorzone.webp',
                logo: '/logow.webp',
                title: 'تولید کننده کلبه وحشت و تونل وحشت',
                subtitle: 'ساخت و راه اندازی حریم وحشت شهربازی با ترسناک‌ترین سناریوها. قیمت کلبه وحشت و طراحی اختصاصی اتاق وحشت.',
                primary_button_text: 'تجهیزات کلبه وحشت',
                primary_button_link: '/products/حریم-وحشت',
                secondary_button_text: 'گالری طراحی‌ها',
                secondary_button_link: '/products',
                primary_button_color: '#dc2626'
            },
            {
                id: 4,
                theme: 'lasermaze',
                image: '/laser-maze-detail.webp',
                image_mobile: '/laser-maze-detail.webp',
                logo: '/logow.webp',
                title: 'فروش لیزر ماز و تفریحات مدرن شهربازی',
                subtitle: 'خرید دستگاه لیزر ماز تجاری با چالش‌های متنوع. هزینه ساخت لیزر ماز و راه اندازی در خانه کودک و مراکز خرید.',
                primary_button_text: 'قیمت لیزر ماز',
                primary_button_link: '/products/لیزر-ماز',
                secondary_button_text: 'مشخصات فنی',
                secondary_button_link: '/products',
                primary_button_color: '#10b981'
            },
            {
                id: 5,
                theme: 'kids',
                image: '/kids-club-softplay.webp',
                image_mobile: '/kids-club-softplay.webp',
                logo: '/logow.webp',
                title: 'تجهیزات خانه کودک و سافت پلی کودکان',
                subtitle: 'تولید کننده لوازم خانه کودک و وسایل بازی کودکان شهربازی. خرید جرثقیل دستی کودکان و تجهیزات سودآور برای خانه کودک.',
                primary_button_text: 'وسایل خانه کودک',
                primary_button_link: '/contact',
                secondary_button_text: 'لیست تجهیزات',
                secondary_button_link: '/products',
                primary_button_color: '#f59e0b'
            },
            {
                id: 6,
                theme: 'group',
                image: '/group-games-hero.webp',
                image_mobile: '/group-games-hero.webp',
                logo: '/logow.webp',
                title: 'دستگاه های گروهی و بازی های تیمی شهربازی',
                subtitle: 'خرید دستگاه بازی گروهی برای شهربازی سرپوشیده. قیمت دستگاه های گروهی و بازی های تیمی با بازگشت سرمایه سریع.',
                primary_button_text: 'سفارش بازی گروهی',
                primary_button_link: '/products',
                secondary_button_text: 'مشاهده ویدیوها',
                secondary_button_link: '#lasertag',
                primary_button_color: '#8b5cf6'
            },
            {
                id: 7,
                theme: 'investment',
                image: '/investment-park.webp',
                image_mobile: '/investment-park.webp',
                logo: '/logow.webp',
                title: 'مشاوره و راه اندازی شهربازی سرپوشیده',
                subtitle: 'سرمایه لازم برای راه اندازی شهربازی و خرید وسایل شهربازی برای سرمایه گذاری. بورس تجهیزات شهربازی با قیمت کارخانه.',
                primary_button_text: 'مشاوره رایگان سرمایه گذاری',
                primary_button_link: '/contact',
                secondary_button_text: 'طرح های اقتصادی',
                secondary_button_link: '/contact',
                primary_button_color: '#06b6d4'
            }
        ],
        en: [
            { id: 1, theme: 'general', image: '/seo-hero.webp', image_mobile: '/seo-hero.webp', logo: '/logow.webp', title: 'Premium Amusement Equipment Manufacturer', subtitle: 'Best quality indoor and outdoor rides since 2026.', primary_button_text: 'View Products', primary_button_link: '/products' },
            { id: 2, theme: 'lasertag', image: '/laser-tag-profit-hero.webp', image_mobile: '/laser-tag-profit-hero.webp', logo: '/logow.webp', title: 'Professional Laser Tag Gear', subtitle: 'Get the latest wireless laser tag systems.', primary_button_text: 'Shop Now', primary_button_link: '/products' },
            { id: 3, theme: 'horror', image: '/horrorzone.webp', image_mobile: '/horrorzone.webp', logo: '/logow.webp', title: 'Horror Attraction Designer', subtitle: 'Creating the scariest horror experiences worldwide.', primary_button_text: 'Learn More', primary_button_link: '/products' },
            { id: 4, theme: 'lasermaze', image: '/laser-maze-detail.webp', image_mobile: '/laser-maze-detail.webp', logo: '/logow.webp', title: 'Interactive Laser Maze', subtitle: 'Innovative puzzles for amusement parks.', primary_button_text: 'Details', primary_button_link: '/products' },
            { id: 5, theme: 'kids', image: '/kids-club-softplay.webp', image_mobile: '/kids-club-softplay.webp', logo: '/logow.webp', title: 'Kids Club & Soft Play Equipment', subtitle: 'Safe and fun play solutions for children.', primary_button_text: 'Catalog', primary_button_link: '/products' },
            { id: 6, theme: 'group', image: '/group-games-hero.webp', image_mobile: '/group-games-hero.webp', logo: '/logow.webp', title: 'Team Based Arcade Games', subtitle: 'High ROI group gaming machines.', primary_button_text: 'Products', primary_button_link: '/products' },
            { id: 7, theme: 'investment', image: '/investment-park.webp', image_mobile: '/investment-park.webp', logo: '/logow.webp', title: 'Investment & Park Setup', subtitle: 'Expert consultation for your business.', primary_button_text: 'Get Started', primary_button_link: '/contact' }
        ],
        ar: [
            { id: 1, theme: 'general', image: '/seo-hero.webp', image_mobile: '/seo-hero.webp', logo: '/logow.webp', title: 'أكبر مصنع لمعدات الملاهي', subtitle: 'شراء معدات ملاهي داخلية بأسعار تنافسية.', primary_button_text: 'منتجاتنا', primary_button_link: '/products' },
            { id: 2, theme: 'lasertag', image: '/laser-tag-profit-hero.webp', image_mobile: '/laser-tag-profit-hero.webp', logo: '/logow.webp', title: 'معدات ليزر تاغ احترافية', subtitle: 'أحدث تقنيات الليزر للمدن الترفيهية.', primary_button_text: 'اطلب الآن', primary_button_link: '/products' },
            { id: 3, theme: 'horror', image: '/horrorzone.webp', image_mobile: '/horrorzone.webp', logo: '/logow.webp', title: 'تصميم وتشغيل غرف الرعب', subtitle: 'تجربة رعب حقيقية مع سيناريوهات مخصصة.', primary_button_text: 'المزيد', primary_button_link: '/products' },
            { id: 4, theme: 'lasermaze', image: '/laser-maze-detail.webp', image_mobile: '/laser-maze-detail.webp', logo: '/logow.webp', title: 'متاهة الليزر التفاعلية', subtitle: 'ألعاب ذکاء وإثارة للمدن الترفيهیة.', primary_button_text: 'التفاصيل', primary_button_link: '/products' },
            { id: 5, theme: 'kids', image: '/kids-club-softplay.webp', image_mobile: '/kids-club-softplay.webp', logo: '/logow.webp', title: 'معدات رعاية الأطفال واللعب اللين', subtitle: 'حلول آمنة وممتعة لمراکز الأطفال.', primary_button_text: 'کتالوج', primary_button_link: '/products' },
            { id: 6, theme: 'group', image: '/group-games-hero.webp', image_mobile: '/group-games-hero.webp', logo: '/logow.webp', title: 'آلات الألعاب الجماعية', subtitle: 'عائد استثماري عالٍ للألعاب الجماعية.', primary_button_text: 'منتجات', primary_button_link: '/products' },
            { id: 7, theme: 'investment', image: '/investment-park.webp', image_mobile: '/investment-park.webp', logo: '/logow.webp', title: 'الاستثمار وتجهيز المدن الترفيهية', subtitle: 'استشارات احترافية لمشروعك الترفيهي.', primary_button_text: 'ابدأ الآن', primary_button_link: '/contact' }
        ]
    }

    const slides = heroData[currentLocale] || heroData.fa

    const { t, resources } = await initTranslations(currentLocale, i18nNamespaces)

    let newsData = []
    try {
        newsData = await getNewsData({ locale: currentLocale })
        newsData = newsData.filter(item => item.title && item.slug).slice(0, 5)
    } catch (error) { }

    // Enhanced Schema Markup
    const organizationSchema = {
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "فان‌تک - تولید کننده تجهیزات شهربازی",
        "alternateName": "FunTec",
        "url": siteUrl,
        "logo": `${siteUrl}/logo.png`,
        "contactPoint": {
            "@type": "ContactPoint",
            "telephone": "+98-919-460-9590",
            "contactType": "sales",
            "areaServed": "IR",
            "availableLanguage": ["Persian", "English", "Arabic"]
        }
    };

    const localBusinessSchema = {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": "شرکت فان‌تک - بورس تجهیزات شهربازی",
        "image": `${siteUrl}/seo-hero.webp`,
        "telephone": "+98-919-177-1727",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "میدان ولی عصر، نبش خیابان فتحی شقاقی، برج بلورین",
            "addressLocality": "تهران",
            "addressRegion": "تهران",
            "postalCode": "1431714111",
            "addressCountry": "IR"
        },
        "url": `${siteUrl}${getUrl(currentLocale, '')}`,
        "priceRange": "$$$"
    };

    const serviceSchema = {
        "@context": "https://schema.org",
        "@type": "Service",
        "serviceType": "تولید و راه‌اندازی تجهیزات شهربازی",
        "provider": { "@type": "LocalBusiness", "name": "فان‌تک" },
        "areaServed": { "@type": "Country", "name": "Iran" },
        "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "محصولات تفریحی",
            "itemListElement": [
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "خرید لیزرتگ" } },
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "ساخت اتاق فرار" } },
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "تجهیزات شهربازی سرپوشیده" } }
            ]
        }
    };

    return (
        <TranslationsProvider
            namespaces={i18nNamespaces}
            locale={currentLocale}
            resources={resources}
        >
            <main className="home2-container park" id="park-top" itemScope itemType="https://schema.org/WebPage">

                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify([
                            organizationSchema,
                            localBusinessSchema,
                            serviceSchema
                        ])
                    }}
                />
                <Navbar2 locale={currentLocale} />

                <article>
                    <div className="park-stage">
                    <LandingMotion locale={currentLocale}/>
                    <HeroSlider slides={slides} locale={currentLocale} />
                    </div>
                    <Showcase locale={currentLocale} />

                    {/* Video Section */}
                    <VideoSection locale={currentLocale} />

                    {/* About Section */}
                    <AboutSection locale={currentLocale} />

                    {/* Products Section */}
                    <section aria-labelledby="products-heading">
                        <h2 id="products-heading" className="sr-only">لیست تجهیزات شهربازی و لیزرتگ</h2>
                        <ProductsSection locale={currentLocale} />
                    </section>

                    {/* News Section */}
                    <section aria-labelledby="news-heading">
                        <h2 id="news-heading" className="sr-only">آخرین اخبار صنعت شهربازی</h2>
                        <NewsGrid locale={currentLocale} initialNews={newsData} />
                    </section>

                    {/* FAQ Section */}
                    <FAQSection locale={currentLocale} />

                    {/* Core SEO Content - 2000+ Words */}
                    <SEOContentSection locale={currentLocale} />

                    {/* Contact Section */}
                    <ContactSection locale={currentLocale} />
                </article>
            </main>
        </TranslationsProvider>
    )
}
