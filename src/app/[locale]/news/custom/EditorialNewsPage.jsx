"use client"

import { useRef, useEffect, useMemo, useState } from 'react'
import { getUrl as getPath } from '@/lib/utils'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowLeft,
  BarChart3,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Gauge,
  Images,
  Layers3,
  Menu,
  Phone,
  ShieldCheck,
  Sparkles,
  Target,
  UsersRound,
  Wrench,
  X,
  Zap,
} from 'lucide-react'
import PhoneModal from '@/app/components/PhoneModal/PhoneModal'
import styles from './EditorialNewsPage.module.css'

const iconMap = {
  chart: BarChart3,
  clock: Clock3,
  gauge: Gauge,
  layers: Layers3,
  shield: ShieldCheck,
  sparkles: Sparkles,
  target: Target,
  users: UsersRound,
  wrench: Wrench,
  zap: Zap,
}



export default function EditorialNewsPage({ locale = 'fa', article }) {
  const [activeTool, setActiveTool] = useState(0)
  const [activeImage, setActiveImage] = useState(null)
  const [openFaq, setOpenFaq] = useState(null)
  const progress = useRef(null)
  const [tocOpen, setTocOpen] = useState(false)
  const [showPhoneModal, setShowPhoneModal] = useState(false)
  const selectedTool = article.tool.tabs[activeTool]

  const schemas = useMemo(() => {
    const baseUrl = `https://funtec.ir${locale==='fa'?'':'/'+locale}/news/${article.slug}`
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.title,
        description: article.description,
        image: article.gallery.map((item) => `https://funtec.ir${item.src}`),
        inLanguage: 'fa-IR',
        mainEntityOfPage: baseUrl,
        author: { '@type': 'Organization', name: 'فان‌تک', url: 'https://funtec.ir' },
        publisher: {
          '@type': 'Organization',
          name: 'فان‌تک',
          logo: { '@type': 'ImageObject', url: 'https://funtec.ir/logo.png' },
        },
        dateModified: '2026-07-17',
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: article.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'فان‌تک', item: 'https://funtec.ir' },
          { '@type': 'ListItem', position: 2, name: 'اخبار و راهنما', item: `https://funtec.ir${locale==='fa'?'':'/'+locale}/news` },
          { '@type': 'ListItem', position: 3, name: article.title, item: baseUrl },
        ],
      },
    ]
  }, [article, locale])

  useEffect(() => {
    const updateProgress = () => {
      const root = document.documentElement
      const available = root.scrollHeight - window.innerHeight
      const ratio = available > 0 ? Math.min(1, Math.max(0, window.scrollY / available)) : 0
      if (progress.current) progress.current.style.transform = `scaleX(${ratio})`
    }
    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    return () => window.removeEventListener('scroll', updateProgress)
  }, [])

  useEffect(() => {
    if (activeImage === null) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setActiveImage(null)
      if (event.key === 'ArrowLeft') setActiveImage((current) => (current + 1) % article.gallery.length)
      if (event.key === 'ArrowRight') setActiveImage((current) => (current - 1 + article.gallery.length) % article.gallery.length)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeImage, article.gallery.length])

  const ToolIcon = iconMap[selectedTool.icon] || Sparkles

  return (
    <main
      className={styles.page}
      dir="rtl"
      style={{ '--article-accent': article.accent, '--article-accent-soft': article.accentSoft }}
    >
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <div className={styles.progressTrack} aria-hidden="true">
        <i ref={progress} />
      </div>

      <header className={styles.hero}>
        <Image
          src={article.heroImage}
          alt={article.heroAlt}
          fill
          priority
          sizes="100vw"
          className={styles.heroImage}
        />
        <div className={styles.heroShade} />
        <div className={styles.heroInner}>
          <nav className={styles.breadcrumb} aria-label="مسیر صفحه">
            <Link href={getPath(locale, '/')}>فان‌تک</Link>
            <ChevronLeft size={14} />
            <Link href={getPath(locale, '/news')}>راهنمای تخصصی</Link>
          </nav>
          <div className={styles.heroCopy}>
            <p className={styles.kicker}>{article.kicker}</p>
            <h1>{article.title}</h1>
            <p className={styles.heroLead}>{article.lead}</p>
            <div className={styles.heroActions}>
              <a href="#article-start" className={styles.primaryAction}>
                شروع مطالعه <ArrowLeft size={18} />
              </a>
              <Link href={getPath(locale, article.primaryProduct.href)} className={styles.textAction}>
                {article.primaryProduct.label} <ArrowLeft size={17} />
              </Link>
            </div>
          </div>
          <div className={styles.heroMeta}>
            {article.stats.map((stat) => (
              <div key={stat.label}>
                <span>{stat.label}</span>
                <strong>{stat.value}</strong>
              </div>
            ))}
          </div>
        </div>
      </header>

      <section className={styles.summaryBand} id="article-start">
        <div className={styles.container}>
          <div className={styles.summaryIntro}>
            <span>خلاصه اجرایی</span>
            <h2>{article.summaryTitle}</h2>
          </div>
          <div className={styles.summaryPoints}>
            {article.summary.map((item) => (
              <div key={item.title}>
                <Check size={17} />
                <p><strong>{item.title}</strong>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.toolSection} aria-labelledby="tool-title">
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.eyebrow}>ابزار تصمیم‌گیری</p>
              <h2 id="tool-title">{article.tool.title}</h2>
            </div>
            <p>{article.tool.description}</p>
          </div>
          <div className={styles.toolShell}>
            <div className={styles.toolTabs} role="tablist" aria-label={article.tool.title}>
              {article.tool.tabs.map((tab, index) => {
                const Icon = iconMap[tab.icon] || Sparkles
                return (
                  <button
                    type="button"
                    role="tab"
                    aria-selected={index === activeTool}
                    className={index === activeTool ? styles.toolTabActive : ''}
                    onClick={() => setActiveTool(index)}
                    key={tab.label}
                  >
                    <Icon size={18} />
                    <span>{tab.label}</span>
                  </button>
                )
              })}
            </div>
            <div className={styles.toolResult} role="tabpanel">
              <div className={styles.toolResultTop}>
                <ToolIcon size={27} />
                <span>{selectedTool.signal}</span>
              </div>
              <h3>{selectedTool.title}</h3>
              <p>{selectedTool.text}</p>
              <div className={styles.meter} aria-label={`امتیاز ${selectedTool.score} از 5`}>
                {[1, 2, 3, 4, 5].map((value) => <i key={value} className={value <= selectedTool.score ? styles.meterActive : ''} />)}
              </div>
              <Link href={getPath(locale, selectedTool.href)}>{selectedTool.linkLabel}<ArrowLeft size={17} /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.articleSection}>
        <div className={styles.container}>
          <button type="button" className={styles.mobileTocButton} onClick={() => setTocOpen((current) => !current)}>
            <Menu size={18} /> فهرست مقاله <ChevronDown size={17} />
          </button>
          <div className={styles.articleLayout}>
            <aside className={`${styles.toc} ${tocOpen ? styles.tocOpen : ''}`}>
              <p>در این راهنما</p>
              {article.sections.map((section, index) => (
                <a href={`#${section.id}`} key={section.id} onClick={() => setTocOpen(false)}>
                  <span>{String(index + 1).padStart(2, '0')}</span>{section.title}
                </a>
              ))}
              <Link className={styles.tocProduct} href={getPath(locale, article.primaryProduct.href)}>
                {article.primaryProduct.label}<ArrowLeft size={16} />
              </Link>
            </aside>

            <article className={styles.articleBody}>
              {article.sections.map((section, sectionIndex) => (
                <section id={section.id} key={section.id}>
                  <p className={styles.sectionNumber}>فصل {String(sectionIndex + 1).padStart(2, '0')}</p>
                  <h2>{section.title}</h2>
                  {section.paragraphs.map((paragraph, paragraphIndex) => (
                    <p key={paragraphIndex}>{paragraph}</p>
                  ))}
                  {section.link && (
                    <Link className={styles.inlineProduct} href={getPath(locale, section.link.href)}>
                      <span>{section.link.eyebrow}</span>
                      <strong>{section.link.label}</strong>
                      <ArrowLeft size={20} />
                    </Link>
                  )}
                  {section.image && (
                    <figure className={styles.articleImage}>
                      <Image src={section.image.src} alt={section.image.alt} fill sizes="(max-width: 800px) 100vw, 760px" />
                      <figcaption>{section.image.caption}</figcaption>
                    </figure>
                  )}
                </section>
              ))}
            </article>
          </div>
        </div>
      </section>

      <section className={styles.comparisonSection} aria-labelledby="comparison-title">
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <div><p className={styles.eyebrow}>مقایسه کاربردی</p><h2 id="comparison-title">{article.comparison.title}</h2></div>
            <p>{article.comparison.description}</p>
          </div>
          <div className={styles.comparisonTable}>
            <div className={`${styles.comparisonRow} ${styles.comparisonHeader}`}>
              <span>معیار</span><span>{article.comparison.columns[0]}</span><span>{article.comparison.columns[1]}</span>
            </div>
            {article.comparison.rows.map((row) => (
              <div className={styles.comparisonRow} key={row.label}>
                <strong>{row.label}</strong>
                <span className={styles.positiveCell}><Check size={16} />{row.good}</span>
                <span>{row.other}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.gallerySection} aria-labelledby="gallery-title">
        <div className={styles.container}>
          <div className={styles.galleryHeading}>
            <div><p className={styles.eyebrow}><Images size={16} /> تصاویر واقعی</p><h2 id="gallery-title">{article.galleryTitle}</h2></div>
            <p>{article.galleryDescription}</p>
          </div>
          <div className={styles.galleryGrid}>
            {article.gallery.map((item, index) => (
              <button
                type="button"
                key={item.src}
                className={index === 0 ? styles.galleryLarge : ''}
                onClick={() => setActiveImage(index)}
                aria-label={`باز کردن تصویر ${item.label}`}
              >
                <Image src={item.src} alt={item.alt} fill sizes={index === 0 ? '(max-width: 720px) 100vw, 52vw' : '(max-width: 720px) 50vw, 25vw'} />
                <span>{item.label}<b>{String(index + 1).padStart(2, '0')}</b></span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.productsSection} aria-labelledby="products-title">
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <div><p className={styles.eyebrow}>لینک‌های پیشنهادی</p><h2 id="products-title">{article.productsTitle}</h2></div>
            <p>{article.productsDescription}</p>
          </div>
          <div className={styles.productGrid}>
            {article.products.map((product) => (
              <Link href={getPath(locale, product.href)} key={product.href}>
                <div className={styles.productImage}><Image src={product.image} alt={product.alt} fill sizes="(max-width: 760px) 100vw, 33vw" /></div>
                <div className={styles.productCopy}>
                  <span>{product.tag}</span>
                  <h3>{product.title}</h3>
                  <p>{product.text}</p>
                  <strong>مشاهده محصول <ArrowLeft size={17} /></strong>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.faqSection} aria-labelledby="faq-title">
        <div className={styles.container}>
          <div className={styles.faqHeading}>
            <p className={styles.eyebrow}>پرسش‌های پرتکرار</p>
            <h2 id="faq-title">{article.faqTitle}</h2>
          </div>
          <div className={styles.faqList}>
            {article.faqs.map((faq, index) => {
              const isOpen = openFaq === index
              return (
                <div className={styles.faqItem} key={faq.question}>
                  <button type="button" aria-expanded={isOpen} onClick={() => setOpenFaq(isOpen ? null : index)}>
                    <span>{faq.question}</span><ChevronDown className={isOpen ? styles.chevronOpen : ''} size={20} />
                  </button>
                  {isOpen && <p>{faq.answer}</p>}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className={styles.finalCta}>
        <div className={styles.container}>
          <div className={styles.finalCtaInner}>
            <div className={styles.finalCtaImage}>
              <Image src={article.cta.image} alt={article.cta.alt} fill sizes="(max-width: 760px) 100vw, 42vw" />
            </div>
            <div className={styles.finalCtaCopy}>
              <p className={styles.eyebrow}>مشاوره انتخاب و جانمایی</p>
              <h2>{article.cta.title}</h2>
              <p>{article.cta.text}</p>
              <div>
                <button type="button" className={styles.primaryAction} onClick={() => setShowPhoneModal(true)}>
                  <Phone size={18} /> تماس با فان‌تک
                </button>
                <Link href={getPath(locale, article.primaryProduct.href)}>{article.primaryProduct.label}<ArrowLeft size={17} /></Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {showPhoneModal && (
        <PhoneModal
          onClose={() => setShowPhoneModal(false)}
          locale={locale}
          productName={article.primaryProduct.label}
        />
      )}

      {activeImage !== null && (
        <div className={styles.lightbox} role="dialog" aria-modal="true" onClick={(event) => event.target === event.currentTarget && setActiveImage(null)}>
          <button type="button" className={styles.lightboxClose} onClick={() => setActiveImage(null)} aria-label="بستن گالری"><X size={22} /></button>
          <button type="button" className={styles.lightboxPrev} onClick={() => setActiveImage((activeImage - 1 + article.gallery.length) % article.gallery.length)} aria-label="تصویر قبلی"><ChevronRight size={28} /></button>
          <div className={styles.lightboxImage}>
            <Image src={article.gallery[activeImage].src} alt={article.gallery[activeImage].alt} fill sizes="94vw" />
            <p>{article.gallery[activeImage].label}<span>{activeImage + 1} / {article.gallery.length}</span></p>
          </div>
          <button type="button" className={styles.lightboxNext} onClick={() => setActiveImage((activeImage + 1) % article.gallery.length)} aria-label="تصویر بعدی"><ChevronLeft size={28} /></button>
        </div>
      )}
    </main>
  )
}
