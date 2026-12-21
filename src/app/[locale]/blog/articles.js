import { unstable_cache } from 'next/cache'
import { getNewsData } from '@/lib/data'
import { getCustomNewsSync } from '@/lib/staticContent'
import { featureGuides, featurePath, featurePublication } from '../news/features/content'

// The bundled feed synthesizes dates relative to Date.now(). Sort these guides
// by the fixed publication or revision dates in their source articles instead.
// The order here is the editorial selection. CMS edits take precedence.
const guides = {
  'سود-لیزرتگ-تجهیزات': {
    topic: 'business', date: '2024-05-15',
    fa: ['درآمد باشگاه لیزرتگ چقدر است؟', 'تعداد بازیکنان، قیمت بلیت و ساعات شلوغی را در محاسبه‌گر وارد کنید و درآمد ماهانه باشگاه را تخمین بزنید.'],
    en: ['How much can a laser tag arena earn?', 'Estimate monthly revenue from player capacity, ticket prices and occupancy.'],
    ar: ['كم تبلغ إيرادات صالة ليزر تاغ؟', 'قدّر الإيرادات الشهرية بناءً على عدد اللاعبين وأسعار التذاكر ونسبة الإشغال.'],
  },
  'جدیدترین-بازی-های-گروهی-شهربازی-فان-تک': {
    topic: 'games', date: '2026-07-17',
    fa: ['جدیدترین بازی‌های گروهی شهربازی در سال ۲۰۲۶', 'بسکتبال پنج‌نفره، فان‌تاچ و تیراندازی را از نظر ظرفیت و فضای مورد نیاز مقایسه کنید.'],
    en: ['New group games for arcades in 2026', 'Compare five-player basketball, FunTouch and shooting games by capacity and floor space.'],
    ar: ['أحدث الألعاب الجماعية في مدن الملاهي لعام ٢٠٢٦', 'قارن بين كرة السلة وفان تاتش والرماية من حيث عدد اللاعبين والمساحة.'],
  },
  'راهنمای-راه-اندازی-اتاق-فرار': {
    topic: 'setup', date: '2026-01-01',
    fa: ['راهنمای راه‌اندازی اتاق فرار در سال ۱۴۰۵', 'از انتخاب موقعیت و مجوزها تا طراحی معما، ساخت دکور و برآورد هزینه تجهیزات.'],
    en: ['Opening an escape room', 'Plan permits, puzzles, set construction and equipment costs.'],
    ar: ['دليل إنشاء غرفة هروب', 'من اختيار الموقع والحصول على التراخيص إلى تصميم الألغاز وحساب تكلفة التجهيز.'],
  },
  'تجهیزات-شهربازی-سرپوشیده-مدرن': {
    topic: 'buying', date: '2024-04-10',
    fa: ['راهنمای خرید تجهیزات شهربازی سرپوشیده', 'نحوه انتخاب بازی‌های گروهی، لیزرماز و تجهیزات واقعیت مجازی برای سالن‌های سرپوشیده.'],
    en: ['Buying equipment for an indoor amusement park', 'Choose between group games, laser mazes and virtual reality attractions.'],
    ar: ['شراء معدات مدن الملاهي الداخلية', 'كيفية الاختيار بين الألعاب الجماعية ومتاهات الليزر وتجارب الواقع الافتراضي.'],
  },
  'لیست-قیمت-تجهیزات-شهربازی-1405': {
    topic: 'buying', date: '2024-03-20',
    fa: ['لیست قیمت تجهیزات شهربازی در سال ۱۴۰۵', 'هزینه خرید دستگاه‌های شهربازی سرپوشیده و روباز و شرایط پرداخت اقساطی را بررسی کنید.'],
    en: ['Amusement equipment prices for 1405 (2026–27)', 'Review equipment costs for indoor and outdoor venues and compare payment options.'],
    ar: ['أسعار معدات الملاهي لعام ١٤٠٥ الشمسي', 'اطّلع على تكاليف الألعاب الداخلية والخارجية وخيارات الدفع بالتقسيط.'],
  },
  'راهنمای-خرید-تجهیزات-خانه-کودک': {
    topic: 'setup',
    fa: ['برای راه‌اندازی خانه بازی کودک چه تجهیزاتی لازم است؟', 'چطور دستگاه‌هایی مناسب سن کودکان و فضای مرکز بازی انتخاب کنیم؟'],
    en: ['What does a children’s play centre need?', 'Select play equipment for your age groups and available space.'],
    ar: ['ما المعدات اللازمة لمركز ألعاب الأطفال؟', 'اختر الألعاب حسب أعمار الأطفال والمساحة المتاحة.'],
  },
  'هزینه-راه-اندازی-شهربازی-سرپوشیده': {
    topic: 'business', date: '2026-01-30',
    fa: ['هزینه راه‌اندازی شهربازی سرپوشیده در سال ۱۴۰۵', 'چطور برای آماده‌سازی سالن، خرید دستگاه و هزینه‌های جاری بودجه تعیین کنیم؟'],
    en: ['Budgeting for an indoor amusement park', 'Estimate fit-out costs, equipment purchases and running expenses.'],
    ar: ['تكلفة إنشاء مدينة ملاهٍ داخلية', 'احسب تكلفة تجهيز الصالة وشراء المعدات ونفقات التشغيل.'],
  },
  'مقایسه-فان-تاچ-فلزی-با-نمونه-چوبی': {
    topic: 'buying', date: '2026-07-17',
    fa: ['فان‌تاچ فلزی یا چوبی؟', 'دوام بدنه، هزینه نگهداری، نورپردازی و حالت‌های بازی را در دو مدل مقایسه کنید.'],
    en: ['Metal or wooden FunTouch?', 'Compare durability, maintenance, lighting and game modes.'],
    ar: ['فان تاتش المعدني أم الخشبي؟', 'قارن المتانة والصيانة والإضاءة وأنماط اللعب في كلا الطرازين.'],
  },
  'راهنمای-خرید-بهترین-دستگاه-تیراندازی-شهربازی': {
    topic: 'buying', date: '2026-07-17',
    fa: ['راهنمای خرید دستگاه تیراندازی شهربازی', 'هنگام بررسی تفنگ پنوماتیک، تنوع هدف‌ها و سیستم ثبت امتیاز به چه نکاتی توجه کنیم؟'],
    en: ['How to choose an arcade shooting game', 'What to check in pneumatic recoil, target selection and scoring systems.'],
    ar: ['اختيار جهاز الرماية لمدينة الملاهي', 'تعرّف على خصائص الارتداد الهوائي وتنوع الأهداف ونظام تسجيل النقاط.'],
  },
  'درآمد-شهربازی-سرمایه-گذاری': {
    topic: 'business', date: '2024-03-20',
    fa: ['کدام دستگاه‌های شهربازی برای سرمایه‌گذاری مناسب‌اند؟', 'تأثیر ظرفیت هر دستگاه و تعداد دفعات بازی را بر بازگشت سرمایه بسنجید.'],
    en: ['Which attractions make sense for your investment?', 'See how player capacity and repeat play affect payback.'],
    ar: ['ما الألعاب المناسبة للاستثمار؟', 'تعرّف على أثر سعة اللعبة وتكرار اللعب في مدة استرداد رأس المال.'],
  },
  'تجهیزات-مدرن-شهربازی': {
    topic: 'games', date: '2026-04-09',
    fa: ['لیزرماز و سینما وحشت در شهربازی‌های مدرن', 'با مسیر پرتوهای لیزر و جلوه‌های تعاملی سینما وحشت آشنا شوید.'],
    en: ['Laser mazes and horror cinemas', 'Explore laser obstacle courses and interactive cinema effects.'],
    ar: ['متاهات الليزر وسينما الرعب', 'اكتشف مسارات الليزر والمؤثرات التفاعلية في سينما الرعب.'],
  },
  'بهترین-تولید-کننده-لیزرتگ-ایران': {
    topic: 'buying', date: '2024-02-10',
    fa: ['چطور تولیدکننده تجهیزات لیزرتگ را انتخاب کنیم؟', 'برای خرید مستقیم از کارخانه، کیفیت تجهیزات، قیمت و خدمات گارانتی را بررسی کنید.'],
    en: ['Selecting a laser tag manufacturer in Iran', 'Compare equipment quality, prices and warranty support before buying directly.'],
    ar: ['اختيار مصنّع معدات الليزر تاغ في إيران', 'قارن جودة المعدات والسعر والضمان قبل الشراء من المصنع.'],
  },
  'فروش-اقساطی-وسایل-شهربازی': {
    topic: 'business', date: '2024-04-10',
    fa: ['شرایط خرید اقساطی وسایل شهربازی', 'برای خرید تجهیزات با چک صیادی چه مدارکی نیاز دارید و پرداخت‌ها چگونه انجام می‌شود؟'],
    en: ['Buying amusement equipment in instalments', 'Review the documents and payment steps for purchases using Sayad cheques in Iran.'],
    ar: ['شراء معدات الملاهي بالتقسيط', 'تعرّف على الوثائق وخطوات الدفع بالشيكات المسجلة في نظام صياد في إيران.'],
  },
}

