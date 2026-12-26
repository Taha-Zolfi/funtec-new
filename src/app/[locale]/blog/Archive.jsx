'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import {
  ArrowLeft, ArrowRight, ChartNoAxesCombined, ChevronDown, Gamepad2, LayoutGrid,
  ListFilter, Newspaper, Rocket, Search, SearchX, ShoppingBag, X,
} from 'lucide-react'
import { getUrl } from '@/lib/utils'
import { labels } from './copy'
import s from './blog.module.css'

const icons = { all: LayoutGrid, buying: ShoppingBag, business: ChartNoAxesCombined, setup: Rocket, games: Gamepad2, news: Newspaper }

function normalize(text) {
  return text.normalize('NFKC').toLowerCase()
    .replace(/[يى]/g, 'ی').replace(/ك/g, 'ک').replace(/[أإآ]/g, 'ا')
    .replace(/[۰-۹]/g, digit => '۰۱۲۳۴۵۶۷۸۹'.indexOf(digit))
    .replace(/[٠-٩]/g, digit => '٠١٢٣٤٥٦٧٨٩'.indexOf(digit))
    .replace(/[\s\u200c\u064b-\u065fـ-]/g, '')
}

function Story({ item, locale, lead }) {
  const t = labels[locale]
  const Arrow = locale === 'en' ? ArrowRight : ArrowLeft
  const [failed, setFailed] = useState(false)
  const source = failed ? '/images/blog/cover.jpg' : item.image
  const local = /^\/[\w./-]+$/.test(source) && !source.startsWith('/api/')
  return (
    <article className={s.story}>
      <a href={item.href} hrefLang={item.language}>
        <div className={s.photo}>
          <Image
            src={source} alt="" fill unoptimized={!local}
            loading={lead ? 'eager' : 'lazy'}
            sizes={lead ? '(max-width: 760px) 92vw, 52vw' : '(max-width: 600px) 92vw, (max-width: 1000px) 44vw, 30vw'}
            onError={() => setFailed(true)}
          />
        </div>
        <div className={s.summary}>
          <div className={s.byline}>
            {t.categories[item.topic]}
            {item.language !== locale && <span>{t.persian}</span>}
          </div>
          <h2 dir="auto">{item.title}</h2>
          {item.excerpt && <p dir="auto">{item.excerpt}</p>}
          <span className={s.read}>{t.read}<Arrow size={18} /></span>
        </div>
      </a>
    </article>
  )
}

export default function Archive({ locale, items, children, initialQuery, initialTopic, initialSort }) {
  const t = labels[locale]
  const topics = Object.keys(icons).filter(topic => topic === 'all' || items.some(item => item.topic === topic))
  const orders = Object.keys(t.orders).filter(key => key !== 'popular' || items.some(item => item.views))
  const [query, setQuery] = useState(initialQuery)
  const [topic, setTopic] = useState(topics.includes(initialTopic) ? initialTopic : 'all')
  const [sort, setSort] = useState(orders.includes(initialSort) ? initialSort : 'picks')
  const input = useRef(null)
  const results = useRef(null)

  function update(q, category, order) {
    setQuery(q)
    setTopic(category)
    setSort(order)
    const url = new URL(window.location.href)
    for (const [key, value] of Object.entries({ q, topic: category !== 'all' && category, sort: order !== 'picks' && order })) {
      if (value) url.searchParams.set(key, value)
      else url.searchParams.delete(key)
    }
    window.history.replaceState(null, '', url)
  }

  const term = normalize(query)
  const matches = items.filter(item => {
    if (topic !== 'all' && item.topic !== topic) return false
    return !term || normalize([item.title, item.excerpt, item.search, t.categories[item.topic]].join(' ')).includes(term)
  })
  if (sort === 'popular') matches.sort((a, b) => b.views - a.views)
  if (sort === 'latest' || sort === 'oldest') {
    matches.sort((a, b) => {
      if (!a.timestamp || !b.timestamp) return b.timestamp - a.timestamp
      return sort === 'latest' ? b.timestamp - a.timestamp : a.timestamp - b.timestamp
    })
  }
  const count = new Intl.NumberFormat(locale).format(matches.length)
  const countText = count + ' ' + (locale === 'en' && matches.length === 1 ? 'article' : t.results)
  const filtered = term || topic !== 'all'
  const spotlight = !filtered && sort === 'picks' && matches.length >= 3

  return (
    <>
      <div className={s.cover}>
        <picture className={s.park}>
          <source media="(max-width: 760px), (max-width: 1380px) and (max-resolution: 1dppx)" srcSet="/images/blog/park-840.webp" />
          <img src="/images/blog/park-1672.webp" width="1672" height="941" alt={t.image} fetchPriority="high" />
        </picture>
        <div className={s.wrap}>
          <div className={s.intro}>
            {children}
            <form role="search" className={s.search} action={getUrl(locale, '/blog')} onSubmit={event => {
              event.preventDefault()
              results.current.focus({ preventScroll: true })
              results.current.scrollIntoView({ block: 'start' })
            }}>
              <input ref={input} name="q" type="search" value={query} aria-label={t.search}
                placeholder={t.search + '…'} autoComplete="off" aria-controls="articles"
                onChange={event => update(event.target.value, topic, sort)} />
              {query && (
                <button type="button" aria-label={t.clear} onClick={() => {
                  update('', topic, sort)
                  input.current.focus()
                }}><X size={19} /></button>
              )}
              <button type="submit" aria-label={t.submit}><Search size={23} strokeWidth={2.2} /></button>
            </form>
          </div>
        </div>
      </div>
      <div className={s.wrap} ref={results} tabIndex={-1} id="articles">
        <div className={s.toolbar}>
          <div className={s.topics} role="group" aria-label={t.topics}>
            {topics.map(key => {
              const Icon = icons[key]
              return (
                <button key={key} type="button" aria-pressed={key === topic}
                  onClick={() => update(query, key, sort)}>
                  <Icon size={19} /><span className={s.longLabel}>{t.categories[key]}</span>
                  <span className={s.shortLabel}>{t.short[key] || t.categories[key]}</span>
                </button>
              )
            })}
          </div>
          {!filtered && <span className={s.count} aria-hidden="true">{countText}</span>}
          <label className={s.sort}>
            <ListFilter size={19} />{t.orders[sort]}<ChevronDown size={16} />
            <select aria-label={t.sort} value={sort} onChange={event => update(query, topic, event.target.value)}>
              {orders.map(key => <option key={key} value={key}>{t.orders[key]}</option>)}
            </select>
          </label>
        </div>
        <div className={filtered ? s.feedback : 'sr-only'}>
          <span role="status">{matches.length ? countText : t.empty}</span>
          {filtered && <button type="button" onClick={() => {
            update('', 'all', 'picks')
            input.current.focus()
          }}>{t.reset}<X size={16} /></button>}
        </div>
        {matches.length ? (
          <div className={s.stories} data-spotlight={spotlight}>
            {matches.map((item, index) => (
              <Story item={item} key={item.href} locale={locale} lead={spotlight && index === 0} />
            ))}
          </div>
        ) : <div className={s.empty}><SearchX size={55} /></div>}
      </div>
    </>
  )
}
