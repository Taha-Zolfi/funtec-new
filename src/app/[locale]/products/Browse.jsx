'use client'

import { Children, useRef, useState } from 'react'
import { Rows3, GalleryVertical, LayoutGrid, Zap, Users, Blocks, Search, X, SearchX } from 'lucide-react'
import { groups, labels } from './copy'
import s from './products.module.css'

const icons = [LayoutGrid, Zap, Users, Blocks]
function normalize(text) {
  return text
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[يى]/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[أإآ]/g, 'ا')
    .replace(/[\s\u200c\u064B-\u065Fـ-]/g, '')
}

export default function Browse({ locale, items, children, help }) {
  const [category, setCategory] = useState('all')
  const [query, setQuery] = useState('')
  const [compact, setCompact] = useState(false)
  const input = useRef(null)
  const t = labels[locale]
  const term = normalize(query)
  const cards = Children.toArray(children).filter((_, index) => {
    const item = items[index]
    return (category === 'all' || category === item.category) && normalize(item.search).includes(term)
  })
  function clear() {
    setQuery('')
    input.current.focus()
  }
  return (
    <div className={s.browse}>
      <div className={s.toolbar}>
        <div className={s.filters} role="group" aria-label={t.filters[0]}>
          {groups.map((group, i) => {
            const Icon = icons[i]
            return (
              <button
                type="button"
                key={group}
                aria-label={t.filters[i]}
                aria-pressed={category === group}
                aria-controls="games"
                onClick={() => setCategory(group)}
              >
                <Icon size={18} aria-hidden="true" />
                <span className={s.fullName}>{t.filters[i]}</span>
                <span className={s.tabName}>{t.tabs[i]}</span>
              </button>
            )
          })}
        </div>
        <div className={s.tools}>
          <div className={s.search}>
            <Search size={20} aria-hidden="true" />
            <input
              ref={input}
              value={query}
              placeholder={t.search + '…'}
              aria-label={t.search}
              type="search"
              autoComplete="off"
              onChange={(e) => setQuery(e.target.value)}
            />
            {query && (
              <button aria-label={t.clear} onClick={clear}>
                <X size={18} />
              </button>
            )}
          </div>
          <button
            className={s.viewMode}
            type="button"
            aria-controls="games"
            aria-label={t.compact}
            aria-pressed={compact}
            onClick={() => setCompact(!compact)}
          >
            {compact ? <GalleryVertical size={21} /> : <Rows3 size={21} />}
          </button>
        </div>
      </div>
      <span className={s.sr} role="status">
        {cards.length ? new Intl.NumberFormat(locale).format(cards.length) + ' ' + t.count : t.empty}
      </span>
      <div id="games" data-compact={compact} className={s.cards}>
        {cards}
        {cards.length === items.length && cards.length % 3 === 2 && help}
        {!cards.length && (
          <div className={s.empty}>
            <SearchX size={42} />
            <p>{t.empty}</p>
            <button
              onClick={() => {
                setCategory('all')
                clear()
              }}
            >
              {t.reset}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
