import FunTouchPage from './FunTouchPageRedesign'
import initTranslations from '../../../i18n'
import TranslationsProvider from '../../../components/TranslationsProvider'
import Detail, { detailMetadata } from '../_detail/Detail'
import { getUrl } from '@/lib/utils'

const i18nNamespaces = ['common', 'home', 'products']

export async function generateMetadata({ params }) {
  const { locale } = await params
  return detailMetadata(locale, 'فان-تاچ', await originalMetadata({ params }))
}

async function originalMetadata({ params }) {
    const { locale } = await params

    const metadata = {
        fa: {
            title: 'فان‌تاچ فان‌تک | دستگاه بازی گروهی فلزی با بلوک‌های شش‌ضلعی',
            description: 'فان‌تاچ فان‌تک، دستگاه بازی گروهی و انفرادی با سازه تمام فلزی، مانیتور بزرگ، بلوک‌های شش‌ضلعی، نورپردازی RGB مستقل، سناریوهای متنوع و گارانتی ۱۲ ماهه.',
            keywords: 'فان تاچ, فان‌تاچ, دستگاه فان تاچ, بازی گروهی شهربازی, دستگاه لمسی شهربازی, تجهیزات شهربازی فلزی, فان تک',
        },
        en: {
            title: 'FunTouch by FunTec | Metal Hexagonal Touch Game',
            description: 'FunTec FunTouch is a modular metal group game with hexagonal blocks, a large monitor, per-block RGB lighting, solo and team scenarios, warranty and service.',
            keywords: 'FunTouch, amusement touch game, metal arcade game, group game, FunTec',
        },
        ar: {
            title: 'فان تاتش من فان تك | لعبة لمس جماعية معدنية',
            description: 'فان تاتش من فان تك لعبة جماعية معيارية بهيكل معدني وشاشة كبيرة وإضاءة RGB لكل وحدة وسيناريوهات متعددة.',
            keywords: 'فان تاتش, معدات ملاهي, لعبة جماعية, فان تك',
        },
    }

    const meta = metadata[locale] || metadata.fa

    return {
        title: meta.title,
        description: meta.description,
        keywords: meta.keywords,
        alternates: {
            canonical: getUrl(locale, '/products/فان-تاچ'),
            languages: {
                'fa-IR': '/products/فان-تاچ',
                'en-US': '/en/products/فان-تاچ',
                'ar-AE': '/ar/products/فان-تاچ',
            },
        },
        openGraph: {
            title: meta.title,
            description: meta.description,
            url: getUrl(locale, '/products/فان-تاچ'),
            siteName: 'فان‌تک | FunTec',
            images: [{ url: '/ft1.webp', width: 1200, height: 630, alt: meta.title }],
            locale: locale === 'fa' ? 'fa_IR' : locale === 'en' ? 'en_US' : 'ar_AE',
            type: 'website',
        },
    }
}

export default async function FunTouchProductPage({ params }) {
    const { locale } = await params
    const { resources } = await initTranslations(locale, i18nNamespaces)

    return (
        <TranslationsProvider namespaces={i18nNamespaces} locale={locale} resources={resources}>
            <Detail slug="فان-تاچ" locale={locale}>
                <FunTouchPage locale={locale} />
            </Detail>
        </TranslationsProvider>
    )
}
