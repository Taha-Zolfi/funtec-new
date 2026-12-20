'use client'

import { useEffect, useRef, useState } from 'react'
import { Bookmark, Check, ChevronDown, Heart, List, Share2, Phone } from 'lucide-react'
import PhoneModal from '@/app/components/PhoneModal/PhoneModal'
import s from './post.module.css'

export function Contact({ children, locale = 'fa' }) {
  const [open, setOpen] = useState(false)
  const trigger = useRef(null)
  return (
    <>
      <button ref={trigger} className={s.contact} type="button" onClick={() => setOpen(true)}>
        <Phone size={18} /> {children}
      </button>
      {open && (
        <PhoneModal
          locale={locale}
          onClose={() => {
            setOpen(false)
            trigger.current.focus({ preventScroll: true })
          }}
        />
      )}
    </>
  )
}

export function Actions({ title, link, labels, like }) {
  const [saved, setSaved] = useState({})
  const [result, setResult] = useState('')
  const storage = 'funtec-journal:' + link
  useEffect(() => {
    try {
      setSaved(JSON.parse(localStorage.getItem(storage)) || {})
    } catch {}
  }, [storage])
  useEffect(() => {
    if (!result) return
    const id = setTimeout(() => setResult(''), 3500)
    return () => clearTimeout(id)
  }, [result])

  function toggle(key) {
    const next = { ...saved, [key]: !saved[key] }
    setSaved(next)
    try {
      localStorage.setItem(storage, JSON.stringify(next))
    } catch {}
    setResult(next[key] ? labels[key + 'On'] : labels[key + 'Off'])
  }

  async function share() {
    try {
      if (navigator.share) {
        await navigator.share({ title, url: link })
        return
      }
      await navigator.clipboard.writeText(link)
      setResult(labels.copied)
    } catch (error) {
      if (error.name !== 'AbortError') window.prompt(labels.share, link)
    }
  }

  return (
    <div className={s.actions}>
      <button type="button" title={labels.share} aria-label={labels.share} onClick={share}>
        {result === labels.copied ? <Check /> : <Share2 />}
      </button>
      <button
        type="button"
        title={labels.save}
        aria-label={labels.save}
        aria-pressed={!!saved.save}
        onClick={() => toggle('save')}
      >
        <Bookmark />
      </button>
      {like && (
        <button
          type="button"
          title={labels.like}
          aria-label={labels.like}
          aria-pressed={!!saved.like}
          onClick={() => toggle('like')}
        >
          <Heart />
        </button>
      )}
      <span role="status">{result}</span>
    </div>
  )
}

export function Contents({ items, label }) {
  const [active, setActive] = useState(items[0]?.id)
  const progress = useRef(null)
  const drawer = useRef(null)
  const list = useRef(null)
  useEffect(() => {
    const sections = items.map((item) => document.getElementById(item.id)).filter(Boolean)
    const article = document.getElementById('post')
    function update() {
      const remaining = article.getBoundingClientRect().bottom - window.innerHeight
      const length = Math.max(1, article.offsetHeight - window.innerHeight)
      progress.current.style.transform = 'scaleX(' + Math.max(0, Math.min(1, 1 - remaining / length)) + ')'
      const current = sections.findLast(
        (section) => section.getBoundingClientRect().top <= window.innerHeight * 0.32,
      )
      setActive((remaining <= 1 ? sections.at(-1) : current || sections[0])?.id)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [items])

  useEffect(() => {
    const nav = list.current
    const current = nav?.querySelector('[aria-current]')
    if (current) {
      const y = current.offsetTop - nav.scrollTop
      if (y < 0 || y + current.offsetHeight > nav.clientHeight)
        nav.scrollTop = current.offsetTop - nav.clientHeight / 3
    }
  }, [active])

  const links = items.map(({ id, title }) => (
    <a
      key={id}
      href={'#' + id}
      aria-current={active === id ? 'location' : undefined}
      onClick={() => {
        drawer.current.open = false
      }}
    >
      {title}
    </a>
  ))
  return (
    <>
      <div className={s.progress} ref={progress} />
      {items.length > 0 && (
        <aside className={s.contents}>
          <div className={s.rail}>
            <h2>
              <List />
              {label}
            </h2>
            <nav ref={list} aria-label={label}>
              {links}
            </nav>
          </div>
          <details
            className={s.drawer}
            ref={drawer}
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                drawer.current.open = false
                drawer.current.querySelector('summary').focus()
              }
            }}
          >
            <summary>
              <List />
              {label}
              <ChevronDown />
            </summary>
            <nav aria-label={label}>{links}</nav>
          </details>
        </aside>
      )}
    </>
  )
}
