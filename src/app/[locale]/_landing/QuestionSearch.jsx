'use client'

import { useRef, useState } from 'react'
import { Search, X } from 'lucide-react'
import s from './information.module.css'

const labels = {
  fa: ['جستجو در پرسش‌ها و پاسخ‌ها', 'نتیجه‌ای پیدا نشد', 'پاک کردن جستجو'],
  en: ['Search questions and answers', 'No matches found', 'Clear search'],
  ar: ['البحث في الأسئلة والإجابات', 'لا توجد نتائج', 'مسح البحث'],
}
const normalize = (text) =>
  text
    .normalize('NFKC')
    .toLowerCase()
    .replace(/ك/g, 'ک')
    .replace(/ي/g, 'ی')
    .replace(/[\s\u200c\u064b-\u065f]/g, '')

export default function QuestionSearch({ locale }) {
  const saved = useRef(null)
  const [results, setResults] = useState(null)
  const [label, empty, clear] = labels[locale]
  function filter(input) {
    const query = normalize(input.value)
    const group = document.getElementById('qa-list')
    const scrollToTop = window.matchMedia('(min-width:821px)').matches && group.getBoundingClientRect().top < 0
    if (query && !saved.current) saved.current = new Set(group.querySelectorAll('details[open]'))
    let matches = 0
    group.querySelectorAll('details').forEach((row) => {
      const hidden = !!query && !normalize(row.textContent).includes(query)
      if (row.hidden !== hidden) row.hidden = hidden
      if (!row.hidden) {
        matches++
        if (query && !row.open) row.open = true
        else if (!query && saved.current) row.open = saved.current.has(row)
      }
    })
    if (!query) saved.current = null
    setResults(input.value ? matches : null)
    if (scrollToTop) document.getElementById('faq').scrollIntoView({ behavior: 'instant' })
  }
  return (
    <div className={s.search}>
      <Search size={20} />
      <input
        type="text"
        aria-controls="qa-list"
        placeholder={label}
        aria-label={label}
        onChange={(event) => filter(event.currentTarget)}
      />
      {results !== null && (
        <button
          aria-label={clear}
          onClick={(event) => {
            const input = event.currentTarget.previousElementSibling
            input.value = ''
            input.focus()
            filter(input)
          }}
        >
          <X size={18} />
        </button>
      )}
      <span role="status">{results === 0 ? empty : results?.toLocaleString(locale)}</span>
    </div>
  )
}
