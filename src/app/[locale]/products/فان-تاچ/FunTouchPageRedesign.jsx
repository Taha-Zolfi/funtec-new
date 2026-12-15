"use client"

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
    ArrowUpLeft,
    Check,
    ChevronDown,
    Headphones,
    Hexagon,
    Monitor,
    Phone,
    Ruler,
    Shield,
    Sparkles,
    Trophy,
    Users,
    Zap,
} from 'lucide-react'
import PhoneModal from '@/app/components/PhoneModal/PhoneModal'
import { longParagraphs } from './FunTouchPage'

const faCopy = {
    kicker: 'سیستم بازی فان‌تک / ۰۱',
    title: 'فان‌تاچ فان‌تک',
    intro: 'یک زمین بازی تعاملی برای رقابت سریع، بازی گروهی و ساختن تجربه‌ای که تماشاگر را هم درگیر می‌کند.',
    cta: 'مشاوره خرید',
    article: 'مقایسه سازه فلزی و چوبی',
    players: 'تا ۶ بازیکن هم‌زمان',
    structure: 'سازه تمام فلزی',
    warranty: '۱۲ ماه گارانتی / ۶۰ ماه خدمات',
    specsLabel: 'یک نگاه سریع',
    specsTitle: 'برای کار تجاری ساخته شده',
    featuresKicker: 'جزئیات سیستم',
    featuresTitle: 'سادگی در اجرا، عمق در بازی',
    featuresIntro: 'هر بخش از فان‌تاچ برای استفاده مداوم در مجموعه‌های تفریحی طراحی شده است؛ از لمس اول تا مدیریت صف و تکرار بازی.',
    storyKicker: 'چیدمان و توسعه',
    storyTitle: 'اندازه را با فضای خودت هماهنگ کن',
    storyText: 'ماژول‌های شش‌ضلعی کنار هم یک سیستم قابل توسعه می‌سازند. می‌توانی با یک چیدمان اقتصادی شروع کنی و هم‌زمان با رشد مراجعه، ظرفیت بازی را بالا ببری.',
    storyCta: 'دریافت مشاوره چیدمان',
    modesKicker: 'سناریوهای بازی',
    modesTitle: 'هر بار یک مدل رقابت',
    modesIntro: 'از رکورد انفرادی تا مسابقه تیمی، اپراتور می‌تواند تجربه را متناسب با مخاطب و ساعت کاری تغییر دهد.',
    compareTitle: 'چرا سازه فلزی؟',
    compareIntro: 'برای شهربازی، خانه بازی و مراکز پرتردد، دوام و سرویس‌پذیری بخشی از تجربه کاربر است.',
    compareRows: [
        ['ساختار', 'تمام فلزی و مناسب استفاده تجاری', 'چوبی یا MDF با آسیب‌پذیری بیشتر'],
        ['نورپردازی', 'RGB مستقل برای هر بلوک و هر سناریو', 'نور محدود و بیشتر تزئینی'],
        ['توسعه', 'چند اندازه و قابل گسترش با رشد مجموعه', 'وابسته به قاب و ابعاد ثابت'],
        ['پشتیبانی', '۱۲ ماه گارانتی و ۶۰ ماه خدمات', 'خدمات محدودتر و وابسته به تأمین قطعه'],
    ],
    faqTitle: 'پرسش‌های پرتکرار',
    faqIntro: 'اطلاعاتی که قبل از انتخاب ابعاد و مدل اجرا به آن نیاز داری.',
    ctaTitle: 'برای فضای تو، یک چیدمان درست می‌سازیم',
    ctaText: 'ابعاد سالن یا عکس محل نصب را بفرست تا تیم فان‌تک اندازه، سناریو و مسیر توسعه مناسب را پیشنهاد دهد.',
    ctaButton: 'دریافت مشاوره',
}

const enCopy = {
    kicker: 'FUNTEC PLAY SYSTEM / 01',
    title: 'FunTouch by FunTec',
    intro: 'An interactive play wall for fast competition, group play, and an experience that keeps spectators engaged.',
    cta: 'Talk to sales',
    article: 'Metal vs wooden structure',
    players: 'Up to 6 players',
    structure: 'All-metal structure',
    warranty: '12-month warranty / 60-month service',
    specsLabel: 'At a glance',
    specsTitle: 'Built for commercial play',
    featuresKicker: 'System details',
    featuresTitle: 'Simple to run, deep to play',
    featuresIntro: 'Every part of FunTouch is made for repeated use in entertainment venues, from the first touch to queue flow and replay value.',
    storyKicker: 'Layout & growth',
    storyTitle: 'Match the footprint to your venue',
    storyText: 'Hexagonal modules create a scalable play system. Start with an efficient layout and expand capacity as your audience grows.',
    storyCta: 'Plan my layout',
    modesKicker: 'Game scenarios',
    modesTitle: 'A new competition every round',
    modesIntro: 'From solo records to team matches, operators can adjust the experience to the audience and the hour.',
    compareTitle: 'Why metal?',
    compareIntro: 'For arcades, family centers, and busy venues, durability and serviceability are part of the user experience.',
    compareRows: [
        ['Structure', 'All-metal and made for commercial use', 'Wood or MDF with lower resistance'],
        ['Lighting', 'Independent RGB for each block and scenario', 'Limited, mostly decorative lighting'],
        ['Growth', 'Multiple sizes and expandable layouts', 'Fixed frame and dimensions'],
        ['Support', '12-month warranty and 60-month service', 'More limited parts and support'],
    ],
    faqTitle: 'Common questions',
    faqIntro: 'The practical details to know before choosing a layout.',
    ctaTitle: 'We will build the right layout for your venue',
    ctaText: 'Send your venue dimensions or an installation photo and the FunTec team will recommend the right size, scenarios, and growth path.',
    ctaButton: 'Get advice',
}

