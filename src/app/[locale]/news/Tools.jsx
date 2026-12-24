'use client'

import { getUrl } from '@/lib/utils'
import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X, Expand } from 'lucide-react'
import Image from 'next/image'
import { Contact } from './Reader'
import s from './post.module.css'

const number = (n) => n.toLocaleString('fa-IR', { maximumFractionDigits: 2 })

function Range({ label, unit, value, set, min, max, step = 1 }) {
  return (
    <label className={s.range}>
      <span>{label}</span>
      <b>
        {number(value)} {unit}
      </b>
      <input
        type="range"
        dir="ltr"
        aria-label={label}
        aria-valuetext={number(value) + ' ' + unit}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => set(Number(event.target.value))}
      />
    </label>
  )
}

function Choices({ options, label, active, onChange }) {
  return (
    <div className={s.choices} role="group" aria-label={label}>
      {options.map((name, i) => (
        <button key={name} type="button" aria-pressed={i === active} onClick={() => onChange(i)}>
          {name}
        </button>
      ))}
    </div>
  )
}

function Estimate({ children, rows, note }) {
  return (
    <div className={s.estimate}>
      <div>{children}</div>
      <dl aria-live="polite">
        {rows.map(([name, value, unit = 'میلیون تومان']) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>
              <b>{number(value)}</b> {unit}
            </dd>
          </div>
        ))}
      </dl>
      <p>{note}</p>
    </div>
  )
}

function Laser() {
  const [players, setPlayers] = useState(10)
  const [hours, setHours] = useState(4)
  const [ticket, setTicket] = useState(400)
  const [occupancy, setOccupancy] = useState(50)
  const daily = (((players * occupancy) / 100) * 4 * hours * ticket) / 1000
  const month = daily * 25
  return (
    <Estimate
      rows={[
        ['درآمد ماهانه', month],
        ['درآمد روزانه', daily],
        ['سود ماهانه', month * 0.85],
        ['درآمد سالانه', month * 12],
      ]}
      note="این برآورد با فرض ۴ نوبت بازی در ساعت، ۲۵ روز کاری در ماه و حاشیه سود ۸۵٪ است. برای برآورد دقیق، هزینه‌های واقعی باشگاه را از درآمد کم کنید."
    >
      <Range label="تعداد جلیقه" unit="عدد" value={players} set={setPlayers} min={5} max={20} />
      <Range label="ساعت کار روزانه" unit="ساعت" value={hours} set={setHours} min={2} max={10} />
      <Range label="قیمت بلیت" unit="هزار تومان" value={ticket} set={setTicket} min={50} max={1000} step={10} />
      <Range label="درصد اشغال" unit="٪" value={occupancy} set={setOccupancy} min={10} max={100} step={5} />
    </Estimate>
  )
}

function Setup() {
  const [size, setSize] = useState(250)
  const [level, setLevel] = useState(1)
  const cost = [15, 22, 35][level]
  const capital = size * cost
  const revenue = size * [0.5, 0.8, 1.2][level]
  const profit = revenue * 0.7
  return (
    <Estimate
      rows={[
        ['سرمایه اولیه', capital],
        ['درآمد ماهانه', revenue],
        ['سود ماهانه', profit],
        ['بازگشت سرمایه', Math.round(capital / profit), 'ماه'],
      ]}
      note={
        'این برآورد برای هر متر مربع ' +
        number(cost) +
        ' میلیون تومان هزینه اولیه و حاشیه سود ۷۰٪ را در نظر می‌گیرد. هزینه واقعی به ملک و تجهیزات بستگی دارد.'
      }
    >
      <Range label="مساحت سالن" unit="متر مربع" min={100} max={600} step={50} value={size} set={setSize} />
      <Choices label="سطح تجهیزات" options={['اقتصادی', 'استاندارد', 'لوکس']} active={level} onChange={setLevel} />
      <a href="https://wa.me/989191771727">مشاوره در واتس‌اپ</a>
    </Estimate>
  )
}

const plans = [
  { months: 4, down: 40, rate: 2 },
  { months: 8, down: 30, rate: 2.5 },
  { months: 12, down: 30, rate: 3 },
]

