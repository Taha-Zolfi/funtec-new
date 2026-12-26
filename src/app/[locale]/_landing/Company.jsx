import { products as priceGuide } from '../news/custom/prices'
import Image from 'next/image'
import Photo from './Photo'
import { Factory, ShieldCheck, Compass, Wrench, ArrowLeft, ArrowRight, Sparkles } from 'lucide-react'
import { getUrl } from '@/lib/utils'
import s from './landing.module.css'
import a from './company.module.css'

export default function Company({ locale, t }) {
  const starter = priceGuide.find(item => item.id === 'laser-5')
  const ar = locale === 'ar'
  const isRtl = locale !== 'en'
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight

  const stats = [
    {
      num: '+۱۲۰',
      enNum: '+120',
      label:
        locale === 'fa'
          ? 'مرکز و شهربازی فعال'
          : locale === 'ar'
            ? 'مركز ترفيهي نشط'
            : 'Active Entertainment Centers',
      desc:
        locale === 'fa'
          ? 'راه‌اندازی موفق در سراسر ایران و کشورهای همسایه'
          : locale === 'ar'
            ? 'تشغيل ناجح في مدن متعدد'
            : 'Deployed across Iran and regional markets',
    },
    {
      num: '۲۴ ماه',
      enNum: '24 Mo',
      label:
        locale === 'fa'
          ? 'گارانتی طلایی کارخانه'
          : locale === 'ar'
            ? 'ضمان المصنع الذهبي'
            : 'Golden Factory Warranty',
      desc:
        locale === 'fa'
          ? 'تأمین مستقیم قطعات یدکی بدون اتلاف وقت و واسطه'
          : locale === 'ar'
            ? 'دعم مباشر دون وسطاء تجاريين'
            : 'Direct spare parts backup without intermediaries',
    },
    {
      num: '۳۰٪',
      enNum: '30%',
      label: locale === 'fa' ? 'بهینه‌سازی بودجه' : locale === 'ar' ? 'توفير التكاليف' : 'Budget Optimization',
      desc:
        locale === 'fa'
          ? 'خرید مستقیم از خط تولید با حذف دلالان بازار'
          : locale === 'ar'
            ? 'شراء مباشر من خط الإنتاج'
            : 'Factory-direct acquisition eliminating middleman fees',
    },
    {
      num: '۱۰ سال',
      enNum: '10 Yrs',
      label:
        locale === 'fa'
          ? 'پشتیبانی و تأمین قطعات'
          : locale === 'ar'
            ? 'خدمات ما بعد البيع'
            : 'Spare Parts Retention',
      desc:
        locale === 'fa'
          ? 'همراهی گام‌به‌گام با سرمایه‌گذار در تمام سال‌های بهره‌برداری'
          : locale === 'ar'
            ? 'دعم فني وتوفير قطع غيار دائم'
            : 'Long-term partnership with ongoing technical assistance',
    },
  ]

  const pillars = [
    {
      icon: Factory,
      title:
        locale === 'fa'
          ? 'تولید مستقیم؛ خرید بدون واسطه از کارخانه'
          : locale === 'ar'
            ? 'إنتاج مباشر من المصنع'
            : 'Factory-Direct Manufacturing',
      desc:
        locale === 'fa'
          ? 'فان‌تک به عنوان تولیدکننده تجهیزات شهربازی در ایران، صفر تا صد سازه‌های بازی، قطعات مکانیکی و سامانه‌های دیجیتال را در خط تولید اختصاصی خود می‌سازد؛ این یعنی بهترین لیست قیمت، بدون سوداگری دلالان و با امکان بازدید حضوری از خط تولید.'
          : ar
            ? 'تقوم فان تك بتصميم وتصنيع الهياكل والقطع الميكانيكية والأنظمة الرقمية في خط إنتاج خاص بها. يمكنك شراء الأجهزة مباشرة وزيارة المصنع لمتابعة العمل.'
            : 'FunTec designs, engineers, and fabricates amusement equipment on its dedicated factory floor, guaranteeing the best commercial pricing and authentic build quality.',
    },
    {
      icon: ShieldCheck,
      title:
        locale === 'fa'
          ? 'استاندارد ملی، گواهینامه‌ها و ایمنی حداکثری'
          : locale === 'ar'
            ? 'معايير أمان دولية ومحلية'
            : 'Certified Structural Safety',
      desc:
        locale === 'fa'
          ? 'رعایت کلیه استانداردهای ملی و بین‌المللی تجهیزات تفریحی، پروفیل‌های فولادی گالوانیزه مقاوم در برابر خستگی، رنگ‌های الکترواستاتیک کوره ضدخراش و فوم‌های ضربه‌گیر استاندارد برای محافظت حداکثری از کودکان و بازیکنان.'
          : ar
            ? 'نطبق معايير السلامة الوطنية والدولية باستخدام هياكل فولاذية مجلفنة وطلاء حراري مقاوم للخدوش ووسائد حماية ممتصة للصدمات.'
            : 'Strict adherence to national and international amusement safety codes, using heavy-duty galvanized structural frames, lead-free oven-cured finishes, and calibrated deceleration foam pads.',
    },
    {
      icon: Compass,
      title:
        locale === 'fa'
          ? 'طراحی سه‌بعدی و جانمایی رایگان پلان سالن'
          : locale === 'ar'
            ? 'تصميم ثلاثي الأبعاد مجاني'
            : 'Complimentary 3D Space Zoning',
      desc:
        locale === 'fa'
          ? 'پیش از هرگونه سفارش، مهندسان معماری فان‌تک پلان و ابعاد سالن شما را به صورت سه‌بعدی (3D/CAD) مدل‌سازی می‌کنند تا با بهترین ترکیب دستگاه‌ها، حداکثر ظرفیت پذیرش و بالاترین بازگشت سرمایه (ROI) حاصل شود.'
          : ar
            ? 'يضع مهندسونا مخططاً ثلاثي الأبعاد للصالة قبل الإنتاج لاختيار أفضل توزيع للألعاب وتنظيم حركة الزوار والاستفادة من المساحة.'
            : 'Our engineering team drafts bespoke 3D layouts adapted to your facility floorplan, maximizing patron flow and revenue density before any fabrication begins.',
    },
    {
      icon: Wrench,
      title:
        locale === 'fa'
          ? 'نصب تخصصی در محل و آموزش پرسنل'
          : locale === 'ar'
            ? 'تركيب ميداني وتدريب الطاقم'
            : 'Turnkey Installation & Training',
      desc:
        locale === 'fa'
          ? 'تیم مجرب نصب فان‌تک در محل پروژه شما حاضر شده، کلیه تجهیزات را با استانداردهای نهایی مونتاژ و تست کرده و پرسنل و اپراتورهای شما را برای بهره‌برداری اصولی، ایمن و پربازده آموزش می‌دهد.'
          : ar
            ? 'يتولى فريقنا تركيب المعدات في الموقع واختبارها وتدريب المشغلين على إدارة الألعاب واستخدامها بأمان.'
            : 'Our certified field engineers handle complete on-site assembly, load verification, electrical calibration, and full operational training for your management team.',
    },
  ]

  return (
    <section className={s.section} id="about" aria-labelledby="about-heading" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className={s.wrap}>
        <header className={a.aboutHeader}>
          <div>
            <div>
              <span className={s.kicker}>
                <Sparkles size={14} />
                <span>
                  {locale === 'fa'
                    ? 'کارخانه تولید تجهیزات شهربازی فان‌تک'
                    : locale === 'ar'
                      ? 'مصنع فان تك لمعدات الملاهي'
                      : 'FunTec Amusement Engineering'}
                </span>
              </span>
            </div>

            <h2 id="about-heading">
              {locale === 'fa' ? (
                <>
                  پیشرو در طراحی، ساخت و راه‌اندازی{' '}
                  <span className={a.aboutHighlight}>مدرن‌ترین تجهیزات شهربازی</span> در ایران
                </>
              ) : locale === 'ar' ? (
                <>
                  الشركة الرائدة في تصميم وتصنيع{' '}
                  <span className={a.aboutHighlight}>معدات الملاهي والمراكز الترفيهية</span>
                </>
              ) : (
                <>
                  Leading Manufacturer of <span className={a.aboutHighlight}>Modern Amusement Equipment</span>
                </>
              )}
            </h2>

            <p>
              {locale === 'fa' ? (
                <>
                  برای <strong>خرید تجهیزات شهربازی</strong> از ظرفیت هر بازی شروع کنید. برای رقابت گروهی،
                  <a href={getUrl(locale, '/products/بسکتبال-شهربازی#gallery')}>نمونهٔ بسکتبال پنج‌نفره</a> و تیراندازی چهارنفره را مقایسه کنید. برای کودکان، بازی آتش‌نشان و بیل مکانیکی
                  و برای سالن‌های ماجراجویی، اتاق فرار و <a href={getUrl(locale, '/products/لیزر-تگ')}>لیزرتگ</a> را ببینید.
                  در <a href={getUrl(locale, '/news/لیست-قیمت-تجهیزات-شهربازی-1405#prices')}>راهنمای قیمت ۱۴۰۵</a>،
                  بازهٔ پکیج لیزرتگ پنج‌نفره {starter.priceFrom.toLocaleString('fa-IR')} تا {starter.priceTo.toLocaleString('fa-IR')} میلیون تومان است. قیمت روز و هزینهٔ نصب را جداگانه استعلام کنید.
                </>
              ) : locale === 'ar' ? (
                <>
                  فان تك هي الشركة الرائدة في إنتاج وتجهيز أحدث ألعاب الملاهي، الليزر تگ، غرف الهروب ومراكز الترفيه
                  العائلية. نقدم استشارات هندسية مجانية وضماناً ذهبياً مباشراً من المصنع.
                </>
              ) : (
                <>
                  FunTec is Iran&apos;s premier manufacturer of indoor and outdoor amusement park equipment,
                  professional laser tag systems, escape rooms, and interactive attractions, delivering turnkey
                  engineering and factory-direct pricing.
                </>
              )}
            </p>
            <a className={s.more} href={getUrl(locale, '/about')}>
              {t.aboutLink}
              <ArrowIcon size={18} />
            </a>
          </div>
          <div className={a.model} aria-hidden="true">
            <Image width={600} height={563} src="/images/landing/investment-building.webp" alt="" unoptimized />
            <Image width={600} height={479} src="/images/landing/investment-blueprint.webp" alt="" unoptimized />
          </div>
        </header>

        <div className={a.aboutPillarsGrid}>
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon
            return (
              <div key={index}>
                <div className={a.pillarTopRow}>
                  <div className={a.pillarIconBox}>
                    <Icon size={24} />
                  </div>
                  <span className={a.pillarIndex}>0{index + 1}</span>
                </div>
                <h3>{pillar.title}</h3>
                <p>{pillar.desc}</p>
              </div>
            )
          })}
        </div>

        <div className={a.aboutStatsStrip}>
          {stats.map((item, index) => (
            <div key={index}>
              <div className={a.statValue}>
                {locale === 'fa' ? item.num : ar ? ['+120', '24 شهراً', '30%', '10 سنوات'][index] : item.enNum}
              </div>
              <div>{item.label}</div>
              <div>{item.desc}</div>
            </div>
          ))}
        </div>

        <div className={a.aboutSeoGuide}>
          <div>
            <h3>
              {locale === 'fa'
                ? 'راهنمای تخصصی خرید تجهیزات و راه‌اندازی شهربازی ۱۴۰۵'
                : ar
                  ? 'دليل المستثمر لاختيار معدات الملاهي وتجهيز المركز الترفيهي'
                  : 'Commercial Investment & Equipment Selection Guide'}
            </h3>
            <p>
              {locale === 'fa'
                ? 'نکات کلیدی که هر سرمایه‌گذار پیش از راه‌اندازی مرکز تفریحی باید بداند'
                : ar
                  ? 'نصائح للمستثمرين قبل افتتاح المركز الترفيهي'
                  : 'Key insights every investor should know before launching an entertainment venue'}
            </p>
          </div>

          <div className={a.guideColumns}>
            <article>
              <div className={s.crop}>
                <Photo
                  alt=""
                  width={500}
                  height={280}
                  src="/kids-club-softplay.webp"
                  sizes="(max-width:820px) 92vw,30vw"
                />
              </div>
              <h4>
                {locale === 'fa'
                  ? '۱. تجهیزات شهربازی سرپوشیده؛ سودآوری بالا در تمام فصول'
                  : ar
                    ? '١. معدات الملاهي الداخلية طوال العام'
                    : '1. Indoor Equipment & Year-Round High Returns'}
              </h4>
              <p>
                {locale === 'fa' ? (
                  <>
                    <strong>خرید تجهیزات شهربازی سرپوشیده</strong> به دلیل امکان فعالیت در ۳۶۵ روز سال و بی‌نیازی
                    به شرایط جوی، یکی از سودآورترین سرمایه‌گذاری‌هاست. ترکیب هوشمند سافت‌پلی (Soft Play)،
                    ترامپولین‌های استاندارد، دیوارهای صخره‌نوردی و بخش‌های تعاملی دیجیتال برای رده سنی خردسال و
                    نوجوان، جریان پایدار درآمدزایی هفتگی و ماهانه را برای مجتمع‌های تجاری و مراکز تفریحی تضمین
                    می‌کند.
                  </>
                ) : ar ? (
                  'تعمل صالات الألعاب الداخلية طوال العام بصرف النظر عن الطقس. تتيح مناطق اللعب اللين والترامبولين وجدران التسلق والألعاب الرقمية خيارات تناسب العائلات بمختلف أعمارها.'
                ) : (
                  <>
                    Indoor amusement equipment delivers continuous 365-day cash flow unhindered by seasonal
                    weather, combining soft play and interactive systems for high family footfall.
                  </>
                )}
              </p>
            </article>

            <article>
              <div className={s.crop}>
                <Photo
                  alt=""
                  width={500}
                  height={280}
                  src="/laser-tag-profit-hero.webp"
                  sizes="(max-width:820px) 92vw,30vw"
                />
              </div>
              <h4>
                {locale === 'fa'
                  ? '۲. سیستم‌های های‌تک و پرهیجان؛ لیزرتگ و اتاق وحشت'
                  : ar
                    ? '٢. التقنيات التفاعلية وليزر تاغ وغرف الرعب'
                    : '2. Laser Tag and Escape Rooms'}
              </h4>
              <p>
                {locale === 'fa' ? (
                  <>
                    علاوه بر وسایل کلاسیک، اضافه کردن دستگاه‌های پرمخاطب مانند <strong>لیزرتگ (Laser Tag)</strong>،
                    لیزرماز و سینما وحشت باعث جذب نسل جوان و افزایش چشمگیر تکرار مراجعه (Repeat Visits) می‌شود.
                    سیستم‌های لیزرتگ اختصاصی فان‌تک بدون قطعی و با سناریوهای متنوع نرم‌افزاری بالاترین رضایت مشتری
                    را ثبت کرده‌اند.
                  </>
                ) : ar ? (
                  'تجذب ألعاب ليزر تاغ ومتاهات الليزر وغرف الهروب وسينما الرعب فئات جديدة من الزوار. وتشجع السيناريوهات المتنوعة على العودة للعب مرة أخرى.'
                ) : (
                  <>
                    Incorporating digital anchors such as wireless Laser Tag, escape chambers, and 3D horror
                    attractions significantly broadens demographic appeal and repeat visitation.
                  </>
                )}
              </p>
            </article>

            <article>
              <div className={s.crop}>
                <Photo
                  alt=""
                  width={500}
                  height={280}
                  src="/setup-cost-plan.webp"
                  sizes="(max-width:820px) 92vw,30vw"
                />
              </div>
              <h4>
                {locale === 'fa'
                  ? '۳. گارانتی طلایی، تأمین قطعات و خدمات پس از فروش'
                  : ar
                    ? '٣. ضمان المصنع وقطع الغيار وخدمات ما بعد البيع'
                    : '3. Direct Factory Warranty & Rapid Field Support'}
              </h4>
              <p>
                {locale === 'fa' ? (
                  <>
                    مثلاً برای تجهیز یک سالن لیزرتگ ۸۰ تا ۱۰۰ مترمربعی، پکیج پنج‌نفره شامل پنج جلیقه و تفنگ،
                    سیستم امتیازدهی و نرم‌افزار مدیریت است. در راهنمای قیمت، برای این پکیج <strong>۱۲ ماه گارانتی</strong>
                    آمده است. پیش از سفارش، پوشش قطعات، هزینهٔ تعمیر و امکان بازدید از نمونهٔ اجراشده را از فروش بپرسید.
                  </>
                ) : ar ? (
                  'توفر فان تك ضمان المصنع لمدة ٢٤ شهراً وقطع الغيار من المخزون المحلي لمدة عشر سنوات للمساعدة في تقليل فترات التوقف في مواسم الإقبال.'
                ) : (
                  <>
                    Our 24-month unconditional parts warranty backed by comprehensive domestic warehouse
                    inventories guarantees zero operational downtime during peak holiday rushes.
                  </>
                )}
              </p>
            </article>
          </div>

          <div className={s.strip}>
            <div>
              <span className={s.label}>
                {locale === 'fa'
                  ? 'مشاوره رایگان تخصصی'
                  : ar
                    ? 'استشارة متخصصة مجاناً'
                    : 'Free Expert Consultation'}
              </span>
              <h4>
                {locale === 'fa'
                  ? 'قصد راه‌اندازی مرکز تفریحی یا خرید تجهیزات شهربازی دارید؟'
                  : ar
                    ? 'هل تخطط لافتتاح مركز ترفيهي أو شراء معدات الملاهي؟'
                    : 'Planning to launch an entertainment center or purchase amusement equipment?'}
              </h4>
              <p>
                {locale === 'fa'
                  ? 'کارشناسان فنی فان‌تک آماده ارائه مشاوره رایگان در انتخاب دستگاه‌ها، برآورد هزینه‌ها و طراحی پلان سالن شما هستند.'
                  : ar
                    ? 'استشر مهندسينا في اختيار المعدات وتقدير التكاليف وتخطيط الصالة.'
                    : 'Speak directly with our engineering and commercial specialists for tailored space zoning and price quotes.'}
              </p>
            </div>
            <div className={s.links}>
              <a href={getUrl(locale, '/contact')} className={s.button}>
                <span>
                  {locale === 'fa'
                    ? 'درخواست استعلام قیمت و مشاوره'
                    : ar
                      ? 'اطلب الأسعار والاستشارة'
                      : 'Request Pricing & Consultation'}
                </span>
                <ArrowIcon size={18} />
              </a>
              <a href={getUrl(locale, '/products')} className={s.outline}>
                <span>{locale === 'fa' ? 'کاتالوگ محصولات' : ar ? 'عرض المنتجات' : 'View Products'}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
