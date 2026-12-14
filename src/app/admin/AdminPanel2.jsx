"use client"

import "./AdminPanel2.css"
import React, { useState, useEffect, useCallback } from "react"
import { api } from "@/lib/api"
import { videoPosterUrl } from "@/lib/staticContent"
import RichTextEditor from "./components/RichTextEditor"
import HeroSlideEditor from "./components/HeroSlideEditor"
import HardcodedContentManager from "./components/HardcodedContentManager"
import BackupManager from "./components/BackupManager"
import {
  FiGrid, FiPackage, FiFileText, FiBriefcase, FiRotateCw, FiClock, FiLogOut,
  FiPlus, FiEdit, FiTrash2, FiUploadCloud, FiX, FiCheckCircle, FiLoader,
  FiMenu, FiSave, FiSearch, FiPhone, FiZap, FiTrendingUp, FiUsers, FiActivity,
  FiEye, FiSettings, FiFilter, FiMoreVertical, FiChevronRight, FiImage, FiArrowRight,
  FiUser, FiMail, FiMapPin, FiEyeOff, FiMove, FiCopy, FiRefreshCw, FiList,
  FiGlobe, FiInfo, FiPaperclip, FiMonitor, FiDatabase, FiLayout, FiEdit3, FiVideo
} from "react-icons/fi";
import CustomerManager from "./components/CustomerManager"

const slugify = (text) =>
  (text || "")
    .toString()
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, "-")
    .replace(/[^؀-ۿa-z0-9-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")

// ============================================================================
// CORE HOOKS
// ============================================================================
const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState(null)
  const [permissions, setPermissions] = useState([])

  useEffect(() => {
    const loadSession = async () => {
      try {
        const res = await fetch('/api/admin/auth/me')
        if (!res.ok) {
          setIsAuthenticated(false)
          setUser(null)
          setPermissions([])
          return
        }
        const data = await res.json()
        setIsAuthenticated(true)
        setUser(data.user || null)
        setPermissions(Array.isArray(data.permissions) ? data.permissions : [])
      } catch (err) {
        setIsAuthenticated(false)
        setUser(null)
        setPermissions([])
      } finally {
        setLoading(false)
      }
    }
    loadSession()
  }, [])

  const login = async (username, password) => {
    try {
      const res = await fetch('/api/admin/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        return { ok: false, error: data.error || 'unknown' }
      }
      setIsAuthenticated(true)
      setUser(data.user || null)
      setPermissions(Array.isArray(data.permissions) ? data.permissions : [])
      return { ok: true }
    } catch (err) {
      return { ok: false, error: 'network' }
    }
  }

  const logout = async () => {
    try {
      await fetch('/api/admin/auth/logout', { method: 'POST' })
    } catch (err) { }
    setIsAuthenticated(false)
    setUser(null)
    setPermissions([])
  }

  return { isAuthenticated, loading, login, logout, user, permissions }
}

const useData = (permissions = []) => {
  const [data, setData] = useState({
    products: [],
    news: [],
    services: [],
    requests: [],
    phones: [],
    heroSlides: []
  })
  const [loading, setLoading] = useState(false)
  const can = (key) => permissions.includes(key)

  const [heroPage, setHeroPage] = useState("home")

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const [products, news, services, requests, phones, heroSlides] = await Promise.all([
        can('products:write') ? api.getProducts({ locale: 'fa' }).catch(() => []) : Promise.resolve([]),
        can('news:write') ? api.getNews({ locale: 'fa' }).catch(() => []) : Promise.resolve([]),
        can('services:write') ? fetch('/api/services?locale=fa&admin=1').then(r => r.json()).catch(() => []) : Promise.resolve([]),
        can('requests:manage') ? fetch('/api/simple-service-requests').then(r => r.json()).catch(() => []) : Promise.resolve([]),
        can('phones:manage') ? fetch('/api/admin/allowed-phones').then(r => r.json()).catch(() => []) : Promise.resolve([]),
        can('hero:write') ? fetch(`/api/hero-slides?locale=fa&includeInactive=true&page=${heroPage}`).then(r => r.json()).then(res => res.data || []).catch(() => []) : Promise.resolve([])
      ])
      setData({
        products: Array.isArray(products) ? products : [],
        news: Array.isArray(news) ? news : [],
        services: Array.isArray(services) ? services : [],
        requests: Array.isArray(requests) ? requests : [],
        phones: Array.isArray(phones) ? phones : [],
        heroSlides: Array.isArray(heroSlides) ? heroSlides : []
      })
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }, [permissions])

  return { data, loading, load, setData, heroPage, setHeroPage }
}

// ============================================================================
// LOGIN
// ============================================================================
const LoginScreen = ({ onLogin }) => {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [shake, setShake] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!username || !password) {
      setError('نام کاربری و رمز عبور را وارد کنید.')
      setShake(true)
      setTimeout(() => setShake(false), 500)
      return
    }
    const result = await onLogin(username, password)
    if (!result?.ok) {
      const messages = {
        'missing-credentials': 'نام کاربری و رمز عبور را وارد کنید.',
        'invalid-credentials': 'نام کاربری یا رمز عبور اشتباه است.',
        'network': 'خطا در ارتباط با سرور. دوباره تلاش کنید.'
      }
      setError(messages[result?.error] || 'ورود ناموفق بود.')
      setShake(true)
      setTimeout(() => setShake(false), 500)
    }
  }

  return (
    <div className="login-wrapper">
      <div className="login-bg"></div>
      <div className={`login-box ${shake ? 'shake' : ''}`}>
        <div className="login-icon">FT</div>
        <h1>ورود به پنل مدیریت FunTec</h1>
        <p>برای ادامه وارد حساب کاربری ادمین شوید.</p>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <input
              type="text"
              placeholder="نام کاربری"
              value={username}
              onChange={(e) => { setUsername(e.target.value); setError("") }}
              autoComplete="username"
            />
          </div>
          <div className="input-group">
            <input
              type="password"
              placeholder="رمز عبور"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError("") }}
              autoComplete="current-password"
            />
          </div>
          {error && <div className="error-text">{error}</div>}
          <button type="submit" className="login-submit">
            <span>ورود</span>
            <FiArrowRight />
          </button>
        </form>
      </div>
    </div>
  )
}

// ============================================================================
// QUICK ACTIONS BAR
// ============================================================================
const QuickActions = ({ onAction, stats, can, onNav }) => (
  <div className="quick-actions">
    {can('products:write') && (
      <button className="qa-btn" onClick={() => onAction('products')}>
        <FiPlus />
        <span>محصول جدید</span>
      </button>
    )}
    {can('news:write') && (
      <button className="qa-btn" onClick={() => onAction('news')}>
        <FiPlus />
        <span>خبر جدید</span>
      </button>
    )}
    {can('services:write') && (
      <button className="qa-btn" onClick={() => onAction('services')}>
        <FiPlus />
        <span>خدمت جدید</span>
      </button>
    )}
    {onNav && (
      <button className="qa-btn" onClick={() => onNav('backup')}>
        <FiDatabase />
        <span>پشتیبان‌گیری</span>
      </button>
    )}
    {onNav && (
      <button className="qa-btn" onClick={() => window.open('/admin/visual-editor', '_blank')}>
        <FiEdit3 />
        <span>ویرایش بصری</span>
      </button>
    )}
    {can('requests:manage') && (
      <div className="qa-stats">
        <div className="qa-stat">
          <FiActivity />
          <span>درخواست‌ها: {stats.totalRequests || 0}</span>
        </div>
      </div>
    )}
  </div>
)

