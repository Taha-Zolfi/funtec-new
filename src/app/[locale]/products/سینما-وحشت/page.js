import HorrorCinemaPage from './HorrorCinemaPage'
import initTranslations from '../../../i18n'
import TranslationsProvider from '../../../components/TranslationsProvider'
import Detail, { detailMetadata } from '../_detail/Detail'
import { siteUrl, getUrl } from '@/lib/utils'

const i18nNamespaces = ['common', 'home', 'products']

export async function generateMetadata({ params }) {
  const { locale } = await params
  return detailMetadata(locale, 'سینما-وحشت', await originalMetadata({ params }))
}

async function originalMetadata({ params }) {
  const { locale } = await params

  const metadata = {
    fa: {
      title: 'خرید و راه‌اندازی سینما وحشت (۱۴۰۵) | تجهیزات سینما ترسناک حرفه‌ای | فان‌تک',
      description: 'تولید کننده سیستم سینما وحشت با تجهیزات اختصاصی. لیست قیمت ۱۴۰۵، طراحی فضای تاریک، صندلی‌های ارتعاشی و سیستم صوتی فراگیر با گارانتی ۱ ساله و پشتیبانی کامل.',
      keywords: 'سینما وحشت, سینما ترسناک, خرید سینما وحشت, فروش سینما وحشت, تجهیزات سینما وحشت, راه‌اندازی سینما وحشت, نصب سینما وحشت, طراحی سینما وحشت, سینما 4D, سینما 5D, سینمای تعاملی, صندلی ارتعاشی, سیستم صوتی سینما, پروژکتور سینما, سینما وحشت حرفه‌ای, سینما وحشت شهربازی, سینما وحشت مرکز تفریحی, فان‌تک',
    },
    en: {
      title: 'Buy & Setup Horror Cinema | Professional Scary Cinema Equipment | Price & Free Consultation - FunTec',
      description: 'Complete horror cinema system sale and setup with customized equipment. Dark space design, vibrating seats, and custom surround audio with 1-year warranty.',
      keywords: 'horror cinema, scary cinema, buy horror cinema, horror cinema equipment, horror cinema setup, horror cinema installation, horror cinema design, 4D cinema, 5D cinema, interactive cinema, vibrating seats, cinema audio system, cinema projector, professional horror cinema, horror cinema amusement park, horror cinema entertainment center, funtec',
    },
    ar: {
      title: 'شراء وإعداد سينما الرعب | معدات السينما المخيفة الاحترافية | السعر والاستشارة المجانية - فانتك',
      description: 'بيع وإعداد نظام سينما الرعب الكامل مع معدات مخصصة. مزيج من السينما والتجربة المخيفة، تصميم مساحة مظلمة، مقاعد تهتز، نظام صوتي محيطي مخصص، إضاءة مخيفة ومحتوى حصري من فانتك. نظام آمن ومسيطر عليه لخلق تجربة مثيرة. التصميم والتركيب بواسطة فانتك. ضمان لمدة سنة واحدة ودعم كامل.',
      keywords: 'سينما الرعب, سينما مخيفة, شراء سينما الرعب, معدات سينما الرعب, إعداد سينما الرعب, تركيب سينما الرعب, تصميم سينما الرعب, سينما 4D, سينما 5D, سينما تفاعلية, مقاعد تهتز, نظام صوتي السينما, جهاز عرض السينما, سينما الرعب الاحترافية, سینما الرعب الملاهي, سينما الرعب مركز الترفيه, مشاهدة أفلام الرعب, تجربة سينمائية مخيفة, تأثيرات سينمائية, سينما الرعب إيران, سينما الرعب طهران, فانتك, معدات سينما الرعب',
    }
  }

  const meta = metadata[locale] || metadata.fa

  return {
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    alternates: {
      canonical: getUrl(locale, '/products/سینما-وحشت'),
      languages: {
        'fa-IR': '/products/سینما-وحشت',
        'en-US': '/en/products/سینما-وحشت',
        'ar-AE': '/ar/products/سینما-وحشت',
      },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: getUrl(locale, '/products/سینما-وحشت'),
      siteName: 'فان‌تک | FunTec',
      images: [
        {
          url: '/horrorcinema.webp',
          width: 1200,
          height: 630,
          alt: meta.title,
        },
      ],
      locale: locale === 'fa' ? 'fa_IR' : locale === 'en' ? 'en_US' : 'ar_AE',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
      images: ['/horrorcinema.webp'],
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

    other: {
      'product:price:currency': locale === 'fa' ? 'IRR' : 'USD',
      'product:price:amount': locale === 'fa' ? '50000000' : '1200',
      'article:published_time': '2024-01-01T00:00:00+00:00',
      'article:modified_time': new Date().toISOString(),
    },
  }
}

export default async function HorrorCinemaProductPage({ params }) {
  const { locale } = await params
  const { resources } = await initTranslations(locale, i18nNamespaces)

  return (
    <TranslationsProvider
      namespaces={i18nNamespaces}
      locale={locale}
      resources={resources}
    >
      <Detail slug="سینما-وحشت" locale={locale}>
        <HorrorCinemaPage locale={locale} />
      </Detail>
    </TranslationsProvider>
  )
}




