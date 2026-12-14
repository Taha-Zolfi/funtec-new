"use client"

import React, { useEffect, useMemo, useRef, useState } from "react"
import {
    FiAlertCircle, FiCheck, FiEdit3, FiExternalLink, FiImage, FiLayers,
    FiLoader, FiMousePointer, FiRefreshCw, FiSave, FiSearch, FiTrash2,
    FiType, FiUploadCloud, FiX
} from "react-icons/fi"
import { api } from "@/lib/api"
import { VISUAL_EDITOR_SCRIPT } from "../visual-editor/injectScript"

const LOCALES = [
    { code: "fa", label: "فارسی" },
    { code: "en", label: "English" },
    { code: "ar", label: "العربية" },
]

const ENTITY_TYPE = "visual"

function buildPublicPageUrl(slug, locale, pageType = "product") {
    const safeSlug = encodeURIComponent(decodeURIComponent(slug || ""))
    return pageType === "news"
        ? `/${locale || "fa"}/news/${safeSlug}`
        : `/${locale || "fa"}/products/${safeSlug}`
}

function buildEditorPageUrl(slug, locale, pageType = "product") {
    return `${buildPublicPageUrl(slug, locale, pageType)}?visualEditor=1`
}

function editArrayToMap(arr = []) {
    const map = {}
    for (const e of arr) {
        if (!e?.id) continue
        map[e.id] = {
            id: e.id,
            selector: e.selector,
            fingerprint: e.fingerprint,
            value: e.value,
            type: e.type,
        }
    }
    return map
}

function ItemRow({ item, onChange, onPickImage, onJump }) {
    const isImage = item.type === "image"
    const changed = item.dirty || item.value !== undefined
    const displayValue = item.value !== undefined ? item.value : item.preview

    return (
        <div className={"vpe-item" + (item.selected ? " selected" : "") + (changed ? " dirty" : "")}>
            <div className="vpe-item-head">
                <span className="vpe-item-tag">
                    {isImage ? <FiImage /> : <FiType />}
                    <code>{isImage ? "تصویر" : "متن"}</code>
                </span>
                <button type="button" className="vpe-item-jump" onClick={() => onJump(item.id)} title="نمایش در صفحه">
                    <FiExternalLink />
                </button>
            </div>

            {isImage ? (
                <div className="vpe-item-image">
                    <img src={item.value !== undefined ? item.value : item.src} alt="" />
                    <div className="vpe-item-image-actions">
                        <button type="button" className="vpe-mini" onClick={() => onPickImage(item.id)}>
                            <FiUploadCloud /> تغییر عکس
                        </button>
                        {item.value !== undefined && (
                            <button type="button" className="vpe-mini danger" onClick={() => onChange(item.id, undefined, "image")}>
                                <FiTrash2 /> بازگشت
                            </button>
                        )}
                    </div>
                </div>
            ) : (
                <textarea
                    className="vpe-item-textarea"
                    value={displayValue || ""}
                    onChange={(e) => onChange(item.id, e.target.value, "text")}
                    rows={Math.max(2, Math.min(7, Math.ceil((displayValue || "").length / 58)))}
                />
            )}

            <div className="vpe-item-preview" title={item.preview}>
                {isImage ? (item.alt || "بدون متن جایگزین") : (item.preview || "بدون متن")}
            </div>
        </div>
    )
}

