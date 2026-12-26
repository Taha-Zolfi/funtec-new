import Image from 'next/image'
import { notFound } from 'next/navigation'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  ArrowUpRight,
  Factory,
  MessageCircle,
  Phone,
  Plus,
} from 'lucide-react'
import { getCatalogue } from '@/lib/catalogue'
import { getDb } from '@/lib/db'
import { articlePath, getUrl } from '@/lib/utils'
import CompanyPage, { companyMetadata } from '../_company/CompanyPage'
import { internationalNumber } from '../_landing/Information'
import { copy } from '../_landing/copy'
import { interviewSlug } from '../news/custom/features'
import base from '../_landing/landing.module.css'
import s from './about.module.css'

const content = {
  fa: {
    title: 'درباره فان‌تک | طراحی و تولید تجهیزات شهربازی در ایران',
    description:
      'با تیم فان‌تک، تولیدکننده تجهیزات شهربازی و بازی‌های گروهی در تهران آشنا شوید. مراحل طراحی سالن، ساخت دستگاه‌ها در کارخانه، نصب و پشتیبانی را ببینید.',
    heading: 'درباره',
    brand: 'فان‌تک',
    lead: 'ما در تهران تجهیزات شهربازی و بازی‌های گروهی می‌سازیم. از طراحی مسیر لیزرتگ تا ساخت دستگاه بسکتبال، کارمان با شناخت فضای شما و بازیکنانش شروع می‌شود.',
    factory: 'کارخانه فان‌تک',
    alt: 'مونتاژ تجهیزات بازی در خط تولید',
    process: 'از نقشه سالن تا اولین بازی',
    steps: [
      [
        'مشاوره و طراحی سه‌بعدی',
        'متراژ سالن، مسیر رفت‌وآمد و گروه سنی بازیکنان را بررسی می‌کنیم. روی نقشه سه‌بعدی می‌توانید جای دستگاه‌ها، صف و فضای حرکت هر بازی را پیش از سفارش ببینید.',
      ],
      [
        'ساخت و آزمون دستگاه‌ها',
        'در کارخانه خاتون‌آباد، تیم مکانیک سازه را می‌سازد و تیم الکترونیک حسگرها و سیستم امتیازدهی را نصب می‌کند. پیش از ارسال، عملکرد و ایمنی دستگاه را آزمایش می‌کنیم.',
      ],
      [
        'نصب و آموزش در محل',
        'پس از نصب، بازی را در سالن شما راه‌اندازی می‌کنیم. اپراتورها روش شروع هر دور، بررسی دستگاه و نکات ایمنی را تمرین می‌کنند.',
      ],
      [
        'خدمات پس از فروش',
        'برای سرویس دوره‌ای، رفع اشکال یا تهیه قطعات یدکی می‌توانید مستقیم با واحد پشتیبانی کارخانه تماس بگیرید.',
      ],
    ],
    equipment: 'بازی‌هایی که می‌سازیم',
    team: 'تیم فان‌تک',
    people:
      'مهندس غفران، بنیان‌گذار فان‌تک، همراه دکتر وهابی، مهندس ارشد، و مبین، مدیر خلاقیت، روی طراحی بازی‌هایی کار می‌کنند که بازیکنان را به حرکت و رقابت گروهی دعوت می‌کنند.',
    interview: 'گفت‌وگو با مهندس غفران و دکتر وهابی',
    prompt: 'برای سالن شما چه بازی‌هایی مناسب است؟',
    ask: 'متراژ و شهر محل نصب را بفرستید تا درباره انتخاب و جانمایی تجهیزات مشاوره بگیرید.',
    chat: 'پیام در واتس‌اپ',
  },
  en: {
    title: 'About FunTec | Amusement equipment manufacturer in Iran',
    description:
      'Meet the Tehran team that builds group games and amusement equipment. See how FunTec designs layouts, assembles and tests each game, and supports operators.',
    heading: 'About',
    brand: 'FunTec',
    lead: 'We build amusement equipment and group games in Tehran. Whether we’re designing a laser tag arena or building a basketball game, we start with your space and its players.',
    factory: 'FunTec factory',
    alt: 'Assembly of games on a production line',
    process: 'From floor plan to first game',
    steps: [
      [
        'Consultation and 3D design',
        'We study the floor area, visitor flow and age groups. A 3D layout shows where the equipment, queues and play areas will fit before you order.',
      ],
      [
        'Manufacturing and testing',
        'In Khatoon Abad our mechanical team builds the frames. Our electronics team fits sensors and scoring systems. We check safety and performance before shipping.',
      ],
      [
        'Installation and training',
        'We install and run the games on site. Your operators practise starting a round, checking each game and following safety procedures.',
      ],
      [
        'After-sales support',
        'For maintenance, troubleshooting and spare parts you can contact our factory support team directly.',
      ],
    ],
    equipment: 'Games we build',
    team: 'Meet the team',
    people:
      'FunTec founder Alireza Ghofran, lead engineer Dr. Vahabi and creative director Mobin design games that get people moving and playing together.',
    interview: 'Read the interview in Persian',
    prompt: 'Which games fit your space?',
    ask: 'Share your floor area and location for advice on game selection and layout.',
    chat: 'Chat on WhatsApp',
  },
  ar: {
    title: 'عن فان تك | تصميم وتصنيع معدات مدن الملاهي في إيران',
    description:
      'تعرف على فريق فان تك في طهران وخطوات تصميم صالات الألعاب وتصنيع المعدات واختبارها وتركيبها وتدريب المشغلين وخدمات ما بعد البيع.',
    heading: 'عن',
    brand: 'فان تك',
    lead: 'نصنع معدات الملاهي والألعاب الجماعية في طهران. من تصميم ساحة ليزر تاغ إلى بناء جهاز كرة السلة، نبدأ بالتعرف على مساحتك واللاعبين الذين سيزورونها.',
    factory: 'مصنع فان تك',
    alt: 'تجميع معدات الألعاب على خط الإنتاج',
    process: 'من مخطط الصالة إلى أول جولة',
    steps: [
      [
        'الاستشارة والتصميم ثلاثي الأبعاد',
        'ندرس مساحة الصالة وحركة الزوار وأعمار اللاعبين. يوضح التصميم ثلاثي الأبعاد أماكن الأجهزة ومساحات اللعب والانتظار قبل الطلب.',
      ],
      [
        'التصنيع والاختبار',
        'في مصنع خاتون آباد نصنع الهياكل ونركّب المستشعرات وأنظمة تسجيل النقاط. نفحص سلامة الجهاز وأداءه قبل الشحن.',
      ],
      [
        'التركيب والتدريب',
        'نركّب الأجهزة ونشغّلها في موقعك وندرّب فريقك على بدء الجولات وفحص الأجهزة وإجراءات السلامة.',
      ],
      ['خدمة ما بعد البيع', 'يمكنك التواصل مباشرة مع فريق المصنع للصيانة واستكشاف الأعطال وطلب قطع الغيار.'],
    ],
    equipment: 'ألعاب نصنعها',
    team: 'فريق فان تك',
    people:
      'يعمل مؤسس فان تك المهندس علي رضا غفران مع كبير المهندسين الدكتور وهابي والمدير الإبداعي مبين لتصميم ألعاب تشجع على الحركة والمنافسة الجماعية.',
    interview: 'اقرأ المقابلة بالفارسية',
    prompt: 'ما الألعاب التي تناسب صالتك؟',
    ask: 'أرسل مساحة الصالة وموقعها للحصول على استشارة بشأن اختيار الألعاب وتوزيعها.',
    chat: 'راسلنا عبر واتساب',
  },
}

