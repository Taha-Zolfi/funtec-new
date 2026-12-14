"use client"

import React, { useEffect, useMemo, useState } from "react"
import {
    FiEdit3, FiSave, FiX, FiImage, FiLoader, FiTrash2, FiPlus, FiCheck,
    FiAlertCircle, FiSearch, FiFileText, FiPackage, FiType, FiLink,
    FiEye, FiRefreshCw, FiCopy, FiUploadCloud
} from "react-icons/fi"
import { api } from "@/lib/api"
import RichTextEditor from "./RichTextEditor"
import { getDefaultSchema, HARDCODED_NEWS_SLUGS, HARDCODED_PRODUCT_SLUGS, videoPosterUrl } from "@/lib/staticContent"

const PRODUCT_META = {
    "لیزر-تگ": { title: "لیزر تگ", emoji: "🔫", color: "#f59e0b" },
    "لیزر-ماز": { title: "لیزر ماز", emoji: "🌀", color: "#06b6d4" },
    "حریم-وحشت": { title: "حریم وحشت", emoji: "👻", color: "#a855f7" },
    "سینما-وحشت": { title: "سینما وحشت", emoji: "🎬", color: "#7c3aed" },
    "اتاق-فرار": { title: "اتاق فرار", emoji: "🔐", color: "#dc2626" },
    "آتش-نشان": { title: "گیم آتش‌نشانی", emoji: "🚒", color: "#ef4444" },
    "خانه-کودک": { title: "خانه کودک", emoji: "🧸", color: "#ec4899" },
    "بیل-مکانیکی": { title: "بیل مکانیکی", emoji: "🚜", color: "#eab308" },
    "تیراندازی-چهار-نفره": { title: "تیراندازی چهار نفره", emoji: "🎯", color: "#0ea5e9" },
    "فان-تاچ": { title: "فان‌تاچ", emoji: "⬡", color: "#22c55e" },
}

const NEWS_META = {
    "راهنمای-راه-اندازی-اتاق-فرار": { title: "راهنمای اتاق فرار", emoji: "🔐" },
    "سود-لیزرتگ-تجهیزات": { title: "سود لیزر تگ", emoji: "💰" },
    "تجهیزات-مدرن-شهربازی": { title: "تجهیزات مدرن شهربازی", emoji: "🎢" },
    "لیست-قیمت-تجهیزات-شهربازی-1405": { title: "لیست قیمت ۱۴۰۵", emoji: "💲" },
    "هزینه-راه-اندازی-شهربازی-سرپوشیده": { title: "هزینه راه‌اندازی", emoji: "📊" },
    "فروش-اقساطی-وسایل-شهربازی": { title: "فروش اقساطی", emoji: "💳" },
    "بهترین-تولید-کننده-لیزرتگ-ایران": { title: "تولیدکننده لیزرتگ", emoji: "🏭" },
    "تجهیزات-شهربازی-سرپوشیده-مدرن": { title: "تجهیزات سرپوشیده", emoji: "🏬" },
    "درآمد-شهربازی-سرمایه-گذاری": { title: "درآمد شهربازی", emoji: "📈" },
    "راهنمای-خرید-تجهیزات-خانه-کودک": { title: "راهنمای خانه کودک", emoji: "🧸" },
    "راهنمای-خرید-بهترین-دستگاه-تیراندازی-شهربازی": { title: "راهنمای تیراندازی", emoji: "🎯" },
    "مقایسه-فان-تاچ-فلزی-با-نمونه-چوبی": { title: "مقایسه فان‌تاچ", emoji: "⬡" },
    "جدیدترین-بازی-های-گروهی-شهربازی-فان-تک": { title: "بازی‌های گروهی ۲۰۲۶", emoji: "🎮" },
}

const LOCALES = [
    { code: "fa", label: "فارسی" },
    { code: "en", label: "English" },
    { code: "ar", label: "العربیة" },
]

