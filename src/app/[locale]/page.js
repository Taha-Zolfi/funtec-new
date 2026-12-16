import Image from 'next/image'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, ArrowUp, ArrowUpLeft, ArrowUpRight, DraftingCompass, Factory, Headset, Instagram, Phone, Plus, Send, Wrench } from 'lucide-react'
import { getUrl } from '@/lib/utils'
import { getCatalogue } from '@/lib/catalogue'
import { getNewsData } from '@/lib/data'
import { HARDCODED_NEWS_SLUGS } from '@/lib/staticContent'
import { serializeJsonLd } from '@/lib/serializeJsonLd'
import Header from './_landing/Header'
import Hero from './_landing/Hero'
import Shelf from './_landing/Shelf'
import { copy } from './_landing/copy'
import { homeMetadata, homeSchema } from './_landing/seo'
import s from './_landing/landing.module.css'

export const revalidate = 3600
export const dynamicParams = false
export const viewport = { themeColor: '#04081a' }

export function generateStaticParams() {
  return Object.keys(copy).map(locale => ({ locale }))
}

export async function generateMetadata({ params }) {
  const { locale } = await params
  if (!Object.hasOwn(copy, locale)) notFound()
  return homeMetadata(locale)
}

const services = [DraftingCompass, Factory, Wrench, Headset]
const guides = [
  ['راهنمای-راه-اندازی-اتاق-فرار', '/escaperoom_lobby.webp'],
  ['هزینه-راه-اندازی-شهربازی-سرپوشیده', '/setup-cost-result.webp'],
  ['راهنمای-خرید-تجهیزات-خانه-کودک', '/kids-club-softplay.webp'],
]

async function getGuides(locale) {
  const defaults = guides.map(([slug, image], i) => ({ slug, image, title: copy[locale].articles[i] }))
  if (!process.env.DATABASE_URL) return defaults
  try {
    const news = await getNewsData({ locale })
    const selected = new Map()
    for (const article of news) {
      // The bundled journal titles fall back to English for Arabic.
      if (locale === 'ar' && HARDCODED_NEWS_SLUGS.includes(article.slug)) continue
      if (article.slug && article.title && article.image && article.image !== '/placeholder-news.webp') {
        selected.set(article.slug, article)
      }
    }
    for (const item of defaults) if (!selected.has(item.slug)) selected.set(item.slug, item)
    return Array.from(selected.values()).slice(0, 3)
  } catch {
    return defaults
  }
}

function Socials({ label }) {
  return (
    <div className={s.socials} role="group" aria-label={label}>
      <a href="https://instagram.com/Funtec.co" aria-label="Instagram"><Instagram /></a>
      <a href="https://t.me/funtec_co" aria-label="Telegram"><Send /></a>
    </div>
  )
}