export default function VisualPageEditor({ slug, initialLocale = "fa", pageType = "product" }) {
    const [locale, setLocale] = useState(initialLocale)
    const [mode, setMode] = useState("view")
    const [items, setItems] = useState([])
    const [edits, setEdits] = useState({})
    const [iframeReady, setIframeReady] = useState(false)
    const [loading, setLoading] = useState(false)
    const [saving, setSaving] = useState(false)
    const [savedAt, setSavedAt] = useState(null)
    const [error, setError] = useState(null)
    const [search, setSearch] = useState("")
    const [activeId, setActiveId] = useState(null)
    const iframeRef = useRef(null)
    const fileInputRef = useRef(null)
    const fileTargetRef = useRef(null)
    const skipNextApplyRef = useRef(false)

    const entitySlug = `${pageType}:${slug}`
    const publicPageUrl = useMemo(() => buildPublicPageUrl(slug, locale, pageType), [slug, locale, pageType])
    const pageUrl = useMemo(() => buildEditorPageUrl(slug, locale, pageType), [slug, locale, pageType])

    const postToChild = (msg) => {
        const win = iframeRef.current?.contentWindow
        if (win) win.postMessage({ source: "visual-editor-parent", ...msg }, "*")
    }

    const injectEditorScript = () => {
        try {
            const doc = iframeRef.current?.contentDocument
            if (!doc || doc.__visualEditorInjected) return false
            doc.__visualEditorInjected = true
            const script = doc.createElement("script")
            script.textContent = VISUAL_EDITOR_SCRIPT
            ;(doc.head || doc.documentElement).appendChild(script)
            return true
        } catch (err) {
            setError(err?.message || "خطا در اتصال ادیتور به صفحه محصول")
            return false
        }
    }

    useEffect(() => {
        if (!slug) return
        setLoading(true)
        setError(null)
        api.adminGetPageContent({ entityType: ENTITY_TYPE, entitySlug, locale })
            .then((json) => {
                const row = (json?.items || []).find((r) => r.locale === locale)
                const data = typeof row?.data === "string" ? JSON.parse(row.data) : row?.data
                setEdits(editArrayToMap(data?.edits || []))
            })
            .catch((e) => setError(e?.message || "خطا در بارگذاری تغییرات"))
            .finally(() => setLoading(false))
    }, [slug, locale, entitySlug])

    const onIframeLoad = () => {
        setIframeReady(false)
        setItems([])
        setTimeout(() => {
            injectEditorScript()
            postToChild({ type: "SET_MODE", mode })
            postToChild({ type: "APPLY_EDITS", edits })
            postToChild({ type: "SCAN" })
        }, 120)
    }

    useEffect(() => {
        const onMessage = (e) => {
            const msg = e.data || {}
            if (msg.source !== "visual-editor-child") return
            if (msg.type === "READY" || msg.type === "PONG") {
                setIframeReady(true)
                postToChild({ type: "SET_MODE", mode })
                postToChild({ type: "APPLY_EDITS", edits })
                postToChild({ type: "SCAN" })
            } else if (msg.type === "SCAN_RESULT") {
                setItems((msg.items || []).map((it) => ({
                    ...it,
                    selected: it.id === activeId,
                    value: edits[it.id]?.value,
                    dirty: !!edits[it.id],
                })))
            } else if (msg.type === "EDIT_CHANGED") {
                const edit = msg.edit || msg
                if (!edit?.id) return
                skipNextApplyRef.current = true
                setEdits((prev) => ({ ...prev, [edit.id]: { ...edit, dirty: true } }))
                setItems((prev) => prev.map((it) => it.id === edit.id ? { ...it, dirty: true, value: edit.value } : it))
            } else if (msg.type === "EDIT_IMAGE_CLICK") {
                fileTargetRef.current = msg.id
                fileInputRef.current?.click()
            } else if (msg.type === "SELECTED") {
                setActiveId(msg.id)
                setItems((prev) => prev.map((it) => ({ ...it, selected: it.id === msg.id })))
            } else if (msg.type === "INJECT_ERROR") {
                setError(msg.message || "خطا در اجرای ویرایشگر داخل صفحه")
            }
        }
        window.addEventListener("message", onMessage)
        return () => window.removeEventListener("message", onMessage)
    }, [mode, edits, activeId])

    useEffect(() => {
        if (iframeReady) postToChild({ type: "SET_MODE", mode })
    }, [mode, iframeReady])

    useEffect(() => {
        if (!iframeReady) return
        if (skipNextApplyRef.current) {
            skipNextApplyRef.current = false
            return
        }
        postToChild({ type: "APPLY_EDITS", edits })
    }, [edits, iframeReady])

    useEffect(() => {
        setIframeReady(false)
        setItems([])
    }, [pageUrl])

    const onItemChange = (id, value, type) => {
        setEdits((prev) => {
            const existing = prev[id] || items.find((it) => it.id === id) || {}
            if (value === undefined) {
                const next = { ...prev }
                delete next[id]
                return next
            }
            return { ...prev, [id]: { ...existing, id, value, type, dirty: true } }
        })
        setItems((prev) => prev.map((it) => it.id === id ? { ...it, dirty: value !== undefined, value, type } : it))
    }

    const handleFile = async (e) => {
        const file = e.target.files?.[0]
        e.target.value = ""
        const targetId = fileTargetRef.current
        if (!file || !targetId) return
        try {
            const data = await api.uploadFile(file)
            const url = data?.url || data?.path
            if (url) onItemChange(targetId, url, "image")
        } catch (err) {
            setError(err?.message || "خطا در آپلود تصویر")
        }
    }

    const onJump = (id) => {
        setActiveId(id)
        setItems((prev) => prev.map((it) => ({ ...it, selected: it.id === id })))
        postToChild({ type: "FOCUS_ITEM", id })
    }

    const save = async () => {
        setSaving(true)
        setError(null)
        try {
            const editArr = Object.entries(edits)
                .filter(([, v]) => v && v.value !== undefined)
                .map(([id, v]) => ({
                    id,
                    selector: v.selector,
                    fingerprint: v.fingerprint,
                    value: v.value,
                    type: v.type,
                }))
            await api.adminSavePageContent(ENTITY_TYPE, entitySlug, locale, { edits: editArr })
            setSavedAt(new Date())
            setItems((prev) => prev.map((it) => it.dirty ? { ...it, dirty: false } : it))
            setEdits(editArrayToMap(editArr))
        } catch (e) {
            setError(e?.message || "خطا در ذخیره تغییرات")
        } finally {
            setSaving(false)
        }
    }

    const reset = async () => {
        if (!confirm("تغییرات این صفحه حذف شود؟")) return
        setSaving(true)
        try {
            await api.adminDeletePageContent({ entityType: ENTITY_TYPE, entitySlug, locale })
            setEdits({})
            postToChild({ type: "APPLY_EDITS", edits: {} })
            postToChild({ type: "SCAN" })
            setSavedAt(new Date())
        } catch (e) {
            setError(e?.message || "خطا در بازنشانی تغییرات")
        } finally {
            setSaving(false)
        }
    }

    const visibleItems = useMemo(() => {
        const q = search.trim().toLowerCase()
        if (!q) return items
        return items.filter((it) => {
            const v = (it.value !== undefined ? it.value : it.preview) || ""
            return v.toLowerCase().includes(q) || (it.tag || "").toLowerCase().includes(q)
        })
    }, [items, search])

    const dirtyCount = Object.keys(edits).length
    const textCount = items.filter((i) => i.type === "text").length
    const imageCount = items.filter((i) => i.type === "image").length
    const appliedCount = visibleItems.filter((it) => edits[it.id]).length

    return (
        <div className="vpe-root" dir="rtl">
            <div className="vpe-toolbar">
                <div className="vpe-toolbar-left">
                    <div className="vpe-brand">
                        <span className="vpe-brand-icon"><FiLayers /></span>
                        <div>
                            <h2>ویرایش بصری محصول</h2>
                            <span>صفحه واقعی را ببینید، روی متن یا تصویر کلیک کنید و تغییر بدهید.</span>
                        </div>
                    </div>
                    <span className="vpe-toolbar-slug">{decodeURIComponent(slug || "")}</span>
                </div>

                <div className="vpe-toolbar-right">
                    <select value={locale} onChange={(e) => setLocale(e.target.value)} className="vpe-select">
                        {LOCALES.map((l) => <option key={l.code} value={l.code}>{l.label}</option>)}
                    </select>
                    <button type="button" className={"vpe-btn " + (mode === "edit" ? "primary" : "ghost")} onClick={() => setMode(mode === "edit" ? "view" : "edit")}>
                        {mode === "edit" ? <><FiX /> پایان ویرایش</> : <><FiEdit3 /> حالت ویرایش</>}
                    </button>
                    <button type="button" className="vpe-btn ghost icon-only" onClick={() => postToChild({ type: "SCAN" })} title="اسکن دوباره">
                        <FiRefreshCw />
                    </button>
                    <a className="vpe-btn ghost" href={publicPageUrl} target="_blank" rel="noreferrer">
                        <FiExternalLink /> تب جدید
                    </a>
                    <button type="button" className="vpe-btn danger" onClick={reset} disabled={saving}>
                        <FiTrash2 /> بازنشانی
                    </button>
                    <button type="button" className="vpe-btn primary save" onClick={save} disabled={saving}>
                        {saving ? <><FiLoader className="spin" /> در حال ذخیره...</> : <><FiSave /> ذخیره ({dirtyCount})</>}
                    </button>
                </div>
            </div>

            {error && <div className="vpe-banner error"><FiAlertCircle /> {error}</div>}
            {savedAt && <div className="vpe-banner success"><FiCheck /> ذخیره شد {savedAt.toLocaleTimeString("fa-IR")}</div>}

            <div className="vpe-body">
                <main className="vpe-canvas-wrap">
                    <div className="vpe-canvas-top">
                        <span className={"vpe-mode-pill " + (mode === "edit" ? "active" : "")}>
                            <FiMousePointer /> {mode === "edit" ? "کلیک مستقیم فعال است" : "حالت مشاهده"}
                        </span>
                        <span>{appliedCount} تغییر فعال از {visibleItems.length} مورد</span>
                    </div>
                    <div className={"vpe-canvas" + (mode === "edit" ? " editing" : "")}>
                        {!iframeReady && (
                            <div className="vpe-canvas-loading">
                                <FiLoader className="spin" /> در حال آماده‌سازی صفحه...
                            </div>
                        )}
                        <iframe key={pageUrl} ref={iframeRef} src={pageUrl} title="visual-editor-frame" onLoad={onIframeLoad} />
                    </div>
                    <div className="vpe-canvas-hint">
                        {mode === "edit" ? (
                            <><FiMousePointer /> روی متن کلیک کنید و تایپ کنید. روی تصویر کلیک کنید تا عکس عوض شود. <kbd>Esc</kbd> لغو ادیت متن.</>
                        ) : (
                            <>برای کلیک و ویرایش مستقیم، دکمه «حالت ویرایش» را بزنید.</>
                        )}
                    </div>
                </main>

                <aside className="vpe-side">
                    <div className="vpe-side-head">
                        <h3>موارد قابل ویرایش</h3>
                        <div className="vpe-search">
                            <FiSearch />
                            <input placeholder="جستجو در متن‌ها و تصویرها..." value={search} onChange={(e) => setSearch(e.target.value)} />
                        </div>
                        <div className="vpe-side-stats">
                            <span><FiType /> {textCount} متن</span>
                            <span><FiImage /> {imageCount} عکس</span>
                        </div>
                    </div>

                    <div className="vpe-list">
                        {loading && <div className="vpe-empty"><FiLoader className="spin" /> در حال بارگذاری...</div>}
                        {!loading && visibleItems.length === 0 && (
                            <div className="vpe-empty">
                                {items.length === 0 ? "هنوز مورد قابل ویرایشی پیدا نشد." : "نتیجه‌ای پیدا نشد."}
                            </div>
                        )}
                        {visibleItems.map((it) => (
                            <ItemRow
                                key={it.id}
                                item={it}
                                onChange={onItemChange}
                                onPickImage={(id) => {
                                    fileTargetRef.current = id
                                    fileInputRef.current?.click()
                                }}
                                onJump={onJump}
                            />
                        ))}
                    </div>
                </aside>
            </div>

            <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFile} style={{ display: "none" }} />
        </div>
    )
}
