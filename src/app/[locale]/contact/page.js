import ContactPage from './ContactPage'
import initTranslations from '../../i18n'
import TranslationsProvider from '../../components/TranslationsProvider'
import Navbar2 from '../home2/Navbar2'

const i18nNamespaces = ['common', 'contact']

export async function generateStaticParams() {
  const supportedLngs = ['fa', 'en', 'ar']
  return supportedLngs.map((lang) => ({ locale: lang }))
}

export async function generateMetadata({ params }) {
  const { locale } = await params
  
  const metadata = {
    fa: {
      title: 'تماس با ما | ارتباط با فان‌تک | مشاوره رایگان تجهیزات شهربازی',
      description: 'تماس با فان‌تک - تولید کننده و سازنده تجهیزات شهربازی. تیم فروش، خدمات پس از فروش. آدرس دفتر مرکزی و کارخانه. شبکه‌های اجتماعی: اینستاگرام و تلگرام. مشاوره رایگان برای خرید تجهیزات لیزر تگ، لیزرماز، اتاق فرار، اتاق وحشت.',
      keywords: 'تماس با فان تک, ارتباط با فان تک, آدرس فان تک, شماره تماس فان تک, تیم فروش فان تک, خدمات پس از فروش فان تک, اینستاگرام فان تک, تلگرام فان تک, مشاوره رایگان, خرید تجهیزات شهربازی, تماس با تولید کننده تجهیزات شهربازی, آدرس کارخانه فان تک, دفتر مرکزی فان تک',
    },
    en: {
      title: 'Contact Us | Get in Touch with FunTec | Free Consultation for Amusement Park Equipment',
      description: 'Contact FunTec - Manufacturer and builder of amusement park equipment. Sales team, after-sales service. Main office and factory addresses. Social networks: Instagram and Telegram. Free consultation for buying laser tag, laser maze, escape room, horror room equipment.',
      keywords: 'contact funtec, get in touch funtec, funtec address, funtec phone number, funtec sales team, funtec after sales service, funtec instagram, funtec telegram, free consultation, buy amusement park equipment, contact amusement park equipment manufacturer, funtec factory address, funtec main office',
    },
    ar: {
      title: 'اتصل بنا | تواصل مع فانتك | استشارة مجانية لمعدات حدائق الملاهي',
      description: 'اتصل بفانتك - مصنع ومنشئ معدات حدائق الملاهي. فريق المبيعات، خدمة ما بعد البيع. عناوين المكتب الرئيسي والمصنع. الشبكات الاجتماعية: إنستغرام وتلغرام. استشارة مجانية لشراء معدات ليزر تاغ، متاهة الليزر، غرفة الهروب، غرفة الرعب.',
      keywords: 'اتصل بفانتك, تواصل مع فانتك, عنوان فانتك, رقم هاتف فانتك, فريق مبيعات فانتك, خدمة ما بعد البيع فانتك, إنستغرام فانتك, تلغرام فانتك, استشارة مجانية, شراء معدات حدائق الملاهي, اتصل بمصنع معدات حدائق الملاهي, عنوان مصنع فانتك, المكتب الرئيسي فانتك',
    }
  }

  const meta = metadata[locale] || metadata.fa

  return {
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    alternates: {
      canonical: locale === 'fa' ? '/contact' : `/${locale}/contact`,
      languages: {
        'fa-IR': '/contact',
        'en-US': '/en/contact',
        'ar-AE': '/ar/contact',
      },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: locale === 'fa' ? '/contact' : `/${locale}/contact`,
      siteName: 'فان‌تک | FunTec',
      images: [
        {
          url: '/logo.png',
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
      images: ['/logo.png'],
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

export default async function Contact({ params }) {
  const { locale } = await params
  const { resources } = await initTranslations(locale, i18nNamespaces)

  return (
    <TranslationsProvider 
      namespaces={i18nNamespaces} 
      locale={locale} 
      resources={resources}
    >
      <Navbar2 locale={locale} />
      <ContactPage locale={locale} />
    </TranslationsProvider>
  )
}

