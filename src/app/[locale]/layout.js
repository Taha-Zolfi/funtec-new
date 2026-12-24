import '../globals.css'
import DeveloperFooter from '../components/DeveloperFooter/DeveloperFooter'
import { siteUrl } from '@/lib/utils'

export async function generateMetadata({ params }) {
  const { locale } = await params
  const brand = { fa: 'فان‌تک', ar: 'فان تك', en: 'FunTec' }[locale] || 'FunTec'
  return {
    metadataBase: new URL(siteUrl),
    title: { default: brand, template: `%s | ${brand}` },
    // Preserve the existing default for legacy pages without a translation policy.
    robots: locale === 'fa' ? undefined : { index: false, follow: false },
    verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  }
}

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params
  return (
    <html lang={locale} dir={locale === 'en' ? 'ltr' : 'rtl'}>
      <body>
        {children}
        <DeveloperFooter locale={locale} />
      </body>
    </html>
  )
}