// LIMIT NULL returns every translated entry in PostgreSQL. Keep the smaller
// default limit for homepage widgets and cache only successful CMS reads.
const readArchive = unstable_cache(
  (locale) => getNewsData({ locale, limit: null }),
  ['blog-archive'],
  { revalidate: 300 },
)

export async function getArticles(locale) {
  const originals = new Map(getCustomNewsSync(locale).map(item => [item.slug, item]))
  const items = new Map(originals)
  if (process.env.DATABASE_URL) {
    try {
      for (const item of await readArchive(locale)) {
        const slug = String(item.slug || item.id)
        if (item.title && (!originals.has(slug) || item.id === originals.get(slug).id)) items.set(slug, item)
      }
    } catch (error) {
      console.warn('Using bundled articles', error.message)
    }
  }

  const order = Object.keys(guides)
  const features = featureGuides.map((guide, index) => ({
    href: featurePath(guide.slug),
    language: 'fa',
    video: null,
    title: guide.title,
    excerpt: guide.description,
    image: guide.image,
    topic: guide.topic,
    search: [guide.title, guide.description, guide.byline, guide.slug].join(' '),
    timestamp: Date.parse(featurePublication),
    views: 0,
    rank: index + 1,
  }))
  return [...features, ...Array.from(items, ([slug, item]) => {
    if (featureGuides.some((guide) => guide.slug === slug)) return null
    const base = originals.get(slug)
    const guide = base && guides[slug]
    const [title, excerpt] = guide?.[locale] || []
    const date = base ? guide?.date : item.created_at
    const language = base ? 'fa' : locale
    const image = item.image !== '/placeholder-news.webp' && /^(?:\/(?!\/)|https?:\/\/)/i.test(item.image)
      ? item.image : base?.image
    return {
      href: '/' + language + '/news/' + encodeURIComponent(slug),
      language,
      video: item.video || null,
      title: title && item.title === base.title ? title : item.title,
      excerpt: excerpt && item.excerpt === base.excerpt ? excerpt : item.excerpt,
      image: image || '/images/blog/cover.jpg',
      topic: guide?.topic || 'news',
      search: [item.title, item.excerpt, slug].join(' '),
      timestamp: Date.parse(date) || 0,
      views: base ? 0 : Number(item.views) || 0,
      rank: (item.is_featured ? 0 : order.length + 1) + (guide ? order.indexOf(slug) : 3),
    }
  })].filter(Boolean).sort((a, b) => a.rank - b.rank || b.timestamp - a.timestamp)
}
