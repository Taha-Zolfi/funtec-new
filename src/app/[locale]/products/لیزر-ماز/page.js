import LaserMazePage from './LaserMazePage'
import initTranslations from '../../../i18n'
import TranslationsProvider from '../../../components/TranslationsProvider'
import Detail, { detailMetadata } from '../_detail/Detail'
import { siteUrl, getUrl } from '@/lib/utils'

const i18nNamespaces = ['common', 'home', 'products']

export async function generateMetadata({ params }) {
  const { locale } = await params
  return detailMetadata(locale, 'لیزر-ماز', await originalMetadata({ params }))
}

async function originalMetadata({ params }) {
  const { locale } = await params

  const metadata = {
    fa: {
      title: 'خرید دستگاه لیزر ماز (۱۴۰۵) | قیمت و راه‌اندازی لیزرماز شهربازی | فان‌تک',
      description: 'تولید کننده برتر دستگاه لیزر ماز در ایران. لیست قیمت ۱۴۰۵، فروش تجهیزات لیزرماز با گارانتی طلایی، نصب سریع و مشاوره رایگان راه‌اندازی در مراکز تفریحی.',
      keywords: 'تولید کننده لیزر ماز, خرید لیزر ماز, قیمت لیزر ماز, فروش لیزر ماز, دستگاه لیزر ماز, تجهیزات لیزر ماز, لیزر ماز شهربازی, لیزر ماز تجاری, لیزر ماز حرفه ای, راه اندازی لیزر ماز, هزینه ساخت لیزر ماز, لیزرماز, لیزرماز بازی, تجهیزات لیزرماز, نصب لیزرماز, طراحی لیزرماز, لیزرماز حرفه‌ای, لیزرماز شهربازی, بازی لیزری, عبور از پرتو لیزری, فان‌تک',
    },
    en: {
      title: 'Buy & Setup Laser Maze Game | Professional Laser Maze Equipment | Price & Free Consultation - FunTec',
      description: 'Complete laser maze game system sale and setup with customized professional equipment. Exciting interactive game with three difficulty levels, flexible layout, lighting and sound effects. Safe and secure system for all ages. Design and installation by FunTec. 1-year warranty and full support.',
      keywords: 'laser maze, laser maze game, buy laser maze, laser maze equipment, laser maze setup, laser maze installation, laser maze design, laser maze room, laser maze system, professional laser maze, laser maze entertainment center, laser maze amusement park, laser combat game, interactive game, challenge game, physical mental game, laser maze iran, laser maze tehran, funtec, laser maze equipment, laser maze arena, laser maze business',
    },
    ar: {
      title: 'شراء وإعداد لعبة متاهة الليزر | معدات متاهة الليزر الاحترافية | السعر والاستشارة المجانية - فانتك',
      description: 'بيع وإعداد نظام لعبة متاهة الليزر الكامل مع معدات احترافية مخصصة. لعبة تفاعلية مثيرة مع ثلاثة مستويات صعوبة، تخطيط مرن، إضاءة وتأثيرات صوتية. نظام آمن لجميع الأعمار. التصميم والتركيب بواسطة فانتك. ضمان لمدة سنة واحدة ودعم كامل.',
      keywords: 'متاهة الليزر, لعبة متاهة الليزر, شراء متاهة الليزر, معدات متاهة الليزر, إعداد متاهة الليزر, تركيب متاهة الليزر, تصميم متاهة الليزر, غرفة متاهة الليزر, نظام متاهة الليزر, متاهة الليزر الاحترافية, متاهة الليزر مركز الترفيه, متاهة الليزر الملاهي, لعبة ليزر تفاعلية, لعبة تحدي, لعبة جسدية عقلية, متاهة الليزر إيران, متاهة الليزر طهران, فانتك, معدات متاهة الليزر, ساحة متاهة الليزر',
    }
  }

  const meta = metadata[locale] || metadata.fa

  return {
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    alternates: {
      canonical: getUrl(locale, '/products/لیزر-ماز'),
      languages: {
        'fa-IR': '/products/لیزر-ماز',
        'en-US': '/en/products/لیزر-ماز',
        'ar-AE': '/ar/products/لیزر-ماز',
      },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: getUrl(locale, '/products/لیزر-ماز'),
      siteName: 'فان‌تک | FunTec',
      images: [
        {
          url: '/lasermaze.webp',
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
      images: ['/lasermaze.webp'],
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
      'product:price:amount': locale === 'fa' ? '40000000' : '1000',
      'article:published_time': '2024-01-01T00:00:00+00:00',
      'article:modified_time': new Date().toISOString(),
    },
  }
}

export default async function LaserMazeProductPage({ params }) {
  const { locale } = await params
  const { resources } = await initTranslations(locale, i18nNamespaces)

  return (
    <TranslationsProvider
      namespaces={i18nNamespaces}
      locale={locale}
      resources={resources}
    >
      <Detail slug="لیزر-ماز" locale={locale}>
        <LaserMazePage locale={locale} />
      </Detail>
    </TranslationsProvider>
  )
}
