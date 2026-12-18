import BasketballArenaPage from './BasketballArenaPage'
import initTranslations from '../../../i18n'
import TranslationsProvider from '../../../components/TranslationsProvider'
import Detail, { detailMetadata } from '../_detail/Detail'
import { getUrl } from '@/lib/utils'

const i18nNamespaces = ['common', 'home', 'products']
const slug = 'بسکتبال-شهربازی'

const metadataByLocale = {
  fa: {
    title: 'دربی بسکتبال فلای بال پنج نفره | خرید بسکتبال شهربازی گروهی فان‌تک',
    description:
      'دربی بسکتبال فلای بال فان‌تک؛ دستگاه بسکتبال شهربازی پنج نفره با بدنه تمام فلز، بیش از یک تن سازه فلزی، مانیتور مرکزی و ۴ سناریوی دوز، شمارش معکوس، رنگ‌ها و بازی تایم‌دار.',
    keywords:
      'دربی بسکتبال, فلای بال, بسکتبال پنج نفره, بسکتبال شهربازی, دستگاه بسکتبال گروهی, خرید بسکتبال شهربازی, قیمت دستگاه بسکتبال, بسکتبال رقابتی, بسکتبال دوز, بسکتبال رنگی, تجهیزات شهربازی, تولید کننده دستگاه شهربازی, فان تک',
  },
  en: {
    title: 'Fly Ball Five-Player Basketball Derby | FunTec Group Arcade Basketball',
    description:
      'FunTec Fly Ball is a five-player competitive basketball arcade with an all-metal body, over one metric ton of metal, a central monitor, and four game scenarios.',
    keywords:
      'five player basketball arcade, group basketball game, Fly Ball, basketball derby, amusement equipment, FunTec',
  },
  ar: {
    title: 'فلاي بول ديربي كرة السلة لخمسة لاعبين | فان تك',
    description:
      'فلاي بول من فان تك لعبة كرة سلة تنافسية لخمسة لاعبين بهيكل معدني بالكامل وشاشة مركزية وأربعة سيناريوهات لعب.',
    keywords:
      'كرة سلة خمسة لاعبين, لعبة كرة سلة جماعية, معدات ملاهي, فلاي بول, فان تك',
  },
}

export async function generateMetadata({ params }) {
  const { locale } = await params
  return detailMetadata(locale, 'بسکتبال-شهربازی', await originalMetadata({ params }))
}

async function originalMetadata({ params }) {
  const { locale } = await params
  const meta = metadataByLocale[locale] || metadataByLocale.fa
  const canonical = getUrl(locale, `/products/${slug}`)

  return {
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    applicationName: 'فان‌تک',
    category: 'تجهیزات شهربازی و بازی‌های گروهی',
    alternates: {
      canonical,
      languages: {
        'fa-IR': `/products/${slug}`,
        'en-US': `/en/products/${slug}`,
        'ar-AE': `/ar/products/${slug}`,
        'x-default': `/products/${slug}`,
      },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: canonical,
      siteName: 'فان‌تک | FunTec',
      images: [
        {
          url: '/bb1.webp',
          width: 903,
          height: 748,
          alt: 'دربی بسکتبال فلای بال پنج نفره فان‌تک در شهربازی',
        },
      ],
      locale: locale === 'fa' ? 'fa_IR' : locale === 'en' ? 'en_US' : 'ar_AE',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
      images: ['/bb1.webp'],
    },
    robots: {
      index: locale === 'fa',
      follow: true,
      googleBot: {
        index: locale === 'fa',
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    other: {
      'product:brand': 'فان‌تک',
      'product:availability': 'in stock',
      'product:condition': 'new',
      'product:category': 'دستگاه بسکتبال شهربازی',
    },
  }
}

export default async function BasketballProductPage({ params }) {
  const { locale } = await params
  const { resources } = await initTranslations(locale, i18nNamespaces)

  return (
    <TranslationsProvider
      namespaces={i18nNamespaces}
      locale={locale}
      resources={resources}
    >
      <Detail slug={slug} locale={locale}>
        <BasketballArenaPage locale={locale} />
      </Detail>
    </TranslationsProvider>
  )
}
