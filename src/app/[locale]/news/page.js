import { getCustomNewsSync } from '@/lib/staticContent'
import News from './News'
import initTranslations from '../../i18n'
import TranslationsProvider from '../../components/TranslationsProvider'
import Navbar2 from '../home2/Navbar2'
import { getNewsData } from '@/lib/data'
import { siteUrl, getUrl } from '@/lib/utils'
import Script from 'next/script'

export async function generateMetadata({ params }) {
  const { locale } = await params

  const titles = {
    fa: 'اخبار و مقالات فان تک | آخرین اخبار تجهیزات شهربازی، لیزرتگ و اتاق فرار',
    en: 'Funtec News & Articles | Latest News on Amusement Park Equipment, Laser Tag & Escape Rooms',
    ar: 'أخبار ومقالات فان تك | آخر الأخبار حول معدات الملاهي وليزر تاج وغرف الهروب'
  }

  const descriptions = {
    fa: 'آخرین اخبار، مقالات و راهنماهای تخصصی درباره تجهیزات شهربازی، لیزرتگ، لیزرماز، اتاق فرار، حریم وحشت، راه‌اندازی مراکز تفریحی، بازی‌های واقعیت مجازی VR و تجهیزات بازی تعاملی. به‌روزترین اطلاعات صنعت سرگرمی و تفریحات.',
    en: 'Latest news, articles and expert guides about amusement park equipment, laser tag, laser maze, escape rooms, horror zones, entertainment center setup, VR virtual reality games and interactive gaming equipment. The latest information on entertainment and recreation industry.',
    ar: 'آخر الأخبار والمقالات والأدلة المتخصصة حول معدات الملاهي وليزر تاج ومتاهة الليزر وغرف الهروب ومناطق الرعب وإعداد مراكز الترفيه وألعاب الواقع الافتراضي VR ومعدات الألعاب التفاعلية. أحدث المعلومات حول صناعة الترفيه والترفيه.'
  }

  const canonical = `${siteUrl}${getUrl(locale, '/news')}`

  return {
    title: titles[locale] || titles.fa,
    description: descriptions[locale] || descriptions.fa,
    alternates: {
      canonical: canonical,
      languages: {
        'fa-IR': `${siteUrl}/news`,
        'en-US': `${siteUrl}/en/news`,
        'ar-AE': `${siteUrl}/ar/news`,
      },
    },
    keywords: locale === 'fa'
      ? 'اخبار شهربازی, مقالات لیزرتگ, راهنمای راه اندازی شهربازی, قیمت تجهیزات شهربازی ۱۴۰۵, فروش وسایل شهربازی, فان تک'
      : 'amusement park news, laser tag articles, amusement park setup guide, amusement equipment price list, funtec',
    openGraph: {
      title: titles[locale] || titles.fa,
      description: descriptions[locale] || descriptions.fa,
      url: canonical,
      type: 'website',
      locale: locale === 'fa' ? 'fa_IR' : locale === 'en' ? 'en_US' : 'ar_SA',
    }
  }
}

export const revalidate = 3600

const i18nNamespaces = ['common', 'news']

export async function generateStaticParams() {
  const supportedLngs = ['fa', 'en', 'ar']
  return supportedLngs.map((lang) => ({ locale: lang }))
}

export default async function NewsPage({ params }) {
  const { locale } = await params
  const { resources } = await initTranslations(locale, i18nNamespaces)

  let newsData = []
  try {
    if (process.env.DATABASE_URL) newsData = await getNewsData({ locale })
  } catch (error) {
    console.error("Error fetching news on server:", error.message)
  }

  if (!newsData.length) newsData = getCustomNewsSync(locale)

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": locale === 'fa' ? "خانه" : locale === 'en' ? "Home" : "الرئيسية",
        "item": `${siteUrl}${getUrl(locale, '')}`
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": locale === 'fa' ? "اخبار" : locale === 'en' ? "News" : "الأخبار",
        "item": `${siteUrl}${getUrl(locale, '/news')}`
      }
    ]
  }

  const newsArticleSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": locale === 'fa' ? "اخبار و مقالات فان تک" : locale === 'en' ? "Funtec News & Articles" : "أخبار ومقالات فان تك",
    "description": locale === 'fa'
      ? "آخرین اخبار و مقالات تخصصی درباره تجهیزات شهربازی، لیزرتگ، اتاق فرار و مراکز تفریحی"
      : locale === 'en'
        ? "Latest news and expert articles about amusement park equipment, laser tag, escape rooms and entertainment centers"
        : "آخر الأخبار والمقالات المتخصصة حول معدات الملاهي وليزر تاج وغرف الهروب ومراكز الترفيه",
    "url": `${siteUrl}${getUrl(locale, '/news')}`,
    "publisher": {
      "@type": "Organization",
      "name": "فان تک",
      "logo": {
        "@type": "ImageObject",
        "url": "https://funtec.ir/logo.png"
      }
    }
  }

  return (
    <TranslationsProvider
      namespaces={i18nNamespaces}
      locale={locale}
      resources={resources}
    >
      <main className="news-page-container">
        <Script
          id="breadcrumb-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbSchema)
          }}
        />
        <Script
          id="news-article-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(newsArticleSchema)
          }}
        />
        <Navbar2 locale={locale} />
        <News initialNews={newsData} locale={locale} />
      </main>
    </TranslationsProvider>
  )
}


