"use client"

import React, { useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { FiArrowLeft, FiEdit3, FiExternalLink, FiFileText, FiImage, FiLoader, FiSearch, FiType } from "react-icons/fi"
import { api } from "@/lib/api"
import { HARDCODED_NEWS_SLUGS } from "@/lib/staticContent"
import "../AdminPanel2.css"

const PRODUCTS = [
    { slug: "لیزر-تگ", title: "لیزر تگ", icon: "LT", tone: "cyan", type: "product" },
    { slug: "لیزر-ماز", title: "لیزر ماز", icon: "LM", tone: "blue", type: "product" },
    { slug: "حریم-وحشت", title: "حریم وحشت", icon: "HH", tone: "rose", type: "product" },
    { slug: "سینما-وحشت", title: "سینما وحشت", icon: "CH", tone: "violet", type: "product" },
    { slug: "اتاق-فرار", title: "اتاق فرار", icon: "ER", tone: "amber", type: "product" },
    { slug: "آتش-نشان", title: "گیم آتش‌نشانی", icon: "FS", tone: "red", type: "product" },
    { slug: "خانه-کودک", title: "خانه کودک", icon: "KH", tone: "emerald", type: "product" },
    { slug: "بیل-مکانیکی", title: "بیل مکانیکی", icon: "EX", tone: "orange", type: "product" },
    { slug: "تیراندازی-چهار-نفره", title: "گیم تیراندازی چهار نفره فان‌تک", icon: "4P", tone: "sky", type: "product" },
    { slug: "فان-تاچ", title: "فان‌تاچ فان‌تک", icon: "FT", tone: "emerald", type: "product" },
    { slug: "بسکتبال-شهربازی", title: "بسکتبال شهربازی (فلای بال)", icon: "BB", tone: "amber", type: "product" },
]

function titleFromSlug(slug) {
    return decodeURIComponent(slug).replace(/-/g, " ")
}

function PageCard({ page, count, onOpen }) {
    return (
        <button className={`ve-product-card tone-${page.tone || "blue"}`} onClick={onOpen}>
            <span className="ve-product-icon">{page.icon}</span>
            <span className="ve-product-content">
                <strong>{page.title}</strong>
                <small>{page.slug}</small>
            </span>
            <span className={"ve-product-badge " + (count > 0 ? "has-edits" : "")}>
                {count > 0 ? `${count} تغییر` : "بدون تغییر"}
            </span>
            <span className="ve-product-action">
                باز کردن ادیتور <FiExternalLink />
            </span>
        </button>
    )
}

export default function VisualEditorIndex() {
    const router = useRouter()
    const [search, setSearch] = useState("")
    const [editsCount, setEditsCount] = useState({})
    const [loading, setLoading] = useState(true)

    const newsPages = useMemo(() => HARDCODED_NEWS_SLUGS.map((slug, index) => ({
        slug,
        title: titleFromSlug(slug),
        icon: `N${index + 1}`,
        tone: index % 2 ? "violet" : "blue",
        type: "news",
    })), [])

    const pages = useMemo(() => [...PRODUCTS, ...newsPages], [newsPages])

    useEffect(() => {
        let cancelled = false
        Promise.all(
            pages.map((page) =>
                api.adminGetPageContent({ entityType: "visual", entitySlug: `${page.type}:${page.slug}`, locale: "fa" })
                    .then((json) => {
                        const row = (json?.items || []).find((r) => r.locale === "fa")
                        const data = typeof row?.data === "string" ? JSON.parse(row.data) : row?.data
                        return { key: `${page.type}:${page.slug}`, count: Array.isArray(data?.edits) ? data.edits.length : 0 }
                    })
                    .catch(() => ({ key: `${page.type}:${page.slug}`, count: 0 }))
            )
        ).then((results) => {
            if (cancelled) return
            const map = {}
            for (const r of results) map[r.key] = r.count
            setEditsCount(map)
            setLoading(false)
        })
        return () => { cancelled = true }
    }, [pages])

    const filtered = useMemo(() => {
        const q = search.trim().toLowerCase()
        if (!q) return { products: PRODUCTS, news: newsPages }
        return {
            products: PRODUCTS.filter((p) => p.slug.toLowerCase().includes(q) || p.title.toLowerCase().includes(q)),
            news: newsPages.filter((n) => n.slug.toLowerCase().includes(q) || n.title.toLowerCase().includes(q)),
        }
    }, [search, newsPages])

    const totalEdits = Object.values(editsCount).reduce((sum, count) => sum + count, 0)
    const editedPages = Object.values(editsCount).filter((count) => count > 0).length

    const openPage = (page) => {
        router.push(page.type === "news"
            ? `/admin/visual-editor/news/${encodeURIComponent(page.slug)}`
            : `/admin/visual-editor/${encodeURIComponent(page.slug)}`)
    }

    return (
        <div className="admin-page ve-index-page" dir="rtl">
            <header className="ve-index-hero">
                <div className="ve-index-nav">
                    <button className="admin-btn ghost" onClick={() => router.push("/admin")}>
                        <FiArrowLeft /> بازگشت به پنل
                    </button>
                    <a className="admin-btn ghost" href="/fa/products/لیزر-تگ" target="_blank" rel="noreferrer">
                        <FiExternalLink /> مشاهده نمونه صفحه
                    </a>
                </div>
                <div className="ve-index-title">
                    <span className="ve-index-mark"><FiEdit3 /></span>
                    <div>
                        <h1>ویرایش بصری صفحات</h1>
                        <p>محصولات و خبرهای هاردکدد را در صفحه واقعی ببینید، روی متن یا تصویر کلیک کنید و تغییرات را ذخیره کنید.</p>
                    </div>
                </div>
                <div className="ve-index-stats">
                    <div><strong>{pages.length}</strong><span>صفحه قابل ویرایش</span></div>
                    <div><strong>{editedPages}</strong><span>صفحه ویرایش‌شده</span></div>
                    <div><strong>{totalEdits}</strong><span>تغییر ذخیره‌شده</span></div>
                </div>
            </header>

            <section className="ve-index-tools">
                <div className="ve-index-search">
                    <FiSearch />
                    <input type="text" placeholder="جستجوی محصول یا خبر..." value={search} onChange={(e) => setSearch(e.target.value)} />
                </div>
                <div className="ve-index-note">
                    <FiType /> متن‌ها و <FiImage /> تصویرها مستقیم روی صفحه ویرایش می‌شوند.
                </div>
            </section>

            {loading ? (
                <div className="ve-index-loading"><FiLoader className="spin" /> در حال خواندن وضعیت ویرایش‌ها...</div>
            ) : (
                <>
                    <section className="ve-section-head"><FiEdit3 /><h2>محصولات</h2></section>
                    <section className="ve-product-grid">
                        {filtered.products.map((page) => (
                            <PageCard key={page.slug} page={page} count={editsCount[`${page.type}:${page.slug}`] || 0} onOpen={() => openPage(page)} />
                        ))}
                    </section>

                    <section className="ve-section-head"><FiFileText /><h2>خبرهای هاردکدد</h2></section>
                    <section className="ve-product-grid">
                        {filtered.news.map((page) => (
                            <PageCard key={page.slug} page={page} count={editsCount[`${page.type}:${page.slug}`] || 0} onOpen={() => openPage(page)} />
                        ))}
                    </section>
                </>
            )}
        </div>
    )
}
