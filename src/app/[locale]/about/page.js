import AboutPage from './About'
import initTranslations from '../../i18n'
import TranslationsProvider from '../../components/TranslationsProvider'
import Navbar2 from '../home2/Navbar2'
import { getUrl } from '@/lib/utils'

const i18nNamespaces = ['common', 'about', 'home', 'products']

export async function generateMetadata({ params }) {
  const { locale } = await params

  const titles = {
    fa: 'درباره فان‌تک | تولید کننده تجهیزات شهربازی و بازی های گروهی در ایران',
    en: 'About FunTec | Manufacturer of Amusement Park Equipment & Group Games in Iran',
    ar: 'عن فانتك | شركة مصنعة لمعدات مدينة الملاهي والألعاب الجماعية في إيران'
  }

  const descriptions = {
    fa: 'فان‌تک بزرگترین تولید کننده تجهیزات شهربازی در ایران با بیش از ۱۵ سال تجربه. تولید کننده لیزرتگ، لیزر ماز، کلبه وحشت، خانه کودک و بازی های گروهی شهربازی. خرید تجهیزات شهربازی با قیمت کارخانه و گارانتی معتبر.',
    en: 'FunTec is the largest manufacturer of amusement park equipment in Iran with over 15 years of experience. Manufacturer of laser tag, laser maze, horror house, kids play center and group games. Buy amusement equipment at factory prices with valid warranty.',
    ar: 'فانتك أكبر شركة مصنعة لمعدات مدينة الملاهي في إيران مع أكثر من 15 عامًا من الخبرة. شركة مصنعة لليزر تاغ، متاهة الليزر، بيت الرعب، مركز ألعاب الأطفال والألعاب الجماعية.'
  }

  const keywords = {
    fa: 'تولید کننده تجهیزات شهربازی, فروش تجهیزات شهربازی, خرید تجهیزات شهربازی, قیمت تجهیزات شهربازی, تولید کننده لیزرتگ, خرید لیزرتگ, قیمت لیزرتگ, تجهیزات لیزرتگ, تولید کننده لیزر ماز, خرید لیزر ماز, قیمت لیزر ماز, تولید کننده کلبه وحشت, کلبه وحشت, تونل وحشت, بازی های گروهی شهربازی, دستگاه های گروهی شهربازی, لوازم خانه کودک, تجهیزات خانه کودک, تولید کننده خانه کودک, جرثقیل دستی کودکان, تجهیزات شهربازی سرپوشیده, راه اندازی شهربازی, هزینه راه اندازی شهربازی, فان تک',
    en: 'amusement park equipment manufacturer, buy laser tag, laser tag price, laser tag equipment, laser maze manufacturer, horror house, group games, kids play center equipment, indoor amusement park, FunTec',
    ar: 'شركة مصنعة لمعدات مدينة الملاهي, شراء ليزر تاغ, سعر ليزر تاغ, معدات ليزر تاغ, متاهة الليزر, بيت الرعب, الألعاب الجماعية, معدات مركز ألعاب الأطفال, فانتك'
  }

  return {
    title: titles[locale] || titles.fa,
    description: descriptions[locale] || descriptions.fa,
    keywords: keywords[locale] || keywords.fa,
    authors: [{ name: 'FunTec' }],
    creator: 'FunTec',
    publisher: 'FunTec',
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
    alternates: {
      canonical: getUrl(locale, '/about'),
      languages: {
        'fa-IR': '/about',
        'en-US': '/en/about',
        'ar-AE': '/ar/about',
      },
    },
    openGraph: {
      title: titles[locale] || titles.fa,
      description: descriptions[locale] || descriptions.fa,
      url: getUrl(locale, '/about'),
      siteName: 'فان‌تک | FunTec',
      images: [
        {
          url: '/seo-factory.webp',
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
      images: ['/seo-factory.webp'],
    },
  }
}

export default async function AboutPageRoute({ params }) {
  const { locale } = await params
  const { resources } = await initTranslations(locale, i18nNamespaces)

  return (
    <TranslationsProvider
      namespaces={i18nNamespaces}
      locale={locale}
      resources={resources}
    >
      <Navbar2 locale={locale} />
      <AboutPage locale={locale} />
    </TranslationsProvider>
  )
}