// ============================================================================
// IMAGE UPLOADER
// ============================================================================
const ImageUpload = ({ images = [], onChange, multiple = true }) => {
  const [uploading, setUploading] = useState(false)

  const upload = async (files) => {
    setUploading(true)
    try {
      const results = await Promise.all(Array.from(files).map(f => api.uploadFile(f)))
      onChange(multiple ? [...images, ...results.map(r => r.url)] : [results[0].url])
    } catch (err) {
      alert("خطا در آپلود")
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="img-upload-zone">
      <div className="img-previews">
        {images.map((url, i) => (
          <div key={i} className="img-prev">
            <img src={url} alt="" />
            <button onClick={() => onChange(images.filter((_, idx) => idx !== i))} className="img-del">
              <FiX />
            </button>
          </div>
        ))}
      </div>
      {(multiple || images.length === 0) && (
        <label className="img-add">
          <input type="file" multiple={multiple} accept="image/*,video/*" onChange={(e) => upload(e.target.files)} disabled={uploading} />
          {uploading ? <FiLoader className="spin" /> : <FiUploadCloud />}
          <span>{uploading ? "در حال آپلود..." : "افزودن فایل"}</span>
        </label>
      )}
    </div>
  )
}

const formatMB = (bytes) => bytes ? `${(bytes / 1048576).toFixed(1)} MB` : ""

const VideoUpload = ({ value = "", onChange }) => {
  const [uploading, setUploading] = useState(false)
  const [info, setInfo] = useState(null) // { url, poster, size, originalSize, compressed }

  const upload = async (files) => {
    const file = files?.[0]
    if (!file) return
    setUploading(true)
    try {
      const result = await api.uploadFile(file)
      onChange(result.url)
      setInfo(result)
    } catch (err) {
      alert("خطا در آپلود ویدیو")
    } finally {
      setUploading(false)
    }
  }

  const uploaded = info && info.url === value ? info : null

  return (
    <div className="img-upload-zone">
      <div className="img-previews">
        {value && (
          <div className="video-prev">
            <video src={value} poster={(uploaded && uploaded.poster) || videoPosterUrl(value)} controls preload="none" />
            <button onClick={() => onChange("")} className="img-del">
              <FiX />
            </button>
          </div>
        )}
      </div>
      {uploaded && (
        <div className="video-size-hint">
          {uploaded.compressed
            ? `✅ فشرده‌سازی شد: ${formatMB(uploaded.originalSize)} ← ${formatMB(uploaded.size)}`
            : formatMB(uploaded.size)}
        </div>
      )}
      {!value && (
        <label className="img-add">
          <input type="file" accept="video/*" onChange={(e) => upload(e.target.files)} disabled={uploading} />
          {uploading ? <FiLoader className="spin" /> : <FiVideo />}
          <span>{uploading ? "در حال آپلود و فشرده‌سازی..." : "افزودن ویدیو"}</span>
        </label>
      )}
    </div>
  )
}

// ============================================================================
// DYNAMIC FIELDS
// ============================================================================
const FieldList = ({ items = [], onChange, placeholder = "" }) => (
  <div className="field-list">
    {items.map((item, i) => (
      <div key={i} className="field-row">
        <input value={item} onChange={(e) => onChange(items.map((v, idx) => idx === i ? e.target.value : v))} placeholder={placeholder} />
        <button onClick={() => onChange(items.filter((_, idx) => idx !== i))} className="field-del"><FiTrash2 /></button>
      </div>
    ))}
    <button onClick={() => onChange([...items, ""])} className="field-add"><FiPlus /> افزودن مورد</button>
  </div>
)

// ============================================================================
// NAVBAR SIMPLE VIEW
// ============================================================================
const NavbarSimpleView = ({ items, onEdit, onDelete, onAddChild, level = 0 }) => {
  const getIcon = (name) => {
    const icons = {
      'home': '🏠',
      'products': '📦',
      'services': '⚙️',
      'about': 'ℹ️',
      'contact': '📞',
      'news': '📰'
    }
    return icons[name?.toLowerCase()] || '📄'
  }

  return (
    <div className={`navbar-simple-level ${level > 0 ? 'is-child' : ''}`}>
      {items.map(item => (
        <div key={item.id} className={`navbar-card ${!item.is_active ? 'inactive' : ''}`}>
          <div className="navbar-card-header">
            <div className="navbar-card-title">
              <span className="navbar-emoji">{getIcon(item.title)}</span>
              <div>
                <h4>{item.title || `منوی ${item.id}`}</h4>
                {item.href && <span className="navbar-link-preview">{item.href}</span>}
              </div>
            </div>
            {!item.is_active && (
              <span className="status-badge inactive">غیرفعال</span>
            )}
          </div>

          <div className="navbar-card-actions">
            <button onClick={() => onEdit(item)} className="action-btn primary">
              <FiEdit /> ویرایش
            </button>
            {level === 0 && (
              <button onClick={() => onAddChild(item)} className="action-btn success">
                <FiPlus /> زیرمنو
              </button>
            )}
            <button onClick={() => onDelete(item.id)} className="action-btn danger">
              <FiTrash2 /> حذف
            </button>
          </div>

          {item.children && item.children.length > 0 && (
            <div className="navbar-children">
              <div className="children-label">
                <FiChevronRight /> زیرمنوها ({item.children.length})
              </div>
              <NavbarSimpleView
                items={item.children}
                onEdit={onEdit}
                onDelete={onDelete}
                onAddChild={onAddChild}
                level={level + 1}
              />
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

// ============================================================================
// FULL SCREEN MODALS
// ============================================================================
const ProductEditor = ({ product, onClose, onSave }) => {
  const [lang, setLang] = useState("fa")
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    slug: "", images: [], background_video: "",
    translations: {
      fa: { name: "", short_description: "", full_description: "", features: [], specifications: [] },
      en: { name: "", short_description: "", full_description: "", features: [], specifications: [] },
      ar: { name: "", short_description: "", full_description: "", features: [], specifications: [] }
    }
  })

  useEffect(() => {
    const loadFullData = async () => {
      if (product?.id) {
        // حالت ویرایش: باید کل اطلاعات با همه translations رو بگیریم
        setLoading(true)
        try {
          const fullProduct = await api.getProduct(product.id)
          setForm({
            slug: fullProduct.slug || "",
            images: Array.isArray(fullProduct.images) ? fullProduct.images : [],
            background_video: fullProduct.background_video || "",
            translations: {
              fa: fullProduct.translations?.fa || { name: "", short_description: "", full_description: "", features: [], specifications: [] },
              en: fullProduct.translations?.en || { name: "", short_description: "", full_description: "", features: [], specifications: [] },
              ar: fullProduct.translations?.ar || { name: "", short_description: "", full_description: "", features: [], specifications: [] }
            }
          })
        } catch (err) {
          console.error("Error loading product:", err)
        } finally {
          setLoading(false)
        }
      } else {
        // حالت ایجاد جدید: خالی کردن form
        setForm({
          slug: "", images: [], background_video: "",
          translations: {
            fa: { name: "", short_description: "", full_description: "", features: [], specifications: [] },
            en: { name: "", short_description: "", full_description: "", features: [], specifications: [] },
            ar: { name: "", short_description: "", full_description: "", features: [], specifications: [] }
          }
        })
      }
    }
    loadFullData()
  }, [product])

  const update = (field, value) => {
    setForm(prev => ({
      ...prev,
      translations: {
        ...prev.translations,
        [lang]: { ...prev.translations[lang], [field]: value }
      }
    }))
  }

  if (loading) {
    return (
      <div className="fullscreen-modal">
        <div className="fsm-loading">
          <FiLoader className="spin" size={48} />
          <p>در حال بارگذاری اطلاعات...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="fullscreen-modal">
      <div className="fsm-header">
        <div className="fsm-title">
          <h2>{product?.id ? "ویرایش محصول" : "محصول جدید"}</h2>
          <div className="lang-pills">
            {["fa", "en", "ar"].map(l => (
              <button key={l} className={lang === l ? "active" : ""} onClick={() => setLang(l)}>
                {l === "fa" ? "FA" : l === "en" ? "EN" : "AR"}
              </button>
            ))}
          </div>
        </div>
        <div className="fsm-actions">
          <button onClick={onClose} className="fsm-btn secondary">لغو</button>
          <button
            onClick={() => {
              const slug = form.slug.trim() || slugify(form.translations.fa.name || form.translations.en.name)
              if (!slug) { alert("لطفاً نام محصول یا Slug را وارد کنید"); return }
              onSave(product?.id, { ...form, slug })
              onClose()
            }}
            className="fsm-btn primary"
          >
            <FiSave /> ذخیره
          </button>
        </div>
      </div>

      <div className="fsm-body">
        <div className="fsm-grid">
          <div className="fsm-main">
            <div className="form-card">
              <h3>اطلاعات محصول</h3>
              <input value={form.translations[lang].name} onChange={(e) => update("name", e.target.value)} placeholder="نام محصول *" className="form-input" />
              <textarea value={form.translations[lang].short_description} onChange={(e) => update("short_description", e.target.value)} placeholder="توضیح کوتاه" rows={3} className="form-textarea" />
              <div className="form-group">
                <label>توضیحات کامل</label>
                <RichTextEditor value={form.translations[lang].full_description} onChange={(v) => update("full_description", v)} />
              </div>
            </div>

            <div className="form-card">
              <h3>ویژگی‌ها و مشخصات</h3>
              <div className="form-group">
                <label>ویژگی‌ها</label>
                <FieldList items={form.translations[lang].features} onChange={(v) => update("features", v)} placeholder="ویژگی" />
              </div>
              <div className="form-group">
                <label>مشخصات فنی</label>
                <FieldList items={form.translations[lang].specifications} onChange={(v) => update("specifications", v)} placeholder="مشخصات" />
              </div>
            </div>
          </div>

          <div className="fsm-side">
            <div className="form-card">
              <h3>تنظیمات</h3>
              <input value={form.slug} onChange={(e) => setForm(p => ({ ...p, slug: e.target.value }))} placeholder="URL Slug" className="form-input" />
            </div>

            <div className="form-card">
              <h3>رسانه</h3>
              <div className="form-group">
                <label className="upload-label">📸 تصاویر محصول</label>
                <ImageUpload images={form.images} onChange={(v) => setForm(p => ({ ...p, images: v }))} multiple />
              </div>
              <div className="form-group">
                <label className="upload-label">🎬 ویدیوی پس‌زمینه</label>
                <ImageUpload images={form.background_video ? [form.background_video] : []} onChange={(v) => setForm(p => ({ ...p, background_video: v[0] || "" }))} multiple={false} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const NewsEditor = ({ item, onClose, onSave }) => {
  const [lang, setLang] = useState("fa")
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    slug: "", image: "", video: "", is_featured: false,
    translations: {
      fa: { title: "", excerpt: "", content: "" },
      en: { title: "", excerpt: "", content: "" },
      ar: { title: "", excerpt: "", content: "" }
    }
  })

  useEffect(() => {
    const loadFullData = async () => {
      if (item?.id) {
        // حالت ویرایش: باید کل اطلاعات با همه translations رو بگیریم
        setLoading(true)
        try {
          const fullNews = await api.getNewsItem(item.id)
          setForm({
            slug: fullNews.slug || "",
            image: fullNews.image || "",
            video: fullNews.video || "",
            is_featured: fullNews.is_featured || false,
            translations: {
              fa: fullNews.translations?.fa || { title: "", excerpt: "", content: "" },
              en: fullNews.translations?.en || { title: "", excerpt: "", content: "" },
              ar: fullNews.translations?.ar || { title: "", excerpt: "", content: "" }
            }
          })
        } catch (err) {
          console.error("Error loading news:", err)
        } finally {
          setLoading(false)
        }
      } else {
        // حالت ایجاد جدید: خالی کردن form
        setForm({
          slug: "", image: "", video: "", is_featured: false,
          translations: {
            fa: { title: "", excerpt: "", content: "" },
            en: { title: "", excerpt: "", content: "" },
            ar: { title: "", excerpt: "", content: "" }
          }
        })
      }
    }
    loadFullData()
  }, [item])

  const update = (field, value) => {
    setForm(prev => ({
      ...prev,
      translations: {
        ...prev.translations,
        [lang]: { ...prev.translations[lang], [field]: value }
      }
    }))
  }

  if (loading) {
    return (
      <div className="fullscreen-modal">
        <div className="fsm-loading">
          <FiLoader className="spin" size={48} />
          <p>در حال بارگذاری اطلاعات...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="fullscreen-modal">
      <div className="fsm-header">
        <div className="fsm-title">
          <h2>{item?.id ? "ویرایش خبر" : "خبر جدید"}</h2>
          <div className="lang-pills">
            {["fa", "en", "ar"].map(l => (
              <button key={l} className={lang === l ? "active" : ""} onClick={() => setLang(l)}>
                {l === "fa" ? "FA" : l === "en" ? "EN" : "AR"}
              </button>
            ))}
          </div>
        </div>
        <div className="fsm-actions">
          <button onClick={onClose} className="fsm-btn secondary">لغو</button>
          <button
            onClick={() => {
              const slug = form.slug.trim() || slugify(form.translations.fa.title || form.translations.en.title)
              if (!slug) { alert("لطفاً عنوان خبر یا Slug را وارد کنید"); return }
              onSave(item?.id, { ...form, slug })
              onClose()
            }}
            className="fsm-btn primary"
          >
            <FiSave /> ذخیره
          </button>
        </div>
      </div>

      <div className="fsm-body">
        <div className="fsm-grid">
          <div className="fsm-main">
            <div className="form-card">
              <input value={form.translations[lang].title} onChange={(e) => update("title", e.target.value)} placeholder="عنوان خبر *" className="form-input big" />
              <textarea value={form.translations[lang].excerpt} onChange={(e) => update("excerpt", e.target.value)} placeholder="خلاصه" rows={3} className="form-textarea" />
              <RichTextEditor value={form.translations[lang].content} onChange={(v) => update("content", v)} />
            </div>
          </div>

          <div className="fsm-side">
            <div className="form-card">
              <input value={form.slug} onChange={(e) => setForm(p => ({ ...p, slug: e.target.value }))} placeholder="URL Slug" className="form-input" />
              <label className="checkbox-field">
                <input type="checkbox" checked={form.is_featured} onChange={(e) => setForm(p => ({ ...p, is_featured: e.target.checked }))} />
                <span>خبر ویژه</span>
              </label>
            </div>
            <div className="form-card">
              <h3>تصویر</h3>
              <div className="form-group">
                <label className="upload-label">📸 تصویر شاخص خبر</label>
                <ImageUpload images={form.image ? [form.image] : []} onChange={(v) => setForm(p => ({ ...p, image: v[0] || "" }))} multiple={false} />
              </div>
            </div>
            <div className="form-card">
              <h3>ویدیو</h3>
              <div className="form-group">
                <label className="upload-label">🎬 ویدیوی خبر (اختیاری)</label>
                <VideoUpload value={form.video || ""} onChange={(v) => setForm(p => ({ ...p, video: v }))} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const PhoneEditor = ({ item, onClose, onSave }) => {
  const [form, setForm] = useState({
    phone: ""
  })

  useEffect(() => {
    if (item?.id) {
      // حالت ویرایش
      setForm({
        phone: item.phone || ""
      })
    } else {
      // حالت ایجاد جدید
      setForm({
        phone: ""
      })
    }
  }, [item])

  return (
    <div className="fullscreen-modal">
      <div className="fsm-header">
        <div className="fsm-title">
          <h2>{item?.id ? "ویرایش شماره مجاز" : "شماره مجاز جدید"}</h2>
        </div>
        <div className="fsm-actions">
          <button onClick={onClose} className="fsm-btn secondary">لغو</button>
          <button onClick={() => { onSave(item?.id, form); onClose() }} className="fsm-btn primary">
            <FiSave /> ذخیره
          </button>
        </div>
      </div>

      <div className="fsm-body">
        <div className="phone-form-center">
          <div className="form-card phone-card-form">
            <div className="phone-icon-big">
              <FiPhone size={64} />
            </div>
            <h3>شماره موبایل</h3>
            <p className="form-hint">شماره موبایل را با فرمت 09xxxxxxxxx وارد کنید</p>
            <input
              value={form.phone}
              onChange={(e) => setForm(p => ({ ...p, phone: e.target.value }))}
              placeholder="مثال: 09121234567"
              className="form-input big phone-input"
              type="tel"
              dir="ltr"
              maxLength={11}
            />
            <div className="phone-preview">
              {form.phone && (
                <div className="preview-badge">
                  <FiCheckCircle />
                  <span>شماره وارد شده: {form.phone}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}





const ServiceEditor = ({ service, onClose, onSave }) => {
  const [lang, setLang] = useState("fa")
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    images: [],
    translations: {
      fa: { name: "", description: "", features: [], benefits: [] },
      en: { name: "", description: "", features: [], benefits: [] },
      ar: { name: "", description: "", features: [], benefits: [] }
    }
  })

  useEffect(() => {
    const loadFullData = async () => {
      if (service?.id) {
        // حالت ویرایش: باید کل اطلاعات با همه translations رو بگیریم
        setLoading(true)
        try {
          const fullService = await api.getService(service.id)
          setForm({
            images: Array.isArray(fullService.images) ? fullService.images : [],
            translations: {
              fa: fullService.translations?.fa || { name: "", description: "", features: [], benefits: [] },
              en: fullService.translations?.en || { name: "", description: "", features: [], benefits: [] },
              ar: fullService.translations?.ar || { name: "", description: "", features: [], benefits: [] }
            }
          })
        } catch (err) {
          console.error("Error loading service:", err)
        } finally {
          setLoading(false)
        }
      } else {
        // حالت ایجاد جدید: خالی کردن form
        setForm({
          images: [],
          translations: {
            fa: { name: "", description: "", features: [], benefits: [] },
            en: { name: "", description: "", features: [], benefits: [] },
            ar: { name: "", description: "", features: [], benefits: [] }
          }
        })
      }
    }
    loadFullData()
  }, [service])

  const update = (field, value) => {
    setForm(prev => ({
      ...prev,
      translations: {
        ...prev.translations,
        [lang]: { ...prev.translations[lang], [field]: value }
      }
    }))
  }

  if (loading) {
    return (
      <div className="fullscreen-modal">
        <div className="fsm-loading">
          <FiLoader className="spin" size={48} />
          <p>در حال بارگذاری اطلاعات...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="fullscreen-modal">
      <div className="fsm-header">
        <div className="fsm-title">
          <h2>{service?.id ? "ویرایش خدمت" : "خدمت جدید"}</h2>
          <div className="lang-pills">
            {["fa", "en", "ar"].map(l => (
              <button key={l} className={lang === l ? "active" : ""} onClick={() => setLang(l)}>
                {l === "fa" ? "FA" : l === "en" ? "EN" : "AR"}
              </button>
            ))}
          </div>
        </div>
        <div className="fsm-actions">
          <button onClick={onClose} className="fsm-btn secondary">لغو</button>
          <button onClick={() => { onSave(service?.id, form); onClose() }} className="fsm-btn primary">
            <FiSave /> ذخیره
          </button>
        </div>
      </div>

      <div className="fsm-body">
        <div className="fsm-grid">
          <div className="fsm-main">
            <div className="form-card">
              <input value={form.translations[lang].name} onChange={(e) => update("name", e.target.value)} placeholder="نام خدمت *" className="form-input big" />
              <RichTextEditor value={form.translations[lang].description} onChange={(v) => update("description", v)} />
            </div>
            <div className="form-card">
              <h3>ویژگی‌ها</h3>
              <FieldList items={form.translations[lang].features} onChange={(v) => update("features", v)} placeholder="ویژگی" />
            </div>
            <div className="form-card">
              <h3>مزایا</h3>
              <FieldList items={form.translations[lang].benefits} onChange={(v) => update("benefits", v)} placeholder="مزیت" />
            </div>
          </div>

          <div className="fsm-side">
            <div className="form-card">
              <h3>تصاویر</h3>
              <div className="form-group">
                <label className="upload-label">📸 تصاویر خدمت</label>
                <ImageUpload images={form.images} onChange={(v) => setForm(p => ({ ...p, images: v }))} multiple />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ============================================================================
// MAIN PANEL
// ============================================================================
const AdminPanel2 = () => {
  const { isAuthenticated, loading: authLoading, login, logout, user, permissions } = useAuth()
  const { data, loading, load, setData, heroPage, setHeroPage } = useData(permissions)

  const hasPermission = (key) => permissions.includes(key)
  const [adminUsers, setAdminUsers] = useState([])
  const [rolesData, setRolesData] = useState({ roles: [], permissions: [] })
  const [auditLogs, setAuditLogs] = useState([])
  const [adminForm, setAdminForm] = useState({ username: "", display_name: "", password: "", role_ids: [] })
  const [roleForm, setRoleForm] = useState({ name: "", description: "", permission_keys: [] })
  const [savingAdmin, setSavingAdmin] = useState(false)
  const [savingRole, setSavingRole] = useState(false)

  const loadAdmins = useCallback(async () => {
    const res = await fetch('/api/admin/users')
    if (!res.ok) return
    const data = await res.json()
    setAdminUsers(Array.isArray(data) ? data : [])
  }, [])

  const loadRoles = useCallback(async () => {
    const res = await fetch('/api/admin/roles')
    if (!res.ok) return
    const data = await res.json()
    setRolesData(data || { roles: [], permissions: [] })
  }, [])

  const loadAudit = useCallback(async () => {
    const res = await fetch('/api/admin/audit?limit=100')
    if (!res.ok) return
    const data = await res.json()
    setAuditLogs(Array.isArray(data.logs) ? data.logs : [])
  }, [])

  const toggleNewUserRole = (roleId) => {
    setAdminForm(prev => ({
      ...prev,
      role_ids: prev.role_ids.includes(roleId)
        ? prev.role_ids.filter(id => id !== roleId)
        : [...prev.role_ids, roleId]
    }))
  }

  const toggleRolePermission = (permKey) => {
    setRoleForm(prev => ({
      ...prev,
      permission_keys: prev.permission_keys.includes(permKey)
        ? prev.permission_keys.filter(key => key !== permKey)
        : [...prev.permission_keys, permKey]
    }))
  }

  const createAdminUser = async (e) => {
    e.preventDefault()
    if (!adminForm.username || !adminForm.password) return
    setSavingAdmin(true)
    try {
      const res = await fetch('/api/admin/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(adminForm)
      })
      if (res.ok) {
        setAdminForm({ username: "", display_name: "", password: "", role_ids: [] })
        await loadAdmins()
      }
    } finally {
      setSavingAdmin(false)
    }
  }

  const createRole = async (e) => {
    e.preventDefault()
    if (!roleForm.name) return
    setSavingRole(true)
    try {
      const res = await fetch('/api/admin/roles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(roleForm)
      })
      if (res.ok) {
        setRoleForm({ name: "", description: "", permission_keys: [] })
        await loadRoles()
      }
    } finally {
      setSavingRole(false)
    }
  }

  const updateUserRoles = async (userId, roleIds) => {
    await fetch(`/api/admin/users/${userId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ role_ids: roleIds })
    })
    await loadAdmins()
  }

  const toggleUserActive = async (user) => {
    await fetch(`/api/admin/users/${user.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ is_active: !user.is_active })
    })
    await loadAdmins()
  }

  const resetUserPassword = async (userId) => {
    const next = prompt('رمز عبور جدید')
    if (!next) return
    await fetch(`/api/admin/users/${userId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: next })
    })
  }
  const [view, setView] = useState("dashboard")
  const [modal, setModal] = useState(null)
  const [search, setSearch] = useState("")
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  useEffect(() => {
    if (isAuthenticated && view === "heroSlides") {
      load()
    }
  }, [heroPage, isAuthenticated, view, load])

  useEffect(() => {
    if (!isAuthenticated) return
    load()
    const can = (key) => permissions.includes(key)
    if (can('admins:manage')) {
      loadAdmins()
      loadRoles()
    }
    if (can('audit:read')) {
      loadAudit()
    }
  }, [isAuthenticated, load, loadAdmins, loadRoles, loadAudit, permissions])

  if (authLoading) return <div className="loading-full"><FiLoader className="spin" size={60} /></div>
  if (!isAuthenticated) return <LoginScreen onLogin={login} />

  const handleSaveProduct = async (id, formData) => {
    try {
      if (id) await api.updateProduct(id, formData)
      else await api.createProduct(formData)
      await load()
    } catch (err) {
      alert(err.message?.includes("409") || err.message?.toLowerCase().includes("unique")
        ? "این Slug قبلاً استفاده شده است. لطفاً Slug دیگری وارد کنید."
        : `خطا در ذخیره محصول: ${err.message || err}`)
    }
  }

  const handleSaveNews = async (id, formData) => {
    try {
      if (id) await api.updateNews(id, formData)
      else await api.createNews(formData)
      await load()
    } catch (err) {
      alert(err.message?.includes("409") || err.message?.toLowerCase().includes("unique")
        ? "این Slug قبلاً استفاده شده است. لطفاً Slug دیگری وارد کنید."
        : `خطا در ذخیره خبر: ${err.message || err}`)
    }
  }

  const handleSaveService = async (id, formData) => {
    try {
      if (id) await api.updateService(id, formData)
      else await api.createService(formData)
      await load()
    } catch (err) {
      alert("خطا در ذخیره")
    }
  }

  const handleSavePhone = async (id, formData) => {
    try {
      if (id) {
        await fetch('/api/admin/allowed-phones', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id, ...formData })
        })
      } else {
        await fetch('/api/admin/allowed-phones', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        })
      }
      await load()
    } catch (err) {
      alert("خطا در ذخیره")
    }
  }

  const handleSaveHeroSlide = async (id, formData) => {
    try {
      if (id) {
        await fetch('/api/hero-slides', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id, ...formData })
        })
      } else {
        await fetch('/api/hero-slides', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        })
      }
      await load()
    } catch (err) {
      alert("خطا در ذخیره اسلاید")
    }
  }

  const handleDelete = async (type, id) => {
    if (!confirm("حذف شود؟")) return
    try {
      if (type === "products") await api.deleteProduct(id)
      if (type === "news") await api.deleteNews(id)
      if (type === "services") await api.deleteService(id)
      if (type === "heroSlides") {
        await fetch('/api/hero-slides', {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id })
        })
      }
      await load()
    } catch (err) {
      alert(`خطا در حذف: ${err.message || err}`)
    }
  }

  const filtered = (items) => items.filter(i => JSON.stringify(i).toLowerCase().includes(search.toLowerCase()))

  const stats = {
    totalProducts: data.products.length,
    totalNews: data.news.length,
    totalServices: data.services.length,
    totalRequests: data.requests.length
  }

  const navItems = [
    { key: "dashboard", label: "داشبورد", Icon: FiGrid },
    { key: "products", label: "محصولات", Icon: FiPackage, permission: "products:write" },
    { key: "news", label: "اخبار", Icon: FiFileText, permission: "news:write" },
    { key: "hardcodedContent", label: "صفحات ویژه", Icon: FiLayout },
    { key: "visualEditor", label: "ویرایش بصری", Icon: FiEdit3, action: "openVisualEditor" },
    { key: "services", label: "خدمات", Icon: FiBriefcase, permission: "services:write" },
    { key: "requests", label: "درخواست‌ها", Icon: FiClock, badge: data.requests.length, permission: "requests:manage" },
    { key: "customers", label: "مشتریان", Icon: FiUsers, permission: "customers:manage" },
    { key: "heroSlides", label: "اسلایدر اصلی", Icon: FiMonitor, permission: "hero:write" },
    { key: "phones", label: "تلفن‌های مجاز", Icon: FiPhone, permission: "phones:manage" },
    { key: "backup", label: "پشتیبان‌گیری", Icon: FiDatabase },
    { key: "admins", label: "مدیران", Icon: FiUser, permission: "admins:manage" },
    { key: "audit", label: "لاگ فعالیت‌ها", Icon: FiActivity, permission: "audit:read" }
  ]

  const navItemsVisible = navItems
    .filter(i => i.key !== "hardcodedContent")
    .map(i => i.key === "visualEditor" ? { ...i, label: "ویرایش بصری", badgeText: "جدید" } : i)
    .filter(i => !i.permission || hasPermission(i.permission))


  const mobilePrimaryKeys = ["dashboard", "products", "services", "requests"]
  const mobilePrimary = navItemsVisible.filter(i => mobilePrimaryKeys.includes(i.key))
  const mobileMore = navItemsVisible.filter(i => !mobilePrimaryKeys.includes(i.key))

  const goTo = (next) => {
    setView(next)
    setMobileNavOpen(false)
  }

  const goToVisualEditor = () => {
    setMobileNavOpen(false)
    window.open("/admin/visual-editor", "_blank")
  }

  return (
    <div className="admin-v2">
      {/* TOP NAV */}
      <nav className="top-nav">
        <div className="nav-brand">
          <FiZap className="brand-icon" />
          <span>FunTec Admin</span>
        </div>
        <div className="nav-menu">
          {navItemsVisible.map(({ key, label, Icon, badge, badgeText, action }) => (
            <button key={key} className={view === key ? "active" : ""} onClick={() => action === "openVisualEditor" ? goToVisualEditor() : goTo(key)}>
              <Icon /> {label}
              {key === "requests" && badge > 0 && <span className="nav-badge">{badge}</span>}
              {badgeText && <span className="nav-badge nav-badge-new">{badgeText}</span>}
            </button>
          ))}
        </div>
        <button onClick={() => { setMobileNavOpen(false); logout() }} className="nav-logout">
          <FiLogOut /> خروج
        </button>
      </nav>

      <div className="mobile-nav" role="navigation" aria-label="Mobile navigation">
        {mobilePrimary.map(({ key, label, Icon, badge }) => (
          <button
            key={key}
            className={`mobile-nav-btn ${view === key ? "active" : ""}`}
            onClick={() => goTo(key)}
            type="button"
          >
            <Icon />
            <span>{label}</span>
            {key === "requests" && badge > 0 && <span className="mobile-nav-badge">{badge}</span>}
          </button>
        ))}
        <button
          className={`mobile-nav-btn ${mobileNavOpen ? "active" : ""}`}
          onClick={() => setMobileNavOpen(v => !v)}
          type="button"
          aria-expanded={mobileNavOpen ? "true" : "false"}
        >
          <FiMoreVertical />
          <span>بیشتر</span>
        </button>
      </div>

      {mobileNavOpen && (
        <div className="mobile-nav-sheet-overlay" onClick={() => setMobileNavOpen(false)}>
          <div className="mobile-nav-sheet" onClick={(e) => e.stopPropagation()}>
            {mobileMore.map(({ key, label, Icon, badge }) => (
              <button
                key={key}
                className={`mobile-sheet-item ${view === key ? "active" : ""}`}
                onClick={() => goTo(key)}
                type="button"
              >
                <Icon />
                <span className="mobile-sheet-label">{label}</span>
                {key === "requests" && badge > 0 && <span className="mobile-sheet-badge">{badge}</span>}
              </button>
            ))}
            <button className="mobile-sheet-item danger" onClick={() => { setMobileNavOpen(false); logout() }} type="button">
              <FiLogOut />
              <span className="mobile-sheet-label">خروج</span>
            </button>
          </div>
        </div>
      )}

      {/* QUICK ACTIONS */}
      <QuickActions onAction={(type) => setModal({ type })} stats={stats} can={hasPermission} onNav={goTo} />

      {/* MAIN CONTENT */}
      <main className="main-view">
        {loading && <div className="loading-overlay"><FiLoader className="spin" size={48} /></div>}

        {/* CUSTOMERS */}
        {view === "customers" && <CustomerManager />}

        {/* HARDCODED CONTENT */}
        {view === "hardcodedContent" && <HardcodedContentManager />}

        {/* BACKUP */}
        {view === "backup" && <BackupManager />}

        {/* DASHBOARD */}
        {view === "dashboard" && (
          <div className="dashboard-grid">
            <div className="stat-box blue">
              <div className="stat-icon"><FiPackage /></div>
              <div className="stat-info">
                <h3>{stats.totalProducts}</h3>
                <p>محصولات</p>
              </div>
            </div>
            <div className="stat-box green">
              <div className="stat-icon"><FiFileText /></div>
              <div className="stat-info">
                <h3>{stats.totalNews}</h3>
                <p>اخبار</p>
              </div>
            </div>
            <div className="stat-box purple">
              <div className="stat-icon"><FiBriefcase /></div>
              <div className="stat-info">
                <h3>{stats.totalServices}</h3>
                <p>خدمات</p>
              </div>
            </div>
            <div className="stat-box orange">
              <div className="stat-icon"><FiClock /></div>
              <div className="stat-info">
                <h3>{stats.totalRequests}</h3>
                <p>درخواست‌ها</p>
              </div>
            </div>

            <div className="dashboard-section full">
              <h2>آخرین درخواست‌ها</h2>
              <div className="request-cards">
                {data.requests.slice(0, 6).map(r => (
                  <div key={r.id} className="req-card">
                    <h4>{r.service_name}</h4>
                    <p>{r.message}</p>
                    <div className="req-meta">
                      <span className={`req-status ${r.status || 'pending'}`}>{r.status || 'pending'}</span>
                      <span>{new Date(r.created_at).toLocaleDateString('fa-IR')}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* PRODUCTS */}
        {view === "products" && (
          <div className="content-view">
            <div className="view-header">
              <h1>محصولات</h1>
              <div className="view-tools">
                <input type="text" placeholder="جستجو..." value={search} onChange={(e) => setSearch(e.target.value)} className="search-input" />
                <button onClick={() => setModal({ type: "products" })} className="btn-add"><FiPlus /> جدید</button>
              </div>
            </div>
            <div className="cards-grid">
              {filtered(data.products).map(p => (
                <div key={p.id} className="content-card">
                  <div className="card-img" style={{ backgroundImage: `url(${p.images?.[0] || '/placeholder.webp'})` }}>
                    <div className="card-actions">
                      <button onClick={() => setModal({ type: "products", item: p })} className="card-btn"><FiEdit /></button>
                      <button onClick={() => handleDelete("products", p.id)} className="card-btn danger"><FiTrash2 /></button>
                    </div>
                  </div>
                  <div className="card-body">
                    <h3>{p.name}</h3>
                    <p><code>{p.slug}</code></p>
                    <div className="card-meta">
                      <span>{p.images?.length || 0} تصویر</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* NEWS */}
        {view === "news" && (
          <div className="content-view">
            <div className="view-header">
              <h1>اخبار</h1>
              <div className="view-tools">
                <input type="text" placeholder="جستجو..." value={search} onChange={(e) => setSearch(e.target.value)} className="search-input" />
                <button onClick={() => setModal({ type: "news" })} className="btn-add"><FiPlus /> جدید</button>
              </div>
            </div>
            <div className="cards-grid">
              {filtered(data.news).map(n => (
                <div key={n.id} className="content-card">
                  <div className="card-img" style={{ backgroundImage: `url(${n.image || '/placeholder.webp'})` }}>
                    {n.is_featured && <span className="card-badge">ویژه</span>}
                    <div className="card-actions">
                      <button onClick={() => setModal({ type: "news", item: n })} className="card-btn"><FiEdit /></button>
                      <button onClick={() => handleDelete("news", n.id)} className="card-btn danger"><FiTrash2 /></button>
                    </div>
                  </div>
                  <div className="card-body">
                    <h3>{n.title}</h3>
                    <p>{new Date(n.created_at).toLocaleDateString('fa-IR')}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SERVICES */}
        {view === "services" && (
          <div className="content-view">
            <div className="view-header">
              <h1>خدمات</h1>
              <div className="view-tools">
                <input type="text" placeholder="جستجو..." value={search} onChange={(e) => setSearch(e.target.value)} className="search-input" />
                <button onClick={() => setModal({ type: "services" })} className="btn-add"><FiPlus /> جدید</button>
              </div>
            </div>
            <div className="cards-grid">
              {filtered(data.services).map(s => (
                <div key={s.id} className="content-card">
                  <div className="card-img" style={{ backgroundImage: `url(${s.images?.[0] || '/placeholder.webp'})` }}>
                    <div className="card-actions">
                      <button onClick={() => setModal({ type: "services", item: s })} className="card-btn"><FiEdit /></button>
                      <button onClick={() => handleDelete("services", s.id)} className="card-btn danger"><FiTrash2 /></button>
                    </div>
                  </div>
                  <div className="card-body">
                    <h3>{s.name}</h3>
                    <div className="card-meta">
                      <span>{s.images?.length || 0} تصویر</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* REQUESTS */}
        {view === "requests" && (
          <div className="content-view">
            <div className="view-header">
              <h1>درخواست‌های خدمات</h1>
            </div>
            <div className="requests-board">
              {data.requests.map(r => (
                <div key={r.id} className="req-box">
                  <div className="req-top">
                    <h4>{r.service_name}</h4>
                    <span className={`req-status ${r.status || 'pending'}`}>{r.status || 'pending'}</span>
                  </div>
                  <p>{r.message}</p>
                  {r.requester_phone && <div className="req-phone"><FiPhone /> {r.requester_phone}</div>}
                  <div className="req-footer">
                    <span>{new Date(r.created_at).toLocaleDateString('fa-IR')}</span>
                    <div className="req-btns">
                      <button onClick={async () => {
                        await fetch('/api/simple-service-requests', {
                          method: 'PUT',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify({ id: r.id, status: 'done' })
                        })
                        load()
                      }} className="req-btn success">انجام شد</button>
                      <button onClick={async () => {
                        if (!confirm('حذف?')) return
                        await fetch('/api/simple-service-requests', {
                          method: 'DELETE',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify({ id: r.id })
                        })
                        load()
                      }} className="req-btn danger"><FiTrash2 /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CABINS */}
        {view === "cabins" && (
          <div className="content-view">
            <div className="view-header">
              <h1>کابین‌های چرخ و فلک</h1>
            </div>
            <div className="cabins-view">
              {data.cabins.sort((a, b) => a.cabin_number - b.cabin_number).map(c => (
                <div key={c.id} className="cabin-box">
                  <div className="cabin-img" style={{ backgroundImage: `url(${c.image_url || '/placeholder.webp'})` }}>
                    <label className="cabin-upload">
                      <input type="file" accept="image/*" onChange={async (e) => {
                        const file = e.target.files[0]
                        if (!file) return
                        const result = await api.uploadFile(file)
                        await api.updateCabin(c.id, { ...c, image_url: result.url })
                        load()
                      }} />
                      <FiUploadCloud /> تغییر تصویر
                    </label>
                  </div>
                  <div className="cabin-info">
                    <h4>کابین {c.cabin_number}</h4>
                    <input value={c.target_link || ""} onChange={(e) => {
                      const newCabins = data.cabins.map(cab => cab.id === c.id ? { ...cab, target_link: e.target.value } : cab)
                      setData(prev => ({ ...prev, cabins: newCabins }))
                    }} placeholder="لینک" className="cabin-input" />
                    <button onClick={async () => {
                      await api.updateCabin(c.id, { image_url: c.image_url, target_link: c.target_link })
                      alert("ذخیره شد")
                    }} className="cabin-save"><FiSave /> ذخیره</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}



        {/* PHONES */}
        {view === "phones" && (
          <div className="content-view">
            <div className="view-header">
              <h1>شماره‌های مجاز</h1>
              <button onClick={() => setModal({ type: "phones" })} className="btn-add">
                <FiPlus /> افزودن شماره
              </button>
            </div>
            <div className="phones-grid">
              {data.phones.map(p => (
                <div key={p.id} className="phone-card">
                  <div className="phone-icon">
                    <FiPhone />
                  </div>
                  <div className="phone-number">{p.phone}</div>
                  <div className="phone-actions">
                    <button onClick={() => setModal({ type: "phones", item: p })} className="phone-edit">
                      <FiEdit />
                    </button>
                    <button onClick={async () => {
                      if (!confirm("حذف این شماره?")) return
                      await fetch('/api/admin/allowed-phones', {
                        method: 'DELETE',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ id: p.id })
                      })
                      load()
                    }} className="phone-delete">
                      <FiTrash2 />
                    </button>
                  </div>
                </div>
              ))}
              {data.phones.length === 0 && (
                <div className="empty-phones">
                  <FiPhone size={64} />
                  <p>هیچ شماره‌ای ثبت نشده است</p>
                </div>
              )}
            </div>
          </div>
        )}





        {/* ADMINS */}
        {view === "admins" && (
          <div className="content-view">
            <div className="view-header">
              <h1>مدیران</h1>
              <button onClick={loadAdmins} className="btn-add">به‌روزرسانی</button>
            </div>
            <div className="admin-forms">
              <form className="admin-form" onSubmit={createAdminUser}>
                <h3>ساخت مدیر</h3>
                <input
                  type="text"
                  placeholder="نام کاربری"
                  value={adminForm.username}
                  onChange={(e) => setAdminForm(prev => ({ ...prev, username: e.target.value }))}
                />
                <input
                  type="text"
                  placeholder="نام نمایشی"
                  value={adminForm.display_name}
                  onChange={(e) => setAdminForm(prev => ({ ...prev, display_name: e.target.value }))}
                />
                <input
                  type="password"
                  placeholder="رمز عبور"
                  value={adminForm.password}
                  onChange={(e) => setAdminForm(prev => ({ ...prev, password: e.target.value }))}
                />
                <div className="role-list">
                  {rolesData.roles.map(role => (
                    <label key={role.id} className="role-chip">
                      <input
                        type="checkbox"
                        checked={adminForm.role_ids.includes(role.id)}
                        onChange={() => toggleNewUserRole(role.id)}
                      />
                      <span>{role.name}</span>
                    </label>
                  ))}
                </div>
                <button type="submit" className="btn-add" disabled={savingAdmin}>ایجاد</button>
              </form>

              <form className="role-form" onSubmit={createRole}>
                <h3>ساخت نقش</h3>
                <input
                  type="text"
                  placeholder="نام نقش"
                  value={roleForm.name}
                  onChange={(e) => setRoleForm(prev => ({ ...prev, name: e.target.value }))}
                />
                <input
                  type="text"
                  placeholder="توضیحات"
                  value={roleForm.description}
                  onChange={(e) => setRoleForm(prev => ({ ...prev, description: e.target.value }))}
                />
                <div className="permission-list">
                  {rolesData.permissions.map(perm => (
                    <label key={perm.id} className="perm-item">
                      <input
                        type="checkbox"
                        checked={roleForm.permission_keys.includes(perm.key)}
                        onChange={() => toggleRolePermission(perm.key)}
                      />
                      <span>{perm.key}</span>
                    </label>
                  ))}
                </div>
                <button type="submit" className="btn-add" disabled={savingRole}>ایجاد نقش</button>
              </form>
            </div>

            <div className="admin-users">
              {adminUsers.map(u => (
                <div key={u.id} className="admin-user-card">
                  <div className="admin-user-main">
                    <div className="admin-user-title">{u.display_name || u.username}</div>
                    <div className="admin-user-sub">{u.username} - {u.is_active ? 'فعال' : 'غیرفعال'}</div>
                  </div>
                  <div className="admin-user-roles">
                    {rolesData.roles.map(role => {
                      const nextRoles = u.role_ids.includes(role.id)
                        ? u.role_ids.filter(id => id !== role.id)
                        : [...u.role_ids, role.id]
                      return (
                        <label key={role.id} className="role-chip">
                          <input
                            type="checkbox"
                            checked={u.role_ids.includes(role.id)}
                            onChange={() => updateUserRoles(u.id, nextRoles)}
                          />
                          <span>{role.name}</span>
                        </label>
                      )
                    })}
                  </div>
                  <div className="admin-user-actions">
                    <button
                      className="action-btn"
                      onClick={() => resetUserPassword(u.id)}
                    >بازنشانی رمز</button>
                    <button
                      className={`action-btn ${u.is_active ? 'danger' : 'success'}`}
                      onClick={() => toggleUserActive(u)}
                      disabled={user && u.id === user.id}
                    >{u.is_active ? 'غیرفعال‌سازی' : 'فعال‌سازی'}</button>
                  </div>
                </div>
              ))}
              {adminUsers.length === 0 && (
                <div className="empty-state">مدیری یافت نشد.</div>
              )}
            </div>
          </div>
        )}

        {/* AUDIT */}
        {view === "audit" && (
          <div className="content-view">
            <div className="view-header">
              <h1>لاگ فعالیت‌ها</h1>
              <button onClick={loadAudit} className="btn-add">به‌روزرسانی</button>
            </div>
            <div className="audit-list">
              {auditLogs.map(log => (
                <div key={log.id} className="audit-row">
                  <div className="audit-main">
                    <strong>{log.action}</strong>
                    <span>{log.username || 'سیستم'}</span>
                  </div>
                  <div className="audit-meta">
                    <span>{new Date(log.created_at).toLocaleString('fa-IR')}</span>
                    <span>{log.entity_type || '-'}:{log.entity_id || '-'}</span>
                  </div>
                </div>
              ))}
              {auditLogs.length === 0 && (
                <div className="empty-state">لاگی ثبت نشده است.</div>
              )}
            </div>
          </div>
        )}
        {/* HERO SLIDES */}
        {view === "heroSlides" && (
          <div className="content-view">
            <div className="view-header">
              <div>
                <h1>🎬 مدیریت اسلایدر {heroPage === 'home' ? 'صفحه اصلی' : heroPage}</h1>
                <p style={{ color: 'var(--text-dim)', marginTop: '8px' }}>
                  اسلایدهای این بخش را مدیریت کنید
                </p>
              </div>
              <button onClick={() => setModal({ type: "heroSlides", item: { page_slug: heroPage } })} className="btn-add big">
                <FiPlus /> افزودن اسلاید جدید
              </button>
            </div>

            <div className="hero-tabs" style={{ display: 'flex', gap: '10px', marginBottom: '20px', background: 'var(--bg-card)', padding: '10px', borderRadius: '12px' }}>
              {[
                { id: 'home', label: 'خانه' },
                { id: 'laser-tag', label: 'لیزر تگ' },
                { id: 'laser-maze', label: 'لیزرماز' },
                { id: 'horror-zone', label: 'حریم وحشت' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setHeroPage(tab.id)}
                  className={`tab-btn ${heroPage === tab.id ? 'active' : ''}`}
                  style={{
                    padding: '8px 16px',
                    borderRadius: '8px',
                    border: 'none',
                    cursor: 'pointer',
                    background: heroPage === tab.id ? 'var(--primary)' : 'transparent',
                    color: 'white',
                    transition: 'all 0.2s'
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {data.heroSlides.length === 0 ? (
              <div className="empty-state big">
                <div className="empty-icon">🎬</div>
                <h3>هنوز اسلایدی ندارید!</h3>
                <p>اولین اسلاید خود را اضافه کنید و صفحه اصلی را جذاب کنید</p>
                <button onClick={() => setModal({ type: "heroSlides" })} className="btn-add big">
                  <FiPlus /> شروع کنید
                </button>
              </div>
            ) : (
              <div className="cards-grid">
                {data.heroSlides
                  .sort((a, b) => a.sort_order - b.sort_order)
                  .map(slide => (
                    <div key={slide.id} className="content-card hero-slide-card">
                      <div className="card-img" style={{ backgroundImage: `url(${slide.image})` }}>
                        {!slide.is_active && <span className="card-badge inactive">غیرفعال</span>}
                        <div className="card-actions">
                          <button onClick={() => setModal({ type: "heroSlides", item: slide })} className="card-btn"><FiEdit /></button>
                          <button onClick={() => handleDelete("heroSlides", slide.id)} className="card-btn danger"><FiTrash2 /></button>
                        </div>
                      </div>
                      <div className="card-body">
                        <h3>{slide.title || `اسلاید ${slide.id}`}</h3>
                        <p>{slide.subtitle || 'بدون توضیحات'}</p>
                        <div className="card-meta">
                          <span>ترتیب: {slide.sort_order}</span>
                          {slide.primary_button_text && <span>دکمه: {slide.primary_button_text}</span>}
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        )}
      </main>

      {/* MODALS */}
      {modal?.type === "products" && <ProductEditor product={modal.item} onClose={() => setModal(null)} onSave={handleSaveProduct} />}
      {modal?.type === "news" && <NewsEditor item={modal.item} onClose={() => setModal(null)} onSave={handleSaveNews} />}
      {modal?.type === "services" && <ServiceEditor service={modal.item} onClose={() => setModal(null)} onSave={handleSaveService} />}
      {modal?.type === "phones" && <PhoneEditor item={modal.item} onClose={() => setModal(null)} onSave={handleSavePhone} />}
      {modal?.type === "heroSlides" && (
        <HeroSlideEditor
          item={modal.item}
          onClose={() => setModal(null)}
          onSave={handleSaveHeroSlide}
        />
      )}
    </div>
  )
}

export default AdminPanel2