function Instalments() {
  const [price, setPrice] = useState(2000)
  const [plan, setPlan] = useState(1)
  const { months, down, rate } = plans[plan]
  const deposit = (price * down) / 100
  const financed = (price - deposit) * (1 + (rate * months) / 100)
  return (
    <Estimate
      rows={[
        ['مبلغ هر قسط', financed / months],
        ['پیش‌پرداخت', deposit],
        ['جمع پرداختی', deposit + financed],
      ]}
      note={
        'محاسبه با پیش‌پرداخت ' +
        number(down) +
        '٪ و کارمزد ماهانه ' +
        number(rate) +
        '٪ روی مانده خرید انجام می‌شود. شرایط نهایی را با واحد فروش بررسی کنید.'
      }
    >
      <Range label="مبلغ خرید" unit="میلیون تومان" value={price} set={setPrice} min={100} max={10000} step={50} />
      <Choices
        label="مدت بازپرداخت"
        options={plans.map((item) => number(item.months) + ' ماه')}
        active={plan}
        onChange={setPlan}
      />
      <Contact>مشاوره خرید اقساطی</Contact>
    </Estimate>
  )
}

export function Calculator({ type }) {
  const Tool = { laser: Laser, setup: Setup, instalments: Instalments }[type]
  return <Tool />
}

export function Prices({ categories, products }) {
  const [active, setActive] = useState(0)
  return (
    <div className={s.prices}>
      <p>بازه قیمت‌ها به میلیون تومان است. برای قیمت روز و شرایط نصب با واحد فروش تماس بگیرید.</p>
      <Choices label="نوع تجهیزات" options={categories.map((c) => c.name)} active={active} onChange={setActive} />
      {products
        .filter((p) => !active || categories[active].id === p.category)
        .map((p) => (
          <details key={p.name}>
            <summary>
              {p.name}
              <b>
                {number(p.priceFrom)} تا {number(p.priceTo)}
              </b>
            </summary>
            <p>
              {p.subtitle}، {p.features.join('، ')}
            </p>
            <Contact>استعلام قیمت</Contact>
          </details>
        ))}
    </div>
  )
}

export function Selector({ tabs }) {
  const [active, setActive] = useState(0)
  const current = tabs[active]
  return (
    <div className={s.selector}>
      <Choices
        label="انتخاب معیار"
        options={tabs.map((item) => item.label)}
        active={active}
        onChange={setActive}
      />
      <div aria-live="polite">
        <strong>{current.signal}</strong>
        <h3>{current.title}</h3>
        <p>{current.text}</p>
        <a href={getUrl('fa', current.href)}>{current.linkLabel}</a>
      </div>
    </div>
  )
}

export function Gallery({ items }) {
  const dialog = useRef(null)
  const [active, setActive] = useState(0)
  const current = items[active]
  const step = (direction) => setActive((index) => (index + direction + items.length) % items.length)
  return (
    <div className={s.gallery}>
      {items.map((item, index) => (
        <button
          type="button"
          key={item.src}
          onClick={() => {
            setActive(index)
            dialog.current.showModal()
          }}
          aria-label={'نمایش تصویر ' + item.label}
        >
          <Image src={item.src} alt={item.alt} fill sizes="(max-width: 760px) 48vw, 360px" />
          <Expand size={18} />
        </button>
      ))}
      <dialog
        ref={dialog}
        className={s.dialog}
        aria-label="گالری عکس"
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') step(1)
          if (event.key === 'ArrowRight') step(-1)
        }}
      >
        <button type="button" aria-label="بستن" onClick={() => dialog.current.close()}>
          <X />
        </button>
        <Image alt={current.alt} src={current.src} width={1100} height={780} />
        <div>
          <button type="button" aria-label="تصویر قبلی" onClick={() => step(-1)}>
            <ChevronRight />
          </button>
          <span aria-live="polite">{current.label}</span>
          <button type="button" aria-label="تصویر بعدی" onClick={() => step(1)}>
            <ChevronLeft />
          </button>
        </div>
      </dialog>
    </div>
  )
}
