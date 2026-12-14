"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { FiRefreshCw, FiImage, FiType, FiLink, FiX, FiSettings } from "react-icons/fi"
import { videoPosterUrl } from "@/lib/staticContent"

const ALLOWED_TAGS = {
  sections: [
    {
      key: "hero",
      title: "هیرو / بالای صفحه",
      description: "این بخش در ابتدای صفحه محصول یا خبر نمایش داده می‌شود",
      fields: [
        { name: "heroTitle", label: "عنوان اصلی", type: "text" },
        { name: "heroSubtitle", label: "زیرعنوان", type: "textarea" },
        { name: "heroBadge", label: "برچسب کوچک", type: "text" },
        { name: "heroImage", label: "تصویر پس‌زمینه", type: "image" },
        { name: "heroImageMobile", label: "تصویر موبایل", type: "image" },
        { name: "heroVideo", label: "ویدیوی پس‌زمینه", type: "video" },
        { name: "primaryColor", label: "رنگ اصلی", type: "color" },
        { name: "secondaryColor", label: "رنگ ثانویه", type: "color" },
        { name: "ctaText", label: "متن دکمه", type: "text" },
        { name: "ctaLink", label: "لینک دکمه", type: "text" },
        { name: "ctaColor", label: "رنگ دکمه", type: "color" },
        { name: "secondaryCtaText", label: "متن دکمه دوم", type: "text" },
        { name: "secondaryCtaLink", label: "لینک دکمه دوم", type: "text" },
      ],
    },
    {
      key: "intro",
      title: "متن معرفی",
      description: "پاراگرافی که پس از هیرو نمایش داده می‌شود",
      fields: [
        { name: "introTitle", label: "تیتر", type: "text" },
        { name: "introText", label: "متن", type: "richtext" },
        { name: "introImage", label: "تصویر", type: "image" },
      ],
    },
    {
      key: "seo",
      title: "تنظیمات سئو",
      description: "این موارد در تگ‌های متا صفحه استفاده می‌شوند",
      fields: [
        { name: "metaTitle", label: "عنوان متا", type: "text" },
        { name: "metaDescription", label: "توضیح متا", type: "textarea" },
        { name: "ogImage", label: "تصویر OG", type: "image" },
      ],
    },
  ],
}

export function getDefaultSchema() {
  return {
    heroTitle: "",
    heroSubtitle: "",
    heroBadge: "",
    heroImage: "",
    heroImageMobile: "",
    heroVideo: "",
    primaryColor: "#f59e0b",
    secondaryColor: "#fb923c",
    ctaText: "",
    ctaLink: "",
    ctaColor: "",
    secondaryCtaText: "",
    secondaryCtaLink: "",
    introTitle: "",
    introText: "",
    introImage: "",
    metaTitle: "",
    metaDescription: "",
    ogImage: "",
    customHtml: "",
    customCss: "",
  }
}

export function useDBOverride(entityType, entitySlug, locale) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        const res = await fetch(`/api/page-content?entityType=${entityType}&entitySlug=${encodeURIComponent(entitySlug)}&locale=${locale}`)
        if (!res.ok) {
          if (!cancelled) { setData(null); setLoading(false) }
          return
        }
        const json = await res.json()
        const item = json?.items?.[0]?.data
        if (!cancelled) {
          setData(item || null)
          setLoading(false)
        }
      } catch (e) {
        if (!cancelled) { setData(null); setLoading(false) }
      }
    }
    if (entityType && entitySlug && locale) load()
    else { setData(null); setLoading(false) }
    return () => { cancelled = true }
  }, [entityType, entitySlug, locale])

  return { data, loading, refresh: () => {
    setLoading(true)
    setData(null)
    setTimeout(() => setLoading(false), 0)
  } }
}

