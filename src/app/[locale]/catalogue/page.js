export async function generateMetadata({ params }) {
    const { locale } = await params
    const canonical = getUrl(locale, '/catalogue')
    return {
        title: { fa: 'کاتالوگ تجهیزات شهربازی', en: 'Equipment catalogue', ar: 'كتالوج المعدات' }[locale],
        alternates: { canonical },
        openGraph: { url: canonical },
    }
}

import { getUrl } from '@/lib/utils'
import { getProductsData } from '@/lib/data';
import { getCatalogue } from '@/lib/catalogue';
import CatalogueClient from './CatalogueClient';

// Configuration for visual styling (Colors, Expanded Descriptions, Specs)
// Keys match the "slug" from the database.
const CATALOGUE_CONFIG = {
    'لیزر-تگ': {
        color: '#ff0040',
        weight: 1, // sort order or importance
        desc: "میدان نبردی از جنس آینده؛ جلیقه‌های هوشمند با سناریوهای نامحدود و بدنه مقاوم صنعتی. تجربه‌ای متفاوت از آدرنالین و استراتژی تیمی که بازیکنان را در سناریوهای پیچیده و درگیرکننده غرق می‌کند.",
        specs: ["ظرفیت: 12 نفر", "باتری: 18 ساعت", "برد: 500 متر", "بدنه: پلی‌کربنات", "اتصال: WiFi 6"]
    },
    'لیزر-ماز': {
        color: '#00ff88',
        weight: 2,
        desc: "چالش عبور از موانع نوری؛ سیستم دقیق برای تست چابکی با سنسورهای میلی‌ثانیه‌ای و ایمنی خودکار. فضایی که در آن سرعت و دقت حرف اول را می‌زند و هر اشتباه، آژیر خطر را به صدا در می‌آورد.",
        specs: ["لیزر: کلاس 3B", "سنسور: فوتوسل", "دودساز: اتومات", "گیم‌پلی: رکوردی", "ایمنی: Auto-Stop"]
    },
    'اتاق-فرار': {
        color: '#8a2be2',
        weight: 3,
        desc: "نسل سوم اتاق‌های فرار با کنترل مرکزی، قفل‌های مگنتیک و سناریوی داینامیک مبتنی بر زمان. معماهایی که نه تنها ذهن، بلکه حواس پنج‌گانه شما را به چالش می‌کشند و راه فرار هر لحظه سخت‌تر می‌شود.",
        specs: ["کنترل: تبلت", "سناریو: داینامیک", "صدا: 7.1 Dolby", "قفل: مگنتیک", "فضا: 15 متر"]
    },
    'حریم-وحشت': {
        color: '#ff2a00',
        weight: 4,
        desc: "اوج ترس و هیجان در محیطی کنترل شده؛ طراحی شده برای بالا بردن ضربان قلب با افکت‌های صوتی و نوری خیره‌کننده. جایی که مرز بین واقعیت و کابوس محو می‌شود.",
        specs: ["ژانر: ترسناک", "رده سنی: +16", "افکت: دود و نور", "مدت: 45 دقیقه", "ظرفیت: 4-6 نفر"]
    },
    'سینما-وحشت': {
        color: '#d000ff',
        weight: 5,
        desc: "تجربه‌ای فراموش‌نشدنی از ترس، وحشت و هیجان سینمایی چندبعدی. صندلی‌های متحرک و افکت‌های محیطی شما را درست وسط صحنه‌های دلهره‌آور فیلم قرار می‌دهند.",
        specs: ["تکنولوژی: 7D", "افکت: آب/باد", "صندلی: پنوماتیک", "فیلم: لایسنس دار", "ظرفیت: 8 نفر"]
    },
    'Fall-Ball': {
        color: '#ffe600',
        weight: 6,
        desc: "بازی شانس و جاذبه؛ طراحی آرکید مدرن با نورپردازی چشمگیر و مکانیزم پنوماتیک دقیق. لحظاتی پر سر و صدا و هیجان‌انگیز که شانس شما را در هر سقوط توپ محک می‌زند.",
        specs: ["مکانیزم: پنوماتیک", "نور: Pixel LED", "ظرفیت: 4 نفر", "سکه‌خور: دارد", "ارتفاع: 2.5m"]
    },
    'فلای بال': {
        color: '#00ccff',
        weight: 7,
        desc: "انقلاب ترکیب بسکتبال و دوز در شهربازی‌های سرپوشیده. ترکیبی نوآورانه از مهارت پرتاب و استراتژی دوز که رقابتی نفس‌گیر را بین دو بازیکن ایجاد می‌کند.",
        specs: ["نوع: رقابتی", "امتیازدهی: دیجیتال", "نورپردازی: RGB", "جنس: فلز/MDF", "ابعاد: استاندارد"]
    },
    'Air-Hockey': {
        color: '#ffaa00',
        weight: 8,
        desc: "سریع‌ترین بازی دو نفره؛ سطح ضدخش نانو و موتور توربو سایلنت برای حرکت بدون اصطکاک توپ روی میز. هیجانی که با هر ضربه بیشتر می‌شود و رفلکس‌های شما را به چالش می‌کشد.",
        specs: ["موتور: توربو", "صفحه: ضدخش", "شمارنده: مخفی", "نور: RGB", "بدنه: کامپوزیت"]
    },
    'Hand-Speed': {
        color: '#ff0055',
        weight: 9,
        desc: "دستگاهی پرهیجان بر پایه‌ی سرعت و دقت؛ دکمه‌های نورانی که باید با بیشترین سرعت خاموش شوند. آزمونی واقعی برای هماهنگی چشم و دست در فضایی رقابتی.",
        specs: ["نوع: سرعتی", "دکمه: LED", "سناریو: 3 حالت", "صدا: استریو", "بدنه: فلزی"]
    },
    'Slapper': {
        color: '#ff3333',
        weight: 10,
        desc: "دستگاه چک‌زن یا اسلپر؛ یکی از جذاب‌ترین سرگرمی‌های قدرتی و خنده‌دار برای کل کل‌های دوستانه. قدرت دست خود را نشان دهید و بالاترین امتیاز را ثبت کنید.",
        specs: ["سنسور: فشار", "نمایشگر: دیجیتال", "ایمنی: فوم فشرده", "مود: رکوردزنی", "ارتفاع: قابل تنظیم"]
    },
    'shooting': {
        color: '#0088ff',
        weight: 11,
        desc: "بازی رقابتی و هیجان‌انگیز شلیک به اهداف ثابت و متحرک. دقت تیراندازی خود را در محیطی امن و شبیه‌سازی شده با سناریوهای متنوع به چالش بکشید.",
        specs: ["اسلحه: لیزری/بادی", "سیبل: متحرک", "امتیاز: خودکار", "فاصله: 5-10 متر", "رده سنی: همه"]
    },
    'آتش-نشان': {
        color: '#ff4500',
        weight: 12,
        desc: "گیم آتش نشان یک بازی هیجان‌انگیز و آموزشی است که بازیکنان در نقش آتش‌نشان با تجهیزات مخصوص به مقابله با حریق می‌پردازند. این تجربه سرعت عمل، دقت و حس مسئولیت را تقویت کرده و فان‌تک آن را با شبیه‌سازی واقعی و طراحی ایمن ارائه می‌کند.",
        specs: ["قیمت: 400 میلیون", "رنج سنی: 3 تا 15 سال", "فضا: 3 در 2", "گارانتی: 12 ماه", "خدمات: 10 سال"]
    }
};

