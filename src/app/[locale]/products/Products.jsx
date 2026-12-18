import Image from 'next/image'
import {
  ArrowUpLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  FileDown,
  Factory,
  Globe,
  Wrench,
  BadgeDollarSign,
  Target,
  Rocket,
  Lightbulb,
  Star,
  Plus,
  House,
} from 'lucide-react'
import { getUrl } from '@/lib/utils'
import { copy } from '../_landing/copy'
import Photo from '../_landing/Photo'
import { guides, faqs } from './guide'
import { labels, groups } from './copy'
import Showcase from './Showcase'
import Browse from './Browse'
import Sales from './Sales'
import s from './products.module.css'

const features = {
  local: Factory,
  import: Globe,
  service: Wrench,
  price: BadgeDollarSign,
  consult: Target,
  fast: Rocket,
  innovation: Lightbulb,
  quality: Star,
}
const guideSlugs = ['لیزر-تگ', 'لیزر-ماز', 'حریم-وحشت', 'بسکتبال-شهربازی', 'خانه-کودک']
const strip = (text) => text.replace(/<\/?strong>/g, '')

function Card({ item, t, list, Arrow }) {
  const Tag = item.href ? 'a' : 'div'
  const local = item.image.startsWith('/') && !item.image.startsWith('/api/')
  return (
    <article className={s.card} style={{ '--accent': item.color }}>
      <Tag href={item.href || undefined} className={s.cardBody}>
        <Photo
          fill
          sizes="(max-width: 650px) 94vw, (max-width: 1000px) 45vw, 30vw"
          unoptimized={!local}
          src={item.image}
          alt=""
          className={s.photo}
        />
        <span className={s.badge}>
          {item.href ? t.filters[groups.indexOf(item.category)] : list.comingSoon}
        </span>
        <div className={s.cardText}>
          <div>
            <h3>{item.name}</h3>
            <p>{item.short_description || list.noDescription}</p>
          </div>
          {item.href && (
            <span className={s.arrow}>
              <Arrow size={25} />
            </span>
          )}
        </div>
      </Tag>
    </article>
  )
}

export default function Products({ locale, items, list }) {
  const t = labels[locale]
  const { intro, seo, cta, display } = list.products2
  const { nav } = copy[locale]
  const Arrow = locale === 'en' ? ArrowUpRight : ArrowUpLeft
  const Chevron = locale === 'en' ? ChevronRight : ChevronLeft
  const links = Object.fromEntries(
    items.filter((item) => item.href).map(({ slug, name, href }) => [slug, { name, href }]),
  )
  const search = items.map(({ category, name, slug, short_description }) => ({
    category,
    search: [name, slug, short_description].join(' '),
  }))
  const stats = locale === 'fa' ? ['۱۰۰+', '۱۰۰+', '۱۵+', '۲۴/۷'] : ['100+', '100+', '15+', '24/7']
  const assistance = (
    <aside className={s.help}>
      <Image src="/images/landing/concierge.webp" width={160} height={140} alt="" unoptimized />
      <h3>{t.need}</h3>
      <p>{t.help}</p>
      <Sales locale={locale} />
    </aside>
  )
  return (
    <main className={s.main} id="main">
      <section className={s.hero} aria-labelledby="products-title">
        <div className={s.wrap}>
          <div className={s.heroCopy}>
            <nav className={s.trail} aria-label={nav.products}>
              <a href={getUrl(locale, '/')}>
                <House size={16} />
                {nav.home}
              </a>
              <Chevron size={15} />
              <span aria-current="page">{nav.products}</span>
            </nav>
            <h1 id="products-title">
              {t.title}
              <strong>{t.accent}</strong>
            </h1>
            <p>{t.intro}</p>
            <div className={s.actions}>
              <a href={getUrl(locale, '/catalogue')} className={s.primary}>
                <BookOpen size={20} />
                {t.catalogue}
              </a>
              <Sales locale={locale} />
            </div>
          </div>
          <Showcase locale={locale} links={links} />
        </div>
      </section>

      <section id="catalogue" className={s.wrap} aria-labelledby="list-title">
        <h2 id="list-title" className={s.sr}>
          {display.title}
        </h2>
        <Browse locale={locale} items={search} help={assistance}>
          {items.map((item) => (
            <Card key={item.slug} item={item} t={t} list={list} Arrow={Arrow} />
          ))}
        </Browse>
      </section>

      <section className={s.why} aria-labelledby="why">
        <div className={s.wrap}>
          <div className={s.numbers}>
            {stats.map((stat, i) => (
              <div key={i}>
                <bdi dir="ltr">{stat}</bdi>
                <span>{t.numbers[i]}</span>
              </div>
            ))}
          </div>
          <div className={s.factory}>
            <Photo fill src="/seo-factory.webp" sizes="90vw" alt="" />
            <div>
              <span className={s.kicker}>{t.why}</span>
              <h2 id="why">{strip(intro.title)}</h2>
              <p>{strip(intro.description)}</p>
            </div>
          </div>
          <div className={s.features}>
            {Object.entries(intro.features).map(([key, feature]) => {
              const Icon = features[key] ?? Star
              return (
                <div key={key}>
                  <Icon size={26} />
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <div className={s.wrap}>
        <section className={s.guide} aria-labelledby="guide">
          <div>
            <span className={s.kicker}>{nav.products}</span>
            <h2 id="guide">{t.guide}</h2>
            <a href="/funtec-products.pdf" className={s.download} download>
              <FileDown size={20} />
              {t.pdf}
            </a>
          </div>
          <div className={s.rows}>
            {locale === 'fa' &&
              guides.map(({ title, content, tags }, i) => {
                const link = links[guideSlugs[i]]
                return (
                  <details name="equipment" key={title} open={i === 0}>
                    <summary>
                      {title}
                      <Plus size={20} />
                    </summary>
                    <p>{content}</p>
                    <div className={s.tags}>
                      {tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    {link && (
                      <a href={link.href}>
                        {t.more} <Arrow size={18} />
                      </a>
                    )}
                  </details>
                )
              })}
            {Object.values(seo).map(({ title, description }, i) => (
              <details key={title} name="equipment" open={locale !== 'fa' && i === 0}>
                <summary>
                  {strip(title)}
                  <Plus size={20} />
                </summary>
                <p>{strip(description)}</p>
              </details>
            ))}
          </div>
        </section>
        {locale === 'fa' && (
          <section className={s.guide} aria-labelledby="faq">
            <div>
              <span className={s.kicker}>سؤالات متداول</span>
              <h2 id="faq">{t.faq}</h2>
            </div>
            <div className={s.rows}>
              {faqs.map(({ q, a }) => (
                <details name="questions" key={q}>
                  <summary>
                    {q}
                    <Plus size={20} />
                  </summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </section>
        )}
        <section className={s.cta} aria-labelledby="contact-title">
          <div>
            <h2 id="contact-title">{strip(cta.title)}</h2>
            <p>{strip(cta.description)}</p>
            <div className={s.actions}>
              <Sales locale={locale} />
              <a href={getUrl(locale, '/contact')}>
                {nav.contact}
                <Arrow size={18} />
              </a>
            </div>
          </div>
          <Image src="/images/landing/general-ferris.webp" width={495} height={550} alt="" unoptimized />
        </section>
      </div>
    </main>
  )
}
