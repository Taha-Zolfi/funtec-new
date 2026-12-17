import { getCatalogue } from '@/lib/catalogue'
import Products from './Products'
import initTranslations from '../../i18n'
import TranslationsProvider from '../../components/TranslationsProvider'
import Navbar2 from '../home2/Navbar2'
import { getProductsData } from '@/lib/data'
import { siteUrl, getUrl } from '@/lib/utils'
import Script from 'next/script'

export async function generateMetadata({ params }) {
  const { locale } = await params

  // استراتژی سئو: تبدیل صفحه محصولات به "صفحه پیلار" برای خرید و قیمت
  const titles = {
    fa: 'خرید دستگاه بازی گروهی و تجهیزات شهربازی | لیست قیمت ۱۴۰۵',
    en: 'Buy Group Game Machines & Amusement Park Equipment | 2026 Price List',
    ar: 'شراء آلات الألعاب الجماعية ومعدات الملاهي | قائمة أسعار 2026'
  }

  const descriptions = {
    fa: 'بزرگترین مرکز فروش و خرید دستگاه بازی گروهی و تجهیزات شهربازی سرپوشیده. مشاهده قیمت انواع بازی های گروهی شهربازی و تفریحات تیمی با گارانتی فان‌تک.',
    en: 'Leading supplier for group game machines and indoor amusement equipment. Check prices for team games and group activities with FunTec warranty.',
    ar: 'المورد الرائد لآلات الألعاب الجماعية ومعدات الملاهي الداخلية. تحقق من أسعار الألعاب الجماعية والأنشطة الجماعية بضمان فان تك.'
  }

  const canonical = `${siteUrl}${getUrl(locale, '/products')}`

  return {
    title: titles[locale] || titles.fa,
    description: descriptions[locale] || descriptions.fa,
    keywords: locale === 'fa'
      ? ['بازی های گروهی شهربازی', 'تجهیزات شهربازی', 'خرید دستگاه بازی گروهی', 'قیمت دستگاه بازی گروهی', 'تولید کننده تجهیزات شهربازی', 'وسایل شهربازی سرپوشیده', 'لیست قیمت تجهیزات شهربازی']
      : ['buy group game machines', 'amusement park equipment', 'playground equipment prices'],
    openGraph: {
      title: titles[locale] || titles.fa,
      description: descriptions[locale] || descriptions.fa,
      type: 'website',
      locale: locale === 'fa' ? 'fa_IR' : locale === 'en' ? 'en_US' : 'ar_SA',
      url: canonical,
      images: [
        {
          url: 'https://funtec.ir/products-og.jpg',
          width: 1200,
          height: 630,
          alt: 'Funtec Product Catalog',
        }
      ]
    },
    alternates: {
      canonical: canonical,
      languages: {
        'fa-IR': `${siteUrl}/products`,
        'en-US': `${siteUrl}/en/products`,
        'ar-AE': `${siteUrl}/ar/products`,
      },
    }
  }
}

export const revalidate = 3600

const i18nNamespaces = ['common', 'products']

export async function generateStaticParams() {
  const supportedLngs = ['fa', 'en', 'ar']
  return supportedLngs.map((lang) => ({ locale: lang }))
}

export default async function ProductsPage({ params }) {
  const { locale } = await params
  const { resources } = await initTranslations(locale, i18nNamespaces)

  let productsData = []
  try {
    if (process.env.DATABASE_URL) productsData = await getProductsData({ locale })
  } catch (error) {
    console.error("Error fetching products on server:", error.message)
  }

  if (!productsData.length) productsData = getCatalogue(locale)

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
        "name": locale === 'fa' ? "محصولات" : locale === 'en' ? "Products" : "المنتجات",
        "item": `${siteUrl}${getUrl(locale, '/products')}`
      }
    ]
  }

  return (
    <TranslationsProvider
      namespaces={i18nNamespaces}
      locale={locale}
      resources={resources}
    >
      <main className="products-main-layout">
        <Script
          id="breadcrumb-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbSchema)
          }}
        />
        <Navbar2 locale={locale} />
        <Products initialProducts={productsData} locale={locale} />
      </main>
    </TranslationsProvider>
  )
}
