'use client'

import { useEffect, useRef, useState } from 'react'
import ProductMenu from './ProductMenu'
import { ChevronDown, Menu, X, Globe2, Check, Boxes, BookOpen, Phone, House, Users } from 'lucide-react'
import { getUrl } from '@/lib/utils'
import s from './landing.module.css'

const languages = { fa: 'فارسی', en: 'English', ar: 'العربية' }

// Leave Tab and Escape to the disclosure and the header's focus management.
function moveInMenu(event) {
  const { key, currentTarget, target } = event
  if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(key)) return
  const links = Array.from(currentTarget.querySelectorAll('a'))
  const from = links.indexOf(target)
  if (from < 0 && (key === 'Home' || key === 'End')) return
  event.preventDefault()
  currentTarget.open = true
  let next = from + (key === 'ArrowDown' ? 1 : -1)
  if (key === 'Home') next = 0
  if (key === 'End' || (from < 0 && key === 'ArrowUp')) next = links.length - 1
  links[(next + links.length) % links.length].focus()
}

export default function Header({ locale, nav, products, featured, currentPath = '/', languagePaths }) {
  const header = useRef(null)
  const toggle = useRef(null)
  const [open, setOpen] = useState(false)
  const url = (path) => getUrl(locale, path)

  function prepareMenu(event) {
    // Let the browser use the real sizes/srcset rather than downloading a
    // different candidate from a separate Image object.
    for (const image of header.current.querySelectorAll('nav img[loading="lazy"]')) {
      if (!event) image.fetchPriority = 'low'
      image.loading = 'eager'
    }
  }

  useEffect(() => {
    // On the magazine the lead photo takes priority. Menu interactions
    // still load product previews on pointer, focus or touch.
    if (currentPath === '/blog' || currentPath.startsWith('/news/')) return
    if (navigator.connection?.saveData || /2g/.test(navigator.connection?.effectiveType)) return
    let idle
    function schedule() {
      if (document.hidden) return
      if (window.requestIdleCallback) idle = window.requestIdleCallback(() => prepareMenu(), { timeout: 1500 })
      else idle = setTimeout(prepareMenu, 200)
    }
    if (document.readyState === 'complete') schedule()
    else window.addEventListener('load', schedule, { once: true })
    return () => {
      window.removeEventListener('load', schedule)
      if (idle === undefined) return
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle)
      else clearTimeout(idle)
    }
  }, [currentPath])

  useEffect(() => {
    const root = header.current
    let previous = 0
    function onScroll() {
      const current = Math.max(0, window.scrollY)
      if (current > 20 && Math.abs(current - previous) < 8) return
      const scrolled = String(current > 20)
      const away = String(current > 135 && previous < current)
      if (root.dataset.scrolled !== scrolled) root.dataset.scrolled = scrolled
      if (root.dataset.away !== away) root.dataset.away = away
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
      if (
        event.target === root ||
        !root.contains(event.target) ||
        link ||
        event.target.closest('details')?.classList.contains(s.language)
      )
        setOpen(false)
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
          onPointerDown={prepareMenu}
          onFocus={prepareMenu}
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
          <a href={url('/')} aria-current={currentPath === '/' ? 'page' : undefined}>
            <House size={19} />
            {nav.home}
          </a>
          <details
            onKeyDown={moveInMenu}
            onPointerEnter={prepareMenu}
            onFocus={prepareMenu}
            onPointerDown={prepareMenu}
          >
            <summary aria-current={currentPath === '/products' ? 'page' : currentPath.startsWith('/products/') ? 'location' : undefined}>
              <Boxes size={19} />
              {nav.products}
              <ChevronDown size={15} />
            </summary>
            <ProductMenu locale={locale} nav={nav} products={products} featured={featured} />
          </details>
          <a href={url('/blog')} aria-current={currentPath === '/blog' ? 'page' : currentPath.startsWith('/news/') ? 'location' : undefined}>
            <BookOpen size={19} />
            {nav.news}
          </a>
          <a href={url('/about')} aria-current={currentPath === '/about' ? 'page' : undefined}>
            <Users size={19} />
            {nav.about}
          </a>
          <a href={url('/contact')} aria-current={currentPath === '/contact' ? 'page' : undefined}>
            <Phone size={19} />
            {nav.contact}
          </a>
        </nav>
        <div dir={locale === 'en' ? 'ltr' : 'rtl'} className={s.tools}>
          <details className={s.language} onKeyDown={moveInMenu}>
            <summary aria-label={languages[locale] + ' · ' + nav.language}>
              <img width="23" height="16" src={'/' + locale + 'flag.webp'} alt="" />
              <span>{languages[locale]}</span>
              <ChevronDown size={14} />
            </summary>
            <div className={s.dropdown}>
              <div className={s.languageTitle}>
                <Globe2 size={17} />
                {nav.language}
              </div>
              {Object.entries(languages).map(([code, name]) => (
                <a
                  key={code}
                  href={languagePaths?.[code] || getUrl(code, currentPath)}
                  hrefLang={code}
                  lang={code}
                  aria-current={code === locale ? 'page' : undefined}
                >
                  <img loading="lazy" width="23" height="16" src={'/' + code + 'flag.webp'} alt="" />
                  <span>{name}</span>
                  {code === locale ? <Check size={17} /> : <small>{code.toUpperCase()}</small>}
                </a>
              ))}
            </div>
          </details>
        </div>
      </div>
    </header>
  )
}
