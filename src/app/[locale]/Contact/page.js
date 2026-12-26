import { notFound } from 'next/navigation'
import { Building2, ChevronDown, Factory, Headset, Instagram, MapPin, Phone, Send, Users } from 'lucide-react'
import { getUrl } from '@/lib/utils'
import CompanyPage, { companyMetadata } from '../_company/CompanyPage'
import { phoneHref, phoneLabel } from '../_landing/Information'
import base from '../_landing/landing.module.css'
import s from './contact.module.css'

const content = {
  fa: {
    title: 'تماس با فان‌تک | فروش و خدمات پس از فروش تجهیزات شهربازی',
    description:
      'شماره تماس تیم فروش و پشتیبانی فان‌تک، آدرس دفتر مرکزی و کارخانه در تهران و راه‌های ارتباط برای استعلام قیمت، مشاوره خرید و تأمین قطعات تجهیزات شهربازی.',
    heading: 'تماس با',
    brand: 'فان‌تک',
    lead: 'برای خرید تجهیزات شهربازی، مشاوره راه‌اندازی یا پشتیبانی دستگاه‌ها، مستقیم با تیم ما در تماس باشید.',
    help: [
      'برای استعلام قیمت، نام بازی، متراژ سالن و شهر نصب را بگویید.',
      'برای تعمیر و تأمین قطعات، مدل دستگاه و شرح مشکل را آماده کنید.',
    ],
    lines: 'سایر شماره‌ها',
    visit: 'مراجعه حضوری',
    map: 'مشاهده روی نقشه',
    arrange: 'پیش از مراجعه به دفتر یا بازدید از کارخانه، با تیم فروش هماهنگ کنید.',
    products: 'مشاهده تجهیزات شهربازی',
    about: 'درباره فان‌تک',
  },
  en: {
    title: 'Contact FunTec | Amusement equipment sales and support',
    description:
      'Call FunTec sales or technical support for equipment prices, installation and spare parts. Find our Tehran office, factory and social channels.',
    heading: 'Contact',
    brand: 'FunTec',
    lead: 'Talk to us about choosing games, opening a venue or servicing equipment you already own.',
    help: [
      'For a quote, tell us the game, floor area and installation city.',
      'For repairs or parts, tell us the model and the issue.',
    ],
    lines: 'More numbers',
    visit: 'Visit us',
    map: 'View on map',
    arrange: 'Please arrange your visit to our office or factory with the sales team in advance.',
    products: 'Browse equipment',
    about: 'About FunTec',
  },
  ar: {
    title: 'تواصل مع فان تك | مبيعات معدات الملاهي وخدمة ما بعد البيع',
    description:
      'أرقام المبيعات والدعم الفني في فان تك للاستفسار عن الأسعار والتركيب وقطع الغيار، وعناوين المكتب الرئيسي والمصنع في طهران وروابط التواصل الاجتماعي.',
    heading: 'تواصل مع',
    brand: 'فان تك',
    lead: 'تواصل مع فريقنا لاختيار معدات الملاهي أو تجهيز صالة ألعاب أو طلب الصيانة.',
    help: [
      'لطلب عرض سعر، اذكر اسم اللعبة ومساحة الصالة ومدينة التركيب.',
      'للصيانة وقطع الغيار، جهّز اسم طراز الجهاز ووصفاً للمشكلة.',
    ],
    lines: 'أرقام أخرى',
    visit: 'زورونا',
    map: 'عرض على الخريطة',
    arrange: 'يرجى تنسيق موعد مع فريق المبيعات قبل زيارة المكتب أو المصنع.',
    products: 'تصفح معدات الملاهي',
    about: 'عن فان تك',
  },
}

export const viewport = { themeColor: '#04081a' }

export function generateStaticParams() {
  return Object.keys(content).map((locale) => ({ locale }))
}

export async function generateMetadata({ params }) {
  const { locale } = await params
  if (!Object.hasOwn(content, locale)) notFound()
  return companyMetadata(locale, 'contact', content[locale])
}

export default async function Contact({ params }) {
  const { locale } = await params
  if (!Object.hasOwn(content, locale)) notFound()
  const t = content[locale]
  const { default: contact } = await import('@/locales/' + locale + '/contact.json')
  const social = contact.socialLinks.map(({ icon, href, handle }) => (
    <a key={href} href={href} className={base.outline} dir="ltr">
      {icon === 'FaInstagram' ? <Instagram /> : <Send />}
      {handle}
    </a>
  ))

  return (
    <CompanyPage locale={locale} page="contact" text={t} contact={contact} actions={social}>
      <div className={s.grid} id="contact">
        {contact.departments.map(({ title, phones: [primary, ...others] }, index) => (
          <section className={s.department} key={title} id={index ? 'support' : 'sales'}>
            <h2>
              {index ? <Headset /> : <Users />}
              {title}
            </h2>
            <p>{t.help[index]}</p>
            <a className={s.number} href={phoneHref(primary)}>
              <bdi dir="ltr">{phoneLabel(primary)}</bdi>
              <span>
                <Phone />
              </span>
            </a>
            {others.length > 0 && (
              <details>
                <summary aria-label={t.lines + ' ' + title}>
                  {t.lines}
                  <ChevronDown size={18} />
                </summary>
                <div className={s.lines}>
                  {others.map((phone) => (
                    <a key={phone} dir="ltr" href={phoneHref(phone)}>
                      <Phone size={16} />
                      {phoneLabel(phone)}
                    </a>
                  ))}
                </div>
              </details>
            )}
          </section>
        ))}
      </div>
      <section className={s.visit} id="visit">
        <h2>{t.visit}</h2>
        <p>{t.arrange}</p>
        <div className={s.grid}>
          {contact.addresses.map(({ title, text }, index) => (
            <address key={title}>
              <span>{index ? <Factory /> : <Building2 />}</span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
                <a
                  href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(text)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.map}
                  <MapPin size={17} />
                </a>
              </div>
            </address>
          ))}
        </div>
      </section>
      <div className={base.links}>
        <a href={getUrl(locale, '/products')} className={base.button}>
          {t.products}
        </a>
        <a href={getUrl(locale, '/about')} className={base.outline}>
          {t.about}
        </a>
      </div>
    </CompanyPage>
  )
}
