import {
  Download,
  ArrowDownLeft,
  ArrowLeft,
  ChevronLeft,
  House,
  UsersRound,
  Monitor,
  Weight,
  Gamepad2,
  Phone,
  MessageCircle,
  Plus,
  Ruler,
  Check,
  MoveUpLeft,
} from 'lucide-react'
import { getUrl } from '@/lib/utils'
import { serializeJsonLd } from '@/lib/serializeJsonLd'
import Sales from '../Sales'
import { checklist, comparison, questions, photos } from './basketballContent'
import { Gallery, Playbook, Measure, SalesEstimate } from './Court'
import s from './BasketballArenaPage.module.css'

const facts = [
  [UsersRound, '۵ بازیکن', 'به‌صورت هم‌زمان', '#ff834b'],
  [Gamepad2, '۴ حالت بازی', 'روی یک دستگاه', '#ff5e91'],
  [Monitor, 'نمایشگر مرکزی', 'نتیجهٔ هر پنج نفر', '#59d9ff'],
  [Weight, 'بیش از ۱ تن', 'فلز در سازه', '#8deda2'],
]
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: questions.map(([name, text]) => ({
    '@type': 'Question',
    name,
    acceptedAnswer: { '@type': 'Answer', text },
  })),
}
const request =
  'سلام، برای خرید دستگاه بسکتبال شهربازی فلای‌بال پنج‌نفره، قیمت روز، هزینه حمل و نصب و شرایط خدمات را می‌خواهم.\nشهر و طبقه محل نصب: \nابعاد فضای آزاد: '
const whatsapp = 'https://wa.me/989194609590?text=' + encodeURIComponent(request)

function Kicker({ children }) {
  return (
    <div className={s.kicker}>
      <i aria-hidden="true" />
      {children}
    </div>
  )
}

