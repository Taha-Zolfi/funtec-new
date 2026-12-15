'use client'

import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import Image from 'next/image'
import Link from 'next/link'

const ProductsSection = ({ locale = 'fa' }) => {
  const { t } = useTranslation('home')
  const createLocalizedPath = (path) => {
    if (path.startsWith('http')) return path
    return `${locale === 'fa' ? '' : '/' + locale}${path.startsWith('/') ? '' : '/'}${path}`
  }

  const products = [
    {
      id: 'laser-tag',
      slug: 'لیزر-تگ',
      name: t('productsSection.mainProducts.laserTag.title') || 'تجهیزات حرفه‌ای لیزر تگ',
      category: locale === 'fa' ? 'تجهیزات شهربازی سرپوشیده' : 'Indoor Amusement Equipment',
      description:
        t('productsSection.mainProducts.laserTag.description') ||
        'سیستم لیزر تگ حرفه‌ای فان‌تک؛ مجهز به جلیقه‌های بی‌سیم نسل ۴، سنسورهای با حساسیت میلی‌ثانیه‌ای و نرم‌افزار جامع مدیریت بازی.',
      image: '/lasertag.webp',
      href: '/products/لیزر-تگ',
      specs:
        locale === 'fa'
          ? [
              'جلیقه بی‌سیم فرکانس اختصاصی',
              '۱۶ سناریوی بازی هوشمند',
              'گارانتی ۲۴ ماهه قطعات',
              'بازگشت سرمایه < ۶ ماه',
            ]
          : [
              'Wireless Smart Vests',
              '16 Game Scenarios',
              '24-Month Hardware Warranty',
              'Fast ROI < 6 Months',
            ],
      icon: (
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="12" cy="12" r="1" />
        </svg>
      ),
      color: 'blue',
      badge: locale === 'fa' ? 'پرفروش‌ترین محصول' : 'Best Seller',
    },
    {
      id: 'laser-maze',
      slug: 'لیزر-ماز',
      name: t('productsSection.mainProducts.laserMaze.title') || 'لیزر ماز (معمای لیزری)',
      category: locale === 'fa' ? 'بازی‌های حرکتی و مهارتی' : 'Agility & Skill Maze',
      description:
        t('productsSection.mainProducts.laserMaze.description') ||
        'چالش عبور از پرتوهای متقاطع لیزری سبز در اتاق تاریک با افکت دود و سیستم زمان‌سنجی رقابتی برای جلب حداکثر هیجان.',
      image: '/lasermaze.webp',
      href: '/products/لیزر-ماز',
      specs:
        locale === 'fa'
          ? [
              'پرتوهای لیزر ۵۳۲nm سبز صنعتی',
              'سنسورهای فوتودیود حساس',
              'اتصال به مه‌ساز و صوت DMX',
              'رتبه‌بندی آنلاین رکوردها',
            ]
          : [
              '532nm Green Industrial Lasers',
              'High-speed Photodiodes',
              'DMX Fog & Sound Sync',
              'Live Leaderboard Screen',
            ],
      icon: (
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M3 9h18M9 21V9" />
        </svg>
      ),
      color: 'yellow',
      badge: locale === 'fa' ? 'محبوب مراکز خرید' : 'Mall Favorite',
    },
    {
      id: 'horror-zone',
      slug: 'حریم-وحشت',
      name: t('productsSection.mainProducts.horrorZone.title') || 'اتاق وحشت و اسکیپ روم',
      category: locale === 'fa' ? 'تفریحات ماجراجویانه هیجانی' : 'Horror Walkthrough & Escape',
      description:
        t('productsSection.mainProducts.horrorZone.description') ||
        'طراحی و ساخت صفر تا صد دالان‌های وحشت، المان‌های مکانیکی پنوماتیک، سناریونویسی سینمایی و افکت‌های ترس ناگهانی.',
      image: '/horrorzone.webp',
      href: '/products/حریم-وحشت',
      specs:
        locale === 'fa'
          ? [
              'اکچوآتورهای پنوماتیک حرکتی',
              'نورپردازی تعاملی هوشمند',
              'سناریو و دکوراسیون سفارشی',
              'دوربین و ایمنی سراسری',
            ]
          : [
              'Pneumatic Scare Actuators',
              'Smart Interactive Lighting',
              'Custom Thematic Decor',
              'Full CCTV & Safety System',
            ],
      icon: (
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5" />
          <path d="M2 12l10 5 10-5" />
        </svg>
      ),
      color: 'red',
      badge: locale === 'fa' ? 'بیشترین نرخ سودآوری' : 'Highest Profit Rate',
    },
    {
      id: 'horror-cinema',
      slug: 'سینما-وحشت',
      name: t('productsSection.mainProducts.horrorCinema.title') || 'سینما چندبعدی و شبیه‌ساز',
      category: locale === 'fa' ? 'سینماهای چندبعدی و VR' : 'Multi-D Motion Cinema',
      description:
        t('productsSection.mainProducts.horrorCinema.description') ||
        'سیستم شبیه‌ساز حرکتی ۶ درجه آزادی با جلوه‌های باد، آب، رعد، ضربه و صدای فراگیر استریوفونیک برای تجربه واقع‌گرایانه.',
      image: '/horrorcinema.webp',
      href: '/products/سینما-وحشت',
      specs:
        locale === 'fa'
          ? [
              'پلتفرم حرکتی هیدرولیک/پنوماتیک',
              'جلوه‌های محیطی (آب، باد، طوفان)',
              'سیستم صوتی فراگیر دالبی',
              'آرشیو ۳۰+ فیلم اختصاصی',
            ]
          : [
              'Hydraulic/Pneumatic Motion Base',
              'Environmental FX (Wind, Spray)',
              'Dolby Surround Sound',
              '30+ Exclusive Movie Pack',
            ],
      icon: (
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18" />
          <path d="M7 2v20M17 2v20M2 12h20M2 7h5M2 17h5M17 17h5M17 7h5" />
        </svg>
      ),
      color: 'purple',
      badge: locale === 'fa' ? 'تکنولوژی پیشرفته' : 'Advanced Tech',
    },
  ]

  // Schema.org Product markup for SEO
  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: locale === 'fa' ? 'تجهیزات شهربازی و محصولات تفریحی فان‌تک' : 'FunTec Amusement Park Products',
    itemListElement: products.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Product',
        name: item.name,
        description: item.description,
        category: item.category,
        image: `https://funtec.ir${item.image}`,
        brand: {
          '@type': 'Brand',
          name: 'FunTec',
        },
        manufacturer: {
          '@type': 'Organization',
          name: locale === 'fa' ? 'شرکت فنی مهندسی فان‌تک' : 'FunTec Engineering',
        },
        url: 'https://funtec.ir' + createLocalizedPath(item.href),
      },
    })),
  }

  return (
    <section
      className="r-block"

      id="products"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />

      <div className="r-bound r-columns">
        {/* Header */}
        <div className="products-header">
          <span className="products-badge scroll-animate">
            {t('productsSection.badge') ||
              (locale === 'fa' ? 'خط تولید کارخانه فان‌تک' : 'Factory Production Line')}
          </span>
          <h2 className="products-title scroll-animate delay-1">
            {t('productsSection.title') ||
              (locale === 'fa'
                ? 'تجهیزات استاندارد شهربازی و مراکز سرگرمی'
                : 'Standard Amusement Park & Entertainment Equipment')}
          </h2>
          <p className="products-subtitle scroll-animate delay-2">
            {t('productsSection.subtitle') ||
              (locale === 'fa'
                ? 'طراحی مهندسی و تولید صنعتی وسایل شهربازی سرپوشیده مطابق آخرین استانداردهای ایمنی ملی با ۲۴ ماه گارانتی قطعات'
                : 'Engineered amusement equipment manufactured to strict national safety standards with 24 months hardware warranty.')}
          </p>
        </div>

        <div>
          {products.map((p, i) => (
            <details className="r-fold" name="factory" key={p.id} open={i === 0}>
              <summary>
                <small>{number(i + 1)}</small>
                {p.name}
              </summary>
              <div>
                <img loading="lazy" src={p.image} alt={p.name} />
                <small>
                  {p.category} · {p.badge}
                </small>
                <p>{p.description}</p>
                <ul>
                  {p.specs.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                <More href={createLocalizedPath(p.href)}>{t('productsSection.viewDetails')}</More>
              </div>
            </details>
          ))}
          <Jump href={createLocalizedPath('/products')}>
            {locale === 'fa' ? 'همه محصولات' : 'All products'}
          </Jump>
        </div>
      </div>
    </section>
  )
}
export default ProductsSection
import { number, Jump, More } from '../studio/Kit'
