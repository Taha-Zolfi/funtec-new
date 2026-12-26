'use client'

import { useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Expand,
  X,
  RotateCcw,
  Grid3X3,
  Timer,
  Palette,
  Trophy,
  Plus,
  Calculator,
} from 'lucide-react'
import { modes } from './basketballContent'
import s from './BasketballArenaPage.module.css'

const digits = new Intl.NumberFormat('fa-IR')
const lanes = [
  ['زرد', '#ffcf54'],
  ['قرمز', '#ff534d'],
  ['بنفش', '#ef66ff'],
  ['سبز', '#47f9af'],
  ['آبی', '#4b9dff'],
]
const icons = [Grid3X3, Timer, Palette, Trophy]

export function Gallery({ items }) {
  const ref = useRef(null)
  const [index, show] = useState(0)
  const start = useRef(null)
  const step = (n) => show((i) => (i + items.length + n) % items.length)
  return (
    <>
      <div className={s.shots}>
        {items.map(({ src, thumb, alt, title }, i) => (
          <button
            type="button"
            key={src}
            onClick={() => {
              show(i)
              ref.current.showModal()
            }}
            aria-haspopup="dialog"
          >
            <picture>
              <source media="(max-width: 580px)" srcSet={thumb} />
              <img src={src} alt={alt} loading="lazy" fetchPriority="low" />
            </picture>
            <span>
              {title}
              <Expand size={18} />
            </span>
          </button>
        ))}
      </div>
      <dialog
        ref={ref}
        aria-label="عکس‌های واقعی فلای‌بال"
        className={s.viewer}
        onClick={(e) => {
          if (e.target === ref.current) ref.current.close()
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(-1)
          if (e.key === 'ArrowLeft') step(1)
        }}
      >
        <button type="button" onClick={() => ref.current.close()} aria-label="بستن">
          <X />
        </button>
        <img
          src={items[index].src}
          alt={items[index].alt}
          loading="lazy"
          onTouchStart={(e) => {
            start.current = e.touches.length === 1 ? e.touches[0].clientX : null
          }}
          onTouchCancel={() => {
            start.current = null
          }}
          onTouchEnd={(e) => {
            if (start.current !== null) {
              const dx = e.changedTouches[0].clientX - start.current
              if (Math.abs(dx) > 55) step(Math.sign(dx))
            }
            start.current = null
          }}
        />
        <div>
          <button type="button" onClick={() => step(-1)} aria-label="عکس قبلی">
            <ArrowRight />
          </button>
          <span aria-live="polite">
            {items[index].title}{' '}
            <small>
              {digits.format(index + 1)} از {digits.format(items.length)}
            </small>
          </span>
          <button type="button" onClick={() => step(1)} aria-label="عکس بعدی">
            <ArrowLeft />
          </button>
        </div>
      </dialog>
    </>
  )
}

function Scoreboard() {
  const [scores, setScores] = useState([0, 0, 0, 0, 0])
  const best = Math.max(...scores)
  const winners = lanes.filter((_, i) => scores[i] === best)
  return (
    <div id="scoreboard" className={s.board} dir="ltr">
      <div className={s.bar}>
        <strong>
          <i /> FLY BALL
        </strong>
        <button
          type="button"
          onClick={() => setScores([0, 0, 0, 0, 0])}
          title="شروع دوباره"
          aria-label="از نو، شروع دوباره"
        >
          <RotateCcw size={17} /> از نو
        </button>
      </div>
      <div className={s.lanes}>
        {lanes.map(([label, color], i) => (
          <button
            key={label}
            type="button"
            style={{ '--lane': color }}
            aria-label={label + ' ' + digits.format(scores[i]) + '، افزودن یک امتیاز'}
            onClick={() => setScores((old) => old.map((n, j) => (i === j ? n + 1 : n)))}
          >
            <span>{label}</span>
            <strong key={scores[i]}>{digits.format(scores[i])}</strong>
            <div>
              {[5, 4, 3, 2, 1].map((n) => (
                <i key={n} data-lit={scores[i] > 0 && ((scores[i] - 1) % 5) + 1 >= n} />
              ))}
            </div>
            <Plus size={19} />
          </button>
        ))}
      </div>
      <div className={s.status} role="status" dir="rtl">
        <Trophy size={18} />
        {best === 0
          ? 'امتیاز آزمایشی بدهید'
          : winners.length > 1
            ? 'تساوی در صدر با ' + digits.format(best) + ' امتیاز'
            : 'پیشتاز این دور، ' + winners[0][0] + ' با ' + digits.format(best) + ' امتیاز'}
      </div>
    </div>
  )
}

export function Playbook() {
  const [selected, setSelected] = useState(0)
  const tabs = useRef(null)
  function keydown(e, i) {
    const target = { ArrowLeft: (i + 1) % 4, ArrowRight: (i + 3) % 4, Home: 0, End: 3 }[e.key]
    if (target === undefined) return
    e.preventDefault()
    setSelected(target)
    tabs.current.children[target].focus()
  }
  return (
    <div className={s.game}>
      <div>
        <div role="tablist" aria-label="حالت بازی" className={s.tabs} ref={tabs}>
          {modes.map(({ label }, i) => {
            const Icon = icons[i]
            return (
              <button
                type="button"
                key={label}
                role="tab"
                id={'mode-' + i}
                aria-controls={'rule-' + i}
                tabIndex={selected === i ? 0 : -1}
                aria-selected={selected === i}
                onKeyDown={(e) => keydown(e, i)}
                onClick={() => setSelected(i)}
              >
                <Icon size={20} />
                {label}
              </button>
            )
          })}
        </div>
        {modes.map(({ title, body }, i) => (
          <div
            hidden={selected !== i}
            id={'rule-' + i}
            key={title}
            className={s.rule}
            role="tabpanel"
            aria-labelledby={'mode-' + i}
            tabIndex={0}
          >
            <h3>{title}</h3>
            <p>{body}</p>
          </div>
        ))}
        <div className={s.hint} id="monitor">
          <span>+</span>برای امتحان تابلوی امتیاز، روی هر رنگ بزنید. این نمونه فقط امتیاز پرتاب‌ها را جمع
          می‌کند.
        </div>
      </div>
      <Scoreboard />
    </div>
  )
}

