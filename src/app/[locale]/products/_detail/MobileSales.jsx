'use client'

import { useEffect, useRef } from 'react'
import { MessageCircle } from 'lucide-react'
import Sales from '../Sales'
import s from './detail.module.css'

export default function MobileSales({ locale }) {
  const bar = useRef(null)
  useEffect(() => {
    const root = bar.current
    const target = document.getElementById('product')
    if (!target || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => {
      root.hidden = entry.isIntersecting || entry.boundingClientRect.top > 0
      target.toggleAttribute('data-offscreen', !entry.isIntersecting)
    })
    observer.observe(target)
    return () => observer.disconnect()
  }, [])
  return (
    <div ref={bar} className={s.mobileSales} hidden>
      <Sales locale={locale} />
      <a href="https://wa.me/989194609590" target="_blank" rel="noopener noreferrer">
        <MessageCircle size={19} />
        {{ fa: 'واتس‌اپ', en: 'WhatsApp', ar: 'واتساب' }[locale]}
      </a>
    </div>
  )
}
