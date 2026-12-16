'use client'

import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Globe2, Menu, Phone, X } from 'lucide-react'
import { getUrl } from '@/lib/utils'
import s from './landing.module.css'

const languages = { fa: 'فارسی', en: 'English', ar: 'العربية' }

export default function Header({ locale, nav, products }) {
  const header = useRef(null)
  const toggle = useRef(null)
  const [open, setOpen] = useState(false)
  const url = path => getUrl(locale, path)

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
      <div className={s.wrap}>
        <a href={url('/')} aria-label="FunTec" className={s.logo} />
        <button ref={toggle} type="button" className={s.toggle} aria-label={open ? nav.close : nav.menu}
          aria-expanded={open} aria-controls="primary" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav className={s.nav} id="primary" aria-label={nav.menu} data-open={open}>
          <a href={url('/')} aria-current="page">{nav.home}</a>
          <details>
            <summary>{nav.products}<ChevronDown size={15} /></summary>
            <div className={s.dropdown}>
              {products.map(item => <a key={item.slug} href={url('/products/' + item.slug)}>{item.name}</a>)}
              <a className={s.all} href={url('/products')}>{nav.all}</a>
            </div>
          </details>
          <a href="/funtec-products.pdf">{nav.catalogue}</a>
          <a href="#about">{nav.about}</a>
          <a href="#news">{nav.news}</a>
          <a href={url('/contact')}>{nav.contact}</a>
        </nav>
        <div className={s.tools}>
          <details className={s.language}>
            <summary aria-label={languages[locale] + ' · ' + nav.language}>
              <Globe2 size={19} /><span>{languages[locale]}</span><ChevronDown size={14} />
            </summary>
            <div className={s.dropdown}>
              {Object.entries(languages).map(([code, name]) =>
                <a key={code} href={getUrl(code, '/')} hrefLang={code} lang={code}
                  aria-current={code === locale ? 'page' : undefined}>{name}</a>
              )}
            </div>
          </details>
          <a className={s.consult} href={url('/contact')}><Phone size={18} />{nav.consult}</a>
        </div>
      </div>
    </header>
  )
}
