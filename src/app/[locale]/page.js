import { notFound } from 'next/navigation'
import { getCatalogue } from '@/lib/catalogue'
import { serializeJsonLd } from '@/lib/serializeJsonLd'
import Header from './_landing/Header'
import Hero from './_landing/Hero'
import News from './_landing/News'
import Company from './_landing/Company'
import { Products, Arena } from './_landing/Products'
import { Questions, Contact, Directory } from './_landing/Information'
import Guide from './_landing/Guide'
import { copy } from './_landing/copy'
import { homeMetadata, homeSchema } from './_landing/seo'
import { videoCopy } from './_landing/equipment'
import s from './_landing/landing.module.css'

export const revalidate = 3600
export const dynamicParams = false
export const viewport = { themeColor: '#04081a' }

export function generateStaticParams() {
  return Object.keys(copy).map((locale) => ({ locale }))
}

export async function generateMetadata({ params }) {
  const { locale } = await params
  if (!Object.hasOwn(copy, locale)) notFound()
  return homeMetadata(locale)
}

export default async function LandingPage({ params }) {
  const { locale } = await params
  if (!Object.hasOwn(copy, locale)) notFound()
  const t = copy[locale]
  const [{ default: home }, { default: contact }] = await Promise.all([
    import('@/locales/' + locale + '/home.json'),
    import('@/locales/' + locale + '/contact.json'),
  ])
  const products = getCatalogue(locale)
  const video = videoCopy(locale)
  const faq = home.seoSection.faq
  const investors = [1, 2, 3].map((n) => ({ question: faq['q' + n], answer: faq['a' + n] }))
  const questions = [
    ...home.faqs,
    ...t.questions.map(([question, answer]) => ({ question, answer })),
    ...investors,
  ]
  const schema = homeSchema(locale, products, questions, home.seoSection, video, contact)
  const common = { locale, t }

  return (
    <div className={s.page} id="top" dir={locale === 'en' ? 'ltr' : 'rtl'}>
      <link
        rel="preload"
        href="/fonts/YekanBakh-Black.woff2"
        as="font"
        type="font/woff2"
        crossOrigin="anonymous"
      />
      <link
        rel="preload"
        href="/fonts/YekanBakh-Regular.woff2"
        as="font"
        type="font/woff2"
        crossOrigin="anonymous"
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />
      <a className={s.skip} href="#main">
        {t.skip}
      </a>
      <Header nav={t.nav} locale={locale} products={[products[2], products[0], products[1], products[6]]} />
      <main id="main">
        <Hero t={t.hero} locale={locale} />
        <Directory {...common} />
        <News locale={locale} news={home.newsSection} />
        <Company {...common} />
        <Products {...common} products={products} content={home.productsSection} />
        <Arena locale={locale} video={video} />
        <Questions {...common} home={home} />
        <Guide locale={locale} guide={home.seoSection} investors={investors} />
        <Contact {...common} contact={contact} />
      </main>
    </div>
  )
}
