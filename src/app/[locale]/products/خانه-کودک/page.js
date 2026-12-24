import KidsPlayPage from './KidsPlayPage'
import initTranslations from '../../../i18n'
import TranslationsProvider from '../../../components/TranslationsProvider'
import Detail, { detailMetadata } from '../_detail/Detail'
import { siteUrl, getUrl } from '@/lib/utils'

const i18nNamespaces = ['common', 'home', 'products']

export async function generateMetadata({ params }) {
  const { locale } = await params
  return detailMetadata(locale, 'خانه-کودک', await originalMetadata({ params }))
}

async function originalMetadata({ params }) {
    const { locale } = await params

    const titles = {
        fa: 'خرید لوازم خانه کودک (۱۴۰۵) | تجهیزات و دستگاه های خانه کودک | فان‌تک',
        en: 'Buy Kids Play Center Equipment 2026 | Supplies & Machines | FunTec',
        ar: 'شراء معدات مركز ألعاب الأطفال 2026 | لوازم وآلات | فانتك'
    }

    const descriptions = {
        fa: 'بزرگترین تولید کننده تجهیزات خانه کودک در ایران. لیست قیمت لوازم خانه کودک ۱۴۰۵، خرید جرثقیل دستی کودکان، دستگاه های مدرن خانه کودک با استاندارد ملی و گارانتی معتبر فان‌تک.',
        en: 'Leading manufacturer of kids play center equipment in Iran. 2026 Price List, buy manual children cranes, modern play machines with national standards and FunTec warranty.',
        ar: 'أكبر شركة مصنعة لمعدات مراكز ألعاب الأطفال في إيران. قائمة أسعار 2026، شراء رافعات يدوية للأطفال، آلات ألعاب حديثة مع معايير وطنية وضمان فانتك.'
    }

    const keywords = {
        fa: 'لوازم خانه کودک, دستگاه های خانه کودک, تجهیزات خانه کودک, خرید لوازم خانه کودک, قیمت لوازم خانه کودک, تولید کننده خانه کودک, دستگاه مناسب خانه کودک, جرثقیل دستی کودکان, خرید جرثقیل دستی کودکان, قیمت جرثقیل دستی کودکان, بازی های کودکان شهربازی, تجهیزات مناسب کودکان, راه اندازی خانه کودک, هزینه تاسیس خانه کودک, وسایل بازی کودکانه, فان تک',
        en: 'kids play center equipment, buy kids playground supplies, manual children crane, kids play machines, kids play center manufacturer, FunTec',
        ar: 'معدات مركز ألعاب الأطفال, شراء لوازم ملعب الأطفال, رافعة يدوية للأطفال, آلات ألعاب الأطفال, فانتك'
    }

    return {
        title: titles[locale] || titles.fa,
        description: descriptions[locale] || descriptions.fa,
        keywords: keywords[locale] || keywords.fa,
        alternates: {
            canonical: getUrl(locale, '/products/خانه-کودک'),
            languages: {
                'fa-IR': '/products/خانه-کودک',
                'en-US': '/en/products/خانه-کودک',
                'ar-AE': '/ar/products/خانه-کودک',
            },
        },
        openGraph: {
            title: titles[locale] || titles.fa,
            description: descriptions[locale] || descriptions.fa,
            url: getUrl(locale, '/products/خانه-کودک'),
            siteName: 'فان‌تک | FunTec',
            images: [
                {
                    url: '/modern-park-guide.webp',
                    width: 1200,
                    height: 630,
                    alt: titles[locale] || titles.fa,
                },
            ],
            locale: locale === 'fa' ? 'fa_IR' : locale === 'en' ? 'en_US' : 'ar_AE',
            type: 'website',
        },
    }
}

export default async function KidsPlayProductPage({ params }) {
    const { locale } = await params
    const { resources } = await initTranslations(locale, i18nNamespaces)

    return (
        <TranslationsProvider
            namespaces={i18nNamespaces}
            locale={locale}
            resources={resources}
        >
            <Detail slug="خانه-کودک" locale={locale}>
              <KidsPlayPage locale={locale} />
            </Detail>
        </TranslationsProvider>
    )
}