function Hero({ locale }) {
  return (
    <div className={s.opening} id="product">
      <div className={s.lead}>
        <div className={s.scene}>
          <img
            src="/images/products/fly-ball.webp"
            srcSet="/images/products/fly-ball-small.webp 850w, /images/products/fly-ball.webp 1402w"
            sizes="(max-width: 800px) 100vw, (min-width: 1550px) 865px, 56vw"
            width="1402"
            height="1122"
            fetchPriority="high"
            alt="رندر دستگاه بسکتبال شهربازی فلای‌بال با پنج سبد و تابلو امتیاز رنگی"
          />
        </div>
        <div className={s.pitch}>
          <nav className={s.crumbs} aria-label="مسیر صفحه">
            <a href={getUrl(locale, '/')} aria-label="خانه">
              <House size={16} />
            </a>
            <ChevronLeft size={13} />
            <a href={getUrl(locale, '/products')}>محصولات</a>
            <ChevronLeft size={13} />
            بسکتبال شهربازی
          </nav>
          <div className={s.wordmark} dir="ltr">
            <i />
            FLY BALL <span> / </span> 5 PLAYER ARCADE
          </div>
          <h1>
            دستگاه بسکتبال شهربازی <span>فلای‌بال</span>
          </h1>
          <p>
            پنج نفر کنار هم، هر نفر پشت یک سبد. در دربی بسکتبال فان‌تک، امتیاز هر پنج بازیکن روی یک نمایشگر
            بالا می‌رود و یک پرتاب می‌تواند برنده را عوض کند.
          </p>
          <div className={s.actions}>
            <a href="#price" className={s.hot}>
              قیمت و خرید <ArrowDownLeft size={21} />
            </a>
            <a href="#gallery" className={s.ghost}>
              <span className={s.mini}>
                <img
                  src="/images/products/fly-ball-icon.webp"
                  width="40"
                  height="32"
                  alt=""
                  fetchPriority="low"
                />
              </span>
              عکس‌های واقعی
            </a>
          </div>
        </div>
      </div>
      <dl id="overview" className={s.facts}>
        {facts.map(([Icon, value, label, color]) => (
          <div key={label} style={{ '--lane': color }}>
            <dt>
              <Icon aria-hidden="true" size={29} strokeWidth={1.6} />
              {label}
            </dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

function Pricing({ locale }) {
  return (
    <section className={s.price} id="price" data-block="quote">
      <div className={s.split}>
        <div>
          <Kicker>راهنمای خرید</Kicker>
          <h2>
            قیمت دستگاه بسکتبال شهربازی <em>شامل چه چیزهایی است؟</em>
          </h2>
          <p>
            برای مقایسه قیمت، اول مشخص کنید پیشنهاد فروشنده برای یک سبد است یا برای یک بازی گروهی کامل.
            فلای‌بال پنج لاین، پنج سبد و نمایشگر مشترک را روی یک سازه دارد.
          </p>
          <p>
            اگر دو پیشنهاد را کنار هم می‌گذارید، از هر دو فروشنده بخواهید مبلغ نهایی دستگاه را تا محل استفاده
            در سالن بنویسند.
          </p>
          <a className={s.link} href="#compare-models">
            مقایسه با بسکتبال تک‌سبد <ArrowLeft size={18} />
          </a>
        </div>
        <div className={s.ticket}>
          <div className={s.ticketTop}>
            <b>استعلام قیمت روز فلای‌بال</b>
            <span dir="ltr">
              FLY BALL <i>05</i>
            </span>
          </div>
          <p>شهر، طبقه و ابعاد محل نصب را بفرستید و این سه مورد را جداگانه استعلام کنید.</p>
          <ul>
            {[
              'قیمت دستگاه و اقلام همراه، از جمله توپ‌ها',
              'هزینه بارگیری، حمل، تخلیه و نصب در سالن',
              'اتصال به سیستم پرداخت و شرایط خدمات',
            ].map((t) => (
              <li key={t}>
                <Check size={18} />
                {t}
              </li>
            ))}
          </ul>
          <div className={s.tear} />
          <div className={s.ctas}>
            <a className={s.hot} href={whatsapp} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={20} />
              استعلام در واتساپ
            </a>
            <Sales locale={locale} />
          </div>
        </div>
      </div>
    </section>
  )
}

function Guide() {
  return (
    <>
      <section id="compare-models" data-block="models-table" className={s.compare}>
        <img
          className={s.leather}
          src="/images/products/fly-ball-leather.webp"
          loading="lazy"
          alt=""
          width="900"
          height="900"
        />
        <div className={s.split} id="comparison">
          <div>
            <Kicker>انتخاب مدل</Kicker>
            <h2>
              یک سبد کافی است <em>یا پنج سبد کنار هم؟</em>
            </h2>
            <p id="audience">
              در یک عصر شلوغ، صف بازی‌ها را در سالن خودتان زیر نظر بگیرید. چند نفر تنها بازی می‌کنند و چند
              گروه منتظر می‌مانند تا دوستشان پرتاب کند؟ اگر مشتری‌ها بیشتر تکی بازی می‌کنند یا فضای سالن
              پراکنده است، مدل تک‌سبد می‌تواند انتخاب بهتری باشد.
            </p>
            <p id="five-player">
              اگر گروه‌ها می‌خواهند با هم شروع کنند، برای مقایسه با فلای‌بال تعداد دستگاه‌های لازم، عرض کل
              چیدمان و هزینه اتصال آن‌ها را در نظر بگیرید. بعضی مدل‌های تک‌سبد هم با اتصال چند دستگاه امکان
              مسابقه دارند.
            </p>
            <a href={getUrl('fa', '/news/جدیدترین-بازی-های-گروهی-شهربازی-فان-تک')} className={s.link}>
              راهنمای انتخاب بازی‌های گروهی شهربازی <ArrowLeft size={17} />
            </a>
          </div>
          <table>
            <caption>مقایسه دستگاه بسکتبال تک‌سبد و پنج‌نفره</caption>
            <thead>
              <tr>
                <th scope="col">معیار</th>
                <th scope="col">فلای‌بال</th>
                <th scope="col">تک‌سبد</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map(([key, val, other]) => (
                <tr key={key}>
                  <th scope="row">{key}</th>
                  <td>{val}</td>
                  <td>{other}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section id="dimensions" data-block="floorplan" className={s.install}>
        <div className={s.split}>
          <div className={s.diagram}>
            <Kicker>مشخصات فنی</Kicker>
            <h2>
              ابعاد و فضای نصب <em>بسکتبال پنج‌نفره</em>
            </h2>
            <Measure />
            <a className={s.download} href="/guides/fly-ball-site-check.pdf" download>
              <Download size={21} />
              <span>دانلود برگه بازدید سالن</span>
              <small dir="ltr">PDF · A4</small>
            </a>
          </div>
          <div id="guide" className={s.steps}>
            <h3>
              <Ruler size={23} /> چهار نکته پیش از سفارش
            </h3>
            {checklist.map(([id, title, body], i) => (
              <div id={id} key={id}>
                <b>۰{'۱۲۳۴'[i]}</b>
                <div>
                  <h4>{title}</h4>
                  <p>{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

function Questions() {
  return (
    <section id="faq" data-block="buyer-questions" className={s.faq}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }} />
      <div className={s.split}>
        <div>
          <Kicker>سؤال‌های متداول</Kicker>
          <h2>
            پیش از خرید <em>بسکتبال شهربازی</em>
          </h2>
          <a href={whatsapp} className={s.link} target="_blank" rel="noopener noreferrer">
            سؤال دیگری دارم <MoveUpLeft size={17} />
          </a>
        </div>
        <div>
          {questions.map(([q, a]) => (
            <details name="fly-ball-faq" key={q}>
              <summary>
                {q}
                <Plus size={20} />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function BasketballArenaPage({ locale }) {
  return (
    <main className={s.arena} dir="rtl" lang="fa">
      <Hero locale={locale} />
      <div className={s.sections}>
        <nav className={s.nav} aria-label="دسترسی سریع">
          {[
            ['gallery', 'گالری'],
            ['scenarios', 'حالت‌های بازی'],
            ['price', 'قیمت'],
            ['dimensions', 'ابعاد و نصب'],
            ['income', 'محاسبه فروش'],
            ['faq', 'سؤالات متداول'],
          ].map(([id, text]) => (
            <a key={id} href={'#' + id}>
              {text}
            </a>
          ))}
        </nav>
        <section id="gallery" data-block="photos" className={s.gallery}>
          <div className={s.block}>
            <div className={s.sectionHead} id="intro">
              <div id="what-is-fly-ball">
                <Kicker>گالری فلای‌بال</Kicker>
                <h2>
                  از نزدیک <em>ببینید</em>
                </h2>
              </div>
              <p>
                تصویر اول صفحه رندر تبلیغاتی فلای‌بال است. برای دیدن جزئیات واقعی دستگاه، از مسیر برگشت توپ تا
                چراغ‌های بالای سبدها، هرکدام از این چهار عکس را بزرگ کنید.
              </p>
            </div>
            <Gallery items={photos} />
          </div>
        </section>
        <section id="scenarios" data-block="playbook" className={s.play}>
          <div className={s.block} id="game-scenarios">
            <div className={s.sectionHead}>
              <div>
                <Kicker>بازی بسکتبال شهربازی</Kicker>
                <h2>
                  چهار راه برای <em>بردن</em>
                </h2>
              </div>
              <p id="scene">
                وقتی پنج نفر پشت دستگاه می‌ایستند، فقط تعداد پرتاب‌ها مهم نیست. یکی از حالت‌ها را انتخاب کنید
                و ببینید در هر دور چه چیزی نتیجه را تغییر می‌دهد.
              </p>
            </div>
            <Playbook />
          </div>
        </section>
        <Pricing locale={locale} />
        <Guide />
        <section id="income" data-block="estimate" className={s.income}>
          <div className={s.split} id="commercial-value">
            <div>
              <Kicker>محاسبه‌گر فروش</Kicker>
              <h2>
                بسکتبال شهربازی <em>چقدر فروش دارد؟</em>
              </h2>
              <p>
                برای تخمین فروش ماهانه، تعداد دورهای فروخته‌شده در روزهای شلوغ و خلوت را از گزارش صندوق
                بردارید و میانگین بگیرید. اگر بلیت را نفری می‌فروشید، مبلغ بلیت را در میانگین تعداد بازیکنان
                هر دور ضرب کنید.
              </p>
              <p>
                برای مثال، اگر سه نفر هرکدام ۵۰ هزار تومان پرداخت کنند، دریافتی آن دور ۱۵۰ هزار تومان است.
                ظرفیت پنج‌نفره به معنی فروش پنج بلیت در هر دور نیست.
              </p>
            </div>
            <SalesEstimate />
          </div>
        </section>
        <Questions />
        <section id="contact" data-block="enquiry" className={s.close}>
          <div id="final-summary">
            <img
              loading="lazy"
              src="/images/products/fly-ball-basket.webp"
              width="1472"
              height="736"
              alt=""
            />
            <div>
              <Kicker>فروش مستقیم فان‌تک</Kicker>
              <h2>
                فلای‌بال در سالن شما <em>جا می‌گیرد؟</em>
              </h2>
              <p>
                عکس محل و اندازه‌های سالن را بفرستید تا درباره جانمایی و قیمت روز دستگاه با تیم فروش صحبت
                کنید.
              </p>
              <div className={s.ctas}>
                <a className={s.hot} href={whatsapp} target="_blank" rel="noopener noreferrer">
                  <MessageCircle size={20} />
                  ارسال عکس سالن
                </a>
                <a className={s.ghost} href="tel:+989194609590">
                  <Phone size={17} />
                  <bdi dir="ltr">۰۹۱۹ ۴۶۰ ۹۵۹۰</bdi>
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
