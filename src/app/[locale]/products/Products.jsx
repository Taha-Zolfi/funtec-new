"use client"

import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { FiEye } from 'react-icons/fi'
import { Phone, TrendingUp, Shield, Award, Users, Factory, Globe, Wrench, BadgeDollarSign, Target, Rocket, Lightbulb, Star, Flashlight, Ghost, Gamepad2, Puzzle } from 'lucide-react'
import './Products.css'
import PhoneModal from '@/app/components/PhoneModal/PhoneModal'



// ─── SEO TEXT BLOCKS (keyword-rich, human-readable) ─────────────────────────

const SEO_BLOCKS_FA = [
  {
    id: 'lazertag',
    icon: Target,
    title: 'تولید کننده و فروشنده تجهیزات لیزرتگ در ایران',
    content: `فان‌تک پیشرو در تولید، فروش و راه‌اندازی تجهیزات لیزرتگ حرفه‌ای و تجاری در ایران است. 
    دستگاه‌های لیزرتگ سالنی و سرپوشیده ما با استاندارد بین‌المللی طراحی شده‌اند و مناسب شهربازی، 
    خانه کودک و مراکز تفریحی هستند. قیمت تجهیزات لیزرتگ ما رقابتی و مستقیم از کارخانه است. 
    برای اطلاع از هزینه راه‌اندازی لیزرتگ در شهربازی با کارشناسان ما تماس بگیرید.`,
    tags: ['لیزرتگ سالنی', 'لیزرتگ تجاری', 'لیزرتگ حرفه‌ای', 'خرید لیزرتگ', 'قیمت لیزرتگ']
  },
  {
    id: 'lazermaze',
    icon: Flashlight,
    title: 'تولید و فروش دستگاه لیزر ماز – راه‌اندازی حرفه‌ای',
    content: `لیزر ماز یکی از پرطرفدارترین تجهیزات شهربازی سرپوشیده و مدرن است. فان‌تک به عنوان 
    تولید کننده لیزر ماز تجاری، طراحی، ساخت و نصب سیستم‌های لیزر ماز شهربازی را با بهترین 
    قیمت ارائه می‌دهد. هزینه ساخت لیزر ماز بسته به ابعاد متفاوت است؛ برای دریافت مشاوره 
    رایگان و استعلام قیمت لیزر ماز با تیم ما تماس حاصل فرمایید.`,
    tags: ['خرید لیزر ماز', 'قیمت لیزر ماز', 'لیزر ماز شهربازی', 'لیزر ماز تجاری', 'راه‌اندازی لیزر ماز']
  },
  {
    id: 'horrortunnel',
    icon: Ghost,
    title: 'ساخت و فروش تونل وحشت و کلبه وحشت شهربازی',
    content: `تونل وحشت، کلبه وحشت و حریم وحشت از هیجان‌انگیزترین تفریحات شهربازی هستند. فان‌تک 
    با تجربه در طراحی و تولید کلبه وحشت حرفه‌ای، مناسب‌ترین راه‌حل‌ها را با قیمت کارخانه 
    ارائه می‌کند. هزینه ساخت تونل وحشت بسته به سناریو و متراژ محاسبه می‌شود. از ما بخواهید 
    تا ایده‌پردازی و طراحی کامل دستگاه حریم وحشت شما را انجام دهیم.`,
    tags: ['تونل وحشت شهربازی', 'کلبه وحشت', 'حریم وحشت', 'خرید کلبه وحشت', 'ساخت تونل وحشت']
  },
  {
    id: 'groupgames',
    icon: Gamepad2,
    title: 'تجهیزات بازی‌های گروهی و تیمی برای شهربازی',
    content: `دستگاه‌های بازی گروهی شهربازی بهترین سرمایه‌گذاری برای جذب خانواده‌ها و گروه‌هاست. 
    فان‌تک تولیدکننده تجهیزات بازی‌های تیمی شهربازی است که شامل بازی‌های تعاملی، چالش‌های 
    گروهی و تفریحات تیمی می‌شود. قیمت دستگاه بازی گروهی را با ما مقایسه کنید؛ ما مستقیم 
    از تولید می‌فروشیم.`,
    tags: ['بازی گروهی شهربازی', 'بازی تیمی', 'تفریحات تیمی', 'دستگاه بازی گروهی', 'خرید دستگاه بازی گروهی']
  },
  {
    id: 'kidzone',
    icon: Puzzle,
    title: 'تجهیزات و لوازم خانه کودک – جرثقیل دستی و بیشتر',
    content: `خانه کودک نیاز به تجهیزات ایمن، جذاب و بادوام دارد. فان‌تک تولیدکننده دستگاه‌های 
    خانه کودک از جمله جرثقیل دستی کودکان، بازی‌های کودکانه و لوازم شهربازی مناسب کودکان است. 
    قیمت لوازم خانه کودک ما رقابتی است. برای مشاوره در انتخاب دستگاه مناسب خانه کودک، 
    کارشناسان ما آماده‌اند.`,
    tags: ['خانه کودک', 'جرثقیل دستی کودکان', 'لوازم خانه کودک', 'دستگاه خانه کودک', 'بازی‌های کودکان شهربازی']
  }
]

