"use client"

import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import Image from 'next/image'
import Link from 'next/link'
import GridShine from './GridShine'
import './ProductsSection.css'

const ProductsSection = ({ locale = 'fa' }) => {
  const { t } = useTranslation('home')
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(true)
  const [hoveredProduct, setHoveredProduct] = useState(null)

  const createLocalizedPath = (path) => {
    if (path.startsWith('http')) return path
    return `/${locale}${path.startsWith('/') ? '' : '/'}${path}`
  }

  const products = [
    {
      id: 'laser-tag',
      slug: 'لیزر-تگ',
      name: t('productsSection.mainProducts.laserTag.title') || 'تجهیزات حرفه‌ای لیزر تگ',
      category: locale === 'fa' ? 'تجهیزات شهربازی سرپوشیده' : 'Indoor Amusement Equipment',
      description: t('productsSection.mainProducts.laserTag.description') || 'سیستم لیزر تگ حرفه‌ای فان‌تک؛ مجهز به جلیقه‌های بی‌سیم نسل ۴، سنسورهای با حساسیت میلی‌ثانیه‌ای و نرم‌افزار جامع مدیریت بازی.',
      image: '/lasertag.webp',
      href: '/products/لیزر-تگ',
      specs: locale === 'fa'
        ? ['جلیقه بی‌سیم فرکانس اختصاصی', '۱۶ سناریوی بازی هوشمند', 'گارانتی ۲۴ ماهه قطعات', 'بازگشت سرمایه < ۶ ماه']
        : ['Wireless Smart Vests', '16 Game Scenarios', '24-Month Hardware Warranty', 'Fast ROI < 6 Months'],
      icon: (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="12" cy="12" r="1" />
        </svg>
      ),
      color: 'blue',
      badge: locale === 'fa' ? 'پرفروش‌ترین محصول' : 'Best Seller'
    },
    {
      id: 'laser-maze',
      slug: 'لیزر-ماز',
      name: t('productsSection.mainProducts.laserMaze.title') || 'لیزر ماز (معمای لیزری)',
      category: locale === 'fa' ? 'بازی‌های حرکتی و مهارتی' : 'Agility & Skill Maze',
      description: t('productsSection.mainProducts.laserMaze.description') || 'چالش عبور از پرتوهای متقاطع لیزری سبز در اتاق تاریک با افکت دود و سیستم زمان‌سنجی رقابتی برای جلب حداکثر هیجان.',
      image: '/lasermaze.webp',
      href: '/products/لیزر-ماز',
      specs: locale === 'fa'
        ? ['پرتوهای لیزر ۵۳۲nm سبز صنعتی', 'سنسورهای فوتودیود حساس', 'اتصال به مه‌ساز و صوت DMX', 'رتبه‌بندی آنلاین رکوردها']
        : ['532nm Green Industrial Lasers', 'High-speed Photodiodes', 'DMX Fog & Sound Sync', 'Live Leaderboard Screen'],
      icon: (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M3 9h18M9 21V9" />
        </svg>
      ),
      color: 'yellow',
      badge: locale === 'fa' ? 'محبوب مراکز خرید' : 'Mall Favorite'
    },
    {
      id: 'horror-zone',
      slug: 'حریم-وحشت',
      name: t('productsSection.mainProducts.horrorZone.title') || 'اتاق وحشت و اسکیپ روم',
      category: locale === 'fa' ? 'تفریحات ماجراجویانه هیجانی' : 'Horror Walkthrough & Escape',
      description: t('productsSection.mainProducts.horrorZone.description') || 'طراحی و ساخت صفر تا صد دالان‌های وحشت، المان‌های مکانیکی پنوماتیک، سناریونویسی سینمایی و افکت‌های ترس ناگهانی.',
      image: '/horrorzone.webp',
      href: '/products/حریم-وحشت',
      specs: locale === 'fa'
        ? ['اکچوآتورهای پنوماتیک حرکتی', 'نورپردازی تعاملی هوشمند', 'سناریو و دکوراسیون سفارشی', 'دوربین و ایمنی سراسری']
        : ['Pneumatic Scare Actuators', 'Smart Interactive Lighting', 'Custom Thematic Decor', 'Full CCTV & Safety System'],
      icon: (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5" />
          <path d="M2 12l10 5 10-5" />
        </svg>
      ),
      color: 'red',
      badge: locale === 'fa' ? 'بیشترین نرخ سودآوری' : 'Highest Profit Rate'
    },
    {
      id: 'horror-cinema',
      slug: 'سینما-وحشت',
      name: t('productsSection.mainProducts.horrorCinema.title') || 'سینما چندبعدی و شبیه‌ساز',
      category: locale === 'fa' ? 'سینماهای چندبعدی و VR' : 'Multi-D Motion Cinema',
      description: t('productsSection.mainProducts.horrorCinema.description') || 'سیستم شبیه‌ساز حرکتی ۶ درجه آزادی با جلوه‌های باد، آب، رعد، ضربه و صدای فراگیر استریوفونیک برای تجربه واقع‌گرایانه.',
      image: '/horrorcinema.webp',
      href: '/products/سینما-وحشت',
      specs: locale === 'fa'
        ? ['پلتفرم حرکتی هیدرولیک/پنوماتیک', 'جلوه‌های محیطی (آب، باد، طوفان)', 'سیستم صوتی فراگیر دالبی', 'آرشیو ۳۰+ فیلم اختصاصی']
        : ['Hydraulic/Pneumatic Motion Base', 'Environmental FX (Wind, Spray)', 'Dolby Surround Sound', '30+ Exclusive Movie Pack'],
      icon: (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18" />
          <path d="M7 2v20M17 2v20M2 12h20M2 7h5M2 17h5M17 17h5M17 7h5" />
        </svg>
      ),
      color: 'purple',
      badge: locale === 'fa' ? 'تکنولوژی پیشرفته' : 'Advanced Tech'
    }
  ]

  // Schema.org Product markup for SEO
  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    'name': locale === 'fa' ? 'تجهیزات شهربازی و محصولات تفریحی فان‌تک' : 'FunTec Amusement Park Products',
    'itemListElement': products.map((item, index) => ({
      '@type': 'ListItem',
      'position': index + 1,
      'item': {
        '@type': 'Product',
        'name': item.name,
        'description': item.description,
        'category': item.category,
        'image': `https://funtecco.com${item.image}`,
        'brand': {
          '@type': 'Brand',
          'name': 'FunTec'
        },
        'manufacturer': {
          '@type': 'Organization',
          'name': locale === 'fa' ? 'شرکت فنی مهندسی فان‌تک' : 'FunTec Engineering'
        },
        'offers': {
          '@type': 'AggregateOffer',
          'priceCurrency': 'IRR',
          'availability': 'https://schema.org/InStock'
        }
      }
    }))
  }

  return (
    <section
      className={`products-section uni-sec ${isVisible ? 'visible' : ''}`}
      ref={sectionRef}
      id="products"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <GridShine seed={11} count={7} />
      <div className="products-container">
        {/* Header */}
        <div className="products-header">
          <span className="products-badge scroll-animate">
            {t('productsSection.badge') || (locale === 'fa' ? 'خط تولید کارخانه فان‌تک' : 'Factory Production Line')}
          </span>
          <h2 className="products-title scroll-animate delay-1">
            {t('productsSection.title') || (locale === 'fa' ? 'تجهیزات استاندارد شهربازی و مراکز سرگرمی' : 'Standard Amusement Park & Entertainment Equipment')}
          </h2>
          <p className="products-subtitle scroll-animate delay-2">
            {t('productsSection.subtitle') || (locale === 'fa' ? 'طراحی مهندسی و تولید صنعتی وسایل شهربازی سرپوشیده مطابق آخرین استانداردهای ایمنی ملی با ۲۴ ماه گارانتی قطعات' : 'Engineered amusement equipment manufactured to strict national safety standards with 24 months hardware warranty.')}
          </p>
        </div>

        {/* Products Grid */}
        <div className="products-grid">
          {products.map((product, index) => (
            <article
              key={product.id}
              className={`product-card product-${product.color} scroll-animate delay-${index + 3}`}
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              <div className="product-card-inner">
                {/* Image Section */}
                <div className="product-image-wrapper">
                  <Image
                    src={product.image}
                    alt={`${product.name} - تجهیزات شهربازی فان تک`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="product-image"
                    loading="lazy"
                  />
                  <div className="product-image-overlay" />

                  {/* Commercial Badge */}
                  <div className="product-commercial-badge">
                    <span>{product.badge}</span>
                  </div>

                  {/* Floating Icon */}
                  <div className={`product-floating-icon ${hoveredProduct === product.id ? 'active' : ''}`}>
                    {product.icon}
                  </div>

                  {/* Subtle sweep */}
                  <div className="product-shine" />
                </div>

                {/* Content Section */}
                <div className="product-content">
                  <div className="product-category-row">
                    <span className="product-cat-pill">{product.category}</span>
                  </div>

                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-description">{product.description}</p>

                  {/* Technical Spec Chips */}
                  <div className="product-specs-list">
                    {product.specs.map((spec, sIdx) => (
                      <span key={sIdx} className="product-spec-chip">
                        <svg className="spec-check-icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        {spec}
                      </span>
                    ))}
                  </div>

                  <div className="product-footer-row">
                    <Link
                      href={createLocalizedPath(product.href)}
                      className="product-button"
                      prefetch={false}
                    >
                      <span>{t('productsSection.viewDetails') || (locale === 'fa' ? 'مشخصات فنی و استعلام قیمت' : 'Technical Specs & Pricing')}</span>
                      <svg className="product-button-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d={locale === 'fa' ? "M19 12H5M12 19l-7-7 7-7" : "M5 12h14M12 5l7 7-7 7"} />
                      </svg>
                    </Link>
                  </div>
                </div>

                {/* Corner Decorations */}
                <div className="product-corner tl" />
                <div className="product-corner tr" />
                <div className="product-corner bl" />
                <div className="product-corner br" />
              </div>
            </article>
          ))}
        </div>

        {/* View All Button */}
        <div className="products-cta scroll-animate delay-5">
          <Link href={`/${locale}/products`} className="products-view-all-button">
            <span>
              {t('productsSection.viewAll') || (locale === 'fa' ? 'مشاهده کاتالوگ کامل تجهیزات شهربازی' : 'View Complete Amusement Catalog')}
              <span className="view-all-arrow">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d={locale === 'fa' ? "M19 12H5M12 19l-7-7 7-7" : "M5 12h14M12 5l7 7-7 7"} />
                </svg>
              </span>
            </span>
            <span className="view-all-particles">
              <span className="particle" style={{ '--tx': '25px', '--ty': '-20px' }}></span>
              <span className="particle" style={{ '--tx': '20px', '--ty': '-30px' }}></span>
              <span className="particle" style={{ '--tx': '30px', '--ty': '-15px' }}></span>
              <span className="particle" style={{ '--tx': '22px', '--ty': '-25px' }}></span>
              <span className="particle" style={{ '--tx': '28px', '--ty': '-22px' }}></span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  )
}

export default ProductsSection
