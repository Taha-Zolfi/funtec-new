'use client'

import { useEffect, useRef, useState } from 'react'
import { MessageCircle, List, X, ArrowDown } from 'lucide-react'
import Sales from '../Sales'
import s from './detail.module.css'

export default function MobileSales({ locale }) {
  const [visible, setVisible] = useState(false)
  const menu = useRef(null)
  const [links, setLinks] = useState([])
  const title = { fa: 'فهرست صفحه', en: 'On this page', ar: 'محتويات الصفحة' }[locale]
  function showMenu() {
    const sections = document.querySelectorAll('#product, .product-story [data-block], #faq, #related')
    setLinks(
      Array.from(sections, (section) => ({
        id: section.id,
        text:
          section.querySelector(section.id === 'product' ? 'h1' : 'h2')?.innerText.replace(/\s+/g, ' ') ||
          section.getAttribute('aria-label'),
        current: section.getBoundingClientRect().top <= 130 && section.getBoundingClientRect().bottom > 130,
      })).filter((link) => link.id && link.text),
    )
    menu.current.showModal()
    menu.current.scrollTop = 0
  }
  useEffect(() => {
    const target = document.getElementById('product')
    if (!target || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver((entries) => {
      // A quick anchor jump can cross the hero twice within one delivery.
      const entry = entries[entries.length - 1]
      setVisible(!entry.isIntersecting && entry.boundingClientRect.top <= 0)
      target.toggleAttribute('data-offscreen', !entry.isIntersecting)
    })
    observer.observe(target)
    return () => observer.disconnect()
  }, [])
  return (
    <div className={s.mobileSales} hidden={!visible}>
      <Sales locale={locale} />
      <a href="https://wa.me/989194609590" target="_blank" rel="noopener noreferrer">
        <MessageCircle size={19} />
        {{ fa: 'واتس‌اپ', en: 'WhatsApp', ar: 'واتساب' }[locale]}
      </a>
      <button
        className={s.indexButton}
        type="button"
        aria-label={title}
        aria-haspopup="dialog"
        onClick={showMenu}
      >
        <List size={22} />
      </button>
      <dialog
        className={s.indexSheet}
        ref={menu}
        aria-label={title}
        onClick={(e) => {
          if (e.target === e.currentTarget) menu.current.close()
        }}
      >
        <div>
          <strong>{title}</strong>
          <button
            type="button"
            aria-label={{ fa: 'بستن', en: 'Close', ar: 'إغلاق' }[locale]}
            onClick={() => menu.current.close()}
          >
            <X size={20} />
          </button>
        </div>
        <nav>
          {links.map(({ id, text, current }) => (
            <a
              key={id}
              href={'#' + id}
              aria-current={current ? 'location' : undefined}
              onClick={() => menu.current.close()}
            >
              {text}
              <ArrowDown size={16} />
            </a>
          ))}
        </nav>
      </dialog>
    </div>
  )
}