const FAQ_FA = [
  { q: 'قیمت دستگاه لیزرتگ چقدر است؟', a: 'قیمت تجهیزات لیزرتگ بسته به ظرفیت و ویژگی‌ها متفاوت است. برای استعلام دقیق با کارشناسان فان‌تک تماس بگیرید.' },
  { q: 'هزینه راه‌اندازی لیزرتگ در شهربازی چقدر است؟', a: 'هزینه راه‌اندازی لیزرتگ سالنی شامل تجهیزات، نصب و آموزش می‌شود. فان‌تک بسته‌های کامل با قیمت کارخانه ارائه می‌دهد.' },
  { q: 'از کجا لیزرتگ بخریم؟', a: 'فان‌تک به عنوان تولیدکننده مستقیم لیزرتگ در ایران، بهترین انتخاب برای خرید تجهیزات لیزرتگ با قیمت کارخانه است.' },
  { q: 'هزینه ساخت تونل وحشت چقدر است؟', a: 'هزینه ساخت تونل وحشت و کلبه وحشت بسته به متراژ، سناریو و تجهیزات استفاده شده محاسبه می‌شود. مشاوره رایگان دارید.' },
  { q: 'چه سرمایه‌ای برای راه‌اندازی شهربازی نیاز است؟', a: 'سرمایه لازم برای راه‌اندازی شهربازی سرپوشیده به تجهیزات انتخابی بستگی دارد. فان‌تک بسته‌های مختلف برای هر بودجه دارد.' },
  { q: 'بهترین تولیدکننده لیزرتگ در ایران کیست؟', a: 'فان‌تک با سال‌ها تجربه در تولید و فروش تجهیزات لیزرتگ، لیزر ماز و شهربازی، یکی از معتبرترین تولیدکنندگان در ایران است.' }
]

const STATS = [
  { icon: TrendingUp, value: '100+', label: locale => locale === 'fa' ? 'پروژه موفق' : '500+ Projects' },
  { icon: Users, value: '100+', label: locale => locale === 'fa' ? 'مشتری راضی' : '120+ Clients' },
  { icon: Award, value: '۱۵+', label: locale => locale === 'fa' ? 'سال تجربه' : '15+ Years' },
  { icon: Shield, value: '۲۴/۷', label: locale => locale === 'fa' ? 'پشتیبانی' : 'Support' },
]

const PRODUCT_CARD_FALLBACK_IMAGES = {
  'لیزر-تگ': '/lasertag.webp',
  'laser-tag': '/lasertag.webp',
  'فلای-بال': '/basketball-action.webp',
  'فلاي-بال': '/basketball-action.webp',
  'fall-ball': '/basketball-action.webp',
  'fly-ball': '/basketball-action.webp',
  'بسکتبال-شهربازی': '/bb1.webp',
}

function getProductCardImage(product) {
  return product.images?.[0] || PRODUCT_CARD_FALLBACK_IMAGES[product.slug] || null
}


// ─── COMPONENT ──────────────────────────────────────────────────────────────

