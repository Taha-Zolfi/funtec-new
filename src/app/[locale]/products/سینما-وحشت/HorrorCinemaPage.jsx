"use client"

import { useTranslation } from 'react-i18next'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState, useMemo, lazy, Suspense, memo } from 'react'
import dynamic from 'next/dynamic'
import { Phone, X, Play, CheckCircle, Package } from 'lucide-react'
import './HorrorCinemaPage.css'
import PhoneModal from '@/app/components/PhoneModal/PhoneModal'

import { motion, AnimatePresence } from 'framer-motion'

// Helper function to highlight keywords in text
const highlightText = (text) => {
  const keywords = [
    'فان‌تک', 'FunTec',
    'پیشرفته', 'هوشمند', 'فارسی', 'advanced', 'smart', 'Persian',
    'Infrared', 'IR', 'مادون قرمز',
    'سینما وحشت', 'Horror Cinema', 'سینمای وحشت',
    'اسلحه‌های لیزری', 'laser guns', 'اسلحه لیزری',
    'وست‌های سنسوردار', 'sensor vests', 'وست سنسوردار',
    'سیستم امتیازدهی', 'scoring system', 'امتیازدهی',
    'نمایشگر هوشمند', 'smart display', 'هوشمند',
    'نرم‌افزار فارسی', 'Persian software', 'نرم‌افزار',
    'طراحی کامل', 'complete design', 'طراحی',
    'فضای بازی', 'game space', 'فضا',
    'تکنولوژی', 'technology', 'تکنولوژی',
    'اشعه', 'ray', 'اشعه',
    'فرستنده', 'transmitter', 'فرستنده',
    'سیگنال', 'signal', 'سیگنال',
    'سنسور', 'sensor', 'سنسور',
    'جلیقه', 'vest', 'جلیقه',
    'بازیکن', 'player', 'بازیکن',
    'تیمی', 'team', 'تیمی',
    'امتیاز', 'score', 'امتیاز',
    'شلیک', 'shoot', 'شلیک'
  ];
  let highlightedText = text;

  // Sort keywords by length (longest first) to avoid partial matches
  keywords.sort((a, b) => b.length - a.length);

  keywords.forEach(keyword => {
    const regex = new RegExp(`(${keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    highlightedText = highlightedText.replace(regex, '<strong class="highlight-keyword">$1</strong>');
  });

  return highlightedText;
}



const HorrorCinemaPage = ({ locale = 'fa' }) => {
  const { t } = useTranslation('home')
  const { t: tProducts } = useTranslation('products')
  const sectionRefs = useRef({})
  const [showPhoneModal, setShowPhoneModal] = useState(false)
  const [isMounted, setIsMounted] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    setIsMounted(true)
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Optimized Scroll Observer (Fixed version)
  useEffect(() => {
    if (!isMounted) return

    // Simply add visible class to all sections immediately
    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref && typeof ref.classList?.add === 'function') {
        ref.classList.add('visible')
      }
    })
  }, [isMounted])

  const content = {
    fa: {
      heroTitle: 'خرید و راه‌اندازی سینما وحشت',
      heroSubtitle: 'اوج هیجان در سینماهای چندبعدی؛ جایی که ترس را لمس می‌کنید',
      heroDescription: 'فان‌تک | تولیدکننده پیشرفته‌ترین سینماهای ۶ بعدی، ۷ بعدی و گیمینگ در ایران',
      cta: 'مشاهده کاتالوگ',
      ctaSecondary: 'دریافت مشاوره رایگان',

      aboutTitle: 'سینما وحشت چیست؟ فراتر از پرده نقره‌ای',
      aboutText: `سینما وحشت (Horror Cinema) یا سینماهای چندبعدی (Multi-Dimensional Cinema)، نسل جدیدی از سرگرمی‌های تصویری هستند که بیننده را از یک تماشاچی منفعل به یک شرکت‌کننده فعال تبدیل می‌کنند. در این سینماها، شما فقط فیلم نمی‌بینید؛ بلکه آن را با تمام وجود حس می‌کنید.

      تکنولوژی سینما وحشت فان‌تک ترکیبی از تصویر سه بعدی (3D) با کیفیت بالا، صدای دالبی فراگیر، و صندلی‌های متحرک هوشمند (Motion Seats) است که دقیقاً هماهنگ با اتفاقات فیلم حرکت می‌کنند. اما این همه ماجرا نیست! افکت‌های محیطی مانند پاشش آب، باد طوفان، رعد و برق، و حتی "تیکلر" (لرزاننده پا و پشت) باعث می‌شوند وقتی در فیلم یک موجود ترسناک به شما نزدیک می‌شود، حضور او را واقعاً احساس کنید.

      این سیستم‌ها که اغلب با نام‌های سینما ۶ بعدی، ۷ بعدی یا ۹ بعدی شناخته می‌شوند، یکی از پرسودترین جاذبه‌های شهربازی‌ها و مراکز تجاری در سراسر جهان هستند.`,

      featuresTitle: 'ویژگی‌های تکنولوژیک سینماهای فان‌تک',
      features: [
        {
          title: 'صندلی‌های فول موشن (Full Motion)',
          desc: 'استفاده از جک‌های الکتریکی یا پنوماتیک پرسرعت که قابلیت شبیه‌سازی سقوط آزاد، لرزش‌های زلزله، و حرکات نرم پرواز را با دقت میلی‌ثانیه دارند.'
        },
        {
          title: 'افکت‌های محیطی ۱۴ گانه',
          desc: 'شامل باد، باران، برف، حباب، رعد و برق (Strobe)، مه و دود، بوی خاص، و افکت‌های لمسی داخل صندلی (Leg Tickler, Back Poker) برای غافلگیری تماشاچی.'
        },
        {
          title: 'سیستم پخش تصویر حرفه‌ای',
          desc: 'استفاده از پروژکتورهای لیزری 4K یا نمایشگرهای سه بعدی اکتیو (Active Shutter) که عمق تصویر فوق‌العاده‌ای ایجاد می‌کنند و چشم را خسته نمی‌کنند.'
        },
        {
          title: 'آرشیو فیلم‌های اختصاصی',
          desc: 'دسترسی به بیش از ۱۰۰ فیلم لایسنس شده در ژانرهای وحشت، ترن هوایی، ماجراجویی و کودکانه که همگی به صورت دقیق با حرکات صندلی کدگذاری شده‌اند.'
        },
        {
          title: 'سیستم مدیریت هوشمند',
          desc: 'پنل کنترل لمسی برای اپراتور که امکان انتخاب فیلم، تنظیم شدت افکت‌ها، و مشاهده آمار فروش روزانه را به سادگی فراهم می‌کند.'
        },
        {
          title: 'طراحی کابین و دکوراسیون',
          desc: 'طراحی بدنه سینما به صورت‌های مختلف (مانند سفینه فضایی، کلبه وحشت، یا باکس مدرن) که خود به تنهایی جاذبه بصری برای جذب مشتری ایجاد می‌کند.'
        }
      ],

      companyTitle: 'چرا فان‌تک انتخاب اول سرمایه‌گذاران است؟',
      companyText: `در صنعت سینماهای چندبعدی، "هماهنگی" (Synchronization) حرف اول را می‌زند. اگر حرکت صندلی حتی نیم ثانیه با تصویر اختلاف داشته باشد، باعث سرگیجه و نارضایتی مشتری می‌شود. فان‌تک با استفاده از کنترلرهای صنعتی پیشرفته و نرم‌افزار اختصاصی، دقیق‌ترین هماهنگی (Zero Latency) را تضمین می‌کند.

      ما تولیدکننده مستقیم هستیم، نه واسطه. این یعنی شما مستقیماً با کارخانه در ارتباط هستید، قطعات یدکی همیشه در دسترس است و قیمت نهایی برای شما بسیار کمتر از نمونه‌های وارداتی تمام می‌شود. تیم فنی ما تاکنون بیش از ۵۰ پروژه موفق سینمایی را در ایران و کشورهای همسایه راه‌اندازی کرده است.`,

      whyChooseTitle: 'مزایای رقابتی محصولات ما',
      whyChoose: [
        'استفاده از موتورهای سروو (Servo Motors) ژاپنی و آلمانی برای عمر طولانی',
        'گارانتی بی قید و شرط جک‌ها و سیستم کنترل',
        'آپدیت مداوم آرشیو فیلم‌ها (افزودن فیلم‌های جدید هر ماه)',
        'نصب و راه‌اندازی سریع (کمتر از ۴۸ ساعت)',
        'مصرف برق بهینه (تک فاز برای ظرفیت‌های پایین)',
        'مشاوره رایگان برای انتخاب بهترین مکان در پاساژ یا شهربازی'
      ],

      specsTitle: 'مشخصات فنی دستگاه‌ها',
      specs: [
        { label: 'ظرفیت صندلی', value: '۴ تا ۱۲ نفره (قابل ارتقا)', icon: '💺' },
        { label: 'فضای مورد نیاز', value: 'حداقل ۱۵ متر مربع', icon: '📐' },
        { label: 'سیستم محرک', value: 'الکتریکال / پنوماتیک', icon: '⚙️' },
        { label: 'تعداد افکت', value: '۷ تا ۱۴ افکت', icon: '✨' },
        { label: 'کیفیت تصویر', value: 'Full HD / 4K 3D', icon: '👓' },
        { label: 'سیستم صوتی', value: '5.1 / 7.1 Surround', icon: '🔊' },
        { label: 'گارانتی', value: '۱۲ تا ۲۴ ماه', icon: '🛡️' },
        { label: 'مدت زمان فیلم', value: '۵ تا ۱۰ دقیقه', icon: '⏱️' }
      ],

      usageTitle: 'مکان‌های ایده‌آل برای نصب',
      usage: [
        'ورودی مجتمع‌های تجاری و مال‌ها (پاخور عالی)',
        'شهربازی‌های سرپوشیده و سالنی',
        'پارک‌های ساحلی و مناطق توریستی',
        'سینماهای سنتی (به عنوان سالن جانبی)',
        'مراکز تفریحی هتل‌ها',
        'کمپ‌های کویری و تفریحی',
        'غرفه‌های موقت در نمایشگاه‌ها'
      ],

      benefitsTitle: 'چرا سینما وحشت یک ماشین پولسازی است؟',
      benefits: [
        'گردش مالی بسیار سریع (هر سانس فقط ۵ تا ۱۰ دقیقه است)',
        'اشغال فضای بسیار کم (اجاره مغازه کوچک)',
        'جذابیت برای تمام سنین (از کودکان ۵ ساله تا بزرگسالان)',
        'هزینه پرسنلی پایین (فقط یک اپراتور نیاز دارد)',
        'هزینه نگهداری پایین (استهلاک کم سیستم‌های الکتریکی)',
        'فروش بلیط با قیمت مناسب و حجم بالا',
        'امکان جابجایی آسان دستگاه در صورت تغییر مکان'
      ],

      faqTitle: 'سوالات متداول خریداران',
      faqs: [
        {
          q: 'تفاوت سینما ۶ بعدی، ۷ بعدی و ۹ بعدی در چیست؟',
          a: 'از نظر فنی تفاوت زیادی ندارند و بیشتر جنبه تبلیغاتی دارد. اساس همه آنها تصویر سه بعدی + صندلی متحرک + افکت‌های محیطی است. هرچه تعداد افکت‌ها بیشتر باشد، عدد بعدی بالاتر می‌رود!'
        },
        {
          q: 'آیا می‌توان فیلم‌های معمولی سینمایی را پخش کرد؟',
          a: 'بله، اما حرکات صندلی و افکت‌ها را نخواهید داشت. برای تجربه کامل، باید از فیلم‌های مخصوص (Ride Films) که کدگذاری شده‌اند استفاده کنید.'
        },
        {
          q: 'عمر مفید دستگاه چقدر است؟',
          a: 'با سرویس دوره‌ای منظم، سیستم‌های ما برای کارکرد مداوم تا ۱۰ سال طراحی شده‌اند. قطعات مصرفی اصلی معمولاً لامپ پروژکتور و جک‌ها هستند که به راحتی قابل تعویض‌اند.'
        },
        {
          q: 'آیا نیاز به عینک مخصوص است؟',
          a: 'بله، برای دیدن تصاویر سه بعدی نیاز به عینک‌های مخصوص (Polarized یا Active) است که تعداد کافی همراه دستگاه به شما داده می‌شود.'
        },
        {
          q: 'درآمد ماهیانه این دستگاه چقدر است؟',
          a: 'بسته به موقعیت مکانی و قیمت بلیط، درآمد می‌تواند بسیار متغیر باشد. اما به طور میانگین در مراکز شلوغ، بازگشت سرمایه اولیه بین ۴ تا ۸ ماه اتفاق می‌افتد.'
        },
        {
          q: 'آیا نصب دستگاه نیاز به زیرسازی خاصی دارد؟',
          a: 'خیر، دستگاه‌های ما به صورت پرتابل طراحی شده‌اند و روی یک شاسی فلزی سوار هستند. تنها نیاز به یک سطح صاف و برق تک فاز (یا سه فاز برای مدل‌های بزرگ) دارید.'
        }
      ],

      ctaTitle: 'می‌خواهید هیجان را به کسب و کارتان تزریق کنید؟',
      ctaDesc: 'برای دریافت کاتالوگ فیلم‌ها، لیست قیمت تجهیزات و مشاوره رایگان راه‌اندازی، با کارشناسان فان‌تک تماس بگیرید.',
      contactUs: 'تماس با واحد فروش',
      getPrice: 'استعلام قیمت آنلاین'
    },
    en: {
      heroTitle: 'Professional Horror Cinema',
      heroSubtitle: 'Buy and Setup Horror Cinema System with Customized Equipment and Technology',
      heroDescription: 'FunTec | Scary and Thrilling Cinema Experience for Everyone',
      cta: 'View Catalog',
      ctaSecondary: 'Free Consultation',

      aboutTitle: 'What is Horror Cinema?',
      aboutText: `Horror cinema or horror movie theater is a unique cinema experience that combines horror movies with advanced cinema equipment, vibrating seats, a custom surround audio system, special lighting and effects.

In this cinema, viewers not only watch the film but also feel its physical experience. Vibrating seats synchronized perfectly with film scenes create an immersive feeling of fear and excitement, providing an unforgettable experience.

FunTec horror cinema using modern global technology is an ideal solution for entertainment centers, amusement parks and modern theme parks.`,

      featuresTitle: 'Outstanding Features of Horror Cinema',
      features: [
        {
          title: 'Smart Vibrating Seats',
          desc: 'Advanced seats with vibrating motors that move in harmony with the film and create a real physical experience.'
        },
        {
          title: 'Custom Surround Audio',
          desc: 'Multi-channel audio system engineered to sync with effects and deliver an enveloping soundscape.'
        },
        {
          title: 'Dynamic LED Lighting',
          desc: 'Smart lighting system that synchronizes with film scenario and creates scary colors and ambient atmosphere.'
        },
        {
          title: '4K or 8K Projector',
          desc: 'Use of high-quality projectors for displaying horror movies with perfect image quality.'
        },
        {
          title: 'Advanced Special Effects',
          desc: 'Use of special effects such as fog, smoke, moisture and even feeling simulation to create a complete experience.'
        },
        {
          title: 'Smart Control System',
          desc: 'Central smart control that coordinates all cinema elements and allows controlling the entire experience.'
        }
      ],

      companyTitle: 'Fun Tech Company — Horror Cinema Manufacturer',
      companyText: `Fun Tech with ten years of experience in the entertainment and cinema equipment industry, is one of the leading brands in designing and manufacturing professional horror cinemas in Iran.

Expertise: Complete design and construction of horror cinema systems, selection of quality equipment, proper installation and setup, and creating scary atmosphere.

Quality and Innovation: Use of reputable global brands for projectors, audio systems and vibrating seats, along with special effects.

Complete Support: Providing installation, training, maintenance and 24/7 technical support services to ensure flawless operation.

Unmatched Cinema Experience: Fun Tech with its experience creates horror cinemas that create a new and memorable experience for visitors each time.`,

      whyChooseTitle: 'Why Fun Tech Horror Cinema?',
      whyChoose: [
        'Scary and thrilling cinema experience for all ages',
        'Renowned global equipment and high quality',
        'Space design according to your needs',
        'Dedicated content package synchronized with effects',
        'Safe and controlled system',
        'Complete support and after-sales service'
      ],

      specsTitle: 'Horror Cinema System Technical Specifications',
      specs: [
        { label: 'Seating Capacity', value: '20-50 people', icon: '🎬' },
        { label: 'Required Area', value: '100-200 m²', icon: '📐' },
        { label: 'Audio System', value: 'Custom Surround', icon: '🔊' },
        { label: 'Projector', value: '4K/8K', icon: '📺' },
        { label: 'Vibrating Seats', value: 'Smart', icon: '💺' },
        { label: 'Lighting', value: 'Dynamic LED', icon: '💡' },
        { label: 'Warranty', value: '1 year', icon: '🛡️' },
        { label: 'Installation', value: 'Free', icon: '🔧' }
      ],

      usageTitle: 'Horror Cinema System Applications',
      usage: [
        'Entertainment centers and game halls',
        'Amusement parks and theme parks',
        'Hotels and resorts',
        'Shopping malls and complexes',
        'Film festivals and special events',
        'Schools and universities (recreational activities)',
        'Family entertainment centers',
        'Cultural event gathering centers'
      ],

      benefitsTitle: 'Benefits of Launching Horror Cinema',
      benefits: [
        'Profitable investment with ROI less than 2 years',
        'Attract customers interested in scary and thrilling experiences',
        'Ability to hold private screenings and special events',
        'Low staff requirement',
        'Balanced running costs',
        'Year-round activity',
        'No special permits required',
        'Combination with other entertainment services'
      ],

      faqTitle: 'Frequently Asked Questions',
      faqs: [
        {
          q: 'What space is needed for horror cinema setup?',
          a: 'For a regular horror cinema minimum 100-120 square meters and for a larger system 150-200 square meters is needed. Ceiling height should be at least 3.5 meters.'
        },
        {
          q: 'What is the cost of setting up horror cinema?',
          a: 'Cost varies based on number of seats, equipment quality, space design and special effects. Contact us for exact price and free consultation.'
        },
        {
          q: 'What content can be played?',
          a: 'The system ships with FunTec’s proprietary horror cinema content that is pre-synced with effects and seats. Adding new films requires coordination with our production team.'
        },
        {
          q: 'Is the system safe?',
          a: 'Yes, the system is completely safe and controlled. All equipment meets international standards and visitor safety is a priority.'
        },
        {
          q: 'How long does setup take?',
          a: 'After equipment delivery, maximum 15-20 working days needed for installation, space design, testing and complete system setup.'
        },
        {
          q: 'Is training provided for operating the system?',
          a: 'Yes, complete training to staff including equipment operation, movie playback, seat control, lighting and maintenance is provided.'
        }
      ],

      ctaTitle: 'Ready to Launch Your Horror Cinema?',
      ctaDesc: 'Contact our experts for free consultation, visit completed projects and exact cost calculation',
      contactUs: 'Contact Us',
      getPrice: 'Get Price'
    },
    ar: {
      heroTitle: 'سينما الرعب الاحترافية',
      heroSubtitle: 'شراء وإعداد نظام سينما الرعب مع معدات مخصصة وتقنيات حديثة',
      heroDescription: 'فانتك | تجربة سينما مخيفة ومثيرة للجميع',
      cta: 'عرض الكتالوج',
      ctaSecondary: 'احصل على استشارة مجانية',

      aboutTitle: 'ما هي سينما الرعب؟',
      aboutText: `سينما الرعب أو دار السينما المخيفة هي تجربة سينمائية فريدة تجمع بين أفلام الرعب والمعدات السينمائية المتقدمة والمقاعد المهتزة ونظام صوتي محيطي مخصص والإضاءة الخاصة والمؤثرات.

في هذه السينما، لا يشاهد المشاهدون الفيلم فحسب، بل يشعرون بتجربته الجسدية. المقاعد المهتزة المتزامنة تماماً مع مشاهد الفيلم تخلق شعوراً غامراً بالخوف والإثارة، مما يوفر تجربة لا تُنسى.

سينما الرعب من فانتك باستخدام تكنولوجيا عالمية حديثة هي الحل المثالي لمراكز الترفيه والملاهي والحدائق الترفيهية الحديثة.`,

      featuresTitle: 'الميزات البارزة لسينما الرعب',
      features: [
        {
          title: 'مقاعد مهتزة ذكية',
          desc: 'مقاعد متقدمة بمحركات اهتزاز تتحرك بتناغم مع الفيلم وتخلق تجربة جسدية حقيقية.'
        },
        {
          title: 'نظام صوتي محيطي مخصص',
          desc: 'نظام صوتي متعدد القنوات مصمم ليتزامن مع المؤثرات ويوفر محيطاً صوتياً غامرًا.'
        },
        {
          title: 'إضاءة LED ديناميكية',
          desc: 'نظام إضاءة ذكي يتزامن مع سيناريو الفيلم ويخلق ألواناً مخيفة وأجواء محيطة.'
        },
        {
          title: 'جهاز عرض 4K أو 8K',
          desc: 'استخدام أجهزة عرض عالية الجودة لعرض أفلام الرعب بجودة صورة مثالية.'
        },
        {
          title: 'مؤثرات خاصة متقدمة',
          desc: 'استخدام تأثيرات خاصة مثل الضباب والدخان والرطوبة وحتى محاكاة المشاعر لخلق تجربة كاملة.'
        },
        {
          title: 'نظام تحكم ذكي',
          desc: 'تحكم مركزي ذكي ينسق جميع عناصر السينما ويسمح بالتحكم في التجربة الكاملة.'
        }
      ],

      companyTitle: 'شركة فان تك — مصنع سينما الرعب',
      companyText: `فان تك مع عشر سنوات من الخبرة في صناعة الترفيه ومعدات السينما، هي واحدة من الشركات الرائدة في تصميم وتصنيع سينما الرعب الاحترافية في إيران.

التخصص: التصميم والبناء الكامل لأنظمة سينما الرعب واختيار المعدات الجودة والتثبيت والإعداد الصحيح وخلق جو مخيف.

الجودة والابتكار: استخدام العلامات التجارية العالمية ذات السمعة الطيبة لأجهزة العرض والأنظمة الصوتية والمقاعد المهتزة، جنباً إلى جنب مع التأثيرات الخاصة.

الدعم الكامل: تقديم خدمات التثبيت والتدريب والصيانة والدعم الفني على مدار الساعة لضمان التشغيل بدون أخطاء.

تجربة سينمائية لا مثيل لها: فان تك بخبرتها تنشئ سينما رعب تخلق تجربة جديدة وذاكرة دائمة للزوار في كل مرة.`,

      whyChooseTitle: 'لماذا سينما الرعب من فان تك؟',
      whyChoose: [
        'تجربة سينما مخيفة ومثيرة لجميع الأعمار',
        'معدات عالمية معروفة وجودة عالية',
        'تصميم المساحة وفقاً لاحتياجاتك',
        'حزمة محتوى حصرية متزامنة مع المؤثرات',
        'نظام آمن وموثوق',
        'دعم وخدمة ما بعد البيع كاملة'
      ],

      specsTitle: 'المواصفات الفنية لنظام سينما الرعب',
      specs: [
        { label: 'السعة المقاعد', value: '20-50 شخص', icon: '🎬' },
        { label: 'المساحة المطلوبة', value: '100-200 م²', icon: '📐' },
        { label: 'نظام الصوت', value: 'محيطي مخصص', icon: '🔊' },
        { label: 'جهاز العرض', value: '4K/8K', icon: '📺' },
        { label: 'المقاعد المهتزة', value: 'ذكية', icon: '💺' },
        { label: 'الإضاءة', value: 'LED ديناميكية', icon: '💡' },
        { label: 'الضمان', value: 'سنة واحدة', icon: '🛡️' },
        { label: 'التثبيت', value: 'مجاني', icon: '🔧' }
      ],

      usageTitle: 'تطبيقات نظام سينما الرعب',
      usage: [
        'مراكز الترفيه وقاعات الألعاب',
        'الحدائق الترفيهية والملاهي',
        'الفنادق والمنتجعات',
        'المجمعات التجارية والمراكز التجارية',
        'مهرجانات الأفلام والفعاليات الخاصة',
        'المدارس والجامعات (الأنشطة الترفيهية)',
        'مراكز الترفيه العائلية',
        'مراكز تجمع الفعاليات الثقافية'
      ],

      benefitsTitle: 'فوائد إطلاق سينما الرعب',
      benefits: [
        'استثمار مربح مع عائد على الاستثمار أقل من سنتين',
        'جذب العملاء المهتمين بتجارب مخيفة ومثيرة',
        'القدرة على عقد عروض خاصة وفعاليات خاصة',
        'متطلبات موظفين منخفضة',
        'تكاليف تشغيل متوازنة',
        'نشاط على مدار السنة',
        'لا حاجة لتصاريح خاصة',
        'الجمع مع خدمات ترفيهية أخرى'
      ],

      faqTitle: 'الأسئلة الشائعة',
      faqs: [
        {
          q: 'ما المساحة المطلوبة لإعداد سينما الرعب؟',
          a: 'لسينما الرعب العادية يلزم حد أدنى 100-120 متر مربع ولنظام أكبر 150-200 متر مربع. يجب أن يكون ارتفاع السقف 3.5 متر على الأقل.'
        },
        {
          q: 'ما تكلفة إعداد سينما الرعب؟',
          a: 'تختلف التكلفة بناءً على عدد المقاعد وجودة المعدات وتصميم المساحة والمؤثرات الخاصة. اتصل بنا للحصول على السعر الدقيق والاستشارة المجانية.'
        },
        {
          q: 'ما المحتوى الذي يمكن عرضه؟',
          a: 'يتم تسليم النظام مع حزمة المحتوى الحصرية لسينما الرعب من فانتك والمتزامنة مسبقاً مع المؤثرات والمقاعد. إضافة أفلام جديدة تتطلب التنسيق مع فريق الإنتاج لدينا.'
        },
        {
          q: 'هل النظام آمن؟',
          a: 'نعم، النظام آمن تماماً وموثوق. جميع المعدات تفي بالمعايير الدولية وسلامة الزوار هي الأولوية.'
        },
        {
          q: 'كم من الوقت يستغرق الإعداد؟',
          a: 'بعد تسليم المعدات، يستغرق الحد الأقصى 15-20 يوم عمل للتثبيت والتصميم والاختبار وإعداد النظام الكامل.'
        },
        {
          q: 'هل يتم تقديم التدريب على تشغيل النظام؟',
          a: 'نعم، يتم تقديم تدريب شامل للموظفين يشمل تشغيل المعدات وتشغيل الأفلام والتحكم في المقاعد والإضاءة والصيانة.'
        }
      ],

      ctaTitle: 'هل أنت مستعد لإطلاق سينما الرعب الخاصة بك؟',
      ctaDesc: 'اتصل بخبرائنا للحصول على استشارة مجانية وزيارة المشاريع المكتملة وحساب التكلفة الدقيقة',
      contactUs: 'اتصل بنا',
      getPrice: 'احصل على السعر'
    }
  }

  const texts = content[locale] || content.fa

  return (
    <>
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            "name": texts.heroTitle,
            "description": texts.aboutText,
            "image": ["/horrorcinema.webp"],
            "brand": {
              "@type": "Brand",
              "name": "فان‌تک | FunTec"
            },
            "offers": {
              "@type": "Offer",
              "availability": "https://schema.org/InStock",
              "priceCurrency": "IRR"
            },

          })
        }}
      />

      <div className="horror-cinema-page">
        {/* Hero Section */}
        <section className="hc-hero" ref={el => sectionRefs.current.hero = el}>
          <div className="hc-hero-background">
            <div className="hc-hero-fallback">
              <Image
                src="/horrorcinema.webp"
                alt={locale === 'fa' ? 'خرید و راه‌اندازی سینما وحشت حرفه‌ای با صندلی ارتعاشی، سیستم صوتی فراگیر سفارشی و پروژکتور 4K/8K | فان‌تک' : locale === 'en' ? 'Professional Horror Cinema Purchase and Setup with Vibrating Seats, Custom Surround Audio and 4K/8K Projector | FunTec' : 'شراء وإعداد سينما الرعب الاحترافية مع مقاعد مهتزة ونظام صوتي محيطي مخصص وجهاز عرض 4K/8K | فانتك'}
                fill
                priority
                className="hc-hero-image"
                sizes="100vw"
              />
            </div>
            <div className="hc-hero-overlay" />
          </div>
          <div className="hc-hero-content">
            <div className="hc-hero-badge">PROFESSIONAL HORROR CINEMA SYSTEM</div>
            <h2 className="hc-hero-title">{texts.heroTitle}</h2>
            <p className="hc-hero-subtitle">{texts.heroSubtitle}</p>
            <p className="hc-hero-description">{texts.heroDescription}</p>
            <div className="hc-hero-actions">
              <Link href={`${locale==='fa'?'':'/'+locale}/catalogue`} className="hc-btn-primary">
                {texts.cta}
              </Link>
              <button
                onClick={() => setShowPhoneModal(true)}
                className="hc-btn-secondary"
              >
                {texts.ctaSecondary}
              </button>
            </div>

          </div>
        </section>

        {/* About Section */}
        <section className="hc-about" ref={el => sectionRefs.current.about = el}>
          <div className="container">
            <div className="hc-about-grid">
              <div className="hc-about-content">
                <h2 className="hc-section-title">{texts.aboutTitle}</h2>
                <div className="hc-about-text" dangerouslySetInnerHTML={{ __html: highlightText(texts.aboutText) }} />
              </div>
              <div className="hc-about-image">
                <Image
                  src="/horrorcinema.webp"
                  alt={locale === 'fa' ? 'سینما وحشت با افکت‌های خاص پیشرفته، نورپردازی LED پویا و سیستم کنترل هوشمند | فان‌تک' : locale === 'en' ? 'Horror Cinema with Advanced Special Effects, Dynamic LED Lighting and Smart Control System | FunTec' : 'سينما الرعب مع مؤثرات خاصة متقدمة وإضاءة LED ديناميكية ونظام تحكم ذكي | فانتك'}
                  width={600}
                  height={400}
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 600px"
                  className="hc-about-img"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="hc-features" ref={el => sectionRefs.current.features = el}>
          <div className="container">
            <h2 className="hc-section-title center">{texts.featuresTitle}</h2>
            <div className="hc-features-grid">
              {texts.features.map((item, index) => (
                <div key={index} className="hc-feature-card" style={{ '--delay': `${index * 0.1}s` }}>
                  <div className="hc-feature-number">{index + 1}</div>
                  <h3 className="hc-feature-title">{item.title}</h3>
                  <p className="hc-feature-desc">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Company Section */}
        <section className="hc-company" ref={el => sectionRefs.current.company = el}>
          <div className="container">
            <h2 className="hc-section-title center">{texts.companyTitle}</h2>
            <div className="hc-company-content">
              <div className="hc-company-text">{texts.companyText}</div>
            </div>
          </div>
        </section>

        {/* Why Choose Section */}
        <section className="hc-why-choose" ref={el => sectionRefs.current.why = el}>
          <div className="container">
            <h2 className="hc-section-title center">{texts.whyChooseTitle}</h2>
            <div className="hc-why-choose-grid">
              {texts.whyChoose.map((item, index) => (
                <div key={index} className="hc-why-item">
                  <div className="hc-why-icon">✓</div>
                  <p className="hc-why-text">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Specifications Section */}
        <section className="hc-specs" ref={el => sectionRefs.current.specs = el}>
          <div className="container">
            <h2 className="hc-section-title center">{texts.specsTitle}</h2>
            <div className="hc-specs-grid">
              {texts.specs.map((spec, index) => (
                <div key={index} className="hc-spec-card">
                  <div className="hc-spec-icon">{spec.icon}</div>
                  <div className="hc-spec-title">{spec.label}</div>
                  <div className="hc-spec-value">{spec.value}</div>
                </div>
              ))}
            </div>
          </div>
        </section>


        {/* Usage Section */}
        <section className="hc-usage" ref={el => sectionRefs.current.usage = el}>
          <div className="container">
            <h2 className="hc-section-title center">{texts.usageTitle}</h2>
            <div className="hc-usage-grid">
              {texts.usage.map((item, index) => (
                <div key={index} className="hc-usage-item">
                  <div className="hc-usage-icon">📍</div>
                  <span className="hc-usage-text">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="hc-benefits" ref={el => sectionRefs.current.benefits = el}>
          <div className="container">
            <h2 className="hc-section-title center">{texts.benefitsTitle}</h2>
            <div className="hc-benefits-grid">
              {texts.benefits.map((benefit, index) => (
                <div key={index} className="hc-benefit-item">
                  <div className="hc-benefit-icon">✓</div>
                  <p className="hc-benefit-text">{benefit}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="hc-faq" ref={el => sectionRefs.current.faq = el}>
          <div className="container">
            <h2 className="hc-section-title center">{texts.faqTitle}</h2>
            <div className="hc-faq-grid">
              {texts.faqs.map((faq, index) => (
                <div key={index} className="hc-faq-item">
                  <h3 className="hc-faq-question">{faq.q}</h3>
                  <p className="hc-faq-answer">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA - Product Style */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative rounded-[2rem] overflow-hidden text-white"
            >
              <div className="absolute inset-0">
                <Image
                  src="/horrorcinema.webp"
                  alt="مشاوره رایگان خرید و راه‌اندازی سینما وحشت و سینما چندبعدی - فان‌تک"
                  fill
                  className="object-cover opacity-30"
                  sizes="100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-purple-900/95 via-red-900/90 to-black" />
              </div>

              <div className="relative p-10 sm:p-16 text-center">
                <div className="w-20 h-20 mx-auto mb-6 rounded-3xl bg-white/20 backdrop-blur flex items-center justify-center">
                  <Play className="w-10 h-10 text-white fill-current" />
                </div>

                <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4">
                  {texts.ctaTitle}
                </h2>

                <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
                  {texts.ctaDesc}
                </p>

                <div className="flex flex-wrap justify-center gap-3 mb-6">
                  {['مشاوره رایگان', 'بازدید از پروژه‌ها', 'محاسبه هزینه دقیق', 'تکنولوژی ۲۰۲۶'].map((text, i) => (
                    <div key={i} className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-sm">
                      <CheckCircle className="w-4 h-4 text-red-400" />
                      <span>{text}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button
                    onClick={() => setShowPhoneModal(true)}
                    className="inline-flex items-center justify-center gap-3 px-8 py-5 bg-white text-red-700 rounded-2xl font-black text-xl shadow-2xl hover:bg-amber-50 transition"
                  >
                    <Phone className="w-6 h-6" />
                    {texts.contactUs}
                  </button>
                  <Link
                    href={`${locale==='fa'?'':'/'+locale}/catalogue`}
                    className="inline-flex items-center justify-center gap-3 px-8 py-5 bg-red-600 hover:bg-red-500 rounded-2xl font-bold text-xl transition text-white"
                  >
                    <Package className="w-6 h-6" />
                    {texts.cta}
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </div>

      {/* Phone Modal */}
      {isMounted && showPhoneModal && (
        <AnimatePresence>
          <PhoneModal
            onClose={() => setShowPhoneModal(false)}
            locale={locale}
            themeColor="#e50914"
          />
        </AnimatePresence>
      )}
    </>
  )
}

export default HorrorCinemaPage

