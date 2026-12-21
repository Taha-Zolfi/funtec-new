'use client'

import { useRef, useState } from 'react'
import { ArrowUpLeft, ChevronLeft, ChevronRight, X, Expand, Info, RotateCcw } from 'lucide-react'
import Image from 'next/image'
import { Contact } from './Reader'
import s from './guide.module.css'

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
        style={{ '--percent': ((value - min) / (max - min)) * 100 + '%' }}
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
              <b>{typeof value === 'string' ? value : number(value)}</b> {unit}
            </dd>
          </div>
        ))}
      </dl>
      <p>
        <Info size={19} />
        {note}
      </p>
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
      <Range
        label="قیمت بلیت"
        unit="هزار تومان"
        value={ticket}
        set={setTicket}
        min={50}
        max={1000}
        step={10}
      />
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
      <Choices
        label="سطح تجهیزات"
        options={['اقتصادی', 'استاندارد', 'لوکس']}
        active={level}
        onChange={setLevel}
      />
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
      <Range
        label="مبلغ خرید"
        unit="میلیون تومان"
        value={price}
        set={setPrice}
        min={100}
        max={10000}
        step={50}
      />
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

function Sessions() {
  const [hours, setHours] = useState(8)
  const [duration, setDuration] = useState(45)
  const [reset, setReset] = useState(15)
  const [group, setGroup] = useState(4)
  const slots = Math.floor((hours * 60) / (duration + reset))
  return (
    <Estimate
      rows={[
        ['سانس روزانه', slots, 'سانس'],
        ['ظرفیت روزانه', slots * group, 'نفر'],
        ['زمان هر نوبت', duration + reset, 'دقیقه'],
        ['زمان باقی‌مانده', hours * 60 - slots * (duration + reset), 'دقیقه'],
      ]}
      note="این ظرفیت با فرض رزرو تمام نوبت‌ها و آماده‌سازی اتاق پس از هر سانس است."
    >
      <Range label="ساعت فعالیت" unit="ساعت" value={hours} set={setHours} min={2} max={16} />
      <Range label="زمان بازی" unit="دقیقه" value={duration} set={setDuration} min={30} max={90} step={5} />
      <Range label="توضیح و آماده‌سازی" unit="دقیقه" value={reset} set={setReset} min={5} max={30} step={5} />
      <Range label="اندازه گروه" unit="نفر" value={group} set={setGroup} min={2} max={6} />
    </Estimate>
  )
}

function Payback() {
  const [capital, setCapital] = useState(1500)
  const [income, setIncome] = useState(180)
  const [expenses, setExpenses] = useState(80)
  const net = income - expenses
  return (
    <Estimate
      rows={[
        ['بازگشت سرمایه', net > 0 ? Math.ceil(capital / net) : 'بدون بازگشت', net > 0 ? 'ماه' : ''],
        ['مانده ماهانه', net],
      ]}
      note="زمان بازگشت ساده از تقسیم سرمایه اولیه بر مانده مثبت ماهانه به دست می‌آید. این مثال تغییر درآمد، تورم و ارزش فروش دستگاه را در نظر نمی‌گیرد."
    >
      <Range
        label="سرمایه اولیه"
        unit="میلیون تومان"
        value={capital}
        set={setCapital}
        min={100}
        max={10000}
        step={50}
      />
      <Range
        label="درآمد ماهانه"
        unit="میلیون تومان"
        value={income}
        set={setIncome}
        min={0}
        max={1000}
        step={5}
      />
      <Range
        label="هزینه ماهانه"
        unit="میلیون تومان"
        value={expenses}
        set={setExpenses}
        min={0}
        max={1000}
        step={5}
      />
    </Estimate>
  )
}

export function Calculator({ type }) {
  const [revision, reset] = useState(0)
  const Tool = { laser: Laser, setup: Setup, instalments: Instalments, sessions: Sessions, payback: Payback }[
    type
  ]
  return (
    <div className={s.calculator}>
      <button className={s.reset} type="button" onClick={() => reset((n) => n + 1)}>
        <RotateCcw size={16} /> بازنشانی
      </button>
      <Tool key={revision} />
    </div>
  )
}

export function Prices({ categories, products }) {
  const [active, setActive] = useState(0)
  return (
    <div className={s.prices}>
      <p>بازه قیمت‌ها به میلیون تومان است. برای قیمت روز و شرایط نصب با واحد فروش تماس بگیرید.</p>
      <Choices
        label="نوع تجهیزات"
        options={categories.map((c) => c.name)}
        active={active}
        onChange={setActive}
      />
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
  return (
    <div className={s.selector}>
      <Choices
        label="انتخاب معیار"
        options={tabs.map((item) => item.label)}
        active={active}
        onChange={setActive}
      />
      <div aria-live="polite">
        {tabs.map((tab, i) => (
          <div className={s.option} data-active={active === i} key={tab.label}>
            <strong>{tab.signal}</strong>
            <h3>{tab.title}</h3>
            <p>{tab.text}</p>
            <a href={'/fa' + tab.href}>
              {tab.linkLabel}
              <ArrowUpLeft size={18} />
            </a>
          </div>
        ))}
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
          <span>{item.label}</span>
          <Expand size={18} />
        </button>
      ))}
      <dialog
        ref={dialog}
        className={s.dialog}
        aria-label="گالری عکس"
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close()
        }}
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
          <span aria-live="polite">
            {current.label} · {number(active + 1)} از {number(items.length)}
          </span>
          <button type="button" aria-label="تصویر بعدی" onClick={() => step(1)}>
            <ChevronLeft />
          </button>
        </div>
      </dialog>
    </div>
  )
}

export function Checklist({ items }) {
  const [checked, setChecked] = useState([])
  return (
    <div className={s.checklist}>
      <div>
        <span aria-live="polite">
          {number(checked.length)} از {number(items.length)} مورد بررسی شد
        </span>
        <button type="button" disabled={!checked.length} onClick={() => setChecked([])}>
          شروع دوباره
        </button>
      </div>
      <progress value={checked.length} max={items.length} aria-label="پیشرفت بررسی" />
      {items.map((text, i) => (
        <label key={text}>
          <input
            type="checkbox"
            checked={checked.includes(i)}
            onChange={(event) =>
              setChecked(event.target.checked ? [...checked, i] : checked.filter((n) => n !== i))
            }
          />
          {text}
        </label>
      ))}
    </div>
  )
}
