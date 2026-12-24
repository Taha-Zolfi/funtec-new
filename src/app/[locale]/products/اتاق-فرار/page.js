import EscapeRoomPage from './EscapeRoomPage'
import initTranslations from '../../../i18n'
import TranslationsProvider from '../../../components/TranslationsProvider'
import Detail, { detailMetadata } from '../_detail/Detail'
import { siteUrl, getUrl } from '@/lib/utils'

const i18nNamespaces = ['common', 'home', 'products']

export async function generateMetadata({ params }) {
  const { locale } = await params
  return detailMetadata(locale, 'اتاق-فرار', await originalMetadata({ params }))
}

async function originalMetadata({ params }) {
    const { locale } = await params

    const metadata = {
        fa: {
            title: 'طراحی و راه‌اندازی اتاق فرار هوشمند (۱۴۰۵) | تجهیزات اسکیپ روم | فان‌تک',
            description: 'طراحی و راه‌اندازی کامل اتاق فرار با پازل‌های هوشمند و قفل‌های الکترومغناطیسی. مشاوره رایگان سناریو و دکوراسیون اسکیپ روم با گارانتی ۱ ساله فان‌تک.',
            keywords: 'اتاق فرار, اسکیپ روم, طراحی اتاق فرار, راه‌اندازی اتاق فرار, تجهیزات اتاق فرار, پازل اتاق فرار, قفل هوشمند, قفل الکترومغناطیسی, سیستم کنترل اتاق فرار, تم اتاق فرار, سناریو اتاق فرار, فان‌تک',
        },
        en: {
            title: 'Smart Escape Room Design & Setup | Escape Room Equipment | Price & Free Consultation - FunTec',
            description: 'Complete escape room design and setup with smart puzzles and electromagnetic locks. Professional consultation and decoration design with 1-year warranty.',
            keywords: 'escape room, escape room design, escape room setup, escape room equipment, escape room puzzles, smart locks, electromagnetic locks, funtec',
        },
        ar: {
            title: 'تصميم وإعداد غرفة الهروب الذكية | معدات Escape Room | السعر والاستشارة المجانية - فانتك',
            description: 'تصميم وإعداد غرفة الهروب الكاملة مع معدات فانتك الإلكترونية والميكانيكية المتقدمة. نظام غرفة الهروب الاحترافي يشمل الألغاز الذكية، الأقفال الكهرومغناطيسية، نظام التحكم المركزي، برمجية فارسية، تصميم الديكور والموضوع، التركيب. ضمان لمدة سنة واحدة. الاتصال: 021-91009090',
            keywords: 'غرفة الهروب, escape room, تصميم غرفة الهروب, إعداد غرفة الهروب, معدات غرفة الهروب, ألغاز غرفة الهروب, أقفال ذكية, أقفال كهرومغناطيسية, نظام التحكم, برمجية غرفة الهروب, موضوع غرفة الهروب, سيناريو, لعبة ألغاز, مركز ترفيه, بناء الفريق, حدث شركات, غرفة الهروب إيران, فانتك',
        }
    }

    const meta = metadata[locale] || metadata.fa

    return {
        title: meta.title,
        description: meta.description,
        keywords: meta.keywords,
        alternates: {
            canonical: getUrl(locale, '/products/اتاق-فرار'),
            languages: {
                'fa-IR': '/products/اتاق-فرار',
                'en-US': '/en/products/اتاق-فرار',
                'ar-AE': '/ar/products/اتاق-فرار',
            },
        },
        openGraph: {
            title: meta.title,
            description: meta.description,
            url: getUrl(locale, '/products/اتاق-فرار'),
            siteName: 'فان‌تک | FunTec',
            images: [
                {
                    url: '/escaperoom_hero.webp',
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
            images: ['/escaperoom_hero.webp'],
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
            'product:price:amount': locale === 'fa' ? '80000000' : '2000',
            'article:published_time': '2024-01-01T00:00:00+00:00',
            'article:modified_time': new Date().toISOString(),
        },
    }
}

export default async function EscapeRoomProductPage({ params }) {
    const { locale } = await params
    const { resources } = await initTranslations(locale, i18nNamespaces)

    return (
        <TranslationsProvider
            namespaces={i18nNamespaces}
            locale={locale}
            resources={resources}
        >
            <Detail slug="اتاق-فرار" locale={locale}>
              <EscapeRoomPage locale={locale} />
            </Detail>
        </TranslationsProvider>
    )
}
