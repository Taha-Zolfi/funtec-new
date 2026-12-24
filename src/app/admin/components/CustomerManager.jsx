"use client"

import React, { useState, useEffect, useMemo } from "react"
import {
    FiSearch, FiPlus, FiTrash2, FiEdit2, FiMessageSquare,
    FiDownload, FiX, FiCheck, FiSend, FiUsers, FiSettings,
    FiMessageCircle, FiCopy, FiInfo, FiImage, FiMapPin, FiExternalLink,
    FiCamera, FiBox
} from "react-icons/fi"

// --- Default SMS Templates ---
const DEFAULT_TEMPLATES = [
    {
        id: 1,
        name: "خوش‌آمدمید ویژه",
        text: "سلام {{name}} عزیز 🌟🎉\nبه خانواده فان‌تِک خوش اومدی! 🤍🚀\nاز این‌که به ما اعتماد کردی واقعاً ممنونیم 🙏✨\n\n📲 لینک کاتالوگ محصولات و\n👤 صفحه اختصاصی شما\nهمین الان از طریق واتساپ برات ارسال شد 💬📩\n\nاگه سوالی داشتی یا راهنمایی خواستی، ما همیشه کنارتیم 💙😎\nبه دنیای هیجان و تکنولوژی فان‌تک خوش اومدی! ⚡🎯🔥",
        whatsappText: "سلام {{name}} عزیز 🌟\nبه خانواده بزرگ فان‌تِک خوش اومدی! 🎉🤍\nخیلی خوشحالیم که فان‌تک رو انتخاب کردی و به ما اعتماد کردی 🙏✨\n\n🔹 کاتالوگ آنلاین محصولات\n👉 funtec.ir/fa/catalogue 📘🔥\n\n🔹 صفحه اختصاصی شما\n👉 {{link}} 👤🚀\n\nاگه سوالی داشتی یا کمکی خواستی، ما همیشه کنارت هستیم 💬💙\nبه دنیای هیجان و تکنولوژی خوش اومدی! 😎⚡🎯",
        isWelcome: true
    },
    {
        id: 2,
        name: "تخفیف ویژه",
        text: "{{name}} عزیز! 🎁\nتخفیف ویژه ۲۰٪ فقط برای شما! همین الان استفاده کنید.",
        whatsappText: "سلام {{name}} 🌟\nکد تخفیف ۲۰٪ فان‌تک مخصوص شماست! برای استفاده اینجا کلیک کن:\n{{link}}",
        isWelcome: false
    }
]

