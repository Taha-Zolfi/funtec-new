import Link from 'next/link'
import Image from 'next/image'

import initTranslations from '../../i18n'
import { siteUrl, getUrl } from '@/lib/utils'

/* Compact inline icon set — no external icon dependency, keeps the
   section self-contained and consistent with the industrial theme. */
function SeoIcon({ name }) {
    const shapes = {
        badge: <path d="M12 2l2.4 5 5.6.7-4 3.9 1 5.5L12 14.9 6 17l1-5.5-4-3.9 5.6-.7L12 2z" />,
        route: <><circle cx="6" cy="18" r="2.6" /><circle cx="18" cy="6" r="2.6" /><path d="M18 8.6V13a4 4 0 0 1-4 4H8.6" /></>,
        factory: <><path d="M3 21V10l5 3.2V10l5 3.2V6l6 3.6V21z" /><path d="M8 21v-4M13 21v-4M18 21v-4" /></>,
        target: <><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="3.5" /><path d="M12 1.5v4M12 18.5v4M1.5 12h4M18.5 12h4" /></>,
        key: <><circle cx="8" cy="8" r="4.5" /><path d="M11.2 11.2 20 20M16.5 16.5 19 14" /></>,
        chart: <><path d="M3 3v18h18" /><path d="M7 14.5l4-4.5 3 3 5-6.5" /></>,
        pin: <><path d="M12 21.5S5 15.4 5 10a7 7 0 0 1 14 0c0 5.4-7 11.5-7 11.5z" /><circle cx="12" cy="10" r="2.6" /></>,
        shield: <><path d="M12 3l7 3v5c0 4.6-3 7.6-7 9-4-1.4-7-4.4-7-9V6l7-3z" /><path d="M9 11.5l2 2 4-4" /></>,
    }
    return (
        <svg className="seo-svg" viewBox="0 0 24 24" width="22" height="22" fill="none"
            stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"
            strokeLinejoin="round" aria-hidden="true">
            {shapes[name]}
        </svg>
    )
}

