import HorrorZonePage from './HorrorZonePage'
import initTranslations from '../../../i18n'
import TranslationsProvider from '../../../components/TranslationsProvider'
import Detail, { detailMetadata } from '../_detail/Detail'
import { siteUrl, getUrl } from '@/lib/utils'

const i18nNamespaces = ['common', 'home', 'products']

export async function generateMetadata({ params }) {
  const { locale } = await params
  return detailMetadata(locale, 'حریم-وحشت', await originalMetadata({ params }))
}

async function originalMetadata({ params }) {
  const { locale } = await params

  const titles = {
    fa: 'خرید و راه‌اندازی حریم وحشت و کلبه وحشت (۱۴۰۵) | قیمت تونل وحشت شهربازی | فان‌تک',
    en: 'Buy Horror Zone & Horror Cabin 2026 | Horror Tunnel Setup & Price | FunTec',
    ar: 'شراء وإعداد منطقة الرعب وكوخ الرعب 2026 | إعداد نفق الرعب والسعر | فانتك'
  }

  const descriptions = {
    fa: 'تولید کننده تخصصی کلبه وحشت و تونل وحشت شهربازی. لیست قیمت ۱۴۰۵، خرید تجهیزات انیماترونیک و ساخت حریم وحشت با گارانتی طلایی ۱۸ ماهه و مشاوره رایگان.',
    en: 'Professional manufacturer of Horror Cabins and Horror Tunnels in Iran. 2026 Price List, buy animatronic equipment, construction cost of professional Horror Zones with 18-month Golden Warranty. Free consultation.',
    ar: 'الشركة المصنعة المحترفة لأكواخ الرعب وأنفاق الرعب في إيران. قائمة أسعار 2026، شراء معدات أنيماترونيك، تكلفة بناء مناطق الرعب الاحترافية مع ضمان ذهبي لمدة 18 شهراً. استشارة مجانية.'
  }

  const keywords = {
    fa: 'حریم وحشت, تولید کننده کلبه وحشت, خرید کلبه وحشت, قیمت کلبه وحشت, فروش کلبه وحشت, تونل وحشت شهربازی, تولید کننده تونل وحشت, قیمت تونل وحشت, خرید تونل وحشت, حریم وحشت شهربازی, دستگاه حریم وحشت, ساخت کلبه وحشت, هزینه ساخت تونل وحشت, خرید حریم وحشت, قیمت تجهیزات اتاق وحشت, راه‌اندازی تونل وحشت, طراحی قلعه وحشت, تجهیزات انیماترونیک, ساخت اتاق فرار ترسناک, حریم وحشت تهران, درآمد اتاق وحشت, وسایل شهربازی ترسناک, فان تک',
    en: 'buy horror zone, horror cabin manufacturer, buy horror cabin, horror cabin price, horror tunnel price, horror tunnel cost, setup horror tunnel, horror castle design, animatronic equipment, FunTec',
    ar: 'شراء منطقة الرعب, مصنع كوخ الرعب, سعر كوخ الرعب, إعداد نفق الرعب, تصميم قلعة الرعب, معدات أنيماترونيك, فانتك'
  }

  return {
    title: titles[locale] || titles.fa,
    description: descriptions[locale] || descriptions.fa,
    keywords: keywords[locale] || keywords.fa,
    alternates: {
      canonical: getUrl(locale, '/products/حریم-وحشت'),
      languages: {
        'fa-IR': '/products/حریم-وحشت',
        'en-US': '/en/products/حریم-وحشت',
        'ar-AE': '/ar/products/حریم-وحشت',
      },
    },
    openGraph: {
      title: titles[locale] || titles.fa,
      description: descriptions[locale] || descriptions.fa,
      url: getUrl(locale, '/products/حریم-وحشت'),
      siteName: 'فان‌تک | FunTec',
      images: [
        {
          url: '/horrorzone.webp',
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
      images: ['/horrorzone.webp'],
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

export default async function HorrorZoneProductPage({ params }) {
  const { locale } = await params
  const { resources } = await initTranslations(locale, i18nNamespaces)

  return (
    <TranslationsProvider
      namespaces={i18nNamespaces}
      locale={locale}
      resources={resources}
    >
      <Detail slug="حریم-وحشت" locale={locale}>
        <HorrorZonePage locale={locale} />
      </Detail>
    </TranslationsProvider>
  )
}
