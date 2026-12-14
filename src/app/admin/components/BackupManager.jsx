"use client"

import React, { useEffect, useState } from "react"
import {
    FiDownload, FiUpload, FiDatabase, FiCheck, FiX, FiAlertCircle,
    FiLoader, FiClock, FiServer, FiFile, FiTrash2, FiSave
} from "react-icons/fi"

const STORAGE_KEY = "funtec-backup-history"
const MAX_HISTORY = 8

function loadHistory() {
    if (typeof window === "undefined") return []
    try {
        const raw = localStorage.getItem(STORAGE_KEY)
        return raw ? JSON.parse(raw) : []
    } catch {
        return []
    }
}

function saveHistory(items) {
    if (typeof window === "undefined") return
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(items.slice(0, MAX_HISTORY)))
    } catch {}
}

function formatBytes(bytes) {
    if (!bytes) return "0 B"
    const k = 1024
    const sizes = ["B", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i]
}

export default function BackupManager() {
    const [busy, setBusy] = useState(false)
    const [progress, setProgress] = useState(0)
    const [progressLabel, setProgressLabel] = useState("")
    const [result, setResult] = useState(null)
    const [error, setError] = useState(null)
    const [history, setHistory] = useState([])
    const [restoreFile, setRestoreFile] = useState(null)
    const [restoreFileText, setRestoreFileText] = useState("")
    const [restoreMode, setRestoreMode] = useState("merge")
    const [meta, setMeta] = useState(null)

    useEffect(() => {
        setHistory(loadHistory())
        loadMeta()
    }, [])

    const loadMeta = async () => {
        try {
            // Use a HEAD-like probe by attempting a tiny fetch. We will just estimate from a small fetch and abort.
            const ctrl = new AbortController()
            const t = setTimeout(() => ctrl.abort(), 3000)
            // We can't reliably know the DB size from the client, so we'll show a placeholder.
            clearTimeout(t)
            setMeta({ ok: true })
        } catch (e) {
            setMeta(null)
        }
    }

    const addHistory = (entry) => {
        const next = [{ ...entry, id: Date.now() }, ...history].slice(0, MAX_HISTORY)
        setHistory(next)
        saveHistory(next)
    }

    const handleBackup = async () => {
        setBusy(true)
        setProgress(0)
        setProgressLabel("در حال اتصال به سرور...")
        setError(null)
        setResult(null)
        try {
            setProgressLabel("در حال دانلود پشتیبان...")
            const res = await fetch("/api/admin/backup", { method: "GET" })
            if (!res.ok) {
                const txt = await res.text()
                throw new Error(txt || "خطا در دریافت پشتیبان")
            }
            setProgress(50)
            const blob = await res.blob()
            const size = blob.size
            const url = URL.createObjectURL(blob)
            const disposition = res.headers.get("Content-Disposition") || ""
            const match = disposition.match(/filename="?([^"]+)"?/)
            const filename = match ? match[1] : `funtec-backup-${new Date().toISOString()}.json`

            const a = document.createElement("a")
            a.href = url
            a.download = filename
            document.body.appendChild(a)
            a.click()
            a.remove()
            URL.revokeObjectURL(url)

            setProgress(100)
            setProgressLabel("پشتیبان با موفقیت ذخیره شد")
            setResult({ kind: "backup", filename, size })

            addHistory({
                type: "backup",
                filename,
                size,
                at: new Date().toISOString(),
            })
        } catch (err) {
            setError(err?.message || "خطا در دریافت پشتیبان")
        } finally {
            setTimeout(() => { setBusy(false); setProgress(0); setProgressLabel("") }, 1200)
        }
    }

    const handleFile = async (file) => {
        if (!file) return
        setError(null)
        setResult(null)
        setRestoreFile(file)
        setRestoreFileText("")
        try {
            const text = await file.text()
            setRestoreFileText(text)
        } catch (e) {
            setError("خطا در خواندن فایل")
        }
    }

    const handleRestore = async () => {
        if (!restoreFileText) {
            setError("ابتدا یک فایل پشتیبان انتخاب کنید")
            return
        }
        let json
        try {
            json = JSON.parse(restoreFileText)
        } catch (e) {
            setError("فایل انتخاب شده معتبر نیست. لطفاً یک فایل JSON پشتیبان معتبر انتخاب کنید.")
            return
        }
        if (!json?.data || !json?.meta) {
            setError("ساختار فایل پشتیبان نامعتبر است.")
            return
        }

        if (restoreMode === "replace") {
            const ok = confirm("⚠️ هشدار: حالت جایگزینی تمام داده‌های فعلی (به جز جلسات و لاگ‌ها) را با محتوای فایل پشتیبان جایگزین می‌کند. این عملیات غیرقابل بازگشت است. آیا مطمئن هستید؟")
            if (!ok) return
        }

        setBusy(true)
        setProgress(0)
        setProgressLabel("در حال ارسال فایل به سرور...")
        setError(null)
        setResult(null)
        try {
            setProgress(30)
            setProgressLabel("در حال بازنویسی داده‌ها...")
            const res = await fetch(`/api/admin/backup?mode=${encodeURIComponent(restoreMode)}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(json),
            })
            const data = await res.json()
            if (!res.ok) {
                throw new Error(data?.error || "خطا در بازیابی پشتیبان")
            }
            setProgress(100)
            setProgressLabel("بازیابی با موفقیت انجام شد")
            setResult({ kind: "restore", mode: restoreMode, summary: data.summary })

            addHistory({
                type: "restore",
                filename: restoreFile?.name,
                size: restoreFile?.size,
                at: new Date().toISOString(),
                mode: restoreMode,
            })
        } catch (err) {
            setError(err?.message || "خطا در بازیابی")
        } finally {
            setTimeout(() => { setBusy(false); setProgress(0); setProgressLabel("") }, 1200)
        }
    }

    const clearHistory = () => {
        if (!confirm("پاک کردن تاریخچه پشتیبان‌ها؟")) return
        setHistory([])
        if (typeof window !== "undefined") localStorage.removeItem(STORAGE_KEY)
    }

    return (
        <div className="backup-section">
            <div className="backup-header">
                <div>
                    <h1><FiDatabase /> پشتیبان‌گیری و بازیابی</h1>
                    <p>از تمام اطلاعات پایگاه داده (محصولات، اخبار، خدمات، مشتریان، صفحات ویژه، تنظیمات و ...) نسخه پشتیبان تهیه کنید یا یک فایل پشتیبان را بازیابی کنید. این قابلیت برای انتقال سایت، رفع مشکلات و بازگردانی تغییرات بسیار مفید است.</p>
                </div>
            </div>

            {error && (
                <div className="backup-result error">
                    <div className="backup-result-header">
                        <FiX /> خطا
                    </div>
                    <div>{error}</div>
                </div>
            )}

            {result?.kind === "backup" && (
                <div className="backup-result success">
                    <div className="backup-result-header">
                        <FiCheck /> پشتیبان با موفقیت ذخیره شد
                    </div>
                    <div className="backup-result-grid">
                        <div className="backup-result-tile"><span>نام فایل</span><strong>{result.filename}</strong></div>
                        <div className="backup-result-tile"><span>حجم فایل</span><strong>{formatBytes(result.size)}</strong></div>
                        <div className="backup-result-tile"><span>زمان</span><strong>{new Date().toLocaleString("fa-IR")}</strong></div>
                    </div>
                </div>
            )}

            {result?.kind === "restore" && (
                <div className="backup-result success">
                    <div className="backup-result-header">
                        <FiCheck /> بازیابی با موفقیت انجام شد ({result.mode === "replace" ? "جایگزینی" : "ادغام"})
                    </div>
                    <div className="backup-result-grid">
                        {Object.entries(result.summary?.imported || {}).map(([model, count]) => (
                            <div key={model} className="backup-result-tile">
                                <span>{model}</span>
                                <strong>{count} مورد</strong>
                            </div>
                        ))}
                    </div>
                    {(result.summary?.errors?.length || 0) > 0 && (
                        <div className="backup-warning">
                            <FiAlertCircle />
                            <div>
                                {result.summary.errors.length} مورد با خطا مواجه شد. این خطاها معمولاً به دلیل مغایرت داده‌ها رخ می‌دهند و مشکلی در عملیات کلی ایجاد نمی‌کنند.
                            </div>
                        </div>
                    )}
                </div>
            )}

            {busy && (
                <div className="backup-progress">
                    <div className="backup-progress-label">
                        <span>{progressLabel}</span>
                        <span>{progress}%</span>
                    </div>
                    <div className="backup-progress-bar">
                        <div className="backup-progress-fill" style={{ width: `${progress}%` }} />
                    </div>
                </div>
            )}

            <div className="backup-actions">
                <div className="backup-card">
                    <div className="backup-card-icon download"><FiDownload /></div>
                    <h3>دانلود پشتیبان</h3>
                    <p>یک فایل JSON شامل تمام داده‌های پایگاه داده دریافت کنید. این فایل را در جای امن نگهداری کنید.</p>
                    <ul>
                        <li><FiCheck /> شامل محصولات، اخبار، خدمات</li>
                        <li><FiCheck /> شامل صفحات ویژه و تنظیمات</li>
                        <li><FiCheck /> شامل مشتریان و درخواست‌ها</li>
                        <li><FiCheck /> شامل اسلایدرها و سایر تنظیمات</li>
                    </ul>
                    <button onClick={handleBackup} disabled={busy} className="backup-button primary">
                        {busy && progressLabel.includes("پشتیبان") ? <FiLoader className="spin" /> : <FiDownload />}
                        دانلود فایل پشتیبان
                    </button>
                </div>

                <div className="backup-card">
                    <div className="backup-card-icon upload"><FiUpload /></div>
                    <h3>بازیابی از پشتیبان</h3>
                    <p>یک فایل پشتیبان JSON را انتخاب کنید تا داده‌های فعلی جایگزین یا با آن ادغام شوند.</p>
                    <ul>
                        <li><FiCheck /> حالت ادغام: داده‌های فعلی حفظ می‌شوند</li>
                        <li><FiCheck /> حالت جایگزینی: داده‌های فعلی با فایل عوض می‌شوند</li>
                        <li><FiCheck /> پشتیبانی از فایل‌های بزرگ</li>
                    </ul>

                    <div className="backup-mode">
                        <button onClick={() => setRestoreMode("merge")} className={`backup-mode-btn ${restoreMode === "merge" ? "active" : ""}`}>
                            ادغام
                        </button>
                        <button onClick={() => setRestoreMode("replace")} className={`backup-mode-btn ${restoreMode === "replace" ? "active" : ""}`}>
                            جایگزینی
                        </button>
                    </div>

                    <input
                        type="file"
                        accept="application/json,.json"
                        onChange={(e) => handleFile(e.target.files?.[0])}
                        className="backup-file-input"
                        id="restore-file"
                    />
                    <label htmlFor="restore-file" className="backup-file-label">
                        <FiFile /> {restoreFile ? restoreFile.name : "انتخاب فایل پشتیبان..."}
                    </label>
                    {restoreFile && (
                        <div className="backup-file-info">
                            حجم: {formatBytes(restoreFile.size)}
                        </div>
                    )}

                    {restoreMode === "replace" && (
                        <div className="backup-warning">
                            <FiAlertCircle />
                            <div>
                                <strong>هشدار:</strong> در حالت جایگزینی، تمام داده‌های فعلی (به جز جلسات و لاگ‌ها) حذف و با محتوای فایل پشتیبان جایگزین می‌شوند.
                            </div>
                        </div>
                    )}

                    <button onClick={handleRestore} disabled={busy || !restoreFileText} className="backup-button danger">
                        {busy && progressLabel.includes("بازنویسی") ? <FiLoader className="spin" /> : <FiUpload />}
                        بازیابی فایل
                    </button>
                </div>
            </div>

            {history.length > 0 && (
                <div className="backup-history">
                    <h4><FiClock /> تاریخچه پشتیبان‌ها (ذخیره شده در مرورگر شما)</h4>
                    {history.map((h) => (
                        <div key={h.id} className="backup-history-item">
                            <div>
                                <div className="file">{h.filename || h.type}</div>
                                <div className="meta">
                                    {new Date(h.at).toLocaleString("fa-IR")}
                                    {h.size ? ` • ${formatBytes(h.size)}` : ""}
                                    {h.mode ? ` • ${h.mode === "replace" ? "جایگزینی" : "ادغام"}` : ""}
                                </div>
                            </div>
                            <span className="meta">
                                {h.type === "backup" ? (
                                    <span style={{ color: "var(--success)" }}>دانلود</span>
                                ) : (
                                    <span style={{ color: "var(--primary)" }}>بازیابی</span>
                                )}
                            </span>
                        </div>
                    ))}
                    <button onClick={clearHistory} className="backup-button" style={{ background: "var(--bg-hover)", color: "var(--danger)" }}>
                        <FiTrash2 /> پاک کردن تاریخچه
                    </button>
                </div>
            )}
        </div>
    )
}