const Products = ({ initialProducts = [], locale = 'fa' }) => {
  const { t } = useTranslation('products')
  const [products, setProducts] = useState(initialProducts)
  const [loading, setLoading] = useState(!initialProducts.length)
  const [showPhoneModal, setShowPhoneModal] = useState(false)
  const [activeFaq, setActiveFaq] = useState(null)

  const isRtl = locale === 'fa' || locale === 'ar'

  useEffect(() => {
    if (!initialProducts.length) {
      const fetchProducts = async () => {
        try {
          const response = await fetch(`/api/products?locale=${locale}`)
          if (!response.ok) throw new Error('Failed to fetch products')
          const data = await response.json()
          const productsArray = Array.isArray(data) ? data : (data.data || [])
          setProducts(productsArray)
        } catch (error) {
          console.error('Error fetching products:', error)
        } finally {
          setLoading(false)
        }
      }
      fetchProducts()
    } else {
      setLoading(false)
    }
  }, [initialProducts.length, locale])

  if (loading && products.length === 0 && initialProducts.length === 0) {
    return (
      <div className="products-page-loading">
        <div className="loading-spinner"></div>
        <p>{t('list.loading')}</p>
      </div>
    )
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.1 }
    }
  }

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 90, damping: 18 }
    }
  }

  const filteredProducts = products.filter(product => {
    const name = (product.name || '').toLowerCase()
    const excluded = ['اسلپر', 'هند اسپید', 'هنداسپید', 'ایرهاکی']
    return !excluded.some(ex => name.includes(ex.toLowerCase()))
  })

  return (
    <div
      className="products-page-content"
      itemScope
      itemType="https://schema.org/CollectionPage"
    >

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section
        className="pp-hero-section"
        itemScope
        itemType="https://schema.org/WebPageElement"
        aria-label={locale === 'fa' ? 'معرفی تجهیزات شهربازی فان‌تک' : 'FunTech Amusement Equipment'}
      >
        <div className="pp-hero-particles" aria-hidden="true">
          {Array.from({ length: 20 }).map((_, i) => (
            <span key={i} className={`pp-particle pp-particle-${i % 5}`} style={{ '--delay': `${i * 0.3}s`, '--x': `${Math.random() * 100}%` }} />
          ))}
        </div>
        <div className="pp-hero-bg-glow" aria-hidden="true" />
        <div className="pp-hero-bg-grid" aria-hidden="true" />

        <motion.div
          className="pp-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <motion.span
            className="pp-hero-badge"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            {locale === 'fa'
              ? '🏆 تولید کننده و فروشنده تجهیزات شهربازی'
              : '🏆 Premium Amusement Equipment Manufacturer'}
          </motion.span>

          <h1 className="pp-hero-title" itemProp="name">
            {t('list.products2.hero.title')}
          </h1>

          {/* SEO subtitle - keyword dense */}
          {locale === 'fa' && (
            <p className="pp-hero-subtitle">
              تولید کننده لیزرتگ، لیزر ماز، تونل وحشت و تجهیزات شهربازی سرپوشیده
            </p>
          )}

          <p className="pp-hero-desc" itemProp="description">
            {t('list.products2.hero.description')}
          </p>

          {/* Stats Row */}
          <div className="pp-hero-stats" aria-label="آمار فان‌تک">
            {STATS.map(({ icon: Icon, value, label }, i) => (
              <motion.div
                key={i}
                className="pp-hero-stat"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
              >
                <Icon size={18} className="pp-stat-icon" aria-hidden="true" />
                <strong>{value}</strong>
                <span>{label(locale)}</span>
              </motion.div>
            ))}
          </div>

          <div className="pp-hero-actions">
            <Link href={`/${locale}/catalogue`} className="pp-btn pp-btn-primary">
              <FiEye size={20} aria-hidden="true" />
              <span>{t('list.products2.hero.viewButton')}</span>
            </Link>
            <button onClick={() => setShowPhoneModal(true)} className="pp-btn pp-btn-outline">
              <Phone size={20} aria-hidden="true" />
              <span>{t('list.products2.cta.button')}</span>
            </button>
          </div>
        </motion.div>
      </section>

      {/* ── INTRO / FEATURES ─────────────────────────────────────────────── */}
      <section className="pp-intro-section" aria-labelledby="features-heading">
        <div className="pp-container">
          <motion.div
            className="pp-section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="pp-section-tag">
              {locale === 'fa' ? 'چرا فان‌تک؟' : 'Why FunTech?'}
            </span>
            <h2 id="features-heading" dangerouslySetInnerHTML={{ __html: t('list.products2.intro.title') }} />
            <p dangerouslySetInnerHTML={{ __html: t('list.products2.intro.description') }} />
          </motion.div>

          <div className="pp-features-grid" role="list">
            {[
              { icon: Factory, key: "local", stat: locale === 'fa' ? 'تولید داخلی' : 'Local Mfg.' },
              { icon: Globe, key: "import", stat: locale === 'fa' ? 'واردات مستقیم' : 'Direct Import' },
              { icon: Wrench, key: "service", stat: locale === 'fa' ? 'خدمات پس از فروش' : 'After-Sale' },
              { icon: BadgeDollarSign, key: "price", stat: locale === 'fa' ? 'قیمت کارخانه' : 'Factory Price' },
              { icon: Target, key: "consult", stat: locale === 'fa' ? 'مشاوره رایگان' : 'Free Consult' },
              { icon: Rocket, key: "fast", stat: locale === 'fa' ? 'تحویل سریع' : 'Fast Delivery' },
              { icon: Lightbulb, key: "innovation", stat: locale === 'fa' ? 'نوآوری' : 'Innovation' },
              { icon: Star, key: "quality", stat: locale === 'fa' ? 'کیفیت برتر' : 'Top Quality' }
            ].map((feature, idx) => (
              <motion.div
                key={feature.key}
                className="pp-feature-card"
                role="listitem"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.07, duration: 0.5 }}
              >
                <div className="pp-feature-icon-wrapper" aria-hidden="true">
                  <feature.icon className="pp-feature-icon" size={28} />
                </div>
                <div className="pp-feature-stat">{feature.stat}</div>
                <h3>{t(`list.products2.intro.features.${feature.key}.title`)}</h3>
                <p>{t(`list.products2.intro.features.${feature.key}.description`)}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRODUCTS GRID ────────────────────────────────────────────────── */}
      <section
        className="pp-products-section"
        aria-labelledby="products-heading"
        itemScope
        itemType="https://schema.org/ItemList"
      >
        <div className="pp-container">
          <motion.div
            className="pp-section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="pp-section-tag">
              {locale === 'fa' ? 'محصولات' : 'Products'}
            </span>
            <h2 id="products-heading" className="pp-gradient-text">
              {t('list.products2.display.title')}
            </h2>
            <p>{t('list.products2.display.subtitle')}</p>
          </motion.div>

          <motion.div
            className="pp-products-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {filteredProducts.map((product, idx) => {
              const isComingSoon = (product.name || '').includes('آتش نشان')
              const productImage = getProductCardImage(product)
              const canonicalSlug = ['فلای-بال', 'فلاي-بال', 'fall-ball', 'fly-ball'].includes(product.slug)
                ? 'بسکتبال-شهربازی'
                : (product.slug || product.id)
              const productHref = isComingSoon ? '#' : `/${locale}/products/${canonicalSlug}`

              return (
                <motion.article
                  key={product.id}
                  className={`pp-product-card ${isComingSoon ? 'is-coming-soon' : ''}`}
                  variants={itemVariants}
                  itemScope
                  itemType="https://schema.org/Product"
                  itemProp="itemListElement"
                >
                  <meta itemProp="position" content={String(idx + 1)} />
                  <Link
                    href={productHref}
                    className={`pp-product-link ${isComingSoon ? 'cursor-default' : ''}`}
                    itemProp="url"
                    onClick={(e) => isComingSoon && e.preventDefault()}
                    aria-label={isComingSoon ? `${product.name} - به زودی` : `مشاهده ${product.name}`}
                  >
                    <div className="pp-product-image-wrapper">
                      {productImage ? (
                        <Image
                          src={productImage}
                          alt={`${product.name || t('list.unnamedProduct')} - فان‌تک`}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="pp-product-img"
                          loading={idx < 3 ? 'eager' : 'lazy'}
                          itemProp="image"
                        />
                      ) : (
                        <div className="pp-product-placeholder" aria-hidden="true">
                          <span>{product.name?.[0] || 'P'}</span>
                        </div>
                      )}

                      {!isComingSoon ? (
                        <div className="pp-product-overlay" aria-hidden="true">
                          <span className="pp-view-btn">{t('list.detailsButton')}</span>
                        </div>
                      ) : (
                        <div className="pp-coming-soon-overlay" aria-label="به زودی">
                          <span className="pp-coming-soon-text">
                            {locale === 'fa' ? 'به زودی...' : 'Coming Soon...'}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="pp-product-content">
                      <div className="pp-product-badge">
                        {isComingSoon
                          ? (t('list.comingSoon') || 'به زودی')
                          : t('list.products2.display.badge')}
                      </div>
                      <h3 className="pp-product-title" itemProp="name">
                        {product.name || t('list.unnamedProduct')}
                      </h3>
                      <p className="pp-product-desc" itemProp="description">
                        {product.short_description || t('list.noDescription')}
                      </p>


                      <div className="pp-product-footer">
                        {isComingSoon ? (
                          <span className="pp-read-more text-slate-500">
                            {t('list.preparing') || 'در حال آماده‌سازی'}
                          </span>
                        ) : (
                          <>
                            <span className="pp-read-more">
                              {t('list.readMore') || 'مشاهده جزئیات'}
                            </span>
                            <svg
                              className="pp-arrow-icon"
                              width="20" height="20"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              {isRtl
                                ? <path d="M19 12H5M5 12L12 19M5 12L12 5" />
                                : <path d="M5 12h14M12 5l7 7-7 7" />}
                            </svg>
                          </>
                        )}
                      </div>
                    </div>
                  </Link>
                </motion.article>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* ── SEO KEYWORD BLOCKS ───────────────────────────────────────────── */}
      {locale === 'fa' && (
        <section
          className="pp-seo-blocks-section"
          aria-label="اطلاعات محصولات"
        >
          <div className="pp-container">
            <motion.div
              className="pp-section-header"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="pp-section-tag">راهنمای خرید</span>
              <h2>همه چیز درباره تجهیزات <strong>شهربازی فان‌تک</strong></h2>
            </motion.div>

            <div className="pp-seo-blocks-grid">
              {SEO_BLOCKS_FA.map((block, idx) => (
                <motion.article
                  key={block.id}
                  className="pp-seo-content-block"
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  itemScope
                  itemType="https://schema.org/Article"
                >
                  <div className="pp-seo-block-icon" aria-hidden="true">
                    <block.icon size={36} strokeWidth={1.5} />
                  </div>
                  <h3 itemProp="headline">{block.title}</h3>
                  <p itemProp="description">{block.content}</p>
                  <div className="pp-seo-tags" aria-label="کلمات کلیدی مرتبط">
                    {block.tags.map(tag => (
                      <span key={tag} className="pp-seo-tag" itemProp="keywords">{tag}</span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── FAQ (Schema FAQ Page) ────────────────────────────────────────── */}
      {locale === 'fa' && (
        <section
          className="pp-faq-section"
          aria-labelledby="faq-heading"
          itemScope
          itemType="https://schema.org/FAQPage"
        >
          <div className="pp-container pp-faq-container">
            <motion.div
              className="pp-section-header"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="pp-section-tag">سوالات متداول</span>
              <h2 id="faq-heading">سوالات رایج درباره تجهیزات شهربازی</h2>
              <p>پاسخ به مهم‌ترین سوالات درباره خرید، قیمت و راه‌اندازی تجهیزات شهربازی</p>
            </motion.div>

            <div className="pp-faq-list" role="list">
              {FAQ_FA.map((faq, idx) => (
                <motion.div
                  key={idx}
                  className={`pp-faq-item ${activeFaq === idx ? 'is-open' : ''}`}
                  role="listitem"
                  itemScope
                  itemType="https://schema.org/Question"
                  initial={{ opacity: 0, x: isRtl ? 20 : -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.07 }}
                >
                  <button
                    className="pp-faq-question"
                    onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                    aria-expanded={activeFaq === idx}
                    itemProp="name"
                  >
                    <span>{faq.q}</span>
                    <span className="pp-faq-chevron" aria-hidden="true">
                      {activeFaq === idx ? '−' : '+'}
                    </span>
                  </button>
                  <AnimatePresence>
                    {activeFaq === idx && (
                      <motion.div
                        className="pp-faq-answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        itemScope
                        itemType="https://schema.org/Answer"
                        itemProp="acceptedAnswer"
                      >
                        <p itemProp="text">{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── LEGACY SEO TEXT (Warranty, Indoor) ──────────────────────────── */}
      <section className="pp-seo-section" aria-label="اطلاعات تکمیلی">
        <div className="pp-container pp-seo-container">
          <motion.div
            className="pp-seo-block"
            initial={{ opacity: 0, x: isRtl ? 30 : -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 dangerouslySetInnerHTML={{ __html: t('list.products2.seo.indoor.title') }} />
            <p dangerouslySetInnerHTML={{ __html: t('list.products2.seo.indoor.description') }} />
          </motion.div>

          <motion.div
            className="pp-seo-block"
            initial={{ opacity: 0, x: isRtl ? 30 : -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 dangerouslySetInnerHTML={{ __html: t('list.products2.seo.warranty.title') }} />
            <p dangerouslySetInnerHTML={{ __html: t('list.products2.seo.warranty.description') }} />
          </motion.div>

          {/* Hidden keyword cloud (visible to crawlers, subtle to users) */}
          <div className="pp-seo-keywords" aria-label="کلمات کلیدی">
            <h3>{t('detail.seo.keywords.title') || 'کلمات کلیدی مرتبط'}</h3>
            <p>
              تولید کننده لیزرتگ، فروشنده لیزرتگ، خرید لیزرتگ، قیمت لیزرتگ، تجهیزات لیزرتگ،
              دستگاه لیزرتگ، خرید تجهیزات لیزرتگ، قیمت تجهیزات لیزرتگ، تولید کننده تجهیزات لیزرتگ،
              فروش تجهیزات لیزرتگ، بازی لیزری شهربازی، قیمت بازی لیزری، خرید بازی لیزری،
              لیزرتگ سالنی، لیزرتگ سرپوشیده، لیزرتگ تجاری، لیزرتگ حرفه‌ای، راه اندازی لیزرتگ،
              هزینه راه اندازی لیزرتگ، لیزرتگ برای شهربازی، لیزرتگ برای خانه کودک،
              تولید کننده لیزر ماز، خرید لیزر ماز، قیمت لیزر ماز، فروش لیزر ماز،
              دستگاه لیزر ماز، تجهیزات لیزر ماز، لیزر ماز شهربازی، لیزر ماز تجاری، لیزر ماز حرفه‌ای،
              راه اندازی لیزر ماز، هزینه ساخت لیزر ماز، تولید کننده کلبه وحشت، خرید کلبه وحشت،
              قیمت کلبه وحشت، فروش کلبه وحشت، تونل وحشت شهربازی، تولید کننده تونل وحشت،
              قیمت تونل وحشت، خرید تونل وحشت، حریم وحشت شهربازی، دستگاه حریم وحشت،
              ساخت کلبه وحشت، هزینه ساخت تونل وحشت، بازی های گروهی شهربازی، بازی های تیمی شهربازی،
              دستگاه های گروهی شهربازی، تفریحات تیمی شهربازی، تجهیزات بازی گروهی،
              خرید دستگاه بازی گروهی، قیمت دستگاه بازی گروهی، تولید کننده بازی های گروهی شهربازی،
              لوازم خانه کودک، دستگاه های خانه کودک، تجهیزات خانه کودک، خرید لوازم خانه کودک،
              قیمت لوازم خانه کودک، تولید کننده خانه کودک، دستگاه مناسب خانه کودک،
              جرثقیل دستی کودکان، خرید جرثقیل دستی کودکان، قیمت جرثقیل دستی کودکان،
              بازی های کودکان شهربازی، تجهیزات مناسب کودکان، تولید کننده تجهیزات شهربازی،
              فروش تجهیزات شهربازی، خرید تجهیزات شهربازی، قیمت تجهیزات شهربازی،
              لوازم شهربازی، خرید لوازم شهربازی، قیمت لوازم شهربازی، تجهیزات شهربازی سرپوشیده،
              تجهیزات شهربازی مدرن، تجهیزات شهربازی جدید، راه اندازی شهربازی سرپوشیده،
              هزینه راه اندازی شهربازی، وسایل شهربازی برای سرمایه گذاری، بهترین تولید کننده لیزرتگ در ایران،
              خرید تجهیزات شهربازی با قیمت کارخانه، سرمایه لازم برای راه اندازی شهربازی
            </p>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section className="pp-cta-section" aria-labelledby="cta-heading">
        <div className="pp-cta-wrapper">
          <div className="pp-cta-glow" aria-hidden="true" />
          <motion.div
            className="pp-cta-icon-row"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            {[Target, Flashlight, Ghost, Gamepad2, Puzzle].map((Icon, i) => (
              <span key={i} className="pp-cta-emoji"><Icon size={32} strokeWidth={1.5} /></span>
            ))}
          </motion.div>
          <motion.h2
            id="cta-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            dangerouslySetInnerHTML={{ __html: t('list.products2.cta.title') }}
          />
          {locale === 'fa' && (
            <p className="pp-cta-subtext">
              از مشاوره رایگان تا راه‌اندازی کامل — کنارتان هستیم
            </p>
          )}
          <motion.button
            onClick={() => setShowPhoneModal(true)}
            className="pp-cta-button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label={locale === 'fa' ? 'تماس با فان‌تک' : 'Contact FunTech'}
          >
            <Phone size={20} aria-hidden="true" />
            {t('list.products2.cta.button')}
          </motion.button>
        </div>
      </section>

      {/* ── PHONE MODAL ──────────────────────────────────────────────────── */}
      <AnimatePresence>
        {showPhoneModal && (
          <PhoneModal
            onClose={() => setShowPhoneModal(false)}
            locale={locale}
            themeColor="#ffb300"
          />
        )}
      </AnimatePresence>
    </div>
  )
}

export default Products