export default async function LandingPage({ params }) {
  const { locale } = await params
  const t = copy[locale]
  const rtl = locale !== 'en'
  const Arrow = rtl ? ArrowLeft : ArrowRight
  const Diagonal = rtl ? ArrowUpLeft : ArrowUpRight
  const url = path => getUrl(locale, path)
  const products = getCatalogue(locale).slice(0, 8)
  const articles = await getGuides(locale)

  return (
    <div className={s.page} id="top" dir={rtl ? 'rtl' : 'ltr'}>
      <link rel="preload" href="/images/landing/park-mobile.avif" as="image" type="image/avif" media="(max-width: 760px)" fetchPriority="high" />
      <link rel="preload" href="/images/landing/park.webp" as="image" media="(min-width: 761px)" fetchPriority="high" />
      {rtl && <link rel="preload" href="/fonts/KalamehWeb-Black.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />}
      <link rel="preload" href="/fonts/YekanBakh-Regular.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(homeSchema(locale, products)) }} />
      <a className={s.skip} href="#main">{t.skip}</a>
      <Header nav={t.nav} locale={locale} products={products.slice(0, 5)} />
      <main id="main">
        <Hero t={t.hero} locale={locale}><Socials label={t.socials} /></Hero>
        <div className={s.features}>
          <ul className={s.wrap}>
            {services.map((Icon, i) => (
              <li key={t.services[i][0]}>
                <Icon aria-hidden="true" />
                <div><strong>{t.services[i][0]}</strong><span>{t.services[i][1]}</span></div>
              </li>
            ))}
          </ul>
        </div>

        <section className={s.section} id="products" aria-labelledby="featured">
          <div className={s.wrap}>
            <Shelf rtl={rtl} previous={t.previous} next={t.next}
              heading={<div><p className={s.kicker}>{t.equipment}</p><h2 id="featured">{t.featured}</h2></div>}>
              {products.map(item => (
                <a className={s.card} key={item.slug} href={url('/products/' + item.slug)}>
                  <Image src={item.images[0]} alt="" width={420} height={520} sizes="(max-width: 760px) 73vw, (max-width: 1150px) 30vw, 22vw" />
                  <div><h3>{item.name}</h3><span><Diagonal /></span></div>
                </a>
              ))}
            </Shelf>
            <a className={s.more} href={url('/products')}>{t.more}<Arrow /></a>
          </div>
        </section>

        <section className={s.story} id="about">
          <div className={s.wrap}>
            <div className={s.factory}>
              <Image src="/images/landing/workshop.webp" width={1000} height={750} alt={t.factory} unoptimized />
            </div>
            <div>
              <p className={s.kicker}>{t.about}</p>
              <h2>{t.story}</h2>
              <p>{t.intro}</p>
              <p>{t.detail}</p>
              <a className={s.more} href={url('/about')}>{t.aboutLink}<Arrow /></a>
            </div>
          </div>
        </section>

        <section className={s.section} id="news">
          <div className={s.wrap}>
            <div className={s.sectionHead}>
              <div><p className={s.kicker}>{t.news}</p><h2>{t.guides}</h2></div>
              <a className={s.more} href={url('/news')}>{t.allNews}<Arrow /></a>
            </div>
            <div className={s.journal}>
              {articles.map(({ title, image, slug }) => (
                <article key={slug}>
                  <a href={url('/news/' + slug)}>
                    <div>
                      <Image src={image} alt="" width={540} height={330} sizes="(max-width: 760px) 90vw, 30vw"
                        unoptimized={!image.startsWith('/') || image.startsWith('/api/')} />
                    </div>
                    <h3>{title}<Diagonal /></h3>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={s.faq} id="faq">
          <div className={s.wrap}>
            <div><p className={s.kicker}>{t.faqSubtitle}</p><h2>{t.faqTitle}</h2></div>
            <div>
              {t.questions.map(([question, answer]) => (
                <details key={question} name="faq">
                  <summary>{question}<Plus aria-hidden="true" /></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className={s.contact} id="contact">
          <div className={s.wrap}>
            <div>
              <h2>{t.contact}</h2>
              <p>{t.prompt}</p>
              <a className={s.primary} href={url('/contact')}><Phone size={19} />{t.nav.consult}</a>
            </div>
            <Image src="/images/landing/car.webp" alt="" width={480} height={480} unoptimized />
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <div className={s.wrap}>
          <div>
            <a href="#top" className={s.logo} aria-label={t.brand} />
            <Socials label={t.socials} />
          </div>
          <div>
            <strong>{t.links}</strong>
            <a href={url('/products')}>{t.nav.products}</a>
            <a href="/funtec-products.pdf">{t.nav.catalogue}</a>
            <a href={url('/news')}>{t.nav.news}</a>
          </div>
          <div>
            <strong>{t.brand}</strong>
            <a href={url('/about')}>{t.nav.about}</a>
            <a href="#faq">{t.faqTitle}</a>
            <a href={url('/contact')}>{t.nav.contact}</a>
          </div>
          <div>
            <strong>{t.sales}</strong>
            <a href="tel:+989191771727" dir="ltr">+98 919 177 1727</a>
            <strong>{t.support}</strong>
            <a href="tel:+982133477355" dir="ltr">+98 21 3347 7355</a>
          </div>
          <a className={s.up} href="#top" aria-label={t.top}><ArrowUp /></a>
        </div>
      </footer>
    </div>
  )
}
