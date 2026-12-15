import './studio/studio.css'
import DeveloperFooter from '../components/DeveloperFooter/DeveloperFooter'

export async function generateMetadata({ params }) {
  const { locale } = await params
  const finalLocale = locale || 'fa'
  if (finalLocale !== 'fa') {
    return {
      robots: {
        index: false,
        follow: false,
      },
    }
  }
  return {}
}

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params
  return (
    <div className="r-site" lang={locale} dir={locale === 'en' ? 'ltr' : 'rtl'}>
      {children}
      <div className="r-foot">
        <div className="r-bound">
          <Link href={getUrl(locale, '/')}>
            <Wordmark />
          </Link>
          <nav>
            {[
              ['products', 'محصولات', 'Products', 'المنتجات'],
              ['catalogue', 'کاتالوگ', 'Catalogue', 'الكتالوج'],
              ['news', 'مجله', 'Journal', 'المجلة'],
              ['about', 'درباره ما', 'About', 'عنّا'],
              ['contact', 'تماس با ما', 'Contact', 'اتصل بنا'],
            ].map(([path, ...labels]) => (
              <Link key={path} href={getUrl(locale, '/' + path)}>
                {copy(locale, ...labels)}
              </Link>
            ))}
          </nav>
          <a href="#" aria-label="Top">
            ↑
          </a>
        </div>
      </div>
      <DeveloperFooter locale={locale} />
    </div>
  )
}

import { copy, Wordmark } from './studio/Kit'
import Link from 'next/link'
import { getUrl } from '@/lib/utils'
import './studio/pages.css'
