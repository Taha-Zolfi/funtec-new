import ShootingGameFourPlayerPage from './ShootingGameFourPlayerPage'
import initTranslations from '../../../i18n'
import TranslationsProvider from '../../../components/TranslationsProvider'
import Detail, { detailMetadata } from '../_detail/Detail'
import { siteUrl, getUrl } from '@/lib/utils'

const i18nNamespaces = ['common', 'home', 'products']

export async function generateMetadata({ params }) {
  const { locale } = await params
  return detailMetadata(locale, 'تیراندازی-چهار-نفره', await originalMetadata({ params }))
}

async function originalMetadata({ params }) {
    const { locale } = await params

    const metadata = {
        fa: {
            title: 'گیم تیراندازی چهارنفره فان‌تک | دستگاه تیراندازی گروهی با لگد پنوماتیک',
            description: 'گیم تیراندازی چهارنفره فان‌تک با سیستم لگد پنوماتیک، دو مانیتور نمایش امتیاز و بدنه تمام‌فلز. مدل‌های ۲۲+۲۳ هدف و ۴۵ هدف پنوماتیک. ۱۲ ماه گارانتی و ۶۰ ماه خدمات.',
            keywords: 'گیم تیراندازی چهارنفره, دستگاه تیراندازی شهربازی, تیراندازی گروهی, لگد پنوماتیک, تجهیزات شهربازی, فان تک, دستگاه تیراندازی پنوماتیک',
        },
        en: {
            title: 'Four-Player Shooting Game | FunTec Pneumatic Recoil Arcade',
            description: 'FunTec Four-Player Shooting Game with pneumatic recoil, dual scoring monitors and an all-metal body. 12-month warranty, 60-month service.',
            keywords: 'four player shooting game, amusement shooting arcade, pneumatic recoil, funtec, arcade equipment',
        },
        ar: {
            title: 'لعبة الرماية الرباعية | فان تك بنظام الارتداد الهوائي',
            description: 'لعبة رماية جماعية بأربعة لاعبين مع نظام ارتداد هوائي وشاشتين لعرض النتائج وهيكل معدني بالكامل. ضمان 12 شهراً وخدمة 60 شهراً.',
            keywords: 'لعبة رماية جماعية, معدات الملاهي, فان تك, نظام ارتداد هوائي',
        }
    }

    const meta = metadata[locale] || metadata.fa

    return {
        title: meta.title,
        description: meta.description,
        keywords: meta.keywords,
        alternates: {
            canonical: getUrl(locale, '/products/تیراندازی-چهار-نفره'),
            languages: {
                'fa-IR': '/products/تیراندازی-چهار-نفره',
                'en-US': '/en/products/تیراندازی-چهار-نفره',
                'ar-AE': '/ar/products/تیراندازی-چهار-نفره',
            },
        },
        openGraph: {
            title: meta.title,
            description: meta.description,
            url: getUrl(locale, '/products/تیراندازی-چهار-نفره'),
            siteName: 'فان‌تک | FunTec',
            images: [
                {
                    url: '/ta1.webp',
                    width: 1200,
                    height: 630,
                    alt: meta.title,
                },
            ],
            locale: locale === 'fa' ? 'fa_IR' : locale === 'en' ? 'en_US' : 'ar_AE',
            type: 'website',
        },
    }
}

export default async function ShootingGameFourPlayerProductPage({ params }) {
    const { locale } = await params
    const { resources } = await initTranslations(locale, i18nNamespaces)

    return (
        <TranslationsProvider
            namespaces={i18nNamespaces}
            locale={locale}
            resources={resources}
        >
            <Detail slug="تیراندازی-چهار-نفره" locale={locale}>
                <ShootingGameFourPlayerPage locale={locale} />
            </Detail>
        </TranslationsProvider>
    )
}
