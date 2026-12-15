import './UnifiedSection.css'
import HeroSlider from './HeroSlider'
import NewsGrid from './NewsGrid'
import AboutSection from './AboutSection'
import ProductsSection from './ProductsSection'
import VideoSection from './VideoSection'
import FAQSection from './FAQSection'
import ContactSection from './ContactSection'
import SEOContentSection from './SEOContentSection'
import Navbar2 from './Navbar2'
import Script from 'next/script'
import initTranslations from '../../i18n'
import TranslationsProvider from '../../components/TranslationsProvider'
import { getNewsData } from '@/lib/data'
import { getDb } from '@/lib/db'
import './page.css'

const i18nNamespaces = ['common', 'contact', 'home']

export async function generateMetadata({ params }) {
  const { locale } = await params

  const titles = {
    fa: 'فان تک (FunTec) | تولید کننده تجهیزات شهربازی، لیزرتگ و اتاق فرار ۱۴۰۵',
    en: 'FunTec | Amusement Equipment Manufacturer, Laser Tag & Escape Room 2026',
    ar: 'فان تك (FunTec) | الشركة المصنعة لمعدات الملاهي ومعدات ليزر تاج 2026'
  }

  const descriptions = {
    fa: 'فان تک بزرگترین تولیدکننده تجهیزات مدرن شهربازی، لیزرتگ و اتاق فرار در ایران. مشاوره رایگان راه‌اندازی مرکز تفریحی، لیست قیمت ۱۴۰۵، گارانتی طلایی محصولات و خرید مستقیم از کارخانه.',
    en: 'FunTec is the leading manufacturer of modern amusement equipment, laser tag, and escape rooms. Free startup consultation, 2026 price list, golden product warranty, and factory-direct sales.',
    ar: 'فان تك هي الشركة الرائدة في تصنيع معدات الملاهي الحديثة وليزر تاج وغرف الهروب. استشارة مجانية للتأسيس، قائمة أسعار 2026، وضمان ذهبي للمنتجات، والبيع المباشر من المصنع.'
  }

  const siteUrl = 'https://funtec.ir'
  const canonical = `${siteUrl}/${locale}/home2`

  return {
    title: titles[locale] || titles.fa,
    description: descriptions[locale] || descriptions.fa,
    alternates: {
      canonical: canonical,
      languages: {
        'fa-IR': `${siteUrl}/fa/home2`,
        'en-US': `${siteUrl}/en/home2`,
        'ar-SA': `${siteUrl}/ar/home2`,
      },
    },
    keywords: locale === 'fa'
      ? 'خرید تجهیزات لیزر تگ، سیستم لیزر تگ، قیمت لیزر تگ، فروش لیزر تگ، طراحی اتاق فرار، ساخت اتاق فرار، تجهیزات شهربازی، لیست قیمت ۱۴۰۵، لیزرماز، حاکمیت وحشت، راه‌اندازی شهربازی سرپوشیده، مرکز تفریحی مدرن، فان تک، FunTec'
      : 'buy laser tag equipment, amusement park equipment manufacturer, escape room design, laser maze system, setup indoor amusement park, entertainment center furniture, FunTec, amusement equipment 2026',
    openGraph: {
      title: titles[locale] || titles.fa,
      description: descriptions[locale] || descriptions.fa,
      url: canonical,
      siteName: 'FunTec',
      images: [
        {
          url: `${siteUrl}/logo.png`,
          width: 800,
          height: 600,
          alt: 'FunTec logo',
        },
      ],
      type: 'website',
      locale: locale === 'fa' ? 'fa_IR' : locale === 'en' ? 'en_US' : 'ar_SA',
    }
  }
}