function Drawing() {
  return (
    <svg
      viewBox="0 0 430 247"
      fill="none"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <defs>
        <pattern id="fly-net" width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M0 0l10 10M10 0L0 10" stroke="#71819c" strokeWidth=".7" />
        </pattern>
      </defs>
      <g stroke="#c6cedb">
        <path d="M66 142L84 26H346L364 142V217H66Z" fill="#121621" />
        <path d="M86 27V119L66 162V141L84 26M344 27V119L364 162V141L346 26" fill="url(#fly-net)" />
        <path d="M86 119H344L364 163H66ZM66 175H364M86 62H344" />
        <rect x="197" y="32" width="36" height="24" rx="3" />
        <path d="M97 46H173M257 46H333" strokeDasharray="4 5" />
      </g>
      {lanes.map(([label, c], i) => (
        <g key={label} stroke={c}>
          {[0, 1, 2, 3, 4].map((y) => (
            <path key={y} d={'M' + (96 + 52 * i) + ' ' + (72 + 6 * y) + 'h30'} strokeWidth="2.8" />
          ))}
          <ellipse cx={111 + 52 * i} cy="110" rx="19" ry="5" />
          <path
            d={
              'M' +
              (111 + 52 * i) +
              ' 125l' +
              (i * 4 - 8) +
              ' 31M' +
              (96 + 60 * i) +
              ' 184v25m-5-5 5 5 5-5m0-15-5-5-5 5'
            }
          />
        </g>
      ))}
      <path
        d="M41 26v191M34 26h23M34 217h23M66 232H364M66 227v10M364 227v10M385 119l19 43M379 122l10-6M398 165l11-6"
        stroke="#ff7735"
      />
    </svg>
  )
}

export function Measure() {
  const [metric, setMetric] = useState(false)
  return (
    <div className={s.plan}>
      <div className={s.switcher} role="group" aria-label="واحد اندازه‌گیری">
        <button type="button" aria-pressed={!metric} onClick={() => setMetric(false)}>
          سانتی‌متر
        </button>
        <button type="button" aria-pressed={metric} onClick={() => setMetric(true)}>
          متر
        </button>
      </div>
      <Drawing />
      <strong dir="ltr" aria-live="polite">
        {metric ? '۲٫۷ × ۳٫۲ × ۲٫۹' : '۲۷۰ × ۳۲۰ × ۲۹۰'}
      </strong>
      <small>ابعاد خود دستگاه به {metric ? 'متر' : 'سانتی‌متر'}، بدون فضای صف و سرویس</small>
    </div>
  )
}

function toDigits(value) {
  return value.replace(/[۰-۹٠-٩]/g, (d) => String(d.charCodeAt(0) % 16)).replace(/[^0-9]/g, '')
}

export function SalesEstimate() {
  const [values, set] = useState(['', '', ''])
  const [rate, rounds, days] = values.map(Number)
  const invalid = days > 31 || values.some((v) => v === '0')
  const total = values.every(Boolean) && !invalid ? rate * rounds * days : null
  return (
    <div className={s.calc}>
      <div className={s.inputs}>
        {['دریافتی هر دور (تومان)', 'دور در روز', 'روز در ماه'].map((label, i) => (
          <label key={label}>
            {label}
            <input
              inputMode="numeric"
              autoComplete="off"
              placeholder={['۱۵۰٬۰۰۰', '۲۰', '۲۶'][i]}
              value={values[i] ? digits.format(Number(values[i])) : ''}
              aria-invalid={(i === 2 && days > 31) || values[i] === '0'}
              onChange={(e) => {
                const v = toDigits(e.target.value).replace(/^0+(?=\d)/, '')
                if (v.length > [9, 4, 2][i]) return
                set(values.map((old, j) => (j === i ? v : old)))
              }}
            />
          </label>
        ))}
      </div>
      <div className={s.example}>
        <button type="button" onClick={() => set(['150000', '20', '26'])}>
          امتحان با اعداد نمونه
        </button>
        <button type="button" onClick={() => set(['', '', ''])}>
          <RotateCcw size={15} /> پاک کردن
        </button>
      </div>
      <output aria-live="polite">
        <span>
          <Calculator size={19} />
          فروش ناخالص ماهانه
        </span>
        <strong>{total !== null ? digits.format(total) + ' تومان' : '—'}</strong>
      </output>
      <p>
        {invalid
          ? 'مقادیر باید بزرگ‌تر از صفر و تعداد روزهای ماه حداکثر ۳۱ باشد.'
          : 'دریافتی هر دور × دورهای روزانه × روزهای فعالیت. هزینه‌هایی مثل اجاره، برق و نگهداری هنوز از این مبلغ کم نشده‌اند.'}
      </p>
    </div>
  )
}
