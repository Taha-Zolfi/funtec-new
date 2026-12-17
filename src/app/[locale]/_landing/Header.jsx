'use client'

import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'
import { getUrl } from '@/lib/utils'
import s from './landing.module.css'

const languages = { fa: 'فارسی', en: 'English', ar: 'العربية' }

export default function Header({ locale, nav, products }) {
  const header = useRef(null)
  const toggle = useRef(null)
  const [open, setOpen] = useState(false)
  const url = (path) => getUrl(locale, path)

  useEffect(() => {
    const root = header.current
    let previous = 0
    function onScroll() {
      const current = Math.max(0, window.scrollY)
      if (current > 20 && Math.abs(current - previous) < 8) return
      root.dataset.scrolled = String(current > 20)
      root.dataset.away = String(current > 135 && previous < current)
      previous = current
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const root = header.current
    function dismiss(event) {
      const escape = event.key === 'Escape'
      if (event.type === 'keydown' && !escape) return
      const link = event.type === 'click' && event.target.closest('a')
      const active = root.querySelector('details[open]')
      if (active && (escape || !active.contains(event.target) || link)) {
        active.open = false
        if (escape) active.querySelector('summary').focus()
      } else if (escape && open) {
        setOpen(false)
        toggle.current.focus()
      }
      if (!root.contains(event.target) || link) setOpen(false)
    }
    document.addEventListener('keydown', dismiss)
    document.addEventListener('click', dismiss)
    document.addEventListener('focusin', dismiss)
    return () => {
      document.removeEventListener('keydown', dismiss)
      document.removeEventListener('click', dismiss)
      document.removeEventListener('focusin', dismiss)
    }
  }, [open])

  return (
    <header ref={header} className={s.header}>
      <div className={s.wrap} dir="ltr">
        <a href={url('/')} aria-label="FunTec" className={s.logo} />
        <button
          ref={toggle}
          type="button"
          className={s.toggle}
          aria-label={open ? nav.close : nav.menu}
          aria-expanded={open}
          aria-controls="primary"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          dir={locale === 'en' ? 'ltr' : 'rtl'}
          className={s.nav}
          id="primary"
          aria-label={nav.menu}
          data-open={open}
        >
          <a href={url('/')} aria-current="page">
            {nav.home}
          </a>
          <details>
            <summary>
              {nav.products}
              <ChevronDown size={15} />
            </summary>
            <div className={s.dropdown}>
              {products.map((item) => (
                <a key={item.slug} href={url('/products/' + item.slug)}>
                  <img loading="lazy" src={item.images[0]} width="56" height="44" alt="" />
                  {item.name}
                </a>
              ))}
              <a href="/funtec-products.pdf">{nav.catalogue} PDF</a>
              <a className={s.all} href={url('/products')}>
                {nav.all}
              </a>
            </div>
          </details>
          <a href={url('/news')}>{nav.news}</a>
          <a href={url('/about')}>{nav.about}</a>
          <a href={url('/contact')}>{nav.contact}</a>
        </nav>
        <div dir={locale === 'en' ? 'ltr' : 'rtl'} className={s.tools}>
          <details className={s.language}>
            <summary aria-label={languages[locale] + ' · ' + nav.language}>
              <img width="23" height="16" src={'/' + locale + 'flag.webp'} alt="" />
              <span>{languages[locale]}</span>
              <ChevronDown size={14} />
            </summary>
            <div className={s.dropdown}>
              {Object.entries(languages).map(([code, name]) => (
                <a
                  key={code}
                  href={getUrl(code, '/')}
                  hrefLang={code}
                  lang={code}
                  aria-current={code === locale ? 'page' : undefined}
                >
                  <img width="23" height="16" src={'/' + code + 'flag.webp'} alt="" />
                  {name}
                </a>
              ))}
            </div>
          </details>
        </div>
      </div>
    </header>
  )
}
