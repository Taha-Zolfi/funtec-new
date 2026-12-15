import { Title, More, Poster, copy } from '../studio/Kit'
import { attractions } from '../attractions'
import { getUrl } from '@/lib/utils'
export default function Showcase({ locale }) {
  return (
    <>
      <section className="r-bound r-block" id="discover">
        <Title tag="" title={copy(locale, 'محصولات منتخب', 'Pick your game', 'اختر لعبتك')}>
          <More href={getUrl(locale, '/products')}>
            {copy(locale, 'همه محصولات', 'All products', 'كل المنتجات')}
          </More>
        </Title>
        <div className="r-grid">
          {attractions.slice(0, 4).map((a, i) => (
            <Poster key={a.slug} a={a} index={i} locale={locale} />
          ))}
        </div>
        {locale === 'fa' && (
          <p className="r-summary">
            خرید تجهیزات شهربازی سرپوشیده و فضای باز با استاندارد ملی.{' '}
            <a href="/fa/news/لیست-قیمت-تجهیزات-شهربازی-1405#prices">لیست قیمت ۱۴۰۵</a> و{' '}
            <a href="/fa/contact">مشاوره رایگان راه‌اندازی</a>
          </p>
        )}
      </section>
    </>
  )
}
