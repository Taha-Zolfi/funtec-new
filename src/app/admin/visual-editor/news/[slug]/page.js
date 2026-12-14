"use client"

import React from "react"
import { useParams, useRouter } from "next/navigation"
import { FiArrowLeft } from "react-icons/fi"
import VisualPageEditor from "@/app/admin/components/VisualPageEditor"
import "../../../AdminPanel2.css"

export default function VisualEditorNewsSlugPage() {
    const params = useParams()
    const router = useRouter()
    const slug = decodeURIComponent(params?.slug || "")

    return (
        <div className="admin-page vpe-page" dir="rtl">
            <div className="vpe-page-bar">
                <button className="admin-btn ghost" onClick={() => router.push("/admin/visual-editor")}>
                    <FiArrowLeft /> همه صفحات
                </button>
                <span className="vpe-page-title">خبر: {slug}</span>
            </div>
            <VisualPageEditor slug={slug} pageType="news" initialLocale="fa" />
        </div>
    )
}
