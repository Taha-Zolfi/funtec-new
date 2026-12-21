'use client'

import { useEffect, useRef, useState } from 'react'
import { Bookmark, Check, ChevronDown, Heart, List, Share2, Phone } from 'lucide-react'
import PhoneModal from '@/app/components/PhoneModal/PhoneModal'
import press from './post.module.css'
import guide from './guide.module.css'

export function Contact({ children, locale = 'fa', custom = true }) {
  const s = custom ? guide : press
  const [open, setOpen] = useState(false)
  const trigger = useRef(null)
  const [color, setColor] = useState()
  return (
    <>
      <button
        ref={trigger}
        className={s.contact}
        type="button"
        onClick={() => {
          if (custom) setColor(getComputedStyle(trigger.current).getPropertyValue('--accent'))
          setOpen(true)
        }}
      >
        <Phone size={18} /> {children}
      </button>
      {open && (
        <PhoneModal
          locale={locale}
          themeColor={color}
          onClose={() => {
            setOpen(false)
            trigger.current.focus({ preventScroll: true })
          }}
        />
      )}
    </>
  )
}

export function Actions({ title, link, labels, like, custom = true }) {
  const s = custom ? guide : press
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

export function Contents({ items, label, custom = true }) {
  const s = custom ? guide : press
  const [active, setActive] = useState(items[0]?.id)
  const progress = useRef(null)
  const percent = useRef(null)
  const drawer = useRef(null)
  const list = useRef(null)
  useEffect(() => {
    const sections = items.map((item) => document.getElementById(item.id)).filter(Boolean)
    const article = document.getElementById('post')
    function update() {
      const remaining = article.getBoundingClientRect().bottom - window.innerHeight
      const length = Math.max(1, article.offsetHeight - window.innerHeight)
      const fraction = Math.max(0, Math.min(1, 1 - remaining / length))
      progress.current.style.transform = 'scaleX(' + fraction + ')'
      if (percent.current) percent.current.textContent = Math.round(fraction * 100).toLocaleString('fa') + '٪'
      const current = sections.findLast(
        (section) => section.getBoundingClientRect().top <= window.innerHeight * 0.32,
      )
      setActive((remaining <= 1 ? sections.at(-1) : current || sections[0])?.id)
    }
    let frame
    const schedule = () => {
      if (!frame)
        frame = requestAnimationFrame(() => {
          frame = 0
          update()
        })
    }
    const observer = new ResizeObserver(schedule)
    observer.observe(article)
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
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
      {custom && <i aria-hidden="true" />}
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
              {custom && (
                <small ref={percent} aria-hidden="true">
                  ۰٪
                </small>
              )}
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
              {custom && <span>{items.find((item) => item.id === active)?.title}</span>}
              <ChevronDown />
            </summary>
            <nav aria-label={label}>{links}</nav>
          </details>
        </aside>
      )}
    </>
  )
}
