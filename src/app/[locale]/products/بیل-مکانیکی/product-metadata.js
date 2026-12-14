
export async function generateMetadata({ params }) {
    const { locale } = await params

    const titles = {
        fa: 'خرید جرثقیل دستی کودکان (بیل مکانیکی شنی) | قیمت تجهیزات شهربازی | فان‌تک',
        en: 'Buy Kids Manual Crane (Sand Excavator) | Amusement Park Equipment | FunTec',
        ar: 'شراء رافعة يدوية للأطفال (حفارة رملية) | معدات مدينة الملاهي | فانتك'
    }

    const descriptions = {
        fa: 'خرید بیل مکانیکی شنی (جرثقیل دستی) بدون نیاز به برق و پنوماتیک. تولید کننده تجهیزات شهربازی با حذف هزینه تعمیرات و نگهداری. بدنه تمام فلزی و ایمنی کامل.',
        en: 'Buy manual sand excavator for kids. No electricity or pneumatics required. Durable all-metal construction with zero maintenance cost.',
        ar: 'شراء حفارة رملية يدوية للأطفال. لا حاجة للكهرباء أو أنظمة هوائية. هيكل معدني بالكامل مع تكلفة صيانة صفرية.'
    }

    const keywords = {
        fa: 'جرثقیل دستی کودکان, خرید جرثقیل دستی کودکان, قیمت جرثقیل دستی کودکان, تولید کننده تجهیزات شهربازی, لوازم خانه کودک, دستگاه های خانه کودک, تجهیزات خانه کودک, تولید کننده خانه کودک, بازی های کودکان شهربازی, فان تک',
        en: 'kids manual crane, buy sand excavator child, manual excavator price, amusement park equipment manufacturer, kids play area equipment, FunTec',
        ar: 'رافعة يدوية للأطفال, شراء حفارة رمل, سعر الحفارة اليدوية, معدات مدينة الملاهي, فانتك'
    }

    const slug = 'بیل-مکانیکی'

    return {
        title: titles[locale] || titles.fa,
        description: descriptions[locale] || descriptions.fa,
        keywords: keywords[locale] || keywords.fa,
        alternates: {
            canonical: `/products/${slug}`,
            languages: {
                'fa-IR': `/products/${slug}`,
                'en-US': `/en/products/${slug}`,
                'ar-AE': `/ar/products/${slug}`,
            },
        },
        openGraph: {
            title: titles[locale] || titles.fa,
            description: descriptions[locale] || descriptions.fa,
            url: `/products/${slug}`,
            siteName: 'فان‌تک | FunTec',
            images: [
                {
                    url: '/bil1.webp',
                    width: 1200,
                    height: 630,
                    alt: titles[locale] || titles.fa,
                },
            ],
            locale: locale === 'fa' ? 'fa_IR' : locale === 'en' ? 'en_US' : 'ar_AE',
            type: 'website',
        },
        twitter: {
            card: 'summary_large_image',
            title: titles[locale] || titles.fa,
            description: descriptions[locale] || descriptions.fa,
            images: ['/bil1.webp'],
        },
    }
}
