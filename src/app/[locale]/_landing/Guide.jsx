import Image from 'next/image'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Compass,
  TrendingUp,
  MessageSquareText,
  DraftingCompass,
  Factory,
  Rocket,
  Aperture,
  ChartColumnIncreasing,
} from 'lucide-react'
import { getUrl } from '@/lib/utils'
import Coverage from './Coverage'
import Revenue from './Revenue'
import { Answers } from './Information'
import s from './landing.module.css'
import g from './guide.module.css'

const milestones = [MessageSquareText, DraftingCompass, Factory, Rocket]
const regions = {
  fa: {
    caption: 'تولید و راه‌اندازی تجهیزات شهربازی مدرن با استاندارد ملی',
    planning: 'نقشه راه سرمایه‌گذاری',
    market: 'وضعیت بازار تفریحات',
    stats: [
      ['رشد سالانه', '+۱۸٪'],
      ['بازگشت سرمایه', '۶ ماه'],
      ['پشتیبانی و تأمین قطعات', '۱۰ سال'],
    ],
    note: 'برآورد فان‌تک · ۱۴۰۵',
    cities: ['تهران', 'مشهد', 'اصفهان', 'کیش', 'مازندران', 'اهواز', 'تبریز', 'شیراز'],
  },
  en: {
    caption: 'Manufacturing and installing amusement equipment to national standards',
    planning: 'Investment roadmap',
    market: 'Amusement market outlook',
    stats: [
      ['Annual growth', '+18%'],
      ['Estimated payback', '6 months'],
      ['Spare parts support', '10 years'],
    ],
    note: 'FunTec estimates · 2026',
    cities: ['Tehran', 'Mashhad', 'Isfahan', 'Kish', 'Mazandaran', 'Ahvaz', 'Tabriz', 'Shiraz'],
  },
  ar: {
    caption: 'تصنيع معدات الملاهي الحديثة وتركيبها وفق المواصفات الوطنية',
    planning: 'خطة الاستثمار',
    market: 'توقعات سوق الترفيه',
    stats: [
      ['النمو السنوي', '+١٨٪'],
      ['مدة الاسترداد المقدرة', '٦ أشهر'],
      ['دعم قطع الغيار', '١٠ سنوات'],
    ],
    note: 'تقديرات فان تك · ٢٠٢٦',
    cities: ['طهران', 'مشهد', 'أصفهان', 'كيش', 'مازندران', 'الأهواز', 'تبريز', 'شيراز'],
  },
}