// --- Helper for Excel Export ---
const exportToExcel = (data, filename = 'customers.csv') => {
    const headers = ["Name", "Phone", "Comment", "Date"]
    const csvContent = [
        headers.join(","),
        ...data.map(row => [
            `"${row.name || ''}"`,
            `"${row.phone || ''}"`,
            `"${row.comment || ''}"`,
            `"${new Date(row.created_at).toLocaleDateString('fa-IR')}"`
        ].join(","))
    ].join("\n")

    const blob = new Blob([`\ufeff${csvContent}`], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.setAttribute("href", url)
    link.setAttribute("download", filename)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
}

// --- Replace template variables ---
const replaceVariables = (text, customer) => {
    let base = ''
    if (typeof window !== 'undefined') {
        base = window.location.origin
    }
    const link = customer.slug ? `${base}/fa/club/${customer.slug}` : ''

    return text
        .replace(/\{\{name\}\}/g, customer.name || 'مشتری عزیز')
        .replace(/\{\{phone\}\}/g, customer.phone || '')
        .replace(/\{\{link\}\}/g, link)
}

const getWhatsappUrl = (phone, message) => {
    if (!phone) return null
    const encodedText = encodeURIComponent(message)
    const isMobile = typeof navigator !== 'undefined' && /Android|iPhone|iPad|iPod|Windows Phone|webOS/i.test(navigator.userAgent || '')
    const baseUrl = isMobile ? "https://api.whatsapp.com/send" : "https://web.whatsapp.com/send"
    return `${baseUrl}?phone=${phone}&text=${encodedText}`
}

export default function CustomerManager() {
    const [customers, setCustomers] = useState([])
    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState("")
    const [selected, setSelected] = useState(null)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [isSmsModalOpen, setIsSmsModalOpen] = useState(false)
    const [isTemplateModalOpen, setIsTemplateModalOpen] = useState(false)
    const [editingCustomer, setEditingCustomer] = useState(null)
    const [activeTab, setActiveTab] = useState("customers")
    const [allProducts, setAllProducts] = useState([])
    const [uploadingImage, setUploadingImage] = useState(false)

    const [templates, setTemplates] = useState(() => {
        const normalize = (items) => items.map(t => ({
            ...t,
            whatsappText: t.whatsappText ?? t.text
        }))
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem('smsTemplates')
            let items = saved ? JSON.parse(saved) : DEFAULT_TEMPLATES
            const updatedItems = items.map(t => {
                if (t.isWelcome && !t.text.includes("خانواده فان‌تِک")) {
                    return DEFAULT_TEMPLATES[0]
                }
                return t
            })
            if (JSON.stringify(items) !== JSON.stringify(updatedItems)) {
                localStorage.setItem('smsTemplates', JSON.stringify(updatedItems))
            }
            return normalize(updatedItems)
        }
        return DEFAULT_TEMPLATES
    })

    const [smsMessage, setSmsMessage] = useState("")
    const [whatsappMessage, setWhatsappMessage] = useState("")
    const [smsSending, setSmsSending] = useState(false)
    const [selectedTemplate, setSelectedTemplate] = useState(null)
    const [sendSmsOption, setSendSmsOption] = useState(true)
    const [sendWhatsappOption, setSendWhatsappOption] = useState(true)

    const [formData, setFormData] = useState({
        name: "", phone: "", comment: "",
        park_name: "", park_location: "",
        image_url: "", recommended_products: ""
    })
    const [sendWelcomeSms, setSendWelcomeSms] = useState(false)
    const [sendWelcomeWhatsapp, setSendWelcomeWhatsapp] = useState(false)

    const [editingTemplate, setEditingTemplate] = useState(null)
    const [templateForm, setTemplateForm] = useState({ name: "", text: "", whatsappText: "", isWelcome: false })

    useEffect(() => {
        if (typeof window !== 'undefined') {
            localStorage.setItem('smsTemplates', JSON.stringify(templates))
        }
    }, [templates])

    const fetchCustomers = async () => {
        setLoading(true)
        try {
            const res = await fetch("/api/admin/customers")
            const data = await res.json()
            if (Array.isArray(data)) setCustomers(data)
        } catch (error) {
            console.error("Failed to fetch customers", error)
        } finally {
            setLoading(false)
        }
    }

    const fetchProducts = async () => {
        try {
            const res = await fetch("/api/products?locale=fa")
            const data = await res.json()
            if (Array.isArray(data)) setAllProducts(data)
        } catch (error) {
            console.error("Failed to fetch products", error)
        }
    }

    useEffect(() => {
        fetchCustomers()
        fetchProducts()
    }, [])

    const filteredCustomers = useMemo(() => {
        return customers.filter(c =>
            c.name?.toLowerCase().includes(search.toLowerCase()) ||
            c.phone?.includes(search) ||
            c.comment?.toLowerCase().includes(search.toLowerCase())
        )
    }, [customers, search])

    const welcomeTemplate = useMemo(() => {
        return templates.find(t => t.isWelcome)
    }, [templates])

    const openAddModal = () => {
        setEditingCustomer(null)
        setFormData({ name: "", phone: "", comment: "", park_name: "", park_location: "", image_url: "", recommended_products: "" })
        setSendWelcomeSms(true)
        setSendWelcomeWhatsapp(true)
        setIsModalOpen(true)
    }

    const openEditModal = (customer) => {
        setEditingCustomer(customer)
        setFormData({ ...customer })
        setIsModalOpen(true)
    }

    const openSmsModal = () => {
        if (!selected) {
            setSendWhatsappOption(false) // Default to only SMS for bulk as requested
            setSendSmsOption(true)
        }
        setIsSmsModalOpen(true)
    }

    const handleExcelImportTrigger = () => {
        const input = document.createElement('input')
        input.type = 'file'
        input.accept = '.csv'
        input.onchange = async (e) => {
            const file = e.target.files[0]
            if (!file) return
            handleExcelImport(file)
        }
        input.click()
    }

    const handleSaveCustomer = async (e) => {
        e.preventDefault()
        try {
            const url = "/api/admin/customers"
            const method = editingCustomer ? "PUT" : "POST"
            const cleanedFormData = { ...formData, phone: formData.phone.trim() }
            const body = editingCustomer ? { ...cleanedFormData, id: editingCustomer.id } : cleanedFormData

            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body)
            })
            const data = await res.json()

            if (res.ok) {
                if (!editingCustomer && sendWelcomeSms && welcomeTemplate) {
                    const welcomeText = replaceVariables(welcomeTemplate.text, data)
                    try {
                        await fetch("/api/admin/sms", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ phones: [formData.phone], text: welcomeText })
                        })
                    } catch (err) { console.error("Failed to send welcome SMS", err) }
                }
                if (!editingCustomer && sendWelcomeWhatsapp && welcomeTemplate) {
                    const welcomeWhatsappText = replaceVariables(welcomeTemplate.whatsappText || welcomeTemplate.text, data)
                    const formattedPhone = formatWhatsappNumber(formData.phone)
                    const whatsappUrl = getWhatsappUrl(formattedPhone, welcomeWhatsappText)
                    if (whatsappUrl && typeof window !== 'undefined') {
                        window.open(whatsappUrl, "_blank", "noopener,noreferrer")
                    }
                }
                setIsModalOpen(false)
                setFormData({ name: "", phone: "", comment: "", park_name: "", park_location: "", image_url: "", recommended_products: "" })
                setEditingCustomer(null)
                setSendWelcomeSms(false)
                fetchCustomers()
            } else {
                const errorMessage = data.error || "خطا در ذخیره مشتری"
                console.error("Failed to save customer:", { status: res.status, error: data.error })
                alert(errorMessage)
            }
        } catch (err) {
            console.error("Network or unexpected error:", err)
            alert("خطا در برقراری ارتباط با سرور")
        }
    }

    const handleDelete = async (id) => {
        if (!confirm("آیا از حذف این مشتری مطمئن هستید؟")) return
        try {
            await fetch(`/api/admin/customers?id=${id}`, { method: "DELETE" })
            fetchCustomers()
        } catch (err) { console.error(err) }
    }

    const handleSendSms = async () => {
        if (sendSmsOption && !smsMessage) return alert("متن پیامک را وارد کنید")
        if (sendWhatsappOption && !whatsappMessage) return alert("متن واتساپ را وارد کنید")
        if (!sendSmsOption && !sendWhatsappOption) return alert("حداقل یک روش ارسال را انتخاب کنید")

        let recipients = []
        if (selected) {
            recipients = customers.filter(c => c.id === selected)
        } else {
            if (!confirm(`آیا مطمئن هستید که می‌خواهید به ${filteredCustomers.length} مشتری پیامک ارسال کنید؟`)) return
            recipients = filteredCustomers
        }
        if (recipients.length === 0) return alert("هیچ گیرنده‌ای یافت نشد")

        if (recipients.length > 1 && sendWhatsappOption) {
            if (!confirm("ارسال گروهی واتساپ ممکن است توسط مرورگر بلاک شود یا باعث اسپم شناخته شدن شماره شما شود. آیا مطمئن هستید؟")) {
                return
            }
        }

        const isPersonalized = smsMessage.includes("{{") || whatsappMessage.includes("{{")

        const messagePayloads = recipients.map((customer) => {
            const personalizedText = replaceVariables(smsMessage, customer)
            const personalizedWhatsapp = replaceVariables(whatsappMessage, customer)
            const formattedPhone = formatWhatsappNumber(customer.phone || "")
            const whatsappUrl = formattedPhone ? getWhatsappUrl(formattedPhone, personalizedWhatsapp) : null
            return { customer, smsText: personalizedText, whatsappUrl }
        })

        if (sendWhatsappOption && typeof window !== "undefined") {
            // For many recipients, we open one by one with a small delay or all at once (browser might block)
            messagePayloads.forEach(({ whatsappUrl }) => {
                if (whatsappUrl) window.open(whatsappUrl, "_blank", "noopener,noreferrer")
            })
        }

        setSmsSending(true)
        try {
            if (sendSmsOption) {
                if (!isPersonalized && recipients.length > 1) {
                    // Send all in one go if not personalized
                    const allPhones = recipients.map(r => r.phone).filter(Boolean)
                    const res = await fetch("/api/admin/sms", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ phones: allPhones, text: smsMessage })
                    })
                    if (res.ok) alert("تمامی پیامک‌ها با موفقیت ارسال شدند!")
                    else alert("خطا در ارسال گروهی پیامک")
                } else {
                    // Personalized or single, send one by one
                    let successCount = 0, failCount = 0
                    for (const payload of messagePayloads) {
                        const res = await fetch("/api/admin/sms", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ phones: [payload.customer.phone], text: payload.smsText })
                        })
                        if (res.ok) successCount++
                        else failCount++
                    }
                    if (failCount === 0) alert("پیامک‌ها با موفقیت ارسال شدند!")
                    else alert(`ارسال ${successCount} پیامک موفق بود، اما ${failCount} مورد با خطا مواجه شد.`)
                }
            } else if (sendWhatsappOption) {
                alert("درخواست ارسال در واتساپ انجام شد.")
            }
            setIsSmsModalOpen(false)
            setSmsMessage("")
            setWhatsappMessage("")
            setSelected(null)
        } catch (err) {
            alert("خطا در ارسال پیامک")
        } finally {
            setSmsSending(false)
        }
    }

    const handleSaveTemplate = () => {
        if (!templateForm.name || !templateForm.text) return alert("نام و متن قالب را وارد کنید")
        if (templateForm.isWelcome) {
            setTemplates(prev => prev.map(t => ({ ...t, isWelcome: false })))
        }
        const normalized = { ...templateForm, whatsappText: templateForm.whatsappText || templateForm.text }
        if (editingTemplate) {
            setTemplates(prev => prev.map(t => t.id === editingTemplate.id ? { ...t, ...normalized } : t))
        } else {
            setTemplates(prev => [...prev, { id: Date.now(), ...normalized }])
        }
        setIsTemplateModalOpen(false)
        setTemplateForm({ name: "", text: "", whatsappText: "", isWelcome: false })
        setEditingTemplate(null)
    }

    const handleDeleteTemplate = (id) => {
        if (!confirm("آیا از حذف این قالب مطمئن هستید؟")) return
        setTemplates(prev => prev.filter(t => t.id !== id))
    }

    const toggleSelect = (id) => {
        if (selected === id) setSelected(null)
        else setSelected(id)
    }

    const handleImageUpload = async (e) => {
        const file = e.target.files[0]
        if (!file) return
        setUploadingImage(true)
        const formDataUpload = new FormData()
        formDataUpload.append("file", file)
        try {
            const res = await fetch("/api/upload", { method: "POST", body: formDataUpload })
            const data = await res.json()
            if (data.success) setFormData(prev => ({ ...prev, image_url: data.url }))
        } catch (err) { alert("خطا در آپلود عکس") }
        finally { setUploadingImage(false) }
    }

    const formatWhatsappNumber = (phone) => {
        if (!phone) return ""
        const digits = phone.replace(/\D/g, "")
        if (!digits) return ""
        if (digits.startsWith("00")) return digits.slice(2)
        if (digits.startsWith("0") && digits.length === 11) return `98${digits.slice(1)}`
        return digits
    }

    const handleExcelImport = async (file) => {
        const reader = new FileReader()
        reader.onload = async (e) => {
            const text = e.target.result
            const lines = text.split('\n').filter(l => l.trim())
            if (lines.length < 2) return alert("فایل نامعتبر یا خالی است")
            const customersToImport = lines.slice(1).map(line => {
                const parts = line.split(',').map(p => p.trim().replace(/^"|"$/g, ''))
                if (parts.length >= 2) return { name: parts[0], phone: parts[1], comment: parts[2] || "وارد شده از فایل" }
                return null
            }).filter(c => c && c.name && c.phone)
            if (customersToImport.length === 0) return alert("هیچ دیتای معتبری یافت نشد")
            if (!confirm(`آیا از وارد کردن ${customersToImport.length} مشتری اطمینان دارید؟`)) return
            setLoading(true)
            let success = 0
            for (const customer of customersToImport) {
                try {
                    const res = await fetch("/api/admin/customers", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(customer)
                    })
                    if (res.ok) success++
                } catch (err) { console.error("Failed to import", customer, err) }
            }
            alert(`${success} مشتری با موفقیت وارد شدند`)
            fetchCustomers()
        }
        reader.readAsText(file)
    }

    return (
        <div className="customer-manager">
            <style jsx>{`
                .customer-manager {
                    padding: 0;
                    font-family: 'Yekan Bakh', Tahoma, sans-serif;
                    direction: rtl;
                    color: #e2e8f0;
                }
                .page-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 32px;
                    padding-bottom: 24px;
                    border-bottom: 1px solid rgba(255,255,255,0.08);
                    flex-wrap: wrap;
                    gap: 16px;
                }
                .page-title { font-size: 28px; font-weight: 900; color: #fff; margin: 0; }
                .page-subtitle { font-size: 14px; color: #64748b; margin-top: 4px; }
                .tab-nav { display: flex; gap: 8px; background: rgba(15, 23, 42, 0.6); padding: 6px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.05); }
                .tab-btn { padding: 10px 24px; border: none; background: transparent; color: #64748b; font-size: 14px; font-weight: 600; border-radius: 8px; cursor: pointer; transition: all 0.2s; display: flex; align-items: center; gap: 8px; }
                .tab-btn.active { background: var(--primary); color: #fff; }
                .tab-btn:hover:not(.active) { background: rgba(255,255,255,0.05); color: #fff; }
                .toolbar { display: flex; gap: 12px; margin-bottom: 24px; flex-wrap: wrap; align-items: center; }
                .search-box { flex: 1; min-width: 250px; position: relative; }
                .search-box input { width: 100%; padding: 12px 16px 12px 44px; background: rgba(15, 23, 42, 0.6); border: 1px solid rgba(255,255,255,0.08); border-radius: 10px; color: #fff; font-size: 14px; outline: none; }
                .search-box input:focus { border-color: var(--primary); }
                .search-box input::placeholder { color: #475569; }
                .search-box svg { position: absolute; left: 16px; top: 50%; transform: translateY(-50%); color: #475569; }
                .btn { padding: 10px 18px; border-radius: 10px; font-size: 13px; font-weight: 600; cursor: pointer; display: flex; align-items: center; gap: 6px; transition: all 0.2s; border: 1px solid transparent; white-space: nowrap; }
                .btn-primary { background: var(--primary); color: #fff; border: none; }
                .btn-primary:hover { background: #4f46e5; }
                .btn-secondary { background: rgba(255,255,255,0.05); color: #94a3b8; border-color: rgba(255,255,255,0.08); }
                .btn-secondary:hover { background: rgba(255,255,255,0.1); color: #fff; }
                .btn-success { background: rgba(16, 185, 129, 0.15); color: #10b981; border-color: rgba(16, 185, 129, 0.2); }
                .data-table { width: 100%; border-collapse: separate; border-spacing: 0; }
                .data-table thead th { text-align: right; padding: 14px 16px; font-size: 12px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.5px; border-bottom: 1px solid rgba(255,255,255,0.06); background: rgba(15, 23, 42, 0.4); }
                .data-table thead th:first-child { border-radius: 12px 0 0 0; }
                .data-table thead th:last-child { border-radius: 0 12px 0 0; }
                .data-table tbody tr { transition: background 0.15s; cursor: pointer; }
                .data-table tbody tr:hover { background: rgba(255,255,255,0.03); }
                .data-table tbody tr.selected { background: rgba(99, 102, 241, 0.1); }
                .data-table tbody td { padding: 16px; border-bottom: 1px solid rgba(255,255,255,0.04); vertical-align: middle; }
                .customer-cell { display: flex; align-items: center; gap: 14px; }
                .customer-avatar { width: 44px; height: 44px; border-radius: 10px; background: linear-gradient(135deg, #1e293b, #0f172a); display: flex; align-items: center; justify-content: center; color: #475569; overflow: hidden; flex-shrink: 0; }
                .customer-avatar img { width: 100%; height: 100%; object-fit: cover; }
                .customer-info h4 { margin: 0; font-size: 15px; font-weight: 700; color: #f1f5f9; }
                .customer-info span { font-size: 13px; color: #64748b; direction: ltr; display: inline-block; }
                .badge { display: inline-block; padding: 5px 12px; border-radius: 6px; font-size: 12px; font-weight: 600; }
                .badge-park { background: rgba(59, 130, 246, 0.12); color: #60a5fa; }
                .action-btns { display: flex; gap: 6px; }
                .action-btn { width: 32px; height: 32px; border-radius: 8px; border: none; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.15s; }
                .action-btn.edit { background: rgba(59, 130, 246, 0.1); color: #3b82f6; }
                .action-btn.edit:hover { background: rgba(59, 130, 246, 0.2); }
                .action-btn.link { background: rgba(16, 185, 129, 0.1); color: #10b981; }
                .action-btn.link:hover { background: rgba(16, 185, 129, 0.2); }
                .action-btn.delete { background: rgba(239, 68, 68, 0.1); color: #ef4444; }
                .action-btn.delete:hover { background: rgba(239, 68, 68, 0.2); }
                .empty-state { text-align: center; padding: 80px 20px; color: #475569; }
                .empty-state svg { opacity: 0.3; margin-bottom: 16px; }
                .modal-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.7); backdrop-filter: blur(4px); display: flex; align-items: center; justify-content: center; z-index: 1000; padding: 20px; box-sizing: border-box; }
                .modal { background: #1e293b; border-radius: 16px; width: 100%; max-width: 560px; max-height: 90vh; overflow: hidden; display: flex; flex-direction: column; border: 1px solid rgba(255,255,255,0.08); box-sizing: border-box; }
                .modal.lg { max-width: 720px; }
                .modal-header { padding: 20px 24px; border-bottom: 1px solid rgba(255,255,255,0.06); display: flex; justify-content: space-between; align-items: center; flex-shrink: 0; }
                .modal-header h3 { margin: 0; font-size: 18px; font-weight: 700; color: #fff; }
                .modal-close { background: transparent; border: none; color: #64748b; cursor: pointer; padding: 4px; }
                .modal-close:hover { color: #fff; }
                .modal-body { padding: 24px; overflow-y: auto; flex: 1; min-height: 0; }
                .modal-footer { padding: 16px 24px; border-top: 1px solid rgba(255,255,255,0.06); display: flex; justify-content: flex-end; gap: 12px; background: rgba(15, 23, 42, 0.5); flex-shrink: 0; }
                .modal-form { display: flex; flex-direction: column; flex: 1; min-height: 0; overflow: hidden; }
                .form-group { margin-bottom: 20px; }
                .form-group label { display: block; font-size: 13px; font-weight: 600; color: #94a3b8; margin-bottom: 8px; }
                .form-control { width: 100%; padding: 12px 14px; background: rgba(15, 23, 42, 0.6); border: 1px solid rgba(255,255,255,0.08); border-radius: 10px; color: #fff; font-size: 14px; outline: none; }
                .form-control:focus { border-color: var(--primary); }
                .form-control::placeholder { color: #475569; }
                textarea.form-control { min-height: 100px; resize: vertical; }
                .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
                .welcome-section { background: rgba(99, 102, 241, 0.08); border: 1px solid rgba(99, 102, 241, 0.15); border-radius: 12px; padding: 16px; margin-top: 8px; }
                .welcome-section h4 { margin: 0 0 12px 0; font-size: 14px; font-weight: 700; color: #fff; display: flex; align-items: center; gap: 8px; }
                .toggle-row { display: flex; gap: 16px; }
                .toggle-item { flex: 1; display: flex; align-items: center; gap: 10px; padding: 10px 14px; background: rgba(255,255,255,0.03); border-radius: 8px; cursor: pointer; border: 1px solid transparent; transition: all 0.2s; }
                .toggle-item.active { border-color: var(--primary); background: rgba(99, 102, 241, 0.1); }
                .toggle-item input { display: none; }
                .toggle-check { width: 20px; height: 20px; border-radius: 6px; border: 2px solid #475569; display: flex; align-items: center; justify-content: center; transition: all 0.2s; }
                .toggle-item.active .toggle-check { background: var(--primary); border-color: var(--primary); }
                .toggle-label { font-size: 13px; color: #94a3b8; }
                .toggle-item.active .toggle-label { color: #fff; }
                .template-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 16px; }
                .template-card { background: rgba(15, 23, 42, 0.6); border: 1px solid rgba(255,255,255,0.06); border-radius: 12px; padding: 20px; }
                .template-card.welcome { border-color: rgba(16, 185, 129, 0.3); }
                .template-card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
                .template-card-header h4 { margin: 0; font-size: 15px; font-weight: 700; color: #fff; }
                .template-badge { font-size: 11px; padding: 4px 8px; background: rgba(16, 185, 129, 0.15); color: #10b981; border-radius: 4px; font-weight: 600; }
                .template-text { font-size: 13px; color: #64748b; line-height: 1.6; max-height: 80px; overflow: hidden; }
                .template-actions { display: flex; gap: 8px; margin-top: 16px; padding-top: 16px; border-top: 1px solid rgba(255,255,255,0.05); }
                .stats-bar { display: flex; gap: 24px; margin-bottom: 24px; padding: 16px 20px; background: rgba(15, 23, 42, 0.4); border-radius: 12px; border: 1px solid rgba(255,255,255,0.05); }
                .stat-item { display: flex; align-items: center; gap: 12px; }
                .stat-icon { width: 40px; height: 40px; border-radius: 10px; display: flex; align-items: center; justify-content: center; }
                .stat-icon.blue { background: rgba(59, 130, 246, 0.15); color: #3b82f6; }
                .stat-icon.green { background: rgba(16, 185, 129, 0.15); color: #10b981; }
                .stat-value { font-size: 22px; font-weight: 800; color: #fff; }
                .stat-label { font-size: 12px; color: #64748b; }
                @media (max-width: 768px) {
                    .page-header { flex-direction: column; align-items: flex-start; }
                    .tab-nav { width: 100%; justify-content: center; }
                    .toolbar { flex-direction: column; gap: 10px; }
                    .toolbar .btn { width: 100%; justify-content: center; }
                    .search-box { min-width: 100%; order: -1; }
                    .form-row { grid-template-columns: 1fr; }
                    .toggle-row { flex-direction: column; }
                    .hide-mobile { display: none; }
                    .stats-bar { flex-direction: row; gap: 16px; padding: 12px 16px; }
                    .stat-icon { width: 36px; height: 36px; }
                    .stat-value { font-size: 18px; }
                    .stat-label { font-size: 11px; }
                    .data-table tbody td { padding: 12px 10px; }
                    .customer-avatar { width: 38px; height: 38px; }
                    .customer-info h4 { font-size: 14px; }
                    .customer-info span { font-size: 12px; }
                    .action-btns { gap: 4px; }
                    .action-btn { width: 30px; height: 30px; }
                    .modal-overlay { padding: 0 !important; align-items: stretch !important; justify-content: stretch !important; }
                    .modal { max-width: 100vw !important; max-height: 100vh !important; width: 100vw !important; height: 100vh !important; border-radius: 0 !important; margin: 0 !important; }
                    .modal-form { flex: 1; display: flex; flex-direction: column; min-height: 0; }
                    .modal-header { padding: 12px 16px; flex-shrink: 0; }
                    .modal-header h3 { font-size: 15px; }
                    .modal-body { padding: 16px; flex: 1; overflow-y: auto; -webkit-overflow-scrolling: touch; min-height: 0; }
                    .modal-footer { padding: 10px 16px; flex-shrink: 0; gap: 8px; }
                    .modal-footer .btn { padding: 8px 14px; font-size: 13px; }
                    .template-grid { grid-template-columns: 1fr; }
                    .form-group { margin-bottom: 12px; }
                    .form-group label { font-size: 12px; margin-bottom: 6px; }
                    .form-control { padding: 10px 12px; font-size: 16px; }
                    textarea.form-control { min-height: 60px; }
                    .welcome-section { padding: 12px; margin-top: 4px; }
                    .welcome-section h4 { font-size: 13px; margin-bottom: 10px; }
                    .toggle-item { padding: 8px 10px; }
                    .toggle-label { font-size: 12px; }
                    .mobile-header-btn { display: flex !important; margin-left: 8px; align-items: center; justify-content: center; }
                }
                .mobile-header-btn { display: none; }
            `}</style>

            <div className="page-header">
                <div>
                    <h1 className="page-title">باشگاه مشتریان</h1>
                    <p className="page-subtitle">مدیریت مشتریان و ارسال پیام</p>
                </div>
                <div className="tab-nav">
                    <button className={`tab-btn ${activeTab === 'customers' ? 'active' : ''}`} onClick={() => setActiveTab('customers')}><FiUsers size={16} /> مشتریان</button>
                    <button className={`tab-btn ${activeTab === 'templates' ? 'active' : ''}`} onClick={() => setActiveTab('templates')}><FiMessageSquare size={16} /> قالب‌ها</button>
                </div>
            </div>

            {activeTab === 'customers' ? (
                <>
                    <div className="stats-bar">
                        <div className="stat-item">
                            <div className="stat-icon blue"><FiUsers size={20} /></div>
                            <div><div className="stat-value">{customers.length}</div><div className="stat-label">کل مشتریان</div></div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-icon green"><FiMessageSquare size={20} /></div>
                            <div><div className="stat-value">{templates.length}</div><div className="stat-label">قالب پیام</div></div>
                        </div>
                    </div>
                    <div className="toolbar">
                        <div className="search-box">
                            <FiSearch size={18} />
                            <input type="text" placeholder="جستجو در نام، شماره یا توضیحات..." value={search} onChange={(e) => setSearch(e.target.value)} />
                        </div>
                        <button className="btn btn-success" onClick={handleExcelImportTrigger}><FiDownload size={16} /> درون‌ریزی</button>
                        <button className="btn btn-secondary" onClick={() => exportToExcel(filteredCustomers)}><FiDownload size={16} /> خروجی اکسل</button>
                        <button className="btn btn-secondary" onClick={openSmsModal}>
                            <FiSend size={16} /> {selected ? 'ارسال پیام' : 'ارسال گروهی (SMS)'}
                        </button>
                        <button className="btn btn-primary" onClick={openAddModal}><FiPlus size={16} /> افزودن مشتری</button>
                    </div>
                    {loading ? (
                        <div className="empty-state"><p>در حال بارگذاری...</p></div>
                    ) : filteredCustomers.length === 0 ? (
                        <div className="empty-state"><FiUsers size={48} /><p>هنوز مشتری‌ای ثبت نشده است</p></div>
                    ) : (
                        <table className="data-table">
                            <thead><tr><th style={{ width: 40 }}>#</th><th>مشتری</th><th className="hide-mobile">مجموعه</th><th className="hide-mobile">تاریخ عضویت</th><th style={{ width: 110 }}>عملیات</th></tr></thead>
                            <tbody>
                                {filteredCustomers.map((customer, idx) => (
                                    <tr key={customer.id} className={selected === customer.id ? 'selected' : ''} onClick={() => toggleSelect(customer.id)}>
                                        <td style={{ color: '#64748b', fontWeight: 600 }}>{idx + 1}</td>
                                        <td>
                                            <div className="customer-cell">
                                                <div className="customer-avatar">{customer.image_url ? <img src={customer.image_url} alt="" /> : <FiUsers size={18} />}</div>
                                                <div className="customer-info"><h4>{customer.name || 'بدون نام'}</h4><span>{customer.phone}</span></div>
                                            </div>
                                        </td>
                                        <td className="hide-mobile">{customer.park_name ? <span className="badge badge-park">{customer.park_name}</span> : <span style={{ color: '#475569' }}>—</span>}</td>
                                        <td className="hide-mobile" style={{ color: '#64748b', fontSize: 13 }}>{new Date(customer.created_at).toLocaleDateString('fa-IR')}</td>
                                        <td>
                                            <div className="action-btns">
                                                <button className="action-btn link" onClick={(e) => { e.stopPropagation(); window.open(`/fa/club/${customer.slug || customer.id}`, '_blank'); }} title="صفحه اختصاصی"><FiExternalLink size={14} /></button>
                                                <button className="action-btn edit" onClick={(e) => { e.stopPropagation(); openEditModal(customer); }} title="ویرایش"><FiEdit2 size={14} /></button>
                                                <button className="action-btn delete" onClick={(e) => { e.stopPropagation(); handleDelete(customer.id); }} title="حذف"><FiTrash2 size={14} /></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </>
            ) : (
                <>
                    <div className="toolbar" style={{ justifyContent: 'space-between' }}>
                        <p style={{ color: '#64748b', fontSize: 14, margin: 0 }}>متغیرها: <code style={{ color: 'var(--primary)' }}>{"{{name}}"}</code> نام • <code style={{ color: 'var(--primary)' }}>{"{{link}}"}</code> لینک</p>
                        <button className="btn btn-primary" onClick={() => { setEditingTemplate(null); setTemplateForm({ name: '', text: '', whatsappText: '', isWelcome: false }); setIsTemplateModalOpen(true); }}><FiPlus size={16} /> قالب جدید</button>
                    </div>
                    <div className="template-grid">
                        {templates.map(template => (
                            <div key={template.id} className={`template-card ${template.isWelcome ? 'welcome' : ''}`}>
                                <div className="template-card-header"><h4>{template.name}</h4>{template.isWelcome && <span className="template-badge">خوش‌آمدگویی</span>}</div>
                                <p className="template-text">{template.text}</p>
                                <div className="template-actions">
                                    <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => { setEditingTemplate(template); setTemplateForm({ name: template.name, text: template.text, whatsappText: template.whatsappText || template.text, isWelcome: template.isWelcome }); setIsTemplateModalOpen(true); }}><FiEdit2 size={14} /> ویرایش</button>
                                    <button className="btn btn-secondary" style={{ color: '#ef4444' }} onClick={() => handleDeleteTemplate(template.id)}><FiTrash2 size={14} /></button>
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            )}

            {isModalOpen && (
                <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
                    <div className="modal" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>{editingCustomer ? 'ویرایش مشتری' : 'افزودن مشتری'}</h3>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                <button className="btn btn-primary btn-sm mobile-header-btn" onClick={handleSaveCustomer} style={{ padding: '6px 12px', fontSize: 13, height: 32 }}>{editingCustomer ? 'ویرایش' : 'ذخیره'}</button>
                                <button className="modal-close" onClick={() => setIsModalOpen(false)}><FiX size={20} /></button>
                            </div>
                        </div>
                        <form onSubmit={handleSaveCustomer} className="modal-form">
                            <div className="modal-body">
                                <div className="form-row">
                                    <div className="form-group"><label>نام و نام خانوادگی</label><input className="form-control" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} placeholder="مثال: احمد رضایی" /></div>
                                    <div className="form-group"><label>شماره تماس *</label><input className="form-control" value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} placeholder="09123456789" required style={{ direction: 'ltr', textAlign: 'left' }} /></div>
                                </div>
                                <div className="form-row">
                                    <div className="form-group"><label>نام مجموعه / شهربازی</label><input className="form-control" value={formData.park_name} onChange={e => setFormData({ ...formData, park_name: e.target.value })} placeholder="مثال: شهربازی ارم" /></div>
                                    <div className="form-group"><label>موقعیت مکانی</label><input className="form-control" value={formData.park_location} onChange={e => setFormData({ ...formData, park_location: e.target.value })} placeholder="مثال: تهران" /></div>
                                </div>
                                <div className="form-group"><label>توضیحات</label><textarea className="form-control" rows="2" value={formData.comment} onChange={e => setFormData({ ...formData, comment: e.target.value })} placeholder="یادداشت اختیاری..." /></div>
                                {!editingCustomer && welcomeTemplate && (
                                    <div className="welcome-section">
                                        <h4><FiMessageSquare size={16} /> ارسال پیام خوش‌آمدگویی</h4>
                                        <div className="toggle-row">
                                            <label className={`toggle-item ${sendWelcomeSms ? 'active' : ''}`}><input type="checkbox" checked={sendWelcomeSms} onChange={e => setSendWelcomeSms(e.target.checked)} /><div className="toggle-check">{sendWelcomeSms && <FiCheck size={14} color="#fff" />}</div><span className="toggle-label">پیامک</span></label>
                                            <label className={`toggle-item ${sendWelcomeWhatsapp ? 'active' : ''}`}><input type="checkbox" checked={sendWelcomeWhatsapp} onChange={e => setSendWelcomeWhatsapp(e.target.checked)} /><div className="toggle-check">{sendWelcomeWhatsapp && <FiCheck size={14} color="#fff" />}</div><span className="toggle-label">واتساپ</span></label>
                                        </div>
                                    </div>
                                )}
                            </div>
                            <div className="modal-footer"><button type="button" className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>انصراف</button><button type="submit" className="btn btn-primary"><FiCheck size={16} /> ذخیره</button></div>
                        </form>
                    </div>
                </div>
            )}

            {isSmsModalOpen && (
                <div className="modal-overlay" onClick={() => setIsSmsModalOpen(false)}>
                    <div className="modal lg" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>ارسال پیام</h3>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                <button className="btn btn-primary btn-sm mobile-header-btn" onClick={handleSendSms} disabled={smsSending || (!sendSmsOption && !sendWhatsappOption)} style={{ padding: '6px 12px', fontSize: 13, height: 32 }}>{smsSending ? '...' : 'ارسال'}</button>
                                <button className="modal-close" onClick={() => setIsSmsModalOpen(false)}><FiX size={20} /></button>
                            </div>
                        </div>
                        <div className="modal-body">
                            <div style={{ background: 'rgba(99, 102, 241, 0.1)', padding: '12px 16px', borderRadius: 8, marginBottom: 20, display: 'flex', alignItems: 'center', gap: 10 }}><FiUsers color="var(--primary)" /><span style={{ fontSize: 14 }}>گیرندگان: <strong>{selected ? '۱ نفر انتخاب شده' : `${filteredCustomers.length} نفر`}</strong></span></div>
                            <div className="form-group"><label>انتخاب قالب</label><div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>{templates.map(t => (<button key={t.id} type="button" className={`btn ${selectedTemplate === t.id ? 'btn-primary' : 'btn-secondary'}`} onClick={() => { setSmsMessage(t.text); setWhatsappMessage(t.whatsappText || t.text); setSelectedTemplate(t.id); }}>{t.name}</button>))}</div></div>
                            <div className="form-row">
                                <div className="form-group" style={{ flex: 1, opacity: sendSmsOption ? 1 : 0.5 }}>
                                    <label>متن پیامک</label>
                                    <textarea className="form-control" value={smsMessage} onChange={e => { setSmsMessage(e.target.value); setSelectedTemplate(null); }} placeholder="متن پیامک را وارد کنید..." style={{ minHeight: 150 }} disabled={!sendSmsOption} />
                                    <small style={{ color: '#64748b' }}>{smsMessage.length} کاراکتر</small>
                                </div>
                                <div className="form-group" style={{ flex: 1, opacity: sendWhatsappOption ? 1 : 0.5 }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                                        <label style={{ margin: 0 }}>متن واتساپ</label>
                                        <button type="button" className="btn btn-secondary" style={{ padding: '4px 10px', fontSize: 11 }} onClick={() => setWhatsappMessage(smsMessage)} disabled={!sendWhatsappOption}>
                                            <FiCopy size={12} /> کپی از پیامک
                                        </button>
                                    </div>
                                    <textarea className="form-control" value={whatsappMessage} onChange={e => setWhatsappMessage(e.target.value)} placeholder="متن واتساپ را وارد کنید..." style={{ minHeight: 150 }} disabled={!sendWhatsappOption} />
                                </div>
                            </div>
                            <div className="welcome-section" style={{ marginTop: 20 }}>
                                <h4><FiSettings size={16} /> انتخاب روش ارسال</h4>
                                <div className="toggle-row">
                                    <label className={`toggle-item ${sendSmsOption ? 'active' : ''}`}><input type="checkbox" checked={sendSmsOption} onChange={e => setSendSmsOption(e.target.checked)} /><div className="toggle-check">{sendSmsOption && <FiCheck size={14} color="#fff" />}</div><span className="toggle-label">پیامک (SMS)</span></label>
                                    <label className={`toggle-item ${sendWhatsappOption ? 'active' : ''}`}><input type="checkbox" checked={sendWhatsappOption} onChange={e => setSendWhatsappOption(e.target.checked)} /><div className="toggle-check">{sendWhatsappOption && <FiCheck size={14} color="#fff" />}</div><span className="toggle-label">واتساپ</span></label>
                                </div>
                            </div>
                        </div>
                        <div className="modal-footer"><button className="btn btn-secondary" onClick={() => setIsSmsModalOpen(false)}>انصراف</button><button className="btn btn-primary" onClick={handleSendSms} disabled={smsSending || !smsMessage}>{smsSending ? 'در حال ارسال...' : <><FiSend size={16} /> ارسال</>}</button></div>
                    </div>
                </div>
            )}

            {isTemplateModalOpen && (
                <div className="modal-overlay" onClick={() => setIsTemplateModalOpen(false)}>
                    <div className="modal" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>{editingTemplate ? 'ویرایش قالب' : 'قالب جدید'}</h3>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                <button className="btn btn-primary btn-sm mobile-header-btn" onClick={handleSaveTemplate} style={{ padding: '6px 12px', fontSize: 13, height: 32 }}>ذخیره</button>
                                <button className="modal-close" onClick={() => setIsTemplateModalOpen(false)}><FiX size={20} /></button>
                            </div>
                        </div>
                        <div className="modal-body">
                            <div className="form-group"><label>نام قالب</label><input className="form-control" value={templateForm.name} onChange={e => setTemplateForm({ ...templateForm, name: e.target.value })} placeholder="مثال: پیام تبریک" /></div>
                            <div className="form-group"><label>متن پیامک (SMS)</label><textarea className="form-control" value={templateForm.text} onChange={e => setTemplateForm({ ...templateForm, text: e.target.value })} placeholder="سلام {{name}} عزیز..." style={{ minHeight: 100 }} /></div>
                            <div className="form-group">
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                                    <label style={{ margin: 0 }}>متن واتساپ</label>
                                    <button type="button" className="btn btn-secondary" style={{ padding: '4px 10px', fontSize: 11 }} onClick={() => setTemplateForm({ ...templateForm, whatsappText: templateForm.text })}><FiCopy size={12} /> کپی از پیامک</button>
                                </div>
                                <textarea className="form-control" value={templateForm.whatsappText} onChange={e => setTemplateForm({ ...templateForm, whatsappText: e.target.value })} placeholder="متن واتساپ با ایموجی..." style={{ minHeight: 100 }} />
                            </div>
                            <div className="form-group"><label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}><input type="checkbox" checked={templateForm.isWelcome} onChange={e => setTemplateForm({ ...templateForm, isWelcome: e.target.checked })} style={{ width: 18, height: 18, accentColor: 'var(--primary)' }} /><span>استفاده به عنوان پیام خوش‌آمدگویی</span></label></div>
                        </div>
                        <div className="modal-footer"><button className="btn btn-secondary" onClick={() => setIsTemplateModalOpen(false)}>انصراف</button><button className="btn btn-primary" onClick={handleSaveTemplate}><FiCheck size={16} /> ذخیره</button></div>
                    </div>
                </div>
            )}
        </div>
    )
}
