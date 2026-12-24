export function specifications(locale, mainProducts) {
  const ar = locale === 'ar'
  return [
    {
      slug: 'لیزر-تگ',
      ...mainProducts.laserTag,
      category:
        locale === 'fa'
          ? 'تجهیزات شهربازی سرپوشیده'
          : ar
            ? 'معدات الملاهي الداخلية'
            : 'Indoor Amusement Equipment',
      image: '/laser-tag-profit-hero.webp',
      model: 'lasertag-vest',
      specs:
        locale === 'fa'
          ? [
              'جلیقه بی‌سیم فرکانس اختصاصی',
              '۱۶ سناریوی بازی هوشمند',
              'گارانتی ۲۴ ماهه قطعات',
              'بازگشت سرمایه < ۶ ماه',
            ]
          : ar
            ? ['سترات ذكية لاسلكية', '١٦ سيناريو للعب', 'ضمان لمدة ٢٤ شهراً', 'استرداد تقديري خلال ٦ أشهر']
            : ['Wireless Smart Vests', '16 Game Scenarios', '24-Month Hardware Warranty', 'Fast ROI < 6 Months'],
      badge: locale === 'fa' ? 'پرفروش‌ترین محصول' : ar ? 'الأكثر مبيعاً' : 'Best Seller',
    },
    {
      slug: 'لیزر-ماز',
      ...mainProducts.laserMaze,
      category:
        locale === 'fa' ? 'بازی‌های حرکتی و مهارتی' : ar ? 'ألعاب الحركة والمهارة' : 'Agility & Skill Maze',
      image: '/laser-maze-detail.webp',
      model: 'lasermaze-cube',
      specs:
        locale === 'fa'
          ? [
              'پرتوهای لیزر ۵۳۲nm سبز صنعتی',
              'سنسورهای فوتودیود حساس',
              'اتصال به مه‌ساز و صوت DMX',
              'رتبه‌بندی آنلاین رکوردها',
            ]
          : ar
            ? [
                'أشعة خضراء بطول ٥٣٢ نانومتر',
                'مستشعرات ضوئية سريعة',
                'مؤثرات ضباب وصوت متزامنة',
                'ترتيب النتائج مباشرة',
              ]
            : [
                '532nm Green Industrial Lasers',
                'High-speed Photodiodes',
                'DMX Fog & Sound Sync',
                'Live Leaderboard Screen',
              ],
      badge: locale === 'fa' ? 'محبوب مراکز خرید' : ar ? 'المفضلة في المراكز التجارية' : 'Mall Favorite',
    },
    {
      slug: 'حریم-وحشت',
      ...mainProducts.horrorZone,
      category:
        locale === 'fa'
          ? 'تفریحات ماجراجویانه هیجانی'
          : ar
            ? 'تجارب الرعب والمغامرة'
            : 'Horror Walkthrough & Escape',
      image: '/horror-tunnel-entrance.webp',
      model: 'horror-mask',
      specs:
        locale === 'fa'
          ? [
              'اکچوآتورهای پنوماتیک حرکتی',
              'نورپردازی تعاملی هوشمند',
              'سناریو و دکوراسیون سفارشی',
              'دوربین و ایمنی سراسری',
            ]
          : ar
            ? ['مؤثرات حركية هوائية', 'إضاءة تفاعلية ذكية', 'ديكور وسيناريو مخصصان', 'نظام سلامة ومراقبة']
            : [
                'Pneumatic Scare Actuators',
                'Smart Interactive Lighting',
                'Custom Thematic Decor',
                'Full CCTV & Safety System',
              ],
      badge: locale === 'fa' ? 'بیشترین نرخ سودآوری' : ar ? 'أعلى عائد' : 'Highest Profit Rate',
    },
    {
      slug: 'سینما-وحشت',
      ...mainProducts.horrorCinema,
      category: locale === 'fa' ? 'سینماهای چندبعدی و VR' : ar ? 'سينما متعددة الأبعاد' : 'Multi-D Motion Cinema',
      image: '/horrorcinema.webp',
      model: 'cinema',
      specs:
        locale === 'fa'
          ? [
              'پلتفرم حرکتی هیدرولیک/پنوماتیک',
              'جلوه‌های محیطی (آب، باد، طوفان)',
              'سیستم صوتی فراگیر دالبی',
              'آرشیو ۳۰+ فیلم اختصاصی',
            ]
          : ar
            ? [
                'منصة حركة هيدروليكية أو هوائية',
                'مؤثرات الرياح والماء',
                'صوت دولبي محيطي',
                'أكثر من ٣٠ فيلماً حصرياً',
              ]
            : [
                'Hydraulic/Pneumatic Motion Base',
                'Environmental FX (Wind, Spray)',
                'Dolby Surround Sound',
                '30+ Exclusive Movie Pack',
              ],
      badge: locale === 'fa' ? 'تکنولوژی پیشرفته' : ar ? 'تقنية متقدمة' : 'Advanced Tech',
    },
  ]

  // Schema.org Product markup for SEO
}