const featureItems = [
    { icon: Hexagon, faTitle: 'ماژول‌های شش‌ضلعی', enTitle: 'Hexagonal modules', faText: 'چیدمان منظم، قابل توسعه و قابل هماهنگ با اندازه واقعی سالن.', enText: 'A structured, expandable layout that fits the real footprint of your venue.' },
    { icon: Monitor, faTitle: 'نمایشگر مرکزی', enTitle: 'Central display', faText: 'زمان، امتیاز، رکورد و وضعیت بازی برای بازیکن و تماشاگر واضح است.', enText: 'Time, score, records, and game status stay clear for players and spectators.' },
    { icon: Zap, faTitle: 'بازخورد نوری مستقل', enTitle: 'Independent light feedback', faText: 'هر بلوک می‌تواند رنگ و فرمان جداگانه داشته باشد؛ نور بخشی از منطق بازی است.', enText: 'Every block can carry its own color and instruction; light becomes part of the game logic.' },
    { icon: Users, faTitle: 'رقابت گروهی', enTitle: 'Group competition', faText: 'بازی انفرادی، تیمی، خانوادگی و چندمرحله‌ای از یک سیستم اجرا می‌شود.', enText: 'Solo, team, family, and multi-stage play run from one system.' },
    { icon: Shield, faTitle: 'سازه مناسب کار روزانه', enTitle: 'Commercial structure', faText: 'بدنه فلزی برای تماس مداوم، ضربه و سرویس دوره‌ای طراحی شده است.', enText: 'The metal body is designed for repeated contact, impact, and scheduled service.' },
    { icon: Headphones, faTitle: 'پشتیبانی بعد از نصب', enTitle: 'Post-install support', faText: '۱۲ ماه گارانتی و ۶۰ ماه خدمات، مسیر نگهداری دستگاه را روشن می‌کند.', enText: 'A 12-month warranty and 60 months of service keep maintenance predictable.' },
]

const modes = [
    { icon: Trophy, faTag: '۱ نفر', enTag: '1 player', faTitle: 'رکورد انفرادی', enTitle: 'Solo record', faText: 'دنبال کردن بلوک‌های فعال در کمترین زمان و ثبت رکورد شخصی روی نمایشگر.', enText: 'Chase the active blocks in the shortest time and set a personal record on the display.' },
    { icon: Users, faTag: '۲ تا ۶ نفر', enTag: '2–6 players', faTitle: 'رقابت دو تیمی', enTitle: 'Team match', faText: 'دو تیم هم‌زمان بخش‌های صفحه را پوشش می‌دهند و برای امتیاز بهتر هماهنگ می‌شوند.', enText: 'Two teams cover parts of the wall at once and coordinate for a higher score.' },
    { icon: Sparkles, faTag: '۱ تا ۴ نفر', enTag: '1–4 players', faTitle: 'حافظه رنگی', enTitle: 'Color memory', faText: 'به یاد سپردن ترتیب رنگ‌ها و تکرار درست آن؛ بازی برای کودک و خانواده.', enText: 'Remember the color sequence and repeat it correctly; great for kids and families.' },
    { icon: Zap, faTag: 'بازی سریع', enTag: 'Fast play', faTitle: 'سرعت واکنش', enTitle: 'Reaction speed', faText: 'لمس سریع بلوک روشن و چرخش دوره‌ای برای گردش بالا در ساعات شلوغ.', enText: 'Quick taps on lit blocks and rotating rounds for high throughput in busy hours.' },
]

const faqs = [
    { faQ: 'فان‌تاچ برای چه مجموعه‌هایی مناسب است؟', enQ: 'What venues is FunTouch suitable for?', faA: 'برای شهربازی سرپوشیده، خانه بازی، مرکز خانوادگی، فودکورت تفریحی و سالن جشن قابل اجراست.', enA: 'It works well for indoor arcades, family centers, playhouses, entertainment food courts, and party venues.' },
    { faQ: 'آیا اندازه دستگاه قابل تغییر است؟', enQ: 'Can the size be customized?', faA: 'بله. چیدمان از مدل‌های کوچک شروع می‌شود و با توجه به فضای سالن قابل توسعه است.', enA: 'Yes. The system starts with compact layouts and can grow with the available space and demand.' },
    { faQ: 'تعمیر و خدمات دستگاه چگونه انجام می‌شود؟', enQ: 'How do service and repairs work?', faA: 'دستگاه با ۱۲ ماه گارانتی و ۶۰ ماه خدمات پس از فروش ارائه می‌شود.', enA: 'The system includes a 12-month warranty and 60 months of after-sales service.' },
]