const SEOContentSection = async ({ locale = 'fa' }) => {
    const { t } = await initTranslations(locale, ['home'])
    const isRtl = locale === 'fa' || locale === 'ar'
    const direction = isRtl ? 'rtl' : 'ltr'
    const pageUrl = `${siteUrl}${getUrl(locale, '')}`

    // Roadmap steps power both the visible list and the HowTo schema.
    const roadmapSteps = [1, 2, 3, 4].map((n) => ({
        title: t(`seoSection.roadmap.step${n}.title`),
        desc: t(`seoSection.roadmap.step${n}.desc`),
    }))
    const stepLabels = ['۰۱', '۰۲', '۰۳', '۰۴']

    // --- Structured data: HowTo (setup guide) + Article (long-form) ---
    const howToSchema = {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: t('seoSection.roadmap.title'),
        description: t('seoSection.intro').replace(/<[^>]+>/g, ''),
        image: `${siteUrl}/seo-hero.webp`,
        step: roadmapSteps.map((s, i) => ({
            '@type': 'HowToStep',
            position: i + 1,
            name: s.title,
            text: s.desc,
        })),
    }

    const articleSchema = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: t('seoSection.article.title'),
        description: t('seoSection.article.lead'),
        image: `${siteUrl}/seo-hero.webp`,
        inLanguage: locale,
        author: { '@type': 'Organization', name: 'فان‌تک', url: siteUrl },
        publisher: {
            '@type': 'Organization',
            name: 'فان‌تک',
            logo: { '@type': 'ImageObject', url: `${siteUrl}/logo.png` },
        },
        mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
    }

    return (
        <section
            id="guide" className="seo-content-section uni-sec"
            dir={direction}
            aria-labelledby="seo-section-title"
        >


            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify([howToSchema, articleSchema]) }}
            />

            <div className="seo-container">
                {/* 1. Editorial header */}
                <header className="seo-head">
                    <span className="seo-eyebrow">
                        <SeoIcon name="badge" />
                        {t('seoSection.badge')}
                    </span>
                    <h2 id="seo-section-title" className="seo-head-title">
                        {t('seoSection.mainTitle')}
                    </h2>
                    <p
                        className="seo-head-lead"
                        dangerouslySetInnerHTML={{ __html: t('seoSection.intro') }}
                    />
                    <p className="seo-price-pill">{t('seoSection.priceListHighlight')}</p>
                {locale==='fa'&&<nav className="park-toc" aria-label="فهرست راهنمای خرید">{[['roadmap','مسیر راه‌اندازی'],['returns','مقایسه هزینه‌ها'],['planning','راهنمای خرید'],['locations','شهرهای تحت پوشش'],['guide-faq','پرسش‌ها']].map(([id,text])=><a href={'#'+id} key={id}>{text} ↓</a>)}</nav>}
                </header>
                {/* 2. Hero banner */}
                <figure className="seo-banner">
                    <Image
                        src="/seo-hero.webp"
                        alt="خرید تجهیزات شهربازی و لیست قیمت وسایل شهربازی سرپوشیده"
                        fill
                        sizes="(max-width: 1200px) 100vw, 1200px"
                        className="seo-banner-img"
                        loading="lazy"
                    />
                    <figcaption className="seo-banner-cap">
                        تولید و راه‌اندازی تجهیزات شهربازی مدرن با استاندارد ملی
                    </figcaption>
                </figure>

                {/* 3. Setup roadmap (HowTo) */}
                <div id="roadmap" className="seo-block">
                    <div className="seo-block-head">
                        <span className="seo-kicker">
                            <SeoIcon name="route" /> نقشه راه سرمایه‌گذاری
                        </span>
                        <h3 className="seo-block-title">{t('seoSection.roadmap.title')}</h3>
                    </div>
                    <ol className="seo-steps">
                        {roadmapSteps.map((s, i) => (
                            <li className="seo-step" key={i}>
                                <span className="seo-step-num">{stepLabels[i]}</span>
                                <h4 className="seo-step-title">{s.title}</h4>
                                <p className="seo-step-desc">{s.desc}</p>
                            </li>
                        ))}
                    </ol>
                </div>
                {/* 4. Factory & standards */}
                <article className="seo-feature">
                    <div className="seo-feature-text">
                        <span className="seo-feature-ico"><SeoIcon name="shield" /></span>
                        <h3>{t('seoSection.factory.title')}</h3>
                        <p>{t('seoSection.factory.desc1')}</p>
                        <p>{t('seoSection.factory.desc2')}</p>
                        <ul className="seo-checks">
                            {(t('seoSection.factory.list', { returnObjects: true }) || []).map((item, i) => (
                                <li key={i}>{item}</li>
                            ))}
                        </ul>
                        <Link href={`${locale==='fa'?'':'/'+locale}/products`} className="seo-textlink" prefetch={false}>
                            {t('seoSection.factory.linkBtn')}<span aria-hidden="true"> ←</span>
                        </Link>
                    </div>
                    <figure className="seo-feature-media">
                        <Image
                            src="/seo-factory.webp"
                            alt="مرکز فروش لوازم شهربازی و کارخانه تولید تجهیزات"
                            fill
                            sizes="(max-width: 900px) 100vw, 50vw"
                            className="seo-cover"
                            loading="lazy"
                        />
                    </figure>
                </article>

                {/* 5. Laser tag */}
                <article className="seo-feature reverse highlight">
                    <div className="seo-feature-text">
                        <span className="seo-feature-ico"><SeoIcon name="target" /></span>
                        <h3>{t('seoSection.laserTag.title')}</h3>
                        <p dangerouslySetInnerHTML={{ __html: t('seoSection.laserTag.desc1') }} />
                        <p dangerouslySetInnerHTML={{ __html: t('seoSection.laserTag.desc2') }} />
                        <Link href={`${locale==='fa'?'':'/'+locale}/products/لیزر-تگ`} className="seo-textlink" prefetch={false}>
                            {t('seoSection.laserTag.linkBtn')}<span aria-hidden="true"> ←</span>
                        </Link>
                    </div>
                    <figure className="seo-feature-media">
                        <Image
                            src="/seo-lasertag.webp"
                            alt="خرید تجهیزات لیزرتگ و قیمت جلیقه و تفنگ لیزرتگ"
                            fill
                            sizes="(max-width: 900px) 100vw, 50vw"
                            className="seo-cover"
                            loading="lazy"
                        />
                    </figure>
                </article>
                {/* 6. Escape room & VR */}
                <article className="seo-feature">
                    <div className="seo-feature-text">
                        <span className="seo-feature-ico"><SeoIcon name="key" /></span>
                        <h3>{t('seoSection.escapeRoom.title')}</h3>
                        <p dangerouslySetInnerHTML={{ __html: t('seoSection.escapeRoom.desc1') }} />
                        <p dangerouslySetInnerHTML={{ __html: t('seoSection.escapeRoom.desc2') }} />
                        <div className="seo-chips">
                            {(t('seoSection.escapeRoom.tags', { returnObjects: true }) || []).map((tag, i) => (
                                <span className="seo-chip" key={i}>{tag}</span>
                            ))}
                        </div>
                        <Link href={`${locale==='fa'?'':'/'+locale}/products/اتاق-فرار`} className="seo-textlink" prefetch={false}>
                            {t('seoSection.escapeRoom.linkBtn')}<span aria-hidden="true"> ←</span>
                        </Link>
                    </div>
                    <figure className="seo-feature-media">
                        <Image
                            src="/seo-escaperoom.webp"
                            alt="خرید لیزرماز و راه اندازی اتاق فرار و سینما وحشت"
                            fill
                            sizes="(max-width: 900px) 100vw, 50vw"
                            className="seo-cover"
                            loading="lazy"
                        />
                    </figure>
                </article>

                {/* 7. ROI table */}
                <div id="returns" className="seo-block">
                    <div className="seo-block-head">
                        <span className="seo-kicker">
                            <SeoIcon name="chart" /> تحلیل اقتصادی ۱۴۰۵
                        </span>
                        <h3 className="seo-block-title">{t('seoSection.roiTable.title')}</h3>
                        <p className="seo-block-intro">{t('seoSection.roiTable.intro')}</p>
                    </div>
                    <div className="seo-table-scroll">
                        <table className="seo-table">
                            <caption className="seo-sr-only">{t('seoSection.roiTable.caption')}</caption>
                            <thead>
                                <tr>
                                    {(t('seoSection.roiTable.headers', { returnObjects: true }) || []).map((h, i) => (
                                        <th scope="col" key={i}>{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {(t('seoSection.roiTable.rows', { returnObjects: true }) || []).map((row, i) => (
                                    <tr key={i}>
                                        <th scope="row">{row[0]}</th>
                                        <td>{row[1]}</td>
                                        <td className="seo-num">{row[2]}</td>
                                        <td className="seo-num seo-td-strong">{row[3]}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p className="seo-table-note">{t('seoSection.roiTable.note')}</p>
                </div>
                {/* 8. Long-form article with sticky sidebar */}
                <div id="planning" className="seo-longform">
                    <aside className="seo-aside" aria-hidden="true">
                        <div className="seo-aside-sticky">
                            <figure className="seo-character">
                                <Image
                                    src="/seo-character.webp"
                                    alt="کاراکتر فان‌تک - نماد خرید مطمئن تجهیزات شهربازی"
                                    width={400}
                                    height={500}
                                    className="seo-character-img"
                                    loading="lazy"
                                />
                                <span className="seo-character-glow" />
                            </figure>
                            <div className="seo-hud">
                                <div className="seo-hud-head">
                                    <span className="seo-hud-dot" />
                                    وضعیت بازار تفریحات
                                </div>
                                <div className="seo-hud-row">
                                    <span>رشد سالانه</span><span className="seo-up">+۱۸٪</span>
                                </div>
                                <div className="seo-hud-row">
                                    <span>بازگشت سرمایه</span><span className="seo-warn">۶ ماه</span>
                                </div>
                                <div className="seo-hud-row">
                                    <span>گارانتی محصولات</span><span className="seo-up">۱۰ سال</span>
                                </div>
                                <div className="seo-hud-foot">تحلیل فان‌تک · ۱۴۰۵</div>
                            </div>
                        </div>
                    </aside>

                    <article className="seo-article">
                        <h3 className="seo-article-title">{t('seoSection.article.title')}</h3>
                        <p className="seo-article-lead">{t('seoSection.article.lead')}</p>

                        <h4>{t('seoSection.article.h1')}</h4>
                        <p>{t('seoSection.article.p1')}</p>
                        <h4>{t('seoSection.article.h2')}</h4>
                        <p>{t('seoSection.article.p2')}</p>
                        <h4>{t('seoSection.article.h3')}</h4>
                        <p>{t('seoSection.article.p3')}</p>
                        <h4>{t('seoSection.article.h4')}</h4>
                        <p>{t('seoSection.article.p4')}</p>

                        <div className="seo-article-quote">
                            <p>{t('seoSection.article.conclusion')}</p>
                        </div>
                    </article>
                </div>
                {/* 9. Coverage */}
                <div id="locations" className="seo-block">
                    <div className="seo-block-head">
                        <span className="seo-kicker">
                            <SeoIcon name="pin" /> پوشش سراسری
                        </span>
                        <h3 className="seo-block-title">{t('seoSection.location.title')}</h3>
                        <p className="seo-block-intro">{t('seoSection.location.desc')}</p>
                    </div>
                    <ul className="seo-cities">
                        {['تهران', 'مشهد', 'اصفهان', 'کیش', 'مازندران', 'اهواز', 'تبریز', 'شیراز'].map((c) => (
                            <li className="seo-city" key={c}>
                                <SeoIcon name="pin" />{c}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* 10. Investor FAQ */}
                <div id="guide-faq" className="seo-block">
                    <div className="seo-block-head">
                        <h3 className="seo-block-title">{t('seoSection.faq.title')}</h3>
                    </div>
                    <div className="seo-faq">
                        {[1, 2, 3].map((n) => (
                            <div className="seo-faq-item" key={n}>
                                <h4 className="seo-faq-q">{t(`seoSection.faq.q${n}`)}</h4>
                                <p className="seo-faq-a">{t(`seoSection.faq.a${n}`)}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* 11. Consultation CTA */}
                <div className="seo-cta">
                    <div className="seo-cta-text">
                        <span className="seo-cta-tag">{t('seoSection.cta.tag')}</span>
                        <p className="seo-cta-title">{t('seoSection.cta.title')}</p>
                        <p className="seo-cta-sub">{t('seoSection.cta.sub')}</p>
                    </div>
                    <div className="seo-cta-actions">
                        <Link href={`/${locale}/contact`} className="seo-btn-primary" prefetch={false}>
                            {t('seoSection.cta.primaryBtn')}
                        </Link>
                        <Link href={`${locale==='fa'?'':'/'+locale}/products`} className="seo-btn-secondary" prefetch={false}>
                            {t('seoSection.cta.secondaryBtn')}
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default SEOContentSection

