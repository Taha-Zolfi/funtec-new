"use client"

import React from "react"
import ApplyVisualEdits from "@/app/admin/components/ApplyVisualEdits"

export default function NewsPageVisualShell({ slug, locale, children }) {
  return (
    <>
      <ApplyVisualEdits entityType="visual" entitySlug={`news:${slug}`} locale={locale || "fa"} />
      {children}
    </>
  )
}
