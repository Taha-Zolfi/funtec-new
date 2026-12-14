// src/lib/staticContent.js
//
// Pure data + helpers (no DB / Node-only imports allowed).
// This module is safe to import from both client and server code.
//
// Database overrides are merged in by `applyHardcodedOverrides` in
// `src/lib/pageContent.js` (server-only). Admin pages fetch overrides via
// the `/api/page-content` and `/api/admin/page-content` routes.

function applyNewsOverride(item, override) {
    if (!override) return item;
    const merged = { ...item };
    if (override.image !== undefined) merged.image = override.image;
    if (override.video !== undefined) merged.video = override.video;
    if (override.is_featured !== undefined) merged.is_featured = override.is_featured;
    if (override.views !== undefined) merged.views = override.views;
    if (override.title !== undefined) merged.title = override.title;
    if (override.excerpt !== undefined) merged.excerpt = override.excerpt;
    return merged;
}

function applyNewsItemOverride(item, override) {
    if (!override) return item;
    const merged = { ...item };
    if (override.image !== undefined) merged.image = override.image;
    if (override.video !== undefined) merged.video = override.video;
    if (override.is_featured !== undefined) merged.is_featured = !!override.is_featured;
    if (override.views !== undefined) merged.views = override.views;
    if (override.translations) {
        merged.translations = { ...(item.translations || {}) };
        for (const [loc, trans] of Object.entries(override.translations)) {
            merged.translations[loc] = {
                ...(merged.translations[loc] || {}),
                ...trans,
            };
        }
    }
    return merged;
}

