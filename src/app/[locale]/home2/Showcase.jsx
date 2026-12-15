'use client'
import { useState } from 'react'
import { Title, More, Poster, copy } from '../studio/Kit'
import { attractions } from '../attractions'
import { getUrl } from '@/lib/utils'

const groups = [
  ['منتخب', 'Featured', 'مختارات', [0, 1, 2, 3]],
  ['بازی گروهی', 'Multiplayer', 'جماعي', [0, 5, 9, 3]],
  ['کودک', 'Kids', 'الأطفال', [4, 8, 10]],
  ['هیجان و وحشت', 'Thrills', 'المغامرات', [6, 7, 3, 2]],
]
export default function Showcase({ locale }) {
  const [group, choose] = useState(0)
  const tr = (...values) => copy(locale, ...values)
  return (
    <section className="r-bound r-block" id="discover">
      <Title tag="" title={tr('دنیای بازی‌های فان‌تک', 'Explore the games', 'عالم الألعاب')}>
        <More href={getUrl(locale, '/products')}>
          {tr('همه محصولات', 'All products', 'كل المنتجات')}
        </More>
      </Title>
      <div className="park-groups" role="group" aria-label={tr('نوع بازی', 'Game type', 'نوع اللعبة')}>
        {groups.map(([fa, en, ar], i) => (
          <button key={en} aria-pressed={group === i} onClick={() => choose(i)}>
            {tr(fa, en, ar)}
          </button>
        ))}
      </div>
      <div className="r-grid" key={group} aria-live="polite">
        {groups[group][3].map((i, order) => (
          <div className="park-card" style={{ '--order': order }} key={i}>
            <Poster a={attractions[i]} index={i} locale={locale} />
          </div>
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
  )
}