function FieldRenderer({ field, value, onChange, onUpload }) {
    const [uploading, setUploading] = useState(false)
    if (field.type === "text") {
        return (
            <input
                type="text"
                className="form-input"
                value={value || ""}
                onChange={(e) => onChange(e.target.value)}
                placeholder={field.label}
            />
        )
    }
    if (field.type === "textarea") {
        return (
            <textarea
                className="form-textarea"
                rows={3}
                value={value || ""}
                onChange={(e) => onChange(e.target.value)}
                placeholder={field.label}
            />
        )
    }
    if (field.type === "richtext") {
        return (
            <RichTextEditor value={value || ""} onChange={(v) => onChange(v)} />
        )
    }
    if (field.type === "color") {
        return (
            <div className="color-picker-row">
                <input type="color" value={value || "#000000"} onChange={(e) => onChange(e.target.value)} />
                <input type="text" className="form-input mono" value={value || ""} onChange={(e) => onChange(e.target.value)} placeholder="#000000" dir="ltr" />
            </div>
        )
    }
    if (field.type === "image") {
        return (
            <div className="image-input-row">
                {value ? (
                    <div className="image-preview">
                        <img src={value} alt="" />
                        <button type="button" className="image-clear" onClick={() => onChange("")}><FiX /></button>
                    </div>
                ) : (
                    <div className="image-empty">بدون تصویر</div>
                )}
                <label className="image-upload-btn">
                    <input type="file" accept="image/*" onChange={async (e) => {
                        if (!e.target.files?.[0]) return
                        setUploading(true)
                        try {
                            const res = await api.uploadFile(e.target.files[0])
                            onChange(res.url)
                        } catch (err) {
                            alert("خطا در آپلود")
                        } finally {
                            setUploading(false)
                        }
                    }} />
                    {uploading ? <FiLoader className="spin" /> : <FiUploadCloud />}
                    {value ? "تغییر تصویر" : "آپلود تصویر"}
                </label>
            </div>
        )
    }
    if (field.type === "video") {
        return (
            <div className="image-input-row">
                {value ? (
                    <div className="video-preview">
                        <video src={value} poster={videoPosterUrl(value)} controls preload="none" style={{ maxWidth: "100%", maxHeight: 180, borderRadius: 8 }} />
                        <button type="button" className="image-clear" onClick={() => onChange("")}><FiX /></button>
                    </div>
                ) : (
                    <div className="image-empty">بدون ویدیو</div>
                )}
                <label className="image-upload-btn">
                    <input type="file" accept="video/*" onChange={async (e) => {
                        if (!e.target.files?.[0]) return
                        setUploading(true)
                        try {
                            const res = await api.uploadFile(e.target.files[0])
                            onChange(res.url)
                        } catch (err) {
                            alert("خطا در آپلود ویدیو")
                        } finally {
                            setUploading(false)
                        }
                    }} />
                    {uploading ? <FiLoader className="spin" /> : <FiUploadCloud />}
                    {value ? "تغییر ویدیو" : "آپلود ویدیو"}
                </label>
            </div>
        )
    }
    return null
}