const BASE_NEWS = [
    {
        id: 901,
        slug: 'راهنمای-راه-اندازی-اتاق-فرار',
        is_featured: 1,
        views: 1850,
        created_at: new Date(Date.now() - 86400000).toISOString(),
        image: '/escaperoom_lobby.webp',
        title: locale => locale === 'fa' ? 'راهنمای جامع راه‌اندازی اتاق فرار: هزینه، درآمد و تجهیزات ۱۴۰۵' : 'Escape Room Setup Guide',
        excerpt: locale => locale === 'fa' ? 'بررسی دقیق بازگشت سرمایه، مراحل اخذ مجوز، طراحی سناریو و خرید تجهیزات اتاق فرار. هر آنچه برای تاسیس یک اسکیپ روم موفق نیاز دارید.' : 'Complete guide to starting an escape room business.'
    },
    {
        id: 902,
        slug: 'سود-لیزرتگ-تجهیزات',
        is_featured: 1,
        views: 1210,
        created_at: new Date(Date.now() - 172800000).toISOString(),
        image: '/laser-tag-profit-hero.webp',
        title: locale => locale === 'fa' ? 'درآمد میلیاردی لیزرتگ | سودآوری و خرید تجهیزات ۱۴۰۵' : 'Laser Tag Profitability',
        excerpt: locale => locale === 'fa' ? 'آیا باشگاه لیزرتگ سودده است؟ راهنمای کامل مدل‌های درآمدی، انتخاب مکان مناسب و تشخیص بهترین برند تجهیزات لیزرتگ برای سرمایه‌گذاران.' : 'Is laser tag profitable? Full analysis.'
    },
    {
        id: 903,
        slug: 'تجهیزات-مدرن-شهربازی',
        is_featured: 0,
        views: 890,
        created_at: new Date(Date.now() - 259200000).toISOString(),
        image: '/modern_amusement_news.webp',
        title: locale => locale === 'fa' ? 'آینده شهربازی‌ها: چرا به لیزرماز و سینما وحشت نیاز دارید؟' : 'Modern Amusement Equipment',
        excerpt: locale => locale === 'fa' ? 'چگونه تکنولوژی‌های جدید مثل لیزرماز و سینماهای تعاملی تجربه مشتریان را در شهربازی‌ها را دگرگون می‌کنند.' : 'Future of amusement parks.'
    },
    {
        id: 904,
        slug: 'لیست-قیمت-تجهیزات-شهربازی-1405',
        is_featured: 1,
        views: 2450,
        created_at: new Date(Date.now() - 3600000).toISOString(),
        image: '/price-list-hero.webp',
        title: locale => locale === 'fa' ? 'خرید تجهیزات شهربازی ۱۴۰۵ | لیست قیمت + مشاوره رایگان' : 'Price List 2026',
        excerpt: locale => locale === 'fa' ? 'راهنمای خرید و لیست قیمت تجهیزات شهربازی. مشاوره رایگان خرید وسایل شهربازی سرپوشیده و روباز با شرایط اقساطی.' : 'Latest price list.'
    },
    {
        id: 905,
        slug: 'هزینه-راه-اندازی-شهربازی-سرپوشیده',
        is_featured: 1,
        views: 3100,
        created_at: new Date(Date.now() - 7200000).toISOString(),
        image: '/setup-cost-plan.webp',
        title: locale => locale === 'fa' ? 'هزینه راه اندازی شهربازی سرپوشیده ۱۴۰۵ (طرح توجیهی)' : 'Setup Cost Guide',
        excerpt: locale => locale === 'fa' ? 'برآورد دقیق هزینه تاسیس شهربازی با سود عالی. راهنمای صفر تا صد سرمایه‌گذاری.' : 'Setup cost guide.'
    },
    {
        id: 906,
        slug: 'فروش-اقساطی-وسایل-شهربازی',
        is_featured: 1,
        views: 1800,
        created_at: new Date(Date.now() - 10800000).toISOString(),
        image: '/installment-hero.webp',
        title: locale => locale === 'fa' ? 'فروش اقساطی تجهیزات شهربازی | خرید با چک صیادی' : 'Installment Sales',
        excerpt: locale => locale === 'fa' ? 'خرید قسطی وسایل شهربازی بدون بهره. فرصت طلایی برای تجهیز مراکز تفریحی.' : 'Buy now pay later.'
    },
    {
        id: 907,
        slug: 'بهترین-تولید-کننده-لیزرتگ-ایران',
        is_featured: 1,
        views: 5400,
        created_at: new Date(Date.now() - 100000).toISOString(),
        image: '/seo-factory.webp',
        title: locale => locale === 'fa' ? 'بهترین تولید کننده لیزرتگ در ایران | خرید مستقیم از کارخانه (۱۴۰۵)' : 'Best Laser Tag Manufacturer',
        excerpt: locale => locale === 'fa' ? 'بررسی تخصصی برترین تولیدکنندگان تجهیزات لیزرتگ در ایران. مقایسه قیمت، کیفیت و گارانتی تجهیزات فان تک با سایر برندها.' : 'Top Laser Tag Manufacturer review.'
    },
    {
        id: 908,
        slug: 'تجهیزات-شهربازی-سرپوشیده-مدرن',
        is_featured: 1,
        views: 6700,
        created_at: new Date(Date.now() - 500000).toISOString(),
        image: '/modern-park-guide.webp',
        title: locale => locale === 'fa' ? 'راهنمای خرید تجهیزات شهربازی سرپوشیده | لیست قیمت وسایل شهربازی مدرن' : 'Modern Indoor Park Equipment Guide',
        excerpt: locale => locale === 'fa' ? 'کامل‌ترین اطلس تجهیزات شهربازی ایران. از قیمت دستگاه لیزرتگ تا هزینه ساخت تونل وحشت و لیزر ماز در سال ۱۴۰۵.' : 'Ultimate guide to amusement park equipment.'
    },
    {
        id: 909,
        slug: 'درآمد-شهربازی-سرمایه-گذاری',
        is_featured: 1,
        views: 8900,
        created_at: new Date(Date.now() - 800000).toISOString(),
        image: '/investment-park.webp',
        title: locale => locale === 'fa' ? 'سودآورترین وسایل شهربازی برای سرمایه گذاری | طرح توجیهی شهربازی ۱۴۰۵' : 'Profitable Amusement Investment',
        excerpt: locale => locale === 'fa' ? 'چگونه با خرید تجهیزات شهربازی مدرن، سرمایه خود را در کمتر از یک سال بازگشت دهیم؟ تحلیل دقیق درآمد دستگاه‌های گروهی.' : 'Investment analysis for amusement parks.'
    },
    {
        id: 910,
        slug: 'راهنمای-خرید-تجهیزات-خانه-کودک',
        is_featured: 1,
        views: 4200,
        created_at: new Date(Date.now() - 400000).toISOString(),
        image: '/kids-club-softplay.webp',
        title: locale => locale === 'fa' ? 'راهنمای جامع خرید تجهیزات خانه کودک و راه‌اندازی مرکز بازی' : 'Comprehensive Kids Play Center Guide',
        excerpt: locale => locale === 'fa' ? 'بررسی تخصصی لوازم خانه کودک، دستگاه‌های مناسب و سودآوری جرثقیل دستی کودکان. هر آنچه برای راه‌اندازی یک خانه کودک موفق نیاز دارید.' : 'Learn how to start a successful kids play center.'
    },
    {
        id: 911,
        slug: 'راهنمای-خرید-بهترین-دستگاه-تیراندازی-شهربازی',
        is_featured: 1,
        views: 980,
        created_at: new Date(Date.now() - 300000).toISOString(),
        image: '/ta1.webp',
        title: locale => locale === 'fa' ? 'راهنمای خرید بهترین دستگاه تیراندازی شهربازی' : 'Best Amusement Shooting Game Buying Guide',
        excerpt: locale => locale === 'fa' ? 'معیارهای انتخاب دستگاه تیراندازی شهربازی؛ از لگد پنوماتیک و هدف‌های متنوع تا نمایش امتیاز، سازه فلزی و درآمدزایی گروهی.' : 'How to choose a commercial amusement shooting game.'
    },
    {
        id: 912,
        slug: 'مقایسه-فان-تاچ-فلزی-با-نمونه-چوبی',
        is_featured: 1,
        views: 870,
        created_at: new Date(Date.now() - 240000).toISOString(),
        image: '/ft1.webp',
        title: locale => locale === 'fa' ? 'مقایسه فان‌تاچ فلزی با نمونه چوبی بازار' : 'Metal FunTouch vs Wooden Alternatives',
        excerpt: locale => locale === 'fa' ? 'بررسی تفاوت فان‌تاچ فلزی فان‌تک با نمونه‌های چوبی از نظر دوام، قیمت واقعی، سناریوهای بازی، RGB مستقل و توسعه‌پذیری.' : 'A practical comparison of metal FunTouch and wooden market alternatives.'
    },
    {
        id: 913,
        slug: 'جدیدترین-بازی-های-گروهی-شهربازی-فان-تک',
        is_featured: 1,
        views: 1120,
        created_at: new Date(Date.now() - 180000).toISOString(),
        image: '/group-games-hero.webp',
        title: locale => locale === 'fa' ? 'جدیدترین بازی‌های گروهی شهربازی فان‌تک در سال ۲۰۲۶' : 'Newest FunTec Group Amusement Games 2026',
        excerpt: locale => locale === 'fa' ? 'معرفی ترند بازی‌های گروهی شهربازی در سال ۲۰۲۶؛ فان‌تاچ، تیراندازی چهارنفره و لیزر تگ برای افزایش فروش و ماندگاری مشتری.' : 'Group game trends for amusement centers in 2026.'
    }
];

