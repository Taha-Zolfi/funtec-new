import Image from 'next/image'
import Photo from './Photo'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Layers,
  Radio,
  Target,
  Users,
  ScanLine,
  Headset,
  FileDown,
} from 'lucide-react'
import { getUrl } from '@/lib/utils'
import { specifications } from './equipment'
import Shelf from './Shelf'
import ArenaFilm from './ArenaFilm'
import s from './landing.module.css'
import p from './products.module.css'

export function Products({ locale, t, products, content }) {
  const rtl = locale !== 'en'
  const Arrow = rtl ? ArrowLeft : ArrowRight
  const featured = specifications(locale, content.mainProducts)
  const more = products.filter((product) => !featured.some((item) => item.slug === product.slug))
  return (
    <section id="products" className={s.section} aria-labelledby="featured">
      <div className={s.wrap}>
        <div className={s.heading}>
          <div className={s.kicker}>
            <Layers size={16} />
            {content.badge || content.category}
          </div>
          <h2 id="featured">{content.title}</h2>
          <p>{content.subtitle}</p>
        </div>
        <div className={p.catalogue}>
          {featured.map(({ slug, title, image, model, description, specs, category, badge }, index) => (
            <article key={slug}>
              <a href={getUrl(locale, '/products/' + slug)}>
                <div className={p.scene}>
                  <Photo alt="" width={960} height={680} src={image} sizes="(max-width: 820px) 94vw, 51vw" />
                  <div className={p.orb}>
                    <Image
                      alt=""
                      src={'/images/landing/' + model + '.webp'}
                      width={500}
                      height={500}
                      unoptimized
                    />
                  </div>
                  <span>
                    <i />
                    {badge}
                  </span>
                </div>
                <div className={p.caption}>
                  <div className={s.meta}>
                    <b>{(index + 1).toLocaleString(locale, { minimumIntegerDigits: 2 })}</b>
                    {category}
                  </div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <ul>
                    {specs.map((item) => (
                      <li key={item}>
                        <Check size={17} />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <span className={s.more}>
                    {content.viewDetails}
                    <Arrow />
                  </span>
                </div>
              </a>
            </article>
          ))}
        </div>
        <Shelf rtl={rtl} previous={t.previous} next={t.next} heading={<h3>{t.equipment}</h3>}>
          {more.map(({ slug, name, images }) => (
            <a className={s.card} key={slug} href={getUrl(locale, '/products/' + slug)}>
              <Photo src={images[0]} alt="" width={420} height={480} sizes="(max-width: 760px) 72vw, 23vw" />
              <div>
                {name}
                <Arrow size={19} />
              </div>
            </a>
          ))}
        </Shelf>
        <div className={s.center}>
          <a className={s.button} href={getUrl(locale, '/products')}>
            {t.more}
            <Arrow />
          </a>
          <a className={s.outline} href="/funtec-products.pdf">
            <FileDown />
            {t.nav.catalogue} PDF
          </a>
        </div>
      </div>
    </section>
  )
}

const icons = [Radio, Target, Users]

export function Arena({ locale, video }) {
  const Arrow = locale === 'en' ? ArrowRight : ArrowLeft
  return (
    <section className={s.section} id="video" aria-labelledby="arena-title">
      <div className={s.wrap} id="lasertag">
        <div className={p.demo}>
          <div>
            <div className={s.kicker}>
              <ScanLine size={17} />
              {video.badge}
            </div>
            <h2 id="arena-title">{video.title}</h2>
            <p>{video.lead}</p>
            <ul>
              {video.specs.map((item, i) => {
                const Icon = icons[i]
                return (
                  <li key={item}>
                    <Icon size={21} />
                    {item}
                  </li>
                )
              })}
            </ul>
            <div className={s.links}>
              <a className={s.button} href={getUrl(locale, '/products/لیزر-تگ')}>
                {video.primary}
                <Arrow />
              </a>
              <a className={s.outline} href={getUrl(locale, '/contact')}>
                {video.secondary}
              </a>
            </div>
          </div>
          <div className={p.player}>
            <div className={p.screen}>
              <ArenaFilm title={video.title} />
              <i />
              <i />
            </div>
            <h3>
              <Radio size={19} />
              {video.panelKicker}
            </h3>
            <dl>
              {video.stats.map(({ value, label, bars }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>
                    <bdi>{value}</bdi>
                    <span style={{ '--bars': bars }} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <a className={s.strip} href={getUrl(locale, '/contact')}>
          <Headset size={31} />
          <div>
            <h3>{video.calloutTitle}</h3>
            <p>{video.calloutSub}</p>
          </div>
          <Arrow />
        </a>
      </div>
    </section>
  )
}
