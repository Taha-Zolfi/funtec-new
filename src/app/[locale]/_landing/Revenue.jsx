'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Calculator, ChevronDown } from 'lucide-react'
import g from './guide.module.css'

const labels = {
  fa: [
    'محاسبه فروش بلیط',
    'بلیط فروخته‌شده در روز',
    'روزهای کاری در ماه',
    'فروش ماهانه تخمینی',
    'تومان',
    'این برآورد بر اساس میانگین قیمت بلیط در جدول و پیش از کسر هزینه‌هاست.',
  ],
  en: [
    'Ticket sales calculator',
    'Tickets sold per day',
    'Days open per month',
    'Estimated monthly sales',
    'tomans',
    'Uses the average ticket price in the table. This estimate excludes operating costs.',
  ],
  ar: [
    'حاسبة مبيعات التذاكر',
    'التذاكر المباعة يومياً',
    'أيام العمل شهرياً',
    'المبيعات الشهرية التقديرية',
    'تومان',
    'يعتمد التقدير على متوسط سعر التذكرة في الجدول قبل خصم المصاريف.',
  ],
}
function Slider({ label, max, value, onChange, format }) {
  return (
    <label>
      <span>
        {label}
        <b>{format.format(value)}</b>
      </span>
      <input
        type="range"
        min="1"
        max={max}
        value={value}
        aria-label={label}
        onChange={(event) => onChange(event.target.valueAsNumber)}
        style={{ '--progress': (100 * (value - 1)) / (max - 1) + '%' }}
      />
    </label>
  )
}
export default function Revenue({ locale, rows, category }) {
  const [title, ticketsLabel, daysLabel, estimate, currency, note] = labels[locale]
  const [index, choose] = useState(0)
  const [tickets, setTickets] = useState(60)
  const [days, setDays] = useState(30)
  const format = new Intl.NumberFormat(locale)
  const [, , price] = rows[index]
  // The Arabic table abbreviates thousands with ألف.
  const numericPrice =
    Number(price.replace(/[۰-۹٠-٩]/g, (d) => d.charCodeAt(0) % 16).replace(/\D/g, '')) *
    (price.includes('ألف') ? 1000 : 1)
  return (
    <div className={g.calculator}>
      <div className={g.fields}>
        <h4>
          <Calculator size={23} />
          {title}
        </h4>
        <div>
          <select value={index} aria-label={category} onChange={(e) => choose(Number(e.target.value))}>
            {rows.map(([name, , ticket], i) => (
              <option key={name} value={i}>
                {name} · {ticket}
              </option>
            ))}
          </select>
          <ChevronDown size={18} />
        </div>
        <Slider label={ticketsLabel} max={200} value={tickets} onChange={setTickets} format={format} />
        <Slider label={daysLabel} max={31} value={days} onChange={setDays} format={format} />
      </div>
      <div className={g.sales}>
        <Image alt="" width={226} height={180} unoptimized src="/images/landing/investment-coins.webp" />
        <span>{estimate}</span>
        <output aria-label={estimate}>
          <bdi>{format.format(numericPrice * tickets * days)}</bdi> {currency}
        </output>
        <small>{note}</small>
      </div>
    </div>
  )
}
