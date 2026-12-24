import AtashneshanPage from './AtashneshanPage'
import initTranslations from '../../../i18n'
import TranslationsProvider from '../../../components/TranslationsProvider'
import Detail, { detailMetadata } from '../_detail/Detail'
import { siteUrl, getUrl } from '@/lib/utils'

const i18nNamespaces = ['common', 'home', 'products']

export async function generateMetadata({ params }) {
  const { locale } = await params
  return detailMetadata(locale, 'آتش-نشان', await originalMetadata({ params }))
}

async function originalMetadata({ params }) {
    const { locale } = await params

    const metadata = {
        fa: {
            title: 'خرید دستگاه گیم آتش‌نشانی | شبیه‌ساز آتش‌نشانی شهربازی - فان‌تک',
            description: 'گیم آتش‌نشان یک بازی هیجان‌انگیز و آموزشی با شبیه‌سازی واقعی اطفاء حریق. مناسب برای شهربازی‌های سرپوشیده و مراکز آموزشی کودکان. 1 سال گارانتی و خدمات پس از فروش.',
            keywords: 'گیم آتش نشان, شبیه ساز آتش نشانی, تجهیزات شهربازی کودکان, بازی تعاملی, اطفاء حریق شهربازی, فان تک, تجهیزات مراکز آموزشی',
        },
        en: {
            title: 'Buy Firefighting Game | Amusement Fire Simulator - FunTec',
            description: 'Firefighting game is an exciting and educational simulation with realistic fire extinguishing. Suitable for indoor parks and educational centers. 1-year warranty.',
            keywords: 'firefighting game, fire simulator, amusement park equipment, interactive game, fire extinguishing game, funtec',
        },
        ar: {
            title: 'شراء لعبة إطفاء الحريق | محاكاة إطفاء الحرائق للملاهي - فان تك',
            description: 'لعبة إطفاء الحريق هي محاكاة مثيرة وتعليمية مع إطفاء حرائق واقعي. مناسبة للملاهي الداخلية والمراكز التعليمية. ضمان لمدة عام.',
            keywords: 'لعبة إطفاء الحريق, محاكاة الحریق, معدات الملاهي, لعبة تفاعلية, فان تك',
        }
    }

        const meta = metadata[locale] || metadata.fa

    

        return {

            title: meta.title,

            description: meta.description,

            keywords: meta.keywords,

            alternates: {

                canonical: getUrl(locale, '/products/آتش-نشان'),

                languages: {

                    'fa-IR': '/products/آتش-نشان',

                    'en-US': '/en/products/آتش-نشان',

                    'ar-AE': '/ar/products/آتش-نشان',

                },

            },

            openGraph: {

                title: meta.title,

                description: meta.description,

                url: getUrl(locale, '/products/آتش-نشان'),
            siteName: 'فان‌تک | FunTec',
            images: [
                {
                    url: '/atashneshan.png',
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

export default async function AtashneshanProductPage({ params }) {
    const { locale } = await params
    const { resources } = await initTranslations(locale, i18nNamespaces)

    return (
        <TranslationsProvider
            namespaces={i18nNamespaces}
            locale={locale}
            resources={resources}
        >
            <Detail slug="آتش-نشان" locale={locale}>
              <AtashneshanPage locale={locale} />
            </Detail>
        </TranslationsProvider>
    )
}
