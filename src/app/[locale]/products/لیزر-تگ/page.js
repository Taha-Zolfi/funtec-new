import LaserTagPage from './LaserTagPage'
import initTranslations from '../../../i18n'
import TranslationsProvider from '../../../components/TranslationsProvider'
import Detail, { detailMetadata } from '../_detail/Detail'
import { siteUrl, getUrl } from '@/lib/utils'

const i18nNamespaces = ['common', 'home', 'products']

export async function generateMetadata({ params }) {
  const { locale } = await params
  return detailMetadata(locale, 'لیزر-تگ', await originalMetadata({ params }))
}

async function originalMetadata({ params }) {
  const { locale } = await params

  const titles = {
    fa: 'خرید تجهیزات لیزرتگ (۱۴۰۵) | قیمت و راه‌اندازی باشگاه لیزر تگ | فان‌تک',
    en: 'Buy Laser Tag Equipment 2026 | Laser Tag Arena Setup & Price | FunTec',
    ar: 'شراء معدات ليزر تاغ 2026 | إعداد ساحة ليزر تاغ والسعر | فانتك'
  }

  const descriptions = {
    fa: 'خرید تجهیزات لیزرتگ با قیمت کارخانه. تولید کننده برتر دستگاه لیزر تگ در ایران. مشاوره رایگان راه‌اندازی باشگاه، طراحی آرنا و گارانتی طلایی تعویض قطعات.',
    en: 'Buy Laser Tag equipment at factory prices. Top manufacturer in Iran. Free arena setup consultation, professional design, and golden warranty.',
    ar: 'شراء معدات ليزر تاغ بأسعار المصنع. أفضل مصنع في إيران. استشارة مجانية لإعداد الساحة وضمان ذهبي.'
  }

  const keywords = {
    fa: 'تولید کننده لیزرتگ, فروشنده لیزرتگ, خرید لیزرتگ, قیمت لیزرتگ, تجهیزات لیزرتگ, دستگاه لیزرتگ, خرید تجهیزات لیزرتگ, قیمت تجهیزات لیزرتگ, تولید کننده تجهیزات لیزرتگ, فروش تجهیزات لیزرتگ, بازی لیزری شهربازی, قیمت بازی لیزری, خرید بازی لیزری, لیزرتگ سالنی, لیزرتگ سرپوشیده, لیزرتگ تجاری, لیزرتگ حرفه ای, راه اندازی لیزرتگ, هزینه راه اندازی لیزرتگ, لیزرتگ برای شهربازی, لیزرتگ برای خانه کودک, فان تک',
    en: 'laser tag manufacturer, buy laser tag, laser tag equipment price, setup laser tag arena, laser tag gear, laser gun, laser tag vest, laser tag cost, laser tag manufacturer, FunTec',
    ar: 'شراء ليزر تاغ, سعر معدات ليزر تاغ, إعداد ليزر تاغ, معدات ليزر تاغ, بندقية ليزر, سترة ليزر تاغ, تكلفة ليزر تاغ, فانتك'
  }

  return {
    title: titles[locale] || titles.fa,
    description: descriptions[locale] || descriptions.fa,
    keywords: keywords[locale] || keywords.fa,
    alternates: {
      canonical: getUrl(locale, '/products/لیزر-تگ'),
      languages: {
        'fa-IR': '/products/لیزر-تگ',
        'en-US': '/en/products/لیزر-تگ',
        'ar-AE': '/ar/products/لیزر-تگ',
      },
    },
    openGraph: {
      title: titles[locale] || titles.fa,
      description: descriptions[locale] || descriptions.fa,
      url: getUrl(locale, '/products/لیزر-تگ'),
      siteName: 'فان‌تک | FunTec',
      images: [
        {
          url: '/seo-lasertag.webp', // Using the new high-quality image
          width: 1200,
          height: 630,
          alt: titles[locale] || titles.fa,
        },
      ],
      locale: locale === 'fa' ? 'fa_IR' : locale === 'en' ? 'en_US' : 'ar_AE',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: titles[locale] || titles.fa,
      description: descriptions[locale] || descriptions.fa,
      images: ['/seo-lasertag.webp'],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  }
}

export default async function LaserTagProductPage({ params }) {
  const { locale } = await params
  const { resources } = await initTranslations(locale, i18nNamespaces)

  return (
    <TranslationsProvider
      namespaces={i18nNamespaces}
      locale={locale}
      resources={resources}
    >
      <Detail slug="لیزر-تگ" locale={locale}>
        <LaserTagPage locale={locale} />
      </Detail>
    </TranslationsProvider>
  )
}
