'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { Globe2, Menu, X, PhoneCall, ChevronDown } from 'lucide-react'
import { getUrl } from '@/lib/utils'
import { attractions } from '../attractions'

const labels = {
  fa: [
    'خانه',
    'محصولات',
    'کاتالوگ',
    'مجله فان‌تک',
    'درباره ما',
    'تماس با ما',
    'مشاوره رایگان',
    'فارسی',
    'منو',
  ],
  en: [
    'Home',
    'Products',
    'Catalogue',
    'News',
    'About',
    'Contact',
    'Free consultation',
    'English',
    'Menu',
  ],
  ar: [
    'الرئيسية',
    'المنتجات',
    'الكتالوج',
    'الأخبار',
    'من نحن',
    'اتصل بنا',
    'استشارة مجانية',
    'العربية',
    'القائمة',
  ],
}

export default function Navbar2({ locale = 'fa' }) {
  const [panel, setPanel] = useState(null)
  const ref = useRef(null)
  const path = usePathname().replace(/^\/(fa|ar|en)(?=\/|$)/, '') || '/'
  const t = labels[locale] || labels.fa
  const toggle = (id) => setPanel(panel === id ? null : id)
  useEffect(() => {
    const close = (e) => {
      if (e.key === 'Escape' || !ref.current?.contains(e.target)) setPanel(null)
    }
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('keydown', close)
    }
  }, [])
  return (
    <header
      ref={ref}
      className="ft-nav"
      onClick={(e) => {
        if (e.target.closest('a')) setPanel(null)
      }}
    >
      <div className="ft-wrap ft-bar">
        <button
          className="ft-menu"
          aria-label={t[8]}
          aria-expanded={panel === 'menu'}
          onClick={() => toggle('menu')}
        >
          {panel === 'menu' ? <X /> : <Menu />}
        </button>
        <Link href={getUrl(locale, '/')}>
          <img alt="FunTec" src="/logo.webp" width="54" height="54" />
        </Link>
        <nav className={panel === 'menu' ? 'open' : ''}>
          {['/', '/products', '/catalogue', '/news', '/about', '/contact'].map((url, i) => (
            <div key={url} className="ft-navitem">
              <Link
                prefetch={false}
                aria-current={path === url || path.startsWith(url + '/') ? 'page' : undefined}
                href={getUrl(locale, url)}
              >
                {t[i]}
              </Link>
              {i === 1 && (
                <>
                  <button
                    aria-label={t[i]}
                    aria-expanded={panel === 'products'}
                    onClick={() => toggle('products')}
                  >
                    <ChevronDown size={16} />
                  </button>
                  {panel === 'products' && (
                    <div className="ft-popup">
                      {attractions.map((a) => (
                        <Link key={a.slug} href={getUrl(locale, '/products/' + a.slug)}>
                          {a[locale]}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          ))}
        </nav>
        <div className="ft-lang">
          <button onClick={() => toggle('lang')} aria-expanded={panel === 'lang'} aria-label={t[7]}>
            <Globe2 size={19} />
            <span>{t[7]}</span>
            <ChevronDown size={14} />
          </button>
          {panel === 'lang' && (
            <div className="ft-popup">
              {Object.keys(labels).map((l) => (
                <Link key={l} href={getUrl(l, path)}>
                  {labels[l][7]}
                </Link>
              ))}
            </div>
          )}
        </div>
        <Link className="ft-button ft-call" href={getUrl(locale, '/contact')}>
          <PhoneCall size={17} />
          {t[6]}
        </Link>
      </div>
    </header>
  )
}
