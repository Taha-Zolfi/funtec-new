"use client"

import { useEffect, useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowLeft,
  ArrowUpLeft,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleGauge,
  Clock3,
  Grid3X3,
  Monitor,
  Phone,
  RotateCcw,
  Ruler,
  ShieldCheck,
  Sparkles,
  Trophy,
  UsersRound,
  Weight,
  X,
} from 'lucide-react'
import PhoneModal from '@/app/components/PhoneModal/PhoneModal'
import { comparisonRows, faqs, scenarios, seoSections } from './basketballContent'
import styles from './BasketballArenaPage.module.css'

const scenarioIcons = {
  'tic-tac-toe': Grid3X3,
  countdown: Clock3,
  colors: Sparkles,
  timed: CircleGauge,
}

const galleryItems = [
  { src: '/bb1.webp', alt: 'نمای روبه رو از دربی بسکتبال فلای بال پنج نفره فان تک', label: 'میدان پنج نفره' },
  { src: '/bb2.webp', alt: 'نمای جانبی دستگاه بسکتبال گروهی فلای بال', label: 'بدنه تمام فلز' },
  { src: '/bb3.webp', alt: 'نمای نزدیک از لاین های رنگی بسکتبال فلای بال', label: 'لاین های رقابت' },
  { src: '/bb4.webp', alt: 'دربی بسکتبال فلای بال در محیط شهربازی', label: 'حضور در مجموعه' },
]

const lanes = [
  { label: 'لاین زرد', accent: 'amber' },
  { label: 'لاین قرمز', accent: 'red' },
  { label: 'لاین صورتی', accent: 'magenta' },
  { label: 'لاین سبز', accent: 'green' },
  { label: 'لاین آبی', accent: 'blue' },
]

function localizedPath(locale, path) {
  return locale === 'fa' ? path : `/${locale}${path}`
}

