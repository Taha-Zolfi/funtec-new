'use client'
import { useState, useRef } from 'react'
import { ArrowRight, ArrowLeft, Share2, X } from 'lucide-react'
import Navbar from '../home2/Navbar2'
import { attractions } from '../attractions'
import { Jump, copy, Sign, number } from '../studio/Kit'
import { getUrl } from '@/lib/utils'
export default function CatalogueClient({ products, locale }) {
  const [active, set] = useState(0),
    [message, notify] = useState(''),
    dialog = useRef()
  const p = products[active],
    a = attractions.find((x) => x.slug === p?.slug)
  const tr = (...labels) => copy(locale, ...labels)
  const href = getUrl(locale, '/products/' + (p?.slug || p?.id))
  async function share() {
    const url = new URL(href, location.origin).href
    try {
      await navigator.clipboard.writeText(url)
      notify(tr('لینک کپی شد', 'Copied', 'تم النسخ'))
    } catch {
      notify(url)
    }
  }
  function move(i) {
    set((i + products.length) % products.length)
    notify('')
  }
  return (
    <>
      <Navbar locale={locale} />
      <main className="r-bound r-book" style={{ '--paint': a?.color || 'var(--yellow)' }}>
        <h1>{tr('کاتالوگ تجهیزات شهربازی', 'Equipment catalogue', 'كتالوج المعدات')}</h1>
        {p && (
          <>
            <div className="r-bookdesk">
              <nav>
                {products.map((item, i) => (
                  <button
                    key={item.id || i}
                    aria-pressed={i === active}
                    onClick={(e) => {
                      move(i)
                      e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'nearest' })
                    }}
                  >
                    <small>{number(i + 1)}</small>
                    {item.name}
                  </button>
                ))}
              </nav>
              <div>
                <button className="r-zoom" onClick={() => dialog.current.showModal()}>
                  <img src={p.image || a?.image || '/seo-hero.webp'} alt={p.name} />
                  <span>＋</span>
                </button>
                <div className="r-turn" dir="ltr">
                  <button aria-label="Previous" onClick={() => move(active - 1)}>
                    <ArrowLeft />
                  </button>
                  {number(active + 1)} / {number(products.length)}
                  <button aria-label="Next" onClick={() => move(active + 1)}>
                    <ArrowRight />
                  </button>
                </div>
              </div>
              <div>
                <Sign>FUNTEC　/　{number(active + 1)}</Sign>
                <h2>{p.name}</h2>
                <p>{p.description}</p>
                <dl>
                  {p.extra.specs.map((spec) => {
                    const [key, ...v] = spec.split(':')
                    return (
                      <div key={spec}>
                        <dt>{key}</dt>
                        <dd>{v.join(':')}</dd>
                      </div>
                    )
                  })}
                </dl>
                <div className="r-actions">
                  <Jump href={href}>{tr('مشاهده محصول', 'View product', 'المنتج')}</Jump>
                  <button aria-label="Copy link" onClick={share}>
                    <Share2 />
                  </button>
                </div>
                <p role="status">{message}</p>
              </div>
            </div>
            <dialog className="r-dialog r-sheet" ref={dialog}>
              <button aria-label="Close" onClick={() => dialog.current.close()}>
                <X />
              </button>
              <img src={p.image || a?.image || '/seo-hero.webp'} alt={p.name} />
              <h2>{p.name}</h2>
              <p>{p.short_description}</p>
              <Jump href={getUrl(locale, '/contact')}>
                {tr('تماس برای سفارش', 'Contact sales', 'اتصل للمبيعات')}
              </Jump>
            </dialog>
          </>
        )}
      </main>
    </>
  )
}
