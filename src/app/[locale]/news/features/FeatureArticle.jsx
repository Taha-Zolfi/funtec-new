import Image from 'next/image'
import { ArrowDown, ArrowUpLeft, ChevronLeft, Layers3, NotebookPen, Puzzle, Sparkles, TrendingUp } from 'lucide-react'
import { getCatalogue } from '@/lib/catalogue'
import { serializeJsonLd } from '@/lib/serializeJsonLd'
import { copy } from '../../_landing/copy'
import Header from '../../_landing/Header'
import base from '../../_landing/landing.module.css'
import { schema } from '../post'
import GuideTool, { ShareGame } from './Tools'
import s from './features.module.css'

const icons = { studio: Layers3, ledger: NotebookPen, playroom: Puzzle, market: TrendingUp, yalda: Sparkles }
const dateFormat = new Intl.DateTimeFormat('fa-IR', { dateStyle: 'long', timeZone: 'Asia/Tehran' })

export default function FeatureArticle({ post }) {
  const { feature, languagePaths, slug, related, published, category } = post
  const { key, title, byline, summary, image, alt, toolName, toolIntro, sections, faqs, links } = feature
  const Icon = icons[key]
  const { nav, featured, skip } = copy.fa
  const products = getCatalogue('fa')
  return (
    <div className={base.page} dir="rtl">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema(post)) }} />
      <a className={base.skip} href="#content">{skip}</a>
      <Header locale="fa" nav={nav} featured={featured} currentPath={'/news/' + encodeURIComponent(slug)}
        languagePaths={languagePaths} products={[products[0], products[1], products[2], products[6]]} />
      <main className={s.main} data-feature={key} id="content">
        <article className={s.article}>
          <div className={s.wrap}>
            <nav className={s.crumbs} aria-label="مسیر صفحه">
              <a href="/">خانه</a><ChevronLeft size={15} aria-hidden="true" />
              <a href="/blog">مجله فان‌تک</a><ChevronLeft size={15} aria-hidden="true" />
              <a href={'/blog?topic=' + feature.topic}>{category}</a>
            </nav>
            <header className={s.hero}>
              <div className={s.heroText}>
                <p className={s.subtitle}>{byline}</p>
                <h1>{title}</h1>
                <p className={s.summary}>{summary}</p>
                <div className={s.actionRow}>
                  <a className={s.primary} href="#tool">{toolName}<ArrowDown size={18} aria-hidden="true" /></a>
                  <a className={s.textLink} href="#guide">متن راهنما</a>
                </div>
              </div>
              <div className={s.cover}>
                <Image src={image} alt={alt} fill preload sizes={key === 'market'
                  ? '(max-width: 700px) 100vw, 1240px'
                  : '(max-width: 850px) 100vw, (max-width: 1300px) 52vw, 670px'} />
              </div>
            </header>
            <div className={s.byline}><a href="/about">تحریریه فان‌تک</a><time dateTime={published}>{dateFormat.format(new Date(published))}</time></div>
            <section className={s.tool} id="tool" aria-labelledby="tool-heading">
              <div className={s.toolHeading}>
                <span aria-hidden="true"><Icon size={28} /></span>
                <div><h2 id="tool-heading">{toolName}</h2><p>{toolIntro}</p></div>
              </div>
              <noscript><p className={s.note}>برای تغییر ورودی‌ها و استفاده از ابزار، جاوااسکریپت مرورگر را فعال کنید. متن راهنما در ادامه در دسترس است.</p></noscript>
              <GuideTool kind={key} />
            </section>
            <div className={s.reading} id="guide">
              <aside className={s.toc}>
                <nav aria-label="فهرست راهنما">
                  <h2>در این راهنما</h2>
                  {post.toc.map(({ id, title }) => <a href={'#' + id} key={id}>{title}</a>)}
                </nav>
                <div className={s.resources}>
                  <h2>{key === 'yalda' ? 'بازی‌های بیشتر' : 'استعلام و مطالعه بیشتر'}</h2>
                  {links.map(({ href, label }) => <a href={href} key={href}>{label}<ArrowUpLeft aria-hidden="true" size={14} /></a>)}
                </div>
              </aside>
              <div className={s.copy}>
                {sections.map(([id, title, paragraphs]) => <section id={id} key={id}>
                  <h2>{title}</h2>
                  {paragraphs.map((text) => <p key={text}>{text}</p>)}
                </section>)}
                <section id="faq" className={s.faq}>
                  <h2>پرسش‌های متداول</h2>
                  {faqs.map(({ question, answer }) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
                </section>
              </div>
            </div>
            <aside className={s.callout}>
              <div>
                <h2>{key === 'yalda' ? 'هم‌بازی‌هایتان را دعوت کنید' : 'طرح و بودجه‌تان را با فان‌تک بررسی کنید'}</h2>
                <p>{key === 'yalda' ? 'پیوند کارت‌کش را برای خانواده و دوستان بفرستید.' : 'متراژ، شهر و نوع بازی مدنظر را بفرستید تا برای انتخاب تجهیزات و استعلام قیمت راهنمایی بگیرید.'}</p>
              </div>
              {key === 'yalda' ? <ShareGame /> : <div className={s.actionRow}>
                <a className={s.primary} href="https://wa.me/989191771727">مشاوره در واتس‌اپ<ArrowUpLeft size={16} aria-hidden="true" /></a>
                <a className={s.secondary} href="/products">تجهیزات فان‌تک</a>
              </div>}
            </aside>
            <section className={s.related}>
              <h2>راهنماهای مرتبط</h2>
              <div>
                {related.map(({ href, title, excerpt, image }) => (
                  <a href={href} key={href}>
                    <div className={s.thumb}>
                      {image.startsWith('/') && !image.startsWith('/api/') ?
                        <Image src={image} fill alt="" sizes="(max-width: 680px) 100vw, 220px" /> :
                        /* Existing CMS photos can be hosted on a different origin. */
                        <img src={image} alt="" loading="lazy" />}
                    </div>
                    <div><h3>{title}</h3><p>{excerpt}</p></div>
                    <ArrowUpLeft aria-hidden="true" size={20} />
                  </a>
                ))}
              </div>
              <a className={s.textLink} href="/blog">همه راهنماهای فان‌تک</a>
            </section>
          </div>
        </article>
      </main>
    </div>
  )
}