export default function BasketballArenaPage({ locale = 'fa' }) {
  const [activeScenario, setActiveScenario] = useState(scenarios[0].id)
  const [openFaq, setOpenFaq] = useState(null)
  const [showPhoneModal, setShowPhoneModal] = useState(false)
  const [scores, setScores] = useState([0, 0, 0, 0, 0])
  const [activeGallery, setActiveGallery] = useState(null)
  const [dimensionUnit, setDimensionUnit] = useState('cm')
  const currentScenario = useMemo(
    () => scenarios.find((scenario) => scenario.id === activeScenario) || scenarios[0],
    [activeScenario]
  )

  useEffect(() => {
    if (activeGallery === null) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setActiveGallery(null)
      if (event.key === 'ArrowLeft') setActiveGallery((current) => (current + 1) % galleryItems.length)
      if (event.key === 'ArrowRight') setActiveGallery((current) => (current - 1 + galleryItems.length) % galleryItems.length)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeGallery])

  const addScore = (index) => {
    setScores((current) => current.map((score, scoreIndex) => scoreIndex === index ? score + 1 : score))
  }

  const dimensions = dimensionUnit === 'cm'
    ? ['۲۷۰', '۳۲۰', '۲۹۰']
    : ['۲٫۷', '۳٫۲', '۲٫۹']

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'دربی بسکتبال فلای بال پنج نفره',
    description: 'دستگاه بسکتبال شهربازی پنج نفره با بدنه تمام فلز، بیش از یک تن فلز، مانیتور مرکزی و چهار سناریوی بازی.',
    image: galleryItems.map((item) => `https://funtec.ir${item.src}`),
    brand: { '@type': 'Brand', name: 'فان تک' },
    category: 'تجهیزات شهربازی و بازی گروهی',
    additionalProperty: [
      { '@type': 'PropertyValue', name: 'تعداد بازیکن', value: '۵ نفر هم زمان' },
      { '@type': 'PropertyValue', name: 'جنس بدنه', value: 'تمام فلز' },
      { '@type': 'PropertyValue', name: 'وزن سازه', value: 'بیش از یک تن فلز' },
      { '@type': 'PropertyValue', name: 'ابعاد', value: '۲۷۰ × ۳۲۰ × ۲۹۰ سانتی متر' },
      { '@type': 'PropertyValue', name: 'سناریوهای بازی', value: 'دوز، شمارش معکوس، رنگ ها، تایم دار' },
    ],
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'فان تک', item: 'https://funtec.ir/' },
      { '@type': 'ListItem', position: 2, name: 'محصولات', item: 'https://funtec.ir/products' },
      { '@type': 'ListItem', position: 3, name: 'دربی بسکتبال فلای بال', item: 'https://funtec.ir/products/بسکتبال-شهربازی' },
    ],
  }

  return (
    <main className={styles.page} dir="rtl">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <section className={styles.hero} aria-labelledby="basketball-title">
        <Image
          src="/bb1.webp"
          alt="دربی بسکتبال فلای بال فان تک با پنج لاین بازی"
          fill
          priority
          sizes="100vw"
          className={styles.heroImage}
        />
        <div className={styles.heroShade} />
        <div className={styles.laneRail} aria-hidden="true"><i /><i /><i /><i /><i /></div>
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <div className={styles.eyebrow}><span>FLY BALL / 5 LANE</span><b>محصول سفارشی فان تک</b></div>
            <h1 id="basketball-title"><span>دربی بسکتبال پنج نفره</span><em>فلای بال</em></h1>
            <p className={styles.heroLead}>
              پنج بازیکن، پنج لاین مستقل و یک نتیجه مشترک روی مانیتور مرکزی. سازه تمام فلز با چهار سناریوی بازی.
            </p>
            <div className={styles.heroActions}>
              <button type="button" className={styles.primaryAction} onClick={() => setShowPhoneModal(true)}>
                <Phone size={18} /> مشاوره و جانمایی
              </button>
              <a href="#scenarios" className={styles.textAction}>چهار سناریوی بازی <ArrowLeft size={18} /></a>
            </div>
            <dl className={styles.heroFacts}>
              <div><dt>PLAYERS</dt><dd>۵ نفر هم زمان</dd></div>
              <div><dt>STRUCTURE</dt><dd>بیش از ۱ تن فلز</dd></div>
              <div><dt>SIZE / CM</dt><dd>۲۷۰ × ۳۲۰ × ۲۹۰</dd></div>
            </dl>
          </div>
          <a className={styles.heroScroll} href="#overview" aria-label="مشاهده مشخصات محصول"><ChevronDown size={21} /></a>
        </div>
      </section>

      <section className={styles.specBand} id="overview" aria-label="مشخصات اصلی فلای بال">
        <div className={styles.container}>
          <p className={styles.bandTitle}>مشخصات در یک نگاه</p>
          <div className={styles.specGrid}>
            <div><UsersRound size={20} /><span>ظرفیت بازی</span><strong>۵ بازیکن هم زمان</strong></div>
            <div><Weight size={20} /><span>سازه صنعتی</span><strong>بیش از یک تن فلز</strong></div>
            <div><Ruler size={20} /><span>ابعاد</span><strong>۲۷۰ × ۳۲۰ × ۲۹۰</strong></div>
            <div><Monitor size={20} /><span>نمایش بازی</span><strong>مانیتور مرکزی</strong></div>
          </div>
        </div>
      </section>

      <section className={styles.introSection}>
        <div className={styles.container}>
          <div className={styles.introGrid}>
            <div className={styles.introHeading}>
              <p className={styles.sectionEyebrow}>۰۱ / منطق محصول</p>
              <h2>پنج لاین.<br />یک نتیجه مشترک.</h2>
            </div>
            <div className={styles.introBody}>
              <p>فلای بال برای زمانی طراحی شده که بسکتبال باید از یک رکورد انفرادی فراتر برود. پنج لاین کنار هم، پنج بازیکن در یک زمان و یک نمایشگر مرکزی، هر دور بازی را به یک مسابقه قابل دیدن تبدیل می کند.</p>
              <p>بدنه تمام فلز و ساختار سنگین آن، با مقیاس یک جاذبه تجاری هماهنگ است؛ نه یک دستگاه تک سبد که گروه را پشت صف نگه می دارد.</p>
              <div className={styles.inlineChecks}>
                <span><Check size={16} /> رقابت هم زمان</span>
                <span><Check size={16} /> بدون قفس سقفی بلند</span>
                <span><Check size={16} /> چهار ریتم بازی</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.visualStatement}>
        <div className={styles.container}>
          <div className={styles.statementImage}>
            <Image src="/bb4.webp" alt="فلای بال در محیط شهربازی و لاین های پنج گانه آن" fill sizes="(max-width: 900px) 100vw, 62vw" className={styles.cover} />
            <div className={styles.statementOverlay} />
            <div className={styles.statementCaption}><span>تمام فلز</span><strong>برای دیده شدن، بازی شدن و تکرار شدن</strong></div>
          </div>
          <div className={styles.statementAside}>
            <ShieldCheck size={27} />
            <p>بیش از یک تن فلز، پنج لاین مستقل و یک میدان باز که توجه را مستقیم به سمت بازیکن و سبد می برد.</p>
          </div>
        </div>
      </section>

      <section className={styles.scenarioSection} id="scenarios" aria-labelledby="scenarios-title">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
              <div><p className={styles.sectionEyebrow}>۰۲ / نرم افزار بازی</p><h2 id="scenarios-title">چهار بازی روی یک سازه.</h2></div>
            <p>سناریوها به بازیکن دلیل می دهند که فقط یک بار بازی نکند. انتخاب حالت، ریتم و نوع تمرکز لازم را تغییر می دهد.</p>
          </div>
          <div className={styles.scenarioLayout}>
            <div className={styles.scenarioTabs} role="tablist" aria-label="سناریوهای بازی فلای بال">
              {scenarios.map((scenario) => {
                const Icon = scenarioIcons[scenario.id]
                const selected = scenario.id === currentScenario.id
                return (
                  <button
                    type="button"
                    key={scenario.id}
                    role="tab"
                    aria-selected={selected}
                    className={`${styles.scenarioTab} ${selected ? styles.activeTab : ''} ${styles[scenario.accent]}`}
                    onClick={() => setActiveScenario(scenario.id)}
                  >
                    <span className={styles.tabNumber}>{scenario.number}</span>
                    <Icon size={21} />
                    <span>{scenario.shortTitle}</span>
                    <ChevronLeft size={17} className={styles.tabArrow} />
                  </button>
                )
              })}
            </div>
            <div className={`${styles.scenarioFeature} ${styles[currentScenario.accent]}`} role="tabpanel">
              <div className={styles.scenarioFeatureTop}><span>{currentScenario.number}</span><Trophy size={28} /></div>
              <h3>{currentScenario.title}</h3>
              <p>{currentScenario.description}</p>
              <p className={styles.scenarioDetail}>{currentScenario.detail}</p>
              <div className={styles.laneMeter} aria-hidden="true"><i /><i /><i /><i /><i /></div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.comparisonSection} aria-labelledby="comparison-title">
        <div className={styles.container}>
          <div className={styles.comparisonHeading}>
            <p className={styles.sectionEyebrow}>۰۳ / مقایسه</p>
            <h2 id="comparison-title">مسئله فقط<br />تعداد سبد نیست.</h2>
            <p>فلای بال برای رقابت گروهی طراحی شده است؛ نه فقط ثبت یک عدد روی نمایشگر.</p>
          </div>
          <div className={styles.comparisonTable}>
            <div className={`${styles.tableRow} ${styles.tableHeader}`}><span>معیار</span><span>فلای بال فان تک</span><span>مدل های رایج تک سبد بازار</span></div>
            {comparisonRows.map((row) => (
              <div className={styles.tableRow} key={row.label}>
                <strong>{row.label}</strong>
                <span className={styles.flyCell}><Check size={17} />{row.flyBall}</span>
                <span>{row.common}</span>
              </div>
            ))}
          </div>
          <p className={styles.comparisonNote}>مقایسه بر پایه الگوی رایج دستگاه های تک سبد بازار است؛ مشخصات هر محصول باید جداگانه بررسی شود.</p>
        </div>
      </section>

      <section className={styles.scoreboardSection} aria-labelledby="scoreboard-title">
        <div className={styles.container}>
          <div className={styles.scoreboardHeader}>
            <div>
              <p className={styles.sectionEyebrow}>تعامل زنده / پنج لاین</p>
              <h2 id="scoreboard-title">رقابت را امتحان کن.</h2>
            </div>
            <p>روی هر لاین بزن تا یک پرتاب موفق ثبت شود. همان چیزی که مانیتور مرکزی برای پنج بازیکن کنار هم انجام می‌دهد.</p>
          </div>
          <div className={styles.scoreboard}>
            <div className={styles.scoreboardTop}>
              <div><span>FLY BALL</span><strong>LIVE SCORE</strong></div>
              <p>{scores.reduce((total, score) => total + score, 0).toLocaleString('fa-IR')} پرتاب ثبت‌شده</p>
              <button type="button" onClick={() => setScores([0, 0, 0, 0, 0])} title="شروع دوباره"><RotateCcw size={18} /><span>شروع دوباره</span></button>
            </div>
            <div className={styles.scoreLanes}>
              {lanes.map((lane, index) => (
                <button type="button" key={lane.label} className={`${styles.scoreLane} ${styles[lane.accent]}`} onClick={() => addScore(index)}>
                  <span>{lane.label}</span>
                  <strong>{scores[index].toLocaleString('fa-IR')}</strong>
                  <small>ثبت پرتاب +</small>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.dimensionsSection} aria-labelledby="dimensions-title">
        <div className={styles.container}>
          <div className={styles.dimensionsGrid}>
            <div className={styles.dimensionsCopy}>
              <p className={styles.sectionEyebrow}>۰۴ / پلان نصب</p>
              <h2 id="dimensions-title">این عددها را<br />روی پلان بگذارید.</h2>
              <p>اندازه دستگاه ۲۷۰ × ۳۲۰ × ۲۹۰ سانتی متر است. برای جانمایی نهایی، فضای ایستادن پنج بازیکن، مسیر رفت و آمد، ورودی نصب و دسترسی سرویس نیز باید کنار ابعاد محصول دیده شود.</p>
              <button type="button" className={styles.outlineAction} onClick={() => setShowPhoneModal(true)}>بررسی جانمایی مجموعه <ArrowUpLeft size={17} /></button>
            </div>
            <div className={styles.dimensionsCard}>
              <div className={styles.dimensionTop}><Ruler size={25} /><span>ابعاد اعلام شده محصول</span></div>
              <div className={styles.unitSwitch} aria-label="واحد اندازه‌گیری">
                <button type="button" className={dimensionUnit === 'cm' ? styles.unitActive : ''} onClick={() => setDimensionUnit('cm')}>سانتی‌متر</button>
                <button type="button" className={dimensionUnit === 'm' ? styles.unitActive : ''} onClick={() => setDimensionUnit('m')}>متر</button>
              </div>
              <strong>{dimensions[0]} <b>×</b> {dimensions[1]} <b>×</b> {dimensions[2]}</strong>
              <small>{dimensionUnit === 'cm' ? 'سانتی متر' : 'متر'}</small>
              <div className={styles.measureLines}><i /><i /><i /></div>
              <p>پیش از نصب، پلان و مسیر ورود محل بررسی می شود.</p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.gallerySection} aria-labelledby="gallery-title">
        <div className={styles.container}>
          <div className={styles.galleryTitle}><p className={styles.sectionEyebrow}>۰۵ / تصاویر واقعی</p><h2 id="gallery-title">جزئیات سازه و نصب</h2></div>
          <div className={styles.galleryGrid}>
            {galleryItems.map((item, index) => (
              <figure key={item.src} className={`${styles.galleryItem} ${index === 0 ? styles.galleryLarge : ''}`}>
                <button type="button" onClick={() => setActiveGallery(index)} aria-label={`باز کردن تصویر ${item.label}`}>
                  <Image src={item.src} alt={item.alt} fill sizes={index === 0 ? '(max-width: 760px) 100vw, 56vw' : '(max-width: 760px) 50vw, 27vw'} className={styles.cover} />
                  <figcaption>{item.label}<span>{String(index + 1).padStart(2, '0')}</span></figcaption>
                </button>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.seoSection} aria-labelledby="guide-title">
        <div className={styles.container}>
          <div className={styles.seoHeader}>
            <div><p className={styles.sectionEyebrow}>۰۶ / اطلاعات تکمیلی</p><h2 id="guide-title">مشخصات، مقایسه<br />و راهنمای انتخاب</h2></div>
            <p>جزئیاتی که پیش از انتخاب یک دستگاه بسکتبال پنج نفره برای شهربازی، مرکز تفریحی یا سالن بازی باید در نظر گرفت.</p>
          </div>
          <div className={styles.articleLayout}>
            <nav className={styles.articleNav} aria-label="فهرست راهنمای فلای بال">
              <span>فهرست راهنما</span>
              {seoSections.map((section, index) => <a href={`#${section.id}`} key={section.id}>{String(index + 1).padStart(2, '0')}. {section.title}</a>)}
            </nav>
            <article className={styles.article}>
              {seoSections.map((section) => (
                <section id={section.id} key={section.id}>
                  <h3>{section.title}</h3>
                  {section.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
                </section>
              ))}
            </article>
          </div>
        </div>
      </section>

      <section className={styles.faqSection} aria-labelledby="faq-title">
        <div className={styles.container}>
          <div className={styles.faqHeading}><p className={styles.sectionEyebrow}>۰۷ / سوال های اجرایی</p><h2 id="faq-title">قبل از سفارش</h2></div>
          <div className={styles.faqList}>
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index
              return (
                <div className={`${styles.faqItem} ${isOpen ? styles.faqOpen : ''}`} key={faq.question}>
                  <button type="button" aria-expanded={isOpen} onClick={() => setOpenFaq(isOpen ? null : index)}>
                    <span>{faq.question}</span><ChevronDown size={20} />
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
            <div className={styles.finalCtaCopy}>
              <p className={styles.sectionEyebrow}>بررسی جانمایی</p>
              <h2>پلان مجموعه را بفرستید.</h2>
              <p>ابعاد فضا یا عکس محل پیشنهادی را آماده کنید تا درباره جانمایی دربی بسکتبال فلای بال گفت وگو کنیم.</p>
              <div><button type="button" className={styles.primaryAction} onClick={() => setShowPhoneModal(true)}><Phone size={18} /> تماس با فان تک</button><Link className={styles.ctaLink} href={localizedPath(locale, '/products')}>مشاهده محصولات <ArrowLeft size={17} /></Link></div>
            </div>
            <div className={styles.finalCtaImage}><Image src="/bb2.webp" alt="بدنه فلزی دستگاه بسکتبال فلای بال فان تک" fill sizes="(max-width: 900px) 100vw, 42vw" className={styles.cover} /></div>
          </div>
        </div>
      </section>

      {activeGallery !== null && (
        <div className={styles.lightbox} role="dialog" aria-modal="true" aria-label="گالری تصاویر فلای بال" onClick={(event) => event.target === event.currentTarget && setActiveGallery(null)}>
          <button type="button" className={styles.lightboxClose} onClick={() => setActiveGallery(null)} aria-label="بستن گالری"><X size={23} /></button>
          <button type="button" className={styles.lightboxPrev} onClick={() => setActiveGallery((activeGallery - 1 + galleryItems.length) % galleryItems.length)} aria-label="تصویر قبلی"><ChevronRight size={29} /></button>
          <div className={styles.lightboxImage}>
            <Image src={galleryItems[activeGallery].src} alt={galleryItems[activeGallery].alt} fill sizes="94vw" className={styles.lightboxMedia} />
            <p>{galleryItems[activeGallery].label}<span>{String(activeGallery + 1).padStart(2, '0')} / 04</span></p>
          </div>
          <button type="button" className={styles.lightboxNext} onClick={() => setActiveGallery((activeGallery + 1) % galleryItems.length)} aria-label="تصویر بعدی"><ChevronLeft size={29} /></button>
        </div>
      )}

      {showPhoneModal && <PhoneModal onClose={() => setShowPhoneModal(false)} locale={locale} themeColor="#ffb11b" />}
    </main>
  )
}
