import BasketballArenaPage from './BasketballArenaPage'
import Detail, { detailMetadata } from '../_detail/Detail'

const slug = 'بسکتبال-شهربازی'
const metadataByLocale = {
  fa: {
    title: 'خرید و قیمت دستگاه بسکتبال شهربازی فلای‌بال ۵ نفره',
    description:
      'استعلام قیمت روز فلای‌بال فان‌تک، دستگاه بسکتبال شهربازی با ۵ سبد و ۴ حالت بازی. عکس واقعی، ابعاد، چک‌لیست نصب، مقایسه با مدل تک‌سبد و محاسبه فروش ماهانه.',
    locale: 'fa_IR',
  },
  en: {
    title: 'Fly Ball Five-Player Arcade Basketball | Specs and Pricing',
    description:
      'Explore FunTec Fly Ball arcade basketball with five lanes, a central display and four game modes. See installation requirements and request a quote.',
    locale: 'en_US',
  },
  ar: {
    title: 'سعر ومواصفات جهاز كرة السلة فلاي بول لخمسة لاعبين',
    description:
      'اكتشف جهاز فلاي بول بخمس سلال وشاشة مركزية وأربعة أنماط للعب. اطّلع على الصور ومقاسات الجهاز ومتطلبات التركيب واطلب عرض سعر.',
    locale: 'ar_AE',
  },
}

export async function generateMetadata({ params }) {
  const { locale } = await params
  const meta = metadataByLocale[locale] || metadataByLocale.fa
  // The product guide is currently published in Persian only.
  const data = detailMetadata(locale, slug, {
    title: meta.title,
    description: meta.description,
    category: 'تجهیزات شهربازی سرپوشیده',
    openGraph: { ...meta, type: 'website', siteName: 'فان‌تک' },
    robots: {
      index: locale === 'fa',
      follow: true,
      googleBot: { index: locale === 'fa', follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
    },
  })
  const { fa } = data.alternates.languages
  data.alternates.languages = { fa, 'x-default': fa }
  return data
}

export default async function BasketballProductPage({ params }) {
  const { locale } = await params
  return (
    <Detail slug={slug} locale={locale}>
      <BasketballArenaPage locale={locale} />
    </Detail>
  )
}