export default function FunTouchPageRedesign({ locale = 'fa' }) {
    const isFa = locale === 'fa'
    const copy = isFa ? faCopy : enCopy
    const [showPhoneModal, setShowPhoneModal] = useState(false)
    const [openFaq, setOpenFaq] = useState(0)

    return (
        <main className="ft-clean" dir={isFa ? 'rtl' : 'ltr'}>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Product', name: copy.title, image: '/ft1.webp' }) }} />

            <section className="ft-clean-hero">
                <div className="ft-clean-hero-image"><Image src="/ft1.webp" alt={copy.title} fill priority sizes="100vw" className="ft-clean-image" /></div>
                <div className="ft-clean-hero-scrim" />
                <div className="ft-clean-hero-inner">
                    <div className="ft-clean-hero-copy">
                        <div className="ft-clean-kicker"><span>01</span>{copy.kicker}</div>
                        <h1>{copy.title}</h1>
                        <p className="ft-clean-lead">{copy.intro}</p>
                        <div className="ft-clean-actions">
                            <button type="button" onClick={() => setShowPhoneModal(true)} className="ft-clean-primary"><Phone size={17} />{copy.cta}</button>
                            <Link href={`${locale==='fa'?'':'/'+locale}/news/مقایسه-فان-تاچ-فلزی-با-نمونه-چوبی`} className="ft-clean-secondary">{copy.article}<ArrowUpLeft size={17} /></Link>
                        </div>
                        <div className="ft-clean-hero-facts">
                            <div><strong>۰۶</strong><span>{copy.players}</span></div>
                            <div><strong>۱۰۰٪</strong><span>{copy.structure}</span></div>
                            <div><strong>۷۲</strong><span>{copy.warranty}</span></div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="ft-clean-specs">
                <div className="ft-clean-section-inner">
                    <div className="ft-clean-section-label">{copy.specsLabel}</div>
                    <h2>{copy.specsTitle}</h2>
                    <div className="ft-clean-spec-grid">
                        <div><Ruler /><span>{isFa ? 'ابعاد قابل اجرا' : 'Available sizes'}</span><strong>{isFa ? '۲×۳ تا سفارشی' : '2×3 to custom'}</strong></div>
                        <div><Users /><span>{isFa ? 'ظرفیت بازی' : 'Play capacity'}</span><strong>{isFa ? 'تک‌نفره تا گروهی' : 'Solo to group'}</strong></div>
                        <div><Monitor /><span>{isFa ? 'نمایش وضعیت' : 'Game display'}</span><strong>{isFa ? 'امتیاز و رکورد زنده' : 'Live score and record'}</strong></div>
                        <div><Shield /><span>{isFa ? 'مناسب استفاده تجاری' : 'Commercial use'}</span><strong>{isFa ? 'سازه تمام فلزی' : 'All-metal body'}</strong></div>
                    </div>
                </div>
            </section>

            <section className="ft-clean-section">
                <div className="ft-clean-section-inner">
                    <div className="ft-clean-heading"><div><div className="ft-clean-section-label">{copy.featuresKicker}</div><h2>{copy.featuresTitle}</h2></div><p>{copy.featuresIntro}</p></div>
                    <div className="ft-clean-feature-grid">
                        {featureItems.map((item, index) => {
                            const Icon = item.icon
                            return <article className="ft-clean-feature" key={item.faTitle}><span className="ft-clean-feature-number">0{index + 1}</span><Icon /><h3>{isFa ? item.faTitle : item.enTitle}</h3><p>{isFa ? item.faText : item.enText}</p></article>
                        })}
                    </div>
                </div>
            </section>

            <section className="ft-clean-story">
                <div className="ft-clean-section-inner ft-clean-story-grid">
                    <div className="ft-clean-story-media"><Image src="/ft2.webp" alt={copy.storyTitle} fill sizes="(min-width: 1024px) 48vw, 100vw" className="ft-clean-image" /><div className="ft-clean-story-note"><strong>02 / 06</strong><span>{isFa ? 'یک سیستم، چند چیدمان' : 'One system, many layouts'}</span></div></div>
                    <div className="ft-clean-story-copy"><div className="ft-clean-section-label">{copy.storyKicker}</div><h2>{copy.storyTitle}</h2><p>{copy.storyText}</p><div className="ft-clean-checks"><span><Check size={16} />{isFa ? 'شروع اقتصادی' : 'Efficient start'}</span><span><Check size={16} />{isFa ? 'قابل توسعه' : 'Expandable'}</span><span><Check size={16} />{isFa ? 'چیدمان سفارشی' : 'Custom layout'}</span></div><button type="button" onClick={() => setShowPhoneModal(true)} className="ft-clean-text-button">{copy.storyCta}<ArrowUpLeft size={17} /></button></div>
                </div>
            </section>

            <section className="ft-clean-section ft-clean-modes">
                <div className="ft-clean-section-inner"><div className="ft-clean-heading"><div><div className="ft-clean-section-label">{copy.modesKicker}</div><h2>{copy.modesTitle}</h2></div><p>{copy.modesIntro}</p></div><div className="ft-clean-mode-grid">{modes.map((mode, index) => { const Icon = mode.icon; return <article className="ft-clean-mode" key={mode.faTitle}><span className="ft-clean-mode-number">0{index + 1}</span><div className="ft-clean-mode-head"><Icon size={22} /><span className="ft-clean-mode-tag">{isFa ? mode.faTag : mode.enTag}</span></div><strong>{isFa ? mode.faTitle : mode.enTitle}</strong><p>{isFa ? mode.faText : mode.enText}</p></article> })}</div></div>
            </section>

            <section className="ft-clean-compare">
                <div className="ft-clean-section-inner"><div className="ft-clean-section-label">03 / MATERIAL</div><h2>{copy.compareTitle}</h2><p className="ft-clean-compare-intro">{copy.compareIntro}</p><div className="ft-clean-table"><div className="ft-clean-table-head"><span>{isFa ? 'معیار' : 'Criteria'}</span><span>{isFa ? 'فان‌تاچ فلزی' : 'FunTouch metal'}</span><span>{isFa ? 'نمونه معمولی' : 'Typical alternative'}</span></div>{copy.compareRows.map(row => <div className="ft-clean-table-row" key={row[0]}><strong>{row[0]}</strong><span><Check size={15} />{row[1]}</span><span>{row[2]}</span></div>)}</div></div>
            </section>

            <section className="ft-clean-seo">
                <div className="ft-clean-section-inner">
                    <div className="ft-clean-seo-heading"><div><div className="ft-clean-section-label">06 / THE FULL PICTURE</div><h2>{isFa ? 'فان‌تاچ برای یک بازی کوتاه ساخته نشده است' : 'FunTouch is more than a short game'}</h2></div><p>{isFa ? 'اگر قرار است یک دستگاه هر روز در مرکز تفریحی کار کند، باید هم برای بازیکن جذاب باشد و هم برای اپراتور قابل مدیریت و برای مالک قابل توسعه.' : 'A commercial game needs to work for the player, the operator, and the owner every day.'}</p></div>
                    <div className="ft-clean-seo-layout">
                        <aside className="ft-clean-seo-index">
                            <span>{isFa ? '۰۶ / دیدگاه کامل' : '06 / PERSPECTIVE'}</span>
                            <strong>{isFa ? 'یک سیستم کامل، نه فقط یک بازی زودگذر' : 'A whole system, not a passing game'}</strong>
                            <div className="ft-clean-seo-lines"><i /><i /><i /><i /><i /></div>
                        </aside>
                        <article className="ft-clean-seo-article">{longParagraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</article>
                    </div>
                </div>
            </section>

            <section className="ft-clean-faq">
                <div className="ft-clean-section-inner"><div className="ft-clean-section-label">04 / SUPPORT</div><h2>{copy.faqTitle}</h2><p className="ft-clean-faq-intro">{copy.faqIntro}</p><div className="ft-clean-faq-list">{faqs.map((faq, index) => <div className={`ft-clean-faq-item ${openFaq === index ? 'is-open' : ''}`} key={faq.faQ}><button type="button" onClick={() => setOpenFaq(openFaq === index ? -1 : index)}><span>{isFa ? faq.faQ : faq.enQ}</span><ChevronDown size={18} /></button>{openFaq === index && <p>{isFa ? faq.faA : faq.enA}</p>}</div>)}</div></div>
            </section>

            <section className="ft-clean-cta"><div className="ft-clean-cta-inner"><div><div className="ft-clean-section-label">05 / LET'S PLAN</div><h2>{copy.ctaTitle}</h2><p>{copy.ctaText}</p><button type="button" onClick={() => setShowPhoneModal(true)} className="ft-clean-primary"><Phone size={17} />{copy.ctaButton}</button></div><div className="ft-clean-cta-media"><Image src="/ft3.webp" alt={copy.ctaTitle} fill sizes="(min-width: 1024px) 42vw, 100vw" className="ft-clean-image" /></div></div></section>

            {showPhoneModal && <PhoneModal onClose={() => setShowPhoneModal(false)} productName={copy.title} />}

            <style dangerouslySetInnerHTML={{ __html: `
                .ft-clean { --ft-ink: #f5f5ef; --ft-muted: #a6aaa1; --ft-line: rgba(236, 244, 238, .13); --ft-accent: #ffbf2f; --ft-accent-soft: #91d8b0; --ft-accent-dark: #1b1404; position: relative; isolation: isolate; background-color: #0a0c0b; background-image: url("data:image/svg+xml,%3Csvg width='96' height='166' viewBox='0 0 96 166' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M24 1h48l23 41-23 41H24L1 42 24 1Zm0 82h48l23 41-23 41H24L1 124l23-41Z' fill='none' stroke='%23ffbf2f' stroke-opacity='.045' stroke-width='1'/%3E%3C/svg%3E"); color: var(--ft-ink); font-family: 'Yekan Bakh', system-ui, sans-serif; overflow: hidden; }
                .ft-clean::before { content: ''; position: absolute; inset: 0; z-index: -1; pointer-events: none; background: linear-gradient(180deg, rgba(10,12,11,.12), rgba(10,12,11,.8) 72%); }
                .ft-clean *, .ft-clean *::before, .ft-clean *::after { box-sizing: border-box; }
                .ft-clean button, .ft-clean a { font: inherit; }
                .ft-clean-hero { border-bottom: 1px solid var(--ft-line); background: rgba(10,12,11,.9); }
                .ft-clean-hero-inner, .ft-clean-section-inner, .ft-clean-cta-inner { width: min(1180px, calc(100% - 48px)); margin: 0 auto; }
                .ft-clean-hero-inner { display: grid; grid-template-columns: .92fr 1.08fr; align-items: stretch; min-height: 690px; }
                .ft-clean-hero-copy { display: flex; flex-direction: column; justify-content: center; padding: 92px 0 72px; }
                .ft-clean-kicker, .ft-clean-section-label { color: var(--ft-accent); font-size: .72rem; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; }
                .ft-clean-kicker { display: flex; align-items: center; gap: 10px; margin-bottom: 28px; }
                .ft-clean-kicker span { color: #6c796d; }
                .ft-clean h1, .ft-clean h2, .ft-clean h3, .ft-clean p { margin: 0; }
                .ft-clean h1 { max-width: 700px; color: var(--ft-ink); font-size: clamp(3.5rem, 7vw, 6.8rem); font-weight: 900; letter-spacing: 0; line-height: .98; }
                .ft-clean h1::after { content: '.'; color: var(--ft-accent); }
                .ft-clean-lead { max-width: 560px; margin-top: 30px !important; color: #c4cec6; font-size: 1.1rem; line-height: 2; }
                .ft-clean-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; margin-top: 34px; }
                .ft-clean-primary, .ft-clean-secondary, .ft-clean-text-button { display: inline-flex; align-items: center; justify-content: center; gap: 9px; border: 0; cursor: pointer; text-decoration: none; transition: transform 180ms ease, background 180ms ease, color 180ms ease; }
                .ft-clean-primary { padding: 14px 20px; border-radius: 12px; background: var(--ft-accent); color: var(--ft-accent-dark); font-weight: 900; }
                .ft-clean-primary:hover { background: #d4fa78; transform: translateY(-2px); }
                .ft-clean-secondary { padding: 13px 16px; color: #d1d8d1; font-size: .9rem; font-weight: 700; }
                .ft-clean-secondary:hover, .ft-clean-text-button:hover { color: var(--ft-accent); }
                .ft-clean-hero-facts { display: grid; grid-template-columns: repeat(3, 1fr); max-width: 570px; margin-top: 68px; border-top: 1px solid var(--ft-line); }
                .ft-clean-hero-facts div { display: flex; flex-direction: column; gap: 5px; padding: 16px 15px 0 0; border-left: 1px solid var(--ft-line); }
                .ft-clean-hero-facts div:first-child { border-left: 0; }
                .ft-clean-hero-facts strong { color: var(--ft-accent); font-size: 1.1rem; }
                .ft-clean-hero-facts span { color: #8e9c92; font-size: .78rem; line-height: 1.7; }
                .ft-clean-hero-media, .ft-clean-story-media, .ft-clean-cta-media { position: relative; overflow: hidden; }
                .ft-clean-hero-media { min-height: 690px; border-inline: 1px solid var(--ft-line); border-radius: 0 0 30px 30px; }
                .ft-clean-image { object-fit: cover; }
                .ft-clean-hero-media::after, .ft-clean-story-media::after, .ft-clean-cta-media::after { content: ''; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(180deg, transparent 45%, rgba(5, 8, 7, .78) 100%); }
                .ft-clean-media-tag { position: absolute; right: 25px; bottom: 25px; left: 25px; z-index: 1; display: flex; align-items: end; justify-content: space-between; color: white; }
                .ft-clean-media-tag span { color: var(--ft-accent); font-size: .72rem; font-weight: 800; letter-spacing: .08em; }
                .ft-clean-media-tag strong { font-size: 1.2rem; }
                .ft-clean-specs, .ft-clean-compare { border-bottom: 1px solid var(--ft-line); background: #101412; }
                .ft-clean-specs .ft-clean-section-inner { display: grid; grid-template-columns: .7fr 1fr 2fr; align-items: center; gap: 30px; padding: 34px 0; }
                .ft-clean-specs h2 { font-size: 1.25rem; }
                .ft-clean-spec-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0; }
                .ft-clean-spec-grid > div { display: flex; flex-direction: column; gap: 5px; min-height: 75px; padding: 14px 18px; border: 1px solid var(--ft-line); border-radius: 18px; background: rgba(255,255,255,.025); }
                .ft-clean-spec-grid svg { width: 17px; color: var(--ft-accent); }
                .ft-clean-spec-grid span { color: #829087; font-size: .72rem; }
                .ft-clean-spec-grid strong { color: #e5ece5; font-size: .82rem; }
                .ft-clean-section { padding: 112px 0; background: #0b0e0d; }
                .ft-clean-heading { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: end; margin-bottom: 48px; }
                .ft-clean h2 { margin-top: 13px; color: var(--ft-ink); font-size: clamp(2rem, 4vw, 3.8rem); font-weight: 900; line-height: 1.08; }
                .ft-clean-heading > p { max-width: 470px; color: var(--ft-muted); line-height: 2; }
                .ft-clean-feature-grid { display: grid; grid-template-columns: repeat(3, 1fr); border-top: 1px solid var(--ft-line); border-inline-start: 1px solid var(--ft-line); }
                .ft-clean-feature { position: relative; min-height: 240px; margin: 8px; padding: 27px 25px; border: 1px solid var(--ft-line); border-radius: 22px; background: rgba(13,18,15,.78); }
                .ft-clean-feature-number { position: absolute; top: 25px; left: 25px; color: #526056; font-size: .72rem; font-weight: 800; }
                .ft-clean-feature svg { width: 25px; height: 25px; margin-bottom: 34px; padding: 4px; box-sizing: content-box; border-radius: 9px; background: var(--ft-accent); color: var(--ft-accent-dark); }
                .ft-clean-feature h3 { font-size: 1.1rem; }
                .ft-clean-feature p { margin-top: 12px !important; color: var(--ft-muted); font-size: .9rem; line-height: 1.9; }
                .ft-clean-feature:hover { background: #101613; }
                .ft-clean-story { padding: 110px 0; background: rgba(20,26,22,.88); }
                .ft-clean-story-grid { display: grid; grid-template-columns: 1.05fr .95fr; gap: 90px; align-items: center; }
                .ft-clean-story-media { min-height: 490px; border: 1px solid var(--ft-line); border-radius: 30px; }
                .ft-clean-story-note { position: absolute; right: 24px; bottom: 24px; left: 24px; z-index: 1; display: flex; justify-content: space-between; padding-top: 14px; border-top: 1px solid rgba(255,255,255,.2); color: #fff; }
                .ft-clean-story-note strong { color: var(--ft-accent); font-size: .75rem; }
                .ft-clean-story-note span { font-size: .84rem; }
                .ft-clean-story-copy p { max-width: 530px; margin-top: 26px !important; color: #b4c1b7; line-height: 2.1; }
                .ft-clean-checks { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-top: 30px; }
                .ft-clean-checks span { display: flex; align-items: center; gap: 7px; color: #dfe8df; font-size: .78rem; }
                .ft-clean-checks svg { color: var(--ft-accent); }
                .ft-clean-text-button { margin-top: 34px; padding: 0; background: none; color: var(--ft-accent); font-weight: 800; }
                .ft-clean-modes { background: #0b0e0d; }
                .ft-clean-mode-grid { display: grid; grid-template-columns: repeat(4, 1fr); border-top: 1px solid var(--ft-line); border-inline-start: 1px solid var(--ft-line); gap: 0; }
                .ft-clean-mode { position: relative; display: flex; flex-direction: column; gap: 16px; min-height: 240px; margin: 8px; padding: 26px 24px; border: 1px solid var(--ft-line); border-radius: 22px; background: rgba(13,18,15,.8); transition: transform 200ms ease, background 200ms ease, border-color 200ms ease; }
                .ft-clean-mode:hover { transform: translateY(-4px); background: #101613; border-color: rgba(255,191,47,.32); }
                .ft-clean-mode-number { color: #536158; font-size: .72rem; font-weight: 800; }
                .ft-clean-mode-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
                .ft-clean-mode-head svg { width: 26px; height: 26px; padding: 6px; box-sizing: content-box; border-radius: 12px; background: rgba(255,191,47,.14); color: var(--ft-accent); }
                .ft-clean-mode-tag { padding: 5px 11px; border: 1px solid var(--ft-line); border-radius: 999px; color: #9faeA4; font-size: .68rem; font-weight: 700; white-space: nowrap; }
                .ft-clean-mode strong { font-size: 1.08rem; }
                .ft-clean-mode p { margin-top: 2px; color: var(--ft-muted); font-size: .85rem; line-height: 1.95; }
                .ft-clean-compare { padding: 105px 0; }
                .ft-clean-compare-intro, .ft-clean-faq-intro { max-width: 600px; margin-top: 17px !important; color: var(--ft-muted); line-height: 2; }
                .ft-clean-table { margin-top: 44px; overflow: hidden; border: 1px solid var(--ft-line); border-radius: 22px; }
                .ft-clean-table-head, .ft-clean-table-row { display: grid; grid-template-columns: .7fr 1.25fr 1.25fr; gap: 22px; align-items: center; padding: 18px 22px; border-bottom: 1px solid var(--ft-line); }
                .ft-clean-table-head { color: var(--ft-accent); font-size: .75rem; font-weight: 800; }
                .ft-clean-table-row { color: #bac6bd; font-size: .87rem; line-height: 1.8; }
                .ft-clean-table-row strong { color: var(--ft-ink); }
                .ft-clean-table-row span { display: flex; align-items: flex-start; gap: 8px; }
                .ft-clean-table-row span:first-of-type { color: #e2ecd8; }
                .ft-clean-table-row svg { flex: 0 0 auto; margin-top: 4px; color: var(--ft-accent); }
                .ft-clean-seo { padding: 124px 0; background: #0b0e0d; border-top: 1px solid var(--ft-line); }
                .ft-clean-seo-heading { display: grid; grid-template-columns: 1fr 1fr; gap: 70px; align-items: end; }
                .ft-clean-seo-heading p { max-width: 480px; color: var(--ft-muted); font-size: 1.02rem; line-height: 2.1; }
                .ft-clean-seo-layout { display: grid; grid-template-columns: .4fr 1.6fr; gap: 70px; margin-top: 64px; }
                .ft-clean-seo-index { position: sticky; top: 110px; align-self: start; display: flex; flex-direction: column; gap: 14px; padding: 28px; border: 1px solid var(--ft-line); border-radius: 24px; background: rgba(16,22,18,.82); }
                .ft-clean-seo-index span { color: var(--ft-accent); font-size: .75rem; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; }
                .ft-clean-seo-index strong { max-width: 240px; color: #eef2ec; font-size: 1.32rem; font-weight: 800; line-height: 1.55; }
                .ft-clean-seo-lines { display: flex; flex-direction: column; gap: 9px; margin-top: 30px; }
                .ft-clean-seo-lines i { display: block; height: 1px; background: var(--ft-line); }
                .ft-clean-seo-lines i:nth-child(2) { width: 75%; background: var(--ft-accent); }
                .ft-clean-seo-lines i:nth-child(3) { width: 52%; }
                .ft-clean-seo-lines i:nth-child(4) { width: 86%; }
                .ft-clean-seo-lines i:nth-child(5) { width: 63%; }
                .ft-clean-seo-article { max-width: 760px; }
                .ft-clean-seo-article p { padding: 0 0 26px; border-bottom: 1px solid var(--ft-line); color: #bfc8c0; font-size: 1rem; line-height: 2.25; }
                .ft-clean-seo-article p:first-child { color: #e9eee7; font-size: 1.18rem; font-weight: 700; line-height: 2.05; }
                .ft-clean-seo-article p + p { padding-top: 26px; }
                .ft-clean-faq { padding: 108px 0; background: #0b0e0d; }
                .ft-clean-faq-list { max-width: 820px; margin-top: 42px; border-top: 1px solid var(--ft-line); }
                .ft-clean-faq-item { border-bottom: 1px solid var(--ft-line); }
                .ft-clean-faq-item button { display: flex; align-items: center; justify-content: space-between; width: 100%; padding: 20px 0; border: 0; background: none; color: var(--ft-ink); cursor: pointer; text-align: right; font-weight: 800; }
                .ft-clean-faq-item button svg { color: #718077; transition: transform 180ms ease; }
                .ft-clean-faq-item.is-open button svg { color: var(--ft-accent); transform: rotate(180deg); }
                .ft-clean-faq-item p { max-width: 680px; padding: 0 0 20px; color: var(--ft-muted); line-height: 2; }
                .ft-clean-cta { padding: 55px 0 85px; background: #0b0e0d; }
                .ft-clean-cta-inner { display: grid; grid-template-columns: 1fr .85fr; min-height: 390px; border-radius: 28px; overflow: hidden; background: #1a231c; }
                .ft-clean-cta-inner > div:first-child { padding: 55px; }
                .ft-clean-cta h2 { max-width: 570px; }
                .ft-clean-cta p { max-width: 540px; margin: 22px 0 30px; color: #b8c4b9; line-height: 2; }
                .ft-clean-cta-media { min-height: 390px; border-inline-start: 1px solid rgba(255,255,255,.1); }
                /* Final layout: a quiet product page, with hexagons used as a detail rather than a background texture. */
                .ft-clean { background-image: none; background-color: #0a0d0c; }
                .ft-clean::before { display: none; }
                .ft-clean-primary:hover { background: #ffd466; }
                .ft-clean-hero { position: relative; min-height: 720px; overflow: hidden; border: 0; background: #050706; }
                .ft-clean-hero-image { position: absolute; inset: 0; }
                .ft-clean-hero-image .ft-clean-image { object-position: center; }
                .ft-clean-hero-scrim { position: absolute; inset: 0; pointer-events: none; background: linear-gradient(90deg, rgba(5,7,6,.08) 0%, rgba(5,7,6,.38) 42%, rgba(5,7,6,.88) 73%, #050706 100%); }
                .ft-clean-hero-inner { position: relative; z-index: 1; display: flex; align-items: center; min-height: 720px; }
                .ft-clean-hero-copy { max-width: 650px; padding: 104px 0 58px; }
                .ft-clean h1 { font-size: clamp(3.8rem, 6.5vw, 6.8rem); text-shadow: 0 3px 24px rgba(0,0,0,.35); }
                .ft-clean-lead { max-width: 570px; color: #e4e9e2; }
                .ft-clean-secondary { color: #f4f6f0; }
                .ft-clean-hero-facts { max-width: 600px; margin-top: 58px; }
                .ft-clean-hero-facts div { padding-inline: 14px 0; border-left: 0; border-inline-start: 1px solid var(--ft-line); }
                .ft-clean-hero-facts div:first-child { border-inline-start: 0; }
                .ft-clean-hero-facts strong { color: var(--ft-accent); }
                .ft-clean-specs { background: #111512; }
                .ft-clean-spec-grid { gap: 0; }
                .ft-clean-spec-grid > div { padding: 9px 16px; border: 0; border-inline-start: 1px solid var(--ft-line); border-radius: 0; background: transparent; }
                .ft-clean-feature-grid { gap: 0; border: 0; border-top: 1px solid var(--ft-line); }
                .ft-clean-feature { min-height: 0; margin: 0; padding: 38px 30px 42px; border: 0; border-bottom: 1px solid var(--ft-line); border-inline-start: 1px solid var(--ft-line); border-radius: 0; background: transparent; }
                .ft-clean-feature:hover { background: rgba(255,255,255,.025); }
                .ft-clean-feature-number { display: inline-flex; width: 34px; height: 38px; align-items: center; justify-content: center; clip-path: polygon(25% 0,75% 0,100% 50%,75% 100%,25% 100%,0 50%); background: rgba(255,191,47,.14); color: var(--ft-accent); }
                .ft-clean-feature svg { border-radius: 50%; }
                .ft-clean-story { background: #151916; }
                .ft-clean-story-media { border: 0; border-radius: 26px; }
                .ft-clean-mode-grid { gap: 0; border: 0; border-top: 1px solid var(--ft-line); }
                .ft-clean-mode { min-height: 0; margin: 0; padding: 30px 26px 34px; border: 0; border-bottom: 1px solid var(--ft-line); border-inline-start: 1px solid var(--ft-line); border-radius: 0; background: transparent; }
                .ft-clean-mode:hover { transform: none; background: rgba(255,255,255,.025); border-color: var(--ft-line); }
                .ft-clean-table { border-radius: 12px; }
                @media (max-width: 900px) {
                    .ft-clean-hero, .ft-clean-hero-inner { min-height: 670px; }
                    .ft-clean-hero-scrim { background: linear-gradient(180deg, rgba(4,6,5,.12), rgba(4,6,5,.72) 53%, #050706 100%); }
                    .ft-clean-hero-copy { justify-content: flex-end; padding: 210px 0 44px; }
                    .ft-clean-story-grid, .ft-clean-cta-inner, .ft-clean-seo-heading, .ft-clean-seo-layout { grid-template-columns: 1fr; }
                    .ft-clean-seo-heading { gap: 22px; }
                    .ft-clean-seo-index { position: static; display: none; }
                    .ft-clean-specs .ft-clean-section-inner { grid-template-columns: 1fr; gap: 22px; }
                    .ft-clean-feature-grid { grid-template-columns: repeat(2, 1fr); }
                    .ft-clean-cta-media { min-height: 300px; border-inline-start: 0; border-top: 1px solid rgba(255,255,255,.1); }
                }
                @media (max-width: 620px) {
                    .ft-clean-hero-inner, .ft-clean-section-inner, .ft-clean-cta-inner { width: min(100% - 32px, 1180px); }
                    .ft-clean-hero, .ft-clean-hero-inner { min-height: 740px; }
                    .ft-clean-hero-copy { padding: 274px 0 36px; }
                    .ft-clean h1 { font-size: 3.15rem; }
                    .ft-clean-hero-facts { margin-top: 36px; }
                    .ft-clean-hero-facts div { padding-inline: 8px 0; }
                    .ft-clean-hero-facts span { font-size: .68rem; }
                    .ft-clean-heading { grid-template-columns: 1fr; gap: 18px; }
                    .ft-clean-section, .ft-clean-story, .ft-clean-compare, .ft-clean-seo, .ft-clean-faq { padding: 76px 0; }
                    .ft-clean-feature-grid, .ft-clean-mode-grid { grid-template-columns: 1fr; }
                    .ft-clean-feature { min-height: 0; padding: 30px 0 34px; border-inline-start: 0; }
                    .ft-clean-mode { min-height: 0; padding-inline: 0; border-inline-start: 0; }
                    .ft-clean-story-media { min-height: 330px; }
                    .ft-clean-checks { grid-template-columns: 1fr; }
                    .ft-clean-table-head, .ft-clean-table-row { grid-template-columns: .7fr 1fr 1fr; gap: 10px; padding-inline: 13px; font-size: .72rem; }
                    .ft-clean-cta-inner > div:first-child { padding: 32px 24px; }
                    .ft-clean-seo h2 { font-size: 2.5rem; }
                    .ft-clean-seo-article p { font-size: 1rem; line-height: 2.2; }
                    .ft-clean-seo-article p:first-child { font-size: 1.1rem; }
                }
            ` }} />
        </main>
    )
}