export function videoCopy(locale) {
  if (locale === 'ar')
    return {
      badge: 'تقنيات فان تك الحصرية',
      title: 'تجربة ليزر تاغ الاحترافية',
      lead: 'تتيح السترات اللاسلكية المقاومة للصدمات ونظام احتساب النقاط الفوري منافسات جماعية في صالات الألعاب والمراكز الترفيهية.',
      specs: [
        'اتصال لاسلكي بتردد مخصص',
        'مستشعرات ضوئية سريعة مع اهتزاز ومؤثرات صوتية',
        'ما يصل إلى ٤٨ لاعباً في عدة فرق في الوقت نفسه',
      ],
      primary: 'المواصفات والأسعار',
      secondary: 'احجز تجربة واستشارة',
      panelKicker: 'أداء الحلبة',
      stats: [
        { value: '16+', label: 'سيناريو للعب', bars: 5 },
        { value: '1200m²', label: 'نطاق التغطية', bars: 4 },
        { value: '99.9%', label: 'استمرارية التشغيل', bars: 5 },
        { value: '٢٤ شهراً', label: 'ضمان المصنع', bars: 4 },
      ],
      calloutTitle: 'زيارة المصنع أو موقع المشروع',
      calloutSub: 'نسّق مع مهندسينا لتجربة المعدات ومراجعة مخطط الصالة',
    }
  return locale === 'fa'
    ? {
        badge: 'فناوری انحصاری فان‌تک',
        title: 'هیجان بی‌پایان با تجهیزات لیزرتگ حرفه‌ای',
        lead: 'تجربهٔ بازی اکشن و واقع‌گرایانه با جلیقه‌های ضدضربهٔ بی‌سیم، تفنگ‌های لیزری کالیبره‌شده و هستهٔ مرکزی ثبت لحظه‌ای امتیاز. انتخابی سودآور و پرمخاطب برای شهربازی‌های مدرن و مراکز تفریحی سراسر ایران.',
        specs: [
          'ارتباط بی‌سیم امن و بدون لگ روی فرکانس اختصاصی',
          'سنسورهای فوتودیود میلی‌ثانیه‌ای با بازخورد صوت و ویبره',
          'پشتیبانی همزمان تا ۴۸ بازیکن در چند تیم مجزا',
        ],
        primary: 'مشخصات فنی و قیمت لیزرتگ',
        secondary: 'درخواست دمو حضوری و مشاوره',
        panelKicker: 'تله‌متری آرنا',
        stats: [
          { value: '۱۶+', label: 'سناریوی بازی هوشمند', bars: 5 },
          { value: '۱۲۰۰m²', label: 'پوشش رادیویی یکپارچه', bars: 4 },
          { value: '۹۹.۹٪', label: 'پایداری بدون قطعی', bars: 5 },
          { value: '۲۴ ماه', label: 'گارانتی رسمی کارخانه', bars: 4 },
        ],
        calloutTitle: 'تست و بازدید حضوری در کارخانه یا پروژه',
        calloutSub: 'هماهنگی فوری با کارشناسان فنی برای تست تجهیزات و بررسی نقشهٔ پلان',
      }
    : {
        badge: 'FunTec Exclusive Tech',
        title: 'Limitless Action with Pro Laser Tag Systems',
        lead: 'Immersive tactical gameplay with wireless smart vests, calibrated laser phasers and a real-time synchronized scoring core — a high-traffic, high-margin attraction for modern arcades and entertainment centers.',
        specs: [
          'Dedicated-frequency wireless link with zero latency',
          'Millisecond photodiode sensors with haptic & audio feedback',
          'Simultaneous support for up to 48 players across multiple teams',
        ],
        primary: 'Specs & Pricing',
        secondary: 'Request Demo & Consult',
        panelKicker: 'Arena Telemetry',
        stats: [
          { value: '16+', label: 'Smart game scenarios', bars: 5 },
          { value: '1200m²', label: 'Unified radio range', bars: 4 },
          { value: '99.9%', label: 'System uptime', bars: 5 },
          { value: '24mo', label: 'Factory warranty', bars: 4 },
        ],
        calloutTitle: 'Live on-site demo',
        calloutSub: 'Schedule a live hardware test and floor-plan review with our engineers',
      }
}