const DEFAULT_CONFIG = {
    color: '#ffffff',
    weight: 99,
    desc: "محصولی با کیفیت و هیجان‌انگیز.",
    specs: ["کیفیت: A+", "گارانتی: دارد"]
};

export default async function CataloguePage({ params }) {
    const { locale } = await params; // Next.js 15 requires awaiting params
    let productsRaw;
    try {
        productsRaw = await getProductsData({ locale: locale || 'fa' });
    } catch (error) {
        console.warn('Using bundled products for the interactive catalogue', error.code);
        productsRaw = getCatalogue(locale);
    }

    // Process data: Merge DB data with Catalogue Config
    const products = productsRaw.map(p => {
        const config = CATALOGUE_CONFIG[p.slug] || DEFAULT_CONFIG;

        // Choose the best image (first one usually)
        let imageUrl = null;
        if (Array.isArray(p.images) && p.images.length > 0) {
            imageUrl = p.images[0];
        } else if (typeof p.images === 'string') {
            imageUrl = p.images;
        }

        return {
            ...p,
            image: imageUrl, // Final resolved image
            name: p.name || config.name, // Use DB name preferred
            description: config.desc || p.short_description, // Prefer config extended desc
            extra: {
                color: config.color,
                specs: config.specs,
            },
            sortWeight: config.weight || 99
        };
    }).sort((a, b) => a.sortWeight - b.sortWeight);

    return <CatalogueClient products={products} locale={locale || 'fa'} />;
}