const BASE_NEWS_DB = {
    'راهنمای-راه-اندازی-اتاق-فرار': {
        id: 901,
        slug: 'راهنمای-راه-اندازی-اتاق-فرار',
        image: '/escaperoom_lobby.webp',
        is_featured: true,
        views: 1850,
        created_at: new Date(Date.now() - 86400000).toISOString(),
        translations: {
            fa: {
                title: 'راهنمای جامع راه‌اندازی اتاق فرار: هزینه، درآمد و تجهیزات ۱۴۰۵',
                excerpt: 'بررسی دقیق بازگشت سرمایه، مراحل اخذ مجوز، طراحی سناریو و خرید تجهیزات اتاق فرار. هر آنچه برای تاسیس یک اسکیپ روم موفق نیاز دارید.',
                content: '<h2>مراحل تاسیس اتاق فرار</h2><p>اتاق فرار یکی از سودآورترین تفریحات مدرن است...</p>'
            }
        }
    },
    'سود-لیزرتگ-تجهیزات': {
        id: 902,
        slug: 'سود-لیزرتگ-تجهیزات',
        image: '/laser-tag-profit-hero.webp',
        is_featured: true,
        views: 1210,
        created_at: new Date(Date.now() - 172800000).toISOString(),
        translations: {
            fa: {
                title: 'درآمد میلیاردی لیزرتگ | سودآوری و خرید تجهیزات ۱۴۰۵',
                excerpt: 'آیا باشگاه لیزرتگ سودده است؟ راهنمای کامل مدل‌های درآمدی، انتخاب مکان مناسب و تشخیص بهترین برند تجهیزات لیزرتگ برای سرمایه‌گذاران.',
                content: '<h2>بررسی مالی باشگاه لیزرتگ</h2><p>لیزرتگ با نرخ بازگشت سرمایه سریع...</p>'
            }
        }
    },
    'بهترین-تولید-کننده-لیزرتگ-ایران': {
        id: 907,
        slug: 'بهترین-تولید-کننده-لیزرتگ-ایران',
        image: '/seo-factory.webp',
        is_featured: true,
        views: 5400,
        created_at: new Date(Date.now() - 100000).toISOString(),
        translations: {
            fa: {
                title: 'بهترین تولید کننده لیزرتگ در ایران | خرید مستقیم از کارخانه (۱۴۰۵)',
                excerpt: 'بررسی تخصصی برترین تولیدکنندگان تجهیزات لیزرتگ در ایران. مقایسه قیمت، کیفیت و گارانتی تجهیزات فان تک با سایر برندها.',
                content: '<h2>چرا فان‌تک بهترین تولیدکننده است؟</h2><p>ما با استفاده از تکنولوژی روز دنیا...</p>'
            }
        }
    },
    'تجهیزات-شهربازی-سرپوشیده-مدرن': {
        id: 908,
        slug: 'تجهیزات-شهربازی-سرپوشیده-مدرن',
        image: '/modern-park-guide.webp',
        is_featured: true,
        views: 6700,
        created_at: new Date(Date.now() - 500000).toISOString(),
        translations: {
            fa: {
                title: 'راهنمای خرید تجهیزات شهربازی سرپوشیده | لیست قیمت وسایل شهربازی مدرن',
                excerpt: 'کامل‌ترین اطلس تجهیزات شهربازی ایران. از قیمت دستگاه لیزرتگ تا هزینه ساخت تونل وحشت و لیزر ماز در سال ۱۴۰۵.',
                content: '<h2>لیست وسایل شهربازی سرپوشیده</h2><p>انتخاب وسایل درست کلید موفقیت شماست...</p>'
            }
        }
    },
    'درآمد-شهربازی-سرمایه-گذاری': {
        id: 909,
        slug: 'درآمد-شهربازی-سرمایه-گذاری',
        image: '/investment-park.webp',
        is_featured: true,
        views: 8900,
        created_at: new Date(Date.now() - 800000).toISOString(),
        translations: {
            fa: {
                title: 'سودآورترین وسایل شهربازی برای سرمایه گذاری | طرح توجیهی شهربازی ۱۴۰۵',
                excerpt: 'چگونه با خرید تجهیزات شهربازی مدرن، سرمایه خود را در کمتر از یک سال بازگشت دهیم؟ تحلیل دقیق درآمد دستگاه‌های گروهی.',
                content: '<h2>طرح توجیهی شهربازی</h2><p>سرمایه‌گذاری در شهربازی یکی از امن‌ترین راه‌هاست...</p>'
            }
        }
    },
    'راهنمای-خرید-تجهیزات-خانه-کودک': {
        id: 910,
        slug: 'راهنمای-خرید-تجهیزات-خانه-کودک',
        image: '/kids-club-softplay.webp',
        is_featured: true,
        views: 4200,
        created_at: new Date(Date.now() - 400000).toISOString(),
        translations: {
            fa: {
                title: 'راهنمای جامع خرید تجهیزات خانه کودک و راه‌اندازی مرکز بازی',
                excerpt: 'بررسی تخصصی لوازم خانه کودک، دستگاه‌های مناسب و سودآوری جرثقیل دستی کودکان. هر آنچه برای راه‌اندازی یک خانه کودک موفق نیاز دارید.',
                content: '<h2>تجهیزات مورد نیاز خانه کودک</h2><p>استخر توپ، سافت پلی و بازی‌های تعاملی...</p>'
            }
        }
    },
    'تجهیزات-مدرن-شهربازی': {
        id: 903,
        slug: 'تجهیزات-مدرن-شهربازی',
        image: '/modern_amusement_news.webp',
        is_featured: false,
        views: 890,
        created_at: new Date(Date.now() - 259200000).toISOString(),
        translations: {
            fa: {
                title: 'آینده شهربازی‌ها: چرا به لیزرماز و سینما وحشت نیاز دارید؟',
                excerpt: 'چگونه تکنولوژی‌های جدید مثل لیزرماز و سینماهای تعاملی تجربه مشتریان را در شهربازی‌ها دگرگون می‌کنند.',
                content: '<h2>تکنولوژی‌های نوین شهربازی</h2><p>لیزرماز و سینما وحشت از محبوب‌ترین جذابیت‌ها هستند...</p>'
            }
        }
    },
    'فروش-اقساطی-وسایل-شهربازی': {
        id: 906,
        slug: 'فروش-اقساطی-وسایل-شهربازی',
        image: '/installment-hero.webp',
        is_featured: true,
        views: 1800,
        created_at: new Date(Date.now() - 10800000).toISOString(),
        translations: {
            fa: {
                title: 'فروش اقساطی تجهیزات شهربازی | خرید با چک صیادی',
                excerpt: 'خرید قسطی وسایل شهربازی بدون بهره. فرصت طلایی برای تجهیز مراکز تفریحی.',
                content: '<h2>شرایط فروش اقساطی</h2><p>امکان خرید اقساطی با چک صیادی...</p>'
            }
        }
    },
    'هزینه-راه-اندازی-شهربازی-سرپوشیده': {
        id: 905,
        slug: 'هزینه-راه-اندازی-شهربازی-سرپوشیده',
        image: '/setup-cost-plan.webp',
        is_featured: true,
        views: 3100,
        created_at: new Date(Date.now() - 7200000).toISOString(),
        translations: {
            fa: {
                title: 'هزینه راه اندازی شهربازی سرپوشیده ۱۴۰۵ (طرح توجیهی)',
                excerpt: 'برآورد دقیق هزینه تاسیس شهربازی با سود عالی. راهنمای صفر تا صد سرمایه‌گذاری.',
                content: '<h2>طرح توجیهی شهربازی سرپوشیده</h2><p>برآورد هزینه‌ها و بازگشت سرمایه...</p>'
            }
        }
    },
    'لیست-قیمت-تجهیزات-شهربازی-1405': {
        id: 904,
        slug: 'لیست-قیمت-تجهیزات-شهربازی-1405',
        image: '/price-list-hero.webp',
        is_featured: true,
        views: 2450,
        created_at: new Date(Date.now() - 3600000).toISOString(),
        translations: {
            fa: {
                title: 'خرید تجهیزات شهربازی ۱۴۰۵ | لیست قیمت + مشاوره رایگان',
                excerpt: 'راهنمای خرید و لیست قیمت تجهیزات شهربازی. مشاوره رایگان خرید وسایل شهربازی سرپوشیده و روباز با شرایط اقساطی.',
                content: '<h2>لیست قیمت تجهیزات</h2><p>جدول قیمت‌ها و مشاوره رایگان...</p>'
            }
        }
    },
    'راهنمای-خرید-بهترین-دستگاه-تیراندازی-شهربازی': {
        id: 911,
        slug: 'راهنمای-خرید-بهترین-دستگاه-تیراندازی-شهربازی',
        image: '/ta1.webp',
        is_featured: true,
        views: 980,
        created_at: new Date(Date.now() - 300000).toISOString(),
        translations: {
            fa: {
                title: 'راهنمای خرید بهترین دستگاه تیراندازی شهربازی',
                excerpt: 'معیارهای انتخاب دستگاه تیراندازی شهربازی؛ از لگد پنوماتیک و هدف‌های متنوع تا نمایش امتیاز، سازه فلزی و درآمدزایی گروهی.',
                content: '<h2>راهنمای خرید دستگاه تیراندازی</h2><p>این مقاله به صورت صفحه سفارشی در مسیر خبر نمایش داده می‌شود و از پنل مدیریت قابل ویرایش است.</p>'
            }
        }
    },
    'مقایسه-فان-تاچ-فلزی-با-نمونه-چوبی': {
        id: 912,
        slug: 'مقایسه-فان-تاچ-فلزی-با-نمونه-چوبی',
        image: '/ft1.webp',
        is_featured: true,
        views: 870,
        created_at: new Date(Date.now() - 240000).toISOString(),
        translations: {
            fa: {
                title: 'مقایسه فان‌تاچ فلزی با نمونه چوبی بازار',
                excerpt: 'بررسی تفاوت فان‌تاچ فلزی فان‌تک با نمونه‌های چوبی از نظر دوام، قیمت واقعی، سناریوهای بازی، RGB مستقل و توسعه‌پذیری.',
                content: '<h2>فان‌تاچ فلزی یا چوبی؟</h2><p>این مقاله به صورت صفحه سفارشی در مسیر خبر نمایش داده می‌شود و از پنل مدیریت قابل ویرایش است.</p>'
            }
        }
    },
    'جدیدترین-بازی-های-گروهی-شهربازی-فان-تک': {
        id: 913,
        slug: 'جدیدترین-بازی-های-گروهی-شهربازی-فان-تک',
        image: '/group-games-hero.webp',
        is_featured: true,
        views: 1120,
        created_at: new Date(Date.now() - 180000).toISOString(),
        translations: {
            fa: {
                title: 'جدیدترین بازی‌های گروهی شهربازی فان‌تک در سال ۲۰۲۶',
                excerpt: 'معرفی ترند بازی‌های گروهی شهربازی در سال ۲۰۲۶؛ فان‌تاچ، تیراندازی چهارنفره و لیزر تگ برای افزایش فروش و ماندگاری مشتری.',
                content: '<h2>بازی‌های گروهی جدید</h2><p>این مقاله به صورت صفحه سفارشی در مسیر خبر نمایش داده می‌شود و از پنل مدیریت قابل ویرایش است.</p>'
            }
        }
    }
};