export default function Guide({ locale, guide, investors }) {
  const { roadmap, roiTable, article, location, cta } = guide
  const region = regions[locale]
  const Arrow = locale === 'en' ? ArrowRight : ArrowLeft
  const url = (path) => getUrl(locale, path)
  const chapters = [
    [guide.factory, '/seo-factory.webp', '/setup-cost-plan.webp', '/products'],
    [guide.laserTag, '/seo-lasertag.webp', '/laser_tag_players.webp', '/products/لیزر-تگ'],
    [guide.escapeRoom, '/seo-escaperoom.webp', '/escape_room_horror_corridor.webp', '/products/اتاق-فرار'],
  ]
  return (
    <section id="guide" className={s.section} aria-labelledby="guide-title">
      <div className={s.wrap}>
        <div className={g.cover}>
          <figure className={g.banner}>
            <Image width={1440} height={780} src="/seo-hero.webp" alt="" sizes="92vw" />
            <figcaption>
              <Aperture size={15} />
              {region.caption}
            </figcaption>
          </figure>
          <div>
            <div className={s.kicker}>
              <BookOpen size={16} />
              {guide.badge}
            </div>
            <h2 id="guide-title">{guide.mainTitle}</h2>
            <p>{guide.intro}</p>
            <a href={url('/contact')} className={s.more}>
              {guide.priceListHighlight}
              <Arrow />
            </a>
          </div>
        </div>

        <div className={g.chapter} id="roadmap">
          <div className={s.heading}>
            <div className={s.kicker}>
              <Compass size={17} />
              {region.planning}
            </div>
            <h3>{roadmap.title}</h3>
          </div>
          <ol className={g.steps}>
            {[roadmap.step1, roadmap.step2, roadmap.step3, roadmap.step4].map(({ title, desc }, i) => {
              const Icon = milestones[i]
              return (
                <li key={title}>
                  <span>
                    <Icon size={34} strokeWidth={1.6} />
                    <b>{(i + 1).toLocaleString(locale, { minimumIntegerDigits: 2 })}</b>
                  </span>
                  <h4>{title}</h4>
                  <p>{desc}</p>
                </li>
              )
            })}
          </ol>
        </div>

        {chapters.map(([text, image, detail, path]) => (
          <section className={g.feature} key={path}>
            <figure className={g.photos}>
              <Image width={750} height={550} alt="" src={image} sizes="(max-width: 820px) 85vw, 40vw" />
              <Image width={370} height={270} alt="" src={detail} sizes="(max-width: 820px) 37vw, 20vw" />
            </figure>
            <div>
              <h3>{text.title}</h3>
              <p>{text.desc1}</p>
              <p>{text.desc2}</p>
              {text.list && (
                <ul>
                  {text.list.map((item) => (
                    <li key={item}>
                      <Check size={18} />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
              {text.tags && (
                <ul className={g.tags}>
                  {text.tags.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              <a href={url(path)} className={s.more}>
                {text.linkBtn}
                <Arrow />
              </a>
            </div>
          </section>
        ))}

        <div className={g.chapter} id="revenue">
          <div className={s.heading}>
            <ChartColumnIncreasing className={g.chart} />
            <h3>{roiTable.title}</h3>
            <p>{roiTable.intro}</p>
          </div>
          <Revenue locale={locale} rows={roiTable.rows} category={roiTable.headers[0]} />
          <div className={g.table} tabIndex={0} role="region" aria-label={roiTable.title}>
            <table>
              <caption className="sr-only">{roiTable.caption}</caption>
              <thead>
                <tr>
                  {roiTable.headers.map((title) => (
                    <th key={title} scope="col">
                      {title}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {roiTable.rows.map(([name, ...values]) => (
                  <tr key={name}>
                    <th scope="row">{name}</th>
                    {values.map((value, i) => (
                      <td key={i}>{value}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>{roiTable.note}</p>
        </div>

        <div className={g.editorial}>
          <aside>
            <Image alt="" width={400} height={500} src="/images/landing/investment-chart.webp" unoptimized />
            <h4>
              <TrendingUp />
              {region.market}
            </h4>
            <dl>
              {region.stats.map(([name, value]) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>
                    <bdi>{value}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
            <small>{region.note}</small>
          </aside>
          <article id="investment">
            <h3>{article.title}</h3>
            <p>{article.lead}</p>
            {[1, 2, 3, 4].map((n) => (
              <div key={n}>
                <h4>
                  <span>{n.toLocaleString(locale, { minimumIntegerDigits: 2 })}</span>
                  {article['h' + n]}
                </h4>
                <p>{article['p' + n]}</p>
              </div>
            ))}
            <p>{article.conclusion}</p>
          </article>
        </div>

        <Coverage cities={region.cities} location={location} />
        <div className={g.questions}>
          <h3>{guide.faq.title}</h3>
          <Answers items={investors} investors />
        </div>
        <div className={[s.strip, g.invite].join(' ')}>
          <div>
            <span className={s.label}>{cta.tag}</span>
            <h3>{cta.title}</h3>
            <p>{cta.sub}</p>
          </div>
          <div className={s.links}>
            <a className={s.button} href={url('/contact')}>
              {cta.primaryBtn}
              <Arrow />
            </a>
            <a className={s.outline} href={url('/products')}>
              {cta.secondaryBtn}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