export const viewport = { themeColor: '#04081a' }
export const revalidate = 300

export function generateStaticParams() {
  return Object.keys(content).map((locale) => ({ locale }))
}

export async function generateMetadata({ params }) {
  const { locale } = await params
  if (!Object.hasOwn(content, locale)) notFound()
  return companyMetadata(locale, 'about', content[locale])
}

// Existing admin selections have no translations. Keep the localized catalogue
// visible when the feature list is empty or the build has no database.
async function featuredGames(locale) {
  if (locale === 'fa' && process.env.DATABASE_URL) {
    try {
      const db = await getDb()
      const items = await db.all(
        'SELECT title, description, image_url, target_link FROM timeline_items ORDER BY sort_order, id',
      )
      if (items.length) return items
    } catch (error) {
      console.warn('Using catalogue for featured games', error.message)
    }
  }
  return getCatalogue(locale)
    .slice(0, 3)
    .map((game) => ({
      title: game.name,
      image_url: game.images[0],
      target_link: '/products/' + game.slug,
    }))
}

export default async function About({ params }) {
  const { locale } = await params
  if (!Object.hasOwn(content, locale)) notFound()
  const t = content[locale]
  const { nav } = copy[locale]
  const [{ default: contact }, games] = await Promise.all([
    import('@/locales/' + locale + '/contact.json'),
    featuredGames(locale),
  ])
  const url = (path) => getUrl(locale, path)
  const sales = internationalNumber(contact.departments[0].phones[0])
  const Arrow = locale === 'en' ? ArrowRight : ArrowLeft
  const Out = locale === 'en' ? ArrowUpRight : ArrowUpLeft
  const actions = (
    <>
      <a className={base.button} href={url('/products')}>
        {nav.all}
        <Arrow />
      </a>
      <a className={base.outline} href={url('/contact')}>
        <Phone />
        {nav.contact}
      </a>
    </>
  )
  return (
    <CompanyPage locale={locale} page="about" text={t} contact={contact} actions={actions}>
      <section id="process" className={s.process}>
        <div>
          <span className={base.kicker}>
            <Factory size={18} />
            {t.factory}
          </span>
          <h2>{t.process}</h2>
          {t.steps.map(([title, detail], i) => (
            <details key={title} open={i === 0} name="process">
              <summary>
                <span>{(i + 1).toLocaleString(locale, { minimumIntegerDigits: 2 })}</span>
                {title}
                <Plus size={21} />
              </summary>
              <p>{detail}</p>
            </details>
          ))}
        </div>
        <div className={s.photo}>
          <Image src="/seo-factory.webp" alt={t.alt} fill sizes="(max-width: 800px) 91vw, 45vw" />
        </div>
      </section>
      <section id="timeline" className={s.games}>
        <h2>{t.equipment}</h2>
        <div>
          {games.map(({ title, description, image_url, target_link }, i) => {
            const href = /^(?:\/(?!\/)|https?:\/\/)/i.test(target_link) ? url(target_link) : undefined
            const src = /^(?:\/(?!\/)|https?:\/\/)/i.test(image_url) ? image_url : '/seo-hero.webp'
            const Card = href ? 'a' : 'article'
            return (
              <Card href={href} key={i}>
                <div>
                  <Image
                    src={src}
                    fill
                    alt=""
                    sizes="(max-width: 800px) 91vw, 30vw"
                    unoptimized={!src.startsWith('/') || src.startsWith('/api/')}
                  />
                </div>
                <h3>
                  {title}
                  {href && <Out />}
                </h3>
                {description && <p>{description}</p>}
              </Card>
            )
          })}
        </div>
      </section>
      <section className={s.team} id="team">
        <h2>{t.team}</h2>
        <div>
          <p>{t.people}</p>
          <a href={articlePath('fa', interviewSlug)} hrefLang="fa">
            {t.interview}
            <Arrow size={19} />
          </a>
        </div>
      </section>
      <aside className={base.strip}>
        <div>
          <h2>{t.prompt}</h2>
          <p>{t.ask}</p>
        </div>
        <a className={base.button} href={'tel:' + sales}>
          <Phone />
          {nav.consult}
        </a>
        <a className={base.outline} href={'https://wa.me/' + sales.slice(1)}>
          <MessageCircle />
          {t.chat}
        </a>
      </aside>
    </CompanyPage>
  )
}