function EditorModal({ open, onClose, title, form, onChange, sections }) {
    if (!open) return null
    const update = (key, value) => onChange({ ...form, [key]: value })

    return (
        <div className="fullscreen-modal">
            <div className="fsm-header">
                <div className="fsm-title">
                    <h2>{title}</h2>
                    <p style={{ color: "var(--text-dim)", fontSize: 13, marginTop: 4 }}>هر فیلد را می‌توانید به دلخواه تغییر دهید. خالی گذاشتن یعنی مقدار پیش‌فرض نمایش داده می‌شود.</p>
                </div>
                <div className="fsm-actions">
                    <button onClick={onClose} className="fsm-btn secondary"><FiX /> بستن</button>
                </div>
            </div>
            <div className="fsm-body">
                <div className="hc-editor-sections">
                    {sections.map((section) => (
                        <div key={section.key} className="form-card">
                            <h3>{section.title}</h3>
                            {section.description && <p className="form-hint">{section.description}</p>}
                            <div className="hc-fields-grid">
                                {section.fields.map((field) => (
                                    <div key={field.name} className={`hc-field hc-field-${field.type}`}>
                                        <label>{field.label}</label>
                                        <FieldRenderer
                                            field={field}
                                            value={form?.[field.name]}
                                            onChange={(v) => update(field.name, v)}
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                    <div className="form-card">
                        <h3>محتوای سفارشی HTML / CSS</h3>
                        <p className="form-hint">اگر نیاز به طراحی کاملاً سفارشی دارید، می‌توانید HTML و CSS دلخواه خود را اینجا وارد کنید. این محتوا پس از بخش‌های هیرو و معرفی نمایش داده می‌شود.</p>
                        <div className="hc-field hc-field-richtext">
                            <label>HTML سفارشی</label>
                            <RichTextEditor value={form?.customHtml || ""} onChange={(v) => update("customHtml", v)} />
                        </div>
                        <div className="hc-field hc-field-textarea">
                            <label>CSS سفارشی (اختیاری)</label>
                            <textarea
                                className="form-textarea mono"
                                rows={4}
                                value={form?.customCss || ""}
                                onChange={(e) => update("customCss", e.target.value)}
                                placeholder="مثال: .my-section { color: red; }"
                                dir="ltr"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

function NewsEditor({ slug, meta }) {
    const [active, setActive] = useState({})
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [editing, setEditing] = useState(null)
    const [form, setForm] = useState({})

    const load = async () => {
        setLoading(true)
        try {
            const res = await fetch(`/api/admin/page-content?entityType=hardcoded_news&entitySlug=${encodeURIComponent(slug)}`)
            const data = await res.json()
            const map = {}
            for (const item of data?.items || []) {
                map[item.locale] = item.data
            }
            setActive(map)
        } catch (e) {
            console.error(e)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => { load() }, [slug])

    const openEdit = (locale) => {
        const base = active[locale] || { title: "", excerpt: "", content: "", image: "" }
        setForm(base)
        setEditing(locale)
    }

    const save = async () => {
        if (!editing) return
        setSaving(true)
        try {
            await fetch("/api/admin/page-content", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    entityType: "hardcoded_news",
                    entitySlug: slug,
                    locale: editing,
                    data: form,
                }),
            })
            setEditing(null)
            await load()
        } catch (e) {
            alert("خطا در ذخیره")
        } finally {
            setSaving(false)
        }
    }

    const remove = async (locale) => {
        if (!confirm("حذف شود؟")) return
        const item = active[locale]
        if (!item?.id) {
            const next = { ...active }
            delete next[locale]
            setActive(next)
            return
        }
        await fetch(`/api/admin/page-content?id=${item.id}`, { method: "DELETE" })
        await load()
    }

    return (
        <div className="hc-news-card">
            <div className="hc-news-head">
                <div className="hc-news-title">
                    <span className="hc-emoji">{meta.emoji}</span>
                    <div>
                        <h4>{meta.title}</h4>
                        <code className="hc-slug">/{slug}</code>
                    </div>
                </div>
                {loading && <FiLoader className="spin" />}
            </div>
            <div className="hc-locale-grid">
                {LOCALES.map((loc) => {
                    const has = !!active[loc.code]
                    return (
                        <div key={loc.code} className={`hc-locale-chip ${has ? "is-set" : "is-empty"}`}>
                            <div className="hc-locale-info">
                                <span className="hc-locale-flag">{loc.code === "fa" ? "🇮🇷" : loc.code === "en" ? "🇬🇧" : "🇸🇦"}</span>
                                <div>
                                    <strong>{loc.label}</strong>
                                    <span>{has ? "محتوای سفارشی ثبت شده" : "پیش‌فرض"}</span>
                                </div>
                            </div>
                            <div className="hc-locale-actions">
                                <button onClick={() => openEdit(loc.code)} className="hc-mini-btn">
                                    <FiEdit3 /> {has ? "ویرایش" : "افزودن"}
                                </button>
                                {has && (
                                    <button onClick={() => remove(loc.code)} className="hc-mini-btn danger" title="حذف">
                                        <FiTrash2 />
                                    </button>
                                )}
                            </div>
                        </div>
                    )
                })}
            </div>

            <EditorModal
                open={!!editing}
                onClose={() => setEditing(null)}
                title={`ویرایش خبر: ${meta.title} - ${LOCALES.find(l => l.code === editing)?.label || ""}`}
                form={form}
                onChange={setForm}
                sections={[
                    {
                        key: "info",
                        title: "اطلاعات اصلی خبر",
                        description: "این مقادیر جایگزین متن پیش‌فرض در فید خبر و صفحه جزئیات می‌شوند.",
                        fields: [
                            { name: "title", label: "عنوان", type: "text" },
                            { name: "excerpt", label: "خلاصه", type: "textarea" },
                            { name: "image", label: "تصویر شاخص", type: "image" },
                            { name: "video", label: "ویدیوی خبر", type: "video" },
                            { name: "is_featured", label: "ویژه؟ (0 یا 1)", type: "text" },
                            { name: "views", label: "تعداد بازدید", type: "text" },
                        ],
                    },
                    {
                        key: "content",
                        title: "محتوای کامل خبر",
                        description: "می‌توانید متن، تصویر و هر چیزی که می‌خواهید در صفحه جزئیات نمایش داده شود را وارد کنید.",
                        fields: [
                            { name: "content", label: "محتوای HTML", type: "richtext" },
                        ],
                    },
                ]}
            />

            {editing && (
                <div className="hc-save-bar">
                    <button onClick={() => setEditing(null)} className="fsm-btn secondary">انصراف</button>
                    <button onClick={save} className="fsm-btn primary" disabled={saving}>
                        {saving ? <FiLoader className="spin" /> : <FiSave />} ذخیره
                    </button>
                </div>
            )}
        </div>
    )
}

function ProductEditor({ slug, meta }) {
    const [active, setActive] = useState({})
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [editing, setEditing] = useState(null)
    const [form, setForm] = useState({})

    const load = async () => {
        setLoading(true)
        try {
            const res = await fetch(`/api/admin/page-content?entityType=hardcoded_product&entitySlug=${encodeURIComponent(slug)}`)
            const data = await res.json()
            const map = {}
            for (const item of data?.items || []) {
                map[item.locale] = item.data
            }
            setActive(map)
        } catch (e) {
            console.error(e)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => { load() }, [slug])

    const openEdit = (locale) => {
        const base = { ...getDefaultSchema(), ...(active[locale] || {}) }
        setForm(base)
        setEditing(locale)
    }

    const save = async () => {
        if (!editing) return
        setSaving(true)
        try {
            await fetch("/api/admin/page-content", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    entityType: "hardcoded_product",
                    entitySlug: slug,
                    locale: editing,
                    data: form,
                }),
            })
            setEditing(null)
            await load()
        } catch (e) {
            alert("خطا در ذخیره")
        } finally {
            setSaving(false)
        }
    }

    const remove = async (locale) => {
        if (!confirm("حذف شود؟")) return
        const item = active[locale]
        if (!item?.id) {
            const next = { ...active }
            delete next[locale]
            setActive(next)
            return
        }
        await fetch(`/api/admin/page-content?id=${item.id}`, { method: "DELETE" })
        await load()
    }

    return (
        <div className="hc-product-card">
            <div className="hc-product-head" style={{ background: `linear-gradient(135deg, ${meta.color} 0%, ${meta.color}aa 100%)` }}>
                <div className="hc-product-emoji">{meta.emoji}</div>
                <div>
                    <h3>{meta.title}</h3>
                    <code className="hc-slug">/{slug}</code>
                </div>
                {loading && <FiLoader className="spin" />}
            </div>
            <div className="hc-locale-grid">
                {LOCALES.map((loc) => {
                    const has = !!active[loc.code]
                    return (
                        <div key={loc.code} className={`hc-locale-chip ${has ? "is-set" : "is-empty"}`}>
                            <div className="hc-locale-info">
                                <span className="hc-locale-flag">{loc.code === "fa" ? "🇮🇷" : loc.code === "en" ? "🇬🇧" : "🇸🇦"}</span>
                                <div>
                                    <strong>{loc.label}</strong>
                                    <span>{has ? "شخصی‌سازی فعال" : "پیش‌فرض"}</span>
                                </div>
                            </div>
                            <div className="hc-locale-actions">
                                <button onClick={() => openEdit(loc.code)} className="hc-mini-btn">
                                    <FiEdit3 /> {has ? "ویرایش" : "شخصی‌سازی"}
                                </button>
                                {has && (
                                    <button onClick={() => remove(loc.code)} className="hc-mini-btn danger" title="حذف">
                                        <FiTrash2 />
                                    </button>
                                )}
                            </div>
                        </div>
                    )
                })}
            </div>

            <EditorModal
                open={!!editing}
                onClose={() => setEditing(null)}
                title={`ویرایش محصول: ${meta.title} - ${LOCALES.find(l => l.code === editing)?.label || ""}`}
                form={form}
                onChange={setForm}
                sections={[
                    {
                        key: "hero",
                        title: "بخش هیرو (بالای صفحه)",
                        description: "این بخش در ابتدای صفحه محصول نمایش داده می‌شود.",
                        fields: [
                            { name: "heroBadge", label: "برچسب کوچک", type: "text" },
                            { name: "heroTitle", label: "عنوان اصلی", type: "text" },
                            { name: "heroSubtitle", label: "زیرعنوان", type: "textarea" },
                            { name: "heroImage", label: "تصویر پس‌زمینه", type: "image" },
                            { name: "heroImageMobile", label: "تصویر موبایل", type: "image" },
                            { name: "heroVideo", label: "ویدیوی پس‌زمینه", type: "video" },
                            { name: "primaryColor", label: "رنگ اصلی", type: "color" },
                            { name: "secondaryColor", label: "رنگ ثانویه", type: "color" },
                        ],
                    },
                    {
                        key: "cta",
                        title: "دکمه‌های اقدام (CTA)",
                        description: "می‌توانید متن، لینک و رنگ دکمه‌های صفحه محصول را تنظیم کنید.",
                        fields: [
                            { name: "ctaText", label: "متن دکمه اصلی", type: "text" },
                            { name: "ctaLink", label: "لینک دکمه اصلی", type: "text" },
                            { name: "ctaColor", label: "رنگ دکمه اصلی", type: "color" },
                            { name: "secondaryCtaText", label: "متن دکمه دوم", type: "text" },
                            { name: "secondaryCtaLink", label: "لینک دکمه دوم", type: "text" },
                        ],
                    },
                    {
                        key: "intro",
                        title: "بخش معرفی (پس از هیرو)",
                        description: "می‌توانید یک بخش معرفی با تصویر و متن به صفحه اضافه کنید.",
                        fields: [
                            { name: "introTitle", label: "تیتر", type: "text" },
                            { name: "introText", label: "متن", type: "richtext" },
                            { name: "introImage", label: "تصویر", type: "image" },
                        ],
                    },
                    {
                        key: "seo",
                        title: "تنظیمات سئو",
                        description: "این مقادیر در تگ‌های متا صفحه استفاده می‌شوند.",
                        fields: [
                            { name: "metaTitle", label: "عنوان متا", type: "text" },
                            { name: "metaDescription", label: "توضیح متا", type: "textarea" },
                            { name: "ogImage", label: "تصویر OG", type: "image" },
                        ],
                    },
                ]}
            />

            {editing && (
                <div className="hc-save-bar">
                    <button onClick={() => setEditing(null)} className="fsm-btn secondary">انصراف</button>
                    <button onClick={save} className="fsm-btn primary" disabled={saving}>
                        {saving ? <FiLoader className="spin" /> : <FiSave />} ذخیره
                    </button>
                </div>
            )}
        </div>
    )
}

export default function HardcodedContentManager() {
    const [tab, setTab] = useState("products")
    const [search, setSearch] = useState("")

    const productEntries = useMemo(
        () => HARDCODED_PRODUCT_SLUGS.map((slug) => ({ slug, meta: PRODUCT_META[slug] || { title: slug, emoji: "📦", color: "#6366f1" } })),
        []
    )

    const newsEntries = useMemo(
        () => HARDCODED_NEWS_SLUGS.map((slug) => ({ slug, meta: NEWS_META[slug] || { title: slug, emoji: "📰" } })),
        []
    )

    const filteredProducts = productEntries.filter(({ slug, meta }) =>
        !search || slug.includes(search) || meta.title.includes(search)
    )
    const filteredNews = newsEntries.filter(({ slug, meta }) =>
        !search || slug.includes(search) || meta.title.includes(search)
    )

    return (
        <div className="hc-manager">
            <div className="hc-header">
                <div>
                    <h1>🎛️ مدیریت محتوای صفحات ویژه</h1>
                    <p>این بخش به شما امکان می‌دهد تا متن، تصویر، رنگ و محتوای محصولات و خبرهایی که به صورت پیش‌فرض در سایت قرار دارند را به طور کامل تغییر دهید.</p>
                </div>
                <div className="hc-search">
                    <FiSearch />
                    <input
                        type="text"
                        placeholder="جستجو..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
            </div>

            <div className="hc-tabs">
                <button className={tab === "products" ? "active" : ""} onClick={() => setTab("products")}>
                    <FiPackage /> محصولات ({productEntries.length})
                </button>
                <button className={tab === "news" ? "active" : ""} onClick={() => setTab("news")}>
                    <FiFileText /> خبرها ({newsEntries.length})
                </button>
            </div>

            <div className="hc-info-banner">
                <FiAlertCircle />
                <div>
                    <strong>راهنما:</strong>
                    <ul>
                        <li>برای هر محصول/خبر سه زبان (فارسی، انگلیسی، عربی) قابل تنظیم است.</li>
                        <li>اگر فیلدی را خالی بگذارید، مقدار پیش‌فرض نمایش داده می‌شود.</li>
                        <li>می‌توانید رنگ‌ها، تصاویر، عنوان و حتی HTML سفارشی اضافه کنید.</li>
                    </ul>
                </div>
            </div>

            {tab === "products" && (
                <div className="hc-grid">
                    {filteredProducts.map(({ slug, meta }) => (
                        <ProductEditor key={slug} slug={slug} meta={meta} />
                    ))}
                </div>
            )}

            {tab === "news" && (
                <div className="hc-grid">
                    {filteredNews.map(({ slug, meta }) => (
                        <NewsEditor key={slug} slug={slug} meta={meta} />
                    ))}
                </div>
            )}
        </div>
    )
}