async function getHeroSlides(locale) {
  if (!process.env.DATABASE_URL) return []
  try {
    const db = await getDb()
    const query = `
      SELECT 
        hs.id, hs.image, hs.image_mobile, hs.logo, hs.sort_order, hs.is_active, hs.created_at,
        hs.primary_button_style, hs.secondary_button_style,
        hs.primary_button_color, hs.secondary_button_color,
        hst.title, hst.subtitle,
        hst.primary_button_text, hst.primary_button_link,
        hst.secondary_button_text, hst.secondary_button_link,
        hst.locale
      FROM hero_slides hs
      LEFT JOIN hero_slide_translations hst ON hs.id = hst.slide_id AND hst.locale = ?
      WHERE hs.is_active = 1
      ORDER BY hs.sort_order ASC, hs.id ASC
    `
    const rows = await db.all(query, [locale])
    return rows || []
  } catch (error) {
    console.error('Error fetching hero slides directly:', error)
    return []
  }
}

export default async function Home2({ params }) {
  const { locale } = await params
  const currentLocale = locale || 'fa'
  const slides = await getHeroSlides(currentLocale)
  const { t, resources } = await initTranslations(currentLocale, i18nNamespaces)

  // دریافت داده‌های خبری در server-side
  let newsData = []
  try {
    newsData = await getNewsData({ locale: currentLocale })
    newsData = newsData
      .filter(item => item.title && item.slug)
      .slice(0, 5)
  } catch (error) {
    console.error("Error fetching news on server:", error.message)
  }

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "فان‌تک - تولید کننده تجهیزات شهربازی",
    "alternateName": "FunTec",
    "url": "https://funtec.ir",
    "logo": "https://funtec.ir/logo.png",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+98-919-460-9590",
      "contactType": "sales",
      "areaServed": "IR",
      "availableLanguage": ["Persian", "English", "Arabic"]
    },
    "sameAs": [
      "https://www.instagram.com/funtec.ir",
      "https://t.me/funtec_ir"
    ]
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "شرکت فان‌تک",
    "image": "https://funtec.ir/logo.png",
    "telephone": "+98-919-177-1727",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "میدان ولی عصر، نبش خیابان فتحی شقاقی، برج بلورین",
      "addressLocality": "تهران",
      "postalCode": "1111111111",
      "addressCountry": "IR"
    },
    "url": "https://funtec.ir",
    "priceRange": "$$$",
    "openingHoursSpecification": [{
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday"],
      "opens": "09:00",
      "closes": "18:00"
    }, {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Thursday"],
      "opens": "09:00",
      "closes": "14:00"
    }]
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "فان تک",
    "url": "https://funtec.ir",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://funtec.ir/fa/news?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "خانه",
        "item": "https://funtec.ir/fa"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "نسخه جدید - Home 2",
        "item": "https://funtec.ir/fa/home2"
      }
    ]
  };

  const faqs = t('home:faqs', { returnObjects: true });
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": Array.isArray(faqs) ? faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    })) : []
  };

  return (
    <TranslationsProvider
      namespaces={i18nNamespaces}
      locale={currentLocale}
      resources={resources}
    >
      <main className="home2-container" itemScope itemType="https://schema.org/WebPage">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              organizationSchema,
              localBusinessSchema,
              websiteSchema,
              breadcrumbSchema,
              faqSchema
            ])
          }}
        />
        <Navbar2 locale={currentLocale} />
        {slides.length ? <HeroSlider slides={slides} locale={currentLocale} /> : <h1 className="sr-only">FunTec</h1>}

        {/* بخش اخبار - Rockstar Style */}
        <NewsGrid locale={currentLocale} initialNews={newsData} />

        {/* بخش درباره ما */}
        <AboutSection locale={currentLocale} />

        {/* بخش محصولات */}
        <ProductsSection locale={currentLocale} />

        {/* بخش ویدیو لیزر تگ */}
        <VideoSection locale={currentLocale} />

        {/* بخش پرسش های پر تکرار */}
        <FAQSection locale={currentLocale} />

        {/* بخش محتوا جهت سئو */}
        <SEOContentSection locale={currentLocale} />

        {/* بخش تماس */}
        <ContactSection locale={currentLocale} />
      </main>
    </TranslationsProvider>
  )
}
