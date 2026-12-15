'use client'

import Experience from '@/app/[locale]/studio/Experience'
import { attractions } from '@/app/[locale]/attractions'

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
  return (
    <>
      <DBContentBanner entityType="hardcoded_product" entitySlug={slug} locale={locale} />
      <ApplyVisualEdits
        entityType="visual"
        entitySlug={`product:${slug}`}
        entitySlugs={visualSlugs}
        locale={locale || 'fa'}
      />
      <Experience key={slug} current={current} locale={locale}>
        {children}
      </Experience>
    </>
  )
}
