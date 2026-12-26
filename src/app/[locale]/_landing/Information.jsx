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
  Building2,
  ChevronDown,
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

function Answers({ items }) {
  return (
    <div className={i.answers}>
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

const otherLines = {
  fa: 'شماره‌های دیگر',
  en: 'More numbers',
  ar: 'أرقام أخرى',
}

export function internationalNumber(phone) {
  return phone.replace(/[\s-]/g, '').replace(/^0/, '+98')
}

export function phoneHref(phone) {
  return 'tel:' + internationalNumber(phone)
}

export function phoneLabel(phone) {
  return phone
    .replace(/[\s-]/g, '')
    .replace(/^(021)(\d{4})(\d{4})$/, '$1 $2 $3')
    .replace(/^(09\d{2})(\d{3})(\d{4})$/, '$1 $2 $3')
    .replace(/^(\+98)(21)(\d{4})(\d{4})$/, '$1 $2 $3 $4')
    .replace(/^(\+98)(9\d{2})(\d{3})(\d{4})$/, '$1 $2 $3 $4')
}

export function Contact({ locale, contact, t }) {
  return (
    <section className={[s.section, i.contact].join(' ')} id="contact" aria-labelledby="contact-title">
      <div className={s.wrap}>
        <div className={i.reception}>
          <div className={i.support}>
            <div className={i.headphones}>
              <Image src="/images/landing/concierge.webp" alt="" width={300} height={300} unoptimized />
            </div>
            <h2 id="contact-title">{locale === 'fa' ? 'ارتباط با ما' : contact.mainTitle}</h2>
            <p>{contact.subtitle}</p>
            <div className={i.social} role="group" aria-label={contact.socialTitle}>
              {contact.socialLinks.map(({ href, handle, icon }) => (
                <a href={href} key={href} dir="ltr">
                  {icon === 'FaInstagram' ? <Instagram size={19} /> : <Send size={18} />}
                  {handle}
                </a>
              ))}
            </div>
          </div>
          <div className={i.departments}>
            {contact.departments.map(({ title, phones: [primary, ...others] }, index) => (
              <div key={title}>
                <h3>
                  {index === 0 ? <Users size={20} /> : <Headset size={20} />}
                  {title}
                </h3>
                <a className={i.direct} href={phoneHref(primary)}>
                  <bdi dir="ltr">{phoneLabel(primary)}</bdi>
                  <span>
                    <Phone size={23} />
                  </span>
                </a>
                {others.length > 0 && (
                  <details>
                    <summary aria-label={otherLines[locale] + ' ' + title}>
                      {otherLines[locale]}
                      <ChevronDown size={16} />
                    </summary>
                    <div className={i.phones}>
                      {others.map((phone) => (
                        <a key={phone} dir="ltr" href={phoneHref(phone)}>
                          <Phone size={15} />
                          {phoneLabel(phone)}
                        </a>
                      ))}
                    </div>
                  </details>
                )}
              </div>
            ))}
          </div>
        </div>
        <div className={i.addresses}>
          {contact.addresses.map(({ title, text }, index) => (
            <address key={title}>
              <span>{index === 0 ? <Building2 /> : <Factory />}</span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </address>
          ))}
        </div>
        <SiteFooter locale={locale} t={t} contact={contact} />
      </div>
    </section>
  )
}

export function SiteFooter({ locale, t, contact }) {
  const url = (path) => getUrl(locale, path)
  return (
    <footer className={i.footer}>
      <a href={url('/')} aria-label="FunTec" className={s.logo} />
      <div>
        {contact.footerText}
        <small>{contact.copyright}</small>
      </div>
      <nav aria-label={t.links}>
        <a href={url('/products')}>{t.nav.products}</a>
        <a href="/funtec-products.pdf">{t.nav.catalogue}</a>
        <a href={url('/about')}>{t.nav.about}</a>
        <a href={url('/blog')}>{t.nav.news}</a>
        <a href={url('/contact')}>{t.nav.contact}</a>
      </nav>
      <a href="#top" aria-label={t.top}>
        <ArrowUp />
      </a>
    </footer>
  )
}
