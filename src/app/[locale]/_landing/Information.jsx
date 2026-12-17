import QuestionSearch from './QuestionSearch'
import Image from 'next/image'
import { Newspaper, Factory, Boxes, Clapperboard, BookOpen, ChartNoAxesCombined } from 'lucide-react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CircleHelp,
  Headset,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  Send,
  Users,
} from 'lucide-react'
import { getUrl } from '@/lib/utils'
import s from './landing.module.css'
import i from './information.module.css'

const labels = {
  fa: [
    'راهنمای سرمایه‌گذاری',
    'هنوز سوالی دارید؟',
    'کارشناسان فنی ما آماده مشاوره رایگان برای راه اندازی مرکز تفریحی شما هستند.',
    'برآورد درآمد',
  ],
  ar: [
    'دليل المستثمر',
    'هل لديك أسئلة أخرى؟',
    'استشر فريقنا الفني مجاناً حول إطلاق مركزك الترفيهي.',
    'تقدير الإيرادات',
  ],
  en: [
    'Investor guide',
    'Still have questions?',
    'Our technical experts can advise you on opening your entertainment center for free.',
    'Revenue estimates',
  ],
}

export function Directory({ locale, t }) {
  return (
    <nav className={i.index} aria-label={t.links}>
      <a href="#news">
        <Newspaper size={19} />
        {t.news}
      </a>
      <a href="#about">
        <Factory size={19} />
        {t.about}
      </a>
      <a href="#products">
        <Boxes size={19} />
        {t.nav.products}
      </a>
      <a href="#video">
        <Clapperboard size={19} />
        {t.hero.video}
      </a>
      <a href="#faq">
        <CircleHelp size={19} />
        {t.faqTitle}
      </a>
      <a href="#guide">
        <BookOpen size={19} />
        {labels[locale][0]}
      </a>
      <a href="#revenue">
        <ChartNoAxesCombined size={19} />
        {labels[locale][3]}
      </a>
      <a href="#contact">
        <Phone size={19} />
        {t.nav.contact}
      </a>
    </nav>
  )
}

export function Answers({ items, investors = false }) {
  return (
    <div className={investors ? i.investors : i.answers}>
      {items.map(({ question, answer }) => (
        <details key={question} open>
          <summary>
            {question}
            <Plus size={19} />
          </summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  )
}

export function Questions({ locale, home, t }) {
  const Arrow = locale === 'en' ? ArrowRight : ArrowLeft
  return (
    <section className={s.section} id="faq" aria-labelledby="faq-title">
      <div className={s.wrap}>
        <div className={i.help}>
          <div className={i.companion}>
            <div className={i.figure}>
              <Image src="/images/landing/answers.webp" alt="" width={300} height={300} unoptimized />
            </div>
            <div className={s.kicker}>
              <CircleHelp size={17} />
              {home.faqBadge}
            </div>
            <h2 id="faq-title">
              {home.faqTitlePart1} <span>{home.faqTitleHighlight}</span>
            </h2>
            <p>{home.faqSubtitle}</p>
            <QuestionSearch locale={locale} />
          </div>
          <div id="qa-list">
            <Answers items={home.faqs} />
            <div className={i.buying}>
              <h3>{t.faqSubtitle}</h3>
              {t.questions.map(([question, answer]) => (
                <details key={question}>
                  <summary>
                    {question}
                    <Plus size={19} />
                  </summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
        <div className={s.strip}>
          <MessageCircle size={31} />
          <div>
            <h3>{labels[locale][1]}</h3>
            <p>{labels[locale][2]}</p>
          </div>
          <a className={s.button} href={getUrl(locale, '/contact')}>
            {t.nav.consult}
            <Arrow />
          </a>
        </div>
      </div>
    </section>
  )
}

export function Contact({ locale, contact, t }) {
  const url = (path) => getUrl(locale, path)
  return (
    <section className={s.section} id="contact" aria-labelledby="contact-title">
      <div className={s.wrap}>
        <div className={i.support}>
          <div className={i.figure}>
            <Image src="/images/landing/concierge.webp" alt="" width={320} height={320} unoptimized />
          </div>
          <div className={s.kicker}>
            <Phone size={16} />
            {t.nav.contact}
          </div>
          <h2 id="contact-title">{contact.mainTitle}</h2>
          <p>{contact.subtitle}</p>
        </div>
        <div className={i.departments}>
          {contact.departments.map(({ title, phones }, index) => (
            <div key={title}>
              <h3>
                {index === 0 ? <Users /> : <Headset />}
                {title}
              </h3>
              <div className={i.phones}>
                {phones.map((phone) => (
                  <a key={phone} dir="ltr" href={'tel:' + phone.replace(/[\s-]/g, '').replace(/^0/, '+98')}>
                    <Phone size={17} />
                    {phone}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className={i.addresses}>
          {contact.addresses.map(({ title, text }) => (
            <address key={title}>
              <h3>
                <MapPin />
                {title}
              </h3>
              <p>{text}</p>
            </address>
          ))}
          <div>
            <h3>{contact.socialTitle}</h3>
            {contact.socialLinks.map(({ href, handle, icon }) => (
              <a href={href} key={href} dir="ltr">
                {icon === 'FaInstagram' ? <Instagram /> : <Send />}
                {handle}
              </a>
            ))}
          </div>
        </div>
        <footer className={i.footer}>
          <a href={url('/')} aria-label="FunTec" className={s.logo} />
          <div>
            {contact.footerText}
            <small>{contact.copyright}</small>
          </div>
          <a href={url('/products')}>{t.nav.products}</a>
          <a href="/funtec-products.pdf">{t.nav.catalogue}</a>
          <a href={url('/about')}>{t.nav.about}</a>
          <a href={url('/news')}>{t.nav.news}</a>
          <a href={url('/contact')}>{t.nav.contact}</a>
          <a href="#top" aria-label={t.top}>
            <ArrowUp />
          </a>
        </footer>
      </div>
    </section>
  )
}
