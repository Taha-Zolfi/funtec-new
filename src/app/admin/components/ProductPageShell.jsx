'use client'

import Link from 'next/link'
import { attractions, buyingNotes } from '@/app/[locale]/attractions'
import { getUrl } from '@/lib/utils'
import React, { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import DBContentBanner from '@/app/admin/components/DBContentBanner'
import ApplyVisualEdits from '@/app/admin/components/ApplyVisualEdits'

export default function ProductPageShell({ slug, locale, children }) {
  const pathname = usePathname()
  const pathSlug = (() => {
    const parts = (pathname || '').split('/').filter(Boolean)
    const productIndex = parts.indexOf('products')
    if (productIndex === -1 || !parts[productIndex + 1]) return null
    try {
      return decodeURIComponent(parts[productIndex + 1])
    } catch {
      return parts[productIndex + 1]
    }
  })()
  const visualSlugs = Array.from(new Set([slug, pathSlug].filter(Boolean).map((s) => `product:${s}`)))

  useEffect(() => {
    const isVisualEditor = new URLSearchParams(window.location.search).get('visualEditor') === '1'
    if (!isVisualEditor) return
    document.documentElement.setAttribute('data-visual-editor-preview', '1')
    document.body.setAttribute('data-visual-editor-preview', '1')
    document.body.classList.add('visual-editor-preview')
    return () => {
      document.documentElement.removeAttribute('data-visual-editor-preview')
      document.body.removeAttribute('data-visual-editor-preview')
      document.body.classList.remove('visual-editor-preview')
    }
  }, [])

  const current = attractions.find((a) => a.slug === slug)
  const next = attractions[(attractions.indexOf(current) + 1) % attractions.length]
  const [home, products, contact, more] = {
    fa: ['خانه', 'محصولات', 'مشاوره و استعلام قیمت', 'محصول بعدی'],
    en: ['Home', 'Products', 'Request a quote', 'Next product'],
    ar: ['الرئيسية', 'المنتجات', 'طلب السعر', 'المنتج التالي'],
  }[locale || 'fa']
  return (
    <div className="ft-detail" style={{ '--tone': current?.color || 'var(--sky)' }}>
      <nav className="ft-trail ft-wrap" aria-label={products}>
        <Link href={getUrl(locale, '/')}>{home}</Link>
        <Link href={getUrl(locale, '/products')}>{products}</Link>
        <strong>{current?.[locale] || slug.replaceAll('-', ' ')}</strong>
      </nav>
      <DBContentBanner entityType="hardcoded_product" entitySlug={slug} locale={locale} />
      <ApplyVisualEdits
        entityType="visual"
        entitySlug={`product:${slug}`}
        entitySlugs={visualSlugs}
        locale={locale || 'fa'}
      />
      {children}
      {locale === 'fa' && current && (
        <aside className="ft-buy ft-wrap">
          <h2>پیش از خرید {current.fa}</h2>
          <p>{buyingNotes[current.slug]}</p>
        </aside>
      )}
      <div className="ft-next ft-wrap">
        <Link href={getUrl(locale, '/contact')}>{contact}</Link>
        <Link href={getUrl(locale, '/products/' + next.slug)}>
          {more} · {next[locale]}
        </Link>
      </div>
    </div>
  )
}