export default function DBContentBanner({ entityType, entitySlug, locale, onEdit, onRemove, editMode = false }) {
  const { data, loading } = useDBOverride(entityType, entitySlug, locale)
  const [open, setOpen] = useState(false)

  if (loading) return null
  if (!data) {
    if (!editMode) return null
    return (
      <div className="db-content-placeholder" onClick={onEdit}>
        <div className="db-content-placeholder-inner">
          <FiSettings />
          <div>
            <div className="db-content-placeholder-title">محتوای قابل ویرایش فعال نیست</div>
            <div className="db-content-placeholder-sub">برای افزودن عنوان، تصویر، رنگ و محتوای سفارشی کلیک کنید</div>
          </div>
        </div>
      </div>
    )
  }

  const hasHero = data.heroTitle || data.heroSubtitle || data.heroImage || data.heroBadge || data.heroVideo
  const hasIntro = data.introTitle || data.introText
  const hasCustom = data.customHtml

  if (!hasHero && !hasIntro && !hasCustom && !editMode) return null

  const primary = data.primaryColor || "#f59e0b"
  const secondary = data.secondaryColor || "#fb923c"
  const ctaBg = data.ctaColor || primary
  const heroStyle = data.heroVideo
    ? { position: "relative", overflow: "hidden" }
    : data.heroImage
      ? { backgroundImage: `linear-gradient(180deg, rgba(15,23,42,0.55) 0%, rgba(15,23,42,0.85) 100%), url(${data.heroImage})`, backgroundSize: "cover", backgroundPosition: "center" }
      : { background: `linear-gradient(135deg, ${primary}22 0%, ${secondary}22 100%)` }

  return (
    <div className="db-content-banner-wrapper">
      {editMode && (
        <div className="db-content-admin-bar">
          <button className="db-edit-btn" onClick={onEdit}>
            <FiSettings /> ویرایش محتوای این صفحه
          </button>
          <button className="db-edit-btn ghost" onClick={onRemove}>
            <FiX /> حذف محتوای سفارشی
          </button>
        </div>
      )}

      {data.customCss && (
        <style dangerouslySetInnerHTML={{ __html: data.customCss }} />
      )}

      {hasHero && (
        <section className="db-hero" style={heroStyle}>
          {data.heroVideo && (
            <video
              src={data.heroVideo}
              poster={videoPosterUrl(data.heroVideo)}
              autoPlay
              muted
              loop
              playsInline
              style={{
                position: "absolute", inset: 0, width: "100%", height: "100%",
                objectFit: "cover", zIndex: 0
              }}
            />
          )}
          {data.heroVideo && (
            <div style={{
              position: "absolute", inset: 0, zIndex: 1,
              background: "linear-gradient(180deg, rgba(15,23,42,0.55) 0%, rgba(15,23,42,0.85) 100%)"
            }} />
          )}
          <div className="db-hero-inner" style={{ position: "relative", zIndex: 2 }}>
            {data.heroBadge && <span className="db-hero-badge" style={{ background: `${primary}22`, color: primary, borderColor: `${primary}55` }}>{data.heroBadge}</span>}
            {data.heroTitle && <h1 className="db-hero-title" style={{ background: `linear-gradient(90deg, #ffffff 0%, ${primary} 100%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>{data.heroTitle}</h1>}
            {data.heroSubtitle && <p className="db-hero-subtitle">{data.heroSubtitle}</p>}
            {(data.ctaText || data.secondaryCtaText) && (
              <div className="db-hero-ctas">
                {data.ctaText && (
                  <a href={data.ctaLink || "#"} className="db-hero-cta primary" style={{ background: ctaBg }}>
                    {data.ctaText}
                  </a>
                )}
                {data.secondaryCtaText && (
                  <a href={data.secondaryCtaLink || "#"} className="db-hero-cta secondary">
                    {data.secondaryCtaText}
                  </a>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {hasIntro && (
        <section className="db-intro">
          <div className="db-intro-inner">
            {data.introImage && <img src={data.introImage} alt="" className="db-intro-image" />}
            <div className="db-intro-text">
              {data.introTitle && <h2>{data.introTitle}</h2>}
              {data.introText && <div className="db-intro-body" dangerouslySetInnerHTML={{ __html: data.introText }} />}
            </div>
          </div>
        </section>
      )}

      {hasCustom && (
        <section className="db-custom">
          <div className="db-custom-inner" dangerouslySetInnerHTML={{ __html: data.customHtml }} />
        </section>
      )}
    </div>
  )
}