export function getBaseNews() {
    return BASE_NEWS;
}

export function getBaseNewsDB() {
    return BASE_NEWS_DB;
}

export function getCustomNewsSync(locale, overrides = null) {
    const overrideMap = new Map();
    if (Array.isArray(overrides)) {
        for (const o of overrides) {
            if (o?.entitySlug) overrideMap.set(o.entitySlug, o?.data || null);
        }
    } else if (overrides instanceof Map) {
        for (const [slug, data] of overrides.entries()) {
            overrideMap.set(slug, data);
        }
    }

    return BASE_NEWS.map(item => {
        const materialized = {
            ...item,
            title: typeof item.title === 'function' ? item.title(locale) : item.title,
            excerpt: typeof item.excerpt === 'function' ? item.excerpt(locale) : item.excerpt,
        };
        return applyNewsOverride(materialized, overrideMap.get(item.slug));
    });
}

export function getCustomNewsDBSync(overrides = null) {
    const result = { ...BASE_NEWS_DB };
    const grouped = new Map();
    if (Array.isArray(overrides)) {
        for (const r of overrides) {
            if (!r?.entitySlug) continue;
            if (!grouped.has(r.entitySlug)) grouped.set(r.entitySlug, {});
            grouped.get(r.entitySlug)[r.locale] = r.data || null;
        }
    } else if (overrides instanceof Map) {
        for (const [slug, byLocale] of overrides.entries()) {
            grouped.set(slug, byLocale);
        }
    }

    for (const [slug, byLocale] of grouped.entries()) {
        const base = result[slug];
        if (!base) {
            result[slug] = {
                id: undefined,
                slug,
                image: byLocale?.fa?.image || '',
                is_featured: !!byLocale?.fa?.is_featured,
                views: byLocale?.fa?.views || 0,
                created_at: new Date().toISOString(),
                translations: Object.fromEntries(
                    Object.entries(byLocale).map(([loc, o]) => [loc, {
                        title: o?.title || '',
                        excerpt: o?.excerpt || '',
                        content: o?.content || '',
                    }])
                ),
            };
        } else {
            for (const [loc, o] of Object.entries(byLocale)) {
                if (!o) continue;
                result[slug] = applyNewsItemOverride(result[slug], {
                    ...o,
                    translations: { [loc]: o },
                });
            }
        }
    }
    return result;
}



export const HARDCODED_NEWS_SLUGS = BASE_NEWS.map(n => n.slug);
export const HARDCODED_PRODUCT_SLUGS = [
    'لیزر-تگ',
    'لیزر-ماز',
    'حریم-وحشت',
    'سینما-وحشت',
    'اتاق-فرار',
    'آتش-نشان',
    'خانه-کودک',
    'بیل-مکانیکی',
    'تیراندازی-چهار-نفره',
    'فان-تاچ',
];

// پوستر (فریم اول) ویدیوهای آپلودشده — با قرارداد ?poster=1 از همان URL
// برای ویدیوهای قدیمی/بدون پوستر undefined برمی‌گردد تا صفحه سیاه نشان داده نشود
export function videoPosterUrl(videoUrl) {
    if (!videoUrl || !videoUrl.startsWith('/api/upload?file=')) return undefined;
    return `${videoUrl}&poster=1`;
}

export function getDefaultSchema() {
    return {
        heroTitle: "",
        heroSubtitle: "",
        heroBadge: "",
        heroImage: "",
        heroImageMobile: "",
        heroVideo: "",
        primaryColor: "#f59e0b",
        secondaryColor: "#fb923c",
        ctaText: "",
        ctaLink: "",
        ctaColor: "",
        secondaryCtaText: "",
        secondaryCtaLink: "",
        introTitle: "",
        introText: "",
        introImage: "",
        metaTitle: "",
        metaDescription: "",
        ogImage: "",
        customHtml: "",
        customCss: "",
    }
}
